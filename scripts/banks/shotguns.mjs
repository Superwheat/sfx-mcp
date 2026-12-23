// Real shotguns. Times in ms point just before the contact named in the comment.
const shot = (id, startMs, options) => ({ source: `cc0/shotgun-shots/shotgun_${id}.flac`, startMs, ...options });
const pump = (id, startMs, options) => ({ source: `cc0/shotgun-pump/${id}.flac`, startMs, ...options });
const shell = (id, startMs, options) => ({ source: `cc0/shotgun-shell-loading/${id}.flac`, startMs, ...options });

const forest = options => shot('20ga_forest_shot_01', 6, options);
const pumpGun = options => [shot('uts15_shot_01', 20, options)];
// The recorders squashed these blasts flat. The decay gives them back their punch.
const doubleBarrel = options => [
  shot('beretta686_shot_01', 9), shot('beretta686_shot_02', 9), shot('beretta687_shot_01', 9), shot('beretta686_shot_03', 11), shot('beretta686_shot_04', 11),
].map(take => ({ ...take, ...options }));
const roll = options => [
  shot('range_shot_01', 5, { pitch: [-3, -1.5], lowpassHz: 3000 }), shot('field_shot_01', 8, { pitch: [-4, -2], lowpassHz: 3000, durationMs: 520, fadeOutMs: 330 }), forest({ pitch: [-1, 1], lowpassHz: 3000 }),
].map(take => ({ highpassHz: 90, durationMs: 1500, fadeOutMs: 700, ...take, ...options }));
// The muzzle crack alone. Both village shots slap off a wall 90 ms later, so they stop before it.
const crack = gainDb => [shot('12ga_village_shot_01', 12), shot('12ga_village_shot_02', 6), shot('beretta686_shot_02', 9), shot('field_shot_01', 8), shot('beretta687_shot_01', 9)]
  .map(take => ({ ...take, pitch: [-2, 0], gainDb, holdMs: 22, decayMs: 24, durationMs: 78, fadeOutMs: 24 }));
// Chest weight under the same blast.
const weight = gainDb => [
  shot('range_shot_01', 5, { pitch: [-2, 0], lowpassHz: 420 }),
  shot('uts15_shot_01', 20, { pitch: [-6, -4], lowpassHz: 450 }),
  forest({ pitch: [-7, -5], lowpassHz: 420 }),
].map(take => ({ ...take, highpassHz: 55, gainDb, holdMs: 120, decayMs: 100, durationMs: 520, fadeOutMs: 140 }));

// Fore-end stops, dulled, to give each stroke the mass of the gun behind it.
const stop = atMs => [
  pump('mossberg_590_rack_01', 100), pump('mossberg_590_rack_01', 374), pump('weatherby_pa08_pump_02', 186), pump('winchester_sxp_rack_01', 392),
].map(take => ({ ...take, atMs, pitch: [-8, -6], lowpassHz: 1300, gainDb: [-9, -6], holdMs: 22, decayMs: 30, durationMs: 140, fadeOutMs: 30 }));
// The shell coming to rest, dulled, on the same contact as the catch.
const seat = (takes, atMs) => takes.map(take => ({
  ...take, atMs, pitch: [-7, -5], lowpassHz: 1400, gainDb: [-9, -6], holdMs: 14, decayMs: 22, durationMs: 110, fadeOutMs: 25,
}));
// Each stroke starts in the slide of the action and ends on its stop. Entries are [recording, ms where the slide starts, ms to play];
// the back stroke rings until the gun's own next movement.
const strokes = ({ back, forth, backStop, forthStop, forthAt }) => [
  back.map(([id, startMs, durationMs]) => pump(id, startMs, { pitch: [-0.8, 0.4], gainDb: [-3, -1], durationMs, fadeOutMs: 70 })),
  forth.map(([id, startMs, durationMs = 330]) => pump(id, startMs, { atMs: forthAt, pitch: [-0.8, 0.4], durationMs, fadeOutMs: 90 })),
  stop(backStop), stop(forthAt + forthStop),
];

