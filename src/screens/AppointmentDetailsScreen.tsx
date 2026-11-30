import { useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  ReceiptText,
  UserRound,
  X,
} from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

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
import { formatTimeRange } from '@/src/utils/time';

export default function AppointmentDetailsScreen() {
  const router = useRouter();
  const { appointmentId } = useLocalSearchParams<{ appointmentId: string }>();
  const { getAppointment, patient, cancelAppointment, beginBooking } = useAppData();
  const [confirmCancel, setConfirmCancel] = useState(false);
  const appointment = getAppointment(appointmentId);
  const doctor = getDoctor(appointment?.doctorId);
  const hospital = getHospital(appointment?.hospitalId);

  if (!appointment || !doctor || !hospital) {
    return (
      <Page>
        <ScreenHeader title="Appointment details" />
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Appointment not found</Text>
          <Text style={styles.emptyText}>
            This appointment may no longer be available.
          </Text>
          <AppButton
            label="View appointments"
            onPress={() => router.replace('/(tabs)/appointments')}
          />
        </View>
      </Page>
    );
  }

  const isConfirmed = appointment.status === 'confirmed';
  const statusLabel =
    appointment.status === 'confirmed'
      ? 'Confirmed'
      : appointment.status === 'completed'
        ? 'Completed'
        : 'Cancelled';

  const handleCancel = () => {
    cancelAppointment(appointment.id);
    setConfirmCancel(false);
  };

  const bookAgain = () => {
    beginBooking(doctor.id);
    router.push('/booking/select-slot');
  };

  return (
    <>
      <Page
        footer={
          isConfirmed ? (
            <AppButton
              label="Cancel appointment"
              variant="danger"
              onPress={() => setConfirmCancel(true)}
            />
          ) : (
            <AppButton label="Book another visit" onPress={bookAgain} />
          )
        }
      >
        <ScreenHeader
          title="Appointment details"
          fallbackHref="/(tabs)/appointments"
        />

        <View style={styles.statusCard}>
          <View style={styles.statusIcon}>
            <CheckCircle2 size={22} color={colors.onSageTint} />
          </View>
          <View style={styles.statusCopy}>
            <Text style={styles.statusTitle}>{statusLabel}</Text>
            <Text style={styles.statusSubtitle}>
              {appointment.status === 'confirmed'
                ? 'Your appointment is all set.'
                : appointment.status === 'completed'
                  ? 'We hope your visit went well.'
                  : 'This appointment has been cancelled.'}
            </Text>
          </View>
        </View>

        <View style={styles.doctorCard}>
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
            <Text style={styles.experience}>
              {doctor.experienceYears} years experience
            </Text>
          </View>
        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Visit information</Text>
          <DetailRow
            icon={<CalendarDays size={17} color={colors.onSageTint} />}
            label="Date"
            value={formatLongDateLabel(appointment.date)}
          />
          <DetailRow
            icon={<Clock3 size={17} color={colors.onSageTint} />}
            label="Time"
            value={formatTimeRange(appointment)}
          />
          <DetailRow
            icon={<MapPin size={17} color={colors.onSageTint} />}
            label="Hospital"
            value={`${hospital.name}, ${hospital.neighbourhood}`}
          />
          <DetailRow
            icon={<UserRound size={17} color={colors.onSageTint} />}
            label="Patient"
            value={patient.name}
          />
        </View>

        <View style={styles.referenceCard}>
          <View style={styles.referenceIcon}>
            <ReceiptText size={17} color={colors.onSageTint} />
          </View>
          <View style={styles.referenceCopy}>
            <Text style={styles.referenceTitle}>Booking reference</Text>
            <Text style={styles.referenceNumber}>{appointment.bookingReference}</Text>
          </View>
          <Text style={styles.fee}>₹{appointment.consultationFee}</Text>
        </View>
      </Page>

      <Modal
        animationType="fade"
        onRequestClose={() => setConfirmCancel(false)}
        transparent
        visible={confirmCancel}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close confirmation"
              onPress={() => setConfirmCancel(false)}
              style={styles.closeButton}
            >
              <X size={18} color={colors.secondaryText} />
            </Pressable>
            <View style={styles.cancelIcon}>
              <CalendarDays size={22} color={colors.error} />
            </View>
            <Text style={styles.modalTitle}>Cancel this appointment?</Text>
            <Text style={styles.modalText}>
              Your appointment with {doctor.name} on{' '}
              {formatLongDateLabel(appointment.date)} will be cancelled.
            </Text>
            <AppButton
              label="Yes, cancel appointment"
              variant="danger"
              onPress={handleCancel}
            />
            <AppButton
              label="Keep appointment"
              variant="secondary"
              onPress={() => setConfirmCancel(false)}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>{icon}</View>
      <View style={styles.detailCopy}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statusCard: { alignItems: 'center', backgroundColor: colors.sageTint, borderRadius: radii.md, flexDirection: 'row', gap: spacing.md, padding: spacing.lg },
  statusIcon: { alignItems: 'center', backgroundColor: colors.card, borderRadius: radii.full, height: 42, justifyContent: 'center', width: 42 },
  statusCopy: { flex: 1, gap: spacing.xs },
  statusTitle: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 14 },
  statusSubtitle: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  doctorCard: { alignItems: 'center', backgroundColor: colors.card, borderColor: colors.border, borderRadius: radii.lg, borderWidth: 1, flexDirection: 'row', gap: spacing.lg, padding: spacing.lg },
  avatar: { borderRadius: radii.full, height: 72, width: 72 },
  doctorCopy: { flex: 1, gap: spacing.xs },
  doctorName: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 16 },
  specialty: { color: colors.onSageTint, fontFamily: typefaces.medium, fontSize: 12 },
  experience: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  detailsCard: { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radii.lg, borderWidth: 1, gap: spacing.lg, padding: spacing.lg },
  sectionTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 16 },
  detailRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  detailIcon: { alignItems: 'center', backgroundColor: colors.sageTint, borderRadius: radii.sm, height: 38, justifyContent: 'center', width: 38 },
  detailCopy: { flex: 1, gap: spacing.xs },
  detailLabel: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 10 },
  detailValue: { color: colors.text, fontFamily: typefaces.medium, fontSize: 12 },
  referenceCard: { alignItems: 'center', backgroundColor: colors.card, borderColor: colors.border, borderRadius: radii.md, borderWidth: 1, flexDirection: 'row', gap: spacing.md, padding: spacing.lg },
  referenceIcon: { alignItems: 'center', backgroundColor: colors.sageTint, borderRadius: radii.sm, height: 38, justifyContent: 'center', width: 38 },
  referenceCopy: { flex: 1, gap: spacing.xs },
  referenceTitle: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 10 },
  referenceNumber: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 12 },
  fee: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 14 },
  empty: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxxl },
  emptyTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 17 },
  emptyText: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 12, textAlign: 'center' },
  modalBackdrop: { alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.42)', flex: 1, justifyContent: 'center', padding: spacing.xl },
  modalCard: { alignItems: 'center', backgroundColor: colors.card, borderRadius: radii.lg, gap: spacing.md, padding: spacing.xl, width: '100%' },
  closeButton: { alignSelf: 'flex-end', alignItems: 'center', justifyContent: 'center', height: 32, width: 32 },
  cancelIcon: { alignItems: 'center', backgroundColor: colors.errorContainer, borderRadius: radii.full, height: 54, justifyContent: 'center', width: 54 },
  modalTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 17, textAlign: 'center' },
  modalText: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
