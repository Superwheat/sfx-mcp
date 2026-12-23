// Firearms the project does not have yet: revolvers, break-action shotguns, automatic and heavy weapons,
// flares, grenades, passing and striking bullets, and gun handling. Every layer is a real recording.
// Times in ms point just before the contact named in the comment.
const file = pack => (id, startMs, options) => ({ source: `cc0/guns2-${pack}/${id}.flac`, startMs, ...options });
const revolver = file('revolver');
const brass = (id, startMs, options) => ({ source: `cc0/brass-casings/brass_${id}.flac`, startMs, ...options });
const all = (takes, options) => takes.map(take => ({ ...options, ...take }));

// The frame in the hand, under one contact of a mechanism.
const frame = (atMs, gainDb = [-12, -9]) => all([
  revolver('seat_click_03', 37), revolver('close_magnum_01', 50), revolver('set_down_on_table_01', 355),
], { atMs, gainDb, pitch: [-6, -4], lowpassHz: 1500, holdMs: 14, decayMs: 26 });
// One tooth of the cylinder ratchet.
const tooth = (atMs, gainDb) => all([
  revolver('cylinder_click_01', 13), revolver('cylinder_click_02', 13), revolver('cylinder_click_03', 15),
  revolver('cylinder_click_04', 16), revolver('cylinder_click_05', 13),
], { atMs, gainDb, pitch: [-0.8, 0.8] });
const oldTooth = (atMs, gainDb) => all([
  revolver('cylinder_click_old_west_01', 9), revolver('cylinder_click_old_west_02', 11), revolver('cylinder_click_old_west_03', 14),
], { atMs, gainDb, pitch: [-0.8, 0.8], fadeOutMs: 60 });

// A cylinder losing speed: each gap a little longer than the last, each click a little softer.
const runDown = Array.from({ length: 17 }, (_, i) => [Math.round(130 + Array.from({ length: i }, (_, k) => 29 * 1.13 ** k + (k * 5 % 3 - 1) * 2).reduce((a, b) => a + b, 0)), -1 - i * 0.3]);

// Gunfire. One blast is a lead, the muzzle crack of another gun, chest weight, and a little open air behind it, all on one contact.
const sixgun = file('revolver-shots');
const shotgun = (id, startMs, options) => ({ source: `cc0/shotgun-shots/shotgun_${id}.flac`, startMs, ...options });
const nox = (options, takes = [1, 2, 3, 4, 5, 6, 7]) => takes.map(n => sixgun(`revolver_close_wall_shot_0${n}`, [0, 2, 14, 9, 10, 10, 16, 12][n], options));
const crack = (gainDb, options) => all([
  sixgun('colt_peacemaker_shot_01', 12), shotgun('12ga_village_shot_02', 6), shotgun('field_shot_01', 8),
], { gainDb, pitch: [-1.5, 0.5], holdMs: 18, decayMs: 22, durationMs: 72, fadeOutMs: 22, ...options });
const weight = (gainDb, options) => all([
  shotgun('range_shot_01', 5, { pitch: [-2, 0] }), shotgun('uts15_shot_01', 20, { pitch: [-5, -3] }), sixgun('revolver_close_wall_shot_07', 12, { pitch: [-6, -4] }),
], { gainDb, highpassHz: 55, lowpassHz: 430, holdMs: 90, decayMs: 80, durationMs: 460, fadeOutMs: 130, ...options });
const roll = (gainDb, options) => all([
  shotgun('20ga_forest_shot_01', 6, { pitch: [-1, 1] }), shotgun('range_shot_01', 5, { pitch: [-2, 0] }), shotgun('field_shot_01', 8, { pitch: [-3, -1], durationMs: 520, fadeOutMs: 330 }),
], { gainDb, highpassHz: 90, lowpassHz: 3200, durationMs: 1300, fadeOutMs: 700, ...options });

// Automatic fire. A real burst leads, and every round in it gets its own weight on the same contact.
const hinge = file('break-action');
const shellIn = (id, startMs, options) => ({ source: `cc0/shotgun-shell-loading/${id}.flac`, startMs, ...options });
const shell = file('shell-loading');
const boltAction = (id, startMs, options) => ({ source: `cc0/rifle-bolt-action/${id}.flac`, startMs, ...options });
// Two heavy barrels coming to a stop, dulled.
const barrels = (atMs, gainDb) => all([
  hinge('single_barrel_close_01', 149), boltAction('mauser_k98_close_01', 444), hinge('side_by_side_close_02', 16), revolver('set_down_on_table_01', 355),
], { atMs, gainDb, pitch: [-7, -5], lowpassHz: 1400, holdMs: 26, decayMs: 34, durationMs: 170, fadeOutMs: 40 });
const heavy = file('heavy-guns');
const whine = file('bullet-flyby');
const grenade = file('grenade');
const rocket = file('rockets');
const powder = file('black-powder');
const split = (id, startMs, options) => ({ source: `cc0/axe-chop/axe_chop_${id}.flac`, startMs, ...options });
const splinters = (id, startMs, options) => ({ source: `cc0/tree-fall/${id}.flac`, startMs, ...options });
const panel = file('wood-crack');
const board = (id, startMs, options) => ({ source: `cc0/wood-strikes/${id}.flac`, startMs, ...options });
const plate = file('steel-plate');
const metal = (id, startMs, options) => ({ source: `cc0/metal/${id}.flac`, startMs, ...options });
// The lead flattening on the plate: a tiny hard spit on top of the clang.
const spit = gainDb => all(hitRock, { gainDb, pitch: [-2, 1], holdMs: 6, decayMs: 9, durationMs: 60, fadeOutMs: 15 });
const ammo = file('ammo');
const links = (n, startMs, options) => ({ source: `cc0/chainmail/chainmail_handle_0${n}.flac`, startMs, ...options });
// Loose rounds jumping against each other.
const loose = (atMs, gainDb, options) => all([
  ammo('rifle_cartridges_clang_01', 200), ammo('rifle_cartridges_clang_03', 212), ammo('rifle_cartridges_clang_04', 336), ammo('rifle_cartridges_clang_05', 452),
], { atMs, gainDb, pitch: [-2, 0], durationMs: 420, fadeOutMs: 260, ...options });
const swing = (id, startMs, options) => ({ source: `fsd50k/whoosh-swoosh-swish/${id}.wav`, startMs, ...options });
const sleeve = (id, startMs, options) => ({ source: `cc0/jacket-movement/${id}.flac`, startMs, ...options });
// The safety lever springing off as the hand lets go.
const lever = (atMs, gainDb) => [grenade('lever_flies_off_and_lands_01', 8, { atMs, gainDb, pitch: [0, 2], durationMs: 190, fadeOutMs: 120 })];
const water = file('small-splashes');
const snow = file('snowballs');
// Packed ground giving way under the hit.
const ground = (id, startMs, options) => ({ source: `cc0/dirt-strikes/${id}.flac`, startMs, ...options });
const packed = gainDb => all([ground('rock_hit_dirt_01', 9), ground('rock_hit_dirt_03', 8)], { gainDb, pitch: [-2, 0], durationMs: 180, fadeOutMs: 100 });
const flesh = file('flesh-hits');
const body = (id, startMs, options) => ({ source: `cc0/body-blows/${id}.flac`, startMs, ...options });
// The thump of the body behind a hit.
const chest = gainDb => all([body('fist_on_flesh_01', 19), body('fist_on_flesh_02', 8), body('fist_on_flesh_06', 8)], { gainDb, pitch: [-2, 0], durationMs: 170, fadeOutMs: 90 });
const pane = file('window-smash');
const gunClick = (id, options) => ({ source: `cc0/pistol-glock19/${id}.flac`, startMs: 7, ...options });
const hand = file('gun-handling');
// The loose parts of a pistol jumping in the frame.
const rattle = (atMs, gainDb, options) => all([
  revolver('seat_click_01', 17), revolver('seat_click_04', 97), revolver('cock_magnum_02', 191), revolver('hammer_fall_single_action_02', 29),
], { atMs, gainDb, pitch: [-3, 0], durationMs: 110, fadeOutMs: 60, ...options });
const flare = file('flares');
const stone = (id, startMs, options) => ({ source: `cc0/stone/${id}.flac`, startMs, ...options });
const steel = (id, startMs, options) => ({ source: `cc0/steel-strikes/${id}.flac`, startMs, ...options });
// A small, solid lump of iron meeting stone.
const lump = (atMs, gainDb) => [
  all([steel('steel_on_steel_02', 7), steel('steel_on_steel_04', 9), steel('steel_on_steel_09', 7), steel('steel_on_steel_05', 8)], { atMs, gainDb: [gainDb - 1, gainDb + 1], pitch: [-1, 1], holdMs: 25, decayMs: 45, durationMs: 220, fadeOutMs: 90 }),
  all([stone('stone_sphere_hit_03', 5), stone('stone_sphere_hit_04', 5), stone('rock_throw_on_rock_pile_06', 5), stone('rock_throw_on_rock_pile_08', 4)], { atMs, gainDb: [gainDb - 1, gainDb + 1], pitch: [-4, -2], durationMs: 150, fadeOutMs: 70 }),
];
const hitRock = [['01', 9], ['02', 6], ['04', 7]].map(([n, ms]) => ({ source: `cc0/stone-strikes/washer_ricochet_off_rock_${n}.flac`, startMs: ms }));
const auto = file('automatic');
const rifle = file('rifles');
const rounds = (count, gapMs, firstMs, takes, options) => Array.from({ length: count }, (_, i) => all(takes, { atMs: firstMs + i * gapMs, ...options }));
const snap = [
  sixgun('colt_peacemaker_shot_01', 12), rifle('ak47_close_shot_02', 9, { highpassHz: 160, holdMs: 7, decayMs: 7, durationMs: 34 }), shotgun('field_shot_01', 8), rifle('ak47_close_shot_04', 11, { highpassHz: 160, holdMs: 7, decayMs: 7, durationMs: 34 }),
];
const thump = [shotgun('range_shot_01', 5, { pitch: [-1, 1] }), shotgun('uts15_shot_01', 20, { pitch: [-4, -2] }), sixgun('revolver_close_wall_shot_07', 12, { pitch: [-5, -3] })];

