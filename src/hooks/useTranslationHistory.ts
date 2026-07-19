import { useCallback, useState } from 'react';
import type { HistoryEntry, LanguageCode } from '../types';

const MAX_HISTORY_LENGTH = 5;

interface AddEntryInput {
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  sourceText: string;
  translatedText: string;
}

/**
 * Manages an in-memory (session-only) list of the most recent translations.
 * The list is capped at MAX_HISTORY_LENGTH entries, with the newest entry
 * first and the oldest entry evicted once the cap is exceeded.
 */
export function useTranslationHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const addEntry = useCallback((input: AddEntryInput) => {
    const newEntry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      sourceLang: input.sourceLang,
      targetLang: input.targetLang,
      sourceText: input.sourceText,
      translatedText: input.translatedText,
      timestamp: Date.now(),
    };

    setHistory((prev) => [newEntry, ...prev].slice(0, MAX_HISTORY_LENGTH));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return { history, addEntry, clearHistory };
}
