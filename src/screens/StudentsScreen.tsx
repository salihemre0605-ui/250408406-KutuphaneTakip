import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { TabScreenProps } from '../navigation/types';
import { useLibrary } from '../context/LibraryContext';
import StudentCard from '../components/StudentCard';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

type Props = TabScreenProps<'Students'>;

export default function StudentsScreen({ navigation }: Props) {
  const { students } = useLibrary();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.count}>{students.length} öğrenci</Text>
        <CustomButton title="+ Yeni Öğrenci" onPress={() => navigation.navigate('AddStudent')} />
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <StudentCard student={item} />}
        ListEmptyComponent={<EmptyState message="Henüz öğrenci kaydı yok." />}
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
  list: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.lg },
});
