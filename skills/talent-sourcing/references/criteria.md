# From a role to criteria

Aim for a filter set that is **specific enough to be relevant and loose enough to return people**. Show it to the user before spending.

## Fields
- **Titles**: 3 to 6 real-world variants. "Backend Engineer", "Software Engineer (Backend)", "Platform Engineer". Include the title the user wrote and the common alternatives. Avoid inflated or niche titles unless asked.
- **Seniority**: use what the role needs, not what the job post says. "Senior" usually means 5+ years of relevant work; map to a years range, not a single number.
- **Skills**: must-haves only, 3 to 8. Put nice-to-haves in keywords, not skills, so they do not exclude good people. Use the names people use on profiles ("Postgres" and "PostgreSQL").
- **Years**: a range. `minYears` is a floor, not a target. Leave `maxYears` empty unless the role truly is junior.
- **Location**: the city plus nearby hubs, spelled the common ways ("Bengaluru", "Bangalore"). For remote roles use countries or time zones, and say so.
- **Companies**: target employers you want people *from*; exclude the user's own company and any they name (no poaching lists they cannot contact).
- **Industries / keywords**: only when they genuinely narrow the field.

## Method
1. Rewrite the brief as one sentence: "Senior backend engineer, Rust, 5+ years, Berlin or remote EU."
2. Split **must** from **nice**. If everything is a must, the list will be empty; ask which two matter most.
3. Run the free parse (`zliptal_parse_criteria` / `zliptal sourcing parse`) and compare with your own. Show the user the merged result.
4. Predict volume: very narrow filters return few people. Offer one loosening up front (wider location, one fewer skill) rather than failing later.

## Empty or noisy results
Loosen **one constraint at a time**, in this order: years floor, location radius, secondary skill, seniority label, title variants. Tell the user what you changed. Re-estimate before spending again.

## Do not
- Add age, gender, nationality, photo, name-based or graduation-year filters. See `scoring-and-review.md`.
- Copy a job post's requirements verbatim; they are often wish lists.
