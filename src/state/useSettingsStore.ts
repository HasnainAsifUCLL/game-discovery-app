import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { settingsStorage } from '../services/settingsStorage';

export type ThemeMode = 'system' | 'light' | 'dark';
export type LanguageChoice = 'system' | 'en' | 'nl';

interface SettingsState {
  themeMode: ThemeMode;
  language: LanguageChoice;
  remindersEnabled: boolean;
  setThemeMode: (themeMode: ThemeMode) => void;
  setLanguage: (language: LanguageChoice) => void;
  setRemindersEnabled: (remindersEnabled: boolean) => void;
  reset: () => void;
}

const defaultThemeMode: ThemeMode = 'system';
const defaultLanguage: LanguageChoice = 'system';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: defaultThemeMode,
      language: defaultLanguage,
      remindersEnabled: false,
      /** Sets the appearance choice (Story_012). */
      setThemeMode: (themeMode) => set({ themeMode }),
      /** Sets the language choice (Story_013). */
      setLanguage: (language) => set({ language }),
      /** Remembers whether the daily reminder is on (Story_016). */
      setRemindersEnabled: (remindersEnabled) => set({ remindersEnabled }),
      /** Puts appearance, language and the reminder switch back to the defaults (Story_015). */
      reset: () => set({ themeMode: defaultThemeMode, language: defaultLanguage, remindersEnabled: false }),
    }),
    {
      name: 'game-discovery-settings',
      storage: createJSONStorage(() => settingsStorage),
      partialize: (state) => ({
        themeMode: state.themeMode,
        language: state.language,
        remindersEnabled: state.remindersEnabled,
      }),
    },
  ),
);
