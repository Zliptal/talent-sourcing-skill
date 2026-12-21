# Credits, estimates and caps

- **Free:** parse, estimate, usage, opening past searches and profiles, lists, export, drafting.
- **Spends:** a search or "load more" costs about **1.5 credits per new profile** (so about 38 for 25). People you already have cost nothing. **Enrich** costs about **9 credits** per person, charged once. Compensation lookups cost about 1.
- **Estimate first.** The estimate returns the worst case (`maxCredits`), the balance, and whether the account can search. The real charge can be lower.
- **Ceilings.** The server refuses, charging nothing, if your `max_credits` is below the worst case. Keys may also have a daily credit limit set by the user.
- **Retries.** A search retried with the same idempotency key returns the first result for free.

## Starter credits
A new account may get a small one-time grant on its first login (about 25 profiles' worth) so it can try a search. It is not unlimited. When it runs out, sourcing needs a plan or more credits (<https://zliptal.com/pricing>). Say this plainly; never imply the service is unlimited.

## What to say
- Before: "This search costs up to 38 credits. You have 154. Run it?"
- After: "Fetched 25 profiles for 36 credits. 118 left."
- When short: "You have 12 credits; the next page costs up to 38. Options: smaller page (size 8 ≈ 12 credits), add credits, or stop here."
