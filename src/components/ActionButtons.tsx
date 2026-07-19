import { useState } from 'react';
import { Languages, Eraser, Copy, Check, Loader2 } from 'lucide-react';

interface ActionButtonsProps {
  onTranslate: () => void;
  onClear: () => void;
  onCopy: () => void;
  canTranslate: boolean;
  canCopy: boolean;
  canClear: boolean;
  isLoading: boolean;
}

export default function ActionButtons({
  onTranslate,
  onClear,
  onCopy,
  canTranslate,
  canCopy,
  canClear,
  isLoading,
}: ActionButtonsProps) {
  const [justCopied, setJustCopied] = useState(false);

  const handleCopy = () => {
    onCopy();
    setJustCopied(true);
    setTimeout(() => setJustCopied(false), 2000);
  };

  return (
    <div
      role="group"
      aria-label="Translation actions"
      className="flex flex-wrap items-center gap-3"
    >
      {/* Translate */}
      <button
        type="button"
        onClick={onTranslate}
        disabled={!canTranslate || isLoading}
        aria-label={isLoading ? 'Translating, please wait' : 'Translate text'}
        aria-busy={isLoading}
        className="
          inline-flex w-full items-center justify-center gap-2 rounded-xl
          bg-brand-600 px-5 py-2.5
          text-sm font-semibold text-white shadow-sm
          transition-all duration-150
          hover:bg-brand-700 hover:shadow-md
          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
          active:scale-[0.98]
          disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none
          sm:w-auto
        "
      >
        {isLoading ? (
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
        ) : (
          <Languages aria-hidden="true" className="h-4 w-4" />
        )}
        {isLoading ? 'Translating…' : 'Translate'}
      </button>

      {/* Clear */}
      <button
        type="button"
        onClick={onClear}
        disabled={!canClear}
        aria-label="Clear input and output"
        className="
          inline-flex w-full items-center justify-center gap-2 rounded-xl
          border border-slate-200 bg-white px-5 py-2.5
          text-sm font-semibold text-slate-600 shadow-sm
          transition-all duration-150
          hover:bg-slate-50 hover:text-slate-900 hover:shadow-md
          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
          active:scale-[0.98]
          disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none
          sm:w-auto
        "
      >
        <Eraser aria-hidden="true" className="h-4 w-4" />
        Clear
      </button>

      {/* Copy */}
      <button
        type="button"
        onClick={handleCopy}
        disabled={!canCopy}
        aria-label={justCopied ? 'Translation copied to clipboard' : 'Copy translation to clipboard'}
        aria-live="polite"
        className="
          inline-flex w-full items-center justify-center gap-2 rounded-xl
          border border-slate-200 bg-white px-5 py-2.5
          text-sm font-semibold text-slate-600 shadow-sm
          transition-all duration-150
          hover:bg-slate-50 hover:text-slate-900 hover:shadow-md
          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
          active:scale-[0.98]
          disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none
          sm:w-auto
        "
      >
        {justCopied ? (
          <>
            <Check aria-hidden="true" className="h-4 w-4 text-success-600" />
            <span className="text-success-600">Copied!</span>
          </>
        ) : (
          <>
            <Copy aria-hidden="true" className="h-4 w-4" />
            Copy
          </>
        )}
      </button>
    </div>
  );
}
