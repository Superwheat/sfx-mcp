// Where the recordings are. A full checkout has them in samples/. An installed copy only has library.json,
// which says where each recording sits inside a few large files on a GitHub release. The first sound that
// needs a recording downloads just those bytes and keeps them.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const checkout = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'samples');
export const installed = !fs.existsSync(path.join(checkout, 'designed', 'rising-chord.wav'));
export const SAMPLES_DIR = !installed ? checkout
  : path.resolve(process.env.SFX_SAMPLES_DIR || path.join(os.homedir(), 'SFXStudio', 'samples'));

const LIBRARY = new URL('./library.json', import.meta.url);
export const FIELDS = ['id', 'part', 'at', 'size', 'sha', 'dur', 'peakDb', 'cen', 'onset', 'atk', 'cls', 'tokens', 'family', 'material', 'weight', 'surface', 'action'];
export const hash = bytes => crypto.createHash('sha1').update(bytes).digest('hex').slice(0, 12);

let files;
/** Every recording of the release by id, with what search needs to know about it. */
export function catalog() {
  if (files) return files;
  const { url, rows } = JSON.parse(fs.readFileSync(LIBRARY, 'utf8'));
  files = new Map(rows.map(row => {
    const file = Object.fromEntries(FIELDS.map((key, i) => [key, row[i]]));
    return [file.id, { ...file, url: url + file.part, rel: file.id, full: path.join(SAMPLES_DIR, file.id) }];
  }));
  return files;
}

// A release link redirects to a signed address that works for a while. Ask once per file, not once per recording.
const signed = new Map();
async function address(url, renew) {
  const known = signed.get(url);
  if (known && !renew && Date.now() - known.at < 20 * 60000) return known.link;
  const link = fetch(url, { headers: { range: 'bytes=0-0' } }).then(async reply => {
    await reply.arrayBuffer();
    if (!reply.ok) throw new Error('HTTP ' + reply.status);
    return reply.url;
  });
  signed.set(url, { at: Date.now(), link });
  link.catch(() => signed.delete(url));
  return link;
}

async function download(file) {
  let problem;
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt) await new Promise(done => setTimeout(done, 500 * 3 ** attempt));
    try {
      const reply = await fetch(await address(file.url, attempt > 0), { headers: { range: `bytes=${file.at}-${file.at + file.size - 1}` } });
      if (reply.status !== 206) { await reply.body?.cancel(); throw new Error('HTTP ' + reply.status); }
      const bytes = Buffer.from(await reply.arrayBuffer());
      if (hash(bytes) !== file.sha) throw new Error('damaged download');
      fs.mkdirSync(path.dirname(file.full), { recursive: true });
      // Another agent may be fetching the same recording.
      const part = file.full + '.' + process.pid + '.part';
      fs.writeFileSync(part, bytes);
      fs.renameSync(part, file.full);
      return;
    } catch (error) { problem = error; }
  }
  throw new Error('Could not download the recording ' + file.id + ': ' + (problem.cause?.code ?? problem.message) + '. Check the internet connection and try again.');
}

/** Makes sure these recordings are on disk. Ignores anything that is not a library id. */
export async function need(sources, progress = () => {}) {
  if (!installed) return;
  const queue = [...new Set(sources)].map(id => catalog().get(id)).filter(file => file && !fs.existsSync(file.full));
  const total = queue.length;
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let file; file = queue.shift();) {
      await download(file);
      progress(total - queue.length, total);
    }
  }));
}
