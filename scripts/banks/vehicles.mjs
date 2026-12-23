// Real vehicles, recorded close. Engines, horns and alarms are always a recording of that vehicle.
const from = pack => (id, startMs, options) => ({ source: `cc0/vehicles-${pack}/${id}.flac`, startMs, ...options });
const engine = from('car-engine'), idle = from('car-idle'), rev = from('car-rev'), crash = from('car-crash'), horn = from('car-horn'), door = from('car-door'), skid = from('car-skid'), pass = from('car-pass'), bikeStart = from('motorcycle-start'), bikeIdle = from('motorcycle-idle'), bikeRev = from('motorcycle-rev'), bikePass = from('motorcycle-pass'), truck = from('truck-idle'), heli = from('helicopter'), prop = from('propeller-plane'), brake = from('truck-brake'), truckHorn = from('truck-horn'), jet = from('jet-pass'), plane = from('plane-pass'), boat = from('boat-motor'), hand = from('handbrake'), signal = from('turn-signal'), gear = from('gear-shift'), belt = from('seatbelt'), bell = from('bicycle-bell'), wheel = from('bicycle-wheel'), alarm = from('car-alarm'), beep = from('reverse-beep'), skate = from('skateboard'), tractor = from('tractor'), wiper = from('wipers'), inside = from('car-interior'), exhaust = from('car-exhaust'), boot = from('car-trunk');

// Metal, glass and plastic already in the library.
const lib = (id, startMs, options) => ({ source: `cc0/${id}.flac`, startMs, ...options });

// The same settings on every layer of a pool.
const all = (pool, settings) => pool.map(l => ({ ...settings, ...l }));
// Two ways to loop a running engine without a mark at the repeat.
// joined: startMs and pitch are measured so the engine is on the same stroke at both ends. The end hands over to the
// moment before the start within 30-80 ms, and the same take runs on past the loop point, where the renderer folds it onto itself.
const joined = (loopMs, layer, joinGainDb = 0, crossMs = 80) => {
  const rate = 2 ** ((layer.pitch ?? 0) / 12);
  return [
    [{ ...layer, durationMs: loopMs, fadeOutMs: crossMs }],
    [{ ...layer, startMs: layer.startMs - crossMs * rate, atMs: loopMs - crossMs, durationMs: crossMs + 1010, fadeInMs: crossMs, fadeOutMs: 1000, gainDb: (layer.gainDb ?? 0) + joinGainDb }],
  ];
};
// steady: for engines too noisy to have a clear beat. One long even window, folded over a full second.
const steady = (loopMs, pool, settings) => all(pool, { durationMs: loopMs + 1100, fadeInMs: 20, fadeOutMs: 20, ...settings });

// cycles: short even machines (an indicator relay, an alarm, a reverse beep) set out turn by turn, periodMs apart. The turns
// after the loop point repeat the first ones, and their level falls exactly as the renderer's fold brings the start in.
const cycles = (loopMs, periodMs, turns, settings) => {
  const n = Math.round(loopMs / periodMs), db = g => 20 * Math.log10(Math.max(0.005, g));
  const level = ms => Math.tan(Math.PI / 4 * Math.max(0, 1 - ms / 1000));
  const turn = (i, extra) => [{ durationMs: periodMs + 10, fadeInMs: 4, fadeOutMs: 10, ...settings, ...turns[i % n % turns.length], atMs: i * periodMs, ...extra }];
  const list = Array.from({ length: n }, (_, i) => turn(i));
  for (let i = n; (i - n) * periodMs < 1050; i++) {
    const from = level((i - n) * periodMs), to = level((i - n + 1) * periodMs);
    list.push(turn(i, { gainDb: db(to) }), turn(i, { gainDb: db(from - to), fadeOutMs: periodMs }));
  }
  return list;
};

// weave: for a wheel that slowly runs down. Even pieces of one stretch follow each other tick by tick in an order that lets the
// speed ease down and back up, so the loop point is no different from any other piece. Pieces are [startMs, pitch], measured.
const weave = (loopMs, pieces, layer, crossMs = 8) => {
  const each = loopMs / pieces.length, h = crossMs / 2;
  const list = pieces.map(([startMs, pitch], i) => {
    const lead = i ? h : 0;
    return [{ ...layer, startMs: startMs - lead * 2 ** (pitch / 12), pitch, atMs: i * each - lead, durationMs: each + lead + h, fadeInMs: i ? crossMs : 0, fadeOutMs: crossMs }];
  });
  const [startMs, pitch] = pieces[0];
  return [...list, [{ ...layer, startMs: startMs - h * 2 ** (pitch / 12), pitch, atMs: loopMs - h, durationMs: h + 1010, fadeInMs: crossMs, fadeOutMs: 1000 }]];
};

// The clack of a starter gear going in, laid on the first instant of another car's start.
const starterClack = [
  engine('buick_start_engine_bay_01', 118, { durationMs: 90, highpassHz: 500, fadeOutMs: 50, gainDb: [-9, -7] }),
  engine('suburban_v8_start_01', 180, { durationMs: 80, highpassHz: 700, fadeOutMs: 45, gainDb: [-10, -8] }),
  engine('vw_1200_start_01', 236, { durationMs: 80, highpassHz: 700, fadeOutMs: 45, gainDb: [-10, -8] }),
];

