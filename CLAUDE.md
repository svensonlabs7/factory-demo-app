# CLAUDE.md

Spec for the tip calculator. Read this before changing anything.

## Stack

- Runtime: Node.js 20+ (test runner only; the page itself needs no runtime).
- Language: vanilla JavaScript, ES modules (`.mjs` for the calculation module, `<script type="module">` in the page). No TypeScript, no JSX.
- No framework, no bundler, no build step. The page is static files served as-is.
- No runtime npm dependencies. `package.json` exists only to declare `"type": "module"` and the `test` script.
- Test runner: Node's built-in `node:test` + `node:assert/strict`. No Jest, Vitest, or Mocha.

## Folder structure

Exhaustive:

- `index.html` holds the page markup and loads `styles.css` and `src/app.js`.
- `styles.css` holds page styling. No preprocessor.
- `src/tipCalculator.mjs` is the calculation module: pure functions, no DOM access, no `window`/`document` references.
- `src/tipCalculator.test.mjs` holds the unit tests for `src/tipCalculator.mjs`.
- `src/app.js` does the DOM wiring. It reads the two inputs, calls `tipCalculator.mjs`, and writes the result or error into the page. It contains no arithmetic and no rounding logic.
- `docs/why.md` holds the product rationale: audience, scope, deliberate omissions.
- `CLAUDE.md` is this file.

## Test strategy

- Unit tests only, targeting `src/tipCalculator.mjs` exclusively. `src/app.js` (DOM wiring) is not unit tested; it has no branching logic of its own to test.
- Runner: Node's built-in test runner.
- Command: `npm test`. The exact invocation lives in `package.json`'s `test` script, not duplicated here.
- Required cases, each a separate `test()` block: rounding to the nearest cent, empty-string input, zero input, a negative bill amount rejected with a non-empty error message, and a negative tip percent rejected with its own error message.

## Constraints

- Do not add a runtime dependency. Zero entries in `package.json` `dependencies`.
- Do not add a bundler or build step. The browser must load `src/app.js` and `src/tipCalculator.mjs` directly as ES modules.
- Do not put arithmetic or rounding logic in `src/app.js`. All of it lives in `src/tipCalculator.mjs`.
- Do not use floating-point dollars as the internal unit anywhere past the initial parse. Convert to integer cents before any rounding or addition.
- Do not add a CI workflow file. The factory's own QA gate reviews every PR.
- Run `npm test` before every commit that touches `src/`.
