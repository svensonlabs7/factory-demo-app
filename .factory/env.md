Status: pass

## Install

Command:

```
npm install
```

Output (last lines):

```
up to date, audited 1 package in 87ms

found 0 vulnerabilities
```

There are no runtime dependencies; this step only resolves npm's own bookkeeping and writes `package-lock.json`.

## Test

Command:

```
npm test
```

Output (last lines):

```
> tip-calculator@1.0.0 test
> node --test src/*.test.mjs

✔ rounds to the nearest cent instead of drifting (0.523837ms)
✔ zero bill and zero tip produce all-zero cents (0.056125ms)
✔ empty strings behave the same as zero input (0.044667ms)
✔ negative bill amount is rejected with its own error (0.044042ms)
✔ negative tip percent is rejected with its own error (0.051125ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 23.86241
```

## Build

No build step. The page is static files (`index.html`, `styles.css`, `src/app.js`, `src/tipCalculator.mjs`) served as-is; there is nothing to compile or bundle.

## Run

Serve the repo root with any static file server and open `index.html`, for example:

```
npx http-server -p 8080
```

Then visit `http://localhost:8080/`.
