# Uuganbayar — Portfolio

Personal portfolio for Uuganbayar: a dark, terminal-inspired React experience with Mongolian-first content, responsive layouts, project notes, and a small WebGL generative field.

## Stack

- React 19
- Vite 8
- Plain CSS with responsive and reduced-motion support
- Firebase Hosting

## Local development

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. Type `start` in the launch screen, or use the quick-open action.

## Production build

```bash
cd frontend
npm run build
npm run preview
```

The production output is written to `frontend/dist/`.

## Deploy to Firebase

The hosting configuration serves `dist/` and rewrites application routes to `index.html`.

```bash
cd frontend
firebase deploy
```

## Project structure

```text
frontend/
├── src/
│   ├── components/     reusable portfolio sections
│   ├── data/            profile, skills, projects, achievements
│   └── styles/          visual system and responsive styles
├── public/              public assets and generative-art companion files
├── firebase.json        Firebase Hosting configuration
└── package.json         scripts and dependencies
```

## Customize

- Page composition: `src/App.jsx`
- Portfolio content: `src/data/portfolio.js`
- Sections: `src/components/`
- Visual system: `src/styles/`
- Browser icon: `favicon.svg`

Keep project links and contact details verified before publishing changes.

## Assets and security

Do not commit credentials or local environment files. Self-hosted font files and project assets are kept in the repository for predictable rendering.
