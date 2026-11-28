# Uuganbayar Portfolio

Personal portfolio website built with React and Vite. The main frontend lives in `frontend/` so the repository can keep a clean, standard project structure.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

## Build and preview

```bash
cd frontend
npm run build
npm run preview
```

## Deploy

Firebase Hosting is configured inside `frontend/` and serves its `dist/` output:

```bash
cd frontend
firebase deploy
```

## Structure

```text
portfolio/
├── frontend/              React/Vite website
│   ├── src/                components, data, and styles
│   ├── public/             public assets
│   ├── firebase.json       Firebase Hosting config
│   └── package.json        frontend scripts and dependencies
├── .github/workflows/      CI build verification
└── README.md
```

The visual design, Mongolian-first content, responsive behavior, and launch experience are intentionally kept together in the frontend app.
