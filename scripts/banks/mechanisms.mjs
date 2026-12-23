const key = id => `oga/home-foley/Keys, Locks, Door/Key_Lock_Door_${id}.wav`;
const button = id => `kenney/ui/Audio/switch${id}.ogg`;

// Isolate the first snap. The lever's weight comes from the damped housing.
const snap = [
  ['kenney/rpg/metalLatch.ogg', 41.5], ['kenney/rpg/metalClick.ogg', 99],
  ['oga/rpg/lock_01.ogg', 56], ['oga/rpg/lock_02.ogg', 59],
  [key(35), 73], [button(1), 76], [button(2), 44], [button(31), 149],
].map(([source, startMs]) => ({
  source, startMs, pitch: [-4, -2], gainDb: [-2, 0], holdMs: 8, decayMs: 7, durationMs: 65,
}));

const stop = [
  ['fsd50k/ratchet-pawl/94131.wav', 210], ['fsd50k/ratchet-pawl/94133.wav', 234],
  ['oga/foley-a/switch_02.ogg', 39], [key('04'), 225],
].map(([source, startMs]) => ({
  source, startMs, pitch: [-6, -3], durationMs: 120, holdMs: 20, decayMs: 33, fadeOutMs: 15,
}));

const toggle = [
  [10, 114], [11, 86], [15, 81], [17, 103], [19, 120],
  [22, 96], [26, 55], [27, 91], [28, 60], [30, 169], [32, 126],
].map(([id, startMs]) => ({ source: button(id), startMs, pitch: [-1, 1], holdMs: 27, decayMs: 23, durationMs: 130 }));

// Key-down and return are cut from separate performances.
const keys = (cuts, options) => cuts.map(([id, startMs]) => ({
  source: `oga/keyboard/Single Keys/keypress-${String(id).padStart(3, '0')}.wav`,
  startMs, pitch: [-0.8, 0.8], ...options,
}));

const clinks = [['clink1_0', 30], ['clink2', 15], ['clink3', 11]].map(([id, startMs]) => ({
  source: `oga/metal-impacts/${id}.wav`, startMs,
}));
const coil = (id, startMs, options) => [{ source: `oga/foley-a/spring_0${id}.ogg`, startMs, ...options }];
const heavySwitch = (id, startMs, options) => ({ source: `cc0/heavy-switches/${id}.flac`, startMs, ...options });

