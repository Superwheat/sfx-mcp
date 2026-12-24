// Footsteps on special ground, running, landings and the noises a body makes while it climbs and crawls.
// Every cut starts 10 ms before the foot comes down, so a start of 7 puts all the layers of a step on one contact.
const take = pack => (name, options) => ({ source: `cc0/steps2-${pack}/${name}.flac`, startMs: 7, ...options });
const some = (pack, name, ids, options) => ids.map(id => (Array.isArray(id)
  ? take(pack)(`${name}_${String(id[0]).padStart(2, '0')}`, { ...options, ...id[1] })
  : take(pack)(`${name}_${String(id).padStart(2, '0')}`, options)));
// A take's own settings win over the pool's in all(), and give way in tune().
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));

const lead = { pitch: [-1.2, 0.6] };

// Mud
const mud = (ids, options) => some('mud', 'mud_step', ids, options);
const mudBoot = (ids, options) => some('mud', 'mud_boot', ids, options);
const splat = options => [...some('mud', 'mud_field', [1, 3], options), ...some('mud', 'mud_cold_b', [1], options), ...some('mud', 'mud_cold_a', [1], options)];

// Sand
const sand = (ids, options) => some('sand', 'sand_boot', ids, options);
const wetSand = (ids, options) => some('sand', 'wet_sand', ids, options);

// Hard floor under a wet sole
const tile = (ids, options) => some('tile', 'tile_boot', ids, options);
const tileRun = (ids, options) => some('tile', 'tile_boot_run', ids, options);
const puddle = (ids, options) => some('wet', 'puddle_step', ids, options);

// Landings. Two boots come down together, so both feet and the body read as one hit.
const lib = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
const boots = lib('boot-landings'), scuff = lib('boot-scuffs'), jacket = lib('jacket-movement'), harness = lib('climbing-harness');
const stomp = (id, startMs, options) => lib('wood-floor-landings')('shed_floor_stomp_' + id, startMs, options);
const weight = all([stomp('03', 20), stomp('01', 21), stomp('10', 16), stomp('17', 21)], { pitch: [-2, 0], lowpassHz: 900, gainDb: [-12, -10], holdMs: 70, decayMs: 45 });
// Clothes and straps jolt with the landing and settle right after it.
const settle = { highpassHz: 260, pitch: [-2, 1], gainDb: [-15, -12], holdMs: 110, decayMs: 60 };
const nylon = all([jacket('jacket_move_07', 20), jacket('jacket_move_04', 240), jacket('jacket_move_03', 312)], settle);
const leather = all([jacket('leather_jacket_move_02', 138), jacket('leather_jacket_move_06', 104, { holdMs: 40, decayMs: 40 }), jacket('leather_jacket_move_03', 226)], settle);

