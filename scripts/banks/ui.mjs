const ui = name => `kenney/ui/Audio/${name}.ogg`;
const fx = name => `kenney/interface/Audio/${name}.ogg`;

const tick = [[1, 75], [2, 53], [8, 113], [9, 83], [26, 54], [28, 59]].map(([id, startMs]) => ({
  source: ui('switch' + id), startMs,
  pitch: [-1, 1], durationMs: 35, fadeOutMs: 14, lowpassHz: 2600,
}));

// Tune individual mallet takes to the same notes so any voicing stays in key.
function mallets(takes, hz, options) {
  return takes.map(([id, fundamental]) => ({
    source: `fsd/marimba-xylophone/${id}.wav`,
    pitch: 12 * Math.log2(hz / fundamental), durationMs: 320, fadeOutMs: 56, lowpassHz: 1600, fadeInMs: 2, ...options,
  }));
}
const wood = [['1f0aabd0', 608], ['3ec7ee97', 557], ['a3222f41', 396], ['c6a1d90c', 716]];
const bell = [['33eb501f', 1047], ['938869a6', 1402], ['c8184b62', 3133]];
const bellFilters = { highpassHz: 200, lowpassHz: 1450 };

function menu(open) {
  const swishes = [
    [127196, 126, -5], [127197, 43, -7], [427823, 165, -5],
    [352719, 101, -6], [19312, 62, -5], [420670, 85, -7],
  ];
  return [
    swishes.map(([id, startMs, gainDb]) => ({
      source: `fsd50k/whoosh-swoosh-swish/${id}.wav`, startMs, gainDb, pitch: open ? [3, 5] : [-1, 1],
      durationMs: open ? 160 : 135, fadeInMs: 4, fadeOutMs: 58, highpassHz: 250, lowpassHz: 2700,
    })),
    tick.map(layer => ({ ...layer, gainDb: [-10, -6] })),
    mallets(wood, open ? 523 : 330, { atMs: open ? [46, 58] : 0, decayMs: open ? 49 : 28 }),
  ];
}

export default {
  'ui-open': menu(true),
  'ui-close': menu(false),
  'ui-click': [
    tick.map(layer => ({ ...layer, pitch: [-5, -2], lowpassHz: 2200, decayMs: 14 })),
    mallets(wood, 392, { gainDb: [-3, -1], decayMs: 8 }),
  ],
  'ui-toggle': [
    [[10, 115], [11, 85], [17, 103], [20, 160], [22, 95], [23, 149], [25, 179]].map(([id, startMs]) => ({
      source: ui('switch' + id), startMs, pitch: [-6, -3], atMs: [27, 33], durationMs: 68, fadeOutMs: 26, lowpassHz: 2500,
    })),
    tick.map(layer => ({ ...layer, gainDb: [-4, -2] })),
  ],
  'ui-blip': [
    [[2, [-3, -2]], [3, [-2.25, -1.25]], [4, [1, 2]]].map(([id, pitch]) => ({
      source: fx('drop_00' + id), pitch, holdMs: 6, decayMs: 13,
    })),
    [[1, 12], [2, 9], [3, 25], [4, 6], [5, 7]].map(([id, startMs]) => ({
      source: ui('click' + id), startMs, pitch: [-3, -0.5], lowpassHz: 2900, gainDb: [-21, -16],
    })),
  ],
  'ui-confirm': [
    mallets(wood, 523, { holdMs: 24, decayMs: 36 }),
    mallets(bell, 784, { ...bellFilters, startMs: 4, atMs: [76, 94], gainDb: [-4, -2], holdMs: 28, decayMs: 70 }),
    tick.map(layer => ({ ...layer, gainDb: [-19, -15] })),
  ],
  'ui-error': [
    [{ source: fx('error_002'), pitch: [-5.5, -5.2], lowpassHz: 920, durationMs: 90, fadeInMs: 2, fadeOutMs: 24 }],
    [{ source: fx('error_002'), pitch: [-10.5, -10.2], lowpassHz: 750, atMs: [82, 93], durationMs: 125, fadeInMs: 2, fadeOutMs: 38, gainDb: -2 }],
    mallets(wood, 330, { decayMs: 22, gainDb: -6 }),
  ],
  'ui-notification': [
    mallets(bell, 880, { ...bellFilters, startMs: 2, durationMs: 498, fadeOutMs: 90, holdMs: 20, decayMs: [95, 128], fadeInMs: 6 }),
    mallets(wood, 440, { gainDb: [-6, -4], holdMs: 23, decayMs: 54 }),
  ],
};
