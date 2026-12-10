import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { RootStackScreenProps } from '../navigation/types';
import { useLibrary } from '../context/LibraryContext';
import EmptyState from '../components/EmptyState';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

type Props = RootStackScreenProps<'BookDetail'>;

export default function BookDetailScreen({ route }: Props) {
  // Önceki ekrandan gönderilen bookId parametresini alıyoruz
  const { bookId } = route.params;
  const { getBookById } = useLibrary();
  const book = getBookById(bookId);

  if (!book) {
    return <EmptyState message="Kitap bulunamadı." />;
  }

  const rows = [
    { label: 'Yazar', value: book.author },
    { label: 'ISBN', value: book.isbn },
    { label: 'Toplam adet', value: String(book.totalCopies) },
    { label: 'Rafta', value: String(book.availableCopies) },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{book.title}</Text>
      <View style={styles.card}>
        {rows.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  card: { backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: SPACING.md },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  label: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted },
  value: { fontSize: FONT_SIZES.sm, color: COLORS.text, fontWeight: '600', flexShrink: 1 },
});
