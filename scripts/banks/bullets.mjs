// A round landing, without the gun. Every layer shares one contact.
const steel = (id, startMs, options) => ({ source: `cc0/steel-strikes/${id}.flac`, startMs, ...options });
const stone = (id, startMs, options) => ({ source: `cc0/stone-strikes/${id}.flac`, startMs, ...options });
const wood = (id, startMs, options) => ({ source: `cc0/wood-strikes/${id}.flac`, startMs, ...options });
const dirt = (id, startMs, options) => ({ source: `cc0/dirt-strikes/${id}.flac`, startMs, ...options });
const snap = (id, startMs) => ({ source: `cc0/ruin-planks/${id}.flac`, startMs });
const chop = (id, startMs) => ({ source: `cc0/axe-chop/axe_chop_${id}.flac`, startMs });
const breaking = (id, startMs, options) => ({ source: `oga/breaking/bfh1_${id}.ogg`, startMs, ...options });

// A steel washer fired from a slingshot at rock: a truly fast, hard projectile. Its own ring sits above 16 kHz, so it is cut short.
const washer = [stone('washer_ricochet_off_rock_01', 9), stone('washer_ricochet_off_rock_02', 6), stone('washer_ricochet_off_rock_04', 7)];
const crack = washer.map(take => ({ ...take, pitch: [-3, 0], gainDb: [-5, -2], holdMs: 6, decayMs: 9, durationMs: 60, fadeOutMs: 15 }));
// Chips thrown off the same impact: stretches of real falling debris that are densest at their start.
const chips = [
  stone('stone_impact_debris_01', 380), stone('stone_impact_debris_02', 660), stone('stone_impact_debris_03', 610),
  stone('stone_impact_debris_01', 1760), stone('stone_impact_debris_03', 2030),
];
// Neighbouring seeds use the same slot of a shared pool, so each design starts it elsewhere.
const turn = (pool, n) => [...pool.slice(n), ...pool.slice(0, n)];

