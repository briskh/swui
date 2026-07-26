# Token set (`@swqt/ui-tokens`)

Calibrated 2026-07-16; **eauth chroma alignment** pass 2026-07-23; **color lanes** pass 2026-07-24 (`docs/experience/color-lanes.md`). Values match `src/tokens.css`.

## Theme contract

| Axis | Contract |
|------|----------|
| Runtime (organization apps) | `@swqt/ui` ThemeProvider resolves global `system`, `light`, or `dark` preference; do not mount a competing selector. |
| CSS | `:root` (light) and `.dark` (reserved) both defined. |
| Authority | Published `src/tokens.css` is the value SSOT for consumers. |

Light and dark share one scheme (**tech blue** H≈255° + achromatic neutrals); dark is the lightness invert of light — see [color-lanes.md](../../docs/experience/color-lanes.md).

## Foundations

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--background` | `oklch(1 0 0)` | `oklch(0.14 0 0)` | Page background |
| `--foreground` | `oklch(0 0 0)` | `oklch(0.95 0 0)` | Primary text |
| `--card` | `oklch(1 0 0)` | `oklch(0.14 0 0)` | Raised surfaces |
| `--card-foreground` | `oklch(0 0 0)` | `oklch(0.95 0 0)` | Text on cards |
| `--popover` | `oklch(1 0 0)` | `oklch(0.14 0 0)` | Overlay surfaces |
| `--popover-foreground` | `oklch(0 0 0)` | `oklch(0.95 0 0)` | Text on overlays |
| `--muted` | `oklch(0.965 0 0)` | `oklch(0.18 0 0)` | Quiet surfaces |
| `--muted-foreground` | `oklch(0.46 0.03 70)` | `oklch(0.68 0 0)` | Secondary text |
| `--primary` | `oklch(0.45 0.17 255)` | `oklch(0.72 0.14 255)` | Primary actions |
| `--primary-foreground` | `oklch(0.99 0.01 255)` | `oklch(0.05 0.01 255)` | On primary |
| `--secondary` | `oklch(0.96 0 0)` | `oklch(0.16 0 0)` | Secondary |
| `--secondary-foreground` | `oklch(0.28 0 0)` | `oklch(0.88 0 0)` | On secondary |
| `--accent` | `oklch(0.96 0 0)` | `oklch(0.16 0 0)` | Highlights |
| `--accent-foreground` | `oklch(0.40 0.14 255)` | `oklch(0.72 0.12 255)` | On accent |
| `--destructive` | `oklch(0.50 0.19 32)` | `oklch(0.72 0.16 32)` | Destructive button fill / alert text |
| `--destructive-foreground` | `oklch(0.99 0.006 32)` | `oklch(0.05 0.006 32)` | On destructive |
| `--border` | `oklch(0.90 0 0)` | `oklch(0.34 0 0)` | Borders |
| `--input` | `oklch(0.90 0 0)` | `oklch(0.34 0 0)` | Inputs |
| `--ring` | `oklch(0.45 0.17 255)` | `oklch(0.72 0.14 255)` | Focus ring |
| `--radius` | `8px` | `8px` | Panel radius base |

## Product semantics

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| `--status-ready` | `oklch(0.48 0.125 150)` | `oklch(0.72 0.12 150)` | Healthy |
| `--status-loading` | `oklch(0.45 0.17 255)` | `oklch(0.72 0.14 255)` | In-flight |
| `--status-error` | `oklch(0.50 0.19 32)` | `oklch(0.72 0.16 32)` | Failed (surface text/icons) |
| `--passkey` | `var(--status-ready)` | `var(--status-ready)` | WebAuthn CTA (= status-ready) |
| `--passkey-foreground` | `oklch(0.99 0.01 150)` | `oklch(0.05 0.01 150)` | Text on passkey |
| `--metric-instrument` | `oklch(0.45 0.17 255)` | `oklch(0.72 0.14 255)` | Instrument emphasis |
| `--metric-asset` | `oklch(0.46 0.03 70)` | `oklch(0.62 0.03 70)` | Asset emphasis |

Use `@swqt/ui` `Button variant="passkey"` for passkey step-up and WebAuthn CTAs; do not reuse `primary` for those flows.

### eauth reference drift (intentional)

| Token | eauth (`ui/src/index.css`) | swui | Reason |
|-------|---------------------------|------|--------|
| light `--destructive` / `--status-error` | `0.58` | `0.50` | AA on background, muted, and tinted alert surfaces |
| dark palette | cool slate + warm gold | L-invert of light (tech blue + achromatic) | One scheme, black/white flipped |

Passkey aliases `--status-ready` in both themes; `--passkey-foreground` is the on-button contrast pair.

## Control scale

| Tailwind utility | Value | Intended use |
|---|---:|---|
| `h-control-micro` / `size-control-micro` | 24px | Dense table header filters |
| `h-control-xs` / `size-control-xs` | 28px | Calendar navigation controls |
| `h-control-compact` / `size-control-compact` | 28px | Compact controls and tabs |
| `h-control-sm` / `size-control-sm` | 30px | Menus and small controls |
| `h-control-md` / `size-control-md` | 32px | Default controls |
| `h-control-lg` / `size-control-lg` | 40px | Large controls and viewport inset |

## Typography

| Token / utility | Stack | Notes |
|-----------------|-------|-------|
| `--font-sans` / `font-sans` | `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Default UI copy |
| `--font-serif` / `font-serif` | `ui-serif, "Songti SC", "SimSun", "Noto Serif CJK SC", "New York", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", Times, serif` | Reading / editorial; **system-local only** (no CDN, no `@font-face` in package) |
| `--font-mono` / `font-mono` | `ui-monospace, "SF Mono", "Cascadia Mono", "Segoe UI Mono", "Roboto Mono", "Noto Sans Mono CJK SC", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace` | Code, IDs, tokens; **system-local only** |

Use `font-serif` for long-form reading blocks, policy text, or headings where a serif voice is desired. Use `font-mono` for code, identifiers, and fixed-width data. Keep controls and dense UI on `font-sans`.

### TTY (`Tty`)

Fixed dark terminal canvas (`--tty-*` tokens) in both light and dark themes. Use `TtyLine` for one command/output row; `Tty` for sessions and logs. Copy strips `$` / `#` prompts from command lines via `stripShellPrompts`.

### Source code (`SourceCode`)

Syntax lanes on `--source-*` tokens (`--source-background` aliases `--card`). Pass `language` (`tsx`, `ts`, `js`, `json`, `css`, `bash`, …) for label + highlighting.
