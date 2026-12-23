const rpg = (take, settings) => ({ source: `kenney/rpg/${take}.ogg`, ...settings });
const stationery = (take, settings) => ({
  source: `oga/home-foley/Paper & Stationery/Stationery_${take}.wav`, ...settings,
});

// Keep the brush in front of the softer fold. Fade the leather as it lands.
const brush = [
  rpg('handleSmallLeather2', { startMs: 85, pitch: [-5, -2], lowpassHz: 6300 }),
  rpg('handleSmallLeather', { startMs: 55, pitch: [-5, -2], highpassHz: 170 }),
  rpg('dropLeather', {
    startMs: 7, pitch: [-5, -2], highpassHz: 275, lowpassHz: 5400, durationMs: 180, fadeInMs: 15, fadeOutMs: 92,
  }),
];
const backing = gainDb => brush.map(take => ({ ...take, gainDb }));

export default {
  'cloth-rustle': [brush, [
    rpg('cloth2', { startMs: 157, highpassHz: 420 }),
    rpg('cloth3', { startMs: 188, highpassHz: 390, holdMs: 119, decayMs: 38 }),
  ].map(take => ({ ...take, gainDb: [-12, -8], pitch: [-4, -2], atMs: [10, 24] }))],

  'belt-buckle': [[
    rpg('clothBelt', { startMs: 42, durationMs: 488, fadeOutMs: 40, pitch: [-2, 0] }),
    rpg('clothBelt2', { startMs: 60, durationMs: 540, fadeOutMs: 40, pitch: [-2, 1] }),
    rpg('beltHandle2', { startMs: 146, pitch: [-5, -3], lowpassHz: 8200 }),
  ], backing([-11, -8])],

  zipper: [[
    { source: 'fsd/zipper-clothing/775a890a.wav', pitch: [-2, 1], durationMs: 470, fadeOutMs: 44 },
    { source: 'fsd/zipper-clothing/7ec7c7fd.wav', pitch: [-6, -4], highpassHz: 260, fadeInMs: 10 },
    { source: 'fsd50k/zipper-clothing/56274.wav', pitch: [-1, 2], highpassHz: 140, fadeInMs: 15 },
  ], backing([-15, -11])],

  'paper-crumple': [[
    { source: 'oga/foley-a/paper_01.ogg', startMs: 50, pitch: [-4, -1], lowpassHz: 6300 },
    { source: 'oga/foley-a/paper_02.ogg', startMs: 68, pitch: [1, 3], highpassHz: 270 },
  ], [
    { source: 'oga/home-foley/Plastic/Plastic_01.wav' },
    { source: 'oga/home-foley/Plastic/Plastic_02.wav', startMs: 197 },
    { source: 'oga/home-foley/Plastic/Plastic_10.wav', startMs: 126, durationMs: 365, fadeOutMs: 45 },
  ].map(take => ({ ...take, pitch: [-4, -1], gainDb: [-10, -7], holdMs: 340, decayMs: 32 }))],

  'paper-tear': [[
    { source: 'fsd50k/tearing/121200.wav', pitch: [0, 3] },
    { source: 'fsd50k/tearing/140461.wav', pitch: [-4, -2], lowpassHz: 8200, fadeInMs: 8, fadeOutMs: 64 },
  ], [
    stationery(42, { startMs: 82, holdMs: 283, decayMs: 32 }),
    stationery(41, { startMs: 282, holdMs: 250, decayMs: 32 }),
  ].map(take => ({ ...take, pitch: [-5, -3], gainDb: [-7, -4], atMs: [165, 180] }))],

  'page-turn': [[
    { source: 'oga/rpg/book_02.ogg', startMs: 225, pitch: [0, 2], holdMs: 340, decayMs: 32 },
    { source: 'oga/rpg/book_04.ogg', startMs: 210, pitch: [0, 2], holdMs: 450, decayMs: 45 },
  ], [
    rpg('bookFlip1', {
      pitch: [-2, 0], gainDb: [-14, -10], durationMs: 271, fadeInMs: 15, fadeOutMs: 47, lowpassHz: 6300,
    }),
    rpg('bookFlip2', { startMs: 54, pitch: [-2, 0], gainDb: [-9, -6], fadeInMs: 15 }),
  ]],

  // The pages move first. Line up the cover with their slap at about 88 ms.
  'book-close': [
    [[1, 46], [2, 66], [3, 24]].map(([id, startMs]) =>
      rpg(`bookPlace${id}`, { startMs, atMs: 72, fadeInMs: 5, pitch: [-3, 0] })),
    [
      stationery(15, { startMs: 46, holdMs: 148, decayMs: 32 }),
      stationery(18, { startMs: 12, holdMs: 143, decayMs: 24 }),
    ].map(take => ({ ...take, pitch: [-1.5, -0.5], gainDb: [-7, -4] })),
  ],

  'scissors-snip': [[
    { source: 'fsd/scissors/1829fa7f.wav', startMs: [275, 296], holdMs: 150, decayMs: 26, pitch: [-1, 2] },
    { source: 'fsd/scissors/a8e4a91e.wav', startMs: [299, 304], holdMs: 129, decayMs: 28, pitch: [-3, -1] },
    {
      source: 'fsd50k/scissors/393059.wav', startMs: [240, 255], holdMs: 167, decayMs: 24,
      pitch: [-3, -1], lowpassHz: 10000,
    },
  ], [{
    // Keep the blade scrape but stop before this pair snaps shut.
    source: 'fsd50k/scissors/127153.wav', startMs: 46, durationMs: 105, fadeInMs: 15, fadeOutMs: 13,
    pitch: [-5, -3], lowpassHz: 11500, gainDb: [-6, -4],
  }]],

  'card-deal': [
    [[4, 24], [5, 46], [7, 254], [8, 184]].map(([id, startMs]) => ({
      source: `kenney/casino/Audio/card-slide-${id}.ogg`, startMs, pitch: [-2, 2], holdMs: 115, decayMs: 25,
    })),
    [[1, 143], [2, 226], [3, 156], [4, 253]].map(([id, startMs]) => ({
      source: `kenney/casino/Audio/card-shove-${id}.ogg`, startMs, pitch: [-2, 1], gainDb: [-9, -6],
      lowpassHz: 8400, fadeInMs: 15, atMs: [52, 68], holdMs: 110, decayMs: 30,
    })),
  ],
};
