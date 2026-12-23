// SFX Studio – DSP core (v2, after the procedural-SFX research audit).
// Pure, deterministic building blocks that run identically in the browser and in
// Node. Everything works on mono Float32Array signals at a given sample rate.
//
// Principles baked in here (see docs/Procedural_SFX_Research_Report.txt):
//  - Seeds are hierarchical and stable: hash(project, object, event, role).
//  - Scheduling randomness is separate from waveform randomness.
//  - Contacts are force pulses with physical durations, not white-noise bursts.
//  - Event clouds use real stochastic processes (Poisson, clustered), never a
//    tick at t=0 followed by bounded-uniform waits.
//  - Nothing here normalises per event; calibration is fixed and level carries
//    the physics (force, distance, size).

export const TAU = Math.PI * 2;
export const LN1000 = 6.907755278982137;

/* ------------------------------------------------------------------ RNG / seeds */

// Canonical mulberry32 with explicit uint32 state. Same seed → same stream, everywhere.
export class Rng {
  constructor(seed = 1) { this.s = (seed >>> 0) || 0x9e3779b9; }
  next() {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a, b) { return a + (b - a) * this.next(); }
  int(n) { return Math.floor(this.next() * n); }
  sign() { return this.next() < 0.5 ? -1 : 1; }
  chance(p) { return this.next() < p; }
  pick(arr) { return arr[this.int(arr.length)]; }
  gauss() { const u = 1 - this.next(), v = this.next(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  logRange(a, b) { return Math.exp(this.range(Math.log(a), Math.log(b))); }
  // exponential wait for a Poisson process with rate λ (events/s)
  expWait(lambda) { return -Math.log(1 - this.next()) / Math.max(1e-6, lambda); }
  fork(label = 0) { return new Rng(hash32(this.next() * 4294967296, label)); }
}

// FNV-1a over any mix of strings and numbers → uint32. Used for hierarchical seeds.
export function hash32(...parts) {
  let h = 2166136261;
  for (const p of parts) {
    const s = typeof p === 'number' ? (Math.floor(p) >>> 0).toString(36) + ':' + String(p) : String(p);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= 0x9e37; h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export const hashString = (s) => hash32(s);

/* ------------------------------------------------------------------ math */

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const clamp01 = (v) => clamp(v, 0, 1);
export const lerp = (a, b, t) => a + (b - a) * t;
export const logLerp = (a, b, t) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * t);
export const dbToGain = (db) => Math.pow(10, db / 20);
export const gainToDb = (g) => 20 * Math.log10(Math.max(1e-9, g));
export const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
export const secs = (sr, t) => Math.max(1, Math.round(sr * t));
export function makeBuf(sr, seconds) { return new Float32Array(secs(sr, seconds)); }

/* ------------------------------------------------------------------ noise */

export function whiteNoise(rng, n, amp = 1) {
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = (rng.next() * 2 - 1) * amp;
  return out;
}
// Paul Kellet pink (−3 dB/oct).
export function pinkNoise(rng, n, amp = 1) {
  const out = new Float32Array(n);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < n; i++) {
    const w = rng.next() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856; b4 = 0.55000 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.0168980;
    out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11 * amp;
    b6 = w * 0.115926;
  }
  return out;
}
// Brown (−6 dB/oct) with a leak so it does not wander.
export function brownNoise(rng, n, amp = 1) {
  const out = new Float32Array(n);
  let y = 0;
  for (let i = 0; i < n; i++) { y = (y + 0.02 * (rng.next() * 2 - 1)) / 1.02; out[i] = y * 3.5 * amp; }
  return out;
}
// Noise with a chosen spectral slope in dB/oct between −6 and 0 (mix of brown/pink/white).
export function slopedNoise(rng, n, slopeDbOct = -3, amp = 1) {
  if (slopeDbOct >= -0.5) return whiteNoise(rng, n, amp);
  if (slopeDbOct <= -5.5) return brownNoise(rng, n, amp);
  const t = clamp01((-slopeDbOct - 3) / 3); // 0 → pink, 1 → brown
  const a = t < 0 ? whiteNoise(rng, n) : pinkNoise(rng, n);
  if (t <= 0) return scale(a, amp);
  const b = brownNoise(rng, n);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = (a[i] * (1 - t) + b[i] * t) * amp;
  return out;
}
// Velvet noise: sparse ±1 impulses at a mean density (Poisson-ish placement).
export function velvetNoise(rng, n, densityPerSec, sr, amp = 1) {
  const out = new Float32Array(n);
  let t = rng.expWait(densityPerSec);
  while (t * sr < n) { out[Math.floor(t * sr)] = rng.sign() * amp; t += rng.expWait(densityPerSec); }
  return out;
}

/* ------------------------------------------------------------------ filters */

export class Biquad {
  constructor(sr) { this.sr = sr; this.b0 = 1; this.b1 = 0; this.b2 = 0; this.a1 = 0; this.a2 = 0; this.z1 = 0; this.z2 = 0; }
  reset() { this.z1 = 0; this.z2 = 0; return this; }
  set(type, f, q = 0.707, gainDb = 0) {
    const sr = this.sr;
    f = clamp(f, 5, sr * 0.49); q = Math.max(0.05, q);
    const w0 = TAU * f / sr, cs = Math.cos(w0), sn = Math.sin(w0), alpha = sn / (2 * q), A = Math.pow(10, gainDb / 40);
    let b0, b1, b2, a0, a1, a2;
    switch (type) {
      case 'lowpass': b0 = (1 - cs) / 2; b1 = 1 - cs; b2 = (1 - cs) / 2; a0 = 1 + alpha; a1 = -2 * cs; a2 = 1 - alpha; break;
      case 'highpass': b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = (1 + cs) / 2; a0 = 1 + alpha; a1 = -2 * cs; a2 = 1 - alpha; break;
      case 'bandpass': b0 = alpha; b1 = 0; b2 = -alpha; a0 = 1 + alpha; a1 = -2 * cs; a2 = 1 - alpha; break;
      case 'notch': b0 = 1; b1 = -2 * cs; b2 = 1; a0 = 1 + alpha; a1 = -2 * cs; a2 = 1 - alpha; break;
      case 'peak': b0 = 1 + alpha * A; b1 = -2 * cs; b2 = 1 - alpha * A; a0 = 1 + alpha / A; a1 = -2 * cs; a2 = 1 - alpha / A; break;
      case 'lowshelf': { const s = 2 * Math.sqrt(A) * alpha; b0 = A * ((A + 1) - (A - 1) * cs + s); b1 = 2 * A * ((A - 1) - (A + 1) * cs); b2 = A * ((A + 1) - (A - 1) * cs - s); a0 = (A + 1) + (A - 1) * cs + s; a1 = -2 * ((A - 1) + (A + 1) * cs); a2 = (A + 1) + (A - 1) * cs - s; break; }
      case 'highshelf': { const s = 2 * Math.sqrt(A) * alpha; b0 = A * ((A + 1) + (A - 1) * cs + s); b1 = -2 * A * ((A - 1) + (A + 1) * cs); b2 = A * ((A + 1) + (A - 1) * cs - s); a0 = (A + 1) - (A - 1) * cs + s; a1 = 2 * ((A - 1) - (A + 1) * cs); a2 = (A + 1) - (A - 1) * cs - s; break; }
      default: throw new Error('Unknown biquad type ' + type);
    }
    this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0; this.a1 = a1 / a0; this.a2 = a2 / a0;
    return this;
  }
  process(x) { const y = this.b0 * x + this.z1; this.z1 = this.b1 * x - this.a1 * y + this.z2; this.z2 = this.b2 * x - this.a2 * y; return y; }
  run(buf, out = buf) { for (let i = 0; i < buf.length; i++) out[i] = this.process(buf[i]); return out; }
}
export function filterBuf(buf, sr, type, f, q = 0.707, gainDb = 0, passes = 1) {
  let out = buf;
  for (let p = 0; p < passes; p++) out = new Biquad(sr).set(type, f, q, gainDb).run(out, new Float32Array(out.length));
  return out;
}
export class OnePole {
  constructor(sr, f = 1000) { this.sr = sr; this.y = 0; this.setFreq(f); }
  setFreq(f) { this.a = 1 - Math.exp(-TAU * clamp(f, 0.01, this.sr / 2) / this.sr); }
  process(x) { return (this.y += this.a * (x - this.y)); }
}
// Chamberlin SVF, 2× oversampled; per-sample sweepable.
export class SVF {
  constructor(sr) { this.sr = sr; this.lp = 0; this.bp = 0; this.hp = 0; }
  process(x, f, res = 0.2) {
    const fc = 2 * Math.sin(Math.PI * clamp(f, 10, this.sr * 0.22) / (this.sr * 2));
    const q = 2 - 1.95 * clamp01(res);
    for (let k = 0; k < 2; k++) { this.lp += fc * this.bp; this.hp = x - this.lp - q * this.bp; this.bp += fc * this.hp; }
    return this;
  }
}
// Resonant band-pass with Q given directly (for aero "shedding" and formants).
export function bandpassQ(buf, sr, f, Q) { return filterBuf(buf, sr, 'bandpass', f, Q); }

/* ------------------------------------------------------------------ modes */

// One vibration mode: 2-pole resonator with zeros at DC and Nyquist, i.e. a
// velocity-type response: H(z) = ½(1 − z⁻²)/(1 − a₁z⁻¹ − a₂z⁻²). Its impulse
// response is ≈ rⁿ·cos(n·w) (peak ≈ 1 regardless of T60), and — unlike an all-pole
// resonator — it passes no DC, so a heavily damped mode driven by a one-sided force
// pulse no longer leaks the pulse's low end as a thump (radiated sound follows
// surface velocity/acceleration, which is zero at DC). Modes above the usable band
// are culled (Mode.valid = false) rather than clamped onto the Nyquist.
export class Mode {
  constructor(sr, f, t60, amp = 1) {
    this.sr = sr; this.amp = amp; this.y1 = 0; this.y2 = 0; this.x1 = 0; this.x2 = 0;
    this.valid = f > 15 && f < sr * 0.45 && t60 > 0.0003;
    if (this.valid) this.set(f, t60);
  }
  set(f, t60) {
    const r = Math.exp(-LN1000 / (t60 * this.sr));
    const w = TAU * f / this.sr;
    this.a1 = 2 * r * Math.cos(w); this.a2 = -r * r; this.f = f; this.t60 = t60;
  }
  process(x) {
    const y = 0.5 * (x - this.x2) + this.a1 * this.y1 + this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y * this.amp;
  }
}
// modes: [{f, t60, a}]. Returns n samples of body response to excitation `exc`.
export function modalBank(exc, sr, modes, n = exc.length) {
  const out = new Float32Array(n);
  const ms = [];
  for (const m of modes) { const md = new Mode(sr, m.f, m.t60, m.a ?? 1); if (md.valid && md.amp !== 0) ms.push(md); }
  const M = ms.length;
  for (let i = 0; i < n; i++) {
    const x = i < exc.length ? exc[i] : 0;
    let y = 0;
    for (let k = 0; k < M; k++) y += ms[k].process(x);
    out[i] = y;
  }
  return out;
}
// Loss law fallback: T60(f) = T60ref · (f/fref)^(−p)
export const t60Law = (t60ref, fref, f, p) => t60ref * Math.pow(Math.max(f, 1) / fref, -p);

/* ------------------------------------------------------------------ contact excitation */

// Raised-cosine force pulse of a given duration (Hertz-like) carrying a fixed
// MOMENTUM J (area = J). A collision transfers m·Δv whatever the contact stiffness:
// a soft contact is longer with a lower peak and less high-frequency content; it
// must NOT deliver more low-frequency energy. (v1 kept the peak fixed instead, so
// long contacts pumped 10–100× more energy into low modes: the "kick in every hit".)
// Shape: half-sine, the classic approximation of a Hertzian contact force. (A raised
// cosine has almost no energy above 2/T, which made every contact dull.)
export function forcePulse(sr, durationSec, J = 1) {
  const len = durationSec * sr;
  if (len <= 1.5) { const o = new Float32Array(2); o[0] = J * 0.7; o[1] = J * 0.3; return o; }
  const n = Math.ceil(len);
  const out = new Float32Array(n);
  let area = 0;
  for (let i = 0; i < n; i++) { out[i] = Math.sin(Math.PI * Math.min(1, (i + 0.5) / len)); area += out[i]; }
  const k = J / area;
  for (let i = 0; i < n; i++) out[i] *= k;
  return out;
}
// Acceleration noise: pressure radiated by the sudden deceleration of the colliding
// bodies (Richards et al.: "acceleration noise" vs "ringing noise"). For a compact
// body the far-field pressure follows dF/dt, so it is broadband, peaks near 1/T and
// gets louder and brighter as contact shortens. `accel` 0..1 = how compact/rigid the
// body is (a stone block clacks, a thin plate mostly rings). Returns a bipolar click.
export function accelerationNoise(force, J = 1, dur = 0.001, accel = 0.5) {
  const n = force.length;
  const d = new Float32Array(n + 1);
  let pk = 1e-12;
  for (let i = 0; i <= n; i++) { d[i] = (i < n ? force[i] : 0) - (i > 0 ? force[i - 1] : 0); const a = Math.abs(d[i]); if (a > pk) pk = a; }
  const g = accel * J * clamp(0.001 / Math.max(1e-5, dur), 0.3, 6) / pk;
  for (let i = 0; i <= n; i++) d[i] *= g;
  return d;
}
// Friedlander waveform: the textbook free-field overpressure of a blast or muzzle
// report, p(t) = (1 − t/T₊)·e^(−b·t/T₊), with a shock rise and the negative phase that
// follows. T₊ (positive-phase duration) scales with charge size (∝ W^⅓).
export function friedlander(sr, tPos, { b = 1.3, amp = 1, riseSec = 0.00002 } = {}) {
  const n = secs(sr, tPos * 7);
  const out = new Float32Array(n);
  const rise = Math.max(1, riseSec * sr);
  for (let i = 0; i < n; i++) {
    const t = i / sr, u = t / tPos;
    out[i] = amp * (1 - u) * Math.exp(-b * u) * Math.min(1, (i + 1) / rise);
  }
  return out;
}
// Contact duration from striker/contact compliance (0 = very soft, 1 = very hard),
// with Hertz velocity scaling (duration ∝ v^-1/5).
export function contactDuration(hardness, velocity = 1) {
  const h = clamp01(hardness);
  // log-interpolate: soft 20 ms → padded 8 → rubber 4 → wood/plastic 1 → hard 0.15 ms
  const pts = [[0, 0.020], [0.25, 0.008], [0.5, 0.004], [0.75, 0.001], [1, 0.00015]];
  let d = pts[pts.length - 1][1];
  for (let i = 1; i < pts.length; i++) if (h <= pts[i][0]) { const t = (h - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]); d = logLerp(pts[i - 1][1], pts[i][1], t); break; }
  return d * Math.pow(Math.max(0.05, velocity), -0.2);
}
// A full contact: main force pulse carrying momentum J = velocity, optional
// recontacts/chatter (0.2–15 ms apart), optional asperity noise (rough surfaces).
// The returned force array carries .dur and .J for accelerationNoise().
export function contactExcitation(sr, rng, { hardness = 0.7, velocity = 1, recontacts = 0, roughness = 0, noiseCut = 6000, durScale = 1, mass = 1 } = {}) {
  const dur = contactDuration(hardness, velocity) * durScale;
  const J = clamp(velocity, 0, 2) * mass;        // momentum = m·v
  const tail = recontacts > 0 ? 0.02 : 0;
  const n = Math.max(4, secs(sr, dur * 3 + tail + 0.002));
  const out = new Float32Array(n);
  const main = forcePulse(sr, dur, J);
  const peakF = peak(main);
  mixInto(out, main, 0, 1);
  if (recontacts > 0 && hardness > 0.35) {
    const count = Math.round(recontacts * (1 + rng.next() * 2));
    let t = 0, a = J * 0.45;
    for (let k = 0; k < count; k++) {
      t += rng.logRange(0.0003, 0.012);
      mixInto(out, forcePulse(sr, dur * rng.range(0.7, 1.3), a * rng.range(0.6, 1)), Math.round(t * sr), 1);
      a *= 0.5;
    }
  }
  if (roughness > 0.01) {
    // asperity micro-contacts: noise on the force, scaled to the pulse peak
    const ln = secs(sr, Math.max(0.002, dur * 4));
    const nz = filterBuf(whiteNoise(rng, ln), sr, 'lowpass', noiseCut, 0.7);
    const env = expDecay(ln, sr, Math.max(0.0015, dur * 1.5));
    for (let i = 0; i < ln; i++) nz[i] *= env[i];
    mixInto(out, nz, 0, roughness * peakF * 0.5);
  }
  out.dur = dur; out.J = J;
  return out;
}

/* ------------------------------------------------------------------ friction (stick-slip) */

// Reduced stick-slip: an elastic tangential spring is loaded by the driving velocity;
// when the stored force exceeds the (load- and asperity-dependent) static threshold it
// releases as a short force pulse. Rate and roughness emerge from velocity and load.
// velocityAt(i), loadAt(i) ∈ 0..1. Returns a force signal to feed into object modes.
export function stickSlip(sr, rng, n, { velocityAt, loadAt, stiffness = 1, asperity = 0.3, release = 0.85, pulseSec = 0.0005 } = {}) {
  const out = new Float32Array(n);
  let x = 0;
  const walk = new OnePole(sr, 40);
  let asp = 0;
  const pulse = forcePulse(sr, pulseSec, 1);
  for (let i = 0; i < n; i++) {
    const v = clamp01(velocityAt(i)), L = clamp01(loadAt(i));
    if (v <= 0) { x *= 0.999; continue; }
    x += v * stiffness * 60 / sr;                       // load the spring
    asp = walk.process(rng.next() * 2 - 1);             // slowly varying surface roughness
    const threshold = (0.25 + L * 0.75) * (1 + asperity * asp * 2.5) * 0.35;
    if (x > threshold) {
      const e = x;                                      // released energy
      const a = Math.min(2, e * 3) * (rng.next() < 0.1 ? -1 : 1);
      for (let k = 0; k < pulse.length && i + k < n; k++) out[i + k] += pulse[k] * a;
      x *= (1 - release) * (0.8 + rng.next() * 0.4);
    }
  }
  return out;
}

/* ------------------------------------------------------------------ envelopes / control */

export function expDecay(n, sr, t60, start = 0) {
  const out = new Float32Array(n);
  const k = -LN1000 / (Math.max(0.0005, t60) * sr);
  for (let i = start; i < n; i++) out[i] = Math.exp(k * (i - start));
  return out;
}
export function breakpoints(n, sr, points, curve = 0) {
  const out = new Float32Array(n);
  if (!points.length) return out;
  let p = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    while (p < points.length - 2 && t >= points[p + 1][0]) p++;
    const [t0, v0] = points[p]; const [t1, v1] = points[Math.min(p + 1, points.length - 1)];
    let u = t1 > t0 ? clamp01((t - t0) / (t1 - t0)) : 1;
    if (curve) u = curve > 0 ? 1 - Math.pow(1 - u, 1 + curve) : Math.pow(u, 1 - curve);
    out[i] = t < t0 ? v0 : v0 + (v1 - v0) * u;
  }
  return out;
}
export function adsr(n, sr, a, d, s, r, holdSec = null) {
  const out = new Float32Array(n);
  const A = secs(sr, a), D = secs(sr, d), R = secs(sr, r);
  const relStart = holdSec != null ? Math.min(n - 1, secs(sr, holdSec)) : Math.max(0, n - R);
  for (let i = 0; i < n; i++) {
    let v;
    if (i < relStart) v = i < A ? i / A : i < A + D ? 1 - (1 - s) * ((i - A) / D) : s;
    else { const base = relStart < A ? relStart / A : relStart < A + D ? 1 - (1 - s) * ((relStart - A) / D) : s; const u = (i - relStart) / R; v = base * Math.max(0, 1 - u); v *= v; }
    out[i] = v;
  }
  return out;
}
// Smoothed random walk (organic slow modulation). rateHz = new target rate.
export function randomWalk(rng, n, sr, rateHz, depth = 1, smoothHz = 2) {
  const out = new Float32Array(n);
  const step = Math.max(1, Math.round(sr / Math.max(0.1, rateHz)));
  const sm = new OnePole(sr, smoothHz);
  let target = 0;
  for (let i = 0; i < n; i++) { if (i % step === 0) target = clamp(target + rng.gauss() * 0.5, -1, 1); out[i] = sm.process(target) * depth; }
  return out;
}
// Fast/slow envelope pair for a control signal ("gate" for correlated band envelopes).
export function envelopeFollow(buf, sr, attack = 0.005, release = 0.05) {
  const aA = Math.exp(-1 / (attack * sr)), aR = Math.exp(-1 / (release * sr));
  const out = new Float32Array(buf.length); let e = 0;
  for (let i = 0; i < buf.length; i++) { const x = Math.abs(buf[i]); e = x > e ? aA * e + (1 - aA) * x : aR * e + (1 - aR) * x; out[i] = e; }
  return out;
}

