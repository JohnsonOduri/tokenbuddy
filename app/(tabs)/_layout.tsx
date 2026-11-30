import { Tabs } from 'expo-router';
import {
  CalendarDays,
  Compass,
  House,
  UserRound,
} from 'lucide-react-native';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { ComponentProps } from 'react';

import { colors, radii, spacing, typefaces } from '@/src/theme/tokens';

const TAB_ITEMS = {
  index: { label: 'Home', Icon: House },
  explore: { label: 'Explore', Icon: Compass },
  appointments: { label: 'Bookings', Icon: CalendarDays },
  profile: { label: 'Profile', Icon: UserRound },
} as const;

type TabBarRender = NonNullable<ComponentProps<typeof Tabs>['tabBar']>;
type FloatingTabBarProps = Parameters<TabBarRender>[0];

function FloatingTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: FloatingTabBarProps) {
  return (
    <View style={[styles.barOuter, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const item = TAB_ITEMS[route.name as keyof typeof TAB_ITEMS];
          if (!item) {
            return null;
          }

          const focused = state.index === index;
          const { options } = descriptors[route.key];
          const Icon = item.Icon;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={options.tabBarAccessibilityLabel ?? item.label}
              accessibilityState={{ selected: focused }}
              onPress={() => {
                const event = emitter.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!focused && !event.defaultPrevented) {
                  navigateToTab(route.key);
                }
              }}
              onLongPress={() =>
                emitter.emit({ type: 'tabLongPress', target: route.key })
              }
              style={[styles.tab, focused && styles.tabActive]}
            >
              <Icon
                size={19}
                color={focused ? colors.text : '#F8F9F5'}
                strokeWidth={focused ? 2.2 : 1.8}
              />
              {focused ? <Text style={styles.tabLabel}>{item.label}</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.surface },
        lazy: true,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="appointments" options={{ title: 'Appointments' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  barOuter: {
    backgroundColor: 'transparent',
    bottom: 0,
    left: 0,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    position: 'absolute',
    right: 0,
  },
  bar: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.text,
    borderRadius: radii.full,
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
    maxWidth: 420,
    minHeight: 62,
    paddingHorizontal: spacing.sm,
    width: '100%',
  },
  tab: {
    alignItems: 'center',
    borderRadius: radii.full,
    flexDirection: 'row',
    gap: spacing.xs,
    height: 46,
    justifyContent: 'center',
    minWidth: 46,
    paddingHorizontal: spacing.md,
  },
  tabActive: {
    backgroundColor: colors.card,
    flexGrow: 1,
  },
  tabLabel: {
    color: colors.text,
    fontFamily: typefaces.semibold,
    fontSize: 12,
  },
});
