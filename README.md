# BotSeger 🎸

A Vue 3 + Vite web app that generates random Bob Seger-style lyrics using
Markov chains, trained on a corpus of Seger lyric fragments.

**Live:** https://botseger.dokoeoko.workers.dev

## How it works

- `src/corpus.txt` holds a collection of Bob Seger lyric lines (from songs
  like *Old Time Rock and Roll*, *Night Moves*, *Mainstreet Vision*, and more).
- `src/markov.js` builds a word-level Markov chain (order 2) from the corpus,
  using newline tokens so the chain learns where lyric lines start and end.
- Press **Give me a lyric** and the app walks the chain from a random seed,
  producing a fresh 5-line Seger-ish poem. Each line starts with a capital
  letter, and **Copy lyrics** puts it on your clipboard.

Want better lyrics? Add more lines to `src/corpus.txt` — the chain re-trains
from whatever is in the file at build time.

## Development

Requires Node >= 26.

```bash
npm install
npm run dev       # Vite dev server
npm run build     # Production build to dist/
npm run preview   # Build + run locally on the Cloudflare runtime (wrangler dev)
npm run deploy    # Build + deploy to Cloudflare
```

## Tech stack

- [Vue 3](https://vuejs.org/) + [Vite](https://vite.dev/)
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/) — deployed as
  a static-asset Cloudflare Workers project (see `wrangler.jsonc`)

## License

See [LICENSE](LICENSE).