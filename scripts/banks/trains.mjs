// Steam, rail and fire. Times in ms point just before the contact named in the comment.
// Whistles, horns and bells are single real ones close to their own pitch. Nothing is stacked into a chord.
const from = pack => (id, startMs, options) => ({ source: `cc0/trains-${pack}/${id}.flac`, startMs, ...options });
const engine = from('steam-engine');
const steam = from('steam-hiss');
const whistle = from('steam-whistle');
const horn = from('horn');
const crossing = from('crossing-bell');
const gong = from('tram-bell');
const passing = from('pass-by');
const wheels = from('wheels');
const carriage = from('interior');
const coupler = from('coupling');
const brake = from('brakes');
const door = from('doors');
const metro = from('subway');
const fire = from('furnace');
const coal = from('coal');
const tank = from('boiler');
const steel = (id, startMs, options) => ({ source: `cc0/steel-strikes/${id}.flac`, startMs, ...options });

// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));
// Loop beds run a second past the loop, where the render folds them back onto the start.
const bed = (loopMs, pool, settings) => all(pool, { durationMs: loopMs + 1100, fadeInMs: 20, fadeOutMs: 20, ...settings });

// Rhythmic beds: each start and pitch pair puts a whole number of beats in the loop, so the pitch is fixed.
const simmer = gainDb => bed(10000, [steam('steam_pipe_soft_01', 0), steam('steam_pipe_soft_01', 1300), steam('steam_pipe_soft_01', 2600)], { gainDb });

// One heavy chuff per beat, each a different stroke of the same engine pulling away.
const chuffs = [135, 1530, 2710, 3840, 5835, 7625, 8455, 9245, 9990, 10720, 11415, 12090, 12765, 13440, 14110, 14775];
const heavy = (beatMs, beats) => Array.from({ length: beats }, (_, i) => [0, 5].map(skip => engine('heavy_start_chuffs_01', chuffs[2 + (i * 3 + skip) % 14] - 25, {
  atMs: i * beatMs, durationMs: 690, fadeInMs: 15, fadeOutMs: 260, gainDb: i % 4 ? [-3, -1] : [-1, 0],
})));

// Single wheels hitting a rail joint, and two bogies of a wagon crossing it: da-dum, da-dum.
const clacks = [
  wheels('bogie_clacks_01', 228), wheels('bogie_clacks_01', 508), wheels('bogie_clacks_02', 445),
  wheels('bogie_clacks_03', 944), wheels('bogie_clacks_03', 1232), wheels('bogie_clacks_04', 473),
];
const wagons = (everyMs, count) => Array.from({ length: count }, (_, wagon) => [0, 285, 780, 1065].map((axle, i) =>
  [0, 1, 2].map(skip => ({ ...clacks[(wagon * 4 + i + skip * 2) % clacks.length], atMs: 150 + wagon * everyMs + axle, durationMs: 250, fadeInMs: 2, fadeOutMs: 170, gainDb: i % 2 ? [-4, -2] : [-2, 0] })))).flat();

const scoops = [
  ['coal_scoop_01', 52], ['coal_scoop_02', 35], ['coal_scoop_03', 24], ['coal_scoop_05', 40], ['coal_scoop_06', 50], ['coal_scoop_07', 45], ['coal_scoop_08', 60],
].map(([id, startMs]) => coal(id, startMs));
const throws = [coal('shovel_throw_clang_01', 60), coal('shovel_throw_clang_02', 20), coal('shovel_throw_clang_03', 72), coal('shovel_throw_clang_05', 40)];

