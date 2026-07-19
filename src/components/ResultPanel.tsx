import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface ResultPanelProps {
  result: string;
  isLoading: boolean;
  hasTranslated: boolean;
  matched: boolean;
  targetLangCode: string;
}

export default function ResultPanel({
  result,
  isLoading,
  hasTranslated,
  matched,
  targetLangCode,
}: ResultPanelProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Output area */}
      <div className="flex min-h-[168px] flex-1 items-start p-4">
        {isLoading ? (
          /* Loading state — announced to screen readers via role="status" */
          <div
            role="status"
            aria-label="Translating, please wait"
            className="flex w-full flex-col items-center justify-center gap-3 py-8"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer pulse ring */}
              <span className="absolute h-10 w-10 animate-ping rounded-full bg-brand-100 opacity-75" />
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-brand-50">
                <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin text-brand-600" />
              </span>
            </div>
            <p className="text-sm font-medium text-slate-500">Translating…</p>
          </div>
        ) : result ? (
          <p
            lang={targetLangCode}
            aria-live="polite"
            aria-atomic="true"
            className="w-full text-base leading-relaxed text-slate-800"
          >
            {result}
          </p>
        ) : (
          /* Friendly empty state before first translation */
          <div className="flex w-full flex-col items-center justify-center gap-3 py-6 text-center">
            <svg
              aria-hidden="true"
              className="h-10 w-10 text-slate-200"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Stylised speech bubble pair */}
              <rect x="2" y="6" width="22" height="16" rx="4" fill="currentColor" />
              <path d="M6 22l-4 4v-4" fill="currentColor" />
              <rect x="16" y="18" width="22" height="14" rx="4" fill="#dbeafe" />
              <path d="M34 32l4 4v-4" fill="#dbeafe" />
              <path d="M8 13h10M8 17h6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M22 25h10M22 29h6" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div>
              <p className="text-sm font-medium text-slate-400">Translation will appear here</p>
              <p className="mt-0.5 text-xs text-slate-300">Type something and press Translate</p>
            </div>
          </div>
        )}
      </div>

      {/* Status badge row — only shown after a completed translation */}
      {hasTranslated && !isLoading && (
        <div className="border-t border-slate-100 px-4 py-3">
          {matched ? (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full bg-success-50 px-3 py-1 text-xs font-semibold text-success-600"
            >
              <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
              Translation Found
            </span>
          ) : (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full bg-warn-50 px-3 py-1 text-xs font-semibold text-warn-600"
            >
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
              Mock Translation Not Available
            </span>
          )}
        </div>
      )}
    </div>
  );
}
