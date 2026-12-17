import React, { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type TextInputInstance,
} from 'react-native';
import type { RootStackScreenProps } from '../navigation/types';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import { hasErrors, validateLogin, type FormErrors, type LoginForm } from '../utils/validation';
import { getErrorMessage } from '../services/errors';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

type Props = RootStackScreenProps<'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
  const [errors, setErrors] = useState<FormErrors<LoginForm>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const passwordRef = useRef<TextInputInstance>(null);

  const updateField = (field: keyof LoginForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleLogin = async () => {
    const newErrors = validateLogin(form);
    setErrors(newErrors);
    if (hasErrors(newErrors)) return;

    setIsSubmitting(true);
    try {
      await login(form.email.trim(), form.password);
      // Başarılı olursa ekranı biz değiştirmiyoruz: AuthContext kullanıcıyı görünce
      // AppNavigator ana ekranları kendisi gösterir.
    } catch (error) {
      Alert.alert('Giriş başarısız', getErrorMessage(error));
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
        <Text style={styles.title}>Kütüphane Takip</Text>
        <Text style={styles.subtitle}>Görevli girişi</Text>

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
          secureTextEntry // yazılanı noktalarla gizler
          returnKeyType="done"
          onSubmitEditing={handleLogin}
        />
        <CustomButton title="Giriş Yap" onPress={handleLogin} loading={isSubmitting} />

        <Pressable onPress={() => navigation.navigate('Register')} style={styles.linkWrapper}>
          <Text style={styles.link}>Hesabın yok mu? Kayıt ol</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingTop: SPACING.xl * 2 },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.xl,
  },
  linkWrapper: { marginTop: SPACING.lg, alignItems: 'center' },
  link: { color: COLORS.primary, fontSize: FONT_SIZES.sm, fontWeight: '600' },
});
