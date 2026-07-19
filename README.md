# Lingo — Language Translator

A polished, fully client-side language translator built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**. No backend, no APIs, no authentication — all translation is powered by a curated mock dataset of 46 common phrases across six languages.

---

## Project Overview

Lingo is a demonstration of a production-quality translator UI. It was built in four structured phases:

1. **Project Scaffold & Core Logic** — types, data layer, translation utility, history hook
2. **Complete Translator UI** — all six components with responsive two-column layout
3. **Polish & Accessibility** — keyboard shortcuts, ARIA roles, illustrated empty states, UX improvements
4. **Documentation & Deployment Readiness** — this file and companion docs

The app runs entirely in the browser. There are no environment variables, no API keys, and no server-side dependencies.

---

## Features

| Feature | Detail |
|---|---|
| Language selection | Source and target dropdowns showing both English and native script names |
| Swap languages | Animated button swaps both the language pair and the text simultaneously |
| Text input | Textarea with 500-character cap, live counter, and keyboard shortcut hints |
| Translation | Mock dictionary lookup with 500 ms simulated latency and loading state |
| Status badge | "Translation Found" (green) or "Mock Translation Not Available" (amber) |
| Copy to clipboard | One-click copy with a 2-second "Copied!" confirmation state |
| Clear | Clears both input and output; disabled when both are already empty |
| Translation history | Last 5 translations, newest first, with timestamps and one-click restore |
| Keyboard shortcuts | `Enter` to translate · `Shift+Enter` for newline · `Esc` to clear · `Alt+S` to swap |
| Responsive layout | Two-column on desktop (`md:`), stacked single-column on mobile |
| Accessibility | Skip-to-content link, ARIA roles/labels, keyboard navigation, screen-reader live regions |

---

## Supported Languages

| Code | English Name | Native Name |
|------|-------------|-------------|
| `en` | English | English |
| `hi` | Hindi | हिन्दी |
| `ta` | Tamil | தமிழ் |
| `fr` | French | Français |
| `es` | Spanish | Español |
| `de` | German | Deutsch |

**Translation pairs supported:** 6 × 5 = **30 ordered pairs**, all symmetric.

---

## Translation Dataset Overview

The mock dataset (`src/data/mockTranslations.ts`) contains **46 phrases**, each fully translated into all six languages — giving **276 individual translated strings** total.

### Coverage by category

| Category | Sample Phrases |
|---|---|
| Greetings & farewells | hello, good morning, good night, goodbye, see you later, welcome |
| Courtesy & social | thank you, please, sorry, excuse me, you're welcome, nice to meet you |
| Questions | how are you, what is your name, where are you from, what time is it |
| Responses | yes, no, I am fine, I don't understand |
| Requests & emergencies | help me, can you help me, I need a doctor, call the police |
| States | I am hungry, I am thirsty, I love you, I am sorry for being late |
| Common nouns | water, food, time, friend, family, house, school, work |
| Time | today, tomorrow, yesterday |
| Celebrations | congratulations, happy birthday |
| Miscellaneous | I am learning a new language, have a nice day |

### Lookup strategy

Input is normalised (lowercase, trim, strip trailing punctuation) then matched against the *source language column* of each entry — not just the English column. All 30 language pairs work symmetrically: typing `नमस्ते` in Hindi returns `Hello` in English exactly as typing `hello` in English returns `नमस्ते` in Hindi.

---

## Architecture

