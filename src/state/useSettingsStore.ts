import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { settingsStorage } from '../services/settingsStorage';
import { DEFAULT_MAX_PEGI } from '../utils/gameFilter';

export type ThemeMode = 'system' | 'light' | 'dark';
export type LanguageChoice = 'system' | 'en' | 'nl';

interface SettingsState {
  themeMode: ThemeMode;
  language: LanguageChoice;
  maxPegi: number;
  setupDone: boolean;
  setThemeMode: (themeMode: ThemeMode) => void;
  setLanguage: (language: LanguageChoice) => void;
  setMaxPegi: (maxPegi: number) => void;
  completeSetup: (maxPegi: number) => void;
  reset: () => void;
}

const defaultThemeMode: ThemeMode = 'system';
const defaultLanguage: LanguageChoice = 'system';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: defaultThemeMode,
      language: defaultLanguage,
      maxPegi: DEFAULT_MAX_PEGI,
      setupDone: false,
      /** Sets the appearance choice (Story_012). */
      setThemeMode: (themeMode) => set({ themeMode }),
      /** Sets the language choice (Story_013). */
      setLanguage: (language) => set({ language }),
      /** Sets the highest age rating (PEGI) of the games that are shown on Discover (Story_041). */
      setMaxPegi: (maxPegi) => set({ maxPegi }),
      /** Saves the answer of the first question (who the games are for) as the age limit, so the question is not asked again (Story_053, Story_054). */
      completeSetup: (maxPegi) => set({ maxPegi, setupDone: true }),
      /** Puts appearance and language back to the defaults. The preferences and the answer of the first question stay (Story_015, Story_041, Story_054). */
      reset: () => set({ themeMode: defaultThemeMode, language: defaultLanguage }),
    }),
    {
      name: 'game-discovery-settings',
      storage: createJSONStorage(() => settingsStorage),
      partialize: (state) => ({
        themeMode: state.themeMode,
        language: state.language,
        maxPegi: state.maxPegi,
        setupDone: state.setupDone,
      }),
    },
  ),
);
