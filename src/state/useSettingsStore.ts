import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { settingsStorage } from '../services/settingsStorage';

export type ThemeMode = 'system' | 'light' | 'dark';
export type LanguageChoice = 'system' | 'en' | 'nl';

interface SettingsState {
  themeMode: ThemeMode;
  language: LanguageChoice;
  setThemeMode: (themeMode: ThemeMode) => void;
  setLanguage: (language: LanguageChoice) => void;
  reset: () => void;
}

const defaultThemeMode: ThemeMode = 'system';
const defaultLanguage: LanguageChoice = 'system';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: defaultThemeMode,
      language: defaultLanguage,
      setThemeMode: (themeMode) => set({ themeMode }),
      setLanguage: (language) => set({ language }),
      reset: () => set({ themeMode: defaultThemeMode, language: defaultLanguage }),
    }),
    {
      name: 'game-discovery-settings',
      storage: createJSONStorage(() => settingsStorage),
      partialize: (state) => ({ themeMode: state.themeMode, language: state.language }),
    },
  ),
);
