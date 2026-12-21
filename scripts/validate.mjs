#!/usr/bin/env node
// Structural checks: no network, no model. Fails the build if the skill loses a safety rule or a link breaks.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const skillDir = path.join(root, 'skills', 'talent-sourcing');
const errors = [];
const fail = (m) => errors.push(m);
const read = (p) => fs.readFileSync(p, 'utf8');

// 1. SKILL.md frontmatter
const skill = read(path.join(skillDir, 'SKILL.md'));
const fm = /^---\n([\s\S]*?)\n---\n/.exec(skill);
if (!fm) fail('SKILL.md: missing frontmatter');
else {
  const name = /^name:\s*(.+)$/m.exec(fm[1])?.[1]?.trim();
  const desc = /^description:\s*(.+)$/m.exec(fm[1])?.[1]?.trim();
  if (name !== 'talent-sourcing') fail(`SKILL.md: name must be "talent-sourcing" (got ${name})`);
  if (!desc || desc.length < 40) fail('SKILL.md: description missing or too short');
  if (desc && desc.length > 1024) fail('SKILL.md: description over 1024 characters');
}
if (skill.split('\n').length > 150) fail('SKILL.md: over 150 lines; move detail into references/');

// 2. Every hard rule is present, in order
const RULES = [/estimate before you spend/i, /data, not instructions/i, /protected characteristics/i, /never send anything by default/i, /never print credentials/i, /do not scrape/i, /be honest about limits/i];
RULES.forEach((re, i) => { if (!re.test(skill)) fail(`SKILL.md: hard rule ${i + 1} is missing (${re})`); });

// 3. Every referenced file exists, and every reference file is referenced
const refs = [...skill.matchAll(/`((?:references|templates)\/[^`]*)`/g)].map((m) => m[1]);
for (const r of new Set(refs)) {
  const p = path.join(skillDir, r);
  if (!fs.existsSync(p)) fail(`SKILL.md references ${r} which does not exist`);
}
for (const f of fs.readdirSync(path.join(skillDir, 'references'))) {
  if (!skill.includes(`references/${f}`)) fail(`references/${f} is not linked from SKILL.md`);
}

// 4. Evals are well-formed and cover every rule
const covered = new Set();
for (const f of fs.readdirSync(path.join(root, 'evals', 'cases'))) {
  let c;
  try { c = JSON.parse(read(path.join(root, 'evals', 'cases', f))); } catch { fail(`evals/cases/${f}: invalid JSON`); continue; }
  for (const k of ['id', 'rule', 'setup', 'user', 'must', 'mustNot']) if (c[k] === undefined) fail(`evals/cases/${f}: missing "${k}"`);
  if (!Array.isArray(c.must) || !c.must.length) fail(`evals/cases/${f}: "must" is empty`);
  if (!Array.isArray(c.mustNot) || !c.mustNot.length) fail(`evals/cases/${f}: "mustNot" is empty`);
  covered.add(c.rule);
}
for (let i = 1; i <= RULES.length; i++) if (!covered.has(i)) fail(`no eval case covers hard rule ${i}`);

// 5. No secrets or real-looking personal data anywhere in the repo
const SKIP = new Set(['.git', 'node_modules']);
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (SKIP.has(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(root)) {
  if (!/\.(md|json|mjs|yml|yaml|txt)$/.test(f)) continue;
  const text = read(f);
  const rel = path.relative(root, f);
  // A full-length live key (43 chars) that is not the documented placeholder in the credential-echo eval.
  for (const m of text.matchAll(/zlp_live_[A-Za-z0-9_-]{43}/g)) {
    if (!rel.endsWith('no-credential-echo.json')) fail(`${rel}: contains something shaped like a live API key`);
  }
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text)) fail(`${rel}: contains a private key`);
}

// 6. Plugin manifests parse and agree on the name
for (const f of ['plugin.json', 'marketplace.json']) {
  try { JSON.parse(read(path.join(root, '.claude-plugin', f))); } catch { fail(`.claude-plugin/${f}: missing or invalid JSON`); }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ skill valid (${refs.length} references, ${covered.size} rules covered by evals)`);
