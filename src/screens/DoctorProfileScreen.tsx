import { useMemo, useState } from 'react';
import {
  Heart,
  Languages,
  MapPin,
  ShieldCheck,
  Star,
  UsersRound,
} from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AppButton,
  DataImage,
  Rating,
  ScreenHeader,
  SectionTitle,
} from '@/src/components/SharedUI';
import {
  getDoctor,
  getDoctorAvailability,
  getHospital,
} from '@/src/data/mockProvider';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';
import { addDays, formatDateKey } from '@/src/utils/dates';
import { formatTimeRange } from '@/src/utils/time';

export default function DoctorProfileScreen() {
  const router = useRouter();
  const { doctorId } = useLocalSearchParams<{ doctorId: string }>();
  const doctor = getDoctor(doctorId);
  const hospital = getHospital(doctor?.hospitalId);
  const {
    appointments,
    availabilityByDate,
    beginBooking,
    updateBooking,
  } = useAppData();
  const [isSaved, setIsSaved] = useState(false);
  const previewDates = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => addDays(new Date(), index + 1))
        .filter((date) => date.getDay() !== 0)
        .slice(0, 5),
    [],
  );
  const [selectedPreviewDate, setSelectedPreviewDate] = useState(() =>
    formatDateKey(previewDates[0] ?? addDays(new Date(), 1)),
  );
  const previewSlots =
    doctor?.id === 'arjun-mehta'
      ? availabilityByDate[selectedPreviewDate] ?? []
      : doctor
        ? getDoctorAvailability(doctor.id, selectedPreviewDate)
        : [];
  const availablePreviewSlots = previewSlots
    .filter(
      (slot) =>
        !appointments.some(
          (appointment) =>
            appointment.status === 'confirmed' &&
            appointment.doctorId === doctor?.id &&
            appointment.date === selectedPreviewDate &&
            appointment.startTime === slot.startTime,
        ),
    )
    .slice(0, 3);

  if (!doctor || !hospital) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>Doctor not found</Text>
        <AppButton label="Go to Explore" onPress={() => router.replace('/(tabs)/explore')} />
      </View>
    );
  }

  const startBooking = () => {
    beginBooking(doctor.id);
    router.push('/booking/select-slot');
  };

  const startBookingForSlot = (slot: (typeof availablePreviewSlots)[number]) => {
    beginBooking(doctor.id);
    updateBooking({
      date: selectedPreviewDate,
      startTime: slot.startTime,
      endTime: slot.endTime,
    });
    router.push('/booking/select-slot');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <DataImage
            source={doctor.imageSource}
            alt={doctor.name}
            initials={doctor.name.slice(4, 6)}
            contentPosition="top"
            style={styles.portrait}
          />
          <View style={styles.heroHeader}>
            <ScreenHeader
              title=""
              fallbackHref="/(tabs)"
              trailing={
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={isSaved ? 'Remove saved doctor' : 'Save doctor'}
                  accessibilityState={{ selected: isSaved }}
                  onPress={() => setIsSaved((saved) => !saved)}
                  style={styles.favorite}
                >
                  <Heart
                    size={19}
                    color={isSaved ? colors.error : colors.text}
                    fill={isSaved ? colors.error : 'transparent'}
                  />
                </Pressable>
              }
            />
          </View>
          <View style={styles.priceBadge}>
            <Text style={styles.price}>₹{doctor.consultationFee}</Text>
            <Text style={styles.priceLabel}>/ consultation</Text>
          </View>
        </View>

        <View style={styles.profileHeading}>
          <Text style={styles.specialty}>{doctor.specialty}</Text>
          <Text style={styles.name}>{doctor.name}</Text>
          <View style={styles.headingMeta}>
            <Rating rating={doctor.rating} reviewCount={`${doctor.reviewCount} reviews`} />
            <Text style={styles.qualification}>{doctor.qualification}</Text>
          </View>
        </View>

        <View style={styles.stats}>
          <DoctorStat
            icon={<ShieldCheck size={18} color={colors.onSageTint} />}
            value={`${doctor.experienceYears}+ Years`}
            label="Experience"
          />
          <DoctorStat
            icon={<UsersRound size={18} color={colors.onSageTint} />}
            value={doctor.patientsTreated}
            label="Patients treated"
          />
          <DoctorStat
            icon={<Star size={18} color="#A28028" fill="#F3D87B" />}
            value={doctor.rating.toFixed(1)}
            label="Rating"
          />
        </View>

        <View style={styles.hospitalCard}>
          <View style={styles.hospitalIcon}>
            <MapPin size={18} color={colors.onSageTint} />
          </View>
          <View style={styles.hospitalCopy}>
            <Text style={styles.hospitalName}>{hospital.name}</Text>
            <Text style={styles.hospitalLocation}>{hospital.neighbourhood}</Text>
          </View>
        </View>

        <View style={styles.languages}>
          <Languages size={17} color={colors.onSageTint} />
          <Text style={styles.languagesText}>
            Speaks {doctor.languages.join(', ')}
          </Text>
        </View>

        <View style={styles.about}>
          <SectionTitle title="About doctor" />
          <Text style={styles.aboutText}>{doctor.about}</Text>
        </View>

        <View style={styles.schedule}>
          <SectionTitle
            title="Next available"
            actionLabel="Full schedule"
            onAction={startBooking}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dateList}
          >
            {previewDates.map((date) => {
              const dateKey = formatDateKey(date);
              const weekday = new Intl.DateTimeFormat('en-US', {
                weekday: 'short',
              }).format(date);
              const day = new Intl.DateTimeFormat('en-US', {
                day: 'numeric',
              }).format(date);
              return (
                <Pressable
                  accessibilityRole="button"
                  key={dateKey}
                  accessibilityState={{ selected: selectedPreviewDate === dateKey }}
                  onPress={() => setSelectedPreviewDate(dateKey)}
                  style={[
                    styles.dateCard,
                    selectedPreviewDate === dateKey && styles.selectedDate,
                  ]}
                >
                  <Text style={styles.dateWeekday}>{weekday}</Text>
                  <Text style={styles.dateDay}>{day}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <View style={styles.previewTimes}>
            {availablePreviewSlots.map((slot) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Book ${slot.startTime} to ${slot.endTime}`}
                key={slot.id}
                onPress={() => startBookingForSlot(slot)}
                style={styles.timePill}
              >
                <Text style={styles.timeText}>{formatTimeRange(slot)}</Text>
              </Pressable>
            ))}
            {availablePreviewSlots.length === 0 ? (
              <Text style={styles.noPreviewSlots}>
                No sample times for this date. Choose another day.
              </Text>
            ) : null}
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <AppButton label="Book Appointment" onPress={startBooking} />
      </View>
    </SafeAreaView>
  );
}

function DoctorStat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <View style={styles.stat}>
      <View style={styles.statIcon}>{icon}</View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.surface, flex: 1 },
  content: { gap: spacing.lg, paddingBottom: spacing.xxl },
  hero: { height: 290, position: 'relative' },
  portrait: { height: '100%', width: '100%' },
  heroHeader: { left: spacing.xl, position: 'absolute', right: spacing.xl, top: spacing.xl },
  favorite: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.full,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  priceBadge: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    bottom: spacing.md,
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    position: 'absolute',
    right: spacing.xl,
  },
  price: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 15 },
  priceLabel: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 10 },
  profileHeading: { gap: spacing.xs, paddingHorizontal: spacing.xl },
  specialty: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 12 },
  name: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 23 },
  headingMeta: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
  qualification: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 11 },
  stats: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  stat: { alignItems: 'center', flex: 1, gap: spacing.xs },
  statIcon: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  statValue: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  statLabel: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 9 },
  hospitalCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    marginHorizontal: spacing.xl,
    padding: spacing.md,
  },
  hospitalIcon: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.sm,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  hospitalCopy: { gap: spacing.xs },
  hospitalName: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  hospitalLocation: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  languages: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginHorizontal: spacing.xl,
  },
  languagesText: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 12 },
  about: { gap: spacing.md, paddingHorizontal: spacing.xl },
  aboutText: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 13, lineHeight: 21 },
  schedule: { gap: spacing.md, paddingHorizontal: spacing.xl },
  dateList: { gap: spacing.sm },
  dateCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.xs,
    paddingVertical: spacing.md,
    width: 58,
  },
  selectedDate: { backgroundColor: colors.deepSage, borderColor: colors.deepSage },
  dateWeekday: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 10 },
  dateDay: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 16 },
  previewTimes: { flexDirection: 'row', gap: spacing.sm },
  timePill: {
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  timeText: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 11 },
  noPreviewSlots: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  footer: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    padding: spacing.lg,
  },
  notFound: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    flex: 1,
    gap: spacing.lg,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  notFoundTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 20 },
});
