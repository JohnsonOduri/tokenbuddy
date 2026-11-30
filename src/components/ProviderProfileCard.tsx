import { Image } from 'expo-image';
import { MapPin, Stethoscope } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import type { Provider } from '@/src/types/availability';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

type ProviderProfileCardProps = {
  provider: Provider;
};

export function ProviderProfileCard({ provider }: ProviderProfileCardProps) {
  const initials = provider.name
    .replace(/^Dr\.\s*/i, '')
    .split(/\s+/)
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.card}>
      {provider.avatarUrl ? (
        <Image
          source={{ uri: provider.avatarUrl }}
          style={styles.avatar}
          contentFit="cover"
          accessibilityLabel={`${provider.name} profile`}
        />
      ) : (
        <View
          style={styles.avatarFallback}
          accessible
          accessibilityLabel={`${provider.name} initials`}
        >
          <Text style={styles.initials}>{initials}</Text>
        </View>
      )}

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {provider.name}
        </Text>
        <View style={styles.specialtyRow}>
          <Stethoscope size={14} color={colors.secondaryText} strokeWidth={2} />
          <Text style={styles.specialty} numberOfLines={1}>
            {provider.specialty}
          </Text>
        </View>
        <View style={styles.locationRow}>
          <MapPin size={13} color={colors.secondaryText} strokeWidth={2} />
          <Text style={styles.location} numberOfLines={1}>
            {provider.hospital} · {provider.location}
          </Text>
        </View>
      </View>

      <View style={styles.providerBadge}>
        <Text style={styles.providerLabel}>Provider</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  avatar: {
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 56,
    width: 56,
  },
  avatarFallback: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  initials: {
    color: colors.onSageTint,
    fontFamily: typefaces.bold,
    fontSize: 17,
  },
  details: {
    flex: 1,
    gap: spacing.xs,
    minWidth: 0,
  },
  name: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 15,
    letterSpacing: -0.1,
  },
  specialtyRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  specialty: {
    color: colors.secondaryText,
    flexShrink: 1,
    fontFamily: typefaces.medium,
    fontSize: 12,
  },
  locationRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  location: {
    color: colors.secondaryText,
    flexShrink: 1,
    fontFamily: typefaces.regular,
    fontSize: 11,
  },
  providerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  providerLabel: {
    color: colors.onSageTint,
    fontFamily: typefaces.semibold,
    fontSize: 10,
  },
});
