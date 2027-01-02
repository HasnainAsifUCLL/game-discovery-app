import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { settingsStorage } from '../services/settingsStorage';
import { DEFAULT_CHILD_AGE, DEFAULT_MAX_PEGI, pegiForAge } from '../utils/gameFilter';

export type ThemeMode = 'system' | 'light' | 'dark';
export type LanguageChoice = 'system' | 'en' | 'nl';
export type Audience = 'me' | 'child';

interface SettingsState {
  themeMode: ThemeMode;
  language: LanguageChoice;
  maxPegi: number;
  setupDone: boolean;
  audience: Audience;
  childAge: number;
  setThemeMode: (themeMode: ThemeMode) => void;
  setLanguage: (language: LanguageChoice) => void;
  setMaxPegi: (maxPegi: number) => void;
  completeSetup: (audience: Audience, childAge: number) => void;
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
      audience: 'me',
      childAge: DEFAULT_CHILD_AGE,
      /** Sets the appearance choice (Story_012). */
      setThemeMode: (themeMode) => set({ themeMode }),
      /** Sets the language choice (Story_013). */
      setLanguage: (language) => set({ language }),
      /** Sets the highest age rating (PEGI) of the games that are shown on Discover (Story_040). */
      setMaxPegi: (maxPegi) => set({ maxPegi }),
      /** Saves who the games are for. For a child the age limit becomes the PEGI that suits the age, for myself it is the highest one. The question is not asked again at the first login (Story_052, Story_053, Story_056). */
      completeSetup: (audience, childAge) =>
        set({ audience, childAge, maxPegi: audience === 'child' ? pegiForAge(childAge) : DEFAULT_MAX_PEGI, setupDone: true }),
      /** Puts appearance and language back to the defaults. The preferences and the answer of the first question stay (Story_015, Story_040, Story_053). */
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
        audience: state.audience,
        childAge: state.childAge,
      }),
    },
  ),
);
