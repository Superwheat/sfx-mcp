const steel = { source: 'oga/foley-b/sfx100v2_metal_01.ogg', startMs: 24 };
const edge = [
  steel,
  { source: 'kenney/rpg/knifeSlice.ogg', startMs: 173 },
  { source: 'kenney/rpg/knifeSlice2.ogg', startMs: 183 },
];
const slash = [
  { source: 'kenney/rpg/drawKnife1.ogg', startMs: 81 },
  { source: 'kenney/rpg/drawKnife2.ogg', startMs: 27 },
  { source: 'kenney/rpg/knifeSlice.ogg', startMs: 178 },
  { source: 'kenney/rpg/knifeSlice2.ogg', startMs: 198 },
];
const contact = [[3, 36], [2, 6], [6, 0], [4, 0]].map(([id, startMs]) => ({
  source: `oga/breaking/bfh1_metal_hit_0${id}.ogg`, startMs, pitch: [-4, -1.5], holdMs: 35, decayMs: 38,
}));
const body = [
  { source: 'oga/foley-a/metal_09.ogg', startMs: 47 },
  { source: 'oga/foley-a/metal_08.ogg', startMs: 38 },
];
const draw = [
  { source: 'kenney/rpg/drawKnife1.ogg', startMs: 65 },
  { source: 'kenney/rpg/drawKnife2.ogg', startMs: 10 },
  { source: 'kenney/rpg/knifeSlice.ogg', startMs: 110 },
  { source: 'kenney/rpg/knifeSlice2.ogg', startMs: 135 },
];
const air = (id, startMs) => ({ source: `fsd50k/whoosh-swoosh-swish/${id}.wav`, startMs });

const steelOn = (id, startMs, options) => ({ source: `cc0/sword-and-shield/${id}.flac`, startMs, ...options });
const sheet = (id, startMs, options) => ({ source: `cc0/metal-sheet/metal_sheet_hit_0${id}.flac`, startMs, ...options });
const ring = [[1, 6], [2, 5], [3, 6], [4, 5]].map(([id, startMs]) => ({ source: `cc0/metal/knife_metal_ring_0${id}.flac`, startMs }));

