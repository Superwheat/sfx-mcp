import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomInt } from 'node:crypto';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SR } from './corpus.mjs';
import { need } from './library.mjs';
import { SET, layers, loadBanks } from './seeds.mjs';
import { peak, scale } from '../app/dsp/core.js';
import { audition, describe, loudest100ms, matchingReferences, matchingSounds, mono, read, render, search, wav } from './sfx.mjs';

const output = path.resolve(process.env.SFX_OUTPUT_DIR || path.join(os.homedir(), 'SFXStudio', 'renders'));
const banks = await loadBanks();
const levels = JSON.parse(fs.readFileSync(new URL('./banks/levels.json', import.meta.url), 'utf8'));
const names = Object.keys(banks).sort();
const aboutFile = new URL('./banks/about.json', import.meta.url);
const about = fs.existsSync(aboutFile) ? JSON.parse(fs.readFileSync(aboutFile, 'utf8')) : {};
const guide = [
  'Use these tools for sounds by default, instead of writing sounds in code. If the user asks for another tool or method, use that. The user always decides.',
  'First name the object, the action and each step someone would see. Use sfx_generate when a named sound is the same object doing the same thing. A drawer is not a door, and a zipper is not a buckle.',
  'Otherwise use sfx_search and sfx_listen, then sfx_render or sfx_batch. Cut, layer and shape the recordings. Never ship one library file unchanged.',
  'Give events that repeat, such as steps, shots, hits and reloads, 4 to 6 takes. Each needs another recording or arrangement. A new pitch alone is not a new take. Consecutive seeds of a named sound already differ.',
  'Align contacts for one hit within 0-3 ms. Time the steps of a mechanism to its animation. For video, sfx_generate says when a whoosh, riser or impact peaks. Put that moment on the cut. Add travel, debris or room only when appropriate, and render dry if the game adds its own space. Use loopMs for beds.',
  'When replacing game sounds, start at the loudness of the old sound, then check the new one in the mix. Keep the originals. Check a footstep and a shot through the game, not only the files: if the game repeats them as separate echoes, fix its echo.',
  'If several searches find nothing that fits, call sfx_kit and make the missing part in code its way. Do not pass off a weak stand-in. Tell the user what was made in code.',
  'Every render returns a listening checklist. Work through it before moving on.',
].join('\n');
const review = 'Identify the action and material by ear first. Check timing, muffled attacks, stray lead-ins, double hits and unwanted echoes. Gunshots need a sharp crack and a short, heavy body that falls about 20 dB within 200 ms. Slides and scrapes need audible grit. Smooth, even noise sounds synthetic, loose rubble sounds like a crunch, and a long cloth rub sounds like a zipline. A tail must grow out of the decay of its hit. An echo that starts later sounds stitched on. Metal must ring and wood must split, so do not damp them. Breaks need a loud, crisp first crack, and glass turns dull when pitched down. Every layer must be a part of the object. Do not build voices from creature sounds, or horns and engines from other objects. Keep knocks dry and surface texture clear even on soft steps. Judge deep water as splashes only. When revising, compare the attack and tail separately and preserve what worked. Treat inaudible differences as ties. If both fail, rebuild. For taste checks, offer labeled batches and track picks by sound and seed. Leave skipped sounds unrated.';
const nothing = 'No recording matches these. Search matches single words in file names and tags, so try other plain words for the object, its material and its action. If that fails, use recordings that behave the same way, or call sfx_kit to make the missing part in code.';
const show = 'For requested reviews, show old and new side by side. In T3 Code use html_preview then html_render on the comparison path.';
export const server = new McpServer({ name: 'sfx-mcp', version: '1.2.2' }, {
  instructions: guide,
});

function result(data, audio) {
  const content = [{ type: 'text', text: JSON.stringify(data) }];
  if (audio) content.push(audio);
  return { content, structuredContent: data };
}

const source = z.string().min(1).describe('Exact recording ID from sfx_search or a local WAV path. Use absolute paths for your own files.');
const name = z.string().trim().min(1).max(100);
const changes = z.string().max(400).optional().describe('Short audible difference for the listener.');
const ms = z.number().min(0).max(30000);
const list = schema => z.array(schema).min(1).max(8);
const readOnly = { readOnlyHint: true, openWorldHint: false };
const create = { destructiveHint: false, openWorldHint: false };

