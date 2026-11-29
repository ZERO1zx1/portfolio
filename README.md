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
firebase deploy --project lightdevs --only hosting
```

## Structure

```text
portfolio/
├── frontend/              React/Vite website
│   ├── src/                components, data, and styles
│   ├── output/             hosted project assets, CV, and fonts
│   ├── firebase.json       Firebase Hosting config
│   └── package.json        frontend scripts and dependencies
├── .github/workflows/      CI build verification
└── README.md
```

The portfolio opens directly into a Mongolian-first home page. Project preview credits are in `frontend/output/work/NOTICES.txt`. Firebase Hosting uses `frontend/dist/`; the standalone Signal Garden page and its documentation are copied to that directory during build. The GitHub workflow verifies the build but does not deploy.
