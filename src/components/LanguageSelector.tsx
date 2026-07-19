import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LanguageCode } from '../types';
import { LANGUAGES } from '../data/languages';

interface LanguageSelectorProps {
  label: string;
  value: LanguageCode;
  onChange: (lang: LanguageCode) => void;
}

export default function LanguageSelector({ label, value, onChange }: LanguageSelectorProps) {
  const selectId = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={selectId}
        className="text-xs font-semibold uppercase tracking-wide text-slate-500"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(e) => onChange(e.target.value as LanguageCode)}
          aria-label={`${label} language`}
          className="
            w-full appearance-none rounded-xl border border-slate-200 bg-white
            px-4 py-3 pr-10 text-sm font-medium text-slate-800
            shadow-sm
            transition-all duration-150
            hover:border-brand-400 hover:shadow-md
            focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500
            cursor-pointer
          "
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name} · {lang.nativeName}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
        />
      </div>
    </div>
  );
}
