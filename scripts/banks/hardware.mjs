const trunk = (id, startMs) => ({ source: `cc0/antique-trunk/antique_trunk_latch_click_0${id}.flac`, startMs });
const chest = (id, startMs, options) => ({ source: `cc0/wooden-chest/${id}.flac`, startMs, ...options });
const latch = (id, startMs, options) => ({ source: `cc0/foley-props/rustic_door_latch_0${id}.flac`, startMs, ...options });
const jar = (id, startMs, options) => ({ source: `cc0/foley-props/jar_${id}.flac`, startMs, ...options });
const rock = (id, startMs, options) => ({ source: `cc0/stone/rock_throw_on_rock_pile_${id}.flac`, startMs, ...options });

// Trunk clicks with the small lead-in removed, so every one speaks at once.
const snaps = [trunk(1, 7), trunk(2, 3), trunk(3, 8), trunk(4, 3), trunk(5, 4), trunk(7, 2), trunk(8, 2), trunk(9, 7)];
const hasps = [
  chest('wooden_chest_latch_close_01', 82, { durationMs: 210 }),
  chest('wooden_chest_latches_close_02', 36, { durationMs: 180 }),
  chest('wooden_chest_latches_close_02', 267, { durationMs: 190 }),
  chest('wooden_chest_latches_close_01', 306, { durationMs: 200 }),
];
// The chest answering the latch. Low and short, landing with it.
const box = [
  chest('wooden_chest_lid_close_01', 85), chest('chest_lid_slam_01', 31), chest('wooden_chest_full_lid_close_02', 111),
].map(take => ({ ...take, lowpassHz: 900, pitch: [-2, 1], gainDb: [-13, -9], holdMs: 18, decayMs: 26, durationMs: 150, fadeOutMs: 25 }));

