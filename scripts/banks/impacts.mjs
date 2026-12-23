// Start each recording at its own contact. Keep the weight under the crack.
const blocks = [
  { source: 'fsd50k/wood/380642.wav' },
  { source: 'fsd50k/wood/380643.wav' },
  { source: 'oga/foley-a/wooden_03.ogg', startMs: 36, holdMs: 80, decayMs: 44 },
];

const steel = [
  { source: 'oga/foley-a/metal_01.ogg', startMs: 55 },
  { source: 'oga/foley-a/metal_08.ogg', startMs: 38, gainDb: -2, holdMs: 46, decayMs: 32 },
  { source: 'oga/foley-a/metal_09.ogg', startMs: 48 },
  { source: 'oga/foley-a/metal_03.ogg', startMs: 9.7 },
].map(hit => ({ pitch: [-3, 0], holdMs: 75, decayMs: 65, ...hit }));

const plate = [0, 1, 2, 3, 4].map(n => ({
  source: `kenney/impact/impactPlate_heavy_00${n}.ogg`, pitch: [-3, 0], gainDb: [-6, -3], holdMs: 80, decayMs: 65,
}));

const block = (id, startMs) => ({ source: `cc0/wood-blocks/${id}.flac`, startMs });

export default {
  'wood-hit': [
    [
      { source: 'oga/breaking/bfh1_wood_hit_03.ogg', startMs: 6, pitch: [-2, 1] },
      { source: 'oga/foley-b/sfx100v2_wood_hit_03.ogg', startMs: 16, pitch: [-3, -1], gainDb: -4 },
      { source: 'oga/rpg/wood_03.ogg', startMs: 5, pitch: [-2, 1] },
      { source: 'kenney/rpg/chop.ogg', startMs: 47, pitch: [-3, -1], gainDb: -3 },
    ],
    [0, 1, 2, 3, 4].map(n => ({
      source: `kenney/impact/impactPlank_medium_00${n}.ogg`, pitch: [-2, 1], gainDb: [-5, -2], holdMs: 65, decayMs: 55,
    })),
    blocks.map(hit => ({ ...hit, pitch: [-5, -2], gainDb: [-10, -7] })),
  ],
  'wood-knock': {
    designs: [
      [
        // The third block has a second contact about 20 ms into the take.
        blocks.slice(0, 2).map(hit => ({ ...hit, startMs: 0.8, pitch: [-3, -1], holdMs: 15, decayMs: 21 })),
        [
          { source: 'oga/breaking/bfh1_wood_hit_01.ogg', startMs: 23 },
          { source: 'fsd/knock/72f4fa2b.wav', startMs: 16.6 },
          { source: 'fsd/tap/90e76202.wav', startMs: 1.7 },
          { source: 'fsd/tap/8519bf18.wav', startMs: 3.8 },
          { source: 'fsd50k/knock/347944.wav', startMs: 14.9 },
        ].map(hit => ({ ...hit, pitch: [-2, 0], gainDb: [-3, -1], durationMs: 92, fadeOutMs: 18 })),
      ],
      // Wood struck on a hollow wooden block.
      [
        [{ source: 'oga/foley-b/sfx100v2_wood_04.ogg', startMs: 19, holdMs: 30 }, { source: 'fsd/knock/1c6176a1.wav', startMs: 355, holdMs: 16 }]
          .map(hit => ({ ...hit, pitch: [-2, 0], decayMs: 20, durationMs: 120, fadeOutMs: 20 })),
        [block('hollow_block_knock_01', 6), block('hollow_block_knock_02', 6), block('hollow_block_knock_03', 6), block('hollow_block_knock_04', 5)]
          .map(hit => ({ ...hit, pitch: [0, 2], gainDb: [-4, -2], holdMs: 40, decayMs: 34, durationMs: 130, fadeOutMs: 20 })),
      ],
      // A stick on a light board.
      [
        [{ source: 'oga/rpg/wood_05.ogg', startMs: 21 }, { source: 'oga/rpg/wood_03.ogg', startMs: 5 }]
          .map(hit => ({ ...hit, pitch: [-3, -1], holdMs: 32, decayMs: 34, durationMs: 130, fadeOutMs: 20 })),
        [{ source: 'fsd50k/tap/186401.wav', startMs: 8 }, { source: 'fsd50k/tap/186405.wav', startMs: 8 }]
          .map(hit => ({ ...hit, pitch: [-3, -1], gainDb: [-4, -2], holdMs: 40, decayMs: 34, durationMs: 130, fadeOutMs: 20 })),
      ],
    ],
  },
  'metal-hit': [
    steel,
    [
      { source: 'oga/breaking/bfh1_metal_hit_05.ogg', startMs: 7.3, pitch: [-4, -1], gainDb: [-2, 0] },
      { source: 'oga/foley-a/metal_05.ogg', startMs: 24, pitch: [-2, 1], gainDb: [-4, -2], holdMs: 42, decayMs: 42 },
      { source: 'oga/metal-impacts/clink2.wav', startMs: 41.2, pitch: [-5, -2], gainDb: [-7, -5] },
      { source: 'oga/metal-impacts/clink3.wav', startMs: 26.6, pitch: [-5, -2], gainDb: [-10, -7] },
    ],
    plate,
  ],
  'metal-clang': [
    steel,
    [
      { source: 'oga/metal-impacts/bing1.wav', startMs: 31.7, pitch: [-9, -6], gainDb: [-14, -12], holdMs: 115, decayMs: 160 },
      { source: 'oga/foley-a/metal_05.ogg', startMs: 24, pitch: [-3, 0], gainDb: [-5, -3], holdMs: 155, decayMs: 240 },
      { source: 'fsd50k/cowbell/75338.wav', pitch: [-8, -4], gainDb: [-12, -9] },
      { source: 'fsd50k/cowbell/75339.wav', pitch: [-7, -3], gainDb: [-8, -5] },
    ],
    plate,
  ],
  'stone-thud': [
    [
      { source: 'oga/foley-b/sfx100v2_stones_01.ogg', startMs: 21 },
      { source: 'oga/rpg/stones_02.ogg', startMs: 327.7 },
      { source: 'oga/rpg/stones_03.ogg', startMs: 285 },
      { source: 'oga/rpg/stones_04.ogg', startMs: 30.8 },
      { source: 'oga/foley-b/sfx100v2_stones_02.ogg', startMs: 24 },
    ].map(hit => ({ ...hit, pitch: [-3, 0], holdMs: 20, decayMs: 27, durationMs: 125, fadeOutMs: 14 })),
    [
      { source: 'fsd50k/thump-thud/344149.wav', startMs: 78.5 },
      { source: 'fsd50k/thump-thud/344153.wav', startMs: 140.9, gainDb: [-8, -6] },
      { source: 'fsd50k/thump-thud/344152.wav', startMs: 177 },
    ].map(hit => ({ pitch: [-2, 0], gainDb: [-6, -4], holdMs: 35, decayMs: 48, durationMs: 130, fadeOutMs: 30, ...hit })),
    [
      { source: 'oga/rpg/item_stone_01.ogg', startMs: 265.2 },
      { source: 'oga/breaking/bfh1_rock_falling_02.ogg', startMs: 49.8 },
      { source: 'oga/breaking/bfh1_rock_falling_01.ogg', startMs: 223 },
    ].map(hit => ({ ...hit, pitch: [-2, 0], gainDb: [-3, -1], holdMs: 34, decayMs: 32, durationMs: 160, fadeOutMs: 16 })),
      // Keep a little grit moving after the contact without a second full impact.
      [78, 67, 48].map((startMs, i) => ({
        source: `oga/foley-b/sfx100v2_stones_0${i + 1}.ogg`, startMs, atMs: [4, 14], pitch: [-5, -2],
        highpassHz: 630, fadeInMs: 36, gainDb: [-14, -10], holdMs: 98, decayMs: 42, durationMs: 305, fadeOutMs: 47,
      })),
  ],
  'plastic-tap': [
    ['6b2a6ab4', 'c880636b', 'cce570d7', 'e04849d8', '5536fcb3'].map(id => ({
      source: `fsd/tap/${id}.wav`, pitch: [-1, 2], holdMs: 26, decayMs: 18,
    })),
    [
      { source: 'kenney/casino/Audio/chip-lay-1.ogg', startMs: 47 },
      { source: 'kenney/casino/Audio/chips-stack-2.ogg', startMs: 13 },
      { source: 'kenney/casino/Audio/chips-stack-5.ogg', startMs: 37 },
      { source: 'kenney/casino/Audio/chips-collide-1.ogg', startMs: 82 },
      { source: 'kenney/casino/Audio/chips-collide-3.ogg', startMs: 126 },
    ].map(hit => ({ ...hit, pitch: [-5, -2], gainDb: [-12, -9] })),
    ['8489fa6d', 'f3fb4eac', '029c1c70'].map(id => ({
      source: `fsd/tap/${id}.wav`, pitch: [0, 3], gainDb: [-5, -2], holdMs: 25, decayMs: 16,
    })),
  ],
};
