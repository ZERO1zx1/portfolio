# Uuganbayar — Portfolio

Personal portfolio for Uuganbayar: a Mongolian-first React portfolio with selected projects, a CV, and an accessible contact section.

## Stack

- React 19
- Vite 8
- Plain CSS with responsive and reduced-motion support
- Firebase Hosting

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deploy to Firebase

The hosting configuration serves `dist/` and rewrites application routes to `index.html`.

```bash
firebase deploy
```

## Project structure

```text
portfolio/
├── src/
│   ├── components/     reusable portfolio sections
│   ├── data/            profile, skills, projects, achievements
│   └── styles/          visual system and responsive styles
├── assets/              hosted project assets, CV, certificates, and fonts
├── firebase.json        Firebase Hosting configuration
└── package.json         scripts and dependencies
```

## Customize

- Page composition: `src/App.jsx`
- Portfolio content: `src/data/portfolio.js`
- Sections: `src/components/`
- Visual system: `src/styles/`
- Browser icon: `favicon.svg`
- Editable CV source: `docs/cv-mn.html`; published PDF: `assets/pdf/Uuganbayar-CV.pdf`

Keep project links and contact details verified before publishing changes.

## Assets and security

Do not commit credentials or local environment files. Self-hosted font files and project assets are kept in the repository for predictable rendering.
