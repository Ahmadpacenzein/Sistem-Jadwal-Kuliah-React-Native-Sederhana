import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScheduleItem } from '../data/schedule';
import { colors, spacing, radius, shadows, typography } from '../theme';
import { Ionicons } from '@expo/vector-icons';

interface ScheduleCardProps {
  item: ScheduleItem;
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({ item }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.courseName}>{item.courseName}</Text>
        <Text style={styles.codeText}>{item.code}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Ionicons name="time" size={16} color={colors.primary} style={styles.icon} />
          <View>
            <Text style={styles.label}>Jam Kuliah</Text>
            <Text style={styles.value}>{item.time}</Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="location" size={16} color={colors.accent} style={styles.icon} />
          <View>
            <Text style={styles.label}>Ruangan</Text>
            <Text style={styles.value}>{item.room}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    borderWidth: 2,
    borderColor: colors.borderLight,
    ...shadows.clay,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  courseName: {
    flex: 1,
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
    marginRight: spacing.sm,
  },
  codeText: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.semibold,
    color: colors.textSecondary,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  divider: {
    height: 1.5,
    backgroundColor: 'rgba(163, 177, 198, 0.15)',
    marginVertical: spacing.md,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: spacing.sm,
    backgroundColor: colors.background,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  label: {
    fontSize: typography.fontSizes.xs,
    color: colors.textSecondary,
    fontWeight: typography.fontWeights.medium,
  },
  value: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
    marginTop: 2,
  },
});
