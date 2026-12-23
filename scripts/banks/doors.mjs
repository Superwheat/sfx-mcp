// End the low panel layer before the cupboard rebounds a second time.
const panel = [
  ['05e4ad19', 2], ['3a791894', 11], ['7bc5dbae', 18], ['84bab977', 0], ['9994a39e', 2],
].map(([id, startMs]) => ({
  source: `fsd/cupboard-open-or-close/${id}.wav`, startMs, pitch: [-3, 0],
  gainDb: [-8, -5], lowpassHz: 500, durationMs: 180, fadeOutMs: 45,
}));

const latch = [
  { source: 'oga/foley-b/sfx100v2_door_04.ogg', startMs: 9 },
  { source: 'oga/foley-b/sfx100v2_door_05.ogg', startMs: 143 },
  { source: 'oga/foley-b/sfx100v2_metal_05.ogg', startMs: 149 },
  { source: 'oga/home-foley/Keys, Locks, Door/Key_Lock_Door_04.wav', startMs: 225, durationMs: 135, fadeOutMs: 20 },
].map(take => ({ ...take, pitch: [-3, 0], gainDb: [-7, -3] }));

const lid = [
  { source: 'fsd50k/slam/208695.wav', startMs: 142 },
  { source: 'fsd50k/slam/424031.wav' },
  { source: 'oga/foley-a/door_close_04.ogg', startMs: 54 },
].map(take => ({ ...take, pitch: [-2, 1] }));

const clasp = [
  { source: 'oga/foley-a/slam_05.ogg', startMs: 17 },
  { source: 'oga/foley-b/sfx100v2_metal_02.ogg', startMs: 56, holdMs: 90, decayMs: 58 },
  { source: 'oga/home-foley/Keys, Locks, Door/Key_Lock_Door_23.wav', startMs: 71, lowpassHz: 4700, durationMs: 240 },
  { source: 'oga/home-foley/Keys, Locks, Door/Key_Lock_Door_35.wav', startMs: 73, lowpassHz: 4700, durationMs: 215 },
].map(take => ({ ...take, pitch: [-5, -2] }));

const trunk = 'freesound/antique-trunk-wood-chest-latch-open-271378.mp3';
const locks = 'freesound/antique-trunk-wood-chest-latch-lock-271377.mp3';

// Three different knuckle strikes on the same wood. Dampen each before the room returns.
const knocks = [14, 229, 450].map(startMs => ({
  source: 'fsd50k/knock/347944.wav', startMs, pitch: [-2, 0.35],
  fadeInMs: 3.5, holdMs: 24, decayMs: 32, durationMs: 120, fadeOutMs: 16,
}));

const knuckles = (id, startMs, options) => ({ source: `cc0/wooden-door-knock/${id}.flac`, startMs, ...options });

