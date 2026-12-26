import { useEffect } from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Spinner } from '../src/components/primitives/Spinner';
import { Stack } from '../src/components/primitives/Stack';
import { useAuthStore } from '../src/state/useAuthStore';
import { useColors, useIsDark } from '../src/hooks/useColors';

/** Restores the session when the app starts and shows a loading indicator meanwhile (Story_003). */
export default function RootLayout() {
  const colors = useColors();
  const isDark = useIsDark();
  const isRestoring = useAuthStore((state) => state.isRestoring);
  const restore = useAuthStore((state) => state.restore);

  useEffect(() => {
    void restore();
  }, [restore]);

  return (
    <SafeAreaProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {isRestoring ? (
        <Stack flex={1} justify="center">
          <Spinner size="large" color={colors.purple} />
        </Stack>
      ) : (
        <Slot />
      )}
    </SafeAreaProvider>
  );
}
