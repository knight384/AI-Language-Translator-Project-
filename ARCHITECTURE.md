# Architecture — Lingo Language Translator

## Component Hierarchy

```
App (src/App.tsx)
│   State: sourceLang, targetLang, inputText, resultText,
│          isLoading, hasTranslated, matched
│   Hook:  useTranslationHistory → { history, addEntry, clearHistory }
│
├── <header>
│
├── <main id="main-content">
│   │
│   ├── [Language Controls]  role="group"
│   │   ├── LanguageSelector  label="From"  value={sourceLang}
│   │   ├── SwapButton        onSwap={handleSwap}
│   │   └── LanguageSelector  label="To"    value={targetLang}
│   │
│   ├── [Translation Grid]  grid-cols-1 md:grid-cols-2
│   │   ├── TextInputPanel   value, onChange, onTranslate, onClear, isLoading
│   │   └── ResultPanel      result, isLoading, hasTranslated, matched
│   │
│   ├── ActionButtons        onTranslate, onClear, onCopy, canTranslate,
│   │                        canCopy, canClear, isLoading
│   │
│   └── HistoryList          history[], onSelect, onClear
│
└── <footer>
```

### Component responsibilities

| Component | Owns | Receives |
|---|---|---|
| `App` | All application state | — |
| `LanguageSelector` | `useId()` for accessible label binding | `label`, `value`, `onChange` |
| `SwapButton` | Local `rotation` state for icon animation | `onSwap` |
| `TextInputPanel` | Keyboard event handler (Enter/Esc) | `value`, `onChange`, `onTranslate`, `onClear`, `sourceLangCode`, `isLoading` |
| `ResultPanel` | — (pure display) | `result`, `isLoading`, `hasTranslated`, `matched`, `targetLangCode` |
| `ActionButtons` | `justCopied` local state for 2s success flash | `onTranslate`, `onClear`, `onCopy`, `canTranslate`, `canCopy`, `canClear`, `isLoading` |
| `HistoryList` | — (pure display) | `history[]`, `onSelect`, `onClear` |

---

## Data Flow

```
User types text
        │
        ▼
TextInputPanel.onChange → App.setInputText
        │
User presses Enter / clicks Translate
        │
        ▼
App.handleTranslate()
        │
        ├─ setIsLoading(true) ──────────────────────────▶ ResultPanel shows spinner
        │
        ▼
utils/translate.ts → translate(text, sourceLang, targetLang)
        │
        ├─ normalize(text)
        ├─ findEntry(normalized, sourceLang) ←── MOCK_TRANSLATIONS dataset
        │       │
        │       ├─ match found  → { translatedText, matched: true }
        │       └─ no match     → { translatedText: fallback, matched: false }
        │
        ▼ (after 500 ms artificial delay)
App receives TranslationResult
        │
        ├─ setResultText(translatedText)
        ├─ setMatched(matched)
        ├─ setHasTranslated(true)
        ├─ addEntry({ sourceLang, targetLang, sourceText, translatedText })
        └─ setIsLoading(false)
                │
                ▼
        ResultPanel renders translation + status badge
        HistoryList prepends new entry (capped at 5)
```

### Swap data flow

```
SwapButton clicked
        │
        ▼
App.handleSwap()
        ├─ setSourceLang(prev targetLang)
        ├─ setTargetLang(prev sourceLang)
        ├─ setInputText(prev resultText)
        ├─ setResultText(prev inputText)
        └─ setHasTranslated(false)   ← clears status badge
```

### History restore data flow

```
HistoryList entry clicked
        │
        ▼
App.handleSelectHistoryEntry(entry)
        ├─ setSourceLang(entry.sourceLang)
        ├─ setTargetLang(entry.targetLang)
        ├─ setInputText(entry.sourceText)
        ├─ setResultText(entry.translatedText)
        ├─ setMatched(true)
        └─ setHasTranslated(true)   ← re-shows status badge immediately
```

---

## Translation Pipeline

```
src/utils/translate.ts
```

The `translate()` function is the only file with translation logic. It is a pure async function with no side effects other than the artificial delay.

### Step 1 — Normalisation

```typescript
function normalize(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')          // collapse multiple spaces
    .replace(/[.,!?¿¡]+$/g, '');   // strip trailing punctuation
}
```

This allows `"Hello!"`, `"  hello  "`, and `"hello"` to all match the same dataset entry.

### Step 2 — Reverse lookup

```typescript
function findEntry(normalizedText: string, sourceLang: LanguageCode) {
  return MOCK_TRANSLATIONS.find((entry) => {
    const phraseInSourceLang = entry.translations[sourceLang];
    return normalize(phraseInSourceLang) === normalizedText;
  });
}
```

