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
> node --test src/**/*.test.js
```

```
✔ rounds the tip and total to the nearest cent (0.578585ms)
✔ treats an empty bill and tip as zero (0.061167ms)
✔ treats a zero bill and tip as zero (0.046375ms)
✔ rejects a negative bill amount with a clear message (0.137792ms)
✔ rejects a negative tip percent with a clear message (0.313292ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 22.970679
```

## Manual verification (not part of the pass/fail gate above)

Served `index.html` with `python3 -m http.server` and drove it in headless Chromium over CDP (bill/tip inputs set via DOM events, outputs read back):

```
initial:              {tip: "$0.00", total: "$0.00", error: ""}
bill=50 tip=20%:      {tip: "$10.00", total: "$60.00", error: ""}
bill cleared:         {tip: "$0.00", total: "$0.00", error: ""}
bill=-10 (negative):  {tip: "—", total: "—", error: "Bill amount cannot be negative."}
bill=19.99 tip=15%:   {tip: "$3.00", total: "$22.99", error: ""}
```
