import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Book, NewBook, NewStudent, Student } from '../types';
import { SAMPLE_BOOKS, SAMPLE_STUDENTS } from '../constants/sampleData';

// Context üzerinden tüm ekranlara açtığımız veri ve fonksiyonlar
interface LibraryContextValue {
  books: Book[];
  students: Student[];
  addBook: (book: NewBook) => void;
  addStudent: (student: NewStudent) => void;
  getBookById: (id: string) => Book | undefined;
  isStudentNoTaken: (studentNo: string) => boolean;
}

const LibraryContext = createContext<LibraryContextValue | undefined>(undefined);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>(SAMPLE_BOOKS);
  const [students, setStudents] = useState<Student[]>(SAMPLE_STUDENTS);

  const addBook = (book: NewBook) => {
    const newBook: Book = {
      ...book,
      id: Date.now().toString(),
      availableCopies: book.totalCopies, // yeni kitabın hepsi rafta
    };
    // Eski diziyi değiştirmeden, yeni kitabı başa ekleyen yeni bir dizi oluşturuyoruz.
    setBooks((prev) => [newBook, ...prev]);
  };

  const addStudent = (student: NewStudent) => {
    const newStudent: Student = { ...student, id: Date.now().toString() };
    setStudents((prev) => [newStudent, ...prev]);
  };

  const getBookById = (id: string) => books.find((b) => b.id === id);

  const isStudentNoTaken = (studentNo: string) =>
    students.some((s) => s.studentNo === studentNo);

  return (
    <LibraryContext.Provider
      value={{ books, students, addBook, addStudent, getBookById, isStudentNoTaken }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

// Ekranlar context'e bu hook ile erişir: const { books } = useLibrary();
export function useLibrary(): LibraryContextValue {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary, LibraryProvider içinde kullanılmalıdır.');
  }
  return context;
}
