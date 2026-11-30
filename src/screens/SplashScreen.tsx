import { useEffect } from 'react';
import { HeartPulse, ShieldCheck, Sparkles } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.replace('/(tabs)'), 2200);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.screen}>
      <View style={styles.topSpace} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="TokenBuddy home"
        onPress={() => router.replace('/(tabs)')}
        style={styles.brand}
      >
        <Animated.View entering={ZoomIn.duration(450)} style={styles.logo}>
          <HeartPulse size={42} color={colors.onSageTint} strokeWidth={1.7} />
          <View style={styles.logoSpark}>
            <Sparkles size={15} color={colors.deepSage} />
          </View>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(160).duration(450)} style={styles.brandCopy}>
          <Text style={styles.brandTitle}>TokenBuddy</Text>
          <Text style={styles.tagline}>Better care, closer to you.</Text>
        </Animated.View>
      </Pressable>

      <Animated.View entering={FadeInDown.delay(300).duration(450)} style={styles.bottom}>
        <View style={styles.trust}>
          <ShieldCheck size={17} color={colors.onSageTint} />
          <Text style={styles.trustText}>Trusted hospitals & specialists</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/(tabs)')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: '#FAF9F0',
    flex: 1,
    justifyContent: 'space-between',
    padding: spacing.xl,
  },
  topSpace: { height: 20 },
  brand: { alignItems: 'center', gap: spacing.xl },
  logo: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.xl,
    borderWidth: 1,
    height: 104,
    justifyContent: 'center',
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    width: 104,
  },
  logoSpark: { position: 'absolute', right: 18, top: 18 },
  brandCopy: { alignItems: 'center', gap: spacing.sm },
  brandTitle: {
    color: colors.text,
    fontFamily: typefaces.bold,
    fontSize: 31,
    letterSpacing: -0.5,
  },
  tagline: { color: colors.secondaryText, fontFamily: typefaces.medium, fontSize: 15 },
  bottom: { alignSelf: 'stretch', gap: spacing.lg, paddingBottom: spacing.xxl },
  trust: {
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  trustText: { color: colors.onSageTint, fontFamily: typefaces.medium, fontSize: 12 },
  button: {
    alignItems: 'center',
    backgroundColor: colors.text,
    borderRadius: radii.full,
    justifyContent: 'center',
    minHeight: 54,
  },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  buttonText: { color: colors.white, fontFamily: typefaces.semibold, fontSize: 15 },
});
