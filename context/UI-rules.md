# ReadMarket — UI Rules

Last reviewed: 2026-12-28

## Design intent

Build a calm, trustworthy digital bookstore: prioritize readable product information, clear actions, and low-friction discovery over decoration. Use the established brand palette and shared components consistently.

## Layout and responsiveness

- Design for mobile first, then enhance for wider screens. Avoid horizontal overflow and fixed dimensions that break on small viewports.
- Keep content hierarchy clear: page title, supporting context, primary action, then secondary details.
- Reuse the existing responsive Tailwind patterns and shared `.container`, `.card`, and form styles where appropriate.
- Treat navigation, product grids, collections, and dashboards as distinct layouts; do not force one generic layout onto every page.

## Interaction states

For data-dependent components and pages, design the relevant states: loading, loaded, empty, and error. Disable or otherwise guard actions while a request is pending to prevent accidental duplicate submissions.

- Confirm successful user actions with the established toast pattern where appropriate.
- Give destructive actions a clear label and confirmation where the consequence warrants it.
- Keep validation messages close to the related form field and explain how to recover.
- Never use color alone to communicate status.

## Accessibility

- Use semantic elements (`button`, `a`, headings, labels, and form controls) according to their behavior.
- Provide accessible names for icon-only controls and meaningful alternative text for informative images; use empty alt text for decorative images.
- Ensure keyboard access, visible focus, sensible focus order, and adequate contrast in both themes.
- Respect `prefers-reduced-motion`; the global stylesheet already includes reduced-motion handling for some animations.
- Do not make hover the only way to discover or operate a feature.

## Theme and styling

- The app supports light and dark themes through `ThemeProvider` and the `data-theme` attribute.
- Prefer shared CSS variables and component classes from `client/src/index.css`; avoid scattering duplicate brand values or one-off CSS.
- Check both themes when adding colors, borders, overlays, shadows, or form states.
- Use motion sparingly and preserve usability when animation is disabled.

## Component design

- Keep a component focused and reusable only when the UI genuinely has repeated behavior or presentation.
- Make its data contract explicit with typed props.
- Keep network/persistence behavior out of purely presentational components where the existing structure allows.
- Add each finished component to `Ui-registry.md` immediately after it is built, including where it is used and its important states.