import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Meeting } from '../data/meetings';
import { colors, spacing, radius, shadows, typography } from '../theme';
import { Ionicons } from '@expo/vector-icons';

interface MeetingCardProps {
  meeting: Meeting;
}

export const MeetingCard: React.FC<MeetingCardProps> = ({ meeting }) => {
  const isCompleted = meeting.status === 'completed';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.meetingTitle}>{meeting.title}</Text>
        <View style={[
          styles.statusBadge,
          isCompleted ? styles.completedBadge : styles.upcomingBadge
        ]}>
          <Text style={[
            styles.statusText,
            isCompleted ? styles.completedText : styles.upcomingText
          ]}>
            {isCompleted ? 'Selesai' : 'Mendatang'}
          </Text>
        </View>
      </View>

      <Text style={styles.courseName}>{meeting.courseName}</Text>
      <Text style={styles.topicText}>{meeting.topic}</Text>

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <View style={styles.infoCol}>
          <Ionicons name="calendar-outline" size={14} color={colors.textSecondary} style={styles.icon} />
          <Text style={styles.infoText}>{meeting.date}</Text>
        </View>
        <View style={styles.infoCol}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} style={styles.icon} />
          <Text style={styles.infoText}>{meeting.time}</Text>
        </View>
      </View>

      <View style={[styles.infoCol, styles.roomRow]}>
        <Ionicons name="location-outline" size={14} color={colors.accent} style={styles.icon} />
        <Text style={styles.roomText}>{meeting.room}</Text>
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
    marginBottom: spacing.sm,
  },
  meetingTitle: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.bold,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  completedBadge: {
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
  },
  upcomingBadge: {
    backgroundColor: 'rgba(77, 150, 255, 0.1)',
  },
  statusText: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.semibold,
  },
  completedText: {
    color: colors.accent,
  },
  upcomingText: {
    color: colors.primary,
  },
  courseName: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  topicText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textSecondary,
    lineHeight: typography.lineHeights.sm,
    marginBottom: spacing.md,
  },
  divider: {
    height: 1.5,
    backgroundColor: 'rgba(163, 177, 198, 0.15)',
    marginVertical: spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  infoCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roomRow: {
    marginTop: spacing.xs,
  },
  icon: {
    marginRight: spacing.sm,
  },
  infoText: {
    fontSize: typography.fontSizes.xs,
    color: colors.textSecondary,
    fontWeight: typography.fontWeights.medium,
  },
  roomText: {
    fontSize: typography.fontSizes.xs,
    color: colors.text,
    fontWeight: typography.fontWeights.semibold,
  },
});
