const sci = (name, ids, settings) => ids.map(i => ({ source: `kenney/scifi/Audio/${name}_00${i}.ogg`, ...settings }));
const arc = 'oga/electric/continuousspark.wav';
const crackle = 'fsd/crackle/9c61eaa8.wav';
const buzz = 'cc0/signals-electric-hum/walk_in_fridge_buzz_01.flac';
const snaps = [
  { source: 'oga/electric/spark.wav', startMs: 139, durationMs: 93, pitch: [-4, 3] },
  { source: 'fsd50k/crack/121193.wav', startMs: 661, durationMs: 104, pitch: [-8, -3] },
  { source: 'fsd/crackle/0bf4a43b.wav', startMs: 218, durationMs: 95, pitch: [-8, -4] },
];

const discharge = (id, startMs, options) => ({ source: `cc0/electric-spark/${id}.flac`, startMs, ...options });

export default {
  spark: {
    designs: [
      [
        snaps,
        [
          { source: arc, startMs: 2, durationMs: 90, pitch: [6, 9], gainDb: [-1, 2], decayMs: 63, fadeOutMs: 18 },
          { source: arc, startMs: 38, durationMs: 80, pitch: [-1, 4], gainDb: [-1, 2], decayMs: 70, fadeOutMs: 18 },
        ],
        [{ source: crackle, startMs: 6, pitch: [0, 5], highpassHz: 270, durationMs: 100, gainDb: -3, atMs: 2, decayMs: 32 }],
      ],
      // High voltage jumping a gap.
      [
        [discharge('taser_spark_03', 6), discharge('taser_spark_05', 5), discharge('taser_spark_02', 6), discharge('taser_spark_04', 4), discharge('taser_spark_01', 5)]
          .map(take => ({ ...take, pitch: [-2, 1], highpassHz: 200, holdMs: 32, decayMs: 34, durationMs: 100, fadeOutMs: 16 })),
        [
          { source: 'fsd/crackle/0bf4a43b.wav', startMs: 218, durationMs: 95, pitch: [-4, -1] },
          { source: 'fsd50k/crack/121193.wav', startMs: 661, durationMs: 104, pitch: [-5, -2] },
        ].map(take => ({ ...take, gainDb: [-7, -4], decayMs: 30 })),
      ],
      // An insect hitting a bug zapper.
      [
        [discharge('bug_zapper_spark_01', 7, { pitch: [-2, 1], highpassHz: 200, holdMs: 46, decayMs: 40, durationMs: 110, fadeOutMs: 18 })],
        [discharge('stun_gun_spark_01', 5), discharge('gas_igniter_spark_01', 8)]
          .map(take => ({ ...take, pitch: [-3, 0], highpassHz: 200, gainDb: [-5, -2], holdMs: 40, decayMs: 35, durationMs: 100, fadeOutMs: 18 })),
      ],
    ],
  },
  zap: [
    [{ source: arc, startMs: 2, pitch: [-1, 4], lowpassHz: 7600, holdMs: [12, 23], decayMs: [38, 51] }],
    [
      { source: 'oga/foley-a/noise_01.ogg', startMs: 62, durationMs: 145, pitch: [-8, -5], gainDb: -6, decayMs: 55 },
      { source: 'oga/foley-a/noise_02.ogg', startMs: 334, durationMs: 145, pitch: [-10, -4], gainDb: -7, decayMs: 55 },
    ],
    sci('laserSmall', [0, 3], { pitch: [5, 9], gainDb: [-7, -5], lowpassHz: 5000, decayMs: 55 }),
    [{ source: buzz, startMs: [60, 480], pitch: [-2, 3], gainDb: -19, durationMs: 143, fadeInMs: 2, fadeOutMs: 92 }],
  ],
  'electric-arc': [
    [{ source: arc, startMs: 2, pitch: [-10, -7], decayMs: 600, fadeOutMs: 125 }],
    [{ source: arc, startMs: 2, pitch: [-3, 2], gainDb: -5, atMs: [0, 3], fadeOutMs: 76 }],
    [{ source: buzz, startMs: [60, 480], pitch: [-4, 3], durationMs: 350, gainDb: [-12, -9], fadeInMs: 2, fadeOutMs: 116 }],
    [{ source: crackle, startMs: 6, pitch: [-8, -2], highpassHz: 470, durationMs: 300, gainDb: -10, decayMs: 105, fadeOutMs: 48 }],
  ],
  laser: [
    sci('laserLarge', [0, 1, 2, 3, 4], { pitch: [-5, -1], lowpassHz: 9200, holdMs: 100, decayMs: [56, 85] }),
    sci('impactMetal', [0, 2, 3, 4], { pitch: [-2, 3], gainDb: [-5, -1], decayMs: 55 }),
    snaps.map(snap => ({ ...snap, gainDb: -8 })),
  ],
  'charge-up': [
    sci('forceField', [0, 1, 2, 3], { pitch: [-10, -9], reverse: true, durationMs: 760, fadeInMs: 315, fadeOutMs: 95, gainDb: -5 }),
    sci('laserLarge', [0, 1, 2, 3, 4], { durationMs: 760, pitch: [-14, -11], reverse: true, fadeInMs: 32, fadeOutMs: 40 }),
    [{ source: buzz, startMs: [2000, 9000], pitch: [-6, -2], durationMs: 870, lowpassHz: 3800, gainDb: -14, fadeInMs: 3, fadeOutMs: 220 }],
  ],
  'plasma-bolt': [
    sci('laserSmall', [0, 3, 4], { pitch: [-15, -11], holdMs: 100, decayMs: 90, lowpassHz: 5300 }),
    sci('explosionCrunch', [0, 1, 2], { pitch: [-7, -3], gainDb: -2, lowpassHz: 3700, holdMs: 28, decayMs: 70, durationMs: 192, fadeOutMs: 82 }),
    snaps.map(snap => ({ ...snap, pitch: [-7, -3], gainDb: -4 })),
    sci('laserSmall', [1, 2], { pitch: [-8, -4], gainDb: -6, lowpassHz: 5300, decayMs: 55 }),
  ],
  lightning: [
    [6, 37].map(startMs => ({ source: crackle, startMs, pitch: [-10, -4], gainDb: -2, durationMs: 370, holdMs: 35, decayMs: 120 })),
    sci('explosionCrunch', [2], { gainDb: -5, pitch: [-15, -9], lowpassHz: 4700, holdMs: 110, decayMs: 160 }),
    [2, 4].map(i => ({ source: `oga/explosion/bang_0${i}.ogg`, startMs: i === 2 ? 34 : 11, pitch: [-6, -2], decayMs: 60 })),
    [{ source: 'oga/foley-b/sfx100v2_thunder_01.ogg', startMs: [915, 975], pitch: [-4, 2], gainDb: -3, durationMs: 2460, fadeInMs: 16, fadeOutMs: 660 }],
  ],
};
