# Why this app exists

## What it's for

Split a restaurant bill into a tip and a total without doing the arithmetic by hand. Enter the bill amount and a tip percent, read the tip and the total, updated as you type.

## Who it serves

One person, one device, one bill, in the moment at the table. Not a business tool and not multi-user.

## What was left out, and why

- **Splitting among multiple people.** The request asks for a tip and a total from a bill and a percent, not a per-person share. Adding a party-size field would double the input surface and the validation rules for a case nobody asked for.
- **Preset tip buttons (15% / 18% / 20%).** A nice-to-have, not part of the request. The single percent input already covers every value a preset would cover.
- **Saved history or multiple currencies.** Needs persistence and formatting rules with no stated requirement behind them.
- **A UI framework or bundler.** One page with two inputs and two outputs has no state complex enough to need one; it would add a build step for no behavior gained.
- **Automated UI/DOM tests for `src/app.js`.** The calculation — the part with real logic and edge cases (rounding, zero, empty, negative) — is isolated in `src/tip-calculator.js` and fully unit-tested. `src/app.js` is a thin, mechanical wire-up (read two inputs, call the function, set some text) with no branching of its own to test; it's verified by hand in a browser instead.
