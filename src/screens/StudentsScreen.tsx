import React, { useMemo, useState } from 'react';
import { Alert, SectionList, StyleSheet, Text, View } from 'react-native';
import type { TabScreenProps } from '../navigation/types';
import type { Student } from '../types';
import { useLibrary } from '../context/LibraryContext';
import StudentCard from '../components/StudentCard';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import LoadingView from '../components/LoadingView';
import { getErrorMessage } from '../services/errors';
import { groupStudentsByDepartment, matchesQuery } from '../utils/search';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

type Props = TabScreenProps<'Students'>;

export default function StudentsScreen({ navigation }: Props) {
  const { students, isLoading, error, deleteStudent } = useLibrary();
  const [query, setQuery] = useState('');

  // Önce aramaya göre süz, sonra kalanları bölümlerine göre grupla
  const sections = useMemo(() => {
    const filtered = students.filter((s) =>
      matchesQuery([`${s.firstName} ${s.lastName}`, s.studentNo, s.department], query),
    );
    return groupStudentsByDepartment(filtered);
  }, [students, query]);

  // Gruplardaki öğrenci sayılarının toplamı = ekranda görünen öğrenci sayısı
  const shownCount = sections.reduce((sum, section) => sum + section.data.length, 0);
  const isSearching = query.trim().length > 0;

  // Silmeden önce onay soruyoruz
  const confirmDelete = (student: Student) => {
    Alert.alert(
      'Öğrenciyi sil',
      `${student.firstName} ${student.lastName} silinsin mi?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => {
            deleteStudent(student.id).catch((err: unknown) =>
              Alert.alert('Silinemedi', getErrorMessage(err)),
            );
          },
        },
      ],
    );
  };

  if (isLoading) {
    return <LoadingView message="Öğrenciler yükleniyor..." />;
  }

  const emptyMessage = error
    ? error
    : isSearching
      ? 'Aramanıza uygun öğrenci bulunamadı.'
      : 'Henüz öğrenci kaydı yok.';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.count}>
          {isSearching ? `${shownCount} / ${students.length} öğrenci` : `${students.length} öğrenci`}
        </Text>
        <CustomButton title="+ Yeni Öğrenci" onPress={() => navigation.navigate('AddStudent')} />
      </View>

      <SearchBar value={query} onChangeText={setQuery} placeholder="Ad, numara veya bölüm ara" />

      {/* SectionList: FlatList gibi çalışır ama kayıtları başlıklar altında gruplar */}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <StudentCard student={item} onLongPress={() => confirmDelete(item)} />
        )}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>
            {section.title} ({section.data.length})
          </Text>
        )}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          students.length > 0 ? (
            <Text style={styles.hint}>Silmek için öğrencinin üzerine basılı tutun.</Text>
          ) : undefined
        }
        ListEmptyComponent={<EmptyState message={emptyMessage} />}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
  },
  count: { fontSize: FONT_SIZES.md, color: COLORS.textMuted },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  hint: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, marginBottom: SPACING.xs },
  list: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.lg },
});
