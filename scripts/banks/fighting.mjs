// Trim each take to the contact so the slap and weight land as a single hit.
const boot = [22, 18, 15, 16, 18].map((startMs, i) => ({
  source: `kenney/impact/impactPunch_heavy_00${i}.ogg`, startMs, pitch: [-3, -0.5], holdMs: 65, decayMs: 48,
}));

const smack = [
  ['31a0f9cc', 121], ['7ca5d810', 0], ['23f3be5c', 34], ['b8b1f957', 14], ['85613354', 2],
].map(([id, startMs]) => ({
  source: `fsd/clapping/${id}.wav`, startMs, pitch: [-6, -3], highpassHz: 290, holdMs: 16, decayMs: 14, gainDb: [-4.5, -2.5],
}));

const weight = [[244976, 80], [244977, 106], [244979, 120]].map(([id, startMs]) => ({
  source: `fsd50k/thump-thud/${id}.wav`, startMs, pitch: [-6, -4], fadeInMs: 3, lowpassHz: 460, holdMs: 92, decayMs: 45, gainDb: -1,
}));

const cloth = [110, 109, 62, 71].map((startMs, i) => ({
  source: `kenney/rpg/cloth${i + 1}.ogg`, startMs, pitch: [-4, -1], highpassHz: 300, gainDb: [-10, -7], holdMs: 50, decayMs: 32,
}));

const leather = 'kenney/rpg/dropLeather.ogg';
const tune = (pool, settings) => pool.map(layer => ({ ...layer, ...settings }));

const blow = (id, startMs, options) => ({ source: `cc0/body-blows/${id}.flac`, startMs, ...options });
const mass = [[344149, 88], [344153, 146], [344152, 180]].map(([id, startMs]) => ({ source: `fsd50k/thump-thud/${id}.wav`, startMs }));

