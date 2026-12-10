import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { TabScreenProps } from '../navigation/types';
import { useLibrary } from '../context/LibraryContext';
import BookCard from '../components/BookCard';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

type Props = TabScreenProps<'Books'>;

export default function BooksScreen({ navigation }: Props) {
  const { books } = useLibrary();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.count}>{books.length} kitap</Text>
        <CustomButton title="+ Yeni Kitap" onPress={() => navigation.navigate('AddBook')} />
      </View>

      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
          />
        )}
        ListEmptyComponent={<EmptyState message="Henüz kitap eklenmedi." />}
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
  list: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.lg },
});