export default {
  lever: {
    designs: [
      [
        snap,
        [{ source: 'oga/metal-impacts/thud3.wav', startMs: 17.9, atMs: 2, pitch: [-7.3, -5],
          durationMs: 180, holdMs: 26, decayMs: 45, fadeOutMs: 12 }],
        stop.map(take => ({ ...take, atMs: 1, gainDb: [-9, -5] })),
      ],
      // A heavy metal wall switch thrown over.
      [
        [heavySwitch('metal_wall_switch_07', 9), heavySwitch('metal_wall_switch_02', 9), heavySwitch('metal_wall_switch_05', 9),
          heavySwitch('metal_wall_switch_04', 9), heavySwitch('metal_wall_switch_08', 9)]
          .map(take => ({ ...take, pitch: [-3, -1], holdMs: 60, decayMs: 45, durationMs: 200, fadeOutMs: 30 })),
        [{ source: 'oga/foley-a/slam_06.ogg', startMs: 32, pitch: [-4, -2], gainDb: [-3, -1], highpassHz: 90, holdMs: 50, decayMs: 40, durationMs: 180, fadeOutMs: 20 }],
      ],
      // A breaker in a steel box. The handle snaps home and the box answers.
      [
        [heavySwitch('circuit_breaker_throw_01', 9, { pitch: [-2, 0], holdMs: 66, decayMs: 45, durationMs: 200, fadeOutMs: 30 })],
        [heavySwitch('fuse_box_switch_05', 10), heavySwitch('fuse_box_switch_01', 11), heavySwitch('fuse_box_switch_04', 9)]
          .map(take => ({ ...take, pitch: [-4, -1], gainDb: [-8, -5], durationMs: 160, fadeOutMs: 30 })),
      ],
    ],
  },
  lock: [
    [
      [key('06'), 74], [key(11), 65], [key(32), 333], [key(39), 67], [key(51), 7],
    ].map(([source, startMs]) => ({
      source, startMs, pitch: [-3, 0], lowpassHz: 10500, gainDb: [-5, -2], durationMs: 155, fadeOutMs: 28,
    })),
    stop.map(take => ({ ...take, atMs: [193, 228], pitch: [-4, -1] })),
    ['03f91aaf', '0ea2b567', '22af36ad', '2842633f', '46bd52a4', '8eb4452b', 'dbb59c2c'].map(id => ({
      source: `fsd/keys-jangling/${id}.wav`, startMs: 0, atMs: [135, 178], pitch: [-2, 0],
      gainDb: [-11, -8], lowpassHz: 11500, holdMs: 200, decayMs: 54, durationMs: 420,
    })),
  ],
  'light-switch': [
    toggle,
    [
      ['oga/foley-a/switch_01.ogg', 26], ['oga/foley-b/sfx100v2_switch_01.ogg', 8],
      ['oga/foley-b/sfx100v2_switch_02.ogg', 15], [button(12), 6], [button(14), 6],
    ].map(([source, startMs]) => ({ source, startMs, pitch: [-2, 0], gainDb: [-8, -4], durationMs: 70 })),
  ],
  ratchet: [
    [
      { source: 'fsd50k/mechanisms/162804.wav', startMs: 78, pitch: [-4, -2], durationMs: 435, fadeOutMs: 35 },
      { source: 'fsd50k/ratchet-pawl/96148.wav', pitch: [4, 7], durationMs: 460, fadeOutMs: 42 },
      { source: 'fsd50k/ratchet-pawl/193058.wav', startMs: 82, pitch: [-16, -14], durationMs: 510 },
    ],
    toggle.map(take => ({ ...take, pitch: [-6, -3], gainDb: [-10, -7] })),
  ],
  'keyboard-key': [
    keys([[1, 37], [4, 13], [7, 5], [11, 46], [13, 13], [16, 67], [18, 18], [21, 46],
      [22, 38], [23, 65], [25, 49], [26, 56], [28, 18], [30, 20], [31, 44], [32, 57]], { durationMs: 56, fadeOutMs: 10 }),
    keys([[2, 118], [5, 130], [6, 86], [8, 126], [14, 124], [17, 101], [19, 99], [24, 136], [29, 122]],
      { atMs: [62, 92], durationMs: 70, fadeOutMs: 15, gainDb: [-10, -5] }),
  ],
  spring: {
    designs: [
      [
        stop.map(take => ({ ...take, pitch: [0, 1.5], gainDb: -8, highpassHz: 170, holdMs: 12, decayMs: 18 })),
        [{ source: 'oga/foley-a/spring_08.ogg', pitch: [-5, 0], gainDb: -3, atMs: [5, 10],
          highpassHz: 220, holdMs: 165, decayMs: 82 }],
        [{ source: 'oga/foley-a/spring_06.ogg', startMs: 44, pitch: [0, 5], gainDb: -3.5,
          highpassHz: 455, holdMs: 138, decayMs: 98 }],
        [['clink1_0', 30], ['clink2', 15], ['clink3', 11]].map(([id, startMs]) => ({
          source: `oga/metal-impacts/${id}.wav`, startMs, pitch: [-2, 1], gainDb: [-15, -11],
          highpassHz: 420, holdMs: 89, decayMs: 87,
        })),
      ],
      // A tight coil let go. It buzzes fast and settles quickly.
      [
        coil(7, 7, { pitch: [-1.5, 1], gainDb: -3, highpassHz: 220, holdMs: 210, decayMs: 80 }),
        coil(4, 33, { pitch: [-2, 1], gainDb: [-8, -5], highpassHz: 300, holdMs: 120, decayMs: 80 }),
        clinks.map(take => ({ ...take, pitch: [-2, 1], gainDb: [-14, -11], highpassHz: 420, holdMs: 60, decayMs: 60 })),
      ],
      // Loose coils slapping each other as they swing back.
      [
        coil(9, 38, { pitch: [-2, 1], gainDb: -2, highpassHz: 220, holdMs: 240, decayMs: 90 }),
        coil(2, 50, { pitch: [-1, 2], gainDb: [-9, -6], highpassHz: 300, holdMs: 160, decayMs: 100, durationMs: 560, fadeOutMs: 120 }),
        stop.map(take => ({ ...take, pitch: [0, 1.5], gainDb: -10, highpassHz: 170, holdMs: 12, decayMs: 18 })),
      ],
    ],
  },
  servo: [
    [{ source: 'oga/loops/machine_07.ogg', startMs: [0, 945], pitch: [-6, 3],
      durationMs: 285, fadeInMs: 15, fadeOutMs: 42, gainDb: -4 }],
    ['oga/foley-a/machine_01.ogg', 'fsd/printer/acbb5ca4.wav', 'oga/loops/pump_02.ogg'].map(source => ({
      source, pitch: [-5, 0], durationMs: 265, fadeInMs: 5, fadeOutMs: 70, gainDb: -12,
    })),
    stop.map(take => ({ ...take, atMs: 245, gainDb: -4 })),
  ],
  motor: [
    [{ source: 'oga/foley-b/sfx100v2_loop_machine_01.ogg', startMs: [50, 4000], pitch: [-1, 3],
      durationMs: 2000, fadeInMs: 45, fadeOutMs: 95 }],
    [{ source: 'oga/foley-b/sfx100v2_loop_machine_04.ogg', startMs: [20, 2000], pitch: [-5, 0],
      durationMs: 2000, fadeInMs: 45, fadeOutMs: 95, gainDb: [-9, -3] }],
    stop.map(take => ({ ...take, gainDb: [-5, -2] })),
  ],
};
