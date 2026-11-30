import { CalendarDays, Clock3, Edit3, Info, MapPin, UserRound } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import {
  AppButton,
  DataImage,
  Page,
  ScreenHeader,
} from '@/src/components/SharedUI';
import { getDoctor, getHospital } from '@/src/data/mockProvider';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import { formatLongDateLabel } from '@/src/utils/dates';
import { formatTime12Hour } from '@/src/utils/time';

export default function ReviewAppointmentScreen() {
  const router = useRouter();
  const { bookingDraft, patient, createAppointment } = useAppData();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const doctor = getDoctor(bookingDraft?.doctorId);
  const hospital = getHospital(doctor?.hospitalId);

  if (!bookingDraft || !bookingDraft.startTime || !doctor || !hospital) {
    return (
      <Page>
        <ScreenHeader title="Review your appointment" />
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Appointment details are incomplete</Text>
          <AppButton
            label="Choose a time"
            onPress={() => router.replace('/booking/select-slot')}
          />
        </View>
      </Page>
    );
  }

  const confirmAppointment = () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    const appointment = createAppointment();
    if (!appointment) {
      setIsSubmitting(false);
      Alert.alert(
        'Unable to confirm',
        'This time is no longer available. Please choose another date and time.',
      );
      return;
    }

    router.replace({
      pathname: '/booking/confirmation',
      params: { appointmentId: appointment.id },
    });
  };

  return (
    <Page
      footer={
        <View style={styles.footerContent}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Consultation total</Text>
            <Text style={styles.total}>₹{doctor.consultationFee}</Text>
          </View>
          <AppButton
            disabled={isSubmitting}
            label={isSubmitting ? 'Confirming...' : 'Confirm Appointment'}
            onPress={confirmAppointment}
          />
        </View>
      }
    >
      <ScreenHeader
        title="Review your appointment"
        subtitle="Make sure everything looks right."
        fallbackHref="/booking/select-slot"
      />

      <View style={styles.doctorCard}>
        <DataImage
          source={doctor.imageSource}
          alt={doctor.name}
          initials={doctor.name.slice(4, 6)}
          contentPosition="top"
          style={styles.doctorImage}
        />
        <View style={styles.doctorCopy}>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <Text style={styles.doctorDescription}>
            {doctor.specialty} · {doctor.experienceYears}+ yrs experience
          </Text>
          <Text style={styles.rating}>★ {doctor.rating.toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryHeading}>
          <Text style={styles.summaryTitle}>Booking summary</Text>
          <PressableEdit onPress={() => router.push('/booking/select-slot')} />
        </View>
        <SummaryRow
          icon={<MapPin size={17} color={colors.onSageTint} />}
          label="Hospital"
          value={`${hospital.name}, ${hospital.neighbourhood}`}
        />
        <SummaryRow
          icon={<CalendarDays size={17} color={colors.onSageTint} />}
          label="Date"
          value={formatLongDateLabel(bookingDraft.date)}
        />
        <SummaryRow
          icon={<Clock3 size={17} color={colors.onSageTint} />}
          label="Time"
          value={`${formatTime12Hour(bookingDraft.startTime)} – ${formatTime12Hour(bookingDraft.endTime)}`}
        />
        <SummaryRow
          icon={<UserRound size={17} color={colors.onSageTint} />}
          label="Patient"
          value={patient.name}
        />
        <View style={styles.appointmentType}>
          <Text style={styles.typeLabel}>Appointment type</Text>
          <Text style={styles.typeValue}>In-person Visit</Text>
        </View>
        <View style={styles.feeRow}>
          <Text style={styles.feeLabel}>Consultation fee</Text>
          <Text style={styles.feeValue}>₹{doctor.consultationFee}</Text>
        </View>
      </View>

      <View style={styles.helpful}>
        <View style={styles.helpfulIcon}>
          <Info size={17} color={colors.onSageTint} />
        </View>
        <View style={styles.helpfulCopy}>
          <Text style={styles.helpfulTitle}>Helpful visit details</Text>
          <Text style={styles.helpfulText}>
            Please arrive 10 minutes before your slot and carry any recent
            prescriptions or lab reports. Consultation fee is settled at the
            hospital desk.
          </Text>
        </View>
      </View>
    </Page>
  );
}

function PressableEdit({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Edit date and time"
      onPress={onPress}
      style={styles.edit}
    >
      <Edit3 size={14} color={colors.onSageTint} />
      <Text style={styles.editText}>Edit date & time</Text>
    </Pressable>
  );
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.summaryRow}>
      <View style={styles.summaryIcon}>{icon}</View>
      <View style={styles.summaryCopy}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  doctorCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
  },
  doctorImage: { borderRadius: radii.sm, height: 62, width: 62 },
  doctorCopy: { flex: 1, gap: spacing.xs },
  doctorName: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 15 },
  doctorDescription: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  rating: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 11 },
  summaryCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    gap: spacing.lg,
    padding: spacing.lg,
  },
  summaryHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  summaryTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 16 },
  edit: { alignItems: 'center', flexDirection: 'row', gap: spacing.xs, minHeight: 40 },
  editText: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 11 },
  summaryRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  summaryIcon: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.sm,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  summaryCopy: { flex: 1, gap: spacing.xs },
  rowLabel: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 10 },
  rowValue: { color: colors.text, fontFamily: typefaces.medium, fontSize: 12 },
  appointmentType: {
    backgroundColor: colors.surface,
    borderRadius: radii.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  typeLabel: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  typeValue: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 11 },
  feeRow: {
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
  },
  feeLabel: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 12 },
  feeValue: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  helpful: {
    alignItems: 'flex-start',
    backgroundColor: colors.paleCream,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
  },
  helpfulIcon: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.full,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  helpfulCopy: { flex: 1, gap: spacing.xs },
  helpfulTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 12 },
  helpfulText: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11, lineHeight: 17 },
  footerContent: { gap: spacing.md },
  totalRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 12 },
  total: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 18 },
  empty: { alignItems: 'center', gap: spacing.lg, paddingVertical: spacing.xxxl },
  emptyTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 16 },
});
