import type { Book, Student } from '../types';

// Firebase'i 12. haftada bağlayana kadar uygulama bu örnek verilerle açılır.
export const SAMPLE_BOOKS: Book[] = [
  {
    id: '1',
    isbn: '9780132350884',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    totalCopies: 3,
    availableCopies: 2,
  },
  {
    id: '2',
    isbn: '9780451524935',
    title: '1984',
    author: 'George Orwell',
    totalCopies: 2,
    availableCopies: 2,
  },
  {
    id: '3',
    isbn: '9780156012195',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    totalCopies: 4,
    availableCopies: 1,
  },
];

export const SAMPLE_STUDENTS: Student[] = [
  {
    id: '1',
    firstName: 'Ayşe',
    lastName: 'Yılmaz',
    studentNo: '2410101001',
    department: 'Bilgisayar Programcılığı',
    email: 'ayse.yilmaz@ogrenci.edu.tr',
  },
  {
    id: '2',
    firstName: 'Mehmet',
    lastName: 'Demir',
    studentNo: '2410101002',
    department: 'Bilgisayar Programcılığı',
    email: 'mehmet.demir@ogrenci.edu.tr',
  },
];
