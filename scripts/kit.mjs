// Building blocks for sounds that no recording covers. scripts/from-code.md explains how to use them.
// Times are in seconds, contact times in ms, frequencies in Hz. Every function that takes `o` adds to that buffer.
import fs from 'node:fs';
import path from 'node:path';
import { encodeWav } from '../app/audio/wav.js';

export const SR = 48000;
export const TAU = Math.PI * 2;
const { PI, sin, cos, exp, min, max, abs, sqrt, tanh } = Math;
const pow = (x, p) => Math.pow(x < 0 ? 0 : x, p);

// ---------------------------------------------------------------- chance and shapes
let seed = 1;
const step = s => {
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return (t ^ (t >>> 14)) >>> 0;
};
/** Random number from 0 to 1. save() seeds it per sound and take, so use this and never Math.random(). */
export const R = () => step(seed = (seed + 0x6D2B79F5) | 0) / 4294967296;
const hash = text => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h | 0;
};
export const rr = (a, b) => a + R() * (b - a);
export const jit = (v, k) => v * (1 + (R() * 2 - 1) * k);
export const pick = list => list[(R() * list.length) | 0];
export const clamp = (x, a, b) => min(b, max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
export const logr = (a, b) => a * pow(b / a, R());
export const hump = (t, centre, width) => exp(-(((t - centre) / width) ** 2));
export const ss = (x, a, b) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const buf = seconds => new Float32Array(Math.ceil(seconds * SR));

/** Slowly wandering value between 0 and 1, about `rate` new targets a second. */
export function drift(d, rate, p = 1) {
  const n = Math.ceil(d * rate) + 3;
  const v = Array.from({ length: n }, () => pow(R(), p));
  return t => {
    const x = max(0, t) * rate, i = min(n - 2, x | 0), f = x - i;
    return lerp(v[i], v[i + 1], f * f * (3 - 2 * f));
  };
}

// ---------------------------------------------------------------- signals and filters
export function noise(d) {
  const o = buf(d);
  for (let i = 0; i < o.length; i++) o[i] = step(seed = (seed + 0x6D2B79F5) | 0) / 2147483648 - 1;
  return o;
}

export function mix(o, x, t = 0, gain = 1) {
  const s = (t * SR) | 0, n = min(x.length, o.length - s);
  for (let i = 0; i < n; i++) o[s + i] += x[i] * gain;
  return o;
}

/** Shape x by f(seconds). Exact for the first 10 ms, then in short straight lines. */
export function mul(x, f) {
  const n = x.length, H = n > 2.5 * SR ? 32 : 8, m = min(n, 480);
  let i = 0;
  for (; i < m; i++) x[i] *= f(i / SR);
  let a = i < n ? f(i / SR) : 0;
  while (i < n) {
    const b = f((i + H) / SR), k = (b - a) / H;
    for (const e = min(n, i + H); i < e; i++) { x[i] *= a; a += k; }
    a = b;
  }
  return x;
}

export const soft = (x, k) => { for (let i = 0; i < x.length; i++) x[i] = tanh(x[i] * k) / k; return x; };
const rms = x => { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * x[i]; return sqrt(s / x.length) || 1; };

function coefficients(type, f, q = 0.707, db = 0) {
  const w = TAU * clamp(f, 10, SR * 0.47) / SR, c = cos(w), al = sin(w) / (2 * q), A = Math.pow(10, db / 40);
  let b0, b1, b2, a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
  if (type === 'lp') { b1 = 1 - c; b0 = b2 = b1 / 2; }
  else if (type === 'hp') { b1 = -(1 + c); b0 = b2 = -b1 / 2; }
  else if (type === 'bp') { b0 = al; b1 = 0; b2 = -al; }
  else if (type === 'pk') { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a2 = 1 - al / A; }
  else if (type === 'hs') {
    const s = 2 * sqrt(A) * al;
    b0 = A * (A + 1 + (A - 1) * c + s); b1 = -2 * A * (A - 1 + (A + 1) * c); b2 = A * (A + 1 + (A - 1) * c - s);
    a0 = A + 1 - (A - 1) * c + s; a1 = 2 * (A - 1 - (A + 1) * c); a2 = A + 1 - (A - 1) * c - s;
  } else throw new Error('Unknown filter: ' + type);
  return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
}

/** Filter x in place: 'lp', 'hp', 'bp' or 'pk' (peak, with db). */
export function bq(x, type, f, q, db) {
  const [b0, b1, b2, a1, a2] = coefficients(type, f, q, db);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = x[i], y = b0 * v + b1 * x1 + b2 * x2 - a2 * y2 - a1 * y1;
    x2 = x1; x1 = v; y2 = y1; y1 = y;
    x[i] = y;
  }
  return x;
}

