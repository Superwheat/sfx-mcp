// SFX Studio – recordings corpus (Node only).
// Scans samples/, decodes every recording with ffmpeg-static, analyses it with the
// engine's analyzer, tags it from its file name, and stores a block-peak envelope per
// take (ENV_BLOCK seconds per value) so the designer can calibrate exactly the segment
// it uses. Packs normalise every take, so recorded level carries no dynamics; the
// designer re-applies them (light/heavy, soft/hard) as gain offsets.
// The index is cached in samples/.corpus-index.json.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { analyze, filterBuf, peak } from '../app/dsp/core.js';
import { tagsFromName } from '../app/design/corpus.js';
import { SAMPLES_DIR } from './library.mjs';

const require = createRequire(import.meta.url);
const bundled = require('ffmpeg-static');
const ffmpegPath = bundled && fs.existsSync(bundled) ? bundled : 'ffmpeg';
export { SAMPLES_DIR };
const CACHE = path.join(SAMPLES_DIR, '.corpus-index.json');
const AUDIO_EXT = new Set(['.wav', '.mp3', '.ogg', '.flac', '.aiff', '.aif', '.m4a', '.webm']);
export const SR = 48000;
const INDEX_VERSION = 9;
export const ENV_BLOCK = 0.025;

// Decode to mono float32, or keep both channels for stereo comparisons.
// Mono = (L+R)/2, exactly like the browser engine's monoOf(). ffmpeg's own "-ac 1"
// downmix sums the channels at −3 dB each, which reads dual-mono takes 3 dB hot.
export function decodeFile(file, sr = SR, { stereo = false, wavOnly = false } = {}) {
  const input = wavOnly ? ['-f', 'wav'] : [];
  const r = spawnSync(ffmpegPath, ['-v', 'error', '-nostdin', ...input, '-i', file, '-f', 'f32le', '-ac', '2', '-ar', String(sr), 'pipe:1'], { maxBuffer: 1 << 28, windowsHide: true });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`decode failed: ${file}: ${r.stderr?.toString().slice(0, 200)}`);
  const b = r.stdout, st = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  if (stereo) {
    const left = new Float32Array(st.length / 2), right = new Float32Array(left.length);
    for (let i = 0; i < left.length; i++) { left[i] = st[2 * i]; right[i] = st[2 * i + 1]; }
    return [left, right];
  }
  const out = new Float32Array(st.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = (st[2 * i] + st[2 * i + 1]) * 0.5;
  return out;
}

// Skips pack junk (macOS resource forks, previews, machine-generated demo files) and keeps
// one format per take (wav > flac > aiff > ogg > m4a > mp3 > webm).
const SKIP_DIR = /^(__macosx|generated typing)$/i;
const SKIP_FILE = /^preview\.[a-z0-9]+$/i;
const isLoopName = (id) => /(^|[\/_\-\s])loop/i.test(id);
const EXT_RANK = ['.wav', '.flac', '.aiff', '.aif', '.ogg', '.m4a', '.mp3', '.webm'];
export function walk(dir, rel = '') {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.') || (ent.isDirectory() && SKIP_DIR.test(ent.name)) || SKIP_FILE.test(ent.name)) continue;
    const full = path.join(dir, ent.name), r = rel ? rel + '/' + ent.name : ent.name;
    if (ent.isDirectory()) out.push(...walk(full, r));
    else if (AUDIO_EXT.has(path.extname(ent.name).toLowerCase())) out.push({ full, rel: r });
  }
  if (rel) return out;
  // dedupe formats of the same take (also across mp3/ wav/ sub-folders)
  const best = new Map();
  for (const f of out) {
    const k = f.rel.toLowerCase().replace(/\.[^.\/]+$/, '').split('/').filter(p => !/^(mp3|wav|ogg|flac)$/.test(p)).join('/');
    const cur = best.get(k);
    if (!cur || EXT_RANK.indexOf(path.extname(f.rel).toLowerCase()) < EXT_RANK.indexOf(path.extname(cur.rel).toLowerCase())) best.set(k, f);
  }
  return [...best.values()];
}

