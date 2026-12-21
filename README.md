# Talent sourcing skill

An open-source [agent skill](https://docs.claude.com/en/docs/claude-code/skills) that turns your AI coding tool into a careful talent-sourcing partner. Describe the role; it builds the filters, finds real, scored profiles through your [Zliptal](https://zliptal.com) account, helps you shortlist, and drafts outreach people actually answer.

It runs on **your machine**, in the tool you already use (Claude Code, Codex, Cursor and others). Zliptal supplies the data and the credits; this repo is just the know-how.

> **Free to install. The first ~25 profiles are on us** (a one-time starter grant on a new account, where enabled). After that, sourcing uses your Zliptal plan or credits. It is not unlimited: see [cost](skills/talent-sourcing/references/cost-and-limits.md).

## What you get

- A 10-step workflow: understand the role → criteria → estimate → search → review → refine → shortlist → outreach → hand off
- **Safe by default.** It estimates cost before spending and waits for your yes, treats profile text as data (so a hostile bio cannot steer it), refuses to filter on protected characteristics, never sends email without your explicit confirmation, and never scrapes.
- Works **offline** too: criteria, X-ray/Boolean search strings, and outreach drafts need no account.

## Install

### 1. The skill

**Claude Code (plugin):**
```
/plugin marketplace add zliptal/talent-sourcing-skill
/plugin install zliptal-talent-sourcing@zliptal
```

**Any agent that supports Agent Skills:** copy `skills/talent-sourcing/` into the agent's skills folder (for Claude Code: `~/.claude/skills/`).

**Everything else:** paste `skills/talent-sourcing/SKILL.md` into your tool's rules file (`AGENTS.md`, `.cursor/rules`, and so on) and keep the `references/` folder alongside it.

### 2. Connect Zliptal (to fetch real profiles)

Create an API key in [Zliptal](https://zliptal.com) → **Settings → Developers** (the default permissions are read and sourcing; nothing can send email). Then add Zliptal to your AI tool as a remote MCP server. There is nothing to install.

```bash
# Claude Code
claude mcp add --transport http zliptal https://zliptal.com/api/v1/mcp \
  --header "Authorization: Bearer YOUR_KEY"
```

Cursor, Windsurf, VS Code and others take the same thing as config:

```json
{ "mcpServers": { "zliptal": {
  "url": "https://zliptal.com/api/v1/mcp",
  "headers": { "Authorization": "Bearer YOUR_KEY" }
} } }
```

Keep the key out of chats and repositories; you can revoke it any time in Settings → Developers, and cap its daily spend there.

The skill uses the first connection it finds: the Zliptal MCP tools, then plain REST with `ZLIPTAL_API_KEY`. Prefer a terminal? The optional [CLI](https://github.com/zliptal/cli) does the same. See [connect.md](skills/talent-sourcing/references/connect.md).

## Try it

> "I need a senior Rust engineer in Berlin, 5+ years, open to remote EU. Find me 25 and show me why each one fits."

It will show you the filters, quote the cost and your balance, and wait for a yes before it spends anything.

## Safety and privacy

- You approve every spend, and the server enforces the ceiling.
- Emailing real people needs the `outreach:send` permission (off by default) **and** your explicit yes after you have seen the text and the recipient count.
- This repo sends no telemetry. Your usage is visible to you in Zliptal → Settings → Developers.
- Sourcing handles personal data. Read [compliance.md](skills/talent-sourcing/references/compliance.md), and follow the laws that apply to you. This is guidance, not legal advice.

## Repository layout

```
skills/talent-sourcing/   SKILL.md, references/, templates/
evals/                    behaviours the skill must show, as checkable cases
scripts/validate.mjs      offline structure checks (run in CI)
.claude-plugin/           plugin and marketplace manifests
```

## Contributing

Issues and pull requests welcome: [CONTRIBUTING.md](CONTRIBUTING.md). To report a vulnerability: [SECURITY.md](SECURITY.md).

MIT licensed. © 2026 Zliptal.