/** Filter whose corner moves: f(seconds) in Hz. */
export function sweep(x, type, f, q = 0.8) {
  const k = 1 / q;
  let a = 0, b = 0, g = 0, h = 0;
  for (let i = 0; i < x.length; i++) {
    if (!(i & 15)) { g = Math.tan(PI * clamp(f(i / SR), 15, SR * 0.45) / SR); h = 1 / (1 + g * (g + k)); }
    const v0 = x[i], v3 = v0 - b, v1 = h * a + g * h * v3, v2 = b + g * v1;
    a = 2 * v1 - a; b = 2 * v2 - b;
    x[i] = type === 'lp' ? v2 : type === 'bp' ? v1 * k : v0 - k * v1 - v2;
  }
  return x;
}

function band(d, filters) {
  const x = noise(d);
  for (const [type, f, ...rest] of filters) (typeof f === 'function' ? sweep : bq)(x, type, f, ...rest);
  return x;
}

/** Noise burst: attack a, 60 dB decay d. The level is set after filtering, so amp means the same in any band. */
export function burst(o, t, a, d, amp, ...filters) {
  const x = band(a + d * 1.1 + 0.003, filters), g = amp / rms(x);
  const s = (max(0, t) * SR) | 0, n = min(x.length, o.length - s);
  let i = 0;
  for (; i < n && i / SR < a; i++) o[s + i] += x[i] * g * sin(i / SR / a * PI / 2);
  let e = g * exp((i / SR - a) * -6.9078 / d);
  const r = exp(-6.9078 / d / SR);
  for (; i < n; i++) { o[s + i] += x[i] * e; e *= r; }
  return o;
}

/** Noise under a free envelope env(seconds). */
export function hiss(o, t, d, env, amp, ...filters) {
  const x = band(d, filters), g = amp / rms(x);
  return mix(o, mul(x, env), t, g);
}

// ---------------------------------------------------------------- bodies that ring
// 60 dB decay rate per second = a + b*kHz + c*kHz^2. Wood kills its highs, glass and brass keep them.
export const LOSS = {
  sheet: [1.5, 1.5, 0.12], bolted: [5, 2, 0.12], iron: [1.0, 0.75, 0.06], brass: [1.5, 0.45, 0.025],
  small: [14, 2.6, 0.1], tin: [6, 3, 0.16], wood: [7, 7, 1.6], plank: [9, 4.5, 0.7],
  glass: [3.6, 0.9, 0.03], china: [6.5, 1.5, 0.06], stone: [26, 8, 0.5], tube: [13, 3, 0.3],
};
export const BAR = [1, 2.756, 5.404, 8.933, 13.344, 18.638];
export const BELL = [0.5, 1, 1.183, 1.506, 2, 2.514, 2.662, 3.011, 4.166, 5.433, 6.796, 8.215];
export const SHELL = [1, 1.61, 2.42, 2.83, 3.55, 4.4, 5.42, 6.7, 8.1];
/** Partials of a flat panel. aspect = long side / short side. */
export function plate(aspect, n) {
  const v = [];
  for (let a = 1; a < 9; a++) for (let b = 1; b < 9; b++) v.push(a * a + (b * aspect) ** 2);
  return v.sort((x, y) => x - y).slice(0, n).map(q => q / v[0]);
}
const ringTime = (f, [a, b, c]) => 1 / (a + b * f / 1000 + c * (f / 1000) ** 2);
export function norm(modes) {
  let s = 0;
  for (const m of modes) s += m[2] * m[2];
  s = 1 / sqrt(s || 1);
  for (const m of modes) m[2] *= s;
  return modes;
}

