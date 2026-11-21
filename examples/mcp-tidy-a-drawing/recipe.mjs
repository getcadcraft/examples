#!/usr/bin/env node
/* SPDX-License-Identifier: Apache-2.0 */
/**
 * recipe.mjs: what an AI assistant does when you ask it to "check plan.dxf against our office standards, fix what
 * fails, and give me a PDF", made with the same tool calls, so you can see each step and run it yourself.
 *
 *   node recipe.mjs                    starts the CadCraft MCP server with npx (Node 20.19 or later)
 *   node recipe.mjs --server <path>    uses a cadcraft-mcp you installed instead (npm i -g @getcadcraft/mcp)
 *
 * The server may only use this folder (--root) and is allowed to read, edit, save and export. Nothing else is needed:
 * no API key and no account. The apps contain no AI; this script plays the part of your assistant.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const si = process.argv.indexOf('--server');
const [cmd, args] = si > 0
  ? [process.argv[si + 1], []]
  : [process.platform === 'win32' ? 'npx.cmd' : 'npx', ['-y', '@getcadcraft/mcp']];
const server = spawn(cmd, [...args, '--root', HERE, '--allow', 'read,edit,save,export'], { stdio: ['pipe', 'pipe', 'inherit'], shell: process.platform === 'win32' });

// MCP over stdio: one JSON-RPC message per line
let buf = '', next = 0;
const waiting = new Map();
server.stdout.on('data', (d) => {
  buf += d;
  for (let i; (i = buf.indexOf('\n')) >= 0;) {
    const msg = JSON.parse(buf.slice(0, i));
    buf = buf.slice(i + 1);
    waiting.get(msg.id)?.(msg);
  }
});
const rpc = (method, params) => new Promise((resolve) => {
  const id = ++next;
  waiting.set(id, resolve);
  server.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
});
async function call(name, args, show) {
  const r = await rpc('tools/call', { name, arguments: args });
  const out = r.result?.structuredContent;
  if (r.error || r.result?.isError || !out) throw new Error(`${name}: ${JSON.stringify(r.error || r.result).slice(0, 400)}`);
  const brief = Object.fromEntries(Object.entries(args).map(([k, v]) => [k, typeof v === 'string' && v.length > 40 ? `<${v.length} characters>` : v]));
  console.log(`\n> ${name} ${JSON.stringify(brief)}`);
  for (const line of show(out)) console.log('  ' + line);
  return out;
}

await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'cadcraft-examples-recipe', version: '1.0.0' } });
server.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');

const rules = JSON.parse(fs.readFileSync(path.join(HERE, 'office-standards.json'), 'utf8'));
const tidy = fs.readFileSync(path.join(HERE, 'tidy.lsp'), 'utf8') + '\n(c:tidy)\n';
const findings = (c) => (c.findings.length ? c.findings.map((f) => `${f.rule}: ${f.message}`) : ['no findings']);

try {
  const { doc } = await call('drawing_open', { path: 'plan.dxf' }, (o) => [`opened as ${o.doc}`]);
  await call('drawing_describe', { doc }, (o) => [`${o.objects} objects on ${o.layers.length} layer(s): ${o.layers.map((l) => `${l.name} (${l.objects})`).join(', ')}`]);
  const before = await call('drawing_check', { doc, rules }, findings);
  await call('script_run', { doc, language: 'lisp', script: tidy }, (o) => [...o.printed.filter((l) => !/^(Command: SCRIPT|Loaded )/.test(l)), `${o.counts.changed} changed, one undo step ("${o.undo}")`]);
  const after = await call('drawing_check', { doc, rules }, findings);
  await call('drawing_save', { doc, path: 'plan-tidy.dxf', format: 'dxf2000', overwrite: true }, (o) => [`wrote ${path.basename(o.path)} (${o.format}, ${o.bytes} bytes)`]);
  await call('drawing_plot', { doc, out: 'plan-tidy.pdf', paper: 'iso-a3' }, (o) => [`wrote ${path.basename(o.out)}, scale ${o.scale}`]);
  console.log(`\n${before.findings.length} finding(s) before, ${after.findings.length} after.`);
  process.exitCode = after.findings.length ? 1 : 0;
} catch (e) {
  console.error(String(e.message || e));
  process.exitCode = 2;
} finally {
  server.kill();
}
