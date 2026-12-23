// Real rifles. Times in ms point just before the contact named in the comment.
const ar = (id, startMs, options) => ({ source: `cc0/rifle-ar15/ar15_${id}.flac`, startMs, ...options });
const ak = (id, startMs, options) => ({ source: `cc0/rifle-ak47/ak47_${id}.flac`, startMs, ...options });
const garand = (id, startMs, options) => ({ source: `cc0/rifle-m1-garand/m1_garand_${id}.flac`, startMs, ...options });
const bolt = (id, startMs, options) => ({ source: `cc0/rifle-bolt-action/${id}.flac`, startMs, ...options });
const sleeve = (durationMs) => [120, 330].map(startMs => ({
  source: 'cc0/jacket-movement/jacket_move_05.flac', startMs, atMs: 30, durationMs, pitch: [-1, 1], gainDb: [-23, -20], fadeInMs: 40, fadeOutMs: 220,
}));
const all = (takes, options) => takes.map(take => ({ ...take, ...options }));

// Steel stopping steel, dulled: the mass of the rifle under a slam.
const mass = (atMs, gainDb = [-8, -5]) => all([
  garand('slide_forward_01', 82), garand('bolt_home_01', 66), garand('bolt_home_02', 70), bolt('mosin_nagant_close_01', 121),
], { atMs, pitch: [-7, -5], lowpassHz: 1300, gainDb, holdMs: 24, decayMs: 32, durationMs: 150, fadeOutMs: 35 });
// The heel of the hand behind a magazine.
const palm = (atMs, gainDb = [-8, -5]) => all([
  garand('clip_in_02', 65), bolt('sauer_404_magazine_click_01', 16), ar('catch_click_01', 12),
], { atMs, pitch: [-8, -6], lowpassHz: 1200, gainDb, holdMs: 14, decayMs: 24, durationMs: 110, fadeOutMs: 25 });

// The snap of a magazine locking in, and the scrape of one moving in the well: the last stretch before the snap, or a longer pull.
const snap = {
  a: ar('magazine_in_01', 127), b: ar('magazine_in_02', 165, { durationMs: 190 }), c: ar('magazine_in_03', 57), d: ar('magazine_in_04', 112, { durationMs: 115 }),
};
const scrape = {
  a: ar('magazine_in_01', 62, { durationMs: 64 }), b: ar('magazine_in_02', 100, { durationMs: 64 }), d: ar('magazine_in_04', 46, { durationMs: 64 }),
};
const pull = {
  a: ar('magazine_in_01', 16, { durationMs: 108 }), b: ar('magazine_in_02', 40, { durationMs: 122 }), d: ar('magazine_in_04', 14, { durationMs: 96 }),
};
const button = (gainDb = [-7, -4]) => all([
  ar('catch_click_01', 12), ar('catch_click_02', 25), bolt('sauer_404_magazine_click_02', 18),
], { pitch: [-1, 1], gainDb, durationMs: 110, fadeOutMs: 40 });
const slide = (takes, atMs, options) => all(takes, { atMs, pitch: [-1.5, 0], gainDb: [-13, -10], fadeInMs: 6, fadeOutMs: 12, ...options });
const seated = (takes, atMs, options) => takes.map(take => ({ atMs, pitch: [-1.5, 0.5], gainDb: [-3, -1], durationMs: 300, fadeOutMs: 110, ...take, ...options }));

// One bolt worked open and closed. The four contacts come from the same rifle.
const action = ({ lift, back, backStop, forward, forwardStop, down, at }) => [
  [{ gainDb: [-7, -5], fadeOutMs: 40, ...lift, atMs: 0 }],
  [{ gainDb: [-3, -1], fadeOutMs: 90, ...back, atMs: at[0] }],
  [{ fadeOutMs: 80, ...forward, atMs: at[1] }],
  [{ gainDb: [-3, -1], fadeOutMs: 120, ...down, atMs: at[2] }],
].map(pool => all(pool, { pitch: [-0.7, 0.5] })).concat([mass(at[0] + backStop, [-10, -7]), mass(at[1] + forwardStop)]);