export default {
  'shotgun-shot': { designs: [
    // Pump gun firing slugs. The driest and heaviest.
    [
      pumpGun({ pitch: [-2, -0.5], holdMs: 130, decayMs: 130, fadeOutMs: 120 }),
      crack([-1, 1]),
      [weight([1, 2])[0], weight([1, 2])[2]],
      roll({ gainDb: [-13, -11] }),
    ],
    // Saiga 12 with buckshot. Blunt and close, rolling off into trees.
    [
      [shot('saiga12_shot_01', 20, { pitch: [-2.5, -1], gainDb: [1, 2], holdMs: 60, decayMs: 100, durationMs: 700, fadeOutMs: 200 })],
      crack([-3, -1]),
      [weight([0, 1])[1], weight([0, 1])[2], weight([0, 1])[0]],
      [roll({ gainDb: [-15, -13] })[2], roll({ gainDb: [-15, -13] })[1]],
    ],
    // Over-and-under in the open. A wide double-barrel boom.
    [
      doubleBarrel({ pitch: [-3.5, -1.5], gainDb: [1, 2], holdMs: 30, decayMs: 120, durationMs: 800, fadeOutMs: 250 }),
      crack([-5, -3]),
      [weight([0, 1])[2], weight([0, 1])[0], weight([0, 1])[1]],
      [roll({ gainDb: [-15, -13] })[1], roll({ gainDb: [-15, -13] })[0]],
    ],
    // Mossberg 500 between houses. A hard slap that stops fast.
    [
      [shot('mossberg500_shot_01', 18, { pitch: [-1.5, 0], holdMs: 35, decayMs: 55, durationMs: 420, fadeOutMs: 150 })],
      [shot('12ga_village_shot_02', 6), shot('12ga_village_shot_01', 12)].map(take => ({ ...take, pitch: [-3, -1.5], gainDb: [0, 1], holdMs: 60, decayMs: 60, fadeOutMs: 90 })),
      weight([1, 2]),
    ],
  ] },
  // Back, then forward. Every gun is worked hard, with a clack at the end of both strokes.
  'shotgun-pump': { designs: [
    // Mossberg 590, short and hard.
    strokes({ back: [['mossberg_590_rack_01', 88, 234]], forth: [['mossberg_590_rack_01', 330]], backStop: 14, forthStop: 46, forthAt: 210 }),
    // One gun cycled over and over, slammed at both ends.
    strokes({
      back: [['shotgun_cycle_01', 125, 250], ['shotgun_cycle_04', 37, 250], ['shotgun_cycle_02', 62, 250], ['shotgun_cycle_05', 30, 250], ['shotgun_cycle_03', 30, 210]],
      forth: [['shotgun_cycle_01', 418], ['shotgun_cycle_05', 310], ['shotgun_cycle_03', 275], ['shotgun_cycle_04', 307], ['shotgun_cycle_02', 366]],
      backStop: 78, forthStop: 84, forthAt: 250,
    }),
    // Mossberg 500 with a long, heavy slide.
    strokes({
      back: [['mossberg_500_pump_slow_01', 100, 330]], forth: [['mossberg_500_pump_slow_01', 640]], backStop: 8, forthStop: 8, forthAt: 240,
    }),
    // Remington 870 in a garage.
    strokes({
      back: [['remington_870_pump_01', 89, 280], ['remington_870_pump_02', 62, 280]],
      forth: [['remington_870_pump_01', 339, 480], ['remington_870_pump_02', 403, 480]], backStop: 100, forthStop: 97, forthAt: 262,
    }),
    // The Mossberg 500 again, slammed back and forward in one move.
    strokes({ back: [['mossberg_500_pump_fast_01', 114, 186]], forth: [['mossberg_500_pump_fast_01', 284]], backStop: 10, forthStop: 14, forthAt: 170 }),
    // Winchester twenty gauge, snappy.
    strokes({
      back: [['winchester_sxp_rack_01', 50, 200], ['winchester_sxp_rack_02', 46, 200]],
      forth: [['winchester_sxp_rack_01', 318, 162], ['winchester_sxp_rack_02', 334, 114]], backStop: 32, forthStop: 72, forthAt: 200,
    }),
    // Twelve gauge racked between two shots in a field.
    strokes({
      back: [['12ga_field_rack_01', 22, 240], ['12ga_field_rack_02', 6, 185]],
      forth: [['12ga_field_rack_01', 279, 290], ['12ga_field_rack_02', 236, 270]], backStop: 62, forthStop: 85, forthAt: 240,
    }),
  ] },
  // One shell thumbed up the tube: it slides in, the catch snaps behind it, the lifter drops back.
  'shotgun-load-shell': { designs: [
    // Weatherby. Slide and snap in one short push.
    [
      [shell('weatherby_pa08_shell_load_01', 542), shell('weatherby_pa08_shell_load_02', 430), shell('weatherby_pa08_shell_load_03', 534)]
        .map(take => ({ ...take, pitch: [-1.5, 0.5], durationMs: 255, fadeOutMs: 80 })),
      [shell('weatherby_pa08_shell_load_01', 826), shell('weatherby_pa08_shell_load_02', 704), shell('weatherby_pa08_shell_load_03', 804)]
        .map(take => ({ ...take, atMs: [245, 275], pitch: [-1.5, 0.5], gainDb: [-13, -10], durationMs: 110, fadeOutMs: 40 })),
      seat([shell('range_shotgun_shell_snap_01', 14), shell('shotgun_shell_load_02', 774)], 97),
    ],
    // A stiffer tube: a longer scrape of the hull, then a hard catch.
    [
      [shell('shotgun_shell_load_01', 370), shell('shotgun_shell_load_03', 732), shell('shotgun_shell_load_04', 1009)]
        .map(take => ({ ...take, pitch: [-2, 1], gainDb: [-10, -8], fadeInMs: 3, durationMs: 128, fadeOutMs: 14 })),
      [shell('shotgun_shell_load_01', 580), shell('shotgun_shell_load_02', 774), shell('shotgun_shell_load_03', 872), shell('shotgun_shell_load_04', 1144)]
        .map(take => ({ ...take, atMs: 124, pitch: [-1.5, 0.5], durationMs: 200, fadeOutMs: 60 })),
      [shell('shotgun_shell_load_01', 820), shell('shotgun_shell_load_02', 1004), shell('shotgun_shell_load_03', 1078), shell('shotgun_shell_load_04', 1340)]
        .map(take => ({ ...take, atMs: [315, 350], pitch: [-1.5, 0.5], gainDb: [-13, -10], durationMs: 130, fadeOutMs: 45 })),
      seat([shell('range_shotgun_shell_snap_01', 14), shell('weatherby_pa08_shell_load_01', 634)], 125),
    ],
    // A loose, chunky push with the catch well after it.
    [
      [shell('range_shotgun_shell_push_01', 90, { durationMs: 175 }), shell('range_shotgun_shell_push_02', 114, { durationMs: 176 })]
        .map(take => ({ ...take, pitch: [-1.5, 0.5], gainDb: [-4, -2], fadeOutMs: 70 })),
      [shell('range_shotgun_shell_snap_01', 13, { atMs: [160, 192], pitch: [-1.5, 0.5] })],
      seat([shell('weatherby_pa08_shell_load_02', 22), shell('shotgun_shell_load_03', 117), shell('shotgun_shell_load_04', 406)], 6),
    ],
  ] },
};