/* ------------------------------------------------------------------ buffer ops */

export function mul(buf, env) { const out = new Float32Array(buf.length); const n = Math.min(buf.length, env.length); for (let i = 0; i < n; i++) out[i] = buf[i] * env[i]; return out; }
export function mulInPlace(buf, env) { const n = Math.min(buf.length, env.length); for (let i = 0; i < n; i++) buf[i] *= env[i]; for (let i = n; i < buf.length; i++) buf[i] = 0; return buf; }
export function scale(buf, g) { const out = new Float32Array(buf.length); for (let i = 0; i < buf.length; i++) out[i] = buf[i] * g; return out; }
export function mixInto(dst, src, offset = 0, gain = 1) {
  if (offset < 0) { src = src.subarray(-offset); offset = 0; }
  const n = Math.min(src.length, dst.length - offset);
  for (let i = 0; i < n; i++) dst[i + offset] += src[i] * gain;
  return dst;
}
export function peak(buf) { let p = 0; for (let i = 0; i < buf.length; i++) { const a = Math.abs(buf[i]); if (a > p) p = a; } return p; }
export function rms(buf, from = 0, to = buf.length) { let s = 0; const n = Math.max(1, to - from); for (let i = from; i < to; i++) s += buf[i] * buf[i]; return Math.sqrt(s / n); }
// Normalise IN PLACE. Only for export/normalisation requested by the user – never inside models.
export function normalize(buf, peakDb = -1) { const p = peak(buf); if (p < 1e-9) return buf; const g = dbToGain(peakDb) / p; for (let i = 0; i < buf.length; i++) buf[i] *= g; return buf; }
export function fade(buf, sr, inSec = 0, outSec = 0.005) {
  const a = Math.min(buf.length, secs(sr, inSec)), r = Math.min(buf.length, secs(sr, outSec));
  if (inSec > 0) for (let i = 0; i < a; i++) buf[i] *= i / a;
  for (let i = 0; i < r; i++) buf[buf.length - 1 - i] *= i / r;
  return buf;
}
export function dcBlock(buf, sr, hz = 20) {
  const R = 1 - TAU * hz / sr; let x1 = 0, y1 = 0;
  for (let i = 0; i < buf.length; i++) { const x = buf[i]; const y = x - x1 + R * y1; x1 = x; y1 = y; buf[i] = y; }
  return buf;
}
export function reverse(buf) { const out = new Float32Array(buf.length); for (let i = 0; i < buf.length; i++) out[i] = buf[buf.length - 1 - i]; return out; }
export function trimTail(buf, thresholdDb = -80, keep = 0) {
  const th = dbToGain(thresholdDb) * Math.max(1e-6, peak(buf));
  let end = buf.length - 1; while (end > 0 && Math.abs(buf[end]) < th) end--;
  return buf.subarray(0, Math.min(buf.length, end + 1 + keep));
}
export function sum(sr, seconds, parts) { const out = makeBuf(sr, seconds); for (const p of parts) mixInto(out, p.buf, secs(sr, p.at || 0) - 1, p.gain ?? 1); return out; }

