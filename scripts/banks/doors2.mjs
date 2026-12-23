// Doors, gates, locks and lifts. Times in ms point just before the contact named in the comment.
const from = pack => (id, startMs, options) => ({ source: `cc0/doors-${pack}/${id}.flac`, startMs, ...options });
const lib = (id, startMs, options) => ({ source: id, startMs, ...options });
const each = (takes, options) => takes.map(take => ({ ...take, ...options }));

const creak = from('creaking-door');
const pound = from('pounding');
const kick = from('kicked');
const metal = from('metal-door');
const gate = from('iron-gate');
const bunker = from('bunker-door');
const wooden = from('wooden-gate');
const rail = from('sliding-door');
const garage = from('garage-door');
const opener = (id, startMs, options) => lib(`cc0/garage-door-more/${id}.flac`, startMs, options);
const lift = from('elevator-door');
const knob = from('door-handle');
const knock = from('metal-knock');
const dial = from('combination-lock');
const chain = from('chain-pulley');
const trap = from('trapdoor');
const hatch = from('hatch');
const ride = from('elevator-ride');
const snap = from('trap');
const slats = from('blinds');
const bolt = from('bolt');
const key = from('key-lock');
const padlock = from('padlock');
const sash = from('window');
const shutter = from('shutter');
const links = from('door-chain');
const pick = from('lockpick');
const cuff = from('handcuffs');
const split = from('wood-splitting');
const press = from('button');
const wheel = from('pressure-wheel');
const crank = from('crank');

// The door leaf itself taking a blow, dulled, under a sharper contact.
const leaf = (atMs, gainDb = [-9, -6]) => each(
  [pound('door_pound_a_03', 9), pound('door_pound_a_05', 9), pound('door_pound_a_07', 10), pound('door_pound_a_01', 9)],
  { atMs, gainDb, pitch: [-6, -4], lowpassHz: 420, holdMs: 45, decayMs: 40, durationMs: 260, fadeOutMs: 60 },
);
// The mass of a steel door or gate landing, dulled, under its latch.
const steel = (atMs, gainDb = [-10, -7]) => each(
  [metal('heavy_metal_door_close_b_01', 101), metal('heavy_metal_door_close_b_02', 3), metal('heavy_metal_door_close_b_03', 174)],
  { atMs, gainDb, pitch: [-3, -1], lowpassHz: 650, holdMs: 70, decayMs: 90, durationMs: 480, fadeOutMs: 120 },
);
// The jamb splitting where the lock was. Crisp planks and panels tearing, never pitched down.
const jamb = (atMs, gainDb = [-3, -1]) => each(
  [split('plank_break_a_01', 9), split('wood_panel_split_b_01', 12), split('plank_break_a_03', 34), split('wood_panel_split_b_05', 19), split('plank_break_a_02', 32)],
  { atMs, gainDb, pitch: [-0.5, 1], highpassHz: 160, durationMs: 560, fadeOutMs: 220 },
);
// The lock torn out of its keep on the same blow.
const tornLock = (atMs, gainDb = [-7, -4]) => each(
  [key('mortice_bolt_d_01', 84), bolt('metal_bolt_slam_a_01', 72), bolt('deadbolt_throw_a_01', 146)],
  { atMs, gainDb, pitch: [-1, 1], highpassHz: 300, durationMs: 200, fadeOutMs: 80 },
);
// The slab swinging round and slamming into the wall behind it.
const slab = atMs => [
  each([creak('squeaky_door_latch_close_c_01', 13, { durationMs: 420 }), lib('oga/foley-a/slam_06.ogg', 32), lib('oga/foley-a/slam_04.ogg', 41)], { atMs, gainDb: [-4, -2], pitch: [-1.5, 0], fadeOutMs: 160 }),
  leaf(atMs, [-6, -4]),
];

// Big timbers coming to rest on earth and stone, dulled.
const timber = (atMs, gainDb) => each(
  [lib('cc0/tree-fall/log_drop_dirt_01.flac', 6), lib('cc0/tree-fall/log_drop_dirt_02.flac', 5), lib('cc0/tree-fall/log_drop_dirt_04.flac', 5)],
  { atMs, gainDb, pitch: [-3, -1], durationMs: 620, fadeOutMs: 240 },
);

// The door or lock case taking a small steel contact, dulled.
const lockCase = (atMs, gainDb = [-10, -7]) => each(
  [key('key_bolt_turn_a_01', 57), key('key_bolt_turn_a_02', 117), bolt('metal_bolt_slam_a_02', 46)],
  { atMs, gainDb, pitch: [-5, -3], lowpassHz: 1100, holdMs: 25, decayMs: 30, durationMs: 170, fadeOutMs: 40 },
);

// The rest of the pick set shifting in the hand.
const fingers = pick('lock_picks_handling_d_01', 700, { atMs: [30, 100], pitch: [-2, 0], gainDb: [-15, -12], highpassHz: 300, durationMs: 1200, fadeInMs: 25, fadeOutMs: 200 });

const breaker = from('breaker');
const plate = from('pressure-plate');

// One heave on the hatch wheel, its spindle knocking round and the plate ringing.
const heave = (atMs, takes, gainDb = [-3, -1]) => [
  each(takes, { atMs, pitch: [-1, 0.5], gainDb, durationMs: 330, fadeOutMs: 140 }),
  each([hatch('metal_hatch_latch_a_01', 11), metal('metal_door_latch_a_04', 10), metal('metal_door_latch_a_03', 11)], { atMs, pitch: [-2, 0], gainDb: [gainDb[0] - 7, gainDb[1] - 6], highpassHz: 500, durationMs: 200, fadeOutMs: 90 }),
];

const prison = from('prison-door');

const safe = from('safe');
const bell = from('elevator-bell');

const cellar = from('cellar-door');

// The boom of a big slam. One whole recording leads and everything above it is high-passed, so the boom stays clear.
const palm = options => lib('cc0/steps2-hands/hand_slam_concrete_01.flac', 8, { durationMs: 640, fadeOutMs: 360, ...options });
const cell = options => lib('cc0/doors-prison-door/prison_door_slam_b_13.flac', 78, { durationMs: 620, fadeOutMs: 340, ...options });
// Knuckles meeting the wood at the front of each blow.
const contact = (atMs, gainDb = [-5, -3]) => each(
  [lib('cc0/wooden-door-knock/door_knuckle_knock_01.flac', 8), lib('cc0/wooden-door-knock/door_knuckle_knock_02.flac', 8), lib('cc0/wooden-door-knock/door_knuckle_knock_03.flac', 8)],
  { atMs, gainDb, pitch: [-3, -1], highpassHz: 350, holdMs: 34, decayMs: 34, durationMs: 130, fadeOutMs: 24 },
);