export default {
  'steam-engine-chuff': { loopMs: 10000, designs: [
    // A narrow-gauge locomotive pulling away at a brisk trot.
    [
      bed(10000, [engine('px48_brisk_chuff_01', 140, { pitch: -0.617 }), engine('px48_brisk_chuff_02', 180, { pitch: -0.297 }), engine('px48_brisk_chuff_01', 1340, { pitch: 0.495 })]),
      simmer([-20, -17]),
    ],
    // A heavy goods engine starting slowly. Every chuff stands on its own.
    [...heavy(10000 / 12, 14), simmer([-10, -8])],
    // An express at speed. The chuffs run into each other.
    [
      bed(10000, [engine('express_chuff_01', 290, { pitch: -0.815 }), engine('express_chuff_01', 960, { pitch: 0.795 })]),
      simmer([-20, -17]),
    ],
    // The goods engine up to speed, even and strong.
    [
      bed(10000, [engine('heavy_engine_running_01', 6400, { pitch: -0.421 }), engine('heavy_engine_running_01', 1540, { pitch: -0.279 }), engine('heavy_engine_running_01', 7870, { pitch: 0.207 })]),
      simmer([-18, -15]),
    ],
    // A big stationary mill engine: a hiss, then a heavy stroke.
    [
      bed(10000, [engine('mill_engine_01', 270, { pitch: 0.189 }), engine('mill_engine_01', 6220, { pitch: 0.207 }), engine('mill_engine_01', 3600, { pitch: 0.172 })]),
      simmer([-20, -17]),
    ],
  ] },

  'steam-engine-idle': { loopMs: 10000, designs: [
    // A small locomotive standing under pressure, its pump thumping.
    [
      bed(10000, [engine('px48_idle_pump_01', 450, { pitch: -0.797 }), engine('px48_idle_pump_01', 2020, { pitch: -0.815 })]),
      simmer([-20, -17]),
    ],
    // A big engine at the platform, ticking and breathing.
    [
      bed(10000, [engine('standing_engine_pump_01', 2600, { pitch: -0.599 }), engine('standing_engine_pump_01', 1340, { pitch: -0.104 })]),
      simmer([-18, -15]),
    ],
    // The air pump running beside the boiler.
    [
      bed(10000, [engine('air_pump_01', 1630, { pitch: -0.635 }), engine('air_pump_01', 110, { pitch: -0.191 }), engine('air_pump_01', 2870, { pitch: -0.174 })], { highpassHz: 900 }),
      bed(10000, [steam('steam_pipe_loud_01', 0), steam('steam_pipe_loud_01', 2500)], { gainDb: [-11, -8], lowpassHz: 2500 }),
    ],
  ] },

  'steam-puff': { designs: [
    // One bright chuff from the chimney with the cylinder's push under it.
    [
      all([engine('px48_single_puffs_01', 95), engine('px48_single_puffs_03', 798), engine('px48_single_puffs_02', 1280), engine('px48_single_puffs_02', 2032)], { durationMs: 620, fadeInMs: 4, fadeOutMs: 400, pitch: [-1, 1] }),
      all([engine('santa_single_chuffs_01', 1965), engine('santa_single_chuffs_01', 3360), engine('santa_single_chuffs_01', 125)], { durationMs: 420, fadeInMs: 4, fadeOutMs: 220, gainDb: [-8, -5], pitch: [-1, 1] }),
    ],
    // One heavy, slow stroke of a goods engine.
    [
      all(chuffs.slice(3, 11).map(ms => engine('heavy_start_chuffs_01', ms + 12)), { durationMs: 480, fadeInMs: 4, fadeOutMs: 260, pitch: [-1, 0.5] }),
      all([steam('boiler_water_release_01', 80), steam('locomotive_burst_01', 60)], { durationMs: 420, fadeInMs: 6, fadeOutMs: 360, gainDb: [-13, -10], highpassHz: 1200 }),
    ],
    // A short, hard blast up the chimney.
    [
      all([145, 605, 1055, 1550, 2055, 2520].map(ms => engine('station_start_chuffs_01', ms + 6)), { durationMs: 420, fadeInMs: 4, fadeOutMs: 220, pitch: [-1, 1] }),
      all([engine('px48_single_puffs_01', 2420), engine('px48_single_puffs_02', 1280), engine('px48_single_puffs_01', 3100)], { durationMs: 460, fadeInMs: 4, fadeOutMs: 330, gainDb: [-11, -8], highpassHz: 900 }),
    ],
  ] },

  'steam-train-depart': { designs: [
    // A heavy engine takes the strain: slow, separate chuffs.
    [
      [engine('heavy_start_chuffs_01', 105, { durationMs: 6000, fadeInMs: 4, fadeOutMs: 900, pitch: [-0.5, 1] })],
      [steam('locomotive_burst_01', 40, { atMs: 60, durationMs: 1900, fadeInMs: 20, fadeOutMs: 700, gainDb: [-12, -9], highpassHz: 700 })],
      [steam('steam_pipe_soft_01', [1000, 6000], { durationMs: 6000, fadeInMs: 40, fadeOutMs: 1100, gainDb: [-16, -13] })],
    ],
    // A light engine slips away quickly, chuff on chuff.
    [
      [engine('station_start_chuffs_01', 137, { durationMs: 3300, fadeInMs: 4, fadeOutMs: 900, pitch: [-1, 1] })],
      [steam('radiator_steam_01', [1000, 8000], { durationMs: 3300, fadeInMs: 30, fadeOutMs: 1500, gainDb: [-20, -17], highpassHz: 1500 })],
    ],
    // A narrow-gauge engine leaves with its cylinder cocks open.
    [
      [engine('px48_slow_chuffs_01', 160, { durationMs: 6000, fadeInMs: 4, fadeOutMs: 900, pitch: [-0.5, 0.5] })],
      [steam('locomotive_burst_02', 40, { atMs: 40, durationMs: 1500, fadeInMs: 20, fadeOutMs: 600, gainDb: [-11, -8], highpassHz: 900 })],
    ],
    // Deep, hollow chuffs under the station roof.
    [
      [engine('santa_single_chuffs_01', 80, { durationMs: 4700, fadeInMs: 4, fadeOutMs: 900, pitch: [-1, 1] })],
      [steam('steam_pipe_loud_01', [1000, 6000], { durationMs: 4700, fadeInMs: 40, fadeOutMs: 1100, gainDb: [-17, -14] })],
    ],
  ] },

  // The second layer is another engine of the same kind, swelling and fading with the train.
  'steam-train-pass-by': { designs: [
    // An express thunders past, close to the line.
    [
      [passing('steam_pass_flying_scotsman_01', 2900, { durationMs: 6000, fadeInMs: 1700, fadeOutMs: 2600, pitch: [-0.7, 0.7] })],
      [engine('express_chuff_01', 1800, { durationMs: 6000, fadeInMs: 2200, fadeOutMs: 2700, gainDb: [-6, -4], pitch: [-0.7, 0.7] })],
    ],
    // A small locomotive works past, every chuff clear.
    [
      [passing('steam_pass_close_chuffs_01', 100, { durationMs: 6000, fadeInMs: 1300, fadeOutMs: 1800, pitch: [-0.7, 0.7] })],
      [passing('steam_pass_slow_01', 4500, { durationMs: 6000, fadeInMs: 2500, fadeOutMs: 2500, gainDb: [-10, -7], pitch: [-0.7, 0.7] })],
    ],
    // A narrow-gauge train swells, passes with a heavy rush and rolls on.
    [
      [passing('steam_pass_narrow_gauge_01', 3200, { durationMs: 6000, fadeInMs: 500, fadeOutMs: 2600, pitch: [-0.7, 0.7] })],
      [engine('px48_brisk_chuff_02', 500, { durationMs: 6000, fadeInMs: 2600, fadeOutMs: 2800, gainDb: [-9, -6], pitch: [-0.7, 0.7] })],
    ],
  ] },

  'steam-hiss': { designs: [
    // A valve lifts. A hard burst that dies away.
    [
      all([steam('locomotive_burst_01', 45), steam('locomotive_burst_02', 40)], { durationMs: [1500, 1900], fadeInMs: 3, fadeOutMs: 600, pitch: [-1, 1] }),
      [steam('radiator_sputter_01', [900, 2600], { durationMs: 1300, fadeInMs: 6, fadeOutMs: 900, gainDb: [-13, -10], highpassHz: 2500 })],
    ],
    // A wet, spitting jet.
    [
      all([steam('radiator_sputter_01', 230), steam('radiator_sputter_01', 985), steam('radiator_sputter_01', 2085)], { durationMs: [900, 1300], fadeInMs: 3, fadeOutMs: 450, pitch: [-1, 1.5] }),
      [steam('boiler_vent_01', 100, { durationMs: 1250, fadeInMs: 6, fadeOutMs: 600, gainDb: [-12, -9], pitch: [-1, 1] })],
    ],
    // A locomotive blows off. Loud at once, then the pressure drains away.
    [
      [steam('station_steam_blast_01', 170, { durationMs: 1650, fadeInMs: 2, fadeOutMs: 1350, pitch: [-1, 1] })],
      [steam('boiler_vent_02', 440, { durationMs: 1500, fadeInMs: 4, fadeOutMs: 900, gainDb: [-7, -4], pitch: [-1, 1] })],
    ],
    // A short, sharp spit and it is shut again.
    [
      [steam('boiler_water_release_01', 82, { durationMs: [420, 520], fadeInMs: 2, fadeOutMs: 300, pitch: [-1, 2] })],
      [steam('safety_valve_01', 60, { durationMs: 380, fadeInMs: 2, fadeOutMs: 280, gainDb: [-7, -4], pitch: [-1, 1.5] })],
    ],
  ] },

  'steam-leak': { loopMs: 8000, designs: [
    // A split pipe spits and flutters.
    [
      bed(8000, [steam('radiator_steam_01', 100), steam('radiator_steam_01', 1900), steam('radiator_steam_01', 4300)]),
      bed(8000, [steam('steam_pipe_soft_01', 500), steam('steam_pipe_soft_01', 4000)], { gainDb: [-14, -11] }),
    ],
    // A joint in the boiler room blows in gusts, with the pipes hissing behind it.
    [
      [steam('radiator_sputter_01', 250, { durationMs: 4400, fadeInMs: 20, fadeOutMs: 500 }), steam('radiator_sputter_01', 0, { durationMs: 4500, fadeInMs: 20, fadeOutMs: 500, pitch: 1 })],
      [steam('radiator_sputter_01', 0, { atMs: 3900, durationMs: 5200, fadeInMs: 500, fadeOutMs: 20, pitch: -1.9 })],
      bed(8000, [steam('steam_pipe_loud_01', 200), steam('steam_pipe_loud_01', 4300)], { gainDb: [-10, -8] }),
    ],
    // A safety valve that no longer seats: a low, rough blow, close to the boiler.
    [
      [steam('safety_valve_01', 300, { durationMs: 3600, fadeInMs: 20, fadeOutMs: 600, pitch: [-0.5, 0.5] })],
      [steam('safety_valve_01', 150, { atMs: 3000, durationMs: 3900, fadeInMs: 600, fadeOutMs: 600, pitch: [-1.2, -0.7] })],
      [steam('safety_valve_01', 420, { atMs: 6300, durationMs: 2800, fadeInMs: 600, fadeOutMs: 20, pitch: [0.6, 1] })],
      bed(8000, [steam('radiator_steam_01', 700), steam('radiator_steam_01', 3100)], { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
  ] },

  'pressure-valve': { designs: [
    // The lever knocks open and the pressure rushes out.
    [
      [steam('boiler_vent_01', 88, { atMs: 20, durationMs: 1150, fadeInMs: 5, fadeOutMs: 950, pitch: [-1, 1] })],
      all([steam('pressure_wheel_turn_02', 63), steam('pressure_wheel_turn_01', 88)], { durationMs: 200, fadeInMs: 1, fadeOutMs: 110, gainDb: [-2, 0], pitch: [-1, 1.5] }),
    ],
    // Two spurts as the valve chatters, then it lets go.
    [
      [steam('radiator_sputter_01', 230, { durationMs: 1050, fadeInMs: 2, fadeOutMs: 350, pitch: [-1, 1.5] })],
      [steam('boiler_water_release_01', 70, { atMs: 760, durationMs: 950, fadeInMs: 8, fadeOutMs: 550, gainDb: [-4, -2], pitch: [-1, 1.5] })],
    ],
    // A relief valve pops with a clank and reseats.
    [
      [steam('safety_valve_01', 55, { atMs: 12, durationMs: 620, fadeInMs: 3, fadeOutMs: 380, pitch: [-1, 1.5] })],
      all([steam('pressure_wheel_turn_03', 103), steam('pressure_wheel_turn_04', 168)], { durationMs: 230, fadeInMs: 1, fadeOutMs: 130, gainDb: [-1, 0], pitch: [-1, 1.5] }),
    ],
  ] },

  // One real whistle per design. The second layer is only the steam that blows it.
  'steam-whistle': { designs: [
    // One long, clear blast, close by.
    [
      [whistle('px48_whistle_long_01', 38, { durationMs: 2850, fadeInMs: 4, fadeOutMs: 200, pitch: [-0.6, 0.6] })],
      [steam('radiator_steam_01', [500, 9000], { durationMs: 2800, fadeInMs: 10, fadeOutMs: 500, gainDb: [-22, -19], highpassHz: 3000 })],
    ],
    // Two rough, wailing blasts from a big engine.
    [
      [whistle('engine_70083_two_blasts_01', 16, { durationMs: 2780, fadeInMs: 4, fadeOutMs: 1100, pitch: [-0.6, 0.6] })],
      [steam('locomotive_burst_01', 45, { durationMs: 1700, fadeInMs: 6, fadeOutMs: 700, gainDb: [-22, -19], highpassHz: 1500 })],
    ],
    // A real chime whistle: long, then short.
    [
      [whistle('chime_whistle_01', 78, { durationMs: 2480, fadeInMs: 4, fadeOutMs: 250, pitch: [-0.6, 0.6] })],
      [steam('boiler_vent_01', 90, { durationMs: 1300, fadeInMs: 6, fadeOutMs: 500, gainDb: [-22, -19], highpassHz: 1500 })],
    ],
    // Two quick, shrill toots from a traction engine.
    [
      [whistle('traction_engine_toot_toot_01', 28, { durationMs: 860, fadeInMs: 4, fadeOutMs: 250, pitch: [-0.6, 0.6] })],
      [steam('locomotive_burst_02', 45, { durationMs: 500, fadeInMs: 6, fadeOutMs: 300, gainDb: [-22, -19], highpassHz: 1500 })],
    ],
    // A loud double toot: ready to leave.
    [
      [whistle('santa_train_double_toot_01', 70, { durationMs: 860, fadeInMs: 4, fadeOutMs: 140, pitch: [-0.6, 0.6] })],
      [steam('radiator_sputter_01', [900, 2600], { durationMs: 1000, fadeInMs: 10, fadeOutMs: 500, gainDb: [-20, -17], highpassHz: 2000 })],
    ],
    // A short toot that rings back from the valley.
    [
      [whistle('goods_engine_toot_01', 100, { durationMs: 2700, fadeInMs: 4, fadeOutMs: 700, pitch: [-0.6, 0.6] })],
      [steam('locomotive_burst_01', 45, { durationMs: 800, fadeInMs: 6, fadeOutMs: 500, gainDb: [-16, -13], highpassHz: 1500 })],
    ],
  ] },

  // One real horn per design, on its own. Mixing two horns sounds like an instrument.
  'train-horn': { designs: [
    // A freight locomotive leans on the horn, a few metres away.
    [[horn('freight_horn_long_01', 85, { durationMs: 3350, fadeInMs: 4, fadeOutMs: 250, pitch: [-0.6, 0.6] })]],
    // A five-chime passenger horn, close and brassy: long, then short.
    [[horn('k5la_two_blasts_01', 2, { durationMs: 3960, fadeInMs: 4, fadeOutMs: 160, pitch: [-0.6, 0.6], echoTailDb: [-26, -24], echoTailMs: 1100 })]],
    // A short, hard warning blast across the yard.
    [[horn('yard_locomotive_horn_01', 45, { durationMs: 2600, fadeInMs: 4, fadeOutMs: 900, pitch: [-0.6, 0.6] })]],
    // Another freight train, one long blast that drops as it goes by.
    [[horn('freight_horn_long_03', 230, { durationMs: [3000, 3600], fadeInMs: 4, fadeOutMs: 200, pitch: [-0.6, 0.6], echoTailDb: [-26, -24], echoTailMs: 1100 })]],
    // A rough, dissonant blast at a crossing.
    [[horn('crossing_horn_long_01', 8, { durationMs: 5600, fadeInMs: 4, fadeOutMs: 900, pitch: [-0.6, 0.6], highpassHz: 160 })]],
  ] },

  // A long train cut short: its nose, then its tail, joined in the steady roar on a passing bogie.
  'train-pass-by': { designs: [
    // A goods train right beside you: the locomotive roars by, then wagon after wagon bangs past.
    [
      [passing('goods_train_pass_close_01', 1500, { durationMs: 6000, fadeInMs: 500, fadeOutMs: 1500, pitch: [-0.6, 0.6] })],
      [passing('freight_pass_heavy_01', 9000, { atMs: 600, durationMs: 4600, fadeInMs: 1400, fadeOutMs: 2400, gainDb: [-14, -11], pitch: [-0.7, 0.7] })],
    ],
    // An electric express at full speed, a few steps from the track.
    [
      [passing('express_pass_close_01', 1300, { durationMs: 2950, fadeInMs: 30, fadeOutMs: 520 })],
      [passing('express_pass_close_01', 9850, { atMs: 2450, durationMs: 3300, fadeInMs: 520, fadeOutMs: 1100 })],
      [passing('passenger_pass_close_01', 3600, { atMs: 400, durationMs: 3600, fadeInMs: 900, fadeOutMs: 1700, gainDb: [-13, -9], pitch: [-1, 1] })],
    ],
    // A diesel passenger train: the locomotive thunders by, then a few coaches.
    [
      [passing('passenger_pass_close_01', 1700, { durationMs: 3900, fadeInMs: 350, fadeOutMs: 520 })],
      [passing('passenger_pass_close_01', 7800, { atMs: 3400, durationMs: 2700, fadeInMs: 520, fadeOutMs: 1200 })],
      [passing('express_pass_close_01', 4000, { atMs: 1500, durationMs: 3300, fadeInMs: 900, fadeOutMs: 1500, gainDb: [-13, -9], pitch: [-1, 1] })],
    ],
    // Wagons roll by and every bogie clacks over the joint.
    [
      [passing('wagons_pass_clacking_01', 6300, { durationMs: 5900, fadeInMs: 400, fadeOutMs: 1500, pitch: [-0.7, 0.7] })],
      [passing('freight_pass_heavy_01', 9000, { durationMs: 5600, fadeInMs: 1600, fadeOutMs: 2700, gainDb: [-12, -9], pitch: [-0.7, 0.7] })],
    ],
    // The end of a heavy freight train rumbles past and leaves.
    [
      [passing('freight_tail_passes_01', 4000, { durationMs: 6000, fadeInMs: 1200, fadeOutMs: 1400, pitch: [-0.7, 0.7] })],
      [passing('freight_pass_heavy_01', 5000, { durationMs: 4800, fadeInMs: 1500, fadeOutMs: 2400, gainDb: [-11, -8], pitch: [-0.7, 0.7] })],
    ],
  ] },

  'train-interior': { loopMs: 12000, designs: [
    // An old wooden carriage behind a steam engine: soft knocks, ticking panels and rumble.
    [
      bed(12000, [carriage('steam_carriage_wooden_01', 4230, { pitch: 0.343 }), carriage('steam_carriage_wooden_01', 7910, { pitch: 0.665 })], { pan: -0.6 }),
      bed(12000, [carriage('steam_carriage_wooden_01', 16740, { pitch: 0.215 }), carriage('steam_carriage_wooden_01', 9740, { pitch: 0.776 })], { pan: 0.6 }),
    ],
    // A tired regional train that rattles in every joint.
    [
      bed(12000, [carriage('hungarian_carriage_rattle_01', 150, { pitch: 0.776 }), carriage('hungarian_carriage_rattle_01', 1990, { pitch: -0.291 })], { pan: -0.7 }),
      bed(12000, [carriage('hungarian_carriage_rattle_01', 7470, { pitch: 0.817 }), carriage('hungarian_carriage_rattle_01', 9180, { pitch: -0.468 })], { pan: 0.7 }),
    ],
    // A modern commuter train: a smooth, hollow rush, and points knocking under the floor.
    [
      bed(12000, [carriage('commuter_train_ride_01', 200), carriage('commuter_train_ride_01', 3000)], { pan: -0.6 }),
      bed(12000, [carriage('commuter_train_ride_01', 13160, { pitch: -0.572 })], { pan: 0.6 }),
    ],
  ] },

  'train-wheels': { loopMs: 12000, designs: [
    // Wagon after wagon over the same joint: da-dum, da-dum.
    [
      ...wagons(2400, 6),
      bed(12000, [wheels('between_carriages_01', 8280, { pitch: -0.058 }), wheels('between_carriages_01', 1000)], { gainDb: [-9, -7] }),
    ],
    // Old rolling stock on jointed track, heard from an open window.
    [
      bed(12000, [wheels('old_carriage_wheels_01', 8880, { pitch: 0.484 }), wheels('old_carriage_wheels_01', 5370, { pitch: 0.3 }), wheels('old_carriage_wheels_01', 6990, { pitch: -1.041 })]),
      bed(12000, [carriage('hungarian_carriage_rattle_01', 1990), carriage('hungarian_carriage_rattle_01', 7470)], { gainDb: [-14, -11], highpassHz: 1200 }),
    ],
    // Freight cars grinding along with clanks and chinks.
    [
      bed(12000, [wheels('freight_cars_clanking_01', 12580, { pitch: -0.572 }), wheels('freight_cars_clanking_01', 540, { pitch: 0.385 }), wheels('freight_cars_clanking_01', 4670, { pitch: 0.872 })]),
      bed(12000, [wheels('freight_train_rolling_01', 1530, { pitch: -0.483 })], { gainDb: [-6, -4] }),
    ],
  ] },

  // Two axles crossing the gap between two rails.
  'rail-joint': { designs: [
    // A wagon bogie: two crisp clacks.
    [
      all([wheels('bogie_clacks_03', 944), wheels('bogie_clacks_01', 228)], { durationMs: 560, fadeInMs: 2, fadeOutMs: 220, pitch: [-1, 1] }),
      all([steel('steel_on_steel_02', 0), steel('steel_on_steel_05', 0), steel('steel_on_steel_09', 0)], { durationMs: 90, fadeOutMs: 70, gainDb: [-14, -11], pitch: [-2, 0] }),
    ],
    // A heavy wagon over a worn joint: a deep double knock with iron in it.
    [
      all([wheels('between_wagons_knocks_01', 1628), wheels('between_wagons_knocks_03', 178), wheels('between_wagons_knocks_01', 288)], { durationMs: 340, fadeInMs: 2, fadeOutMs: 200, pitch: [-1, 1] }),
      all([wheels('between_wagons_knocks_02', 205), wheels('between_wagons_knocks_01', 698)], { atMs: 240, durationMs: 360, fadeInMs: 2, fadeOutMs: 240, gainDb: [-3, -1], pitch: [-1, 1] }),
      all([steel('metal_clang_01', 0), steel('metal_clang_02', 0), steel('metal_clang_03', 0)], { durationMs: 200, fadeOutMs: 160, gainDb: [-7, -5], pitch: [-2, 0] }),
      all([steel('metal_clang_03', 0), steel('metal_clang_04', 0), steel('metal_clang_01', 0)], { atMs: 240, durationMs: 220, fadeOutMs: 180, gainDb: [-9, -6], pitch: [-2, 0] }),
    ],
    // An old carriage at speed: two quick clacks, close together.
    [
      all([wheels('old_carriage_wheels_01', 4940), wheels('old_carriage_wheels_01', 14790)], { durationMs: 560, fadeInMs: 2, fadeOutMs: 220, pitch: [-1, 1] }),
      all([steel('steel_on_steel_01', 0), steel('steel_on_steel_04', 0), steel('steel_on_steel_07', 0)], { durationMs: 110, fadeOutMs: 90, gainDb: [-11, -8], pitch: [-2, 0] }),
    ],
  ] },

  'train-coupling': { designs: [
    // The buffers meet and the hook drops in, ringing.
    [
      [coupler('carriage_coupler_07', 116, { durationMs: 820, fadeInMs: 2, fadeOutMs: 250, pitch: [-1, 1] })],
      [wheels('between_wagons_knocks_03', 178, { durationMs: 380, fadeInMs: 2, fadeOutMs: 260, gainDb: [-7, -4], pitch: [-1, 1] })],
    ],
    // A shunt runs through the wagons: one great clank, then the slack rolls out.
    [
      [coupler('freight_slack_clank_01', 572, { durationMs: 1900, fadeInMs: 3, fadeOutMs: 900, pitch: [-1, 0.5] })],
      [coupler('carriage_coupler_05', 235, { atMs: 70, durationMs: 700, fadeInMs: 2, fadeOutMs: 300, gainDb: [-5, -3], pitch: [-1, 1] })],
    ],
    // The iron slides home and locks.
    [
      [coupler('carriage_coupler_06', 78, { durationMs: 700, fadeInMs: 3, fadeOutMs: 250, pitch: [-1, 1] })],
      all([steel('metal_clang_08', 0), steel('metal_clang_04', 0)], { atMs: 296, durationMs: 420, fadeOutMs: 320, gainDb: [-8, -5], pitch: [-2, 0] }),
      [wheels('between_wagons_knocks_02', 205, { atMs: 296, durationMs: 380, fadeInMs: 2, fadeOutMs: 260, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
  ] },

  // Squeals that waver, swell and break off over rough brake noise.
  'train-brake-squeal': { designs: [
    // A subway train screeches to a halt. The tones flock, climb and cut out.
    [
      [brake('subway_screech_wavering_01', 1100, { atMs: 150, durationMs: 1500, fadeInMs: 500, fadeOutMs: 800, gainDb: [-10, -8], lowpassHz: 7000, pitch: [-2, -1] })],
      [brake('subway_screech_wavering_01', 4300, { atMs: 1500, durationMs: 2300, fadeInMs: 700, fadeOutMs: 350, gainDb: [-8, -6], lowpassHz: 7000, pitch: [-2, -1] })],
      [brake('train_roars_in_braking_01', [300, 900], { durationMs: 3600, fadeInMs: 60, fadeOutMs: 2400, gainDb: 0, lowpassHz: 9000, pitch: [-1, 1] })],
    ],
    // Wheels groan: a low, wavering moan that comes and goes.
    [
      [brake('wheel_groan_01', 10, { durationMs: 2350, fadeInMs: 60, fadeOutMs: 500, pitch: [-1, 1] })],
      [brake('electric_train_stops_01', [400, 1200], { durationMs: 2700, fadeInMs: 50, fadeOutMs: 1300, gainDb: [-7, -5], pitch: [-1, 1] })],
      [brake('brake_squeal_begins_01', 200, { durationMs: 2300, fadeInMs: 900, fadeOutMs: 900, gainDb: [-9, -6], lowpassHz: 5000, pitch: [-1, 0.5] })],
    ],
    // The blocks bite, scrape and start to sing.
    [
      [brake('brake_squeal_begins_01', 150, { durationMs: 3500, fadeInMs: 40, fadeOutMs: 1300, gainDb: [-3, -1], lowpassHz: 7000, pitch: [-2, 0] })],
      [brake('braking_to_stop_01', [300, 1100], { durationMs: 3500, fadeInMs: 50, fadeOutMs: 1700, pitch: [-1, 1] })],
      [brake('wheel_groan_02', 20, { atMs: 900, durationMs: 800, fadeInMs: 90, fadeOutMs: 200, gainDb: [-7, -4], highpassHz: 700, pitch: [-1, 1] })],
      [brake('wheel_groan_03', 20, { atMs: 2050, durationMs: 1100, fadeInMs: 120, fadeOutMs: 400, gainDb: [-8, -5], highpassHz: 700, pitch: [-1, 1] })],
    ],
  ] },

  'train-stop': { designs: [
    // Grinding in, a last jolt, clanks along the train, then the brakes breathe out.
    [
      [brake('braking_to_stop_01', 2900, { durationMs: 4400, fadeInMs: 500, fadeOutMs: 900, pitch: [-1, 1] })],
      [brake('train_air_brake_01', 60, { atMs: 2350, durationMs: 700, fadeInMs: 4, fadeOutMs: 550, gainDb: [-9, -6], highpassHz: 1800, pitch: [-1, 1] })],
    ],
    // A subway train screeches up to the stop, jolts, and lets its air go.
    [
      [brake('subway_screech_wavering_01', 3900, { durationMs: 2900, fadeInMs: 400, fadeOutMs: 250, pitch: [-1, 0.5] })],
      [brake('train_roars_in_braking_01', [2000, 2600], { durationMs: 2700, fadeInMs: 200, fadeOutMs: 1900, gainDb: [-6, -4], lowpassHz: 2500, pitch: [-1, 1] })],
      [coupler('freight_slack_clank_01', 572, { atMs: 2500, durationMs: 1000, fadeInMs: 3, fadeOutMs: 600, gainDb: [-7, -4], pitch: [-1, 1] })],
      [door('subway_door_01', 905, { atMs: 3000, durationMs: 1500, fadeInMs: 20, fadeOutMs: 900, gainDb: [-10, -7], pitch: [-1, 1] })],
    ],
    // An electric train: the motors wind down, the brakes groan it to a halt, and the air goes.
    [
      [brake('electric_train_stops_01', 4300, { durationMs: 5000, fadeInMs: 350, fadeOutMs: 350, pitch: [-0.7, 0.7] })],
      [brake('electric_train_stops_01', 12750, { atMs: 4800, durationMs: 560, fadeInMs: 4, fadeOutMs: 420, gainDb: [-3, -1], pitch: [-1, 1] })],
      [door('pneumatic_door_open_01', 100, { atMs: 4950, durationMs: 1000, fadeInMs: 30, fadeOutMs: 750, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
  ] },

  'train-door-open': { designs: [
    // The door jumps loose with a gasp of air, slides, and thumps into its pocket.
    [
      [door('tilt_train_door_01', 68, { durationMs: 2500, fadeInMs: 3, fadeOutMs: 500, pitch: [-1, 1] })],
      [door('subway_door_01', 905, { durationMs: 1500, fadeInMs: 10, fadeOutMs: 900, gainDb: [-14, -11], pitch: [-1, 1] })],
    ],
    // A commuter door: the lock snaps, the leaves run apart and stop.
    [
      [door('commuter_door_open_01', 82, { durationMs: 1300, fadeInMs: 1, fadeOutMs: 600, pitch: [-1, 1] })],
      [door('tilt_train_door_01', 1405, { atMs: 1050, durationMs: 850, fadeInMs: 8, fadeOutMs: 450, gainDb: [-6, -3], pitch: [-1, 1] })],
    ],
    // Compressed air rushes out for as long as the leaves run, then they stop with a thump.
    [[door('pneumatic_door_open_01', 90, { durationMs: 2850, fadeInMs: 6, fadeOutMs: 350, pitch: [-0.6, 0.6] })]],
  ] },
  'train-door-close': { designs: [
    // Air hisses, the leaves run together and shut with a thump.
    [
      [door('pneumatic_door_close_01', 65, { durationMs: 1000, fadeInMs: 2, fadeOutMs: 350 })],
      [door('pneumatic_door_close_01', 1500, { atMs: 650, durationMs: 1700, fadeInMs: 350, fadeOutMs: 500 })],
      [door('tilt_train_door_01', 1405, { atMs: 1455, durationMs: 420, fadeInMs: 3, fadeOutMs: 300, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
    // A metro door slams on the platform.
    [
      [door('metro_door_slam_01', 98, { durationMs: 1150, fadeInMs: 1, fadeOutMs: 800, pitch: [-1, 1] })],
      all([door('sliding_door_dutch_02', 480), door('sliding_door_dutch_03', 360)], { durationMs: 220, fadeInMs: 1, fadeOutMs: 160, gainDb: [-9, -6], pitch: [-1, 1] }),
    ],
    // A subway door shuts: thud, then the air bleeds off.
    [
      [door('subway_door_01', 88, { durationMs: 2300, fadeInMs: 3, fadeOutMs: 1200, pitch: [-1, 1] })],
      all([door('sliding_door_dutch_02', 480), door('sliding_door_dutch_03', 360)], { durationMs: 260, fadeInMs: 2, fadeOutMs: 180, gainDb: [-6, -3], pitch: [-1, 1] }),
    ],
  ] },

  'railway-crossing-bell': { loopMs: 8000, designs: [
    // An American crossing. Its second bell, across the road, rings out of step.
    [
      bed(8000, [crossing('crossing_bell_california_01', 3720), crossing('crossing_bell_california_01', 20), crossing('crossing_bell_california_01', 5590)], { pitch: 0.406 }),
      bed(8000, [crossing('crossing_bell_california_01', 1610), crossing('crossing_bell_california_01', 6800)], { pitch: 0.406, gainDb: [-14, -11], pan: 0.6 }),
    ],
    // A Belgian crossing: one small bell, struck very fast.
    [
      bed(8000, [crossing('crossing_bell_belgium_01', 15940, { pitch: -0.35 }), crossing('crossing_bell_belgium_01', 310, { pitch: -0.24 })]),
      bed(8000, [crossing('crossing_bell_belgium_01', 11860, { pitch: 0.491 }), crossing('crossing_bell_belgium_01', 310, { pitch: -0.24 })], { gainDb: [-12, -9], pan: -0.6 }),
    ],
    // A Danish crossing: a slow double stroke.
    [
      bed(8000, [crossing('crossing_bell_denmark_01', 3690, { pitch: 0.491 }), crossing('crossing_bell_denmark_01', 14660, { pitch: 0.512 })], { highpassHz: 220 }),
    ],
  ] },

  'tram-bell': { designs: [
    // The driver stamps on the gong: ding-ding, and it rings on.
    [
      all([gong('tram_gong_last_strikes_01', 502), gong('tram_gong_last_strikes_01', 262)], { durationMs: 2600, fadeInMs: 2, fadeOutMs: 700, pitch: [-0.7, 0.7] }),
    ],
    // An electric bell trembles for a moment.
    [
      all([gong('tram_electric_bell_01', 58), gong('tram_electric_bell_02', 64), gong('tram_electric_bell_03', 58)], { durationMs: 2000, fadeInMs: 2, fadeOutMs: 700, pitch: [-0.7, 0.7] }),
    ],
    // A cable car rings ding-ding, ding-ding.
    [
      [gong('cable_car_bell_01', 92, { durationMs: 1300, fadeInMs: 2, fadeOutMs: 500, highpassHz: 900, pitch: [-0.7, 0.7] })],
    ],
  ] },

  // The rush out of the tunnel, then the motors whining down to a stop.
  'subway-arrive': { designs: [
    // Moscow: a howl that sinks with the speed.
    [
      [metro('subway_arrive_moscow_01', 9300, { durationMs: 6000, fadeInMs: 500, fadeOutMs: 1000, pitch: [-0.5, 0.7] })],
      [metro('subway_arrive_london_01', 7000, { durationMs: 3200, fadeInMs: 500, fadeOutMs: 2300, gainDb: [-10, -7], pitch: [-0.7, 0.7] })],
    ],
    // London, deep level: a hard rush of air and steel past the platform edge.
    [
      [metro('subway_arrive_london_01', 6300, { durationMs: 3300, fadeInMs: 500, fadeOutMs: 700, pitch: [-0.4, 0.4] })],
      [metro('subway_arrive_london_01', 14300, { atMs: 2600, durationMs: 3400, fadeInMs: 700, fadeOutMs: 1000, pitch: [-0.4, 0.4] })],
    ],
    // A newer train: a rumble, then electric tones stepping down.
    [
      [metro('subway_arrive_london_02', 900, { durationMs: 2900, fadeInMs: 300, fadeOutMs: 700 })],
      [metro('subway_arrive_london_02', 11000, { atMs: 2200, durationMs: 3800, fadeInMs: 700, fadeOutMs: 900 })],
      [metro('subway_arrive_moscow_01', 7000, { atMs: 300, durationMs: 3200, fadeInMs: 900, fadeOutMs: 1800, gainDb: [-13, -10], pitch: [-0.7, 0.7] })],
    ],
  ] },

  'subway-interior': { loopMs: 8000, designs: [
    // A London tube carriage: hollow rumble and a breath of rail noise.
    [
      bed(8000, [metro('subway_ride_london_01', 140, { pitch: -0.4 }), metro('subway_ride_london_01', 1790, { pitch: -0.3 })]),
    ],
    // An old Moscow wagon at full speed: it roars, and the points bang under the floor.
    [
      bed(8000, [metro('subway_ride_moscow_02', 300), metro('subway_ride_moscow_02', 1250)], { pan: -0.6 }),
      bed(8000, [metro('subway_ride_moscow_02', 7060, { pitch: 0.215 }), metro('subway_ride_moscow_02', 8260, { pitch: 1.05 })], { pan: 0.6 }),
    ],
    // Budapest: a deep, even roar with the odd clack from the rails.
    [
      bed(8000, [metro('subway_ride_budapest_01', 1130, { pitch: -0.24 }), metro('subway_ride_budapest_01', 150)], { pan: -0.6 }),
      bed(8000, [metro('subway_ride_budapest_01', 2700, { pitch: 0.2 })], { pan: 0.6 }),
    ],
  ] },

  'furnace-roar': { loopMs: 12000, designs: [
    // A coal fire behind the open door of a big boiler.
    [
      bed(12000, [fire('coal_fire_bed_01', 4510, { pitch: 0.442 }), fire('coal_fire_bed_01', 100)], { pan: -0.5 }),
      bed(12000, [fire('coal_fire_bed_01', 7560, { pitch: 0.215 }), fire('coal_fire_bed_01', 6350, { pitch: -0.159 })], { pan: 0.5 }),
      bed(12000, [fire('foundry_furnace_01', 540, { pitch: -0.602 }), fire('foundry_furnace_01', 2940, { pitch: -0.232 })], { gainDb: [-7, -5], lowpassHz: 1200 }),
    ],
    // A foundry furnace: deep, fluttering roar.
    [
      bed(12000, [fire('foundry_furnace_01', 1740, { pitch: 0.043 }), fire('foundry_furnace_01', 540, { pitch: -0.602 }), fire('foundry_furnace_01', 2940, { pitch: -0.232 })]),
      bed(12000, [fire('coal_fire_bed_01', 4510), fire('coal_fire_bed_01', 7560)], { gainDb: [-9, -6], highpassHz: 500 }),
    ],
    // A small iron stove, door open: the fire snaps and pops.
    [
      bed(12000, [fire('stove_fire_crackling_01', 8880, { pitch: -0.029 }), fire('stove_fire_crackling_01', 2260, { pitch: 0.399 })], { gainDb: 0 }),
      bed(12000, [fire('coal_fire_bed_01', 1200), fire('coal_fire_bed_01', 6350, { pitch: -0.159 })], { gainDb: [-3, -1] }),
      bed(12000, [fire('foundry_furnace_01', 1740, { pitch: 0.043 }), fire('foundry_furnace_01', 2940, { pitch: -0.232 })], { gainDb: [-9, -7], lowpassHz: 700 }),
    ],
  ] },

  'furnace-door': { designs: [
    // The heavy iron door swings shut and clangs.
    [
      all([fire('furnace_door_close_05', 369), fire('furnace_door_close_01', 227), fire('furnace_door_close_02', 226), fire('furnace_door_close_04', 178)], { durationMs: 700, fadeInMs: 1, fadeOutMs: 350, pitch: [-1, 1] }),
      all([fire('stove_door_shut_01', 479), fire('stove_door_shut_04', 555), fire('stove_door_shut_04', 943)], { durationMs: 320, fadeInMs: 1, fadeOutMs: 200, gainDb: [-9, -6], pitch: [-2, 0] }),
      all([fire('oven_door_shut_01', 60), fire('oven_door_shut_02', 65), fire('oven_door_shut_03', 56)], { durationMs: 900, fadeInMs: 1, fadeOutMs: 600, gainDb: [-6, -3], pitch: [-1, 0.5] }),
    ],
    // The latch jumps, the door swings open and the fire roars out.
    [
      [fire('stove_door_open_fire_01', 80, { durationMs: 900, fadeInMs: 1, fadeOutMs: 500, pitch: [-1.5, 0.5] })],
      [fire('coal_fire_bed_01', [500, 8000], { atMs: 120, durationMs: 2100, fadeInMs: 350, fadeOutMs: 900, gainDb: [-9, -6] })],
      all([fire('furnace_door_open_01', 305), fire('furnace_door_open_02', 374)], { durationMs: 700, fadeInMs: 1, fadeOutMs: 400, gainDb: [-8, -5], pitch: [-1, 1] }),
    ],
    // Handle, scrape, slam: an old stove door goes home and drops its latch.
    [
      all([fire('stove_door_shut_03', 303), fire('stove_door_open_02', 280)], { durationMs: 900, fadeInMs: 2, fadeOutMs: 300, pitch: [-1.5, 0.5] }),
      all([fire('furnace_door_close_06', 421), fire('furnace_door_close_03', 273)], { atMs: 374, durationMs: 420, fadeInMs: 1, fadeOutMs: 260, gainDb: [-8, -5], pitch: [-1, 1] }),
    ],
  ] },

  'coal-shovel': { designs: [
    // Scoop from the heap, a beat, and the load flies off the blade into the fire.
    [
      all(scoops.slice(0, 4), { durationMs: 1250, fadeInMs: 4, fadeOutMs: 550, pitch: [-1, 1] }),
      all(throws, { atMs: 1000, durationMs: 700, fadeInMs: 4, fadeOutMs: 350, gainDb: [-4, -2], pitch: [-1, 1] }),
      [coal('coal_tipped_01', 60, { atMs: 1190, durationMs: 700, fadeInMs: 20, fadeOutMs: 450, gainDb: [-13, -10], pitch: [0, 2] })],
    ],
    // Quick work at a loose heap: drive in, throw off.
    [
      all([coal('coal_heap_shovel_04', 40), coal('coal_heap_shovel_05', 38), coal('coal_heap_shovel_02', 160, { highpassHz: 260 })], { durationMs: 700, fadeInMs: 3, fadeOutMs: 300, pitch: [-1, 1] }),
      [coal('coal_heap_slides_02', 154, { atMs: 620, durationMs: 1100, fadeInMs: 4, fadeOutMs: 600, gainDb: [-3, -1], pitch: [-1, 1] })],
      [coal('shovel_set_down_01', 181, { atMs: 620, durationMs: 420, fadeInMs: 1, fadeOutMs: 260, gainDb: [-11, -8], pitch: [-1, 1] })],
    ],
    // A quick shovelful, and the lumps drop into an iron basket.
    [
      all(scoops.slice(4), { durationMs: 850, fadeInMs: 3, fadeOutMs: 350, pitch: [-1, 1] }),
      [coal('charcoal_into_basket_02', 190, { atMs: 760, durationMs: 1150, fadeInMs: 3, fadeOutMs: 550, gainDb: [-3, -1], highpassHz: 120, pitch: [-1, 1] })],
      [coal('coal_heap_slides_02', 154, { atMs: 750, durationMs: 700, fadeInMs: 3, fadeOutMs: 450, gainDb: [-8, -5], pitch: [0, 1.5] })],
    ],
  ] },

  'coal-spill': { designs: [
    // A load is tipped out in one go and the last lumps roll.
    [
      [coal('coal_tipped_01', 38, { durationMs: 1550, fadeInMs: 3, fadeOutMs: 400, pitch: [-1, 1] })],
      [coal('coal_heap_slides_01', [230, 700], { atMs: 120, durationMs: 2200, fadeInMs: 60, fadeOutMs: 1500, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
    // The heap gives way: a rush of loose coal that slows and settles.
    [
      [coal('coal_heap_shovel_01', 400, { durationMs: 1750, fadeInMs: 3, fadeOutMs: 800, pitch: [-1, 1] })],
      [coal('coal_heap_slides_02', 154, { atMs: 700, durationMs: 1300, fadeInMs: 200, fadeOutMs: 700, gainDb: [-8, -5], pitch: [-1, 1] })],
    ],
    // Lumps drop into an iron basket, one on another.
    [
      [coal('charcoal_into_basket_01', 160, { durationMs: 2700, fadeInMs: 3, fadeOutMs: 900, highpassHz: 150, pitch: [-1, 1] })],
      [coal('coal_heap_slides_02', 154, { durationMs: 1300, fadeInMs: 40, fadeOutMs: 700, gainDb: [-9, -6], pitch: [-1, 1] })],
    ],
  ] },

  'boiler-clank': { designs: [
    // A hammer on the boiler shell: a bright strike and a long iron ring.
    [
      all([tank('steel_barrel_ring_01', 61), tank('steel_barrel_ring_02', 66), tank('steel_barrel_ring_03', 63), tank('steel_barrel_ring_04', 63), tank('steel_barrel_ring_05', 61)], { durationMs: 2300, fadeInMs: 1, fadeOutMs: 1300, pitch: [-3, -1] }),
      all([tank('oil_tank_hit_06', 72), tank('oil_tank_hit_07', 84)], { durationMs: 1700, fadeInMs: 1, fadeOutMs: 1200, gainDb: [-9, -6], pitch: [-1, 1] }),
    ],
    // A wrench against a full tank and its pipe: short, hard, with the pipe singing after it.
    [
      [tank('gas_tank_hit_01', 0, { durationMs: 1100, fadeInMs: 1, fadeOutMs: 700, pitch: [-1, 1] })],
      [tank('steel_tube_ring_01', 0, { durationMs: 1500, fadeInMs: 1, fadeOutMs: 900, gainDb: [-3, -1], pitch: [-1.5, 1] })],
    ],
    // A big, empty tank booms and answers with a hollow roll.
    [
      all([tank('oil_tank_hit_01', 66), tank('oil_tank_hit_03', 57)], { durationMs: 2400, fadeInMs: 1, fadeOutMs: 1300, pitch: [-1, 1] }),
      all([tank('steel_barrel_ring_06', 58), tank('steel_barrel_ring_07', 85)], { durationMs: 1300, fadeInMs: 1, fadeOutMs: 900, gainDb: [-7, -4], pitch: [-2, 0] }),
      [tank('metal_drum_hit_01', 57, { durationMs: 1800, fadeInMs: 1, fadeOutMs: 1200, gainDb: [-6, -4], pitch: [-1, 1] })],
    ],
  ] },
};
