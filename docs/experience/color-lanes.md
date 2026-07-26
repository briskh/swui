# Color lanes (OKLCH)

Shared light/dark palette for `@swqt/ui-tokens`. Values in `packages/ui-tokens/src/tokens.css`.

## Theme concept — one scheme, L inverted

Light and dark share the same brand and product hues. Dark is the **lightness invert** of light (`L' ≈ 1 − L`), with chroma/hue held constant.

| Mode | Surfaces | Copy | Brand |
|------|----------|------|-------|
| **Light** | Pure white + achromatic grays | Black / gray (no hue on foreground) | Tech blue H≈255° |
| **Dark** | Near-black + achromatic grays | Soft white / gray | Same tech blue, L inverted |

**Passkey** aliases **status-ready** (green product lane) in both themes. TTY canvas stays a fixed dark terminal in every theme.

## Light foundations

| Token | oklch |
|-------|-------|
| `--background` / `--card` / `--popover` | `1 0 0` |
| `--muted` | `0.965 0 0` |
| `--secondary` / `--accent` | `0.96 0 0` |
| `--border` / `--input` | `0.90 0 0` |
| `--foreground` | `0 0 0` |
| `--secondary-foreground` | `0.28 0 0` |
| `--muted-foreground` | `0.46 0.03 70` |
| `--primary` | `0.45 0.17 255` |
| `--primary-foreground` | `0.99 0.01 255` |
| `--accent-foreground` | `0.40 0.14 255` |

## Dark foundations (invert + AA floor)

Solid fills and muted text use `L' ≈ 1 − L`, then floor L so pairs clear WCAG AA 4.5:1 on black (near-black on-fill text).

| Token | oklch |
|-------|-------|
| `--background` / `--card` / `--popover` | `0.14 0 0` |
| `--muted` | `0.18 0 0` |
| `--secondary` / `--accent` | `0.16 0 0` |
| `--border` / `--input` | `0.34 0 0` |
| `--foreground` | `0.95 0 0` |
| `--secondary-foreground` | `0.88 0 0` |
| `--muted-foreground` | `0.68 0 0` |
| `--primary` | `0.72 0.14 255` |
| `--primary-foreground` | `0.05 0.01 255` |
| `--accent-foreground` | `0.72 0.12 255` |

## Product semantics

| Token | Light | Dark (invert + AA floor) |
|-------|-------|-------------------|
| `--status-ready` | `0.48 0.125 150` | `0.72 0.12 150` |
| `--status-error` / `--destructive` | `0.50 0.19 32` | `0.72 0.16 32` |
| `--passkey` | `var(--status-ready)` | `var(--status-ready)` |
| `--passkey-foreground` | `0.99 0.01 150` | `0.05 0.01 150` |

## Aliases

```css
--ring: var(--primary);
--status-loading: var(--primary);
--metric-instrument: var(--primary);
--card-foreground: var(--foreground);
--popover-foreground: var(--foreground);
```

## Validation

- `bun run check:design-contract`
- Portal `/colors` in light and dark
- `bun run --filter '@swqt/ui-consumer-example' test:browser`

## Tuning

- **Surfaces too flat in dark** → raise muted/secondary/border L together (keep achromatic ladder)
- **Primary too loud** → lower `--primary` C in both themes together
- **Muted text weak** → raise `--muted-foreground` L (dark uses neutral gray; stay achromatic)
