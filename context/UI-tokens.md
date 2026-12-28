# ReadMarket — UI Tokens

Last reviewed: 2026-12-28

## Source of truth

The implemented tokens are CSS custom properties in `client/src/index.css`. The README's published palette differs from the current CSS values; use the stylesheet as the implementation source of truth and reconcile the README separately if requested.

## Light theme

| Token | Value | Intended use |
| --- | --- | --- |
| `--color-primary` | `#103a3f` | Brand primary, primary actions |
| `--color-primary-hover` | `#164c52` | Primary hover |
| `--color-secondary` | `#2ec0c5` | Secondary brand emphasis |
| `--color-accent` | `#f4a641` | Highlight and accent actions |
| `--color-bg` | `#eff8f8` | Page background |
| `--color-surface` | `#ffffff` | Cards and surfaces |
| `--color-surface-raised` | `#ffffff` | Raised surfaces |
| `--color-surface-muted` | `rgba(255, 255, 255, 0.6)` | Muted surfaces |
| `--color-control-bg` | `#f4f2f2` | Form control background |
| `--color-border` | `#e3e8ea` | Borders and dividers |
| `--color-text` | `#1a2b32` | Main text |
| `--color-text-secondary` | `#6b7c85` | Supporting text |
| `--color-danger` | `#d9534f` | Error/destructive state |
| `--color-focus-ring` | `rgba(31, 111, 120, 0.1)` | Focus treatment |

## Dark theme

`[data-theme="dark"]` overrides the palette in `client/src/index.css`:

| Token | Value |
| --- | --- |
| `--color-primary` | `#7dd9d4` |
| `--color-primary-hover` | `#a0ebe6` |
| `--color-secondary` | `#68d7db` |
| `--color-accent` | `#ffc56e` |
| `--color-bg` | `#101b1e` |
| `--color-surface` | `#17282c` |
| `--color-surface-raised` | `#20363b` |
| `--color-surface-muted` | `rgba(23, 40, 44, 0.78)` |
| `--color-control-bg` | `#1d3034` |
| `--color-border` | `#355057` |
| `--color-text` | `#edf7f6` |
| `--color-text-secondary` | `#aec2c4` |
| `--color-danger` | `#ff8a86` |
| `--color-focus-ring` | `rgba(104, 215, 219, 0.3)` |

## Spacing, radius, and elevation

| Token | Value |
| --- | --- |
| `--space-xs` | `0.25rem` |
| `--space-sm` | `0.5rem` |
| `--space-md` | `1rem` |
| `--space-lg` | `1.5rem` |
| `--space-xl` | `2rem` |
| `--radius-sm` | `4px` |
| `--radius-md` | `8px` |
| `--radius-lg` | `12px` |
| `--shadow-sm` | `0 1px 3px rgba(0, 0, 0, 0.08)` (dark theme: stronger shadow) |
| `--shadow-md` | `0 4px 12px rgba(0, 0, 0, 0.1)` (dark theme: stronger shadow) |

## Shared component classes

`client/src/index.css` defines shared button variants (`.btn`, `.btn-primary`, `.btn-secondary`, `.btn-accent`, `.btn-danger`, `.btn-ghost`), card classes (`.card` and related sections), `.container`, `.input`, and semantic text/background helpers. Inspect the stylesheet for exact behavior before extending them.

## Usage rules and gaps

- Reference variables with `var(--color-...)` instead of duplicating values.
- Check contrast and focus visibility in both themes; token values alone do not guarantee accessible contrast in every pairing.
- Typography families, a type scale, and a complete semantic spacing scale are not currently documented as dedicated tokens. Do not invent existing tokens; propose and document new ones when a deliberate system change is needed.
- Update this document whenever implemented tokens change.