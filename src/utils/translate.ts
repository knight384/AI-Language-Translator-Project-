import type { LanguageCode, TranslationResult } from '../types';
import { MOCK_TRANSLATIONS } from '../data/mockTranslations';

/**
 * Normalizes input text for dictionary lookups: trims whitespace, collapses
 * internal whitespace, lowercases, and strips a single trailing punctuation
 * mark (so "Hello!" and "hello" both match the "hello" entry).
 */
function normalize(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,!?¿¡]+$/g, '');
}

/**
 * Builds a reverse lookup map once per source language on demand:
 * normalized phrase (in that language) -> dataset entry.
 * This lets the user type a phrase in *any* supported language (not just
 * English) and still get a match, since each entry already stores every
 * language's version of the phrase.
 */
function findEntry(normalizedText: string, sourceLang: LanguageCode) {
  return MOCK_TRANSLATIONS.find((entry) => {
    const phraseInSourceLang = entry.translations[sourceLang];
    return normalize(phraseInSourceLang) === normalizedText;
  });
}

/**
 * Translates `text` from `sourceLang` to `targetLang` using the mock
 * dictionary only. No network calls, no real translation engine.
 *
 * Behavior:
 * - If sourceLang === targetLang, the input is returned unchanged (matched: true).
 * - If the normalized input matches a dataset entry's phrase in sourceLang,
 *   the corresponding targetLang phrase is returned (matched: true).
 * - Otherwise, a clearly labeled fallback string is returned (matched: false)
 *   so the UI can be honest about the simulation's limits.
 */
export async function translate(
  text: string,
  sourceLang: LanguageCode,
  targetLang: LanguageCode,
): Promise<TranslationResult> {
  // Simulate async latency so the UI can show a realistic loading state.
  await new Promise((resolve) => setTimeout(resolve, 500));

  const trimmed = text.trim();
  if (!trimmed) {
    return { translatedText: '', matched: false };
  }

  if (sourceLang === targetLang) {
    return { translatedText: trimmed, matched: true };
  }

  const normalized = normalize(trimmed);
  const entry = findEntry(normalized, sourceLang);

  if (entry) {
    return { translatedText: entry.translations[targetLang], matched: true };
  }

  return {
    translatedText: `[Mock translation unavailable for this phrase]`,
    matched: false,
  };
}
