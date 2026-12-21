import { useColorScheme } from 'react-native';
import { useSettingsStore } from '../state/useSettingsStore';
import { darkColors, lightColors } from '../theme';
import type { Colors } from '../theme';

export function useIsDark(): boolean {
  const themeMode = useSettingsStore((state) => state.themeMode);
  const systemScheme = useColorScheme();
  return themeMode === 'dark' || (themeMode === 'system' && systemScheme === 'dark');
}

export function useColors(): Colors {
  return useIsDark() ? darkColors : lightColors;
}
