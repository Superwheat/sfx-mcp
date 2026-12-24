// Every start sits just before the moment the weight comes down, so both feet and the body read as one landing.
const take = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
const boots = take('boot-landings'), scuff = take('boot-scuffs'), boards = take('wood-floor-landings');
const harness = take('climbing-harness'), jacket = take('jacket-movement');
const plate = take('plate-armour'), mail = take('chainmail'), body = take('body-fall-sleeping-bag');
// A take's own settings win over the pool's in all(), and give way in tune().
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));
const tune = (pool, settings) => pool.map(layer => ({ ...layer, ...settings }));

const thud = all([[244976, 86], [244977, 104], [244979, 118]].map(([id, startMs]) => ({
  source: `fsd50k/thump-thud/${id}.wav`, startMs,
})), { pitch: [-3, 0], highpassHz: 55, lowpassHz: 420, holdMs: 100, decayMs: 55 });

// Clothes and straps jolt with the landing and settle right after it.
const settle = { highpassHz: 260, pitch: [-2, 1], gainDb: [-12, -9], holdMs: 110, decayMs: 60 };
const nylon = all([jacket('jacket_move_07', 20), jacket('jacket_move_04', 240), jacket('jacket_move_03', 312)], settle);
const leather = all([jacket('leather_jacket_move_02', 138), jacket('leather_jacket_move_06', 104, { holdMs: 40, decayMs: 40 }), jacket('leather_jacket_move_03', 226)], settle);
const straps = all([harness('strap_handling_02', 44), harness('strap_handling_03', 26), harness('strap_handling_01', 88)], settle);

const stomp = (id, startMs, options) => boards('shed_floor_stomp_' + id, startMs, options);
const lowStomps = [stomp('03', 20), stomp('01', 21), stomp('10', 16), stomp('17', 21), stomp('16', 18)];

const stone = { highpassHz: 62, pitch: [-1.5, 0.5], holdMs: 110, decayMs: 55 };
const dirt = { highpassHz: 45, pitch: [-1.5, 0.5], holdMs: 200, decayMs: 80 };
const wood = { highpassHz: 45, pitch: [-1.2, 0.6], holdMs: 200, decayMs: 80 };

