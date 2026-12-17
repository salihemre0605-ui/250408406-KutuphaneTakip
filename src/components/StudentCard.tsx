import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Student } from '../types';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

interface StudentCardProps {
  student: Student;
  onLongPress?: () => void; // karta basılı tutunca (silme için)
}

export default function StudentCard({ student, onLongPress }: StudentCardProps) {
  // Ad ve soyadın baş harfleri: "Ayşe Yılmaz" -> "AY"
  const initials = `${student.firstName[0] ?? ''}${student.lastName[0] ?? ''}`;

  return (
    <Pressable
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>
          {student.firstName} {student.lastName}
        </Text>
        <Text style={styles.detail}>
          {student.studentNo} · {student.department}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm,
  },
  pressed: { opacity: 0.7 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: { color: COLORS.primary, fontWeight: '700', fontSize: FONT_SIZES.md },
  info: { flex: 1 },
  name: { fontSize: FONT_SIZES.md, fontWeight: '600', color: COLORS.text },
  detail: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted, marginTop: SPACING.xs },
});