// Windowed-sinc (Lanczos-3) resampling; band-limits when pitching up (ratio > 1).
export function resample(buf, ratio) {
  if (Math.abs(ratio - 1) < 1e-6) return buf;
  const n = Math.max(1, Math.floor(buf.length / ratio));
  const out = new Float32Array(n);
  const A = 3;
  const scaleK = ratio > 1 ? 1 / ratio : 1;   // widen kernel when downsampling the content (pitch up)
  const half = A / scaleK;
  const lanczos = (x) => { if (x === 0) return 1; if (Math.abs(x) >= A) return 0; const px = Math.PI * x; return A * Math.sin(px) * Math.sin(px / A) / (px * px); };
  for (let i = 0; i < n; i++) {
    const p = i * ratio;
    const j0 = Math.max(0, Math.ceil(p - half)), j1 = Math.min(buf.length - 1, Math.floor(p + half));
    let acc = 0, wsum = 0;
    for (let j = j0; j <= j1; j++) { const w = lanczos((j - p) * scaleK); acc += buf[j] * w; wsum += w; }
    out[i] = wsum > 0 ? acc * scaleK / (wsum * scaleK) : 0;
  }
  return out;
}
// Pitch-preserving time stretch (WSOLA): 40 ms Hann frames, half-frame output hop, each
// frame placed where it best continues the previous one (±8 ms search, decimated
// correlation). factor > 1 = longer. Natural for voices, cloth, whooshes, textures.
export function timeStretch(x, factor, sr, { frameMs = 40, searchMs = 8 } = {}) {
  if (!x || x.length < sr * 0.06 || Math.abs(factor - 1) < 0.01) return x;
  const N = Math.max(64, Math.round(sr * frameMs / 1000)), Hs = N >> 1, S = Math.round(sr * searchMs / 1000);
  const outLen = Math.max(1, Math.round(x.length * factor));
  const y = new Float32Array(outLen + N), wsum = new Float32Array(outLen + N);
  const win = new Float32Array(N); for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1));
  const maxStart = Math.max(0, x.length - N - 1);
  let prev = 0;
  for (let op = 0, k = 0; op < outLen; op += Hs, k++) {
    const nominal = Math.min(maxStart, Math.round(op / factor));
    let best = nominal;
    if (k > 0) {
      const ref = Math.min(maxStart, prev + Hs);
      let bestC = -Infinity;
      for (let d = -S; d <= S; d += 2) {
        const p = nominal + d; if (p < 0 || p > maxStart) continue;
        let c = 0; for (let i = 0; i < N; i += 4) c += x[p + i] * x[ref + i];
        if (c > bestC) { bestC = c; best = p; }
      }
    }
    for (let i = 0; i < N && best + i < x.length; i++) { y[op + i] += x[best + i] * win[i]; wsum[op + i] += win[i]; }
    prev = best;
  }
  for (let i = 0; i < outLen; i++) if (wsum[i] > 1e-3) y[i] /= wsum[i];
  return y.subarray(0, outLen);
}
export function resampleVar(buf, n, rateAt) {
  const out = new Float32Array(n); let p = 0;
  for (let i = 0; i < n && p < buf.length - 1; i++) { const j = Math.floor(p), f = p - j; out[i] = buf[j] + (buf[j + 1] - buf[j]) * f; p += rateAt(i); }
  return out;
}

