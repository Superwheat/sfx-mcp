import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { SET, layers, loadBanks } from '../scripts/seeds.mjs';
import { mono, read, render, wav } from '../scripts/sfx.mjs';
import { gainToDb, peak, rms } from '../app/dsp/core.js';
import blasts from '../scripts/banks/blasts.mjs';
import wading from '../scripts/banks/wading.mjs';

test('suppressed shots stay dry, then fade into their echo without a seam', () => {
  const cache = new Map();
  for (const seed of [1054059474, 2755694616, 2755694617]) {
    const takes = layers(blasts['suppressed-pistol'], seed);
    const dry = mono(render({ layers: [{ ...takes[0], echoTailDb: undefined }], peakDb: -3 }, cache));
    const x = mono(render({ layers: takes, peakDb: -3 }, cache));
    const shot = dry.subarray(0, 100 * 48);
    assert.ok(shot.every((v, i) => Math.abs(x[i] - v) < 1e-7), `Seed ${seed} changed the dry shot`);
    const opening = peak(x.subarray(0, 20 * 48)) / peak(x);
    assert.ok(opening > 0.01 && opening < 0.1, `Seed ${seed} lost the quiet lead-in`);

    // The old echo waited for the shot to die, so the level fell 15 dB and climbed back 9 dB.
    const level = ms => gainToDb(rms(x, ms * 48, (ms + 20) * 48));
    let lowest = Infinity;
    for (let ms = 140; ms <= 400; ms += 10) {
      lowest = Math.min(lowest, level(ms));
      assert.ok(level(ms) - lowest < 3, `Seed ${seed} swells again at ${ms} ms`);
      assert.ok(level(ms) - level(ms + 20) < 9, `Seed ${seed} drops out at ${ms} ms`);
    }
    const tail = level(300) - level(40);
    assert.ok(tail > -50 && tail < -30, `Seed ${seed} has a ${tail.toFixed(1)} dB trail at 300 ms`);
  }
});

test('an echo on a long bell starts where it takes over, not at the end of the file', () => {
  const layer = { source: 'cc0/handbells/handbell_c1.flac' };
  const dry = mono(render({ layers: [layer], peakDb: -3 }));
  const x = mono(render({ layers: [{ ...layer, echoTailDb: -20 }], peakDb: -3 }));
  const level = (y, i) => Math.max(-60, gainToDb(rms(y, i, i + 4800)));
  assert.ok(dry.length > 48000, 'this test needs a long bell');
  for (let i = 0; i + 4800 < dry.length; i += 4800) {
    const rise = level(x, i) - level(dry, i);
    assert.ok(Math.abs(rise) < 6, `The echo changes the bell by ${rise.toFixed(1)} dB at ${i / 48} ms`);
  }
});

test('neighbouring seeds move to another design and still visit every take', () => {
  const pool = (name, n) => Array.from({ length: n }, (_, i) => ({ source: name + i }));
  const bank = { designs: [[pool('a', 2)], [pool('b', 2)], [pool('c', 2)]] };
  const run = Array.from({ length: 6 }, (_, seed) => layers(bank, seed)[0].source);
  assert.deepEqual(run.map(s => s[0]), ['a', 'b', 'c', 'a', 'b', 'c']);
  assert.equal(new Set(run).size, 6);
});

test('a set of steps stays on one floor in one pair of shoes', async () => {
  const banks = await loadBanks();
  const kept = Object.entries(banks).filter(([, bank]) => bank.oneSet);
  assert.ok(kept.length > 5);
  for (const [name, bank] of kept) {
    const designs = new Set();
    for (let block = 0; block < bank.designs.length; block++) {
      const set = Array.from({ length: 8 }, (_, i) => layers(bank, block * SET + 300 + i));
      const used = bank.designs.findIndex(design => set.every(take => take.every((layer, i) => design[i]?.some(l => l.source === layer.source))));
      assert.ok(used >= 0, name + ' changes floor or shoes within a set');
      assert.ok(new Set(set.map(take => take[0].source)).size >= 4, name + ' repeats too few recordings');
      designs.add(used);
    }
    assert.equal(designs.size, bank.designs.length, name + ' never reaches one of its designs');
  }
  for (const source of banks['footstep-boots-concrete'].slice(0, 2).flat().map(l => l.source)) assert.match(source, /concrete/);
});

