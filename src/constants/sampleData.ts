import type { Book, NewStudent } from '../types';

// Özet ekranındaki "Örnek Verileri Yükle" butonu bu kayıtları Firestore'a ekler.
export const SAMPLE_BOOKS: Omit<Book, 'id' | 'createdAt'>[] = [
  {
    isbn: '9780132350884',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    totalCopies: 3,
    availableCopies: 2,
  },
  {
    isbn: '9780451524935',
    title: '1984',
    author: 'George Orwell',
    totalCopies: 2,
    availableCopies: 2,
  },
  {
    isbn: '9780156012195',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    totalCopies: 4,
    availableCopies: 1,
  },
  {
    isbn: '9780062316097',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    totalCopies: 1,
    availableCopies: 0, // tamamı ödünçte: "Tükendi" filtresini denemek için
  },
];

export const SAMPLE_STUDENTS: NewStudent[] = [
  {
    firstName: 'Ayşe',
    lastName: 'Yılmaz',
    studentNo: '2410101001',
    department: 'Bilgisayar Programcılığı',
    email: 'ayse.yilmaz@ogrenci.edu.tr',
  },
  {
    firstName: 'Mehmet',
    lastName: 'Demir',
    studentNo: '2410101002',
    department: 'Bilgisayar Programcılığı',
    email: 'mehmet.demir@ogrenci.edu.tr',
  },
  {
    firstName: 'Zeynep',
    lastName: 'Kaya',
    studentNo: '2420202003',
    department: 'Muhasebe ve Vergi Uygulamaları',
    email: 'zeynep.kaya@ogrenci.edu.tr',
  },
];
