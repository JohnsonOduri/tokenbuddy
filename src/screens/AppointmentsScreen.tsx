import { useMemo, useState } from 'react';
import { CalendarDays, ChevronRight, Clock3, MapPin } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  DataImage,
  Page,
  ScreenHeader,
} from '@/src/components/SharedUI';
import { getDoctor, getHospital } from '@/src/data/mockProvider';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import type { Appointment } from '@/src/types/availability';
import { formatDateLabel, formatDateKey, startOfDay } from '@/src/utils/dates';
import { formatTimeRange } from '@/src/utils/time';

type AppointmentFilter = 'upcoming' | 'past';

export default function AppointmentsScreen() {
  const router = useRouter();
  const { appointments } = useAppData();
  const [filter, setFilter] = useState<AppointmentFilter>('upcoming');
  const todayKey = formatDateKey(startOfDay(new Date()));
  const visibleAppointments = useMemo(() => {
    return appointments
      .filter((appointment) =>
        filter === 'upcoming'
          ? appointment.status === 'confirmed' && appointment.date >= todayKey
          : appointment.status !== 'confirmed' || appointment.date < todayKey,
      )
      .sort((first, second) =>
        filter === 'upcoming'
          ? first.date.localeCompare(second.date) ||
            first.startTime.localeCompare(second.startTime)
          : second.date.localeCompare(first.date) ||
            second.startTime.localeCompare(first.startTime),
      );
  }, [appointments, filter, todayKey]);

  return (
    <Page>
      <ScreenHeader
        title="My appointments"
        subtitle="Keep track of your care in one place."
      />

      <View style={styles.tabs}>
        <FilterTab
          label="Upcoming"
          selected={filter === 'upcoming'}
          onPress={() => setFilter('upcoming')}
        />
        <FilterTab
          label="Past visits"
          selected={filter === 'past'}
          onPress={() => setFilter('past')}
        />
      </View>

      {visibleAppointments.length > 0 ? (
        <View style={styles.appointmentList}>
          {visibleAppointments.map((appointment) => (
            <AppointmentCard
              appointment={appointment}
              key={appointment.id}
              onPress={() =>
                router.push({
                  pathname: '/appointments/[appointmentId]',
                  params: { appointmentId: appointment.id },
                })
              }
            />
          ))}
        </View>
      ) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <CalendarDays size={26} color={colors.onSageTint} />
          </View>
          <Text style={styles.emptyTitle}>
            {filter === 'upcoming' ? 'Nothing on your calendar' : 'No past visits yet'}
          </Text>
          <Text style={styles.emptyText}>
            {filter === 'upcoming'
              ? 'When you book a visit, your appointment details will appear here.'
              : 'Completed and cancelled appointments will be listed here.'}
          </Text>
          {filter === 'upcoming' ? (
            <AppButton
              label="Find a doctor"
              onPress={() => router.push('/(tabs)/explore')}
            />
          ) : null}
        </View>
      )}
    </Page>
  );
}

function FilterTab({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.tab, selected && styles.selectedTab]}
    >
      <Text style={[styles.tabText, selected && styles.selectedTabText]}>
        {label}
      </Text>
    </Pressable>
  );
}

function AppointmentCard({
  appointment,
  onPress,
}: {
  appointment: Appointment;
  onPress: () => void;
}) {
  const doctor = getDoctor(appointment.doctorId);
  const hospital = getHospital(appointment.hospitalId);
  if (!doctor || !hospital) {
    return null;
  }

  const statusLabel =
    appointment.status === 'confirmed'
      ? 'CONFIRMED'
      : appointment.status === 'completed'
        ? 'COMPLETED'
        : 'CANCELLED';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${statusLabel} appointment with ${doctor.name} on ${formatDateLabel(appointment.date)}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.dateText}>{formatDateLabel(appointment.date)}</Text>
        <View
          style={[
            styles.status,
            appointment.status === 'cancelled' && styles.cancelledStatus,
            appointment.status === 'completed' && styles.completedStatus,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              appointment.status === 'cancelled' && styles.cancelledStatusText,
            ]}
          >
            {statusLabel}
          </Text>
        </View>
      </View>

      <View style={styles.doctorRow}>
        <DataImage
          source={doctor.imageSource}
          alt={doctor.name}
          initials={doctor.name.slice(4, 6)}
          contentPosition="top"
          style={styles.avatar}
        />
        <View style={styles.doctorCopy}>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <Text style={styles.specialty}>{doctor.specialty}</Text>
        </View>
        <ChevronRight size={18} color={colors.secondaryText} />
      </View>

      <View style={styles.detailRow}>
        <Clock3 size={15} color={colors.onSageTint} />
        <Text style={styles.detailText}>
          {formatTimeRange(appointment)}
        </Text>
      </View>
      <View style={styles.detailRow}>
        <MapPin size={15} color={colors.onSageTint} />
        <Text numberOfLines={1} style={styles.detailText}>
          {hospital.name} · {hospital.neighbourhood}
        </Text>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.reference}>Ref. {appointment.bookingReference}</Text>
        <Text style={styles.fee}>₹{appointment.consultationFee}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabs: {
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    flexDirection: 'row',
    padding: spacing.xs,
  },
  tab: {
    alignItems: 'center',
    borderRadius: radii.full,
    flex: 1,
    justifyContent: 'center',
    minHeight: 40,
  },
  selectedTab: { backgroundColor: colors.card },
  tabText: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 12 },
  selectedTabText: { color: colors.text, fontFamily: typefaces.semibold },
  appointmentList: { gap: spacing.md },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
  },
  cardPressed: { opacity: 0.88 },
  cardHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  dateText: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  status: { backgroundColor: colors.sageTint, borderRadius: radii.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  cancelledStatus: { backgroundColor: colors.errorContainer },
  completedStatus: { backgroundColor: colors.paleCream },
  statusText: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 8, letterSpacing: 0.4 },
  cancelledStatusText: { color: colors.onErrorContainer },
  doctorRow: { alignItems: 'center', borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', gap: spacing.md, paddingBottom: spacing.md },
  avatar: { borderRadius: radii.full, height: 52, width: 52 },
  doctorCopy: { flex: 1, gap: spacing.xs },
  doctorName: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 14 },
  specialty: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  detailRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
  detailText: { color: colors.secondaryText, flex: 1, fontFamily: typefaces.medium, fontSize: 11 },
  cardFooter: { alignItems: 'center', borderTopColor: colors.border, borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.md },
  reference: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 10 },
  fee: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  empty: { alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.xxxl },
  emptyIcon: { alignItems: 'center', backgroundColor: colors.sageTint, borderRadius: radii.full, height: 64, justifyContent: 'center', width: 64 },
  emptyTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 17, textAlign: 'center' },
  emptyText: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
