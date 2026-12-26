import { isTranslationKey, translations } from '../i18n/translations';
import type { Language, TranslationKey } from '../i18n/translations';
import { useSettingsStore } from '../state/useSettingsStore';

type Params = Record<string, string | number>;

/** Gives the language of the phone: Dutch when it starts with 'nl', English for everything else (Story_014). */
function systemLanguage(): Language {
  const locale = Intl.DateTimeFormat().resolvedOptions().locale;
  return locale.toLowerCase().startsWith('nl') ? 'nl' : 'en';
}

/** Gives the language in use: the choice of the user, or the language of the phone when the choice is 'system' (Story_013, Story_014). */
export function useLanguage(): Language {
  const choice = useSettingsStore((state) => state.language);
  return choice === 'system' ? systemLanguage() : choice;
}

/** Gives the translation functions for the language in use (Story_013). */
export function useTranslation() {
  const language = useLanguage();

  const t = (key: TranslationKey, params: Params = {}): string => {
    let text = translations[language][key];
    for (const [name, value] of Object.entries(params)) {
      text = text.replace(`{${name}}`, String(value));
    }
    return text;
  };

  const tError = (error: unknown): string =>
    error instanceof Error && isTranslationKey(error.message) ? t(error.message) : t('error.generic');

  return { t, tError, language };
}
