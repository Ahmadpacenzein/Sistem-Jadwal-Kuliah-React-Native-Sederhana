import React from 'react';
import { StyleSheet, SectionList, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { daySchedules, DaySection, ScheduleItem } from '../../data/schedule';
import { ScheduleCard } from '../../components/ScheduleCard';
import { colors, spacing, radius, shadows, typography } from '../../theme';
import { Ionicons } from '@expo/vector-icons';

export default function ScheduleScreen() {
  const renderItem = ({ item }: { item: ScheduleItem }) => {
    return <ScheduleCard item={item} />;
  };

  const renderSectionHeader = ({ section: { title } }: { section: DaySection }) => {
    // Determine the icon and color based on the day
    let iconName: 'calendar' | 'time' | 'sunny' = 'calendar';
    let bgHeader = colors.primaryLight;
    let textHeader = colors.primary;

    if (title === 'Selasa') {
      iconName = 'time';
      bgHeader = 'rgba(6, 182, 212, 0.1)';
      textHeader = colors.accent;
    } else if (title === 'Rabu') {
      iconName = 'sunny';
      bgHeader = 'rgba(245, 158, 11, 0.1)'; // soft orange
      textHeader = '#D97706'; // darker orange for readable text
    }

    return (
      <View style={styles.sectionHeaderOuter}>
        <View style={[styles.sectionHeader, { backgroundColor: bgHeader }]}>
          <Ionicons name={iconName} size={16} color={textHeader} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: textHeader }]}>{title}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <SectionList
        sections={daySchedules}
        keyExtractor={(item, index) => item.code + index}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false} // Disable sticky headers to keep the floating cards design look clean
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 100, // extra spacing so floating navigation bar does not cover content
  },
  sectionHeaderOuter: {
    marginTop: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.round,
    borderWidth: 1.5,
    borderColor: colors.white,
    ...shadows.clayPressed,
  },
  headerIcon: {
    marginRight: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.bold,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
