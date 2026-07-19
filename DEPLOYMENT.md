# Deployment — Lingo Language Translator

Lingo is a **fully static single-page application**. The production build is a self-contained `dist/` folder of HTML, CSS, and JavaScript with no server-side runtime, no environment variables, and no external API dependencies. It can be deployed to any static hosting service.

---

## Node Version Requirements

| Requirement | Version |
|---|---|
| **Minimum** | Node.js 18.0.0 (LTS) |
| **Recommended** | Node.js 22.x (see `.nvmrc`) |
| **npm** | ≥ 8.0.0 (bundled with Node 18+) |

### Using nvm (recommended)

```bash
nvm install    # reads .nvmrc and installs Node 22
nvm use        # switches to Node 22
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (Vite HMR)
npm run dev
```

The dev server starts at **http://localhost:5173** with Hot Module Replacement. Changes to any source file are reflected instantly in the browser without a full reload.

### Useful dev commands

```bash
# Type-check without building (fast, no output files)
npx tsc --noEmit

# Lint all source files
npm run lint

# Preview the production build locally (run after npm run build)
npm run preview
```

---

## Production Build

```bash
npm run build
```

This command runs two steps in sequence:

1. `tsc -b` — full TypeScript type-check across both `tsconfig.app.json` and `tsconfig.node.json`. The build **fails** on any type error.
2. `vite build` — bundles and minifies all assets into `dist/`.

### Build output

```
dist/
├── index.html                  (~0.8 kB gzip: 0.4 kB)
└── assets/
    ├── index-[hash].css        (~24 kB  gzip: ~5 kB)
    └── index-[hash].js         (~220 kB gzip: ~69 kB)
```

The JS bundle includes React 19, lucide-react icons, and all application code. The CSS bundle includes Tailwind v4 utility classes (only the ones used — purged at build time).

### Verify the build locally

```bash
npm run build
npm run preview
# opens at http://localhost:4173
```

---

## Vercel Deployment

Vercel detects Vite projects automatically and requires zero configuration.

### Option A — Vercel CLI

```bash
# Install Vercel CLI once globally
npm install -g vercel

# Deploy from the project root
cd language-translator
vercel

# Follow the prompts:
#   Set up and deploy? → Y
#   Which scope?       → your account
#   Link to existing project? → N (first deploy)
#   Project name?      → lingo-language-translator  (or any name)
#   Directory?         → ./  (project root)
#
# Vercel auto-detects Vite and sets:
#   Build command:  npm run build
#   Output dir:     dist
#   Install cmd:    npm install
```

### Option B — Vercel Dashboard (Git integration)

1. Push your repository to GitHub / GitLab / Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects the Vite framework.
4. Leave all build settings at their defaults:

   | Setting | Value |
   |---|---|
   | Framework Preset | Vite |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |
   | Node.js Version | 22.x (set in Project → Settings → General) |

5. Click **Deploy**.

Every subsequent push to the default branch triggers an automatic redeploy. Pull request branches get preview URLs automatically.

### `vercel.json` (optional)

No `vercel.json` is required for a Vite SPA. However, if you add client-side routing in a future version, add a rewrite rule so all paths serve `index.html`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Other Static Hosts

Because the output is plain static files, the app deploys identically to any of the following:

### Netlify

```bash
# Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir dist
```

Or connect via the Netlify dashboard with the same settings as Vercel above.

### GitHub Pages

```bash
npm run build
# Then push the dist/ folder contents to the gh-pages branch,
# or use the github-pages npm package / GitHub Actions workflow.
```

If serving from a subdirectory (e.g. `https://user.github.io/lingo/`), add a `base` option to `vite.config.ts`:

```typescript
export default defineConfig({
  plugins: [react()],
  base: '/lingo/',   // match your repository name
});
```

### Cloudflare Pages

Connect your repository in the Cloudflare Pages dashboard:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | `22` |

---

## Environment Variables

This project has **no environment variables**. There are no API keys, no backend URLs, and no feature flags. The `.env` family of files is included in `.gitignore` as a precaution for future additions.

---

## Continuous Integration (optional)

A minimal GitHub Actions workflow to run type-check and build on every push:

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npm run build
```
