# Project memory

## Product intent & audience

- Imported Vite + React project; user's goal this turn: get preview running (believes build config in `.bolt/config.json` needed fixing).
- User communicates in Indonesian; replies sent in Indonesian.

## Brand personality & voice

- No brand/voice signals yet.

## Visual design & UX direction

- No design context yet (no UI details observed).

## Decisions, constraints & rationale

- **Use Bun, not npm, for installs.** npm crashed resolving peer dependencies (vitest); `bun.lock` shipped with project, Bun install succeeded (541 packages).
- **`.bolt/config.json` does not exist and is not a real Bolt config mechanism** — explained to user that build/preview is governed by `package.json` and `vite.config.ts`. No changes made; preview should work as-is.
- `vite.config.ts` is tailored for TanStack Start (project uses TanStack Start despite the vite-react framework label).
- Verified previously: deps installed, build succeeds, 14 tests pass, TypeScript check clean.
- Guided user to reload preview and report any error message if issues persist.

## Open questions & assumptions

- App's actual domain, pages, and features still unobserved.
- Whether preview now works for the user is unconfirmed; if errors persist, root cause is not `.bolt/config.json`.
- Discrepancy between declared framework (vite-react) and TanStack Start config not yet clarified with user.