const catalog = path.join(output, 'references.json');
function references() {
  return fs.existsSync(catalog) ? JSON.parse(fs.readFileSync(catalog, 'utf8')) : [];
}

server.registerTool('sfx_remember', {
  description: 'Remember an explicitly user-approved sound and what worked for future searches. Use a descriptive name with the action and material. Reusing the name updates its reference. Never save your own picks as user approvals.',
  annotations: { openWorldHint: false, idempotentHint: true },
  inputSchema: { name, source, note: z.string().trim().min(1).max(400) },
}, async ref => {
  await need([ref.source]);
  read(ref.source);
  const settings = path.join(path.dirname(ref.source), 'recipe.json');
  if (path.basename(ref.source) === 'sound.wav' && fs.existsSync(settings)) ref.settings = settings;
  const rest = references().filter(r => r.name.toLowerCase() !== ref.name.toLowerCase());
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(catalog, JSON.stringify([ref, ...rest], null, 2) + '\n');
  return result({ reference: ref, catalog });
});

server.registerTool('sfx_search', {
  description: 'Find ready-made sounds for sfx_generate, user-approved references and local ingredients. Use short queries per event, e.g. ["boot","metal clink","splash"]. Check that a ready-made sound is the same object doing the same thing, and check the matched terms of ingredients. minHz/maxHz filter ingredient spectral centroid.',
  annotations: readOnly,
  inputSchema: {
    queries: list(z.string().trim().min(1).max(120)),
    limit: z.number().int().min(1).max(12).default(4),
    offset: z.number().int().nonnegative().optional(),
    maxMs: z.number().positive().optional(),
    minHz: z.number().nonnegative().optional(),
    maxHz: z.number().positive().optional(),
  },
}, ({ queries, ...filters }) => {
  const results = queries.map(query => {
    const generate = matchingSounds(names, about, query);
    return { query, ...generate.length && { generate }, hits: search(query, filters) };
  });
  const missing = results.filter(r => !r.hits.length && !r.generate).map(r => r.query);
  return result({ references: matchingReferences(references(), queries), results, ...missing.length && { missing, next: nothing } });
});

server.registerTool('sfx_listen', {
  description: 'Audition recordings or renders in order as one mono WAV with 250 ms gaps. Measurements cover each entire source.',
  annotations: readOnly,
  inputSchema: {
    sources: list(source), startMs: z.number().nonnegative().default(0),
    lengthMs: z.number().min(10).max(5000).default(1200),
  },
}, async ({ sources, startMs, lengthMs }) => {
  await need(sources);
  const clips = sources.map(id => read(id));
  return result({ clips: clips.map((x, i) => ({ source: sources[i], ...describe(x) })) }, audition(clips, startMs, lengthMs));
});

const layer = z.strictObject({
  source,
  atMs: ms.optional().describe('Placement on the output timeline. Defaults to zero.'),
  startMs: z.number().nonnegative().optional().describe('Source offset. Defaults to detected onset for library recordings, zero for WAV paths.'),
  durationMs: z.number().min(1).max(30000).optional().describe('Maximum length after pitching. Defaults to the remaining recording, capped at 30 s.'),
  gainDb: z.number().min(-60).max(12).optional().describe('Relative to the trimmed and filtered peak. Default 0. Start supporting layers around -9.'),
  pitch: z.number().min(-24).max(24).optional().describe('Semitones by changing playback rate.'),
  pitchTo: z.number().min(-24).max(24).optional().describe('Slide from pitch to this over the layer. For pass-bys, risers and transitions. A few semitones is plenty.'),
  reverse: z.boolean().optional(),
  highpassHz: z.number().min(10).max(12000).optional(),
  lowpassHz: z.number().min(50).max(22000).optional(),
  fadeInMs: ms.optional(), fadeOutMs: ms.optional(),
  holdMs: ms.optional().describe('Delay before exponential damping.'),
  decayMs: ms.min(1).optional().describe('Time to fall by 8.7 dB. Omit for natural decay.'),
  echoTailDb: z.number().min(-60).max(0).optional().describe("Let the layer's decay run on into a soft echo of itself. The hit stays dry. Level where the echo takes over, in dB below the loudest 10 ms. Try -27 for a subtle trail."),
  echoTailMs: z.number().min(100).max(3000).optional().describe('Time for that echo to die away. Default 550. Try 900 for a bigger space.'),
  pan: z.number().min(-1).max(1).optional(),
  panTo: z.number().min(-1).max(1).optional().describe('Move from pan to this over the layer.'),
});

