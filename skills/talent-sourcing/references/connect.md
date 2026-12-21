# Connecting to Zliptal

Zliptal is the account that holds the talent data and the credits. Three ways to reach it, in order of preference.

## 1. MCP tools (best)
If tools named `zliptal_*` exist, call `zliptal_status` first. It confirms the login, plan, credits, and what this connection may do.

If it is not connected, the user adds the server once:
- Claude Code: `claude mcp add zliptal -- npx -y @zliptal/cli mcp`
- Others: run `npx -y @zliptal/cli setup <codex|cursor|windsurf|vscode>` and paste the printed config.

## 2. The `zliptal` CLI
Check with `zliptal whoami --json` (or `npx -y @zliptal/cli whoami --json`). If it says `NOT_LOGGED_IN`:

> Run `npx -y @zliptal/cli login`. A browser tab opens: check the code matches, pick your workspace, approve. No key to copy.

Always use `--json` and read the exit code. Spending commands need `--yes` or `--max-credits N` when no terminal is attached; pass `--max-credits` with the number you quoted.

## 3. REST
Only if neither is possible. The user sets `ZLIPTAL_API_KEY` (created in Zliptal → Settings → Developers). Never ask them to paste a key into chat; ask them to set it in their environment. See `api.md`.

## Errors → what to say

| Code | Meaning | Say |
|---|---|---|
| `NOT_LOGGED_IN` (10) | no valid key | Ask them to run `zliptal login`. |
| `INSUFFICIENT_CREDITS` (11) | balance too low | Show the balance and the cost; they can buy credits in Zliptal → Billing. Do not retry. |
| `SPEND_LIMIT_EXCEEDED` (12) | over the ceiling you set, or the key's daily limit | Show both numbers; ask before raising the ceiling. |
| `PLAN_UPGRADE_REQUIRED` (13) | the plan does not include sourcing and no starter credits remain | Explain; link <https://zliptal.com/pricing>. Offer the offline steps meanwhile. |
| `RATE_LIMITED` (14) | too many calls | Wait and retry once; do not hammer. |
| `FORBIDDEN` (15) | this login lacks a permission | Name the permission; the user re-runs `zliptal login --scopes …`. Only suggest `outreach:send` if they asked to email people. |
| `PROVIDER_ERROR` (16) | upstream data source failed | Retry once with the same idempotency key; if it fails again, say so. |
| `CONFIRMATION_REQUIRED` (17) | the CLI refused to spend or send unattended | Get the user's yes, then rerun with `--yes` / `--confirm`. |

## Working offline
With no connection you can still: build criteria, write X-ray strings for the user to run, draft outreach, and score a CV the user pastes against a brief. Say clearly that nothing was fetched from Zliptal.
