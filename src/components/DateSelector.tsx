import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import { formatMonthLabel, parseDateKey } from '@/src/utils/dates';

type DateSelectorProps = {
  dateKeys: readonly string[];
  selectedDate: string;
  onSelectDate: (dateKey: string) => void;
  onShiftWindow: (amount: number) => void;
};

export function DateSelector({
  dateKeys,
  selectedDate,
  onSelectDate,
  onShiftWindow,
}: DateSelectorProps) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.month}>{formatMonthLabel(selectedDate)}</Text>
        <View style={styles.navigation}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Show previous five days"
            hitSlop={6}
            onPress={() => onShiftWindow(-5)}
            style={styles.arrowButton}
          >
            <ChevronLeft size={18} color={colors.text} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Show next five days"
            hitSlop={6}
            onPress={() => onShiftWindow(5)}
            style={styles.arrowButton}
          >
            <ChevronRight size={18} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dateList}
      >
        {dateKeys.map((dateKey) => {
          const date = parseDateKey(dateKey);
          if (!date) {
            return null;
          }

          const isSelected = dateKey === selectedDate;
          const weekday = new Intl.DateTimeFormat('en-US', {
            weekday: 'short',
          }).format(date);
          const day = new Intl.DateTimeFormat('en-US', {
            day: 'numeric',
          }).format(date);
          const accessibleDate = new Intl.DateTimeFormat('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          }).format(date);

          return (
            <Pressable
              key={dateKey}
              accessibilityRole="button"
              accessibilityLabel={`${accessibleDate}${isSelected ? ', selected' : ''}`}
              accessibilityState={{ selected: isSelected }}
              onPress={() => onSelectDate(dateKey)}
              style={[styles.dateCard, isSelected && styles.selectedDateCard]}
            >
              <Text
                style={[
                  styles.weekday,
                  isSelected && styles.selectedDateText,
                ]}
              >
                {weekday}
              </Text>
              <Text style={[styles.day, isSelected && styles.selectedDateText]}>
                {day}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  month: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 18,
  },
  navigation: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  arrowButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  dateList: {
    gap: spacing.sm,
    marginHorizontal: -spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  dateCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.xs,
    justifyContent: 'center',
    minHeight: 76,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    width: 64,
  },
  selectedDateCard: {
    backgroundColor: colors.deepSage,
    borderColor: colors.deepSage,
  },
  weekday: {
    color: colors.secondaryText,
    fontFamily: typefaces.semibold,
    fontSize: 11,
  },
  day: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 18,
  },
  selectedDateText: {
    color: colors.text,
  },
});
