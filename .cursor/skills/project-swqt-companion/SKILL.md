---
name: project-swqt-companion
description: Project facts and validation handoff for this repository.
---

# Project Companion

## Validation handoff

- **Fast paths (local iteration):** [docs/experience/local-validation-fast-paths.md](../../docs/experience/local-validation-fast-paths.md) — contract/typecheck/targeted Playwright `--grep` before full browser matrix.
- **Full catalog browser walk (check + fix):** [docs/experience/catalog-browser-walk.md](../../docs/experience/catalog-browser-walk.md) — headless walk of every Portal `/components/...` demo (smoke + axe + interactions); triage → root-cause fix → re-run; CI via portal `test:browser`.
- Project E2E: `bun run --filter '@swqt/ui-consumer-example' test:browser` and `REGISTRY_FIXTURE=1 bun run --filter '@swqt/portal-example' test:browser` (includes catalog walk).
- CI: `.github/workflows/quality.yml` runs frozen install, docs sync/check, catalog/design contracts, package and Portal typechecks/builds/tests/browser gates, MCP smoke, and packed-consumer verification.
- MCP contract: `bun run --filter '@swqt/portal-example' test` plus `bun run --filter '@swqt/portal-example' mcp:smoke`.
- Package freshness: `bun run verify:packed-consumer` compares installed tarball Agent/docs bytes with `packages/*` SSOT and validates nested and hoisted consumers.
- Host/bootstrap: `sw doctor --project .`; project MCP slots must contain stdio `sw mcp` plus the independent `swui` URL and no `SW_MCP_*` / `SW_SWS_*` env keys.
- Public path: only `https://agent.swqt.net/mcp/swui` is the swui MCP endpoint; `/mcp` and `/mcp/sws` belong to SWS.
- Local / source (2026-07-26): `@swqt/ui` and local swui MCP source are **1.2.1**; `@swqt/ui-tokens` is **1.2.0** (tech-blue light + inverted dark palette). Pre-publish gates: see [release-delta-1.2.1.md](../../docs/experience/release-delta-1.2.1.md).
- npm registry: still `@swqt/ui@1.2.0` / `@swqt/ui-tokens@1.1.0` until authorized 1.2.1 / tokens 1.2.0 publish.
- External production MCP/Portal: still on older deploy until separately authorized; npm freshness must not be inferred as production freshness.
- Schema discovery: `sw schema list` / `sw schema show`; full schemas are opt-in.
- Invocation path: local-cli; stateBoundary=local-project.
- Workflow reads use `stat --view next`, `graph`, `plan-read`, and `get-section`; writes are tool-first.
- Local methodology comes from `sw mcp` / `sws://*`; `SW_MCP_CACHE` is legacy/ignored.
