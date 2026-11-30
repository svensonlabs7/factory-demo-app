Status: pass

## Install

```
$ node --version
v24.21.0
$ npm --version
11.21.0
$ npm install
up to date, audited 1 package in 87ms

found 0 vulnerabilities
```

## Build

No build step. This is a static page served as-is: `index.html` loads `src/app.js` directly as an ES module. Nothing to compile or bundle.

## Test

```
$ npm test

> test
> node --test

✔ rounds a fractional tip to the nearest cent (0.408668ms)
✔ a zero bill produces a zero tip and zero total (0.056541ms)
✔ an empty bill is treated as zero (0.047708ms)
✔ an empty tip percent is treated as zero, leaving the total equal to the bill (0.04375ms)
✔ a negative bill is rejected with a clear message (0.04475ms)
✔ a negative tip percent is rejected with a clear message (0.044583ms)
✔ a non-numeric bill is rejected with a clear message (0.037542ms)
✔ a non-numeric tip percent is rejected with a clear message (0.043209ms)
✔ a hex-notation bill is rejected as invalid, not parsed (0.047667ms)
✔ an exponent-notation tip percent is rejected as invalid, not parsed (0.073208ms)
✔ a whitespace-only bill is rejected as invalid, not treated as zero (0.045209ms)
✔ a bill amount over the sanity cap is rejected with a clear message (0.036083ms)
✔ a tip percent over the sanity cap is rejected with a clear message (0.043709ms)
✔ formatCents renders a dollar amount with two decimal places (0.032875ms)
✔ formatCents renders zero cents as $0.00 (0.024541ms)
ℹ tests 15
ℹ suites 0
ℹ pass 15
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 28.278742
```

Exit code: 0. (Test count went from 8 to 15 this round: 7 new cases for hex/exponent rejection, whitespace-only rejection, the magnitude cap on both fields, and `formatCents`, added while closing the `calc.js` parse/format boundary findings — see `CLAUDE.md`'s updated contract section.)

## Run

Opening `index.html` directly over `file://` does not work and is not a supported way to run this page. `<script type="module">` is fetched with CORS semantics, and a `file://` document has a null origin, so the browser blocks the load of `src/app.js`. Verified this directly with a headless browser (`chromium --headless=new`) driven over the Chrome DevTools Protocol: loading `file:///workspace/project/index.html`, setting the bill and tip fields, and dispatching `input` events left the tip/total outputs at their initial `$0.00` and logged `Access to script at 'file:///workspace/project/src/app.js' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: chrome, ... http, https, ...` to the console.

The documented way to run the page is a static file server:

```
$ npx --yes serve .
```

(or `python3 -m http.server`, or any other static file server), then visit the printed URL. Verified the same CDP harness against `python3 -m http.server 8112`: `http://localhost:8112/index.html` loaded with no console errors, `src/app.js` was served with `Content-type: text/javascript` (satisfying the module-script MIME-type requirement), and setting bill `100` / tip `10` produced `tipOutput: "$10.00"`, `totalOutput: "$110.00"` in the DOM.

## Note on the pinned test command

`CLAUDE.md`'s test strategy originally specified `node --test src/` as the runner. In this sandbox's Node build (`v24.21.0`), that exact invocation throws `Error: Cannot find module '/workspace/project/src'` (`MODULE_NOT_FOUND`) — passing a bare directory as a positional argument to `--test` fails here, confirmed by reproducing the same failure against an unrelated throwaway directory outside this project. Bare `node --test` (no argument, run from the repo root) uses Node's default recursive `*.test.js` discovery and is unaffected; it finds and runs `src/calc.test.js` correctly. `package.json`'s `test` script and `CLAUDE.md` were both updated to the working form before this run.
