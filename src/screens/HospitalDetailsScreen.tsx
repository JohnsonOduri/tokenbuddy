import { useMemo, useState } from 'react';
import { Clock3, Heart, MapPin, Star } from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AppButton,
  DataImage,
  Rating,
  ScreenHeader,
  SectionTitle,
} from '@/src/components/SharedUI';
import {
  doctorMatchesSpecialty,
  getDoctorsForHospital,
  getHospital,
} from '@/src/data/mockProvider';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

export default function HospitalDetailsScreen() {
  const router = useRouter();
  const { hospitalId } = useLocalSearchParams<{ hospitalId: string }>();
  const hospital = getHospital(hospitalId);
  const doctors = useMemo(
    () => (hospital ? getDoctorsForHospital(hospital.id) : []),
    [hospital],
  );
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [isSaved, setIsSaved] = useState(false);

  if (!hospital) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>Hospital not found</Text>
        <AppButton
          label="Explore hospitals"
          onPress={() => router.replace('/(tabs)/explore')}
        />
      </View>
    );
  }

  const filteredDoctors =
    selectedSpecialty === 'All'
      ? doctors
      : doctors.filter((doctor) =>
          doctorMatchesSpecialty(doctor, selectedSpecialty),
        );

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <DataImage
            source={hospital.imageSource}
            alt={hospital.name}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <ScreenHeader
              title=""
              fallbackHref="/(tabs)/explore"
              trailing={
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={
                    isSaved ? 'Remove saved hospital' : 'Save hospital'
                  }
                  accessibilityState={{ selected: isSaved }}
                  onPress={() => setIsSaved((saved) => !saved)}
                  style={styles.favoriteButton}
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
        </View>

        <View style={styles.heading}>
          <Text style={styles.name}>{hospital.name}</Text>
          <View style={styles.metaRow}>
            <MapPin size={15} color={colors.secondaryText} />
            <Text style={styles.address}>{hospital.address}</Text>
          </View>
          <View style={styles.metaRow}>
            <Rating rating={hospital.rating} reviewCount={hospital.reviewCount} />
            <View style={styles.separator} />
            <Clock3 size={14} color={colors.onSageTint} />
            <Text style={styles.openText}>Open 24 Hours</Text>
          </View>
        </View>

        <Text style={styles.description}>{hospital.description}</Text>

        <View style={styles.stats}>
          <Stat value={String(hospital.doctorCount)} label="Doctors" />
          <Stat value={String(hospital.specialties.length)} label="Specialties" />
          <Stat value={hospital.rating.toFixed(1)} label="Rating" />
        </View>

        <View style={styles.section}>
          <SectionTitle title="Our Specialists" />
          <Text style={styles.sectionSubtitle}>At {hospital.name}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            {['All', ...hospital.specialties].map((specialty) => (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: selectedSpecialty === specialty }}
                key={specialty}
                onPress={() => setSelectedSpecialty(specialty)}
                style={[
                  styles.specialtyChip,
                  selectedSpecialty === specialty && styles.selectedChip,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedSpecialty === specialty && styles.selectedChipText,
                  ]}
                >
                  {specialty}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.doctorList}>
            {filteredDoctors.map((doctor) => (
              <Pressable
                accessibilityRole="button"
                key={doctor.id}
                onPress={() =>
                  router.push({
                    pathname: '/doctors/[doctorId]',
                    params: { doctorId: doctor.id },
                  })
                }
                style={styles.doctorCard}
              >
                <DataImage
                  source={doctor.imageSource}
                  alt={doctor.name}
                  initials={doctor.name.slice(4, 6)}
                  contentPosition="top"
                  style={styles.doctorImage}
                />
                <View style={styles.doctorInfo}>
                  <View style={styles.doctorTitleRow}>
                    <Text style={styles.doctorName} numberOfLines={1}>
                      {doctor.name}
                    </Text>
                    <Rating rating={doctor.rating} />
                  </View>
                  <Text style={styles.doctorSubtitle}>
                    {doctor.specialty} · {doctor.experienceYears} yrs exp.
                  </Text>
                  <Text style={styles.available}>Available for appointments</Text>
                  <Text style={styles.nextSlot}>₹{doctor.consultationFee} fee</Text>
                </View>
              </Pressable>
            ))}
            {filteredDoctors.length === 0 ? (
              <Text style={styles.noDoctors}>
                No listed sample doctors for this specialty yet.
              </Text>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.surface, flex: 1 },
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  hero: { height: 224, position: 'relative' },
  heroImage: { height: '100%', width: '100%' },
  heroOverlay: {
    left: spacing.xl,
    position: 'absolute',
    right: spacing.xl,
    top: spacing.xl,
  },
  favoriteButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.full,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  heading: { gap: spacing.sm, paddingHorizontal: spacing.xl },
  name: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 23 },
  metaRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
  address: {
    color: colors.secondaryText,
    flex: 1,
    fontFamily: typefaces.regular,
    fontSize: 12,
  },
  separator: {
    backgroundColor: colors.border,
    height: 18,
    marginHorizontal: spacing.xs,
    width: 1,
  },
  openText: { color: colors.onSageTint, fontFamily: typefaces.medium, fontSize: 12 },
  description: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 13,
    lineHeight: 20,
    paddingHorizontal: spacing.xl,
  },
  stats: {
    backgroundColor: colors.sageTint,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  stat: { alignItems: 'center', gap: spacing.xs },
  statValue: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 17 },
  statLabel: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 11 },
  section: { gap: spacing.md, paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  sectionSubtitle: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 12,
    marginTop: -spacing.sm,
  },
  chips: { gap: spacing.sm },
  specialtyChip: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  selectedChip: { backgroundColor: colors.deepSage, borderColor: colors.deepSage },
  chipText: { color: colors.text, fontFamily: typefaces.medium, fontSize: 12 },
  selectedChipText: { fontFamily: typefaces.semibold },
  doctorList: { gap: spacing.md },
  doctorCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  doctorImage: { borderRadius: radii.sm, height: 76, width: 76 },
  doctorInfo: { flex: 1, gap: spacing.xs },
  doctorTitleRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.xs },
  doctorName: { color: colors.text, flex: 1, fontFamily: typefaces.semibold, fontSize: 13 },
  doctorSubtitle: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  available: { color: colors.onSageTint, fontFamily: typefaces.medium, fontSize: 11 },
  nextSlot: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 11 },
  noDoctors: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 13,
    paddingVertical: spacing.lg,
    textAlign: 'center',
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
