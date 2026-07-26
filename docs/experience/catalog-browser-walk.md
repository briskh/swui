# Full catalog browser walk (check + fix)

Project-layer playbook for walking every Portal control demo with headless Chromium, failing closed on anomalies, fixing root causes, and keeping the gate in CI.

Related: [Local validation fast paths](local-validation-fast-paths.md), [Portal and MCP](portal-and-mcp.md), [Core quality matrix](quality-matrix.md) (ui-consumer state matrix — different surface).

## When to use

| Trigger | Action |
| --- | --- |
| Shared chrome, tokens, Alert/ScrollArea/DescriptionList, or many demos | Run catalog walk before handoff |
| Single demo or representative smoke only | Prefer `--grep` on `browser.spec.mjs` (see fast paths) |
| Theme × viewport state matrix | `ui-consumer` `test:browser`, not this walk |
| Release / CI parity | Full `REGISTRY_FIXTURE=1 … test:browser` (representative + walk × light/dark) |

## Mechanism (SSOT)

| Piece | Path / command |
| --- | --- |
| Route source | `examples/portal/.generated/catalog-index.json` (from `bun run sync-docs`) |
| Gate | `examples/portal/browser-catalog-walk.spec.mjs` |
| Config | `examples/portal/playwright.config.mjs` (`testMatch: browser*.spec.mjs`) |
| Demo registry | `examples/portal/src/demos/content.tsx` + `registry.ts` completeness assert |
| CI entry | `REGISTRY_FIXTURE=1 bun run --filter '@swqt/portal-example' test:browser` |

Shape: **one Playwright test per catalog group** (loop exports inside). Projects: `light` + `dark`. Viewport: `1280×800`.

## Detection depth (1C)

For each `/components/{group}/{slug}`:

1. **Smoke** — `h2` = export name; `[aria-label="{Name} demo"]` visible; no “Demo not registered”; empty `pageerror` + `console` type=`error`.
2. **A11y** — `@axe-core/playwright` tags `wcag2a` / `wcag2aa` / `wcag21aa` / `wcag22aa`; zero violations.
3. **Interaction** — slug → handler map for overlays, menus, selects, tabs, toasts, ThemeControl, table sort, etc. Unknown slugs: smoke + axe only.
4. **Documented exceptions** — `toastPolicy`, `ThemeProvider`, `useTheme`, `Theme`, `ChartTooltipContent`, `ChartLegendContent`: smoke + axe only (no interaction).

Fail closed: no known-failure allowlist unless a third-party noise has reproducible evidence and an explicit filter reason in the spec.

## Agent / maintainer loop

```text
sync-docs (if catalog changed)
  → run catalog walk (prefer --project light first)
  → triage failures (ui source vs portal demo vs chrome/tokens)
  → fix root cause
  → --grep "catalog walk: <Group>" re-verify
  → full light+dark test:browser before handoff
```

### Commands

```bash
# Iteration (fastest useful gate)
bun run --filter '@swqt/portal-example' test:browser --grep "catalog walk" --project light

# One group
bun run --filter '@swqt/portal-example' test:browser --grep "catalog walk: Overlay" --project light

# CI parity (representative + full walk × light/dark)
REGISTRY_FIXTURE=1 bun run --filter '@swqt/portal-example' test:browser

# After @swqt/ui or token edits
bun run check:design-contract
bun run check:html-standards
bun run --filter '@swqt/portal-example' typecheck
```

Stop a stale preview on `:4176` before a full run if timings blow up (`reuseExistingServer` can serve an old build).

## Fix policy (project facts)

| Symptom class | Prefer fix in | Notes |
| --- | --- | --- |
| Contrast / semantic HTML / focus / scroll keyboard | `packages/ui` or `packages/ui-tokens` | Contract gate must still pass |
| Missing TooltipProvider / demo-only markup | `examples/portal` | Portal shell mounts `TooltipProvider` with `ThemeProvider` |
| Sticky header translucency fooling axe | Portal chrome (`layout-shell`) | Prefer opaque `bg-background` for sticky headers |
| `dl` structure (e.g. hint as sibling of `dt`/`dd`) | `DescriptionList` | Wrapper `div` may only contain `dt`/`dd` |
| Scrollable region not keyboard-reachable | `ScrollArea` viewport `tabIndex={0}` or focusable demo region | |
| Interaction map drift after demo label change | Update handler in `browser-catalog-walk.spec.mjs` | Do not invent “click first button” |

Root-cause first: do not weaken axe asserts or skip groups to go green.

## Boundaries

- **In scope:** Portal catalog demos, portal chrome that every demo page inherits, tokens/components that demos exercise.
- **Out of scope:** `ui.swqt.net` deploy proof; ui-consumer screenshot baselines; deep per-control state matrices (see quality-matrix / R-SWUI-004).
- **Not plugin methodology:** paths, package filters, and portal-specific handlers stay in this doc + companion; do not copy into installed SWS skills.

## Evidence

- Gate commit / suite: full portal `test:browser` includes catalog walk (smoke + axe + interactions) for all catalog exports × light/dark.
- Companion validation handoff points here for Agent discovery.
