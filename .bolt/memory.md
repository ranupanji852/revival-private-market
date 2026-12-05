# Project memory

## Product intent & audience

- Imported Vite + React project; user goal was to get preview running after import (missing dependencies caused initial errors).
- User communicates in Indonesian.

## Brand personality & voice

- No brand/voice signals yet.

## Visual design & UX direction

- No design context yet (no code/UI details seen this turn).

## Decisions, constraints & rationale

- **Use Bun, not npm, for installs.** npm crashed internally resolving peer dependencies (vitest); project ships a `bun.lock`, so Bun install succeeded (541 packages).
- `bun.lock` was regenerated to match this environment during install.
- Project has 14 passing tests and passes TypeScript check; build succeeds.

## Open questions & assumptions

- Assumed no code fixes were needed; the reported errors stemmed solely from uninstalled dependencies (unverified against the user's original error message).
- Unknown what the app actually does — product domain, pages, and features not yet observed.