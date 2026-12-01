# Why this app exists

A tip calculator for anyone splitting or checking a restaurant bill on their phone or laptop: type the bill total and a tip percentage, read the tip and the total back instantly. No sign-in, no save, no history — open the page, get an answer, close the tab.

## Who it serves

Anyone at the table who wants the number without doing the arithmetic in their head. No accounts, no saved preferences — it's a single-use tool, not a product someone returns to with state to remember.

## What was left out, and why

- **Split-the-bill / per-person amounts** — not in the request. Adding it means a third input and a third output the user didn't ask for.
- **Currency selection / formatting** — the request says "bill amount," not a currency. A locale-aware formatter is real scope the app doesn't need yet.
- **Rounding-mode options (round up to nearest dollar, etc.)** — one rounding rule (nearest cent) satisfies the spec; a toggle is a feature nobody asked for.
- **Persistence (remembering the last bill/tip)** — this is a single-use tool; local storage adds state to manage for no requested benefit.
- **A backend or build step** — the page is static and the calculation is a pure function; a server or bundler would add deploy and maintenance surface with nothing to show for it.
- **A CI workflow** — the factory's QA gate already reviews every PR; a second workflow would duplicate it.
