# Light Dev Studio

Standalone TanStack Start portfolio. The existing Firebase site in `frontend/` remains separate.

## Run locally

Use Node.js 24 and Bun 1.3 or later.

```sh
cd light-dev-studio
bun install --frozen-lockfile
bun run dev
bun run test
bun run build
```

The default build generates a Cloudflare Worker with its assets under `.output/`. To preview a production build directly on your computer, use the Node target instead:

```sh
bun run build:node
bun run preview
```

Page copy and links live in `src/content/portfolio.ts` and public images in `public/`. The contact links open the visitor’s email app. Running, testing, and building the portfolio do not require a hosted editor, account, or API key.
