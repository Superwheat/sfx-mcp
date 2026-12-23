// Real bows, arrows and targets. Times in ms point just before the contact.
const bow = (id, startMs, options) => ({ source: `cc0/bow-and-arrow/${id}.flac`, startMs, ...options });
const longbow = (id, startMs) => bow(`longbow_release_0${id}`, startMs);
const english = (id, startMs, options) => bow(`english_longbow_shot_0${id}`, startMs, options);
const target = (id, startMs) => bow(`arrow_hit_target_0${id}`, startMs);
const wood = (id, startMs, options) => ({ source: `cc0/wood-strikes/${id}.flac`, startMs, ...options });
const dirt = (id, startMs, options) => ({ source: `cc0/dirt-strikes/${id}.flac`, startMs, ...options });
const wicker = (id, startMs, durationMs) => ({ source: `cc0/creaking/wicker_basket_creak_${id}.flac`, startMs, durationMs });
const leather = (id, startMs, durationMs) => ({ source: `cc0/creaking/leather_stress_creak_0${id}.flac`, startMs, durationMs });

// The bow's limbs and grip under any of the string sounds.
const limbs = [english(1, 30), english(3, 28), english(4, 33), english(6, 25)]
  .map(take => ({ ...take, pitch: [-4, -2], lowpassHz: 900, gainDb: [-8, -5], holdMs: 18, decayMs: 34, durationMs: 200, fadeOutMs: 40 }));
// The crossbow's stock taking the kick, and its trigger nut letting go.
const stock = [['06', 12], ['08', 9], ['13', 10], ['01', 11]]
  .map(([id, startMs]) => wood(`axe_chop_wood_${id}`, startMs, { pitch: [0, 2], lowpassHz: 1400, gainDb: [-6, -3], holdMs: 24, decayMs: 34, durationMs: 180, fadeOutMs: 40 }));
const nut = [['02', 0], ['03', 1], ['04', 0], ['06', 1]]
  .map(([id, startMs]) => ({ source: `cc0/antique-trunk/antique_trunk_latch_click_${id}.flac`, startMs, pitch: [1, 4], highpassHz: 1200, gainDb: [-9, -6], durationMs: 90, fadeOutMs: 20 }));
// Neighbouring seeds use the same slot of a shared pool, so each design starts it elsewhere.
const turn = (pool, n) => [...pool.slice(n), ...pool.slice(0, n)];

