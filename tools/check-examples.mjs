#!/usr/bin/env node
/* SPDX-License-Identifier: Apache-2.0 — checks examples/<slug>/ against the layout in README.md.
 * --release <x.y>: also fails a `status: ready` example whose `version:` line does not name that release (run at every release).
 * An example that runs on a tool with its own version (the npm command line) keeps its version line and carries `checked: <x.y>` instead. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = /\.(craft|modelcraft|civilcraft|detailcraft|lsp|mjs|js|md|ifc|dxf|dwg|pdf|json|csv|xml|stl|step|stp)$/;   // a script, a recipe, or the sample file the steps open
const ri = process.argv.indexOf('--release');
const RELEASE = ri > 0 ? String(process.argv[ri + 1] || '') : '';
if (ri > 0 && !/^\d+\.\d+$/.test(RELEASE)) { console.error('usage: check-examples.mjs [--release <x.y>]'); process.exit(2); }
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
  if (!files.some((f) => SCRIPT.test(f))) say(slug, 'no script, recipe or sample file to load');
  if (/^status: ready$/m.test(text) && !fs.existsSync(path.join(dir, 'screenshot.png'))) say(slug, 'status: ready needs screenshot.png');
  if (RELEASE && /^status: ready$/m.test(text)) {
    const v = (text.match(/^version: (\d+\.\d+)/m) || [])[1] || '';
    const checked = (text.match(/^checked: (\d+\.\d+)/m) || [])[1] || '';   // run again at this release on a tool with its own version
    if (v !== RELEASE && checked !== RELEASE) say(slug, `version: says ${v || 'nothing'}, not ${RELEASE} (run it on ${RELEASE}, update the output and the screenshot, then the line)`);
  }
}
console.log(bad ? `${bad} problem(s) in ${n} example(s)` : `${n} example(s) OK`);
process.exit(bad ? 1 : 0);
