// Offsets skip handling noise and land on the fracture, not the first rustle.
const takes = (clips, params) => clips.map(([source, startMs]) => ({ source, startMs, ...params }));
const shards = [
  ['oga/breaking/bfh1_glass_breaking_03.ogg', 1], ['oga/breaking/bfh1_glass_breaking_04.ogg', 44],
  ['oga/breaking/bfh1_glass_falling_02.ogg', 11], ['oga/breaking/bfh1_glass_falling_03.ogg', 29],
  ['oga/breaking/bfh1_glass_breaking_06.ogg', 230],
];
const splinters = [
  ['fsd50k/wood/403643.wav', 327], ['fsd50k/wood/403644.wav', 182],
  ['fsd50k/wood/403645.wav', 127], ['fsd50k/crack/403642.wav', 193],
];
const rubble = [
  ['oga/breaking/bfh1_rock_falling_03.ogg', 277], ['oga/rpg/stones_02.ogg', 300],
  ['oga/rpg/stones_03.ogg', 92], ['oga/rpg/stones_01.ogg', 22],
];

export default {
  'glass-shatter': [
    takes([
      ['fsd/shatter/85287219.wav', 10], ['fsd/shatter/da983283.wav', 2], ['fsd50k/shatter/267889.wav', 64],
    ], { pitch: [-5.5, -2.5], holdMs: 190, decayMs: 110 }),
    takes(shards, { atMs: [65, 120], pitch: [-3, 0.5], gainDb: [-7, -4] }),
    takes([
      ['oga/breaking/bfh1_hit_06.ogg', 1], ['oga/breaking/bfh1_hit_08.ogg', 11],
      ['fsd/shatter/41a1020e.wav', 26], ['oga/foley-b/sfx100v2_hit_01.ogg', 24],
    ], { pitch: [-4.5, -2.5], gainDb: [-2, 0], holdMs: 48, decayMs: 50, highpassHz: 52 }),
    takes([
      ['oga/foley-a/glass_02.ogg', 6], ['oga/foley-b/sfx100v2_glass_01.ogg', 11],
      ['oga/foley-b/sfx100v2_glass_04.ogg', 17], ['oga/foley-a/glass_03.ogg', 98],
    ], { pitch: [-6, -3.5], gainDb: [-10, -7], holdMs: 15, decayMs: 32 }),
  ],
  'glass-debris': [
    takes(shards, { pitch: [-4, -1] }),
    takes([
      ['oga/breaking/bfh1_glass_breaking_02.ogg', 0], ['oga/breaking/bfh1_glass_falling_04.ogg', 315],
      ['oga/breaking/bfh1_glass_breaking_05.ogg', 1],
    ], { pitch: [-7, -3.5], atMs: [20, 55], gainDb: [-7, -4] }),
    takes([
      ['fsd/shatter/da983283.wav', 161], ['fsd/shatter/85287219.wav', 193], ['fsd50k/shatter/267889.wav', 240],
    ], { pitch: [-7.5, -4], gainDb: [-11, -8], holdMs: 50, decayMs: 92, atMs: [3, 17] }),
  ],
  'wood-break': [
    takes([
      ['oga/wood-hits/wood_impact/crack05.mp3.flac', 574], ['oga/wood-hits/wood_impact/crack01.mp3.flac', 226],
    ], { pitch: [-4, -1.5], holdMs: 145, decayMs: 70 }),
    takes([
      ['oga/breaking/bfh1_wood_hit_01.ogg', 22], ['oga/breaking/bfh1_wood_hit_03.ogg', 4],
      ['oga/rpg/wood_03.ogg', 5], ['oga/rpg/wood_05.ogg', 20],
      ['oga/foley-b/sfx100v2_wood_hit_02.ogg', 8],
    ], { pitch: [-3, -0.5], gainDb: [-2, 0] }),
    takes([
      ...splinters, ['oga/breaking/bfh1_wood_falling_02.ogg', 7], ['fsd50k/wood/403646.wav', 392],
    ], { pitch: [-4, -1], atMs: [5, 24], gainDb: [-4, -1] }),
  ],
  'twig-snap': [
    takes(splinters, { pitch: [-4.5, -1.5], holdMs: 54, decayMs: 58 }),
    takes([
      ['oga/foley-b/sfx100v2_wood_04.ogg', 18], ['oga/rpg/wood_02.ogg', 2],
      ['oga/breaking/bfh1_wood_breaking_02.ogg', 32], ['oga/breaking/bfh1_wood_breaking_04.ogg', 108],
    ], { pitch: [-4, -1], gainDb: [-6, -3] }),
  ],
  'rock-break': [
    takes([
      ['oga/breaking/bfh1_rock_breaking_01.ogg', 12], ['oga/rpg/item_stone_01.ogg', 262],
      ['oga/breaking/bfh1_rock_falling_02.ogg', 5], ['oga/foley-b/sfx100v2_stones_01.ogg', 20],
    ], { pitch: [-5.5, -3.5] }),
    takes([
      ['oga/breaking/bfh1_hit_06.ogg', 0], ['oga/breaking/bfh1_wood_hit_03.ogg', 4],
    ], { pitch: [-4, -2], gainDb: [-4, -1] }),
    takes(rubble, { pitch: [-6, -3], atMs: [5, 23], gainDb: [-3, 0] }),
    takes([
      ['oga/crunch/impcrunch/impactcrunch03.mp3.flac', 187], ['oga/crunch/impcrunch/impactcrunch02.mp3.flac', 181],
      ['oga/crunch/impcrunch/impactcrunch01.mp3.flac', 316],
    ], { pitch: [-6, -3], holdMs: 90, decayMs: 65, gainDb: [-6, -3] }),
  ],
  'rock-debris': [
    takes([...rubble, ['oga/breaking/bfh1_rock_breaking_03.ogg', 0]], { pitch: [-4, -1] }),
    takes([
      ['oga/foley-b/sfx100v2_stones_01.ogg', 20], ['oga/foley-b/sfx100v2_stones_02.ogg', 22],
      ['oga/breaking/bfh1_rock_falling_08.ogg', 1], ['oga/rpg/stones_04.ogg', 20],
    ], { pitch: [-4, -2], gainDb: [-3, 0] }),
    takes([
      ['oga/breaking/bfh1_rock_falling_02.ogg', 3], ['oga/breaking/bfh1_rock_falling_07.ogg', 39],
      ['oga/foley-b/sfx100v2_stones_03.ogg', 2], ['oga/breaking/bfh1_rock_falling_09.ogg', 5],
    ], { pitch: [-4, -1], atMs: [25, 80], gainDb: [-7, -4] }),
  ],
};
