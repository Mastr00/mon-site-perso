export type Locale = 'fr' | 'en';

import type { fr } from '../locales/fr';
export type Translations = typeof fr;

export type LanguageContextValue = {
  locale: Locale;
  toggleLanguage: () => void;
  t: Translations;
};
