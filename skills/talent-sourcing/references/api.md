# REST fallback

Base: `https://zliptal.com/api/v1`. Auth: `Authorization: Bearer $ZLIPTAL_API_KEY`. Responses are `{ "success": true, "data": … }` or `{ "success": false, "error": { "code", "message", "details" } }`.

Never echo the key. Always send a spend ceiling and an idempotency key on spending calls.

```bash
# Free: balance, plan, what this key may do
curl -s -H "Authorization: Bearer $ZLIPTAL_API_KEY" https://zliptal.com/api/v1/usage

# Free: cost of the next page
curl -s -X POST -H "Authorization: Bearer $ZLIPTAL_API_KEY" -H "Content-Type: application/json" \
  -d '{"size":25}' https://zliptal.com/api/v1/sourcing/estimate

# Free: brief → filters
curl -s -X POST -H "Authorization: Bearer $ZLIPTAL_API_KEY" -H "Content-Type: application/json" \
  -d '{"prompt":"senior Rust engineer in Berlin"}' https://zliptal.com/api/v1/sourcing/parse

# Spends: search. X-Max-Credits is enforced before charging; Idempotency-Key makes a retry free.
curl -s -X POST -H "Authorization: Bearer $ZLIPTAL_API_KEY" -H "Content-Type: application/json" \
  -H "X-Max-Credits: 40" -H "Idempotency-Key: $(uuidgen)" \
  -d '{"prompt":"senior Rust engineer in Berlin","size":25}' https://zliptal.com/api/v1/sourcing/search
```

Other routes: `GET /sourcing/searches`, `GET /sourcing/searches/:id`, `POST /sourcing/searches/:id/more`, `GET /sourcing/contacts/:id`, `POST /sourcing/contacts/:id/enrich`, `GET|POST /sourcing/lists`, `POST /sourcing/lists/:id/contacts`, `POST /sourcing/contacts/export`.

Error codes you will see: `UNAUTHORIZED`, `INSUFFICIENT_CREDITS`, `SPEND_LIMIT_EXCEEDED`, `PLAN_UPGRADE_REQUIRED`, `SUBSCRIPTION_REQUIRED`, `API_KEY_NOT_ALLOWED` (the key lacks the scope named in `details.requiredScope`), `RATE_LIMITED`, `PROVIDER_ERROR`. See `connect.md` for what to tell the user.
