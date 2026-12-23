const gun = (id, startMs, options) => ({ source: `fsd50k/gunshot-gunfire/${id}.wav`, startMs, ...options });
const blast = (id, startMs, options) => ({ source: `oga/explosion/${id}.ogg`, startMs, ...options });
const metal = (id, startMs, options) => ({ source: `oga/foley-b/sfx100v2_metal_0${id}.ogg`, startMs, ...options });
const pistol = (id, startMs, options) => ({ source: `oga/firearms/Prepared SFX Library/${id}.wav`, startMs, ...options });

// Start the mid-distance recordings past the muzzle crack, in the outdoor reflections.
const pistolTail = options => [pistol('1911/A_34P', 1662, options), pistol('Bersa/F_41P', 557, options)];

// Isolate the first report from bursts before adding any longer decay.
const crack = (gainDb, pitch) => [
  gun(39071, 2, { durationMs: 92, fadeOutMs: 26, pitch: pitch ?? [0.2, 1.3], highpassHz: 270, gainDb }),
  gun(344142, 33.3, { durationMs: 129, holdMs: 15, decayMs: 36, pitch: pitch ?? [-2.7, -1.7], lowpassHz: 9000, gainDb }),
  gun(342184, 1, { durationMs: 97, holdMs: 16, decayMs: 28, pitch: pitch ?? [0, 1.8], highpassHz: 180, gainDb }),
];
const snap = [
  blast('shot_02', 25, { pitch: [-2, 0], gainDb: -3 }),
  blast('cannon_05', 44, { pitch: [-2.5, -1], gainDb: -2, holdMs: 10, decayMs: 42 }),
  { source: 'oga/foley-a/shot_02.ogg', startMs: 24, pitch: [-3, -1], gainDb: -2 },
];
const boom = [
  // Cut before the metal clink at 360 ms in the original recording.
  blast('bang_07', 25, { pitch: [-7, -5], holdMs: 120, decayMs: 200, durationMs: 430, fadeOutMs: 115 }),
  blast('cannon_02', 4, { pitch: [-6, -4], holdMs: 227, decayMs: 389 }),
  blast('bang_06', 11, { pitch: [-8, -6], holdMs: 120, decayMs: 246, lowpassHz: 6000 }),
];
const crunch = (holdMs, decayMs) => [
  { source: 'kenney/scifi/Audio/explosionCrunch_000.ogg', pitch: [-3, -1], lowpassHz: 4600, holdMs, decayMs, gainDb: -3 },
  { source: 'kenney/scifi/Audio/explosionCrunch_001.ogg', pitch: [-2.5, -0.2], lowpassHz: 3900, holdMs, decayMs, gainDb: -3 },
  { source: 'kenney/scifi/Audio/explosionCrunch_003.ogg', pitch: [-4, -2], lowpassHz: 3200, holdMs, decayMs, gainDb: -3 },
];
const rumble = [
  { source: 'kenney/scifi/Audio/lowFrequency_explosion_001.ogg', startMs: 55, pitch: [-6, -4], fadeInMs: 8, holdMs: 176, decayMs: 402, gainDb: -3 },
  { source: 'kenney/scifi/Audio/lowFrequency_explosion_000.ogg', startMs: 137, pitch: [-2, 0], fadeInMs: 12, holdMs: 212, decayMs: 428, gainDb: -3 },
];

