Status: pass

## Install

```
$ npm install
```

```
added 35 packages, and audited 36 packages in 6s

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
      Tests  9 passed (9)
   Start at  08:44:42
   Duration  83ms (transform 72%, import 16%, tests 6%, worker 5%)
```

## Run

```
$ python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html`. No server required for production use — opening `index.html` directly also works.
