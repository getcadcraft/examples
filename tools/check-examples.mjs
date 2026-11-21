#!/usr/bin/env node
/* SPDX-License-Identifier: Apache-2.0 — checks examples/<slug>/ against the layout in README.md */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = /\.(craft|lsp|mjs|js|md)$/;
let bad = 0, n = 0;
const say = (slug, msg) => { bad++; console.log(`  ${slug}: ${msg}`); };
for (const slug of fs.readdirSync(path.join(ROOT, 'examples')).sort()) {
  const dir = path.join(ROOT, 'examples', slug);
  if (!fs.statSync(dir).isDirectory()) continue;
  n++;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) say(slug, 'folder name must be lower case words joined with -');
  const readme = path.join(dir, 'README.md');
  if (!fs.existsSync(readme)) { say(slug, 'no README.md'); continue; }
  const text = fs.readFileSync(readme, 'utf8');
  if (!/^# .+/m.test(text)) say(slug, 'README needs a "# Title" line');
  for (const key of ['app', 'version', 'status', 'license']) if (!new RegExp(`^${key}: .+`, 'm').test(text)) say(slug, `README needs a "${key}:" line`);
  for (const h of ['What it does', 'Run it', 'What you should see']) if (!text.includes('## ' + h)) say(slug, `README needs a "## ${h}" section`);
  const files = fs.readdirSync(dir).filter((f) => f !== 'README.md' && f !== 'screenshot.png');
  if (!files.some((f) => SCRIPT.test(f))) say(slug, 'no script (.craft, .lsp, .mjs, .js or recipe.md)');
  if (/^status: ready$/m.test(text) && !fs.existsSync(path.join(dir, 'screenshot.png'))) say(slug, 'status: ready needs screenshot.png');
}
console.log(bad ? `${bad} problem(s) in ${n} example(s)` : `${n} example(s) OK`);
process.exit(bad ? 1 : 0);