// Single rounds out of the long bursts, each up to the next one.
const akRounds = [10, 118, 221, 330, 434, 542, 647, 752, 860].map(ms => auto('ak47_burst_01', ms - 2, { durationMs: 118, fadeOutMs: 14 }));
// Shots heard from far off, each with its own echo out of the woods.
const far = file('far-gunfire');
const farShots = [[1, 6], [2, 4], [3, 6], [4, 4], [5, 4], [6, 4]].map(([n, ms]) => far(`far_shot_in_woods_0${n}`, ms, { highpassHz: 90, fadeOutMs: 800 }));
const farShot = (n, atMs, gainDb, pan = 0) => [{ ...farShots[n], atMs, gainDb, pan, pitch: [-0.4, 0.4] }];
// The same shot on both sides of the loop point, so its echo rings on across it.
const farAcross = (n, atMs, loopMs, gainDb, pan) => [atMs, atMs + loopMs].map(ms => [{ ...farShots[n], atMs: ms, gainDb, pan }]);
// Automatic fire at the same distance: one real shot after another, their echoes running together.
const farBurst = (first, count, gapMs, atMs, gainDb, pan) => Array.from({ length: count }, (_, i) => farShot((first + i) % 6, atMs + i * gapMs + [0, 3, -2, 4, 1, -3][i % 6], [gainDb - 1.5, gainDb], pan));
// A cannon beyond the hills.
const farCannon = (atMs, gainDb, pitch, pan) => [heavy('cannon_boom_afar_01', 2, { atMs, gainDb, pitch, pan, highpassHz: 38, lowpassHz: 9000, durationMs: 2500, fadeOutMs: 1100 })];
const gatlingRounds = [
  [1099, 140], [1242, 128], [1373, 144], [1520, 148], [1671, 133], [1807, 123], [1933, 152], [2088, 150], [2241, 166], [2412, 166], [2582, 142], [2728, 142], [2873, 134], [3010, 153], [3166, 142],
  [3311, 133], [3447, 166], [3631, 158], [3792, 137], [3932, 166], [4102, 156], [4261, 138], [4402, 151], [4556, 166], [4759, 142], [4904, 126], [5032, 151], [5186, 136], [5324, 166], [5496, 166],
].map(([ms, durationMs]) => auto('gatling_long_burst_01', ms, { durationMs, fadeOutMs: 20 }));
const fiftyRounds = [[23, 106], [132, 128], [264, 119], [386, 128], [517, 131], [651, 131], [785, 128], [917, 125], [1045, 132], [1179, 140]]
  .map(([ms, durationMs]) => auto('fifty_cal_burst_01', ms, { durationMs, fadeOutMs: 20 }));
const turn = (pool, n) => [...pool.slice(n % pool.length), ...pool.slice(0, n % pool.length)];
// A steady roar only three seconds long, relaid four times from different places with long overlaps.
const loops = file('automatic-loops');
const roar = (id, lengthMs, gainDb, options) => [0, 1, 2, 3, 4].map(i => [loops(id, [20, 70, 10, 90, 40][i], {
  atMs: i * (lengthMs - 900), durationMs: lengthMs, gainDb, fadeInMs: i ? 900 : 10, fadeOutMs: 900, ...options,
})]);
// A loop of single rounds. They run a second past the loop point, where other rounds meet the first ones on the same beat.
const firing = ({ gapMs, loopMs, lead, weightDb, snapDb, rollDb }) => {
  const beats = Array.from({ length: Math.ceil((loopMs + 1100) / gapMs) }, (_, i) => i * gapMs + ((i % Math.round(loopMs / gapMs)) * 7 % 5 - 2) * 0.9 + 2);
  return [
    ...beats.map((atMs, i) => turn(lead, i * 5).map(take => ({ ...take, atMs, gainDb: [-1.5, 0], pitch: [-0.3, 0.3] }))),
    ...beats.map((atMs, i) => all(turn(thump, i), { atMs, gainDb: weightDb, highpassHz: 50, lowpassHz: 340, holdMs: 30, decayMs: 32, durationMs: 150, fadeOutMs: 40 })),
    ...beats.map((atMs, i) => all(turn(snap, i), { atMs, gainDb: snapDb, pitch: [-2, 0], holdMs: 10, decayMs: 14, durationMs: 56, fadeOutMs: 18 })),
    ...beats.filter((_, i) => i % 3 === 0).map((atMs, i) => roll([rollDb - 1, rollDb + 1], { atMs, durationMs: 900, fadeOutMs: 600 })),
  ];
};

// The end of a .45's report running away over open country, laid in under the blast while it is still loud.
const hills = (gainDb, options) => ['01', '02', '03'].map(n => sixgun(`colt45_tail_over_open_country_${n}`, 5, {
  gainDb, pitch: [-2, 0], fadeInMs: 45, durationMs: 2300, fadeOutMs: 1500, ...options,
}));

