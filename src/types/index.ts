/**
 * Supported language codes for the translator.
 * Restricting this to a union (rather than a generic string) means the
 * compiler will catch any typo or unsupported code at every call site.
 */
export type LanguageCode = 'en' | 'hi' | 'ta' | 'fr' | 'es' | 'de';

/**
 * Display metadata for a single language option.
 */
export interface Language {
  code: LanguageCode;
  name: string;
  /** Native/local spelling of the language name, shown alongside `name`. */
  nativeName: string;
}

/**
 * Per-language phrase translations, keyed by language code.
 * Every supported language must have an entry for a phrase to be valid.
 */
export type PhraseTranslations = Record<LanguageCode, string>;

/**
 * A single entry in the mock translation dataset.
 * `key` is the normalized (lowercase, trimmed) English phrase used for
 * dictionary lookups regardless of which language the user translates from.
 */
export interface TranslationEntry {
  key: string;
  translations: PhraseTranslations;
}

/**
 * The result of a translate() call.
 * `matched` tells the UI whether this came from the mock dataset or is a
 * fallback, so the UI can present it honestly.
 */
export interface TranslationResult {
  translatedText: string;
  matched: boolean;
}

/**
 * A single record in the translation history list.
 */
export interface HistoryEntry {
  id: string;
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  sourceText: string;
  translatedText: string;
  timestamp: number;
}