export default {
  // Magazine out, magazine in, then the bolt.
  'rifle-reload': { designs: [
    // AR-15 with the charging handle pulled and let go.
    [
      button(),
      [ar('magazine_out_01', 248, { atMs: 50, pitch: [-1, 0.5], gainDb: [-8, -6], durationMs: 290, fadeOutMs: 170 })],
      slide([scrape.a, scrape.b, scrape.d], 538),
      seated([snap.a, snap.b, snap.c, snap.d], 600), palm(601), sleeve(1250),
      all([
        ar('charging_handle_01', 48, { durationMs: 260 }), ar('charging_handle_02', 62, { durationMs: 260 }), ar('handle_pull_01', 27, { durationMs: 270 }),
      ], { atMs: 905, pitch: [-1, 0.5], gainDb: [-5, -3], fadeOutMs: 80 }),
      all([ar('charging_handle_01', 400), ar('charging_handle_02', 541), ar('charge_full_01', 289)],
        { atMs: 1190, pitch: [-1, 0.5], durationMs: 420, fadeOutMs: 160 }),
      all([ar('bolt_release_01', 38), ar('bolt_release_02', 12), ar('bolt_release_03', 31)],
        { atMs: 1190, pitch: [-2, -0.5], gainDb: [-6, -4], durationMs: 380, fadeOutMs: 160 }),
      mass(1192),
    ],
    // AK-47: the magazine rocks out and in, then the handle is racked hard.
    [
      button(),
      slide([pull.d, pull.b], 45, { pitch: [-3.5, -2], gainDb: [-9, -7], fadeOutMs: 90 }), sleeve(1250),
      all([ar('catch_click_02', 25), bolt('sauer_404_magazine_click_02', 18)], { atMs: 470, pitch: [-4, -2.5], gainDb: [-11, -9], durationMs: 90, fadeOutMs: 35 }),
      seated([snap.b, snap.d, snap.a], 590, { pitch: [-4, -2.5] }), palm(591, [-6, -4]),
      all([ak('handle_pull_01', 12, { durationMs: 330 }), ak('charge_full_02', 28, { durationMs: 330 })],
        { atMs: 900, pitch: [-1, 0.5], gainDb: [-3, -1], fadeOutMs: 110 }),
      all([ak('handle_release_01', 9), ak('charge_full_02', 603)], { atMs: 1200, pitch: [-1, 0.5], durationMs: 460, fadeOutMs: 200 }),
      mass(1206),
    ],
    // AR-15 run dry: the bolt is locked back and only has to be released.
    [
      button(),
      slide([pull.a, pull.b], 42, { gainDb: [-9, -7], fadeOutMs: 90 }), sleeve(1000),
      slide([scrape.d, scrape.b], 458),
      seated([snap.c, snap.a, snap.d], 520), palm(521),
      all([ar('bolt_release_01', 38), ar('bolt_release_02', 12), ar('bolt_release_03', 31)],
        { atMs: 880, pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 160 }),
      mass(885),
    ],
    // Hunting rifle with a box magazine and a bolt.
    [
      all([bolt('sauer_404_magazine_click_02', 18)], { pitch: [-1, 1], gainDb: [-5, -3], durationMs: 110, fadeOutMs: 40 }),
      slide([pull.a, pull.d], 40, { pitch: [-5, -3.5], gainDb: [-11, -9], fadeOutMs: 90 }), sleeve(1300),
      seated([bolt('sauer_404_magazine_click_01', 16)], 480, { durationMs: 105, fadeOutMs: 40 }), palm(481, [-6, -4]),
      [bolt('sniper_rifle_bolt_back_01', 40, { durationMs: 120 }), bolt('mauser_k98_open_01', 20, { durationMs: 110 })]
        .map(take => ({ ...take, atMs: 780, pitch: [-0.7, 0.5], gainDb: [-5, -3], fadeOutMs: 40 })),
      [bolt('sniper_rifle_bolt_back_02', 104, { durationMs: 240 }), bolt('mauser_k98_open_01', 446, { durationMs: 240 })]
        .map(take => ({ ...take, atMs: 880, pitch: [-0.7, 0.5], gainDb: [-2, 0], fadeOutMs: 90 })),
      [bolt('sniper_rifle_bolt_forward_01', 72, { atMs: 1120, durationMs: 104 }), bolt('mauser_k98_close_01', 78, { atMs: 1113, durationMs: 180 })]
        .map(take => ({ ...take, pitch: [-0.7, 0.5], fadeOutMs: 50 })),
      [bolt('mosin_nagant_close_01', 120, { atMs: 1165, pitch: [-1.5, 0], gainDb: [-4, -2], durationMs: 180, fadeOutMs: 90 })], mass(1166),
      [bolt('sniper_rifle_bolt_forward_01', 312, { durationMs: 170 }), bolt('mauser_k98_close_01', 444, { durationMs: 330 })]
        .map(take => ({ ...take, atMs: 1330, pitch: [-0.7, 0.5], gainDb: [-2, 0], fadeOutMs: 90 })),
    ],
  ] },
  // Handle up, bolt back to its stop, forward again, handle down.
  'rifle-bolt': { designs: [
    // Mauser K98. Clean, hard stops.
    action({
      lift: bolt('mauser_k98_open_01', 20, { durationMs: 110 }), back: bolt('mauser_k98_open_01', 376, { durationMs: 290 }), backStop: 104,
      forward: bolt('mauser_k98_close_01', 78, { durationMs: 200 }), forwardStop: 55,
      down: bolt('mauser_k98_close_01', 444, { durationMs: 330 }), at: [100, 420, 610],
    }),
    // Mosin-Nagant. Heavy and loud.
    action({
      lift: bolt('mosin_nagant_open_01', 18, { durationMs: 170 }), back: bolt('mosin_nagant_open_01', 394, { durationMs: 280 }), backStop: 78,
      forward: bolt('mosin_nagant_close_01', 74, { durationMs: 260 }), forwardStop: 49,
      down: bolt('mosin_nagant_close_01', 860, { durationMs: 260 }), at: [140, 440, 640],
    }),
    // Lee-Enfield. Short travel, loose fit.
    action({
      lift: bolt('enfield_303_open_01', 72, { durationMs: 120 }), back: bolt('enfield_303_open_01', 860, { durationMs: 240 }), backStop: 48,
      forward: bolt('enfield_303_close_01', 8, { durationMs: 230 }), forwardStop: 56,
      down: bolt('enfield_303_close_01', 648, { durationMs: 300 }), at: [120, 390, 600],
    }),
    // Modern sniper rifle. Tight clicks.
    action({
      lift: bolt('sniper_rifle_bolt_back_01', 40, { durationMs: 170 }), back: bolt('sniper_rifle_bolt_back_02', 104, { durationMs: 240 }), backStop: 30,
      forward: bolt('sniper_rifle_bolt_forward_01', 72, { durationMs: 104 }), forwardStop: 48,
      down: bolt('sniper_rifle_bolt_forward_01', 312, { durationMs: 170 }), at: [150, 410, 590],
    }),
  ] },
  // Up the well, then the catch.
  'rifle-magazine-insert': { designs: [
    // AR-15. Steel catch on a loaded magazine.
    [
      slide([scrape.b, scrape.d], 0, { gainDb: [-9, -7], fadeInMs: 1 }),
      seated([snap.a, snap.c, snap.b, snap.d], 60, { gainDb: 0 }), palm(61),
    ],
    // Slapped home with the hand.
    [
      seated([snap.d, snap.b, snap.c, snap.a], 0, { pitch: [-3, -1.5], gainDb: 0 }), palm(1, [-3, -1]),
      all([garand('clip_in_01', 24), garand('clip_in_02', 64)], { atMs: 0, pitch: [-3, -1], gainDb: [-8, -5], durationMs: 22, fadeOutMs: 10 }),
    ],
    // Hunting rifle. One light, sharp click.
    [
      slide([scrape.a, scrape.d], 0, { pitch: [-5, -3.5], gainDb: [-10, -8], fadeInMs: 1 }),
      all([bolt('sauer_404_magazine_click_01', 16), bolt('sauer_404_magazine_click_02', 18)], { atMs: 60, pitch: [-1.5, 0.5], durationMs: 110, fadeOutMs: 45 }),
      palm(61, [-5, -3]),
    ],
  ] },
};
