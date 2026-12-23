// Keep the heel and sole in the same take so the step rolls naturally.
const hard = [106, 111, 117].map((startMs, i) => ({
  source: `oga/owlish/Footsteps/hard-footstep${i + 1}.wav`, startMs,
  pitch: [-1.8, 0.3], highpassHz: 75, holdMs: 85, decayMs: 38,
}));
const boot = [[0, 26], [1, 34], [2, 16], [6, 5]].map(([n, startMs]) => ({
  source: `kenney/rpg/footstep0${n}.ogg`, startMs, pitch: [-1.8, 0.4], holdMs: 78, decayMs: 32,
}));
const soft = [
  { source: 'fsd/walk-footsteps/73308190.wav', startMs: 41 },
  { source: 'kenney/rpg/footstep00.ogg', startMs: 26 },
  { source: 'kenney/rpg/footstep02.ogg', startMs: 16, holdMs: 49 }, // Damp the second tap on soft ground.
].map(step => ({ holdMs: 101, ...step, pitch: [-1.5, 0.5], lowpassHz: 2400, decayMs: 32 }));
const leaves = [[30, 50], [4, 29]].map((startMs, i) => ({
  source: `oga/footsteps/leaves0${i + 1}.ogg`, startMs, pitch: [-4, -2],
  gainDb: i === 0 ? [-6, -4] : [-8, -6], lowpassHz: 6700, holdMs: 136, decayMs: 32,
}));

const floor = (id, startMs, options) => ({ source: `cc0/metal-floor-footsteps/boot_on_metal_floor_0${id}.flac`, startMs, ...options });
const rug = (id, startMs, options) => ({ source: `cc0/carpet-footsteps/boot_on_carpet_0${id}.flac`, startMs, ...options });
const litter = (id, startMs, options) => ({ source: `cc0/leaf-footsteps/${id}.flac`, startMs, ...options });

