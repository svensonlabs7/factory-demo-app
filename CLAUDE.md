# CLAUDE.md — Tip Calculator

Spec for this repo. Read this before touching code.

## Stack (exhaustive)

- Runtime: static HTML + vanilla JS (ES modules). No framework, no bundler, no CSS framework.
- Node.js `>=24 <26` for tooling and tests only (not required to view the page).
- Test runner: `vitest@5.1.2`, pinned exact in `package.json` (no `^`/`~`).
- No other dependencies. Do not add one without updating this file.

## Folder structure (exhaustive)

```
index.html        # the one page: markup + inline <style>, loads src/app.js
src/calc.js       # pure calculation module — no DOM, no I/O
src/app.js        # DOM wiring only — reads inputs, calls calc.js, writes outputs
src/calc.test.js  # vitest unit tests for calc.js
vitest.config.js  # excludes .claude/ bun:test fixtures from test discovery — see comment in the file
package.json
package-lock.json
README.md
CLAUDE.md
docs/why.md
.factory/env.md
.gitignore
```

## Test strategy

- Unit tests only, on `src/calc.js`, with `vitest`.
- Run with: `npx vitest run`
- `src/app.js` is DOM-wiring glue and is not unit tested; verify it by opening `index.html`.
- Required cases (exhaustive for this change): rounding to cents, zero input, empty-string input, negative bill amount rejected, negative tip percent rejected, non-numeric bill rejected, non-numeric tip percent rejected, bill amount above the maximum rejected, tip percent above the maximum rejected — each with a clear error message.

## Constraints (exhaustive — commands, not suggestions)

1. All calculation logic MUST live in `src/calc.js`. `src/app.js` MUST NOT contain arithmetic or rounding.
2. `src/calc.js` MUST NOT touch the DOM, `window`, or any browser API. It takes strings/numbers in, returns plain data out.
3. `computeTip` MUST return a discriminated union: `{ ok: true, tip, total }` or `{ ok: false, error }`. Callers MUST NOT use exceptions or `NaN` sentinels to signal a rejected input.
4. Money values MUST be rounded to the cent (`Math.round(n * 100) / 100`) before being returned or displayed.
5. Do not add a bundler, framework, or CSS library.
6. Do not add a CI workflow file. The factory's QA gate reviews every PR.
7. Do not add a backend/server. The page must work as a static file.