test('a loop ends where it begins', () => {
  const layer = { source: 'oga/wind/ignasd/wind/Wind.ogg', startMs: 500, durationMs: 3200 };
  const [x] = render({ layers: [layer], peakDb: -3, loopMs: 2000 });
  assert.equal(x.length, 96000);
  let step = 0;
  for (let i = 1; i < x.length; i++) step = Math.max(step, Math.abs(x[i] - x[i - 1]));
  assert.ok(Math.abs(x[0] - x.at(-1)) <= step, 'click at the loop point');
  const head = rms(x, 0, 9600), tail = rms(x, x.length - 9600);
  assert.ok(Math.abs(gainToDb(head / tail)) < 4, 'level jumps at the loop point');
  assert.throws(() => render({ layers: [{ ...layer, durationMs: 2200 }], peakDb: -3, loopMs: 2000 }), /must last/);
});

test('a layer can cross the stereo field and slide in pitch', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sfx-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const source = path.join(dir, 'tone.wav');
  fs.writeFileSync(source, wav([Float32Array.from({ length: 48000 }, (_, i) => Math.sin(i / 48000 * 2 * Math.PI * 500))]));
  const [left, right] = render({ layers: [{ source, pan: -1, panTo: 1 }], peakDb: -3 });
  const n = left.length, quarter = n >> 2;
  assert.ok(rms(left, 0, quarter) > 3 * rms(right, 0, quarter));
  assert.ok(rms(right, n - quarter) > 3 * rms(left, n - quarter));
  const crossings = (x, from) => {
    let count = 0;
    for (let i = from + 1; i < from + 4800; i++) if (x[i - 1] < 0 !== x[i] < 0) count++;
    return count;
  };
  for (const reverse of [false, true]) {
    const [x] = render({ layers: [{ source, pitch: 0, pitchTo: 12, reverse }], peakDb: -3 });
    assert.ok(Math.abs(x.length - 48000 * Math.LN2) < 200, 'the slide uses the whole recording once');
    assert.ok(Math.abs(crossings(x, 0) - 107) <= 3 && Math.abs(crossings(x, x.length - 4900) - 186) <= 4);
  }
});

test('every deep-water take is splash only', () => {
  for (const take of wading['footstep-deep-water'].flat()) {
    assert.match(take.source, /^(oga\/water\/splash_|fsd50k\/splash-splatter\/)/);
  }
});

test('shallow heel, sole and splash land together', () => {
  const cache = new Map();
  for (const seed of [3981523959, 0, 1, 2, 3]) {
    const contacts = layers(wading['footstep-shallow-water'], seed).slice(0, 3);
    const attacks = contacts.map(layer => {
      const x = mono(render({ layers: [layer], peakDb: -3 }, cache));
      const threshold = peak(x) * 0.1;
      return x.findIndex(sample => Math.abs(sample) >= threshold) / 48;
    });
    assert.ok(Math.max(...attacks) - Math.min(...attacks) <= 3, `Seed ${seed} attacks in ms: ${attacks}`);
  }
});

test('consecutive seeds visit every combination before repeating', () => {
  const bank = [3, 3, 4].map(n => Array.from({ length: n }, (_, source) => ({ source })));
  const choices = Array.from({ length: 36 }, (_, i) => layers(bank, 831 + i).map(l => l.source).join());
  assert.equal(new Set(choices).size, choices.length);
});

test('varied layers never stick on one take for three consecutive seeds', () => {
  const bank = [2, 2, 2, 2, 2].map(() => [{ source: 'a' }, { source: 'b' }]);
  const run = Array.from({ length: 34 }, (_, seed) => layers(bank, seed));
  for (let i = 2; i < run.length; i++) {
    for (let j = 0; j < bank.length; j++) {
      const lastThree = run.slice(i - 2, i + 1).map(take => take[j].source);
      assert.equal(new Set(lastThree).size, 2, `Layer ${j}, seeds ${i - 2} to ${i}`);
    }
  }
});