export default {
  'bow-draw': {
    designs: [
      // The bow itself, close up.
      [
        [bow('bow_draw_creak_01', 47, { durationMs: 900 }), bow('bow_draw_creak_01', 215, { durationMs: 780 })]
          .map(take => ({ ...take, pitch: [0, 2], fadeInMs: 6, fadeOutMs: 160 })),
        [wicker('04', 160, 780), wicker('06', 210, 960), wicker('12', 100, 960)]
          .map(take => ({ ...take, pitch: [-4, -2], gainDb: [-10, -7], fadeInMs: 4, fadeOutMs: 220 })),
      ],
      // Serving and grip straining, slower and rougher.
      [
        [leather(1, 260, 950), leather(4, 820, 1000), leather(2, 1900, 950), leather(5, 700, 1000), leather(6, 900, 950)]
          .map(take => ({ ...take, pitch: [-1, 1], fadeInMs: 6, fadeOutMs: 140 })),
        // Ticks of a stem under load, standing in for the limbs.
        [475, 665, 1230].map(startMs => ({ source: 'oga/tree-creak/tree_creak.flac', startMs, pitch: [1, 3], gainDb: [-6, -3], durationMs: 850, fadeInMs: 4, fadeOutMs: 160 })),
      ],
      // Tight fibres ticking as the limbs load up.
      [
        [wicker('01', 300, 950), wicker('11', 400, 1000), wicker('10', 720, 700), wicker('03', 620, 900), wicker('08', 790, 700), wicker('02', 1240, 800)]
          .map(take => ({ ...take, pitch: [-4, -2], fadeInMs: 4, fadeOutMs: 140 })),
        [bow('bow_draw_creak_01', 40), bow('bow_draw_creak_01', 200), bow('bow_draw_creak_02', 130)]
          .map(take => ({ ...take, pitch: [-3, -1], gainDb: [-7, -4], durationMs: 800, fadeInMs: 6, fadeOutMs: 160 })),
      ],
    ],
  },
  'bow-shot': {
    designs: [
      // Longbow, close to the string: one hard slap.
      [
        [longbow(1, 29), longbow(2, 31), longbow(3, 30)].map(take => ({ ...take, pitch: [-1.5, 1], holdMs: 40, decayMs: 50, durationMs: 240, fadeOutMs: 60 })),
        limbs,
      ],
      // A light bow, the string humming after the arrow has gone.
      [
        [bow('light_bow_release_02', 17, { holdMs: 12, decayMs: 22, highpassHz: 220 }), bow('light_bow_release_01', 29, { holdMs: 16, decayMs: 44 })]
          .map(take => ({ ...take, pitch: [-1, 1], durationMs: 300, fadeOutMs: 60 })),
        [bow('light_bow_release_02', 17, { pitch: [-1, 2], lowpassHz: 350, gainDb: [-13, -10], holdMs: 80, decayMs: 120, durationMs: 520, fadeOutMs: 90 })],
        [longbow(2, 31), longbow(3, 30), longbow(1, 29)]
          .map(take => ({ ...take, pitch: [0, 3], gainDb: [-7, -4], holdMs: 14, decayMs: 18, durationMs: 90, fadeOutMs: 20 })),
      ],
      // A heavier bow from arm's length, the arrow rushing off.
      [
        [english(3, 28), english(1, 13, { holdMs: 34 }), english(5, 32), english(6, 25), english(4, 33)].map(take => ({ holdMs: 22, decayMs: 44, ...take, pitch: [-0.5, 1.5], fadeOutMs: 60 })),
        [longbow(1, 29), longbow(2, 31), longbow(3, 30)]
          .map(take => ({ ...take, pitch: [0, 2], highpassHz: 2500, gainDb: [-11, -8], holdMs: 14, decayMs: 16, durationMs: 90, fadeOutMs: 20 })),
      ],
    ],
  },
  'crossbow-shot': {
    designs: [
      // A small, stiff crossbow.
      [
        [{ source: 'cc0/crossbow/crossbow_fire_01.flac', startMs: 13, pitch: [-2, 0], holdMs: 40, decayMs: 50, fadeOutMs: 60 }],
        stock, nut,
      ],
      // Heavier, the string slamming home on the rail.
      [
        [{ source: 'cc0/crossbow/crossbow_fire_02.flac', startMs: 27.5, pitch: [-1, 1], holdMs: 24, decayMs: 20, durationMs: 58, fadeOutMs: 24 }],
        turn(stock, 1), turn(nut, 1),
      ],
      // Dry and woody.
      [
        [{ source: 'cc0/crossbow/crossbow_fire_03.flac', startMs: 16, pitch: [-1, 1], fadeOutMs: 50 }],
        turn(stock, 2), turn(nut, 2),
      ],
    ],
  },
  'arrow-hit-wood': {
    designs: [
      // Into planks and a boss, with the head's tick on the same contact.
      [
        [bow('arrow_hit_wooden_shed_01', 25), target(9, 2), target(7, 15)].map(take => ({ ...take, pitch: [-1, 1.5], fadeOutMs: 45 })),
        [3, 4, 5, 6, 7].map(id => wood(`blow_dart_plywood_0${id}`, id === 7 ? 7 : 8, { pitch: [-2, 1], gainDb: [-5, -2], holdMs: 12, decayMs: 24, durationMs: 120, fadeOutMs: 30 })),
      ],
      // Point first into a plank, the shaft shivering after it.
      [
        [wood('knife_throw_wood_01', 88), wood('knife_throw_wood_02', 82)].map(take => ({ ...take, pitch: [-1, 1.5], fadeOutMs: 60 })),
        [wood('dart_hit_board_01', 10, { pitch: [-3, 0], gainDb: [-5, -3], durationMs: 420, fadeOutMs: 80 })],
        [target(1, 13), target(6, 13), target(8, 13)].map(take => ({ ...take, pitch: [-1, 1], gainDb: [-9, -6], durationMs: 160, fadeOutMs: 30 })),
      ],
      // Deep into a log.
      [
        ['08', '18', '09', '14'].map((id, i) => wood(`axe_chop_wood_${id}`, [9, 10, 8, 9][i], { pitch: [0, 2], holdMs: 50, decayMs: 30, durationMs: 220, fadeOutMs: 60 })),
        [target(1, 13), target(6, 13), target(8, 13), target(5, 11)].map(take => ({ ...take, pitch: [-1, 1], gainDb: [-6, -3], durationMs: 150, fadeOutMs: 30 })),
      ],
    ],
  },
  'arrow-hit-dirt': {
    designs: [
      // Turf: a soft thud with the shaft pushing in.
      [
        [target(1, 13), target(5, 11), target(8, 13), target(6, 13)].map(take => ({ ...take, pitch: [-2, 0], durationMs: 200, fadeOutMs: 60 })),
        ['03', '04', '07', '08', '11', '12'].map(id => dirt(`stick_into_soft_dirt_${id}`, 8, { pitch: [-3, 0], gainDb: [-7, -4], durationMs: 110, fadeOutMs: 30 })),
      ],
      // Dry soil.
      [
        ['05', '02', '01', '03', '08'].map((id, i) => dirt(`stick_into_dirt_${id}`, [7, 8, 7, 7, 8][i], { pitch: [-3, -1], durationMs: 200, fadeOutMs: 60 })),
        [target(3, 10), target(4, 12), target(8, 13)].map(take => ({ ...take, pitch: [-2, 0], gainDb: [-6, -3], durationMs: 110, fadeOutMs: 30 })),
      ],
      // Through long grass into the ground.
      [
        [dirt('rock_hit_dirt_01', 8), dirt('rock_hit_dirt_03', 7), target(3, 10)].map(take => ({ ...take, pitch: [0, 2], durationMs: 180, fadeOutMs: 60 })),
        [['1', 52], ['2', 21], ['1', 150], ['2', 86]].map(([id, startMs]) => ({ source: `oga/footsteps/leaves0${id}.ogg`, startMs, pitch: [-2, 1], gainDb: [-9, -6], fadeInMs: 1, holdMs: 30, decayMs: 42, durationMs: 240, fadeOutMs: 80 })),
      ],
    ],
  },
};
