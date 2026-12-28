# ReadMarket — Code Standards

Last reviewed: 2026-12-28

## General

- Make the smallest change that fully addresses the task; avoid unrelated refactors.
- Follow the patterns and naming in the surrounding module. Keep client and server changes consistent when a contract crosses the API boundary.
- Use TypeScript types that describe real data. Avoid `any`, unsafe casts, and silent fallback behavior.
- Prefer explicit, actionable error handling. Do not swallow errors or return success-shaped results after failures.
- Keep comments for non-obvious reasoning; do not narrate straightforward code.
- Never put credentials or secrets in source, documentation, client environment variables, logs, or commits.

## TypeScript and modules

- Use `.ts` for non-UI modules and `.tsx` for React components.
- Use `PascalCase` for React component names and types; use `camelCase` for variables and functions.
- The client enables `verbatimModuleSyntax`; import types with `import type`.
- Prefer narrow interfaces/types for API payloads, component props, and Redux actions. Keep API shapes aligned with server controllers and models.
- Preserve the project's existing ESM import conventions and file extensions.

## React and UI

- Use functional components and hooks, consistent with the existing client.
- Keep state close to its owner; use Redux only for state that is shared across the application.
- Reuse existing components and shared CSS classes/tokens before introducing a parallel pattern.
- Include meaningful loading, error, and empty states for asynchronous UI.
- Use semantic HTML, accessible names for icon-only controls, keyboard-operable interactions, and visible focus states.
- Register every newly built UI component in `Ui-registry.md` as part of completing the component; keep that registry current after each component is built.

## Client data and API calls

- Add or update endpoint descriptors in `client/src/services/SummaryAPI.ts` and keep their HTTP method/path in sync with `server2/src/routes/`.
- Use the existing `customAxios` client for API requests so configured base URL and Firebase token behavior remain consistent.
- Handle rejected requests explicitly; show an appropriate user-facing message where the UI owns the interaction.
- Do not store Firebase credentials or trusted authorization decisions in Redux.

## Server

- Keep HTTP route declarations in route modules, request/business handling in controllers, reusable authorization checks in middleware, and persistence definitions in models.
- Validate and authorize on the server even when the client already validates or hides an action.
- Preserve the established JSON response shape for the endpoint being changed.
- Avoid logging tokens, passwords, private user data, or environment configuration.

## Validation

Run the narrowest relevant checks from the package being changed:

- Client: `cd client && npm run build`; `npm run lint` is available for lint checks.
- Backend: `cd server2 && pnpm run build` (the package declares pnpm in `devEngines`).
- The backend's current `test` script is a placeholder, not a test suite. Do not report it as meaningful test coverage.
- For docs-only edits, no build is needed unless the edited docs are checked by a project tool.

Report the exact checks run and any environment/setup failure. Do not claim a check passed if it did not run.