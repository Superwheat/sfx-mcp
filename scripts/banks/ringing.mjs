// Real instruments. Measured fundamentals: handbells run chromatically from C6 to B6, hand chimes as noted.
const bells = [
  ['c1', 5, -0.16], ['cs1', 5, -0.03], ['d1', 6, -0.02], ['ds1', 5, -0.08], ['e1', 6, -0.15], ['f1', 6, -0.04],
  ['fs1', 6, -0.06], ['g1', 6, -0.1], ['gs1', 6, -0.07], ['a1', 6, -0.05], ['as1', 10, -0.07], ['b1', 6, -0.03],
];
const chime = (id, pitch, atMs, options) => ({ source: `cc0/hand-chimes/hand_chime_${id}.flac`, startMs: 6, pitch, atMs, ...options });
const celesta = (id, pitch, atMs, options) => ({ source: `cc0/celesta/celesta_hard_${id}.flac`, startMs: 0, pitch, atMs, ...options });
const blade = (id, startMs) => ({ source: `cc0/metal/knife_metal_ring_0${id}.flac`, startMs });

export default {
  'bell-ring': [
    bells.map(([id, startMs, pitch]) => ({ source: `cc0/handbells/handbell_${id}.flac`, startMs, pitch, fadeOutMs: 350 })),
    // The clapper's tap.
    [blade(1, 6), blade(3, 6), blade(4, 5)].map(take => ({
      ...take, pitch: [2, 5], highpassHz: 1200, gainDb: [-16, -12], holdMs: 4, decayMs: 7, durationMs: 45, fadeOutMs: 12,
    })),
  ],
  // C major, climbing C6 E6 G6 and landing on C7 over the full chord. Nothing plays after the landing.
  'quest-complete': [
    [chime('c5', -0.01, 0, { gainDb: -5, holdMs: 120, decayMs: 160 })],
    [chime('e5', -0.04, 85, { gainDb: -4, holdMs: 110, decayMs: 160 })],
    [chime('e5', 2.96, 170, { gainDb: -3, holdMs: 120, decayMs: 190 })],
    [chime('c6', 0.02, 270, { gainDb: 0, durationMs: 1500, fadeOutMs: 700 })],
    [chime('c4', -0.01, 270, { gainDb: -4, durationMs: 1500, fadeOutMs: 800 }), chime('c4', -12.01, 270, { gainDb: -3, durationMs: 1500, fadeOutMs: 800 })],
    [chime('e4', -0.03, 270, { gainDb: -8, durationMs: 1400, fadeOutMs: 800 }), chime('gs4', -1.03, 270, { gainDb: -8, durationMs: 1400, fadeOutMs: 800 })],
    // Bright edge on the landing.
    [
      celesta('c5', -0.24, 268, { gainDb: -9, durationMs: 1100, fadeOutMs: 600 }),
      celesta('e5', -0.41, 268, { gainDb: -11, durationMs: 1100, fadeOutMs: 600 }),
      celesta('gs5', -1.61, 268, { gainDb: -13, durationMs: 1000, fadeOutMs: 600 }),
    ],
  ],
  // Open fifths climbing A5 E6 B6 E7. Neither major nor minor, so it stays a question.
  'secret-found': [
    [chime('a4', -0.01, 0, { gainDb: -3, durationMs: 1500, fadeOutMs: 900 })],
    [chime('e5', -0.04, [92, 98], { gainDb: -3, durationMs: 1400, fadeOutMs: 850 })],
    [chime('as5', 0.97, [186, 194], { gainDb: -3, durationMs: 1300, fadeOutMs: 800 })],
    [celesta('e5', -0.41, [282, 292], { gainDb: -3, durationMs: 1300, fadeOutMs: 700 }), chime('c6', 4.02, [282, 292], { gainDb: -3, durationMs: 1300, fadeOutMs: 800 })],
    [chime('a4', -12.01, 0, { gainDb: -9, durationMs: 1500, fadeOutMs: 900 }), chime('e4', -0.03, 0, { gainDb: -11, durationMs: 1500, fadeOutMs: 900 })],
  ],
  // Blade caught on blade. A hard edge, then one clear ring.
  'sword-parry': [
    [blade(1, 6), blade(3, 6), blade(4, 5)].map(take => ({ ...take, pitch: [-2, 1], gainDb: [-2, 0], holdMs: 90, decayMs: 330, durationMs: 1300, fadeOutMs: 400 })),
    [[3, 36], [2, 6], [6, 0], [4, 0]].map(([id, startMs]) => ({
      source: `oga/breaking/bfh1_metal_hit_0${id}.ogg`, startMs, pitch: [-2, 1], gainDb: [-3, 0], holdMs: 22, decayMs: 26,
    })),
    [blade(4, 5), blade(3, 6), blade(1, 6)].map(take => ({ ...take, pitch: [3, 6], gainDb: [-10, -7], holdMs: 50, decayMs: 160, durationMs: 700, fadeOutMs: 200 })),
  ],
  'fence-hit': [
    [[2, 11], [4, 13], [6, 12], [7, 12]].map(([id, startMs]) => ({
      source: `cc0/metal/metal_fence_hit_0${id}.flac`, startMs, pitch: [-4, -1], holdMs: 120, decayMs: 240, fadeOutMs: 120,
    })),
    [{ source: 'oga/metal-impacts/thud3.wav', startMs: 17.9 }, { source: 'oga/metal-impacts/thud2.wav', startMs: 32 },
      { source: 'fsd50k/thump-thud/344149.wav', startMs: 92, lowpassHz: 700 }]
      .map(take => ({ ...take, atMs: 1, pitch: [-6, -3], gainDb: [-7, -4], holdMs: 26, decayMs: 45, durationMs: 200, fadeOutMs: 30 })),
  ],
};