export default {
  'latch-click': [
    [...snaps, ...hasps].map(take => ({ ...take, pitch: [-2, 1], fadeOutMs: 25 })),
    box,
  ],
  // Left latch, right latch.
  'chest-unlatch': [
    snaps.map(take => ({ ...take, pitch: [-2, 0], gainDb: [-3, -1], fadeOutMs: 25 })),
    hasps.map(take => ({ ...take, pitch: [-2, 1], atMs: [205, 275], fadeOutMs: 35 })),
    box,
  ],
  // A thumb latch lifting off its catch and dropping back.
  'door-latch': [
    [latch(1, 895, { durationMs: 170 }), latch(1, 1836, { durationMs: 170 }), latch(2, 274, { durationMs: 170 })]
      .map(take => ({ ...take, pitch: [-2, 0.5], fadeOutMs: 45 })),
    [latch(2, 5, { durationMs: 150 }), latch(1, 768, { durationMs: 100 }), trunk(2, 3), trunk(7, 2)]
      .map(take => ({ ...take, atMs: [150, 205], pitch: [-2, 1], gainDb: [-9, -6], fadeOutMs: 35 })),
    box,
  ],
  'wood-creak': [
    [[1, 142, 960], [2, 16, 930], [3, 236, 1300], [4, 484, 760], [5, 108, 1350], [6, 4, 1100], [7, 278, 780], [8, 250, 690]]
      .map(([id, startMs, durationMs]) => ({
        source: `cc0/foley-props/wood_bed_creak_0${id}.flac`, startMs, durationMs, pitch: [-4, 1], fadeInMs: 3, fadeOutMs: 70,
      })),
    // A second board moving under the first.
    [[1, 142], [3, 236], [5, 108], [6, 4]].map(([id, startMs]) => ({
      source: `cc0/foley-props/wood_bed_creak_0${id}.flac`, startMs, atMs: [0, 90], durationMs: 850, pitch: [-9, -6],
      lowpassHz: 1800, gainDb: [-11, -8], fadeInMs: 25, fadeOutMs: 160,
    })),
  ],
  'jar-open': [
    [jar('open_01', 48), jar('open_02', 18), jar('open_03', 22)].map(take => ({ ...take, pitch: [-2, 2], fadeOutMs: 45 })),
    // The hollow of the jar on the same pop.
    [jar('open_01', 52), jar('open_02', 22), jar('open_03', 26)].map(take => ({
      ...take, atMs: 2, pitch: [-9, -6], lowpassHz: 1500, gainDb: [-10, -7], holdMs: 20, decayMs: 24, durationMs: 110, fadeOutMs: 25,
    })),
  ],
  // Lid on, then the turn that tightens it.
  'jar-close': [
    [jar('close_01', 4, { durationMs: 195 }), jar('close_02', 5, { durationMs: 160 }), jar('close_03', 4, { durationMs: 160 })]
      .map(take => ({ ...take, pitch: [-2, 1], fadeOutMs: 40 })),
    [jar('close_01', 300), jar('close_02', 306), jar('close_03', 326)]
      .map(take => ({ ...take, atMs: [205, 240], pitch: [-2, 1], gainDb: [-9, -6], fadeInMs: 6, durationMs: 230, fadeOutMs: 60 })),
  ],
  // A slab dragged across its frame, then dropping home at 1150 ms.
  'stone-door': [
    [
      { source: 'cc0/stone/rock_slide_friction_01.flac', startMs: [70, 210], pitch: [-5, -3.5] },
      { source: 'cc0/stone/rock_slide_friction_02.flac', startMs: 60, pitch: [-7, -6] },
    ].map(take => ({ ...take, durationMs: 1180, fadeInMs: 35, fadeOutMs: 90 })),
    [
      { source: 'cc0/stone/rock_slide_friction_02.flac', startMs: 60, pitch: [-12, -10] },
      { source: 'cc0/stone/rock_slide_friction_01.flac', startMs: [70, 240], pitch: [-12, -10] },
    ].map(take => ({ ...take, durationMs: 1190, lowpassHz: 1100, gainDb: [-4, -2], fadeInMs: 50, fadeOutMs: 90 })),
    [rock('03', 4), rock('04', 4), rock('10', 23), rock('05', 5)]
      .map(take => ({ ...take, atMs: 1150, pitch: [-9, -6], gainDb: [1, 3], holdMs: 45, decayMs: 70, durationMs: 420, fadeOutMs: 80 })),
    [{ source: 'fsd50k/thump-thud/344149.wav', startMs: 92 }, { source: 'fsd50k/thump-thud/344153.wav', startMs: 147 }]
      .map(take => ({ ...take, atMs: 1150, pitch: [-6, -3], lowpassHz: 420, gainDb: [0, 2], holdMs: 60, decayMs: 75, durationMs: 330, fadeOutMs: 70 })),
  ],
  // One rock landing on others. The first contact leads and the rest dies away under it.
  'rock-land': [
    [
      rock('01', 5, { durationMs: 235 }), rock('02', 5, { durationMs: 222 }), rock('03', 4, { durationMs: 285 }), rock('04', 4),
      rock('06', 5, { durationMs: 340 }), rock('07', 5, { durationMs: 300 }),
      rock('12', 6, { durationMs: 205 }),
    ].map(take => ({ ...take, pitch: [-3, 1], holdMs: 16, decayMs: 75, fadeOutMs: 45 })),
    [2, 3, 5, 6].map(id => ({
      source: `cc0/stone/stone_sphere_hit_0${id}.flac`, startMs: 5, pitch: [-5, -2], gainDb: [-8, -5], holdMs: 25, decayMs: 26,
    })),
    [{ source: 'fsd50k/thump-thud/344149.wav', startMs: 92 }, { source: 'fsd50k/thump-thud/344153.wav', startMs: 147 }]
      .map(take => ({ ...take, pitch: [-3, 0], lowpassHz: 500, gainDb: [-12, -9], holdMs: 30, decayMs: 36, durationMs: 140, fadeOutMs: 30 })),
  ],
};
