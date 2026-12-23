// SFX Studio – recordings corpus: tagging and lookup (shared by browser and Node).
// Real recordings are the core of realistic sounds; the designer asks this module
// for the best-matching class of takes and picks takes round-robin.

import { Rng } from '../dsp/core.js';

let CORPUS = { files: [], classes: {} };
let BY_ID = new Map(), CLASS_CACHE = new Map();
export function setCorpus(index) {
  CORPUS = index && index.files ? index : { files: [], classes: {} };
  BY_ID = new Map(CORPUS.files.map(f => [f.id, f]));
  CLASS_CACHE = new Map();
}
export function corpus() { return CORPUS; }
export function hasCorpus() { return CORPUS.files.length > 0; }

// ---------------------------------------------------------------- tagging from names

const SURFACES = ['carpet', 'concrete', 'grass', 'snow', 'wood', 'gravel', 'dirt', 'sand', 'metal', 'tile', 'water', 'mud', 'leaves', 'stone'];
const MATERIAL_WORDS = {
  wood: ['wood', 'wooden', 'plank', 'crate', 'chop', 'log', 'box'],
  metal: ['metal', 'steel', 'iron', 'plate', 'pot', 'pan', 'anvil', 'sword', 'armor', 'armour', 'knife', 'blade'],
  aluminium: ['tin', 'can', 'aluminium', 'aluminum'],
  brass: ['bell', 'brass', 'gong', 'coin', 'coins'],
  glass: ['glass', 'bottle', 'window', 'jar'],
  stone: ['mining', 'rock', 'stone', 'brick', 'pickaxe'],
  flesh: ['punch', 'slap', 'body', 'flesh', 'fist'],
  cloth: ['cloth', 'soft', 'fabric', 'bag', 'pillow'],
  leather: ['leather', 'belt'],
  paper: ['book', 'paper', 'page'],
  plastic: ['plastic', 'generic'],
  ceramic: ['ceramic', 'porcelain', 'plateceramic'],
};
// Family keywords. A file's family is the best-scoring one: words in the file name count
// 2, folder words 1, explicit pack tags (samples/**/tags.json) 3. Ties go to the earlier
// family, so specific families come before the catch-all "impact".
const FAMILY_WORDS = [
  ['footstep', ['footstep', 'footsteps', 'step', 'steps', 'walk', 'walking', 'run', 'running', 'shoes', 'stumble']],
  ['gunshot', ['gunshot', 'gun', 'pistol', 'rifle', 'shotgun', 'revolver', 'smg', 'submachine', 'handgun', 'firearm', 'firearms', 'shot', 'gunfire', 'gunshots', 'shooting', 'weapon']],
  ['explosion', ['explosion', 'explosions', 'explode', 'bang', 'cannon', 'fw', 'firework', 'fireworks', 'blast', 'boom', 'earthquake', 'detonation', 'kaboom']],
  ['shatter', ['shatter', 'smash', 'breaking', 'break', 'shattering', 'smashing', 'breakage']],
  ['magic', ['spell', 'magic', 'heal', 'portal', 'enchant']],
  ['fire', ['fire', 'fireplace', 'flame', 'flames', 'burn', 'burning', 'campfire', 'torch', 'bonfire', 'lighter', 'match']],
  ['water', ['water', 'splash', 'bubble', 'bubbles', 'drip', 'drips', 'drink', 'pour', 'slime', 'boiling', 'boil', 'flowing', 'rain', 'river', 'wave', 'waves', 'underwater', 'liquid', 'tap', 'kettle', 'spray', 'plop', 'basement', 'gulp', 'toilet', 'splatter', 'dribble', 'trickle', 'ocean', 'surf', 'sea', 'sink', 'bathtub', 'flush', 'faucet', 'gurgling', 'gurgle', 'fill', 'raindrop', 'raindrops', 'wet', 'puddle', 'lake', 'brook']],
  ['wind', ['wind', 'air', 'storm', 'gust', 'breeze', 'thunder', 'thunderstorm', 'windy', 'gale']],
  ['electric', ['spark', 'electric', 'electricity', 'tesla', 'zap', 'laser', 'phaser', 'force', 'forcefield', 'electrical', 'arc', 'static']],
  ['creature', ['creature', 'monster', 'roar', 'growl', 'grunt', 'alien', 'barking', 'bark', 'howl', 'hurt', 'moan', 'ghost', 'zombie', 'bird', 'birds', 'crow', 'caw', 'bug', 'burp', 'cough', 'cute', 'eat', 'snore', 'scream', 'troll', 'breath', 'voice', 'laugh', 'gasp', 'yawn', 'sniff', 'burble', 'dog', 'cat', 'meow', 'purr', 'growling', 'gull', 'seagull', 'chicken', 'rooster', 'fowl', 'frog', 'insect', 'livestock', 'animal', 'animals', 'horse', 'cow', 'pig', 'sheep', 'goat', 'duck', 'goose', 'owl', 'wolf', 'lion', 'bear', 'screaming', 'shout', 'yell', 'laughter', 'giggle', 'crying', 'sobbing', 'sigh', 'sneeze', 'burping', 'breathing', 'whispering', 'whisper', 'chewing', 'snoring', 'chirp', 'tweet', 'squawk', 'hoot']],
  ['ambience', ['ambient', 'ambience', 'amb', 'outdoor', 'highway', 'construction', 'dungeon', 'park', 'city', 'crickets', 'cricketsounds', 'cicada', 'cicadas', 'cicadasounds', 'night', 'crowd', 'chatter', 'traffic', 'roadway', 'subway', 'metro', 'street', 'market', 'restaurant', 'cafe', 'office', 'soundscape', 'atmosphere']],
  ['pickup', ['coin', 'coins', 'gem', 'pickup', 'powerup', 'chips', 'chip', 'money']],
  ['whoosh', ['draw', 'slice', 'swing', 'whoosh', 'swish', 'swoosh', 'blade', 'whooshes']],
  ['mechanical', ['door', 'creak', 'latch', 'lock', 'key', 'keys', 'click', 'switch', 'lever', 'hinge', 'gear', 'ratchet', 'machine', 'motor', 'pump', 'saw', 'engine', 'chain', 'microwave', 'camera', 'typing', 'keypress', 'keyboard', 'alarm', 'rolling', 'clock', 'phone', 'mechanical', 'technology', 'vinyl', 'spin', 'spring', 'tools', 'idling', 'vehicle', 'car', 'truck', 'bus', 'train', 'rail', 'aircraft', 'airplane', 'plane', 'helicopter', 'motorcycle', 'drill', 'sawing', 'hammer', 'printer', 'typewriter', 'fan', 'mechanisms', 'pawl', 'doorbell', 'sliding', 'cupboard', 'drawer', 'telephone', 'ringtone', 'siren', 'bicycle', 'skateboard', 'horn', 'honking', 'elevator', 'washing', 'vacuum', 'blender']],
  ['cloth', ['cloth', 'belt', 'book', 'paper', 'page', 'leather', 'handle', 'fabric', 'zip', 'zipper', 'velcro', 'card', 'cards', 'rustle', 'tape', 'stationery', 'crumples', 'crumple', 'pageturn', 'tissue', 'pencil', 'plastic', 'crinkle', 'blanket', 'bag', 'crumpling', 'crinkling', 'tearing', 'packing', 'scissors', 'writing', 'rustling', 'clothing', 'clothes', 'jacket']],
  ['impact', ['impact', 'hit', 'punch', 'knock', 'thud', 'drop', 'slam', 'chop', 'pot', 'clang', 'mining', 'place', 'falling', 'dishes', 'gong', 'bell', 'dice', 'die', 'clamour', 'slap', 'djembe', 'scrape', 'fruit', 'item', 'metal', 'stone', 'stones', 'rock', 'kitchen', 'thump', 'clink', 'chink', 'cutlery', 'silverware', 'crushing', 'rattle', 'squeak', 'wood', 'bang', 'knocking', 'slamming', 'impacts']],
];
// UI words only count inside UI packs (a door "close" is not a UI "close")
const UI_WORDS = ['ui', 'interface', 'click', 'back', 'close', 'open', 'confirmation', 'error', 'glitch', 'maximize', 'minimize', 'rollover', 'switch', 'toggle', 'select', 'scroll', 'tick', 'bong', 'pluck', 'question', 'mouseclick', 'mouserelease', 'bleep', 'drop', 'glass', 'scratch'];
const SURFACE_ALIAS = { hard: 'concrete', heel: 'concrete', grassy: 'grass', gassy: 'grass', stone: 'stone' };
export function tokens(name) {
  return String(name).replace(/\.[^.]+$/, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_\-\/\\.,&()'\s]+/g, ' ').replace(/\d+/g, ' ').toLowerCase().split(/\s+/).filter(Boolean);
}
export function tagsFromName(id, extra = '') {
  const parts = String(id).split('/');
  const fileT = tokens(parts[parts.length - 1]), dirT = tokens(parts.slice(0, -1).join(' ')), extraT = tokens(extra);
  const t = [...new Set([...dirT, ...fileT, ...extraT])];
  const text = ' ' + t.join(' ') + ' ';
  const has = (w) => text.includes(' ' + w + ' ');
  const lowerId = String(id).toLowerCase();
  const style = /kenney\/(scifi|digital)\/|owlish\/scifi\//.test(lowerId) || extraT.includes('scifi') ? 'scifi' : /kenney\/(interface|ui)\/|owlish\/ui\//.test(lowerId) || extraT.includes('ui') ? 'ui' : null;
  let family = null, best = 0;
  for (const [f, ws] of FAMILY_WORDS) {
    let s = 0;
    for (const w of ws) { if (fileT.includes(w)) s += 2; if (dirT.includes(w)) s += 1; if (extraT.includes(w)) s += 3; }
    if (s > best) { best = s; family = f; }
  }
  if (style === 'ui') { let s = 5; for (const w of UI_WORDS) if (fileT.includes(w)) s += 2; if (s >= best) family = 'ui'; }
  let surface = null;
  if (family === 'footstep') { surface = SURFACES.find(s => has(s)) || null; if (!surface) for (const [a, s] of Object.entries(SURFACE_ALIAS)) if (has(a)) { surface = s; break; } }
  let material = null;
  for (const [m, ws] of Object.entries(MATERIAL_WORDS)) if (ws.some(w => has(w))) { material = m; break; }
  if (!family && material) family = 'impact';
  const weight = has('heavy') || has('big') ? 'heavy' : has('light') || has('small') ? 'light' : has('medium') ? 'medium' : null;
  const action = has('open') ? 'open' : has('close') ? 'close' : has('creak') ? 'creak' : has('latch') ? 'latch' : has('click') ? 'click' : has('draw') ? 'draw' : has('slice') ? 'slice' : has('flip') ? 'flip' : has('place') ? 'place' : has('drop') ? 'drop' : has('chop') ? 'chop' : has('handle') ? 'handle' : has('breaking') ? 'break' : has('falling') ? 'fall' : has('loop') ? 'loop' : null;
  return { tokens: t, family, surface, material, weight, action, style };
}

// ---------------------------------------------------------------- lookup

// Score every class against a query {family, material, surface, weight, action, words[]}
// and return classes best-first: [{cls, score, files:[file…], normDb}].
export function findClasses(q = {}) {
  const out = [];
  for (const c of Object.values(CORPUS.classes)) {
    const files = c.files.map(id => BY_ID.get(id)).filter(Boolean);
    if (!files.length) continue;
    const f = files[0];
    if (f.style && !(q.styles || []).includes(f.style)) continue; // sci-fi / UI packs only when asked for
    let s = 0;
    if (q.family) s += f.family === q.family ? 4 : (q.family === 'shatter' && f.material === 'glass') ? 2 : -3;
    if (q.material) s += f.material === q.material ? 3 : (MATERIAL_NEAR[q.material] || []).includes(f.material) ? 1.2 : f.material ? -1.5 : 0;
    if (q.surface) s += f.surface === q.surface ? 4 : f.surface ? -1 : -0.5;
    if (q.weight) s += f.weight === q.weight ? 1.2 : f.weight ? (WEIGHT_DIST[q.weight + f.weight] ?? -0.4) : 0;
    if (q.action) s += f.action === q.action ? 2.5 : f.action ? -1 : 0;
    if (q.words) for (const w of q.words) if (f.tokens.includes(w)) s += 0.6;
    if (q.exclude && q.exclude.includes(c.cls)) s -= 100;
    // Kenney's impactMetal_* are pure 0.1 s pings, heard as glass: not a metal hit
    if (q.material === 'metal' && GLASSY_METAL.test(c.cls)) s -= 6;
    out.push({ cls: c.cls, score: s, files, normDb: c.normDb });
  }
  return out.sort((a, b) => b.score - a.score);
}
const GLASSY_METAL = /kenney\/impact\/impactMetal_|kenney\/scifi\/Audio\/impactMetal/;
const MATERIAL_NEAR = { concrete: ['stone'], stone: ['concrete'], aluminium: ['metal'], metal: ['aluminium', 'brass'], brass: ['metal'], ceramic: ['glass'], glass: ['ceramic'], plastic: ['wood'], leather: ['cloth'], cloth: ['leather'], cardboard: ['wood', 'paper'], bone: ['wood'], dirt: ['cloth'], rubber: ['cloth'], ice: ['glass'] };
const WEIGHT_DIST = { heavymedium: 0.4, mediumheavy: 0.4, lightmedium: 0.4, mediumlight: 0.4, heavylight: -0.6, lightheavy: -0.6 };

// Best class for a query, only if it is a genuine match (score threshold).
export function bestClass(q, minScore = 3) { const r = findClasses(q); return r.length && r[0].score >= minScore ? r[0] : null; }

// Deterministic round-robin take choice for a class (variant k gets a different take).
export function pickTake(cls, seed = 1, k = 0) {
  // very quiet takes (dataset clips recorded far off) would need +30 dB and bring up their noise
  const usable = cls.files.length > 1 ? cls.files.filter(f => (f.peakDb ?? 0) > -36) : cls.files;
  const files = usable.length ? usable : cls.files;
  const start = new Rng(seed).int(files.length);
  return files[(start + k) % files.length];
}

// Class and file lookups by name / id.
export function getClass(name) {
  if (CLASS_CACHE.has(name)) return CLASS_CACHE.get(name);
  const c = CORPUS.classes[name];
  const out = c ? { cls: c.cls, files: c.files.map(id => fileById(id)).filter(Boolean), normDb: c.normDb } : null;
  CLASS_CACHE.set(name, out);
  return out;
}
export function fileById(id) { return BY_ID.get(id) || null; }

// The first event of a take from `start`: { len (s), cut } — up to where a new event begins
// (cut: true; the 25 ms envelope climbs 6 dB over its running minimum after the main peak: a
// bounce, a rattle, a second strike) or until it has decayed 45 dB below that peak / the take
// ends (cut: false: a complete hit, however short). A knock is one event.
export function firstEvent(file, start = 0) {
  const e = firstEventEnv(file, start);
  // a later attack inside it (5 ms attack times from the index) ends it: a fast double knock
  // (only where the 25 ms level really climbs again, 3 dB over the block before: the beating of a
  // decaying ring makes 5 ms attacks too, and the ring is part of the hit)
  const env = file?.env || [], blk = CORPUS.envBlock || 0.025;
  const climbs = (t) => { const i = Math.floor(t / blk), before = env[i - 1] ?? -200; return (env[i] ?? -200) >= before + 3 || (env[i + 1] ?? -200) >= before + 3; };
  const next = (file?.atk || []).find(t => t > start + 0.02 && t < start + e.len && climbs(t));
  return next != null ? { len: Math.max(0.02, next - start - 0.012), cut: true } : e;
}
function firstEventEnv(file, start = 0) {
  const env = file && file.env, blk = CORPUS.envBlock || 0.025;
  if (!env || !env.length) return { len: Math.max(0.02, (file?.dur || 0.3) - start), cut: false };
  const i0 = Math.max(0, Math.floor(start / blk));
  let pk = i0; for (let i = i0; i < Math.min(env.length, i0 + 6); i++) if (env[i] > env[pk]) pk = i;
  let mn = env[pk];
  for (let i = pk + 1; i < env.length; i++) {
    if (env[i] < env[pk] - 45) return { len: Math.max(0.02, (i + 1) * blk - start), cut: false };
    if (env[i] >= mn + 6 && env[i] > env[pk] - 35) return { len: Math.max(0.02, (i - 1) * blk - start), cut: true };   // envelope is whole dB; end a block before the climb
    if (env[i] < mn) mn = env[i];
  }
  return { len: Math.max(0.02, (file.dur || env.length * blk) - start), cut: false };
}
export const eventLength = (file, start = 0) => firstEvent(file, start).len;
// Where a take's main hit starts (s): its loudest 25 ms block, walked back while the level
// stays within 20 dB of it, minus 5 ms. A quiet click or handling noise before the hit (a
// gun's mechanism, a hand picking the object up) is left out.
export function hitStart(file) {
  const env = file && file.env, blk = CORPUS.envBlock || 0.025;
  if (!env || !env.length) return file?.onset || 0;
  let pk = 0; for (let i = 1; i < env.length; i++) if (env[i] > env[pk]) pk = i;
  let i = pk; while (i > 0 && env[i - 1] > env[pk] - 20) i--;
  return Math.max(file.onset || 0, i * blk - 0.005);
}
// Peak (dBFS) of the segment [start, start+length) of a take (length 0 = to the end),
// from the block-peak envelope in the index. Used to calibrate exactly what is played.
export function segPeakDb(file, start = 0, length = 0) {
  if (!file) return 0;
  const env = file.env, blk = CORPUS.envBlock || 0.025;
  if (!env || !env.length) return file.peakDb ?? 0;
  const a = Math.max(0, Math.floor(start / blk)), b = length > 0 ? Math.min(env.length, Math.ceil((start + length) / blk)) : env.length;
  let m = -120; for (let i = a; i < Math.max(a + 1, b); i++) if (env[i] > m) m = env[i];
  return m;
}

// Near-miss classes for layering / alternates (same family, different class).
export function alternates(cls, q, n = 3) { return findClasses(q).filter(c => c.cls !== cls.cls && c.score > 0).slice(0, n); }
