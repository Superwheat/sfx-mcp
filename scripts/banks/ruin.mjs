// Broken walls, falling masonry, wrecked metal and wood. Every contact in the staged files sits 10 ms after the file starts.
const from = (pack, base, ids, settings) => ids.map(id => ({ source: `cc0/ruin-${pack}/${base}_${String(id).padStart(2, '0')}.flac`, startMs: 7, ...settings }));
const lib = (list, settings) => list.map(([source, startMs]) => ({ source, startMs, ...settings }));

// Low weight for one contact, from real drops. Never heard on its own.
const soil = [1, 2, 3, 4].map(id => [`cc0/tree-fall/log_drop_dirt_0${id}.flac`, 10]);

// The bright first instant of a break, always from the same material as the thing that breaks.
const stoneCrack = (gainDb, more) => from('brick', 'brick_on_brick', [1, 2, 3, 4, 5, 6, 7, 8], { pitch: [0, 2], gainDb, highpassHz: 1200, durationMs: 220, fadeOutMs: 120, ...more });
const woodCrack = (gainDb, more) => from('planks', 'plywood_snap', [1, 2, 3, 4, 5], { pitch: [0, 2], gainDb, highpassHz: 500, durationMs: 260, fadeOutMs: 120, ...more });

export default {
  'brick-drop': {
    designs: [
      // One brick lands flat on another and stays there.
      [
        from('brick', 'brick_on_brick', [2, 5, 6, 8, 4], { pitch: [-1.5, 0.5], durationMs: 400, fadeOutMs: 120 }),
        from('brick', 'stone_block_knock', [3, 2, 4, 8], { atMs: [0, 2], pitch: [-3, -1], gainDb: [-5, -2], durationMs: 300, fadeOutMs: 100 }),
        from('brick', 'brick_stack', [1, 6, 5], { atMs: [0, 2], gainDb: [-12, -8], fadeOutMs: 200 }),
      ],
      // Dropped on gravel: a hard clack, then the stones it threw up.
      [
        from('brick', 'brick_on_gravel', [1], { pitch: [-1.5, 1] }),
        from('brick', 'paver_on_gravel', [1], { atMs: [2, 4], pitch: [-2, 1], gainDb: [-3, -1], durationMs: 330, fadeOutMs: 120 }),
        from('brick', 'stone_block_knock', [5, 6, 2, 1], { atMs: [3, 5], pitch: [-4, -2], gainDb: [-3, -1], durationMs: 250, fadeOutMs: 100 }),
      ],
      // Lands on its corner and topples until it lies still.
      [
        from('brick', 'brick_tumble', [2], { pitch: [-1, 0.5], fadeOutMs: 120 }),
        from('brick', 'brick_on_brick', [1, 3, 7], { atMs: [0, 1], pitch: [-2, 0], gainDb: [-1, 1], durationMs: 200, fadeOutMs: 80 }),
      ],
    ],
  },
  'concrete-break': {
    designs: [
      // A block bursts on a hard floor and its pieces scatter.
      [
        from('concrete', 'concrete_smash', [1], { pitch: [-1.5, 0.5], fadeOutMs: 250 }),
        stoneCrack([0, 2]),
        from('concrete', 'stone_burst_a', [1], { atMs: [0, 2], pitch: [0, 1.5], gainDb: [-3, -1], fadeOutMs: 400 }),
        lib([['cc0/stone/rock_throw_on_rock_pile_14.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_05.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_01.flac', 4]], { atMs: [90, 150], gainDb: [-13, -10], fadeInMs: 40, fadeOutMs: 250 }),
      ],
      // Split by one heavy blow: a dry crack, then chunks drop off it.
      [
        from('concrete', 'stone_burst_b', [1], { pitch: [-2, 0], fadeOutMs: 350 }),
        from('concrete', 'concrete_block_hammer_a', [1], { atMs: [0, 1], pitch: [-2, 0], gainDb: [-5, -3], durationMs: 110, fadeOutMs: 90 }),
        from('stone-block', 'cinder_block_set_down', [1], { atMs: [3, 5], pitch: [-2, 0], gainDb: [1, 3], durationMs: 260, fadeOutMs: 160 }),
        stoneCrack([0, 2], { atMs: [0, 1] }),
        from('brick', 'brick_tumble', [6, 4, 3], { atMs: [3, 5], pitch: [-3, -1.5], gainDb: [-5, -3], durationMs: 800, fadeOutMs: 350 }),
        from('rockslide', 'boulder_bounce_b', [2, 1], { atMs: [60, 110], pitch: [-2, 0], gainDb: [-9, -6], highpassHz: 110, fadeInMs: 15 }),
        lib([['cc0/stone/stone_sphere_hit_03.flac', 5], ['cc0/stone/stone_sphere_hit_05.flac', 5], ['cc0/stone/stone_sphere_hit_04.flac', 5]], { atMs: 0, pitch: [-4, -2], gainDb: [-3, -1] }),
      ],
      // A slab gives way and comes down in rubble.
      [
        from('concrete', 'rubble_into_dumpster', [1], { pitch: [-2, -0.5], durationMs: 1300, fadeOutMs: 700 }),
        stoneCrack([2, 4]),
        from('rockslide', 'cliff_rockfall', [1, 2], { atMs: [30, 70], pitch: [-1, 1], gainDb: [-10, -7], fadeInMs: 60, durationMs: 1500, fadeOutMs: 900 }),
      ],
    ],
  },
  'wall-collapse': {
    designs: [
      // Mortar cracks, a brick wall drops in one piece and the loose bricks tumble to rest.
      [
        lib([['oga/breaking/bfh1_rock_breaking_01.ogg', 12], ['cc0/stone/rock_throw_on_rock_pile_13.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_08.flac', 4]], { pitch: [-2, 0], gainDb: [-3, -1], durationMs: 420, fadeOutMs: 120 }),
        from('brick', 'brick_tumble', [8], { atMs: 90, fadeInMs: 60, pitch: -1.5, gainDb: [-9, -7], durationMs: 340, fadeOutMs: 60 }),
        from('shed', 'shed_wall_down', [1], { atMs: 330, pitch: -2, gainDb: -9, lowpassHz: 2600, fadeOutMs: 700 }),
        from('brick', 'brick_tumble', [3], { atMs: 331, pitch: [-2, -1], gainDb: [-2, 0] }),
        from('concrete', 'concrete_smash', [1], { atMs: 330, pitch: [-2, -1] }),
        from('brick', 'brick_tumble', [5, 4], { atMs: [900, 960], pitch: [-1.5, 0.5], gainDb: [-9, -6] }),
        from('debris', 'dirt_debris_a', [1], { atMs: 420, fadeInMs: 200, gainDb: [-13, -10], durationMs: 2300, fadeOutMs: 1500 }),
      ],
      // A concrete wall splits, slams down and pours out its rubble.
      [
        lib([['cc0/stone/stone_sphere_hit_01.flac', 5], ['cc0/stone/stone_sphere_hit_02.flac', 5]], { pitch: [-2, 0], gainDb: [-3, -1] }),
        from('brick', 'brick_tumble', [6], { atMs: 60, fadeInMs: 40, pitch: [-4, -2.5], gainDb: [-9, -7], durationMs: 420, fadeOutMs: 80 }),
        from('concrete', 'rubble_into_dumpster', [1], { atMs: 400, pitch: [-3, -2], durationMs: 2800, fadeOutMs: 1500 }),
        from('concrete', 'concrete_smash', [1], { atMs: 400, pitch: [-4, -3], gainDb: [-2, 0], fadeOutMs: 700 }),
        from('rockslide', 'cliff_rockfall', [3], { atMs: 430, fadeInMs: 120, pitch: [-2, 0], gainDb: [-8, -6], durationMs: 2150, fadeOutMs: 1500 }),
      ],
      // Old stonework crumbles from the top: a few stones, then all of it, then gravel.
      [
        from('rockslide', 'boulder_bounce_a', [1], { pitch: [-2, 0], gainDb: [-4, -2], highpassHz: 110, durationMs: 760, fadeOutMs: 160 }),
        from('large-rocks', 'large_rock_drop', [5, 2, 6], { atMs: [0, 2], pitch: [-3, -1], gainDb: [-3, -1], durationMs: 380, fadeOutMs: 180 }),
        from('rockslide', 'cliff_rockfall', [1], { atMs: 200, fadeInMs: 250, pitch: [-2, -1], gainDb: [-3, -1], durationMs: 2900, fadeOutMs: 1600 }),
        from('concrete', 'stone_burst_d', [1], { atMs: 662, startMs: 0, pitch: [-2, 0], gainDb: 0, fadeOutMs: 500 }),
        from('large-rocks', 'large_rock_drop', [15, 2, 5], { atMs: 662, pitch: [-3, -1], gainDb: [-1, 0], fadeOutMs: 300 }),
        from('brick', 'brick_tumble', [7], { atMs: 663, pitch: [-2, -1], gainDb: [-5, -3], fadeOutMs: 250 }),
        from('debris', 'dirt_debris_b', [1], { atMs: 1000, fadeInMs: 200, gainDb: [-11, -8], durationMs: 2100, fadeOutMs: 1200 }),
      ],
    ],
  },
  'rockslide': {
    designs: [
      // Big rocks bound down a cliff one after another, dragging smaller stones along.
      [
        from('rockslide', 'cliff_rockfall', [1], { pitch: [-2, -0.5], durationMs: 5000, fadeOutMs: 2200 }),
        lib(soil, { atMs: 466, pitch: [-3, -1], gainDb: [-7, -4], lowpassHz: 700 }),
        from('rockslide', 'stone_avalanche_c', [1], { atMs: 150, fadeInMs: 500, gainDb: [-11, -8], durationMs: 4600, fadeOutMs: 2600 }),
      ],
      // One rock lets go and takes the slope with it. Boulders land through the rush of stone.
      [
        lib([['cc0/stone/rock_throw_on_rock_pile_04.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_10.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_13.flac', 4]], { pitch: [-3, -1], gainDb: [-3, -1] }),
        from('rockslide', 'stone_avalanche_a', [1], { startMs: 100, atMs: 60, fadeInMs: 250, gainDb: -7, durationMs: 5200, fadeOutMs: 1500 }),
        from('rockslide', 'boulder_bounce_b', [1], { atMs: [420, 520], pitch: [-4, -3], gainDb: [-3, -1], highpassHz: 90 }),
        from('rockslide', 'boulder_bounce_a', [1], { atMs: [1080, 1200], pitch: [-6, -5], gainDb: [-1, 0], highpassHz: 80 }),
        lib(soil, { atMs: [1480, 1560], pitch: [-4, -2], gainDb: [-3, -1], lowpassHz: 900 }),
        from('rockslide', 'boulder_bounce_b', [2], { atMs: [2300, 2500], pitch: [-3, -1], gainDb: [-9, -6], highpassHz: 90 }),
      ],
      // A long slope of loose stone starts to run, roars and thins out.
      [
        lib([['cc0/stone/rock_throw_on_rock_pile_02.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_09.flac', 4]], { pitch: [-4, -2], gainDb: [-3, -1] }),
        from('rockslide', 'stone_avalanche_b', [1], { startMs: 500, atMs: 60, fadeInMs: 350, pitch: [-2.5, -1], gainDb: -6, durationMs: 5400, fadeOutMs: 2600 }),
        from('rockslide', 'cliff_rockfall', [2], { atMs: 300, fadeInMs: 200, pitch: [-4, -3], durationMs: 4400, fadeOutMs: 2600 }),
        lib(soil, { atMs: 936, pitch: [-5, -3], gainDb: [-6, -4], lowpassHz: 700 }),
      ],
    ],
  },
  'dust-debris-fall': {
    designs: [
      // Grit and small stones patter down from a cracked ceiling.
      [
        from('debris', 'dirt_debris_a', [1], { startMs: 100, durationMs: 2600, fadeOutMs: 1300 }),
        from('debris', 'dirt_debris_c', [1], { atMs: [0, 60], pitch: [-1.5, 1.5], gainDb: [-9, -5], fadeOutMs: 900 }),
      ],
      // A few bigger crumbs land first and the dust runs after them.
      [
        from('debris', 'dirt_debris_b', [1], { startMs: 50, durationMs: 2700, fadeOutMs: 1200 }),
        from('debris', 'dirt_debris_a', [1], { startMs: [1500, 2200], atMs: [40, 140], pitch: [-1, 1], gainDb: [-9, -6], durationMs: 2300, fadeOutMs: 1200 }),
      ],
      // A clump breaks up on the ground.
      [
        from('debris', 'dirt_debris_c', [1], { fadeOutMs: 900 }),
        from('debris', 'dirt_debris_b', [1], { startMs: [1700, 1900], atMs: [100, 220], pitch: [-1, 1], gainDb: [-8, -5], durationMs: 1500, fadeOutMs: 700 }),
      ],
    ],
  },
  'brick-break': {
    designs: [
      // Smashed on stone: a sharp crack, then the halves and crumbs skitter off.
      [
        from('concrete', 'stone_burst_a', [1], { pitch: [-1, 1], durationMs: 760, fadeOutMs: 400 }),
        from('brick', 'brick_on_brick', [1, 4, 7, 5], { atMs: [0, 1], pitch: [-2, 0], gainDb: [-3, -1], durationMs: 260, fadeOutMs: 100 }),
        lib([['cc0/stone/stone_sphere_hit_01.flac', 5], ['cc0/stone/stone_sphere_hit_02.flac', 5]], { atMs: [3, 5], pitch: [-1, 1], gainDb: [0, 2], fadeOutMs: 80 }),
        from('brick', 'brick_tumble', [1, 8], { atMs: [6, 12], pitch: [0, 2], gainDb: [-5, -3], fadeInMs: 4, durationMs: 420, fadeOutMs: 200 }),
      ],
      // Snapped in two: the pieces knock against each other as they drop.
      [
        from('brick', 'brick_tumble', [1, 8], { pitch: [0, 1.5], durationMs: 480, fadeOutMs: 160 }),
        lib([['oga/breaking/bfh1_rock_breaking_01.ogg', 12], ['oga/breaking/bfh1_breaking_03.ogg', 5], ['oga/breaking/bfh1_breaking_02.ogg', 14]], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-3, -1], durationMs: 380, fadeOutMs: 150 }),
        stoneCrack([0, 2]),
        from('debris', 'dirt_debris_c', [1], { startMs: 220, atMs: [50, 90], gainDb: [-13, -10], fadeInMs: 20, durationMs: 700, fadeOutMs: 350 }),
      ],
      // Burst by a hammer: the blow, then a short spill of rubble.
      [
        from('concrete', 'stone_burst_b', [1], { pitch: [-2, 0], durationMs: 800, fadeOutMs: 400 }),
        from('concrete', 'concrete_block_hammer_b', [1], { atMs: [1, 3], pitch: [-3, -1], gainDb: [-2, 0], durationMs: 220, fadeOutMs: 140 }),
        stoneCrack([0, 2]),
        from('shed', 'shed_wall_down', [4, 5], { atMs: 0, pitch: [0, 2], gainDb: [-6, -4], highpassHz: 80, lowpassHz: 1600, durationMs: 320, fadeOutMs: 220 }),
      ],
    ],
  },
  'building-collapse': {
    designs: [
      // Beams crack, floors come down one on the other, masonry pours after them.
      [
        from('shed', 'board_slam', [5, 2], { pitch: [-3, -1.5], gainDb: [-8, -5], durationMs: 700, fadeOutMs: 250 }),
        from('rockslide', 'stone_avalanche_a', [1], { startMs: 300, atMs: 120, fadeInMs: 500, pitch: -2, gainDb: [-7, -5], durationMs: 5300, fadeOutMs: 2600 }),
        from('shed', 'shed_wall_down', [1], { atMs: 640, pitch: -3, gainDb: [-3, -2], fadeOutMs: 700 }),
        from('shed', 'shed_wall_down', [2], { atMs: 1240, pitch: -4, gainDb: 0, fadeOutMs: 900 }),
        from('concrete', 'rubble_into_dumpster', [1], { atMs: 1250, pitch: -4, gainDb: [-3, -1], durationMs: 2600, fadeOutMs: 1400 }),
        from('brick', 'brick_tumble', [3, 6], { atMs: [1900, 2050], pitch: [-3, -1], gainDb: [-9, -6] }),
        from('rockslide', 'cliff_rockfall', [2], { atMs: 1500, fadeInMs: 400, pitch: [-1, 0], gainDb: [-9, -7], durationMs: 4000, fadeOutMs: 2600 }),
      ],
      // A concrete block of flats: the frame splits, the whole weight drops, slabs keep landing.
      [
        from('concrete', 'concrete_smash', [1], { pitch: [-3, -2], gainDb: [-5, -3], durationMs: 900, fadeOutMs: 400 }),
        from('rockslide', 'cliff_rockfall', [1], { atMs: 100, fadeInMs: 400, pitch: -4, gainDb: [-5, -3], durationMs: 5400, fadeOutMs: 2800 }),
        from('concrete', 'concrete_smash', [1], { atMs: 903, pitch: [-5, -4] }),
        from('shed', 'shed_wall_down', [2], { atMs: 902, pitch: -5, gainDb: [-7, -5], durationMs: 3000, fadeOutMs: 1500 }),
        from('concrete', 'rubble_into_dumpster', [1], { atMs: 903, pitch: -4, gainDb: [-2, -1], durationMs: 3400, fadeOutMs: 2000 }),
        from('large-rocks', 'large_rock_drop', [2, 5, 15], { atMs: [1750, 1850], pitch: [-4, -2], gainDb: [-6, -4], fadeOutMs: 300 }),
        from('concrete', 'stone_burst_a', [1], { atMs: [2500, 2650], pitch: [-5, -4], gainDb: [-10, -8], fadeOutMs: 500 }),
      ],
      // An old brick house folds in: walls first, then the roof timbers, then dust and crumbs.
      [
        from('brick', 'brick_tumble', [4], { pitch: [-2, -1], gainDb: [-8, -6] }),
        from('rockslide', 'stone_avalanche_b', [1], { startMs: 900, atMs: 100, fadeInMs: 600, pitch: -3, gainDb: [-9, -7], durationMs: 5000, fadeOutMs: 2600 }),
        from('shed', 'shed_wall_down', [5], { atMs: 520, pitch: -4, gainDb: [-3, -1], fadeOutMs: 500 }),
        from('brick', 'brick_tumble', [6], { atMs: 524, pitch: -3, gainDb: [-5, -3] }),
        from('shed', 'shed_wall_down', [1], { atMs: 1130, pitch: -5, gainDb: 0, fadeOutMs: 900 }),
        from('shed', 'board_dump', [9], { atMs: 1134, pitch: [-4, -3], gainDb: [-5, -3], fadeOutMs: 500 }),
        from('shed', 'board_dump', [4, 6], { atMs: [2050, 2200], pitch: [-3, -2], gainDb: [-11, -8] }),
        from('debris', 'dirt_debris_a', [1], { atMs: 1500, fadeInMs: 500, gainDb: [-12, -10], durationMs: 3900, fadeOutMs: 2200 }),
      ],
    ],
  },
  'pot-break': {
    designs: [
      // A thick clay pot drops on concrete and falls to big dull pieces.
      [
        from('pottery', 'clay_pot_break', [2, 4], { pitch: [-0.5, 1], fadeOutMs: 350 }),
        from('pottery', 'flowerpot_drop', [1], { atMs: [0, 2], pitch: [-2, 0], gainDb: [-6, -3], durationMs: 700, fadeOutMs: 400 }),
        from('brick', 'stone_block_knock', [2, 4, 8, 3], { atMs: [0, 2], pitch: [-4, -2], gainDb: [-6, -3], durationMs: 200, fadeOutMs: 80 }),
      ],
      // A small flowerpot: one crack, then shards rock on the floor.
      [
        from('pottery', 'flowerpot_drop', [1], { pitch: [-1, 1], durationMs: 790, fadeOutMs: 260 }),
        from('pottery', 'clay_pot_break', [1], { atMs: [2, 4], pitch: [0, 1.5], gainDb: [-2, 0], durationMs: 420, fadeOutMs: 240 }),
        from('brick', 'brick_on_brick', [5, 2, 6], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-8, -5], durationMs: 200, fadeOutMs: 80 }),
      ],
      // A glazed bowl smashes on boards and the pieces spin out.
      [
        from('pottery', 'pottery_dish_smash', [2, 5], { pitch: [-0.5, 1], fadeOutMs: 500 }),
        from('pottery', 'clay_pot_break', [3], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-8, -5], durationMs: 700, fadeOutMs: 400 }),
        from('pottery', 'porcelain_hit', [1, 3, 5], { atMs: 0, pitch: [-1, 1], gainDb: [-1, 1], durationMs: 160, fadeOutMs: 90 }),
        lib([['cc0/wood-floor-landings/plank_jump_02.flac', 6], ['cc0/wood-floor-landings/plank_jump_04.flac', 6]], { atMs: 0, pitch: [0, 2], gainDb: [-10, -7], lowpassHz: 900, durationMs: 220, fadeOutMs: 120 }),
      ],
    ],
  },
  'vase-break': {
    designs: [
      // A tall thin vase bursts at once, bright shards flying.
      [
        from('pottery', 'big_dish_break', [1], { pitch: [0, 1.5], fadeOutMs: 400 }),
        from('pottery', 'vase_break', [3, 4], { atMs: [0, 2], pitch: [0, 1.5], gainDb: [-3, -1], fadeOutMs: 250 }),
        from('pottery', 'porcelain_hit', [2, 4, 6], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-5, -2], durationMs: 180, fadeOutMs: 80 }),
      ],
      // Porcelain hits the floor, then a cascade of ringing pieces.
      [
        from('pottery', 'plate_drop', [4, 6], { pitch: [0, 1.5], fadeOutMs: 450 }),
        from('pottery', 'porcelain_break', [4, 2], { atMs: [0, 2], pitch: [0, 1.5], gainDb: [-3, -1] }),
        from('pottery', 'pottery_dish_smash', [1], { atMs: [5, 15], pitch: [1, 2], gainDb: [-9, -6], durationMs: 800, fadeOutMs: 450 }),
      ],
      // Tips over and cracks open: the neck snaps first, the body goes after it.
      [
        from('pottery', 'vase_break', [1], { pitch: [0, 1.5], fadeOutMs: 300 }),
        from('pottery', 'mug_smash', [1], { atMs: [0, 2], pitch: [0, 1.5], gainDb: [-5, -3], fadeOutMs: 250 }),
        from('pottery', 'pottery_dish_smash', [4], { atMs: [118, 126], pitch: [0, 1.5], gainDb: [-3, -1], fadeOutMs: 500 }),
      ],
    ],
  },
  'tile-break': {
    designs: [
      // A roof tile drops on stone and shatters flat.
      [
        from('pottery', 'ceramic_tile_break', [2], { pitch: [-1, 0.5], holdMs: 230, decayMs: 130, durationMs: 850, fadeOutMs: 450 }),
        from('brick', 'brick_on_brick', [2, 5, 7, 8], { atMs: [0, 2], pitch: [0, 2], gainDb: [-4, -2], durationMs: 200, fadeOutMs: 80 }),
        from('pottery', 'clay_pot_break', [1], { atMs: [0, 4], pitch: [1, 3], gainDb: [-7, -4], durationMs: 550, fadeOutMs: 300 }),
      ],
      // A stack of glazed tiles goes to pieces.
      [
        from('pottery', 'tile_shatter', [1], { pitch: [-0.5, 1], durationMs: 1100, fadeOutMs: 600 }),
        from('pottery', 'porcelain_break', [5, 1], { atMs: [0, 2], pitch: [0, 1.5], gainDb: [-2, 0], fadeOutMs: 200 }),
        from('brick', 'stone_block_knock', [5, 6, 9], { atMs: 0, pitch: [-2, 0], gainDb: [-5, -3], durationMs: 200, fadeOutMs: 80 }),
      ],
      // One tile snapped with a sharp blow, the corner pieces dropping.
      [
        from('pottery', 'porcelain_break', [3, 2], { pitch: [0, 1.5] }),
        lib([['cc0/stone/stone_sphere_hit_04.flac', 5], ['cc0/stone/stone_sphere_hit_06.flac', 5]], { atMs: [0, 2], pitch: [1, 3], gainDb: [-3, -1], durationMs: 160, fadeOutMs: 80 }),
        from('pottery', 'ceramic_tile_break', [1], { atMs: [3, 5], pitch: [1, 2.5], gainDb: [-5, -3], fadeInMs: 2, durationMs: 420, fadeOutMs: 260 }),
        from('pottery', 'flowerpot_drop', [1], { startMs: 120, atMs: [60, 90], pitch: [1, 3], gainDb: [-9, -6], fadeInMs: 10, durationMs: 600, fadeOutMs: 260 }),
      ],
    ],
  },
  'window-break': {
    designs: [
      // One hard blow through the pane, then the glass slides out and lands.
      [
        from('window', 'window_smash_d', [1], { pitch: [0, 1], durationMs: 2300, fadeOutMs: 900 }),
        from('window', 'window_glass_knocked_out', [1, 2, 3], { atMs: [130, 260], pitch: [0, 2], gainDb: [-9, -6], fadeOutMs: 300 }),
        lib([['fsd/shatter/85287219.wav', 10], ['fsd50k/shatter/267889.wav', 64], ['fsd/shatter/da983283.wav', 2]], { atMs: [0, 2], pitch: [0, 2], gainDb: [-4, -1], durationMs: 700, fadeOutMs: 400 }),
      ],
      // A whole pane lets go at once and rains down.
      [
        from('window', 'window_smash_c', [1], { pitch: [0, 1], durationMs: 2150, fadeOutMs: 700 }),
        lib([['fsd/shatter/da983283.wav', 2], ['fsd/shatter/41a1020e.wav', 26]], { atMs: 0, pitch: [0, 2], gainDb: [-2, 0], fadeOutMs: 300 }),
        from('window', 'window_glass_knocked_out', [3, 1], { atMs: [420, 640], pitch: [0, 2], gainDb: [-8, -5], fadeOutMs: 300 }),
      ],
      // A shop front: one huge crash and big pieces landing after it.
      [
        from('window', 'window_smash_b', [1], { pitch: [0, 1], durationMs: 2600, fadeOutMs: 900 }),
        lib([['fsd50k/shatter/267889.wav', 64], ['fsd/shatter/85287219.wav', 10]], { atMs: [0, 2], pitch: [0, 2], gainDb: [-2, 0], durationMs: 700, fadeOutMs: 400 }),
        from('window', 'window_glass_knocked_out', [2, 1], { atMs: [700, 1000], pitch: [0, 1.5], gainDb: [-11, -8], fadeOutMs: 300 }),
      ],
      // A long shattering crash, everything in the frame coming down.
      [
        from('window', 'window_smash_a', [1], { pitch: [0, 1], durationMs: 2700, fadeOutMs: 900 }),
        lib([['fsd/shatter/41a1020e.wav', 26], ['fsd/shatter/85287219.wav', 10]], { atMs: [0, 2], pitch: [0, 2], gainDb: [-3, -1], durationMs: 600, fadeOutMs: 220 }),
      ],
    ],
  },
  // The shaking is dense and uneven on purpose. It has to feel like a building being thrown about, not like a hum.
  'earthquake': {
    loopMs: 8000,
    designs: [
      // Inside a house: heavy furniture jumps on the floor and the cups chatter on their shelf.
      [
        from('quake', 'closet_full_of_stuff_shaking', [1], { startMs: 20, pitch: -3, durationMs: 9900, fadeInMs: 10, fadeOutMs: 20 }),
        from('quake', 'cup_shelf_rattling', [2], { startMs: [50, 900], pitch: -1, gainDb: [-9, -7], durationMs: 9400, fadeInMs: 10, fadeOutMs: 20 }),
        from('quake', 'house_and_windows_shaking', [1], { startMs: 4680, pitch: -6, lowpassHz: 260, gainDb: [-7, -5], durationMs: 9150, fadeInMs: 10, fadeOutMs: 20 }),
      ],
      // Everything loose in the room bangs about while the walls rumble.
      [
        from('quake', 'closet_shaking', [1], { startMs: 10, pitch: -6, durationMs: 9010, fadeInMs: 10, fadeOutMs: 20 }),
        from('quake', 'closet_shaking', [2], { startMs: 20, pitch: -3, gainDb: [-9, -7], durationMs: 9400, fadeInMs: 10, fadeOutMs: 20 }),
        from('quake', 'cup_shelf_rattling', [1], { startMs: 20, pitch: -2, gainDb: [-14, -11], durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
      ],
      // From deeper down: the ground growls and the windows buzz in their frames.
      [
        from('quake', 'house_and_windows_shaking', [2], { startMs: [600, 900], pitch: -1, durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
        from('quake', 'closet_full_of_stuff_shaking', [1], { startMs: 20, pitch: -6, gainDb: [-6, -4], lowpassHz: 700, durationMs: 9900, fadeInMs: 10, fadeOutMs: 20 }),
      ],
    ],
  },
  'plank-snap': {
    designs: [
      // A dry board snaps clean through across a knee.
      [
        from('planks', 'plywood_snap', [1, 2, 4], { pitch: [-1, 1] }),
        from('planks', 'plank_break_a', [1], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-4, -2], durationMs: 420, fadeOutMs: 200 }),
        from('shed', 'board_slam', [6, 3, 1], { atMs: [3, 5], pitch: [-1, 1], gainDb: [-1, 1], lowpassHz: 4000, durationMs: 260, fadeOutMs: 160 }),
      ],
      // A thick plank splits: one deep crack, then long splinters let go.
      [
        from('planks', 'plank_break_b', [1], { startMs: 278, pitch: [-2, -0.5], durationMs: 650, fadeOutMs: 300 }),
        woodCrack([-1, 1], { atMs: [0, 1] }),
        from('planks', 'planks_break_a', [1], { startMs: 139, atMs: [2, 4], pitch: [-1, 1], gainDb: [-3, -1], durationMs: 420, fadeOutMs: 250 }),
        from('shed', 'board_slam', [2, 4, 5], { atMs: [3, 5], pitch: [-2, 0], gainDb: [-2, 0], lowpassHz: 4000, durationMs: 300, fadeOutMs: 180 }),
      ],
      // Rotten boards crackle and give way.
      [
        from('planks', 'panel_crack', [2, 3, 1], { pitch: [-1.5, 0.5] }),
        from('planks', 'plank_break_c', [1], { atMs: [0, 4], pitch: [-1, 1], gainDb: [-3, -1], fadeOutMs: 150 }),
      ],
    ],
  },
  'crate-break': {
    designs: [
      // A crate bursts in one blow and its slats clatter down.
      [
        from('crate', 'crate_break_a', [1], { pitch: [-1.5, 0.5], fadeOutMs: 400 }),
        from('shed', 'board_dump', [2, 5, 8], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-7, -4], durationMs: 700, fadeOutMs: 350 }),
        woodCrack([0, 2], { atMs: [0, 1] }),
      ],
      // Boards tear off one after another before it falls apart.
      [
        from('planks', 'planks_break_a', [1], { startMs: 114, pitch: [-1.5, 0.5], durationMs: 1200, fadeOutMs: 450 }),
        from('shed', 'board_slam', [2, 4], { atMs: [0, 3], pitch: [-2, 0], gainDb: [-4, -2], durationMs: 900, fadeOutMs: 500 }),
        woodCrack([0, 2], { atMs: [0, 1] }),
      ],
      // A big heavy box splits wide open and dumps its panels.
      [
        from('shed', 'board_dump', [9], { pitch: [-2, -0.5], fadeOutMs: 400 }),
        from('crate', 'crate_break_c', [1], { atMs: [0, 3], pitch: [-3, -1.5], gainDb: [-3, -1], durationMs: 800, fadeOutMs: 400 }),
        from('planks', 'panel_crack', [2, 5], { atMs: [0, 4], pitch: [-1, 1], gainDb: [-6, -3] }),
        woodCrack([1, 3], { atMs: [0, 1] }),
      ],
      // Stamped flat: a hollow crunch of thin wood.
      [
        from('crate', 'crate_break_b', [1], { pitch: [0, 1.5], fadeOutMs: 400 }),
        from('planks', 'plank_break_b', [1], { startMs: 278, atMs: [70, 74], pitch: [-1, 1], gainDb: [-5, -3], durationMs: 600, fadeOutMs: 300 }),
        woodCrack([-1, 1], { atMs: [0, 1] }),
      ],
    ],
  },
  'crate-drop': {
    designs: [
      // A full crate comes down on asphalt, rocks once and stays.
      [
        from('crate', 'wooden_crate_on_asphalt', [2], { pitch: [-2, -0.5] }),
        from('shed', 'board_slam', [3, 6], { atMs: [0, 2], pitch: [-3, -1], gainDb: [-4, -2], durationMs: 480, fadeOutMs: 260 }),
        lib(soil, { atMs: 0, pitch: [-1, 1], gainDb: [-5, -3], lowpassHz: 500, durationMs: 240, fadeOutMs: 120 }),
      ],
      // A light empty crate: a hollow knock, a hop and a settle.
      [
        from('crate', 'planks_land_a', [1], { pitch: [0, 1.5], fadeOutMs: 250 }),
        from('crate', 'wooden_crate_on_asphalt', [4], { atMs: [0, 2], pitch: [0, 1.5], gainDb: [-3, -1], durationMs: 620, fadeOutMs: 300 }),
        from('barrel', 'wooden_barrel_hit_a', [1], { atMs: [0, 2], pitch: [1, 3], gainDb: [-8, -5], durationMs: 260, fadeOutMs: 150 }),
      ],
      // Dropped on a wooden floor, all its boards rattling at once.
      [
        from('crate', 'planks_land_b', [1], { pitch: [-2, -0.5], durationMs: 620, fadeOutMs: 260 }),
        lib([['cc0/wood-floor-landings/plank_jump_02.flac', 6], ['cc0/wood-floor-landings/plank_jump_01.flac', 8], ['cc0/wood-floor-landings/plank_jump_04.flac', 6]], { atMs: [0, 2], pitch: [-3, -1], gainDb: [-3, -1], fadeOutMs: 200 }),
        from('crate', 'wooden_crate_on_asphalt', [3, 1], { atMs: [0, 2], pitch: [-2, 0], gainDb: [-5, -3], fadeOutMs: 200 }),
      ],
    ],
  },
  'barrel-break': {
    designs: [
      // The staves burst apart and tumble down around the hoops.
      [
        from('barrel', 'barrel_break_b', [1], { pitch: [-1, 1], lowpassHz: 3200, fadeOutMs: 500 }),
        from('shed', 'board_dump', [1, 7, 9], { atMs: [110, 160], pitch: [0, 2], gainDb: [-8, -5], highpassHz: 250, fadeOutMs: 350 }),
        from('planks', 'plank_break_a', [1], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-3, -1], durationMs: 420, fadeOutMs: 220 }),
        woodCrack([0, 2], { atMs: [0, 1] }),
        from('barrel', 'wooden_barrel_hit_a', [1], { atMs: 0, pitch: [-4, -2], gainDb: [-6, -3], durationMs: 200, fadeOutMs: 120 }),
      ],
      // A big cask: a deep hollow blow, then it comes apart piece by piece.
      [
        from('barrel', 'barrel_break_a', [1], { pitch: [-1, 0.5], fadeOutMs: 500 }),
        woodCrack([2, 4], { atMs: [0, 1] }),
        from('barrel', 'wooden_barrel_hit_a', [1], { atMs: [0, 2], pitch: [-3, -1], gainDb: [-5, -3], durationMs: 320, fadeOutMs: 180 }),
        from('shed', 'board_dump', [4, 10], { atMs: [90, 140], pitch: [-1, 1], gainDb: [-9, -6], fadeOutMs: 400 }),
      ],
      // Dry old staves split and spill over the floor.
      [
        from('planks', 'planks_break_b', [1], { startMs: 216, pitch: [-1, 1], durationMs: 1150, fadeOutMs: 400 }),
        from('barrel', 'wooden_barrel_hit_a', [1], { atMs: 0, pitch: [-1, 1], gainDb: [-2, 0], durationMs: 260, fadeOutMs: 150 }),
        from('crate', 'crate_break_b', [1], { atMs: [0, 3], pitch: [-1.5, 0], gainDb: [-3, -1], durationMs: 800, fadeOutMs: 400 }),
        woodCrack([0, 2], { atMs: [0, 1] }),
      ],
    ],
  },
  'metal-crash': {
    designs: [
      // A load of scrap slams into the ground and keeps clattering.
      [
        from('scrap', 'scrap_metal_dropped', [6], { startMs: 3, pitch: [-1, 0.5], fadeOutMs: 700 }),
        from('scrap', 'tools_dropped_on_asphalt', [1, 9, 7], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-3, -1], fadeOutMs: 400 }),
        from('sheet', 'steel_sheet_hit', [1, 2, 3, 4], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-5, -3] }),
      ],
      // Something steel slams down on the road, bounces and rings to a stop.
      [
        from('scrap', 'tools_dropped_on_asphalt', [4, 5], { pitch: [-1, 1], fadeOutMs: 250 }),
        from('sheet', 'sheet_metal_gong', [1], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-1, 1], durationMs: 1500, fadeOutMs: 900 }),
        from('pipe', 'steel_pipe_drop', [1, 3], { atMs: [0, 2], pitch: [-3, -1], gainDb: [-7, -5], durationMs: 800, fadeOutMs: 400 }),
      ],
      // A big panel buckles as it lands, loose parts right behind it.
      [
        from('scrap', 'sheet_metal_dropped', [3], { startMs: 47, pitch: [-2, -0.5], durationMs: 2100, fadeOutMs: 700 }),
        from('scrap', 'heavy_metal_clatter', [1], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-3, -1], fadeOutMs: 300 }),
        from('scrap', 'rebar_dropped', [1], { atMs: [0, 1], pitch: [-1, 1], gainDb: [-1, 1], highpassHz: 1200, durationMs: 700, fadeOutMs: 450 }),
        from('sheet', 'steel_sheet_hit', [1, 2, 3, 4], { atMs: [0, 2], pitch: [0, 2], gainDb: [0, 2] }),
        from('pipe', 'steel_pipe_drop', [2, 5], { atMs: [380, 520], pitch: [-1, 1], gainDb: [-9, -7], fadeOutMs: 400 }),
      ],
    ],
  },
  'metal-sheet-drop': {
    designs: [
      // A big sheet drops flat, flexes and rattles itself still.
      [
        from('scrap', 'sheet_metal_dropped', [3], { startMs: 47, pitch: [-0.5, 1], durationMs: 2200, fadeOutMs: 600 }),
        from('sheet', 'steel_sheet_hit', [1, 2, 3, 4], { atMs: [0, 2], pitch: [0, 2], gainDb: [-3, -1] }),
      ],
      // A stiff plate falls on its edge and slaps down once.
      [
        from('scrap', 'street_sign_dropped', [1], { pitch: [-0.5, 1], durationMs: 1700, fadeOutMs: 900 }),
        lib([['cc0/metal-sheet/metal_sheet_hit_01.flac', 4], ['cc0/metal-sheet/metal_sheet_hit_02.flac', 4], ['cc0/metal-sheet/metal_sheet_hit_05.flac', 4]], { atMs: [0, 2], pitch: [0, 2], gainDb: [-6, -4], highpassHz: 200, durationMs: 700, fadeOutMs: 400 }),
      ],
      // Thin tin lands loosely with a quick flutter.
      [
        from('scrap', 'sheet_metal_dropped', [1], { startMs: 5, pitch: [0.5, 2], durationMs: 1500, fadeOutMs: 700 }),
        from('scrap', 'sheet_metal_dropped', [2], { startMs: 180, atMs: [2, 5], pitch: [0, 1.5], gainDb: [-4, -2], durationMs: 900, fadeOutMs: 400 }),
      ],
    ],
  },
  'pipe-drop': {
    designs: [
      // One hollow steel pipe on concrete: a bright clang, two bounces and a ring.
      [
        from('pipe', 'steel_pipe_drop', [1, 3, 7, 6], { pitch: [-1, 1], fadeOutMs: 300 }),
        from('scrap', 'rebar_dropped', [1], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-9, -6], durationMs: 420, fadeOutMs: 280 }),
      ],
      // An armful of pipes goes down together.
      [
        from('pipe', 'pipes_fall', [1], { pitch: [-1, 0.5], fadeOutMs: 250 }),
        from('pipe', 'steel_pipe_drop', [2, 5, 8], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-3, -1], fadeOutMs: 300 }),
      ],
      // A heavy pole falls on boards and rolls out.
      [
        from('pipe', 'metal_pole_on_wood', [1], { pitch: [-1, 0.5], fadeOutMs: 500 }),
        from('pipe', 'metal_pole_on_wood', [4, 2, 6], { atMs: [0, 2], pitch: [-1, 1], gainDb: [0, 2] }),
        lib([['cc0/wood-floor-landings/plank_jump_02.flac', 6], ['cc0/wood-floor-landings/plank_jump_01.flac', 8], ['cc0/wood-floor-landings/plank_jump_04.flac', 6]], { atMs: 0, pitch: [-1, 1], gainDb: [-7, -4], fadeOutMs: 200 }),
      ],
      // Solid bar steel: dense, high and short.
      [
        from('scrap', 'rebar_dropped', [1], { pitch: [-0.5, 1], durationMs: 1800, fadeOutMs: 900 }),
        from('pipe', 'steel_pipe_drop', [4, 1], { atMs: [0, 2], pitch: [2, 4], gainDb: [-7, -5], durationMs: 700, fadeOutMs: 350 }),
      ],
    ],
  },
  // Glass stays at its own pitch or a little above, and its shards ring out in full.
  'bottle-smash': {
    designs: [
      // A beer bottle smashed on a rock: one sharp burst and bright pieces skating off.
      [
        from('bottle', 'beer_bottle_on_rock', [1], { pitch: [0, 1] }),
        from('bottle', 'bottle_smash_a', [1], { atMs: [0, 1], pitch: [0.5, 2], gainDb: [-2, 0] }),
      ],
      // Thrown down hard: it bursts and a spray of shards lands all around.
      [
        from('bottle', 'beer_bottle_smash_and_shards', [1], { pitch: [0, 1] }),
        from('bottle', 'bottle_smash_bright', [1], { atMs: [0, 1], pitch: [0, 1.5], gainDb: [0, 2] }),
      ],
      // A full swing against something hard, the whole bottle gone at once.
      [
        from('bottle', 'bottle_smash_b', [1], { pitch: [0, 1.5] }),
        from('bottle', 'glass_bottle_shatter', [1], { atMs: [0, 1], pitch: [0, 1.5], gainDb: [-3, -1] }),
        from('bottle', 'bottle_break_close', [1], { atMs: [0, 1], pitch: [0, 1.5], gainDb: [1, 3], highpassHz: 300 }),
      ],
      // Thick glass on concrete: a hard crash and big ringing pieces.
      [
        from('bottle', 'bottle_smash_garage', [1], { pitch: [0, 1], gainDb: -4, highpassHz: 120 }),
        from('bottle', 'beer_bottle_on_rock', [2], { atMs: [0, 1], pitch: [0, 2] }),
      ],
    ],
  },
  // Scrapes come from hard, uneven pulls. The chatter and the catches in them are the point.
  'metal-scrape': {
    designs: [
      // Something heavy and steel is dragged over concrete in two hard pulls.
      [
        from('metal-scrape', 'heavy_metal_scrape', [5], { startMs: 70, pitch: [-1, 1], durationMs: 1750, fadeOutMs: 300 }),
        from('metal-scrape', 'steel_disk_scrape', [1], { startMs: 20, atMs: [120, 260], pitch: [-2, 0], gainDb: [-11, -8], fadeInMs: 60, fadeOutMs: 400 }),
      ],
      // A long pipe screeches along the floor and rings out when it stops.
      [
        from('metal-scrape', 'metal_pipe_dragged_basement', [3], { startMs: 4, pitch: [-1, 1], highpassHz: 160, durationMs: 1700, fadeOutMs: 700 }),
        from('metal-scrape', 'heavy_metal_scrape', [4, 8], { startMs: 250, atMs: [160, 260], pitch: [0, 2], gainDb: [-7, -4], fadeInMs: 180, durationMs: 680, fadeOutMs: 300 }),
      ],
      // A steel plate catches, stutters and then slides free.
      [
        from('metal-scrape', 'steel_disk_on_concrete_a', [1], { startMs: 6, pitch: [-1.5, 0], durationMs: 1850, fadeOutMs: 450 }),
        from('metal-scrape', 'heavy_metal_scrape', [3], { startMs: 130, atMs: [0, 10], pitch: [-1, 1], gainDb: [-3, -1], fadeInMs: 8, durationMs: 1450, fadeOutMs: 400 }),
      ],
      // Three short rough drags across bare metal.
      [
        from('metal-scrape', 'heavy_metal_scrape', [1], { startMs: 60, pitch: [-1, 1], durationMs: 2200, fadeOutMs: 350 }),
        from('metal-scrape', 'sheet_metal_scratch', [1], { startMs: 300, atMs: [0, 120], pitch: [-1, 1], gainDb: [-9, -6], fadeInMs: 60, durationMs: 2300, fadeOutMs: 1000 }),
      ],
    ],
  },
  'metal-creak': {
    designs: [
      // Strained steel ticks and creaks, slowing down as the load settles.
      [
        from('creak', 'ship_hull_groan', [2], { startMs: 30, pitch: [-1, 1], highpassHz: 320, fadeInMs: 8, durationMs: 1430, fadeOutMs: 220 }),
        from('creak', 'metal_door_squeak', [2, 7], { atMs: [80, 260], pitch: [-2, 1], gainDb: [-8, -6], highpassHz: 250, fadeInMs: 40 }),
      ],
      // An old gate swings slowly, two worn hinges whining in turn.
      [
        lib([['cc0/ruin-creak/farm_gate_whine_08.flac', 400], ['cc0/ruin-creak/farm_gate_whine_05.flac', 20]], { pitch: [-1, 1], highpassHz: 220, fadeInMs: 25, fadeOutMs: 300 }),
        from('creak', 'ship_hull_groan', [5], { startMs: 40, atMs: [250, 500], pitch: [0, 2], gainDb: [0, 2], highpassHz: 500, fadeInMs: 120, fadeOutMs: 250 }),
      ],
      // A rusty hinge sinks in pitch, sticks, then judders.
      [
        from('creak', 'metal_door_squeak', [6], { startMs: 60, pitch: [-1, 1], highpassHz: 160, fadeInMs: 20, durationMs: 2350, fadeOutMs: 400 }),
        from('creak', 'metal_door_squeak', [5], { startMs: 1150, atMs: [650, 950], pitch: [-1, 1], gainDb: [3, 4], highpassHz: 200, fadeInMs: 180, durationMs: 1150, fadeOutMs: 450 }),
      ],
    ],
  },
  'metal-groan': {
    designs: [
      // A ship's hull twists: rough, slow and loaded.
      [
        from('creak', 'ship_hull_groan', [4], { startMs: 45, pitch: [-6, -4.5], highpassHz: 160, fadeInMs: 10, durationMs: 2750, fadeOutMs: 500 }),
        from('sheet', 'sheet_metal_wobble', [1], { atMs: [300, 700], pitch: [-3, -1], gainDb: [-8, -5], fadeInMs: 120, fadeOutMs: 500 }),
      ],
      // A huge iron frame takes the weight and moans.
      [
        from('creak', 'iron_gate_groan_a', [1], { startMs: 10, pitch: [-3, -2], fadeInMs: 20, durationMs: 3000, fadeOutMs: 800 }),
        from('creak', 'ship_hull_groan', [3], { startMs: 40, atMs: [200, 500], pitch: [-4, -2], gainDb: [-8, -5], highpassHz: 200, fadeInMs: 500, durationMs: 2400, fadeOutMs: 700 }),
      ],
      // Hollow steel swells and dies away, a second beam answering it.
      [
        from('creak', 'iron_gate_groan_c', [3], { startMs: 150, pitch: [-2, 0], fadeInMs: 60, durationMs: 2700, fadeOutMs: 600 }),
        from('creak', 'farm_gate_whine', [5, 8], { atMs: [200, 450], pitch: [-5, -3], gainDb: [-7, -4], highpassHz: 170, fadeInMs: 80, fadeOutMs: 400 }),
        from('creak', 'ship_hull_groan', [1], { startMs: 40, atMs: [350, 700], pitch: [-5, -3], gainDb: [-9, -6], highpassHz: 220, fadeInMs: 450, fadeOutMs: 600 }),
      ],
    ],
  },
  'metal-bend': {
    designs: [
      // A bar is forced round: it creaks faster and harder until it gives.
      [
        from('metal-bend', 'metal_piece_bent', [2, 3], { startMs: 90, pitch: [-1, 1], highpassHz: 260, fadeInMs: 15, fadeOutMs: 250 }),
        from('metal-bend', 'steel_plate_pop', [1, 2, 4], { atMs: [2320, 2420], pitch: [-3, -1], gainDb: [-2, 0], highpassHz: 200 }),
        from('sheet', 'sheet_metal_wobble', [1], { atMs: [500, 900], pitch: [-2, 0], gainDb: [-4, -2], fadeInMs: 200, durationMs: 1500, fadeOutMs: 500 }),
      ],
      // Thin steel whines as it folds, then jumps into its new shape.
      [
        from('creak', 'farm_gate_whine', [2], { startMs: 1700, pitch: [-2, 0], highpassHz: 300, fadeInMs: 20, durationMs: 1500, fadeOutMs: 400 }),
        from('metal-bend', 'metal_piece_bent', [4, 1], { startMs: 100, atMs: [0, 60], pitch: [0, 2], gainDb: [-2, 0], highpassHz: 320, fadeInMs: 60, durationMs: 1000, fadeOutMs: 180 }),
        from('metal-bend', 'steel_plate_pop', [7, 8, 9], { atMs: [900, 960], pitch: [-2, 0], gainDb: [1, 2], highpassHz: 200 }),
      ],
      // A sheet is folded over: it groans, buckles and crunches flat.
      [
        from('metal-bend', 'sheet_metal_buckling', [1], { startMs: 100, pitch: [-1, 1], fadeInMs: 12, durationMs: 1950, fadeOutMs: 350 }),
        from('metal-bend', 'steel_plate_pop', [3, 6, 5], { atMs: [1245, 1275], pitch: [-2, 0], gainDb: [4, 5], highpassHz: 200 }),
      ],
    ],
  },
  'oil-drum-hit': {
    designs: [
      // An empty steel drum struck on its side: a loud clang that rings on.
      [
        from('drum', 'metal_barrel_hit_a', [7, 5, 4, 1, 6], { pitch: [-1, 1], fadeOutMs: 180 }),
        from('drum', 'beer_keg_hit', [1], { atMs: [0, 1], pitch: [-3, -1], gainDb: [-3, -1], highpassHz: 900, durationMs: 700, fadeOutMs: 450 }),
        from('drum', 'oil_tank_boom', [1, 4], { atMs: [2, 6], pitch: [2, 4], gainDb: [-7, -5], durationMs: 1300, fadeOutMs: 900 }),
      ],
      // Hit on the lid: tighter, harder and hollow.
      [
        from('drum', 'metal_barrel_hit_b', [6, 5, 4, 9, 7], { pitch: [0, 1.5] }),
        lib([['cc0/steel-strikes/steel_on_steel_01.flac', 4], ['cc0/steel-strikes/steel_on_steel_04.flac', 4], ['cc0/steel-strikes/steel_on_steel_07.flac', 4]], { atMs: [0, 1], pitch: [-1, 1], gainDb: [-6, -4], highpassHz: 1200, durationMs: 420, fadeOutMs: 260 }),
      ],
      // A big half-full tank booms and echoes.
      [
        from('drum', 'oil_tank_boom', [1, 3], { pitch: [-1, 1], durationMs: 1900, fadeOutMs: 1100 }),
        from('drum', 'metal_barrel_hit_b', [2, 3, 7], { atMs: [0, 1], pitch: [-2, 0], gainDb: [0, 2] }),
      ],
    ],
  },
  'oil-drum-roll': {
    designs: [
      // An empty drum knocks its way across rough ground.
      [
        from('drum', 'metal_barrel_roll', [2], { startMs: 487, pitch: [-1, 0.5], highpassHz: 60, durationMs: 3200, fadeOutMs: 700 }),
        from('drum', 'metal_barrel_roll', [4], { startMs: 2300, pitch: [-2, 0], highpassHz: 80, gainDb: [-13, -10], fadeInMs: 60, durationMs: 2800, fadeOutMs: 900 }),
      ],
      // It rolls fast and close, rattling without a pause, and slows down.
      [
        from('drum', 'metal_barrel_roll', [4], { startMs: 980, pitch: [-1, 1], highpassHz: 60, fadeInMs: 4, durationMs: 3600, fadeOutMs: 900 }),
      ],
      // Down a slope: a loose rumble with a hop in it.
      [
        from('drum', 'metal_barrel_roll', [3], { startMs: 607, pitch: [-2, -0.5], highpassHz: 60, durationMs: 3300, fadeOutMs: 800 }),
        from('drum', 'metal_barrel_roll', [1], { startMs: 330, atMs: [300, 420], pitch: [-1, 1], gainDb: [-6, -4], highpassHz: 80, durationMs: 1400, fadeOutMs: 500 }),
      ],
    ],
  },
  'trash-can-knock': {
    designs: [
      // A quick knock on the side of a metal bin.
      [
        from('trashcan', 'metal_trash_can_hit', [4, 10], { pitch: [-1, 1] }),
        lib([['cc0/metal-sheet/metal_sheet_hit_05.flac', 4], ['cc0/metal-sheet/metal_sheet_hit_01.flac', 4]], { atMs: [0, 2], pitch: [0, 2], gainDb: [-9, -7], highpassHz: 300, durationMs: 260, fadeOutMs: 160 }),
      ],
      // A harder kick low down, the whole can booms.
      [
        from('trashcan', 'metal_trash_can_hit', [9, 3, 8], { pitch: [-1, 1], highpassHz: 190 }),
        from('drum', 'metal_barrel_hit_b', [1, 3, 8], { atMs: [0, 1], pitch: [1, 3], highpassHz: 150, gainDb: [-4, -2], fadeOutMs: 200 }),
      ],
      // The can is bumped and its lid jumps.
      [
        from('trashcan', 'trash_can_lid', [3], { startMs: 1, atMs: [20, 45], pitch: [-1, 1], gainDb: [-6, -4], highpassHz: 200, durationMs: 700, fadeOutMs: 450 }),
        from('trashcan', 'metal_trash_can_hit', [1, 6, 7, 2, 5], { pitch: [-0.5, 1.5] }),
      ],
    ],
  },
  'stone-scrape': {
    designs: [
      // A concrete block catches, then drags hard across another block.
      [
        from('stone-scrape', 'cinder_block_scrape_a', [4], { startMs: 98, pitch: [-1, 1], fadeOutMs: 200 }),
        from('stone-scrape', 'cinder_block_scrape_a', [6, 1], { startMs: 60, atMs: [120, 260], pitch: [-1, 1], gainDb: [-8, -5], fadeInMs: 60, fadeOutMs: 250 }),
        from('brick', 'stone_block_knock', [1, 3, 5, 7], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-7, -5], durationMs: 200, fadeOutMs: 100 }),
      ],
      // A brick rubs quickly over rough brick, bright and dry.
      [
        from('stone-scrape', 'brick_scrape', [3, 4], { startMs: 55, pitch: [-1, 1], fadeInMs: 8, fadeOutMs: 130 }),
        from('stone-scrape', 'brick_dragged', [4], { startMs: [150, 520], pitch: [0, 1.5], gainDb: [-6, -4], fadeInMs: 40, durationMs: 580, fadeOutMs: 220 }),
      ],
      // Two short shoves, the stone juddering as it moves.
      [
        from('stone-scrape', 'cinder_block_scrape_b', [2], { startMs: 32, pitch: [-1.5, 0.5], fadeOutMs: 180 }),
        from('stone-scrape', 'brick_dragged', [7], { startMs: 60, pitch: [-1, 1], gainDb: [-7, -4], fadeInMs: 30, durationMs: 1350, fadeOutMs: 300 }),
        from('brick', 'stone_block_knock', [2, 6, 9], { atMs: [6, 12], pitch: [-1, 1], gainDb: [2, 3], durationMs: 180, fadeOutMs: 90 }),
      ],
    ],
  },
  'scrap-pile': {
    designs: [
      // A crate of junk is tipped onto the heap and everything shifts.
      [
        from('junk', 'junk_box_dropped', [2, 4, 3, 6], { pitch: [-1, 1], durationMs: 1150, fadeOutMs: 400 }),
        from('junk', 'scrap_metal_rummage', [3], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-8, -5], fadeOutMs: 250 }),
      ],
      // Somebody digs through scrap: pieces bang, scrape and slide off.
      [
        from('junk', 'scrap_metal_rummage', [1], { pitch: [-1, 1], fadeOutMs: 350 }),
        lib([['cc0/ruin-scrap/pipes_clattering_02.flac', 670], ['cc0/ruin-scrap/pipes_clattering_01.flac', 780]], { atMs: [330, 480], pitch: [-1, 1], gainDb: [-2, 0], durationMs: 1150, fadeOutMs: 450 }),
        from('scrap', 'rebar_dropped', [1], { atMs: [0, 2], pitch: [0, 2], gainDb: [1, 2], highpassHz: 900, durationMs: 500, fadeOutMs: 350 }),
      ],
      // The whole pile gives way and long pieces tumble down it.
      [
        from('scrap', 'scrap_metal_dropped', [5], { pitch: [-1, 0.5], durationMs: 2900, fadeOutMs: 700 }),
        from('junk', 'junk_box_dropped', [5, 1], { atMs: [0, 3], pitch: [-2, 0], gainDb: [-3, -1], fadeOutMs: 300 }),
      ],
    ],
  },
  'plastic-break': {
    designs: [
      // A plastic casing cracks open in one blow and its pieces skitter over the floor.
      [
        from('plastic', 'plastic_case_break', [3], { pitch: [-1, 1], fadeOutMs: 200 }),
        from('plastic', 'plastic_strip_snap', [1], { atMs: [0, 1], pitch: [-1, 1], gainDb: [-3, -1], durationMs: 350, fadeOutMs: 200 }),
        from('plastic', 'plastic_case_break', [5], { startMs: 110, atMs: [170, 260], pitch: [-1, 1], gainDb: [-8, -5], fadeInMs: 4, durationMs: 1000, fadeOutMs: 350 }),
      ],
      // A big hollow plastic box is smashed and falls apart.
      [
        from('plastic', 'plastic_boxes_fall', [3], { pitch: [-1.5, 0.5], fadeOutMs: 250 }),
        from('plastic', 'plastic_case_break', [4], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-1, 1], durationMs: 720, fadeOutMs: 350 }),
      ],
      // Thin plastic snaps, sharp and dry, then two bits drop.
      [
        from('plastic', 'plastic_strip_snap', [1], { pitch: [-1, 1] }),
        from('plastic', 'plastic_case_break', [1], { atMs: [0, 2], pitch: [0, 2], gainDb: [-3, -1], durationMs: 320, fadeOutMs: 180 }),
        from('plastic', 'plastic_boxes_fall', [2], { atMs: [3, 5], pitch: [2, 4], gainDb: [-3, -1], highpassHz: 150, fadeOutMs: 120 }),
        from('plastic', 'plastic_strip_snap', [4, 3], { atMs: [240, 330], pitch: [-1, 1], gainDb: [-10, -8] }),
        from('plastic', 'plastic_strip_snap', [2], { atMs: [420, 520], pitch: [-1, 1], gainDb: [-14, -11] }),
      ],
    ],
  },
  'stone-grind': {
    designs: [
      // A heavy stone door drags across its sill and thuds home.
      [
        from('stone-scrape', 'cinder_block_scrape_a', [3], { startMs: 90, pitch: [-2.5, -1.5], fadeInMs: 20, durationMs: 2700, fadeOutMs: 160 }),
        from('stone-scrape', 'brick_dragged', [8], { startMs: 120, pitch: [-4, -3], gainDb: [-3, -1], lowpassHz: 2500, fadeInMs: 60, durationMs: 2750, fadeOutMs: 150 }),
        from('brick', 'stone_block_knock', [2, 4, 8], { atMs: 0, pitch: [-3, -1], gainDb: [-8, -6] }),
        from('large-rocks', 'large_rock_drop', [2, 5, 15], { atMs: 2690, pitch: [-4, -2], gainDb: [0, 2], durationMs: 420, fadeOutMs: 200 }),
        from('stone-block', 'cinder_block_set_down', [1], { atMs: 2690, pitch: [-4, -2], gainDb: [1, 3], durationMs: 420, fadeOutMs: 260 }),
      ],
      // A granite slab jerks along: it sticks, slips and sticks again.
      [
        from('stone-scrape', 'granite_block_moved', [6], { startMs: 30, pitch: [-2, -1], fadeOutMs: 150 }),
        from('stone-scrape', 'granite_block_moved', [3, 1], { startMs: 20, atMs: [1180, 1260], pitch: [-2, -1], gainDb: [-1, 1], fadeOutMs: 150 }),
        from('stone-scrape', 'brick_dragged', [9], { startMs: 60, pitch: [-3, -2], gainDb: [-3, -1], fadeInMs: 80, durationMs: 2300, fadeOutMs: 400 }),
        from('stone-scrape', 'granite_block_moved', [9], { startMs: 35, atMs: [1850, 1950], pitch: [-2, -1], gainDb: [-2, 0], durationMs: 410, fadeOutMs: 90 }),
      ],
      // A tomb lid is heaved aside in two long pushes, deep and rough.
      [
        from('stone-grind', 'cobblestone_grind_long', [4, 1], { startMs: 20, pitch: [-2, -0.5], fadeInMs: 25, durationMs: 1900, fadeOutMs: 350 }),
        from('stone-grind', 'cobblestone_grind_long', [5, 2], { startMs: 30, atMs: [1700, 1820], pitch: [-2, -0.5], gainDb: [0, 1], fadeInMs: 60, fadeOutMs: 250 }),
        from('stone-scrape', 'cinder_block_scrape_b', [7, 2], { startMs: 40, atMs: [80, 200], pitch: [-1, 1], gainDb: [-9, -7], highpassHz: 700, fadeInMs: 40, fadeOutMs: 250 }),
        from('stone-door', 'heavy_stone_slab_b', [1, 2], { startMs: [100, 900], pitch: [-1, 1], gainDb: [-7, -5], fadeInMs: 60, durationMs: 3300, fadeOutMs: 500 }),
      ],
    ],
  },
  'manhole-cover': {
    designs: [
      // The iron cover falls back into its ring: one heavy clang with street underneath.
      [
        from('steel-disk', 'steel_disk_drop', [2, 5, 1, 7], { pitch: [-2, -1], fadeOutMs: 250 }),
        from('manhole', 'manhole_cover_stepped_on', [1, 2, 6], { atMs: [0, 2], pitch: [-2, 0], gainDb: [1, 2] }),
        from('stone-block', 'cinder_block_set_down', [1], { atMs: [0, 3], pitch: [-4, -2], gainDb: [-5, -3], lowpassHz: 1500, durationMs: 260, fadeOutMs: 160 }),
      ],
      // Somebody steps on a loose one and it rocks: clank, clunk.
      [
        from('manhole', 'manhole_cover_stepped_on', [3, 5, 7, 4], { pitch: [-1.5, 0.5] }),
        from('manhole', 'manhole_cover_clack', [1, 2], { atMs: [0, 2], pitch: [-1, 1], gainDb: [-3, -1] }),
        from('steel-disk', 'steel_disk_drop', [6, 1, 3], { atMs: [0, 1], pitch: [-1, 1], gainDb: [-6, -4], highpassHz: 1200, durationMs: 140, fadeOutMs: 110 }),
        from('stone-block', 'cinder_block_set_down', [1], { atMs: [3, 5], pitch: [-2, 0], gainDb: [-3, -1], lowpassHz: 1200, durationMs: 130, fadeOutMs: 90 }),
        from('manhole', 'manhole_cover_stepped_on', [8, 9, 6], { atMs: [150, 210], pitch: [-1, 1], gainDb: [-6, -4] }),
      ],
      // Hauled across the road and dropped into place.
      [
        from('metal-scrape', 'steel_disk_on_concrete_b', [1], { startMs: 620, pitch: [-2, -0.5], fadeInMs: 5, durationMs: 1080, fadeOutMs: 70 }),
        from('steel-disk', 'steel_disk_drop', [3, 6, 8, 4], { atMs: 1060, pitch: [-2, -1], gainDb: [2, 3], fadeOutMs: 250 }),
        from('manhole', 'manhole_cover_clack', [1], { atMs: 1061, pitch: [-2, 0], gainDb: [0, 1] }),
      ],
    ],
  },
  'shopping-cart': {
    designs: [
      // Pushed over rough ground: the wire basket jumps and jingles, one wheel shudders.
      [
        from('shopping-cart', 'wire_cart_rolling', [2, 5], { startMs: 35, pitch: [-1, 1], fadeInMs: 10, durationMs: 2600, fadeOutMs: 600 }),
        from('shopping-cart', 'grocery_cart_on_concrete', [2], { startMs: [200, 2400], pitch: [-1, 1], gainDb: [1, 2], fadeInMs: 40, durationMs: 2600, fadeOutMs: 700 }),
      ],
      // Shoved into the row of parked carts, bump and bump again.
      [
        from('shopping-cart', 'shopping_cart_pushed_into_row', [2], { startMs: 88, pitch: [-1, 1], fadeOutMs: 350 }),
        from('shopping-cart', 'shopping_cart_rolling', [3, 1], { startMs: [200, 900], pitch: [-1, 1], gainDb: [-15, -12], fadeInMs: 60, durationMs: 1900, fadeOutMs: 400 }),
        from('shopping-cart', 'shopping_cart_taken_out', [4, 3], { atMs: [1705, 1720], pitch: [-1, 1], gainDb: [2, 3] }),
      ],
      // Yanked out with a crash of wire and rolled off, rattling.
      [
        from('shopping-cart', 'shopping_cart_taken_out', [4, 3], { pitch: [-1, 1] }),
        from('shopping-cart', 'shopping_carts_clash', [1, 3], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-4, -2], fadeOutMs: 350 }),
        from('shopping-cart', 'wire_cart_rolling', [6, 4, 3], { startMs: [40, 200], atMs: [240, 380], pitch: [-1, 1], gainDb: [-5, -3], fadeInMs: 150, durationMs: 1800, fadeOutMs: 700 }),
      ],
    ],
  },
  'crate-push': {
    designs: [
      // One good shove: the crate breaks loose with a knock and slides to a stop.
      [
        from('crate-push', 'wooden_box_pushed_a', [2, 1, 6], { startMs: 40, pitch: [-1, 1], fadeInMs: 6, fadeOutMs: 250 }),
        from('crate', 'wooden_crate_on_asphalt', [2, 4], { atMs: [0, 3], pitch: [-1, 1], gainDb: [-3, -1], highpassHz: 90, durationMs: 220, fadeOutMs: 130 }),
        from('crate', 'planks_rubbing', [1], { startMs: 250, atMs: [200, 380], pitch: [-1, 1], gainDb: [-10, -7], fadeInMs: 60, fadeOutMs: 200 }),
      ],
      // Dragged over old boards, catching on the gaps between them.
      [
        from('crate', 'wooden_crate_on_asphalt', [3, 1], { pitch: [-1, 1], gainDb: [-7, -5], highpassHz: 90, durationMs: 200, fadeOutMs: 120 }),
        from('crate', 'bookshelf_scraped', [1], { pitch: [-1, 0.5], highpassHz: 110, durationMs: 1430, fadeOutMs: 200 }),
        from('crate', 'planks_rubbing', [1], { startMs: 50, atMs: [80, 200], pitch: [-2, 0], gainDb: [0, 2], fadeInMs: 30, fadeOutMs: 200 }),
        from('crate-push', 'wooden_box_pushed_b', [1], { startMs: 30, atMs: [60, 160], pitch: [-1, 1], gainDb: [-4, -2], fadeInMs: 50, fadeOutMs: 150 }),
      ],
      // Heavy and loaded: two short shoves, the box knocking down after each.
      [
        from('crate-push', 'full_chest_slid', [3, 7, 11], { startMs: 20, pitch: [-2, -0.5], fadeInMs: 5, fadeOutMs: 150 }),
        from('crate-push', 'full_chest_slid', [9, 13, 6], { startMs: 25, atMs: [620, 720], pitch: [-2, -0.5], gainDb: [0, 1], fadeInMs: 15, fadeOutMs: 200 }),
        from('crate-push', 'furniture_dragged', [1], { startMs: [1250, 1450], pitch: [-1, 1], gainDb: [-9, -6], highpassHz: 90, fadeInMs: 30, durationMs: 1300, fadeOutMs: 350 }),
        from('crate', 'wooden_crate_on_asphalt', [1, 3], { atMs: [0, 3], pitch: [-2, 0], gainDb: [-3, -1], highpassHz: 90, durationMs: 200, fadeOutMs: 120 }),
      ],
    ],
  },
  // Real stones rolled round and round in a stone bowl, slowed until they weigh as much as a boulder.
  'boulder-roll': {
    loopMs: 8000,
    designs: [
      // One great round rock: every turn swells and dips, small stones crackle underneath.
      [
        from('stone-roll', 'stone_rolling_round_a', [1], { startMs: [40, 400], pitch: -6, durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
        from('stone-roll', 'stone_rolling_round_b', [1], { startMs: [5200, 6400], pitch: -8, lowpassHz: 700, gainDb: [-3, -2], durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
        from('stone-roll', 'small_rocks_rolling_down', [1], { startMs: 3400, pitch: 0, highpassHz: 500, gainDb: [-9, -7], durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
      ],
      // A lumpy one that thumps over its own corners and crushes the gravel under it.
      [
        from('stone-roll', 'stone_rolling_round_b', [2], { startMs: [9800, 10400], pitch: -5, lowpassHz: 1200, durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
        from('stone-roll', 'big_rock_moved', [1], { startMs: 40, pitch: -2, durationMs: 9600, gainDb: [-8, -6], fadeInMs: 10, fadeOutMs: 20 }),
        from('rumble', 'deep_ground_rumble', [1], { startMs: [100, 4000], gainDb: [-9, -7], durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
      ],
      // Close by, grinding over pavement: it catches on every edge.
      [
        from('stone-scrape', 'brick_dragged', [3], { startMs: 40, pitch: -9, durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
        from('stone-roll', 'stone_rolling_round_b', [1], { startMs: [500, 4000], pitch: -4, lowpassHz: 1200, gainDb: [-6, -4], durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
        from('stone-roll', 'stone_rolling_round_a', [2], { startMs: [100, 300], pitch: -2, gainDb: [-4, -2], durationMs: 9600, fadeInMs: 10, fadeOutMs: 20 }),
      ],
    ],
  },
  'rock-tumble': {
    designs: [
      // A fist-sized rock drops, skips and rolls out over stone.
      [
        from('stone-roll', 'stone_falls_and_rolls', [2, 3, 4], { pitch: [-1, 1], highpassHz: 90, fadeOutMs: 200 }),
        lib([['cc0/stone/stone_sphere_hit_02.flac', 5], ['cc0/stone/stone_sphere_hit_04.flac', 5], ['cc0/stone/stone_sphere_hit_06.flac', 5]], { atMs: [0, 1], pitch: [-2, 0], gainDb: [-3, -1] }),
      ],
      // Down a flight of stone steps, clack by clack.
      [
        from('stone-stairs', 'rocks_down_stone_stairs', [4, 3, 1], { pitch: [-1, 1], fadeOutMs: 150 }),
        from('brick', 'stone_block_knock', [3, 7, 10], { atMs: [0, 1], pitch: [-1, 1], gainDb: [-3, -1], durationMs: 180, fadeOutMs: 100 }),
        from('stone-roll', 'stone_falls_and_rolls', [7, 8], { atMs: [3, 5], pitch: [-1, 1], gainDb: [-2, 0], highpassHz: 90, durationMs: 380, fadeOutMs: 200 }),
        from('stone-stairs', 'rocks_down_stone_stairs', [5, 6], { atMs: [820, 900], pitch: [-2, 0], gainDb: [-6, -4], fadeOutMs: 150 }),
      ],
      // A bigger one thuds down among loose stones and takes a few with it.
      [
        from('large-rocks', 'large_rock_drop', [5, 2, 6], { pitch: [-3, -1.5], durationMs: 420, fadeOutMs: 200 }),
        from('rockslide', 'boulder_bounce_b', [1, 2], { atMs: [180, 260], pitch: [-2, 0], gainDb: [-4, -2], highpassHz: 90, fadeOutMs: 350 }),
        lib([['cc0/stone/rock_throw_on_rock_pile_03.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_08.flac', 4], ['cc0/stone/rock_throw_on_rock_pile_11.flac', 4]], { atMs: [0, 2], pitch: [-3, -1], gainDb: [-2, 0], fadeOutMs: 200 }),
      ],
    ],
  },
};
