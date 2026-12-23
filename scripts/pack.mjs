// Maintainers only: puts the recordings of a full checkout into release files and writes library.json.
//   node scripts/pack.mjs <folder>
//   gh release upload recordings <folder>/*
// Files that are already on the release stay where they are, so an update only holds what is new.
import fs from 'node:fs';
import path from 'node:path';
import { buildIndex } from './corpus.mjs';
import { FIELDS, hash, installed, SAMPLES_DIR } from './library.mjs';

const out = process.argv[2];
if (!out || installed) throw new Error('Usage, in a checkout that has the recordings: node scripts/pack.mjs <folder>');
// Only recordings their own maker released as CC0. These two came through a site that adds its own terms.
const PRIVATE = /^(balls|electric-hum|imported)\//;
const LIMIT = 450e6;
const target = new URL('./library.json', import.meta.url);
const old = fs.existsSync(target) ? new Map(JSON.parse(fs.readFileSync(target, 'utf8')).rows.map(row => [row[0], row])) : new Map();
let number = Math.max(0, ...[...old.values()].map(row => parseInt(row[1].match(/\d+/)[0], 10)));
let sink, part, at = 0;
fs.mkdirSync(out, { recursive: true });

const rows = buildIndex().files.filter(f => !PRIVATE.test(f.id)).map(f => {
  const bytes = fs.readFileSync(path.join(SAMPLES_DIR, f.id)), sha = hash(bytes), known = old.get(f.id);
  let place;
  if (known && known[4] === sha) place = { part: known[1], at: known[2] };
  else {
    if (!sink || at + bytes.length > LIMIT) {
      if (sink) fs.closeSync(sink);
      part = `recordings-${String(++number).padStart(2, '0')}.bin`;
      sink = fs.openSync(path.join(out, part), 'w');
      at = 0;
    }
    fs.writeSync(sink, bytes);
    place = { part, at };
    at += bytes.length;
  }
  const row = { ...f, ...place, size: bytes.length, sha, atk: f.atk.slice(0, 6) };
  return FIELDS.map(key => row[key] ?? null);
});
if (sink) fs.closeSync(sink);
const url = 'https://github.com/superwheat/sfx-mcp/releases/download/recordings/';
fs.writeFileSync(target, `{"url":${JSON.stringify(url)},"rows":[\n${rows.map(row => JSON.stringify(row)).join(',\n')}\n]}\n`);
console.log(rows.length, 'recordings,', (rows.reduce((sum, row) => sum + row[3], 0) / 1e9).toFixed(2), 'GB, new files:', fs.readdirSync(out).join(' ') || 'none');
