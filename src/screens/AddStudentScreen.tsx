import React, { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  type TextInputInstance,
} from 'react-native';
import type { RootStackScreenProps } from '../navigation/types';
import { useLibrary } from '../context/LibraryContext';
import FormInput from '../components/FormInput';
import CustomButton from '../components/CustomButton';
import { hasErrors, validateStudent, type FormErrors, type StudentForm } from '../utils/validation';
import { getErrorMessage } from '../services/errors';
import { COLORS, SPACING } from '../constants/theme';

type Props = RootStackScreenProps<'AddStudent'>;

const EMPTY_FORM: StudentForm = {
  firstName: '',
  lastName: '',
  studentNo: '',
  department: '',
  email: '',
};

export default function AddStudentScreen({ navigation }: Props) {
  const { addStudent, isStudentNoTaken } = useLibrary();
  const [form, setForm] = useState<StudentForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors<StudentForm>>({});
  const [isSaving, setIsSaving] = useState(false);

  // Klavyedeki "İleri" tuşuyla bir sonraki alana geçmek için her alanın referansı
  const lastNameRef = useRef<TextInputInstance>(null);
  const studentNoRef = useRef<TextInputInstance>(null);
  const departmentRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);

  // Tek bir fonksiyonla hangi alan değişirse onu güncelliyoruz
  const updateField = (field: keyof StudentForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Kullanıcı alanı düzeltmeye başlayınca o alanın hata mesajını kaldır
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSave = async () => {
    const newErrors = validateStudent(form);

    // Format doğru olsa bile aynı numara zaten kayıtlıysa hata ver
    if (!newErrors.studentNo && isStudentNoTaken(form.studentNo.trim())) {
      newErrors.studentNo = 'Bu öğrenci numarası zaten kayıtlı.';
    }

    setErrors(newErrors);
    if (hasErrors(newErrors)) return; // hata varsa kaydetme

    setIsSaving(true);
    try {
      // await: Firestore'a yazma bitene kadar bekle
      await addStudent({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        studentNo: form.studentNo.trim(),
        department: form.department.trim(),
        email: form.email.trim().toLowerCase(),
      });
      Alert.alert('Başarılı', 'Öğrenci kaydedildi.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Kaydedilemedi', getErrorMessage(error));
      setIsSaving(false);
    }
  };

  return (
    // Klavye açılınca formun alt kısmı klavyenin altında kalmasın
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
          label="Ad"
          value={form.firstName}
          onChangeText={(text) => updateField('firstName', text)}
          error={errors.firstName}
          placeholder="Ayşe"
          returnKeyType="next"
          onSubmitEditing={() => lastNameRef.current?.focus()}
        />
        <FormInput
          label="Soyad"
          inputRef={lastNameRef}
          value={form.lastName}
          onChangeText={(text) => updateField('lastName', text)}
          error={errors.lastName}
          placeholder="Yılmaz"
          returnKeyType="next"
          onSubmitEditing={() => studentNoRef.current?.focus()}
        />
        <FormInput
          label="Öğrenci Numarası"
          inputRef={studentNoRef}
          value={form.studentNo}
          onChangeText={(text) => updateField('studentNo', text)}
          error={errors.studentNo}
          placeholder="2410101005"
          keyboardType="number-pad"
          maxLength={10}
          returnKeyType="next"
          onSubmitEditing={() => departmentRef.current?.focus()}
        />
        <FormInput
          label="Bölüm"
          inputRef={departmentRef}
          value={form.department}
          onChangeText={(text) => updateField('department', text)}
          error={errors.department}
          placeholder="Bilgisayar Programcılığı"
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current?.focus()}
        />
        <FormInput
          label="E-posta"
          inputRef={emailRef}
          value={form.email}
          onChangeText={(text) => updateField('email', text)}
          error={errors.email}
          placeholder="ayse@ogrenci.edu.tr"
          keyboardType="email-address"
          autoCapitalize="none"
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />
        <CustomButton title="Kaydet" onPress={handleSave} loading={isSaving} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
});
