import type { BookInfo, OpenLibraryResponse } from '../types';

// Open Library ücretsizdir, API anahtarı gerektirmez.
const API_URL = 'https://openlibrary.org';
const COVER_URL = 'https://covers.openlibrary.org/b/isbn';
const REQUEST_TIMEOUT_MS = 10000; // 10 saniyede yanıt gelmezse isteği iptal et

// ISBN ile kitap bilgilerini getirir. Hata olursa Türkçe mesajlı bir Error fırlatır.
export async function fetchBookByIsbn(isbn: string): Promise<BookInfo> {
  const bibKey = `ISBN:${isbn}`;
  const url = `${API_URL}/api/books?bibkeys=${bibKey}&format=json&jscmd=data`;

  // AbortController: süre dolunca fetch isteğini yarıda kesmemizi sağlar
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(url, { signal: controller.signal });
  } catch {
    // İnternet yoksa veya süre dolduysa buraya düşer
    throw new Error('Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.');
  } finally {
    clearTimeout(timeoutId); // istek bitti, zamanlayıcıya gerek kalmadı
  }

  if (!response.ok) {
    throw new Error(`Sunucu hatası (${response.status}). Daha sonra tekrar deneyin.`);
  }

  const data = (await response.json()) as OpenLibraryResponse;
  const book = data[bibKey];

  // Open Library kitabı bulamazsa boş nesne {} döner
  if (!book) {
    throw new Error('Bu ISBN ile kayıtlı kitap bulunamadı.');
  }

  return {
    title: book.title,
    author: book.authors?.map((a) => a.name).join(', ') || 'Bilinmeyen yazar',
    publishDate: book.publish_date,
    coverUrl: book.cover?.medium,
  };
}

// Kapak resmi adresi. default=false: kapak yoksa boş resim yerine 404 döner, biz de gizleriz.
export function getCoverUrl(isbn: string): string {
  return `${COVER_URL}/${isbn}-M.jpg?default=false`;
}
