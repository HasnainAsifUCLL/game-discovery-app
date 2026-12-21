import { Pressable } from 'react-native';
import { Redirect, Tabs } from 'expo-router';
import { Text } from '../../src/components/primitives/Text';
import { TabIcon } from '../../src/components/TabIcon';
import { useAuthStore } from '../../src/state/useAuthStore';
import { colors } from '../../src/theme';

export default function AppLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  if (!isAuthenticated) return <Redirect href="/login" />;

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.cream },
        headerShadowVisible: false,
        headerTintColor: colors.ink,
        tabBarActiveTintColor: colors.purple,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.line },
        headerRight: () => (
          <Pressable
            onPress={() => void logout()}
            accessibilityRole="button"
            style={{ paddingHorizontal: 16, paddingVertical: 8 }}
            testID="logout-button"
          >
            <Text weight="bold" color={colors.purple}>Log out</Text>
          </Pressable>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Discover',
          tabBarIcon: ({ color, size }) => <TabIcon name="discover" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="my-games"
        options={{
          title: 'My Games',
          tabBarIcon: ({ color, size }) => <TabIcon name="games" color={color} size={size} />,
        }}
      />
      <Tabs.Screen name="details/[id]" options={{ href: null }} />
    </Tabs>
  );
}
