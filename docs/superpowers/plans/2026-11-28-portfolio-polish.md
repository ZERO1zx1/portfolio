# Portfolio Production Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make the portfolio repository professional and publish-ready without changing its established visual identity or user flow.

**Architecture:** Keep the existing React/Vite app and component structure. Improve repository hygiene, documentation, CI verification, and only make small correctness/accessibility fixes that preserve the current design.

**Tech Stack:** React 19, Vite 8, plain CSS, Firebase Hosting, GitHub Actions.

**Spec:** This plan is based on the approved “production polish” direction in the conversation.

## Global Constraints

- Preserve the existing visual design, Mongolian content, responsive layout, and launch interaction.
- Do not add secrets, external APIs, or unnecessary dependencies.
- Do not redesign the page or replace the current stack.
- Validate with a production build and local preview before publishing.

## Review Focus

- Build from a clean checkout must work through the documented command.
- Firebase Hosting must continue serving `dist/` with the SPA rewrite.
- Mobile and reduced-motion behavior must remain unchanged.
- Project and skill metadata must describe the correct technologies.
- GitHub publication must contain source files but exclude dependency/build caches.

### Task 1: Repository hygiene and documentation

**Files:**
- Modify: `frontend/README.md`
- Create: `frontend/.gitignore`

- [ ] Document setup, development, build, preview, and Firebase deployment from `frontend/`.
- [ ] Add repository-specific ignore rules for dependencies, caches, local env files, and generated artifacts where appropriate.
- [ ] Verify the documented commands match the actual package scripts and Firebase configuration.

### Task 2: Small correctness and accessibility polish

**Files:**
- Modify: `frontend/src/data/portfolio.js`
- Modify: `frontend/src/components/GenerativeField.jsx`

- [ ] Correct skill icon/description metadata that currently describes a different technology.
- [ ] Add safe WebGL shader/program status checks with a graceful fallback path while preserving the visual field when supported.
- [ ] Keep the existing component API and styling unchanged.

### Task 3: Continuous integration

**Files:**
- Create: `frontend/.github/workflows/build.yml`

- [ ] Add a minimal GitHub Actions workflow that installs from the lockfile and runs the production build.
- [ ] Keep CI independent of Firebase credentials and deployment side effects.

### Task 4: Verification and publication preparation

- [ ] Run dependency installation/build from `frontend/`.
- [ ] Run Vite preview and request the built root document.
- [ ] Inspect the final diff and verify no secrets, caches, or unrelated artifacts are included.
- [ ] Initialize/publish the cleaned project to `ZERO1zx1/portfolio` only after local validation.
