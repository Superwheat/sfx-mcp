// Kitchen and household. Times in ms point just before the contact named in the comment.
// Takes cut on a hit start 8 ms before it, so startMs 5 puts every contact 3 ms in and layers fuse.
const from = pack => (id, startMs, options) => ({ source: `cc0/kitchen-${pack}/${id}.flac`, startMs, ...options });
const dish = from('plate-break');
const mug = from('mug-break');
const setPlate = from('plate-down');
const cutlery = from('cutlery');
const pan = from('sizzle');
const cup = from('cup-down');
const cork = from('cork');
const can = from('can');
const cap = from('bottle-cap');
const pot = from('pan-hit');
const bottle = from('bottle-drop');
const knife = from('knife');
const chop = from('chopping');
const kettle = from('kettle');
const frying = from('frying');
const shower = from('shower');
const tap = from('faucet');
const toilet = from('toilet');
const micro = from('microwave');
const chair = from('chair');
const broom = from('broom');
const curtain = from('curtain');
const vacuum = from('vacuum');
const fan = from('fan');
const washer = from('washing-machine');
const bedFrame = from('bed');
const toaster = from('toaster');
const bell = from('doorbell');
const blend = from('blender');
const mortar = from('mortar');
const stir = from('stir');
const egg = from('egg');
const pots = from('pots');
const dishes = from('dishes');
const drawer = from('drawers');
const cupboard = from('cupboards');
const fridge = from('fridge');
const oven = from('oven');
const lib = (source, startMs, options) => ({ source, startMs, ...options });

// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));

// Loop beds run a second past the loop, where the render folds them back onto the start.
const bed = (loopMs, pool, settings) => all(pool, { durationMs: loopMs + 1200, fadeInMs: 20, fadeOutMs: 20, ...settings });

// Single cracks of real porcelain, bright to 20 kHz.
const cracks = (ids, settings) => all(ids.map(n => dish(`porcelain_crack_${String(n).padStart(2, '0')}`, 5)), { fadeInMs: 0.25, fadeOutMs: 60, ...settings });

