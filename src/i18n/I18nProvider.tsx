import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import vi from './locales/vi';
import en from './locales/en';
import zh from './locales/zh';

const STORAGE_KEY = 'englisheasier-language';

const messages = {
  vi,
  en,
  zh,
} as const;

export type Language = keyof typeof messages;
type TranslationParams = Record<string, string | number>;

interface I18nContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, params?: TranslationParams) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;
  return Object.entries(params).reduce(
    (output, [key, value]) => output.split(`{${key}}`).join(String(value)),
    template
  );
}

function resolveLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'vi' || stored === 'en' || stored === 'zh') return stored;
  return 'vi';
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(resolveLanguage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key, params) => {
        const template = messages[language][key as keyof (typeof messages)[Language]]
          ?? messages.vi[key as keyof typeof messages.vi]
          ?? key;
        return interpolate(template, params);
      },
    }),
    [language]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
}
