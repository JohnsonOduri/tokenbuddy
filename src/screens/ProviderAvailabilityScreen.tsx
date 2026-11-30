import { useMemo, useState } from 'react';
import { ArrowLeft, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AddTimeSlotModal } from '@/src/components/AddTimeSlotModal';
import { AvailabilitySlotList } from '@/src/components/AvailabilitySlotList';
import { AvailabilitySummary } from '@/src/components/AvailabilitySummary';
import { DateSelector } from '@/src/components/DateSelector';
import { ProviderProfileCard } from '@/src/components/ProviderProfileCard';
import { mockProvider } from '@/src/data/mockProvider';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import type { TimeSlot } from '@/src/types/availability';
import {
  addDays,
  formatDateKey,
  formatDateLabel,
  startOfDay,
} from '@/src/utils/dates';
import { sortTimeSlots } from '@/src/utils/time';

const DATE_WINDOW_SIZE = 5;

export default function ProviderAvailabilityScreen() {
  const router = useRouter();
  const [windowStart, setWindowStart] = useState(() => startOfDay(new Date()));
  const { availabilityByDate, addAvailabilitySlot, removeAvailabilitySlot } =
    useAppData();
  const dateKeys = useMemo(
    () =>
      Array.from({ length: DATE_WINDOW_SIZE }, (_, index) =>
        formatDateKey(addDays(windowStart, index)),
      ),
    [windowStart],
  );
  const [selectedDate, setSelectedDate] = useState(() => dateKeys[0] ?? '');
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);

  const visibleSlots = sortTimeSlots(availabilityByDate[selectedDate] ?? []);
  const selectedDateLabel = formatDateLabel(selectedDate);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(tabs)/profile');
  };

  const shiftDateWindow = (amount: number) => {
    const nextStart = addDays(windowStart, amount);
    setWindowStart(nextStart);
    setSelectedDate(formatDateKey(nextStart));
  };

  const addSlot = (slot: TimeSlot) => {
    addAvailabilitySlot(selectedDate, slot);
    setIsAddModalVisible(false);
  };

  const removeSlot = (slotId: string) => {
    removeAvailabilitySlot(selectedDate, slotId);
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right', 'bottom']}
      style={styles.safeArea}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back from Manage Availability"
            accessibilityHint="Returns to the previous screen."
            hitSlop={8}
            onPress={goBack}
            style={({ pressed }) => [
              styles.headerIcon,
              pressed && styles.backButtonPressed,
            ]}
          >
            <ArrowLeft size={20} color={colors.onSageTint} strokeWidth={1.9} />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.title}>Manage Availability</Text>
            <Text style={styles.subtitle}>
              Set the times you&apos;re available for appointments.
            </Text>
          </View>
        </View>

        <ProviderProfileCard provider={mockProvider} />

        <DateSelector
          dateKeys={dateKeys}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onShiftWindow={shiftDateWindow}
        />

        <AvailabilitySummary
          dateLabel={selectedDateLabel}
          slotCount={visibleSlots.length}
        />

        <View style={styles.listHeading}>
          <Text style={styles.listTitle}>Saved time slots</Text>
          <Text style={styles.listCaption}>For {selectedDateLabel}</Text>
        </View>
        <AvailabilitySlotList
          dateLabel={selectedDateLabel}
          slots={visibleSlots}
          onRemove={removeSlot}
        />

        <View style={styles.sampleNote}>
          <Text style={styles.sampleNoteText}>
            Sample provider · Changes are saved for this session only.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add a time slot"
          onPress={() => setIsAddModalVisible(true)}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
        >
          <Plus size={20} color={colors.white} strokeWidth={2.2} />
          <Text style={styles.addButtonText}>Add Time Slot</Text>
        </Pressable>
      </View>

      <AddTimeSlotModal
        dateKey={selectedDate}
        existingSlots={availabilityByDate[selectedDate] ?? []}
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        onSave={addSlot}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  content: {
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.md,
  },
  headerIcon: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 42,
    justifyContent: 'center',
    marginTop: spacing.xs,
    width: 42,
  },
  backButtonPressed: {
    opacity: 0.75,
  },
  headerCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 24,
    letterSpacing: -0.25,
    lineHeight: 31,
  },
  subtitle: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  listHeading: {
    gap: spacing.xs,
    marginBottom: -spacing.sm,
  },
  listTitle: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 17,
  },
  listCaption: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 12,
  },
  sampleNote: {
    alignItems: 'center',
    paddingTop: spacing.xs,
  },
  sampleNoteText: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 11,
    textAlign: 'center',
  },
  footer: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: colors.text,
    borderRadius: radii.full,
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    minHeight: 54,
    paddingHorizontal: spacing.xxl,
  },
  addButtonPressed: {
    opacity: 0.84,
    transform: [{ scale: 0.99 }],
  },
  addButtonText: {
    color: colors.white,
    fontFamily: typefaces.semibold,
    fontSize: 14,
  },
});
