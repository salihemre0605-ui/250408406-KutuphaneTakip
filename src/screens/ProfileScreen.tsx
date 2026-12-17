import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import { getErrorMessage } from '../services/errors';
import CustomButton from '../components/CustomButton';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

// Kütüphanenin genel özeti, giriş yapan görevli ve çıkış butonu
export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { books, students, isLoading, loadSampleData } = useLibrary();
  const [isSeeding, setIsSeeding] = useState(false);

  // reduce: dizideki tüm kitapların adetlerini tek bir sayıda toplar
  const totalCopies = books.reduce((sum, b) => sum + b.totalCopies, 0);
  const availableCopies = books.reduce((sum, b) => sum + b.availableCopies, 0);
  const onLoan = totalCopies - availableCopies;

  const stats = [
    { label: 'Kayıtlı öğrenci', value: students.length },
    { label: 'Farklı kitap', value: books.length },
    { label: 'Toplam kitap adedi', value: totalCopies },
    { label: 'Ödünçteki kitap', value: onLoan },
  ];

  // Hesap tamamen boşsa örnek veri butonu gösterilir (demo için)
  const isEmpty = !isLoading && books.length === 0 && students.length === 0;

  const handleSeed = async () => {
    setIsSeeding(true);
    try {
      await loadSampleData();
    } catch (error) {
      Alert.alert('Yüklenemedi', getErrorMessage(error));
    } finally {
      setIsSeeding(false);
    }
  };

  const confirmLogout = () => {
    Alert.alert('Çıkış yap', 'Hesabınızdan çıkış yapılsın mı?', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Çıkış Yap', style: 'destructive', onPress: () => logout() },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.accountCard}>
        <Text style={styles.accountLabel}>Giriş yapan görevli</Text>
        <Text style={styles.accountEmail}>{user?.email ?? '-'}</Text>
      </View>

      <Text style={styles.heading}>Kütüphane Özeti</Text>
      <View style={styles.grid}>
        {stats.map((item) => (
          <View key={item.label} style={styles.statCard}>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      {isEmpty && (
        <View style={styles.buttonWrapper}>
          <CustomButton
            title="Örnek Verileri Yükle"
            variant="secondary"
            onPress={handleSeed}
            loading={isSeeding}
          />
        </View>
      )}

      <View style={styles.buttonWrapper}>
        <CustomButton title="Çıkış Yap" variant="danger" onPress={confirmLogout} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  accountCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  accountLabel: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted },
  accountEmail: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: SPACING.xs,
  },
  heading: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  statValue: { fontSize: FONT_SIZES.xl, fontWeight: '700', color: COLORS.primary },
  statLabel: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted, marginTop: SPACING.xs },
  buttonWrapper: { marginTop: SPACING.sm },
});