export default {
  'car-start': {
    designs: [
      // A Mercedes: the starter turns it over, it catches and the driver gives it a rev before it settles.
      [
        [engine('mercedes_190e_start_rev_01', 120, { durationMs: 4300, fadeOutMs: 1200, pitch: [-0.4, 0.4] })],
        starterClack,
      ],
      // A Lotus: one flick of the starter and it catches with a snarl.
      [
        [engine('lotus_elise_start_01', 64, { durationMs: 3400, fadeOutMs: 1000 })],
        // the same start again with only its bark, so the exhaust isn't all low end
        [engine('lotus_elise_start_01', 64, { durationMs: 3400, fadeOutMs: 1000, highpassHz: 500, gainDb: -6 })],
        [starterClack[1], starterClack[2]],
      ],
      // An old air-cooled Beetle: dry starter whirr and a clattering catch.
      [
        [engine('vw_beetle_start_01', 330, { durationMs: 3900, fadeOutMs: 900, pitch: [-0.4, 0.4] })],
        [starterClack[0], starterClack[1]],
      ],
      // A big V8 at its exhaust: short crank, then a lumpy burble. The filter turns down a faint electric whine at 11 kHz.
      [
        [engine('suburban_v8_start_01', 178, { durationMs: 3600, lowpassHz: 8000, fadeOutMs: 900, pitch: [-0.4, 0.4] })],
        [starterClack[0], starterClack[2]],
      ],
    ],
  },
  'car-idle': {
    loopMs: 10000,
    designs: [
      // A sports car standing with its engine running: smooth, deep and even.
      joined(10000, idle('jaguar_xk_idle_01', 10151, { pitch: -0.1546 })),
      // A small family car, outside by the bonnet.
      joined(10000, idle('peugeot_308_idle_01', 280, { pitch: -0.1496 }), -0.56),
      // An old race car, rough and mechanical.
      joined(10000, idle('old_race_car_idle_02', 280, { pitch: -0.0914 }), -0.8),
      // The same three engines, another ten seconds of each.
      joined(10000, idle('jaguar_xk_idle_01', 281, { pitch: 0.0177 })),
      joined(10000, idle('peugeot_308_idle_01', 9235, { pitch: -0.1513 }), -1.13),
      joined(10000, idle('old_race_car_idle_01', 281, { pitch: 0.0902 })),
    ],
  },
  'car-rev': {
    designs: [
      // Sports car exhaust: one hard stab of the throttle that barks and falls back.
      [[rev('jaguar_xk_rev_03', 330, { durationMs: 2700 }), rev('jaguar_xk_rev_04', 250, { durationMs: 3200 }), rev('jaguar_xk_rev_05', 150, { durationMs: 3500 })]],
      // Small petrol car pushed up through its revs and let go.
      [[rev('peugeot_308_rev_01', 300, { durationMs: 4200 }), rev('peugeot_308_rev_02', 200, { durationMs: 4200 }), rev('peugeot_308_rev_04', 200, { durationMs: 4200 })]],
      // A Lotus on the throttle: quick, bright and angry. The second layer is the same rev without its low end, for the bark.
      [[rev('lotus_elise_rev_04', 60, { durationMs: 2500 })], [rev('lotus_elise_rev_04', 60, { durationMs: 2500, highpassHz: 500, gainDb: -6 })]],
      // An older hatchback at its exhaust, held a moment at the top.
      [[rev('peugeot_206_rev_01', 220, { durationMs: 3300 })]],
      // The Lotus again, a shorter, harder stab.
      [[rev('lotus_elise_rev_02', 120, { durationMs: 1650 })], [rev('lotus_elise_rev_02', 120, { durationMs: 1650, highpassHz: 500, gainDb: -6 })]],
    ].map(d => d.map(p => all(p, { fadeInMs: 8, fadeOutMs: 700, ...(d.length < 2 && { pitch: [-0.5, 0.5] }) }))),
  },
  'car-crash': {
    designs: [
      // A real car driven into another one, from the roadside: the smash, then glass, trim and metal coming down.
      [
        [crash('peugeot_into_ford_outside_01', 1044, { durationMs: 3500, fadeOutMs: 1100 }), crash('peugeot_into_ford_side_01', 1040, { durationMs: 3500, fadeOutMs: 1100 })],
        [crash('peugeot_into_ford_inside_01', 83, { durationMs: 800, fadeOutMs: 500, gainDb: [-3, -1] })],
        [lib('ruin-window/window_smash_a_01', 8, { durationMs: 2400, fadeOutMs: 900, gainDb: [-9, -7] }), lib('ruin-window/window_smash_e_01', 8, { durationMs: 2300, fadeOutMs: 900, gainDb: [-9, -7] })],
      ],
      // Hit in the side: door steel folds with a hard clang and bits skitter over the road.
      [
        [lib('ruin-scrap/sheet_metal_dropped_01', 6, { durationMs: 1700, fadeOutMs: 700 }), lib('ruin-scrap/scrap_metal_dropped_06', 2, { durationMs: 2000, fadeOutMs: 800 })],
        [crash('peugeot_into_ford_inside_01', 83, { durationMs: 1200, fadeOutMs: 800, gainDb: [-2, 0] })],
        [crash('car_door_hit_01', 11, { durationMs: 340, fadeOutMs: 160, gainDb: [-3, -1] })],
        [lib('ruin-window/window_smash_d_01', 6, { durationMs: 1900, fadeOutMs: 800, gainDb: [-11, -8] }), crash('car_window_breaks_01', 13, { durationMs: 1200, fadeOutMs: 300, gainDb: [-11, -8] })],
        [lib('ruin-plastic/plastic_case_break_04', 8, { atMs: [60, 140], durationMs: 1700, fadeOutMs: 500, gainDb: [-15, -12] }), lib('ruin-plastic/plastic_case_break_03', 8, { atMs: [60, 140], durationMs: 760, fadeOutMs: 200, gainDb: [-15, -12] })],
      ],
      // Head-on, heard from inside: one deep crushing blow and the windscreen bursting in.
      [
        [crash('peugeot_into_ford_inside_01', 83, { durationMs: 3200, fadeOutMs: 1100 })],
        [lib('ruin-window/window_smash_b_01', 8, { durationMs: 2700, fadeOutMs: 900, gainDb: [-5, -3] }), lib('ruin-window/window_smash_c_01', 7, { durationMs: 2500, fadeOutMs: 900, gainDb: [-5, -3] })],
        [lib('ruin-scrap/scrap_metal_dropped_01', 0, { durationMs: 1600, fadeOutMs: 700, gainDb: [-9, -6] }), lib('ruin-scrap/scrap_metal_dropped_04', 6, { durationMs: 1900, fadeOutMs: 700, gainDb: [-9, -6] })],
      ],
    ],
  },
  'car-horn': {
    designs: [
      // One firm honk, close.
      [[horn('short_honk_01', 34, { durationMs: 620, fadeOutMs: 180 }), horn('long_honk_01', 20, { durationMs: 700, holdMs: 460, decayMs: 240 })]],
      // A Mercedes tapping its horn twice: beep beep.
      [
        [horn('mercedes_190e_horn_01', 36, { durationMs: 420, fadeOutMs: 160 }), horn('mercedes_190e_horn_03', 26, { durationMs: 460, fadeOutMs: 160 })],
        [horn('mercedes_190e_horn_02', 24, { atMs: [250, 290], durationMs: 460, fadeOutMs: 160 }), horn('mercedes_190e_horn_03', 26, { atMs: [250, 290], durationMs: 520, fadeOutMs: 160 })],
      ],
      // Somebody leaning on the horn of a big car.
      [[horn('loud_car_horn_01', [4900, 5150], { durationMs: 1950, fadeInMs: 14, fadeOutMs: 200 })]],
      // A small Peugeot: a quick tap, then a longer one.
      [
        [horn('peugeot_206_horn_01', 12, { durationMs: 420, fadeOutMs: 150 })],
        [horn('peugeot_206_horn_02', 12, { atMs: [270, 320], durationMs: 650, fadeOutMs: 200, gainDb: 0 })],
      ],
      // A saloon parked outdoors: one honk with the street answering.
      [[horn('saloon_horn_04', 6, { durationMs: 1150, fadeOutMs: 250 }), horn('saloon_horn_01', 22, { durationMs: 1200, fadeOutMs: 250 })]],
    ],
  },
  'car-door-open': {
    designs: [
      // Classic Mustang: handle pressed, the latch lets go and the heavy door swings.
      [
        [door('mustang_door_open_01', 42, { durationMs: 560 }), door('mustang_door_open_02', 84, { durationMs: 620 }), door('mustang_door_open_03', 56, { durationMs: 780 })],
        [door('van_door_open_01', 148, { gainDb: [-9, -6], durationMs: 160 }), door('van_door_open_02', 131, { gainDb: [-9, -6], durationMs: 160 })],
      ],
      // Modern car, from the driver's seat: handle, latch, then the door moves out.
      [
        [door('peugeot_308_door_open_01', 240, { durationMs: 640 }), door('peugeot_308_door_open_03', 300, { durationMs: 480 }), door('peugeot_308_door_open_02', 196, { durationMs: 430 })],
        [door('jaguar_door_open_01', 74, { gainDb: [-10, -7], durationMs: 120, highpassHz: 900 }), door('jaguar_door_open_03', 62, { gainDb: [-10, -7], durationMs: 120, highpassHz: 900 })],
      ],
      // An old sports car: a stiff metal latch and a light door.
      [
        [door('jaguar_door_open_01', 74, { durationMs: 850 }), door('jaguar_door_open_03', 62, { durationMs: 780 })],
        [door('van_door_open_03', 118, { gainDb: [-9, -6], durationMs: 160 }), door('mustang_door_open_01', 42, { gainDb: [-11, -8], durationMs: 80 })],
      ],
      // Modern saloon from outside: the handle is pulled and the lock springs free in one clunk.
      [
        [door('saab_door_open_01', 381, { durationMs: 620 })],
        [door('peugeot_206_door_open_01', 62, { gainDb: [-6, -3], durationMs: 500 }), door('van_door_open_01', 148, { gainDb: [-8, -5], durationMs: 180 })],
      ],
    ].map(d => d.map(p => all(p, { pitch: [-0.8, 0.8], fadeOutMs: 90 }))),
  },
  'car-door-close': {
    designs: [
      // Classic Mustang door swung shut: hard latch, steel door ringing.
      [
        [door('mustang_door_close_01', 64), door('mustang_door_close_02', 70), door('mustang_door_close_03', 50)],
        [door('heavy_door_slam_04', 14, { gainDb: [-9, -6], durationMs: 420 }), door('van_door_close_03', 50, { gainDb: [-8, -5], durationMs: 380 })],
      ],
      // Modern hatchback: a soft solid thud with the seal closing.
      [
        [door('peugeot_206_door_close_01', 37), door('peugeot_206_door_close_02', 20), door('peugeot_206_door_close_03', 32)],
        [door('saab_door_close_01', 82, { gainDb: [-6, -4] }), door('peugeot_308_door_close_outside_02', 43, { gainDb: [-6, -4] }), door('peugeot_308_door_close_outside_03', 38, { gainDb: [-6, -4] })],
      ],
      // Old sports car: a light, sharp clack and a hollow shell.
      [
        [door('jaguar_door_close_01', 38), door('jaguar_door_close_02', 55), door('jaguar_door_close_03', 45)],
        [door('van_door_close_01', 88, { gainDb: [-7, -5], durationMs: 300 }), door('peugeot_308_door_close_outside_01', 41, { gainDb: [-7, -5], durationMs: 300 })],
      ],
      // A pickup truck: a heavy slab of a door, slammed hard.
      [
        [door('pickup_door_slam_04', 29), door('pickup_door_slam_01', 54), door('pickup_door_slam_02', 28)],
        [door('van_door_close_03', 50, { gainDb: [-8, -5], durationMs: 380 }), door('van_door_close_02', 84, { gainDb: [-8, -5], durationMs: 380 })],
      ],
    ].map(d => d.map(p => all(p, { durationMs: 700, pitch: [-1, 1], fadeOutMs: 120 }))),
  },
  'car-skid': {
    designs: [
      // A handbrake turn: the back tyres break loose, howl and scrub to a stop.
      [
        [skid('volvo_handbrake_turn_01', 96, { durationMs: 2250, fadeOutMs: 500 })],
        [skid('burning_tyres_01', [300, 4000], { gainDb: [-15, -12], durationMs: 1900, highpassHz: 300, holdMs: 900, decayMs: 900 }), skid('burning_tyres_02', [300, 4000], { gainDb: [-15, -12], durationMs: 1900, highpassHz: 300, holdMs: 900, decayMs: 900 })],
      ],
      // A quick skid as the car snaps sideways.
      [
        [skid('nissan_handbrake_turn_01', 78, { durationMs: 1500, fadeOutMs: 500 })],
        [skid('car_park_skid_01', [1500, 1900], { gainDb: [-13, -10], durationMs: 900, holdMs: 450, decayMs: 400 }), skid('burning_tyres_02', [300, 4000], { gainDb: [-14, -11], durationMs: 1100, highpassHz: 300, holdMs: 550, decayMs: 500 })],
      ],
      // Brakes locked hard: a long shuddering skid that ends when the car stops.
      [
        [skid('chrysler_skid_to_stop_01', [1050, 1350], { durationMs: 2450, fadeInMs: 25, fadeOutMs: 500 })],
        [skid('car_park_skid_02', [100, 500], { gainDb: [-13, -10], durationMs: 1600, fadeInMs: 25, holdMs: 800, decayMs: 700 })],
      ],
      // Two short chirps of one tyre in a tight corner.
      [
        [skid('chrysler_tyre_squeal_01', 118, { durationMs: 560, fadeOutMs: 200 })],
        [skid('chrysler_tyre_squeal_03', 80, { atMs: [420, 520], gainDb: [-5, -2], durationMs: 760, fadeOutMs: 250 }), skid('chrysler_tyre_squeal_02', 60, { atMs: [420, 520], gainDb: [-5, -2], durationMs: 760, fadeOutMs: 250 })],
      ],
    ].map(d => d.map(p => all(p, { pitch: [-0.6, 0.6] }))),
  },
  'car-pass-by': {
    designs: [
      // A race car flat out: the note drops as it tears past.
      [
        [pass('race_car_pass_01', 620, { durationMs: 2100, fadeInMs: 60, fadeOutMs: 900 }), pass('race_car_pass_03', 330, { durationMs: 2500, fadeInMs: 60, fadeOutMs: 1100 }), pass('race_car_pass_05', 640, { durationMs: 2500, fadeInMs: 60, fadeOutMs: 1100 }), pass('race_car_pass_02', 330, { durationMs: 1950, fadeInMs: 60, fadeOutMs: 900 })],
      ],
      // A family car at normal speed on a gritty country road: tyres first, then the engine going away.
      [
        [pass('golf_pass_gritty_road_01', 1300, { durationMs: 3300, fadeInMs: 250, fadeOutMs: 1200 })],
        [pass('car_pass_tar_road_01', 1280, { gainDb: [-15, -12], durationMs: 3200, fadeInMs: 1000, fadeOutMs: 1300, highpassHz: 1500 })],
      ],
      // A car on a wet road: a long hiss of spray over the engine.
      [
        [pass('car_pass_wet_road_01', 650, { durationMs: 4200, fadeInMs: 500, fadeOutMs: 1500 })],
        [pass('peugeot_308_pass_01', 550, { gainDb: [-10, -7], durationMs: 4100, fadeInMs: 500, fadeOutMs: 1500, lowpassHz: 1500 })],
      ],
      // A small car close to the kerb, its engine humming as it goes by.
      [
        [pass('smart_car_pass_01', 1950, { durationMs: 2850, fadeInMs: 200, fadeOutMs: 1300 })],
        [pass('car_pass_road_01', 1400, { gainDb: [-14, -11], durationMs: 2800, fadeInMs: 300, fadeOutMs: 1200, highpassHz: 1200 })],
      ],
    ].map(d => d.map(p => all(p, { pitch: [-0.6, 0.6] }))),
  },
  'motorcycle-start': {
    designs: [
      // A big BMW twin: the starter bites and it fires into a heavy thump.
      [
        [bikeStart('bmw_gs1150_start_01', 184, { durationMs: 3300, fadeOutMs: 900 })],
        [bikeStart('yamaha_125_start_01', 226, { durationMs: 90, highpassHz: 700, fadeOutMs: 50, gainDb: [-11, -8] })],
      ],
      // A little 125: it catches at the first touch and revs high before settling.
      [
        [bikeStart('yamaha_125_start_01', 226, { durationMs: 3000, fadeOutMs: 900 })],
        [bikeStart('bmw_gs1150_start_01', 184, { durationMs: 80, highpassHz: 900, fadeOutMs: 45, gainDb: [-12, -9] })],
      ],
      // An adventure bike: two slow turns of the starter, then it catches.
      [
        [bikeStart('africa_twin_start_01', 178, { durationMs: 3600, fadeOutMs: 900 })],
        [bikeStart('bmw_gs1150_start_01', 184, { durationMs: 80, highpassHz: 700, fadeOutMs: 45, gainDb: [-12, -9] })],
      ],
      // A single-cylinder dirt bike turning over before it pops into life.
      [
        [bikeStart('honda_crf250_start_01', 402, { durationMs: 3600, fadeOutMs: 900 })],
        [bikeStart('africa_twin_start_01', 178, { durationMs: 80, highpassHz: 900, fadeOutMs: 45, gainDb: [-14, -11] })],
      ],
    ].map(d => d.map(p => all(p, { pitch: [-0.4, 0.4] }))),
  },
  'motorcycle-idle': {
    loopMs: 8000,
    designs: [
      // Big twin: a deep, even thump.
      joined(8000, bikeIdle('bmw_gs1150_idle_01', 9026, { pitch: -0.0329 }), 0.07),
      // Small 125: light and ticking.
      joined(8000, bikeIdle('yamaha_125_idle_01', 280, { pitch: -0.1264 })),
      // Single-cylinder enduro: every stroke can be counted.
      joined(8000, bikeIdle('yamaha_tenere_250_idle_01', 7255, { pitch: -0.0307 })),
      // The same three engines, another eight seconds of each.
      joined(8000, bikeIdle('bmw_gs1150_idle_01', 281, { pitch: 0.0564 }), -0.33),
      joined(8000, bikeIdle('yamaha_125_idle_01', 10555, { pitch: -0.1516 }), -0.65),
      joined(8000, bikeIdle('yamaha_tenere_250_idle_01', 280, { pitch: -0.0963 }), -0.53),
    ],
  },
  'motorcycle-rev': {
    designs: [
      // A twist of the throttle in an underground garage.
      [[
        bikeRev('bmw_garage_rev_09', 50, { durationMs: 1850 }), bikeRev('bmw_garage_rev_08', 50, { durationMs: 1650 }), bikeRev('bmw_garage_rev_07', 50, { durationMs: 1750 }),
        bikeRev('bmw_garage_rev_10', 50, { durationMs: 1650 }), bikeRev('bmw_garage_rev_03', 40, { durationMs: 1950 }),
      ]],
      // A single-cylinder dirt bike blipped hard: it barks and drops back to its thump.
      [[bikeRev('honda_crf250_rev_02', 260, { durationMs: 2300 }), bikeRev('honda_crf250_rev_01', 1050, { durationMs: 1900 })]],
      // A small enduro blipped three times.
      [[bikeRev('yamaha_tenere_250_blips_01', 230, { durationMs: 2900 }), bikeRev('yamaha_tenere_250_blips_01', 1800, { durationMs: 2900 })]],
    ].map(d => d.map(p => all(p, { fadeInMs: 6, fadeOutMs: 650, pitch: [-0.5, 0.5] }))),
  },
  'motorcycle-pass-by': {
    designs: [
      // A sports bike at full speed: a scream, a slap of air and it's gone.
      [
        [bikePass('sportsbike_flyby_01', 1150, { durationMs: 3300, fadeInMs: 250, fadeOutMs: 1200 })],
      ],
      // A 125 buzzing by on the street.
      [
        [bikePass('yamaha_125_pass_01', 1000, { highpassHz: 140, durationMs: 3900, fadeInMs: 250, fadeOutMs: 900 })],
      ],
      // A three-cylinder bike on a race track: far off, one crack beside you, then the note falling away.
      [
        [bikePass('three_cylinder_flyby_01', 1350, { durationMs: 3900, fadeInMs: 250, fadeOutMs: 1500 })],
      ],
      // An old Italian twin rumbling past.
      [
        [bikePass('moto_guzzi_pass_01', 900, { durationMs: 4300, fadeInMs: 400, fadeOutMs: 1500 })],
      ],
    ].map(d => d.map(p => all(p, { pitch: [-0.5, 0.5] }))),
  },
  'truck-idle': {
    loopMs: 8000,
    designs: [
      // A big pickup diesel: dense clatter over a low hum.
      joined(8000, truck('ford_f250_diesel_idle_01', 280, { pitch: -0.0603 }), -1.2),
      // A diesel pickup from the front: dry, fast knocking.
      joined(8000, truck('dodge_diesel_idle_01', 435, { pitch: 0.1343 }), -0.57),
      // A delivery truck, close to the engine.
      joined(8000, truck('delivery_truck_idle_01', 280, { pitch: -0.1139 })),
      // A semi truck waiting at a truck stop: heavy, slow, with air and fan noise around it.
      [steady(8000, [truck('mack_semi_idle_01', 200, { pitch: -0.3 }), truck('mack_semi_idle_01', 10960, { pitch: -0.2 })])],
    ],
  },
  helicopter: {
    loopMs: 8000,
    designs: [
      // A Huey coming in: every blade cracks the air.
      joined(8000, heli('huey_approaching_01', 250, { pitch: -0.0977 }), -1.99, 50),
      // A rescue helicopter at full power on the pad: turbine whine and rushing air.
      [steady(8000, [heli('rescue_helicopter_take_off_01', 1900, { pitch: 0.6 }), heli('rescue_helicopter_take_off_01', 200, { pitch: 0.4 })])],
      // Heard from the cabin: fast blades and wind all around.
      [steady(8000, [heli('helicopter_cabin_01', 3340), heli('helicopter_cabin_01', 200, { pitch: -0.5 })])],
      // The Huey hanging overhead, its downwash filling the gaps between the blades.
      joined(8000, heli('huey_overhead_01', 251, { pitch: 0.0562 }), -2.79, 50),
    ],
  },
  'propeller-plane': {
    loopMs: 8000,
    designs: [
      // An old biplane rolling past on the ground, its engine popping behind the propeller.
      joined(8000, prop('biplane_taxi_01', 280, { pitch: -0.0379 }), -2.77),
      // Inside a twin-engined plane in flight: both propellers droning.
      joined(8000, prop('cessna_414_cabin_01', 280, { pitch: -0.028 }), -0.54),
      // A B-25 bomber on the ground, a big radial engine running fast and even.
      joined(8000, prop('b25_engine_01', 325, { pitch: -0.0481 }), -0.84),
    ],
  },
  'turn-signal': {
    loopMs: 8000,
    designs: [
      // The relay of a pickup truck behind the dashboard: a dry tick and tock.
      joined(8000, signal('toyota_tacoma_hazard_01', 239, { pitch: -0.4828 }), -1, 40),
      // An old sports car: a bright, quick click-clack.
      cycles(8000, 8000 / 15, [14, 552, 1088, 1626].map(t => signal('lotus_indicator_01', t, { pitch: 0.105 }))),
      // A classic saloon: a soft tick and a slower, woodier tock.
      joined(8000, signal('classic_car_indicator_01', 241, { pitch: 0.2343 }), 0, 40),
    ],
  },
  'boat-motor': {
    loopMs: 8000,
    designs: [
      // An outboard at full speed, heard from the boat.
      joined(8000, boat('outboard_full_speed_01', 11156, { pitch: 0.0336 }), -1.76),
      // A long-tail river boat: hard, rattling strokes.
      [steady(8000, [boat('river_long_prop_boat_01', 200, { pitch: 0.1 })])],
      // A sailboat's small diesel chugging in a dead calm.
      joined(8000, boat('sailboat_diesel_01', 155, { pitch: 0.0275 }), -1.26),
      // A wooden fishing boat with a big throaty diesel.
      [steady(8000, [boat('fishing_boat_diesel_01', 200, { pitch: -0.2 }), boat('fishing_boat_diesel_01', 980, { pitch: -0.4 })])],
      joined(8000, boat('outboard_full_speed_01', 281, { pitch: 0.0081 }), 0.15),
    ],
  },
  'jet-pass-by': {
    designs: [
      // A Eurofighter low over the field: a tearing, crackling roar.
      [[jet('eurofighter_pass_01', 300, { durationMs: 5400, fadeInMs: 600, fadeOutMs: 2200 }), jet('eurofighter_pass_03', 700, { durationMs: 5100, fadeInMs: 700, fadeOutMs: 1700 })]],
      // An F-5 at full speed: the roar arrives all at once and rolls away.
      [[jet('tiger_f5_pass_01', 500, { durationMs: 5300, fadeInMs: 400, fadeOutMs: 2600 })]],
      // An F/A-18 straight overhead: deep thunder with a ripping edge.
      [
        [jet('f18_flyover_01', 500, { durationMs: 5300, fadeInMs: 500, fadeOutMs: 2200 })],
        [jet('eurofighter_pass_02', 900, { gainDb: [-8, -5], durationMs: 4900, fadeInMs: 700, fadeOutMs: 2200, highpassHz: 900 })],
      ],
      // An F-16 climbing away on its afterburner.
      [
        [jet('f16_take_off_01', 500, { durationMs: 5300, fadeInMs: 500, fadeOutMs: 2200 })],
      ],
    ].map(d => d.map(p => all(p, { pitch: [-0.8, 0.8] }))),
  },
  handbrake: {
    designs: [
      // Pulled up fast: a burst of ratchet teeth, ending on a hard stop.
      [
        [hand('parking_brake_pull_01', 78, { durationMs: 560 })],
        [hand('peugeot_206_handbrake_off_01', 84, { atMs: [185, 189], gainDb: [-9, -6], durationMs: 200 })],
      ],
      // The handle squeaks up a little slower: heavier teeth in a hollow console.
      [
        [hand('handbrake_on_01', 295, { durationMs: 520 })],
        [hand('peugeot_206_handbrake_on_01', 53, { gainDb: [-12, -9], durationMs: 150 })],
      ],
      // A short, tight pull in a small car.
      [
        [hand('peugeot_206_handbrake_on_01', 53, { durationMs: 255 })],
        [hand('handbrake_on_fast_01', 97, { gainDb: [-9, -6], durationMs: 330, highpassHz: 90 })],
      ],
      // Pulled one tooth at a time.
      [
        [hand('dacia_handbrake_on_01', 58, { durationMs: 600 }), hand('dacia_handbrake_on_02', 63, { durationMs: 520 })],
        [hand('handbrake_on_fast_01', 97, { gainDb: [-14, -11], durationMs: 330, highpassHz: 90 })],
      ],
    ].map(d => d.map(p => all(p, { pitch: [-0.8, 0.8], fadeOutMs: 60 }))),
  },
  'plane-pass-by': {
    designs: [
      // A small propeller plane low overhead: the note bends down as it goes by.
      [[plane('small_plane_passes_close_01', 700, { durationMs: 5200, fadeInMs: 1500, fadeOutMs: 2600 })]],
      // An airliner climbing out after take-off: a wide roar with a whine inside it.
      [
        [plane('airliner_after_take_off_01', 200, { durationMs: 5600, fadeInMs: 1500, fadeOutMs: 2600 })],
        [plane('airliner_after_take_off_02', 200, { gainDb: [-9, -6], durationMs: 5600, fadeInMs: 1500, fadeOutMs: 2600 })],
      ],
      // A stunt plane at an air show: a snarling engine that dives past and drops its note.
      [[plane('aerobatic_plane_pass_01', 450, { durationMs: 5900, fadeInMs: 700, fadeOutMs: 2300 })]],
      // A four-engined turboprop airliner, propellers whining over the roar.
      [[plane('turboprop_airliner_flyover_01', 300, { durationMs: 5900, fadeInMs: 900, fadeOutMs: 2600 })]],
    ].map(d => d.map(p => all(p, { pitch: [-0.8, 0.8] }))),
  },
  'gear-shift': {
    designs: [
      // A classic Ford Mustang from the driver's seat: the stick knocks out of one gear and slams into the next.
      [
        [gear('mustang_shift_04', 17, { durationMs: 760, fadeOutMs: 200, pitch: [-0.8, 0.8] })],
        [gear('dolomite_gear_under_car_01', 134, { atMs: 455, durationMs: 300, highpassHz: 150, fadeOutMs: 120, gainDb: [-8, -5] }), gear('dolomite_gear_under_car_05', 86, { atMs: 455, durationMs: 300, highpassHz: 150, fadeOutMs: 120, gainDb: [-8, -5] })],
      ],
      // A Triumph Dolomite, heard under the car: one heavy clunk of the linkage dropping in.
      [
        [gear('dolomite_gear_under_car_01', 122, { durationMs: 320, fadeOutMs: 130, pitch: [-1, 1] }), gear('dolomite_gear_under_car_05', 82, { durationMs: 320, fadeOutMs: 130, pitch: [-1, 1] })],
        [gear('mustang_stick_knock_01', 13, { durationMs: 200, highpassHz: 300, fadeOutMs: 100, gainDb: [-7, -4] }), gear('mustang_stick_knock_02', 8, { durationMs: 115, highpassHz: 300, fadeOutMs: 60, gainDb: [-7, -4] })],
      ],
      // The selector of an automatic Honda: quick clicks through the gate and a stop.
      [
        [gear('honda_selector_04', 78, { durationMs: 400, highpassHz: 80, fadeOutMs: 120, pitch: [-0.8, 0.8] }), gear('honda_selector_02', 198, { durationMs: 420, highpassHz: 80, fadeOutMs: 120, pitch: [-0.8, 0.8] })],
      ],
      // The Mustang's long throw: rattle through neutral, then home with a clack.
      [
        [gear('mustang_shift_03', 204, { durationMs: 460, fadeOutMs: 180, pitch: [-0.8, 0.8] }), gear('mustang_shift_06', 764, { durationMs: 390, fadeOutMs: 180, pitch: [-0.8, 0.8] })],
      ],
    ],
  },
  'seatbelt': {
    designs: [
      // The tongue finds the buckle and snaps in.
      [
        [belt('belt_click_01', 8, { durationMs: 480, highpassHz: 120, fadeOutMs: 100, pitch: [-0.6, 0.6] })],
        [belt('belt_click_04', 236, { atMs: 330, durationMs: 160, fadeOutMs: 80, gainDb: [-6, -3] }), belt('suzuki_belt_click_01', 142, { atMs: 330, durationMs: 110, highpassHz: 150, fadeOutMs: 60, gainDb: [-6, -3] })],
      ],
      // One firm click, close up.
      [
        [belt('belt_click_04', 236, { durationMs: 290, fadeOutMs: 90, pitch: [-0.6, 0.6] })],
        [belt('peugeot_belt_click_01', 106, { durationMs: 110, highpassHz: 150, fadeOutMs: 60, gainDb: [-6, -3] }), belt('belt_click_02', 6, { durationMs: 150, highpassHz: 150, fadeOutMs: 60, gainDb: [-6, -3] })],
      ],
      // A quick, dry lock.
      [
        [belt('peugeot_belt_click_02', 86, { durationMs: 222, highpassHz: 120, fadeOutMs: 70, gainDb: 0, pitch: [-0.6, 0.6] })],
          [belt('belt_click_03', 262, { durationMs: 120, highpassHz: 200, fadeOutMs: 60, gainDb: [-9, -6] })],
      ],
      // Locked, then a tug to seat it.
      [
        [belt('belt_lock_01', 236, { durationMs: 470, highpassHz: 150, fadeOutMs: 120, pitch: [-0.6, 0.6] })],
      ],
    ],
  },
  'seatbelt-pull': {
    designs: [
      // The strap runs out of its reel.
      [[belt('belt_pull_and_click_01', 90, { durationMs: 1020, highpassHz: 300, fadeInMs: 40, fadeOutMs: 90, pitch: [-0.6, 0.6] })]],
      // A quicker pull.
      [[belt('belt_pull_and_click_02', 60, { durationMs: 800, highpassHz: 300, fadeInMs: 25, fadeOutMs: 90, pitch: [0, 1] })]],
      // Drawn right across.
      [[belt('belt_pulled_out_01', 60, { durationMs: 1650, highpassHz: 350, fadeInMs: 60, fadeOutMs: 150, pitch: [-0.6, 0.6] })]],
    ],
  },
  'bicycle-bell': {
    designs: [
      // A bright bell struck once, ringing on.
      [
        [bell('bike_bell_a_01', 6, { durationMs: 2300, fadeOutMs: 900, pitch: [-0.8, 0.8] }), bell('bike_bell_a_02', 17, { durationMs: 2300, fadeOutMs: 900, pitch: [-0.8, 0.8] })],
      ],
      // Ding-ding: two quick pushes of the lever.
      [
        [bell('bike_bell_ding_ding_01', 6, { durationMs: 1000, fadeOutMs: 300, pitch: [-0.8, 0.8] })],
      ],
      // An old wind-up bell: one press and it whirrs out a whole trill.
      [
        [bell('spring_bell_01', 8, { durationMs: 2600, fadeOutMs: 1300, pitch: [-0.6, 0.6] })],
      ],
      // A big old bell, two strokes.
      [
        [bell('large_bike_bell_01', 5, { durationMs: 520, fadeOutMs: 160 })],
        [bell('large_bike_bell_02', 10, { atMs: [255, 330], durationMs: 900, fadeOutMs: 350 }), bell('large_bike_bell_03', 6, { atMs: [255, 330], durationMs: 900, fadeOutMs: 350 })],
      ],
    ],
  },
  'truck-horn': {
    designs: [
      // A semi's air horn, one blast.
      [
        [truckHorn('semi_air_horn_02', 28, { durationMs: 680, fadeOutMs: 160, pitch: [-0.5, 0.3] })],
      ],
      // A dump truck: two quick honks.
      [
        [truckHorn('dump_truck_horn_01', 34, { durationMs: 1330, highpassHz: 120, fadeOutMs: 250, pitch: [-0.4, 0.4] })],
      ],
      // The semi again: two short blasts to say hello.
      [
        [truckHorn('semi_air_horn_01', 24, { durationMs: 480, fadeOutMs: 130 })],
        [truckHorn('semi_air_horn_02', 20, { atMs: [430, 480], durationMs: 680, fadeOutMs: 160 })],
      ],
      // A fire truck's horn, held for a second and a half.
      [
        [truckHorn('fire_truck_horn_01', 2000, { durationMs: 1600, fadeInMs: 14, fadeOutMs: 160, pitch: [-0.4, 0.4] })],
      ],
    ],
  },
  'bicycle-freewheel': {
    loopMs: 8000,
    designs: [
      // A back wheel coasting in a quiet room, ticking fast and even.
      weave(8000, [[1034, -0.06], [2976, -0.06], [5000, -0.06], [6997, 0.00], [7997, -0.06], [6032.5, 0.06], [3963.5, 0.06], [2034, 0.24]], wheel('spinning_wheel_01', 0, {})),
      // Close to the ratchet, slower: every tooth is a separate tick.
      weave(8000, [[338, 0.00], [838, 0.00], [1338, 0.00], [1838, 0.00], [2338, 0.00], [2838, 0.00], [3338, 0.00], [3838, 0.06], [4056.5, 0.06], [3543, 0.06], [3046, 0.06], [2562, 0.06], [2050.5, 0.06], [1572, 0.06], [1067, 0.06], [528, 0.06]], wheel('ratchet_close_01', 0, {}), 6),
      // Another bike, sharper and thinner.
      weave(8000, [[228, 0.00], [728, 0.00], [1228, 0.00], [1728, 0.00], [2228, 0.00], [2728, 0.00], [3228, 0.00], [3728, -0.06], [3963, -0.06], [3474.5, -0.06], [2931, -0.06], [2420, 0.06], [1927, -0.06], [1426, -0.06], [941.5, 0.06], [422, 0.06]], wheel('freewheel_close_01', 0, {}), 6),
    ],
  },
  'car-alarm': {
    loopMs: 8000,
    designs: [
      // An alarm on the car's own horn: half a second on, half a second off.
      cycles(8000, 1000, [40, 1026, 2000, 2968, 3936, 4904, 5872, 6856].map(t => ({ startMs: t - 8 })), alarm('horn_alarm_01', 0, { durationMs: 965 })),
      // A Volvo's siren, two shrill notes chasing each other.
      cycles(8000, 500, [38, 536, 1034, 1532, 2030, 2528, 3028, 3526, 4024, 4524, 5018].map(t => ({ startMs: t - 6 })), alarm('volvo_siren_01', 0, {})),
      // A fast rising yelp, four times a second. The 15.6 kHz whine of a nearby screen is filtered out.
      cycles(8000, 1000, [248, 748, 498].map(t => ({ startMs: t })), alarm('yelping_alarm_01', 0, { lowpassHz: 13500 })),
    ],
  },
  'skateboard-roll': {
    loopMs: 8000,
    designs: [
      // Hard wheels on a city street, seen from the rider: a steady growl with small stones and seams in it.
      [steady(8000, [skate('roll_street_01', 360, { pitch: -0.5 }), skate('roll_street_02', 240, { pitch: -0.5 })]), steady(8000, [skate('roll_rough_01', 200, { pitch: 0.3 })], { highpassHz: 1800, gainDb: -3 })],
      // Rougher, brighter tarmac.
      [steady(8000, [skate('roll_rough_01', 200, { pitch: -0.1 })])],
      // Down a gentle slope, with a few cracks in the road.
      [steady(8000, [skate('roll_downhill_01', 80, { pitch: -0.6 })]), steady(8000, [skate('roll_rough_01', 200, { pitch: 0.6 })], { highpassHz: 2200, gainDb: -4 })],
    ],
  },
  'skateboard-trick': {
    designs: [
      // An ollie indoors: the tail pops, a breath of air, four wheels land and roll on.
      [
        [skate('ollie_indoors_01', 0, { durationMs: 960, fadeOutMs: 200, pitch: [-0.8, 0.8] })],
        [skate('board_dropped_01', 0, { atMs: 327, durationMs: 420, highpassHz: 180, fadeOutMs: 200, gainDb: [-9, -6] }), skate('board_dropped_02', 0, { atMs: 327, durationMs: 420, highpassHz: 180, fadeOutMs: 200, gainDb: [-9, -6] })],
      ],
      // An ollie on the street, longer in the air, a hard landing.
      [
        [skate('ollie_street_01', 6, { durationMs: 900, fadeOutMs: 250, pitch: [-0.8, 0.8] })],
        [skate('roll_close_01', 3000, { atMs: 440, durationMs: 800, highpassHz: 120, fadeInMs: 30, fadeOutMs: 700, gainDb: [-19, -16] }), skate('roll_rough_01', 3000, { atMs: 440, durationMs: 800, highpassHz: 120, fadeInMs: 30, fadeOutMs: 700, gainDb: [-19, -16] })],
      ],
      // A kickflip: pop, the board flicks round, caught and landed.
      [
        [skate('kickflip_01', 5, { durationMs: 1250, highpassHz: 60, fadeOutMs: 500, pitch: [-0.8, 0.8] })],
        [skate('board_dropped_02', 0, { atMs: 414, durationMs: 380, highpassHz: 200, fadeOutMs: 220, gainDb: [-8, -5] }), skate('board_dropped_01', 0, { atMs: 414, durationMs: 380, highpassHz: 200, fadeOutMs: 220, gainDb: [-8, -5] })],
      ],
      // A pop shove-it: quick spin under the feet and two clacks as the trucks come down.
      [
        [skate('pop_shove_it_01', 5, { durationMs: 1100, highpassHz: 60, fadeOutMs: 350, pitch: [-0.8, 0.8] })],
        [skate('ollie_street_01', 428, { atMs: 284, durationMs: 260, highpassHz: 250, fadeOutMs: 160, gainDb: [-11, -8] }), skate('ollie_indoors_01', 326, { atMs: 284, durationMs: 260, highpassHz: 250, fadeOutMs: 160, gainDb: [-11, -8] })],
      ],
    ],
  },
  'tractor': {
    loopMs: 8000,
    designs: [
      // An old diesel tractor idling after a cold night: every stroke of the engine knocks.
      weave(8000, [[502, 0.00], [2502, 0.06], [5485.5, 0.06], [7734, 0.24]], tractor('volvo_bm_tractor_idle_01', 0, {}), 40),
      // A Zetor turning over slowly.
      joined(8000, tractor('zetor_6945_running_01', 241, { pitch: 0.0087 }), -2.05, 40),
      // A small tractor working at a steady rev.
      joined(8000, tractor('small_tractor_working_01', 365, { pitch: 0.0153 }), -0.03),
    ],
  },
  'truck-reverse-beep': {
    loopMs: 8000,
    designs: [
      // The backup beeper of a truck, with the truck's own kind of diesel idling quietly behind it.
      [
        ...cycles(8000, 1000, [70, 1080].map(t => ({ startMs: t })), beep('truck_backup_beep_01', 0, { durationMs: 900, fadeInMs: 6, fadeOutMs: 60 })),
        ...joined(8000, truck('delivery_truck_idle_01', 280, { pitch: -0.1139, gainDb: -15 })),
      ],
      // A school bus backing up in a yard: nine shorter beeps.
      cycles(8000, 8000 / 9, [108, 1024, 1942, 2860].map(t => ({ startMs: t })), beep('school_bus_backing_beep_01', 0, {})),
      // Heard from the cab: a small clean beeper and the engine.
      [
        ...cycles(8000, 8000 / 7, [84, 1272, 2464, 3652, 4838, 6030, 7224].map(t => ({ startMs: t })), beep('reverse_beep_in_cab_01', 0, {})),
        ...joined(8000, truck('ford_f250_diesel_idle_01', 280, { pitch: -0.0603, gainDb: -13 }), -1.2),
      ],
    ],
  },
  'car-wont-start': {
    designs: [
      // An old Volkswagen: the starter keeps turning it over but the engine never catches, then the key is let go.
      [
        [engine('vw_1200_crank_no_start_02', 116, { durationMs: 2880, fadeOutMs: 160, pitch: [-0.6, 0.6] })],
        [starterClack[0]],
      ],
      // A Beetle that coughs once, shudders and gives up.
      [
        [engine('vw_beetle_failed_start_01', 72, { durationMs: 2050, highpassHz: 40, fadeOutMs: 350, pitch: [-0.6, 0.6] })],
      ],
      // One short try: the starter clacks in, spins the engine round and stops.
      [
        [engine('buick_starter_motor_01', 60, { durationMs: 1030, fadeOutMs: 110, pitch: [-0.6, 0.6] })],
        // the starter dropping back out
        [engine('buick_starter_motor_01', 60, { atMs: [925, 935], durationMs: 170, fadeOutMs: 120, gainDb: [-8, -6] })],
      ],
    ],
  },
  'truck-air-brake': {
    designs: [
      // A truck's parking brake dumps its air: a hard burst that thins out into a long hiss.
      [
        [brake('truck_air_release_01', 0, { durationMs: 2100, highpassHz: 120, fadeOutMs: 1200, pitch: [-1, 1] })],
      ],
      // A quick sneeze of air as the truck pulls up.
      [
        [brake('truck_air_brake_sneeze_01', 32, { durationMs: 620, highpassHz: 150, fadeOutMs: 330, pitch: [-1, 1] })],
        [brake('truck_air_release_01', 0, { durationMs: 560, highpassHz: 700, fadeOutMs: 480, gainDb: [-9, -6] })],
      ],
      // A semi letting go: a short even blast that shuts off.
      [
        [brake('semi_air_brake_01', 84, { durationMs: 780, highpassHz: 200, fadeOutMs: 420, pitch: [-1, 1] })],
      ],
      // A diesel truck stopping: two breaths of air, the second softer.
      [
        [brake('diesel_truck_air_brake_01', 78, { durationMs: 900, highpassHz: 200, fadeOutMs: 420, pitch: [-1, 1] })],
        [brake('truck_air_brake_sneeze_01', 32, { atMs: [640, 740], durationMs: 420, highpassHz: 300, fadeOutMs: 300, gainDb: [-10, -7] })],
      ],
    ],
  },
  'car-drive': {
    loopMs: 10000,
    designs: [
      // Behind the wheel of a V6 pickup with a loud exhaust, window open, holding its speed.
      [
        ...joined(10000, inside('dodge_v6_driving_01', 280, { pitch: -0.0506 }), -1.24),
        steady(10000, [inside('road_and_engine_01', 200, { pitch: -0.2 })], { highpassHz: 400, gainDb: 0 }),
      ],
      // A 1974 MGB heard at its rear bumper, engine held at a steady cruise, road under it.
      [
        ...joined(10000, exhaust('mgb_steady_rev_01', 280, { pitch: -0.0153 }), 0.3),
        steady(10000, [inside('minivan_road_01', 200, { pitch: -0.1 })], { highpassHz: 400, gainDb: 0 }),
      ],
      // Inside a small car at an even speed, more road than engine.
      [
        ...joined(10000, inside('small_car_cruising_01', 281, { pitch: 0.0539 }), -3.4),
        steady(10000, [inside('road_and_engine_01', 1960, { pitch: 0.1 })], { highpassHz: 400, gainDb: -1 }),
      ],
    ],
  },
  'car-trunk-close': {
    designs: [
      // A small Ford's boot lid slammed: hard latch, hollow body.
      [
        [boot('ford_ikon_boot_slam_01', 18, { durationMs: 320, highpassHz: 75, fadeOutMs: 60, pitch: [-0.5, 1.2] })],
        [boot('tesla_boot_close_02', 28, { durationMs: 380, fadeOutMs: 180, gainDb: [-7, -4] }), boot('tesla_boot_close_04', 34, { durationMs: 380, fadeOutMs: 180, gainDb: [-7, -4] })],
      ],
      // A big saloon's boot: the lid drops shut and everything in it rattles.
      [
        [boot('ford_taurus_boot_slam_01', 14, { durationMs: 560, highpassHz: 70, fadeOutMs: 200, pitch: [-1, 1] })],
        [boot('ford_ikon_boot_slam_01', 18, { durationMs: 200, highpassHz: 250, fadeOutMs: 100, gainDb: [-6, -3] })],
      ],
      // A modern electric car: a padded thud, then the motor pulls the latch home.
      [
        [boot('tesla_boot_close_01', 38, { durationMs: 600, highpassHz: 90, fadeOutMs: 250, pitch: [-0.5, 1.2] }), boot('tesla_boot_close_03', 38, { durationMs: 500, highpassHz: 90, fadeOutMs: 250, pitch: [-0.5, 1.2] })],
        [boot('tesla_boot_latch_01', 14, { atMs: [430, 500], durationMs: 300, fadeOutMs: 150, gainDb: [-9, -7] }), boot('tesla_boot_latch_02', 10, { atMs: [430, 500], durationMs: 300, fadeOutMs: 150, gainDb: [-9, -7] })],
      ],
    ],
  },
};
