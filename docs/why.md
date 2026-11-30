# Why this app exists

## What it's for

A tip calculator. Someone types a bill amount and a tip percent, and sees the tip and the total right away, without pressing a button.

## Who it serves

Anyone splitting or checking a restaurant bill on their phone or laptop. No account, no history, no sharing — just the one calculation, right now.

## What was left out, and why

- **No persistence.** The page does not remember the last bill or percent. Nobody re-opens a tip calculator expecting yesterday's number.
- **No bill splitting.** "Split between N people" is a different, bigger feature with its own rounding questions (who absorbs the leftover cent). Out of scope for a page that only promised a tip and a total.
- **No preset tip buttons (15% / 18% / 20%).** A nice-to-have, not part of the request. Easy to add later without touching `calc.js`.
- **No currency selection.** One locale, dollars and cents. A currency switch would change formatting, not the math, and nothing in the request asked for it.
- **No framework, build step, or bundler.** One page, one script, one tiny pure module. A build pipeline would add moving parts with nothing to build.
- **No end-to-end/browser test.** The DOM wiring in `src/app.js` is intentionally thin — it reads two inputs, calls one function, writes the result. The behavior worth testing (rounding, validation, edge cases) lives entirely in `src/calc.js`, which is unit-tested directly.
