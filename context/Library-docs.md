# ReadMarket — Library and Documentation Guide

Last reviewed: 2026-12-28

## Rule for versions

The package manifests (`client/package.json` and `server2/package.json`) are authoritative for declared dependency ranges. This file records the ranges observed on the review date; check the manifests/lockfiles before upgrades. Do not copy examples from an older major version without checking the installed major.

## Client libraries

| Library | Declared range | Project use |
| --- | --- | --- |
| React / React DOM | `^19.2.0` | UI and rendering |
| TypeScript | `~5.9.3` | Client type-checking |
| Vite | `^7.2.4` | Dev server and production build |
| React Router | `^7.13.1` | Browser routing |
| Redux Toolkit | `^2.11.2` | Shared application state |
| React Redux | `^9.2.0` | React bindings for Redux |
| Firebase JS SDK | `^12.17.0` | Client authentication |
| Axios | `^1.13.6` | API requests |
| Tailwind CSS Vite plugin | `^4.2.1` | Tailwind integration |
| Lucide React | `^0.577.0` | Icons |
| Sonner | `^2.0.7` | Toast notifications |
| Cloudinary | `^2.9.0` | Client-side media integration |

## Backend libraries

| Library | Declared range | Project use |
| --- | --- | --- |
| TypeScript | `^5.5.6` | API type-checking/build |
| Express | `^4.18.2` | HTTP API |
| Firebase Admin | `^11.10.0` | Server-side Firebase token verification |
| Mongoose | `^7.5.0` | MongoDB models and persistence |
| CORS | `^2.8.5` | Cross-origin API configuration |
| dotenv | `^16.1.4` | Local environment loading |

## Useful primary documentation

- React: https://react.dev/
- TypeScript: https://www.typescriptlang.org/docs/
- Vite: https://vite.dev/guide/
- React Router: https://reactrouter.com/
- Redux Toolkit: https://redux-toolkit.js.org/
- Firebase Authentication: https://firebase.google.com/docs/auth
- Firebase Admin: https://firebase.google.com/docs/admin/setup
- Axios: https://axios-http.com/docs/intro
- Tailwind CSS: https://tailwindcss.com/docs
- Lucide: https://lucide.dev/guide/packages/lucide-react
- Sonner: https://sonner.emilkowal.ski/
- Express: https://expressjs.com/
- Mongoose: https://mongoosejs.com/docs/
- Cloudinary: https://cloudinary.com/documentation

Prefer official docs for behavior and migration guidance. For APIs and project-specific conventions, inspect `client/src/services/`, `client/src/utils/`, and `server2/src/`; the installed dependency's documentation does not replace the local implementation contract.

## Project commands

- Client scripts: `dev`, `build`, `lint`, and `preview` in `client/package.json`.
- Backend scripts: `dev`, `build`, and `start` in `server2/package.json`; its current `test` script is only a placeholder.
- The backend declares pnpm through `devEngines`; prefer pnpm in `server2/`.

## Documentation maintenance

Update the version ranges in this file when dependency manifests are changed. Record any important migration decision and the official source consulted; do not turn this file into a copy of each library's general documentation.