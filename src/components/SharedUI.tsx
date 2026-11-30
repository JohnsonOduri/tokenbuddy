import { Image, type ImageSource } from 'expo-image';
import { ArrowLeft, MapPin, Star } from 'lucide-react-native';
import { useRouter, type Href } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

type PageProps = {
  children: React.ReactNode;
  footer?: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Page({ children, footer, contentStyle }: PageProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[styles.pageContent, contentStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
      {footer ? (
        <SafeAreaView edges={['bottom']} style={styles.footer}>
          {footer}
        </SafeAreaView>
      ) : null}
    </SafeAreaView>
  );
}

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  fallbackHref?: Href;
  trailing?: React.ReactNode;
};

export function ScreenHeader({
  title,
  subtitle,
  fallbackHref = '/(tabs)',
  trailing,
}: ScreenHeaderProps) {
  const router = useRouter();

  return (
    <View style={styles.screenHeader}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title ? `Go back from ${title}` : 'Go back'}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace(fallbackHref)
        }
        style={styles.backButton}
      >
        <ArrowLeft size={20} color={colors.text} />
      </Pressable>
      <View style={styles.screenHeaderCopy}>
        <Text style={styles.screenTitle} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.screenSubtitle}>{subtitle}</Text> : null}
      </View>
      {trailing}
    </View>
  );
}

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger';
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  icon,
  style,
  labelStyle,
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[`${variant}Button`],
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
        style,
      ]}
    >
      {icon}
      <Text
        style={[
          styles.buttonText,
          styles[`${variant}ButtonText`],
          labelStyle,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

type SectionTitleProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionTitle({
  title,
  actionLabel,
  onAction,
}: SectionTitleProps) {
  return (
    <View style={styles.sectionTitleRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          hitSlop={8}
        >
          <Text style={styles.sectionAction}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

type SearchFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  accessibilityLabel?: string;
};

export function SearchField({
  value,
  onChangeText,
  placeholder,
  accessibilityLabel = placeholder,
}: SearchFieldProps) {
  return (
    <View style={styles.searchField}>
      <TextInput
        accessibilityLabel={accessibilityLabel}
        autoCapitalize="none"
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.secondaryText}
        returnKeyType="search"
        style={styles.searchInput}
        value={value}
      />
    </View>
  );
}

type ChoiceChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export function ChoiceChip({ label, selected, onPress }: ChoiceChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected && styles.selectedChip]}
    >
      <Text style={[styles.chipText, selected && styles.selectedChipText]}>
        {label}
      </Text>
    </Pressable>
  );
}

type DataImageProps = {
  source: number | ImageSource;
  alt: string;
  style: StyleProp<ViewStyle>;
  initials?: string;
  contentPosition?: 'top' | 'center' | 'bottom';
};

export function DataImage({
  source,
  alt,
  style,
  initials,
  contentPosition = 'center',
}: DataImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.imageWrap, style]}>
      {!failed ? (
        <Image
          source={source}
          contentFit="cover"
          contentPosition={contentPosition}
          onError={() => setFailed(true)}
          accessibilityLabel={alt}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <View style={styles.imageFallback}>
          <Text style={styles.imageInitials}>{initials ?? alt.slice(0, 1)}</Text>
        </View>
      )}
    </View>
  );
}

type RatingProps = {
  rating: number;
  reviewCount?: string | number;
};

export function Rating({ rating, reviewCount }: RatingProps) {
  return (
    <View style={styles.rating}>
      <Star size={14} color="#A28028" fill="#F3D87B" strokeWidth={1.6} />
      <Text style={styles.ratingText}>
        {rating.toFixed(1)}
        {reviewCount ? ` (${reviewCount})` : ''}
      </Text>
    </View>
  );
}

export function LocationLine({ children }: { children: string }) {
  return (
    <View style={styles.locationLine}>
      <MapPin size={14} color={colors.secondaryText} strokeWidth={1.8} />
      <Text style={styles.locationText} numberOfLines={2}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  pageContent: {
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: 130,
  },
  footer: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
  screenHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  screenHeaderCopy: {
    flex: 1,
    gap: spacing.xs,
    minWidth: 0,
  },
  screenTitle: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 22,
    letterSpacing: -0.2,
  },
  screenSubtitle: {
    color: colors.secondaryText,
    fontFamily: typefaces.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  button: {
    alignItems: 'center',
    borderRadius: radii.full,
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: spacing.xl,
  },
  primaryButton: { backgroundColor: colors.text },
  secondaryButton: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
  quietButton: { backgroundColor: colors.sageTint },
  dangerButton: { backgroundColor: colors.error },
  buttonDisabled: { opacity: 0.45 },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  buttonText: { fontFamily: typefaces.semibold, fontSize: 14 },
  primaryButtonText: { color: colors.white },
  secondaryButtonText: { color: colors.text },
  quietButtonText: { color: colors.onSageTint },
  dangerButtonText: { color: colors.white },
  sectionTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 18,
  },
  sectionAction: {
    color: colors.onSageTint,
    fontFamily: typefaces.semibold,
    fontSize: 13,
  },
  searchField: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  searchInput: {
    color: colors.text,
    fontFamily: typefaces.regular,
    fontSize: 14,
    minHeight: 44,
  },
  chip: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  selectedChip: {
    backgroundColor: colors.deepSage,
    borderColor: colors.deepSage,
  },
  chipText: {
    color: colors.text,
    fontFamily: typefaces.medium,
    fontSize: 12,
  },
  selectedChipText: { color: colors.text, fontFamily: typefaces.semibold },
  imageWrap: {
    backgroundColor: colors.sageTint,
    overflow: 'hidden',
  },
  imageFallback: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    flex: 1,
    justifyContent: 'center',
  },
  imageInitials: {
    color: colors.onSageTint,
    fontFamily: typefaces.bold,
    fontSize: 20,
  },
  rating: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.full,
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  ratingText: {
    color: colors.onSageTint,
    fontFamily: typefaces.semibold,
    fontSize: 11,
  },
  locationLine: { alignItems: 'center', flexDirection: 'row', gap: spacing.xs },
  locationText: {
    color: colors.secondaryText,
    flex: 1,
    fontFamily: typefaces.regular,
    fontSize: 12,
  },
});
