import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  HeartPulse,
  MapPin,
  Search,
  Star,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  AppButton,
  DataImage,
  LocationLine,
  Rating,
  SearchField,
  SectionTitle,
} from '@/src/components/SharedUI';
import {
  doctorMatchesSpecialty,
  doctors,
  hospitals,
  specialties,
} from '@/src/data/mockProvider';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

const FEATURE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAeLDZVFgLLw3NBJTMJ__cSAIzBwZ4zFquHKVVzpCsy_J1UJiZndPWsdilEqAqvQjmh0g0Qu6vEGV806bRLYgXaftlu0nxlnNtwGaJ318iCFyHVt1pd3tj2aWqLKs5WGy6eZaVg4UN8r_fnrg0q0JvNlgO522cbsGRmVe4kZKj-cPA-0QIuuLP23mo-DQ4RgLd71kx0PjlstQ0CYy4Lat4crL39Un-YtbOtKwIByG2Qi3Oa';
const HOSPITAL_SPECIALTY = ['Cardiology', 'Orthopedics', 'Neurology'];

export default function HomeScreen() {
  const router = useRouter();
  const { patient } = useAppData();
  const [query, setQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const visibleDoctors = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return doctors.filter((doctor) => {
      const matchesSpecialty =
        selectedSpecialty === 'All' ||
        doctorMatchesSpecialty(doctor, selectedSpecialty);
      const matchesQuery =
        !normalizedQuery ||
        doctor.name.toLowerCase().includes(normalizedQuery) ||
        doctor.specialty.toLowerCase().includes(normalizedQuery);
      return matchesSpecialty && matchesQuery;
    });
  }, [query, selectedSpecialty]);

  const visibleHospitals = hospitals.filter((hospital) => {
    const normalizedQuery = query.trim().toLowerCase();
    return (
      !normalizedQuery ||
      hospital.name.toLowerCase().includes(normalizedQuery) ||
      hospital.neighbourhood.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <View style={styles.locationButton}>
            <MapPin size={15} color={colors.onSageTint} />
            <View>
              <Text style={styles.locationCaption}>Your location</Text>
              <Text style={styles.locationValue}>{patient.location}</Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="View notifications"
            onPress={() => router.push('/(tabs)/appointments')}
            style={styles.iconButton}
          >
            <Bell size={19} color={colors.text} />
            <View style={styles.notificationDot} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            onPress={() => router.push('/(tabs)/profile')}
          >
            <DataImage
              uri={patient.avatarUrl}
              alt={`${patient.name} profile`}
              initials="AM"
              style={styles.patientAvatar}
            />
          </Pressable>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.greetingTitle}>Good morning, Johnson</Text>
          <Text style={styles.greetingSubtitle}>
            Let&apos;s find the right care for you.
          </Text>
        </View>

        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="Search hospitals, doctors, specialties..."
          accessibilityLabel="Search care"
        />

        <View style={styles.featuredCard}>
          <View style={styles.featuredCopy}>
            <View style={styles.trustedBadge}>
              <HeartPulse size={13} color={colors.onSageTint} />
              <Text style={styles.trustedText}>Trusted Network</Text>
            </View>
            <Text style={styles.featureTitle}>Your health, our priority.</Text>
            <Text style={styles.featureSubtitle}>
              Find trusted care, whenever you need it.
            </Text>
            <AppButton
              label="Explore doctors"
              onPress={() => router.push('/(tabs)/explore')}
              style={styles.featureButton}
              labelStyle={styles.featureButtonLabel}
              icon={<ArrowUpRight size={16} color={colors.white} />}
            />
          </View>
          <DataImage
            uri={FEATURE_IMAGE}
            alt="Healthcare professional"
            style={styles.featureImage}
            contentPosition="top"
          />
        </View>

        <View style={styles.section}>
          <SectionTitle
            title="Specialties"
            actionLabel="See all"
            onAction={() => router.push('/(tabs)/explore')}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.specialties}
          >
            {['All', ...specialties].map((specialty, index) => {
              const isSelected = selectedSpecialty === specialty;
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  key={specialty}
                  onPress={() => setSelectedSpecialty(specialty)}
                  style={[
                    styles.specialtyCard,
                    isSelected && styles.selectedSpecialtyCard,
                  ]}
                >
                  <View
                    style={[
                      styles.specialtyIcon,
                      index % 2 === 1 && styles.alternateSpecialtyIcon,
                    ]}
                  >
                    <HeartPulse
                      size={18}
                      color={colors.onSageTint}
                      strokeWidth={1.8}
                    />
                  </View>
                  <Text style={styles.specialtyText}>{specialty}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <SectionTitle
            title="Nearby hospitals"
            actionLabel="Explore all"
            onAction={() => router.push('/(tabs)/explore')}
          />
          <View style={styles.hospitalList}>
            {visibleHospitals.slice(0, 2).map((hospital) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`View ${hospital.name}`}
                key={hospital.id}
                onPress={() =>
                  router.push({
                    pathname: '/hospitals/[hospitalId]',
                    params: { hospitalId: hospital.id },
                  })
                }
                style={styles.hospitalCard}
              >
                <DataImage
                  uri={hospital.imageUrl}
                  alt={hospital.name}
                  style={styles.hospitalThumb}
                />
                <View style={styles.hospitalDetails}>
                  <View style={styles.hospitalTitleRow}>
                    <Text style={styles.hospitalName} numberOfLines={1}>
                      {hospital.name}
                    </Text>
                    <Rating rating={hospital.rating} />
                  </View>
                  <LocationLine>
                    {`${hospital.neighbourhood} · ${hospital.distanceKm} km`}
                  </LocationLine>
                  <Text style={styles.doctorCount}>
                    {hospital.doctorCount} doctors available
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle
            title="Recommended doctors"
            actionLabel="See all"
            onAction={() => router.push('/(tabs)/explore')}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.doctorList}
          >
            {visibleDoctors.slice(0, 4).map((doctor) => {
              const hospital = hospitals.find(
                (item) => item.id === doctor.hospitalId,
              );
              return (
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
                    uri={doctor.imageUrl}
                    alt={doctor.name}
                    initials={doctor.name.slice(4, 6)}
                    style={styles.doctorPhoto}
                    contentPosition="top"
                  />
                  <Text style={styles.doctorName} numberOfLines={1}>
                    {doctor.name}
                  </Text>
                  <Text style={styles.doctorSpecialty} numberOfLines={1}>
                    {doctor.specialty}
                  </Text>
                  <View style={styles.doctorStats}>
                    <Rating rating={doctor.rating} />
                    <Text style={styles.experience}>
                      {doctor.experienceYears}+ yrs
                    </Text>
                  </View>
                  <Text style={styles.doctorHospital} numberOfLines={1}>
                    {hospital?.name}
                  </Text>
                  <View style={styles.feeRow}>
                    <Text style={styles.fee}>
                      ₹{doctor.consultationFee} / visit
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.surface, flex: 1 },
  content: {
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: 130,
  },
  topRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
  locationButton: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  locationCaption: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 10,
  },
  locationValue: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 12,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    position: 'relative',
    width: 40,
  },
  notificationDot: {
    backgroundColor: colors.deepSage,
    borderColor: colors.card,
    borderRadius: radii.full,
    borderWidth: 1,
    height: 8,
    position: 'absolute',
    right: 8,
    top: 8,
    width: 8,
  },
  patientAvatar: { borderRadius: radii.full, height: 40, width: 40 },
  greeting: { gap: spacing.xs, marginTop: spacing.xs },
  greetingTitle: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 24,
    letterSpacing: -0.3,
  },
  greetingSubtitle: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 14,
  },
  featuredCard: {
    backgroundColor: '#E8EEE2',
    borderColor: '#DAE4D2',
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 178,
    overflow: 'hidden',
    padding: spacing.lg,
  },
  featuredCopy: { flex: 1, gap: spacing.sm, paddingRight: spacing.sm },
  trustedBadge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.card,
    borderRadius: radii.full,
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  trustedText: {
    color: colors.onSageTint,
    fontFamily: typefaces.semibold,
    fontSize: 10,
  },
  featureTitle: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 17,
    lineHeight: 23,
  },
  featureSubtitle: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  featureButton: {
    alignSelf: 'flex-start',
    minHeight: 37,
    paddingHorizontal: spacing.md,
  },
  featureButtonLabel: { fontSize: 11 },
  featureImage: {
    alignSelf: 'center',
    borderRadius: radii.md,
    height: 142,
    width: '36%',
  },
  section: { gap: spacing.md },
  specialties: { gap: spacing.md },
  specialtyCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    justifyContent: 'center',
    minHeight: 92,
    padding: spacing.sm,
    width: 96,
  },
  selectedSpecialtyCard: {
    borderColor: colors.deepSage,
    backgroundColor: colors.sageTint,
  },
  specialtyIcon: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  alternateSpecialtyIcon: { backgroundColor: colors.paleCream },
  specialtyText: {
    color: colors.text,
    fontFamily: typefaces.medium,
    fontSize: 10,
    textAlign: 'center',
  },
  hospitalList: { gap: spacing.md },
  hospitalCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  hospitalThumb: { borderRadius: radii.sm, height: 76, width: 76 },
  hospitalDetails: { flex: 1, gap: spacing.xs },
  hospitalTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    justifyContent: 'space-between',
  },
  hospitalName: {
    color: colors.text,
    flex: 1,
    fontFamily: typefaces.semibold,
    fontSize: 13,
  },
  doctorCount: {
    color: colors.onSageTint,
    fontFamily: typefaces.medium,
    fontSize: 11,
  },
  doctorList: { gap: spacing.md },
  doctorCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.xs,
    padding: spacing.md,
    width: 214,
  },
  doctorPhoto: {
    alignSelf: 'center',
    borderRadius: radii.full,
    height: 82,
    marginBottom: spacing.xs,
    width: 82,
  },
  doctorName: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 13,
  },
  doctorSpecialty: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 11,
  },
  doctorStats: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  experience: {
    color: colors.secondaryText,
    fontFamily: typefaces.medium,
    fontSize: 10,
  },
  doctorHospital: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 10,
  },
  feeRow: {
    borderTopColor: colors.border,
    borderTopWidth: 1,
    marginTop: spacing.xs,
    paddingTop: spacing.sm,
  },
  fee: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 12 },
});
