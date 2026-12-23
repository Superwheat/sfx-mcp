// Windows of real wood fires that hold no single loud pop, so nothing marks the repeat.
const fire = (id, startMs, options) => ({ source: `cc0/campfire/${id}_01.flac`, startMs, durationMs: 9100, fadeInMs: 20, fadeOutMs: 20, ...options });
const calm = n => ({ source: `cc0/campfire/calm_log_fire_0${n}.flac`, startMs: [0, 1700], durationMs: 9100, fadeInMs: 20, fadeOutMs: 20 });

export default {
  campfire: {
    loopMs: 8000,
    designs: [
      // Dry pine logs, close: steady snapping over a low flame.
      [
        [fire('pine_log_fire', [0, 2000]), fire('pine_log_fire', [3500, 5500])],
        [1, 2, 3].map(n => ({ ...calm(n), gainDb: [-8, -5] })),
      ],
      // A bigger fire of dry wood: quick crackling over a low roar.
      [
        [fire('dry_wood_fire', [0, 3000]), fire('dry_wood_fire', [5000, 8000])],
        // Lowpassed because this fire hisses once above 4 kHz, which would mark the repeat.
        [fire('roaring_log_fire', [100, 3500], { lowpassHz: 1200, gainDb: [-8, -6] })],
      ],
      // A small fire late in the evening.
      [
        [1, 2, 3].map(calm),
        [fire('dry_wood_fire', [0, 5500], { gainDb: [-11, -8] })],
      ],
    ],
  },
};
