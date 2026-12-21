# Contributing

Good contributions: better criteria and search-string recipes for specific roles, outreach templates, new eval cases, fixes for places the skill behaved badly.

```bash
npm run validate   # offline structure checks; must pass
```

Rules for changes:

- Keep `SKILL.md` under 150 lines. Put detail in `references/` and link it.
- Do not weaken a hard rule. Strengthening or clarifying one is welcome; the validator checks they are all present.
- Fixing a behaviour problem? Add an eval case in `evals/cases/` that would have caught it.
- No real people's data in examples or fixtures. Use obviously fake names.
- Agent conventions change; when you add support for a tool, link its docs and say which version you tested.

By contributing you agree your work is licensed under the MIT License.
