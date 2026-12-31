import { Redirect, Tabs } from 'expo-router';
import { Icon } from '../../src/components/primitives/Icon';
import { useAuthStore } from '../../src/state/useAuthStore';
import { BackButton } from '../../src/components/BackButton';
import { SetupChoice } from '../../src/components/SetupChoice';
import { useSettingsStore } from '../../src/state/useSettingsStore';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';

/** Shows the three tabs (Discover, My Games and Profile; Settings and the question open from the profile) to a logged in user and sends everybody else to the login screen (Story_005). The first time on a phone the user first answers who the games are for (Story_053). */
export default function AppLayout() {
  const colors = useColors();
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setupDone = useSettingsStore((state) => state.setupDone);

  if (!isAuthenticated) return <Redirect href="/login" />;
  if (!setupDone) return <SetupChoice />;

  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        sceneStyle: { backgroundColor: colors.cream },
        headerStyle: { backgroundColor: colors.cream },
        headerShadowVisible: false,
        headerTintColor: colors.ink,
        tabBarActiveTintColor: colors.purple,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.line },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tab.discover'),
          tabBarButtonTestID: 'tab-discover',
          tabBarIcon: ({ color, size }) => <Icon name="compass" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="my-games"
        options={{
          title: t('tab.myGames'),
          tabBarButtonTestID: 'tab-my-games',
          tabBarIcon: ({ color, size }) => <Icon name="gamepad" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('tab.profile'),
          tabBarButtonTestID: 'tab-profile',
          tabBarIcon: ({ color, size }) => <Icon name="user" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{ href: null, title: t('tab.settings'), headerLeft: () => <BackButton /> }}
      />
      <Tabs.Screen
        name="setup"
        options={{ href: null, title: t('setup.screenTitle'), headerLeft: () => <BackButton /> }}
      />
      <Tabs.Screen
        name="details/[id]"
        options={{ href: null, title: t('details.title'), headerLeft: () => <BackButton /> }}
      />
    </Tabs>
  );
}
