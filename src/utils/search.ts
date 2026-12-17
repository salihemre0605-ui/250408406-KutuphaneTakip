import type { Student } from '../types';

// Aramada büyük/küçük harf farkını kaldırır. 'tr-TR' sayesinde "I" -> "ı", "İ" -> "i" doğru çevrilir.
export function normalizeText(text: string): string {
  return text.trim().toLocaleLowerCase('tr-TR');
}

// Verilen alanlardan herhangi biri arama metnini içeriyorsa true döner.
// Arama kutusu boşsa her kayıt eşleşmiş sayılır.
export function matchesQuery(fields: string[], query: string): boolean {
  const q = normalizeText(query);
  if (!q) return true;
  return fields.some((field) => normalizeText(field).includes(q));
}

// SectionList'in beklediği yapı: her bölüm bir başlık ve o başlığa ait kayıtlar
export interface StudentSection {
  title: string;
  data: Student[];
}

// Öğrencileri bölümlerine göre gruplar, bölüm adlarını alfabetik sıralar.
export function groupStudentsByDepartment(students: Student[]): StudentSection[] {
  const groups: Record<string, Student[]> = {};

  for (const student of students) {
    const key = student.department;
    if (!groups[key]) groups[key] = [];
    groups[key].push(student);
  }

  return Object.keys(groups)
    .sort((a, b) => a.localeCompare(b, 'tr-TR'))
    .map((department) => ({ title: department, data: groups[department] }));
}