export default {
  // Never pitched down or filtered: the crack and the ring of the shards are the sound.
  'plate-break': { designs: [
    // A dinner plate hits a hard floor, splits, and the halves break again.
    [
      [dish('plate_dropped_break_01', 5, { durationMs: 1750, fadeOutMs: 300, pitch: [-0.3, 1.2] })],
      cracks([1, 4, 6, 9], { gainDb: [-5, -2], pitch: [0, 2] }),
      all([dish('pottery_dish_smash_02', 270), dish('pottery_dish_smash_03', 262), dish('pottery_dish_smash_01', 184)], { atMs: [250, 330], durationMs: 900, fadeInMs: 1, fadeOutMs: 350, gainDb: [-12, -8], pitch: [0, 2] }),
    ],
    // A heavy pottery dish smashes and its pieces ring across the boards.
    [
      [dish('pottery_dish_smash_02', 5, { durationMs: 1550, fadeOutMs: 300, pitch: [-0.3, 1] }), dish('pottery_dish_smash_03', 5, { durationMs: 1600, fadeOutMs: 300, pitch: [-0.3, 1] })],
      cracks([5, 7, 11, 13], { gainDb: [-4, -1], pitch: [0, 2] }),
    ],
    // A thin plate shatters at once. Small shards skitter away.
    [
      [dish('old_plate_break_01', 5, { durationMs: 800, fadeOutMs: 200, pitch: [-0.3, 1.2] })],
      all([dish('old_plate_break_03', 5), dish('old_plate_break_04', 5)], { durationMs: 480, fadeInMs: 0.25, fadeOutMs: 330, gainDb: [-3, -1], pitch: [0, 2] }),
      cracks([3, 8, 10, 12], { gainDb: [-9, -6], pitch: [0, 2] }),
      all([dish('old_plate_break_02', 677), dish('old_plate_break_02', 975), dish('old_plate_break_04', 767)], { atMs: [110, 190], durationMs: 760, fadeInMs: 1, fadeOutMs: 350, gainDb: [-8, -5], pitch: [0, 1.5] }),
    ],
    // A big plate comes down flat and goes everywhere.
    [
      [dish('plate_dropped_break_02', 5, { durationMs: 1700, fadeOutMs: 350, pitch: [-0.3, 1] })],
      cracks([1, 5, 8, 12], { gainDb: [-5, -2], pitch: [0, 2] }),
      all([dish('pottery_dish_smash_04', 283), dish('pottery_dish_smash_04', 545), dish('old_plate_break_04', 627)], { atMs: [380, 520], durationMs: 800, fadeInMs: 1, fadeOutMs: 350, gainDb: [-14, -10], pitch: [0, 2] }),
    ],
    // A crock bursts in one go.
    [
      [dish('pottery_dish_smash_04', 5, { durationMs: 1060, fadeOutMs: 200, pitch: [-0.3, 1] }), dish('pottery_dish_smash_01', 5, { durationMs: 1500, fadeOutMs: 250, pitch: [-0.3, 1] })],
      cracks([2, 4, 9, 13], { gainDb: [-3, 0], pitch: [0, 2] }),
    ],
  ] },

  'mug-break': { designs: [
    // A thick mug bursts on a stone floor.
    [
      [mug('mug_breaking_01', 5, { durationMs: 1300, fadeOutMs: 350, pitch: [-0.3, 1.2] })],
      cracks([4, 6, 9, 10], { gainDb: [-6, -3], pitch: [-0.3, 2] }),
    ],
    // A cup shatters on tiles in a bare room.
    [
      [mug('cup_shatters_on_tile_01', 5, { durationMs: 2300, fadeOutMs: 900, pitch: [-0.3, 1.2] })],
      cracks([3, 8, 12, 1], { gainDb: [-3, 0], pitch: [-0.3, 2] }),
    ],
    // The mug splits into a few big pieces that ring and spin.
    [
      [mug('mug_smash_01', 5, { durationMs: 1330, fadeOutMs: 350, pitch: [-0.3, 1.2] })],
      cracks([2, 5, 11, 7], { gainDb: [-7, -4], pitch: [-0.3, 2] }),
      [mug('mug_smash_bounce_01', 5, { durationMs: 200, fadeOutMs: 150, gainDb: [-9, -6] })],
    ],
  ] },

  // A drawer needs its whole travel: the pull, the slide with the things inside moving, and the stop.
  'drawer-open': { designs: [
    // A cutlery drawer pulled open. Knives and forks slide along and hit the front.
    [
      [drawer('cutlery_drawer_open_01', 226, { durationMs: 1250 }), drawer('cutlery_drawer_open_02', 248, { durationMs: 1420 }), drawer('cutlery_drawer_open_03', 172, { durationMs: 1640 })].map(take => ({ ...take, fadeInMs: 4, fadeOutMs: 250, pitch: [-1, 1] })),
      [drawer('wooden_drawer_open_01', 24, { durationMs: 1040, fadeInMs: 4, fadeOutMs: 250, gainDb: [-12, -9], pitch: [-1.5, 1] })],
    ],
    // A plain wooden drawer: wood dragging on wood, then it stops with a knock.
    [
      [drawer('wooden_drawer_open_01', 24, { highpassHz: 130, durationMs: 1040, fadeInMs: 3, fadeOutMs: 200, pitch: [-0.1, 0.1] })],
      [drawer('cutlery_drawer_open_03', 1553, { atMs: 748, durationMs: 270, fadeOutMs: 150, gainDb: [-9, -6], pitch: [-1.5, 1.5] }), drawer('cutlery_drawer_open_02', 1433, { atMs: 748, durationMs: 250, fadeOutMs: 150, gainDb: [-9, -6], pitch: [-1.5, 1.5] })],
    ],
    // An old chest: the drawer drags dry in its frame and stops against the block.
    [
      [drawer('old_wooden_drawer_open_01', [420, 620], { durationMs: 1480, fadeInMs: 8, fadeOutMs: 200, pitch: [-1.5, 1] })],
      [drawer('cutlery_drawer_open_02', 1000, { atMs: [760, 860], durationMs: 620, fadeInMs: 30, fadeOutMs: 200, gainDb: [-12, -9], pitch: [-1, 1] })],
    ],
  ] },

  'drawer-close': { designs: [
    // A full cutlery drawer shoved home. Everything jumps when it slams.
    [
      [drawer('cutlery_drawer_close_02', 840, { atMs: 0 }), drawer('cutlery_drawer_close_01', 966), drawer('cutlery_drawer_close_03', 634)].map(take => ({ ...take, durationMs: 1080, fadeInMs: 6, fadeOutMs: 450, pitch: [-0.2, 0.2] })),
      [drawer('kitchen_drawer_close_01', 1005, { atMs: 277, durationMs: 420, fadeOutMs: 300, gainDb: [-9, -6], pitch: [-2, 1] })],
    ],
    // A light kitchen drawer runs in on its rails, thumps shut and bounces once.
    [
      [drawer('kitchen_drawer_close_01', 610, { durationMs: 1500, fadeInMs: 6, fadeOutMs: 350, pitch: [-0.15, 0.15] })],
      [lib('fsd50k/drawer-open-or-close/142594.wav', 205, { atMs: 393, durationMs: 330, fadeOutMs: 200, gainDb: [-10, -7], pitch: [-1, 1.5] }), drawer('cutlery_drawer_close_03', 911, { atMs: 395, durationMs: 420, fadeOutMs: 300, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
    // An old wooden drawer rubs its way in and knocks against the back.
    [
      [drawer('old_wooden_drawer_close_01', 1600, { durationMs: 960, fadeInMs: 8, fadeOutMs: 300, pitch: [-0.1, 0.1] })],
      [drawer('kitchen_drawer_close_01', 1005, { atMs: 535, durationMs: 420, fadeOutMs: 300, gainDb: [-10, -7], pitch: [-3, 0] })],
    ],
    // A drawer eased in on wooden runners, then pushed the last bit home.
    [
      [drawer('slow_wooden_drawer_close_01', 700, { durationMs: 840 }), drawer('slow_wooden_drawer_close_02', 720, { durationMs: 880 })].map(take => ({ ...take, fadeInMs: 8, fadeOutMs: 220, pitch: [-0.15, 0.15] })),
      [lib('fsd50k/drawer-open-or-close/142594.wav', 205, { atMs: 421, durationMs: 330, fadeOutMs: 200, gainDb: [-9, -6], pitch: [-2, 1] })],
    ],
  ] },

  'cupboard-open': { designs: [
    // An old cabinet door comes unstuck with a knock and swings to its stop.
    [
      [cupboard('cabinet_door_open_01', 5, { durationMs: 1180 }), cupboard('cabinet_door_open_02', 12, { durationMs: 1420 }), cupboard('cabinet_door_open_03', 108, { durationMs: 1250 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 300, pitch: [-1, 1.5] })),
      [lib('fsd/cupboard-open-or-close/09a3f30d.wav', 2, { durationMs: 480, fadeOutMs: 250, gainDb: [-9, -6], pitch: [-1, 1.5] })],
    ],
    // A cupboard held by a magnet: it snaps loose and the door swings.
    [
      [cupboard('magnet_cupboard_open_01', 5, { durationMs: 680, fadeOutMs: 250, pitch: [-1, 1.5] })],
      [cupboard('cabinet_door_open_01', 5, { durationMs: 420, fadeOutMs: 250, gainDb: [-9, -6], pitch: [0, 2] })],
    ],
    // A kitchen cabinet full of dishes: the catch snaps, the door swings and knocks at the end of its hinge.
    [
      [cupboard('kitchen_cabinet_open_01', 70, { durationMs: 1430 }), cupboard('kitchen_cabinet_open_02', 30, { durationMs: 1120 })].map(take => ({ ...take, fadeInMs: 2, fadeOutMs: 300, pitch: [-1, 1.5] })),
      [cupboard('magnet_cupboard_open_01', 5, { durationMs: 420, fadeOutMs: 300, gainDb: [-10, -7], pitch: [0, 2] })],
    ],
  ] },

  'cupboard-close': { designs: [
    // A wooden cabinet door claps shut and the frame answers.
    [
      [cupboard('cabinet_door_close_01', 385), cupboard('cabinet_door_close_02', 578), cupboard('cabinet_door_close_03', 724)].map(take => ({ ...take, durationMs: 780, fadeInMs: 4, fadeOutMs: 350, pitch: [-1, 1.5] })),
      [lib('fsd/cupboard-open-or-close/6e34209a.wav', 376, { atMs: 24, durationMs: 420, fadeOutMs: 250, gainDb: [-6, -3], pitch: [-1, 1.5] })],
    ],
    // The door meets its magnet, bounces and settles.
    [
      [cupboard('magnet_cupboard_close_01', 5, { durationMs: 760, fadeOutMs: 300, pitch: [-0.5, 0.5] })],
      [lib('oga/home-foley/Kitchen/Kitchen_22.wav', 258, { atMs: 92, durationMs: 380, fadeOutMs: 250, gainDb: [-7, -4], pitch: [-1, 1.5] })],
    ],
    // A light cabinet door let go: it swings, slaps the frame and the shelves rattle after it.
    [
      [cupboard('kitchen_cabinet_close_02', 225), cupboard('kitchen_cabinet_close_03', 627)].map(take => ({ ...take, durationMs: 850, fadeInMs: 6, fadeOutMs: 350, pitch: [-0.4, 0.4] })),
      [cupboard('cabinet_door_close_01', 409), cupboard('cabinet_door_close_03', 749)].map(take => ({ ...take, atMs: 94, durationMs: 420, fadeOutMs: 300, gainDb: [-3, 0], pitch: [-1, 2] })),
    ],
  ] },

  'fridge-open': { designs: [
    // The seal lets go and the bottles in the door knock together.
    [
      [fridge('fridge_door_open_02', 60), fridge('fridge_door_open_01', 40), fridge('fridge_door_open_03', 40)].map(take => ({ ...take, durationMs: 900, fadeInMs: 4, fadeOutMs: 200, pitch: [-1, 1] })),
      [fridge('small_fridge_door_open_04', 34, { durationMs: 640, fadeInMs: 2, fadeOutMs: 250, gainDb: [-9, -6], highpassHz: 70, pitch: [-1, 1] })],
    ],
    // A small, nearly empty fridge: the rubber seal peels off and the door swings free.
    [
      [fridge('small_fridge_door_open_04', 34), fridge('small_fridge_door_open_02', 42)].map(take => ({ ...take, durationMs: 720, fadeInMs: 2, fadeOutMs: 250, highpassHz: 60, pitch: [-1, 1] })),
      [fridge('small_fridge_door_open_01', 60), fridge('small_fridge_door_open_03', 12)].map(take => ({ ...take, durationMs: 560, fadeInMs: 2, fadeOutMs: 250, gainDb: [-7, -4], highpassHz: 60, pitch: [-1, 1] })),
    ],
    // A full fridge pulled open fast: every bottle in the door swings and clinks.
    [
      [fridge('full_fridge_open_01', 36, { durationMs: 1650, fadeInMs: 3, fadeOutMs: 350, pitch: [-1, 1] })],
      [fridge('fridge_door_open_01', 60), fridge('fridge_door_open_03', 40)].map(take => ({ ...take, durationMs: 700, fadeInMs: 4, fadeOutMs: 250, gainDb: [-9, -6], pitch: [-1, 1] })),
    ],
  ] },

  // Every lead starts 80 ms before the door lands, so the seal is heard touching first.
  'fridge-close': { designs: [
    // A tall fridge swings shut and the bottles in the door jolt.
    [
      [fridge('fridge_door_close_01', 84), fridge('fridge_door_close_02', 113), fridge('fridge_door_close_03', 131)].map(take => ({ ...take, durationMs: 860, fadeInMs: 3, fadeOutMs: 350, pitch: [-0.6, 0.6] })),
      [fridge('small_fridge_door_close_01', 121), fridge('small_fridge_door_close_05', 98)].map(take => ({ ...take, atMs: 7, durationMs: 350, fadeOutMs: 200, gainDb: [-4, -2], highpassHz: 160, pitch: [-1, 1] })),
    ],
    // A small fridge: a soft rubber thump and the magnet grabs.
    [
      [fridge('small_fridge_door_close_01', 114), fridge('small_fridge_door_close_02', 137), fridge('small_fridge_door_close_03', 98), fridge('small_fridge_door_close_05', 91)].map(take => ({ ...take, durationMs: 520, fadeInMs: 3, fadeOutMs: 300, highpassHz: 140, pitch: [-0.6, 0.6] })),
      [fridge('fridge_door_close_02', 119), fridge('fridge_door_close_03', 137)].map(take => ({ ...take, atMs: 6, durationMs: 300, fadeOutMs: 220, gainDb: [-8, -5], highpassHz: 1200, pitch: [-1, 1.5] })),
    ],
    // A heavy door swings hard and the shelves jump.
    [
      [fridge('heavy_fridge_close_01', 114, { durationMs: 900, fadeInMs: 3, fadeOutMs: 400, highpassHz: 90, pitch: [-0.3, 0.3] })],
      [fridge('full_fridge_close_01', 64, { atMs: 154, durationMs: 450, fadeOutMs: 300, gainDb: [-8, -5], pitch: [-1, 1] })],
    ],
  ] },

  'oven-door-open': { designs: [
    // An old stove's door pulled down: the spring gives and the hinge creaks.
    [[oven('old_oven_door_open_01', 290, { durationMs: 1200, fadeInMs: 2, fadeOutMs: 350, highpassHz: 60, pitch: [-0.3, 0.3] }), oven('old_oven_door_open_02', 230, { durationMs: 1300, fadeInMs: 2, fadeOutMs: 350, highpassHz: 60, pitch: [-0.3, 0.3] })]],
    // A light one, quick.
    [[oven('old_oven_door_open_04', 200, { durationMs: 700, fadeInMs: 2, fadeOutMs: 250, highpassHz: 60, pitch: [-0.3, 0.3] }), oven('old_oven_door_open_03', 200, { durationMs: 700, fadeInMs: 2, fadeOutMs: 250, highpassHz: 60, pitch: [-0.3, 0.3] })]],
    // A wide oven door dropped open.
    [[oven('oven_door_clank_01', 3, { durationMs: 330, fadeInMs: 0.5, fadeOutMs: 160, pitch: [-1, 1] }), oven('oven_door_clank_04', 31, { durationMs: 640, fadeInMs: 0.5, fadeOutMs: 300, pitch: [-1, 1] })]],
  ] },
  'oven-door-close': { designs: [
    // An old stove: the spring creaks, then the door clanks into the frame.
    [
      [oven('old_oven_door_close_04', 200, { durationMs: 820, fadeInMs: 4, fadeOutMs: 350, pitch: [-0.2, 0.2] })],
      [oven('kitchen_oven_door_01', 219, { atMs: 243, durationMs: 420, fadeOutMs: 300, gainDb: [-9, -6], pitch: [-1.5, 1] })],
    ],
    // A heavy commercial oven slammed shut. The racks inside rattle.
    [
      [1, 2, 3, 5].map(n => oven(`commercial_oven_door_slam_0${n}`, 5, { durationMs: 800, fadeOutMs: 450, highpassHz: 60, pitch: [-1, 1] })),
      [oven('old_oven_door_close_04', 438), oven('old_oven_door_close_05', 330)].map(take => ({ ...take, durationMs: 420, fadeOutMs: 300, gainDb: [-9, -6], pitch: [-1, 1.5] })),
    ],
    // A modern kitchen oven: two light touches of the hinge, then a bright clank.
    [
      [oven('kitchen_oven_door_01', 6, { durationMs: 880, fadeInMs: 1, fadeOutMs: 350, pitch: [-0.25, 0.25] })],
      [1, 2, 3, 4].map(n => oven(`commercial_oven_door_slam_0${n}`, 5, { atMs: 216, durationMs: 350, fadeOutMs: 250, gainDb: [-12, -9], highpassHz: 80, pitch: [-1, 1] })),
    ],
    // A wide oven door swung up to meet the frame.
    [
      [oven('oven_door_clank_01', 540, { durationMs: 700 }), oven('oven_door_clank_04', 818, { durationMs: 600 })].map(take => ({ ...take, fadeInMs: 0.5, fadeOutMs: 350, pitch: [-1, 1] })),
      [1, 3, 5].map(n => oven(`commercial_oven_door_slam_0${n}`, 5, { durationMs: 320, fadeOutMs: 220, gainDb: [-12, -9], highpassHz: 80, pitch: [-1, 1.5] })),
    ],
  ] },

  // The rim lands first, then the plate drops flat.
  'plate-set-down': { designs: [
    // A stoneware plate put down a little hard.
    [
      [2, 3, 6, 8].map(n => setPlate(`plate_on_table_0${n}`, 5, { durationMs: 560, fadeOutMs: 250, highpassHz: 60, pitch: [-1, 1.5] })),
      [setPlate('plate_on_wooden_table_03', 5), setPlate('plate_on_wooden_table_02', 5)].map(take => ({ ...take, durationMs: 380, fadeOutMs: 250, gainDb: [-10, -7], pitch: [-1, 1] })),
    ],
    // A big dinner plate on a wooden table: the table booms under it.
    [
      ['01', '05', '07', '08'].map(n => setPlate(`plate_on_wooden_table_${n}`, 5, { durationMs: 580, fadeOutMs: 280, pitch: [-1, 1.5] })),
      [setPlate('plate_on_table_06', 5), setPlate('plate_on_table_03', 5), setPlate('plate_on_table_08', 5)].map(take => ({ ...take, atMs: 2, durationMs: 420, fadeOutMs: 250, gainDb: [-1, 1], highpassHz: 300, pitch: [-1, 1.5] })),
    ],
    // A heavy casserole dish: it lands on its edge and rolls flat.
    [
      [setPlate('casserole_dish_on_table_01', 5, { durationMs: 560 }), setPlate('casserole_dish_on_table_02', 5, { durationMs: 430 })].map(take => ({ ...take, fadeOutMs: 220, pitch: [-0.3, 0.3] })),
      [setPlate('plate_on_table_08', 192, { atMs: 174 }), setPlate('plate_on_table_02', 120, { atMs: 174 })].map(take => ({ ...take, durationMs: 350, fadeOutMs: 250, gainDb: [-9, -6], highpassHz: 400, pitch: [-1, 1.5] })),
    ],
  ] },

  // Bright steel all the way up, and every bounce kept.
  'cutlery-drop': { designs: [
    // A spoon or fork hits a hard floor and chatters to rest.
    [
      ['02', '04', '06', '08'].map(n => cutlery(`cutlery_dropped_on_floor_${n}`, 5, { durationMs: 1020, fadeOutMs: 200, pitch: [-1.5, 1.5] })),
      [lib('fsd/cutlery-silverware/82273b41.wav', 50), lib('fsd/cutlery-silverware/9428cb53.wav', 98), lib('fsd/cutlery-silverware/ed332bda.wav', 50)].map(take => ({ ...take, durationMs: 420, fadeOutMs: 250, gainDb: [-3, 0], pitch: [-1, 2] })),
    ],
    // A fork on a stone floor: two hard bounces close together.
    [
      ['01', '02', '03'].map(n => cutlery(`fork_on_stone_floor_${n}`, 5, { durationMs: 820, fadeOutMs: 250, pitch: [-1, 2] })),
      ['01', '09', '10'].map(n => cutlery(`cutlery_dropped_on_floor_${n}`, 5, { durationMs: 650, fadeOutMs: 250, gainDb: [-9, -6], pitch: [-1.5, 1.5] })),
    ],
    // Two or three spoons fall together and ring against each other.
    [
      [lib('fsd50k/cutlery-silverware/198394.wav', 0), lib('fsd50k/cutlery-silverware/198396.wav', 56), lib('fsd50k/cutlery-silverware/198395.wav', 92)].map(take => ({ ...take, durationMs: 520, fadeOutMs: 120, pitch: [-1.5, 1.5] })),
      ['03', '07', '09'].map(n => cutlery(`cutlery_dropped_on_floor_${n}`, 5, { durationMs: 900, fadeOutMs: 200, gainDb: [-4, -1], pitch: [-1.5, 1.5] })),
    ],
    // A handful goes down at once.
    [
      [cutlery('cutlery_crash_01', 30, { durationMs: 560, fadeOutMs: 120, pitch: [-1, 1.5] })],
      ['01', '04', '10'].map(n => cutlery(`cutlery_dropped_on_floor_${n}`, 5, { atMs: [60, 160], durationMs: 850, fadeOutMs: 250, gainDb: [-7, -4], pitch: [-1.5, 1.5] })),
    ],
  ] },

  // Something wet meets a hot pan. It bursts at once, then dies down to single spits.
  'sizzle': { designs: [
    // A splash of water on a very hot pan: a hard burst, then it jumps and spits until it's gone.
    [
      [pan('splash_into_hot_pan_01', 12, { durationMs: 1900, fadeInMs: 1, fadeOutMs: 500, pitch: [-1, 1] })],
      [pan('hot_pan_spitting_02', 100, { durationMs: 1700 }), pan('hot_pan_spitting_01', 740, { durationMs: 1700 })].map(take => ({ ...take, atMs: [350, 700], fadeInMs: 1, fadeOutMs: 600, gainDb: [-3, 0], highpassHz: 300, pitch: [-1, 2] })),
    ],
    // Food laid in hot oil: it takes a moment to catch, then crackles hard.
    [
      [pan('food_into_hot_oil_01', 95, { durationMs: 2500 }), pan('food_into_hot_oil_02', 85, { durationMs: 2600 })].map(take => ({ ...take, fadeInMs: 3, fadeOutMs: 1300, pitch: [-1, 1] })),
      [pan('water_on_hot_pan_sizzle_01', 22, { durationMs: 1100, fadeInMs: 2, fadeOutMs: 850, gainDb: [-8, -5], pitch: [0, 2] })],
    ],
    // A cupful thrown in: a big rush of steam that boils off fast.
    [
      [pan('water_on_hot_pan_sizzle_02', 40, { durationMs: 2300, fadeInMs: 4, fadeOutMs: 1600, pitch: [-1, 1] })],
      [pan('hot_pan_spitting_01', 100, { durationMs: 2300 }), pan('hot_pan_spitting_02', 0, { durationMs: 1850 })].map(take => ({ ...take, atMs: [500, 900], fadeInMs: 30, fadeOutMs: 700, gainDb: [0, 2], highpassHz: 300, pitch: [-1, 2] })),
    ],
  ] },

  'cup-set-down': { designs: [
    // A ceramic cup lands on a wooden table, rim of the base first.
    [
      ['03', '04', '06', '07', '09'].map(n => cup(`cup_on_table_${n}`, 5, { durationMs: 400, fadeOutMs: 200, highpassHz: 110, pitch: [-1, 1.5] })),
      [cup('mug_on_wood_01', 0, { atMs: 2, durationMs: 170, fadeOutMs: 100, gainDb: [-10, -7], pitch: [-1, 2] })],
    ],
    // A teacup finds its saucer and rocks once before it sits.
    [
      ['02', '03', '04', '05', '01'].map(n => cup(`teacup_on_saucer_${n}`, 5, { durationMs: 420, fadeOutMs: 180, pitch: [-1.5, 1.5] })),
      ['06', '07', '09'].map(n => cup(`teacup_on_saucer_${n}`, 5, { atMs: 3, durationMs: 300, fadeOutMs: 200, gainDb: [-3, 0], pitch: [-1, 2] })),
      ['04', '06', '09'].map(n => cup(`cup_on_table_${n}`, 5, { atMs: 2, durationMs: 220, fadeOutMs: 160, gainDb: [-4, -2], highpassHz: 160, pitch: [0, 2] })),
    ],
    // A heavy mug on a tiled table: one short, hard knock.
    [
      [cup('cup_on_tiled_table_01', 5, { durationMs: 300, fadeOutMs: 180, pitch: [-1.5, 1.5] })],
      ['01', '07', '08'].map(n => cup(`cup_on_table_${n}`, 5, { durationMs: 230, fadeOutMs: 150, gainDb: [-7, -4], highpassHz: 110, pitch: [-1.5, 1.5] })),
    ],
  ] },

  // The cork squeaks up the neck, pops, and the bottle rings hollow for a moment.
  'cork-pop': { designs: [
    // A tight cork twisted out by hand.
    [
      // The bottle's ring is cut short: held longer it is heard as a tone, not a pop.
      [['01', 34], ['02', 33], ['03', 27], ['04', 24]].map(([n, start]) => cork(`cork_pulled_pop_${n}`, start, { durationMs: 200, fadeInMs: 1, holdMs: 26, decayMs: 26, fadeOutMs: 80, highpassHz: 140, pitch: [-1, 2] })),
      ['01', '03', '07'].map(n => cork(`bottle_cork_pop_${n}`, 5, { durationMs: 200, holdMs: 26, decayMs: 30, fadeOutMs: 90, gainDb: [-5, -3], highpassHz: 200, pitch: [0, 3] })),
    ],
    // A wine cork jumps out with a loud, short pop.
    [
      [cork('wine_cork_pop_01', 0, { durationMs: 180, holdMs: 24, decayMs: 26, fadeOutMs: 80, highpassHz: 120, pitch: [-1.5, 1.5] })],
      ['04', '06', '08'].map(n => cork(`bottle_cork_pop_${n}`, 3, { durationMs: 200, holdMs: 30, decayMs: 30, fadeOutMs: 90, highpassHz: 200, gainDb: [-8, -5], pitch: [0, 3] })),
    ],
    // A stopper rocked loose from a spirits bottle: a small click, then the pop.
    [
      [cork('cork_twist_pop_01', 44, { durationMs: 200, holdMs: 40, decayMs: 28, fadeOutMs: 80, highpassHz: 140, pitch: [-1, 1] }), cork('cork_pulled_pop_05', 45, { highpassHz: 140, holdMs: 34, decayMs: 26, durationMs: 200, fadeOutMs: 80, pitch: [-1.5, 1.5] })],
      [cork('liquor_bottle_cork_01', 0, { atMs: 9, durationMs: 240, holdMs: 30, decayMs: 40, fadeOutMs: 120, highpassHz: 160, gainDb: [-5, -3], pitch: [-1, 2] })],
    ],
  ] },

  // The tab cracks, the pressure spits out, the lid tears.
  'can-open': { designs: [
    // A soda can: crack, a short hard hiss, then the tab folds in.
    [
      [can('soda_can_open_01', 4, { highpassHz: 220, durationMs: 1300, fadeOutMs: 500, pitch: [-1, 1.5] })],
      [can('energy_can_crack_01', 5, { highpassHz: 220, durationMs: 160, fadeOutMs: 100, gainDb: [0, 2], pitch: [-1, 2] })],
    ],
    // A well-shaken can: the hiss bursts out and the foam keeps fizzing.
    [
      [can('fizzy_can_open_01', 5, { durationMs: 1300, fadeOutMs: 550, pitch: [-0.1, 0.1] })],
      [can('soda_can_open_01', 304, { atMs: 548, durationMs: 330, fadeOutMs: 200, gainDb: [-8, -5], pitch: [-1, 2] })],
    ],
    // Crack, pause, snap: the tab is levered all the way back.
    [
      [can('cola_can_open_01', 5, { highpassHz: 220, durationMs: 700, fadeOutMs: 200, pitch: [-1, 1.5] })],
      [can('cola_can_tab_push_01', 5, { atMs: [560, 640], durationMs: 480, fadeOutMs: 250, gainDb: [-8, -5], pitch: [-1, 1.5] })],
      [can('energy_can_crack_01', 5, { highpassHz: 220, durationMs: 160, fadeOutMs: 100, gainDb: [-2, 0], pitch: [-1, 2] })],
    ],
    // A slim can snaps open with one loud crack and a click of the lid.
    [
      [can('energy_can_crack_01', 5, { highpassHz: 160, durationMs: 385, fadeOutMs: 60, pitch: [-0.7, 0.7] })],
      [can('soda_can_open_01', 190, { atMs: 60, durationMs: 620, fadeInMs: 4, fadeOutMs: 250, gainDb: [-7, -4], pitch: [-1, 2] })],
    ],
  ] },

  'can-crush': { designs: [
    // An empty beer can folds in a fist, buckle after buckle.
    [
      [can('beer_can_crush_03', 5, { durationMs: 800, fadeOutMs: 150 }), can('beer_can_crush_02', 5, { durationMs: 1130, fadeOutMs: 150 })].map(take => ({ ...take, pitch: [-1.5, 1.5] })),
      [can('soda_can_crunch_01', 5, { atMs: [60, 180], durationMs: 340, fadeOutMs: 150, gainDb: [-7, -4], pitch: [-1, 2] })],
    ],
    // Squeezed flat in one go: the sides crumple, then the rim gives.
    [
      [can('beer_can_fist_crush_01', 34, { durationMs: 700, fadeInMs: 1, fadeOutMs: 180, pitch: [-1.5, 1.5] })],
      [can('beer_can_crush_02', 645, { atMs: [380, 460], durationMs: 460, fadeOutMs: 150, gainDb: [-6, -3], pitch: [-1.5, 1.5] })],
    ],
    // A thin soda can crunched quickly, twice.
    [
      [can('soda_can_crunch_02', 38, { durationMs: 300, fadeOutMs: 90, pitch: [-1.5, 1.5] })],
      [can('soda_can_crunch_01', 5, { atMs: [250, 310], durationMs: 330, fadeOutMs: 150, gainDb: [-3, 0], pitch: [-1.5, 1.5] })],
      [can('beer_can_fist_crush_02', 28, { durationMs: 330, fadeOutMs: 200 }), can('beer_can_fist_crush_02', 340, { durationMs: 330, fadeOutMs: 200 })].map(take => ({ ...take, gainDb: [-7, -4], pitch: [-1, 2] })),
    ],
  ] },

  'bottle-cap-open': { designs: [
    // The opener bites, the gas spits out, and the cap clinks onto the table.
    [
      [cap('beer_bottle_opened_01', 100, { atMs: 105, durationMs: 860, fadeInMs: 2, fadeOutMs: 150, pitch: [-1, 1.5] })],
      [cap('opener_on_bottle_02', 15), cap('opener_on_bottle_01', 5)].map(take => ({ ...take, durationMs: 240, fadeOutMs: 150, gainDb: [-9, -6], pitch: [-1.5, 1.5] })),
    ],
    // The cap comes off with a snap, drops, and spins out on the counter.
    [
      [cap('bottle_cap_opened_and_dropped_01', 5, { durationMs: 520, fadeOutMs: 300, pitch: [-1, 1.5] })],
      [cap('beer_bottle_opened_01', 108, { atMs: [8, 24], durationMs: 200, fadeInMs: 3, fadeOutMs: 110, gainDb: [-7, -4], pitch: [-1, 2] })],
      [cap('bottle_cap_landing_01', 5, { atMs: [330, 420], durationMs: 740, fadeOutMs: 200, gainDb: [-3, 0], pitch: [-1.5, 1.5] })],
    ],
    // The seal gives with a hiss. The cap flies off and spins to rest on the table.
    [
      [cap('beer_bottle_unsealed_01', 12, { durationMs: 1700, fadeInMs: 1, fadeOutMs: 250, pitch: [-1, 1.5] })],
      [cap('opener_on_bottle_01', 5, { durationMs: 160, fadeOutMs: 100, gainDb: [-12, -9], pitch: [-1.5, 1.5] })],
    ],
  ] },

  // Hit and left to ring. Nothing here is damped.
  'pan-hit': { designs: [
    // A steel frying pan: a hard clang that hums on for two seconds.
    [
      [pot('long_ringing_pan_01', 5, { durationMs: 2300, fadeOutMs: 1200, pitch: [-1.5, 1.5] })],
      [pot('saucepan_hit_02', 5, { durationMs: 160, fadeOutMs: 90 }), pot('cooking_pot_hit_01', 1, { atMs: 1, durationMs: 200, fadeOutMs: 120 }), pot('saucepan_wooden_spoon_08', 5, { durationMs: 320, fadeOutMs: 220 })].map(take => ({ ...take, gainDb: [-5, -2], pitch: [-1, 2] })),
    ],
    // A saucepan struck hard: bright, tinny and loud.
    [
      [1, 2, 3, 5, 6, 7].map(n => pot(`saucepan_wooden_spoon_0${n}`, 5, { durationMs: 800, fadeOutMs: 300, pitch: [-2, 1.5] })),
      [pot('cooking_pot_hit_01', 1, { atMs: 1, durationMs: 200, fadeOutMs: 100, gainDb: [-9, -6], pitch: [-1, 2] })],
    ],
    // Cast iron: a heavy, dark clang with a sharp edge.
    [
      ['01', '03', '04', '05', '06'].map(n => pot(`cast_iron_pan_${n}`, 5, { durationMs: 700, fadeOutMs: 350, pitch: [-1.5, 1.5] })),
      [pot('saucepan_hit_01', 5), pot('saucepan_hit_02', 5, { durationMs: 160, fadeOutMs: 90 })].map(take => ({ durationMs: 500, fadeOutMs: 350, ...take, gainDb: [-8, -5], highpassHz: 700, pitch: [-1.5, 1.5] })),
    ],
    // A light pan hit on the edge with metal: a sharp clang and a long thin ring.
    [
      [pot('saucepan_hit_01', 5, { durationMs: 950, fadeOutMs: 400, pitch: [-1.5, 1.5] })],
      [4, 6, 7, 8].map(n => pot(`saucepan_wooden_spoon_0${n}`, 5, { durationMs: 580, fadeOutMs: 430, gainDb: [-7, -4], pitch: [-1, 2] })),
    ],
  ] },

  // It lands, bounces and settles in one piece.
  'bottle-drop': { designs: [
    // An empty wine bottle hits concrete, bounces hard and rolls off.
    [
      ['01', '02'].map(n => bottle(`wine_bottle_on_concrete_${n}`, 5, { durationMs: 1080, fadeOutMs: 250, pitch: [-0.5, 1.5] })),
      ['03', '04'].map(n => bottle(`wine_bottle_on_concrete_${n}`, n === '03' ? 157 : 5, { durationMs: 420, fadeOutMs: 300, gainDb: [-9, -6], pitch: [-0.5, 1.5] })),
    ],
    // A small glass bottle skips across a wooden floor.
    [
      [bottle('small_bottle_on_wood_01', 5, { durationMs: 680, fadeOutMs: 250, pitch: [-0.5, 1.5] })],
      [bottle('empty_bottle_drop_01', 5, { durationMs: 420, fadeOutMs: 250, gainDb: [-7, -4], pitch: [-0.5, 2] })],
    ],
    // A beer bottle: one clear knock and two small bounces.
    [
      [bottle('empty_bottle_drop_01', 5, { durationMs: 560, fadeOutMs: 200, pitch: [-0.5, 1.5] })],
      ['01', '02'].map(n => bottle(`wine_bottle_on_concrete_${n}`, 5, { atMs: 2, durationMs: 460, fadeOutMs: 380, gainDb: [-2, 0], pitch: [0, 2] })),
    ],
  ] },

  'knife-sharpen': { designs: [
    // Two long strokes down a honing steel. The blade sings after each.
    [
      ['01', '03', '05', '07', '09'].map(n => knife(`knife_on_steel_${n}`, 18, { durationMs: 800, fadeInMs: 2, fadeOutMs: 400, pitch: [-1, 1] })),
      ['02', '04', '06', '08', '10'].map(n => knife(`knife_on_steel_${n}`, 18, { atMs: [560, 700], durationMs: 850, fadeInMs: 2, fadeOutMs: 450, gainDb: [-2, 0], pitch: [-1, 1] })),
    ],
    // Quick strokes on a whetstone, each one lifting off with a ring.
    [
      [knife('knife_strokes_01', 22, { durationMs: 1650 }), knife('knife_strokes_03', 28, { durationMs: 1530 }), knife('knife_strokes_04', 30, { durationMs: 1700 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 200, pitch: [-1, 1] })),
      ['02', '04', '08'].map(n => knife(`knife_on_steel_${n}`, 18, { atMs: 8, durationMs: 520, fadeInMs: 2, fadeOutMs: 350, gainDb: [-5, -2], pitch: [-1, 2] })),
    ],
    // A long scrape to true the edge, then a short one back.
    [
      [knife('knife_scrape_on_steel_01', 5, { durationMs: 720, fadeOutMs: 300, pitch: [-1.5, 1] })],
      [knife('knife_sharpened_01', 130, { atMs: [480, 580], durationMs: 360 }), knife('knife_sharpened_02', 20, { atMs: [480, 580], durationMs: 540 })].map(take => ({ ...take, fadeInMs: 10, fadeOutMs: 150, gainDb: [-3, 0], highpassHz: 150, pitch: [-1, 1] })),
    ],
  ] },

  'chop-vegetables': { designs: [
    // Cucumber: the blade slides through, then knocks the board. Three slices.
    [
      ['01', '05', '09'].map(n => chop(`cucumber_chop_${n}`, 160, { durationMs: 480, fadeInMs: 15, fadeOutMs: 200, pitch: [-0.5, 1.5] })),
      ['02', '06', '08'].map(n => chop(`cucumber_chop_${n}`, 170, { atMs: [340, 390], durationMs: 460, fadeInMs: 15, fadeOutMs: 200, gainDb: [-2, 0], pitch: [-0.5, 1.5] })),
      ['03', '04', '07'].map(n => chop(`cucumber_chop_${n}`, 170, { atMs: [690, 770], durationMs: 380, fadeInMs: 15, fadeOutMs: 180, gainDb: [-2, 0], pitch: [-0.5, 1.5] })),
    ],
    // Peppers chopped fast, the knife rocking on the board.
    [
      [chop('peppers_fast_chopping_01', 95, { durationMs: 1300 }), chop('peppers_fast_chopping_01', 456, { durationMs: 1500 }), chop('peppers_fast_chopping_01', 794, { durationMs: 1180 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 120, highpassHz: 60, pitch: [-1, 1.5] })),
      ['02', '05', '07'].map(n => chop(`cucumber_chop_${n}`, 295, { durationMs: 220, fadeInMs: 0.5, fadeOutMs: 150, gainDb: [-9, -6], pitch: [-1, 1.5] })),
    ],
    // Onion on a wooden board: the blade slices through and knocks the board, stroke after stroke.
    [
      [chop('onion_chopping_on_board_01', 2430, { durationMs: 1640 }), chop('onion_chopping_on_board_01', 3338, { durationMs: 1690 }), chop('onion_chopping_on_board_02', 594, { durationMs: 1310 })].map(take => ({ ...take, fadeInMs: 6, fadeOutMs: 120, pitch: [-0.5, 0.5] })),
      [['01', 88], ['03', 76], ['09', 92]].map(([n, ms]) => chop(`zucchini_chop_${n}`, ms, { durationMs: 260, fadeInMs: 40, fadeOutMs: 120, gainDb: [-9, -6], pitch: [-0.5, 0.5] })),
    ],
    // Courgette on a thick board: three separate, heavier chops.
    [
      [['01', 70], ['02', 80], ['03', 58]].map(([n, ms]) => chop(`zucchini_chop_${n}`, ms, { durationMs: 380, fadeInMs: 20, fadeOutMs: 130, pitch: [-1, 1.5] })),
      [['04', 78], ['05', 90], ['06', 80]].map(([n, ms]) => chop(`zucchini_chop_${n}`, ms, { atMs: [290, 340], durationMs: 400, fadeInMs: 60, fadeOutMs: 130, gainDb: [-2, 0], pitch: [-1, 1.5] })),
      [['07', 78], ['08', 100], ['09', 74]].map(([n, ms]) => chop(`zucchini_chop_${n}`, ms, { atMs: [590, 660], durationMs: 400, fadeInMs: 60, fadeOutMs: 160, gainDb: [-2, 0], pitch: [-1, 1.5] })),
    ],
  ] },

  'egg-crack': { designs: [
    // One crack on the rim of the bowl, the shell pulls apart, the egg drops in.
    [
      [egg('egg_crack_01', 5, { durationMs: 420, fadeInMs: 0.25, fadeOutMs: 250, pitch: [-1, 1.5] })],
      [egg('eggshell_crack_03', 5, { durationMs: 180, fadeInMs: 0.25, fadeOutMs: 120, gainDb: [-9, -6], pitch: [-1, 2] })],
      [egg('egg_cracked_into_bowl_01', 560, { atMs: [250, 330], durationMs: 680, fadeInMs: 15, fadeOutMs: 220, gainDb: [-7, -4], pitch: [-1, 1] })],
    ],
    // Two taps to break it, then the shell opens and the egg slips into the bowl.
    [
      [egg('egg_tapped_and_opened_01', 5, { durationMs: 460, fadeInMs: 0.5, fadeOutMs: 200, pitch: [-0.2, 0.2] })],
      [egg('eggshell_crack_02', 5), egg('eggshell_crack_01', 3)].map(take => ({ ...take, atMs: 202, durationMs: 180, fadeInMs: 0.25, fadeOutMs: 120, gainDb: [-5, -2], pitch: [-1, 2] })),
      [egg('egg_tapped_and_opened_01', 1130, { durationMs: 560 }), egg('egg_tapped_and_opened_01', 2080, { durationMs: 560 })].map(take => ({ ...take, atMs: [380, 440], fadeInMs: 20, fadeOutMs: 150, gainDb: [-9, -6], pitch: [-1, 1.5] })),
      [egg('egg_cracked_into_bowl_01', 880, { atMs: [860, 920], durationMs: 400, fadeInMs: 6, fadeOutMs: 220, gainDb: [-7, -4], pitch: [-1, 1] })],
    ],
    // A hard crack, and the shell crunches in the hand.
    [
      [egg('eggshell_crack_01', 3, { durationMs: 240, fadeInMs: 0.25, fadeOutMs: 170, pitch: [-1, 1] }), egg('eggshell_crack_03', 5, { durationMs: 190, fadeInMs: 0.25, fadeOutMs: 130, pitch: [-1, 1] })],
      [egg('egg_crack_01', 5, { durationMs: 300, fadeInMs: 0.25, fadeOutMs: 200, gainDb: [-2, 0], pitch: [0, 2] })],
      [egg('eggshell_crunch_01', 40, { atMs: [170, 240], durationMs: 680, fadeInMs: 20, fadeOutMs: 150, gainDb: [-9, -6], pitch: [-1, 1.5] })],
    ],
  ] },

  'kettle-boil': { loopMs: 12000, designs: [
    // A rolling boil: the bubbles knock and churn against the lid.
    [
      bed(12000, [kettle('kettle_rolling_boil_01', [0, 1500]), kettle('kettle_rolling_boil_01', [6200, 7200])]),
      bed(12000, [kettle('electric_kettle_boiling_01', [0, 2400])], { gainDb: [-12, -9] }),
    ],
    // An electric kettle just before it clicks off, water leaping inside.
    [
      bed(12000, [kettle('kettle_finishing_boil_01', [0, 1800])]),
      bed(12000, [kettle('kettle_rolling_boil_01', [0, 7000])], { gainDb: [-10, -7], highpassHz: 400 }),
    ],
    // A bigger kettle rumbling up to the boil.
    [
      bed(12000, [kettle('electric_kettle_boiling_01', [0, 2700])]),
      bed(12000, [kettle('kettle_finishing_boil_01', [0, 1800])], { gainDb: [-5, -2], highpassHz: 300 }),
    ],
  ] },

  'kettle-whistle': { designs: [
    // A stove kettle at full whistle, lifted off the flame: the note sinks as the steam runs out.
    [
      [kettle('tea_kettle_whistle_dying_01', [700, 1100], { durationMs: 4600, fadeInMs: 60, fadeOutMs: 1200, pitch: [-1, 1] })],
      [kettle('kettle_rolling_boil_01', [0, 9000], { durationMs: 4000, fadeInMs: 60, fadeOutMs: 1600, gainDb: [-16, -13] })],
    ],
    // An old gas-stove kettle: the whistle climbs and splits into a scream of steam.
    [
      [kettle('gas_kettle_whistle_rising_01', [600, 1000], { durationMs: 4800, fadeInMs: 40, fadeOutMs: 600, pitch: [-1, 1] })],
      [kettle('kettle_finishing_boil_01', [0, 9000], { durationMs: 4800, fadeInMs: 40, fadeOutMs: 700, gainDb: [-15, -12] })],
    ],
    // A two-tone whistle, taken off the heat: it drops and stops.
    [
      [kettle('tea_kettle_taken_off_01', [900, 1500], { durationMs: 3500, fadeInMs: 40, fadeOutMs: 250, pitch: [-1, 1] })],
      [kettle('kettle_rolling_boil_01', [0, 9000], { durationMs: 3500, fadeInMs: 40, fadeOutMs: 700, gainDb: [-15, -12] })],
    ],
    // A small kettle comes to the boil and its whistle wavers up to pitch.
    [
      [kettle('small_kettle_whistle_01', [1700, 1950], { durationMs: 4300, fadeInMs: 40, fadeOutMs: 700, highpassHz: 300, pitch: [-1.5, 1] })],
      [kettle('kettle_rolling_boil_01', [0, 9000], { durationMs: 4300, fadeInMs: 40, fadeOutMs: 900, gainDb: [-15, -12] })],
    ],
  ] },

  'shower': { loopMs: 12000, designs: [
    // A shower in a tiled bathroom, water slapping the tray.
    [
      bed(12000, [shower('shower_in_bathroom_01', [0, 1600])], { pan: -0.6 }),
      bed(12000, [shower('shower_in_bathroom_02', [0, 1600])], { pan: 0.6 }),
    ],
    // Standing under it: fine, dense spray with drops hitting the floor.
    [
      bed(12000, [shower('shower_close_01', [0, 1900])]),
      bed(12000, [shower('shower_in_bathroom_02', [0, 1600]), shower('shower_in_bathroom_01', [0, 1600])], { gainDb: [-8, -5] }),
    ],
    // Close to a strong shower head.
    [
      bed(12000, [shower('shower_head_close_01', [0, 2100])]),
      bed(12000, [shower('shower_in_bathroom_01', [0, 1600]), shower('shower_in_bathroom_02', [0, 1600])], { gainDb: [-1, 1] }),
    ],
  ] },

  'faucet': { loopMs: 8000, designs: [
    // A tap running into a full sink.
    [
      bed(8000, [tap('tap_into_sink_01', [400, 1700])]),
      bed(8000, [tap('kitchen_sink_tap_01', [100, 900])], { gainDb: [-10, -7] }),
    ],
    // A bathroom basin: a thin stream that splashes and drips against the porcelain.
    [
      bed(8000, [tap('bathroom_sink_running_01', [0, 2300])]),
      bed(8000, [tap('tap_into_sink_01', [400, 1700])], { gainDb: [-13, -10] }),
    ],
    // The tap turned wide open, hissing into an empty steel sink.
    [
      bed(8000, [tap('tap_water_01', [0, 2200])]),
      bed(8000, [tap('bathroom_sink_running_01', [0, 2300])], { gainDb: [0, 2] }),
    ],
  ] },

  'toilet-flush': { designs: [
    // The button, a hard rush of water, then the last gurgles run down the pipe.
    [
      [toilet('toilet_flush_01', 60, { durationMs: 5800, fadeInMs: 4, fadeOutMs: 900, pitch: [-1, 1] })],
      [toilet('toilet_flush_03', 450, { atMs: [360, 420], durationMs: 2800, fadeInMs: 80, fadeOutMs: 1300, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
    // An older cistern empties in one long rush and starts to refill.
    [
      [toilet('toilet_flush_02', 110, { durationMs: 5700, fadeInMs: 4, fadeOutMs: 1100, pitch: [-1, 1] })],
      [toilet('toilet_flush_01', 60, { durationMs: 420, fadeInMs: 4, fadeOutMs: 200, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
    // A strong flush: water slams down the bowl, then the cistern starts filling.
    [
      [toilet('toilet_flush_03', 40, { durationMs: 5700, fadeInMs: 4, fadeOutMs: 1500, pitch: [-1, 1] })],
      [toilet('toilet_flush_02', 900, { atMs: [250, 400], durationMs: 2600, fadeInMs: 200, fadeOutMs: 1200, gainDb: [-8, -5], pitch: [-1, 1] })],
    ],
  ] },

  // Beeps keep their own pitch.
  'microwave-beep': { designs: [
    // One clean beep from the panel.
    [
      [micro('microwave_button_beep_01', 100, { durationMs: 440, fadeInMs: 1, fadeOutMs: 150 })],
    ],
    // A plain, slightly buzzy beep from an older oven.
    [
      [micro('microwave_beep_01', 32), micro('microwave_beep_02', 40), micro('microwave_beep_03', 32)].map(take => ({ ...take, durationMs: 330, fadeInMs: 1, fadeOutMs: 90 })),
    ],
    // A bright, short one.
    [
      [micro('microwave_three_beeps_01', 654, { durationMs: 460, fadeInMs: 1, fadeOutMs: 120 })],
    ],
  ] },
  'microwave-done': { designs: [
    // Three bright beeps: the food is ready.
    [
      [micro('microwave_three_beeps_01', 42, { durationMs: 500, fadeInMs: 1, fadeOutMs: 60 })],
      [micro('microwave_three_beeps_01', 654, { atMs: 480, durationMs: 500, fadeInMs: 1, fadeOutMs: 60 })],
      [micro('microwave_three_beeps_01', 1250, { atMs: 960, durationMs: 660, fadeInMs: 1, fadeOutMs: 250 })],
    ],
    // Four level beeps, one a second.
    [
      [micro('microwave_finished_beeps_01', 30, { durationMs: 3500, highpassHz: 300, fadeInMs: 1, fadeOutMs: 60 })],
    ],
    // An older oven: three buzzy ones.
    [0, 700, 1400].map((atMs, i) => [micro(`microwave_beep_0${i + 1}`, i === 1 ? 40 : 32, { atMs, pitch: 0, durationMs: 330, fadeInMs: 1, fadeOutMs: 90 })]),
  ] },

  'microwave-run': { loopMs: 8000, designs: [
    // The hum of the transformer with its overtones, and the plate turning.
    [
      bed(8000, [micro('microwave_running_04', 0, { durationMs: 9000 })]),
      bed(8000, [micro('microwave_running_03', [0, 6300])], { gainDb: [-13, -10] }),
    ],
    // An older oven: a rough, wavering buzz under the fan.
    [
      bed(8000, [micro('microwave_running_02', [0, 60], { durationMs: 9010 })]),
      bed(8000, [micro('microwave_running_04', 0, { durationMs: 9000 })], { gainDb: [-10, -7] }),
    ],
    // A big oven heard close, all fan and rumble.
    [
      bed(8000, [micro('microwave_running_03', [0, 6300]), micro('microwave_running_01', [0, 6700])]),
      bed(8000, [micro('microwave_running_02', [0, 60], { durationMs: 9010 })], { gainDb: [-7, -4] }),
    ],
  ] },

  'chair-scrape': { designs: [
    // A wooden chair shoved across the floor: the legs catch, judder and let go.
    [
      [chair('wooden_chair_pushed_01', 22, { durationMs: 1250 }), chair('wooden_chair_pushed_03', 30, { durationMs: 1700 })].map(take => ({ ...take, fadeInMs: 3, fadeOutMs: 350, pitch: [-1.5, 1] })),
      [chair('wooden_chair_chatter_01', [300, 3300], { atMs: [40, 160], durationMs: 900, fadeInMs: 40, fadeOutMs: 400, gainDb: [-11, -8], pitch: [-1, 1] })],
    ],
    // A chair pulled out from the table: a knock, then one long drag.
    [
      [chair('chair_pulled_out_02', 5, { durationMs: 1650 }), chair('chair_pulled_out_05', 5, { durationMs: 1450 }), chair('chair_pulled_out_06', 5, { durationMs: 1550 })].map(take => ({ ...take, fadeInMs: 0.5, fadeOutMs: 300, pitch: [-1.5, 1] })),
      [chair('wooden_chair_chatter_02', 60, { atMs: [180, 260], durationMs: 1000, fadeInMs: 60, fadeOutMs: 400, gainDb: [-4, -1], pitch: [-1, 1] })],
    ],
    // Shoved hard over the boards: the legs stutter and skip.
    [
      [chair('wooden_chair_pushed_02', 15, { durationMs: 1300, fadeInMs: 3, fadeOutMs: 350, pitch: [-0.5, 1.5] })],
      [chair('wooden_chair_chatter_01', [100, 3300], { durationMs: 1250, fadeInMs: 20, fadeOutMs: 400, gainDb: [-4, -1], highpassHz: 300, pitch: [-1, 1] }), chair('wooden_chair_chatter_02', 60, { durationMs: 1250, fadeInMs: 20, fadeOutMs: 400, gainDb: [-4, -1], highpassHz: 300, pitch: [-1, 1] })],
    ],
  ] },

  'broom-sweep': { designs: [
    // A push broom on concrete: the head taps down, then sweeps, stroke after stroke.
    [
      [broom('push_broom_strokes_01', 12, { durationMs: 1050 }), broom('push_broom_strokes_02', 24, { durationMs: 1130 }), broom('push_broom_strokes_02', 694, { durationMs: 1130 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 180, highpassHz: 70, pitch: [-1.5, 1.5] })),
      [broom('straw_broom_strokes_01', 48), broom('straw_broom_strokes_02', 66)].map(take => ({ ...take, atMs: [20, 50], durationMs: 360, fadeInMs: 15, fadeOutMs: 200, gainDb: [-12, -9], highpassHz: 300, pitch: [-1, 1.5] })),
    ],
    // A stiff straw broom: two dry, scratchy strokes.
    [
      [broom('straw_broom_strokes_01', 872, { durationMs: 1420 }), broom('straw_broom_strokes_02', 66, { durationMs: 1480 }), broom('straw_broom_strokes_01', 48, { durationMs: 1300 })].map(take => ({ ...take, fadeInMs: 3, fadeOutMs: 200, highpassHz: 90, pitch: [-1.5, 1.5] })),
      [broom('soft_broom_two_strokes_01', 22, { durationMs: 480, fadeInMs: 4, fadeOutMs: 200, gainDb: [-9, -6], pitch: [-1, 2] })],
    ],
    // Two strokes of a soft broom on a wooden floor. The handle ticks at the end of each.
    [
      [broom('soft_broom_two_strokes_01', 22, { durationMs: 1450 }), broom('soft_broom_two_strokes_02', 20, { durationMs: 1800 })].map(take => ({ ...take, fadeInMs: 4, fadeOutMs: 200, highpassHz: 90, pitch: [-1.5, 1.5] })),
      [broom('straw_broom_strokes_01', 48, { atMs: 6 }), broom('straw_broom_strokes_02', 66, { atMs: 6 })].map(take => ({ ...take, durationMs: 420, fadeInMs: 4, fadeOutMs: 200, gainDb: [-11, -8], highpassHz: 90, pitch: [-1, 1.5] })),
    ],
    // Three brisk strokes, one after the other.
    [
      [broom('straw_broom_strokes_02', 966, { durationMs: 420 }), broom('straw_broom_strokes_01', 1762, { durationMs: 420 })].map(take => ({ ...take, fadeInMs: 3, fadeOutMs: 160, highpassHz: 90, pitch: [0, 2] })),
      [broom('soft_broom_two_strokes_02', 20, { atMs: [350, 400], durationMs: 500, fadeInMs: 4, fadeOutMs: 180, highpassHz: 90, gainDb: [-2, 0], pitch: [0, 2] })],
      [broom('straw_broom_strokes_01', 48, { durationMs: 460 }), broom('straw_broom_strokes_02', 66, { durationMs: 460 })].map(take => ({ ...take, atMs: [780, 850], fadeInMs: 3, fadeOutMs: 220, highpassHz: 90, gainDb: [-1, 0], pitch: [-1, 1] })),
    ],
  ] },

  'curtain-open': { designs: [
    // Drawn aside in one pull: the hooks rattle fast along the track and the cloth follows.
    [
      [curtain('curtain_drawn_01', 105, { durationMs: 1420 }), curtain('curtain_drawn_02', 45, { durationMs: 1120 })].map(take => ({ ...take, fadeInMs: 4, fadeOutMs: 300, pitch: [-1.5, 1.5] })),
      [curtain('curtains_on_metal_rail_02', 230, { durationMs: 800 }), curtain('curtains_on_metal_rail_03', 190, { durationMs: 850 })].map(take => ({ ...take, atMs: [0, 60], fadeInMs: 20, fadeOutMs: 300, gainDb: [-4, -1], highpassHz: 150, pitch: [-1.5, 1.5] })),
    ],
    // A curtain swept aside: the rings run along the metal rail and bunch up.
    [
      [curtain('curtain_rings_on_rail_01', 200, { durationMs: 900 }), curtain('curtain_rings_on_rail_02', 40, { durationMs: 850 }), curtain('curtain_rings_on_rail_03', 200, { durationMs: 850 })].map(take => ({ ...take, fadeInMs: 10, fadeOutMs: 250, pitch: [-1.5, 1.5] })),
      [curtain('old_curtain_on_track_02', 160, { durationMs: 600, fadeInMs: 40, fadeOutMs: 250, gainDb: [-10, -7], highpassHz: 200, pitch: [-1.5, 1.5] })],
    ],
    // A heavy old curtain grinding along its track.
    [
      [curtain('old_curtain_on_track_02', 120, { durationMs: 700 }), curtain('old_curtain_on_track_03', 180, { durationMs: 740 }), curtain('old_curtain_on_track_01', 60, { durationMs: 780 })].map(take => ({ ...take, fadeInMs: 25, fadeOutMs: 200, highpassHz: 120, pitch: [-1.5, 1] })),
      [curtain('curtain_rings_on_rail_01', 340, { durationMs: 700 }), curtain('curtain_rings_on_rail_03', 270, { durationMs: 700 })].map(take => ({ ...take, atMs: [30, 90], fadeInMs: 10, fadeOutMs: 250, gainDb: [-6, -3], pitch: [-1, 2] })),
    ],
  ] },

  'vacuum-cleaner': { loopMs: 12000, designs: [
    // Vacuuming a carpet: the pitch and the airflow change as the nozzle moves.
    [
      bed(12000, [vacuum('vacuuming_02', 1500, { durationMs: 13100 })]),
      bed(12000, [vacuum('vacuuming_01', [0, 1400])], { gainDb: [-9, -6] }),
    ],
    // A strong motor at full power, close.
    [
      bed(12000, [vacuum('vacuum_full_power_01', [0, 2700])], { lowpassHz: 8200 }),
      bed(12000, [vacuum('vacuuming_02', [0, 2200]), vacuum('vacuuming_01', [0, 1400])], { gainDb: [-7, -4] }),
    ],
    // Vacuuming a wooden floor: the nozzle scrapes back and forth and the wheels rattle.
    [
      bed(12000, [vacuum('vacuuming_wooden_floor_01', [0, 1900])], { lowpassHz: 7200 }),
      bed(12000, [vacuum('vacuuming_01', [0, 1400])], { gainDb: [-9, -6] }),
    ],
  ] },

  'electric-fan': { loopMs: 12000, designs: [
    // A standing fan: the blades beat and the motor wavers as it turns.
    [
      bed(12000, [fan('electric_fan_01', [0, 2200]), fan('electric_fan_02', [0, 2300])]),
      bed(12000, [fan('small_fan_01', 0)], { gainDb: [-9, -6] }),
    ],
    // A cheap plastic table fan that hums, ticks and rattles in its cage.
    [
      bed(12000, [fan('cheap_table_fan_01', [0, 3200])]),
      bed(12000, [fan('electric_fan_02', [0, 2300])], { gainDb: [-9, -6] }),
    ],
    // An old metal table fan: the guard buzzes and the bearing ticks on every turn.
    [
      bed(12000, [fan('metal_table_fan_01', [0, 1200])]),
      bed(12000, [fan('small_fan_01', 0)], { gainDb: [-12, -9] }),
    ],
  ] },

  'washing-machine': { loopMs: 12000, designs: [
    // The drum turns back and forth, wet clothes sliding inside.
    [
      bed(12000, [washer('washing_drum_turning_01', [0, 1500]), washer('washing_drum_turning_02', [0, 1600]), washer('washing_drum_turning_03', [0, 1500])]),
      bed(12000, [washer('washing_clothes_slosh_01', [0, 3700])], { gainDb: [-10, -7] }),
    ],
    // Heavy, soaked clothes slap and slosh in the water.
    [
      bed(12000, [washer('washing_clothes_slosh_01', [0, 3700]), washer('washing_clothes_slosh_02', 0)]),
      bed(12000, [washer('washing_drum_turning_02', [0, 1600]), washer('washing_drum_turning_03', [0, 1500])], { gainDb: [-9, -6] }),
    ],
    // The spin cycle, close: something loose ticks against the drum on every turn.
    [
      bed(12000, [washer('washing_machine_rattle_01', [0, 2100])]),
      bed(12000, [washer('washing_machine_spin_01', [0, 2100])], { gainDb: [-7, -4] }),
    ],
  ] },

  'bed-creak': { designs: [
    // Someone rolls over: the wooden frame groans and its joints crack.
    [
      [bedFrame('squeaky_bed_06', 230, { durationMs: 1180 }), bedFrame('squeaky_bed_05', 240, { durationMs: 1650 }), bedFrame('squeaky_bed_07', 320, { durationMs: 1300 }), bedFrame('squeaky_bed_02', 430, { durationMs: 1250 })].map(take => ({ ...take, fadeInMs: 8, fadeOutMs: 220, highpassHz: 130, pitch: [-1.5, 1.5] })),
      [bedFrame('bed_springs_01', 480, { durationMs: 700 }), bedFrame('bed_springs_03', 410, { durationMs: 750 })].map(take => ({ ...take, atMs: [150, 400], fadeInMs: 8, fadeOutMs: 250, gainDb: [-12, -9], highpassHz: 150, pitch: [-1.5, 1.5] })),
    ],
    // Sitting down on an old sprung mattress: the coils ping and twang.
    [
      [bedFrame('bed_springs_01', 130, { durationMs: 1050 }), bedFrame('bed_springs_02', 24, { durationMs: 1000 }), bedFrame('bed_springs_03', 130, { durationMs: 1040 })].map(take => ({ ...take, fadeInMs: 4, fadeOutMs: 250, highpassHz: 90, pitch: [-1.5, 1.5] })),
      [bedFrame('squeaky_bed_01', 90, { durationMs: 700 }), bedFrame('squeaky_bed_03', 420, { durationMs: 800 })].map(take => ({ ...take, atMs: [60, 180], fadeInMs: 20, fadeOutMs: 250, gainDb: [-9, -6], pitch: [-1.5, 1.5] })),
    ],
    // A metal bed: the coils under the mattress stretch, groan and tick free one by one.
    [
      [bedFrame('metal_bed_springs_01', 40, { durationMs: 1480 }), bedFrame('metal_bed_springs_04', 30, { durationMs: 1480 }), bedFrame('metal_bed_springs_05', 30, { durationMs: 1480 }), bedFrame('metal_bed_springs_03', 70, { durationMs: 1200 })].map(take => ({ ...take, fadeInMs: 6, fadeOutMs: 250, highpassHz: 90, pitch: [-1.5, 1.5] })),
      [bedFrame('metal_bed_springs_02', 290, { durationMs: 700 }), bedFrame('bed_springs_02', 24, { durationMs: 700 })].map(take => ({ ...take, atMs: [200, 450], fadeInMs: 4, fadeOutMs: 300, gainDb: [-8, -5], highpassHz: 90, pitch: [-1, 2] })),
    ],
  ] },

  'toaster-pop': { designs: [
    // The latch lets go and the springs throw the toast up with a clack.
    [
      [toaster('toaster_pop_01', 34, { durationMs: 560, fadeInMs: 1, fadeOutMs: 250, pitch: [-1.5, 1.5] })],
      [toaster('toaster_pop_04', 74, { atMs: 37, durationMs: 330, fadeOutMs: 220, gainDb: [-9, -6], pitch: [-1, 2] })],
    ],
    // A big four-slice toaster: click, spring, and the carriage bounces.
    [
      [toaster('toaster_pop_03', 14, { durationMs: 620 }), toaster('toaster_pop_05', 14, { durationMs: 620 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 280, highpassHz: 60, pitch: [-0.5, 0.5] })),
      [toaster('toaster_pop_01', 70, { atMs: 106, durationMs: 330, fadeOutMs: 220, gainDb: [-9, -6], pitch: [-1, 2] })],
    ],
    // An old spring toaster: the catch slips, the lift flies up and jangles.
    [
      [toaster('toaster_pop_06', 5, { durationMs: 1050, fadeInMs: 0.5, fadeOutMs: 400, pitch: [-1.5, 1.5] })],
      [toaster('toaster_pop_07', 5, { durationMs: 450, fadeInMs: 0.5, fadeOutMs: 300, gainDb: [-9, -6], pitch: [-1, 1.5] })],
    ],
  ] },

  // Bells ring at their own pitch.
  'doorbell': { designs: [
    // Ding-dong: the plunger strikes one chime bar, then the other.
    [
      [bell('ding_dong_doorbell_01', 34, { durationMs: 3200, fadeInMs: 0.5, fadeOutMs: 1500 })],
    ],
    // An old electric bell buzzing its clapper against the gong.
    [
      [bell('ringing_doorbell_02', 14, { durationMs: 1250, fadeInMs: 1, fadeOutMs: 500 }), bell('ringing_doorbell_01', 0, { durationMs: 1090, fadeInMs: 1, fadeOutMs: 450 })],
    ],
    // A Victorian bell by the door handle: two or three quick twists of the key.
    [
      [bell('twist_doorbell_04', 118, { durationMs: 2700, fadeOutMs: 1300 }), bell('twist_doorbell_02', 160, { durationMs: 1500, fadeOutMs: 450 }), bell('twist_doorbell_03', 150, { durationMs: 1850, fadeOutMs: 600 })].map(take => ({ ...take, fadeInMs: 1 })),
      [bell('twist_doorbell_01', 170, { durationMs: 260, fadeOutMs: 160, gainDb: [-9, -6] })],
    ],
    // A harsh old buzzer, held for half a second.
    [
      [bell('doorbell_buzz_01', 56, { durationMs: 760 }), bell('doorbell_buzz_02', 50, { durationMs: 900 }), bell('doorbell_buzz_03', 74, { durationMs: 900 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 250 })),
      [bell('doorbell_buzz_02', 80, { durationMs: 480 }), bell('doorbell_buzz_03', 100, { durationMs: 480 })].map(take => ({ ...take, atMs: 4, fadeInMs: 2, fadeOutMs: 120, gainDb: [-9, -6], highpassHz: 2500 })),
    ],
  ] },

  'blender': { designs: [
    // A smoothie maker: one push, the blades race up, then run down to a stop.
    [
      [blend('smoothie_maker_run_01', 38, { durationMs: 2950, fadeInMs: 1, fadeOutMs: 250, pitch: [-0.5, 0.5] })],
      [blend('blender_burst_01', 68, { durationMs: 900 }), blend('blender_burst_03', 38, { durationMs: 900 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 500, gainDb: [-10, -7], pitch: [-0.7, 0.7] })),
    ],
    // One burst on the button: a snarl that spins down with the blades still ticking.
    [
      [blend('blender_burst_02', 58, { durationMs: 1950 }), blend('blender_burst_03', 38, { durationMs: 1400 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 250, pitch: [-0.7, 0.7] })),
      [blend('blender_start_02', 16, { durationMs: 900, fadeInMs: 3, fadeOutMs: 600, gainDb: [-9, -6], pitch: [-0.5, 0.5] })],
    ],
    // A high-speed blender: the whine climbs, holds and falls away.
    [
      [blend('blender_run_01', 48, { durationMs: 1700, fadeInMs: 2, fadeOutMs: 200 })],
      [blend('blender_run_01', 3080, { atMs: 1500, durationMs: 1370, fadeInMs: 200, fadeOutMs: 300 })],
      [blend('blender_burst_01', 68, { durationMs: 700, fadeInMs: 1, fadeOutMs: 400, gainDb: [-10, -7] })],
    ],
    // It spins up, churns, and winds down when the button is let go.
    [
      [blend('blender_start_02', 16, { durationMs: 1900, fadeInMs: 3, fadeOutMs: 350, pitch: [-0.4, 0.4] })],
      [blend('blender_stop_02', 900, { atMs: 1550, durationMs: 1430, fadeInMs: 350, fadeOutMs: 350 })],
    ],
  ] },

  'mortar-and-pestle': { designs: [
    // A stone pestle knocks and grinds in an empty mortar.
    [
      [mortar('stone_pestle_and_mortar_01', 806, { durationMs: 2850 }), mortar('stone_pestle_and_mortar_02', 744, { durationMs: 2700 }), mortar('stone_pestle_and_mortar_01', 34, { durationMs: 2600 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 350, pitch: [-1, 1] })),
      [mortar('pounding_mortar_03', 46), mortar('pounding_mortar_01', 38)].map(take => ({ ...take, durationMs: 240, fadeOutMs: 160, gainDb: [-10, -7], pitch: [-1, 1] })),
    ],
    // Something brittle crushed to bits: two hard twists of the pestle, then a knock to shake it down.
    [
      [mortar('cereal_crushed_in_mortar_01', 480, { durationMs: 1050 }), mortar('cereal_crushed_in_mortar_02', 640, { durationMs: 850 })].map(take => ({ ...take, fadeInMs: 3, fadeOutMs: 250, highpassHz: 60, pitch: [-1, 1.5] })),
      [mortar('cereal_crushed_in_mortar_04', 560, { durationMs: 1150 }), mortar('cereal_crushed_in_mortar_03', 330, { durationMs: 900 })].map(take => ({ ...take, atMs: [780, 880], fadeInMs: 20, fadeOutMs: 300, highpassHz: 60, gainDb: [-2, 0], pitch: [-1, 1.5] })),
      [mortar('grinding_grain_in_mortar_01', [44, 3000], { durationMs: 1900, fadeInMs: 8, fadeOutMs: 500, gainDb: [-4, -1], pitch: [-1, 1.5] })],
      [mortar('stone_pestle_and_mortar_02', 1735, { atMs: [1720, 1800], durationMs: 560, fadeOutMs: 350, gainDb: [-6, -4] }), mortar('stone_pestle_and_mortar_01', 1648, { atMs: [1720, 1800], durationMs: 340, fadeOutMs: 250, gainDb: [-6, -4] })],
    ],
    // Pounding: quick, hard knocks to the bottom of the mortar while dry pieces crack.
    [
      [mortar('pounding_mortar_01', 38, { durationMs: 1780 }), mortar('pounding_mortar_02', 40, { durationMs: 2080 }), mortar('pounding_mortar_03', 46, { durationMs: 1720 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 180, pitch: [-1, 1.5] })),
      [mortar('cereal_crushed_in_mortar_01', 480, { durationMs: 900 }), mortar('cereal_crushed_in_mortar_04', 560, { durationMs: 1000 }), mortar('cereal_crushed_in_mortar_03', 380, { durationMs: 650 })].map(take => ({ ...take, atMs: [20, 500], fadeInMs: 6, fadeOutMs: 250, gainDb: [-8, -5], pitch: [-1, 1.5] })),
    ],
  ] },

  'stir-cup': { designs: [
    // A teaspoon rings round a teacup.
    [
      [stir('tea_stir_and_taps_01', 25, { durationMs: 2400 }), stir('tea_stir_and_taps_01', 607, { durationMs: 1830 }), stir('tea_stir_and_taps_02', 15, { durationMs: 2100 })].map(take => ({ ...take, fadeInMs: 0.5, fadeOutMs: 250, pitch: [-1, 1.5] })),
    ],
    // A teaspoon goes round a full cup.
    [
      [stir('stirring_tea_01', 20, { durationMs: 2400 }), stir('stirring_tea_01', 806, { durationMs: 2500 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 250, pitch: [-1, 1.5] })),
    ],
    // Slow stirring in a thick mug, the spoon rolling along the side.
    [
      [stir('stirring_in_mug_01', 60, { durationMs: 2600 }), stir('stirring_in_mug_02', 48, { durationMs: 2500 })].map(take => ({ ...take, fadeInMs: 1, fadeOutMs: 350, highpassHz: 90, pitch: [-1, 1.5] })),
    ],
    // Stirring fast: the spoon rings against the wall of the mug on every turn.
    [
      [stir('quick_stir_in_mug_02', 27, { durationMs: 2050 }), stir('quick_stir_in_mug_03', 31, { durationMs: 2230 }), stir('quick_stir_in_mug_01', 200, { durationMs: 1880 })].map(take => ({ ...take, fadeInMs: 0.5, fadeOutMs: 250, pitch: [-1, 1.5] })),
    ],
  ] },
  'spoon-tap-cup': { designs: [
    // The spoon tapped on the rim of a teacup to shake off the drops.
    [[stir('spoon_taps_on_cup_01', 16, { durationMs: 760, fadeOutMs: 250, pitch: [-1, 1.5] })]],
    // On a thick mug.
    [[stir('spoon_taps_on_mug_01', 20, { durationMs: 620, fadeOutMs: 250, pitch: [-1, 1.5] })]],
    // Four taps, a little slower.
    [[stir('tea_stir_and_taps_02', 2712, { durationMs: 1100, fadeInMs: 0.5, fadeOutMs: 300, pitch: [-1, 1.5] })]],
  ] },

  'pots-clatter': { designs: [
    // A stack of pans and lids slides off the shelf. The lids ring and spin on the floor.
    [
      [pots('pots_and_lids_crash_01', 38, { durationMs: 2300, fadeInMs: 2, fadeOutMs: 700, pitch: [-1, 1] })],
      [pots('pan_dropped_01', 5, { durationMs: 560 }), pots('pan_dropped_02', 5, { durationMs: 560 })].map(take => ({ ...take, fadeOutMs: 250, gainDb: [-2, 0], pitch: [-1, 1.5] })),
    ],
    // Rummaging in the pan cupboard: pots bang together and a lid drops on top.
    [
      [pots('pans_in_cupboard_02', 3, { durationMs: 1350 }), pots('pans_in_cupboard_04', 5, { durationMs: 1120 }), pots('pans_in_cupboard_03', 3, { durationMs: 1500 }), pots('pans_in_cupboard_01', 3, { durationMs: 1280 })].map(take => ({ ...take, fadeInMs: 0.5, fadeOutMs: 300, pitch: [-1, 1.5] })),
      [pots('lid_dropped_01', 3, { durationMs: 390 }), pots('lid_dropped_02', 3, { durationMs: 310 })].map(take => ({ ...take, atMs: [150, 420], fadeOutMs: 180, gainDb: [-5, -2], pitch: [-1, 1.5] })),
      [1, 3].map(n => pots(`pot_lids_clatter_0${n}`, 3, { durationMs: 600, fadeOutMs: 450, gainDb: [-6, -3], pitch: [0, 2] })),
    ],
    // Pans knocked over in the cupboard: they slide into each other, clang and settle.
    [
      [pots('pans_sliding_and_knocking_01', 5, { durationMs: 1850, fadeOutMs: 700, pitch: [-1, 1] })],
      [pots('pans_knocked_02', 5), pots('pans_knocked_04', 5)].map(take => ({ ...take, durationMs: 1000, fadeOutMs: 700, gainDb: [-3, 0], pitch: [-1, 1.5] })),
      [pots('pans_knocked_01', 5), pots('pans_knocked_03', 5)].map(take => ({ ...take, atMs: [230, 330], durationMs: 1150, fadeOutMs: 700, gainDb: [-5, -2], pitch: [-1, 1.5] })),
    ],
  ] },

  'dishes-clatter': { designs: [
    // Dishes let go into the sink: two crashes close together, all of it ringing.
    [
      ['02', '03', '04', '07'].map(n => dishes(`dishes_dropped_in_sink_${n}`, 5, { durationMs: 640, fadeOutMs: 250, pitch: [-0.5, 1.5] })),
      ['01', '06', '08', '09'].map(n => dishes(`dishes_dropped_in_sink_${n}`, 5, { atMs: [210, 330], durationMs: 640, fadeOutMs: 300, gainDb: [-3, 0], pitch: [-0.5, 1.5] })),
    ],
    // Plates stacked in a hurry: two knocks, then the pile grinds down into place.
    [
      [dishes('stacking_plates_01', 5, { durationMs: 1150, fadeOutMs: 300, pitch: [-1, 1.5] })],
      [setPlate('plate_on_table_01', 5), setPlate('plate_on_table_05', 5), setPlate('plate_on_table_07', 5)].map(take => ({ ...take, durationMs: 380, fadeOutMs: 250, gainDb: [-8, -5], highpassHz: 500, pitch: [0, 2] })),
    ],
    // A pile of crockery bumped: everything rattles against everything.
    [
      [dishes('dishes_rattling_01', 5, { durationMs: 1550, fadeOutMs: 500, pitch: [-0.5, 1.5] })],
      ['05', '06', '09'].map(n => dishes(`dishes_dropped_in_sink_${n}`, 5, { durationMs: 480, fadeOutMs: 300, gainDb: [-9, -6], pitch: [0, 2] })),
    ],
  ] },

  // Fat drops of water popping in hot oil: the crackle matters more than the hiss.
  'frying': { loopMs: 12000, designs: [
    // Food frying in a wide pan, crackling evenly.
    [
      bed(12000, [frying('frying_pan_crackle_01', [0, 2800])]),
      bed(12000, [frying('oil_sizzle_01', [0, 40])], { gainDb: [-6, -3] }),
    ],
    // Hot oil, close: it pops and spits.
    [
      bed(12000, [frying('oil_sizzle_01', [0, 40])]),
      bed(12000, [frying('onion_frying_lively_01', [600, 3000])], { gainDb: [-15, -12] }),
    ],
    // Bacon in its own fat: a soft sizzle that keeps popping.
    [
      bed(12000, [frying('bacon_sizzle_01', [0, 700])]),
      bed(12000, [frying('frying_pan_crackle_01', [0, 2800])], { gainDb: [-3, 0], highpassHz: 500 }),
    ],
  ] },
};
