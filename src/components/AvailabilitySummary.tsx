import { CalendarDays } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

type AvailabilitySummaryProps = {
  dateLabel: string;
  slotCount: number;
};

export function AvailabilitySummary({
  dateLabel,
  slotCount,
}: AvailabilitySummaryProps) {
  return (
    <View style={styles.card}>
      <View style={styles.dateDetails}>
        <View style={styles.labelRow}>
          <CalendarDays size={15} color={colors.onSageTint} strokeWidth={2} />
          <Text style={styles.label}>Available slots</Text>
        </View>
        <Text style={styles.date}>{dateLabel}</Text>
      </View>
      <View style={styles.countBadge}>
        <Text style={styles.count}>
          {slotCount} {slotCount === 1 ? 'slot' : 'slots'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  dateDetails: {
    gap: spacing.xs,
  },
  labelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  label: {
    color: colors.onSageTint,
    fontFamily: typefaces.semibold,
    fontSize: 12,
  },
  date: {
    color: colors.text,
    fontFamily: typefaces.regular,
    fontSize: 13,
  },
  countBadge: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  count: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 13,
  },
});
