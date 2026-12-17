import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { RootStackScreenProps } from '../navigation/types';
import { useLibrary } from '../context/LibraryContext';
import { getCoverUrl } from '../services/api';
import { getErrorMessage } from '../services/errors';
import EmptyState from '../components/EmptyState';
import CustomButton from '../components/CustomButton';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

type Props = RootStackScreenProps<'BookDetail'>;

export default function BookDetailScreen({ route, navigation }: Props) {
  // Önceki ekrandan gönderilen bookId parametresini alıyoruz
  const { bookId } = route.params;
  const { getBookById, updateBookCopies, deleteBook } = useLibrary();
  const book = getBookById(bookId);
  const [coverFailed, setCoverFailed] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  if (!book) {
    return <EmptyState message="Kitap bulunamadı." />;
  }

  // API'den kapak geldiyse onu, gelmediyse ISBN'den üretilen adresi kullan
  const coverUri = book.coverUrl ?? getCoverUrl(book.isbn);

  // ---- GÜNCELLEME: adet artır / azalt ----
  // Adet azaltılırken sadece raftaki kitaptan düşülebilir (ödünçteki kitap silinemez).
  const canDecrease = book.totalCopies > 1 && book.availableCopies > 0;

  const changeCopies = async (delta: 1 | -1) => {
    setIsUpdating(true);
    try {
      await updateBookCopies(
        book.id,
        book.totalCopies + delta,
        book.availableCopies + delta,
      );
    } catch (error) {
      Alert.alert('Güncellenemedi', getErrorMessage(error));
    } finally {
      setIsUpdating(false);
    }
  };

  // ---- SİLME ----
  const confirmDelete = () => {
    Alert.alert('Kitabı sil', `"${book.title}" silinsin mi?`, [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: () => {
          // Önce listeye dönüyoruz; böylece silinen kitabın sayfası "bulunamadı" diye görünmez.
          navigation.goBack();
          deleteBook(book.id).catch((error: unknown) =>
            Alert.alert('Silinemedi', getErrorMessage(error)),
          );
        },
      },
    ]);
  };

  const rows = [
    { label: 'Yazar', value: book.author },
    { label: 'ISBN', value: book.isbn },
    { label: 'Yayın tarihi', value: book.publishDate ?? '-' },
    { label: 'Toplam adet', value: String(book.totalCopies) },
    { label: 'Rafta', value: String(book.availableCopies) },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {coverFailed ? (
        <View style={[styles.cover, styles.coverPlaceholder]}>
          <Text style={styles.placeholderText}>Kapak yok</Text>
        </View>
      ) : (
        // Resim yüklenemezse (internet yok / kapak yok) onError çalışır, yer tutucuya geçeriz
        <Image source={{ uri: coverUri }} style={styles.cover} onError={() => setCoverFailed(true)} />
      )}

      <Text style={styles.title}>{book.title}</Text>
      <View style={styles.card}>
        {rows.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Adet güncelle</Text>
      <View style={styles.buttonRow}>
        <View style={styles.buttonCell}>
          <CustomButton
            title="− 1 adet"
            variant="secondary"
            onPress={() => changeCopies(-1)}
            disabled={!canDecrease || isUpdating}
          />
        </View>
        <View style={styles.buttonCell}>
          <CustomButton
            title="+ 1 adet"
            variant="secondary"
            onPress={() => changeCopies(1)}
            disabled={isUpdating}
          />
        </View>
      </View>

      <View style={styles.deleteWrapper}>
        <CustomButton title="Kitabı Sil" variant="danger" onPress={confirmDelete} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md, paddingBottom: SPACING.xl },
  cover: {
    width: 140,
    height: 210,
    borderRadius: RADIUS.md,
    alignSelf: 'center',
    marginBottom: SPACING.md,
    backgroundColor: COLORS.border,
  },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  placeholderText: { color: COLORS.textMuted, fontSize: FONT_SIZES.sm },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
    textAlign: 'center',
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
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  buttonRow: { flexDirection: 'row', marginHorizontal: -SPACING.xs },
  buttonCell: { flex: 1, marginHorizontal: SPACING.xs },
  deleteWrapper: { marginTop: SPACING.lg },
});
