import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

interface LoadingViewProps {
  message?: string;
}

// Ekranın ortasında dönen yükleniyor göstergesi
export default function LoadingView({ message = 'Yükleniyor...' }: LoadingViewProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  text: { marginTop: SPACING.md, fontSize: FONT_SIZES.md, color: COLORS.textMuted },
});