/* ------------------------------------------------------------------ nonlinear / dynamics */

export function saturate(buf, drive = 1, out = buf) {
  const k = 1 + drive * 6, norm = 1 / Math.tanh(k * 0.7);
  for (let i = 0; i < buf.length; i++) out[i] = Math.tanh(buf[i] * k * 0.7) * norm * 0.7;
  return out;
}
export function bitcrush(buf, bits = 8, downsample = 1) {
  const q = Math.pow(2, bits - 1); let hold = 0;
  for (let i = 0; i < buf.length; i++) { if (i % downsample === 0) hold = Math.round(buf[i] * q) / q; buf[i] = hold; }
  return buf;
}
export function compress(buf, sr, { threshold = -12, ratio = 3, attack = 0.005, release = 0.08, makeup = 0 } = {}) {
  const aA = Math.exp(-1 / (attack * sr)), aR = Math.exp(-1 / (release * sr)); let env = 0; const mk = dbToGain(makeup);
  for (let i = 0; i < buf.length; i++) {
    const x = Math.abs(buf[i]); env = x > env ? aA * env + (1 - aA) * x : aR * env + (1 - aR) * x;
    const over = gainToDb(env) - threshold; buf[i] *= (over > 0 ? dbToGain(-over * (1 - 1 / ratio)) : 1) * mk;
  }
  return buf;
}
export function transientShape(buf, sr, amount = 0.5) {
  if (!amount) return buf;
  const fast = Math.exp(-1 / (0.0015 * sr)), slow = Math.exp(-1 / (0.03 * sr)); let ef = 0, es = 0;
  for (let i = 0; i < buf.length; i++) {
    const x = Math.abs(buf[i]); ef = x > ef ? x : fast * ef + (1 - fast) * x; es = slow * es + (1 - slow) * x;
    buf[i] *= 1 + amount * clamp((ef - es) / (es + 1e-4), 0, 3);
  }
  return buf;
}
// Stereo-linked lookahead peak limiter (in place). Pass one channel twice for mono.
export function limitLinked(L, R, sr, ceilingDb = -0.5, lookahead = 0.003, release = 0.06) {
  const ceil = dbToGain(ceilingDb), la = secs(sr, lookahead), aR = Math.exp(-1 / (release * sr)), n = L.length;
  const gain = new Float32Array(n).fill(1);
  for (let i = 0; i < n; i++) {
    const a = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (a > ceil) { const g = ceil / a; for (let k = Math.max(0, i - la); k <= i; k++) if (g < gain[k]) gain[k] = g; }
  }
  let cur = 1;
  for (let i = 0; i < n; i++) { cur = gain[i] < cur ? gain[i] : aR * cur + (1 - aR) * gain[i]; L[i] *= cur; R[i] *= cur; }
  return [L, R];
}
export const limit = (buf, sr, ceilingDb, lookahead, release) => limitLinked(buf, buf, sr, ceilingDb, lookahead, release)[0];