export default {
  'footstep-mud': { designs: [
    // The boot sinks in and the mud squelches around it.
    [
      mud([6, 7, 9, 10, 1], { ...lead, highpassHz: 55, durationMs: 420, fadeOutMs: 60 }),
      splat({ pitch: [-2, 0], lowpassHz: 700, gainDb: [-8, -6], holdMs: 80, decayMs: 40 }),
    ],
    // Thick mud with some grit in it, trodden down flat.
    [
      mudBoot([2, 6, 7, 3, 8], { ...lead, highpassHz: 50, durationMs: 420, fadeOutMs: 60 }),
      splat({ pitch: [-3, -1], lowpassHz: 500, gainDb: [-5, -3], holdMs: 80, decayMs: 40 }),
      mud([2, 4, 5], { pitch: [-2, 1], highpassHz: 900, gainDb: [-10, -8], holdMs: 130, decayMs: 60 }),
    ],
    // A heavy boot slaps down and throws up a little spray.
    [
      splat({ ...lead, highpassHz: 80, holdMs: 170, decayMs: 70, durationMs: 380, fadeOutMs: 60 }).filter((_, i) => i !== 2),
      mud([8, 3, 9], { pitch: [-1, 2], highpassHz: 500, gainDb: [-2, 0], durationMs: 360, fadeOutMs: 60 }),
    ],
  ] },
  'footstep-sand': { designs: [
    // A boot digs into loose sand and rolls over it.
    [
      sand([9, 11, 6, 5, 2], { ...lead, highpassHz: 45, holdMs: 170, decayMs: 120, durationMs: 460, fadeOutMs: 100 }),
      wetSand([3, 7, 10], { pitch: [-1, 2], highpassHz: 1800, gainDb: [-9, -7], holdMs: 90, decayMs: 60 }),
    ],
    // Damp, packed sand gives a short crunch.
    [
      wetSand([7, 3, 5, 10, 8], { ...lead, highpassHz: 90, holdMs: 100, decayMs: 55, durationMs: 330, fadeOutMs: 60 }),
      sand([7, 8, 12], { pitch: [-2, 0], lowpassHz: 650, gainDb: [-7, -5], holdMs: 80, decayMs: 50 }),
    ],
    // Soft dry sand slides away from the sole.
    [
      [...some('sand', 'dry_sand_a', [1, 4, 5], { ...lead, highpassHz: 240, holdMs: 110, decayMs: 110, durationMs: 440, fadeOutMs: 130 }), ...some('sand', 'dry_sand_b', [1], { ...lead, highpassHz: 240, durationMs: 300, fadeOutMs: 70 })],
      sand([1, 3, 4], { pitch: [-1, 1], highpassHz: 300, gainDb: [-3, -1], holdMs: 120, decayMs: 80 }),
    ],
  ] },
  'footstep-wet': { designs: [
    // The sole slaps a film of water on hard ground.
    [
      puddle([5, 7, 9, 11, 8], { ...lead, durationMs: 330, fadeOutMs: 60 }),
      tileRun([1, 9, 6, 3], { pitch: [-2, 0], gainDb: [-6, -4], holdMs: 60, decayMs: 40, durationMs: 240, fadeOutMs: 40 }),
    ],
    // A rubber boot stamps through a thin puddle and it sprays out.
    [
      some('wet', 'puddle_stamp', [1, 3, 4, 5], { ...lead, highpassHz: 80, holdMs: 120, decayMs: 90, durationMs: 380, fadeOutMs: 70 }),
      tile([1, 5, 7], { pitch: [-2, 0], gainDb: [-7, -5], holdMs: 60, decayMs: 40, durationMs: 240, fadeOutMs: 40 }),
    ],
    // A boot on wet, gritty pavement.
    [
      some('wet', 'puddle_boot', [3, 1], { ...lead, highpassHz: 80, holdMs: 110, decayMs: 60, durationMs: 300, fadeOutMs: 60 }),
      puddle([3, 4, 10], { pitch: [-2, 1], gainDb: [-9, -7], durationMs: 300, fadeOutMs: 60 }),
      tileRun([2, 7, 10], { pitch: [-2, 0], lowpassHz: 1800, gainDb: [-8, -6], holdMs: 60, decayMs: 40 }),
    ],
  ] },
  'footstep-ice': { designs: [
    // Loose chunks of ice crunch together under a boot.
    [
      [...some('ice', 'ice_cubes_boot_a', [1, 2, 3], { ...lead, durationMs: 330, fadeOutMs: 60 }), ...some('ice', 'ice_cubes_boot_b', [2], { ...lead, holdMs: 190, decayMs: 60, durationMs: 330, fadeOutMs: 60 })],
      tile([1, 5, 7], { pitch: [-3, -1], lowpassHz: 900, gainDb: [-8, -6], holdMs: 60, decayMs: 40 }),
    ],
    // A hard sole lands on an icy road and the frost cracks.
    [
      some('ice', 'icy_road', [1, 4, 6, 2, 3], { ...lead, highpassHz: 60, holdMs: 200, decayMs: 80, durationMs: 360, fadeOutMs: 70 }),
      some('ice', 'thin_ice', [1], { pitch: [-1, 3], highpassHz: 900, gainDb: [-9, -7], holdMs: 90, decayMs: 50 }),
      tileRun([2, 7, 3], { pitch: [-3, -1], lowpassHz: 1200, gainDb: [-5, -3], holdMs: 70, decayMs: 40 }),
    ],
    // A sheet of ice cracks and splits under the boot.
    [
      [...some('ice', 'ice_crack_foot', [1, 8, 6, 2, 5], { ...lead, highpassHz: 60, holdMs: 210, decayMs: 80, durationMs: 380, fadeOutMs: 80 }), ...some('ice', 'thin_ice', [1], { ...lead, durationMs: 330, fadeOutMs: 60 })],
      some('ice', 'icy_road', [5, 8, 3], { pitch: [-2, 0], lowpassHz: 2500, gainDb: [-3, -1], holdMs: 110, decayMs: 60 }),
    ],
  ] },
  'footstep-metal-grate': { designs: [
    // A hard sole on a loose metal grate.
    [
      some('metal', 'grate_shoe', [1, 3, 5, 10, 6], { pitch: [-0.6, 0.8], durationMs: 460, fadeOutMs: 100 }),
      some('metal', 'grate_shoe', [9, 7], { pitch: [1, 3], highpassHz: 900, gainDb: [-7, -5] }),
    ],
    // A heavy sidewalk grate shifts in its frame and rings.
    [
      some('metal', 'sidewalk_grate', [2, 6, 1, 4], { pitch: [-0.6, 0.8], highpassHz: 50, holdMs: 170, decayMs: 190, durationMs: 700, fadeOutMs: 160 }),
      some('metal', 'metal_shoe_b', [10, 7, 6], { pitch: [-2, 0], gainDb: [-3, -1], holdMs: 60, decayMs: 40 }),
    ],
    // A quick step on a thin walkway, bars rattling under it.
    [
      some('metal', 'metal_shoe_b', [10, 8, 6, 9], { pitch: [0, 1], highpassHz: 120, durationMs: 300, fadeOutMs: 60 }),
      some('metal', 'grate_shoe', [9, 2, 8], { pitch: [1, 3], highpassHz: 500, gainDb: [-1, 1], durationMs: 420, fadeOutMs: 100 }),
    ],
  ] },
  'footstep-metal-stairs': { designs: [
    // A shoe on a fire escape. The tread rings for a moment.
    [
      some('metal', 'fire_escape', [3, 2, 7, 8, 1], { pitch: [-0.6, 0.8], highpassHz: 60, durationMs: 460, fadeOutMs: 110 }),
      some('metal', 'deck_boot_a', [6, 1, 2], { pitch: [-1, 1], lowpassHz: 900, gainDb: [-8, -6], holdMs: 110, decayMs: 80 }),
    ],
    // A boot on a hollow steel tread that booms and rings.
    [
      some('metal', 'deck_boot_b', [3, 4, 5, 1, 8], { pitch: [-0.6, 0.8], highpassHz: 70, durationMs: 460, fadeOutMs: 100 }),
      some('metal', 'fire_escape', [7, 3, 2], { pitch: [1, 3], highpassHz: 800, gainDb: [-3, -1], durationMs: 460, fadeOutMs: 120 }),
    ],
    // A light step on thin outdoor stairs.
    [
      some('metal', 'park_stairs', [2, 5, 8, 6, 1], { pitch: [0, 1], highpassHz: 90, durationMs: 330, fadeOutMs: 70 }),
      some('metal', 'grate_shoe', [7, 2, 10], { pitch: [0, 2], highpassHz: 900, gainDb: [-3, -1], durationMs: 360, fadeOutMs: 90 }),
    ],
  ] },
  'footstep-wood-creaky': { designs: [
    // A boot leans on an old plank and it creaks.
    [
      some('planks', 'plank_boot', [3, 9, 1, 8, 5], { ...lead, highpassHz: 45, durationMs: 320, fadeOutMs: 60 }),
      some('creaky', 'board_creak', [1, 3, 5, 7], { atMs: [18, 45], pitch: [-1.5, 1], gainDb: [-4, -2], durationMs: 400, fadeOutMs: 80 }),
    ],
    // The floorboard cracks and pops as the weight settles.
    [
      some('creaky', 'creaky_floor_step', [1, 6, 5, 2, 9], { ...lead, highpassHz: 60, durationMs: 380, fadeOutMs: 80 }),
      some('planks', 'plank_boot', [10, 7, 4], { pitch: [-2, 0], lowpassHz: 1200, gainDb: [-7, -5], holdMs: 90, decayMs: 50 }),
    ],
    // A soft shoe on a loose board. The wood ticks slowly after the step.
    [
      some('creaky', 'slipper_creaky_wood', [3, 6, 5, 4], { ...lead, highpassHz: 90, durationMs: 460, fadeOutMs: 120 }),
      some('planks', 'plank_boot', [2, 6, 11], { pitch: [-1, 1], highpassHz: 180, gainDb: [-6, -4], holdMs: 60, decayMs: 40, durationMs: 240, fadeOutMs: 60 }),
      some('creaky', 'board_creak', [6, 4, 8], { atMs: [30, 60], pitch: [-2, 0], gainDb: [-9, -6], durationMs: 480, fadeOutMs: 100 }),
    ],
  ] },
  'footstep-sneaker': { designs: [
    // A flat rubber sole slaps a hard floor.
    [
      some('sneaker', 'sneaker_tile', [1, 2, 12, 9, 6], { ...lead, durationMs: 300, fadeOutMs: 60 }),
      some('sneaker', 'sneaker_stone', [8, 1, 5], { pitch: [-2, 0], lowpassHz: 1500, gainDb: [-4, -2], holdMs: 60, decayMs: 40 }),
    ],
    // A tennis shoe on a varnished wooden floor.
    [
      some('sneaker', 'tennis_shoe_floor', [4, 8, 1, 6, 12], { ...lead, highpassHz: 60, holdMs: 100, decayMs: 80, durationMs: 330, fadeOutMs: 80 }),
      some('sneaker', 'sneaker_stone', [1, 5, 9], { pitch: [-3, -1], lowpassHz: 900, gainDb: [-3, -1], holdMs: 70, decayMs: 40 }),
      some('sneaker', 'sneaker_tile', [4, 5, 11], { pitch: [-2, 1], gainDb: [-7, -5], holdMs: 70, decayMs: 40 }),
    ],
    // A light trainer on paving stones. The edge of the sole ticks as it rolls.
    [
      some('paving', 'sport_shoe_run_paving', [1, 7, 3, 5, 6], { ...lead, highpassHz: 45, durationMs: 340, fadeOutMs: 70 }),
      some('concrete', 'concrete_floor_step', [2, 5, 9], { pitch: [-1, 1], lowpassHz: 2200, gainDb: [-3, -1], holdMs: 60, decayMs: 45 }),
    ],
  ] },
  'footstep-heels': { designs: [
    // A sharp heel clicks on tile and the sole follows.
    [
      some('heels', 'high_heel_tile', [7, 3, 10, 11, 1], { ...lead, durationMs: 380, fadeOutMs: 80 }),
      some('heels', 'womens_heel', [3, 9, 5], { pitch: [-1, 1], lowpassHz: 1200, gainDb: [-7, -5], holdMs: 50, decayMs: 30 }),
    ],
    // A wider heel lands on a hard floor, heel and sole close together.
    [
      some('heels', 'womens_heel', [2, 1, 6, 4, 8, 10], { ...lead, durationMs: 340, fadeOutMs: 70 }),
      some('heels', 'high_heel_tile', [8, 2, 12], { pitch: [0, 2], highpassHz: 1200, gainDb: [-9, -7], holdMs: 30, decayMs: 25, durationMs: 120, fadeOutMs: 30 }),
    ],
    // A stiletto on bare concrete. The heel cracks and the sole taps down after it.
    [
      some('heels', 'high_heel_concrete', [9, 2, 11, 4, 6, 10], { ...lead, highpassHz: 60, holdMs: 170, decayMs: 90, durationMs: 360, fadeOutMs: 80 }),
      some('heels', 'womens_heel', [7, 11, 12], { pitch: [-2, 0], gainDb: [-7, -5], holdMs: 40, decayMs: 30 }),
    ],
  ] },
  'footstep-barefoot': { designs: [
    // Bare skin slaps cold tile.
    [
      some('barefoot', 'barefoot_tile', [8, 1, 3, 10, 2, 12], { ...lead, durationMs: 340, fadeOutMs: 70 }),
      some('barefoot', 'barefoot_floor_tiles', [2, 3], { pitch: [-2, 0], lowpassHz: 350, gainDb: [-8, -6], holdMs: 70, decayMs: 45 }),
    ],
    // The heel comes down first, then the ball of the foot.
    [
      some('barefoot', 'barefoot_ceramic', [4, 7, 1, 2], { ...lead, holdMs: 90, decayMs: 60, durationMs: 300, fadeOutMs: 60 }),
      some('barefoot', 'barefoot_tile', [7, 4, 11], { pitch: [-2, 0], gainDb: [-3, -1], holdMs: 80, decayMs: 50 }),
      some('barefoot', 'barefoot_floor_tiles', [3, 2], { pitch: [-1, 1], lowpassHz: 400, gainDb: [-6, -4], holdMs: 70, decayMs: 45 }),
    ],
    // A heavier bare foot pads across floor tiles.
    [
      some('barefoot', 'barefoot_floor_tiles', [2, 8, 6, 5], { ...lead, highpassHz: 130, holdMs: 100, decayMs: 70, durationMs: 320, fadeOutMs: 80 }),
      some('barefoot', 'barefoot_ceramic', [5, 3, 8, 6], { pitch: [-1, 1], gainDb: [-3, -1], holdMs: 60, decayMs: 40 }),
    ],
  ] },
  'run-gravel': { designs: [
    // A shoe hits loose gravel at a run and the stones crunch and scatter.
    [
      some('gravel', 'gravel_field', [9, 3, 11, 8, 1, 13], { ...lead, highpassHz: 60, holdMs: 170, decayMs: 80, durationMs: 330, fadeOutMs: 70 }),
      some('gravel', 'gravel_run', [6, 2, 5], { pitch: [-2, 0], lowpassHz: 900, gainDb: [-5, -3], holdMs: 80, decayMs: 50 }),
    ],
    // A light sprint on fine gravel. The heel bites, then the toe throws stones back.
    [
      some('gravel', 'gravel_run_shoe', [1, 9, 4, 6, 3, 10], { ...lead, highpassHz: 60, durationMs: 330, fadeOutMs: 70 }),
      some('gravel', 'gravel_walk', [2, 6, 4], { pitch: [-2, 0], lowpassHz: 1200, gainDb: [-8, -6], holdMs: 80, decayMs: 50 }),
    ],
    // A heavy boot digs in and kicks a few stones back.
    [
      some('gravel', 'gravel_run', [3, 5, 4, 6, 1], { ...lead, highpassHz: 50, durationMs: 330, fadeOutMs: 70 }),
      some('gravel', 'gravel_field', [4, 7, 12], { pitch: [0, 2], highpassHz: 900, gainDb: [-6, -4], holdMs: 90, decayMs: 60 }),
      some('dirt', 'soil_run', [5, 2, 3], { pitch: [-2, 0], lowpassHz: 500, gainDb: [-5, -3], holdMs: 80, decayMs: 45 }),
    ],
  ] },
  'run-grass': { designs: [
    // A boot thumps firm turf and brushes through the blades.
    [
      [...some('grass', 'grass_run', [3, 1], { ...lead, highpassHz: 45, durationMs: 300, fadeOutMs: 70 }), ...some('grass', 'grass_walk', [5, 3, 1], { ...lead, highpassHz: 45, holdMs: 140, decayMs: 80, durationMs: 300, fadeOutMs: 70 })],
      some('grass', 'grass_walk', [6, 8, 2], { pitch: [0, 2], highpassHz: 900, gainDb: [-8, -6], holdMs: 100, decayMs: 60 }),
    ],
    // A quick stride through long dry grass. The blades whip past the shoe.
    [
      some('grass', 'grass_dirt_step', [3, 1, 6, 4, 2], { ...lead, highpassHz: 80, holdMs: 130, decayMs: 80, durationMs: 300, fadeOutMs: 80 }),
      some('grass', 'grass_run', [3, 1, 2], { pitch: [-2, 0], lowpassHz: 1200, gainDb: [-1, 1], holdMs: 90, decayMs: 50 }),
    ],
    // A runner cuts across a pasture. Short blades tear and crackle under the toe.
    [
      some('grass', 'pasture_step', [5, 2, 1, 3], { ...lead, highpassHz: 70, holdMs: 140, decayMs: 80, durationMs: 320, fadeOutMs: 80 }),
      some('grass', 'grass_run', [1, 3], { pitch: [-2, 0], lowpassHz: 1500, gainDb: [-3, -1], holdMs: 90, decayMs: 50 }),
      weight.map(layer => ({ ...layer, gainDb: [-15, -13], holdMs: 60, decayMs: 40 })),
    ],
  ] },
  'run-dirt': { oneSet: true, designs: [
    // A sneaker pounds dry soil at a run.
    [
      some('dirt', 'soil_run', [10, 7, 6, 9, 1, 8], { ...lead, highpassHz: 45, holdMs: 120, decayMs: 60, durationMs: 260, fadeOutMs: 60 }),
      weight.map(layer => ({ ...layer, gainDb: [-13, -11], holdMs: 60, decayMs: 40 })),
    ],
    // A boot hits gritty earth and a few small stones jump.
    [
      some('dirt', 'gritty_run', [2, 3, 5, 4], { ...lead, highpassHz: 45, holdMs: 150, decayMs: 80, durationMs: 320, fadeOutMs: 70 }),
      some('dirt', 'soil_run', [5, 2, 3], { pitch: [-2, 0], lowpassHz: 1500, gainDb: [-5, -3], holdMs: 80, decayMs: 45 }),
    ],
    // A tennis shoe slaps a packed dirt path and drags off the toe.
    [
      some('dirt', 'dirt_run_tennis_shoe', [8, 1, 9, 6, 3, 4], { ...lead, highpassHz: 60, holdMs: 130, decayMs: 60, durationMs: 250, fadeOutMs: 60 }),
      some('dirt', 'gritty_run', [1, 5, 2], { pitch: [-1, 1], highpassHz: 1200, gainDb: [-8, -6], holdMs: 90, decayMs: 50 }),
    ],
  ] },
  'land-gravel': { designs: [
    // Both boots crash into loose gravel.
    [
      all([boots('gravel_landing_01', 6), boots('gravel_landing_05', 6), boots('gravel_landing_02', 7), boots('gravel_landing_03', 6)], { pitch: [-1, 0.6], highpassHz: 45, durationMs: 440, fadeOutMs: 90 }),
      some('gravel', 'gravel_run', [3, 1, 6], { pitch: [-1, 1], gainDb: [-5, -3], atMs: [6, 16], durationMs: 330, fadeOutMs: 80 }),
      weight, nylon,
    ],
    // One hard jump onto a gravel path. The stones pack down at once.
    [
      some('gravel', 'gravel_jump_landing_a', [1], { ...lead, highpassHz: 40, durationMs: 330, fadeOutMs: 80 }),
      some('gravel', 'gravel_walk', [2, 5, 7, 3], { pitch: [-1, 1], gainDb: [-4, -2], atMs: [5, 16], durationMs: 360, fadeOutMs: 90 }),
      weight, leather,
    ],
    // Two feet skid to a stop and spray small stones.
    [
      some('gravel', 'gravel_field', [9, 11, 3, 8], { pitch: [-2, 0], highpassHz: 50, holdMs: 170, decayMs: 80, durationMs: 360, fadeOutMs: 80 }),
      some('gravel', 'gravel_field', [1, 13, 4], { pitch: [-1, 1], gainDb: [-3, -1], atMs: [12, 26], holdMs: 170, decayMs: 90, durationMs: 380, fadeOutMs: 90 }),
      all([scuff('gravel_scuff_03', 9), scuff('gravel_scuff_07', 9), scuff('gravel_scuff_01', 6), scuff('gravel_scuff_12', 9)], { atMs: [30, 55], highpassHz: 300, pitch: [-1, 1], gainDb: [-6, -4], durationMs: 460, fadeOutMs: 140 }),
      weight.map(layer => ({ ...layer, gainDb: [-9, -7] })),
    ],
  ] },
  'land-grass': { designs: [
    // Boots land flat on dry grass over firm ground.
    [
      all([boots('grass_landing_08', 3), boots('grass_landing_07', 10), boots('grass_landing_02', 3), boots('grass_landing_06', 7)], { pitch: [-1, 0.6], highpassHz: 45, durationMs: 460, fadeOutMs: 100 }),
      some('grass', 'grass_walk', [6, 8, 4], { pitch: [-1, 1], highpassHz: 500, gainDb: [-8, -6], holdMs: 120, decayMs: 70 }),
      weight, leather,
    ],
    // Both feet drop into long dry grass that crackles down.
    [
      some('grass', 'grass_dirt_step', [3, 1, 4, 6], { pitch: [-2, 0], highpassHz: 60, holdMs: 150, decayMs: 110, durationMs: 400, fadeOutMs: 120 }),
      all([boots('grass_landing_04', 24), boots('grass_landing_03', 6), boots('grass_landing_09', 50)], { pitch: [-2, 0], highpassHz: 40, lowpassHz: 1500, gainDb: [-1, 1], holdMs: 110, decayMs: 70 }),
      weight.map(layer => ({ ...layer, gainDb: [-9, -7] })), nylon,
    ],
    // A runner's heels thud into soft turf, one just after the other.
    [
      some('grass', 'grass_run', [1, 2, 3], { pitch: [-2, 0], highpassHz: 40, durationMs: 330, fadeOutMs: 80 }),
      [...some('grass', 'grass_run', [3, 1], { pitch: [-1, 1] }), ...some('grass', 'grass_walk', [5, 1], { pitch: [-1, 1] })].map(layer => ({ ...layer, gainDb: [-3, -1], atMs: [16, 32], durationMs: 330, fadeOutMs: 80 })),
      weight.map(layer => ({ ...layer, gainDb: [-8, -6] })), leather,
    ],
  ] },
  'land-sand': { designs: [
    // Boots sink into deep sand with a dull thud.
    [
      all([boots('sand_landing_03', 20), boots('sand_landing_02', 10), boots('sand_landing_05', 15), boots('sand_landing_01', 14)], { pitch: [-1.5, 0.5], highpassHz: 40, durationMs: 460, fadeOutMs: 100 }),
      some('sand', 'sand_boot', [6, 9, 11], { pitch: [-2, 0], gainDb: [-7, -5], atMs: [4, 12], holdMs: 160, decayMs: 100 }),
      weight, nylon,
    ],
    // Two feet punch into damp, packed sand near the water.
    [
      wetSand([5, 3, 8, 10], { pitch: [-2, 0], highpassHz: 45, holdMs: 130, decayMs: 70, durationMs: 360, fadeOutMs: 70 }),
      wetSand([7, 1, 9], { pitch: [-1, 1], gainDb: [-3, -1], atMs: [9, 22], holdMs: 130, decayMs: 70, durationMs: 360, fadeOutMs: 70 }),
      weight.map(layer => ({ ...layer, gainDb: [-9, -7] })), leather,
    ],
    // A landing on a dry dune. Loose sand spills away from the shoes.
    [
      [...some('sand', 'dry_sand_a', [4, 1, 5], { pitch: [-2, 0], highpassHz: 120, holdMs: 130, decayMs: 140, durationMs: 520, fadeOutMs: 170 }), ...some('sand', 'dry_sand_b', [1], { pitch: [-2, 0], highpassHz: 120, durationMs: 420, fadeOutMs: 120 })],
      all([boots('sand_landing_04', 30), boots('sand_landing_01', 14), boots('sand_landing_03', 20)], { pitch: [-3, -1], lowpassHz: 1400, gainDb: [-3, -1], holdMs: 90, decayMs: 60 }),
      sand([1, 3, 12], { pitch: [-1, 1], highpassHz: 400, gainDb: [-4, -2], atMs: [6, 20], holdMs: 170, decayMs: 110 }),
      weight, nylon,
    ],
  ] },
  'footstep-rubble': { designs: [
    // Broken tile and plaster crunch under a shoe.
    [
      some('rubble', 'tile_debris', [1, 3, 8, 4, 10, 6], { ...lead, highpassHz: 60, holdMs: 130, decayMs: 70, durationMs: 300, fadeOutMs: 70 }),
      some('rubble', 'boot_on_stones_walk', [2, 4, 5], { pitch: [-2, 0], gainDb: [-8, -6], holdMs: 90, decayMs: 50 }),
    ],
    // A boot shifts stones that knock together.
    [
      some('rubble', 'boot_on_stones_walk', [1, 3, 5, 4, 2], { ...lead, highpassHz: 50, holdMs: 230, decayMs: 110, durationMs: 420, fadeOutMs: 100 }),
      all([lib('boot-on-small-rocks')('boot_drag_rocks_05', 70), lib('boot-on-small-rocks')('boot_drag_rocks_04', 60), lib('boot-on-small-rocks')('boot_drag_rocks_10', 145), lib('boot-on-small-rocks')('boot_drag_rocks_08', 70)], { atMs: [40, 80], pitch: [-1, 2], gainDb: [-5, -3], fadeInMs: 10, holdMs: 130, decayMs: 90, durationMs: 300, fadeOutMs: 90 }),
    ],
    // A quick step on loose lumps. One rolls away behind the heel.
    [
      some('dirt', 'gritty_run', [2, 5, 1, 3, 4], { ...lead, highpassHz: 50, holdMs: 60, decayMs: 35, durationMs: 260, fadeOutMs: 70 }),
      some('rubble', 'boot_on_stones_run', [1, 2], { pitch: [-1, 1], gainDb: [-3, -1], holdMs: 60, decayMs: 40, durationMs: 260, fadeOutMs: 70 }),
      some('rock', 'small_stones_fall', [3, 7, 1, 6], { atMs: [80, 120], pitch: [-2, 0], gainDb: [-6, -4], fadeInMs: 5, holdMs: 200, decayMs: 130, durationMs: 420, fadeOutMs: 140 }),
    ],
  ] },
  'footstep-broken-glass': { designs: [
    // A shoe comes down on loose shards. They crack, clink and slide.
    [
      some('glass', 'walk_on_broken_glass', [1, 9, 10, 2, 3, 7], { pitch: [-0.3, 1], highpassHz: 90 }),
      some('sneaker', 'sneaker_stone', [1, 5, 9], { pitch: [-2, 0], lowpassHz: 700, gainDb: [-14, -12], holdMs: 60, decayMs: 40 }),
    ],
    // Glass crunches on a cement floor and small pieces skitter away.
    [
      some('glass', 'glass_on_cement', [5, 2, 7, 1], { pitch: [-0.3, 1], highpassHz: 90 }),
      some('glass', 'walk_on_broken_glass', [6, 4, 7], { pitch: [0, 1.5], highpassHz: 1500, gainDb: [-6, -4] }),
      some('boots', 'boot_concrete', [3, 9, 1], { pitch: [-2, 0], lowpassHz: 500, gainDb: [-9, -7], holdMs: 60, decayMs: 40 }),
    ],
    // A sole grinds a layer of small pieces into the floor.
    [
      some('glass', 'glass_floor', [4, 6, 8, 5, 11, 3], { pitch: [0, 1], highpassHz: 380 }),
      some('glass', 'glass_on_cement', [2, 8, 3, 10], { pitch: [0, 2], highpassHz: 1500, gainDb: [-2, 0] }),
    ],
  ] },
  'footstep-twigs': { designs: [
    // A dry twig snaps under the foot and smaller ones crackle.
    [
      some('twigs', 'twigs_underfoot', [6, 1, 10, 8, 12, 5], { ...lead, highpassHz: 90, holdMs: 220, decayMs: 80, durationMs: 330, fadeOutMs: 70 }),
      some('twigs', 'bark_boot', [2, 4, 10], { pitch: [-2, 0], gainDb: [-6, -4], holdMs: 100, decayMs: 60 }),
    ],
    // A boot treads on bark and rotten sticks.
    [
      some('twigs', 'bark_boot', [7, 6, 9, 5, 1], { ...lead, highpassHz: 50, durationMs: 360, fadeOutMs: 80 }),
      some('twigs', 'twigs_underfoot', [2, 13, 11, 3], { pitch: [-1, 2], highpassHz: 600, gainDb: [-9, -7], holdMs: 160, decayMs: 70 }),
    ],
    // A thick dry stick breaks clean under a boot.
    [
      some('twigs', 'twig_snap', [1, 3, 9, 2, 7, 8], { ...lead, highpassHz: 90, holdMs: 120, decayMs: 80, durationMs: 330, fadeOutMs: 90 }),
      some('twigs', 'bark_boot', [10, 3, 4, 8], { pitch: [-2, 0], gainDb: [-3, -1], holdMs: 130, decayMs: 80, durationMs: 360, fadeOutMs: 90 }),
    ],
  ] },
  'footstep-wood-stairs': { designs: [
    // A shoe steps up onto a hollow wooden tread.
    [
      some('stairs', 'wood_stairs_a', [3, 2, 4, 1, 6], { ...lead, highpassHz: 50, durationMs: 330, fadeOutMs: 70 }),
      some('planks', 'plank_boot', [6, 11, 4], { pitch: [-2, 0], lowpassHz: 700, gainDb: [-7, -5], holdMs: 110, decayMs: 60 }),
    ],
    // Going down porch steps. The heel knocks, the sole follows and the tread gives a little.
    [
      some('stairs', 'wood_stairs_b', [5, 10, 7, 2, 9, 8], { ...lead, highpassHz: 45, durationMs: 340, fadeOutMs: 90 }),
      some('creaky', 'creaky_floor_step', [3, 7, 4, 8], { pitch: [-1, 1], highpassHz: 300, gainDb: [-9, -7], atMs: [2, 14], holdMs: 160, decayMs: 80 }),
    ],
    // A hard city shoe on an old staircase indoors. The stairwell answers.
    [
      some('boots', 'city_shoe_wood', [1, 3, 2], { ...lead, highpassHz: 50, durationMs: 300, fadeOutMs: 70 }),
      some('stairs', 'creaky_staircase', [2, 6, 1, 7], { pitch: [-1, 1], gainDb: [-9, -7], holdMs: 160, decayMs: 100, durationMs: 360, fadeOutMs: 100 }),
      some('planks', 'plank_boot', [2, 12, 9], { pitch: [0, 2], highpassHz: 500, gainDb: [-4, -2], holdMs: 60, decayMs: 40 }),
    ],
  ] },
  'footstep-linoleum': { oneSet: true, designs: [
    // A leather sole taps a smooth kitchen floor.
    [
      some('linoleum', 'shoe_lino', [2, 4, 7, 5, 9, 1], { ...lead, highpassHz: 60, holdMs: 100, decayMs: 60, durationMs: 270, fadeOutMs: 60 }),
      some('linoleum', 'sport_shoe_lino_run', [1, 5, 8], { pitch: [-2, 0], lowpassHz: 1500, gainDb: [-7, -5], holdMs: 50, decayMs: 40 }),
    ],
    // A hard heel knocks on a vinyl floor in a corridor.
    [
      some('linoleum', 'hard_sole_pvc', [2, 6, 3, 4, 9, 7], { ...lead, highpassHz: 60, holdMs: 150, decayMs: 90, durationMs: 340, fadeOutMs: 80 }),
      some('linoleum', 'shoe_lino', [3, 6, 10], { pitch: [-1, 1], highpassHz: 700, gainDb: [-9, -7], holdMs: 60, decayMs: 40 }),
    ],
    // A sport shoe hurries past, heel then toe.
    [
      some('linoleum', 'sport_shoe_lino_run', [3, 9, 4, 6, 2, 10], { ...lead, highpassHz: 60, durationMs: 260, fadeOutMs: 60 }),
      some('linoleum', 'shoe_lino', [8, 11, 12], { pitch: [-3, -1], lowpassHz: 1300, gainDb: [-3, -1], holdMs: 70, decayMs: 45 }),
    ],
  ] },
  'land-snow': { designs: [
    // Both boots drop into packed snow and crush it down.
    [
      some('snow', 'snow_block_set_down', [1], { pitch: [-1, 0.8], highpassHz: 40, durationMs: 430, fadeOutMs: 110 }),
      some('snow', 'snow_boot', [4, 7, 9, 2], { pitch: [-1, 1], atMs: [4, 16], gainDb: [-3, -1], holdMs: 120, decayMs: 100, durationMs: 400, fadeOutMs: 100 }),
      weight.map(layer => ({ ...layer, gainDb: [-11, -9] })), nylon,
    ],
    // Two feet pack fresh snow, one just after the other.
    [
      some('snow', 'snow_boot', [3, 5, 6, 8, 1], { pitch: [-2, 0], highpassHz: 40, holdMs: 130, decayMs: 110, durationMs: 420, fadeOutMs: 110 }),
      some('snow', 'snow_boot', [4, 7, 9, 2], { pitch: [-1, 1], atMs: [18, 34], gainDb: [-2, 0], holdMs: 110, decayMs: 100, durationMs: 380, fadeOutMs: 100 }),
      weight.map(layer => ({ ...layer, gainDb: [-8, -6] })), leather,
    ],
    // A hard landing through a thin layer of snow. Lumps scatter over the ground.
    [
      some('snow', 'snow_impact_on_cement', [1], { pitch: [-1, 1], highpassHz: 40, holdMs: 380, decayMs: 260, durationMs: 780, fadeOutMs: 240 }),
      some('snow', 'icy_snow_crunch', [1, 5, 4, 2], { pitch: [-2, 0], gainDb: [-7, -5], atMs: [6, 20], holdMs: 160, decayMs: 100, durationMs: 380, fadeOutMs: 110 }),
      weight.map(layer => ({ ...layer, gainDb: [-9, -7] })),
    ],
  ] },
  'crouch-rustle': { designs: [
    // Jeans and a shirt fold as someone drops into a crouch.
    [
      [take('cloth')('shirt_jeans_move_07', { startMs: 70 }), take('cloth')('shirt_jeans_move_10', { startMs: 4 }), take('cloth')('shirt_jeans_move_04', { startMs: 30 })].map(layer => ({ ...lead, highpassHz: 90, fadeInMs: 8, holdMs: 130, decayMs: 90, durationMs: 420, fadeOutMs: 140, ...layer })),
      all([jacket('leather_jacket_move_03', 150), jacket('leather_jacket_move_01', 100), jacket('leather_jacket_move_04', 110)], { pitch: [-2, 1], gainDb: [-7, -5], atMs: [40, 90], fadeInMs: 10, holdMs: 90, decayMs: 70 }),
      some('sneaker', 'sneaker_stone', [1, 4, 3], { pitch: [-1, 1], atMs: [150, 190], highpassHz: 400, gainDb: [-15, -12], holdMs: 60, decayMs: 40 }),
    ],
    // A leather jacket creases and one knee comes down on the floor.
    [
      all([jacket('leather_jacket_move_02', 136), jacket('leather_jacket_move_01', 55), jacket('leather_jacket_move_04', 78), jacket('leather_jacket_move_06', 78)], { ...lead, fadeInMs: 8, holdMs: 160, decayMs: 100, durationMs: 460, fadeOutMs: 170 }),
      [take('cloth')('shirt_jeans_move_06', { startMs: 120 }), take('cloth')('shirt_jeans_move_05', { startMs: 20 }), take('cloth')('shirt_jeans_move_01', { startMs: 60 })].map(layer => ({ ...layer, pitch: [-3, -1], atMs: [20, 60], gainDb: [-8, -6], fadeInMs: 20, holdMs: 120, decayMs: 100, durationMs: 420, fadeOutMs: 140 })),
      weight.map(layer => ({ ...layer, atMs: [170, 230], pitch: [0, 2], lowpassHz: 600, gainDb: [-10, -8], holdMs: 50, decayMs: 40 })),
    ],
    // A quick duck. The shirt snaps tight, then the trousers follow.
    [
      some('cloth', 'cloth_quick_move', [2, 6, 4, 3], { ...lead, highpassHz: 80, holdMs: 170, decayMs: 90, durationMs: 340, fadeOutMs: 110 }),
      [take('cloth')('shirt_jeans_move_04', { startMs: 30 }), take('cloth')('shirt_jeans_move_10', { startMs: 4 }), take('cloth')('shirt_jeans_move_07', { startMs: 70 })].map(layer => ({ ...layer, pitch: [-2, 1], atMs: [80, 130], gainDb: [-7, -5], fadeInMs: 14, holdMs: 110, decayMs: 90, durationMs: 340, fadeOutMs: 130 })),
    ],
  ] },
  'crawl': { oneSet: true, designs: [
    // An elbow and a knee push forward through dry twigs.
    [
      some('crawl', 'crawl_twigs', [4, 7, 1, 3, 5], { ...lead, highpassHz: 60, holdMs: 520, decayMs: 160, durationMs: 780, fadeOutMs: 200 }),
      weight.map(layer => ({ ...layer, gainDb: [-15, -13], holdMs: 70, decayMs: 40 })),
      all([jacket('jacket_move_02', 230), jacket('jacket_move_01', 320), jacket('leather_jacket_move_03', 100)], { atMs: [140, 220], durationMs: 420, fadeInMs: 40, fadeOutMs: 180, pitch: [-2, 1], gainDb: [-10, -7] }),
    ],
    // A body drags itself through long grass.
    [
      some('crawl', 'crawl_grass', [5, 4, 2, 3], { ...lead, highpassHz: 60, holdMs: 560, decayMs: 160, durationMs: 820, fadeOutMs: 220 }),
      all([boots('grass_landing_02', 3), boots('grass_landing_06', 7), boots('grass_landing_03', 6)], { pitch: [-2, 0], gainDb: [-7, -5], holdMs: 100, decayMs: 70 }),
      all([jacket('leather_jacket_move_04', 85), jacket('leather_jacket_move_01', 60), jacket('jacket_move_03', 226)], { atMs: [180, 280], durationMs: 340, fadeInMs: 30, fadeOutMs: 160, pitch: [-2, 1], gainDb: [-10, -7] }),
    ],
    // A palm and a knee shuffle over gritty concrete, clothes dragging behind.
    [
      some('hands', 'hand_on_dirty_concrete', [2, 3, 1, 4], { ...lead, highpassHz: 90, holdMs: 220, decayMs: 100, durationMs: 420, fadeOutMs: 110 }),
      all([scuff('gravel_scrape_04', 60), scuff('gravel_scrape_08', 60), scuff('gravel_scrape_03', 70)], { atMs: [130, 190], pitch: [-2, 0], fadeInMs: 12, gainDb: [-13, -10], holdMs: 180, decayMs: 120, durationMs: 420, fadeOutMs: 140 }),
      weight.map(layer => ({ ...layer, atMs: [200, 260], gainDb: [-9, -7], holdMs: 70, decayMs: 40 })),
      [take('cloth')('shirt_jeans_move_05', { startMs: 20 }), take('cloth')('shirt_jeans_move_01', { startMs: 60 }), take('cloth')('shirt_jeans_move_10', { startMs: 4 })].map(layer => ({ ...layer, atMs: [90, 150], pitch: [-2, 1], gainDb: [-18, -15], fadeInMs: 25, holdMs: 180, decayMs: 160, durationMs: 520, fadeOutMs: 200 })),
    ],
  ] },
  'vault-over': { designs: [
    // Two hands slap down on a stone wall, the jacket swings over and a shoe brushes the top.
    [
      some('hands', 'wall_slap', [2, 3, 4], { ...lead, highpassHz: 70, holdMs: 90, decayMs: 50 }),
      some('hands', 'wall_slap', [4, 1, 3], { pitch: [-2, 0], atMs: [24, 46], gainDb: [-6, -3], highpassHz: 90 }),
      some('hands', 'hand_slam_concrete', [1], { pitch: [-1, 2], lowpassHz: 1200, gainDb: [-3, -1], holdMs: 90, decayMs: 60 }),
      all([jacket('leather_jacket_move_02', 120), jacket('leather_jacket_move_01', 20), jacket('leather_jacket_move_04', 40)], { atMs: [90, 130], durationMs: 400, fadeInMs: 25, fadeOutMs: 170, pitch: [-1, 1], gainDb: [-9, -7] }),
      some('slip', 'shoe_scrape_concrete', [3, 1, 6], { atMs: [190, 250], pitch: [-2, 0], gainDb: [-13, -11], fadeInMs: 6 }),
    ],
    // A hard palm on a rough concrete ledge with grit under it. A nylon jacket follows.
    [
      all([lib('hands-on-wall')('hand_slap_wall_04', 7), lib('hands-on-wall')('hand_slap_wall_03', 7), lib('hands-on-wall')('hand_slap_wall_05', 7)], { ...lead, highpassHz: 60, holdMs: 110, decayMs: 70 }),
      some('hands', 'hand_slam_concrete', [1], { pitch: [-2, 1], gainDb: [-5, -2], atMs: [0, 14], holdMs: 90, decayMs: 60 }),
      some('hands', 'hand_on_dirty_concrete', [2, 3, 1], { pitch: [-1, 1], atMs: [8, 22], highpassHz: 400, gainDb: [-9, -7], holdMs: 200, decayMs: 90 }),
      all([jacket('jacket_move_02', 230), jacket('jacket_move_01', 300), jacket('jacket_move_04', 184)], { atMs: [90, 130], durationMs: 400, fadeInMs: 25, fadeOutMs: 170, pitch: [-1, 2], gainDb: [-13, -10] }),
      all([scuff('gravel_scrape_04', 60), scuff('gravel_scrape_08', 60), scuff('gravel_scrape_03', 70)], { atMs: [190, 250], highpassHz: 250, pitch: [0, 3], fadeInMs: 15, holdMs: 140, decayMs: 80, gainDb: [-9, -7] }),
    ],
    // Hands catch a metal railing. It rings while the legs swing over.
    [
      all([lib('metal-ladder')('ladder_rung_grip_07', 7), lib('metal-ladder')('ladder_rung_grip_11', 7), lib('metal-ladder')('ladder_rung_grip_08', 7)], { pitch: [-0.5, 0.8], highpassHz: 70, holdMs: 260, decayMs: 170, durationMs: 620, fadeOutMs: 200 }),
      some('hands', 'wall_slap', [2, 4], { pitch: [-3, -1], gainDb: [-3, -1], holdMs: 50, decayMs: 30 }),
      [take('cloth')('shirt_jeans_move_07', { startMs: 60 }), take('cloth')('shirt_jeans_move_06', { startMs: 140 }), take('cloth')('shirt_jeans_move_10', { startMs: 4 })].map(layer => ({ ...layer, atMs: [90, 130], durationMs: 400, fadeInMs: 25, fadeOutMs: 180, pitch: [-1, 1], gainDb: [-13, -10] })),
      some('sneaker', 'sneaker_tile', [4, 5, 10], { atMs: [250, 310], pitch: [-2, 0], gainDb: [-13, -10], holdMs: 60, decayMs: 40 }),
    ],
  ] },
  'footstep-armored': { oneSet: true, designs: [
    // A steel boot comes down on stone and the leg plates clank after it.
    [
      some('boots', 'boot_concrete', [3, 9, 1, 5, 8], { ...lead, highpassHz: 45, holdMs: 120, decayMs: 70, durationMs: 330, fadeOutMs: 70 }),
      [lib('plate-armour')('plate_armour_move_04', 6), lib('plate-armour')('plate_armour_move_06', 6), lib('plate-armour')('plate_armour_move_02', 4), lib('plate-armour')('plate_armour_move_05', 7), lib('plate-armour')('plate_armour_move_10', 7)].map(layer => ({ ...layer, atMs: [6, 22], pitch: [-1.5, 1], gainDb: [-3, -1], holdMs: 240, decayMs: 130, durationMs: 500, fadeOutMs: 140 })),
      all([lib('metal-floor-footsteps')('boot_on_metal_floor_01', 7), lib('metal-floor-footsteps')('boot_on_metal_floor_02', 6)], { pitch: [-2, 0], lowpassHz: 1600, gainDb: [-8, -6], holdMs: 60, decayMs: 40 }),
    ],
    // A mail shirt jingles over a hard sole.
    [
      some('tile', 'tile_boot_run', [9, 1, 6, 3, 2], { ...lead, highpassHz: 45, durationMs: 260, fadeOutMs: 60 }),
      [lib('chainmail')('chainmail_handle_08', 7), lib('chainmail')('chainmail_handle_03', 0), lib('chainmail')('chainmail_handle_02', 6), lib('chainmail')('chainmail_handle_04', 0)].map(layer => ({ ...layer, atMs: [4, 20], pitch: [-3, -1], gainDb: [-8, -6], holdMs: 200, decayMs: 110, durationMs: 380, fadeOutMs: 120 })),
      all([lib('chainmail')('chainmail_handle_07', 0), lib('chainmail')('chainmail_handle_09', 7), lib('chainmail')('chainmail_handle_05', 7)], { atMs: [30, 70], pitch: [-4, -2], gainDb: [-13, -11] }),
      weight.map(layer => ({ ...layer, gainDb: [-14, -12], holdMs: 60, decayMs: 40 })),
    ],
    // A knight walks on hard ground. Small plates tick against each other after the heel.
    [
      some('armour', 'knight_step_hard', [2, 6, 5, 3, 1, 8], { ...lead, highpassHz: 45, durationMs: 360, fadeOutMs: 90 }),
      [lib('plate-armour')('plate_armour_move_03', 6), lib('plate-armour')('plate_armour_move_07', 6), lib('plate-armour')('plate_armour_move_08', 6), lib('plate-armour')('plate_armour_move_09', 6)].map(layer => ({ ...layer, atMs: [30, 60], pitch: [0, 3], highpassHz: 400, gainDb: [-9, -7], holdMs: 180, decayMs: 110, durationMs: 400, fadeOutMs: 120 })),
      weight.map(layer => ({ ...layer, gainDb: [-12, -10], holdMs: 70, decayMs: 40 })),
    ],
  ] },
  'footstep-tile': { designs: [
    // A hard leather sole on ceramic tile, heel then toe.
    [
      some('tile', 'dark_shoe_tile', [1, 3, 5, 6, 9, 2], { ...lead, highpassHz: 60, holdMs: 120, decayMs: 70, durationMs: 300, fadeOutMs: 70 }),
      some('tile', 'tile_boot_run', [3, 7, 2], { pitch: [0, 2], highpassHz: 900, gainDb: [-8, -6], holdMs: 40, decayMs: 30 }),
    ],
    // A boot steps on floor tiles with a little grit on them.
    [
      some('tile', 'tile_boot', [5, 3, 6, 8, 2, 4], { ...lead, highpassHz: 50, durationMs: 330, fadeOutMs: 80 }),
      some('sneaker', 'sneaker_tile', [4, 1, 10], { pitch: [-1, 1], highpassHz: 1200, gainDb: [-10, -8], holdMs: 40, decayMs: 30 }),
    ],
    // A rubber sole taps a smooth tile floor.
    [
      [...some('tile', 'tile_rubber_shoe_b', [1], lead), ...some('tile', 'tile_rubber_shoe', [1], lead), ...some('tile', 'tile_rubber_shoe_c', [1], lead)].map(layer => ({ ...layer, highpassHz: 60, holdMs: 140, decayMs: 80, durationMs: 340, fadeOutMs: 80 })),
      some('tile', 'dark_shoe_tile', [10, 11, 12, 7], { pitch: [-1, 1], gainDb: [-8, -6], holdMs: 60, decayMs: 40 }),
    ],
  ] },
  'land-carpet': { designs: [
    // Two leather boots thump onto carpet over a wooden floor.
    [
      all([lib('carpet-footsteps')('boot_on_carpet_04', 13), lib('carpet-footsteps')('boot_on_carpet_02', 10), lib('carpet-footsteps')('boot_on_carpet_01', 10)], { pitch: [-2, 0], highpassHz: 50, holdMs: 130, decayMs: 60, durationMs: 340, fadeOutMs: 60 }),
      all([lib('carpet-footsteps')('boot_on_carpet_05', 10), lib('carpet-footsteps')('boot_on_carpet_03', 16)], { pitch: [-2, 0], gainDb: [-5, -3], atMs: [7, 18], holdMs: 100, decayMs: 50, durationMs: 300, fadeOutMs: 60 }),
      weight.map(layer => ({ ...layer, gainDb: [-9, -7] })), leather,
    ],
    // Sneakers land softly. The floor under the rug takes the weight.
    [
      some('carpet', 'sneaker_carpet', [1, 5, 3, 6], { pitch: [0, 1.5], highpassHz: 170, holdMs: 100, decayMs: 50, durationMs: 230, fadeOutMs: 50 }),
      some('carpet', 'sneaker_carpet', [2, 4, 7], { pitch: [-1, 1], gainDb: [-4, -2], atMs: [6, 16], holdMs: 90, decayMs: 50, durationMs: 220, fadeOutMs: 50 }),
      [0, 1, 3].map(n => ({ source: `kenney/impact/footstep_carpet_00${n}.ogg`, startMs: 0, fadeInMs: 2, gainDb: [-3, -1], pitch: [-1, 1] })),
      weight.map(layer => ({ ...layer, gainDb: [-11, -9] })), nylon,
    ],
    // Boots hit a thin rug on a hard deck, close and dull, with the room barely answering.
    [
      some('carpet', 'boot_rug', [2, 6, 3, 4], { pitch: [-1.5, 0], highpassHz: 45, holdMs: 120, decayMs: 70, durationMs: 300, fadeOutMs: 70 }),
      some('carpet', 'boot_rug', [7, 1, 5], { pitch: [-1, 1], gainDb: [-3, -1], atMs: [8, 20], holdMs: 100, decayMs: 60, durationMs: 280, fadeOutMs: 60 }),
      some('carpet', 'sneaker_carpet', [2, 4, 7], { pitch: [-1, 1], highpassHz: 700, gainDb: [-7, -5], holdMs: 90, decayMs: 50 }),
      leather,
    ],
  ] },
  'land-metal': { designs: [
    // Both boots slam onto a loose steel grate and it rings.
    [
      some('metal', 'sidewalk_grate', [6, 4, 5, 3], { pitch: [-0.8, 0.5], highpassHz: 45, holdMs: 330, decayMs: 260, durationMs: 1000, fadeOutMs: 250 }),
      some('metal', 'deck_boot_a', [5, 1, 2], { pitch: [-2, 0], gainDb: [-2, 0], durationMs: 420, fadeOutMs: 100 }),
      some('metal', 'deck_boot_b', [4, 3, 6], { pitch: [-2, 0], atMs: [8, 20], gainDb: [-6, -4], durationMs: 420, fadeOutMs: 100 }),
      nylon,
    ],
    // Boots drop onto a hollow steel deck. The plate booms and sings.
    [
      some('metal', 'deck_boot_a', [1, 5, 2, 6], { pitch: [-1.5, 0], highpassHz: 40, durationMs: 500, fadeOutMs: 120 }),
      all([lib('metal-sheet')('metal_sheet_hit_03', 10), lib('metal-sheet')('metal_sheet_hit_01', 8), lib('metal-sheet')('metal_sheet_hit_05', 11)], { pitch: [-1, 1], highpassHz: 250, gainDb: [-5, -3], holdMs: 260, decayMs: 260, durationMs: 900, fadeOutMs: 250 }),
      some('metal', 'deck_boot_b', [3, 5, 1], { pitch: [-1, 1], atMs: [7, 18], gainDb: [-4, -2], durationMs: 480, fadeOutMs: 120 }),
      weight, leather,
    ],
    // A jump down onto a fire escape landing. The whole platform rattles.
    [
      [...some('metal', 'jump_on_metal_a', [1]), ...some('metal', 'jump_on_metal_b', [1, 2])].map(layer => ({ ...layer, pitch: [-0.8, 0.8], highpassHz: 45, durationMs: 620, fadeOutMs: 160 })),
      some('metal', 'fire_escape', [7, 3, 8, 2], { pitch: [-1, 1], gainDb: [-1, 1], atMs: [0, 6], durationMs: 460, fadeOutMs: 130 }),
      some('metal', 'grate_shoe', [9, 7, 10], { pitch: [-1, 1], highpassHz: 500, gainDb: [-5, -3], atMs: [10, 24], durationMs: 420, fadeOutMs: 120 }),
      weight.map(layer => ({ ...layer, gainDb: [-12, -10] })), nylon,
    ],
  ] },
  'land-water': { designs: [
    // Someone jumps into waist-deep water. It bursts up and falls back.
    [
      some('water', 'jump_into_water', [1, 2, 3], { ...lead, highpassHz: 40, holdMs: 650, decayMs: 480, durationMs: 1900, fadeOutMs: 700 }),
      some('wet', 'puddle_stamp', [1, 3, 6], { pitch: [-3, -1], gainDb: [-5, -3], durationMs: 400, fadeOutMs: 100 }),
      weight.map(layer => ({ ...layer, gainDb: [-15, -13] })),
    ],
    // A cannonball into a pool. A deep plunge, then the spray rains down.
    [
      some('water', 'cannonball_pool', [1], { ...lead, highpassHz: 35, durationMs: 2000, holdMs: 750, decayMs: 600, fadeOutMs: 700 }),
      some('water', 'jump_into_water', [2, 3, 1], { pitch: [-2, 0], gainDb: [-8, -6], holdMs: 200, decayMs: 200, durationMs: 700, fadeOutMs: 250 }),
    ],
    // A jump into a lake. The water closes and a second wave slaps up.
    [
      some('water', 'jump_into_lake', [1, 2], { ...lead, highpassHz: 35, durationMs: 1800, holdMs: 560, decayMs: 460, fadeOutMs: 600 }),
      some('wet', 'puddle_stamp', [4, 5, 2], { pitch: [-3, -1], gainDb: [-6, -4], durationMs: 400, fadeOutMs: 100 }),
      weight.map(layer => ({ ...layer, gainDb: [-15, -13] })),
    ],
  ] },
  'sneaker-squeak': { designs: [
    // A rubber sole twists on marble and chirps.
    [
      some('shoe-squeak', 'squeak_marble', [16, 2, 8, 15, 10], { ...lead, highpassHz: 90, durationMs: 330, fadeOutMs: 60 }),
      some('sneaker', 'sneaker_tile', [4, 5, 10], { pitch: [-2, 0], gainDb: [-10, -8], holdMs: 50, decayMs: 35 }),
    ],
    // A sneaker plants and pivots on a tiled floor. The squeal rings in the room.
    [
      some('shoe-squeak', 'shoe_squeak_tile_floor', [9, 3, 7, 2, 11, 6], { pitch: [-1, 1.5], highpassHz: 90, holdMs: 90, decayMs: 80, durationMs: 340, fadeOutMs: 100 }),
      some('sneaker', 'tennis_shoe_floor', [4, 8, 5], { pitch: [-2, 0], gainDb: [-7, -5], highpassHz: 60, holdMs: 80, decayMs: 50 }),
    ],
    // A quick stop. The shoe hits and one short squeak follows.
    [
      some('sneaker', 'tennis_shoe_floor', [8, 12, 5, 4], { ...lead, gainDb: [-4, -3], highpassHz: 60, holdMs: 90, decayMs: 70, durationMs: 280, fadeOutMs: 80 }),
      some('shoe-squeak', 'squeak_marble', [14, 6, 9, 4], { startMs: 60, fadeInMs: 4, atMs: [14, 30], pitch: [0, 2] }),
    ],
  ] },
  'climb-rope': { designs: [
    // A hand grabs a thick rope and the fibres creak as it takes the weight.
    [
      some('rope', 'rope_grab', [1, 3, 5, 4, [2, { highpassHz: 260 }]], { ...lead, highpassHz: 130, durationMs: 300, fadeOutMs: 70 }),
      some('rope', 'rope_handle', [1, 3, 2, 4], { atMs: [110, 180], pitch: [-2, 0], gainDb: [-7, -5], durationMs: 460, fadeOutMs: 140 }),
      all([jacket('leather_jacket_move_03', 100), jacket('leather_jacket_move_01', 60), jacket('leather_jacket_move_04', 85)], { atMs: [60, 120], durationMs: 340, fadeInMs: 25, fadeOutMs: 160, pitch: [-2, 1], gainDb: [-12, -9] }),
    ],
    // A pull on a hemp rope over a beam. The strands tick and groan under the load.
    [
      some('rope', 'hemp_rope_creak', [[3, { startMs: 40 }], [1, { startMs: 62 }], [8, { startMs: 40 }], [6, { startMs: 60 }], [4, { startMs: 60 }]], { ...lead, highpassHz: 160, durationMs: 430, fadeOutMs: 90 }),
      some('rope', 'rope_grab', [2, 5, 1, 3], { pitch: [-2, 0], gainDb: [-3, -1], holdMs: 90, decayMs: 60 }),
      all([jacket('jacket_move_04', 184), jacket('jacket_move_07', 20)], { atMs: [80, 140], durationMs: 340, fadeInMs: 25, fadeOutMs: 160, pitch: [-2, 1], gainDb: [-12, -9] }),
    ],
    // Two hands heave on a thick rope. It groans and pops as it stretches.
    [
      some('rope', 'mooring_rope_strain', [4, 6, 1, 5, 3], { pitch: [-1, 1], highpassHz: 180, atMs: [60, 100], fadeInMs: 4, holdMs: 340, decayMs: 200, durationMs: 700, fadeOutMs: 220 }),
      some('rope', 'rope_grab', [4, [2, { highpassHz: 260 }], 5], { pitch: [-1, 1], highpassHz: 130, gainDb: [-2, 0], durationMs: 300, fadeOutMs: 70 }),
      all([jacket('jacket_move_04', 184), jacket('jacket_move_02', 240)], { atMs: [80, 140], durationMs: 340, fadeInMs: 25, fadeOutMs: 160, pitch: [-2, 1], gainDb: [-14, -11] }),
    ],
  ] },
  'climb-rock': { designs: [
    // A palm slaps onto dry rock, the shoe smears for a hold and grit trickles down.
    [
      [lib('palm-on-rock')('palm_on_rock_01', 5), lib('hands-on-wall')('hand_slap_wall_03', 7), lib('hands-on-wall')('hand_slap_wall_04', 7)].map(layer => ({ ...lead, highpassHz: 70, holdMs: 70, decayMs: 45, ...layer })),
      some('hands', 'hand_slam_concrete', [1], { pitch: [0, 2], lowpassHz: 1200, gainDb: [-12, -10], holdMs: 70, decayMs: 50 }),
      all([scuff('tile_scuff_02', 7), scuff('tile_scuff_05', 7), scuff('tile_scuff_03', 7)], { atMs: [150, 210], pitch: [-3, -1], gainDb: [-7, -5], holdMs: 150, decayMs: 80 }),
      some('rock', 'small_stones_fall', [2, 3, 5, 7], { atMs: [190, 260], pitch: [-1, 1], gainDb: [-9, -7], fadeInMs: 8, holdMs: 260, decayMs: 160, durationMs: 560, fadeOutMs: 180 }),
      all([jacket('leather_jacket_move_03', 100), jacket('leather_jacket_move_01', 60)], { atMs: [40, 90], durationMs: 300, fadeInMs: 25, fadeOutMs: 150, pitch: [-2, 1], gainDb: [-12, -9] }),
    ],
    // Fingers scrape for a grip on gritty rock, then the boot kicks in.
    [
      some('hands', 'hand_on_dirty_concrete', [2, 3], { ...lead, highpassHz: 200, holdMs: 170, decayMs: 80, durationMs: 340, fadeOutMs: 90 }),
      some('hands', 'wall_slap', [2, 3, 1], { pitch: [-2, 0], gainDb: [-3, -1], holdMs: 60, decayMs: 40 }),
      all([boots('rock_landing_02', 5), boots('rock_landing_04', 1), boots('rock_landing_05', 5)], { atMs: [210, 280], pitch: [0, 2], gainDb: [-7, -5], holdMs: 60, decayMs: 40 }),
      some('rock', 'small_stones_fall', [8, 6, 4], { atMs: [230, 300], pitch: [-1, 1], gainDb: [-11, -9], fadeInMs: 8, holdMs: 220, decayMs: 160, durationMs: 480, fadeOutMs: 180 }),
    ],
    // A boot toe kicks into a foothold and grinds, then fingers slap over the edge above.
    [
      all([boots('rock_landing_02', 5), boots('rock_landing_05', 5), boots('rock_landing_04', 6), boots('rock_landing_01', 9)], { pitch: [0, 2], highpassHz: 80, holdMs: 60, decayMs: 45, durationMs: 220, fadeOutMs: 60 }),
      some('slip', 'shoe_scrape_concrete', [3, 6, 2, 4], { atMs: [40, 70], pitch: [-1, 1], gainDb: [-9, -7], fadeInMs: 5 }),
      some('hands', 'wall_slap', [3, 2, 4], { atMs: [260, 330], pitch: [-1, 1], gainDb: [-4, -2] }),
      some('rock', 'small_stones_fall', [7, 1, 4, 3], { atMs: [90, 150], pitch: [-1, 1], gainDb: [-10, -8], fadeInMs: 6, holdMs: 240, decayMs: 160, durationMs: 520, fadeOutMs: 180 }),
    ],
  ] },
  'ledge-slip': { designs: [
    // A shoe scrapes down concrete and loses the edge. A few small stones drop after it.
    [
      some('slip', 'shoe_scrape_concrete', [9, 7, 3, 5, 8], { ...lead, highpassHz: 80 }),
      some('rock', 'small_stones_fall', [3, 7, 1, 6], { atMs: [170, 240], pitch: [-1, 1], gainDb: [-7, -5], fadeInMs: 6, durationMs: 640, fadeOutMs: 220 }),
      all([jacket('jacket_move_04', 184), jacket('jacket_move_07', 20), jacket('jacket_move_02', 240)], { atMs: [60, 110], durationMs: 340, fadeInMs: 10, fadeOutMs: 170, pitch: [-1, 2], gainDb: [-10, -7] }),
    ],
    // A boot slides off a gravelly edge and the stones run down with it.
    [
      all([scuff('gravel_scuff_06', 9), scuff('gravel_scuff_02', 9), scuff('gravel_scuff_08', 9), scuff('gravel_scuff_11', 9)], { ...lead, highpassHz: 90, durationMs: 420, fadeOutMs: 120 }),
      some('rock', 'small_stones_fall', [8, 2, 4, 5], { atMs: [130, 200], pitch: [-1, 1], gainDb: [-5, -3], fadeInMs: 6, durationMs: 700, fadeOutMs: 220 }),
      all([jacket('leather_jacket_move_02', 130), jacket('leather_jacket_move_04', 85)], { atMs: [30, 70], durationMs: 340, fadeInMs: 10, fadeOutMs: 170, pitch: [-1, 2], gainDb: [-10, -7] }),
    ],
    // A hard sole skids twice on bare rock while the hand slaps for a hold.
    [
      all([scuff('tile_scuff_02', 7), scuff('tile_scuff_05', 7), scuff('tile_scuff_04', 8)], { ...lead, highpassHz: 80, durationMs: 330, fadeOutMs: 80 }),
      some('slip', 'shoe_scrape_concrete', [2, 6, 4], { atMs: [80, 110], pitch: [-2, 1], gainDb: [-5, -3] }),
      some('hands', 'wall_slap', [2, 4, 3], { atMs: [210, 260], pitch: [-2, 0], gainDb: [-7, -5] }),
      some('rock', 'small_stones_fall', [6, 5, 1], { atMs: [60, 120], pitch: [0, 2], gainDb: [-9, -7], fadeInMs: 6, durationMs: 520, fadeOutMs: 200 }),
    ],
  ] },
  // A thick rubber sole comes down hard on concrete, with a little grit under it.
  'footstep-boots-concrete': [
    some('boots', 'boot_concrete', [9, 10, 4, 8, 3, 7, 2, 1], { pitch: [-1.2, -0.4], highpassHz: 40, holdMs: 120, decayMs: 60, durationMs: 340, fadeOutMs: 90 }),
    some('concrete', 'concrete_floor_step', [5, 2, 7, 12, 3, 11, 10], { pitch: [-2, -1], gainDb: [-4, -2.5], holdMs: 110, decayMs: 70, durationMs: 320, fadeOutMs: 90 }),
    some('dirt', 'gritty_walk', [4, 1, 2], { pitch: [-1, 1], highpassHz: 1500, gainDb: [-15, -13], holdMs: 65, decayMs: 55, durationMs: 250, fadeOutMs: 90 }),
  ],
  // A stiff boot walks over floorboards, heel then toe. A strap buckle ticks after it.
  'footstep-boots-wood': [
    some('boots', 'boot_walk_wood', [5, 14, 10, 2, 9, 12], { pitch: [-1.5, 0], highpassHz: 40, durationMs: 400, fadeOutMs: 90 }),
    weight.map(layer => ({ ...layer, gainDb: [-13, -11], holdMs: 80, decayMs: 50 })),
    all([harness('buckles_01', 7), harness('buckles_06', 7), harness('buckles_08', 7)], { atMs: [40, 75], highpassHz: 900, pitch: [-1, 1], gainDb: [-17, -14], holdMs: 90, decayMs: 60 }),
  ],
  // A mountain boot plants its lugs on hard, gritty ground.
  'footstep-boots-grit': [
    some('dirt', 'gritty_walk', [2, 4, 1, 3], { pitch: [-1.5, 0], highpassHz: 45, holdMs: 160, decayMs: 80, durationMs: 330, fadeOutMs: 70 }),
    some('boots', 'boot_concrete', [3, 9, 1, 5], { pitch: [-2, 0], gainDb: [-3, -1], holdMs: 90, decayMs: 50 }),
    weight.map(layer => ({ ...layer, gainDb: [-11, -9], holdMs: 80, decayMs: 50 })),
  ],
  'parachute-open': { designs: [
    // The canopy whips out of its bag, fills with a thump and flutters as it settles.
    [
      some('parachute', 'canopy_open_coat', [1, 2], { pitch: [-1, 0.5], startMs: 62, fadeInMs: 3, durationMs: 1350, fadeOutMs: 420 }),
      some('parachute', 'canopy_flutter_umbrella', [2, 1, 3], { atMs: [330, 390], pitch: [-1, 1], gainDb: [-6, -4], fadeInMs: 40, holdMs: 420, decayMs: 360, durationMs: 960, fadeOutMs: 400 }),
      weight.map(layer => ({ ...layer, atMs: [50, 66], gainDb: [-13, -11], holdMs: 140, decayMs: 90 })),
      all([harness('harness_shake_04', 49), harness('harness_shake_10', 6), harness('harness_shake_02', 60)], { atMs: [90, 130], pitch: [-2, 0], gainDb: [-13, -10], holdMs: 220, decayMs: 160, durationMs: 560, fadeOutMs: 200 }),
    ],
    // A big sheet of cloth catches the wind and beats against it.
    [
      some('parachute', 'canopy_flutter_umbrella', [1, 3, 2], { pitch: [-1, 1], startMs: 7, highpassHz: 140, durationMs: 960, holdMs: 420, decayMs: 420, fadeOutMs: 300 }),
      some('parachute', 'canopy_open_coat', [2, 1], { startMs: 62, fadeInMs: 3, pitch: [-1, 1], highpassHz: 100, gainDb: [-4, -2], holdMs: 260, decayMs: 220, durationMs: 800, fadeOutMs: 300 }),
      weight.map(layer => ({ ...layer, gainDb: [-13, -11], holdMs: 140, decayMs: 90 })),
    ],
    // Nylon snaps open, then pulls tight on the lines.
    [
      some('parachute', 'jacket_shake', [4, 1, 5], { pitch: [-1, 1], highpassHz: 280, holdMs: 260, decayMs: 200, durationMs: 700, fadeOutMs: 260 }),
      all([jacket('jacket_move_01', 300), jacket('jacket_move_02', 230), jacket('jacket_move_03', 226)], { atMs: [0, 6], pitch: [-1, 1], highpassHz: 200, gainDb: [-1, 1], fadeInMs: 3, durationMs: 460, fadeOutMs: 200 }),
      some('parachute', 'canopy_flutter_umbrella', [3, 2, 1], { startMs: 250, atMs: [140, 200], fadeInMs: 40, pitch: [0, 2], gainDb: [-8, -6], holdMs: 360, decayMs: 300, durationMs: 740, fadeOutMs: 300 }),
      some('rope', 'rope_handle', [1, 3, 2], { atMs: [160, 220], pitch: [-3, -1], gainDb: [-9, -7], durationMs: 420, fadeOutMs: 160 }),
    ],
  ] },
  'run-concrete': { oneSet: true, designs: [
    // A hiking boot pounds the pavement at a run.
    [
      some('paving', 'hiking_boot_run_paving', [1, 4, 6, 8, 10, 12], { ...lead, highpassHz: 45, durationMs: 250, fadeOutMs: 60 }),
      some('concrete', 'concrete_floor_step', [2, 5, 9], { pitch: [-1, 1], highpassHz: 700, gainDb: [-9, -7], holdMs: 60, decayMs: 40 }),
    ],
    // Sport shoes sprint over paving stones. The ball of the foot slaps down and the heel ticks after it.
    [
      some('paving', 'sport_shoe_run_paving', [2, 1, 3, 4, 6, 7], { ...lead, highpassHz: 45, durationMs: 280, fadeOutMs: 70 }),
      some('concrete', 'concrete_floor_step', [1, 7, 11], { pitch: [-1, 1], lowpassHz: 2500, gainDb: [-4, -2], holdMs: 60, decayMs: 40 }),
    ],
    // Hard leather soles, heel then toe.
    [
      some('paving', 'leather_shoe_run_paving', [5, 2, 3, 8, 1, 9], { ...lead, highpassHz: 45, durationMs: 260, fadeOutMs: 60 }),
      some('paving', 'hiking_boot_run_paving', [2, 7, 13], { pitch: [0, 2], highpassHz: 900, gainDb: [-10, -8], holdMs: 60, decayMs: 40 }),
    ],
  ] },
  'run-metal': { designs: [
    // Running over an iron cover. It clangs and keeps ringing under the shoe.
    [
      some('metal', 'manhole_cover_step', [7, 4, 9, 1, 5, 3], { pitch: [-0.6, 0.8], highpassHz: 60, durationMs: 480, fadeOutMs: 140 }),
      some('metal', 'metal_shoe_a', [12, 11, 4], { pitch: [-1, 0], lowpassHz: 1600, gainDb: [-6, -4], holdMs: 70, decayMs: 50 }),
    ],
    // Boots hammer along a steel deck.
    [
      some('metal', 'deck_boot_b', [17, 20, 13, 15, 12, 19], { pitch: [-0.6, 0.8], highpassHz: 60, durationMs: 420, fadeOutMs: 110 }),
      some('metal', 'fire_escape', [2, 8, 3], { pitch: [1, 3], highpassHz: 900, gainDb: [-4, -2], durationMs: 420, fadeOutMs: 130 }),
    ],
    // Light shoes on a thin sheet that rattles after each step.
    [
      some('metal', 'metal_shoe_a', [25, 8, 18, 7, 16, 3], { pitch: [-0.5, 1], highpassHz: 80, durationMs: 360, fadeOutMs: 90 }),
      some('metal', 'grate_shoe', [12, 15, 18], { pitch: [0, 2], highpassHz: 1000, gainDb: [-6, -4], durationMs: 360, fadeOutMs: 100 }),
    ],
  ] },
  'run-wood': { oneSet: true, designs: [
    // Boots thump along a wooden floor.
    [
      some('wood-run', 'boot_run_wood', [6, 1, 10, 5, 7, 12], { ...lead, highpassHz: 50, durationMs: 300, fadeOutMs: 80 }),
      some('stairs', 'wood_stairs_a', [2, 5, 3], { pitch: [0, 2], highpassHz: 700, gainDb: [-5, -3], holdMs: 70, decayMs: 50 }),
    ],
    // Hard soles race over hollow boards. Every step knocks and the space under them answers.
    [
      some('planks', 'plank_boot', [20, 15, 2, 21, 12, 14], { ...lead, highpassHz: 60, durationMs: 340, fadeOutMs: 90 }),
      some('wood-run', 'leather_shoe_run_wood', [4, 3, 1, 5], { pitch: [-1, 1], gainDb: [-8, -6], holdMs: 60, decayMs: 45 }),
    ],
    // Sport shoes slap a gym floor and the heel follows.
    [
      some('wood-run', 'sport_shoe_run_wood', [12, 2, 9, 5, 11, 7], { ...lead, highpassHz: 60, durationMs: 300, fadeOutMs: 80 }),
      some('sneaker', 'tennis_shoe_floor', [2, 9, 11], { pitch: [-1, 1], highpassHz: 500, gainDb: [-7, -5], holdMs: 60, decayMs: 45 }),
    ],
  ] },
};
