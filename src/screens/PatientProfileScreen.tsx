import { useState } from 'react';
import {
  Bell,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  Info,
  MapPin,
  UserRound,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { DataImage, Page, ScreenHeader } from '@/src/components/SharedUI';
import { useAppData } from '@/src/state/AppDataContext';
import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

export default function PatientProfileScreen() {
  const router = useRouter();
  const { patient } = useAppData();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <Page>
      <ScreenHeader title="My Profile" subtitle="Your account and preferences." />
      <View style={styles.profileCard}>
        <DataImage
          source={{ uri: patient.avatarUrl }}
          alt={`${patient.name} profile`}
          initials="AM"
          style={styles.avatar}
        />
        <View style={styles.profileCopy}>
          <Text style={styles.name}>{patient.name}</Text>
          <View style={styles.location}>
            <MapPin size={13} color={colors.secondaryText} />
            <Text style={styles.locationText}>{patient.location}</Text>
          </View>
          <Text style={styles.email}>{patient.email}</Text>
        </View>
      </View>

      <View style={styles.group}>
        <Text style={styles.groupLabel}>ACCOUNT</Text>
        <View style={styles.settingsCard}>
          <SettingRow
            icon={<UserRound size={18} color={colors.onSageTint} />}
            title="Personal Information"
            subtitle="Name, contact details"
            onPress={() => Alert.alert('Personal information', `${patient.name}\n${patient.email}`)}
          />
          <SettingRow
            icon={<CalendarIcon />}
            title="My Appointments"
            subtitle="View upcoming and past visits"
            onPress={() => router.push('/(tabs)/appointments')}
          />
          <SettingRow
            icon={<Bell size={18} color={colors.onSageTint} />}
            title="Notifications"
            subtitle={notificationsEnabled ? 'Appointment reminders on' : 'Reminders paused'}
            onPress={() =>
              setNotificationsEnabled((enabled) => !enabled)
            }
            trailing={
              <View
                style={[
                  styles.toggle,
                  notificationsEnabled && styles.toggleOn,
                ]}
              >
                <View
                  style={[
                    styles.toggleKnob,
                    notificationsEnabled && styles.toggleKnobOn,
                  ]}
                />
              </View>
            }
          />
          <SettingRow
            icon={<CircleHelp size={18} color={colors.onSageTint} />}
            title="Help & Support"
            subtitle="Get assistance"
            onPress={() =>
              Alert.alert('Help & Support', 'Contact us at support@tokenbuddy.example.')
            }
          />
          <SettingRow
            icon={<Info size={18} color={colors.onSageTint} />}
            title="About TokenBuddy"
            subtitle="Version 1.0 · Sample app"
            onPress={() =>
              Alert.alert('About TokenBuddy', 'A sample healthcare discovery experience.')
            }
          />
        </View>
      </View>

      <View style={styles.providerCard}>
        <View style={styles.providerHeading}>
          <Text style={styles.providerTag}>PROVIDER VIEW</Text>
          <Text style={styles.providerTitle}>Manage Doctor Availability</Text>
          <Text style={styles.providerSubtitle}>
            Update your appointment schedule.
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/provider/availability')}
          style={styles.openButton}
        >
          <Text style={styles.openText}>Open</Text>
          <ChevronRight size={17} color={colors.text} />
        </Pressable>
      </View>
    </Page>
  );
}

function CalendarIcon() {
  return <CalendarDays size={18} color={colors.onSageTint} />;
}

function SettingRow({
  icon,
  title,
  subtitle,
  onPress,
  trailing,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
  trailing?: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.settingRow}
    >
      <View style={styles.settingIcon}>{icon}</View>
      <View style={styles.settingCopy}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      {trailing ?? <ChevronRight size={17} color={colors.secondaryText} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.lg,
    padding: spacing.lg,
  },
  avatar: { borderRadius: radii.full, height: 76, width: 76 },
  profileCopy: { flex: 1, gap: spacing.xs },
  name: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 19 },
  location: { alignItems: 'center', flexDirection: 'row', gap: spacing.xs },
  locationText: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 12 },
  email: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  group: { gap: spacing.sm },
  groupLabel: { color: colors.secondaryText, fontFamily: typefaces.semibold, fontSize: 10, letterSpacing: 0.7 },
  settingsCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingRow: {
    alignItems: 'center',
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: spacing.md,
    minHeight: 72,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  settingIcon: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderRadius: radii.sm,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  settingCopy: { flex: 1, gap: spacing.xs },
  settingTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 13 },
  settingSubtitle: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  toggle: {
    backgroundColor: colors.border,
    borderRadius: radii.full,
    height: 24,
    justifyContent: 'center',
    padding: 3,
    width: 42,
  },
  toggleOn: { backgroundColor: colors.deepSage },
  toggleKnob: { backgroundColor: colors.card, borderRadius: radii.full, height: 18, width: 18 },
  toggleKnobOn: { alignSelf: 'flex-end' },
  providerCard: {
    alignItems: 'center',
    backgroundColor: colors.sageTint,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
  },
  providerHeading: { flex: 1, gap: spacing.xs },
  providerTag: { color: colors.onSageTint, fontFamily: typefaces.semibold, fontSize: 10 },
  providerTitle: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 15 },
  providerSubtitle: { color: colors.secondaryText, fontFamily: typefaces.regular, fontSize: 11 },
  openButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.full,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  openText: { color: colors.text, fontFamily: typefaces.semibold, fontSize: 12 },
});
