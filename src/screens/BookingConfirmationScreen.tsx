import { useEffect } from 'react';
import { Check, CalendarDays, Clock3 } from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { AppButton, DataImage, Page } from '@/src/components/SharedUI';
import { getDoctor, getHospital } from '@/src/data/mockProvider';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import { formatLongDateLabel } from '@/src/utils/dates';
import { formatTime12Hour } from '@/src/utils/time';

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const { appointmentId } = useLocalSearchParams<{ appointmentId: string }>();
  const { getAppointment } = useAppData();
  const appointment = getAppointment(appointmentId);
  const doctor = getDoctor(appointment?.doctorId);
  const hospital = getHospital(appointment?.hospitalId);

  useEffect(() => {
    if (!appointment) {
      router.replace('/(tabs)/appointments');
    }
  }, [appointment, router]);

  if (!appointment || !doctor || !hospital) {
    return <View style={styles.screen} />;
  }

  return (
    <Page contentStyle={styles.content}>
      <View style={styles.confirmation}>
        <Animated.View entering={ZoomIn.duration(450)} style={styles.successOuter}>
          <View style={styles.successInner}>
            <Check size={38} color={colors.text} strokeWidth={2.2} />
          </View>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(100).duration(360)} style={styles.message}>
          <Text style={styles.title}>Appointment confirmed!</Text>
          <Text style={styles.description}>
            Your visit is scheduled. We&apos;re looking forward to helping you
            feel your best.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(180).duration(360)} style={styles.detailsCard}>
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
              <Text style={styles.doctorSpecialty}>
                {doctor.specialty} · {hospital.name}
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <CalendarDays size={16} color={colors.onSageTint} />
              <View>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>
                  {formatLongDateLabel(appointment.date)}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Clock3 size={16} color={colors.onSageTint} />
              <View>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>
                  {formatTime12Hour(appointment.startTime)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.reference}>
            <Text style={styles.referenceLabel}>Booking Reference</Text>
            <Text style={styles.referenceValue}>{appointment.bookingReference}</Text>
          </View>
        </Animated.View>
      </View>

      <View style={styles.actions}>
        <AppButton
          label="View Appointment"
          onPress={() =>
            router.replace({
              pathname: '/appointments/[appointmentId]',
              params: { appointmentId: appointment.id },
            })
          }
        />
        <AppButton
          label="Back to Home"
          variant="secondary"
          onPress={() => router.replace('/(tabs)')}
        />
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.surface, flex: 1 },
  content: { flexGrow: 1, justifyContent: 'space-between', paddingTop: spacing.xxxl },
  confirmation: { alignItems: 'center', gap: spacing.xl },
  successOuter: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 104,
    justifyContent: 'center',
    width: 104,
  },
  successInner: {
    alignItems: 'center',
    backgroundColor: colors.deepSage,
    borderRadius: radii.full,
    height: 72,
    justifyContent: 'center',
    width: 72,
  },
  message: { alignItems: 'center', gap: spacing.sm, maxWidth: 320 },
  title: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 24, textAlign: 'center' },
  description: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 13, lineHeight: 20, textAlign: 'center' },
  detailsCard: {
    alignSelf: 'stretch',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    gap: spacing.lg,
    padding: spacing.lg,
  },
  doctorRow: { alignItems: 'center', borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', gap: spacing.md, paddingBottom: spacing.md },
  avatar: { borderRadius: radii.full, height: 52, width: 52 },
  doctorCopy: { flex: 1, gap: spacing.xs },
  doctorName: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 14 },
  doctorSpecialty: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  detailRow: { flexDirection: 'row', gap: spacing.lg },
  detailItem: { alignItems: 'flex-start', flex: 1, flexDirection: 'row', gap: spacing.sm },
  detailLabel: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 10 },
  detailValue: { color: colors.text, fontFamily: typefaces.medium, fontSize: 11, marginTop: spacing.xs },
  reference: { alignItems: 'center', backgroundColor: colors.paleCream, borderRadius: radii.sm, flexDirection: 'row', justifyContent: 'space-between', padding: spacing.md },
  referenceLabel: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 11 },
  referenceValue: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 12, letterSpacing: 0.4 },
  actions: { gap: spacing.md, paddingTop: spacing.xl },
});