// Extra tag words from samples/**/tags.json: { "path fragment": "words" } (case-insensitive).
// Keys starting with "/" name one file ("/37199.wav": "glass shatter bottle …") and are
// looked up directly; other keys match any path containing them.
const tagFiles = new Map();
function extraTags(id) {
  const parts = id.split('/'); let words = [];
  const base = '/' + parts[parts.length - 1].toLowerCase();
  for (let i = 1; i < parts.length; i++) {
    const dir = parts.slice(0, i).join('/');
    if (!tagFiles.has(dir)) {
      const p = path.join(SAMPLES_DIR, dir, 'tags.json'); let j = null;
      try { if (fs.existsSync(p)) j = JSON.parse(fs.readFileSync(p, 'utf8')); } catch {}
      let entry = null;
      if (j) { entry = { byFile: new Map(), rest: [] }; for (const [k, v] of Object.entries(j)) { if (k.startsWith('_')) continue; if (k.startsWith('/') && !k.slice(1).includes('/')) entry.byFile.set(k.toLowerCase(), v); else entry.rest.push([k.toLowerCase(), v]); } }
      tagFiles.set(dir, entry);
    }
    const e = tagFiles.get(dir); if (!e) continue;
    if (e.byFile.has(base)) words.push(e.byFile.get(base));
    const lid = ('/' + id).toLowerCase();
    for (const [k, v] of e.rest) if (lid.includes(k)) words.push(v);
  }
  return words.join(' ');
}

// Attack times (s) at 5 ms resolution: the 5 ms peak climbs 6 dB over the lowest of the previous
// 20 ms and lies within 30 dB of the take's peak (at least 30 ms apart, first 12). The 25 ms
// envelope smooths a fast double knock ("knock-knock" 60 ms apart) into one event; this does not.
function attacks(data, sr, mx) {
  const B = Math.round(sr * 0.005), env = [];
  for (let i = 0; i < data.length; i += B) { let m = 0; for (let k = i; k < Math.min(data.length, i + B); k++) { const v = Math.abs(data[k]); if (v > m) m = v; } env.push(m); }
  const out = []; let last = -1;
  for (let i = 4; i < env.length && out.length < 12; i++) {
    const lo = Math.min(env[i - 1], env[i - 2], env[i - 3], env[i - 4]);
    if (env[i] >= lo * 2 && env[i] >= mx * 0.0316 && (last < 0 || i - last >= 6)) { out.push(+((i - 1) * B / sr).toFixed(3)); last = i; }
  }
  return out;
}
export function classOf(rel) {
  const base = path.basename(rel).replace(/(\.(wav|mp3|ogg|flac|aiff?|m4a|webm))+$/i, '');   // "x.mp3.flac" too
  const dir = path.dirname(rel).replace(/\\/g, '/');
  // dataset clips named by id (Freesound numbers, hash names) belong to their label folder
  if (/^[0-9]+$/.test(base) || /^[0-9a-f]{8}$/i.test(base)) return dir + '/';
  return dir + '/' + base.replace(/[_\-\s]*\d+[a-zA-Z]?$/, '');
}

// Measure after the renderer's low cut. Leave 4 ms before the first crossing of -30 dB.
export function onsetSeconds(filtered, mx = peak(filtered)) {
  const threshold = mx * 0.0316;
  let on = 0;
  while (on < filtered.length && Math.abs(filtered[on]) < threshold) on++;
  return +Math.max(0, on / SR - 0.004).toFixed(4);
}

