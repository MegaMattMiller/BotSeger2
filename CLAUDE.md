# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BotSeger is a Vue 3 + Vite single-page app that generates random Bob Seger-style
lyrics using a Markov chain trained on a small lyric corpus. It deploys as a
static-asset Cloudflare Workers project (formerly "Pages") via Wrangler.

Requires Node >= 26 (see `engines` in package.json).

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # Production build to dist/
npm run preview   # Build + wrangler dev (local Cloudflare runtime)
npm run deploy    # Build + wrangler deploy (publishes to Cloudflare)
```

There is no test suite and no linter configured.

## Architecture

- `src/markov.js` — the lyric engine. `buildChain(lines, order)` tokenizes each
  corpus line into a sequence wrapped in newline tokens (`\n`) so the chain
  learns line boundaries; `generate(model, maxLines)` walks the chain from a
  random seed state, capitalizes each line, and enforces a soft max line length
  (14 words) and total step budget.
- `src/corpus.txt` — plain-text corpus of Bob Seger lyric fragments, one line
  per lyric line. Loaded at build time via Vite's `?raw` import in `App.vue`.
  Lines containing the word "corpus" are filtered out (that's how the file's
  header comment is excluded). To improve output, add more lyric lines here.
- `src/App.vue` — the entire UI: builds the chain on mount, "Give me a lyric"
  button regenerates, "Copy lyrics" button copies to clipboard.
- `wrangler.jsonc` — Cloudflare deployment config. Serves `./dist` as static
  assets with SPA not-found handling. Wrangler regenerates/rewrites this file
  when running `wrangler pages project create` etc. — don't be surprised if it
  changes after Cloudflare CLI commands.
- `index.html`, `src/main.js`, `src/style.css` — standard Vite/Vue entry points.

## Deployment Notes

- Live at https://botseger.dokoeoko.workers.dev (Cloudflare account "Matts
  Account", project name `botseger`).
- Wrangler 4.177+ treats Pages projects as Workers projects; use
  `wrangler deploy` (not `wrangler pages deploy`) with the `assets` config in
  `wrangler.jsonc`.
- Auth: `npx wrangler login` opens a browser OAuth flow.