export default {
  'pistol-shot': [
    [
      pistol('1911/A_42P', 940.8, { pitch: [-3.4, -1.7] }),
      pistol('Bersa/F_47P', 333.35, { pitch: [-2.8, -1.2] }),
      pistol('Walther PPQ/X_39P', 1406.25, { pitch: [-2.7, -1.5] }),
    ].map(take => ({ ...take, holdMs: 73, decayMs: 246, durationMs: 660, fadeOutMs: 115 })),
    pistolTail({ pitch: [-1.8, -0.4], gainDb: -6, lowpassHz: 4700, fadeInMs: 2, holdMs: 57, decayMs: 269, durationMs: 512, fadeOutMs: 152 }),
    [
      pistol('1911/A_42P', 5000.8, { pitch: [-6, -4], lowpassHz: 450, durationMs: 105, fadeOutMs: 42, gainDb: -3 }),
      pistol('Bersa/F_47P', 4408.8, { pitch: [-6, -4], lowpassHz: 420, durationMs: 105, fadeOutMs: 42, gainDb: -3 }),
    ],
  ],
  'rifle-shot': [
    crack(-1, [-1.4, -0.4]),
    [
      blast('cannon_02', 4.4, { pitch: [-2.8, -0.8], holdMs: 99, decayMs: 215 }),
      blast('bang_07', 25.1, { pitch: [-3.5, -2], holdMs: 103, decayMs: 223, durationMs: 361, fadeOutMs: 85 }),
      blast('bang_06', 11, { pitch: [-4, -2.7], holdMs: 87, decayMs: 211, lowpassHz: 2750 }),
    ],
    snap.map(take => ({ ...take, gainDb: take.gainDb + 2, highpassHz: 730 })),
    [
      { source: rumble[0].source, startMs: 65, pitch: [2, 4], fadeInMs: 4, holdMs: 29, decayMs: 69, gainDb: -4 },
      gun(275151, 3, { pitch: [-4, -2], lowpassHz: 225, holdMs: 45, decayMs: 61, gainDb: -2 }),
    ],
  ],
  'suppressed-pistol': [
    [{ source: 'freesound/suppressed-fnx45-693855.mp3', startMs: 12, pitch: [-0.7, 0], echoTailDb: [-28, -26], echoTailMs: 900 }],
  ],
  'pistol-reload': [
    [
      { source: 'kenney/rpg/metalLatch.ogg', startMs: 41, pitch: [-4, -2], gainDb: -4 },
      { source: 'oga/rpg/lock_01.ogg', startMs: 52, durationMs: 151, pitch: [-3, -1], gainDb: -1 },
      metal(6, 31, { pitch: [-3, -1], gainDb: -4 }),
    ],
    [
      metal(2, 55, { durationMs: 147, lowpassHz: 5400, pitch: [-5, -3], atMs: [60, 79], gainDb: -8 }),
      { source: 'fsd50k/ratchet-pawl/94133.wav', startMs: 97, durationMs: 185, pitch: [-2, 0], atMs: [66, 87], gainDb: -7 },
    ],
    [
      metal(5, 29, { pitch: [-3, -1], atMs: [305, 335] }),
      { source: 'oga/rpg/lock_03.ogg', startMs: 76, pitch: [-4, -1], atMs: [366, 396] },
    ],
    // Both slide takes end their travel at the same latch contact.
    [metal(4, 11, { pitch: [-4, -3], atMs: 582, gainDb: -5 }), metal(3, 9, { pitch: [-4, -3], atMs: 705, gainDb: -3 })],
    [
      { source: 'fsd50k/ratchet-pawl/94131.wav', startMs: 93, atMs: 690, pitch: [-1, 0], gainDb: -7, holdMs: 150, decayMs: 42 },
      { source: 'oga/rpg/lock_02.ogg', startMs: 59, atMs: 828, pitch: [-5, -4], gainDb: -2 },
    ],
    [{ source: 'oga/foley-a/metal_03.ogg', startMs: 9.5, pitch: [0, 2], atMs: 828, gainDb: -5, holdMs: 6, decayMs: 32 }],
  ],
  explosion: {
    designs: [
      [
        boom, crunch(126, 173), rumble, crack(-4),
        [blast('bang_09', 42, { pitch: [-15, -11], lowpassHz: 820, fadeInMs: 145, holdMs: 455, decayMs: 720, gainDb: -4 })],
      ],
      // Close and deep. The ground takes the blast and the crack is only the front edge.
      [
        [blast('bang_03', 75, { pitch: [-5, -3], holdMs: 260, decayMs: 380 })],
        [
          blast('cannon_03', 62, { pitch: [-2, 0] }), blast('cannon_05', 42, { pitch: [-3, -1] }), blast('bang_05', 60, { pitch: [-2, 0], durationMs: 260, fadeOutMs: 90 }),
        ].map(take => ({ ...take, gainDb: [-7, -5], holdMs: 80, decayMs: 160 })),
        [blast('fw_06', 6, { pitch: [-10, -8], lowpassHz: 1400, holdMs: 380, decayMs: 620, gainDb: [-3, -1] })],
      ],
      // A powder charge going up. It blooms out of the crack and rolls away.
      [
        [
          blast('cannon_01', 83, { pitch: [-6, -4], holdMs: 280, decayMs: 340 }), blast('bang_01', 10, { pitch: [-6, -4], holdMs: 220, decayMs: 300, durationMs: 1000, fadeOutMs: 200 }),
        ],
        snap.map(take => ({ ...take, gainDb: take.gainDb - 9 })),
        [blast('bang_10', 71, { pitch: [-10, -8], lowpassHz: 420, holdMs: 260, decayMs: 420, gainDb: [-2, 0] })],
        [blast('cannon_02', 4, { pitch: [-11, -9], lowpassHz: 900, fadeInMs: 30, holdMs: 420, decayMs: 650, gainDb: [-3, -1] })],
      ],
    ],
  },
  'grenade-explosion': [
    boom, crunch(80, 140), rumble, crack(0),
    [
      { source: 'oga/breaking/bfh1_rock_falling_03.ogg', startMs: 190, atMs: [160, 209], pitch: [-5, -3], gainDb: -13 },
      { source: 'oga/rpg/stones_03.ogg', startMs: 62, atMs: [196, 244], pitch: [-6, -4], gainDb: -18, holdMs: 185, decayMs: 183 },
      { source: 'oga/rpg/stones_02.ogg', startMs: 183, atMs: [184, 236], pitch: [-4, -2], gainDb: -16 },
    ],
    [1, 2, 3].map(id => ({
      source: `oga/foley-b/sfx100v2_stones_0${id}.ogg`, atMs: [373, 541], pitch: [-6, -3], gainDb: -20, holdMs: 35, decayMs: 188,
    })),
  ],
  'distant-explosion': [
    [
      blast('bang_07', 25, { pitch: [-10, -9], lowpassHz: 630, fadeInMs: 4, holdMs: 122, decayMs: 244, durationMs: 550, fadeOutMs: 156 }),
      blast('cannon_02', 4, { pitch: [-10, -7], lowpassHz: 735, fadeInMs: 4, holdMs: 215, decayMs: 330 }),
      blast('bang_06', 11, { pitch: [-12, -9], lowpassHz: 801, fadeInMs: 4, holdMs: 227, decayMs: 362 }),
    ],
    rumble.map(take => ({ ...take, gainDb: -2 })),
    [{ source: 'oga/foley-b/sfx100v2_thunder_01.ogg', startMs: [740, 910], pitch: [-3, 3], lowpassHz: 490,
      fadeInMs: 18, holdMs: 204, decayMs: 385, durationMs: 1590, fadeOutMs: 330, gainDb: -6 }],
    [blast('bang_09', 42, { pitch: [-20, -17], lowpassHz: 470, fadeInMs: 215, holdMs: 700, decayMs: 1100, gainDb: -2 })],
  ],
};