export default {
  'door-creak': { designs: [
    // A light door, one rising groan that breaks into chatter as it stops.
    [
      each([creak('wood_door_creak_a_09', 40, { durationMs: 1090 }), creak('wood_door_creak_a_04', 28, { durationMs: 850 }), creak('wood_door_creak_a_07', 28, { durationMs: 790 })], { pitch: [-1, 0.5], fadeOutMs: 60 }),
      each([creak('old_door_creak_b_10', 16), creak('old_door_creak_b_01', 540)], { pitch: [-5, -3], lowpassHz: 1300, gainDb: [-15, -12], durationMs: 800, fadeInMs: 30, fadeOutMs: 200 }),
    ],
    // A dry old hinge squealing down in pitch.
    [
      each([creak('old_door_creak_b_09', 36, { durationMs: 980 }), creak('old_door_creak_b_02', 50, { durationMs: 1020 }), creak('old_door_creak_b_10', 16, { durationMs: 1500 })], { pitch: [-1, 0.5], fadeOutMs: 260 }),
      each([creak('wood_door_creak_a_03', 34), creak('wood_door_creak_a_06', 28)], { atMs: [120, 260], pitch: [-3, -1], gainDb: [-14, -11], lowpassHz: 2600, durationMs: 700, fadeInMs: 20, fadeOutMs: 160 }),
    ],
    // Short stutters from a stiff house door.
    [
      each([creak('squeaky_door_creak_c_01', 108, { durationMs: 1080 }), creak('squeaky_door_creak_c_02', 42, { durationMs: 840 })], { pitch: [-1, 0.5], fadeOutMs: 100 }),
      each([creak('old_door_creak_b_06', 370), creak('old_door_creak_b_07', 812)], { pitch: [-5, -3], lowpassHz: 1300, gainDb: [-15, -12], durationMs: 420, fadeInMs: 20, fadeOutMs: 160 }),
    ],
  ] },

  'door-pound': { designs: [
    // Four heavy blows from one fist, evenly spaced and getting harder.
    [
      [pound('door_pound_series_b_02', 17, { highpassHz: 90, durationMs: 1220, fadeOutMs: 200 })],
      contact(1, [-2, 0]), contact(251, [-2, 0]), contact(490, [-2, 0]), contact(735, [0, 2]),
      each([pound('door_pound_a_01', 8), pound('door_pound_a_06', 8)], { atMs: 1, gainDb: [-7, -5], pitch: [-1, 0.5], holdMs: 60, decayMs: 60, durationMs: 240, fadeOutMs: 50 }),
      each([pound('door_pound_a_04', 8), pound('door_pound_a_08', 8)], { atMs: 251, gainDb: [-7, -5], pitch: [-1, 0.5], holdMs: 60, decayMs: 60, durationMs: 230, fadeOutMs: 50 }),
      each([pound('door_pound_a_03', 8), pound('door_pound_a_07', 9)], { atMs: 490, gainDb: [-6, -4], pitch: [-1, 0.5], holdMs: 60, decayMs: 60, durationMs: 230, fadeOutMs: 50 }),
      each([pound('door_pound_a_05', 9), pound('door_pound_a_02', 9, { durationMs: 125 })], { atMs: 735, gainDb: [-4, -2], pitch: [-1, 0.5], holdMs: 70, decayMs: 70, durationMs: 300, fadeOutMs: 70 }),
    ],
    // Three slow slams with the side of the fist.
    [
      each([pound('door_pound_a_05', 9), pound('door_pound_a_01', 8)], { pitch: [-1, 0.5], highpassHz: 80, gainDb: [-3, -1], holdMs: 190, decayMs: 130, durationMs: 460, fadeOutMs: 110 }),
      each([pound('door_pound_a_07', 9), pound('door_pound_a_04', 8)], { atMs: 360, highpassHz: 80, pitch: [-1, 0.5], gainDb: [-3, -1], holdMs: 190, decayMs: 130, durationMs: 460, fadeOutMs: 110 }),
      each([pound('door_pound_single_b_01', 10), pound('door_pound_a_02', 9)], { atMs: 730, highpassHz: 80, pitch: [-1, 0.5], holdMs: 200, decayMs: 160, durationMs: 700, fadeOutMs: 150 }),
      contact(0, [-1, 1]), contact(360, [-1, 1]), contact(730, [0, 2]),
    ],
    // Six fast frantic blows.
    [
      [pound('door_pound_series_b_03', 19, { highpassHz: 90, durationMs: 1550, fadeOutMs: 220 })],
      contact(1, [-2, 0]), contact(220, [-2, 0]), contact(1237, [0, 2]),
      each([pound('door_pound_a_03', 8), pound('door_pound_a_01', 8)], { atMs: 1, gainDb: [-8, -6], holdMs: 50, decayMs: 50, durationMs: 200, fadeOutMs: 50 }),
      each([pound('door_pound_a_06', 8), pound('door_pound_a_05', 9)], { atMs: 220, gainDb: [-8, -6], holdMs: 50, decayMs: 50, durationMs: 190, fadeOutMs: 50 }),
      each([pound('door_pound_a_08', 8), pound('door_pound_a_04', 8)], { atMs: 1237, gainDb: [-6, -4], holdMs: 60, decayMs: 60, durationMs: 260, fadeOutMs: 60 }),
    ],
  ] },

  // Every design is led by its own boom: one whole, open recording at 0 dB on its attack. Wood, lock and slab sit above it, high-passed.
  'door-kick-open': { designs: [
    // An old heavy door kicked in. The frame splits, the lock tears out, and the slab bangs off the wall.
    [
      [palm({ pitch: [-0.5, 1] })],
      [lib('cc0/doors-trapdoor/trapdoor_drop_a_01.flac', 12, { gainDb: [-4, -2], highpassHz: 180, durationMs: 420, fadeOutMs: 200 })],
      [kick('old_door_kicked_open_b_01', 14, { pitch: [-0.5, 0.5], highpassHz: 250, gainDb: [-3, -1], durationMs: 1500, fadeOutMs: 450 })],
      jamb(2, [-6, -4]), tornLock(5, [-8, -5]),
      slab(560)[0].map(take => ({ ...take, gainDb: [-8, -6] })),
    ],
    // A harder boot on the same sort of door. The panel cracks right through and planks tear as it flies open.
    [
      [cell({ pitch: [-1, 1] })],
      [kick('old_door_kicked_open_b_02', 21, { pitch: [-0.5, 0.5], highpassHz: 250, gainDb: [-3, -1], durationMs: 1300, fadeOutMs: 420 })],
      each([split('planks_break_a_04', 25), split('planks_break_a_05', 123), split('wood_panel_crack_c_01', 68), split('wood_panel_crack_c_04', 62)], { atMs: 1, pitch: [-0.5, 1], highpassHz: 160, gainDb: [-4, -2], durationMs: 620, fadeOutMs: 260 }),
      each([kick('door_kick_foot_01', 13), kick('door_kick_foot_02', 14)], { atMs: 1, pitch: [-1, 0], highpassHz: 220, gainDb: [-7, -5], durationMs: 460, fadeOutMs: 180 }),
      tornLock(6, [-9, -6]),
    ],
    // A shoulder and a boot. The whole door booms in its frame, the jamb gives and the lock rips out.
    [
      each([pound('door_pound_a_04', 8), pound('door_pound_a_01', 9)], { pitch: [-1.5, 0], holdMs: 170, decayMs: 130, durationMs: 700, fadeOutMs: 260 }),
      each([kick('old_door_forced_open_c_05', 22), kick('old_door_forced_open_c_04', 82)], { atMs: 1, pitch: [-1, 0.5], highpassHz: 260, gainDb: [-3, -1], durationMs: 700, fadeOutMs: 260 }),
      [lib('oga/foley-a/slam_04.ogg', 22, { atMs: 1, pitch: [-1, 1], highpassHz: 250, gainDb: [-3, -1], durationMs: 240, fadeOutMs: 110 })],
      jamb(2, [-3, -1]), tornLock(5),
    ],
    // One huge blow in a bare hallway. The bang fills the place and splinters scatter through it.
    [
      [metal('heavy_metal_door_close_b_01', 100, { pitch: [-1, 0.5], holdMs: 150, decayMs: 190, durationMs: 1100, fadeOutMs: 500 })],
      each([split('plank_break_a_01', 11), split('wood_panel_crack_c_04', 62), split('planks_break_a_04', 25)], { atMs: 1, pitch: [-0.5, 1], highpassHz: 220, gainDb: [-4, -2], durationMs: 640, fadeOutMs: 260 }),
      each([kick('door_kick_foot_04', 13), kick('door_kick_foot_02', 14)], { atMs: 1, pitch: [-1, 0.5], highpassHz: 220, gainDb: [-6, -4], durationMs: 400, fadeOutMs: 180 }),
      tornLock(4, [-8, -5]),
    ],
    // A ram. One flat, short boom, then the broken door grinds round on its hinges.
    [
      [metal('steel_door_slam_f_01', 64, { pitch: [-1, 1], holdMs: 120, decayMs: 110, durationMs: 420, fadeOutMs: 160 })],
      [kick('old_door_kicked_open_b_02', 21, { pitch: [0, 1.5], highpassHz: 300, gainDb: [-4, -2], durationMs: 1300, fadeOutMs: 420 })],
      jamb(1, [-3, -1]), tornLock(3, [-7, -4]),
      each([split('wood_panel_split_b_04', 23), split('wood_panel_crack_c_07', 16)], { atMs: 1, pitch: [-0.5, 1], highpassHz: 200, gainDb: [-5, -3], durationMs: 240, fadeOutMs: 110 }),
    ],
    // Kicked so hard that it flies round and booms a second time against the wall.
    [
      [prison('prison_door_slam_b_04', 275, { pitch: [-1, 0.5], durationMs: 980, fadeOutMs: 420 })],
      each([kick('old_door_forced_open_c_04', 82), kick('old_door_forced_open_c_05', 22)], { atMs: 1, pitch: [-0.5, 1], highpassHz: 250, gainDb: [-4, -2], durationMs: 620, fadeOutMs: 240 }),
      jamb(1, [-3, -1]), tornLock(4, [-8, -5]),
    ],
  ] },

  'metal-door-open': { designs: [
    // The handle goes down, the bolts let go with a clang, and the big steel leaf hums as it swings off.
    [
      each([metal('steel_door_open_e_06', 226, { durationMs: 1500 }), metal('steel_door_open_e_05', 256, { durationMs: 1500 }), metal('steel_door_open_e_03', 138, { durationMs: 1300 })], { pitch: [-0.5, 0.5], fadeOutMs: 550 }),
      each([metal('metal_door_latch_a_02', 11), metal('metal_door_latch_a_01', 11), metal('metal_door_latch_a_03', 12)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-7, -5], durationMs: 300, fadeOutMs: 140 }),
    ],
    // The latch is thrown and the hinge groans as the door comes round.
    [
      each([metal('metal_door_latch_a_02', 11), metal('metal_door_latch_a_01', 11), metal('metal_door_latch_a_03', 12)], { pitch: [-1, 0.5], durationMs: 430, fadeOutMs: 180 }),
      each([metal('creaky_metal_door_open_a_03', 1170, { durationMs: 640 }), metal('creaky_metal_door_open_a_01', 745, { durationMs: 410 }), metal('creaky_metal_door_open_a_02', 990, { durationMs: 850 })], { atMs: [190, 250], pitch: [-1, 0.5], gainDb: [-17, -15], lowpassHz: 4000, fadeInMs: 25, fadeOutMs: 200 }),
      steel(1, [-7, -4]),
    ],
    // A fire exit. The push bar is hit, both rods clack out of the floor and the door flies open.
    [
      [metal('fire_door_push_open_d_01', 72, { pitch: [-0.5, 0.5], durationMs: 660, fadeOutMs: 260 })],
      each([metal('steel_door_open_e_07', 198, { durationMs: 900 }), metal('steel_door_open_e_08', 207, { durationMs: 900 })], { atMs: 1, pitch: [-1, 0], gainDb: [-3, -1], fadeOutMs: 400 }),
      each([metal('metal_door_latch_a_04', 10), bolt('metal_bolt_slam_a_03', 62)], { atMs: 3, pitch: [-1, 0.5], gainDb: [-6, -4], durationMs: 320, fadeOutMs: 150 }),
    ],
  ] },

  'metal-door-close': { designs: [
    // A steel door swings home. The frame booms and the latch rattles over behind it.
    [
      each([metal('steel_door_close_e_07', 70), metal('steel_door_close_e_08', 71), metal('steel_door_close_e_04', 114)], { pitch: [-0.5, 0.5], durationMs: 1500, fadeOutMs: 650 }),
      each([metal('metal_door_latch_a_03', 12), metal('metal_door_latch_a_04', 10), metal('metal_door_latch_a_02', 11)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-7, -5], durationMs: 300, fadeOutMs: 130 }),
    ],
    // Thrown shut. The leaf bangs into its frame, and a moment later the lock snaps over.
    [
      [metal('steel_door_slam_f_01', 61, { durationMs: 1300, fadeOutMs: 500, pitch: [-0.5, 0.5] })],
      each([metal('steel_door_close_e_07', 70), metal('steel_door_close_e_08', 71), prison('prison_door_slam_a_04', 26)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-7, -5], durationMs: 460, fadeOutMs: 240 }),
      [metal('steel_door_lock_f_01', 50, { atMs: [560, 660], durationMs: 620, fadeOutMs: 340, pitch: [-1, 0.5], gainDb: [-7, -5] })],
    ],
    // A heavy door in a stairwell. Contact, boom, long roll.
    [
      [metal('heavy_metal_door_close_b_01', 99, { durationMs: 1500, fadeOutMs: 700, pitch: [-1, 0.5] })],
      each([metal('metal_door_latch_a_01', 11), metal('metal_door_latch_a_02', 11)], { atMs: 2, pitch: [-2, 0], gainDb: [-9, -6], holdMs: 40, decayMs: 50, durationMs: 260, fadeOutMs: 60 }),
    ],
    // The leaf meets the frame and the latch snaps home behind it.
    [
      [metal('creaky_metal_door_close_a_01', 1523, { durationMs: 510 }), metal('creaky_metal_door_close_a_03', 1106, { durationMs: 600 })].map(take => ({ ...take, pitch: [-1, 0.5], fadeOutMs: 140 })),
      each([prison('prison_door_slam_a_04', 26), prison('prison_door_slam_a_08', 26), prison('prison_door_slam_a_05', 18)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-4, -2], durationMs: 420, fadeOutMs: 200 }),
      steel(1, [-6, -4]),
    ],
  ] },

  'iron-gate-close': { designs: [
    // The gate rolls home and slams into its post.
    [
      [gate('iron_gate_slam_a_02', 15, { durationMs: 1600 }), gate('iron_gate_roll_and_slam_a_01', 2074, { durationMs: 1500 })].map(take => ({ ...take, pitch: [-1, 0.5], fadeOutMs: 500 })),
      each([gate('iron_gate_latch_c_01', 31), gate('iron_gate_latch_c_02', 119)], { atMs: [70, 120], pitch: [-2, 0], gainDb: [-10, -7], durationMs: 200, fadeOutMs: 60 }),
    ],
    // A garden gate clattering shut: bolt, bounce, stop.
    [
      [gate('iron_gate_close_c_01', 9, { durationMs: 1300, fadeOutMs: 300 }), gate('iron_gate_close_c_02', 12, { durationMs: 1700, fadeOutMs: 500 })].map(take => ({ ...take, pitch: [-1, 0.5] })),
      steel(1, [-5, -3]),
    ],
    // An old courtyard gate meeting its latch.
    [
      [gate('iron_gate_clang_b_01', 49, { durationMs: 820 }), gate('iron_gate_clang_b_02', 130, { durationMs: 740 })].map(take => ({ ...take, highpassHz: 160, pitch: [-1, 0.5], fadeOutMs: 300 })),
      steel(1, [-8, -5]),
    ],
  ] },

  'iron-gate-open': { designs: [
    // Bolt drawn, then the gate rolls away along its track, ticking.
    [
      [gate('iron_gate_open_roll_a_01', 17, { durationMs: 2300 }), gate('iron_gate_open_roll_a_02', 204, { durationMs: 2100 })].map(take => ({ ...take, pitch: [-1, 0.5], fadeOutMs: 700 })),
      each([gate('iron_gate_latch_c_01', 31), gate('iron_gate_latch_b_04', 94)], { atMs: 1, pitch: [-2, 0], gainDb: [-7, -4], durationMs: 240, fadeOutMs: 70 }),
    ],
    // A rusty churchyard gate. The latch clanks and the hinge groans, grating as it turns.
    [
      each([gate('iron_gate_clang_b_01', 49), gate('iron_gate_latch_c_02', 119), gate('iron_gate_latch_b_01', 22)], { pitch: [-1, 0.5], highpassHz: 120, durationMs: 420, fadeOutMs: 160 }),
      each([gate('metal_gate_squeak_e_02', 40, { durationMs: 1320 }), gate('metal_gate_squeak_e_05', 50, { durationMs: 1050 }), gate('metal_gate_squeak_e_04', 60, { durationMs: 1250 })], { atMs: [170, 230], lowpassHz: 9000, pitch: [-1, 0.5], gainDb: [-9, -7], fadeOutMs: 260 }),
      each([gate('iron_gate_open_roll_a_01', 450, { durationMs: 900 }), gate('iron_gate_open_roll_a_02', 600, { durationMs: 900 })], { atMs: [200, 260], pitch: [-1, 0.5], gainDb: [-9, -7], fadeInMs: 30, fadeOutMs: 300 }),
    ],
    // A garden gate: latch lifted, a beat, then it comes free.
    [
      [gate('iron_gate_open_c_01', 83, { durationMs: 1130 }), gate('iron_gate_open_c_02', 70, { durationMs: 1100 })].map(take => ({ ...take, pitch: [-1, 0.5], fadeOutMs: 200 })),
      each([gate('iron_gate_latch_a_02', 11), gate('iron_gate_latch_a_03', 222)], { atMs: 752, pitch: [-2, 0], gainDb: [-6, -3], durationMs: 420, fadeOutMs: 180 }),
      steel(753, [-6, -4]),
    ],
  ] },

  'wooden-gate-open': { designs: [
    // A farm gate on two big dry hinges, creaking wide.
    [
      each([wooden('farm_gate_creak_b_03', 40, { durationMs: 1650 }), wooden('farm_gate_creak_b_01', 14, { durationMs: 1080 })], { atMs: 150, pitch: [-1, 0.5], fadeOutMs: 160 }),
      each([wooden('wooden_gate_latch_a_03', 65, { durationMs: 220 }), wooden('garden_gate_latch_d_03', 361, { durationMs: 160 }), wooden('garden_gate_latch_d_02', 14, { durationMs: 220 })], { pitch: [-1, 0.5], highpassHz: 120, gainDb: [-2, 0], fadeOutMs: 80 }),
    ],
    // A garden gate that sticks. The latch is thumbed up, the boards knock free and the hinge chirps.
    [
      [wooden('backyard_gate_open_c_01', 118, { pitch: [-1, 0.5], durationMs: 900, fadeOutMs: 260 })],
      each([wooden('garden_gate_latch_d_02', 14, { durationMs: 420 }), wooden('wooden_gate_latch_a_01', 60, { durationMs: 420 })], { atMs: 310, pitch: [-1, 0.5], gainDb: [-6, -4], fadeOutMs: 180 }),
      each([wooden('farm_gate_creak_b_02', 4, { durationMs: 480 }), wooden('farm_gate_creak_b_01', 820, { durationMs: 300 })], { atMs: [480, 540], pitch: [-1, 1], gainDb: [-9, -7], fadeOutMs: 120 }),
      leaf(312, [-9, -6]),
    ],
    // A fence gate shoved open. Latch bar over, a rattle through the slats, one short creak.
    [
      [wooden('garden_gate_latch_d_01', 10, { pitch: [-1, 0.5], highpassHz: 100, durationMs: 640, fadeOutMs: 200 })],
      each([wooden('wooden_gate_latch_a_02', 140), wooden('wooden_gate_latch_a_01', 121)], { atMs: 484, pitch: [-1, 0.5], highpassHz: 120, gainDb: [-3, -1], durationMs: 520, fadeOutMs: 200 }),
      each([creak('wood_door_creak_a_07', 28, { durationMs: 790 }), creak('wood_door_creak_a_03', 34, { durationMs: 700 }), creak('wood_door_creak_a_06', 28, { durationMs: 700 })], { atMs: [560, 620], pitch: [-1.5, 0], gainDb: [-6, -4], fadeInMs: 15, fadeOutMs: 200 }),
    ],
  ] },

  'jail-door-close': { designs: [
    // A cell door swung hard into its steel frame, the lock dropping right behind it.
    [
      each([prison('prison_door_slam_b_01', 70), prison('prison_door_slam_a_06', 36), prison('prison_door_slam_b_11', 49), prison('prison_door_slam_a_01', 36), prison('prison_door_slam_b_14', 60)], { pitch: [-1, 0.5], durationMs: 900, fadeOutMs: 350 }),
      steel(1, [-6, -4]),
      each([prison('prison_door_lock_click_a_01', 8), prison('prison_door_latch_b_03', 28), prison('prison_door_latch_b_06', 28)], { atMs: [250, 300], pitch: [-1, 0.5], gainDb: [-6, -4], durationMs: 420, fadeOutMs: 160 }),
    ],
    // Bars slam, the lock drops a moment later.
    [
      each([gate('iron_gate_slam_a_01', 357, { durationMs: 1500 }), gate('iron_gate_slam_a_02', 50, { durationMs: 1500 })], { pitch: [-1, 0.5], fadeOutMs: 500 }),
      each([prison('prison_door_slam_a_02', 30), prison('prison_door_slam_b_06', 18), prison('prison_door_slam_b_09', 135)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-5, -3], durationMs: 700, fadeOutMs: 300 }),
      each([bunker('bunker_door_lock_a_01', 14), bunker('bunker_door_lock_a_06', 11)], { atMs: [330, 390], pitch: [-1, 1], gainDb: [-6, -4], holdMs: 120, decayMs: 120, durationMs: 700, fadeOutMs: 250 }),
    ],
    // A barred door underground, the slam rolling away down the corridor.
    [
      each([bunker('bunker_gate_b_02', 18, { durationMs: 1300 }), bunker('bunker_gate_b_03', 19, { durationMs: 1300 })], { pitch: [-1, 0.5], holdMs: 260, decayMs: 260, fadeOutMs: 400 }),
      each([prison('prison_door_slam_b_07', 18), prison('prison_door_slam_b_08', 18), metal('metal_door_latch_a_01', 11)], { atMs: 1, pitch: [-2, 0], gainDb: [-7, -4], durationMs: 280, fadeOutMs: 90 }),
      each([prison('prison_door_latch_b_08', 332), prison('prison_door_latch_b_07', 57), prison('prison_door_latch_a_01', 30)], { atMs: [380, 440], pitch: [-1, 0.5], gainDb: [-6, -4], durationMs: 420, fadeOutMs: 180 }),
    ],
  ] },

  'submarine-hatch-open': { designs: [
    // The locking lever groans over and the dogs let go with a boom.
    [
      [bunker('bunker_door_lever_a_01', 193, { durationMs: 1500, fadeOutMs: 260, pitch: [-1, 0.5], gainDb: [-9, -7], lowpassHz: 5000 })],
      each([bunker('bunker_door_lock_a_01', 14), bunker('bunker_door_lock_a_06', 11)], { atMs: [1120, 1200], pitch: [-1, 0.5], holdMs: 250, decayMs: 220, durationMs: 1100, fadeOutMs: 350 }),
      each([bunker('bunker_door_lock_a_03', 9), bunker('bunker_door_lock_a_04', 9)], { atMs: 1, gainDb: [-6, -4], pitch: [-1, 1], highpassHz: 70, durationMs: 600, fadeOutMs: 250 }),
      [hatch('metal_hatch_open_a_01', 11, { pitch: [-2, 0], highpassHz: 250, gainDb: [-4, -2], durationMs: 420, fadeOutMs: 200 })],
    ],
    // The wheel spun loose in three heaves, and the lid comes off its seat.
    [
      ...heave(0, [wheel('pressure_wheel_turn_a_05', 9), wheel('pressure_wheel_turn_a_02', 9)], [-3, -1]),
      ...heave(330, [wheel('pressure_wheel_turn_a_01', 9), wheel('pressure_wheel_turn_a_04', 8)], [-4, -2]),
      ...heave(640, [wheel('pressure_wheel_turn_a_03', 95), wheel('pressure_wheel_turn_a_06', 204)], [-4, -2]),
      each([hatch('metal_hatch_open_b_01', 11), hatch('metal_hatch_open_a_01', 11)], { atMs: [960, 1000], pitch: [-3, -1], durationMs: 900, fadeOutMs: 350 }),
      each([bunker('bunker_door_lock_a_04', 9), bunker('bunker_door_lock_a_03', 9)], { atMs: 962, gainDb: [-5, -3], pitch: [-1, 1], highpassHz: 70, durationMs: 600, fadeOutMs: 250 }),
    ],
    // An old hatch heaved up on its hinge.
    [
      each([hatch('old_metal_hatch_clang_c_01', 5), hatch('old_metal_hatch_clang_c_02', 5)], { gainDb: [-3, -1], pitch: [-2, 0], durationMs: 420, fadeOutMs: 200 }),
      each([hatch('old_metal_hatch_move_c_01', 5), hatch('old_metal_hatch_move_c_02', 5)], { atMs: [120, 170], pitch: [-2, 0], durationMs: 1500, fadeInMs: 20, fadeOutMs: 400 }),
    ],
  ] },
  'submarine-hatch-close': { designs: [
    // The lid drops onto its seat, then two heaves on the wheel to dog it down.
    [
      each([bunker('bunker_gate_c_05', 446, { durationMs: 1500 }), bunker('bunker_gate_c_04', 538, { durationMs: 850 })], { pitch: [-1, 0.5], fadeOutMs: 420 }),
      each([hatch('metal_hatch_open_a_01', 11), bunker('bunker_door_shut_a_01', 470)], { atMs: 1, pitch: [-2, 0], gainDb: [-5, -3], durationMs: 420, fadeOutMs: 200 }),
      ...heave(560, [wheel('pressure_wheel_turn_a_02', 9), wheel('pressure_wheel_turn_a_04', 8)]),
      ...heave(930, [wheel('pressure_wheel_turn_a_05', 9), wheel('pressure_wheel_turn_a_01', 9)]),
    ],
    // The wheel hauled round in quick heaves until the dogs bite.
    [
      ...heave(0, [wheel('pressure_wheel_turn_a_04', 8), wheel('pressure_wheel_turn_a_01', 9)], [-4, -2]),
      ...heave(270, [wheel('pressure_wheel_turn_a_02', 9), wheel('pressure_wheel_turn_a_05', 9)], [-4, -2]),
      ...heave(560, [wheel('pressure_wheel_turn_a_06', 204), wheel('pressure_wheel_turn_a_03', 95)], [-3, -1]),
      each([bunker('bunker_door_lock_a_05', 108, { durationMs: 800 }), bunker('bunker_door_lock_a_01', 14, { durationMs: 1000 })], { atMs: [830, 880], pitch: [-1, 0.5], fadeOutMs: 350 }),
      each([bunker('bunker_gate_c_03', 1), bunker('bunker_gate_b_04', 9)], { atMs: 840, pitch: [-1, 0], gainDb: [-9, -7], durationMs: 1300, fadeOutMs: 600 }),
    ],
    // Pulled to with one hard clang, and the lever thrown over.
    [
      each([bunker('bunker_door_shut_a_01', 470), bunker('bunker_gate_c_04', 538)], { pitch: [-1, 0.5], durationMs: 1000, fadeOutMs: 420 }),
      each([hatch('old_metal_hatch_clang_c_02', 5), hatch('old_metal_hatch_clang_c_01', 5)], { gainDb: [-5, -3], pitch: [-3, -1], durationMs: 500, fadeOutMs: 260 }),
      each([bunker('bunker_door_lock_a_06', 11), bunker('bunker_door_lock_a_01', 14)], { atMs: [640, 700], gainDb: [-3, -1], pitch: [-1, 1], durationMs: 800, fadeOutMs: 350 }),
    ],
  ] },

  'sliding-door-open': { designs: [
    // A door on metal rails. Rattle of the rollers, a long run, a soft stop.
    [
      each([rail('rail_door_open_a_01', 382, { durationMs: 1700 }), rail('rail_door_open_a_02', 14, { durationMs: 1500 })], { highpassHz: 90, pitch: [-1, 0.5], fadeOutMs: 420 }),
      each([rail('house_sliding_door_stop_b_01', 566), rail('house_sliding_door_stop_b_02', 664)], { atMs: [1150, 1260], pitch: [-1, 0.5], gainDb: [-2, 0], durationMs: 420, fadeOutMs: 160 }),
    ],
    // Pulled free with a knock, then the hangers clatter along a steel track to the buffer.
    [
      [rail('track_door_slide_c_01', 908, { durationMs: 2050, fadeOutMs: 360, pitch: [-1, 0.5] })],
      each([rail('rail_door_open_a_02', 220, { durationMs: 420 }), rail('rail_door_open_a_01', 382, { durationMs: 420 }), rail('rail_door_open_a_03', 58, { durationMs: 420 })], { atMs: 4, highpassHz: 90, pitch: [-1, 0.5], gainDb: [-7, -5], fadeOutMs: 220 }),
      each([rail('track_door_stop_c_03', 92, { durationMs: 420 }), rail('house_sliding_door_stop_b_01', 566, { durationMs: 420 })], { atMs: 1699, pitch: [-1, 0.5], gainDb: [-4, -2], fadeOutMs: 200 }),
    ],
    // A heavy house door. Seal lets go, rollers tick over the rail, and it thuds open.
    [
      [rail('house_sliding_door_start_b_01', 8, { durationMs: 1250, fadeOutMs: 160, gainDb: [-4, -2], pitch: [-0.5, 0.5] })],
      [rail('house_sliding_door_roll_b_01', 1060, { atMs: 160, durationMs: 1000, fadeInMs: 120, fadeOutMs: 160, gainDb: [-10, -8], pitch: [-1, 1] })],
      each([rail('house_sliding_door_stop_b_01', 566), rail('house_sliding_door_stop_b_02', 664)], { atMs: [1020, 1140], pitch: [-1, 0.5], durationMs: 560, fadeOutMs: 200 }),
    ],
  ] },

  'sliding-door-close': { designs: [
    // Run along its steel track, over a joint, and banged up against the buffer.
    [
      [rail('track_door_close_c_01', 690, { durationMs: 2100, fadeOutMs: 420, pitch: [-0.5, 0.5] }), rail('track_door_close_c_01', 1370, { durationMs: 1450, fadeOutMs: 420, pitch: [-0.5, 0.5] })],
      each([rail('rail_door_open_a_03', 58), rail('rail_door_open_a_02', 220), rail('rail_door_open_a_02', 14)], { atMs: 2, highpassHz: 90, pitch: [-1, 0.5], gainDb: [-12, -9], durationMs: 420, fadeOutMs: 240 }),
    ],
    // A heavy house door rolls the last metre and thuds into its seal.
    [
      [rail('house_sliding_door_roll_b_01', 1086, { durationMs: 1000, fadeOutMs: 120, gainDb: [-7, -5], pitch: [-1, 1] }), rail('house_sliding_door_start_b_01', 1142, { durationMs: 1000, fadeOutMs: 120, gainDb: [-7, -5], pitch: [-1, 1] })],
      each([rail('house_sliding_door_stop_b_02', 620), rail('house_sliding_door_stop_b_01', 492)], { atMs: [760, 860], pitch: [-1, 0.5], durationMs: 620, fadeOutMs: 200 }),
    ],
    // The great steel door of a hall. It grinds along its rail and slams, and the hall answers.
    [
      [rail('hall_door_slam_d_01', 994, { durationMs: 2200 }), rail('hall_door_slam_d_03', 899, { durationMs: 2300 }), rail('hall_door_slam_d_04', 520, { durationMs: 2500 }), rail('hall_door_slam_d_06', 420, { durationMs: 2500 })].map(take => ({ ...take, pitch: [-0.5, 0.5], fadeOutMs: 1000 })),
      each([rail('hall_door_roll_d_01', 1672), rail('hall_door_roll_d_02', 1643), rail('hall_door_roll_d_01', 2224)], { atMs: 1, pitch: [-1, 1], gainDb: [-9, -7], durationMs: 620, fadeOutMs: 320 }),
    ],
    // The rollers run in and the door clatters against its post.
    [
      [rail('rail_door_roll_a_02', 615, { durationMs: 900, fadeOutMs: 200, highpassHz: 90, pitch: [-1, 0.5], gainDb: [-3, -1] })],
      each([rail('rail_door_close_a_01', 1305, { durationMs: 480 }), rail('rail_door_close_a_02', 1503, { durationMs: 215 }), rail('rail_door_close_a_03', 1120, { durationMs: 380 })], { atMs: 640, pitch: [-0.5, 0.5], fadeOutMs: 90 }),
      each([rail('house_sliding_door_stop_b_02', 664), rail('house_sliding_door_stop_b_01', 566)], { atMs: 642, pitch: [-2, 0], gainDb: [-6, -4], lowpassHz: 3000, durationMs: 400, fadeOutMs: 160 }),
    ],
  ] },

  'garage-door-open': { designs: [
    // Heaved up off the floor. The curtain winds round its drum and knocks at the top.
    [
      [garage('garage_rolling_shutter_c_01', 330, { durationMs: 1950, fadeInMs: 60, fadeOutMs: 420, pitch: [-1, 0], lowpassHz: 9500, gainDb: [-5, -3] })],
      each([garage('garage_roller_door_close_b_01', 616, { durationMs: 600 }), garage('garage_roller_door_close_b_01', 998, { durationMs: 700 })], { pitch: [-1, 0.5], fadeOutMs: 300 }),
      each([garage('garage_roller_door_close_b_01', 314, { durationMs: 480 }), metal('heavy_metal_door_close_b_02', 3, { durationMs: 480 })], { atMs: [1560, 1680], pitch: [-2, 0], gainDb: [-3, -1], fadeOutMs: 220 }),
    ],
    // An electric opener: the motor bites, the panels climb and knock home under the ceiling.
    [
      each([opener('garage_opener_motor_start_01', 0), opener('garage_opener_motor_start_02', 0)], { durationMs: 1900, fadeInMs: 2, fadeOutMs: 700, highpassHz: 45, pitch: [-0.5, 0.5] }),
      each([opener('garage_opener_motor_top_01', 700), opener('garage_opener_motor_top_02', 600)], { atMs: 1250, durationMs: 1400, fadeInMs: 650, fadeOutMs: 200, highpassHz: 45, gainDb: [-2, 0], pitch: [-0.5, 0.5] }),
      each([garage('garage_roller_door_close_b_01', 314, { durationMs: 480 }), metal('heavy_metal_door_close_b_02', 3, { durationMs: 480 })], { atMs: [2560, 2600], pitch: [-2, 0], gainDb: [-3, -1], fadeOutMs: 240 }),
    ],
    // A heavier motor on a chain, the rollers clattering in their rails until it stops.
    [
      [garage('garage_motor_door_start_a_01', 0, { durationMs: 2600, fadeInMs: 2, fadeOutMs: 500, pitch: [-0.5, 0.5] })],
      [garage('garage_roller_door_roll_b_01', 260, { atMs: [250, 400], durationMs: 1500, fadeInMs: 200, fadeOutMs: 500, gainDb: [-11, -8], pitch: [0, 1.5] })],
      each([garage('garage_roller_door_close_b_01', 998, { durationMs: 600 }), metal('heavy_metal_door_close_b_01', 101, { durationMs: 480 })], { atMs: [2280, 2360], pitch: [-1, 1], gainDb: [-3, -1], fadeOutMs: 260 }),
    ],
  ] },
  'garage-door-close': { designs: [
    // A roller door hauled down by hand, slats rattling all the way.
    [
      each([garage('garage_roller_door_close_b_01', 10, { durationMs: 2500 }), garage('garage_roller_door_close_b_01', 312, { durationMs: 2300 })], { fadeOutMs: 500, pitch: [-1, 0.5] }),
      steel(1),
      [garage('garage_roller_door_roll_b_01', 260, { atMs: [300, 700], durationMs: 1400, fadeInMs: 80, fadeOutMs: 400, gainDb: [-12, -8], pitch: [-1, 1] })],
    ],
    // A motor drives the panels down the last stretch to the floor.
    [
      [garage('garage_motor_door_close_a_01', 648, { durationMs: 2750, fadeOutMs: 220, pitch: [-0.5, 0.5] })],
      each([metal('heavy_metal_door_close_b_01', 101), metal('heavy_metal_door_close_b_02', 3)], { atMs: 1880, gainDb: [-9, -6], pitch: [-3, -1], lowpassHz: 700, holdMs: 80, decayMs: 100, durationMs: 520, fadeOutMs: 120 }),
    ],
    // The motor's last metre. A jolt, the seal meets the floor, and the chain settles.
    [
      [garage('garage_motor_door_close_a_01', 1655, { durationMs: 1800, fadeInMs: 8, fadeOutMs: 220, pitch: [-1, 0.5] })],
      each([garage('garage_roller_door_close_b_01', 998, { durationMs: 700 }), garage('garage_roller_door_close_b_01', 616, { durationMs: 600 })], { atMs: 868, pitch: [-1, 0.5], gainDb: [-5, -3], fadeOutMs: 300 }),
      steel(870, [-7, -5]),
    ],
  ] },

  'elevator-door-open': { designs: [
    // A clunk as they unlock, a run along the track, and the buffers knock as they stop.
    [
      each([lift('elevator_door_slide_a_03', 960, { durationMs: 2250 }), lift('elevator_door_slide_a_04', 1340, { durationMs: 2300 }), lift('elevator_door_slide_a_08', 1720, { durationMs: 2300 })], { pitch: [-0.5, 0.5], fadeInMs: 20, fadeOutMs: 300 }),
      each([lift('elevator_door_clunk_a_01', 304), lift('elevator_door_clunk_a_03', 56), lift('elevator_door_clunk_a_02', 62)], { gainDb: [-4, -2], pitch: [-1, 1], durationMs: 480, fadeOutMs: 220 }),
    ],
    // The folding doors of an old cage lift: the catch rattles loose and they are hauled aside.
    [
      [lift('old_lift_doors_open_e_01', 60, { durationMs: 900, fadeOutMs: 300, pitch: [-1, 0.5] })],
      [lift('old_lift_doors_open_e_01', 2250, { atMs: 620, durationMs: 2100, fadeInMs: 280, fadeOutMs: 420, pitch: [-1, 0.5] })],
    ],
    // A quiet modern lift: the leaves glide apart and bump softly.
    [
      each([lift('lift_door_open_b_02', 620, { durationMs: 1750 }), lift('lift_door_open_b_01', 480, { durationMs: 1950 })], { pitch: [-0.5, 0.5], highpassHz: 60, fadeInMs: 20, fadeOutMs: 420 }),
      each([lift('elevator_door_light_a_01', 5), lift('elevator_door_clunk_a_03', 56)], { gainDb: [-6, -4], pitch: [-1, 1], durationMs: 400, fadeOutMs: 220 }),
    ],
  ] },
  'elevator-door-close': { designs: [
    // The leaves run together and bump shut, and the shaft rings.
    [
      each([lift('elevator_door_slide_a_01', 1650, { durationMs: 2700 }), lift('elevator_door_slide_a_05', 1720, { durationMs: 2700 }), lift('elevator_door_slide_a_02', 1660, { durationMs: 2700 })], { pitch: [-0.5, 0.5], fadeInMs: 30, fadeOutMs: 700 }),
      each([lift('elevator_door_slide_a_02', 380), lift('elevator_door_clunk_a_01', 304)], { gainDb: [-4, -2], pitch: [-1, 1], durationMs: 520, fadeOutMs: 260 }),
    ],
    // The door of an old library lift pushed to. It claps home and the rollers rattle to rest.
    [
      [lift('old_elevator_door_shut_d_01', 17, { durationMs: 900, fadeOutMs: 420, pitch: [-1, 0.5] })],
      each([lift('elevator_door_clunk_a_02', 62), lift('elevator_door_clunk_a_03', 56), lift('elevator_door_clunk_a_01', 304)], { atMs: 88, gainDb: [-5, -3], pitch: [-1, 1], durationMs: 460, fadeOutMs: 240 }),
      steel(89, [-9, -7]),
    ],
    // The folding doors of an old cage lift pulled shut, rattling all the way to a knock.
    [
      [lift('old_lift_doors_close_e_01', 2110, { durationMs: 1880 })].map(take => ({ ...take, pitch: [-1, 0.5], gainDb: [-2, 0], fadeInMs: 25, fadeOutMs: 420 })),
      each([lift('old_lift_doors_close_e_01', 190, { durationMs: 620 })], { pitch: [-1, 0.5], gainDb: [-3, -1], fadeOutMs: 420 }),
      each([lift('old_lift_jolt_f_01', 50, { durationMs: 460 }), lift('elevator_door_clunk_a_03', 56, { durationMs: 420 })], { atMs: 1296, pitch: [-1, 1], gainDb: [-6, -4], fadeOutMs: 240 }),
    ],
    // A big goods lift. The steel leaf rattles across and booms into its post.
    [
      [lift('lift_door_rattle_shut_c_01', 1120, { durationMs: 2500, fadeInMs: 6, fadeOutMs: 420, pitch: [-0.5, 0.5] })],
      each([lift('elevator_door_clunk_a_02', 62), lift('elevator_door_clunk_a_03', 56), lift('elevator_door_clunk_a_01', 304)], { gainDb: [-8, -6], pitch: [-1, 1], durationMs: 420, fadeOutMs: 220 }),
      steel(1730, [-6, -4]),
    ],
  ] },

  'door-knock-metal': { designs: [
    // One knuckle rap on a thin steel door.
    [
      each([knock('metal_door_knock_a_01', 8), knock('metal_door_knock_a_02', 8), knock('metal_door_knock_a_03', 8), knock('metal_door_knock_a_04', 8)], { pitch: [-1.5, 0.5], fadeOutMs: 50 }),
      each([knock('metal_fist_knock_b_01', 9, { lowpassHz: 2400 }), knock('metal_knuckle_knock_e_02', 15), knock('metal_knuckle_knock_e_04', 13), knock('metal_knuckle_knock_e_05', 12)], { pitch: [-2, 0], gainDb: [-2, 0], holdMs: 45, decayMs: 50, durationMs: 240, fadeOutMs: 70 }),
    ],
    // The flat of a hand on a heavy security door. It booms and shakes in its frame.
    [
      each([knock('metal_door_slap_d_08', 14), knock('metal_door_slap_d_12', 5), knock('metal_door_slap_d_10', 86), knock('metal_door_slap_d_07', 162), knock('metal_door_slap_d_09', 170)], { pitch: [-1, 0.5], durationMs: 430, holdMs: 90, decayMs: 110, fadeOutMs: 160 }),
      each([knock('metal_door_knock_a_05', 7), knock('metal_door_knock_a_02', 8), knock('metal_door_knock_a_04', 8)], { atMs: 1, pitch: [-3, -1], gainDb: [-7, -4], fadeOutMs: 50 }),
    ],
    // A fist on a big steel panel, still humming afterwards.
    [
      [knock('metal_fist_knock_b_01', 9, { pitch: [-1, 1], holdMs: 60, decayMs: 80, durationMs: 520, fadeOutMs: 200 })],
      each([knock('metal_door_knock_a_01', 8), knock('metal_door_knock_a_05', 7), knock('metal_door_knock_a_02', 8)], { atMs: 1, pitch: [-3, -1], gainDb: [-8, -5], fadeOutMs: 50 }),
      each([knock('metal_door_slap_d_10', 86), knock('metal_door_slap_d_07', 162), knock('metal_door_slap_d_12', 5)], { atMs: 2, pitch: [-2, 0], gainDb: [-7, -4], holdMs: 50, decayMs: 60, durationMs: 260, fadeOutMs: 90 }),
    ],
  ] },

  'door-knock-metal-triple': { designs: [
    // Three quick knuckle raps, the last one hardest.
    [
      each([knock('metal_door_knock_a_02', 8), knock('metal_door_knock_a_05', 7)], { pitch: [-1, 0.5], gainDb: [-3, -1], fadeOutMs: 50 }),
      each([knock('metal_door_knock_a_03', 8), knock('metal_door_knock_a_04', 8)], { atMs: 187, pitch: [-1, 0.5], gainDb: [-3, -1], fadeOutMs: 50 }),
      each([knock('metal_door_knock_a_01', 8)], { atMs: 372, pitch: [-1, 0.5], fadeOutMs: 50 }),
      ...[0, 187, 372].map(atMs => [knock('metal_fist_knock_b_01', 9, { atMs, pitch: [-2, 0], gainDb: [-7, -4], lowpassHz: 2400, holdMs: 45, decayMs: 45, durationMs: 170, fadeOutMs: 50 })]),
    ],
    // Three slaps with the flat of a hand on a heavy security door.
    [
      each([knock('metal_door_slap_d_10', 86), knock('metal_door_slap_d_09', 170)], { pitch: [-0.5, 0.5], gainDb: [-3, -1], durationMs: 340, holdMs: 80, decayMs: 90, fadeOutMs: 130 }),
      each([knock('metal_door_slap_d_12', 5), knock('metal_door_slap_d_07', 162)], { atMs: 296, pitch: [-0.5, 0.5], gainDb: [-3, -1], durationMs: 340, holdMs: 80, decayMs: 90, fadeOutMs: 130 }),
      each([knock('metal_door_slap_d_08', 14)], { atMs: 610, pitch: [-0.5, 0.5], durationMs: 520, holdMs: 110, decayMs: 120, fadeOutMs: 200 }),
      each([knock('metal_door_knock_a_05', 7), knock('metal_door_knock_a_02', 8)], { atMs: 1, pitch: [-3, -1], gainDb: [-9, -6], fadeOutMs: 50 }),
      each([knock('metal_door_knock_a_04', 8), knock('metal_door_knock_a_03', 8)], { atMs: 297, pitch: [-3, -1], gainDb: [-9, -6], fadeOutMs: 50 }),
      each([knock('metal_door_knock_a_01', 8), knock('metal_door_knock_a_02', 8)], { atMs: 611, pitch: [-3, -1], gainDb: [-7, -4], fadeOutMs: 50 }),
    ],
    // Three slow blows with the fist.
    [
      each([knock('metal_fist_knock_b_01', 9)], { pitch: [-0.5, 0.5], gainDb: [-3, -1], holdMs: 60, decayMs: 70, durationMs: 400, fadeOutMs: 140 }),
      each([knock('metal_door_knock_a_05', 7), knock('metal_door_knock_a_02', 8)], { atMs: 1, pitch: [-3, -1], gainDb: [-9, -6], fadeOutMs: 50 }),
      each([knock('metal_fist_knock_b_01', 9)], { atMs: 330, pitch: [-2, -1], gainDb: [-2, 0], holdMs: 60, decayMs: 70, durationMs: 400, fadeOutMs: 140 }),
      each([knock('metal_door_knock_a_01', 8), knock('metal_door_knock_a_03', 8)], { atMs: 331, pitch: [-2, 0], gainDb: [-9, -6], fadeOutMs: 50 }),
      each([knock('metal_fist_knock_b_01', 9)], { atMs: 680, pitch: [-1, 0], holdMs: 80, decayMs: 90, durationMs: 560, fadeOutMs: 220 }),
      each([knock('metal_door_knock_a_04', 8), knock('metal_door_knock_a_02', 8)], { atMs: 681, pitch: [-3, -1], gainDb: [-7, -4], fadeOutMs: 50 }),
    ],
  ] },

  'door-handle': { designs: [
    // A sprung lever pressed down with a clunk, the latch drawn, and let up again.
    [
      each([knob('door_handle_press_c_03', 19), knob('door_handle_press_c_01', 20), knob('door_handle_press_c_04', 58), knob('door_handle_press_c_02', 24), knob('door_handle_press_c_05', 110), knob('door_handle_press_c_06', 44)], { pitch: [-1, 0.5], durationMs: 1080, fadeOutMs: 260 }),
      each([key('deadbolt_clunk_b_01', 10), key('key_bolt_turn_a_02', 117), key('mortice_bolt_d_01', 84)], { atMs: 2, pitch: [-1, 1], gainDb: [-9, -6], durationMs: 200, fadeOutMs: 80 }),
    ],
    // A loose round knob twisted once and released.
    [
      [knob('door_knob_twist_b_01', 50, { durationMs: 500, fadeOutMs: 80, pitch: [-1, 0.5] })],
      each([knob('door_handle_return_a_01', 118), knob('door_handle_turn_a_01', 742)], { atMs: 385, pitch: [-1, 1], gainDb: [-7, -4], durationMs: 340, fadeOutMs: 160 }),
    ],
    // A light lever handle, all clicks and springs. Down, held, and back up.
    [
      [knob('door_handle_turn_a_01', 84, { durationMs: 1000, fadeOutMs: 200, pitch: [-1, 0.5] })],
      each([knob('door_knob_twist_b_01', 382, { durationMs: 170 }), key('deadbolt_clunk_b_01', 10, { durationMs: 200 }), key('key_bolt_turn_a_02', 117, { durationMs: 200 })], { atMs: 61, pitch: [-1, 1], gainDb: [-8, -5], fadeOutMs: 80 }),
      each([key('mortice_bolt_d_01', 84), key('deadbolt_clunk_b_02', 34)], { atMs: 666, pitch: [-1, 1], gainDb: [-9, -6], durationMs: 220, fadeOutMs: 100 }),
    ],
  ] },

  'portcullis-drop': { designs: [
    // The windlass is let go. The chain runs out, faster and faster, and the grille slams into its slot.
    [
      [chain('chain_pulley_clicks_a_02', 9, { durationMs: 620, fadeOutMs: 120, pitch: [-4, -3], gainDb: [-3, -1] })],
      [chain('chain_pulley_clicks_a_01', 0, { atMs: 470, durationMs: 560, fadeOutMs: 160, pitch: [-4, -3], gainDb: [-3, -1] })],
      each([gate('iron_gate_slam_a_02', 50), gate('iron_gate_slam_a_01', 357)], { atMs: 960, pitch: [-3, -2], durationMs: 1500, fadeOutMs: 600 }),
      each([bunker('bunker_gate_c_02', 14), bunker('bunker_gate_b_01', 14)], { atMs: 960, pitch: [-1, 0], gainDb: [-5, -3], holdMs: 260, decayMs: 260, durationMs: 1500, fadeOutMs: 500 }),
    ],
    // The pawl is knocked out and the grille drops down its grooves in one rattling run.
    [
      [gate('iron_gate_roll_and_slam_a_01', 528, { durationMs: 2900, fadeOutMs: 900, pitch: [-1, 0] })],
      each([gate('iron_gate_latch_c_01', 31), gate('iron_gate_latch_b_04', 94), gate('iron_gate_latch_c_02', 119)], { pitch: [-2, 0], gainDb: [-6, -4], durationMs: 240, fadeOutMs: 90 }),
      each([links('door_chain_rattle_b_04', 7), links('door_chain_rattle_b_03', 5), links('door_chain_rattle_b_02', 192)], { atMs: [40, 90], pitch: [-3, -2], gainDb: [-9, -7], durationMs: 800, fadeInMs: 20, fadeOutMs: 200 }),
      each([links('door_chain_rattle_b_03', 5), links('door_chain_rattle_b_04', 60)], { atMs: [680, 740], pitch: [-3, -1], gainDb: [-8, -6], durationMs: 760, fadeInMs: 40, fadeOutMs: 120 }),
      each([bunker('bunker_gate_c_05', 446), bunker('bunker_gate_c_04', 538)], { atMs: 1528, pitch: [-2, 0], gainDb: [-4, -2], durationMs: 1100, fadeOutMs: 500 }),
    ],
    // A heavier one: the pawl snaps out and it falls straight down.
    [
      each([gate('iron_gate_latch_c_02', 119), gate('iron_gate_latch_c_01', 31)], { gainDb: [-4, -2], pitch: [-3, -1], durationMs: 260, fadeOutMs: 100 }),
      [chain('chain_pulley_clicks_a_01', 0, { atMs: 60, durationMs: 580, fadeOutMs: 120, pitch: [-6, -5], gainDb: [-4, -2] })],
      each([links('door_chain_rattle_b_04', 7), links('door_chain_rattle_b_06', 178)], { atMs: [90, 130], pitch: [-4, -3], gainDb: [-8, -6], durationMs: 620, fadeInMs: 20, fadeOutMs: 140 }),
      each([gate('iron_gate_clang_b_02', 130), gate('iron_gate_clang_b_01', 80)], { atMs: 640, pitch: [-4, -3], durationMs: 1300, fadeOutMs: 700 }),
      each([bunker('bunker_gate_b_03', 19), bunker('bunker_gate_c_05', 446)], { atMs: 640, pitch: [-2, -1], gainDb: [-3, -1], durationMs: 1300, fadeOutMs: 600 }),
    ],
  ] },
  'portcullis-raise': { designs: [
    // Wound up notch by notch, the pawl clacking over its teeth.
    [
      [chain('chain_pulley_clicks_a_02', 9, { durationMs: 700, fadeOutMs: 60, pitch: [-2, -1] })],
      [chain('chain_pulley_clicks_a_02', 112, { atMs: 690, durationMs: 620, fadeInMs: 4, fadeOutMs: 60, pitch: [-2, -1] })],
      [chain('chain_pulley_clicks_a_02', 9, { atMs: 1310, durationMs: 720, fadeInMs: 4, fadeOutMs: 200, pitch: [-2, -1] })],
      [crank('old_crank_turn_a_02', 30, { durationMs: 1900, fadeOutMs: 250, highpassHz: 90, pitch: [-2, 0], gainDb: [-7, -5] }), crank('old_crank_turn_a_01', 45, { durationMs: 1900, fadeOutMs: 250, highpassHz: 90, pitch: [-2, 0], gainDb: [-7, -5] })],
      each([links('door_chain_rattle_b_04', 7), links('door_chain_rattle_b_03', 5)], { atMs: [180, 260], pitch: [-4, -2], gainDb: [-13, -10], durationMs: 800, fadeInMs: 60, fadeOutMs: 250 }),
    ],
    // The whole grille dragged up its grooves, iron on stone.
    [
      [gate('iron_gate_roll_and_slam_a_01', 40, { durationMs: 1430, fadeInMs: 30, fadeOutMs: 260, pitch: [-2, -1] })],
      [crank('old_crank_turn_a_03', 76, { durationMs: 1800, fadeOutMs: 260, highpassHz: 90, pitch: [-3, -1], gainDb: [-5, -3] })],
      [chain('chain_pulley_clicks_a_02', 9, { atMs: 40, durationMs: 740, fadeOutMs: 140, pitch: [-5, -4], gainDb: [-6, -4] })],
      [chain('chain_pulley_clicks_a_02', 112, { atMs: 780, durationMs: 640, fadeOutMs: 160, pitch: [-5, -4], gainDb: [-6, -4] })],
    ],
    // Chains hauled hand over hand.
    [
      each([links('door_chain_rattle_b_04', 7), links('door_chain_rattle_b_02', 192)], { pitch: [-3, -2], durationMs: 760, fadeOutMs: 160 }),
      each([links('door_chain_rattle_b_03', 5), links('door_chain_rattle_b_06', 178)], { atMs: [620, 660], pitch: [-3, -2], durationMs: 760, fadeInMs: 10, fadeOutMs: 160 }),
      each([links('door_chain_rattle_b_02', 192), links('door_chain_rattle_b_04', 60)], { atMs: [1260, 1300], pitch: [-3, -2], durationMs: 760, fadeInMs: 10, fadeOutMs: 260 }),
      [chain('chain_pulley_clicks_a_03', 5, { atMs: 60, durationMs: 1700, fadeOutMs: 250, pitch: [-4, -3], gainDb: [-7, -5] })],
    ],
  ] },

  'drawbridge-lower': { designs: [
    // Chains pay out link by link, the planks groan, and the bridge lands on the far bank.
    [
      each([wooden('farm_gate_creak_b_03', 40, { durationMs: 1650 }), wooden('farm_gate_creak_b_01', 14, { durationMs: 1100 })], { atMs: 260, pitch: [-4, -3], gainDb: [-9, -7], fadeInMs: 40, fadeOutMs: 250 }),
      [chain('chain_pulley_clicks_a_02', 9, { durationMs: 740, fadeOutMs: 140, pitch: [-5, -4], gainDb: [-4, -2] })],
      [chain('chain_pulley_clicks_a_02', 9, { atMs: 690, durationMs: 740, fadeOutMs: 140, pitch: [-4, -3], gainDb: [-4, -2] })],
      [chain('chain_pulley_clicks_a_01', 0, { atMs: 1330, durationMs: 600, fadeOutMs: 180, pitch: [-4, -3], gainDb: [-3, -1] })],
      timber(1880, [-7, -5]),
      each([trap('trapdoor_drop_a_01', 12), trap('loft_hatch_bang_b_01', 32, { highpassHz: 120 })], { atMs: 1880, pitch: [-4, -2], gainDb: 0, durationMs: 560, fadeOutMs: 200 }),
      each([split('planks_break_a_04', 9), split('planks_break_a_05', 121)], { atMs: 1881, gainDb: [-7, -5], pitch: [-1, 0], durationMs: 420, fadeOutMs: 220 }),
    ],
    // The brake is let off and it comes down in one run, chains racing, and hits the bank with a boom.
    [
      [chain('chain_pulley_clicks_a_01', 0, { durationMs: 560, fadeOutMs: 160, pitch: [-3, -2], gainDb: [-3, -1] })],
      [chain('chain_pulley_clicks_a_01', 80, { atMs: 400, durationMs: 520, fadeOutMs: 160, pitch: [-2, -1], gainDb: [-2, 0] })],
      each([links('door_chain_rattle_b_04', 7), links('door_chain_rattle_b_03', 5)], { atMs: [30, 80], pitch: [-3, -2], gainDb: [-9, -7], durationMs: 800, fadeInMs: 20, fadeOutMs: 160 }),
      timber(790, [-7, -5]),
      each([trap('loft_hatch_bang_b_01', 32, { highpassHz: 120 }), trap('loft_hatch_bang_b_04', 40, { highpassHz: 120 })], { atMs: 790, pitch: [-4, -2], gainDb: [-2, 0], durationMs: 640, fadeOutMs: 260 }),
      each([split('plank_break_a_01', 9), split('wood_panel_crack_c_01', 68), split('wood_panel_crack_c_04', 104)], { atMs: 791, pitch: [-1, 0], gainDb: [-8, -6], durationMs: 420, fadeOutMs: 200 }),
      each([links('door_chain_rattle_b_06', 178), links('door_chain_rattle_b_02', 192)], { atMs: [860, 910], pitch: [-3, -1], gainDb: [-10, -8], durationMs: 620, fadeOutMs: 260 }),
    ],
    // Let down slowly on one chain: a long groan, and the deck settles on the bank.
    [
      each([creak('old_door_creak_b_15', 3000, { durationMs: 1700 }), wooden('farm_gate_creak_b_03', 40, { durationMs: 1650 })], { pitch: [-3, -1], gainDb: [-3, -1], fadeInMs: 40, fadeOutMs: 300 }),
      each([links('door_chain_rattle_b_04', 7), links('door_chain_rattle_b_02', 192)], { atMs: [120, 180], pitch: [-4, -3], gainDb: [-6, -4], durationMs: 800, fadeInMs: 30, fadeOutMs: 200 }),
      each([links('door_chain_rattle_b_03', 5), links('door_chain_rattle_b_06', 178)], { atMs: [840, 900], pitch: [-4, -3], gainDb: [-6, -4], durationMs: 800, fadeInMs: 30, fadeOutMs: 200 }),
      timber(1700, [-8, -6]),
      each([trap('loft_hatch_bang_b_04', 40, { highpassHz: 140 }), trap('trapdoor_drop_a_01', 12, { highpassHz: 90 })], { atMs: 1700, pitch: [-3, -1], gainDb: [-3, -1], durationMs: 700, fadeOutMs: 320 }),
      each([split('planks_break_a_05', 121), split('wood_panel_crack_c_04', 104)], { atMs: 1700, pitch: [-1, 1], gainDb: [-2, 0], durationMs: 420, fadeOutMs: 220 }),
    ],
  ] },
  'drawbridge-raise': { designs: [
    // Hauled up. The windlass turns, the timbers groan under their own weight, and the deck knocks shut on the gatehouse.
    [
      each([crank('old_crank_turn_a_03', 76, { durationMs: 1420 }), crank('old_crank_turn_a_01', 46, { durationMs: 1300 })], { pitch: [-2, 0], highpassHz: 90, gainDb: [-3, -1], fadeOutMs: 240 }),
      [chain('chain_pulley_clicks_a_02', 9, { atMs: 60, durationMs: 700, fadeOutMs: 180, pitch: [-3, -2], gainDb: [-6, -4] })],
      [chain('chain_pulley_clicks_a_02', 112, { atMs: 800, durationMs: 620, fadeOutMs: 180, pitch: [-3, -2], gainDb: [-6, -4] })],
      each([creak('old_door_creak_b_15', 3000, { durationMs: 1300 }), wooden('farm_gate_creak_b_03', 40, { durationMs: 1300 })], { atMs: [180, 240], pitch: [-4, -3], gainDb: [-9, -7], fadeInMs: 40, fadeOutMs: 260 }),
      each([lib('cc0/tree-fall/log_drop_dirt_01.flac', 6), lib('cc0/tree-fall/log_drop_dirt_04.flac', 5)], { atMs: 1500, pitch: [-2, 0], gainDb: [-8, -6], durationMs: 560, fadeOutMs: 240 }),
      each([trap('loft_hatch_bang_b_01', 32, { highpassHz: 120 }), trap('trapdoor_drop_a_01', 12), trap('loft_hatch_bang_b_04', 40, { highpassHz: 120 })], { atMs: 1500, pitch: [-4, -2], gainDb: 0, durationMs: 560, fadeOutMs: 220 }),
      each([split('wood_panel_crack_c_07', 16), split('wood_panel_split_b_04', 20)], { atMs: 1500, pitch: [-2, 0], highpassHz: 200, gainDb: [-7, -5], durationMs: 240, fadeOutMs: 110 }),
    ],
    // Two men on the chains: hauled up link by link until it knocks home.
    [
      each([links('door_chain_rattle_b_04', 7), links('door_chain_rattle_b_02', 192)], { pitch: [-4, -3], durationMs: 760, fadeOutMs: 160 }),
      each([links('door_chain_rattle_b_03', 5), links('door_chain_rattle_b_06', 178)], { atMs: [700, 740], pitch: [-4, -3], durationMs: 760, fadeInMs: 10, fadeOutMs: 160 }),
      each([wooden('farm_gate_creak_b_01', 14, { durationMs: 1100 }), wooden('farm_gate_creak_b_03', 40, { durationMs: 1300 })], { atMs: [140, 200], pitch: [-5, -4], gainDb: [-4, -2], fadeInMs: 40, fadeOutMs: 250 }),
      each([lib('cc0/tree-fall/log_drop_dirt_04.flac', 5), lib('cc0/tree-fall/log_drop_dirt_01.flac', 6)], { atMs: 1420, pitch: [-1, 1], gainDb: [-3, -1], durationMs: 560, fadeOutMs: 260 }),
      each([split('wood_panel_crack_c_07', 16), split('wood_panel_split_b_04', 20)], { atMs: 1421, pitch: [-3, -1], highpassHz: 200, gainDb: [-6, -4], durationMs: 240, fadeOutMs: 110 }),
    ],
    // A light bridge cranked up quickly.
    [
      [chain('chain_pulley_clicks_a_02', 9, { durationMs: 740, fadeOutMs: 80, pitch: [-2, -1] })],
      [chain('chain_pulley_clicks_a_02', 112, { atMs: 720, durationMs: 640, fadeInMs: 4, fadeOutMs: 100, pitch: [-2, -1] })],
      each([creak('old_door_creak_b_15', 3100, { durationMs: 1200 })], { atMs: [60, 120], pitch: [-3, -2], gainDb: [-5, -3], fadeInMs: 40, fadeOutMs: 200 }),
      each([trap('loft_hatch_bang_b_01', 32, { highpassHz: 120 }), trap('loft_hatch_bang_b_04', 40, { highpassHz: 120 })], { atMs: 1330, pitch: [-3, -2], gainDb: 0, durationMs: 520, fadeOutMs: 240 }),
    ],
  ] },

  'trapdoor': { designs: [
    // The bolt slips and the flap drops, swinging into the frame below.
    [
      each([bolt('metal_bolt_slam_a_01', 72), bolt('deadbolt_throw_a_01', 146), key('deadbolt_clunk_b_02', 36)], { pitch: [-1, 0.5], gainDb: [-8, -5], durationMs: 180, fadeOutMs: 60 }),
      each([wooden('farm_gate_creak_b_02', 260)], { atMs: 60, pitch: [-2, 0], gainDb: [-12, -9], durationMs: 260, fadeInMs: 15, fadeOutMs: 70 }),
      [trap('trapdoor_drop_a_01', 12, { atMs: 290, pitch: [-1, 0.5], durationMs: 580, fadeOutMs: 180 })],
      each([kick('door_kick_foot_03', 12), kick('door_kick_foot_02', 12), pound('door_pound_a_05', 9)], { atMs: 291, pitch: [-1, 0.5], highpassHz: 150, gainDb: [-6, -4], holdMs: 90, decayMs: 80, durationMs: 420, fadeOutMs: 120 }),
      each([split('wood_panel_crack_c_07', 16), split('wood_panel_split_b_04', 20)], { atMs: 291, pitch: [-1, 0.5], highpassHz: 200, gainDb: [-6, -4], durationMs: 220, fadeOutMs: 100 }),
    ],
    // A loft hatch let go. Its iron latch snaps and the boards bang down against the stops.
    [
      each([cellar('cellar_door_latch_a_04', 52), cellar('cellar_door_latch_a_06', 57), cellar('cellar_door_latch_a_09', 52)], { pitch: [-1, 0.5], gainDb: [-7, -5], durationMs: 300, fadeOutMs: 140 }),
      [trap('loft_hatch_bang_b_01', 32, { atMs: 195, pitch: [-1, 0.5], durationMs: 540, fadeOutMs: 220 })],
      each([cellar('cellar_door_shut_a_01', 24, { durationMs: 230 }), cellar('cellar_door_shut_a_05', 84, { durationMs: 400 }), cellar('cellar_door_shut_a_08', 72, { durationMs: 400 })], { atMs: 196, pitch: [-1, 0.5], gainDb: [-3, -1], fadeOutMs: 160 }),
    ],
    // A thick cellar flap falling shut. The far edge lands first, then its latch jumps in the staple.
    [
      each([cellar('cellar_door_shut_a_07', 60, { highpassHz: 120 }), cellar('cellar_door_shut_a_01', 272)], { pitch: [-1, 0.5], durationMs: 600, fadeOutMs: 240 }),
      each([trap('loft_hatch_bang_b_04', 40), trap('loft_hatch_bang_b_03', 224)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-4, -2], durationMs: 420, fadeOutMs: 180 }),
      each([split('wood_panel_split_b_04', 20), split('wood_panel_crack_c_07', 16), lib('cc0/wood-strikes/rock_hit_wood_02.flac', 3)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-5, -3], durationMs: 200, fadeOutMs: 90 }),
      each([cellar('cellar_door_latch_a_03', 17), cellar('cellar_door_latch_a_05', 57), cellar('cellar_door_latch_a_08', 70)], { atMs: [150, 190], pitch: [-1, 0.5], gainDb: [-8, -6], durationMs: 240, fadeOutMs: 110 }),
    ],
  ] },

  'hatch-open': { designs: [
    // An iron hatch: catch knocked free, then the lid clanks back on its hinge.
    [
      [hatch('metal_hatch_open_a_01', 11, { durationMs: 1100, fadeOutMs: 420, pitch: [-1, 0.5] })],
      each([hatch('metal_hatch_latch_a_01', 11), metal('metal_door_latch_a_04', 10)], { atMs: 1, pitch: [-2, 0], gainDb: [-5, -3], durationMs: 180, fadeOutMs: 60 }),
    ],
    // A heavier lid jerked off its seat with a clang, swinging up on a dry hinge.
    [
      [hatch('metal_hatch_open_b_01', 66, { durationMs: 900, fadeOutMs: 380, pitch: [-1, 0.5] })],
      each([metal('metal_door_latch_a_01', 11), metal('metal_door_latch_a_02', 11), bolt('metal_bolt_slam_a_01', 72)], { atMs: 1, pitch: [-1.5, 0], gainDb: [-5, -3], durationMs: 360, fadeOutMs: 160 }),
      each([hatch('metal_hatch_move_b_01', 40), hatch('metal_hatch_move_a_01', 30)], { atMs: [260, 320], pitch: [-1, 0.5], gainDb: [-3, -1], durationMs: 720, fadeInMs: 40, fadeOutMs: 260 }),
      steel(1, [-8, -5]),
    ],
    // A rusted basement hatch. The catch pings, the lid clangs over, and its hinge grates to a stop.
    [
      [hatch('old_metal_hatch_clang_c_01', 26, { durationMs: 640, fadeOutMs: 240, pitch: [-0.5, 0.5] })],
      each([hatch('metal_hatch_latch_a_01', 11), metal('metal_door_latch_a_03', 12), metal('metal_door_latch_a_02', 11)], { atMs: 104, pitch: [-1, 0.5], gainDb: [-4, -2], durationMs: 420, fadeOutMs: 200 }),
      each([hatch('old_metal_hatch_move_c_02', 10, { durationMs: 900 }), hatch('old_metal_hatch_move_c_01', 830, { durationMs: 760 })], { atMs: [420, 480], pitch: [-1, 0.5], gainDb: [-6, -4], fadeInMs: 20, fadeOutMs: 260 }),
    ],
  ] },

  'safe-dial': { designs: [
    // The dial spun round and round in short turns, the wheels clicking inside.
    [
      each([dial('combination_dial_spin_a_04', 12, { durationMs: 2300 }), dial('combination_dial_spin_a_01', 22, { durationMs: 2300 }), dial('combination_dial_spin_a_03', 42, { durationMs: 2300 })], { pitch: [-2, -1], fadeOutMs: 160 }),
      each([dial('combination_lock_click_a_01', 15), dial('combination_lock_click_a_02', 24), dial('combination_lock_drop_a_01', 15)], { atMs: 2130, pitch: [-3, -1], gainDb: [-2, 0], durationMs: 230, fadeOutMs: 90 }),
      lockCase(2131, [-4, -2]),
    ],
    // A stiff dial turned steadily past its numbers. Heavy even clicks, then the gate drops.
    [
      [dial('dial_switch_turn_b_01', 53, { pitch: [-1, 0.5], highpassHz: 90, durationMs: 1540, fadeOutMs: 100 })],
      each([safe('small_safe_unlock_a_01', 14), key('mortice_bolt_d_01', 84)], { atMs: 1399, pitch: [-1.5, 0], gainDb: [-3, -1], durationMs: 300, fadeOutMs: 140 }),
    ],
    // Hunting for the last number. A notch, a pause, two more, and the wheel falls in.
    [
      each([dial('combination_dial_turn_a_03', 33, { durationMs: 1500 }), dial('combination_dial_turn_a_05', 285, { durationMs: 1400 }), dial('combination_dial_turn_a_02', 396, { durationMs: 1480 }), dial('combination_dial_turn_a_08', 138, { durationMs: 1400 })], { pitch: [-1.5, 0], fadeOutMs: 120 }),
      each([dial('dial_switch_turn_b_01', 1000, { durationMs: 110 }), dial('dial_switch_turn_b_01', 1450, { durationMs: 150 })], { atMs: 2, pitch: [-2, 0], gainDb: [-7, -5], fadeOutMs: 60 }),
      each([dial('combination_lock_drop_a_01', 15), dial('combination_lock_click_a_02', 24)], { atMs: [1420, 1480], pitch: [-2, 0], durationMs: 260, fadeOutMs: 110 }),
      lockCase(1450, [-4, -2]),
    ],
  ] },

  'elevator-move': { loopMs: 10000, designs: [
    // An old lift hauled up its shaft. The motor drones, the guide shoes tick past the brackets.
    [
      each([ride('elevator_ride_c_01', 100), ride('elevator_ride_c_01', 800)], { durationMs: 11400, fadeInMs: 10, fadeOutMs: 10, lowpassHz: 11000 }),
      each([ride('elevator_ride_d_01', 900), ride('elevator_ride_d_02', 2500)], { durationMs: 11400, fadeInMs: 10, fadeOutMs: 10, highpassHz: 40, gainDb: [-14, -11] }),
    ],
    // Inside a worn block-of-flats lift. The car sways and rattles softly between the rails.
    [
      each([ride('elevator_ride_d_01', 900), ride('elevator_ride_d_02', 2500), ride('elevator_ride_d_02', 1900)], { durationMs: 11400, fadeInMs: 10, fadeOutMs: 10, highpassHz: 40 }),
      [ride('elevator_ride_c_01', 100, { durationMs: 11400, fadeInMs: 10, fadeOutMs: 10, lowpassHz: 2500, gainDb: [-11, -9] })],
    ],
    // Riding down in a quiet modern car: motor hum, the rails murmuring past.
    [
      [ride('elevator_ride_a_01', 500, { durationMs: 11400, fadeInMs: 10, fadeOutMs: 10, highpassHz: 40 })],
      each([ride('elevator_ride_d_02', 2500), ride('elevator_ride_d_01', 900)], { durationMs: 11400, fadeInMs: 10, fadeOutMs: 10, highpassHz: 40, gainDb: [-14, -10] }),
    ],
  ] },

  'trap-snap': { designs: [
    // A sprung bar slapping onto its board.
    [
      each([snap('mousetrap_snap_c_02', 26), snap('mousetrap_snap_c_03', 23)], { pitch: [-1, 0.5], durationMs: 420, fadeOutMs: 180 }),
      each([snap('mousetrap_snap_a_01', 10), snap('wooden_trap_snap_d_01', 11, { gainDb: [-9, -7] })].map(take => ({ gainDb: [-5, -3], ...take })), { atMs: 1, pitch: [-1, 0.5], durationMs: 300, fadeOutMs: 120 }),
      each([lib('cc0/wood-strikes/axe_chop_wood_12.flac', 9), lib('cc0/wood-strikes/rock_hit_wood_02.flac', 3), lib('cc0/wood-strikes/rock_hit_wood_04.flac', 4)], { atMs: 2, pitch: [-1, 0.5], gainDb: [-3, -1] }),
    ],
    // Steel jaws clapping shut and ringing.
    [
      [snap('metal_trap_clang_b_01', 12, { pitch: [-0.5, 1], fadeOutMs: 160 })],
      each([lib('cc0/steel-strikes/steel_on_steel_01.flac', 5), lib('cc0/steel-strikes/steel_on_steel_04.flac', 5), lib('cc0/steel-strikes/metal_clang_02.flac', 5)], { atMs: 1, pitch: [-2, 0], gainDb: [-2, 0], durationMs: 260, fadeOutMs: 100 }),
    ],
    // A big wooden trap goes off and jumps, landing back on its board.
    [
      each([snap('mousetrap_snap_c_04', 24, { durationMs: 700 }), snap('mousetrap_snap_c_01', 25, { durationMs: 560 })], { pitch: [-1.5, 0], fadeOutMs: 220 }),
      [snap('wooden_trap_snap_d_01', 11, { atMs: 1, pitch: [-1, 0.5], highpassHz: 70, gainDb: [-8, -6], durationMs: 400, fadeOutMs: 180 })],
      each([lib('cc0/wood-floor-landings/loose_plank_jump_01.flac', 5), lib('cc0/wood-floor-landings/loose_plank_jump_b_02.flac', 3), lib('cc0/wood-floor-landings/plank_jump_02.flac', 7)], { atMs: [110, 140], pitch: [1, 3], gainDb: [-9, -7], durationMs: 260, fadeOutMs: 120 }),
    ],
  ] },

  'bolt-slide': { designs: [
    // A heavy steel bolt shot across into its keep.
    [
      [bolt('metal_bolt_slam_a_01', 41, { pitch: [-1, 0.5], durationMs: 560, fadeOutMs: 200 }), bolt('metal_bolt_slam_a_02', 34, { pitch: [0, 1.5], durationMs: 560, fadeOutMs: 200 }), bolt('metal_bolt_slam_a_03', 60, { pitch: [-0.5, 1], durationMs: 560, fadeOutMs: 200 })],
      each([metal('metal_door_latch_a_03', 11), metal('metal_door_latch_a_04', 10)], { atMs: 30, pitch: [-2, 0], gainDb: [-10, -7], durationMs: 180, fadeOutMs: 60 }),
    ],
    // A deadbolt on a wooden door, thrown over with a crack.
    [
      each([bolt('deadbolt_wood_door_c_06', 60), bolt('deadbolt_wood_door_c_05', 130), bolt('deadbolt_throw_a_01', 131)], { pitch: [-1, 0.5], durationMs: 320, fadeOutMs: 120 }),
      each([key('mortice_bolt_d_01', 84), key('deadbolt_clunk_b_02', 34), key('deadbolt_clunk_b_01', 10)], { atMs: 18, pitch: [-2, 0], gainDb: [-4, -2], durationMs: 240, fadeOutMs: 90 }),
    ],
    // A long wooden door bolt worked loose, dragged along its staples and dropped.
    [
      [bolt('wood_door_bolt_slide_b_02', 28, { highpassHz: 90, pitch: [-1, 0.5], durationMs: 1150, fadeOutMs: 200 })],
      each([bolt('deadbolt_wood_door_c_04', 14), bolt('deadbolt_wood_door_c_01', 26), bolt('deadbolt_wood_door_c_03', 12)], { atMs: 817, pitch: [-2, 0], gainDb: [-6, -4], durationMs: 260, fadeOutMs: 120 }),
    ],
  ] },

  'key-turn': { designs: [
    // A deadbolt. The key rides over the pins, then the bolt snaps across.
    [
      each([key('key_deadbolt_turn_b_01', 12, { durationMs: 480 }), key('key_deadbolt_turn_b_02', 64, { durationMs: 480 })], { pitch: [-0.5, 0.5], highpassHz: 90, fadeOutMs: 200 }),
      each([key('key_wiggle_b_01', 118, { durationMs: 90 }), key('key_wiggle_b_02', 320, { durationMs: 80 }), key('key_in_lock_a_05', 27, { durationMs: 90 })], { pitch: [-1, 1], gainDb: [-14, -11], highpassHz: 300, fadeOutMs: 40 }),
      lockCase(118, [-3, -1]),
    ],
    // A big old lock and a ring of keys. Jangle, grind, and the bolt drops.
    [
      [key('old_keys_unlock_c_01', 26, { durationMs: 1020, fadeOutMs: 200, pitch: [-1, 0.5], gainDb: [-7, -5] })],
      each([key('mortice_bolt_d_01', 86), key('deadbolt_clunk_b_02', 36), key('deadbolt_clunk_b_01', 12)], { atMs: 632, pitch: [-2, 0], durationMs: 300, fadeOutMs: 120 }),
    ],
    // An inside door. The key takes up its slack and the lock clicks over.
    [
      each([key('key_in_lock_a_01', 5), key('key_in_lock_a_04', 56), key('key_in_lock_a_05', 27), key('key_in_lock_a_06', 23)], { pitch: [-1, 1], gainDb: [-10, -7], highpassHz: 150, durationMs: 330, fadeOutMs: 110 }),
      each([key('key_bolt_turn_a_03', 29), key('key_bolt_turn_a_04', 31), key('key_bolt_turn_a_05', 25), key('key_bolt_turn_a_01', 9)], { atMs: 200, pitch: [-0.5, 0.5], highpassHz: 90, durationMs: 380, fadeInMs: 20, fadeOutMs: 160 }),
      lockCase(249, [-3, -1]),
    ],
  ] },

  'padlock-open': { designs: [
    // Key round, then the shackle jumps.
    [
      [padlock('padlock_key_turn_a_01', 40, { durationMs: 260, fadeOutMs: 90, pitch: [-1, 0.5], gainDb: [-7, -4] })],
      [padlock('padlock_shackle_open_a_01', 5, { atMs: 190, pitch: [-1, 0.5], fadeOutMs: 60 })],
      lockCase(191, [-8, -5]),
    ],
    // A stiff brass lock springing open.
    [
      [padlock('padlock_snap_open_b_01', 112, { highpassHz: 150, pitch: [-1, 0.5], fadeOutMs: 60 })],
      lockCase(3, [-6, -3]),
      each([padlock('padlock_shackle_open_a_01', 5, { pitch: [-4, -2] }), padlock('padlock_key_turn_a_01', 494, { pitch: [-3, -1], durationMs: 110 })], { atMs: 3, gainDb: [-9, -6], fadeOutMs: 50 }),
    ],
    // A heavy lock let go at once, the shackle knocking back against its body.
    [
      [padlock('padlock_snap_open_c_01', 103, { highpassHz: 150, pitch: [-1, 0.5], fadeOutMs: 60 })],
      lockCase(1, [-6, -3]),
      each([padlock('padlock_shackle_close_a_01', 215), padlock('padlock_key_turn_a_01', 448, { durationMs: 45 })], { atMs: [95, 135], pitch: [-1, 1], gainDb: [-10, -7], highpassHz: 300, durationMs: 70, fadeOutMs: 35 }),
    ],
  ] },

  'padlock-close': { designs: [
    // The shackle pressed home. Two clicks, steel on steel.
    [
      [padlock('padlock_shackle_close_a_01', 20, { pitch: [-1, 0.5], fadeOutMs: 40 })],
      lockCase(42, [-7, -4]),
    ],
    // One hard snap that rings in the shackle.
    [
      [padlock('padlock_snap_close_b_01', 275, { highpassHz: 150, pitch: [-1, 0.5], fadeOutMs: 70 })],
      lockCase(2, [-5, -2]),
      each([padlock('padlock_shackle_close_a_01', 60, { durationMs: 90 }), padlock('padlock_key_turn_a_01', 494, { durationMs: 100 })], { atMs: 1, pitch: [-4, -2], gainDb: [-9, -6], fadeOutMs: 50 }),
    ],
    // The shackle scrapes round into its hole, waits, and bites.
    [
      each([padlock('padlock_shackle_close_d_01', 25, { durationMs: 75 }), padlock('padlock_shackle_close_e_01', 18, { durationMs: 90 })], { pitch: [-1, 0.5], highpassHz: 120, gainDb: [-9, -7], fadeOutMs: 30 }),
      each([padlock('padlock_shackle_close_d_01', 144, { durationMs: 170 }), padlock('padlock_shackle_close_e_01', 298, { durationMs: 180 })], { atMs: 62, pitch: [-1, 0.5], highpassHz: 120, fadeOutMs: 90 }),
      lockCase(81, [-4, -2]),
    ],
  ] },

  'window-open': { designs: [
    // A sash window thrown up. The catch, a squeaking run, the frame shaking.
    [
      [sash('sash_window_open_a_01', 94, { durationMs: 1400, fadeOutMs: 300, pitch: [-0.5, 0.5] })],
      each([sash('sash_window_open_a_02', 100, { durationMs: 700 }), sash('sash_window_jerk_a_01', 905, { durationMs: 850 })], { atMs: [380, 480], gainDb: [-2, 0], pitch: [-1, 0.5], fadeInMs: 20, fadeOutMs: 180 }),
    ],
    // A roof window. The handle lets go with a clunk and the frame swings on its springs.
    [
      [sash('roof_window_open_b_01', 795, { durationMs: 620, fadeOutMs: 260, pitch: [-1, 0.5] })],
      [sash('roof_window_open_b_01', 1900, { atMs: [230, 290], durationMs: 1350, fadeInMs: 60, fadeOutMs: 420, pitch: [-1, 0.5], gainDb: [-6, -4] })],
      each([sash('roof_window_close_b_01', 2675, { durationMs: 220 }), knob('door_handle_press_c_03', 19, { durationMs: 260 }), knob('door_handle_press_c_06', 44, { durationMs: 260 })], { atMs: 26, pitch: [-1, 0.5], gainDb: [-9, -6], fadeOutMs: 80 }),
    ],
    // An old sash that sticks. The catch snaps back and it comes up in short jerks.
    [
      each([sash('sash_window_jerk_a_01', 80, { durationMs: 1500 }), sash('sash_window_jerk_a_01', 905, { durationMs: 1450 })], { pitch: [-0.5, 0.5], highpassHz: 90, gainDb: [-6, -4], fadeOutMs: 260 }),
      each([knob('door_handle_press_c_01', 21, { durationMs: 260 }), knob('door_handle_press_c_03', 19, { durationMs: 260 }), knob('door_handle_press_c_06', 44, { durationMs: 260 })], { atMs: 2, pitch: [-1, 1], fadeOutMs: 100 }),
    ],
  ] },

  'window-close': { designs: [
    // A sash window runs down and thumps on its sill.
    [
      [sash('sash_window_close_a_01', 575, { highpassHz: 130, durationMs: 780, fadeOutMs: 260, pitch: [-1, 0.5] })],
      leaf(208, [-16, -13]),
      each([split('wood_panel_split_b_04', 22), split('wood_panel_crack_c_07', 17), sash('window_shut_c_01', 18, { highpassHz: 240 })], { atMs: 208, pitch: [-1, 1], gainDb: [-3, -1], durationMs: 200, fadeOutMs: 90 }),
    ],
    // Pushed to with the flat of a hand. A short slide and a solid thud, the pane ticking after.
    [
      [sash('window_shut_c_01', 18, { durationMs: 460, fadeOutMs: 200, pitch: [-1, 0.5] })],
      each([sash('sash_window_close_a_01', 785, { durationMs: 460 }), sash('roof_window_close_b_01', 1645, { durationMs: 420 })], { atMs: 112, pitch: [-1, 0.5], gainDb: [-5, -3], fadeOutMs: 200 }),
      each([knob('door_handle_press_c_03', 19), knob('door_handle_press_c_01', 21), knob('door_handle_press_c_06', 44)], { atMs: [360, 420], pitch: [-1, 1], gainDb: [-8, -6], durationMs: 260, fadeOutMs: 120 }),
    ],
    // A roof window pulled down onto its frame, then the handle turned.
    [
      [sash('roof_window_close_b_01', 1560, { highpassHz: 110, durationMs: 1450, fadeOutMs: 240, pitch: [-1, 0.5] })],
      [sash('window_shut_c_01', 18, { atMs: 88, highpassHz: 220, gainDb: [-5, -3], pitch: [-2, 0], durationMs: 300, fadeOutMs: 150 })],
      leaf(90, [-15, -12]),
    ],
  ] },

  'shutter-close': { designs: [
    // A pair of window shutters swung shut, one leaf after the other, and the bar dropped.
    [
      [shutter('window_shutter_close_c_01', 563, { durationMs: 1150, fadeOutMs: 320, pitch: [-1, 0.5] }), shutter('window_shutter_close_c_01', 72, { durationMs: 900, fadeOutMs: 260, pitch: [-1, 0.5] })],
      leaf(4, [-10, -7]),
      each([shutter('window_shutter_close_c_05', 195), shutter('window_shutter_close_c_03', 40), shutter('window_shutter_close_c_04', 38)], { atMs: 2, gainDb: [-5, -3], pitch: [-1, 1], durationMs: 420, fadeOutMs: 220 }),
    ],
    // One stiff leaf pushed home. It knocks its frame, bounces, and the hook falls in.
    [
      [shutter('window_shutter_close_c_02', 806, { durationMs: 520, fadeOutMs: 240, pitch: [-1, 0.5] })],
      each([shutter('window_shutter_close_c_05', 195, { durationMs: 700 }), shutter('window_shutter_close_c_04', 38, { durationMs: 760 })], { atMs: 36, gainDb: [-3, -1], pitch: [-1, 0.5], fadeOutMs: 260 }),
      each([sash('window_shut_c_01', 110), lib('cc0/wood-strikes/rock_hit_wood_02.flac', 3)], { atMs: 42, gainDb: [-7, -5], pitch: [-1, 1], durationMs: 240, fadeOutMs: 110 }),
    ],
    // A roller shutter let down on its strap, slats chattering, and dropped onto the sill.
    [
      each([shutter('roller_shutter_lower_a_03', 350, { durationMs: 1100 }), shutter('roller_shutter_lower_a_01', 1250, { durationMs: 1200 }), shutter('roller_shutter_lower_a_01', 405, { durationMs: 1200 })], { pitch: [-0.5, 0.5], gainDb: [-7, -5], fadeOutMs: 220 }),
      [shutter('roller_shutter_slap_a_01', 160, { atMs: [780, 880], durationMs: 330, fadeOutMs: 140, pitch: [-1, 0.5] })],
    ],
  ] },

  'blinds-open': { designs: [
    // Drawn up on the cord, slats stacking one after another.
    [
      each([slats('blinds_raise_a_01', 128, { durationMs: 900 }), slats('blinds_raise_a_02', 123, { durationMs: 850 })], { pitch: [-1, 0.5], fadeOutMs: 160 }),
      each([slats('blinds_flutter_c_05', 32), slats('blinds_flutter_c_03', 90), slats('venetian_blinds_pull_b_02', 72)], { atMs: [720, 800], pitch: [-1, 1], gainDb: [-3, -1], durationMs: 460, fadeOutMs: 220 }),
    ],
    // Yanked up in one pull. Loose slats clatter together and bunch at the top.
    [
      [slats('blinds_raise_d_01', 20, { durationMs: 1200, fadeOutMs: 320, pitch: [-0.5, 0.5] })],
      each([slats('blinds_lower_a_01', 580, { durationMs: 580 }), slats('blinds_lower_a_02', 510, { durationMs: 660 })], { atMs: [440, 520], pitch: [-1, 1], gainDb: [-5, -3], fadeInMs: 20, fadeOutMs: 160 }),
    ],
    // A long, light pull, the slats folding up quicker and quicker.
    [
      [slats('blinds_raise_a_03', 200, { durationMs: 900, pitch: [0.5, 1.5], fadeOutMs: 160 })],
      each([slats('blinds_flutter_c_06', 30), slats('blinds_flutter_c_04', 30)], { atMs: [760, 820], pitch: [0, 2], gainDb: [-3, -1], durationMs: 420, fadeOutMs: 200 }),
    ],
  ] },
  'blinds-close': { designs: [
    // Metal slats pulled down fast in one rattling drop.
    [
      each([slats('venetian_blinds_pull_b_01', 40), slats('venetian_blinds_pull_b_02', 72), slats('venetian_blinds_pull_b_03', 108), slats('venetian_blinds_pull_b_04', 48)], { pitch: [-1, 0.5], durationMs: 560, fadeOutMs: 200 }),
      each([slats('blinds_flutter_c_03', 90), slats('blinds_flutter_c_04', 30), slats('blinds_flutter_c_05', 32), slats('blinds_flutter_c_06', 30)], { atMs: [200, 280], pitch: [-1, 1], gainDb: [-3, -1], durationMs: 420, fadeOutMs: 200 }),
    ],
    // Let down slat by slat on its bead chain, the last one clapping onto the sill.
    [
      each([slats('blinds_ratchet_e_02', 230, { durationMs: 740 }), slats('blinds_ratchet_e_05', 170, { durationMs: 600 }), slats('blinds_ratchet_e_03', 108, { durationMs: 740 }), slats('blinds_ratchet_e_01', 520, { durationMs: 740 })], { pitch: [-1, 1], fadeOutMs: 160 }),
      each([slats('blinds_flutter_c_01', 1074, { durationMs: 860 }), slats('blinds_flutter_c_02', 1283, { durationMs: 680 })], { atMs: 2, pitch: [-1, 0.5], gainDb: [-5, -3], fadeOutMs: 160 }),
      each([slats('blinds_flutter_c_01', 1996, { durationMs: 560 }), slats('blinds_flutter_c_04', 30, { durationMs: 380 }), slats('blinds_flutter_c_06', 28, { durationMs: 340 })], { atMs: [640, 720], pitch: [-1, 1], gainDb: [-1, 1], fadeOutMs: 200 }),
    ],
    // Lowered on the cord, the slats fanning out one by one.
    [
      each([slats('blinds_lower_a_01', 200, { durationMs: 1000 }), slats('blinds_lower_a_02', 150, { durationMs: 1050 })], { pitch: [-0.5, 0.5], fadeInMs: 6, fadeOutMs: 180 }),
      each([slats('venetian_blinds_pull_b_04', 48), slats('venetian_blinds_pull_b_02', 72)], { atMs: [880, 940], pitch: [-2, 0], gainDb: [-5, -3], durationMs: 420, fadeOutMs: 200 }),
    ],
  ] },

  'chain-lock': { designs: [
    // The chain's button found, slid along its track, and dropped at the end.
    [
      [links('chain_lock_slide_a_01', 5, { durationMs: 1060, fadeOutMs: 160, pitch: [-1, 0.5] })],
      each([links('chain_lock_drop_a_01', 172), links('chain_lock_drop_a_01', 127)], { atMs: 766, pitch: [-1, 1], gainDb: [-3, -1], durationMs: 300, fadeOutMs: 120 }),
    ],
    // The chain swings loose and rattles down the door.
    [
      each([links('door_chain_rattle_b_04', 7, { durationMs: 850 }), links('door_chain_rattle_b_03', 5, { durationMs: 740 }), links('door_chain_rattle_b_02', 192, { durationMs: 580 }), links('door_chain_rattle_b_06', 178, { durationMs: 520 })], { highpassHz: 120, pitch: [-1, 0.5], fadeOutMs: 200 }),
      each([links('chain_lock_slide_a_03', 54, { durationMs: 140 }), links('chain_lock_slide_a_03', 354, { durationMs: 200 })], { pitch: [-1, 1], gainDb: [-7, -4], fadeOutMs: 80 }),
    ],
    // Slid home in one quick stroke.
    [
      [links('chain_lock_slide_a_02', 150, { durationMs: 480, fadeOutMs: 100, pitch: [-1, 0.5] })],
      each([links('chain_lock_drop_a_01', 161), links('chain_lock_slide_a_01', 766, { durationMs: 160 })], { atMs: 270, pitch: [-1, 1], gainDb: [-2, 0], durationMs: 330, fadeOutMs: 130 }),
    ],
  ] },

  'lockpick': { designs: [
    // One pin at a time. A probe, a pause, a pin sets with a sharp click.
    [
      each([pick('lock_picking_a_01', 14, { durationMs: 1900 }), pick('lock_picking_a_02', 5, { durationMs: 1950 }), pick('lock_picking_a_03', 14, { durationMs: 1700 })], { highpassHz: 160, pitch: [-0.5, 0.5], fadeOutMs: 90 }),
      [fingers],
    ],
    // Raking. The pick sawn in and out over the pins.
    [
      each([pick('lock_raking_c_01', 20, { durationMs: 1000 }), pick('lock_raking_c_02', 5, { durationMs: 1290 }), pick('lock_raking_c_04', 260, { durationMs: 1250 }), pick('lock_raking_c_03', 53, { durationMs: 1150 })], { highpassHz: 160, pitch: [-0.5, 0.5], fadeOutMs: 100 }),
      each([padlock('padlock_snap_open_b_01', 7, { durationMs: 80 }), key('key_in_lock_a_05', 27, { durationMs: 80 })], { atMs: 2, pitch: [-2, 0], gainDb: [-8, -5], highpassHz: 160, fadeOutMs: 40 }),
    ],
    // A bigger, looser lock. Soft taps and scrapes.
    [
      each([pick('lock_picking_b_01', 85, { durationMs: 1450 }), pick('lock_picking_b_03', 30, { durationMs: 1350 }), pick('lock_picking_b_02', 284, { durationMs: 1180 })], { highpassHz: 160, pitch: [-1, 0], fadeOutMs: 120 }),
      [fingers],
    ],
  ] },

  'handcuffs-lock': { designs: [
    // The arm swings round through its ratchet and bites.
    [
      each([cuff('handcuff_ratchet_c_02', 60, { durationMs: 1130 }), cuff('handcuff_ratchet_c_01', 14, { durationMs: 960 })], { pitch: [-0.5, 0.5], highpassHz: 160, fadeOutMs: 80 }),
      each([cuff('handcuff_snap_c_01', 12), cuff('handcuff_handling_d_03', 24), cuff('handcuff_snap_c_02', 19)], { atMs: 1, pitch: [-1.5, 0], gainDb: [-3, -1], highpassHz: 160, durationMs: 180, fadeOutMs: 80 }),
      each([cuff('handcuff_chain_rattle_c_01', 100), cuff('handcuff_chain_rattle_c_02', 4)], { atMs: [40, 120], pitch: [-1, 1], gainDb: [-14, -11], highpassHz: 300, durationMs: 620, fadeOutMs: 160 }),
    ],
    // Slapped on in one go, then a notch tighter.
    [
      [cuff('handcuff_ratchet_a_01', 13, { pitch: [-0.5, 0.5], fadeOutMs: 80 })],
      each([cuff('handcuff_snap_c_01', 12), cuff('handcuff_snap_c_02', 19), cuff('handcuff_snap_c_04', 18)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-7, -4], highpassHz: 160, durationMs: 140, fadeOutMs: 50 }),
    ],
    // A fast close, then two slow clicks to tighten.
    [
      [cuff('handcuff_ratchet_b_02', 0, { pitch: [-0.5, 0.5], fadeOutMs: 60 })],
      [cuff('handcuff_ratchet_b_01', 148, { atMs: [215, 260], pitch: [-0.5, 0.5], gainDb: [-3, -1], durationMs: 130, fadeOutMs: 50 })],
      each([cuff('handcuff_chain_rattle_c_03', 360), cuff('handcuff_chain_rattle_c_02', 330)], { atMs: [60, 120], pitch: [-1, 1], gainDb: [-14, -11], highpassHz: 300, durationMs: 420, fadeInMs: 10, fadeOutMs: 160 }),
    ],
  ] },

  'button-heavy': { designs: [
    // A big spring-loaded push button driven home, and its spring letting it back out.
    [
      [press('selector_push_button_b_02', 53, { highpassHz: 90, pitch: [-1, 0.5], durationMs: 240, fadeOutMs: 110 })],
      each([press('elevator_button_press_c_02', 18), press('elevator_button_press_c_03', 18), press('elevator_button_press_c_06', 66)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-7, -5], durationMs: 380, fadeOutMs: 160 }),
      each([press('elevator_button_press_c_04', 341), press('elevator_button_press_c_03', 517), press('elevator_button_press_c_06', 508)], { atMs: [250, 300], pitch: [-1, 0.5], gainDb: [-7, -5], durationMs: 300, fadeOutMs: 160 }),
    ],
    // A machine switch. The contacts slam over and the spring sings inside the box.
    [
      [press('industrial_switch_spring_b_01', 5, { pitch: [-1, 0.5], durationMs: 420, holdMs: 120, decayMs: 120, fadeOutMs: 140 })],
      each([lib('cc0/heavy-switches/metal_wall_switch_04.flac', 6), lib('cc0/heavy-switches/metal_wall_switch_07.flac', 6)], { atMs: 1, pitch: [-3, -1], gainDb: [-5, -3], durationMs: 260, fadeOutMs: 100 }),
      each([press('elevator_button_press_c_06', 508), press('elevator_button_press_c_02', 505)], { atMs: [270, 320], pitch: [-1, 0.5], gainDb: [-9, -7], durationMs: 300, fadeOutMs: 160 }),
    ],
    // A chunky panel button. Down, held, and up again.
    [
      [press('plastic_button_press_a_01', 37, { pitch: [-1, 0.5], durationMs: 180, fadeOutMs: 90 })],
      each([press('elevator_button_press_c_01', 38), press('elevator_button_press_c_05', 38), press('elevator_button_press_c_07', 37)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-4, -2], durationMs: 440, fadeOutMs: 160 }),
      [press('plastic_button_press_a_01', 648, { atMs: [330, 390], pitch: [-1, 0.5], gainDb: [-6, -4], durationMs: 150, fadeOutMs: 80 })],
      each([press('elevator_button_press_c_05', 232), press('elevator_button_press_c_03', 517)], { atMs: [331, 391], pitch: [-1, 0.5], gainDb: [-9, -7], durationMs: 240, fadeOutMs: 120 }),
    ],
  ] },

  'breaker-switch': { designs: [
    // One hard flick, the toggle slapping over in its steel box.
    [
      [breaker('fuse_switch_flick_a_01', 72, { pitch: [-1, 0.5], durationMs: 420, fadeOutMs: 200 })],
      each([lib('cc0/heavy-switches/circuit_breaker_throw_01.flac', 6), lib('cc0/heavy-switches/metal_wall_switch_08.flac', 6), lib('cc0/heavy-switches/metal_wall_switch_05.flac', 6)], { atMs: 14, pitch: [-2, -0.5], gainDb: [-3, -1], fadeOutMs: 120 }),
      each([breaker('main_breaker_throw_b_01', 18), breaker('main_breaker_throw_b_02', 24)], { atMs: 14, pitch: [-1, 0], gainDb: [-3, -1], lowpassHz: 4000, durationMs: 320, fadeOutMs: 160 }),
    ],
    // A main breaker as big as a drawer, slamming in with a boom through the switch room.
    [
      [breaker('main_breaker_throw_b_01', 18, { pitch: [-0.5, 0.5], durationMs: 640, fadeOutMs: 340 })],
      each([lib('cc0/heavy-switches/metal_wall_switch_04.flac', 6), lib('cc0/heavy-switches/metal_wall_switch_07.flac', 6), bolt('metal_bolt_slam_a_03', 62, { durationMs: 420, fadeOutMs: 200 })], { atMs: 1, pitch: [-1.5, 0], gainDb: [2, 4] }),
    ],
    // Thrown off. The contacts part with a crack and the box rattles.
    [
      [breaker('main_breaker_throw_b_02', 24, { pitch: [-0.5, 0.5], durationMs: 560, fadeOutMs: 300, gainDb: [-3, -1] })],
      each([lib('cc0/heavy-switches/circuit_breaker_throw_01.flac', 6), lib('cc0/heavy-switches/metal_wall_switch_02.flac', 6)], { atMs: 1, pitch: [-1, 0.5], gainDb: [-1, 0], fadeOutMs: 160 }),
      each([press('industrial_switch_spring_b_01', 5), breaker('fuse_switch_flick_a_01', 84)], { atMs: 3, pitch: [-1, 0.5], gainDb: [-7, -5], durationMs: 260, fadeOutMs: 140 }),
    ],
  ] },

  'pressure-plate': { designs: [
    // The slab takes a foot, grinds down into the floor and knocks on the bottom. Something clicks below.
    [
      [plate('granite_block_grind_a_01', 134, { pitch: [-1, 0.5], gainDb: [-5, -3], durationMs: 420, fadeOutMs: 200 })],
      each([lib('cc0/stone/stone_sphere_hit_01.flac', 2), lib('cc0/stone/stone_sphere_hit_03.flac', 2), lib('cc0/stone/stone_sphere_hit_05.flac', 2)], { atMs: [215, 245], pitch: [-6, -4], gainDb: [-3, -1], durationMs: 260, fadeOutMs: 120 }),
      each([bolt('metal_bolt_slam_a_02', 44), bolt('metal_bolt_slam_a_03', 62), bolt('metal_bolt_slam_a_01', 70)], { atMs: [330, 370], pitch: [-3, -1], gainDb: [-11, -8], lowpassHz: 2600, durationMs: 360, fadeOutMs: 160 }),
    ],
    // An old altar stone. It drops a hair, rasps down its shaft and lands hard on the works below.
    [
      each([plate('rock_grind_c_05', 24, { durationMs: 420 }), plate('rock_grind_c_07', 24, { durationMs: 420 }), plate('rock_grind_c_09', 24, { durationMs: 420 })], { pitch: [-2, -0.5], fadeOutMs: 60, gainDb: [-3, -1] }),
      each([plate('rock_grind_c_01', 160), plate('rock_grind_c_04', 700), plate('rock_grind_c_02', 500)], { atMs: 20, pitch: [-2, 0], gainDb: [-4, -2], durationMs: 370, fadeInMs: 20, fadeOutMs: 30 }),
      each([plate('stone_knock_c_02', 26), plate('stone_knock_c_05', 24), plate('stone_knock_c_04', 24)], { atMs: 372, pitch: [-4, -2], durationMs: 420, fadeOutMs: 200 }),
      each([lib('cc0/stone/stone_sphere_hit_01.flac', 2), lib('cc0/stone/stone_sphere_hit_05.flac', 2)], { atMs: 373, pitch: [-6, -4], gainDb: [-4, -2], durationMs: 260, fadeOutMs: 120 }),
      each([bolt('metal_bolt_slam_a_01', 70), bolt('metal_bolt_slam_a_03', 62)], { atMs: [480, 520], pitch: [-3, -1], gainDb: [-11, -8], lowpassHz: 2600, durationMs: 360, fadeOutMs: 160 }),
    ],
    // A dry floor tile scraping its edges on the way down, then a stop.
    [
      [plate('stone_plate_scrape_b_01', 430, { pitch: [-1, 0.5], highpassHz: 120, durationMs: 370, fadeInMs: 8, fadeOutMs: 20, gainDb: [-2, 0] })],
      each([lib('cc0/stone/stone_sphere_hit_02.flac', 2), lib('cc0/stone/stone_sphere_hit_04.flac', 2), lib('cc0/stone/stone_sphere_hit_06.flac', 2)], { atMs: 325, pitch: [-5, -3], durationMs: 260, fadeOutMs: 120 }),
      each([lib('cc0/stone/rock_throw_on_rock_pile_03.flac', 4), lib('cc0/stone/rock_throw_on_rock_pile_07.flac', 4)], { atMs: 326, pitch: [-3, -1], gainDb: [-2, 0], durationMs: 240, fadeOutMs: 100 }),
      each([bolt('deadbolt_wood_door_c_05', 146), bolt('deadbolt_wood_door_c_06', 74)], { atMs: [440, 480], pitch: [-3, -1], gainDb: [-11, -8], lowpassHz: 3000, durationMs: 240, fadeOutMs: 100 }),
    ],
  ] },

  'safe-open': { designs: [
    // The handle comes over, the bolts clunk back twice, and the thick door swings.
    [
      [safe('small_vault_open_b_01', 752, { pitch: [-1, 0.5], durationMs: 800, fadeOutMs: 320 })],
      each([bunker('bunker_door_lock_a_05', 108), bunker('bunker_door_lock_a_01', 14)], { atMs: 214, pitch: [-1, 0.5], gainDb: [-9, -7], durationMs: 700, fadeOutMs: 350 }),
      each([metal('creaky_metal_door_open_a_03', 1170, { durationMs: 640 }), metal('creaky_metal_door_open_a_02', 990, { durationMs: 850 })], { atMs: [420, 480], pitch: [-1.5, 0], gainDb: [-20, -17], lowpassHz: 4000, fadeInMs: 40, fadeOutMs: 250 }),
      steel(215, [-9, -6]),
    ],
    // A small old vault. Its handle grates round, then the bolts slam clear.
    [
      [safe('small_vault_open_c_01', 26, { pitch: [-1, 0.5], durationMs: 1150, fadeOutMs: 420 })],
      each([metal('metal_door_latch_a_01', 11), metal('metal_door_latch_a_03', 12), bolt('metal_bolt_slam_a_02', 46)], { atMs: 336, pitch: [-1, 0.5], gainDb: [-5, -3], durationMs: 420, fadeOutMs: 180 }),
      steel(337, [-6, -4]),
    ],
    // A wall safe. The lock snaps back and the door bumps open on its stop.
    [
      [safe('small_safe_unlock_a_01', 14, { pitch: [-1, 0.5], durationMs: 300, fadeOutMs: 160 })],
      each([bolt('metal_bolt_slam_a_01', 70), bolt('metal_bolt_slam_a_03', 62)], { atMs: 2, pitch: [-1.5, 0], gainDb: [-5, -3], durationMs: 420, fadeOutMs: 200 }),
      [safe('small_safe_door_a_01', 360, { atMs: [300, 340], pitch: [-1, 0.5], gainDb: [-2, 0], durationMs: 640, fadeOutMs: 240 })],
      each([metal('metal_door_latch_a_04', 10), hatch('metal_hatch_latch_a_01', 11)], { atMs: [500, 540], pitch: [-1, 0.5], gainDb: [-6, -4], durationMs: 420, fadeOutMs: 200 }),
    ],
  ] },

  'door-locked': { designs: [
    // A locked door tried three times. The knob turns, the leaf knocks on its bolt, and nothing gives.
    [
      [knob('locked_knob_rattle_c_01', 26, { pitch: [-1, 0.5], highpassHz: 70, durationMs: 1080, fadeOutMs: 200 })],
      each([bolt('deadbolt_wood_door_c_03', 12), bolt('deadbolt_wood_door_c_04', 14)], { atMs: 2, pitch: [-2, 0], gainDb: [-8, -6], durationMs: 200, fadeOutMs: 80 }),
      each([bolt('deadbolt_wood_door_c_01', 26), bolt('deadbolt_wood_door_c_06', 74)], { atMs: 432, pitch: [-2, 0], gainDb: [-5, -3], durationMs: 240, fadeOutMs: 100 }),
      each([bolt('deadbolt_wood_door_c_02', 36), bolt('deadbolt_wood_door_c_05', 146)], { atMs: 808, pitch: [-2, 0], gainDb: [-7, -5], durationMs: 220, fadeOutMs: 90 }),
      leaf(433, [-9, -7]),
    ],
    // The knob is rattled and the door jolts against its bolt, twice.
    [
      [knob('locked_knob_rattle_b_01', 14, { pitch: [-1, 0.5], durationMs: 460, fadeOutMs: 110 })],
      each([bolt('deadbolt_wood_door_c_03', 12), bolt('deadbolt_wood_door_c_01', 26), bolt('deadbolt_wood_door_c_04', 14)], { atMs: 52, pitch: [-2, 0], gainDb: [-7, -5], durationMs: 200, fadeOutMs: 80 }),
      each([key('deadbolt_clunk_b_02', 34), key('deadbolt_clunk_b_01', 10), bolt('deadbolt_wood_door_c_02', 36)], { atMs: 262, pitch: [-2, 0], gainDb: [-6, -4], durationMs: 240, fadeOutMs: 100 }),
      leaf(53, [-9, -6]),
    ],
    // Handle pushed down, one hard tug, and the bolt holds.
    [
      [knob('door_handle_turn_a_01', 80, { pitch: [-1, 0.5], gainDb: [-4, -2], durationMs: 300, fadeOutMs: 180 })],
      [kick('old_door_forced_open_c_03', 385, { atMs: [170, 200], pitch: [-0.5, 0.5], durationMs: 380, fadeOutMs: 180 })],
      each([bolt('deadbolt_throw_a_01', 146), key('mortice_bolt_d_01', 84)], { atMs: 190, pitch: [-2, 0], gainDb: [-6, -4], durationMs: 220, fadeOutMs: 100 }),
      [knob('door_handle_return_a_01', 118, { atMs: [470, 530], pitch: [-1, 0.5], gainDb: [-9, -7], durationMs: 260, fadeOutMs: 120 })],
    ],
  ] },

  'elevator-ding': { designs: [
    // The old hall bell struck once as the car arrives.
    [
      [bell('elevator_bell_ring_a_01', 5, { durationMs: 555, fadeOutMs: 330, pitch: [-1, 0.5] })],
      each([bell('elevator_chime_c_01', 193, { durationMs: 200 })], { atMs: 0, highpassHz: 200, pitch: [-1, 1], gainDb: [-16, -12], fadeOutMs: 80 }),
    ],
    // Struck twice for a car going down, the second a shade softer.
    [
      [bell('elevator_bell_ring_a_01', 5, { durationMs: 420, fadeOutMs: 240, pitch: [-0.5, 0.5] })],
      [bell('elevator_bell_ring_a_01', 7, { atMs: [310, 350], durationMs: 555, fadeOutMs: 330, pitch: [-0.5, 0.5], gainDb: [-4, -2] })],
      each([bell('elevator_chime_c_01', 193, { durationMs: 200 })], { atMs: 0, highpassHz: 200, pitch: [-1, 1], gainDb: [-16, -12], fadeOutMs: 80 }),
    ],
    // A modern lift's two-note gong through its speaker, high then low.
    [
      [bell('elevator_chime_down_d_01', 0, { durationMs: 1850, fadeOutMs: 900, pitch: [-0.5, 0.5] })],
      each([bell('elevator_chime_c_01', 193, { durationMs: 200 })], { atMs: 0, highpassHz: 200, pitch: [-1, 1], gainDb: [-20, -16], fadeOutMs: 80 }),
    ],
  ] },
};
