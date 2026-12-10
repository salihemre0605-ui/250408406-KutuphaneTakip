import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Book } from '../types';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

interface BookCardProps {
  book: Book;
  onPress: () => void;
}

export default function BookCard({ book, onPress }: BookCardProps) {
  const isAvailable = book.availableCopies > 0;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.info}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
      </View>
      {/* Rafta kitap varsa yeşil, yoksa kırmızı rozet */}
      <View style={[styles.badge, isAvailable ? styles.badgeOk : styles.badgeNone]}>
        <Text style={styles.badgeText}>
          {book.availableCopies}/{book.totalCopies}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm,
  },
  pressed: { opacity: 0.7 },
  info: { flex: 1 },
  title: { fontSize: FONT_SIZES.md, fontWeight: '600', color: COLORS.text },
  author: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted, marginTop: SPACING.xs },
  badge: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
  },
  badgeOk: { backgroundColor: COLORS.success },
  badgeNone: { backgroundColor: COLORS.danger },
  badgeText: { color: COLORS.white, fontSize: FONT_SIZES.xs, fontWeight: '700' },
});
