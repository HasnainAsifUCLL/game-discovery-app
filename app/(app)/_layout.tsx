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
          tabBarIcon: ({ color, size, focused }) => (
            <Icon name={focused ? 'compass' : 'compass-outline'} color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="my-games"
        options={{
          title: t('tab.myGames'),
          tabBarIcon: ({ color, size, focused }) => (
            <Icon name={focused ? 'game-controller' : 'game-controller-outline'} color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tab.settings'),
          tabBarIcon: ({ color, size, focused }) => (
            <Icon name={focused ? 'options' : 'options-outline'} color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen name="details/[id]" options={{ href: null }} />
    </Tabs>
  );
}