export default {
  'bullet-hit-metal': {
    designs: [
      // Thick plate: a bright smack, the weight of the plate, and its ring left alone.
      [
        ['01', '04', '07', '02', '09', '05', '10'].map((id, i) => steel(`steel_on_steel_${id}`, [8, 8, 7, 6, 6, 8, 7][i], { pitch: [-0.5, 2], durationMs: 480, fadeOutMs: 220 })),
        [breaking('metal_hit_02', 5), breaking('metal_hit_04', 0), breaking('metal_hit_06', 0), breaking('metal_hit_05', 5)]
          .map(take => ({ ...take, pitch: [-1, 1], gainDb: [-3, -1], durationMs: 240, fadeOutMs: 120 })),
        crack.map(take => ({ ...take, gainDb: [-2, 1] })),
        [{ source: 'oga/metal-impacts/bing1.wav', startMs: 29, pitch: [-4, 2] }, steel('metal_clang_03', 10, { pitch: [2, 5] }), steel('metal_clang_08', 10, { pitch: [3, 6] })]
          .map(take => ({ ...take, gainDb: [-7, -4], durationMs: 700, fadeOutMs: 320 })),
      ],
      // Thin sheet: it booms and buzzes, with loose wire rattling behind it.
      [
        ['01', '05', '02', '03'].map((id, i) => ({ source: `cc0/metal-sheet/metal_sheet_hit_${id}.flac`, startMs: [8, 9, 8, 14][i], pitch: [4, 7], gainDb: [-2, 0], durationMs: 620, fadeOutMs: 320 })),
        [breaking('metal_hit_04', 0), { source: 'oga/foley-b/sfx100v2_metal_hit_01.ogg', startMs: 23 }, breaking('metal_hit_05', 5)]
          .map(take => ({ ...take, pitch: [0, 2], gainDb: [0, 2], durationMs: 300, fadeOutMs: 140 })),
        ['01', '06', '02', '04'].map((id, i) => ({ source: `cc0/metal/metal_fence_hit_${id}.flac`, startMs: [12, 11, 10, 13][i], pitch: [-3, 0], gainDb: [-12, -9], holdMs: 60, decayMs: 110, durationMs: 420, fadeOutMs: 120 })),
        turn(crack, 1),
      ],
      // A pole or girder that rings on. Most takes strike again after 200 ms, so they end before that.
      [
        [steel('metal_clang_03', 10, { holdMs: 110, decayMs: 180, durationMs: 650, fadeOutMs: 220 }), steel('metal_clang_01', 9), steel('metal_clang_08', 10, { holdMs: 60, decayMs: 150, durationMs: 650, fadeOutMs: 220 }), steel('metal_clang_04', 9), steel('metal_clang_02', 12)]
          .map(take => ({ durationMs: 178, fadeOutMs: 90, ...take, pitch: [1, 2.5] })),
        crack.map(take => ({ ...take, gainDb: [-3, 0] })),
        [{ source: 'oga/foley-a/metal_05.ogg', startMs: 20 }, { source: 'oga/metal-impacts/bing1.wav', startMs: 29 }, { source: 'oga/foley-a/metal_04.ogg', startMs: 7 }]
          .map(take => ({ ...take, pitch: [-3, 0], gainDb: [-5, -3], durationMs: 600, fadeOutMs: 300 })),
      ],
    ],
  },
  'bullet-hit-stone': {
    designs: [
      // Hard rock face, chips spraying.
      [
        [...washer, stone('washer_ricochet_off_rock_03', 9)].map(take => ({ ...take, pitch: [-2.5, 0], gainDb: [-4, -2], holdMs: 10, decayMs: 14, durationMs: 90, fadeOutMs: 20 })),
        ['04', '05', '03', '06'].map(id => ({ source: `cc0/stone/stone_sphere_hit_${id}.flac`, startMs: 4, pitch: [-3, 0], gainDb: [-1, 0], holdMs: 30, decayMs: 36, durationMs: 180, fadeOutMs: 40 })),
        chips.map(take => ({ ...take, pitch: [-1, 2], atMs: 3, gainDb: [-13, -10], fadeInMs: 3, holdMs: 40, decayMs: 80, durationMs: 420, fadeOutMs: 120 })),
      ],
      // Masonry breaking up.
      [
        [stone('stone_impact_debris_01', 23), stone('stone_impact_debris_02', 19), stone('stone_impact_debris_03', 8)]
          .map(take => ({ ...take, pitch: [0, 2], holdMs: 55, decayMs: 85, durationMs: 420, fadeOutMs: 140 })),
        turn(crack, 1),
      ],
      // Loose rubble.
      [
        [stone('stone_impact_rubble_01', 1, { holdMs: 80, decayMs: 110, durationMs: 340 }), { source: 'cc0/stone/rock_throw_on_rock_pile_04.flac', startMs: 4, durationMs: 58, fadeOutMs: 26 }, { source: 'cc0/stone/rock_throw_on_rock_pile_10.flac', startMs: 23, holdMs: 10, decayMs: 50, durationMs: 340 }]
          .map(take => ({ fadeOutMs: 80, ...take, pitch: [0, 2] })),
        turn(crack, 2),
        ['04', '03', '06'].map(id => ({ source: `cc0/stone/stone_sphere_hit_${id}.flac`, startMs: 4, pitch: [-5, -3], gainDb: [-6, -3], holdMs: 22, decayMs: 30, durationMs: 150, fadeOutMs: 30 })),
        turn(chips, 2).map(take => ({ ...take, pitch: [1, 4], atMs: 3, gainDb: [-17, -14], fadeInMs: 3, holdMs: 30, decayMs: 60, durationMs: 320, fadeOutMs: 100 })),
      ],
    ],
  },
  'bullet-hit-wood': {
    designs: [
      // A thick board snaps along the grain: a sharp split, the break running through it, and the weight of the timber.
      [
        [snap('plywood_snap_01', 9), snap('plywood_snap_03', 9), snap('plywood_snap_05', 9)].map(take => ({ ...take, pitch: [-1, 1], durationMs: 260, fadeOutMs: 140 })),
        [snap('plank_break_c_01', 10), snap('plank_break_a_01', 9)].map(take => ({ ...take, gainDb: [-6, -4], pitch: [-1, 1], highpassHz: 250, durationMs: 310, fadeOutMs: 170 })),
        [chop('split_log_09', 9), chop('split_log_12', 9), chop('split_log_08', 9)].map(take => ({ ...take, gainDb: [-3, -1], pitch: [-2, 0], durationMs: 200, fadeOutMs: 100 })),
      ],
      // Straight through a thin panel, splinters flying.
      [
        [snap('plywood_snap_04', 9), snap('plywood_snap_02', 9)].map(take => ({ ...take, pitch: [0, 2], durationMs: 240, fadeOutMs: 130 })),
        [breaking('wood_breaking_01', 79), breaking('wood_breaking_04', 108), snap('plank_break_b_01', 280)].map(take => ({ ...take, gainDb: [-7, -5], pitch: [-1, 1], highpassHz: 250, durationMs: 280, fadeOutMs: 150 })),
        [3, 6, 4, 5].map(id => wood(`blow_dart_plywood_0${id}`, 8, { gainDb: [-4, -2], pitch: [-2, 0], holdMs: 14, decayMs: 24, durationMs: 120, fadeOutMs: 30 })),
        turn(crack, 1).map(take => ({ ...take, gainDb: [-7, -5] })),
      ],
      // Deep into a log: the wood cracks open around the hole.
      [
        [chop('firewood_04', 11), chop('firewood_01', 9)].map(take => ({ ...take, pitch: [-0.5, 1.5], durationMs: 260, fadeOutMs: 140 })),
        [snap('panel_crack_05', 12), snap('panel_crack_01', 9), snap('panel_crack_03', 9)].map(take => ({ ...take, gainDb: [-7, -5], pitch: [-1, 1], highpassHz: 300, durationMs: 230, fadeOutMs: 130 })),
        ['10', '12', '03'].map((id, i) => wood(`axe_chop_wood_${id}`, [12, 10, 10][i], { gainDb: [-3, -1], pitch: [-1, 1], holdMs: 50, decayMs: 40, durationMs: 220, fadeOutMs: 80 })),
        crack.map(take => ({ ...take, gainDb: [-6, -4] })),
      ],
    ],
  },
  'bullet-hit-dirt': {
    designs: [
      // Packed earth: a dry smack.
      [
        ['04', '07', '09', '02', '06'].map(id => dirt(`stick_into_dirt_${id}`, 8, { pitch: [-1, 1], durationMs: 180, fadeOutMs: 50 })),
        [dirt('rock_hit_dirt_01', 8), dirt('rock_hit_dirt_03', 7)].map(take => ({ ...take, pitch: [-5, -2], gainDb: [-5, -2], durationMs: 170, fadeOutMs: 50 })),
        chips.map(take => ({ ...take, pitch: [-5, -2], atMs: 3, gainDb: [-14, -11], fadeInMs: 3, holdMs: 40, decayMs: 80, durationMs: 420, fadeOutMs: 120 })),
      ],
      // Loose soil kicked up in a short spray.
      [
        [dirt('rock_hit_dirt_02', 11, { holdMs: 40, decayMs: 70, durationMs: 300, fadeOutMs: 90 })].map(take => ({ ...take, pitch: [-4, -1] })),
        ['08', '11', '04', '12', '07'].map(id => dirt(`stick_into_soft_dirt_${id}`, id === '04' ? 9 : 8, { pitch: [-3, 0], gainDb: [-3, 0], durationMs: 120, fadeOutMs: 30 })),
        [dirt('rock_hit_dirt_03', 7), dirt('rock_hit_dirt_01', 8)].map(take => ({ ...take, pitch: [-1, 1], gainDb: [-3, 0], durationMs: 170, fadeOutMs: 50 })),
      ],
      // Stony ground.
      [
        [stone('stone_impact_debris_01', 23), stone('stone_impact_rubble_01', 1, { holdMs: 18, decayMs: 24 }), stone('stone_impact_debris_02', 19)]
          .map(take => ({ holdMs: 35, decayMs: 60, ...take, pitch: [-5, -3], gainDb: [-4, -2], durationMs: 300, fadeOutMs: 90 })),
        ['03', '08', '05', '01'].map((id, i) => dirt(`stick_into_dirt_${id}`, [7, 8, 7, 7][i], { pitch: [-2, 0], durationMs: 180, fadeOutMs: 50 })),
      ],
    ],
  },
};
