import { Redirect, Tabs } from 'expo-router';
import { Icon } from '../../src/components/primitives/Icon';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';

export default function AppLayout() {
  const colors = useColors();
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) return <Redirect href="/login" />;

  return (
    <Tabs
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
        name="settings"
        options={{
          title: t('tab.settings'),
          tabBarButtonTestID: 'tab-settings',
          tabBarIcon: ({ color, size }) => <Icon name="sliders" color={color} size={size} />,
        }}
      />
      <Tabs.Screen name="details/[id]" options={{ href: null }} />
    </Tabs>
  );
}
