import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

type Variant = 'primary' | 'secondary' | 'danger';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean; // true ise yazı yerine dönen gösterge çıkar ve buton basılamaz
}

export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
}: CustomButtonProps) {
  const isInactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isInactive}
      // pressed: kullanıcı butona basılı tutarken true olur, biraz soluklaştırıyoruz
      style={({ pressed }) => [
        styles.button,
        VARIANT_STYLES[variant].button,
        (pressed || isInactive) && styles.faded,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={VARIANT_STYLES[variant].text.color} />
      ) : (
        <Text style={[styles.text, VARIANT_STYLES[variant].text]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: SPACING.sm + SPACING.xs,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: 'center',
  },
  faded: { opacity: 0.6 },
  text: { fontSize: FONT_SIZES.md, fontWeight: '600' },
});

// Her buton türünün arka plan ve yazı rengi
const VARIANT_STYLES = {
  primary: StyleSheet.create({
    button: { backgroundColor: COLORS.primary },
    text: { color: COLORS.white },
  }),
  secondary: StyleSheet.create({
    button: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.primary },
    text: { color: COLORS.primary },
  }),
  danger: StyleSheet.create({
    button: { backgroundColor: COLORS.danger },
    text: { color: COLORS.white },
  }),
};