/* ------------------------------------------------------------------ delays / reverb */

export class DelayLine {
  constructor(maxSamples) { this.buf = new Float32Array(maxSamples + 1); this.w = 0; this.size = maxSamples + 1; }
  write(x) { this.buf[this.w] = x; this.w = (this.w + 1) % this.size; }
  read(delay) { const d = clamp(delay, 0, this.size - 2); let p = this.w - d; while (p < 0) p += this.size; const j = Math.floor(p), f = p - j; return this.buf[j % this.size] * (1 - f) + this.buf[(j + 1) % this.size] * f; }
}
export function echo(buf, sr, { time = 0.25, feedback = 0.35, mix = 0.3, damp = 4000 } = {}) {
  const n = buf.length + secs(sr, time * 6), out = new Float32Array(n), dl = new DelayLine(secs(sr, time) + 2), lp = new OnePole(sr, damp), D = secs(sr, time);
  for (let i = 0; i < n; i++) { const x = i < buf.length ? buf[i] : 0; const d = lp.process(dl.read(D)); dl.write(x + d * feedback); out[i] = x * (1 - mix) + d * mix; }
  return out;
}
const FDN_TMP = new Float32Array(8);
// Early reflections from a simple shoebox-ish geometry (distance, room size) + FDN late field.
// Returns [L, R] of the WET signal only (caller mixes dry).
export function reverb(buf, sr, { size = 0.5, decay = 1.0, damping = 0.4, predelay = 0.005, width = 1, erGain = 1, lateGain = 1 } = {}) {
  const tail = secs(sr, Math.min(6, decay * 1.5 + 0.1)), n = buf.length + tail;
  const L = new Float32Array(n), R = new Float32Array(n);
  const base = 0.012 + size * 0.06;
  // 8-line FDN with Householder feedback (a 4-line network sounds metallic on tonal
  // input) and 4 series allpass diffusers so the late field is dense from the start.
  const MS = [29.7, 37.1, 41.1, 43.7, 53.3, 59.9, 67.7, 71.3];
  const sizeK = lerp(0.35, 1.6, size);
  const lens = MS.map(m => secs(sr, m / 1000 * sizeK));
  const lines = lens.map(l => new DelayLine(l + 2)), lps = lens.map(() => new OnePole(sr, lerp(12000, 1500, damping)));
  const g = lens.map(l => Math.pow(10, -3 * l / (sr * Math.max(0.05, decay))));
  const apMs = [4.77, 3.59, 12.73, 9.31].map(m => secs(sr, m / 1000 * lerp(0.6, 1.3, size)));
  const aps = apMs.map(l => ({ dl: new DelayLine(l + 2), len: l }));
  const diffuse = (x) => { for (const ap of aps) { const d = ap.dl.read(ap.len); const v = x + 0.62 * d; ap.dl.write(v); x = d - 0.62 * v; } return x; };
  // geometry-dependent early taps: 8 image-source-like paths scaled by room size
  const room = 3 + size * 12; // metres
  const paths = [[1.2, 0.84, 0], [1.9, 0.5, 1], [2.3, 0.42, 0], [2.6, 0.38, 1], [3.1, 0.32, 0], [3.5, 0.28, 1], [4.4, 0.2, 0], [5.2, 0.16, 1]];
  const erTaps = paths.map(([m, gg, side]) => [m * room / 343 * 0.5, gg / Math.sqrt(m), side]);
  const erDl = new DelayLine(secs(sr, 0.12 + base * 2)), pre = new DelayLine(secs(sr, predelay) + 2), preS = secs(sr, predelay);
  const erS = erTaps.map(([t]) => Math.min(secs(sr, 0.11), secs(sr, t)));
  for (let i = 0; i < n; i++) {
    const x = i < buf.length ? buf[i] : 0;
    pre.write(x); const xin = pre.read(preS); erDl.write(xin);
    let erL = 0, erR = 0;
    for (let k = 0; k < erTaps.length; k++) { const v = erDl.read(erS[k]) * erTaps[k][1]; if (erTaps[k][2]) erR += v; else erL += v; }
    const d = FDN_TMP; let s = 0;
    for (let k = 0; k < 8; k++) { d[k] = lps[k].process(lines[k].read(lens[k])) * g[k]; s += d[k]; }
    s *= 0.25; // Householder: 2/N
    const inj = diffuse(xin * 0.45 + (erL + erR) * 0.2);
    for (let k = 0; k < 8; k++) lines[k].write((k & 1 ? -inj : inj) + d[k] - s);
    const wl = erL * erGain + (d[0] - d[2] + d[4] - d[6]) * 0.5 * lateGain, wr = erR * erGain + (d[1] - d[3] + d[5] - d[7]) * 0.5 * lateGain;
    const mid = (wl + wr) * 0.5, sd = (wl - wr) * 0.5 * width;
    L[i] = mid + sd; R[i] = mid - sd;
  }
  return [L, R];
}

