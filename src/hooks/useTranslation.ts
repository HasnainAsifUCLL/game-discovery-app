import { isTranslationKey, translations } from '../i18n/translations';
import type { Language, TranslationKey } from '../i18n/translations';
import { useSettingsStore } from '../state/useSettingsStore';

type Params = Record<string, string | number>;

function systemLanguage(): Language {
  const locale = Intl.DateTimeFormat().resolvedOptions().locale;
  return locale.toLowerCase().startsWith('nl') ? 'nl' : 'en';
}

export function useLanguage(): Language {
  const choice = useSettingsStore((state) => state.language);
  return choice === 'system' ? systemLanguage() : choice;
}

export function useTranslation() {
  const language = useLanguage();

  const t = (key: TranslationKey, params: Params = {}): string => {
    let text = translations[language][key];
    for (const [name, value] of Object.entries(params)) {
      text = text.replace(`{${name}}`, String(value));
    }
    return text;
  };

  // Services throw an Error whose message is a translation key.
  const tError = (error: unknown): string =>
    error instanceof Error && isTranslationKey(error.message) ? t(error.message) : t('error.generic');

  return { t, tError, language };
}
