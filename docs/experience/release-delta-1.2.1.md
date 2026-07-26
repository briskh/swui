# 1.2.1 / tokens 1.2.0 release delta

Coordinated palette release: `@swqt/ui-tokens@1.2.0` (theme overhaul) plus `@swqt/ui@1.2.1` (catalog-walk a11y patches).

## Source delta

### `@swqt/ui-tokens` 1.1.0 → 1.2.0

| Change | Consumer-visible result |
|--------|-------------------------|
| Light brand | Tech blue H≈255°; achromatic white canvas; black foreground |
| Dark theme | Same scheme with L invert + AA floors; near-black `0.14` canvas, soft-white `0.95` copy |
| Dark quiet surfaces | Visible gray ladder (`muted` `0.18`, `border`/`input` `0.34`) |
| Docs | `TOKENS.md` + `docs/experience/color-lanes.md` aligned to SSOT |

### `@swqt/ui` 1.2.0 → 1.2.1

| Change | Consumer-visible result |
|--------|-------------------------|
| `Alert` variants | Contrast / semantic fixes from catalog browser walk |
| `DescriptionList` | Hint content in `<dt>` for a11y |
| `ScrollArea` | Focusable region (`tabIndex={0}`) |

## Freshness contract

| Surface | Expected |
|---------|----------|
| Local / packed `@swqt/ui-tokens` | `1.2.0` |
| Local / packed `@swqt/ui` | `1.2.1` |
| npm `@swqt/ui-tokens` | `1.2.0` (`latest`) after authorized publish |
| npm `@swqt/ui` | `1.2.1` (`latest`) after authorized publish |
| Production Portal / MCP | unchanged until separately authorized deploy |

## Verification

**Pre-publish (2026-07-26)**

- `sync-docs` / `sync-docs:check` / `check:catalog-export` / `check:design-contract`: passed
- Portal unit tests: 20 pass
- `example:build` + `portal:build`: passed
- `pack` + `check:npm-publish-audit`: **0 blocking**, 4 reviewed public service URL warnings
- `verify:packed-consumer`: nested and workspace-hoisted each **34 passed / 6 declared skips**; shipped docs byte-match SSOT

**Post-publish (2026-07-26)**

- GitHub Release [`v1.2.1`](https://github.com/briskh/swui/releases/tag/v1.2.1) → Actions `publish-npm.yml` succeeded (`+ @swqt/ui-tokens@1.2.0`, `+ @swqt/ui@1.2.1`, provenance published)
- Registry: `npm view @swqt/ui-tokens version` → **1.2.0**; `npm view @swqt/ui version` → **1.2.1**
- Packages: https://www.npmjs.com/package/@swqt/ui-tokens · https://www.npmjs.com/package/@swqt/ui
