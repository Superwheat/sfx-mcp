const take = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
const rung = take('metal-ladder'), loft = (id, startMs, options) => take('wooden-ladder')('loft_ladder_step_' + id, startMs, options);
const boards = take('wood-floor-landings'), scuff = take('boot-scuffs'), jacket = take('jacket-movement'), harness = take('climbing-harness');
// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));

// The wall takes ring in the room, so keep only the skin.
const palm = all([
  ...[['03', 5], ['04', 6], ['01', 9], ['08', 10], ['05', 8]].map(([id, startMs]) => take('hands-on-wall')('hand_slap_wall_' + id, startMs)),
], { pitch: [-2, 1], highpassHz: 220, holdMs: 18, decayMs: 18 });
const sleeve = all([
  jacket('jacket_move_04', 240), jacket('leather_jacket_move_06', 100), jacket('jacket_move_02', 340), jacket('leather_jacket_move_04', 168),
], { highpassHz: 350, pitch: [-1, 2], gainDb: [-17, -14], holdMs: 90, decayMs: 60 });
const creak = [['08', 14], ['02', 200], ['03', 14]].map(([id, startMs]) => ({
  source: `cc0/foley-props/wood_bed_creak_${id}.flac`, startMs, durationMs: 230, atMs: [12, 28], fadeInMs: 20, fadeOutMs: 150, pitch: [-2, 2], highpassHz: 200,
}));

