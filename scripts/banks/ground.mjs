const shovel = (id, startMs, options) => ({ source: `cc0/shovel/${id}.flac`, startMs, ...options });
const match = (id, startMs, options) => ({ source: `cc0/match-strike/match_${id}.flac`, startMs, ...options });
const two = n => String(n).padStart(2, '0');
// The blade sliding into packed, stony earth.
const blade = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => shovel('shovel_dig_gravelly_dirt_' + two(n), 17));
// The load lifted and tipped off. The lift itself is quiet and carries the ear across to the landing.
const thrown = [[1, 330], [2, 380], [4, 295], [5, 220], [6, 270], [7, 250]]
  .map(([n, startMs]) => shovel('shovel_dig_and_throw_dirt_' + two(n), startMs, { atMs: [200, 280], pitch: [-2, 1], highpassHz: 110, gainDb: [-11, -8], fadeInMs: 120, durationMs: 640, fadeOutMs: 180 }));
// The head catching. Only the hiss of the flame, clear of any strike. Every design has its own.
const flare = (id, startMs, durationMs, options) => match(id, startMs, { durationMs, atMs: [18, 30], pitch: [-3, 0], fadeInMs: 45, fadeOutMs: 240, ...options });

export default {
  'shovel-dig': {
    designs: [
      // Dug and thrown in one movement, in loose dry soil.
      [
        [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => shovel('shovel_dig_and_throw_dirt_' + two(n), 27, { pitch: [-2, 1], fadeOutMs: 150 })),
        blade.map(take => ({ ...take, pitch: [-5, -2], lowpassHz: 1800, gainDb: [-6, -3], holdMs: 60, decayMs: 70, durationMs: 300, fadeOutMs: 60 })),
      ],
      // Pushed deep into stony ground, then the load tipped off.
      [
        blade.map(take => ({ ...take, pitch: [-2, 1], durationMs: 420, fadeOutMs: 120 })),
        thrown,
      ],
      // A short chop with the edge, turning up a clod.
      [
        [[1, 17], [2, 17], [4, 17], [3, 15], [5, 16]].map(([n, startMs]) => shovel('spade_chop_dirt_' + two(n), startMs, { pitch: [-2, 1], durationMs: 165, fadeOutMs: 70 })),
        blade.map(take => ({ ...take, pitch: [-4, -1], gainDb: [-6, -3], holdMs: 45, decayMs: 50, durationMs: 260, fadeOutMs: 60 })),
        thrown.map(take => ({ ...take, atMs: [70, 150], gainDb: [-13, -10] })),
      ],
    ],
  },
  'match-strike': {
    designs: [
      // A firm strike that catches at once and burns bright.
      [
        [match('strike_flare_01', 24, { durationMs: 850 })].map(take => ({ ...take, pitch: [-1.5, 1], fadeOutMs: 300 })),
        [flare('strike_studio_01', 200, 480, { gainDb: [-13, -10] }), flare('flare_burn_01', 60, 385, { gainDb: [-13, -10] })],
      ],
      // A quick flick on the box, then the head flares.
      [
        [match('strike_box_01', 50), match('strike_box_03', 26), match('strike_box_04', 34), match('strike_box_02', 45), match('strike_box_05', 17)]
          .map(take => ({ ...take, pitch: [-1.5, 1], durationMs: 800, fadeOutMs: 200 })),
        // The striker strip under the same flick.
        [match('strike_scrape_02', 38), match('strike_scrape_03', 16), match('strike_scrape_05', 40)]
          .map(take => ({ ...take, pitch: [-1, 2], gainDb: [-7, -4], holdMs: 30, decayMs: 22, durationMs: 100, fadeOutMs: 30 })),
        [flare('strike_scrape_05', 230, 640, { gainDb: [-9, -6] }), flare('strike_scrape_01', 125, 480, { gainDb: [-9, -6] }), flare('strike_studio_01', 200, 480, { gainDb: [-9, -6] })],
      ],
      // A longer drag along the strip before it lights.
      [
        [match('strike_scrape_01', 16, { durationMs: 900 }), match('strike_scrape_04', 6, { durationMs: 700 }), match('strike_scrape_05', 38, { durationMs: 1000 }), match('strike_scrape_03', 16, { durationMs: 900 }), match('strike_scrape_02', 16, { durationMs: 620 })]
          .map(take => ({ ...take, pitch: [-1.5, 1], fadeOutMs: 240 })),
        [flare('strike_flare_01', 190, 760, { atMs: [40, 55], gainDb: [-12, -9] }), flare('strike_flare_01', 420, 560, { atMs: [40, 55], gainDb: [-12, -9] })],
      ],
    ],
  },
};
