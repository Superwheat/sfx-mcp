const rpg = name => `kenney/rpg/${name}.ogg`;
const money = id => `oga/home-foley/Money/Money_${id}.wav`;
const coin = id => `fsd50k/coin-dropping/${id}.wav`;
const mallet = id => `fsd/marimba-xylophone/${id}.wav`;

const leather = [
  { source: rpg('handleSmallLeather'), startMs: 92, pitch: [-2, 1], highpassHz: 90 },
  { source: rpg('handleSmallLeather2'), startMs: 103, pitch: [-2, 1], highpassHz: 90 },
  { source: rpg('dropLeather'), startMs: 60, pitch: [1, 3], highpassHz: 235 },
];

// The glockenspiel at MIDI 97 exceeds the two-octave pitch range for the opening C (72).
const chime = (note, atMs, gainDb, decayMs) => [
  { source: mallet('33eb501f'), startMs: 1.75, pitch: note - 84, gainDb: gainDb - 3 },
  { source: mallet('938869a6'), startMs: 1, fadeInMs: 1.8, pitch: note - 89.07, gainDb },
  note === 72
    ? { source: mallet('f1a847da'), pitch: note - 95.04, gainDb: gainDb - 4 }
    : { source: 'fsd50k/glockenspiel/396286.wav', pitch: note - 97, gainDb: gainDb - 4.5, lowpassHz: 3400 },
].map(layer => ({ atMs, decayMs, highpassHz: 320, lowpassHz: 4700, ...layer }));

export default {
  'coin-pickup': [
    [['07', 4], ['09', 0], ['13', 0], ['14', 0], ['11', 242]].map(([id, startMs]) => ({
      source: money(id), startMs, pitch: [-5, -2], lowpassHz: 7300, holdMs: 120, decayMs: 44, gainDb: -3,
    })),
    [['handleCoins', 142], ['handleCoins2', 63]].map(([id, startMs]) => ({
      source: rpg(id), startMs, atMs: [12, 23], gainDb: -5, holdMs: 94, decayMs: 37, pitch: [-4, -1],
    })),
    chime(79, 0, -3, 33), chime(86, [74, 88], -4, 110),
  ],
  'coin-pouch': [
    ['09', '13', '14', '15', '17'].map(id => ({
      source: money(id), atMs: [36, 70], pitch: [-6, -3], gainDb: -2, lowpassHz: 9000, holdMs: 160, decayMs: 58,
    })),
    leather.map(take => ({ ...take, pitch: [-5, -3], lowpassHz: 1900, fadeInMs: 16, gainDb: -1, holdMs: 105, decayMs: 58 })),
    [1, 2, 3, 4].map(n => ({
      source: `oga/rpg/item_coins_0${n}.ogg`, atMs: [36, 45], pitch: [-2, 1], gainDb: [-8, -5], holdMs: 200, decayMs: 65,
    })),
  ],
  'inventory-stow': [
    leather,
    [['beltHandle1', 110], ['beltHandle2', 274], ['metalLatch', 39]].map(([id, startMs]) => ({
      source: rpg(id), startMs, atMs: 53, pitch: [-4, -2], gainDb: [-6, -4],
    })),
    [['bookClose', 73], ['bookPlace1', 65], ['bookPlace3', 37]].map(([id, startMs]) => ({
      source: rpg(id), startMs, atMs: 53, pitch: [-3, -1], lowpassHz: 2300, gainDb: -5,
    })),
  ],
  'gem-pickup': [
    chime(88, 0, 0, 38), chime(95, [54, 68], -2, 97),
    [
      { source: 'oga/foley-b/sfx100v2_glass_01.ogg', startMs: 11, pitch: -0.78, gainDb: -12 },
      { source: 'oga/foley-b/sfx100v2_glass_04.ogg', startMs: 18, pitch: -6.5, gainDb: -12 },
    ],
  ],
  'treasure-reward': [
    [[213982, 47], [213985, 38]].map(([id, startMs]) => ({
      source: coin(id), startMs, pitch: [-6, -3], gainDb: -3, lowpassHz: 5500, holdMs: 140, decayMs: 58,
    })),
    [[rpg('handleCoins'), 146], [money('11'), 213], [money('03'), 86]].map(([source, startMs]) => ({
      source, startMs, atMs: 76, pitch: [-2, 1], gainDb: -6, lowpassHz: 5500, holdMs: 127, decayMs: 52,
    })),
    chime(72, 0, -6, 190), chime(79, 21, -4, 210), chime(88, 54, -7, 206), chime(91, 207, -4, 182),
  ],
  'level-up': [
    // The swell resolves at 190 ms. Land the drum on that beat.
    [{ source: 'designed/rising-chord.wav', startMs: 0, pitch: [-1, 0.5] }],
    [
      { source: 'fsd/bass-drum/5456ed4e.wav', pitch: [-3, 0], atMs: 189, gainDb: -6 },
      { source: 'fsd50k/bass-drum/16788.wav', pitch: [-3, 0], atMs: 189, gainDb: -6, lowpassHz: 580 },
    ],
    [127196, 127197, 427823].map(id => ({
      source: `fsd50k/whoosh-swoosh-swish/${id}.wav`, pitch: [-5, 0], gainDb: -7, atMs: 10,
      highpassHz: 270, fadeInMs: 9, decayMs: 195,
    })),
    [1, 2, 3].map(id => ({
      source: `oga/foley-b/sfx100v2_metal_0${id}.ogg`, pitch: [-4, -2], fadeInMs: 13,
      atMs: 167, decayMs: 114, gainDb: -14, highpassHz: 700,
    })),
  ],
};
