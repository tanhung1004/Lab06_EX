# CI workflow location

The planned `ci.yml` belongs here. Add it after the workspace scripts and test setup exist so each CI command maps to a real, locally runnable script. The required gates are typecheck, lint, Vitest, audit, and Playwright E2E.