/* ------------------------------------------------------------------ oscillators (sources, never exposed) */

export function oscillator(sr, n, type, freqAt, phase0 = 0) {
  const out = new Float32Array(n); let ph = phase0;
  for (let i = 0; i < n; i++) {
    const f = Math.max(0.1, freqAt(i)), dt = f / sr; let v;
    switch (type) {
      case 'sine': v = Math.sin(TAU * ph); break;
      case 'tri': v = 4 * Math.abs(ph - 0.5) - 1; break;
      case 'square': v = ph < 0.5 ? 1 : -1; v -= polyBlep(ph, dt); v += polyBlep((ph + 0.5) % 1, dt); break;
      case 'saw': v = 2 * ph - 1; v -= polyBlep(ph, dt); break;
      case 'pulse': { const w = 0.12; v = ph < w ? Math.sin(Math.PI * ph / w) : 0; break; }
      default: v = Math.sin(TAU * ph);
    }
    out[i] = v; ph += dt; if (ph >= 1) ph -= 1;
  }
  return out;
}
function polyBlep(t, dt) { if (t < dt) { t /= dt; return t + t - t * t - 1; } if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; } return 0; }

// Glottal-like pulse train with per-cycle jitter, shimmer, optional period-doubling
// (subharmonic regime) and open-quotient shaping. This is a *source*, always filtered.
export function glottalSource(sr, rng, n, { f0At, jitter = 0.02, shimmer = 0.08, subharmonic = 0, openQ = 0.55, breathAt = null }) {
  const out = new Float32Array(n);
  let t = 0, period = sr / Math.max(20, f0At(0)), cycleAmp = 1, alt = 1, i0 = 0;
  const noise = breathAt ? whiteNoise(rng, n) : null;
  for (let i = 0; i < n; i++) {
    if (i >= i0 + period) {
      i0 = i; alt = -alt;
      const f = Math.max(20, f0At(i));
      period = (sr / f) * (1 + rng.gauss() * jitter) * (subharmonic > 0 && alt > 0 ? 1 + subharmonic * 0.35 : 1);
      cycleAmp = (1 + rng.gauss() * shimmer) * (subharmonic > 0 && alt < 0 ? 1 - subharmonic * 0.5 : 1);
    }
    const u = (i - i0) / period;
    // Rosenberg-ish pulse: rising half-cosine, sharp closure; derivative-like (spiky) source
    let v = 0;
    if (u < openQ) { const w = u / openQ; v = 0.5 * (1 - Math.cos(Math.PI * w)); if (w > 0.65) v *= 1 - (w - 0.65) / 0.35 * 0.85; }
    out[i] = (v - 0.25) * cycleAmp;
    if (noise) out[i] += noise[i] * breathAt(i) * 0.5;
  }
  return out;
}

