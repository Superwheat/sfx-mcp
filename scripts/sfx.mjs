// The agent selects and arranges recordings. All sample offsets and envelopes are in ms.
import fs from 'node:fs';
import path from 'node:path';
import { buildIndex, decodeFile, onsetSeconds, SAMPLES_DIR, SR, walk } from './corpus.mjs';
import { catalog, installed } from './library.mjs';
import { tokens } from '../app/design/corpus.js';
import {
  analyze, dbToGain, fade, filterBuf, gainToDb, mixInto, peak, resample, reverb, rms, Rng, scale, trimTail
} from '../app/dsp/core.js';
import { encodeWav } from '../app/audio/wav.js';

const root = path.dirname(SAMPLES_DIR);
const frames = ms => Math.round(ms * SR / 1000);
const db = x => Math.round(gainToDb(x) * 10) / 10;
const round = seconds => Math.round(seconds * 1000);
let index;
function library() {
  if (!index) index = installed ? catalog() : new Map(buildIndex().files.map(f => [f.id, f]));
  return index;
}

// Favor literal matches. Show which terms matched, so a nearby material can't masquerade
// as an exact match. Keep several classes in a short list even for large sample packs.
const aliases = {
  boots: 'footstep', boot: 'footstep', step: 'footstep', steps: 'footstep', footsteps: 'footstep',
  wooden: 'wood', metallic: 'metal', steel: 'metal', armor: 'metal', armour: 'metal',
  sword: 'blade', swing: 'swish', clank: 'metal', clang: 'metal', lever: 'latch', hinge: 'creak',
  hit: 'impact', stone: 'rock', puddle: 'wet', splashing: 'splash',
};

export function matchingReferences(references, queries) {
  const terms = text => tokens(text).map(word => aliases[word] ?? word);
  const wanted = new Set(queries.flatMap(terms));
  return references.map(ref => ({
    ref, score: new Set(terms(ref.name).filter(word => wanted.has(word))).size,
  })).filter(hit => hit.score).sort((a, b) => b.score - a.score).slice(0, 4).map(hit => hit.ref);
}

// Ready-made sounds for a query. `about` adds plain words that a name leaves out.
export function matchingSounds(names, about, query, share = 0.5) {
  const wanted = [...new Set(tokens(query))];
  const has = (words, word) => words.includes(word) || words.includes(aliases[word]);
  return names.map(name => {
    const own = tokens(name), more = tokens(about[name] ?? '');
    const found = wanted.filter(word => has(own, word) || has(more, word));
    return { name, found: found.length, score: found.length * 2 + found.filter(word => has(own, word)).length - own.length / 10 };
  }).filter(s => s.found && s.found >= wanted.length * share)
    .sort((a, b) => b.score - a.score).slice(0, 5).map(s => s.name);
}

export function search(query, { limit, offset = 0, maxMs, minHz, maxHz }) {
  const words = [...new Set(tokens(query))];
  const rows = [];
  for (const f of library().values()) {
    if (f.peakDb < -60 || f.dur * 1000 > maxMs || f.cen < minHz || f.cen > maxHz) continue;
    const tags = new Set([...f.tokens, f.family, f.material, f.weight, f.surface, f.action].filter(Boolean));
    let score = 0;
    const matched = [];
    for (const word of words) {
      const term = tags.has(word) ? word : aliases[word];
      if (!tags.has(term) || matched.includes(term)) continue;
      matched.push(term);
      const weight = ['heavy', 'medium', 'light'].includes(word);
      score += weight ? 1 : term !== word ? 2 : f.tokens.includes(term) ? 4 : 3;
    }
    if (score > 1 || (score && words.length === 1)) rows.push({ f, score, matched });
  }
  const seen = new Set();
  for (const row of rows.sort((a, b) => b.score - a.score)) {
    if (seen.has(row.f.cls)) row.score -= 0.5;
    seen.add(row.f.cls);
  }
  return rows.sort((a, b) => b.score - a.score).slice(offset, offset + limit).map(({ f, matched }) => ({
    source: f.id, matched, durationMs: round(f.dur), onsetMs: round(f.onset),
    centroidHz: f.cen, peakDb: f.peakDb, attacksMs: f.atk.slice(0, 6).map(round),
  }));
}

// Rendering known IDs only needs these files. Leave full corpus analysis to search.
let recordings;
export function read(source, stereo = false) {
  recordings ??= installed ? catalog() : new Map(walk(SAMPLES_DIR).map(f => [f.rel, f]));
  const entry = recordings.get(source);
  const file = entry ? entry.full : path.resolve(root, source);
  if (!entry && (!/\.wav$/i.test(source) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile())) {
    throw new Error('Unknown source. Use an exact search result ID or a local WAV file: ' + source);
  }
  const data = decodeFile(file, SR, { stereo, wavOnly: !entry });
  for (const channel of stereo ? data : [data]) {
    if (!channel.length || channel.some(x => !Number.isFinite(x))) throw new Error('Invalid audio: ' + source);
  }
  return data;
}