const objects = {};
/** The modes [Hz, ring seconds, level] of one object. The same key is always the same object, and each call strikes it a little differently. */
export function obj(key, ratios, f0, loss, tilt = -0.4, spread = 0.03) {
  if (!objects[key]) {
    const keep = seed;
    seed = hash(key);
    objects[key] = ratios.map(r => {
      const f = f0 * r * (1 + (R() * 2 - 1) * spread);
      return [f, ringTime(f, loss), pow(r, tilt) * (0.4 + 0.6 * R())];
    }).filter(m => m[0] < 17000);
    seed = keep;
  }
  const modes = norm(objects[key].map(m => [m[0], m[1], m[2] * (0.45 + 0.75 * R())]));
  modes.haze = loss[0] < 1.6 && loss !== LOSS.sheet ? 0.05 : [LOSS.glass, LOSS.china, LOSS.brass].includes(loss) ? 0.1 : 0.34;
  return modes;
}

/** A loose fragment: a few unrelated modes, a new thing each time. */
export function bit(lo, hi, loss, n = 4) {
  const f0 = logr(lo, hi);
  return norm(Array.from({ length: n }, (_, i) => {
    const f = f0 * (i ? rr(1.2, 3.6) : 1);
    return [f, rr(0.6, 1.3) * ringTime(f, loss), i ? rr(0.2, 0.8) : 1];
  }).filter(m => m[0] < 17000));
}

/** Drive a body with any force signal x. */
export function drive(o, t, x, modes, amp = 1) {
  const s = (t * SR) | 0, room = o.length - s;
  for (const [f, ring, level] of modes) {
    const w = TAU * f / SR, r = Math.pow(10, -3 / (ring * SR));
    const c = 2 * r * cos(w), d = r * r, g = level * amp * sin(w);
    const n = min(room, (x.length + ring * SR * 1.1) | 0), driven = min(n, x.length);
    let y1 = 0, y2 = 0, i = 0;
    for (; i < driven; i++) { const y = x[i] * g + c * y1 - d * y2; y2 = y1; y1 = y; o[s + i] += y; }
    for (; i < n; i++) { const y = c * y1 - d * y2; y2 = y1; y1 = y; o[s + i] += y; }
  }
  return o;
}

/** Hit a body: ringing, the bare collision noise and a haze of dense modes. ct = contact time in ms. */
export function hit(o, t, modes, ct, amp = 1, clack = 0.25, rough = 0.5) {
  const n = max(3, (ct * 0.001 * SR) | 0), x = new Float32Array(n);
  let s = 0;
  for (let i = 0; i < n; i++) { x[i] = sin(PI * (i + 0.5) / n) * (1 + rough * (R() * 2 - 1)); s += x[i]; }
  for (let i = 0; i < n; i++) x[i] /= s;
  drive(o, t, x, modes, amp);
  if (clack) {
    burst(o, t, 0.0002, clamp(ct * 0.004, 0.0025, 0.03), amp * clack, ['hp', clamp(1500 / ct, 150, 4000)], ['lp', clamp(14000 / sqrt(ct), 1500, 15000)]);
    if (modes.haze) burst(o, t, 0.0004, clamp(modes[0][1] * 0.45, 0.012, 0.16), amp * modes.haze, ['bp', clamp(modes[0][0] * 2.6, 180, 5200), 0.45], ['lp', clamp(9000 / sqrt(ct), 900, 9000)]);
  }
  return o;
}

/** Small machined parts never meet once: they chatter for a few milliseconds. */
export function click(o, t, modes, amp, ct = 0.16) {
  hit(o, t, modes, ct, amp, 0.5);
  for (let i = 0, a = amp; i < 3; i++) { t += rr(0.0009, 0.0042); a *= rr(0.35, 0.65); hit(o, t, modes, ct * 0.8, a, 0.5); }
  return o;
}

