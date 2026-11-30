import { Clock3, Trash2 } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOut,
} from 'react-native-reanimated';

import type { TimeSlot } from '@/src/types/availability';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import { formatTimeRange } from '@/src/utils/time';

type AvailabilitySlotListProps = {
  dateLabel: string;
  slots: readonly TimeSlot[];
  onRemove: (slotId: string) => void;
};

export function AvailabilitySlotList({
  dateLabel,
  slots,
  onRemove,
}: AvailabilitySlotListProps) {
  if (slots.length === 0) {
    return (
      <View style={styles.emptyState}>
        <View style={styles.emptyIcon}>
          <Clock3 size={23} color={colors.onSageTint} strokeWidth={1.8} />
        </View>
        <Text style={styles.emptyTitle}>No availability added yet.</Text>
        <Text style={styles.emptyDescription}>
          Add your first time slot to start accepting appointments.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {slots.map((slot) => (
        <Animated.View
          key={slot.id}
          entering={FadeInDown.duration(180)}
          exiting={FadeOut.duration(120)}
        >
          <View style={styles.slotCard}>
            <View style={styles.slotIcon}>
              <Clock3 size={18} color={colors.onSageTint} strokeWidth={1.9} />
            </View>
            <View style={styles.slotDetails}>
              <Text style={styles.timeRange}>{formatTimeRange(slot)}</Text>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.status}>Available</Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove ${formatTimeRange(slot)} on ${dateLabel}`}
              accessibilityHint="Removes only this availability slot."
              hitSlop={6}
              onPress={() => onRemove(slot.id)}
              style={styles.removeButton}
            >
              <Trash2
                size={17}
                color={colors.secondaryText}
                strokeWidth={1.9}
              />
            </Pressable>
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  slotCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    minHeight: 76,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  slotIcon: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  slotDetails: {
    flex: 1,
    gap: spacing.xs,
    minWidth: 0,
  },
  timeRange: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 14,
    fontVariant: ['tabular-nums'],
  },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  statusDot: {
    backgroundColor: colors.deepSage,
    borderRadius: radii.full,
    height: 6,
    width: 6,
  },
  status: {
    color: colors.onSageTint,
    fontFamily: typefaces.medium,
    fontSize: 11,
  },
  removeButton: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.full,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: colors.paleCream,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.xxl,
  },
  emptyIcon: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.full,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  emptyTitle: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 15,
    textAlign: 'center',
  },
  emptyDescription: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
});
