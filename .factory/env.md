Status: pass

## Install

```
$ npm install
```

```
up to date, audited 1 package in 90ms
found 0 vulnerabilities
```

No dependencies are declared, so this step only validates `package.json` is well-formed.

## Build

None. This is a static page with no bundler or transpile step; `index.html` loads `src/app.js` directly as a native ES module.

## Test

```
$ npm test

> tip-calculator@1.0.0 test
> node --test src/tip-calculator.test.js
```

```
✔ rounds the tip and total to the nearest cent (0.527253ms)
✔ treats an empty bill and tip as zero (0.056251ms)
✔ treats a zero bill and tip as zero (0.053501ms)
✔ rejects a negative bill amount with a clear message (0.138209ms)
✔ rejects a negative tip percent with a clear message (0.060917ms)
✔ rejects a non-numeric bill amount with a clear message (0.047625ms)
✔ rejects a non-numeric tip percent with a clear message (0.048959ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 23.983947
```

The test command names the single test file directly instead of a glob, so it has no shell- or Node-version-dependent expansion behavior.

## Manual verification (not part of the pass/fail gate above)

Served `index.html` with `python3 -m http.server` and loaded it in headless Chromium (`--dump-dom --virtual-time-budget=2000`): the ES module import resolved and the priming `update()` call ran with no thrown error, rendering the `$0.00`/`$0.00` placeholders for the still-empty inputs with the new `aria-live="polite" aria-atomic="true"` attributes present on `.results`.

Calculation-module edge cases confirmed directly under Node against the fixed `calculateTip`:

```
calculateTip('1e400', 10)  -> throws "Bill amount must be a number." (previously returned {tip: Infinity, total: Infinity})
calculateTip(-10, 15)      -> throws "Bill amount cannot be negative."
```
