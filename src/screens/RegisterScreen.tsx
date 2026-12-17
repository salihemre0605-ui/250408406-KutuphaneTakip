import React, { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  type TextInputInstance,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import {
  hasErrors,
  validateRegister,
  type FormErrors,
  type RegisterForm,
} from '../utils/validation';
import { getErrorMessage } from '../services/errors';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

const EMPTY_FORM: RegisterForm = { email: '', password: '', passwordConfirm: '' };

export default function RegisterScreen() {
  const { register } = useAuth();
  const [form, setForm] = useState<RegisterForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors<RegisterForm>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmRef = useRef<TextInputInstance>(null);

  const updateField = (field: keyof RegisterForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleRegister = async () => {
    const newErrors = validateRegister(form);
    setErrors(newErrors);
    if (hasErrors(newErrors)) return;

    setIsSubmitting(true);
    try {
      // Kayıt başarılı olunca Firebase kullanıcıyı otomatik giriş yapmış sayar,
      // AppNavigator da ana ekranlara geçer.
      await register(form.email.trim(), form.password);
    } catch (error) {
      Alert.alert('Kayıt başarısız', getErrorMessage(error));
      setIsSubmitting(false);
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
        <Text style={styles.info}>Kütüphane görevlisi olarak yeni bir hesap oluşturun.</Text>

        <FormInput
          label="E-posta"
          value={form.email}
          onChangeText={(text) => updateField('email', text)}
          error={errors.email}
          placeholder="gorevli@okul.edu.tr"
          keyboardType="email-address"
          autoCapitalize="none"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        <FormInput
          label="Şifre"
          inputRef={passwordRef}
          value={form.password}
          onChangeText={(text) => updateField('password', text)}
          error={errors.password}
          placeholder="En az 6 karakter"
          secureTextEntry
          returnKeyType="next"
          onSubmitEditing={() => confirmRef.current?.focus()}
        />
        <FormInput
          label="Şifre (tekrar)"
          inputRef={confirmRef}
          value={form.passwordConfirm}
          onChangeText={(text) => updateField('passwordConfirm', text)}
          error={errors.passwordConfirm}
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={handleRegister}
        />
        <CustomButton title="Kayıt Ol" onPress={handleRegister} loading={isSubmitting} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  info: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted, marginBottom: SPACING.lg },
});