/* ------------------------------------------------------------------ grains (stochastic events) */

// Schedule events by a real process, then render each with its own waveform RNG.
//  process: 'poisson' (exponential waits), 'cluster' (Poisson macro-events, each a burst
//  of 1..clusterSize grains spaced clusterSpacing s), 'regular' (period with jitter ±jitter).
//  density(t) → events/s (grains/s for 'cluster' is macro-event rate × mean cluster size).
//  tail: seconds of buffer after the last possible event, so late grains ring out instead of
//  being cut mid-sound (a click where the cloud's buffer ends).
//  exact: follow a changing rate exactly (below). The synthetic models keep the older scheduling
//  their grain counts and calibration were tuned with; recording clouds use exact.
//  atLeastOne (with exact): a triggered cloud that must sound (a spell's shimmer) that drew no
//  event gets one where its rate puts it — drawn from the rate, never forced to t=0.
export function grainCloud(schedRng, sr, seconds, density, gen, { process = 'poisson', clusterSize = 4, clusterSpacing = [0.01, 0.15], jitter = 0.1, maxEvents = 20000, tail = 0, exact = false, atLeastOne = false } = {}) {
  const n = secs(sr, seconds + tail), out = new Float32Array(n);
  const waveRng = schedRng.fork('wave');
  const meanCluster = process === 'cluster' ? (1 + clusterSize) / 2 : 1;
  let t = 0, i = 0;
  const dens = (tt) => Math.max(0, typeof density === 'function' ? density(tt) : density);
  // A rate that changes over the cloud (a swell, a decay) is followed exactly: Poisson waits are
  // drawn at the cloud's highest rate and each candidate kept with probability rate(t) / max
  // (thinning); a regular process steps to where one event's worth of rate has passed. Drawing
  // each wait at the current rate stalled where the rate starts low: a swell starting at
  // 1 event/s waited ~2 s for its first event, so a 0.9 s shimmer was silent on most seeds.
  let dmax = 0, dmin = Infinity;
  if (exact) for (let k = 0; k <= 64; k++) { const v = dens(seconds * k / 64); if (v > dmax) dmax = v; if (v < dmin) dmin = v; }
  const varying = exact && dmax - dmin > 1e-9 * Math.max(1, dmax);
  // first wait is drawn like any other: no forced event at t=0
  const nextWait = (tt) => {
    if (!varying) {
      const d = dens(tt) / meanCluster;
      if (d <= 1e-6) return 0.02;
      if (process === 'regular') return (1 / d) * (1 + (schedRng.next() * 2 - 1) * jitter);
      return schedRng.expWait(d);
    }
    if (dmax <= 1e-6) return seconds + 1;
    if (process === 'regular') {
      const goal = 1 + (schedRng.next() * 2 - 1) * jitter, dt = 0.002; let ph = 0, w = 0;
      while (ph < goal && tt + w < seconds) { ph += dens(tt + w) / meanCluster * dt; w += dt; }
      return Math.max(dt, w);
    }
    let w = 0;
    for (;;) { w += schedRng.expWait(dmax / meanCluster); if (tt + w >= seconds || schedRng.next() * dmax <= dens(tt + w)) return w; }
  };
  t += nextWait(0);
  while (t < seconds && i < maxEvents) {
    const count = process === 'cluster' ? 1 + schedRng.int(clusterSize) : 1;
    let tt = t;
    for (let k = 0; k < count && tt < seconds; k++) {
      const g = gen(i++, tt, waveRng.fork(i));
      if (g) mixInto(out, g, Math.floor(tt * sr));
      tt += schedRng.logRange(clusterSpacing[0], clusterSpacing[1]);
    }
    t += nextWait(t);
  }
  if (atLeastOne && exact && i === 0 && dmax > 1e-6) {
    let tt = 0; for (let k = 0; k < 1000; k++) { tt = schedRng.next() * seconds; if (schedRng.next() * dmax <= dens(tt)) break; }
    const g = gen(i++, tt, waveRng.fork(i));
    if (g) mixInto(out, g, Math.floor(tt * sr));
  }
  return out;
}