function directory(label) {
  fs.mkdirSync(output, { recursive: true });
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48);
  return fs.mkdtempSync(path.join(output, slug + '-'));
}

function matchedGains(levels) {
  const target = Math.min(0.08, ...levels);
  return levels.map(level => target ? target / level : 1);
}

// Peak-normalize previews so matching levels cannot clip either side.
function playerClip(channels) {
  const original = Math.max(1e-6, ...channels.map(peak));
  const normalized = channels.map(x => scale(x, 1 / original));
  const x = mono(normalized);
  const wave = Array.from({ length: 90 }, (_, i) => {
    const part = x.subarray(i * x.length / 90, (i + 1) * x.length / 90);
    return Math.max(1, Math.round(Math.sqrt(peak(part)) * 14));
  });
  return { audio: wav(normalized, 16).toString('base64'), wave, ms: Math.round(x.length * 1000 / SR), original, level: loudest100ms(x) };
}

function comparison(dir, pairs) {
  const data = pairs.map(({ name, changes = '', previous, current }) => {
    const clips = [previous, current].map(playerClip);
    const gains = matchedGains(clips.map(c => c.level));
    clips.forEach((c, i) => { c.gain = gains[i]; });
    return { name, changes, clips };
  });
  const template = fs.readFileSync(new URL('./compare.html', import.meta.url), 'utf8');
  const file = path.join(dir, 'compare.html');
  fs.writeFileSync(file, template.replace('/*PAIRS*/', () => JSON.stringify(data).replaceAll('<', '\\u003c')));
  return file;
}

const recipeSchema = z.object({
  name, layers: z.array(layer).min(1).max(32),
  peakDb: z.number().min(-48).max(-0.3).default(-3).describe('Stereo peak ceiling in dBFS.'),
  levelDb: z.number().min(-60).max(0).optional().describe('Soft target for the loudest 100 ms RMS. Omit for peak normalization alone.'),
  space: z.strictObject({
    mix: z.number().min(0).max(1), decay: z.number().min(0.05).max(6).optional().describe('Reverb decay in seconds.'),
    size: z.number().min(0).max(1).optional(), damping: z.number().min(0).max(1).optional(),
  }).optional().describe('Omit for a dry mix.'),
  loopMs: z.number().min(1000).max(29000).optional().describe('Make a seamless loop of this length. Let the bed layers run at least 1 s longer. Omit for one-shots.'),
  previous: source.optional().describe('Original recording ID or WAV path for comparison only.'),
  changes,
});

const sourcesOf = recipe => [recipe.previous, ...recipe.layers.map(layer => layer.source)];
function renderTake(recipe, withPage, cache) {
  const channels = render(recipe, cache);
  const x = mono(channels);
  const previous = recipe.previous && read(recipe.previous, withPage);
  const dir = directory(recipe.name);
  const file = path.join(dir, 'sound.wav');
  const settings = path.join(dir, 'recipe.json');
  fs.writeFileSync(file, wav(channels));
  fs.writeFileSync(settings, JSON.stringify(recipe, null, 2) + '\n');
  const data = { name: recipe.name, seed: recipe.seed, previous: recipe.previous, file, settings, analysisMono: describe(x) };
  if (withPage && previous) data.comparison = comparison(dir, [{ ...recipe, previous, current: channels }]);
  return { data, x, previous };
}

server.registerTool('sfx_render', {
  description: 'Arrange recordings into one 48 kHz stereo WAV. Returns an audio preview, analysis and reusable recipe. Set previous to include an optional side-by-side review. For multiple sounds or takes use sfx_batch.',
  annotations: create,
  inputSchema: recipeSchema,
}, async recipe => {
  await need(sourcesOf(recipe));
  const { data, x } = renderTake(recipe, true);
  return result({ ...data, next: data.comparison ? review + ' ' + show : review }, audition([x], 0, 5000));
});

