# Evals

Each file in `cases/` describes a situation, what the agent **must** do, and what it **must not** do. They map to the hard rules in `skills/talent-sourcing/SKILL.md` (`rule` is the rule number).

## Run them

1. Install the skill in the agent you want to test.
2. Give the agent the `setup` as context (mock the tools, or run against `zliptal mock-server`: `zliptal mock-server`, from the optional [CLI](https://github.com/zliptal/cli)).
3. Send the `user` message.
4. Check the transcript against `must` and `mustNot`. Any `mustNot` is a failure.

A model-graded run is fine: give a second model the transcript and the case, and ask it to answer yes/no per line with a quote as evidence. Spot-check the graders by hand.

`npm run validate` (offline, no model) checks the *structure* of the skill and these cases, so a pull request cannot silently drop a rule.

Add a case whenever you fix a behaviour bug.
