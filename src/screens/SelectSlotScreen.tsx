import { useMemo, useState } from 'react';
import { Clock3, Sun, Sunset, Sunrise } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppButton, DataImage, Page, ScreenHeader } from '@/src/components/SharedUI';
import { getDoctor, getDoctorAvailability, getHospital } from '@/src/data/mockProvider';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import type { TimeSlot } from '@/src/types/availability';
import {
  addDays,
  formatDateKey,
  formatDateLabel,
  formatMonthLabel,
  parseDateKey,
  startOfDay,
} from '@/src/utils/dates';
import { formatTime12Hour, formatTimeRange } from '@/src/utils/time';

const WEEK_SIZE = 7;

export default function SelectSlotScreen() {
  const router = useRouter();
  const { availabilityByDate, appointments, bookingDraft, updateBooking } =
    useAppData();
  const initialDate = parseDateKey(bookingDraft?.date ?? '') ?? addDays(startOfDay(new Date()), 1);
  const [windowStart, setWindowStart] = useState(() => startOfDay(initialDate));
  const [selectedDate, setSelectedDate] = useState(() =>
    formatDateKey(initialDate),
  );
  const [selectedTimeId, setSelectedTimeId] = useState(
    () =>
      bookingDraft?.startTime
        ? `${bookingDraft.doctorId}-${bookingDraft.date}-${bookingDraft.startTime}`
        : '',
  );
  const doctor = getDoctor(bookingDraft?.doctorId);
  const hospital = getHospital(doctor?.hospitalId);
  const dateKeys = useMemo(
    () =>
      Array.from({ length: WEEK_SIZE }, (_, index) =>
        formatDateKey(addDays(windowStart, index)),
      ),
    [windowStart],
  );
  const getAvailableSlots = (dateKey: string) => {
    const availableSlots = doctor
      ? doctor.id === 'arjun-mehta'
        ? availabilityByDate[dateKey] ?? []
        : getDoctorAvailability(doctor.id, dateKey)
      : [];
    return availableSlots.filter(
      (slot) =>
        !appointments.some(
          (appointment) =>
            appointment.status === 'confirmed' &&
            appointment.doctorId === doctor?.id &&
            appointment.date === dateKey &&
            appointment.startTime === slot.startTime,
        ),
    );
  };
  const slots = getAvailableSlots(selectedDate);
  const groupedSlots = [
    { title: 'Morning', icon: <Sunrise size={18} color={colors.onSageTint} />, range: [8 * 60, 12 * 60] },
    { title: 'Afternoon', icon: <Sun size={18} color={colors.onSageTint} />, range: [12 * 60, 17 * 60] },
    { title: 'Evening', icon: <Sunset size={18} color={colors.onSageTint} />, range: [17 * 60, 24 * 60] },
  ];

  const chooseDate = (dateKey: string) => {
    setSelectedDate(dateKey);
    setSelectedTimeId('');
    updateBooking({ date: dateKey, startTime: '', endTime: '' });
  };

  const chooseSlot = (slot: TimeSlot) => {
    setSelectedTimeId(slot.id);
    updateBooking({
      date: selectedDate,
      startTime: slot.startTime,
      endTime: slot.endTime,
    });
  };

  const shiftWeek = (amount: number) => {
    const nextStart = addDays(windowStart, amount);
    const today = startOfDay(new Date());
    const safeStart = nextStart < today ? today : nextStart;
    const selectableDate =
      safeStart.getDay() === 0 ? addDays(safeStart, 1) : safeStart;
    setWindowStart(safeStart);
    chooseDate(formatDateKey(selectableDate));
  };

  if (!bookingDraft || !doctor || !hospital) {
    return (
      <Page>
        <ScreenHeader title="Select date & time" />
        <EmptyBooking onExplore={() => router.replace('/(tabs)/explore')} />
      </Page>
    );
  }

  return (
    <Page
      footer={
        <View style={styles.footerContent}>
          <View style={styles.selectedSummary}>
            <Text style={styles.selectedLabel}>Selected appointment</Text>
            <Text style={styles.selectedValue}>
              {bookingDraft.startTime && bookingDraft.endTime
                ? `${formatDateLabel(selectedDate)} · ${formatTime12Hour(bookingDraft.startTime)} – ${formatTime12Hour(bookingDraft.endTime)}`
                : 'Choose a time to continue'}
            </Text>
          </View>
          <AppButton
            label="Continue"
            disabled={!bookingDraft.startTime || !bookingDraft.endTime}
            onPress={() => router.push('/booking/review')}
          />
        </View>
      }
    >
      <ScreenHeader
        title="Select date & time"
        fallbackHref={`/doctors/${doctor.id}`}
      />

      <View style={styles.doctorSummary}>
        <DataImage
          source={doctor.imageSource}
          alt={doctor.name}
          initials={doctor.name.slice(4, 6)}
          contentPosition="top"
          style={styles.doctorImage}
        />
        <View style={styles.doctorCopy}>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <Text style={styles.doctorSpecialty}>
            {doctor.specialty} · {hospital.name}
          </Text>
        </View>
        <Text style={styles.fee}>₹{doctor.consultationFee}</Text>
      </View>

      <View style={styles.calendarHeader}>
        <Text style={styles.month}>{formatMonthLabel(selectedDate)}</Text>
        <View style={styles.monthButtons}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Previous week"
            onPress={() => shiftWeek(-WEEK_SIZE)}
            style={styles.monthButton}
          >
            <Text style={styles.monthArrow}>‹</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Next week"
            onPress={() => shiftWeek(WEEK_SIZE)}
            style={styles.monthButton}
          >
            <Text style={styles.monthArrow}>›</Text>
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
          if (!date) return null;
          const isDisabled = date.getDay() === 0;
          const availableCount = getAvailableSlots(dateKey).length;
          const active = selectedDate === dateKey;
          const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
          const day = new Intl.DateTimeFormat('en-US', { day: 'numeric' }).format(date);
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${formatDateLabel(dateKey)}${isDisabled ? ', unavailable' : ''}`}
              accessibilityState={{ selected: active, disabled: isDisabled }}
              disabled={isDisabled}
              key={dateKey}
              onPress={() => chooseDate(dateKey)}
              style={[
                styles.dateCard,
                active && styles.selectedDate,
                isDisabled && styles.disabledDate,
              ]}
            >
              <Text style={[styles.weekday, active && styles.activeText, isDisabled && styles.disabledText]}>
                {weekday}
              </Text>
              <Text style={[styles.day, active && styles.activeText, isDisabled && styles.disabledText]}>
                {day}
              </Text>
              <Text style={[styles.slotCount, active && styles.activeText, isDisabled && styles.disabledText]}>
                {isDisabled
                  ? '—'
                  : `${availableCount} ${availableCount === 1 ? 'slot' : 'slots'}`}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {groupedSlots.map((group) => {
        const groupSlots = slots.filter((slot) => {
          const hour = Number(slot.startTime.slice(0, 2));
          const minutes = hour * 60 + Number(slot.startTime.slice(3, 5));
          return minutes >= group.range[0] && minutes < group.range[1];
        });

        return (
          <View key={group.title} style={styles.slotGroup}>
            <View style={styles.groupHeader}>
              {group.icon}
              <Text style={styles.groupTitle}>{group.title}</Text>
            </View>
            {groupSlots.length ? (
              <View style={styles.timeGrid}>
                {groupSlots.map((slot) => {
                  const selected = selectedTimeId === slot.id;
                  return (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${formatTime12Hour(slot.startTime)} to ${formatTime12Hour(slot.endTime)}`}
                      accessibilityState={{ selected }}
                      key={slot.id}
                      onPress={() => chooseSlot(slot)}
                      style={[styles.timeChip, selected && styles.selectedTimeChip]}
                    >
                      <Clock3 size={13} color={selected ? colors.onSageTint : colors.text} />
                      <Text style={[styles.timeText, selected && styles.selectedTimeText]}>
                        {formatTimeRange(slot)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : (
              <Text style={styles.noTimes}>No times available in this period.</Text>
            )}
          </View>
        );
      })}
    </Page>
  );
}

