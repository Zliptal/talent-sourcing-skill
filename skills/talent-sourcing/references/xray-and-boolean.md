# Search strings for the human to run

These are strings the **user** pastes into a search box themselves. You do not run them, drive a browser, or collect results. Many sites forbid automated collection; manual searching is the user's call and their responsibility.

## Boolean basics
- `AND`, `OR`, `NOT` in capitals; quotes for exact phrases; parentheses to group. Keep each OR group to synonyms of one idea.
- Pattern: `(title variants) AND (must-have skill variants) AND (location variants) NOT (exclusions)`

Example: `("backend engineer" OR "software engineer" OR "platform engineer") AND (Rust OR Tokio) AND (Berlin OR Germany) NOT (intern OR junior)`

## Google "X-ray" patterns
Replace the bracketed parts. Test in small steps; add one clause at a time.

- Public GitHub profiles: `site:github.com "Berlin" "Rust" -site:github.com/topics -inurl:issues`
- Personal sites and blogs: `("Rust" AND "backend") ("about me" OR "resume") "Berlin" -jobs`
- Conference speakers: `("Rust" OR "Tokio") ("speaker" OR "talk") "Berlin" 2024..2026`

Always give the user 2 or 3 variants of different strictness (tight, medium, wide) and tell them which to start with.

## Tips
- If a string returns thousands of results, add a must-have skill or tighten location. If it returns none, drop the least important clause.
- Respect each site's terms and rate limits; the user should not run hundreds of queries in a row.
- Anything found this way still needs checking before contact: see `compliance.md`.
