import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';
import { getDbErrorMessage } from './errors';
import type { Book, NewBook, NewStudent, Student } from '../types';
import { SAMPLE_BOOKS, SAMPLE_STUDENTS } from '../constants/sampleData';

// Veritabanı yapısı: her görevlinin verisi kendi kullanıcı kimliği (uid) altında durur.
//   users/{uid}/books/{kitapId}
//   users/{uid}/students/{ogrenciId}
const booksCollection = (uid: string) => collection(db, 'users', uid, 'books');
const studentsCollection = (uid: string) => collection(db, 'users', uid, 'students');

// Yazma işlemlerini sarar: Firebase hatasını Türkçe mesajlı Error'a çevirir.
async function runDbAction(action: () => Promise<unknown>): Promise<void> {
  try {
    await action();
  } catch (error) {
    throw new Error(getDbErrorMessage(error));
  }
}

// ---------- LİSTELEME (gerçek zamanlı) ----------

// onSnapshot: koleksiyonu dinler. Veri her değiştiğinde onData yeniden çalışır.
export function subscribeToBooks(
  uid: string,
  onData: (books: Book[]) => void,
  onError: (message: string) => void,
): Unsubscribe {
  const q = query(booksCollection(uid), orderBy('createdAt', 'desc')); // en yeni en üstte
  return onSnapshot(
    q,
    (snapshot) => {
      // Belgenin id'si verinin içinde değil, ayrı durur; ikisini birleştiriyoruz.
      const books = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Book, 'id'>) }));
      onData(books);
    },
    (error) => onError(getDbErrorMessage(error)),
  );
}

export function subscribeToStudents(
  uid: string,
  onData: (students: Student[]) => void,
  onError: (message: string) => void,
): Unsubscribe {
  const q = query(studentsCollection(uid), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const students = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Student, 'id'>),
      }));
      onData(students);
    },
    (error) => onError(getDbErrorMessage(error)),
  );
}

// ---------- EKLEME ----------

export function createBook(uid: string, book: NewBook): Promise<void> {
  return runDbAction(() =>
    addDoc(booksCollection(uid), {
      ...book,
      availableCopies: book.totalCopies, // yeni kitabın hepsi rafta
      createdAt: Date.now(),
    }),
  );
}

export function createStudent(uid: string, student: NewStudent): Promise<void> {
  return runDbAction(() => addDoc(studentsCollection(uid), { ...student, createdAt: Date.now() }));
}

// ---------- GÜNCELLEME ----------

export function changeBookCopies(
  uid: string,
  bookId: string,
  totalCopies: number,
  availableCopies: number,
): Promise<void> {
  return runDbAction(() =>
    updateDoc(doc(db, 'users', uid, 'books', bookId), { totalCopies, availableCopies }),
  );
}

// ---------- SİLME ----------

export function removeBook(uid: string, bookId: string): Promise<void> {
  return runDbAction(() => deleteDoc(doc(db, 'users', uid, 'books', bookId)));
}

export function removeStudent(uid: string, studentId: string): Promise<void> {
  return runDbAction(() => deleteDoc(doc(db, 'users', uid, 'students', studentId)));
}

// ---------- ÖRNEK VERİ ----------

// Boş bir hesaba örnek kitap ve öğrencileri tek seferde (batch) ekler.
export function seedSampleData(uid: string): Promise<void> {
  return runDbAction(() => {
    const batch = writeBatch(db);
    const now = Date.now();
    SAMPLE_BOOKS.forEach((book, i) => {
      batch.set(doc(booksCollection(uid)), { ...book, createdAt: now - i });
    });
    SAMPLE_STUDENTS.forEach((student, i) => {
      batch.set(doc(studentsCollection(uid)), { ...student, createdAt: now - i });
    });
    return batch.commit();
  });
}
