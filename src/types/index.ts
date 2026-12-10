// Uygulamanın veri modelleri

export interface Book {
  id: string;
  isbn: string;
  title: string;
  author: string;
  totalCopies: number; // kütüphanedeki toplam adet
  availableCopies: number; // şu an rafta olan adet
  publishDate?: string;
  coverUrl?: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  studentNo: string;
  department: string;
  email: string;
}

// Yeni kayıt eklerken id'yi biz üretiriz, bu yüzden formdan id gelmez.
export type NewBook = Omit<Book, 'id' | 'availableCopies'>;
export type NewStudent = Omit<Student, 'id'>;