/** Weight landing on something soft. Mostly shaped noise, so it is felt as a thump and not heard as a drum note. */
export function low(o, t, amp, f = 70, ct = 9, ring = 0.14) {
  hit(o, t, norm([[f, ring, 1], [f * 1.62, ring * 0.7, 0.75], [f * 2.45, ring * 0.45, 0.55], [f * 3.7, ring * 0.3, 0.35]]), ct, amp * 0.62, 0);
  burst(o, t, ct * 0.0004, ring * 0.9, amp * 0.3, ['lp', f * 2.6], ['hp', f * 0.6]);
  return burst(o, t, ct * 0.0003, ring * 0.45, amp * 0.13, ['bp', f * 5.5, 0.6]);
}

/** One thing dropped: each bounce comes sooner and softer. modes() is called per bounce. */
export function bounces(o, t, modes, ct, amp, gap, n, keep = 0.5) {
  for (let i = 0; i < n; i++) { hit(o, t, modes(), ct, amp, 0.2); t += gap; gap *= rr(0.5, 0.75); amp *= keep; }
  return o;
}

// ---------------------------------------------------------------- many small events
/** Call fn(time, sinceStart) at random moments between t and t+d, rate(seconds) times a second. */
export function events(t, d, rate, fn) {
  const at = typeof rate === 'function' ? rate : () => rate;
  let top = typeof rate === 'function' ? 1 : rate, u = 0;
  if (at === rate) for (let i = 0; i <= 40; i++) top = max(top, at(i / 40 * d));
  while ((u += -Math.log(1 - R()) / top) < d) if (at !== rate || R() < at(u) / top) fn(t + u, u);
}

/** Thousands of tiny bonds breaking: random pulses, a few big ones among many small. */
export function crackle(d, rate, heavy = 3) {
  const x = buf(d + 0.01), f = typeof rate === 'function' ? rate : () => rate;
  let top = 1;
  for (let i = 0; i <= 40; i++) top = max(top, f(i / 40 * d));
  events(0, d, rate, t => {
    const i = (t * SR) | 0, a = (R() < 0.5 ? -1 : 1) * (0.12 + pow(R(), heavy)) * sqrt(f(t) / top), w = 1 + ((R() * 4) | 0);
    for (let k = 0; k < w; k++) if (i + k < x.length) x[i + k] += a * (1 - k / w);
  });
  return x;
}

/** Crackle heard through a few broad resonances: [Hz, q, gain]. */
export function crunch(o, t, x, amp, bands) {
  const y = new Float32Array(x.length);
  let s = 0;
  for (const [f, q, g] of bands) {
    const z = bq(x.slice(), 'bp', f, q), r = rms(z);
    s += g * g;
    for (let i = 0; i < z.length; i++) y[i] += z[i] / r * g;
  }
  return mix(o, y, t, amp / sqrt(s));
}

/** Pieces landing after a break: mostly early and small, and some bounce. */
export function pieces(o, t, n, spread, lo, hi, loss, amp, ct = 0.08, first = 0.02) {
  for (let i = 0; i < n; i++) {
    const at = t + first + spread * pow(R(), 1.5), a = amp * (0.12 + pow(R(), 2.4)), m = bit(lo, hi, loss), dt = rr(0.035, 0.1);
    hit(o, at, m, jit(ct, 0.5), a, 0.3);
    if (R() < 0.55) {
      hit(o, at + dt, m, ct, a * 0.4, 0.2);
      if (R() < 0.5) hit(o, at + dt * 1.6, m, ct, a * 0.18, 0.15);
    }
  }
  return o;
}

// ---------------------------------------------------------------- friction, air, pressure, tone
/** Stick-slip: a surface that grabs and lets go f(seconds) times a second and rings the body it belongs to. */
export function rub(o, t, d, f, env, modes, amp, loose = 0.12) {
  const x = buf(d);
  let p = 0;
  for (let i = 0; i < x.length; i++) {
    const u = i / SR;
    p += f(u) * (1 + loose * (R() * 2 - 1)) / SR;
    if (p >= 1) { p -= 1; x[i] += rr(0.6, 1) * env(u); } else x[i] += (R() * 2 - 1) * 0.02 * env(u);
  }
  return drive(o, t, x, modes, amp);
}

