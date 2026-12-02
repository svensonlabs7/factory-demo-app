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
✔ rounds the tip and total to the nearest cent (0.518503ms)
✔ treats an empty bill and tip as zero (0.05525ms)
✔ treats a zero bill and tip as zero (0.052334ms)
✔ rejects a negative bill amount with a clear message (0.141085ms)
✔ rejects a negative tip percent with a clear message (0.065708ms)
✔ rejects a non-numeric bill amount with a clear message (0.049042ms)
✔ rejects a non-numeric tip percent with a clear message (0.202168ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 24.985985
```

The test command names the single test file directly instead of a glob, so it has no shell- or Node-version-dependent expansion behavior.

## Manual verification (not part of the pass/fail gate above)

Served `index.html` with `python3 -m http.server` and loaded it in headless Chromium (`--dump-dom --virtual-time-budget=2000`): the ES module import resolved and the priming `update()` call ran with no thrown error, rendering the `$0.00`/`$0.00` placeholders for the still-empty inputs with the `aria-live="polite" aria-atomic="true"` attributes present on `.results`.

Calculation-module edge cases confirmed directly under Node against `calculateTip`:

```
calculateTip('1e400', 10)  -> throws "Bill amount must be a number." (Infinity is rejected, not propagated)
calculateTip(-10, 15)      -> throws "Bill amount cannot be negative."
calculateTip(2.25, 94)     -> { tip: 2.12, total: 4.37 } (previously { tip: 2.11, total: 4.36 }: dividing the percent
                              by 100 before multiplying produced 2.1149999999999998 instead of 2.115, rounding down)
```

Swept 80,901 bill/percent combinations (bills $0.00-$200.00 in $0.25 steps, percents 0-100) comparing `calculateTip`'s
tip-in-cents against the exact decimal product: 0 mismatches. The integer-cents arithmetic (round the bill to cents,
then round `billCents * percent / 100`) removes the float-division-first rounding error entirely rather than patching
the one reported case.