export default {
  // One foot and one hand reach the rung together.
  'ladder-wood': { designs: [
    // An old loft ladder that gives a little.
    [
      all([loft('01', 8), loft('05', 8), loft('04', 12), loft('02', 11, { highpassHz: 170 })], { highpassHz: 80, pitch: [-0.5, 1.5], holdMs: 110, decayMs: 55 }),
      all([boards('plank_jump_01', 11), boards('loose_plank_jump_05', 5), boards('plank_jump_05', 14)], { highpassHz: 350, pitch: [0, 2], gainDb: [-8, -5], holdMs: 40, decayMs: 30 }),
      all(creak, { gainDb: [-15, -12] }), sleeve,
    ],
    // A light ladder with flat board steps.
    [
      all([boards('plank_jump_02', 7), boards('loose_plank_jump_b_02', 5), boards('plank_jump_05', 14), boards('plank_jump_01', 11)], { highpassHz: 130, pitch: [0.5, 3], holdMs: 38, decayMs: 24 }),
      all([scuff('tile_scuff_05', 9), scuff('tile_scuff_02', 6), scuff('tile_scuff_01', 9)], { highpassHz: 500, pitch: [-3, 0], gainDb: [-8, -5], holdMs: 35, decayMs: 25 }),
      all(palm, { gainDb: [-11, -8] }), sleeve,
    ],
    // A thick round rung, knocked by the toe.
    [
      [['fsd50k/wood/380642.wav', 0], ['fsd/knock/72f4fa2b.wav', 15], ['fsd50k/wood/380643.wav', 0], ['fsd/knock/65afa2d6.wav', 13]]
        .map(([source, startMs]) => ({ source, startMs, highpassHz: 90, pitch: [-6, -3.5], holdMs: 90, decayMs: 55 })),
      all([loft('04', 12), loft('01', 8), loft('05', 8)], { pitch: [-1, 1], lowpassHz: 1800, gainDb: [-2, 0], holdMs: 110, decayMs: 55 }),
      all([scuff('sand_scuff_03', 11), scuff('sand_scuff_07', 10)], { highpassHz: 700, pitch: [0, 2], gainDb: [-14, -11] }),
      sleeve,
    ],
  ] },

  'ladder-metal': { designs: [
    // The foot lands on the rung and the hand closes on the next.
    [
      all([rung('ladder_rung_foot_04', 5), rung('ladder_rung_foot_01', 5), rung('ladder_rung_foot_07', 5), rung('ladder_rung_foot_03', 5), rung('ladder_rung_foot_05', 5)], { highpassHz: 70, pitch: [-1, 1], holdMs: 150, decayMs: 70 }),
      all([rung('ladder_rung_grip_03', 7), rung('ladder_rung_grip_06', 6), rung('ladder_rung_grip_02', 9), rung('ladder_rung_grip_01', 6)], { pitch: [-1, 1], gainDb: [-8, -5], holdMs: 140, decayMs: 70 }),
      sleeve,
    ],
    // A quick climbing step with more boot in it.
    [
      all([rung('ladder_rung_climb_02', 5), rung('ladder_rung_climb_03', 5), rung('ladder_rung_climb_04', 7), rung('ladder_rung_climb_05', 10, { holdMs: 70, decayMs: 25 })], { highpassHz: 70, pitch: [-1, 1], holdMs: 140, decayMs: 70 }),
      all([scuff('tile_scuff_05', 9), scuff('tile_scuff_03', 9), scuff('tile_scuff_02', 6)], { highpassHz: 400, pitch: [-3, 0], gainDb: [-13, -10], holdMs: 40, decayMs: 30 }),
      all(palm, { gainDb: [-14, -11] }), sleeve,
    ],
    // The rail rings for a moment.
    [
      all([rung('ladder_rung_grip_08', 7), rung('ladder_rung_grip_11', 7), rung('ladder_rung_grip_09', 6), rung('ladder_rung_grip_07', 17)], { highpassHz: 70, pitch: [-1, 1], holdMs: 260, decayMs: 80 }),
      all([rung('ladder_rung_foot_08', 5), rung('ladder_rung_foot_09', 5), rung('ladder_rung_foot_06', 5)], { pitch: [-2, 0], gainDb: [-6, -3], holdMs: 100, decayMs: 60 }),
      all(palm, { gainDb: [-14, -11] }), sleeve,
    ],
  ] },

  // Hands catch the edge, then the body follows and the soles scrape for a hold.
  'climb-grab': { designs: [
    // A clean stone ledge.
    [
      all(palm, { holdMs: 26 }),
      [take('palm-on-rock')('palm_on_rock_01', 5, { atMs: [5, 11], pitch: [-2, 1], gainDb: [-5, -2], holdMs: 40, decayMs: 25 })],
      all([scuff('tile_scrape_04', 60), scuff('tile_scrape_05', 40), scuff('tile_scrape_02', 120), scuff('tile_scrape_03', 150)], { pitch: [-4, -1], atMs: [8, 24], fadeInMs: 20, holdMs: 90, decayMs: 80, gainDb: [-11, -8] }),
      [jacket('jacket_move_02', 230), jacket('jacket_move_01', 320)].map(layer => ({ ...layer, durationMs: 330, fadeInMs: 20, fadeOutMs: 160, atMs: [0, 14], pitch: [-1, 2], gainDb: [-10, -7] })),
    ],
    // A wooden edge that takes the weight with a creak.
    [
      all([loft('02', 11, { highpassHz: 190 }), loft('04', 12), loft('01', 8)], { highpassHz: 110, pitch: [0, 2], holdMs: 80, decayMs: 45 }),
      all([palm[1], palm[0], palm[2]], { gainDb: [-3, -1] }),
      all(creak, { atMs: [40, 70], gainDb: [-15, -12] }),
      [jacket('leather_jacket_move_03', 100), jacket('leather_jacket_move_04', 85), jacket('leather_jacket_move_01', 60)].map(layer => ({ ...layer, durationMs: 330, fadeInMs: 15, fadeOutMs: 160, atMs: [0, 14], pitch: [-1, 1], gainDb: [-9, -6] })),
      all([scuff('sand_scrape_05', 60), scuff('sand_scrape_03', 120)], { highpassHz: 350, atMs: [25, 50], fadeInMs: 25, holdMs: 90, decayMs: 80, pitch: [-1, 2], gainDb: [-14, -11] }),
    ],
    // Rough rock. Grit breaks off under the fingers and boots.
    [
      all([scuff('gravel_scuff_05', 9), scuff('gravel_scuff_07', 9), scuff('gravel_scuff_04', 12), scuff('gravel_scuff_10', 13)], { highpassHz: 260, pitch: [0, 2.5], gainDb: [-4, -2], holdMs: 200, decayMs: 80 }),
      all([palm[2], palm[3], palm[0]], { holdMs: 26 }),
      all([scuff('gravel_scrape_01', 80), scuff('gravel_scrape_03', 80), scuff('gravel_scrape_07', 80), scuff('gravel_scrape_05', 60)], { highpassHz: 300, atMs: [8, 24], fadeInMs: 20, holdMs: 120, decayMs: 90, pitch: [0, 3], gainDb: [-8, -5] }),
      [harness('webbing_pull_05', 80), harness('webbing_pull_04', 120)].map(layer => ({ ...layer, durationMs: 230, fadeInMs: 15, fadeOutMs: 110, atMs: [0, 14], pitch: [-1, 2], gainDb: [-11, -8] })),
    ],
  ] },
};
