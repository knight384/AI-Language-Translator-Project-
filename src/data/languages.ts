import type { Language, LanguageCode } from '../types';

/**
 * The six languages supported by the translator, in the order they
 * should appear in the dropdown menus.
 */
export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
];

/** Quick lookup map from language code to its metadata. */
export const LANGUAGE_MAP: Record<LanguageCode, Language> = LANGUAGES.reduce(
  (acc, lang) => {
    acc[lang.code] = lang;
    return acc;
  },
  {} as Record<LanguageCode, Language>,
);

/** Returns the display name for a language code, e.g. "Hindi". */
export function getLanguageName(code: LanguageCode): string {
  return LANGUAGE_MAP[code].name;
}
