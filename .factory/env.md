Status: pass

## Install

```
$ npm install
```

```
added 35 packages, and audited 36 packages in 451ms

12 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

## Build

No build step. The page is static HTML/CSS/JS loaded directly by the browser as ES modules.

## Test

```
$ npx vitest run
```

```
 RUN  v5.1.2 /workspace/project


 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  08:33:36
   Duration  85ms (transform 66%, import 19%, tests 7%, worker 7%)
```

## Run

```
$ python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html`. No server required for production use — opening `index.html` directly also works.