test('an agent can audition, revise and compare without changing the original', { timeout: 240000 }, async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sfx-test-'));
  const client = new Client({ name: 'sfx-test', version: '1' });
  t.after(async () => {
    await client.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  const script = fileURLToPath(new URL('../scripts/cli.mjs', import.meta.url));
  await client.connect(new StdioClientTransport({
    command: process.execPath, args: [script, 'mcp'], cwd: dir, env: { ...process.env, SFX_OUTPUT_DIR: dir },
  }));
  const call = (name, args) => client.callTool({ name, arguments: args }, undefined, { timeout: 180000 });
  const generated = await call('sfx_generate', { sound: 'footstep-deep-water', seed: 0xffffffff, count: 2 });
  assert.ok(!generated.isError, generated.content[0].text);
  const [first, second] = generated.structuredContent.results;
  assert.equal(second.seed, 0x100000000);
  assert.notDeepEqual(fs.readFileSync(first.file), fs.readFileSync(second.file));
  const again = await call('sfx_generate', { sound: 'footstep-deep-water', seed: second.seed });
  assert.deepEqual(fs.readFileSync(second.file), fs.readFileSync(again.structuredContent.results[0].file));
  const saved = JSON.parse(fs.readFileSync(second.settings));
  assert.ok(Number.isFinite(saved.levelDb));
  const restored = await call('sfx_render', saved);
  assert.deepEqual(fs.readFileSync(second.file), fs.readFileSync(restored.structuredContent.file));
  const sequence = ['footstep-deep-water', 'sword-clash', 'footstep-deep-water'];
  const set = await call('sfx_generate', { sound: sequence, seed: 0xffffffff });
  assert.ok(!set.isError, set.content[0].text);
  const takesInOrder = set.structuredContent.results;
  assert.deepEqual(takesInOrder.map(take => take.name), sequence);
  assert.equal(takesInOrder[2].seed, second.seed);
  assert.deepEqual(fs.readFileSync(takesInOrder[2].file), fs.readFileSync(second.file));
  const schemas = JSON.stringify((await client.listTools()).tools);
  assert.equal(schemas.split('suppressed-pistol').length, 2, 'sound names belong in the schema once');
  const whoosh = await call('sfx_generate', { sound: 'transition-whoosh-fast', seed: 0 });
  assert.match(whoosh.structuredContent.about['transition-whoosh-fast'], /peaks at 0\.13 s/);
  const wrong = await call('sfx_generate', { sound: ['sword-draw', 'sword-hits-shield'] });
  assert.ok(wrong.isError);
  assert.match(wrong.content[0].text, /Closest: .*sword-clash/);
  const ready = await call('sfx_search', { queries: ['sword clash', 'boot on snow'], limit: 1 });
  assert.equal(ready.structuredContent.results[0].generate[0], 'sword-clash');
  assert.equal(ready.structuredContent.results[1].generate[0], 'footstep-snow');
  const riser = await call('sfx_search', { queries: ['riser before the drop'], limit: 1 });
  assert.match(riser.structuredContent.results[0].generate[0], /^riser-/);
  const found = await call('sfx_search', { queries: ['metal thud'], limit: 1 });
  const { source } = found.structuredContent.results[0].hits[0];
  assert.equal(found.structuredContent.missing, undefined);
  const nothing = await call('sfx_search', { queries: ['metal thud', 'qwxzv'], limit: 1 });
  assert.deepEqual(nothing.structuredContent.missing, ['qwxzv']);
  assert.match(nothing.structuredContent.next, /sfx_kit/);
  const kit = await call('sfx_kit', {});
  // Run the worked examples as an agent would copy them, then render one through the normal path.
  const examples = path.join(dir, 'examples.mjs');
  fs.writeFileSync(examples, kit.content[0].text.match(/## Worked examples\s+```js\n([\s\S]+?)```/)[1]);
  const made = JSON.parse(execFileSync(process.execPath, [examples], { cwd: dir, encoding: 'utf8' }));
  assert.ok(Object.keys(made).length >= 6);
  for (const [name, files] of Object.entries(made)) {
    const takes = files.map(file => fs.readFileSync(file));
    assert.ok(takes.every((x, i) => i === 0 || !x.equals(takes[0])), name + ' repeats a take');
  }
  const loop = await call('sfx_render', { name: 'Engine', loopMs: 4000, layers: [{ source: made['engine-chuff'][0], startMs: 0 }] });
  assert.equal(loop.structuredContent.analysisMono.durationMs, 4000);
  const shots = await call('sfx_batch', { recipes: made['revolver-shot'].map(source => ({ name: 'Shot', layers: [{ source, startMs: 0 }] })) });
  for (const { file, analysisMono } of shots.structuredContent.results) {
    const x = read(file);
    assert.ok(peak(x.subarray(0, 5 * 48)) > peak(x) / 2, 'the shot fades in');
    assert.ok(analysisMono.decay24Ms < 260, 'the shot rings on for ' + analysisMono.decay24Ms + ' ms');
  }
  // Some clients cut server instructions off at 2 KB.
  assert.ok(client.getInstructions().length < 2000);
  const heard = await call('sfx_listen', { sources: [source] });
  assert.equal(heard.content[1].mimeType, 'audio/wav');
  const recipe = { name: 'Test hit', layers: [{ source, durationMs: 180 }] };
  const old = (await call('sfx_render', recipe)).structuredContent;
  const bytes = fs.readFileSync(old.file);
  assert.equal(bytes.readUInt32LE(24), 48000);
  assert.equal(bytes.readUInt16LE(34), 24);
  const edit = await call('sfx_render', { ...recipe, previous: old.file, changes: '</script>', layers: [
    { source, durationMs: 100 }, { source, atMs: 2, pitch: -3, gainDb: -6, durationMs: 70 },
  ] });
  const { file, settings, comparison } = edit.structuredContent;
  assert.notEqual(file, old.file);
  assert.deepEqual(fs.readFileSync(old.file), bytes);
  assert.notDeepEqual(fs.readFileSync(file), bytes);
  const replay = await call('sfx_render', JSON.parse(fs.readFileSync(settings)));
  assert.deepEqual(fs.readFileSync(replay.structuredContent.file), fs.readFileSync(file));
  const html = fs.readFileSync(comparison, 'utf8');
  assert.equal(html.match(/<\/script>/gi).length, 1);
  const [pair] = JSON.parse(html.match(/const pairs = (.*);/)[1]);
  assert.deepEqual(pair.clips.map(c => c.ms), [180, 100]);
  const batch = await call('sfx_compare', { pairs: [{ name: 'Hit', previous: old.file, current: file }] });
  assert.ok(fs.existsSync(batch.structuredContent.comparison));
  const quiet = (await call('sfx_render', { ...recipe, peakDb: -28 })).structuredContent;
  const takes = await call('sfx_batch', { recipes: [
    { ...recipe, previous: quiet.file }, { name: 'Missing', layers: [{ source: script }] }, recipe,
  ] });
  assert.ok(!takes.isError, takes.content[0].text);
  const [revision, missing, fresh] = takes.structuredContent.results;
  assert.match(missing.error, /Unknown source/);
  assert.deepEqual(fs.readFileSync(revision.file), bytes);
  assert.deepEqual(fs.readFileSync(fresh.file), bytes);
  assert.equal(revision.previous, quiet.file);
  // Old, revision, new. A failed take must not add audio or a gap.
  const reel = Buffer.from(takes.content[1].data, 'base64');
  assert.equal(reel.readUInt32LE(40), (3 * 180 + 2 * 250) * 48 * 2);
  const samples = new Int16Array(reel.buffer, reel.byteOffset + 44);
  const clipPeak = i => Math.max(...samples.subarray(i * 430 * 48, (i * 430 + 180) * 48));
  assert.ok(Math.abs(clipPeak(0) - clipPeak(1)) <= 1);

  const reference = { name: 'Snow footstep', source: file, note: 'Keep the compact crunch.' };
  await call('sfx_remember', reference);
  const search = async queries => (await call('sfx_search', { queries, limit: 1 })).structuredContent;
  const { references } = await search(['boot']);
  assert.deepEqual(references, [{ ...reference, settings }]);
  assert.deepEqual((await search(['sword'])).references, []);
  const before = fs.readdirSync(dir);
  const bad = await call('sfx_render', { name: 'Bad', layers: [{ source: script }] });
  assert.ok(bad.isError);
  assert.deepEqual(fs.readdirSync(dir), before);
});
