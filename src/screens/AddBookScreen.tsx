import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { RootStackScreenProps } from '../navigation/types';
import { useLibrary } from '../context/LibraryContext';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import { fetchBookByIsbn } from '../services/api';
import { getErrorMessage } from '../services/errors';
import {
  hasErrors,
  isValidIsbn,
  normalizeIsbn,
  validateBook,
  type BookForm,
  type FormErrors,
} from '../utils/validation';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

type Props = RootStackScreenProps<'AddBook'>;

const EMPTY_FORM: BookForm = { isbn: '', title: '', author: '', totalCopies: '1' };

export default function AddBookScreen({ navigation }: Props) {
  const { addBook } = useLibrary();
  const [form, setForm] = useState<BookForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors<BookForm>>({});

  // API isteğinin durumları: yükleniyor mu, hata var mı, ne geldi
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | undefined>(undefined);
  const [publishDate, setPublishDate] = useState<string | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);

  const updateField = (field: keyof BookForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  // async: içinde await kullanabilmemiz için. API yanıtını beklerken arayüz donmaz.
  const handleFetchInfo = async () => {
    if (!isValidIsbn(form.isbn)) {
      setErrors((prev) => ({ ...prev, isbn: 'Önce geçerli bir ISBN girin.' }));
      return;
    }

    setIsLoading(true);
    setApiError(null);
    try {
      const info = await fetchBookByIsbn(normalizeIsbn(form.isbn));
      // Gelen bilgilerle formu dolduruyoruz, kullanıcı isterse düzeltebilir
      setForm((prev) => ({ ...prev, title: info.title, author: info.author }));
      setErrors((prev) => ({ ...prev, title: undefined, author: undefined }));
      setCoverUrl(info.coverUrl);
      setPublishDate(info.publishDate);
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Beklenmeyen bir hata oluştu.');
    } finally {
      // Başarılı da olsa hata da olsa yükleniyor durumunu kapat
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    const newErrors = validateBook(form);
    setErrors(newErrors);
    if (hasErrors(newErrors)) return;

    setIsSaving(true);
    try {
      await addBook({
        isbn: normalizeIsbn(form.isbn),
        title: form.title.trim(),
        author: form.author.trim(),
        totalCopies: Number(form.totalCopies),
        publishDate,
        coverUrl,
      });
      Alert.alert('Başarılı', 'Kitap kaydedildi.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Kaydedilemedi', getErrorMessage(error));
      setIsSaving(false);
    }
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
        <CustomButton
          title="ISBN ile Bilgileri Getir"
          variant="secondary"
          onPress={handleFetchInfo}
          disabled={isLoading}
        />

        {/* Yükleniyor durumu */}
        {isLoading && (
          <View style={styles.statusRow}>
            <ActivityIndicator color={COLORS.primary} />
            <Text style={styles.statusText}>Kitap bilgileri getiriliyor...</Text>
          </View>
        )}

        {/* Hata durumu */}
        {apiError && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{apiError}</Text>
          </View>
        )}

        <View style={styles.divider} />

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
        <CustomButton
          title="Kaydet"
          onPress={handleSave}
          disabled={isLoading}
          loading={isSaving}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: SPACING.md },
  statusText: { marginLeft: SPACING.sm, color: COLORS.textMuted, fontSize: FONT_SIZES.sm },
  errorBox: {
    marginTop: SPACING.md,
    padding: SPACING.sm + SPACING.xs,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.danger,
    backgroundColor: COLORS.surface,
  },
  errorText: { color: COLORS.danger, fontSize: FONT_SIZES.sm },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.lg },
});
