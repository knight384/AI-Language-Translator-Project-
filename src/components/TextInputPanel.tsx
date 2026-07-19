import type { KeyboardEvent } from 'react';

const MAX_CHARS = 500;

interface TextInputPanelProps {
  value: string;
  onChange: (text: string) => void;
  onTranslate: () => void;
  onClear: () => void;
  sourceLangCode: string;
  isLoading: boolean;
}

/**
 * Source text entry panel.
 *
 * Keyboard shortcuts:
 *   Enter (without Shift) → triggers translation
 *   Escape               → clears input
 *
 * Enforces a 500-character cap and shows a live counter that shifts to
 * amber then red as the limit approaches.
 */
export default function TextInputPanel({
  value,
  onChange,
  onTranslate,
  onClear,
  sourceLangCode,
  isLoading,
}: TextInputPanelProps) {
  const charCount = value.length;
  const isNearLimit = charCount >= MAX_CHARS - 50;
  const isAtLimit = charCount >= MAX_CHARS;

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();        // don't insert a newline
      if (value.trim() && !isLoading) onTranslate();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      onClear();
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md focus-within:border-brand-300 focus-within:shadow-md focus-within:ring-1 focus-within:ring-brand-200">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
        onKeyDown={handleKeyDown}
        placeholder="Type or paste text to translate…"
        maxLength={MAX_CHARS}
        lang={sourceLangCode}
        aria-label="Text to translate"
        aria-describedby="char-count-hint"
        rows={6}
        className="
          w-full resize-none bg-transparent p-4 text-base text-slate-800
          placeholder:text-slate-400
          focus:outline-none
        "
      />
      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2">
        <p id="char-count-hint" className="text-[11px] text-slate-300">
          Enter to translate · Shift+Enter for new line · Esc to clear
        </p>
        <span
          className={`text-xs font-medium tabular-nums transition-colors ${
            isAtLimit
              ? 'text-red-500'
              : isNearLimit
                ? 'text-warn-500'
                : 'text-slate-400'
          }`}
          aria-live="polite"
          aria-label={`${charCount} of ${MAX_CHARS} characters used`}
        >
          {charCount} / {MAX_CHARS}
        </span>
      </div>
    </div>
  );
}
