# Light Dev Studio · Lovable edition

This directory contains the separate TanStack Start edition of the portfolio.
The existing Firebase portfolio stays in `frontend/`; this PR does not perform a hosting cutover or enable Git sync.

## Run locally

Use Node 24 or another version supported by the installed Vite release.
Install with `bun install --frozen-lockfile` for the committed Lovable lockfile. With npm, use `npm install --no-package-lock` for a local run; no npm lockfile is committed.

```sh
cd lovable-site
bun install --frozen-lockfile
bun run dev
bun run test
bun run build
```

The default production build emits a Cloudflare worker under `.output/`. A Vite-only preview in a clean Node workspace can look for `dist/server/server.js` instead of the Cloudflare entry. A direct test harness can call the built `.output/server/index.mjs` worker's `fetch` handler.

Portfolio copy lives in `src/content/portfolio.ts`. Only the screenshot referenced by the public site is included; unused CV and certificate asset pointers and Lovable internal project metadata are excluded.