The lookup iterates the 46 entries and compares the normalised version of `entry.translations[sourceLang]` against the normalised input. This is what makes all 30 language pair directions work without any special-casing: the dataset stores every language's version of every phrase, so `findEntry` can search any of them.

### Step 3 — Artificial delay

```typescript
await new Promise((resolve) => setTimeout(resolve, 500));
```

Placed at the top of `translate()` so the loading spinner always shows for at least 500 ms, giving the UI time to render the spinner before the result arrives.

### Step 4 — Same-language shortcut

```typescript
if (sourceLang === targetLang) {
  return { translatedText: trimmed, matched: true };
}
```

Short-circuits before any dictionary access so same-language "translations" always return `matched: true`.

---

## History Management

```
src/hooks/useTranslationHistory.ts
```

The hook manages a simple React state array. The cap is enforced at write time:

```typescript
setHistory((prev) => [newEntry, ...prev].slice(0, MAX_HISTORY_LENGTH));
```

This expression prepends the new entry then slices to 5 — FIFO eviction of the oldest entry when the sixth is added.

```
Push 1: [A]
Push 2: [B, A]
Push 3: [C, B, A]
Push 4: [D, C, B, A]
Push 5: [E, D, C, B, A]       ← full
Push 6: [F, E, D, C, B, A] → slice(0,5) → [F, E, D, C, B]   ← A evicted
```

Each `HistoryEntry` carries a `timestamp: number` (milliseconds since epoch) which `HistoryList` formats as a relative time string ("just now", "2 min ago", "3h ago") without any external date library.

---

## Type Definitions

```
src/types/index.ts
```

```typescript
// The six supported language codes as a strict union type.
// Compiler catches any typo or unsupported code at every call site.
type LanguageCode = 'en' | 'hi' | 'ta' | 'fr' | 'es' | 'de';

// Display metadata for one language option in the dropdown.
interface Language {
  code: LanguageCode;
  name: string;        // English name, e.g. "Hindi"
  nativeName: string;  // Script name, e.g. "हिन्दी"
}

// All six translations of a single phrase.
type PhraseTranslations = Record<LanguageCode, string>;

// One entry in the 46-phrase mock dataset.
interface TranslationEntry {
  key: string;                        // normalised English phrase (lookup key)
  translations: PhraseTranslations;   // phrase in all 6 languages
}

// Return value of translate().
interface TranslationResult {
  translatedText: string;
  matched: boolean;   // false = fallback message, not a real translation
}

// One record in the translation history.
interface HistoryEntry {
  id: string;
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  sourceText: string;
  translatedText: string;
  timestamp: number;   // Date.now() at time of translation
}
```

---

## Utility Functions

### `src/data/languages.ts`

| Export | Type | Description |
|---|---|---|
| `LANGUAGES` | `Language[]` | Ordered array of all 6 languages for dropdown rendering |
| `LANGUAGE_MAP` | `Record<LanguageCode, Language>` | O(1) lookup from code to Language object |
| `getLanguageName(code)` | `(LanguageCode) => string` | Returns the English display name for a code |

### `src/utils/translate.ts`

| Export | Signature | Description |
|---|---|---|
| `translate` | `(text, sourceLang, targetLang) => Promise<TranslationResult>` | Main translation function; normalises input, does reverse lookup, returns result after 500 ms delay |

### `src/hooks/useTranslationHistory.ts`

| Export | Return shape | Description |
|---|---|---|
| `useTranslationHistory` | `{ history, addEntry, clearHistory }` | React hook managing the capped-at-5 session history array |

---

## Keyboard Shortcuts

| Key | Scope | Action |
|---|---|---|
| `Enter` | TextInputPanel (without Shift) | Trigger translation |
| `Shift+Enter` | TextInputPanel | Insert newline |
| `Escape` | TextInputPanel | Clear input and output |
| `Alt+S` | Global (window) | Swap source and target languages |

---

## Accessibility Features

- **Skip-to-content link** — visually hidden, appears on Tab focus, jumps to `#main-content`
- **`<label htmlFor>`** — every form control is explicitly labelled via `useId()`
- **`aria-label`** — all icon-only interactive elements (SwapButton, history entries, Clear all)
- **`aria-live="polite"`** — character counter and result text announce changes to screen readers
- **`role="status"`** — loading state and status badges are announced without interrupting reading flow
- **`aria-busy`** — Translate button signals its busy state to assistive technology
- **`aria-describedby`** — textarea references the keyboard hint row
- **Focus rings** — all interactive elements have visible `focus-visible:ring-2` focus indicators
- **`lang` attributes** — textarea and result paragraph carry the correct language code for correct screen-reader pronunciation
- **Landmark roles** — `<header role="banner">`, `<main>`, `<footer role="contentinfo">`, `<section aria-label>`, `role="group"`
