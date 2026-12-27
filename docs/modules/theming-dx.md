# Module 5: Theming, Demo & DX (`module:theming-dx`)

## Owned Files

- `src/components/ThemeProvider.jsx` — React context (`ThemeProvider`, `useTheme`) setting `data-stellar-theme` and optional inline CSS custom properties (`customTheme`).
- `src/styles.css` — CSS custom properties (`--stellar-*`), light/dark theme tokens, skeleton shimmer animations, and `.stellar-ui-*` component classes.
- `demo/` — Standalone Vite + React 18 showcase app (`demo/src/App.jsx`) aliasing `"stellar-payment-ui"` to `../src/index.js`.
- `docs/**`, `scripts/**`, `.github/**`, `.devcontainer/**`.

## Running the Demo Locally

```bash
npm run demo:dev     # Starts Vite on http://localhost:5173
npm run demo:build   # Verifies production bundle output
```

## Theme Tokens (`src/styles.css`)

`ThemeProvider` applies `data-stellar-theme="dark"` or `"light"` on `.stellar-ui-theme-root`. Pass `customTheme={{ "--stellar-accent-light": "#8b5cf6" }}` to override individual CSS variables without rewriting component CSS.

These are all the tokens `src/styles.css` defines. "same" means the light theme keeps the dark value.

### Surfaces

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--stellar-bg-surface` | `#11141b` | `#ffffff` | Not used by the built-in styles yet |
| `--stellar-bg-subtle` | `#161b24` | `#f8fafc` | Inputs, addresses and inset areas |
| `--stellar-bg-elevated` | `#1d2230` | `#f1f5f9` | Chips and dropdowns |

### Text

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--stellar-text-primary` | `#f8fafc` | `#0f172a` | Main text |
| `--stellar-text-secondary` | `#94a3b8` | `#475569` | Supporting text |
| `--stellar-text-muted` | `#64748b` | `#94a3b8` | Hints and placeholders |

### Borders

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--stellar-border` | `rgba(255, 255, 255, 0.09)` | `rgba(0, 0, 0, 0.09)` | Default borders |
| `--stellar-border-focus` | `rgba(56, 189, 248, 0.45)` | `rgba(2, 132, 199, 0.45)` | Borders of focused or highlighted elements |

### Accents

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--stellar-accent` | `#0284c7` | same | Not used by the built-in styles yet |
| `--stellar-accent-hover` | `#0369a1` | same | Not used by the built-in styles yet |
| `--stellar-accent-light` | `#38bdf8` | `#0284c7` | Highlighted text and icons |
| `--stellar-accent-glow` | `rgba(56, 189, 248, 0.15)` | `rgba(2, 132, 199, 0.15)` | Tinted accent background and glow |

### Status

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--stellar-success` | `#10b981` | same | Success text and icons |
| `--stellar-success-bg` | `rgba(16, 185, 129, 0.12)` | same | Success background |
| `--stellar-success-border` | `rgba(16, 185, 129, 0.25)` | same | Success border |
| `--stellar-danger` | `#f43f5e` | same | Error text and icons |
| `--stellar-danger-bg` | `rgba(244, 63, 94, 0.12)` | same | Error background |
| `--stellar-danger-border` | `rgba(244, 63, 94, 0.25)` | same | Error border |

### Radii

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--stellar-radius-sm` | `6px` | same | Small elements |
| `--stellar-radius-md` | `10px` | same | Inputs and buttons |
| `--stellar-radius-lg` | `14px` | same | Cards and panels |
| `--stellar-radius-pill` | `9999px` | same | Fully rounded badges |

### Typography and motion

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--stellar-font-sans` | `"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | same | Body text |
| `--stellar-font-mono` | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, monospace` | same | Addresses, hashes and amounts |
| `--stellar-transition` | `all 0.18s cubic-bezier(0.16, 1, 0.3, 1)` | same | Hover and focus transitions |