export default {
  'land-dirt': { designs: [
    // Soft, damp soil gives way.
    [
      all([boots('mud_landing_01', 29), boots('mud_landing_03', 14), boots('mud_landing_02', 91)], dirt),
      all([boots('grass_landing_08', 39, { holdMs: 50, decayMs: 22 }), boots('grass_landing_04', 24), boots('grass_landing_09', 50)], { pitch: [-2, 0], gainDb: [-9, -7], highpassHz: 45, holdMs: 80, decayMs: 45 }),
      all(lowStomps, { pitch: [-3, -1], lowpassHz: 300, gainDb: [-5, -3], holdMs: 100, decayMs: 55 }), tune(leather, { gainDb: [-15, -12] }),
    ],
    // Packed, sandy earth crunches under the soles.
    [
      all([boots('sand_landing_04', 34, { holdMs: 40, decayMs: 30 }), boots('sand_landing_03', 80), boots('sand_landing_05', 27, { holdMs: 34, decayMs: 14 }), boots('sand_landing_02', 88), boots('sand_landing_01', 86, { holdMs: 40, decayMs: 30 })], dirt),
      all([scuff('sand_scuff_02', 10), scuff('sand_scuff_05', 17), scuff('sand_scuff_01', 6)], { pitch: [-2, 0.5], gainDb: [-5, -3], holdMs: 70, decayMs: 40 }),
      all(thud, { gainDb: [-5, -3] }), nylon,
    ],
    // A forest path with dry bits on it.
    [
      all([boots('leaves_landing_04', 28, { holdMs: 34, decayMs: 26 }), boots('leaves_landing_02', 33), boots('leaves_landing_01', 38), boots('leaves_landing_03', 22)], dirt),
      all([boots('gravel_landing_05', 11, { holdMs: 36, decayMs: 20 }), boots('gravel_landing_02', 17), boots('gravel_landing_03', 6, { holdMs: 40, decayMs: 18 })], { pitch: [-2, 0], gainDb: [-7, -5], highpassHz: 60, holdMs: 55, decayMs: 40 }),
      all([thud[1], thud[2], thud[0]], { gainDb: [-5, -3] }), straps,
    ],
  ] },

  'land-wood': { designs: [
    // Both boots on a boomy shed floor.
    [
      all([stomp('04', 21), stomp('18', 17), stomp('08', 31), stomp('12', 30), stomp('13', 20)], wood),
      all([boards('plank_jump_05', 14), boards('loose_plank_jump_05', 5), boards('plank_jump_01', 11)], { pitch: [-1, 1], highpassHz: 400, gainDb: [-8, -5], holdMs: 35, decayMs: 25 }),
      all(lowStomps, { pitch: [-1.5, 0.5], gainDb: [-8, -6], atMs: [2, 8], holdMs: 100, decayMs: 50 }),
      nylon,
    ],
    // Boots on fixed planks. The soles scuff and the frame takes the weight.
    [
      all([boards('plank_jump_02', 7), boards('plank_jump_01', 11), boards('plank_jump_05', 14), boards('plank_jump_04', 6)], { ...wood, holdMs: 50, decayMs: 30 }),
      all([boards('loose_plank_jump_b_02', 5), boards('loose_plank_jump_05', 5), boards('loose_plank_jump_06', 10)], { pitch: [-2, 0], gainDb: [-6, -4], atMs: [0, 6], holdMs: 50, decayMs: 35 }),
      all([scuff('tile_scuff_05', 9), scuff('tile_scuff_02', 6), scuff('tile_scuff_04', 9)], { highpassHz: 400, pitch: [-4, -1], gainDb: [-8, -5], holdMs: 30, decayMs: 25 }),
      all([thud[2], thud[0], thud[1]], { gainDb: [-5, -3] }),
      leather,
    ],
    // Loose boards knock and give a little.
    [
      all([boards('loose_plank_jump_01', 12), boards('loose_plank_jump_03', 9, { holdMs: 45, decayMs: 25 }), boards('loose_plank_jump_05', 5, { holdMs: 110, decayMs: 35 }), boards('loose_plank_jump_06', 10, { holdMs: 45, decayMs: 25 }), boards('loose_plank_jump_02', 21, { holdMs: 80, decayMs: 35 })], wood),
      all([stomp('18', 17), stomp('08', 31), stomp('04', 21)], { pitch: [-2, 0], gainDb: [-7, -5], highpassHz: 90, holdMs: 45, decayMs: 35 }),
      all(lowStomps, { pitch: [-2, 0], lowpassHz: 500, gainDb: [-7, -5], holdMs: 80, decayMs: 45 }),
      [['08', 14], ['02', 200], ['03', 14]].map(([id, startMs]) => ({
        source: `cc0/foley-props/wood_bed_creak_${id}.flac`, startMs, durationMs: 230, atMs: [8, 20], fadeInMs: 20, fadeOutMs: 160, pitch: [-3, 0], gainDb: [-16, -13],
      })),
      tune(straps, { gainDb: [-9, -6], holdMs: 160, decayMs: 90 }),
    ],
  ] },

  'land-stone': { designs: [
    // Rough rock. Loose grit scatters out from under the soles.
    [
      all([boots('rock_landing_04', 6), boots('rock_landing_01', 9), boots('rock_landing_05', 5, { holdMs: 38, decayMs: 24 }), boots('rock_landing_02', 5, { holdMs: 34, decayMs: 20 }), boots('rock_landing_03', 25)], stone),
      all([scuff('gravel_scuff_03', 9), scuff('gravel_scuff_07', 9), scuff('gravel_scuff_01', 6), scuff('gravel_scuff_12', 9)], { highpassHz: 500, pitch: [-1, 1.5], gainDb: [-3, -1], holdMs: 420, decayMs: 60 }),
      all([boots('tile_landing_04', 7), boots('rock_landing_01', 9), boots('tile_landing_03', 6)], { ...stone, pitch: [-3, -1], gainDb: [-6, -4], atMs: [4, 9] }),
      all(thud, { gainDb: [-4, -2] }), nylon,
    ],
    // Flat slabs. The soles slap and slide a finger's width.
    [
      all([boots('tile_landing_03', 6), boots('tile_landing_01', 6, { holdMs: 26, decayMs: 14 }), boots('tile_landing_04', 6), boots('tile_landing_02', 6, { holdMs: 50, decayMs: 30 }), boots('tile_landing_05', 6, { holdMs: 48, decayMs: 30 })], stone),
      all([scuff('tile_scuff_04', 9), scuff('tile_scuff_01', 9), scuff('tile_scuff_05', 9), scuff('tile_scuff_03', 9)], { pitch: [-2, 0], highpassHz: 250, gainDb: [-6, -3], holdMs: 40, decayMs: 24 }),
      all([boots('rock_landing_05', 5), boots('rock_landing_04', 6)], { ...stone, pitch: [-3, -1], gainDb: [-6, -4], holdMs: 40, decayMs: 25, atMs: [4, 9] }),
      all(lowStomps, { pitch: [-3, -1], lowpassHz: 320, gainDb: [-4, -2], holdMs: 100, decayMs: 55 }), leather,
    ],
    // Hard boots come straight down and the straps clap.
    [
      [['01', 36], ['02', 35]].map(([id, startMs]) => ({ source: `cc0/stone-landings/boots_stone_landing_${id}.flac`, startMs, ...stone, holdMs: 45, decayMs: 25 })),
      all([scuff('sand_scuff_04', 14), scuff('sand_scuff_05', 17), scuff('sand_scuff_07', 13)], { highpassHz: 400, pitch: [-1, 1], gainDb: [-6, -4], holdMs: 40, decayMs: 25 }),
      all([thud[1], thud[2], thud[0]], { gainDb: [-5, -3] }),
      tune(straps, { gainDb: [-7, -4], holdMs: 160, decayMs: 90 }),
    ],
  ] },

  // A long drop with a lot of weight on. The load slams down with the boots and rattles to rest.
  'land-heavy': { oneSet: true, designs: [
    // Plate armour on stone.
    [
      all([boots('rock_landing_01', 9), boots('tile_landing_03', 6), boots('rock_landing_05', 5, { holdMs: 38, decayMs: 24 }), boots('tile_landing_04', 6)], { ...stone, pitch: [-3.5, -1.5] }),
      all([plate('plate_armour_move_02', 7), plate('plate_armour_move_04', 7, { holdMs: 310, decayMs: 25 }), plate('plate_armour_move_10', 7), plate('plate_armour_move_05', 7, { holdMs: 130, decayMs: 40 })], { highpassHz: 180, pitch: [-2, 0.5], gainDb: [-7, -5], holdMs: 260, decayMs: 110 }),
      all(lowStomps, { pitch: [-5, -3], highpassHz: 45, lowpassHz: 260, gainDb: [-6, -4], holdMs: 130, decayMs: 70 }),
      all([scuff('gravel_scuff_12', 9), scuff('tile_scuff_05', 9), scuff('gravel_scuff_10', 13)], { highpassHz: 500, pitch: [-2, 0], gainDb: [-9, -6], holdMs: 120, decayMs: 60 }),
    ],
    // A loaded pack on wooden boards.
    [
      all([stomp('13', 20), stomp('08', 31), stomp('04', 21), stomp('12', 30)], { ...wood, pitch: [-4, -2] }),
      all([boards('plank_jump_02', 7), boards('loose_plank_jump_01', 12), boards('plank_jump_01', 11)], { pitch: [-3.5, -1.5], gainDb: [-3, -1], atMs: [1, 6], holdMs: 60, decayMs: 40 }),
      all([harness('harness_shake_01', 68), harness('harness_shake_09', 27, { holdMs: 70, decayMs: 40 }), harness('harness_shake_04', 49), harness('harness_shake_10', 6)], { pitch: [-2, 0], gainDb: [-8, -5], holdMs: 200, decayMs: 110 }),
      ['01', '03', '06'].map(id => ({ source: `cc0/running-backpack/backpack_stride_${id}.flac`, startMs: { '01': 15, '03': 28, '06': 19 }[id], pitch: [-3, -1], gainDb: [-8, -5], holdMs: 90, decayMs: 60 })),
      tune(thud, { pitch: [-5, -3], gainDb: [-6, -4], holdMs: 130, decayMs: 75 }),
    ],
    // Mail and leather on open ground.
    [
      all([boots('mud_landing_01', 29), boots('sand_landing_04', 78), boots('mud_landing_03', 14), boots('sand_landing_03', 80)], { ...dirt, pitch: [-3.5, -1.5] }),
      all([mail('chainmail_handle_03', 7, { holdMs: 100, decayMs: 40 }), mail('chainmail_handle_04', 7), mail('chainmail_handle_08', 22), mail('chainmail_handle_01', 6)], { pitch: [-3, 0], gainDb: [-10, -7], holdMs: 150, decayMs: 70 }),
      [body('sleeping_bag_body_fall_01', [224, 232], { pitch: [-3, 0], gainDb: [-1, 1], holdMs: 160, decayMs: 80 })],
      tune(leather, { gainDb: [-9, -6] }),
    ],
  ] },
};
