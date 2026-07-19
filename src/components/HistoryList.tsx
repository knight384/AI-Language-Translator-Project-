import { History, Trash2, ArrowRight, Clock } from 'lucide-react';
import type { HistoryEntry } from '../types';
import { getLanguageName } from '../data/languages';

interface HistoryListProps {
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}

/** Formats a timestamp as a relative time string, e.g. "2 min ago". */
function formatRelativeTime(timestamp: number): string {
  const diffMs = Date.now() - timestamp;
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.floor(diffHr / 24)}d ago`;
}

export default function HistoryList({ history, onSelect, onClear }: HistoryListProps) {
  // ── Empty state ──────────────────────────────────────────────────────────
  if (history.length === 0) {
    return (
      <div
        role="region"
        aria-label="Translation history"
        className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-10 text-center"
      >
        {/* Friendly SVG illustration */}
        <svg
          aria-hidden="true"
          className="mx-auto mb-3 h-12 w-12 text-slate-200"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="4" y="8" width="40" height="32" rx="6" fill="currentColor" />
          <rect x="4" y="8" width="40" height="32" rx="6" fill="white" fillOpacity="0.6" />
          <path d="M14 18h8M14 24h12M14 30h6" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34" cy="24" r="7" fill="#e2e8f0" />
          <path d="M31 24h6M34 21v6" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <p className="text-sm font-medium text-slate-500">No translations yet</p>
        <p className="mt-1 text-xs text-slate-400">
          Your last 5 translations will appear here for quick access
        </p>
      </div>
    );
  }

  // ── Populated state ───────────────────────────────────────────────────────
  return (
    <section aria-label="Translation history">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between pb-3">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
            <History aria-hidden="true" className="h-4 w-4 text-slate-400" />
            Recent translations
            <span className="ml-1 rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-bold text-brand-700">
              {history.length}
            </span>
          </h2>
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear all translation history"
            className="
              inline-flex items-center gap-1 rounded-lg px-2 py-1
              text-xs font-medium text-slate-400 transition-colors
              hover:bg-red-50 hover:text-red-500
              focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
            "
          >
            <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
            Clear all
          </button>
        </div>

        <ul className="flex flex-col gap-1.5" role="list">
          {history.map((entry, index) => {
            const srcName = getLanguageName(entry.sourceLang);
            const tgtName = getLanguageName(entry.targetLang);
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => onSelect(entry)}
                  aria-label={`Restore: "${entry.sourceText}" from ${srcName} to ${tgtName}`}
                  className="
                    group w-full rounded-xl border border-slate-100 px-3 py-3 text-left
                    transition-all duration-150
                    hover:border-brand-200 hover:bg-brand-50 hover:shadow-sm
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
                  "
                >
                  {/* Top row: language pair + timestamp */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      <span className="text-slate-500">{srcName}</span>
                      <ArrowRight aria-hidden="true" className="h-2.5 w-2.5 text-slate-300" />
                      <span className="text-slate-500">{tgtName}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-300">
                      <Clock aria-hidden="true" className="h-2.5 w-2.5" />
                      <span>{formatRelativeTime(entry.timestamp)}</span>
                      {index === 0 && (
                        <span className="ml-1 rounded-full bg-brand-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-brand-600">
                          Latest
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Source text */}
                  <p className="mt-1.5 truncate text-sm font-medium text-slate-700 group-hover:text-slate-900">
                    {entry.sourceText}
                  </p>

                  {/* Translated text */}
                  <p className="mt-0.5 truncate text-sm text-brand-600 group-hover:text-brand-700">
                    {entry.translatedText}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