export const cloth = (o, t, d, amp, f = 900) =>
  hiss(o, t, d, u => pow(max(0, sin(PI * u / d)), 1.3) * (0.7 + 0.3 * sin(u * 140 + d * 90)), amp, ['bp', jit(f, 0.15), 0.5], ['lp', 5200]);
/** Air around something swung: loudest and brightest at `at` of the way through. */
export const whoosh = (o, t, d, f0, f1, amp, q = 1.1, at = 0.55) =>
  hiss(o, t, d, u => { const k = u / d; return k < at ? pow(k / at, 2) : pow(1 - (k - at) / (1 - at), 1.6); }, amp, ['bp', u => f0 + (f1 - f0) * hump(u / d, at, 0.28), q]);
/** Steam or gas let go: bright at first, darker as the pressure falls. */
export function steam(o, t, d, amp, f0 = 7000, f1 = 2200, attack = 0.04) {
  const w = drift(d, 14);
  return hiss(o, t, d, u => min(1, u / attack) * pow(max(0, 1 - u / d), 1.7) * (0.8 + 0.4 * w(u)), amp, ['hp', 500], ['lp', u => f1 + (f0 - f1) * exp(-u / d * 2.6), 0.6]);
}

/** Pressure wave of a blast lasting ms: instant rise, fall through zero, slow suction. */
export function wave(o, t, ms, amp) {
  const T = ms * 0.001, s = (t * SR) | 0, n = min(o.length - s, (T * 7 * SR) | 0);
  for (let i = 0; i < n; i++) { const u = i / SR / T; o[s + i] += amp * (1 - u) * exp(-1.35 * u) * min(1, (i + 1) / 2); }
  return o;
}

/** Harmonics that follow f(seconds) at level a(seconds). harmonics = level of each. For whistles, horns and throats. */
export function tone(o, t, d, f, a, harmonics) {
  const s = (t * SR) | 0, n = min(o.length - s, (d * SR) | 0), phase = harmonics.map(() => R() * TAU);
  let p = 0, w = 0, level = 0;
  for (let i = 0; i < n; i++) {
    if (!(i & 7)) { w = f(i / SR) * TAU / SR; level = a(i / SR); }
    p += w;
    let y = 0;
    for (let h = 0; h < harmonics.length; h++) y += harmonics[h] * sin(p * (h + 1) + phase[h]);
    o[s + i] += y * level;
  }
  return o;
}

/** Coil spring: feed it a short burst. A chain of all-pass filters in a loop spreads each pass into a chirp. */
export function spring(x, { n = 60, a = 0.62, k = 6, delay = 0.036, fb = -0.72 } = {}) {
  const L = (delay * SR) | 0, line = new Float32Array(L), st = new Float32Array((n + 1) * k), o = new Float32Array(x.length);
  let lp = 0, j = 0, m = 0;
  for (let i = 0; i < x.length; i++) {
    let v = x[i] + line[m] * fb, p = j;
    for (let s = 0; s < n; s++) { const q = a * v + (st[p] - a * st[p + k]); st[p] = v; v = q; p += k; }
    st[p] = v;
    lp += (v - lp) * 0.55;
    line[m] = lp; o[i] = lp;
    if (++j === k) j = 0;
    if (++m === L) m = 0;
  }
  bq(o, 'hp', 160);
  let top = 1e-9;
  for (let i = 0; i < o.length; i++) top = max(top, abs(o[i]));
  for (let i = 0; i < o.length; i++) o[i] /= top;
  return o;
}

/** Two sides that share everything drawn before this call and differ in the noise drawn inside fn(channel). */
export function stereo(fn) {
  const keep = seed;
  return [0, 1].map(ch => { seed = keep + 77 + ch * 999; return fn(ch); });
}