export default {
  'door-open': [
    [
      { source: 'kenney/rpg/doorOpen_1.ogg', startMs: 48, durationMs: 340 },
      { source: 'kenney/rpg/doorOpen_2.ogg', startMs: 39, durationMs: 365 },
      { source: 'oga/foley-b/sfx100v2_door_05.ogg', startMs: 32, durationMs: 245 },
    ].map(take => ({ ...take, pitch: [-2, 0], fadeOutMs: 35 })),
    [
      { source: 'kenney/rpg/doorOpen_2.ogg', startMs: 786, atMs: [210, 262], pitch: [-3, 0],
        gainDb: [-18, -15], fadeInMs: 48, fadeOutMs: 65 },
    ],
    panel.map(take => ({ ...take, atMs: [90, 112], gainDb: [-11, -9] })),
  ],
  'door-close': [
    [
      { source: 'oga/foley-a/door_close_03.ogg', startMs: 23, pitch: [-2, 1], holdMs: 65, decayMs: 55 },
      { source: 'oga/foley-a/door_close_04.ogg', startMs: 54, pitch: [-2, 1] },
      { source: 'fsd/slam/f923a0b3.wav', startMs: 265, pitch: [-2, 0] },
      { source: 'fsd/slam/e94623af.wav', startMs: 401, pitch: [-2, 0], gainDb: -3, highpassHz: 85 },
    ],
    latch,
  ],
  'door-slam': [
    [
      { source: 'fsd/slam/34598934.wav', pitch: [-1, 1], holdMs: 135, decayMs: 110 },
      { source: 'fsd50k/slam/209517.wav', startMs: 13, pitch: [-2, 0], gainDb: -3, holdMs: 80, decayMs: 75 },
      { source: 'fsd50k/slam/245969.wav', startMs: 142, pitch: [-2, 0], durationMs: 290, fadeOutMs: 55 },
      { source: 'fsd50k/slam/266526.wav', startMs: 578, pitch: [-5, -2], durationMs: 265, fadeOutMs: 60 },
      { source: 'oga/foley-b/sfx100v2_door_03.ogg', startMs: 21, pitch: [-2, 0], holdMs: 165, decayMs: 78 },
    ],
    [
      { source: 'oga/foley-a/door_close_01.ogg', startMs: 38, holdMs: 100, decayMs: 75 },
      { source: 'oga/foley-a/door_close_02.ogg', startMs: 52, holdMs: 87, decayMs: 45 },
      { source: 'oga/foley-a/slam_04.ogg', startMs: 22 },
      { source: 'oga/foley-b/sfx100v2_door_01.ogg', startMs: 16, holdMs: 110, decayMs: 65 },
    ].map(take => ({ ...take, pitch: [-3, 0], gainDb: [-6, -3] })),
    panel,
  ],
  'metal-hatch-close': [
    [
      { source: 'oga/foley-a/slam_02.ogg', startMs: 42, pitch: [-4, -1] },
      { source: 'oga/foley-a/slam_06.ogg', startMs: 10, pitch: [-4, -2], holdMs: 145, decayMs: 110 },
      { source: 'oga/foley-a/metal_01.ogg', startMs: 52, pitch: [-5, -2] },
    ],
    lid, latch,
  ],
  'chest-open': [
    [
      { source: trunk, startMs: 2146, durationMs: 412 },
      { source: locks, startMs: 6940, durationMs: 544 },
      { source: locks, startMs: 38397, durationMs: 420 },
    ].map(take => ({ ...take, pitch: [-2, 0], fadeOutMs: 35 })),
    [{ source: 'oga/tree-creak/tree_creak.flac', startMs: [345, 390], atMs: [225, 269], pitch: [2, 4],
      highpassHz: 235, fadeInMs: 51, gainDb: -14, durationMs: 499, fadeOutMs: 82 }],
    // The second take includes a quarter second of lid movement before the stop.
    [
      { startMs: 2987, durationMs: 489, atMs: [668, 710] },
      { startMs: 4420, durationMs: 631, atMs: [405, 446] },
    ].map(take => ({ source: trunk, ...take, pitch: [-2, 0], gainDb: -5, fadeOutMs: 35 })),
  ],
  'chest-close': [
    lid, panel,
    clasp.map(take => ({ ...take, atMs: [58, 84], gainDb: [-7, -4], holdMs: 65, decayMs: 32 })),
  ],
  'door-knock': {
    designs: [
      [
        knocks,
      ],
      // A light hollow door.
      [
        [knuckles('door_knuckle_knock_02', 8), knuckles('door_knuckle_knock_01', 7), knuckles('door_knuckle_knock_03', 8)]
          .map(take => ({ ...take, pitch: [-1.5, 0.5], holdMs: 34, decayMs: 36, durationMs: 130, fadeOutMs: 16 })),
        [{ source: 'oga/breaking/bfh1_wood_hit_03.ogg', startMs: 5, pitch: [-2, 1], highpassHz: 300, gainDb: [-8, -5], holdMs: 24, decayMs: 30, durationMs: 110, fadeOutMs: 16 }],
      ],
      // A solid front door, shorter and heavier.
      [
        [knuckles('solid_door_knock_03', 7), knuckles('solid_door_knock_01', 6), knuckles('solid_door_knock_02', 7), knuckles('solid_door_knock_05', 8, { highpassHz: 160 })]
          .map(take => ({ ...take, pitch: [-1, 1], holdMs: 18, decayMs: 28, durationMs: 120, fadeOutMs: 16 })),
        [1, 2, 3, 4].map(id => ({ source: `cc0/wood-blocks/hollow_block_knock_0${id}.flac`, startMs: 6, pitch: [-1, 1], gainDb: [-4, -2], holdMs: 24, decayMs: 28, durationMs: 120, fadeOutMs: 16 })),
      ],
    ],
  },
  'door-knock-triple': [
    [{ ...knocks[0], gainDb: [-1.2, 0.2] }],
    [{ ...knocks[1], gainDb: [-0.8, 1], atMs: [162, 196] }],
    [{ ...knocks[2], gainDb: [-1.5, 0], atMs: [366, 427] }],
  ],
};
