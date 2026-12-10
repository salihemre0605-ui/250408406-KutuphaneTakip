import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLibrary } from '../context/LibraryContext';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

// Kütüphanenin genel özeti. 12. haftada buraya giriş yapan görevli bilgisi ve "Çıkış" eklenecek.
export default function ProfileScreen() {
  const { books, students } = useLibrary();

  // reduce: dizideki tüm kitapların adetlerini tek bir sayıda toplar
  const totalCopies = books.reduce((sum, b) => sum + b.totalCopies, 0);
  const availableCopies = books.reduce((sum, b) => sum + b.availableCopies, 0);
  const onLoan = totalCopies - availableCopies;

  const stats = [
    { label: 'Kayıtlı öğrenci', value: students.length },
    { label: 'Farklı kitap', value: books.length },
    { label: 'Toplam kitap adedi', value: totalCopies },
    { label: 'Ödünçteki kitap', value: onLoan },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Kütüphane Özeti</Text>
      <View style={styles.grid}>
        {stats.map((item) => (
          <View key={item.label} style={styles.statCard}>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  heading: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  statValue: { fontSize: FONT_SIZES.xl, fontWeight: '700', color: COLORS.primary },
  statLabel: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted, marginTop: SPACING.xs },
});
