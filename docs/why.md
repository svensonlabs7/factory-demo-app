# Why this app exists

A split-the-bill moment at a restaurant table: someone needs the tip and the total fast, without
opening a spreadsheet or trusting mental math on a 18% tip for a $47.30 check. The audience is
anyone with a phone browser and a bill in front of them, not accountants and not a point-of-sale
integration.

The page asks for two numbers and shows two numbers back, updated as you type. That is the whole
product.

## Left out, and why

- **No currency selection or locale formatting.** The request is a single static page for a single
  use case. Supporting multiple currencies would add parsing rules (thousands separators, currency
  symbols) with no stated need.
- **No bill-splitting (dividing by a party size).** Not in the request. Adding it now would be a
  second feature guessed at, not asked for.
- **No persistence.** Nothing is saved between visits. A tip calculator has no reason to remember
  your last bill.
- **No server, no build step, no framework.** The request is for a static page. A build pipeline
  or a client framework would add moving parts a one-page calculator does not need.
- **No validation beyond what the calculation needs.** Non-numeric text in either field is treated
  as zero, the same as an empty field, because the calculation only needs a number to work with.
  A negative bill amount is rejected because it has no sane interpretation (a negative tip or
  total would be confusing on screen); a negative tip percent is rejected for the same reason.
