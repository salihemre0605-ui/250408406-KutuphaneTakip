import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

// TextInput'un tüm özelliklerini (keyboardType, placeholder vb.) alır, üstüne label ve error ekler.
interface FormInputProps extends TextInputProps {
  label: string;
  error?: string;
  inputRef?: React.Ref<TextInputInstance>; // klavyede "İleri" deyince sonraki alana geçmek için
}

export default function FormInput({ label, error, inputRef, ...inputProps }: FormInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        ref={inputRef}
        style={[styles.input, error ? styles.inputError : null]}
        placeholderTextColor={COLORS.textMuted}
        {...inputProps}
      />
      {/* Hata varsa alanın altında kırmızı mesaj gösterilir */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm + SPACING.xs,
    paddingVertical: SPACING.sm + SPACING.xs,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  inputError: { borderColor: COLORS.danger },
  errorText: { color: COLORS.danger, fontSize: FONT_SIZES.xs, marginTop: SPACING.xs },
});
