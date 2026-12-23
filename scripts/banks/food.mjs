const food = (id, startMs, options) => ({ source: `cc0/eating/${id}.flac`, startMs, ...options });
const drink = (id, startMs, options) => ({ source: `cc0/drinking/${id}.flac`, startMs, ...options });
const swallow = (who, n, startMs) => drink(`${who}_swallow_0${n}`, startMs, { pitch: [-1.5, 1], fadeOutMs: 100 });
// A later swallow, let in 120 ms early so it rises out of the room instead of switching on.
const after = (take, [from, to], gainDb) => ({ ...take, startMs: take.startMs - 120, atMs: [from - 120, to - 120], fadeInMs: 80, gainDb });
// A stretch of natural chewing by one eater. Its first chew is 280 ms in: the quiet before it starts under the bite's tail,
// so the pause is the recording's own and the jaw keeps its real pace.
const chewing = (stem, ids, [from, to], options) => ids.map(id => food(`${stem}_chewing_${String(id).padStart(2, '0')}`, 5, {
  atMs: [from - 275, to - 275], pitch: [-1.5, 1], fadeInMs: 120, fadeOutMs: 90, ...options,
}));

export default {
  'eat-crunchy': {
    designs: [
      // An apple: the skin cracks, then juicy chews.
      [
        [food('apple_bite_full_01', 26, { durationMs: 230 }), food('apple_bite_01', 284, { durationMs: 230 }), food('apple_bite_close_01', 386, { durationMs: 230 })]
          .map(take => ({ ...take, pitch: [-2, 1], fadeOutMs: 70 })),
        chewing('apple', [2, 1, 3], [400, 470], { highpassHz: 160, gainDb: [-9, -6] }),
      ],
      // A carrot: one clean snap, then hard crunches.
      [
        [food('carrot_bite_02', 154, { durationMs: 200 }), food('carrot_bite_01', 246, { durationMs: 260 }), food('carrot_bite_03', 72, { durationMs: 330 }), food('carrot_bite_04', 106, { durationMs: 320 })]
          .map(take => ({ ...take, pitch: [-2, 1], fadeOutMs: 80 })),
        chewing('carrot', [1, 3, 2, 4], [450, 530], { gainDb: [-7, -4] }),
      ],
      // A crusty loaf: the crust shatters and keeps crackling between the teeth.
      [
        [
          food('crusty_bread_bite_06', 132), food('baguette_crust_bite_01', 305), food('crusty_bread_bite_03', 30), food('crusty_bread_bite_04', 95), food('crusty_bread_bite_05', 66),
        ].map(take => ({ ...take, pitch: [-2, 1], durationMs: 430, fadeOutMs: 190 })),
        // The soft crumb giving way under the crust.
        [food('soft_bread_press_01', 90), food('soft_bread_press_02', 48)].map(take => ({ ...take, pitch: [-3, -1], lowpassHz: 1800, gainDb: [-9, -6], durationMs: 380, fadeOutMs: 160 })),
        chewing('crusty_bread', [3, 5, 1, 6, 4, 2], [560, 640], { gainDb: [-9, -6] }),
      ],
    ],
  },
  'eat-soft': {
    designs: [
      // Bread: the crumb tears, then slow muffled chews.
      [
        [food('bread_bite_tear_01', 255, { durationMs: 130 }), food('bread_bite_tear_02', 33, { durationMs: 120 })].map(take => ({ ...take, pitch: [-2, 1], gainDb: -3, fadeOutMs: 40 })),
        [food('soft_bread_press_01', 90, { durationMs: 380 }), food('soft_bread_press_02', 262, { durationMs: 360 })].map(take => ({ ...take, pitch: [-2, 0], gainDb: [-5, -3], fadeOutMs: 150 })),
        chewing('soft_bread', [2, 1, 7, 10, 9], [510, 580], { gainDb: [-6, -4] }),
      ],
      // Ripe fruit: teeth sink in with one soft squish, then moist chews.
      [
        [food('banana_squish_01', 322, { pitch: [-5, -3], durationMs: 170, fadeOutMs: 90 })],
        [food('soft_bread_chew_01', 8), food('soft_bread_chew_02', 8)].map(take => ({ ...take, atMs: 0, pitch: [-1.5, 1], gainDb: [-5, -3], fadeOutMs: 45 })),
        chewing('apple', [1, 3, 2], [420, 490], { highpassHz: 160, gainDb: [-6, -3] }),
      ],
      // A full mouthful pressed once, then short chews.
      [
        [food('soft_bread_press_02', 48, { durationMs: 560 }), food('soft_bread_chew_03', 90), food('soft_bread_press_01', 90, { durationMs: 480 })]
          .map(take => ({ ...take, pitch: [-2, 1], fadeOutMs: 120 })),
        chewing('soft_bread', [4, 8, 3, 6, 5], [620, 690], { gainDb: [-6, -4] }),
      ],
    ],
  },
  // Each design is one person drinking, so the swallows and the breath belong together.
  drink: {
    designs: [
      // Three long pulls from a bottle.
      [
        [swallow('bottle', 1, 162), swallow('bottle', 6, 280)],
        [swallow('bottle', 4, 320), swallow('bottle', 2, 158)].map(take => after(take, [520, 580], [-3, 0])),
        [swallow('bottle', 5, 273), swallow('bottle', 3, 318)].map(take => after(take, [1070, 1140], [-4, -1])),
        [drink('bottle_breath_out_01', 5)].map(take => ({ ...take, atMs: [1530, 1600], pitch: [-1, 1], gainDb: [-21, -18], fadeInMs: 90, durationMs: 750, fadeOutMs: 350 })),
      ],
      // Two swallows from a flask and a breath.
      [
        [{ ...swallow('flask', 1, 166), gainDb: [-1, 0] }],
        [swallow('flask', 2, 180), swallow('flask', 3, 172)].map(take => after(take, [590, 630], [-3, 0])),
        [drink('flask_breath_out_01', 30)].map(take => ({ ...take, atMs: [960, 1010], pitch: [-1, 0.5], gainDb: [-16, -13], fadeInMs: 60, durationMs: 700, fadeOutMs: 300 })),
      ],
      // Two quick gulps, small and close.
      [
        [drink('sip_and_swallow_01', 18, { durationMs: 480 })].map(take => ({ ...take, pitch: [-1.5, 1], fadeOutMs: 90 })),
        [drink('sip_breath_out_01', 60)].map(take => ({ ...take, atMs: [440, 510], pitch: [-1, 0.5], gainDb: [-17, -14], highpassHz: 90, fadeInMs: 80, durationMs: 700, fadeOutMs: 380 })),
      ],
      // Two gulps from the bottle, one after the other.
      [
        [swallow('bottle', 5, 273), swallow('bottle', 3, 318), swallow('bottle', 2, 158)].map(take => ({ ...take, gainDb: [-2, 0] })),
        [swallow('bottle', 1, 162), swallow('bottle', 6, 280), swallow('bottle', 4, 320)].map(take => after(take, [520, 580], 0)),
        [drink('bottle_breath_out_02', 10)].map(take => ({ ...take, atMs: [960, 1040], pitch: [-1, 1], gainDb: [-22, -19], fadeInMs: 120, durationMs: 800, fadeOutMs: 400 })),
      ],
    ],
  },
  'flask-open': {
    designs: [
      // The cap of a hip flask unscrewed and lifted.
      [[drink('flask_cap_01', 10, { durationMs: 560, pitch: [-1, 1], fadeOutMs: 120 })]],
      // Turned loose in one go.
      [[drink('flask_cap_02', 15, { durationMs: 420, pitch: [-1, 1], fadeOutMs: 120 })]],
      [[drink('flask_cap_03', 15, { durationMs: 420, pitch: [-1, 1], fadeOutMs: 120 })]],
    ],
  },
};