export default {
  // A big revolver: a hard crack with weight under it.
  'revolver-shot': {
    designs: [
      // Close, against a concrete wall.
      [
        nox({ pitch: [-1, 0.5], holdMs: 90, decayMs: 90, durationMs: 620, fadeOutMs: 200 }),
        crack([-3, -1]), weight([-3, -1]), roll([-16, -13]),
      ],
      // A long-barrelled Colt, dry and sharp.
      [
        [sixgun('colt_peacemaker_shot_01', 12, { pitch: [-1.5, 0], holdMs: 60, decayMs: 110, durationMs: 700, fadeOutMs: 250 })],
        nox({ pitch: [-3, -1.5], gainDb: [-5, -3], holdMs: 50, decayMs: 60, durationMs: 380, fadeOutMs: 120 }, [2, 4, 7]),
        weight([-1, 1]), hills([-15, -12]),
      ],
      // A magnum on an indoor range: fat, with the room thrown straight back.
      [
        [sixgun('sw686_indoor_range_shot_01', 11, { pitch: [-1.5, 0], holdMs: 60, decayMs: 85, durationMs: 700, fadeOutMs: 250 })],
        [...nox({}, [3, 5]), sixgun('colt_peacemaker_shot_01', 12), rifle('garand_room_shot_01', 5)].map(take => ({ ...take, pitch: [-1.5, 0], gainDb: [0, 2], holdMs: 20, decayMs: 24, durationMs: 90, fadeOutMs: 26 })),
        weight([-2, 0]),
      ],
    ],
  },
  // The hammer drawn back by the thumb. The last click is the sear catching.
  'revolver-cock': {
    designs: [
      // A single-action Army, slowly: four clicks.
      [
        [revolver('cock_single_action_slow_01', 92, { pitch: [-0.6, 0.6] })],
        all([revolver('cock_magnum_01', 151), revolver('cock_magnum_02', 191), revolver('cock_double_action_01', 191)],
          { atMs: 539, gainDb: [-9, -6], pitch: [-1.5, 0.5], durationMs: 110, fadeOutMs: 60 }),
        frame(539),
      ],
      // A double-action magnum: a click as the cylinder turns, then the sear.
      [
        [revolver('cock_magnum_02', 13, { pitch: [-0.5, 0.5] })],
        all([revolver('hammer_fall_single_action_02', 29), revolver('cylinder_click_03', 14), revolver('seat_click_01', 17), revolver('cock_magnum_01', 151)],
          { atMs: 178, gainDb: [-8, -5], pitch: [-3, -1], durationMs: 100, fadeOutMs: 50 }),
        frame(178),
      ],
      // An old six-gun with a loose lock: four separate clicks that ring.
      [
        [revolver('cock_four_clicks_01', 9, { durationMs: 800, fadeOutMs: 150, pitch: [-0.6, 0.6] })],
        tooth(240, [-9, -6]),
        all([revolver('cock_single_action_quick_03', 80), revolver('cock_single_action_quick_04', 84), revolver('cock_single_action_quick_01', 93)],
          { atMs: 524, gainDb: [-8, -5], pitch: [-1.5, 0] }),
        frame(524),
      ],
      // Thumbed back fast, as when fanning.
      [
        [
          revolver('cock_single_action_quick_01', 12, { atMs: 1 }), revolver('cock_single_action_quick_02', 5),
        ].map(take => ({ ...take, pitch: [-0.4, 0.4] })),
        all([revolver('cock_double_action_01', 170), revolver('cock_double_action_02', 170)], { atMs: 88, gainDb: [-7, -4], pitch: [-1, 1], durationMs: 160, fadeOutMs: 90 }),
        frame(88),
      ],
      // A heavy lock that catches in two quick stages.
      [
        [revolver('cock_two_stage_02', 11, { pitch: [-0.6, 0.6] })],
        all([revolver('cock_magnum_02', 191), revolver('seat_click_02', 31), revolver('cock_double_action_02', 186)], { atMs: 74, gainDb: [-9, -6], pitch: [-1, 1], durationMs: 160, fadeOutMs: 90 }),
        frame(74),
      ],
      [
        [revolver('cock_two_stage_01', 21, { pitch: [-0.8, 0.8] })],
        all([revolver('cock_single_action_quick_04', 84), revolver('cock_double_action_01', 191), revolver('seat_click_04', 97)], { atMs: 102, gainDb: [-8, -5], pitch: [-1, 1], durationMs: 160, fadeOutMs: 90 }),
        frame(102),
      ],
    ],
  },
  // The cylinder spun against its ratchet, slowing down tooth by tooth.
  'revolver-spin': {
    designs: [
      // A single-action Army: the thumb spins it and the last teeth come one at a time.
      [
        [revolver('spin_single_action_02', 25, { pitch: [-0.4, 0.4] })],
        tooth([384, 390], [-2, 0]), tooth([462, 474], [-3, -1]), tooth([560, 580], [-4, -1]), tooth([690, 725], [-5, -2]),
        all([revolver('cylinder_free_spin_02', 60), revolver('cylinder_free_spin_01', 60)], { gainDb: [-24, -20], pitch: [-2, 1], fadeInMs: 20, durationMs: 330, fadeOutMs: 120 }),
      ],
      // Spun hard, it runs down tooth by tooth for over a second.
      [
        [revolver('spin_single_action_04', 54, { pitch: [-0.2, 0.2], durationMs: 122, fadeOutMs: 14 })],
        ...runDown.map(([atMs, gainDb]) => tooth(atMs, [gainDb - 1, gainDb + 1])),
        all([revolver('cylinder_free_spin_01', 60), revolver('cylinder_free_spin_02', 60)], { atMs: 40, gainDb: [-24, -20], pitch: [-2, 1], fadeInMs: 20, durationMs: 340, fadeOutMs: 160 }),
      ],
      // A quick flick of a loose old cylinder that rings.
      [
        [revolver('spin_old_west_02', 10, { pitch: [-0.5, 0.5] })],
        oldTooth([282, 288], [-3, 0]), oldTooth([345, 358], [-3, 0]), oldTooth([432, 450], [-4, -1]), oldTooth([555, 585], [-5, -2]),
      ],
      // Two flicks of the thumb.
      [
        [revolver('spin_single_action_03', 19), revolver('spin_single_action_05', 44)].map(take => ({ ...take, pitch: [-0.5, 0.5] })),
        [revolver('spin_single_action_04', 54, { atMs: [330, 370] }), revolver('spin_old_west_01', 11, { atMs: [330, 370] })].map(take => ({ ...take, gainDb: [-3, 0], pitch: [-0.5, 0.5] })),
        tooth([640, 670], [-4, -1]),
      ],
      // A finer, longer ratchet that runs down over a second and a half.
      [
        [revolver('ratchet_run_down_01', 72, { pitch: [-1.5, 0.5] })],
        all([revolver('spin_old_west_02', 72), revolver('spin_old_west_03', 121), revolver('spin_single_action_04', 54)], { gainDb: [-7, -4], pitch: [-1, 1] }),
        all([revolver('seat_click_01', 17), revolver('close_magnum_02', 41), revolver('seat_click_02', 31)], { atMs: 1712, gainDb: [-9, -6], pitch: [-2, 0], fadeOutMs: 80 }),
      ],
    ],
  },
  // Latch, the cylinder swings out, and it stops against the crane.
  'revolver-open': {
    designs: [
      [
        [revolver('open_swing_01', 9, { pitch: [-1, 0.5], durationMs: 420, fadeOutMs: 160 })],
        all([revolver('open_latch_magnum_01', 34), revolver('seat_click_01', 16), revolver('seat_click_02', 31)], { atMs: 6, gainDb: [-5, -2], pitch: [-1.5, 0], durationMs: 90, fadeOutMs: 40 }),
        all([revolver('close_magnum_02', 41), revolver('seat_click_04', 97), revolver('round_ring_in_06', 21)], { atMs: 182, gainDb: [-7, -4], pitch: [-3, -1], durationMs: 200, fadeOutMs: 110 }),
        frame(182),
      ],
      [
        [revolver('open_latch_magnum_01', 34, { pitch: [-1, 0.5], durationMs: 180, fadeOutMs: 70 })],
        all([revolver('open_swing_02', 45), revolver('cylinder_free_spin_02', 20)], { atMs: 60, gainDb: [-12, -9], fadeInMs: 25, durationMs: 170, fadeOutMs: 60 }),
        all([revolver('open_latch_magnum_02', 27), revolver('close_magnum_01', 6, { durationMs: 170, fadeOutMs: 90 })], { atMs: 215, gainDb: [-4, -1], pitch: [-1.5, 0] }),
        frame(236),
      ],
      [
        [revolver('open_swing_03', 8, { pitch: [-1, 0.5], durationMs: 400, fadeOutMs: 160 }), revolver('open_swing_04', 95, { pitch: [-1, 0.5] })],
        all([revolver('seat_click_04', 97), revolver('cock_magnum_03', 118), revolver('open_latch_magnum_01', 34)], { atMs: 7, gainDb: [-6, -3], pitch: [-2, 0], durationMs: 90, fadeOutMs: 40 }),
        all([revolver('seat_click_03', 37), revolver('round_ring_in_04', 36)], { atMs: 150, gainDb: [-8, -5], pitch: [-3, -1], durationMs: 180, fadeOutMs: 90 }),
      ],
    ],
  },
  // The cylinder pushed home until the latch snaps.
  'revolver-close': {
    designs: [
      [
        [revolver('close_swing_02', 140, { pitch: [-1, 0.5], durationMs: 420, fadeOutMs: 200 }), revolver('close_swing_06', 122, { pitch: [-1, 0.5], durationMs: 420, fadeOutMs: 200 })],
        all([revolver('close_magnum_01', 50), revolver('seat_click_03', 37)], { atMs: 26, gainDb: [-4, -1], pitch: [-1.5, 0], durationMs: 240, fadeOutMs: 130 }),
        frame(26, [-8, -5]),
      ],
      [
        [revolver('close_magnum_01', 6, { pitch: [-1, 0.5], durationMs: 380, fadeOutMs: 200 })],
        all([revolver('cock_single_action_quick_03', 86), revolver('hammer_fall_single_action_01', 28), revolver('seat_click_04', 97)], { atMs: 45, gainDb: [-6, -3], pitch: [-2, 0], durationMs: 110, fadeOutMs: 60 }),
        frame(45, [-8, -5]),
      ],
      // Swung in slowly, the cylinder ticking round as it closes.
      [
        [revolver('close_swing_01', 265, { pitch: [-0.6, 0.6], durationMs: 760, fadeOutMs: 300 })],
        all([revolver('close_magnum_01', 50), revolver('close_magnum_02', 40), revolver('seat_click_03', 37)], { atMs: 305, gainDb: [-5, -2], pitch: [-1.5, 0], durationMs: 240, fadeOutMs: 130 }),
        frame(305, [-8, -5]),
      ],
    ],
  },
  // The ejector rod struck with the palm and six cases thrown on the ground.
  'revolver-eject': {
    designs: [
      [
        [revolver('ejector_rod_05', 89, { gainDb: -5, pitch: [-1, 1] }), revolver('ejector_rod_03', 107, { gainDb: -5, pitch: [-1, 1] })],
        all([revolver('close_magnum_01', 50), revolver('seat_click_03', 37), revolver('close_swing_07', 106)], { gainDb: [-7, -5], pitch: [-2, 0], durationMs: 170, fadeOutMs: 90 }),
        [brass('six_revolver_cases_01', 18, { atMs: [250, 290], gainDb: [-1, 0], pitch: [-1, 1], durationMs: 1650, fadeOutMs: 400 })],
        all([brass('concrete_drop_01', 9), brass('concrete_drop_02', 12), brass('concrete_drop_07', 9)], { atMs: [420, 520], gainDb: [-6, -3], pitch: [-1.5, 1], durationMs: 700, fadeOutMs: 200 }),
        frame(1),
      ],
      // Rod pushed all the way in with its spring, the cases fall one after another on a hard floor.
      [
        [revolver('ejector_rod_06', 66, { pitch: [-1, 1], gainDb: [-7, -5] })],
        all([revolver('seat_click_01', 17), revolver('seat_click_04', 97), revolver('open_latch_magnum_01', 34)], { gainDb: [-6, -3], pitch: [-2, 0], durationMs: 120, fadeOutMs: 60 }),
        all([brass('concrete_drop_03', 5), brass('concrete_drop_06', 7)], { atMs: [225, 245], gainDb: [-3, -1], pitch: [-1, 1], durationMs: 900, fadeOutMs: 250 }),
        all([brass('concrete_drop_01', 9), brass('concrete_drop_08', 5)], { atMs: [285, 320], gainDb: [-4, -1], pitch: [-1, 1], durationMs: 800, fadeOutMs: 250 }),
        all([brass('concrete_drop_02', 12), brass('concrete_drop_05', 2)], { atMs: [365, 420], gainDb: [-5, -2], pitch: [-1, 1], durationMs: 800, fadeOutMs: 250 }),
        all([brass('concrete_drop_07', 9), brass('concrete_drop_09', 5)], { atMs: [450, 540], gainDb: [-7, -4], pitch: [-1, 1], durationMs: 800, fadeOutMs: 250 }),
      ],
      // Shaken out over tiles.
      [
        [revolver('round_ring_in_05', 199, { pitch: [-1, 1], durationMs: 330, fadeOutMs: 120, gainDb: [-3, -1] })],
        all([revolver('ejector_rod_04', 93), revolver('ejector_rod_02', 15), revolver('ejector_rod_01', 20)], { gainDb: [-9, -6], pitch: [-1, 1] }),
        all([brass('tile_drop_02', 10), brass('tile_drop_01', 12)], { atMs: [255, 275], gainDb: [-7, -5], pitch: [-1, 1] }),
        [brass('tile_pair_01', 16, { atMs: [320, 380], gainDb: [-7, -4], pitch: [-1, 1] })],
        all([brass('tile_drop_04', 1), brass('tile_drop_05', 5), brass('tile_drop_06', 5)], { atMs: [450, 540], gainDb: [-11, -8], pitch: [-1, 1] }),
      ],
    ],
  },
  // A cartridge slides into its chamber and the rim seats.
  'revolver-load': {
    designs: [
      [
        [revolver('round_in_04', 208, { pitch: [-0.6, 0.6], highpassHz: 90 })],
        all([revolver('round_ring_in_01', 9), revolver('round_ring_in_06', 21), revolver('round_ring_in_04', 36)], { atMs: 27, gainDb: [-7, -4], pitch: [-1, 1], durationMs: 170, fadeOutMs: 90 }),
        frame(27),
      ],
      // Dropped in, brass ringing against the steel.
      [
        [revolver('round_ring_in_03', 12, { pitch: [-0.8, 0.8], durationMs: 330, fadeOutMs: 160 })],
        all([revolver('round_in_03', 111), revolver('round_in_02', 141), revolver('round_in_06', 77)], { atMs: 20, gainDb: [-6, -3], pitch: [-1, 1], highpassHz: 90 }),
        frame(20),
      ],
      // Pushed in straight, a dull seat.
      [
        [revolver('round_in_02', 115, { pitch: [-0.6, 0.6], highpassHz: 90 })],
        all([revolver('round_ring_in_02', 11), revolver('round_ring_in_05', 199)], { atMs: 26, gainDb: [-9, -6], pitch: [-1, 1], durationMs: 110, fadeOutMs: 70 }),
        frame(27),
      ],
      // Pressed in quickly.
      [
        [revolver('round_ring_in_01', 8, { gainDb: -3, pitch: [-1, 1] })],
        all([revolver('round_in_01', 49), revolver('round_in_05', 211)], { atMs: 24, gainDb: [-2, 0], pitch: [-1, 1], highpassHz: 90 }),
        all([revolver('seat_click_04', 97), revolver('seat_click_03', 37)], { atMs: 24, gainDb: [-9, -6], pitch: [-2, 0], durationMs: 110, fadeOutMs: 60 }),
      ],
    ],
  },
  // One round from a big rifle: the crack, the boom, and a long roll away over open ground.
  'sniper-shot': {
    designs: [
      // .303 with its own two-second tail.
      [
        [rifle('enfield_303_shot_far_tail_01', 7, { pitch: [-1.5, 0], fadeOutMs: 900 })],
        crack([-3, -1]), weight([-1, 1]),
        hills([-14, -11], { pitch: [-4, -2], durationMs: 3000, fadeOutMs: 2000 }),
      ],
      // Closer, harder and drier.
      [
        [rifle('enfield_303_shot_crisp_01', 2, { pitch: [-2, -0.5], holdMs: 60, decayMs: 110, fadeOutMs: 160 })],
        crack([-4, -2]), weight([0, 2]),
        [rifle('enfield_303_shot_far_tail_01', 7, { pitch: [-4, -2], gainDb: [-13, -10], lowpassHz: 3500, fadeOutMs: 900 })],
      ],
      // Garand from a hide indoors: the room slaps it short.
      [
        [['01', 5], ['02', 9], ['03', 8], ['04', 7], ['05', 10], ['06', 9]].map(([n, ms]) => rifle(`garand_room_shot_${n}`, ms, { pitch: [-2.5, -1], fadeOutMs: 200 })),
        crack([-5, -3], { pitch: [-2, 0] }), weight([-1, 1]),
        [rifle('enfield_303_shot_far_tail_01', 7, { pitch: [-5, -3], gainDb: [-19, -16], lowpassHz: 2500, fadeOutMs: 900 })],
      ],
    ],
  },
  // The top lever snaps over, the barrels drop on the hinge and stop.
  'double-barrel-open': {
    designs: [
      [
        [hinge('single_barrel_open_01', 13, { pitch: [-2, -0.5], durationMs: 420, fadeOutMs: 200 })],
        all([hinge('side_by_side_click_01', 5), revolver('seat_click_01', 17), hinge('single_barrel_cock_01', 61)], { gainDb: [-7, -4], pitch: [-2, 0], durationMs: 110, fadeOutMs: 50 }),
        all([hinge('single_barrel_close_01', 149), hinge('side_by_side_close_02', 16)], { atMs: 290, gainDb: [-4, -1], pitch: [-4, -2], durationMs: 240, fadeOutMs: 120 }),
        barrels(291, [-6, -3]), frame(1),
      ],
      // Ejectors trip as it falls open and throw the hull clear.
      [
        [hinge('single_barrel_open_eject_01', 64, { pitch: [-1.5, 0], durationMs: 820, fadeOutMs: 250 })],
        all([hinge('single_barrel_open_02', 22), revolver('seat_click_02', 31)], { atMs: 3, gainDb: [-8, -5], pitch: [-2, 0], durationMs: 110, fadeOutMs: 50 }),
        barrels(345, [-5, -2]), frame(5),
      ],
      // A tight side-by-side, opened briskly.
      [
        [hinge('side_by_side_click_01', 4, { pitch: [-1.5, 0] })],
        all([hinge('single_barrel_open_02', 22), hinge('single_barrel_cock_01', 61)], { gainDb: [-3, -1], pitch: [-4, -2.5], durationMs: 260, fadeOutMs: 130 }),
        all([hinge('side_by_side_close_01', 31), hinge('side_by_side_close_02', 16)], { atMs: 205, gainDb: [-2, 0], pitch: [-2, 0], fadeOutMs: 70 }),
        barrels(206, [-4, -1]),
      ],
    ],
  },
  // Barrels swung up until the lock snaps.
  'double-barrel-close': {
    designs: [
      [
        [hinge('single_barrel_close_01', 114, { pitch: [-2, -0.5], durationMs: 380, fadeOutMs: 180 })],
        all([hinge('single_barrel_cock_01', 61), revolver('close_swing_05', 6)], { atMs: 37, gainDb: [-7, -4], pitch: [-3, -1], durationMs: 220, fadeOutMs: 110 }),
        barrels(37, [-3, -1]),
      ],
      [
        [hinge('single_barrel_cock_01', 32, { pitch: [-2.5, -1], durationMs: 380, fadeOutMs: 180 })],
        all([hinge('side_by_side_close_02', 16), hinge('side_by_side_close_01', 31)], { atMs: 30, gainDb: [-3, 0], pitch: [-2, 0], fadeOutMs: 70 }),
        barrels(31, [-2, 0]),
      ],
      [
        [hinge('side_by_side_close_01', 10, { pitch: [-2, 0], gainDb: [-2, 0], fadeOutMs: 70 })],
        [hinge('single_barrel_snap_01', 13, { atMs: 24, gainDb: [-3, -1], pitch: [-2, -0.5], durationMs: 340, fadeOutMs: 160 })],
        barrels(25, [-3, -1]),
      ],
    ],
  },
  // Two shells dropped into the chambers, one after the other.
  'double-barrel-load': {
    designs: [
      [
        [hinge('single_barrel_shell_in_01', 56, { pitch: [-1, 0.5], durationMs: 240, fadeOutMs: 120 })],
        all([shellIn('range_shotgun_shell_snap_01', 22), shellIn('range_shotgun_shell_push_01', 122)], { atMs: 19, gainDb: [-8, -5], pitch: [-3, -1], durationMs: 110, fadeOutMs: 50 }),
        all([hinge('side_by_side_shell_in_01', 8), hinge('single_barrel_shell_in_01', 56)], { atMs: [400, 450], gainDb: [-2, 0], pitch: [-2.5, -1.5], durationMs: 220, fadeOutMs: 110 }),
        frame(21),
      ],
      // Both shells pushed into a side-by-side, one after the other.
      [
        [hinge('side_by_side_two_shells_in_01', 5, { pitch: [-1, 0.5], highpassHz: 160, holdMs: 60, decayMs: 60, durationMs: 230, fadeOutMs: 120 })],
        [hinge('side_by_side_two_shells_in_01', 424, { atMs: 420, pitch: [-1, 0.5], highpassHz: 160, holdMs: 70, decayMs: 60, durationMs: 230, fadeOutMs: 120 })],
        all([shellIn('range_shotgun_shell_snap_01', 22), hinge('single_barrel_shell_in_01', 56)], { gainDb: [-6, -3], pitch: [-1, 1], durationMs: 150, fadeOutMs: 80 }),
        all([hinge('single_barrel_shell_in_01', 56), shellIn('range_shotgun_shell_push_01', 122)], { atMs: 420, gainDb: [-6, -3], pitch: [-3, -1], durationMs: 200, fadeOutMs: 110 }),
        frame(1, [-10, -7]), frame(421, [-10, -7]),
      ],
      // Slid home, then snapped flush: slower and fuller.
      [
        [shell('shell_slides_and_snaps_in_01', 117, { fadeInMs: 6, pitch: [-1.5, 0], durationMs: 220, fadeOutMs: 110 })],
        [shell('shell_slides_and_snaps_in_02', 102, { atMs: 330, fadeInMs: 30, pitch: [-1.5, 0], durationMs: 320, fadeOutMs: 120 })],
        all([hinge('single_barrel_shell_in_01', 56), hinge('side_by_side_shell_in_01', 8)], { atMs: 35, gainDb: [-6, -4], pitch: [-2, 0], highpassHz: 90, durationMs: 200, fadeOutMs: 110 }),
        all([hinge('side_by_side_shell_in_01', 8), hinge('single_barrel_shell_in_01', 56)], { atMs: 456, gainDb: [-7, -5], pitch: [-3, -1], highpassHz: 90, durationMs: 200, fadeOutMs: 110 }),
        frame(35, [-9, -6]), frame(456, [-9, -6]),
      ],
    ],
  },
  // A submachine gun, one short pull of the trigger.
  'smg-burst': {
    designs: [
      // MP5 fired out of a doorway: five quick rounds.
      [
        [auto('mp5_burst_five_rounds_01', 5, { durationMs: 1300, fadeOutMs: 700 })],
        ...rounds(5, 76.5, 0, snap, { gainDb: [-8, -5], pitch: [-1, 1], holdMs: 9, decayMs: 12, durationMs: 48, fadeOutMs: 16 }),
        ...rounds(5, 76.5, 1, thump, { gainDb: [-7, -4], highpassHz: 60, lowpassHz: 380, holdMs: 22, decayMs: 26, durationMs: 120, fadeOutMs: 30 }),
        roll([-17, -14], { atMs: 307 }),
      ],
      // MP40, slower and heavier: five rounds.
      [
        [auto('mp40_near_burst_01', 5, { fadeOutMs: 250 })],
        [auto('mp40_far_burst_01', 4, { gainDb: [-10, -7], fadeOutMs: 250 })],
        ...rounds(5, 110, 1, thump, { gainDb: [-9, -6], highpassHz: 60, lowpassHz: 380, holdMs: 26, decayMs: 30, durationMs: 140, fadeOutMs: 30 }),
        roll([-16, -13], { atMs: 441 }),
      ],
      // PS90 on an indoor range: two hard rounds and the room.
      [
        [auto('ps90_two_rounds_01', 6, { pitch: [-1, 0.5], fadeOutMs: 250 })],
        ...[0, 122.5].map(atMs => all(snap, { atMs, gainDb: [-6, -3], pitch: [-1, 1], holdMs: 10, decayMs: 14, durationMs: 56, fadeOutMs: 18 })),
        ...[1, 123.5].map(atMs => all(thump, { atMs, gainDb: [-4, -1], highpassHz: 55, lowpassHz: 380, holdMs: 32, decayMs: 34, durationMs: 160, fadeOutMs: 40 })),
      ],
    ],
  },
  // A heavier automatic, one long pull.
  'machine-gun-burst': {
    designs: [
      // A heavy .50 on a vehicle mount: six rounds that hit like a hammer.
      [
        [auto('fifty_cal_burst_01', 517, { fadeOutMs: 250 })],
        ...[0, 134, 268.5, 400, 528, 662.5].map(atMs => all(thump, { atMs, gainDb: [-9, -7], highpassHz: 60, lowpassHz: 1400, holdMs: 26, decayMs: 30, durationMs: 180, fadeOutMs: 50 })),
        ...[0, 134, 268.5, 400, 528, 662.5].map(atMs => all(snap, { atMs, gainDb: [-3, -1], pitch: [-1, 1], holdMs: 16, decayMs: 20, durationMs: 70, fadeOutMs: 22 })),
        roll([-15, -12], { atMs: 662.5, pitch: [-3, -1], durationMs: 1500, fadeOutMs: 900 }),
      ],
      // Kalashnikov in the open: seven rounds and the real tail.
      [
        [auto('ak47_burst_01', 219, { fadeOutMs: 500 })],
        ...[0, 111, 215, 323, 428, 533, 641].map(atMs => all(thump, { atMs, gainDb: [-8, -6], highpassHz: 60, lowpassHz: 1400, holdMs: 26, decayMs: 30, durationMs: 160, fadeOutMs: 40 })),
        ...[0, 111, 215, 323, 428, 533, 641].map(atMs => all(snap, { atMs, gainDb: [-9, -6], pitch: [-2, 0], holdMs: 10, decayMs: 14, durationMs: 56, fadeOutMs: 18 })),
        roll([-15, -12], { atMs: 641 }),
      ],
      // A hand-cranked Gatling gun: five slow, heavy rounds, then the crank running out.
      [
        [auto('gatling_burst_end_01', 11, { fadeOutMs: 600 })],
        ...[0, 154, 292, 463.5, 642].map(atMs => all(thump, { atMs, gainDb: [-9, -7], highpassHz: 60, lowpassHz: 1400, holdMs: 30, decayMs: 34, durationMs: 200, fadeOutMs: 50 })),
        ...[0, 154, 292, 463.5, 642].map(atMs => all(snap, { atMs, gainDb: [-5, -3], pitch: [-3, -1], holdMs: 16, decayMs: 20, durationMs: 70, fadeOutMs: 22 })),
        roll([-15, -12], { atMs: 642 }),
      ],
    ],
  },
  // Held trigger. Every round in the loop is its own recorded round, set on the gun's real rate, so nothing repeats inside it.
  'machine-gun-loop': {
    loopMs: 6300,
    designs: [
      // The .50, 480 a minute.
      firing({ gapMs: 126, loopMs: 6300, lead: fiftyRounds, weightDb: [-5, -3], snapDb: [-7, -4], rollDb: -15 }),
      // Kalashnikov rounds, 570 a minute, with the weight of a belt-fed gun.
      firing({ gapMs: 105, loopMs: 6300, lead: akRounds, weightDb: [-5, -3], snapDb: [-9, -6], rollDb: -15 }),
      // The Gatling gun, 400 a minute, its action clanking between the rounds.
      firing({ gapMs: 150, loopMs: 6300, lead: gatlingRounds, weightDb: [-6, -4], snapDb: [-11, -8], rollDb: -16 }),
    ],
  },
  // Spun up and firing. Far too fast to count the rounds.
  minigun: {
    loopMs: 7000,
    designs: [
      // Aircraft cannon on its stand: deeper, a tearing growl.
      [
        ...roar('m61_cannon_steady_01', 2900, [-1, 0]),
        [loops('minigun_steady_01', 60, { durationMs: 8050, fadeInMs: 10, fadeOutMs: 10, gainDb: [-9, -7], highpassHz: 900 })],
      ],
      // Six barrels on a gun platform.
      [
        ...roar('gatling_cram_steady_01', 3000, [-1, 0]),
        [loops('minigun_steady_01', 60, { durationMs: 8050, fadeInMs: 10, fadeOutMs: 10, gainDb: [-8, -6], highpassHz: 1200, pitch: [-0.1, 0] })],
      ],
      // Electric minigun, close: a rattling roar.
      [
        [loops('minigun_steady_01', 60, { durationMs: 8050, fadeInMs: 10, fadeOutMs: 10 })],
        ...roar('m61_cannon_steady_01', 2900, [-9, -8], { lowpassHz: 500, pitch: -2 }),
      ],
    ],
  },
  // Black powder and a heavy iron barrel: slower and rounder than an explosion, with a long roll behind it.
  'cannon-shot': {
    designs: [
      // Close beside the gun.
      [
        [heavy('civil_war_cannon_01', 10, { pitch: [-1, 0.5], durationMs: 610, fadeOutMs: 380 })],
        [heavy('cannon_boom_afar_01', 0, { pitch: [-1, 1], gainDb: [-7, -5], lowpassHz: 3000, holdMs: 160, decayMs: 300, durationMs: 1800, fadeOutMs: 800 })],
        [heavy('field_cannon_01', 28, { pitch: [-2, 0], gainDb: [-9, -7], holdMs: 60, decayMs: 420, durationMs: 3200, fadeOutMs: 1200 })],
        weight([-8, -6], { holdMs: 130, decayMs: 160, durationMs: 800, fadeOutMs: 250 }),
      ],
      // Fired across a field. The report comes back off the hills.
      [
        [heavy('field_cannon_01', 28, { pitch: [-2, -0.5], holdMs: 110, decayMs: 520, durationMs: 4200, fadeOutMs: 1800 })],
        [heavy('civil_war_cannon_01', 10, { pitch: [-5, -3], gainDb: [-4, -2], durationMs: 700, fadeOutMs: 300 })],
        weight([-2, 0], { holdMs: 150, decayMs: 180, durationMs: 900, fadeOutMs: 300, pitch: [-7, -5] }),
        hills([-15, -12], { pitch: [-6, -4], durationMs: 3600, fadeOutMs: 2400 }),
      ],
      // A bigger bore, blunt and deep.
      [
        [heavy('field_cannon_02', 28, { pitch: [-4, -2.5], holdMs: 90, decayMs: 330, durationMs: 2600, fadeOutMs: 1200 })],
        [heavy('cannon_boom_afar_01', 0, { pitch: [-4, -2], gainDb: [-6, -4], lowpassHz: 3000, holdMs: 200, decayMs: 360, durationMs: 2000, fadeOutMs: 900 })],
        [shotgun('uts15_shot_01', 20, { pitch: [-9, -7], gainDb: [-3, -1], holdMs: 70, decayMs: 90, fadeOutMs: 120 }), shotgun('saiga12_shot_01', 20, { pitch: [-9, -7], gainDb: [-3, -1], holdMs: 70, decayMs: 90, durationMs: 700, fadeOutMs: 200 })],
      ],
    ],
  },
  // The round goes off at the bottom of the tube: a hollow thump more than a bang.
  'mortar-launch': {
    designs: [
      // On the mortar line, a few steps from the tube.
      [
        [heavy('mortar_line_shot_07', 19, { pitch: [-2, -0.5], holdMs: 90, decayMs: 130, durationMs: 1000, fadeOutMs: 400 }), heavy('mortar_line_shot_01', 6, { pitch: [-2, -0.5], holdMs: 90, decayMs: 130, durationMs: 1000, fadeOutMs: 400 }), heavy('mortar_line_shot_02', 9, { pitch: [-2, -0.5], holdMs: 80, decayMs: 130, durationMs: 1000, fadeOutMs: 400 })],
        weight([-1, 1], { pitch: [-6, -4], holdMs: 110, decayMs: 90 }),
        [heavy('mortar_tube_shot_02', 5, { pitch: [-3, -1], gainDb: [-9, -6], highpassHz: 200, holdMs: 60, decayMs: 160, durationMs: 900, fadeOutMs: 350 })],
        hills([-18, -15], { pitch: [-3, -1] }),
      ],
      // Heavier tube, ringing after the shot.
      [
        [heavy('mortar_tube_shot_02', 5, { pitch: [-2, -0.5], holdMs: 70, decayMs: 190, fadeOutMs: 400 }), heavy('mortar_tube_shot_01', 4, { pitch: [-2, -0.5], holdMs: 70, decayMs: 170, durationMs: 1100, fadeOutMs: 400 })],
        all([heavy('mortar_line_shot_03', 8), heavy('mortar_line_shot_04', 8)], { pitch: [-3, -1], gainDb: [-3, -1], holdMs: 120, decayMs: 120, durationMs: 700, fadeOutMs: 250 }),
        weight([-3, -1], { holdMs: 110, decayMs: 90 }),
      ],
      // A hand-held launcher: the hollow cough of the barrel.
      [
        [heavy('grenade_launcher_shot_01', 7, { pitch: [-1, 0.5], holdMs: 55, decayMs: 95, durationMs: 800, fadeOutMs: 300 })],
        [heavy('mortar_tube_shot_01', 4, { pitch: [1, 2], gainDb: [-5, -3], holdMs: 40, decayMs: 90, durationMs: 700, fadeOutMs: 250 })],
        weight([-2, 0], { holdMs: 80, decayMs: 70 }),
      ],
    ],
  },
  // A round glancing off and spinning away with a falling whine.
  'bullet-ricochet': {
    designs: [
      // Off rock, with chips.
      [
        [whine('ricochet_22_off_rock_01', 22, { pitch: [-1, 0.5], fadeOutMs: 180 })],
        all([whine('ricochet_whine_01', 3, { durationMs: 420, fadeOutMs: 200 }), whine('ricochet_whine_02', 3, { durationMs: 420, fadeOutMs: 200 })], { atMs: 2, gainDb: [-9, -6], pitch: [-2, 1] }),
        all(hitRock, { atMs: 2, gainDb: [-6, -3], pitch: [-3, 0], holdMs: 8, decayMs: 12, durationMs: 80, fadeOutMs: 20 }),
      ],
      // A long clean whine, off steel plate.
      [
        [whine('ricochet_whine_02', 3, { pitch: [-1.5, 0.5], gainDb: [-7, -6], durationMs: 560, fadeOutMs: 250 })],
        ['01', '04', '07'].map((n, i) => ({ source: `cc0/steel-strikes/steel_on_steel_${n}.flac`, startMs: [8, 8, 7][i], pitch: [0, 2], gainDb: [-1, 0], holdMs: 14, decayMs: 24, durationMs: 160, fadeOutMs: 50 })),
        all(hitRock, { gainDb: [-8, -5], pitch: [-2, 1], holdMs: 6, decayMs: 9, durationMs: 60, fadeOutMs: 15 }),
      ],
      // Short and mean, gone at once.
      [
        [whine('ricochet_22_outdoors_01', 14, { pitch: [-1, 1], durationMs: 420, fadeOutMs: 260 }), whine('ricochet_22_outdoors_02', 11, { pitch: [-1, 1], durationMs: 420, fadeOutMs: 260 })],
        all([whine('ricochet_whine_05', 3), whine('ricochet_whine_03', 1), whine('ricochet_whine_06', 1), whine('ricochet_whine_04', 5)], { gainDb: [-7, -4], pitch: [-1, 2], fadeOutMs: 50 }),
        all(hitRock, { gainDb: [-4, -2], pitch: [-4, -2], holdMs: 10, decayMs: 14, durationMs: 90, fadeOutMs: 20 }),
      ],
      // Two whines, the round breaking up.
      [
        [whine('ricochet_whine_01', 3, { pitch: [-1.5, 0], gainDb: [-7, -6], fadeOutMs: 200 })],
        all(hitRock, { pitch: [-3, -1], holdMs: 10, decayMs: 14, durationMs: 90, fadeOutMs: 20 }),
        all([whine('ricochet_whine_04', 5), whine('ricochet_whine_06', 1), whine('ricochet_whine_05', 3)], { atMs: [45, 75], gainDb: [-12, -9], pitch: [0, 3], fadeOutMs: 50 }),
        [whine('ricochet_22_off_rock_02', 8, { gainDb: [-5, -3], pitch: [-1, 1], durationMs: 300, fadeOutMs: 180 }), whine('ricochet_22_outdoors_02', 11, { gainDb: [-7, -4], pitch: [-1, 1], durationMs: 300, fadeOutMs: 180 })],
      ],
    ],
  },
  // A round passing close by the head: hissing air, never the gun.
  'bullet-whiz': {
    designs: [
      // Close to the ear: a snap, and the air closing behind it.
      [
        [whine('flyby_snap_01', 16, { pitch: [-1, 1], highpassHz: 500, durationMs: 170, fadeOutMs: 110 })],
        [whine('flyby_hiss_01', 48, { gainDb: [-4, -2], pitch: [0, 2], highpassHz: 500, fadeInMs: 6, fadeOutMs: 30 })],
        [whine('flyby_hum_01', 60, { atMs: 20, gainDb: [-14, -11], pitch: [2, 4], highpassHz: 250, fadeInMs: 20, fadeOutMs: 70 })],
      ],
      // Tumbling end over end, a fluttering whirr.
      [
        [whine('flyby_tumbling_01', 122, { pitch: [0, 2], highpassHz: 500, fadeInMs: 8, durationMs: 180, fadeOutMs: 70 })],
        [whine('flyby_hum_01', 48, { gainDb: [-13, -10], pitch: [2, 4], highpassHz: 250, fadeInMs: 12, fadeOutMs: 60 })],
      ],
      // Rushing up and past, a hiss that swells and is gone.
      [
        [whine('flyby_hiss_01', 40, { pitch: [-0.5, 1.5], highpassHz: 500, fadeInMs: 8, fadeOutMs: 24 })],
        [whine('flyby_zip_01', 46, { gainDb: [-6, -4], pitch: [-1.5, 0], fadeInMs: 10, durationMs: 70, fadeOutMs: 22 })],
        [whine('flyby_tumbling_01', 196, { atMs: 44, highpassHz: 500, gainDb: [-6, -4], pitch: [-1, 1], fadeInMs: 16, durationMs: 104, fadeOutMs: 60 })],
      ],
    ],
  },
  // A flintlock or percussion musket: a dull heavy boom behind the crack.
  'musket-shot': {
    designs: [
      // Straight on the trigger.
      [
        [powder('musket_shot_01', 7, { pitch: [-1, 0.5], holdMs: 90, decayMs: 110, durationMs: 740, fadeOutMs: 260 })],
        crack([-5, -3], { holdMs: 12, decayMs: 16 }), weight([-1, 1], { pitch: [-3, -1], holdMs: 120, decayMs: 90 }).slice(1), hills([-13, -10], { pitch: [-3, -1] }),
      ],
      // The flint snaps, the pan catches, then the charge.
      [
        [powder('flintlock_snap_and_shot_01', 7, { gainDb: [-11, -9], durationMs: 101, fadeOutMs: 10 })],
        all([revolver('hammer_fall_single_action_02', 29), revolver('seat_click_01', 17), revolver('cock_magnum_01', 151)], { gainDb: [-16, -13], pitch: [-4, -2], durationMs: 80, fadeOutMs: 40 }),
        [powder('musket_shot_01', 1, { atMs: 93, pitch: [-2.5, -1], holdMs: 138, decayMs: 120, durationMs: 740, fadeOutMs: 260 })],
        crack([-7, -5], { atMs: 100, holdMs: 12, decayMs: 16 }), weight([-1, 1], { atMs: 100, pitch: [-4, -2], holdMs: 120, decayMs: 90 }).slice(1),
        roll([-15, -12], { atMs: 100 }),
      ],
      // An old musket out in the open, its echo coming back across the valley.
      [
        [powder('old_musket_flint_and_shot_01', 128, { pitch: [-1.5, 0], highpassHz: 40, durationMs: 1700, fadeOutMs: 1000 })],
        [powder('musket_shot_01', 7, { gainDb: [-3, -1], pitch: [-3, -2], highpassHz: 40, holdMs: 40, decayMs: 60, durationMs: 400, fadeOutMs: 200 })],
        crack([-4, -2], { holdMs: 12, decayMs: 16 }), weight([0, 2], { pitch: [-3, -1], holdMs: 110, decayMs: 90 }).slice(1),
      ],
    ],
  },
  // A shoulder-fired rocket: the blast out of the tube, then the motor going away.
  'rocket-launch': {
    designs: [
      // One hard blast that tears off downrange.
      [
        [rocket('rpg_shot_03', 9, { pitch: [-1, 0.5], holdMs: 420, decayMs: 420, durationMs: 2300, fadeOutMs: 900 })],
        crack([-3, -1]), weight([-1, 1], { pitch: [-4, -2], holdMs: 180, decayMs: 160, durationMs: 700, fadeOutMs: 250 }),
        [rocket('rocket_launch_02', 700, { atMs: 60, gainDb: [-13, -10], pitch: [-2, 0], fadeInMs: 120, durationMs: 2600, fadeOutMs: 2100 })],
      ],
      // Kicked out by a small charge, then the motor lights.
      [
        [rocket('rocket_launch_02', 17, { pitch: [-0.5, 1], highpassHz: 70, durationMs: 3300, fadeOutMs: 2100 })],
        crack([-1, 1]), weight([-9, -7], { pitch: [-4, -2] }),
        [rocket('rpg_shot_01', 36, { atMs: 285, gainDb: [-5, -3], pitch: [-1, 1], fadeInMs: 90, highpassHz: 300, holdMs: 310, decayMs: 420, durationMs: 1700, fadeOutMs: 800 })],
      ],
      // A heavier rocket out of a steel tube, burning the whole way.
      [
        [rocket('rpg_shot_02', 17, { pitch: [-2.5, -1.5], durationMs: 3100, fadeOutMs: 1500 })],
        [heavy('mortar_tube_shot_02', 5, { gainDb: [-4, -2], pitch: [-1, 1], holdMs: 60, decayMs: 120, durationMs: 800, fadeOutMs: 300 })],
        weight([-1, 1], { pitch: [-4, -2], holdMs: 150, decayMs: 120, durationMs: 600, fadeOutMs: 200 }),
      ],
    ],
  },
  // The pin pulled from a grenade by its ring.
  'grenade-pin': {
    designs: [
      // It snaps free, scrapes out and the ring sings.
      [
        [grenade('pin_pull_01', 13, { pitch: [-1.5, 0], durationMs: 1450, fadeOutMs: 200 })],
        [grenade('lever_flies_off_and_lands_01', 8, { gainDb: [-8, -5], pitch: [0, 2], durationMs: 70, fadeOutMs: 45 })],
      ],
      // Yanked in one go: a click and a ping.
      [
        [grenade('pin_ping_06', 14, { pitch: [-2, -0.5], fadeOutMs: 200 })],
        [grenade('pin_snap_03', 9, { gainDb: [-6, -3], pitch: [-3, -1], fadeOutMs: 80 })],
        [grenade('pin_ping_01', 13, { atMs: 118, gainDb: [-7, -4], pitch: [-1, 1], fadeOutMs: 200 })],
      ],
      // Two tugs before it gives.
      [
        [grenade('pin_snap_08', 10, { gainDb: [-5, -3], pitch: [-2, 0], fadeOutMs: 100 })],
        [grenade('pin_pull_06', 11, { atMs: 210, pitch: [-1, 0.5], durationMs: 1200, fadeOutMs: 200 })],
        [grenade('lever_flies_off_and_lands_01', 8, { atMs: 210, gainDb: [-9, -6], pitch: [-1, 1], durationMs: 60, fadeOutMs: 40 })],
      ],
    ],
  },
  // A grenade landing on hard ground: a few quick bounces, then it rolls to rest.
  'grenade-bounce': {
    designs: [
      // Three clear bounces and a short roll.
      [
        ...lump(0, 0), ...lump(290, -4), ...lump(478, -8), ...lump(596, -12),
        [grenade('lever_lands_on_floor_01', 40, { gainDb: [-6, -4], pitch: [-3, -1], durationMs: 200, fadeOutMs: 120 })],
        [grenade('metal_flask_falls_on_stone_03', 235, { atMs: 640, gainDb: [-9, -7], pitch: [0, 1.5], fadeInMs: 25, durationMs: 750, fadeOutMs: 450 })],
      ],
      // Lands flat, skips and rattles out.
      [
        [grenade('metal_flask_falls_on_stone_02', 8, { gainDb: -3, pitch: [-1.5, 0], holdMs: 30, decayMs: 190, durationMs: 850, fadeOutMs: 350 })],
        ...lump(0, 0), ...lump(153, -6),
      ],
      // Tips on an edge, slaps down and spins.
      [
        [grenade('metal_flask_falls_on_stone_04', 6, { gainDb: -3, pitch: [0.5, 2], holdMs: 200, decayMs: 130, durationMs: 800, fadeOutMs: 320 })],
        ...lump(76, 0), ...lump(192, -5),
      ],
    ],
  },
  // A flare pistol: a light thump, then the flare fizzing up into the sky.
  'flare-gun': {
    designs: [
      // The shot, and a bright trail climbing away.
      [
        [flare('flare_gun_shot_01', 7, { pitch: [-1, 0.5], durationMs: 2600, fadeOutMs: 1300 })],
        crack([-9, -7], { holdMs: 9, decayMs: 12 }), weight([-6, -4], { pitch: [-1, 1], holdMs: 50, decayMs: 50, durationMs: 300 }),
      ],
      // The hammer drops, the shot follows and the trail hangs in the air.
      [
        [flare('flare_gun_shot_02', 9, { gainDb: [-14, -11], pitch: [-2, 0], durationMs: 50, fadeOutMs: 20 })],
        [flare('flare_gun_shot_02', 56, { atMs: 47, pitch: [-0.5, 1], durationMs: 3500, fadeOutMs: 1900 })],
        weight([-7, -5], { atMs: 66, pitch: [-1, 1], holdMs: 50, decayMs: 50, durationMs: 300 }),
        [flare('road_flare_ignites_and_burns_01', 1500, { atMs: 90, gainDb: [-17, -14], pitch: [0, 2], fadeInMs: 160, highpassHz: 900, durationMs: 2700, fadeOutMs: 2100 })],
      ],
      // A launcher's hollow thump, then the flare fizzing off into the sky.
      [
        [heavy('grenade_launcher_shot_01', 7, { pitch: [0, 1.5], holdMs: 26, decayMs: 40, durationMs: 420, fadeOutMs: 220 })],
        crack([-4, -2], { holdMs: 9, decayMs: 12 }), weight([-8, -6], { pitch: [-1, 1], holdMs: 60, decayMs: 50, durationMs: 300 }),
        [flare('flare_gun_shot_01', 90, { atMs: 60, gainDb: [-10, -8], pitch: [-1.5, 0], fadeInMs: 60, durationMs: 2500, fadeOutMs: 1500 })],
      ],
    ],
  },
  // A handgun falling out of a hand onto the floor.
  'gun-drop': {
    designs: [
      // Hard ground: it lands, then the grip slaps down.
      [
        [hand('gun_drop_hard_ground_01', 7, { pitch: [-1, 0.5], durationMs: 430, fadeOutMs: 180 })],
        rattle(3, [-7, -4]), rattle(68, [-9, -6]),
        frame(3, [-8, -6]),
      ],
      // Floorboards: it bounces and slides to a stop.
      [
        [hand('gun_drop_wood_floor_and_slide_01', 9, { pitch: [-1, 0.5], durationMs: 860, fadeOutMs: 350 })],
        rattle(4, [-9, -6]), rattle(136, [-6, -4]), rattle(214, [-7, -5]),
      ],
      // Tile: two light hits with more steel in them.
      [
        [hand('gun_drop_hard_ground_02', 8, { pitch: [0, 1.5], fadeOutMs: 180 })],
        all([steel('steel_on_steel_04', 9), steel('steel_on_steel_02', 7), steel('steel_on_steel_09', 7)], { atMs: 3, gainDb: [-7, -4], pitch: [1, 3], holdMs: 16, decayMs: 30, durationMs: 160, fadeOutMs: 60 }),
        rattle(85, [-5, -3]), frame(85, [-9, -7]),
      ],
    ],
  },
  // A pistol pulled out of a holster and brought up.
  'gun-draw': {
    designs: [
      // The strap snaps open, leather drags, the gun comes free.
      [
        [hand('pistol_draw_from_leather_holster_01', 7, { pitch: [-1, 0.5], fadeOutMs: 200 })],
        rattle(434, [-9, -6], { pitch: [-1, 1] }), frame(434, [-12, -9]),
      ],
      // A fast draw: one short rip of leather.
      [
        [hand('pistol_draw_from_holster_01', 34, { pitch: [-0.5, 1], fadeOutMs: 90 })],
        [hand('pistol_draw_from_leather_holster_01', 330, { gainDb: [-7, -4], pitch: [0, 1.5], fadeInMs: 25, durationMs: 340, fadeOutMs: 180 })],
        rattle(84, [-8, -5], { pitch: [0, 2] }),
      ],
      // An old six-gun lifted out of heavy leather: it knocks loose, then slides clear.
      [
        [hand('revolver_out_of_holster_04', 72, { pitch: [-1, 0.5], fadeOutMs: 160 })],
        [hand('revolver_out_of_holster_03', 150, { gainDb: [-6, -3], pitch: [-1, 1], fadeOutMs: 160 })],
        rattle(18, [-8, -5]), rattle(142, [-9, -6], { pitch: [-1, 1] }),
      ],
    ],
  },
  // A gun pushed down into a leather holster until it seats.
  'gun-holster': {
    designs: [
      // A big revolver into heavy leather: a short drag and a solid stop.
      [
        [hand('revolver_into_holster_02', 95, { pitch: [-1.5, 0], fadeOutMs: 200 })],
        rattle(87, [-14, -11]), frame(131, [-7, -4]),
      ],
      // A small pistol: it slaps the mouth of the holster, slides down and clicks in.
      [
        [hand('pistol_into_holster_01', 7, { pitch: [-1, 0.5], durationMs: 520, fadeOutMs: 260 })],
        [hand('revolver_into_holster_04', 175, { atMs: 262, gainDb: [-8, -5], pitch: [-1, 1], fadeInMs: 8, fadeOutMs: 200 })],
        frame(275, [-9, -6]),
      ],
      // Dropped in: straight to the stop.
      [
        [hand('revolver_into_holster_05', 112, { pitch: [-1, 0.5], fadeOutMs: 180 })],
        [hand('revolver_into_holster_01', 205, { gainDb: [-7, -4], pitch: [-1, 1], fadeInMs: 6, fadeOutMs: 220 })],
        frame(34, [-7, -4]),
      ],
      // Fumbled at the mouth of the holster, then pressed home.
      [
        [hand('revolver_into_holster_01', 10, { pitch: [0, 1.5], fadeOutMs: 200 })],
        rattle(98, [-13, -10]), rattle(210, [-7, -5]), frame(232, [-7, -4]),
      ],
    ],
  },
  // A bullet through a window: a hard bright crack, then the pieces coming down.
  'bullet-hit-glass': {
    designs: [
      // The whole pane goes at once.
      [
        [pane('window_pane_smash_09', 5, { pitch: [0, 1.5] })],
        [pane('window_pane_smash_12', 5, { gainDb: [-3, -1], pitch: [0, 2] })],
        [pane('window_pane_smash_10', 128, { atMs: 95, gainDb: [-8, -5], pitch: [0, 1.5], fadeInMs: 8 })],
      ],
      // Punched through, and big shards drop out of the frame.
      [
        [pane('window_smash_indoors_01', 5, { pitch: [0, 1], durationMs: 1200, fadeOutMs: 400 })],
        [pane('window_pane_smash_02', 5, { gainDb: [-4, -2], pitch: [0, 1.5], durationMs: 1450, fadeOutMs: 400 })],
        [pane('window_pane_smash_16', 5, { gainDb: [-3, -1], pitch: [0, 1.5], durationMs: 180, fadeOutMs: 90 })],
      ],
      // Thin glass, high and quick.
      [
        [pane('window_smash_indoors_06', 5, { pitch: [0.5, 2], fadeOutMs: 200 })],
        [pane('window_pane_smash_03', 5, { gainDb: [-3, -1], pitch: [0.5, 2] })],
        [pane('window_pane_smash_05', 5, { gainDb: [-4, -2], pitch: [0, 2] })],
        [pane('window_pane_smash_17', 5, { gainDb: [-3, -1], pitch: [0, 1.5], durationMs: 110, fadeOutMs: 50 })],
        [pane('window_pane_smash_09', 5, { gainDb: [-2, 0], pitch: [1, 2.5], durationMs: 260, fadeOutMs: 180 })],
      ],
    ],
  },
  // A bullet into water: a hard slap on the surface, then the spray falling back.
  'bullet-hit-water': {
    designs: [
      // Deep water: a slap with a gulp under it.
      [
        [water('water_snap_04', 5, { pitch: [-1.5, 0], fadeOutMs: 200 })],
        [water('water_snap_01', 5, { gainDb: [-3, -1], pitch: [-1, 1], fadeOutMs: 200 })],
        [stone('stone_drop_in_water_01', 46, { gainDb: [-10, -7], pitch: [-1, 1], durationMs: 700, fadeOutMs: 350 })],
      ],
      // Shallow: sharp, with a lot of spray.
      [
        [water('water_snap_02', 6, { pitch: [-1, 0.5], fadeOutMs: 200 })],
        [water('water_snap_03', 5, { gainDb: [-4, -2], pitch: [-1, 1], fadeOutMs: 200 })],
        [water('water_snap_10', 4, { atMs: 6, gainDb: [-6, -3], pitch: [-1, 1], durationMs: 760, fadeOutMs: 300 })],
      ],
      // Heavy round: the water is thrown up and rains back down.
      [
        [water('rock_splash_01', 10, { pitch: [-0.5, 1], holdMs: 260, decayMs: 260, durationMs: 1300, fadeOutMs: 500 })],
        [water('water_snap_04', 5, { gainDb: [-3, -1], pitch: [0, 2], fadeOutMs: 200 })],
        [water('water_snap_02', 6, { gainDb: [-6, -4], pitch: [-1, 1], fadeOutMs: 200 })],
      ],
    ],
  },
  // The safety catch of a gun pushed over.
  'safety-click': {
    designs: [
      // A bolt-action rifle.
      [
        [hand('rifle_safety_click_01', 4, { pitch: [-0.8, 0.8], durationMs: 190, fadeOutMs: 110 })],
        [gunClick('glock19_small_click_01'), gunClick('glock19_small_click_03')].map(take => ({ ...take, gainDb: [-9, -6], pitch: [-2, 0] })),
      ],
      // A pump shotgun: a big button through the receiver.
      [
        [hand('shotgun_safety_click_01', 4, { pitch: [-2, -0.5], fadeOutMs: 60 })],
        all([revolver('seat_click_01', 17), revolver('seat_click_02', 31)], { gainDb: [-6, -3], pitch: [-2, 0], durationMs: 100, fadeOutMs: 60 }),
        frame(1, [-10, -7]),
      ],
      // A stiff lever: it gives, then snaps into its notch.
      [
        [hand('rifle_safety_click_03', 7, { pitch: [1, 2.5], durationMs: 190, fadeOutMs: 110 })],
        [hand('rifle_safety_click_02', 5, { atMs: 46, gainDb: [-5, -3], pitch: [-3, -1.5], durationMs: 170, fadeOutMs: 100 })],
      ],
    ],
  },
  // A bullet striking a body: a sharp slap, wet behind it.
  'bullet-hit-flesh': {
    designs: [
      // Hard and wet.
      [
        [flesh('gore_hit_03', 7, { pitch: [-1, 0.5], holdMs: 90, decayMs: 110, durationMs: 420, fadeOutMs: 180 })],
        all([body('skin_smack_02', 8), body('skin_smack_06', 7)], { gainDb: [-6, -3], pitch: [-1, 1], holdMs: 20, decayMs: 26, durationMs: 120, fadeOutMs: 50 }),
        chest([-5, -3]),
      ],
      // A short smack.
      [
        [flesh('gore_hit_02', 6, { pitch: [-0.5, 1], holdMs: 60, decayMs: 80, durationMs: 330, fadeOutMs: 150 })],
        all([body('steak_on_wood_01', 8), body('steak_on_wood_02', 8)], { gainDb: [-4, -2], pitch: [-2, 0], durationMs: 120, fadeOutMs: 60 }),
        chest([-7, -5]),
      ],
      // Heavy, with a spatter after it.
      [
        [flesh('arrow_into_melon_05', 5, { pitch: [-0.5, 1], fadeOutMs: 180 })],
        [flesh('gore_hit_04', 6, { gainDb: [-2, 0], pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 200 })],
        [flesh('bullet_wet_hit_01', 16, { gainDb: [-5, -3], pitch: [-1, 1], fadeOutMs: 50 })],
        chest([-3, -1]),
      ],
    ],
  },
  // A grenade thrown: the arm whips over and the lever pings off.
  'grenade-throw': {
    designs: [
      // A hard overarm throw.
      [
        [swing('427823', 138, { pitch: [-1.5, 0.5], durationMs: 420, fadeOutMs: 220 })],
        lever(78, [-7, -5]),
        all([sleeve('leather_jacket_move_03', 90), sleeve('leather_jacket_move_04', 84)], { gainDb: [-11, -8], pitch: [-1, 1], fadeInMs: 10, durationMs: 260, fadeOutMs: 150 }),
      ],
      // A quick flick from the elbow, the lever first.
      [
        [swing('72189', 98, { atMs: 40, pitch: [0, 2], durationMs: 340, fadeOutMs: 220 })],
        lever(0, [-4, -2]),
        [sleeve('leather_jacket_move_02', 137, { gainDb: [-10, -7], pitch: [-1, 1], durationMs: 200, fadeOutMs: 120 })],
      ],
      // Thrown from behind cover: the sleeve snaps past, the lever comes off late.
      [
        [hand('cloth_throw_01', 12, { pitch: [0, 2], highpassHz: 130, durationMs: 370, fadeOutMs: 200 }), hand('cloth_throw_03', 20, { pitch: [0, 2], highpassHz: 130, durationMs: 345, fadeOutMs: 200 })],
        [swing('427823', 138, { atMs: 24, gainDb: [-9, -6], pitch: [1, 3], durationMs: 340, fadeOutMs: 200 })],
        lever(150, [-6, -4]),
      ],
    ],
  },
  // A bullet into packed snow: a dull punch and a puff of crumbs.
  'bullet-hit-snow': {
    designs: [
      // Punched deep into frozen snow: sharp, then crumbs.
      [
        [snow('harpoon_into_snow_01', 12, { pitch: [-1.5, 0.5], holdMs: 160, decayMs: 160, durationMs: 560, fadeOutMs: 300 }), snow('harpoon_into_snow_05', 37, { pitch: [-1.5, 0.5], durationMs: 480, fadeOutMs: 260 })],
        [snow('snowball_on_concrete_01', 5, { gainDb: [-6, -4], pitch: [-1, 1], durationMs: 600, fadeOutMs: 350 })],
        packed([-3, -1]),
      ],
      // A quick, crisp punch.
      [
        [snow('snowball_smash_01', 6, { pitch: [-1.5, 0.5] })],
        [snow('harpoon_into_snow_short_02', 20, { gainDb: [-6, -4], pitch: [-1, 1], durationMs: 110, fadeOutMs: 60 })],
        all([ground('stick_into_soft_dirt_03', 8), ground('stick_into_soft_dirt_11', 8), ground('stick_into_soft_dirt_08', 9)], { gainDb: [-6, -3], pitch: [-2, 0], holdMs: 12, decayMs: 18, durationMs: 90, fadeOutMs: 40 }),
        packed([-3, -1]),
      ],
      // Hard packed snow over concrete, bits scattering.
      [
        [snow('snowball_on_concrete_01', 5, { pitch: [-1, 0.5], durationMs: 800, fadeOutMs: 400 })],
        [snow('harpoon_into_snow_03', 8, { gainDb: [-3, -1], pitch: [-0.5, 1.5], durationMs: 260, fadeOutMs: 140 }), snow('harpoon_into_snow_04', 10, { gainDb: [-3, -1], pitch: [-0.5, 1.5], durationMs: 260, fadeOutMs: 140 })],
        [snow('snowball_hit_01', 14, { gainDb: [-8, -5], pitch: [-1, 1], durationMs: 700, fadeOutMs: 400 })],
        packed([-5, -3]),
      ],
    ],
  },
  // Ammunition picked up: metal, weight, rounds shaking together.
  'ammo-pickup': {
    designs: [
      // A steel can grabbed by its handle, full of rounds.
      [
        [ammo('ammo_can_clunk_04', 5, { pitch: [-1, 0.5], highpassHz: 70, holdMs: 170, decayMs: 110, durationMs: 460, fadeOutMs: 180 })],
        loose(18, [-9, -6]),
        frame(3, [-9, -6]),
      ],
      // A handful of loose rounds.
      [
        [ammo('rifle_cartridges_clang_01', 200, { pitch: [-2, -0.5], durationMs: 520, fadeOutMs: 260 })],
        [brass('handful_concrete_03', 0, { gainDb: [-8, -5], pitch: [-3, -1], durationMs: 300, fadeOutMs: 180 }), brass('handful_concrete_05', 0, { gainDb: [-8, -5], pitch: [-3, -1], durationMs: 300, fadeOutMs: 180 })],
        [sleeve('jacket_move_07', 24, { gainDb: [-8, -5], pitch: [0, 2], durationMs: 180, fadeOutMs: 100 })],
      ],
      // A small box of rounds snatched up: two quick knocks.
      [
        [ammo('ammo_can_clunk_02', 3, { pitch: [3, 4.5], highpassHz: 90, holdMs: 60, decayMs: 50, durationMs: 190, fadeOutMs: 90 })],
        [ammo('ammo_can_clunk_03', 3, { atMs: 128, gainDb: [-3, -1], pitch: [2, 3.5], highpassHz: 90, holdMs: 60, decayMs: 60, durationMs: 230, fadeOutMs: 110 })],
        loose(6, [-8, -5], { pitch: [0, 2], durationMs: 260, fadeOutMs: 160 }), loose(134, [-10, -7], { pitch: [0, 2], durationMs: 300, fadeOutMs: 200 }),
      ],
    ],
  },
  // A bullet on thick steel plate: a hard clang that keeps ringing.
  'bullet-hit-steel': {
    designs: [
      // Thin armour plate, bright and hard.
      [
        [plate('steel_plate_3mm_hit_01', 0, { pitch: [-0.5, 1], holdMs: 34, decayMs: 75, durationMs: 900, fadeOutMs: 400 })],
        [metal('knife_metal_ring_01', 5, { gainDb: [-6, -4], pitch: [0, 1.5], durationMs: 1100, fadeOutMs: 700 })],
        spit([-5, -3]),
      ],
      // Thick plate: a deeper clang and a long clear note.
      [
        [plate('steel_plate_16mm_hit_01', 0, { pitch: [-2, -0.5], durationMs: 92, fadeOutMs: 34 })],
        [plate('steel_plate_16mm_ring_01', 0, { atMs: 5, gainDb: [-13, -11], pitch: [-2, -0.5], fadeInMs: 6, durationMs: 1300, fadeOutMs: 800 })],
        all([steel('metal_clang_02', 13), steel('metal_clang_03', 9), steel('metal_clang_04', 9)], { gainDb: [-3, -1], pitch: [-1, 1], holdMs: 60, decayMs: 80, durationMs: 420, fadeOutMs: 200 }),
        spit([-4, -2]),
      ],
      // A hanging steel target: a bright ping.
      [
        [['01', 8], ['03', 8]].map(([n, ms]) => plate(`metal_target_ping_${n}`, ms, { pitch: [-1, 0.5], highpassHz: 120, durationMs: 1200, fadeOutMs: 700 })),
        [['02', 6], ['05', 8]].map(([n, ms]) => plate(`metal_target_ping_${n}`, ms, { gainDb: [-6, -3], pitch: [1.5, 3], highpassHz: 120, durationMs: 700, fadeOutMs: 400 })),
        all([steel('steel_on_steel_01', 8), steel('steel_on_steel_04', 8), steel('steel_on_steel_10', 7)], { gainDb: [-5, -3], pitch: [-1, 1], holdMs: 26, decayMs: 40, durationMs: 240, fadeOutMs: 110 }),
        spit([-4, -2]),
      ],
    ],
  },
  // A bullet splitting a plank: a sharp crack, and splinters after it.
  'bullet-hit-plank': {
    designs: [
      // The board splits along the grain.
      [
        [split('split_log_11', 9, { pitch: [0, 1.5], durationMs: 260, fadeOutMs: 140 })],
        [splinters('gum_tree_splintering_01', 1488, { gainDb: [-4, -2], pitch: [-1, 1], holdMs: 60, decayMs: 120, durationMs: 420, fadeOutMs: 200 })],
        all([board('blow_dart_plywood_03', 8), board('blow_dart_plywood_06', 8)], { gainDb: [-3, -1], pitch: [-2, 0], durationMs: 90, fadeOutMs: 40 }),
        all([board('axe_chop_wood_17', 9), board('axe_chop_wood_08', 10)], { gainDb: [-5, -3], pitch: [-1, 1], holdMs: 40, decayMs: 40, durationMs: 200, fadeOutMs: 90 }),
      ],
      // Punched clean through, chips scattering.
      [
        [split('split_log_05', 10, { pitch: [0.5, 2], durationMs: 240, fadeOutMs: 130 })],
        [splinters('conifer_tree_cracks_01', 206, { gainDb: [-3, -1], pitch: [0, 2], holdMs: 150, decayMs: 130, durationMs: 460, fadeOutMs: 220 })],
        all([board('blow_dart_plywood_04', 9), board('blow_dart_plywood_05', 8)], { gainDb: [-3, -1], pitch: [-1, 1], durationMs: 90, fadeOutMs: 40 }),
      ],
      // A thin panel bursts: dry, bright, over at once.
      [
        [panel('wood_panel_crack_01', 63, { pitch: [-1.5, 0], durationMs: 300, fadeOutMs: 160 })],
        [panel('wood_panel_crack_03', 62, { gainDb: [-4, -2], pitch: [-2, 0], durationMs: 280, fadeOutMs: 150 })],
        all([board('axe_chop_wood_08', 10), board('axe_chop_wood_17', 9)], { gainDb: [-1, 1], pitch: [-2, 0], holdMs: 50, decayMs: 50, durationMs: 220, fadeOutMs: 100 }),
        [panel('wood_panel_crack_07', 14, { atMs: 118, gainDb: [-13, -10], pitch: [-1, 1], durationMs: 240, fadeOutMs: 120 })],
      ],
    ],
  },
  // A belt of linked rounds: steel links pouring over each other, cartridges knocking.
  'ammo-belt': {
    designs: [
      // Pulled out of its box and laid across.
      [
        [ammo('steel_links_drop_01', 8, { gainDb: -5, pitch: [-2, -0.5], holdMs: 380, decayMs: 260, durationMs: 1150, fadeOutMs: 450 })],
        loose(90, [-7, -4], { durationMs: 760, fadeOutMs: 380 }),
        frame(0, [-4, -2]), frame(150, [-2, 0]), frame(390, [-5, -3]),
      ],
      // Lifted hand over hand: three short pulls.
      [
        [links(8, 8, { pitch: [-3, -1.5], fadeOutMs: 160 })],
        [links(4, 8, { atMs: 215, gainDb: [-3, -1], pitch: [-3, -1.5], fadeOutMs: 160 })],
        [links(7, 9, { atMs: 440, gainDb: [-1, 0], pitch: [-3, -1.5] })],
        loose(4, [-6, -4], { durationMs: 200, fadeOutMs: 120 }), loose(219, [-7, -5], { durationMs: 210, fadeOutMs: 120 }), loose(442, [-5, -3], { durationMs: 420, fadeOutMs: 260 }),
        frame(2, [-7, -4]), frame(219, [-9, -6]), frame(442, [-6, -3]),
      ],
      // Dropped over the feed tray, the rounds clanking down one by one.
      [
        [ammo('rifle_cartridges_clang_05', 452, { pitch: [-2.5, -1], durationMs: 900, fadeOutMs: 450 })],
        [ammo('rifle_cartridges_clang_01', 200, { atMs: 45, gainDb: [-5, -3], pitch: [-1.5, 0], durationMs: 700, fadeOutMs: 350 })],
        [ammo('chain_links_drop_01', 226, { gainDb: [-9, -7], pitch: [-4, -2], durationMs: 260, fadeOutMs: 160 })],
        [ammo('steel_links_drop_01', 156, { gainDb: [-7, -5], pitch: [-3, -2], holdMs: 160, decayMs: 160, durationMs: 700, fadeOutMs: 350 })],
        frame(1, [-6, -3]), frame(163, [-10, -7]), frame(330, [-11, -8]),
      ],
    ],
  },
  // Rifles far off, out of sight. No shot marks where the loop comes round.
  'distant-gunfire': {
    loopMs: 15000,
    designs: [
      // Single shots traded across a valley.
      [
        ...farAcross(3, 240, 15000, -4, 0.3), farShot(1, 1350, 0, -0.3), farShot(3, 2530, -3, 0.35), farShot(0, 3160, -5, -0.45), farShot(5, 4420, -1, 0.1), farShot(4, 5060, -6, 0.5),
        farShot(2, 6480, -2, -0.2), farShot(1, 6890, -4, -0.2), farShot(3, 8210, -1, 0.4), farShot(5, 9670, -5, -0.4), farShot(0, 10190, -2, 0.05),
        farShot(4, 11540, -3, 0.45), farShot(1, 12080, -6, -0.3), farShot(2, 13320, -1, 0.2), farShot(5, 14100, -4, -0.4),
      ],
      // Automatic fire in short bursts, answered one shot at a time.
      [
        ...farAcross(5, 200, 15000, -4, 0.3), ...farBurst(0, 5, 98, 1350, -1, -0.35), farShot(1, 2700, -3, 0.4), farShot(3, 3350, -5, 0.4),
        ...farBurst(2, 3, 98, 4500, -2, -0.35), farShot(5, 5900, -2, 0.3), ...farBurst(4, 6, 98, 7050, -2, -0.35),
        farShot(1, 8800, -4, 0.45), farShot(3, 9400, -2, 0.2), ...farBurst(1, 4, 98, 10650, -1, -0.35),
        farShot(5, 12150, -4, 0.35), ...farBurst(3, 3, 98, 13250, -3, -0.35), farShot(1, 14350, -5, 0.4),
      ],
      // A bigger fight: a cannon beyond the hills, rifles in front of it.
      [
        ...farAcross(1, 180, 15000, -5, 0.4), farCannon(1250, 0, [-0.3, 0.3], 0.15), farShot(3, 2450, -5, -0.4), ...farBurst(0, 4, 104, 3300, -5, 0.4), farShot(5, 4900, -4, -0.35),
        farCannon(6250, -2, [-1.4, -0.9], -0.2), farShot(1, 7000, -6, 0.45), farShot(4, 7650, -5, 0.45), ...farBurst(2, 6, 104, 8800, -5, 0.4),
        farShot(3, 10450, -4, -0.4), farCannon(11300, -1, [0.6, 1], 0.05), farShot(0, 12250, -6, -0.4), ...farBurst(4, 3, 104, 13100, -5, 0.4), farShot(5, 14250, -5, -0.35),
      ],
    ],
  },
  // The hammer falling on an empty chamber.
  'revolver-dry-fire': {
    designs: [
      // Trigger pulled right through: the cylinder clicks round, then the hammer drops.
      [
        [revolver('double_action_dry_fire_02', 34, { pitch: [-1, 0.5], durationMs: 300, fadeOutMs: 170 })],
        [revolver('hammer_fall_single_action_01', 26, { atMs: 68, gainDb: [-7, -5], pitch: [-2, 0], durationMs: 130, fadeOutMs: 80 })],
        frame(69, [-8, -5]),
      ],
      // An old single-action: one heavy steel clack.
      [
        [revolver('hammer_fall_single_action_01', 24, { pitch: [-1.5, 0], durationMs: 128, fadeOutMs: 70 })],
        [revolver('hammer_fall_magnum_02', 19, { gainDb: [-5, -3], pitch: [-1.5, 0.5], durationMs: 260, fadeOutMs: 170 })],
        frame(3, [-7, -4]),
      ],
      // The hammer drops and the trigger springs back.
      [
        all([revolver('hammer_fall_magnum_04', 18), revolver('hammer_fall_magnum_06', 13)], { pitch: [0, 1.5], durationMs: 240, fadeOutMs: 150 }),
        [revolver('hammer_fall_single_action_02', 28, { gainDb: [-5, -3], pitch: [-1, 1], durationMs: 110, fadeOutMs: 60 })],
        all([revolver('trigger_reset_magnum_02', 40), revolver('trigger_reset_magnum_04', 45)], { atMs: [215, 255], gainDb: [-9, -6], pitch: [-1, 1], durationMs: 190, fadeOutMs: 120 }),
        frame(4, [-8, -5]),
      ],
    ],
  },
};