export default {
  'footstep-wood': [
    // The first board is brighter and the third booms. Let the shoe carry the tail past the knock.
    [16, 36, 25].map((startMs, i) => ({
      source: `oga/footsteps/wood0${i + 1}.ogg`, startMs, pitch: [-0.8, 0.8],
      gainDb: [-1, -3, -5][i], highpassHz: 80, lowpassHz: i === 0 ? 1100 : 3400,
      holdMs: 46, decayMs: 20,
    })),
    hard.map(step => ({ ...step, holdMs: 112, decayMs: 42 })),
  ],
  'footstep-concrete': [
    hard,
    boot.map(step => ({ ...step, gainDb: [-8, -5] })),
  ],
  'footstep-metal': {
    designs: [
      [
        hard.map(step => ({ ...step, lowpassHz: 2700, holdMs: 71 })),
        [34, 23, 21].map((startMs, i) => ({
          source: `oga/owlish/Impacts/alt-toasterstep${i + 2}.wav`, startMs, pitch: [-2, 0], gainDb: [-13, -11],
        })),
        [{ source: 'oga/foley-a/metal_08.ogg', startMs: 38, pitch: [0, 1.5], highpassHz: 270,
          gainDb: [-12, -10], holdMs: 196, decayMs: 65 }],
        [{ source: 'oga/metal-impacts/bing1.wav', startMs: 31.8, atMs: [2, 5], pitch: [-11, -9],
          gainDb: [-19, -16], holdMs: 59, decayMs: 68 }],
      ],
      // A boot heel on a steel deck, both in the same recording.
      [
        [floor(2, 6), floor(1, 7), floor(4, 7), floor(3, 7)]
          .map(step => ({ ...step, pitch: [-1.5, 0.5], holdMs: 95, decayMs: 50, fadeOutMs: 40 })),
        [{ source: 'oga/foley-a/metal_03.ogg', startMs: 7 }, { source: 'oga/foley-a/metal_07.ogg', startMs: 41 }]
          .map(take => ({ ...take, pitch: [-1, 1], gainDb: [-10, -7], holdMs: 90, decayMs: 75, durationMs: 420, fadeOutMs: 60 })),
      ],
      // A lighter shoe on an open mesh walkway. The mesh rattles a little under it.
      [
        [{ source: 'oga/footsteps/stone01.ogg', startMs: 46 }, { source: 'oga/owlish/Footsteps/step1.wav', startMs: 119 }]
          .map(step => ({ ...step, pitch: [-2, 0], holdMs: 80, decayMs: 38, durationMs: 260, fadeOutMs: 40 })),
        [1, 3, 5].map((n, i) => ({
          source: `cc0/metal-sheet/metal_sheet_hit_0${n}.flac`, startMs: [8, 10, 11][i], pitch: [-1, 2], gainDb: [-12, -9], holdMs: 100, decayMs: 70, durationMs: 440, fadeOutMs: 60,
        })),
        [[1, 12], [4, 13], [6, 11]].map(([n, startMs]) => ({
          source: `cc0/metal/metal_fence_hit_0${n}.flac`, startMs, pitch: [-4, -2], lowpassHz: 9000, gainDb: [-14, -11], holdMs: 70, decayMs: 60, durationMs: 360, fadeOutMs: 60,
        })),
      ],
    ],
  },
  'footstep-carpet': {
    designs: [
      [
        [40, 54].map(startMs => ({
          source: 'fsd/walk-footsteps/73308190.wav', startMs, fadeInMs: 2, pitch: [-1.6, 0.6],
          highpassHz: 125, holdMs: 119, decayMs: 32,
        })),
        [0, 1, 3].map(n => ({ source: `kenney/impact/footstep_carpet_00${n}.ogg`,
          fadeInMs: 3, gainDb: [-8, -5], pitch: [-1, 1] })),
        // Use the brush between cloth impacts so the shoe makes the only thump.
        [146, 142, 92].map((startMs, i) => ({
          source: `kenney/rpg/cloth${i + 1}.ogg`, startMs, durationMs: 68, fadeInMs: 13, fadeOutMs: 23,
          highpassHz: 1050, pitch: [-3, -0.5], atMs: [13, 29], gainDb: [-9, -7],
        })),
      ],
      // A leather boot. The heel sinks in and the sole brushes the pile.
      [
        [rug(4, 13), rug(2, 10), rug(1, 10)]
          .map(step => ({ ...step, pitch: [-1.5, 0.5], highpassHz: 60, holdMs: 130, decayMs: 40, durationMs: 300, fadeOutMs: 30 })),
        [0, 1, 3].map(n => ({ source: `kenney/impact/footstep_carpet_00${n}.ogg`, startMs: 0, fadeInMs: 3, gainDb: [-11, -8], pitch: [-3, -1] })),
      ],
      // A quick heel on short pile, a dry thud with a small scuff.
      [
        [1, 3, 0].map(n => ({ source: `kenney/impact/footstep_carpet_00${n}.ogg`, startMs: 0, fadeInMs: 2, pitch: [-2, 0], holdMs: 90, decayMs: 35 })),
        [rug(5, 10), rug(3, 16)]
          .map(step => ({ ...step, pitch: [-1, 1], highpassHz: 180, gainDb: [-4, -2], holdMs: 80, decayMs: 40, durationMs: 230, fadeOutMs: 30 })),
      ],
    ],
  },
  'footstep-grass': [
    soft,
    leaves.map(leaf => ({ ...leaf, gainDb: leaf.gainDb.map(db => db - 6), holdMs: 93, lowpassHz: 7500 })),
    [{
      source: 'oga/owlish/Footsteps/grassy-footstep2.wav', startMs: [56, 76], fadeInMs: 4, pitch: [-2, 1],
      gainDb: [-7, -5], holdMs: 135, decayMs: 41,
    }],
  ],
  'footstep-leaves': {
    designs: [
      [
        boot.map(step => ({ ...step, lowpassHz: 2000, holdMs: 61, gainDb: -1 })),
        // The first take has the brittle crush, the second has the finer rustle as the sole rolls.
        [[10, 26], [30, 48]].map(startMs => ({
          source: 'oga/footsteps/leaves01.ogg', startMs, pitch: [-6, -2], lowpassHz: 9500, holdMs: 150, decayMs: 40,
        })),
        [{ source: 'oga/footsteps/leaves02.ogg', startMs: [0, 24], atMs: [14, 46], pitch: [-5, -2],
          gainDb: [-5, -3], lowpassHz: 9000, holdMs: 240, decayMs: 48 }],
      ],
      // A slow step into deep dry leaves.
      [
        [litter('dry_leaves_step_04', 3), litter('dry_leaves_step_03', 8), litter('dry_leaves_step_01', 2), litter('dry_leaves_step_05', 9)]
          .map(step => ({ ...step, pitch: [-2, 0.5], holdMs: 260, decayMs: 60, durationMs: 540, fadeOutMs: 90 })),
        boot.map(step => ({ ...step, lowpassHz: 2000, holdMs: 61, gainDb: [-3, -1] })),
      ],
      // Coming down hard on them, one heavy crunch.
      [
        [litter('dry_leaves_landing_01', 11), litter('dry_leaves_landing_05', 9), litter('dry_leaves_landing_04', 7), litter('dry_leaves_landing_03', 9)]
          .map(step => ({ ...step, pitch: [-1, 1], highpassHz: 90, holdMs: 210, decayMs: 60, durationMs: 460, fadeOutMs: 80 })),
        [litter('dry_leaves_step_02', 9), litter('dry_leaves_step_03', 8), litter('dry_leaves_step_01', 2)]
          .map(step => ({ ...step, pitch: [-3, -1], gainDb: [-5, -3], holdMs: 260, decayMs: 60, durationMs: 540, fadeOutMs: 90 })),
      ],
    ],
  },
  'footstep-gravel': [
    boot,
    [72, 95, 160].map(startMs => ({
      source: 'oga/footsteps/gravel.ogg', startMs, pitch: [-2, 0.5], gainDb: [-4, -2],
      highpassHz: 310, holdMs: 108, decayMs: 32,
    })),
    [1, 2, 3].map(n => ({
      source: `oga/foley-b/sfx100v2_stones_0${n}.ogg`, pitch: [-5, -3], gainDb: [-12, -9],
      lowpassHz: 8500, holdMs: 115, decayMs: 32,
    })),
  ],
};