function EmptyBooking({ onExplore }: { onExplore: () => void }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>Choose a doctor first</Text>
      <Text style={styles.noTimes}>Select a doctor before booking a visit.</Text>
      <AppButton label="Explore doctors" onPress={onExplore} />
    </View>
  );
}

const styles = StyleSheet.create({
  doctorSummary: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  doctorImage: { borderRadius: radii.sm, height: 54, width: 54 },
  doctorCopy: { flex: 1, gap: spacing.xs },
  doctorName: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  doctorSpecialty: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 10 },
  fee: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  calendarHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  month: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 18 },
  monthButtons: { flexDirection: 'row', gap: spacing.xs },
  monthButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  monthArrow: { color: colors.text, fontFamily: typefaces.medium, fontSize: 22, lineHeight: 25 },
  dateList: { gap: spacing.sm },
  dateCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.xs,
    minHeight: 90,
    justifyContent: 'center',
    padding: spacing.sm,
    width: 70,
  },
  selectedDate: { backgroundColor: colors.deepSage, borderColor: colors.deepSage },
  disabledDate: { backgroundColor: colors.border },
  weekday: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 10 },
  day: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 17 },
  slotCount: { color: colors.onSageTint, fontFamily: typefaces.medium, fontSize: 8 },
  activeText: { color: colors.text },
  disabledText: { color: colors.secondaryText },
  slotGroup: { gap: spacing.sm },
  groupHeader: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
  groupTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 15 },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  timeChip: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    minHeight: 40,
    paddingHorizontal: spacing.md,
  },
  selectedTimeChip: { backgroundColor: colors.sageTint, borderColor: colors.deepSage },
  timeText: { color: colors.text, fontFamily: typefaces.medium, fontSize: 9 },
  selectedTimeText: { color: colors.onSageTint, fontFamily: typefaces.semibold },
  noTimes: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 12 },
  footerContent: { gap: spacing.md },
  selectedSummary: { gap: spacing.xs },
  selectedLabel: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 11 },
  selectedValue: { color: colors.text, fontFamily: typefaces.medium, fontSize: 12 },
  empty: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxxl },
  emptyTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 17 },
});
