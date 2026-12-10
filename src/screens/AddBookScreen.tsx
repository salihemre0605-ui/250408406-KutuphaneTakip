import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import type { RootStackScreenProps } from '../navigation/types';
import { useLibrary } from '../context/LibraryContext';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import {
  hasErrors,
  normalizeIsbn,
  validateBook,
  type BookForm,
  type FormErrors,
} from '../utils/validation';
import { COLORS, SPACING } from '../constants/theme';

type Props = RootStackScreenProps<'AddBook'>;

const EMPTY_FORM: BookForm = { isbn: '', title: '', author: '', totalCopies: '1' };

export default function AddBookScreen({ navigation }: Props) {
  const { addBook } = useLibrary();
  const [form, setForm] = useState<BookForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors<BookForm>>({});

  const updateField = (field: keyof BookForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSave = () => {
    const newErrors = validateBook(form);
    setErrors(newErrors);
    if (hasErrors(newErrors)) return;

    addBook({
      isbn: normalizeIsbn(form.isbn),
      title: form.title.trim(),
      author: form.author.trim(),
      totalCopies: Number(form.totalCopies),
    });
    Alert.alert('Başarılı', 'Kitap kaydedildi.');
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <FormInput
          label="ISBN"
          value={form.isbn}
          onChangeText={(text) => updateField('isbn', text)}
          error={errors.isbn}
          placeholder="9780132350884"
          keyboardType="number-pad"
          maxLength={17}
        />
        <FormInput
          label="Kitap Adı"
          value={form.title}
          onChangeText={(text) => updateField('title', text)}
          error={errors.title}
          placeholder="Clean Code"
        />
        <FormInput
          label="Yazar"
          value={form.author}
          onChangeText={(text) => updateField('author', text)}
          error={errors.author}
          placeholder="Robert C. Martin"
        />
        <FormInput
          label="Adet"
          value={form.totalCopies}
          onChangeText={(text) => updateField('totalCopies', text)}
          error={errors.totalCopies}
          keyboardType="number-pad"
          maxLength={2}
        />
        <CustomButton title="Kaydet" onPress={handleSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
});
