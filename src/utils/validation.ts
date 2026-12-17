// Form doğrulama fonksiyonları. Ekranlardan bağımsız oldukları için tek başına test edilebilirler.

// Formdaki her alan için string tutuyoruz; sayı alanlarını da kaydederken çeviriyoruz.
export interface StudentForm {
  firstName: string;
  lastName: string;
  studentNo: string;
  department: string;
  email: string;
}

export interface BookForm {
  isbn: string;
  title: string;
  author: string;
  totalCopies: string;
}

// Partial: alanların hepsi isteğe bağlı olur. Hatası olmayan alan nesnede hiç yer almaz.
export type FormErrors<T> = Partial<Record<keyof T, string>>;

const NAME_REGEX = /^[a-zA-ZçğıöşüÇĞİÖŞÜ\s]+$/; // sadece harf ve boşluk
const STUDENT_NO_REGEX = /^\d{10}$/; // tam 10 rakam
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // metin@metin.uzantı
const ISBN_REGEX = /^(\d{9}[\dX]|\d{13})$/; // ISBN-10 veya ISBN-13

// "978-0-13-235088-4" gibi yazılan ISBN'deki tire ve boşlukları siler.
export function normalizeIsbn(isbn: string): string {
  return isbn.replace(/[-\s]/g, '').toUpperCase();
}

export function isValidIsbn(isbn: string): boolean {
  return ISBN_REGEX.test(normalizeIsbn(isbn));
}

function validateName(value: string, fieldName: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return `${fieldName} boş bırakılamaz.`;
  if (trimmed.length < 2) return `${fieldName} en az 2 karakter olmalı.`;
  if (!NAME_REGEX.test(trimmed)) return `${fieldName} sadece harf içermeli.`;
  return undefined;
}

export function validateStudent(form: StudentForm): FormErrors<StudentForm> {
  const errors: FormErrors<StudentForm> = {};

  const firstNameError = validateName(form.firstName, 'Ad');
  if (firstNameError) errors.firstName = firstNameError;

  const lastNameError = validateName(form.lastName, 'Soyad');
  if (lastNameError) errors.lastName = lastNameError;

  if (!STUDENT_NO_REGEX.test(form.studentNo.trim())) {
    errors.studentNo = 'Öğrenci numarası 10 haneli olmalı.';
  }

  if (!form.department.trim()) {
    errors.department = 'Bölüm boş bırakılamaz.';
  }

  if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi girin.';
  }

  return errors;
}

export function validateBook(form: BookForm): FormErrors<BookForm> {
  const errors: FormErrors<BookForm> = {};

  if (!isValidIsbn(form.isbn)) {
    errors.isbn = 'ISBN 10 veya 13 haneli olmalı.';
  }

  if (!form.title.trim()) {
    errors.title = 'Kitap adı boş bırakılamaz.';
  }

  if (!form.author.trim()) {
    errors.author = 'Yazar boş bırakılamaz.';
  }

  const copies = Number(form.totalCopies);
  if (!Number.isInteger(copies) || copies < 1 || copies > 99) {
    errors.totalCopies = 'Adet 1 ile 99 arasında bir tam sayı olmalı.';
  }

  return errors;
}

// ---------- Giriş ve kayıt formları ----------

export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  passwordConfirm: string;
}

const MIN_PASSWORD_LENGTH = 6; // Firebase'in kabul ettiği en kısa şifre

export function validateLogin(form: LoginForm): FormErrors<LoginForm> {
  const errors: FormErrors<LoginForm> = {};
  if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi girin.';
  }
  if (!form.password) {
    errors.password = 'Şifre boş bırakılamaz.';
  }
  return errors;
}

export function validateRegister(form: RegisterForm): FormErrors<RegisterForm> {
  const errors: FormErrors<RegisterForm> = {};
  if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi girin.';
  }
  if (form.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalı.`;
  }
  if (form.passwordConfirm !== form.password) {
    errors.passwordConfirm = 'Şifreler eşleşmiyor.';
  }
  return errors;
}

// Hata nesnesi boşsa form geçerlidir.
export function hasErrors<T>(errors: FormErrors<T>): boolean {
  return Object.keys(errors).length > 0;
}
