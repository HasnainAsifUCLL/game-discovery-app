import { useColorScheme } from 'react-native';
import { useSettingsStore } from '../state/useSettingsStore';
import { darkColors, lightColors } from '../theme';
import type { Colors } from '../theme';

/** Tells whether the app is dark: the choice of the user, or the dark mode of the phone when the choice is 'system' (Story_012, Story_014). */
export function useIsDark(): boolean {
  const themeMode = useSettingsStore((state) => state.themeMode);
  const systemScheme = useColorScheme();
  return themeMode === 'dark' || (themeMode === 'system' && systemScheme === 'dark');
}

/** Gives the light or dark colours, depending on useIsDark (Story_012, Story_014). */
export function useColors(): Colors {
  return useIsDark() ? darkColors : lightColors;
}
