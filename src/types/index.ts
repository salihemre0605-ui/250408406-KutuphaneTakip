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
  createdAt: number; // eklenme zamanı (milisaniye), listeyi sıralamak için
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  studentNo: string;
  department: string;
  email: string;
  createdAt: number;
}

// Formdan gelen yeni kayıt: id'yi Firestore, createdAt'i servis üretir.
export type NewBook = Omit<Book, 'id' | 'availableCopies' | 'createdAt'>;
export type NewStudent = Omit<Student, 'id' | 'createdAt'>;

// ---- Open Library API yanıt tipleri (sadece kullandığımız alanlar) ----

export interface OpenLibraryAuthor {
  name: string;
  url?: string;
}

export interface OpenLibraryBook {
  title: string;
  authors?: OpenLibraryAuthor[];
  publish_date?: string;
  cover?: {
    small?: string;
    medium?: string;
    large?: string;
  };
}

// Yanıt, anahtarı "ISBN:9780132350884" olan bir nesnedir.
export type OpenLibraryResponse = Record<string, OpenLibraryBook | undefined>;

// API yanıtını uygulamamızın kullanacağı sade hale çeviriyoruz.
export interface BookInfo {
  title: string;
  author: string;
  publishDate?: string;
  coverUrl?: string;
}