/** A gunshot as its parts: pressure wave and its reflection, push, crack, then burning gas that closes from bright to dark. */
export function shot({ d, ms, gas, gasD, lowF, lowD, lowA, crack, drive: k = 1.5, mech }) {
  const core = buf(d), keep = seed;
  wave(core, 0.001, ms, 2.6);
  wave(core, 0.001 + rr(0.0022, 0.0032), ms * 1.5, -1.1);
  low(core, 0.001, lowA, lowF, 4.5, lowD);
  hiss(core, 0.001, lowD * 1.5, u => exp(-u * 5 / lowD), lowA * 0.42, ['lp', lowF * 3]);
  burst(core, 0.001, 0.0003, 0.011, crack, ['hp', 2200]);
  mech?.(core);
  seed = keep;
  return stereo(ch => {
    const o = core.slice();
    hiss(o, 0.001, gasD * 1.4, u => min(1, u / 0.0006) * (0.75 * exp(-u * 11 / gasD) + 0.25 * exp(-u * 3.6 / gasD)), gas, ['lp', u => 650 + 9500 * exp(-u / (gasD * 0.16)), 0.6], ['hp', 90]);
    hiss(o, 0.02, d - 0.03, u => min(1, u / 0.03) * exp(-u * 7 / d), gas * 0.075, ['bp', 480 + ch * 60, 0.4], ['lp', 2600]);
    soft(o, k);
    return mul(o, t => min(1, (d - t) / 0.05));
  });
}

// ---------------------------------------------------------------- output
/** Loudest 50 ms, weighted roughly like the ear. */
function loudness(channels) {
  const W = 0.05 * SR, H = W / 4, e = new Float64Array(Math.ceil(channels[0].length / H) + 3);
  for (const c of channels) {
    const x = bq(bq(c.slice(), 'hs', 1500, 0.7, 4), 'hp', 60, 0.6);
    for (let i = 0; i < x.length; i++) e[(i / H) | 0] += x[i] * x[i] / channels.length;
  }
  let m = 0;
  for (let i = 0; i + 3 < e.length; i++) m = max(m, e[i] + e[i + 1] + e[i + 2] + e[i + 3]);
  return 10 * Math.log10(m / W + 1e-12);
}

/** Render one take. fn(take) returns a buffer, or two for stereo. */
export function make(name, take, fn, { loudDb } = {}) {
  seed = hash(name) + take * 7919;
  let channels = fn(take);
  if (!Array.isArray(channels)) channels = [channels];
  for (const x of channels) {
    bq(x, 'hp', 22, 0.7);
    for (let i = 0, f = min(x.length, 480); i < f; i++) x[x.length - 1 - i] *= i / f;
  }
  let top = 0;
  for (const x of channels) for (const v of x) top = max(top, abs(v));
  if (!(top > 0) || !Number.isFinite(top)) throw new Error(name + ' take ' + take + ' is silent or invalid.');
  const g = loudDb == null ? 0.8 / top : Math.pow(10, (loudDb - loudness(channels)) / 20);
  // Round off the few peaks that stand above the asked loudness, as a hot recording would.
  const knee = 0.7, room = 0.24;
  return channels.map(x => x.map(v => {
    const y = v * g, a = abs(y);
    return loudDb == null || a <= knee ? y : Math.sign(y) * (knee + room * tanh((a - knee) / room));
  }));
}

/** Write WAV takes and print their paths. sounds = { name: { make: take => buffer, takes, loudDb } } */
export function save(folder, sounds) {
  fs.mkdirSync(folder, { recursive: true });
  const files = {};
  for (const [name, { make: fn, takes = 4, loudDb }] of Object.entries(sounds)) {
    files[name] = Array.from({ length: takes }, (_, take) => {
      const file = path.resolve(folder, name + '-' + (take + 1) + '.wav');
      fs.writeFileSync(file, Buffer.from(encodeWav(make(name, take, fn, { loudDb }), SR)));
      return file;
    });
  }
  console.log(JSON.stringify(files, null, 2));
  return files;
}