export function describe(x) {
  const a = analyze(x, SR);
  return { durationMs: round(a.duration), peakDb: db(a.peak), rmsDb: db(a.rms),
    centroidHz: Math.round(a.centroid), attackMs: round(a.attack), decay24Ms: round(a.t24),
    attacksMs: a.onsetTimes.slice(0, 10).map(round) };
}

export function wav(channels, bitDepth = 24) {
  return Buffer.from(encodeWav(channels, SR, { bitDepth }));
}

export function mono([l, r]) {
  return l.map((v, i) => (v + r[i]) * 0.5);
}

export function loudest100ms(x) {
  let energy = 0, loudest = 0;
  const window = SR / 10;
  for (let i = 0; i < x.length; i++) {
    energy += x[i] ** 2;
    if (i >= window) energy -= x[i - window] ** 2;
    loudest = Math.max(loudest, energy);
  }
  return Math.sqrt(loudest / window);
}

export function audition(clips, startMs, lengthMs) {
  const reel = [];
  for (const x of clips) {
    const part = x.slice(frames(startMs), frames(startMs + lengthMs));
    if (!part.length) throw new Error('Preview starts beyond the end of the clip.');
    if (part.length < x.length) fade(part, SR, startMs ? 0.002 : 0, 0.004);
    reel.push(part);
  }
  const gap = frames(250);
  const mix = new Float32Array(reel.reduce((n, x) => n + x.length + gap, -gap));
  let i = 0;
  for (const x of reel) { mix.set(x, i); i += x.length + gap; }
  return { type: 'audio', mimeType: 'audio/wav', data: wav([mix], 16).toString('base64') };
}

// Scatter the sound's own reflections. They only fill in what the dry sound loses as it
// fades, so the hit stays dry and its decay runs on into the trail without a seam.
function trailOff(x, gainDb, trailMs = 550) {
  const dry = fade(trimTail(x, -75, frames(3)), SR, 0, 0.001);
  const step = frames(10), levels = [];
  for (let i = 0; i < dry.length; i += step) levels.push(rms(dry, i, Math.min(i + step, dry.length)));
  const loudest = Math.max(...levels);
  const lastAbove = db => step * (levels.findLastIndex(v => v > loudest * dbToGain(db)) + 1);
  const full = Math.min(dry.length, lastAbove(gainDb));
  const from = Math.min(lastAbove(gainDb + 12), full - frames(30));
  // Reflect the moment the echo takes over. A bell rings on for seconds after that, so its end is too late.
  const end = Math.min(dry.length, full + frames(360));
  const recent = fade(dry.slice(Math.max(0, end - frames(400)), end), SR, 0.005, 0);
  const low = filterBuf(recent, SR, 'lowpass', 300, 0.5);
  const dull = filterBuf(recent, SR, 'lowpass', 2600, 0.6, 0, 2);
  const mid = dull.map((v, i) => v - low[i]);
  const high = recent.map((v, i) => v - dull[i]);
  // Air and walls take the highs first.
  const bands = [[low, 1, 0.8], [mid, 1, 1], [high, 0.7, 0.45]];
  const wet = new Float32Array(dry.length + frames(trailMs * 1.2));
  const rng = new Rng(842); // Fixed reflection paths for repeatable renders.
  for (let slot = 0; slot < trailMs * 1.1; slot += 0.4) {
    const ms = slot + rng.range(0, 0.4), sign = rng.sign();
    for (const [band, gain, life] of bands) {
      const level = -60 * ms / (trailMs * life);
      if (level > -66) mixInto(wet, band, end - recent.length + frames(ms), sign * gain * dbToGain(level));
    }
  }
  for (let i = 0; i < full; i++) {
    const t = Math.max(0, (i - from) / (full - from));
    wet[i] *= t * t * (3 - 2 * t);
  }
  fade(wet, SR, 0, trailMs / 5000);
  const level = rms(wet, full, full + frames(40));
  return mixInto(scale(wet, loudest * dbToGain(gainDb) / Math.max(level, 1e-8)), dry);
}

// Resample while the playback rate slides from r0 to r1, evenly in pitch, over n frames.
function glide(x, r0, r1, n) {
  const k = Math.log(r1 / r0), out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const rate = r0 * Math.exp(k * i / n), at = n * (rate - r0) / k;
    const width = 8 * Math.max(1, rate);
    let sum = 0, total = 0;
    for (let j = Math.max(0, Math.ceil(at - width)); j <= Math.min(x.length - 1, at + width); j++) {
      const t = (j - at) / width, a = Math.PI * t * 8;
      const w = (a ? Math.sin(a) / a : 1) * (0.5 + 0.5 * Math.cos(Math.PI * t));
      sum += x[j] * w; total += w;
    }
    out[i] = total ? sum / total : 0;
  }
  return out;
}

