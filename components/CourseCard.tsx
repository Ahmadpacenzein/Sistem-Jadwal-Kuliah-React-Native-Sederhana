import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Course } from '../data/courses';
import { colors, spacing, radius, shadows, typography } from '../theme';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <View style={styles.card}>
      {/* Top accent light reflection border effect is handled by borderLight */}
      <View style={styles.header}>
        <View style={styles.codeBadge}>
          <Text style={styles.codeText}>{course.code}</Text>
        </View>
        <View style={styles.sksBadge}>
          <Text style={styles.sksText}>{course.sks} SKS</Text>
        </View>
      </View>
      
      <Text style={styles.title}>{course.name}</Text>
      
      <View style={styles.divider} />
      
      <View style={styles.footer}>
        <Text style={styles.lecturerLabel}>Dosen Pengampu</Text>
        <Text style={styles.lecturerValue}>{course.lecturer}</Text>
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
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  codeBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  codeText: {
    color: colors.primary,
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.semibold,
  },
  sksBadge: {
    backgroundColor: colors.accentLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  sksText: {
    color: colors.accent,
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.semibold,
  },
  title: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
    lineHeight: typography.lineHeights.lg,
    marginBottom: spacing.md,
  },
  divider: {
    height: 1.5,
    backgroundColor: 'rgba(163, 177, 198, 0.15)',
    marginVertical: spacing.sm,
  },
  footer: {
    marginTop: spacing.sm,
  },
  lecturerLabel: {
    fontSize: typography.fontSizes.xs,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    fontWeight: typography.fontWeights.medium,
  },
  lecturerValue: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.semibold,
    color: colors.text,
  },
});