export default {
  punch: {
    designs: [
      [
        // Keep the contact full-band. Only the underlying thud needs a low-pass.
        [
          { source: 'oga/foley-b/sfx100v2_hit_01.ogg', startMs: 27, pitch: [-2, 1], holdMs: 78, decayMs: 51, gainDb: -1 },
          { source: 'oga/breaking/bfh1_hit_06.ogg', startMs: 4, pitch: [-1, 1.5], holdMs: 44, decayMs: 31 },
        ],
        tune(weight, { pitch: [-3, 0], lowpassHz: 1550, gainDb: -2.5, holdMs: 85, decayMs: 47 }),
        [
          ['oga/owlish/Impacts/fruit1.wav', 115], ['oga/owlish/Impacts/fruit2.wav', 42], [leather, 121],
        ].map(([source, startMs]) => ({
          source, startMs, pitch: [-3, 0], holdMs: 44, decayMs: 27, gainDb: [-5, -3],
        })),
        // Take just the initial wet crack, before the splash and debris.
        [[4, 19], [7, 53.5], [2, 51.5], [8, 54]].map(([id, startMs]) => ({
          source: `oga/water/slime_0${id}.ogg`, startMs, highpassHz: 470, pitch: [-3.5, -1],
          durationMs: 90, fadeOutMs: 26, holdMs: 34, decayMs: 24, gainDb: [-5, -2.5],
        })),
        [{
          source: 'oga/crunch/impcrunch/impactcrunch04.mp3.flac', startMs: 270, pitch: [-4, -1],
          durationMs: 131, holdMs: 58, decayMs: 28, fadeOutMs: 50, gainDb: [-7, -4],
        }],
      ],
      // A fist into the ribs. The body gives, so it lands deep with a short slap on top.
      [
        [blow('fist_on_flesh_04', 16), blow('fist_on_flesh_02', 6), blow('fist_on_flesh_08', 11), blow('fist_on_flesh_01', 17)]
          .map(take => ({ ...take, pitch: [-2, 0.5], holdMs: 90, decayMs: 48, durationMs: 260, fadeOutMs: 50 })),
        [blow('steak_on_wood_02', 9), blow('fist_on_flesh_06', 7), blow('steak_on_wood_01', 9)]
          .map(take => ({ ...take, pitch: [-3, -1], highpassHz: 300, gainDb: [-7, -4], holdMs: 40, decayMs: 34, durationMs: 180, fadeOutMs: 40 })),
        [{ source: 'oga/breaking/bfh1_hit_08.ogg', startMs: 9 }, { source: 'oga/foley-b/sfx100v2_hit_02.ogg', startMs: 23 }]
          .map(take => ({ ...take, pitch: [-3, -1], gainDb: [-7, -5], holdMs: 55, decayMs: 40, durationMs: 200, fadeOutMs: 40 })),
        tune(mass, { pitch: [-3, -1], lowpassHz: 260, gainDb: [-5, -3], holdMs: 80, decayMs: 48, durationMs: 250, fadeOutMs: 50 }),
      ],
      // Bare knuckles on a jaw. The crack leads and the weight sits under it.
      [
        [blow('skin_smack_01', 8), blow('skin_smack_05', 8), blow('skin_smack_02', 9), blow('skin_smack_03', 10)]
          .map(take => ({ ...take, pitch: [-3, -1], holdMs: 44, decayMs: 36, durationMs: 220, fadeOutMs: 40 })),
        [{ source: 'oga/foley-a/hit_04.ogg', startMs: 92 }, { source: 'oga/foley-a/hit_03.ogg', startMs: 20 }]
          .map(take => ({ ...take, pitch: [-3, -1], gainDb: [-7, -5], holdMs: 75, decayMs: 45, durationMs: 250, fadeOutMs: 50 })),
        [{ source: 'oga/breaking/bfh1_hit_02.ogg', startMs: 23, pitch: [-3, -1], lowpassHz: 220, gainDb: [-5, -3], holdMs: 80, decayMs: 48, durationMs: 250, fadeOutMs: 50 }],
      ],
    ],
  },
  jab: [
    [16, 16, 22, 18].map((startMs, i) => ({
      source: `kenney/impact/impactPunch_medium_00${i}.ogg`, startMs, pitch: [0, 2], holdMs: 32, decayMs: 24, gainDb: -4,
    })),
    tune(smack, { pitch: [-0.5, 1.5], holdMs: 11, decayMs: 8, gainDb: -1 }),
    tune(cloth, { pitch: [0, 1.5], durationMs: 148 }),
  ],
  kick: {
    designs: [
      [
        tune(boot, { pitch: [-8, -6], gainDb: -3, holdMs: 110, decayMs: 50 }),
        weight,
        tune(smack, { pitch: [-8, -5], gainDb: [-4, -2] }),
        tune(cloth, { atMs: [3, 10], pitch: [-5, -2], durationMs: 166, fadeOutMs: 48, gainDb: [-5, -3] }),
        [{ source: leather, startMs: 99, pitch: [-8, -5], holdMs: 119, decayMs: 54, gainDb: -1 }],
      ],
      // A shin into the thigh. A deep thud with the leg's weight behind it.
      [
        [blow('fist_on_flesh_04', 16), blow('fist_on_flesh_08', 11), blow('fist_on_flesh_02', 6), blow('fist_on_flesh_01', 17)]
          .map(take => ({ ...take, pitch: [-6, -4], gainDb: -1, holdMs: 120, decayMs: 55, durationMs: 330, fadeOutMs: 60 })),
        tune(mass, { pitch: [-8, -6], lowpassHz: 260, holdMs: 130, decayMs: 55, durationMs: 340, fadeOutMs: 60 }),
        [blow('fist_on_flesh_06', 7), blow('steak_on_wood_01', 9), blow('steak_on_wood_02', 9)]
          .map(take => ({ ...take, pitch: [-6, -4], highpassHz: 300, gainDb: [-7, -4], holdMs: 50, decayMs: 40, durationMs: 220, fadeOutMs: 40 })),
        [{ source: 'oga/foley-a/hit_04.ogg', startMs: 92 }, { source: 'oga/foley-a/hit_03.ogg', startMs: 20 }]
          .map(take => ({ ...take, pitch: [-6, -4], gainDb: [-9, -7], holdMs: 80, decayMs: 45, durationMs: 260, fadeOutMs: 50 })),
      ],
      // An instep across the body. The slap of it, cloth and the weight underneath.
      [
        [blow('skin_smack_03', 10), blow('skin_smack_07', 8), blow('skin_smack_06', 8), blow('skin_smack_04', 8)]
          .map(take => ({ ...take, pitch: [-7, -5], gainDb: [-1, 0], holdMs: 60, decayMs: 45, durationMs: 260, fadeOutMs: 50 })),
        [{ source: 'fsd50k/slam/208695.wav', startMs: 150, pitch: [-8, -6], lowpassHz: 220, gainDb: -2, holdMs: 120, decayMs: 55, durationMs: 340, fadeOutMs: 60 }],
        [[4, 138], [5, 74]].map(([id, startMs]) => ({
          source: `oga/home-foley/Cloth/Cloth_0${id}.wav`, startMs, pitch: [-3, 0], highpassHz: 200, gainDb: [-8, -5], holdMs: 80, decayMs: 50, durationMs: 260, fadeOutMs: 50,
        })),
      ],
    ],
  },
  'body-fall': [
    // Land the full weight together. Only the softer fabric settles later.
    [
      ['fsd50k/thump-thud/344149.wav', 78], ['fsd50k/slam/208695.wav', 150], ['fsd50k/thump-thud/344152.wav', 175],
    ].map(([source, startMs]) => ({
      source, startMs, pitch: [-5, -3], lowpassHz: 715, holdMs: 135, decayMs: 75,
    })),
    // The fourth cloth take rattles when played past the initial snap.
    tune(cloth.slice(0, 3), {
      pitch: [-6, -3], gainDb: -4, lowpassHz: 4400, durationMs: 305, fadeOutMs: 94, holdMs: 160, decayMs: 70,
    }),
    tune(weight, { pitch: [-6, -3], lowpassHz: 1160, holdMs: 120, decayMs: 56, gainDb: -1.5 }),
    [
      [leather, 112], ['oga/home-foley/Cloth/Cloth_04.wav', 138], ['oga/home-foley/Cloth/Cloth_05.wav', 66],
    ].map(([source, startMs]) => ({
      source, startMs, gainDb: [-11, -8], atMs: [100, 152], pitch: [-5, -2], fadeInMs: 8, holdMs: 90, decayMs: 45,
    })),
  ],
  'unarmed-swish': [
    [1, 3, 5, 8, 9].map(id => ({
      source: `oga/swish/swishes/swish-${id}.wav`, startMs: 12, fadeInMs: 25, pitch: [-1, 2], gainDb: [-3, -1],
    })),
    [[127196, 115], [127197, 36], [427823, 149]].map(([id, startMs]) => ({
      source: `fsd50k/whoosh-swoosh-swish/${id}.wav`, startMs, pitch: [-2, 3], fadeInMs: 15, holdMs: 98, decayMs: 32, gainDb: [-4, -1],
    })),
    tune(cloth, { atMs: [22, 32], pitch: [-1, 2], fadeInMs: 32, decayMs: 25 }),
  ],
};