```
Browser (client-only — no server required)
│
├── App.tsx               Central state machine
│   ├── LanguageSelector  Source / target dropdowns
│   ├── SwapButton        Language + text swap
│   ├── TextInputPanel    Source text entry
│   ├── ResultPanel       Translation output
│   ├── ActionButtons     Translate / Clear / Copy
│   └── HistoryList       Last 5 translations
│
├── utils/translate.ts    Pure async translation function
├── hooks/                useTranslationHistory (capped array)
├── data/                 LANGUAGES list + MOCK_TRANSLATIONS dataset
└── types/                Shared TypeScript interfaces
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full component hierarchy, data flow, and type definitions.

---

## Folder Structure

```
language-translator/
├── index.html                     Entry HTML with font preloads and meta tags
├── package.json
├── tsconfig.json                  Root TS config (project references)
├── tsconfig.app.json              App compiler options (strict, bundler mode)
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js              @tailwindcss/postcss plugin for v4
├── .nvmrc                         Node version pin (22)
├── .gitignore
├── README.md
├── ARCHITECTURE.md
├── DEPLOYMENT.md
└── src/
    ├── main.tsx                   React root mount
    ├── App.tsx                    Root component — all state lives here
    ├── index.css                  Tailwind v4 import + @theme tokens
    ├── types/
    │   └── index.ts               LanguageCode, Language, HistoryEntry, …
    ├── data/
    │   ├── languages.ts           LANGUAGES list + LANGUAGE_MAP + getLanguageName()
    │   └── mockTranslations.ts    46-phrase dataset (all 6 languages per phrase)
    ├── utils/
    │   └── translate.ts           normalize() + findEntry() + translate()
    ├── hooks/
    │   └── useTranslationHistory.ts  Capped-at-5 history state hook
    └── components/
        ├── LanguageSelector.tsx   Accessible <select> with native names
        ├── SwapButton.tsx         Animated circular swap button
        ├── TextInputPanel.tsx     Textarea with char count + keyboard shortcuts
        ├── ResultPanel.tsx        Read-only output with status badge
        ├── ActionButtons.tsx      Translate / Clear / Copy row
        └── HistoryList.tsx        Timestamped history with restore + clear
```

---

## Setup Instructions

### Prerequisites

- **Node.js** ≥ 18.0.0 (developed on Node 22 — see `.nvmrc`)
- **npm** ≥ 8.0.0 (bundled with Node)

### Install and run

```bash
git clone <repo-url>
cd language-translator
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Dev server | `npm run dev` | Start Vite HMR dev server at `localhost:5173` |
| Build | `npm run build` | Type-check then bundle to `dist/` |
| Preview | `npm run preview` | Serve the production `dist/` build locally |
| Lint | `npm run lint` | Run ESLint across all source files |

---

## How Translation Works

1. User types text and clicks **Translate** (or presses `Enter`).
2. `App.tsx` calls `translate(text, sourceLang, targetLang)` from `src/utils/translate.ts`.
3. `translate()` normalises the input: trim → lowercase → collapse whitespace → strip trailing punctuation.
4. `findEntry()` scans the 46-entry dataset for a phrase whose **source-language column** matches the normalised input.
5. If found: the **target-language** string from that entry is returned with `matched: true`.
6. If not found: a fallback string is returned with `matched: false`.
7. A 500 ms artificial delay provides realistic loading-state UX.
8. The result is written to state; a badge is shown; the entry is prepended to the history (capped at 5).

### Same-language shortcut

If `sourceLang === targetLang`, the input is returned verbatim with `matched: true` before any lookup occurs.

### Reverse lookup example

```
Input: "नमस्ते"   sourceLang: hi   targetLang: en

normalize("नमस्ते") → "नमस्ते"
scan each entry's translations["hi"] for match
found: entry with key "hello", translations.hi = "नमस्ते"
return: translations["en"] = "Hello"    matched: true
```

---

## Limitations of Mock Translation

This app is a **UI demonstration, not a real translation service**.

1. **Fixed vocabulary** — only the 46 pre-defined phrases are recognised.
2. **Exact match only** — no fuzzy matching, stemming, or partial phrase recognition. Punctuation is stripped before matching, but extra words break the match.
3. **No grammar awareness** — conjugation, gender agreement, and pluralisation are not handled.
4. **No language detection** — source language must be selected manually.
5. **Session-only history** — history is held in React state and is lost on page reload.

---

## Future Improvements

- **Real translation API** — DeepL, Google Translate, or LibreTranslate for unrestricted translation
- **Auto language detection** — detect source language from input
- **Persistent history** — `localStorage` or backend storage across sessions
- **Fuzzy matching** — Levenshtein distance for near-miss phrase matching in the mock layer
- **Text-to-speech** — Web Speech API pronunciation of translations
- **PWA support** — service worker + manifest for offline use
- **More languages** — Portuguese, Arabic, Japanese, Chinese, Korean, etc.
- **Favourites** — star specific translations for quick access
- **Export** — download history as CSV