export default {
  // Align the contacts. The thin edge slides off while the steel still rings.
  'sword-clash': {
    designs: [
      [
        contact,
        [[1, 56], [9, 47], [7, 41]].map(([id, startMs]) => ({
          source: `oga/foley-a/metal_0${id}.ogg`, startMs, pitch: [-4, -2], gainDb: [-3, -1], holdMs: 24, decayMs: 40,
        })),
        edge.map(take => ({ ...take, pitch: [-6, -3], gainDb: [-6, -4], holdMs: 80, decayMs: 82, fadeInMs: 9 })),
        [{ source: 'oga/metal-impacts/bing1.wav', startMs: 31.8, pitch: [-8, -5], gainDb: [-12, -9], holdMs: 54, decayMs: [100, 125] }],
      ],
      // Two real blades meeting flat.
      [
        [steelOn('swords_strike_01', 0, { pitch: [-2, 0.5], holdMs: 180, decayMs: 110 })],
        [{ source: 'oga/foley-a/metal_06.ogg', startMs: 47 }, { source: 'oga/foley-a/metal_05.ogg', startMs: 24 }, { source: 'oga/foley-a/metal_03.ogg', startMs: 9 }]
          .map(take => ({ ...take, pitch: [-3, -1], gainDb: [-5, -3], holdMs: 40, decayMs: 60, durationMs: 400, fadeOutMs: 60 })),
        ring.map(take => ({ ...take, pitch: [-2, 0], gainDb: [-12, -9], holdMs: 120, decayMs: 130, durationMs: 560, fadeOutMs: 120 })),
      ],
      // A hard parry, short and bright with the edge singing after it.
      [
        [steelOn('sword_hits_armour_01', 4), steelOn('swords_strike_02', 0)].map(take => ({ ...take, pitch: [-1, 1], holdMs: 120, decayMs: 100 })),
        [steelOn('sword_hits_shield_05', 8), steelOn('sword_hits_shield_07', 8), steelOn('sword_hits_shield_01', 8)]
          .map(take => ({ ...take, pitch: [-2, 0], gainDb: [-5, -3], holdMs: 120, decayMs: 110, durationMs: 540, fadeOutMs: 100 })),
        ring.map(take => ({ ...take, pitch: [-4, -2], gainDb: [-7, -5], holdMs: 160, decayMs: 130, durationMs: 560, fadeOutMs: 120 })),
      ],
    ],
  },
  'shield-block': {
    designs: [
      [
        contact,
        body.map(take => ({ ...take, pitch: [-7, -4], gainDb: [0, 1], holdMs: 80, decayMs: 92 })),
        [
          { source: 'oga/foley-a/metal_05.ogg', startMs: 24, holdMs: 64, decayMs: 104 },
          { source: 'oga/metal-impacts/clink2.wav', startMs: 41 },
          { source: 'oga/metal-impacts/clink3.wav', startMs: 26.8 },
        ].map(take => ({ holdMs: 47, decayMs: 75, ...take, pitch: [-6, -4], gainDb: [-9, -7] })),
        [{ ...steel, startMs: 65, pitch: [-5, -3], gainDb: -5, holdMs: 33, decayMs: 60 }],
      ],
      // A sword stopped by a real shield.
      [
        [steelOn('sword_hits_shield_05', 8), steelOn('sword_hits_shield_02', 8), steelOn('sword_hits_shield_07', 8), steelOn('sword_hits_shield_03', 7), steelOn('sword_hits_shield_01', 8)]
          .map(take => ({ ...take, pitch: [-4, -2], holdMs: 100, decayMs: 90, durationMs: 540, fadeOutMs: 90 })),
        [sheet(1, 8), sheet(3, 10), sheet(5, 11), sheet(2, 9)]
          .map(take => ({ ...take, pitch: [-3, -1], lowpassHz: 260, gainDb: [-2, 0], holdMs: 80, decayMs: 85, durationMs: 500, fadeOutMs: 80 })),
      ],
      // A blade off plate, tighter, with the arm behind it taking the blow.
      [
        [steelOn('sword_hits_armour_01', 4, { pitch: [-4, -1], holdMs: 120, decayMs: 90 })],
        [{ source: 'fsd50k/slam/208695.wav', startMs: 150, pitch: [-5, -3], lowpassHz: 260, gainDb: [-5, -3], holdMs: 80, decayMs: 85, durationMs: 480, fadeOutMs: 80 }],
        [steelOn('sword_hits_shield_04', 8), steelOn('sword_hits_shield_09', 8), steelOn('sword_hits_shield_06', 8)]
          .map(take => ({ ...take, pitch: [-5, -3], gainDb: [-8, -6], holdMs: 60, decayMs: 70, durationMs: 300, fadeOutMs: 60 })),
      ],
    ],
  },
  'sword-swing': [
    [air(127196, 113), air(127197, 22), air(427823, 152), air(352719, 93), air(257713, 179)].map(take => ({
      ...take, pitch: [-4, -1], holdMs: 139, decayMs: 39, fadeInMs: 13,
    })),
    [air(367182, 159), air(420670, 72)].map(take => ({
      ...take, pitch: [-3, 1], gainDb: [-6, -3], holdMs: 130, decayMs: 39, fadeInMs: 12,
    })),
    slash.map(take => ({ ...take, gainDb: [-7, -5], pitch: [-5, -2], fadeInMs: 18, holdMs: 115, decayMs: 38 })),
    [{ ...steel, gainDb: [-10, -7], pitch: [-8, -4], fadeInMs: 42, holdMs: 117, decayMs: 40 }],
  ],
  'sword-draw': [
    [
      { source: 'kenney/rpg/metalLatch.ogg', startMs: 42 },
      { source: 'oga/foley-b/sfx100v2_metal_02.ogg', startMs: 56 },
      { source: 'oga/rpg/blade_01.ogg', startMs: 7 },
      { source: 'oga/rpg/blade_02.ogg', startMs: 37 },
    ].map(take => ({ ...take, pitch: [-7, -5], holdMs: 29, decayMs: 23, gainDb: -2 })),
    [[2, 32], [3, 18]].map(([id, startMs]) => ({
      source: `oga/metal-impacts/thud${id}.wav`, startMs, pitch: [-7, -4], gainDb: -4, holdMs: 26, decayMs: 22,
    })),
    // Let the scrape run into the steel, cutting before the knife's release click.
    draw.map(take => ({ ...take, atMs: [16, 28], pitch: [-9, -6], gainDb: -3, fadeInMs: 24, durationMs: 286, fadeOutMs: 68 })),
    [{ ...steel, atMs: [129, 159], pitch: [-10, -7], gainDb: -2, fadeInMs: 64, holdMs: 157, decayMs: 114 }],
  ],
  'dagger-slash': [
    [1, 6, 5, 2, 4, 9].map(id => ({
      source: `oga/swish/swishes/swish-${id}.wav`, pitch: [-2, 2], fadeInMs: 9,
    })),
    [[1, 11], [2, 10], [3, 19]].map(([id, startMs]) => ({
      source: `oga/rpg/blade_0${id}.ogg`, startMs, atMs: [5, 9], pitch: [-2, 1], holdMs: 88, decayMs: 26, fadeInMs: 8,
    })),
    slash.map(take => ({ ...take, pitch: [1, 4], gainDb: -3, fadeInMs: 15, durationMs: 156, fadeOutMs: 49 })),
  ],
};
