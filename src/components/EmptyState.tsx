import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

interface EmptyStateProps {
  message: string;
}

// Liste boşken FlatList'in ListEmptyComponent'ı olarak gösterilir.
export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: SPACING.xl, alignItems: 'center' },
  text: { fontSize: FONT_SIZES.md, color: COLORS.textMuted, textAlign: 'center' },
});
