import { useEffect } from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Spinner } from '../src/components/primitives/Spinner';
import { Stack } from '../src/components/primitives/Stack';
import { useAuthStore } from '../src/state/useAuthStore';
import { colors } from '../src/theme';

export default function RootLayout() {
  const isRestoring = useAuthStore((state) => state.isRestoring);
  const restore = useAuthStore((state) => state.restore);

  useEffect(() => {
    void restore();
  }, [restore]);

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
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
