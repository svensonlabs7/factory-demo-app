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

✔ rounds a fractional tip to the nearest cent (0.310295ms)
✔ a zero bill produces a zero tip and zero total (0.054958ms)
✔ an empty bill is treated as zero (0.049708ms)
✔ an empty tip percent is treated as zero, leaving the total equal to the bill (0.043583ms)
✔ a negative bill is rejected with a clear message (0.317128ms)
✔ a negative tip percent is rejected with a clear message (0.048917ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 27.457668
```

Exit code: 0.

## Run

Static page, no server required: open `index.html` in a browser. To serve it over HTTP instead: `npx --yes serve .` (or any static file server) and visit the printed URL.

## Note on the pinned test command

`CLAUDE.md`'s test strategy originally specified `node --test src/` as the runner. In this sandbox's Node build (`v24.21.0`), that exact invocation throws `Error: Cannot find module '/workspace/project/src'` (`MODULE_NOT_FOUND`) — passing a bare directory as a positional argument to `--test` fails here, confirmed by reproducing the same failure against an unrelated throwaway directory outside this project. Bare `node --test` (no argument, run from the repo root) uses Node's default recursive `*.test.js` discovery and is unaffected; it finds and runs `src/calc.test.js` correctly. `package.json`'s `test` script and `CLAUDE.md` were both updated to the working form before this run.
