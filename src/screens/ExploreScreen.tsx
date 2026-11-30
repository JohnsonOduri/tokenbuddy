import { useMemo, useState } from 'react';
import { Filter, Search } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  DataImage,
  LocationLine,
  Rating,
  SearchField,
  ScreenHeader,
} from '@/src/components/SharedUI';
import { hospitals } from '@/src/data/mockProvider';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

const FILTERS = ['All', 'Nearby', 'Top Rated', 'Multi-specialty'];

export default function ExploreScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredHospitals = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return hospitals.filter((hospital) => {
      const matchesQuery =
        !normalizedQuery ||
        hospital.name.toLowerCase().includes(normalizedQuery) ||
        hospital.neighbourhood.toLowerCase().includes(normalizedQuery) ||
        hospital.specialties.some((specialty) =>
          specialty.toLowerCase().includes(normalizedQuery),
        );
      const matchesFilter =
        filter === 'All' ||
        (filter === 'Nearby' && hospital.distanceKm <= 4.2) ||
        (filter === 'Top Rated' && hospital.rating >= 4.8) ||
        (filter === 'Multi-specialty' && hospital.specialties.length >= 2);
      return matchesQuery && matchesFilter;
    });
  }, [filter, query]);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          title="Find your hospital"
          subtitle="Quality care, thoughtfully selected."
          trailing={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Hospital filters"
              onPress={() => setFilter(filter === 'All' ? 'Nearby' : 'All')}
              style={styles.filterButton}
            >
              <Filter size={18} color={colors.onSageTint} />
            </Pressable>
          }
        />

        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="Search hospitals or neighbourhoods..."
          accessibilityLabel="Search hospitals"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {FILTERS.map((item) => (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: item === filter }}
              key={item}
              onPress={() => setFilter(item)}
              style={[styles.chip, item === filter && styles.selectedChip]}
            >
              <Text
                style={[
                  styles.chipText,
                  item === filter && styles.selectedChipText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.resultCount}>
          {filteredHospitals.length}{' '}
          {filteredHospitals.length === 1 ? 'hospital' : 'hospitals'} nearby
        </Text>

        <View style={styles.list}>
          {filteredHospitals.map((hospital) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Open ${hospital.name}`}
              key={hospital.id}
              onPress={() =>
                router.push({
                  pathname: '/hospitals/[hospitalId]',
                  params: { hospitalId: hospital.id },
                })
              }
              style={styles.card}
            >
              <DataImage
                source={hospital.imageSource}
                alt={hospital.name}
                style={styles.image}
              />
              <View style={styles.cardContent}>
                <View style={styles.titleRow}>
                  <Text style={styles.name}>{hospital.name}</Text>
                  <Rating rating={hospital.rating} reviewCount={hospital.reviewCount} />
                </View>
                <LocationLine>
                  {`${hospital.neighbourhood}, Hyderabad · ${hospital.distanceKm} km`}
                </LocationLine>
                <Text style={styles.specialtyLine} numberOfLines={1}>
                  {hospital.specialties.join(', ')} · {hospital.doctorCount} doctors
                </Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.viewLabel}>View hospital</Text>
                  <Search size={16} color={colors.onSageTint} />
                </View>
              </View>
            </Pressable>
          ))}
          {filteredHospitals.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No hospitals found</Text>
              <Text style={styles.emptyCopy}>
                Try another hospital name or neighbourhood.
              </Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.surface, flex: 1 },
  content: {
    gap: spacing.xl,
    paddingBottom: 130,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  filterButton: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  filters: { gap: spacing.sm },
  chip: {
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
  resultCount: {
    color: colors.secondaryText,
    fontFamily: typefaces.medium,
    fontSize: 12,
    marginBottom: -spacing.md,
  },
  list: { gap: spacing.lg },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  image: { height: 150, width: '100%' },
  cardContent: { gap: spacing.sm, padding: spacing.lg },
  titleRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
  name: {
    color: colors.text,
    flex: 1,
    fontFamily: typefaces.semibold,
    fontSize: 16,
  },
  specialtyLine: {
    color: colors.onSageTint,
    fontFamily: typefaces.medium,
    fontSize: 12,
  },
  cardFooter: {
    alignItems: 'center',
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    paddingTop: spacing.md,
  },
  viewLabel: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 13 },
  empty: {
    alignItems: 'center',
    backgroundColor: colors.paleCream,
    borderRadius: radii.lg,
    gap: spacing.sm,
    padding: spacing.xxl,
  },
  emptyTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 16 },
  emptyCopy: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 13,
    textAlign: 'center',
  },
});