/* ------------------------------------------------------------------ analysis (versioned: v2) */

export const ANALYSIS_VERSION = 2;

export function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -TAU / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ur = re[i + k], ui = im[i + k], vr = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci, vi = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
// Averaged POWER spectrum over the active region, Hann windows (default 21 ms at 48k), 50% hop.
export function powerSpectrum(buf, sr, size = 1024, from = 0, to = buf.length) {
  const bins = new Float32Array(size / 2), hop = size / 2, re = new Float32Array(size), im = new Float32Array(size);
  let frames = 0;
  for (let start = from; start < to; start += hop) {
    for (let i = 0; i < size; i++) { const w = 0.5 - 0.5 * Math.cos(TAU * i / size); const s = start + i; re[i] = (s < to ? buf[s] : 0) * w; im[i] = 0; }
    fft(re, im);
    for (let k = 0; k < size / 2; k++) bins[k] += re[k] * re[k] + im[k] * im[k];
    frames++;
    if (start + size >= to) break;
  }
  for (let k = 0; k < bins.length; k++) bins[k] /= Math.max(1, frames);
  return bins;
}
// Active region: samples above −50 dB re. peak, from first to last crossing.
export function activeRegion(buf, thresholdDb = -50) {
  const th = peak(buf) * dbToGain(thresholdDb);
  let a = 0, b = buf.length - 1;
  while (a < b && Math.abs(buf[a]) < th) a++;
  while (b > a && Math.abs(buf[b]) < th) b--;
  return [a, b + 1];
}
// Onset detection: envelope (1.5 ms) rises > 6 dB above its 20 ms-earlier value, 20 ms refractory.
export function onsets(buf, sr, { refractory = 0.008, riseDb = 6, minDb = -40 } = {}) {
  const env = envelopeFollow(buf, sr, 0.0015, 0.01);
  const pk = peak(buf), minA = pk * dbToGain(minDb), lag = secs(sr, 0.02), ref = secs(sr, refractory), rise = dbToGain(riseDb);
  const out = []; let last = -ref;
  for (let i = lag; i < env.length; i++) if (env[i] > minA && env[i] > env[i - lag] * rise && i - last >= ref) { out.push(i / sr); last = i; }
  return out;
}
// Backward-integrated (Schroeder) energy decay from the peak; returns seconds to drop dB.
export function decayTimes(buf, sr, peakIndex, dbs = [-12, -24, -40]) {
  const n = buf.length, cum = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) cum[i] = cum[i + 1] + buf[i] * buf[i];
  const E0 = cum[peakIndex] || 1e-12, out = {};
  for (const db of dbs) {
    const target = E0 * Math.pow(10, db / 10); let i = peakIndex;
    while (i < n && cum[i] > target) i++;
    out[db] = (i - peakIndex) / sr;
  }
  return out;
}
export function analyze(buf, sr, { band = [100, 16000] } = {}) {
  const n = buf.length, pk = peak(buf), hasNaN = buf.some(v => !Number.isFinite(v));
  const [a0, a1] = activeRegion(buf);
  const activeRms = rms(buf, a0, a1);
  const spec = powerSpectrum(buf, sr, 1024, a0, a1);
  const binHz = sr / 1024;
  let num = 0, den = 0, geo = 0, ari = 0, cnt = 0;
  const bandE = (lo, hi) => { let s = 0; for (let k = 1; k < spec.length; k++) { const f = k * binHz; if (f >= lo && f < hi) s += spec[k]; } return s; };
  for (let k = 1; k < spec.length; k++) {
    const f = k * binHz; if (f < band[0] || f > band[1]) continue;
    num += spec[k] * f; den += spec[k]; geo += Math.log(spec[k] + 1e-20); ari += spec[k]; cnt++;
  }
  const centroid = den > 0 ? num / den : 0;
  const flatness = cnt ? Math.exp(geo / cnt) / (ari / cnt + 1e-20) : 0;
  let spread = 0; for (let k = 1; k < spec.length; k++) { const f = k * binHz; if (f >= band[0] && f <= band[1]) spread += spec[k] * (f - centroid) * (f - centroid); }
  spread = den > 0 ? Math.sqrt(spread / den) : 0;
  let peakI = 0, pv = 0; for (let i = 0; i < n; i++) { const v = Math.abs(buf[i]); if (v > pv) { pv = v; peakI = i; } }
  const dec = decayTimes(buf, sr, peakI);
  const ons = onsets(buf, sr);
  let dc = 0; for (let i = a0; i < a1; i++) dc += buf[i]; dc /= Math.max(1, a1 - a0);
  const low = bandE(20, 250), mid = bandE(250, 2500), high = bandE(2500, 20000), tot = low + mid + high + 1e-20;
  // attack: 10% → peak on the 1.5 ms envelope
  const env = envelopeFollow(buf, sr, 0.0015, 0.01); let att = 0;
  for (let i = 0; i <= peakI; i++) if (env[i] > pv * 0.1) { att = (peakI - i) / sr; break; }
  return {
    version: ANALYSIS_VERSION, duration: n / sr, activeDuration: (a1 - a0) / sr,
    peak: pk, peakDb: gainToDb(pk), rms: activeRms, rmsDb: gainToDb(activeRms), crestDb: gainToDb(pk / (activeRms + 1e-9)),
    centroid, spread, flatness, attack: att, t12: dec[-12], t24: dec[-24], t40: dec[-40],
    onsets: ons.length, onsetTimes: ons, dcDb: gainToDb(Math.abs(dc)),
    low: low / tot, mid: mid / tot, high: high / tot, hasNaN,
  };
}
