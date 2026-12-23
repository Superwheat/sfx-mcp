const water = (take, startMs, pitch) => ({ source: `oga/water/${take}.ogg`, startMs, pitch });
const splash = (id, startMs, pitch) => ({ source: `fsd50k/splash-splatter/${id}.wav`, startMs, pitch });
const bubble = { source: 'fsd50k/drip/261433.wav', startMs: 42, holdMs: 90, decayMs: 40 };

export default {
  'water-drip': [
    [
      water('splash_09', 9, [-0.5, 2]),
      water('splash_10', 22, [-0.5, 2]),
      { source: 'fsd50k/raindrop/47388.wav', pitch: [-1, 1], gainDb: -5 },
      { source: 'fsd/raindrop/5d2b5ba3.wav', startMs: 122, durationMs: 225, pitch: [-1, 1] },
    ],
    ['06cceadb', '06f30dec', '551f1d29'].map(id => ({
      source: `fsd/raindrop/${id}.wav`, pitch: [0, 3], gainDb: [-15, -11], durationMs: 200,
    })),
  ],
  'water-plop': [
    [
      { source: 'fsd/raindrop/95f92a43.wav', startMs: 73, durationMs: 320, pitch: [-3, -1] },
      { ...water('bubble_02', 50, [-2, 0]), holdMs: 45, decayMs: 60 },
      { ...water('bubble_01', 168, [-4, -2]), holdMs: 70, decayMs: 32 },
    ],
    // Keep just the spray after each recording's initial hit.
    [splash(364700, 125, [-3, 0]), water('splash_02', 75, [0, 2]), water('splash_12', 88, [-1, 2])]
      .map(take => ({ ...take, gainDb: [-13, -10], fadeInMs: 4, holdMs: 140, decayMs: 60 })),
  ],
  'water-bubbles': [
    [water('bubble_01', 52, [-2, 3]), water('bubble_01', 168, [-3, 1])],
    [water('bubble_02', 48, [0, 4]), { ...bubble, pitch: [1, 4] }]
      .map(take => ({ ...take, atMs: [110, 200], gainDb: [-6, -3] })),
  ],
  'water-splash': [
    [
      water('splash_02', 30, [-5, -2]),
      { ...water('splash_11', 49, [-3, -1]), holdMs: 310, decayMs: 155 },
      { ...water('splash_05', 150, [-4, -2]), gainDb: -3, holdMs: 275, decayMs: 110 },
      { ...water('splash_14', 11, [-5, -3]), gainDb: -1 },
      { ...splash(364700, 129, [-5, -2]), fadeInMs: 6 },
    ],
    [splash(151280, 222), splash(151281, 193), splash(151283, 166), splash(151289, 125)]
      .map(take => ({ ...take, pitch: [-5, -2], gainDb: [-2, 0], fadeInMs: 6, holdMs: 365, decayMs: 95 })),
    // Let the displaced water supply the weight without adding a solid hit.
    [splash(151282, 168), splash(151286, 430), { source: 'fsd50k/pour/151287.wav', startMs: 52 }]
      .map(take => ({ ...take, lowpassHz: 460, pitch: [-9, -7], gainDb: [-8, -5], holdMs: 85, decayMs: 70 })),
  ],
  'water-slosh': [
    // Let the return wave rise as the first swell recedes.
    [splash(151280, 232), { source: 'fsd50k/pour/151287.wav', startMs: 65 }, splash(151289, 95)]
      .map(take => ({ ...take, pitch: [-5, -2], lowpassHz: [2400, 3300], fadeInMs: 45, holdMs: 325, decayMs: 75 })),
    [splash(151282, 281), water('splash_02', 105), splash(151283, 140)]
      .map(take => ({ ...take, atMs: [250, 330], pitch: [-5, -2], gainDb: [-6, -3],
        lowpassHz: 3400, fadeInMs: 120, holdMs: 260, decayMs: 70 })),
  ],
  'water-gulp': [
    [1, 2].map(n => ({ source: `oga/home-foley/Drink/Drink_0${n}.wav`, pitch: [-1, 1.5],
      lowpassHz: 2400, holdMs: 175, decayMs: 25 })),
    [water('bubble_01', 51, [2, 4]), water('bubble_02', 48, [-1, 2]), { ...bubble, pitch: [2, 4] }]
      .map(take => ({ ...take, gainDb: [-13, -9], holdMs: 90, decayMs: 40 })),
  ],
  'slime-splat': [
    [water('slime_15', 54, [-2, 1]), water('slime_09', 177, [0, 2]), water('slime_13', 4, [-2, 0])]
      .map(take => ({ ...take, holdMs: 96, decayMs: 32 })),
    [water('slime_03', 205), water('slime_06', 98), water('slime_08', 43)]
      .map(take => ({ ...take, pitch: [-2, 1], gainDb: [-3, -1], lowpassHz: 6300 })),
    [water('slime_04', 15), water('slime_16', 6)]
      .map(take => ({ ...take, lowpassHz: 630, pitch: [-4, -2], gainDb: [-8, -5], holdMs: 50, decayMs: 32 })),
  ],
};
