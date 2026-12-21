# Connecting to Zliptal

Zliptal is the account that holds the talent data and the credits. Three ways to reach it, in order of preference.

## 1. MCP tools (best)
If tools named `zliptal_*` exist, call `zliptal_status` first. It confirms the connection, plan, credits, and what this key may do.

If they do not exist, the user adds the hosted server once, with an API key they create in Zliptal → Settings → Developers:

- Claude Code: `claude mcp add --transport http zliptal https://zliptal.com/api/v1/mcp --header "Authorization: Bearer YOUR_KEY"`
- Cursor, Windsurf, VS Code and others: add `{"mcpServers":{"zliptal":{"url":"https://zliptal.com/api/v1/mcp","headers":{"Authorization":"Bearer YOUR_KEY"}}}}` to the tool's MCP config.

Never ask the user to paste the key into chat. They put it in the command or config themselves. If they already pasted one, tell them to revoke it in Settings → Developers and create another.

## 2. REST
If MCP is not possible, the user sets `ZLIPTAL_API_KEY` in their environment. Call `https://zliptal.com/api/v1/…` with `Authorization: Bearer $ZLIPTAL_API_KEY`. See `api.md`.

## 3. The `zliptal` CLI (optional)
If the user already has the CLI (`zliptal whoami --json`), it works too: use `--json`, read the exit code, and pass `--max-credits` with the number you quoted when no terminal is attached.

## Errors → what to say

| Code | Meaning | Say |
|---|---|---|
| `UNAUTHORIZED` / `NOT_LOGGED_IN` | no valid key | Ask them to create a key in Zliptal → Settings → Developers and add it to their tool (see above). |
| `INSUFFICIENT_CREDITS` | balance too low | Show the balance and the cost; they can buy credits in Zliptal → Billing. Do not retry. |
| `SPEND_LIMIT_EXCEEDED` | over the ceiling you set, or the key's daily limit | Show both numbers; ask before raising the ceiling. |
| `PLAN_UPGRADE_REQUIRED` | the plan does not include sourcing and no starter credits remain | Explain; link <https://zliptal.com/pricing>. Offer the offline steps meanwhile. |
| `RATE_LIMITED` | too many calls | Wait and retry once; do not hammer. |
| `API_KEY_NOT_ALLOWED` / `FORBIDDEN` | this key lacks a permission | Name the permission; the user creates a key with that permission in Settings → Developers. Only suggest `outreach:send` if they asked to email people. |
| `PROVIDER_ERROR` | upstream data source failed | Retry once with the same idempotency key; if it fails again, say so. |

## Working offline
With no connection you can still: build criteria, write X-ray strings for the user to run, draft outreach, and score a CV the user pastes against a brief. Say clearly that nothing was fetched from Zliptal.