export function buildIndex({ force = false, log = () => {} } = {}) {
  let cache = {};
  if (!force && fs.existsSync(CACHE)) { try { const c = JSON.parse(fs.readFileSync(CACHE, 'utf8')); if (c.version === INDEX_VERSION) cache = Object.fromEntries(c.files.map(f => [f.id, f])); } catch { cache = {}; } }
  const files = [];
  for (const { full, rel } of walk(SAMPLES_DIR)) {
    const st = fs.statSync(full), key = `${st.size}:${Math.round(st.mtimeMs)}`;
    const id = rel.replace(/\\/g, '/');
    const extra = extraTags(id);
    if (cache[id] && cache[id].key === key) { const c = cache[id]; files.push({ ...c, cls: classOf(id), ...tagsFromName(id, extra), bed: c.dur > 3.5 || isLoopName(id) }); continue; }
    let a;
    let data;
    // measured through the renderer's master low cut (28 Hz): handling rumble and DC offsets
    // never reach the output, so they must not set a take's calibrated level either
    try { data = filterBuf(decodeFile(full), SR, 'highpass', 28, 0.6); a = analyze(data, SR); } catch (e) {
      if (e.code === 'ENOENT') throw new Error('FFmpeg is missing. Install ffmpeg-static or put ffmpeg on PATH.');
      log('skip ' + id + ': ' + e.message); continue;
    }
    const B = Math.round(ENV_BLOCK * SR), env = [];
    const mx = peak(data);
    for (let i = 0; i < data.length; i += B) { let m = 0; for (let k = i; k < Math.min(data.length, i + B); k++) { const v = Math.abs(data[k]); if (v > m) m = v; } env.push(Math.round(20 * Math.log10(m + 1e-9))); }
    const atk = attacks(data, SR, mx);
    const tags = tagsFromName(id, extra);
    files.push({
      id, key, url: '/samples/' + id.split('/').map(encodeURIComponent).join('/'), cls: classOf(id), ...tags,
      dur: +a.duration.toFixed(3), peakDb: +a.peakDb.toFixed(2), rmsDb: +a.rmsDb.toFixed(2), cen: Math.round(a.centroid), flat: +a.flatness.toFixed(3),
      onsets: a.onsets, t24: +a.t24.toFixed(3), low: +a.low.toFixed(3), onset: onsetSeconds(data, mx), env, atk,
      bed: a.duration > 3.5 || isLoopName(id),
    });
    log('analysed ' + id);
  }
  // per-class calibration: bring the class's mean peak to 0 dBFS
  const classes = {};
  for (const f of files) (classes[f.cls] = classes[f.cls] || { cls: f.cls, files: [], peaks: [] }).files.push(f.id), classes[f.cls].peaks.push(f.peakDb);
  for (const c of Object.values(classes)) { c.normDb = +(-c.peaks.reduce((a, b) => a + b, 0) / c.peaks.length).toFixed(2); delete c.peaks; }
  for (const f of files) f.normDb = classes[f.cls].normDb;
  const index = { version: INDEX_VERSION, builtAt: new Date().toISOString(), sampleRate: SR, envBlock: ENV_BLOCK, files, classes };
  // Concurrent agents must never see a partially written index.
  const tmp = CACHE + '.' + process.pid;
  try {
    fs.writeFileSync(tmp, JSON.stringify(index));
    fs.renameSync(tmp, CACHE);
  } catch {
    try { fs.unlinkSync(tmp); } catch {}
  }
  return index;
}

// Registry of decoded recordings for a recipe (Node renders: tests, inspection).
const decoded = new Map();
export function registryFor(recipe, sr = SR) {
  const reg = {};
  for (const l of recipe.layers || []) {
    const ids = [l.params?.sample, l.params?.a, l.params?.b, ...(String(l.params?.samples || '').split('|'))].filter(Boolean);
    for (const id of ids) {
      if (reg[id]) continue;
      const key = id + '@' + sr;
      if (!decoded.has(key)) { const file = path.join(SAMPLES_DIR, id); decoded.set(key, fs.existsSync(file) ? decodeFile(file, sr) : null); }
      const data = decoded.get(key);
      if (data) reg[id] = { data, sampleRate: sr };
    }
  }
  return reg;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const idx = buildIndex({ force: process.argv.includes('--force'), log: (m) => console.log(m) });
  console.log(`${idx.files.length} recordings, ${Object.keys(idx.classes).length} classes`);
  for (const c of Object.values(idx.classes)) { const f = idx.files.find(x => x.id === c.files[0]); console.log(`${c.cls.padEnd(34)} ×${String(c.files.length).padEnd(2)} norm ${String(c.normDb).padStart(6)} dB  ${f.family}/${f.material || f.surface || '-'}/${f.weight || '-'}/${f.action || '-'}  dur ${f.dur}s cen ${f.cen} flat ${f.flat} t24 ${f.t24} on ${f.onsets}`); }
}