function prepare(layer, raw) {
  const { source, pitch = 0, pitchTo = pitch, highpassHz = 28, lowpassHz, gainDb = 0, durationMs } = layer;
  const entry = recordings?.get(source);
  if (entry && layer.startMs == null) {
    entry.onset ??= index?.get(source)?.onset ?? onsetSeconds(filterBuf(raw, SR, 'highpass', 28, 0.6));
  }
  const start = frames(layer.startMs ?? 1000 * (entry?.onset ?? 0));
  const rate = 2 ** (pitch / 12);
  const last = 2 ** (pitchTo / 12);
  const average = last === rate ? rate : (last - rate) / Math.log(last / rate);
  const n = frames(durationMs ?? 30000);
  let x = raw.slice(start, start + Math.ceil(average * n));
  if (x.length < 2) throw new Error('Empty region in ' + source);
  if (layer.reverse) x.reverse();
  x = last === rate ? resample(x, rate).subarray(0, n) : glide(x, rate, last, Math.min(n, Math.floor(x.length / average)));
  x = filterBuf(x, SR, 'highpass', highpassHz, 0.6);
  if (lowpassHz) x = filterBuf(x, SR, 'lowpass', lowpassHz);
  const level = peak(x);
  if (level < 1e-5) throw new Error('Silent region in ' + source);
  // Calibrate before envelopes so damping the tail never boosts the attack.
  fade(x, SR, (layer.fadeInMs ?? 0.25) / 1000, (layer.fadeOutMs ?? 5) / 1000);
  if (layer.decayMs) {
    const from = frames(layer.holdMs ?? 0), tau = frames(layer.decayMs);
    for (let i = from; i < x.length; i++) x[i] *= Math.exp(-(i - from) / tau);
  }
  x = scale(x, dbToGain(gainDb) / level);
  return layer.echoTailDb == null ? x : trailOff(x, layer.echoTailDb, layer.echoTailMs);
}

// Fold the second after the loop point onto the start, so the last sample runs on into the first.
function wrap(x, loopMs) {
  const length = frames(loopMs), cross = frames(Math.min(1000, loopMs / 4));
  if (x.length < length + cross) throw new Error('Loop layers must last at least ' + Math.ceil((length + cross) * 1000 / SR) + ' ms.');
  const out = x.slice(0, length);
  for (let i = 0; i < cross; i++) {
    const t = i / cross * Math.PI / 2;
    out[i] = x[i] * Math.sin(t) + x[length + i] * Math.cos(t);
  }
  return out;
}

export function render({ layers, space, peakDb, levelDb, loopMs }, cache = new Map()) {
  const parts = layers.map(layer => {
    if (!cache.has(layer.source)) cache.set(layer.source, read(layer.source));
    const x = prepare(layer, cache.get(layer.source));
    return { x, at: frames(layer.atMs ?? 0), pan: layer.pan ?? 0, panTo: layer.panTo ?? layer.pan ?? 0 };
  });
  const n = Math.max(...parts.map(p => p.x.length + p.at));
  let channels = [new Float32Array(n), new Float32Array(n)];
  for (const { x, at, pan, panTo } of parts) {
    if (panTo !== pan) {
      // Cross the stereo field over the length of the layer.
      for (let i = 0; i < x.length; i++) {
        const angle = (pan + (panTo - pan) * i / x.length + 1) * Math.PI / 4;
        channels[0][at + i] += x[i] * Math.cos(angle);
        channels[1][at + i] += x[i] * Math.sin(angle);
      }
      continue;
    }
    const angle = (pan + 1) * Math.PI / 4;
    mixInto(channels[0], x, at, Math.cos(angle));
    mixInto(channels[1], x, at, Math.sin(angle));
  }
  if (space?.mix) {
    const wet = reverb(mono(channels), SR, space);
    channels = wet.map((x, i) => mixInto(scale(x, space.mix), channels[i], 0, 1 - space.mix * 0.5));
  }
  if (loopMs) channels = channels.map(x => wrap(x, loopMs));
  const pk = Math.max(...channels.map(peak));
  if (pk < 1e-7 || !Number.isFinite(pk)) throw new Error('Mix is silent or invalid. Check the source regions and gains.');
  const end = loopMs ? channels[0].length : Math.max(...channels.map(x => trimTail(x, -75, frames(3)).length));
  let gain = dbToGain(peakDb) / pk;
  if (levelDb != null) {
    // Narrow level jumps between takes with one gain per file. Leave the
    // envelope intact and never boost quieter takes above the peak ceiling.
    const level = gainToDb(loudest100ms(mono(channels)) * gain);
    gain *= dbToGain(Math.min(0, (levelDb - level) * 0.75));
  }
  const out = channels.map(x => scale(x.subarray(0, end), gain));
  return loopMs ? out : out.map(x => fade(x, SR, 0, 0.001));
}
