import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { settingsStorage } from '../services/settingsStorage';

export type ThemeMode = 'system' | 'light' | 'dark';

interface SettingsState {
  themeMode: ThemeMode;
  setThemeMode: (themeMode: ThemeMode) => void;
  reset: () => void;
}

const defaultThemeMode: ThemeMode = 'system';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: defaultThemeMode,
      setThemeMode: (themeMode) => set({ themeMode }),
      reset: () => set({ themeMode: defaultThemeMode }),
    }),
    {
      name: 'game-discovery-settings',
      storage: createJSONStorage(() => settingsStorage),
      partialize: (state) => ({ themeMode: state.themeMode }),
    },
  ),
);
