import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { TabScreenProps } from '../navigation/types';
import type { Book } from '../types';
import { useLibrary } from '../context/LibraryContext';
import BookCard from '../components/BookCard';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import LoadingView from '../components/LoadingView';
import { matchesQuery } from '../utils/search';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

type Props = TabScreenProps<'Books'>;

// Filtre seçenekleri: hepsi, rafta olanlar, tükenenler
type StockFilter = 'all' | 'available' | 'out';

const FILTERS: { key: StockFilter; label: string }[] = [
  { key: 'all', label: 'Tümü' },
  { key: 'available', label: 'Rafta' },
  { key: 'out', label: 'Tükendi' },
];

function matchesFilter(book: Book, filter: StockFilter): boolean {
  if (filter === 'available') return book.availableCopies > 0;
  if (filter === 'out') return book.availableCopies === 0;
  return true;
}

export default function BooksScreen({ navigation }: Props) {
  const { books, isLoading, error } = useLibrary();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StockFilter>('all');

  // useMemo: liste sadece books, query veya filter değişince yeniden hesaplanır
  const filteredBooks = useMemo(
    () =>
      books.filter(
        (book) =>
          matchesQuery([book.title, book.author, book.isbn], query) &&
          matchesFilter(book, filter),
      ),
    [books, query, filter],
  );

  const isSearching = query.trim().length > 0 || filter !== 'all';

  if (isLoading) {
    return <LoadingView message="Kitaplar yükleniyor..." />;
  }

  // Liste boşken gösterilecek mesaj: hata > arama sonucu yok > hiç kitap yok
  const emptyMessage = error
    ? error
    : isSearching
      ? 'Aramanıza uygun kitap bulunamadı.'
      : 'Henüz kitap eklenmedi. Özet sekmesinden örnek verileri yükleyebilirsiniz.';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.count}>
          {isSearching ? `${filteredBooks.length} / ${books.length} kitap` : `${books.length} kitap`}
        </Text>
        <CustomButton title="+ Yeni Kitap" onPress={() => navigation.navigate('AddBook')} />
      </View>

      <SearchBar value={query} onChangeText={setQuery} placeholder="Kitap adı, yazar veya ISBN ara" />

      <View style={styles.chips}>
        {FILTERS.map((item) => {
          const selected = item.key === filter;
          return (
            <Pressable
              key={item.key}
              onPress={() => setFilter(item.key)}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
          />
        )}
        ListEmptyComponent={<EmptyState message={emptyMessage} />}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
  },
  count: { fontSize: FONT_SIZES.md, color: COLORS.textMuted },
  chips: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  chip: {
    paddingVertical: SPACING.sm - SPACING.xs,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
  chipSelected: { backgroundColor: COLORS.primary },
  chipText: { fontSize: FONT_SIZES.sm, color: COLORS.primary, fontWeight: '600' },
  chipTextSelected: { color: COLORS.white },
  list: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.lg },
});
