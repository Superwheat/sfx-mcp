import fs from 'node:fs';
import { Rng, hash32 } from '../app/dsp/core.js';

export async function loadBanks() {
  const banks = {};
  for (const file of fs.readdirSync(new URL('./banks/', import.meta.url)).sort()) {
    if (!file.endsWith('.mjs')) continue;
    const sounds = (await import('./banks/' + file)).default;
    for (const [name, bank] of Object.entries(sounds)) {
      if (Object.hasOwn(banks, name)) throw new Error('Duplicate sound: ' + name);
      banks[name] = bank;
    }
  }
  return banks;
}

// Each digit selects a take. Rotate by the lower digits only, so every
// combination still occurs once per cycle. Advance on each seed and skip
// ahead one extra place per lap to keep equal-sized pools out of lockstep.
// A bank with `designs` holds several separate arrangements of the same event. Neighbouring
// seeds use different designs, so they differ in what happens and not only in pitch.
// With `oneSet` the designs are different floors, shoes or armour. Nobody changes those between
// two steps, so a whole block of seeds stays on one design and varies the recordings.
export const SET = 1024;
export function layers(bank, seed) {
  if (bank.designs) {
    const n = bank.designs.length;
    if (bank.oneSet) return layers(bank.designs[Math.floor(seed / SET) % n], seed);
    return layers(bank.designs[seed % n], Math.floor(seed / n));
  }
  let index = seed, stride = 1;
  return bank.map((pool, i) => {
    const n = pool.length;
    const digit = index % n;
    const earlier = seed % stride;
    const offset = earlier + (n > 2 ? Math.floor(earlier / n) : 0);
    const layer = { ...pool[(digit + offset) % n] };
    index = Math.floor(index / n);
    stride *= n;
    const rng = new Rng(hash32(seed, i));
    for (const [key, value] of Object.entries(layer)) {
      if (Array.isArray(value)) layer[key] = +rng.range(...value).toFixed(3);
    }
    return layer;
  });
}