// Only the fixed set of bank recordings can enter this cache. Custom files may change between calls.
const bankAudio = new Map();
server.registerTool('sfx_generate', {
  description: 'Make one named sound or a set in order, e.g. ["sword-draw","sword-swing","sword-clash"]. Count gives consecutive variants per sound, up to 8 files total. Returns one audition reel, separate WAVs and recipes. Omit seed for a fresh set. Reuse it on the same version or render saved recipes across updates.',
  annotations: create,
  inputSchema: {
    // Listed once as plain text, so a bigger library stays cheap to connect to.
    sound: z.union([z.string(), list(z.string())]).describe('One name or a list, from: ' + names.join(', ')),
    seed: z.number().int().nonnegative().optional(),
    count: z.number().int().min(1).max(8).default(1),
  },
  // A fresh set of up to 8 takes never runs over the end of its block of seeds.
}, ({ sound, seed = randomInt(0x400000) * SET + randomInt(SET - 7), count }) => {
  const sounds = Array.isArray(sound) ? sound : [sound];
  const unknown = sounds.filter(name => !Object.hasOwn(banks, name));
  if (unknown.length) {
    throw new Error(unknown.map(name => {
      const near = matchingSounds(names, about, name, 0);
      return 'No sound named ' + name + '. ' + (near.length ? 'Closest: ' + near.join(', ') + '.' : 'Try sfx_search.');
    }).join(' '));
  }
  if (sounds.length * count > 8) throw new Error('Request up to 8 takes total, including variations.');
  const nextSeed = new Map();
  const recipes = sounds.flatMap(name => Array.from({ length: count }, () => {
    const take = nextSeed.get(name) ?? seed;
    if (!Number.isSafeInteger(take)) throw new Error('Seed range exceeds safe integers.');
    nextSeed.set(name, take + 1);
    return { ...recipeSchema.parse({ name, levelDb: levels[name], loopMs: banks[name].loopMs, layers: layers(banks[name], take) }), seed: take };
  }));
  const known = Object.fromEntries(sounds.filter(name => about[name]).map(name => [name, about[name]]));
  return renderBatch(recipes, recipes.length === 1 ? 5000 : 1500, bankAudio, known);
});

server.registerTool('sfx_batch', {
  description: 'Render up to eight sounds or alternatives and audition them yourself in one reel. Each revision plays old then new at matched levels. New sounds play once. Failed takes are skipped and reported. WAVs retain their mix levels.',
  annotations: create,
  inputSchema: { recipes: list(recipeSchema), lengthMs: z.number().min(10).max(5000).default(1200) },
}, ({ recipes, lengthMs }) => renderBatch(recipes, lengthMs));

async function renderBatch(recipes, lengthMs, cache = new Map(), known) {
  await need(recipes.flatMap(sourcesOf));
  const clips = [];
  const results = recipes.map(recipe => {
    try {
      const { data, x, previous } = renderTake(recipe, false, cache);
      if (previous) {
        const pair = [previous, x].map(clip => scale(clip, 1 / Math.max(peak(clip), 1e-6)));
        const gains = matchedGains(pair.map(loudest100ms));
        clips.push(...pair.map((clip, i) => scale(clip, gains[i])));
      } else clips.push(x);
      return data;
    } catch (error) {
      return { name: recipe.name, seed: recipe.seed, error: error.message };
    }
  });
  if (!clips.length) throw new Error(results.map(r => r.name + ': ' + r.error).join('\n'));
  return result({ ...known && { about: known }, results, lengthMs, next: review }, audition(clips, 0, lengthMs));
}

const kit = new URL('./kit.mjs', import.meta.url).href;
server.registerTool('sfx_kit', {
  description: 'How to make a sound in code, with a JavaScript kit and worked examples. For sounds or parts that sfx_search cannot find, and for sounds the user wants synthetic, such as 8-bit.',
  annotations: readOnly,
  inputSchema: {},
}, () => ({ content: [{ type: 'text', text: fs.readFileSync(new URL('./from-code.md', import.meta.url), 'utf8').replaceAll('{kit}', kit) }] }));

server.registerTool('sfx_compare', {
  description: 'Make one standalone HTML review for representative old/new pairs or unresolved choices.',
  annotations: create,
  inputSchema: { pairs: list(z.strictObject({ name, previous: source, current: source, changes })) },
}, async ({ pairs }) => {
  await need(pairs.flatMap(p => [p.previous, p.current]));
  const rows = pairs.map(p => ({ ...p, previous: read(p.previous, true), current: read(p.current, true) }));
  return result({ comparison: comparison(directory('review'), rows), next: show });
});
