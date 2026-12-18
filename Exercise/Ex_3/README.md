# Exercise 3 — CI, E2E, and career note

`CAREER_SKILLS.md` connects six engineering skills to the Lab 6 code and cites the original survey/research sources. The repository root `AGENTS.md` defines agent boundaries. `.github/workflows/ci.yml` runs typecheck, lint, Vitest, production build, npm audit, and a Playwright browser smoke flow on push/PR.

From `Exercise/`, run `npm run verify` for the same gates. Run `npx playwright install chromium` once before local E2E. The browser test currently checks the frontend shell without external service credentials; full Firebase, MongoDB, and storage flows require a configured environment.
