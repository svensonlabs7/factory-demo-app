# Tip calculator — spec

Static web page. Vanilla HTML/CSS/JS. No framework, no bundler, no backend.

## Stack (exhaustive)

- Runtime for tests and tooling: Node.js >= 20.0.0 (built and verified on v24.21.0). `engines.node` in `package.json` declares the floor.
- Browser runtime: native ES modules (`<script type="module">`), no transpilation.
- Test runner: Node's built-in `node:test` + `node:assert/strict`. No test framework dependency.
- Dependencies: none. `package.json` declares zero `dependencies` and zero `devDependencies`. Do not add one for this app without updating this file first.

## Folder structure (exhaustive)

- `index.html` — the page: two inputs (bill amount, tip percent), tip/total output, error message area. Inline `<style>`, no separate CSS file.
- `src/tip-calculator.js` — pure calculation module. No DOM access. Exports `calculateTip(billAmount, tipPercent) -> { tip, total }`.
- `src/tip-calculator.test.js` — unit tests for `tip-calculator.js`.
- `src/app.js` — DOM boundary. Reads the two inputs, calls `calculateTip`, writes the result or the caught error message into the page. Contains no calculation or validation logic.
- `package.json` — scripts and the Node version floor. No dependencies.
- `package-lock.json` — lockfile; zero third-party packages.
- `docs/why.md` — purpose, audience, and explicit scope cuts.
- `.factory/env.md` — install/build/test commands and their captured output.
- `CLAUDE.md` — this file.

## Test strategy

- Unit tests only, against `src/tip-calculator.js`, via `node --test src/tip-calculator.test.js`.
- Run with `npm test`.
- Required cases (exhaustive for this module): rounding to the nearest cent, an empty-string input, a zero input, a negative bill amount rejected with a specific message, a negative tip percent rejected with a specific message, a non-numeric bill amount rejected with a specific message, a non-numeric tip percent rejected with a specific message.
- `src/app.js` is DOM wiring only and is verified manually in a browser, not by an automated test (see `docs/why.md` for why).

## Constraints

- Do not add a UI framework, CSS framework, or bundler.
- Do not add a runtime dependency without first updating the "Stack" section above.
- Do not add a test framework; use `node:test`.
- Do not add a backend or persistence layer.
- Do not add a CI workflow; the factory's gate reviews every PR.
- Serve the page locally with `python3 -m http.server` from the repo root, then open `http://localhost:8000/`. Opening `index.html` directly via `file://` does not work in Chromium-based browsers because they block ES module imports from the `file://` scheme.
