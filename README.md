# Unified Admin Portal

This repository contains a small React + Vite application implementing a Unified Admin Portal (Dashboard + Sidebar + Chat) for the assessment task.

Features
- Sidebar that remains visible, supports collapse/expand and highlights active route
- Dashboard page with 3 KPI cards, a sample chart (Chart.js) and recent activity
- Chat page with left chat list, right conversation, message input, timestamps and autoscroll
- Users and Settings placeholder pages

Run locally

1. Install dependencies

```powershell
npm install
```

2. Start dev server

```powershell
npm run dev -- --host
```

Open the URL Vite prints (e.g. `http://localhost:5174/` or other port). The UI is contained and should be fullscreen in the browser; content scrolls inside the main area.

Project structure

- `src/components` — layout and shared UI components
- `src/pages` — route pages (Dashboard, Chat, Users, Settings)
- `src/services` — small client-side services / mock data
- `src/index.css` — global styling (full-viewport layout)

Notes and next steps
- The app is standalone using in-memory data and mock services (no backend).
- If you want industry-standard CI/testing, I can add Vitest + React Testing Library and a GitHub Actions workflow.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
