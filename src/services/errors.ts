import { FirebaseError } from 'firebase/app';

// Firebase hata kodlarını kullanıcının anlayacağı Türkçe mesajlara çeviriyoruz.
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/invalid-email': 'E-posta adresi geçersiz.',
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'Bu e-posta ile kayıtlı kullanıcı yok.',
  'auth/wrong-password': 'Şifre hatalı.',
  'auth/email-already-in-use': 'Bu e-posta ile zaten bir hesap var.',
  'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz bekleyip tekrar deneyin.',
  'auth/network-request-failed': 'İnternet bağlantısı yok.',
  'auth/operation-not-allowed': 'E-posta/şifre girişi Firebase konsolunda açılmamış.',
};

const DB_ERROR_MESSAGES: Record<string, string> = {
  'permission-denied': 'Veritabanı erişim izni yok. Firestore kurallarını kontrol edin.',
  unavailable: 'Veritabanına ulaşılamıyor. İnternet bağlantınızı kontrol edin.',
  'not-found': 'Kayıt bulunamadı.',
};

export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return AUTH_ERROR_MESSAGES[error.code] ?? `Beklenmeyen bir hata oluştu (${error.code}).`;
  }
  return 'Beklenmeyen bir hata oluştu.';
}

export function getDbErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return DB_ERROR_MESSAGES[error.code] ?? `Veritabanı hatası (${error.code}).`;
  }
  return 'Beklenmeyen bir hata oluştu.';
}

// Ekranlarda yakalanan hatadan mesajı almak için
export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Beklenmeyen bir hata oluştu.';
}
