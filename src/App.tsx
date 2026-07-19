import { useCallback, useEffect, useState } from 'react';
import { Languages } from 'lucide-react';
import type { HistoryEntry, LanguageCode } from './types';
import { translate } from './utils/translate';
import { useTranslationHistory } from './hooks/useTranslationHistory';

import LanguageSelector from './components/LanguageSelector';
import SwapButton from './components/SwapButton';
import TextInputPanel from './components/TextInputPanel';
import ResultPanel from './components/ResultPanel';
import ActionButtons from './components/ActionButtons';
import HistoryList from './components/HistoryList';

export default function App() {
  const [sourceLang, setSourceLang] = useState<LanguageCode>('en');
  const [targetLang, setTargetLang] = useState<LanguageCode>('hi');
  const [inputText, setInputText] = useState('');
  const [resultText, setResultText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasTranslated, setHasTranslated] = useState(false);
  const [matched, setMatched] = useState(true);

  const { history, addEntry, clearHistory } = useTranslationHistory();

  // ── Core handlers ────────────────────────────────────────────────────────

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim() || isLoading) return;
    setIsLoading(true);
    const result = await translate(inputText, sourceLang, targetLang);
    setResultText(result.translatedText);
    setMatched(result.matched);
    setHasTranslated(true);
    addEntry({ sourceLang, targetLang, sourceText: inputText, translatedText: result.translatedText });
    setIsLoading(false);
  }, [inputText, sourceLang, targetLang, addEntry, isLoading]);

  const handleSwap = useCallback(() => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(resultText);
    setResultText(inputText);
    setHasTranslated(false);
  }, [sourceLang, targetLang, inputText, resultText]);

  const handleClear = useCallback(() => {
    setInputText('');
    setResultText('');
    setHasTranslated(false);
  }, []);

  const handleCopy = useCallback(() => {
    if (resultText) navigator.clipboard.writeText(resultText);
  }, [resultText]);

  const handleSelectHistoryEntry = useCallback((entry: HistoryEntry) => {
    setSourceLang(entry.sourceLang);
    setTargetLang(entry.targetLang);
    setInputText(entry.sourceText);
    setResultText(entry.translatedText);
    setMatched(true);
    setHasTranslated(true);
  }, []);

  // ── Global keyboard shortcuts ────────────────────────────────────────────
  // Alt+S → swap languages (mirrors the SwapButton for keyboard-only users)
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 's') {
        e.preventDefault();
        handleSwap();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [handleSwap]);

  const canClear = inputText.length > 0 || resultText.length > 0;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Skip-to-content link for keyboard/screen-reader users */}
      <a
        href="#main-content"
        className="
          sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4
          focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2
          focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg
        "
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 flex items-center gap-3" role="banner">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm"
          >
            <Languages className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Lingo</h1>
            <p className="text-xs text-slate-400">Mock translations · 6 languages · 45 phrases</p>
          </div>
        </header>

        <main id="main-content" className="flex flex-col gap-5">
          {/* Language selector row */}
          <div
            role="group"
            aria-label="Language pair selection"
            className="flex flex-col gap-4 md:flex-row md:items-end md:gap-3"
          >
            <div className="flex-1">
              <LanguageSelector label="From" value={sourceLang} onChange={setSourceLang} />
            </div>
            <div className="flex justify-center md:pb-0.5" aria-hidden="false">
              <SwapButton onSwap={handleSwap} />
            </div>
            <div className="flex-1">
              <LanguageSelector label="To" value={targetLang} onChange={setTargetLang} />
            </div>
          </div>

          {/* Translation panels */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextInputPanel
              value={inputText}
              onChange={setInputText}
              onTranslate={handleTranslate}
              onClear={handleClear}
              sourceLangCode={sourceLang}
              isLoading={isLoading}
            />
            <ResultPanel
              result={resultText}
              isLoading={isLoading}
              hasTranslated={hasTranslated}
              matched={matched}
              targetLangCode={targetLang}
            />
          </div>

          {/* Action buttons */}
          <ActionButtons
            onTranslate={handleTranslate}
            onClear={handleClear}
            onCopy={handleCopy}
            canTranslate={inputText.trim().length > 0}
            canCopy={resultText.length > 0}
            canClear={canClear}
            isLoading={isLoading}
          />

          {/* History */}
          <HistoryList
            history={history}
            onSelect={handleSelectHistoryEntry}
            onClear={clearHistory}
          />
        </main>

        <footer className="mt-10 text-center text-xs text-slate-400" role="contentinfo">
          Demo app · fixed 45-phrase mock dataset · not a live translation service
        </footer>
      </div>
    </div>
  );
}
