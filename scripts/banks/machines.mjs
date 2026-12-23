// Cars, vehicles and power tools. Every lead is a recording of that very machine.
const from = pack => (id, startMs, options) => ({ source: `cc0/machines-${pack}/${id}.flac`, startMs, ...options });
const lib = (id, startMs, options) => ({ source: `cc0/${id}.flac`, startMs, ...options });
const two = n => String(n).padStart(2, '0');
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));
// Numbered takes of one recording: [number, start].
const takes = (load, id, list, options) => list.map(([n, startMs]) => load(`${id}_${two(n)}`, startMs, options));

const glove = from('glovebox'), shears = from('shears'), roller = from('paint-roller'), balloon = from('balloon-burner');
const windows = from('window'), wipers = from('wipers'), siren = from('siren'), hood = from('hood'), truckDoor = from('truck-door'), vanDoor = from('van-door');
const drone = from('drone'), bus = from('bus'), cabin = from('airplane'), kart = from('go-kart'), quad = from('quad-bike'), rcCar = from('rc-car');
const digger = from('excavator'), forklift = from('forklift'), mixer = from('concrete-mixer'), stairs = from('escalator'), treadmill = from('treadmill');
const wash = from('car-wash'), cart = from('shopping-cart'), skates = from('roller-skates'), rake = from('rake'), snow = from('snow-shovel');
const gasPump = from('gas-pump'), tireAir = from('tire-air'), tirePump = from('tire-pump'), trailer = from('trailer'), garbage = from('garbage-truck'), busDoor = from('bus-door'), busMore = (id, startMs, options) => ({ source: `cc0/bus-door-more/${id}.flac`, startMs, ...options });
const raceCar = from('race-car'), snowmobile = from('snowmobile'), chain = from('bicycle-chain'), brake = from('bicycle-brake'), piles = from('pile-driver'), winch = from('winch');
const saw = from('recip-saw'), trimmer = from('trimmer'), blower = from('leaf-blower'), sander = from('sander'), vac = from('shop-vac'), gasCap = from('gas-cap'), rollDoor = from('roll-door');

// A machine that is switched on, runs and is switched off: two parts of the same recording joined while it runs evenly.
// `off.gainDb` is measured (tools/joint.py) so the level carries on over the join.
const onOff = (on, off, crossMs = 180, settings) => [
  [{ fadeInMs: 2, fadeOutMs: crossMs, ...settings, ...on }],
  [{ fadeInMs: crossMs, fadeOutMs: 500, ...settings, ...off, atMs: on.durationMs - crossMs }],
];

// Joined parts must share one pitch, so machines built with onOff or pane get theirs here: every design as recorded, then again a
// touch slower and a touch faster.
const tuned = (designs, steps = [0, -0.45, 0.4]) => steps.flatMap(step => designs.map(parts => parts.map(pool => pool.map(l => ({ ...l, pitch: Array.isArray(l.pitch) ? l.pitch.map(p => p + step) : (l.pitch ?? 0) + step })))));

// Loop beds run a second past the loop, where the render folds them back onto the start. Every [start, pitch] was measured
// (tools/loopspec.py) so the beat of the machine carries on over that seam.
const strike = (id, startMs) => ({ source: `cc0/steel-strikes/${id}.flac`, startMs, durationMs: 420, fadeOutMs: 200, atMs: [0, 2], pitch: [-4, -3], gainDb: [0, 1.5] });
const run = (load, id, spots, loopMs, options) => spots.map(([startMs, pitch]) => load(id, startMs, { pitch, durationMs: loopMs + 1050, fadeInMs: 20, fadeOutMs: 20, ...options }));
// Two windows of the same place, left and right, for a wide bed.
const wide = (left, right) => [left.map(l => ({ ...l, pan: -0.7 })), right.map(l => ({ ...l, pan: 0.7 }))];

// An electric window: the thump of the switch, the motor running, and the glass reaching its stop, all from one car.
// Each part is levelled on its own, so the motor isn't buried under the thump. [start, length, gain], measured with tools/three.py.
const pane = (id, thump, motor, end, settings) => {
  const at = thump[1], cross = 150;
  return [
    [windows(id, thump[0], { durationMs: thump[1] + 40, fadeInMs: 1, fadeOutMs: 45, gainDb: thump[2], highpassHz: 70, ...settings })],
    [windows(id, motor[0], { atMs: at, durationMs: motor[1], fadeInMs: 45, fadeOutMs: cross, highpassHz: 70, ...settings })],
    [windows(id, end[0], { atMs: at + motor[1] - cross, durationMs: end[1], fadeInMs: cross, fadeOutMs: 120, gainDb: end[2], highpassHz: 70, ...settings })],
  ];
};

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

export default {
  'car-window-down': { designs: tuned([
    // A family car from inside: the switch thumps, the motor hums the glass down to its stop.
    pane('window_motor_down_clean_01', [5, 225, 5], [230, 1400], [2350, 1190, 1.2]),
    // A truck: a double click of the switch, a brighter motor, the glass bumps at the bottom.
    pane('truck_window_opens_01', [25, 290, 5], [320, 1300], [2700, 440, -2]),
    // An older one with dry rubber seals.
    pane('window_motor_down_squeaky_01', [5, 185, 5], [190, 1200], [3235, 740, -1]),
    // A Peugeot 206: a thin motor, the glass knocks at the bottom.
    pane('peugeot_206_window_down_01', [5, 235, 5], [240, 1200], [2050, 1050, 3.6], { highpassHz: 110 }),
    // Another car, a lower motor and a softer stop.
    pane('window_motor_down_inside_01', [5, 175, 4], [180, 1400], [2300, 1150, 3.1], { highpassHz: 130 }),
  ]) },
  'car-window-up': { designs: tuned([
    // The glass hums up and seals against the frame.
    pane('window_motor_up_clean_01', [5, 155, 5], [160, 1400], [2600, 1040, 3.8]),
    // A Peugeot 307: the glass rushes up and shuts with a double knock.
    pane('peugeot_window_up_inside_01', [5, 175, 5], [180, 1500], [2920, 570, 8], { highpassHz: 90 }),
    // A truck: the glass slides up with a rubbery squeak and thumps home.
    pane('truck_window_closes_01', [208, 230, 4], [440, 1300], [3850, 550, 9], { highpassHz: 90 }),
    // An older car with dry rubber seals.
    pane('window_motor_up_squeaky_01', [5, 185, 5], [190, 1200], [2585, 1740, 1.2]),
    // Another motor, heard from the passenger seat.
    pane('window_motor_up_inside_01', [0, 220, 5], [220, 1400], [2700, 1190, 6], { highpassHz: 110 }),
  ]) },
  'race-car-pass-by': { designs: [
    // A formula car screams down the straight.
    [[raceCar('formula_car_pass_01', 250, { durationMs: 4000, fadeInMs: 250, fadeOutMs: 1100, pan: -0.7, panTo: 0.7, pitch: [-0.5, 0.5] })]],
    // A vintage racer at the edge of the track.
    [[raceCar('vintage_race_car_pass_01', 300, { durationMs: 3900, fadeInMs: 500, fadeOutMs: 1400, pan: 0.7, panTo: -0.7, highpassHz: 190, pitch: [-0.5, 0.5] })]],
    // A formula one car of another year at Fuji, nearer: it roars past and drops in pitch.
    [[raceCar('f1_car_pass_fuji_01', 900, { durationMs: 4100, fadeInMs: 400, fadeOutMs: 1500, pan: -0.7, panTo: 0.7, highpassHz: 60, pitch: [-0.5, 0.5] }), raceCar('f1_car_pass_fuji_02', 700, { durationMs: 4100, fadeInMs: 400, fadeOutMs: 1500, pan: -0.7, panTo: 0.7, highpassHz: 60, pitch: [-0.5, 0.5] })]],
    // A rally Skoda comes flat out and is gone.
    [[raceCar('skoda_100_rally_pass_01', 300, { durationMs: 5000, fadeInMs: 500, fadeOutMs: 1500, pan: -0.7, panTo: 0.7, highpassHz: 90, pitch: [-0.5, 0.5] })]],
  ] },
  'truck-door': { designs: [
    // The cab door of a big truck: latch and heavy frame in one deep slam.
    [
      takes(truckDoor, 'truck_cab_door_shuts', [[1, 9], [2, 3], [3, 4], [4, 16], [5, 11], [6, 7]], { durationMs: 460, fadeOutMs: 200, pitch: [-0.6, 0.6] }),
      [lib('vehicles-car-door/pickup_door_slam_02', 5, { atMs: [22, 25], durationMs: 420, fadeOutMs: 260, highpassHz: 300, gainDb: [-11, -8] })],
    ],
    // The big rear door of a delivery van: hollow sheet metal.
    [
      [vanDoor('van_rear_door_shuts_01', 5, { durationMs: 700, fadeOutMs: 350, pitch: [-0.6, 0.6] }), vanDoor('van_rear_door_shuts_02', 5, { durationMs: 900, fadeOutMs: 400, pitch: [-0.6, 0.6] })],
      takes(truckDoor, 'van_driver_door_shuts', [[1, 20], [2, 20]], { atMs: [14, 17], durationMs: 85, fadeOutMs: 60, highpassHz: 1200, gainDb: [-11, -8] }),
    ],
    // A van's cab door swung shut hard; a pickup's slam gives it weight.
    [
      takes(truckDoor, 'van_driver_door_shuts', [[1, 5], [2, 5]], { durationMs: 560, fadeOutMs: 240, pitch: [-0.6, 0.6] }),
      [lib('vehicles-car-door/pickup_door_slam_02', 5, { atMs: [14, 17], durationMs: 420, fadeOutMs: 260, gainDb: [-10, -7] })],
    ],
    // The back door of a crew cab.
    [
      takes(truckDoor, 'truck_back_door_shuts', [[1, 52], [2, 45], [3, 43]], { durationMs: 640, fadeOutMs: 300, highpassHz: 60, pitch: [-0.6, 0.6] }),
      takes(truckDoor, 'van_driver_door_shuts', [[1, 20], [2, 20]], { atMs: [0, 2], durationMs: 85, fadeOutMs: 60, highpassHz: 1200, gainDb: [-12, -9], pitch: [-1.5, -0.5] }),
    ],
    // The door of a pickup slams.
    [
      [truckDoor('pickup_door_shuts_01', 24, { durationMs: 760, fadeOutMs: 300, highpassHz: 60, pitch: [-0.5, 0.5] })],
      takes(truckDoor, 'van_driver_door_shuts', [[1, 20], [2, 20]], { atMs: [20, 23], durationMs: 85, fadeOutMs: 60, highpassHz: 900, gainDb: [-9, -6] }),
    ],
  ] },
  'ambulance-siren': { loopMs: 4500, designs: [
    // A German ambulance: two notes, high and low.
    [run(siren, 'german_ambulance_nears_01', [[300, -0.212]], 4500, { lowpassHz: 15000 })],
    // The fast yelp of an ambulance pushing through traffic.
    [run(siren, 'ambulance_yelp_close_01', [[300, 0.284]], 4500)],
    // A Czech ambulance: one long wail up and down.
    [run(siren, 'czech_ambulance_wail_01', [[300, 0.869], [2700, 0.75]], 4500, { lowpassHz: 10000 })],
  ] },
  'fire-truck-siren': { loopMs: 12400, designs: [
    // A fire engine's wail, rising and falling three times.
    [run(siren, 'fire_truck_wail_01', [[300, -0.063], [2200, -0.058]], 12400)],
    // The crew switches between a quick yelp and the long wail.
    [run(siren, 'fire_truck_yelp_and_wail_01', [[301, 0.259], [3401, -0.232]], 12400)],
  ] },
  drone: { loopMs: 8000, designs: [
    // A camera drone hovering close by.
    [run(drone, 'phantom_hover_01', [[300, -0.15], [850, -0.199]], 8000)],
    // A small drone flown around: its pitch leans as it turns.
    [run(drone, 'drone_flying_close_01', [[1100, -0.351], [300, -0.309]], 8000, { highpassHz: 400 })],
    // A bigger six-rotor machine. Two layers of the same moment, below and above the 8 kHz whistle of its motors.
    [run(drone, 'hexacopter_flies_01', [[300, -0.354]], 8000, { lowpassHz: 3800 }), run(drone, 'hexacopter_flies_01', [[300, -0.354]], 8000, { highpassHz: 14000, gainDb: -9 })],
  ] },
  'airplane-cabin': { loopMs: 8000, designs: [
    // Airbus A320 in flight: air rushing past the cabin wall.
    wide(run(cabin, 'airbus_a320_cabin_01', [[300, 0.362], [1110, -0.231]], 8000), run(cabin, 'airbus_a320_cabin_01', [[3560, 0.058]], 8000)),
    // Over the engines: a deep steady drone with small creaks of the cabin.
    wide(run(cabin, 'airplane_cabin_drone_01', [[4060, -0.007]], 8000, { highpassHz: 115 }), run(cabin, 'airplane_cabin_drone_01', [[1210, -0.069], [300, 0.108]], 8000, { highpassHz: 115 })),
    // Boeing 777, economy class: a darker rumble.
    wide(run(cabin, 'boeing_777_cabin_01', [[10060, -0.288], [300, 0]], 8000), run(cabin, 'boeing_777_cabin_01', [[18810, -0.338], [17610, -0.051]], 8000)),
  ] },
  'car-hood-open': { designs: [
    // An old Mustang: the catch clacks, the bonnet springs up on its hinges.
    [
      [hood('mustang_hood_opens_01', 9, { durationMs: 1250, fadeOutMs: 350, pitch: [-0.5, 0.5] })],
      [hood('prius_hood_latch_02', 3, { atMs: [672, 675], durationMs: 400, fadeOutMs: 250, gainDb: [-12, -9] })],
    ],
    // A modern car: the release clunks under the dash, then the safety catch is pushed over.
    [
      [hood('prius_hood_released_01', 4, { durationMs: 1000, fadeOutMs: 400, pitch: [-0.4, 0.4] })],
      [hood('prius_hood_latch_01', 4, { atMs: [640, 720], durationMs: 650, fadeOutMs: 300, gainDb: [-2, 0] }), hood('prius_hood_latch_02', 3, { atMs: [640, 720], durationMs: 650, fadeOutMs: 300, gainDb: [-2, 0] })],
    ],
    // A Buick: a sharp snap of the release, then the catch gives.
    [
      [hood('buick_hood_released_01', 4, { durationMs: 1500, fadeOutMs: 500, highpassHz: 60, pitch: [-0.4, 0.4] })],
      [hood('buick_hood_latch_01', 4, { atMs: [520, 580], durationMs: 820, fadeOutMs: 300, highpassHz: 60, gainDb: [-2, 0], pitch: [-0.4, 0.4] })],
    ],
  ] },
  'car-hood-close': { designs: [
    // The heavy bonnet of an old Mustang is slammed.
    [
      [hood('mustang_hood_shuts_01', 24, { durationMs: 950, fadeOutMs: 350, pitch: [-0.5, 0.5] })],
      [hood('prius_hood_dropped_shut_01', 3, { atMs: [9, 11], durationMs: 420, fadeOutMs: 250, gainDb: [-9, -7] }), hood('prius_hood_dropped_shut_02', 3, { atMs: [8, 10], durationMs: 420, fadeOutMs: 250, gainDb: [-9, -7] })],
    ],
    // A light modern bonnet dropped onto its latch.
    [
      [hood('prius_hood_dropped_shut_01', 4, { durationMs: 900, fadeOutMs: 450, pitch: [-0.5, 0.5] }), hood('prius_hood_dropped_shut_02', 4, { durationMs: 900, fadeOutMs: 450, pitch: [-0.5, 0.5] })],
      [hood('mustang_hood_shuts_01', 84, { atMs: [48, 51], durationMs: 300, fadeOutMs: 200, highpassHz: 400, gainDb: [-12, -9] })],
    ],
    // A Buick's: a deep thud with the rattle of the grille.
    [
      [hood('buick_hood_shuts_01', 8, { durationMs: 700, fadeOutMs: 350, highpassHz: 60, pitch: [-0.5, 0.5] })],
      [hood('hood_slams_crisp_01', 5, { atMs: [28, 31], durationMs: 200, fadeOutMs: 140, highpassHz: 500, gainDb: [-12, -9], pitch: [-1, 0] })],
    ],
    // Thrown down hard: bright sheet metal and the catch in one.
    [
      [hood('hood_slams_crisp_01', 5, { durationMs: 370, fadeOutMs: 160, pitch: [-0.6, 0.4] })],
      [hood('buick_hood_shuts_01', 38, { atMs: [0, 3], durationMs: 600, fadeOutMs: 400, highpassHz: 60, gainDb: [-9, -6], pitch: [-0.5, 0.5] })],
    ],
  ] },
  'windshield-wipers': { loopMs: 6020, designs: [
    // From the driver's seat at full speed: rubber sweeps the glass and turns over at each end.
    [run(wipers, 'hyundai_wipers_fast_01', [[1800, 0.029], [1000, 0.026], [300, 0.024]], 6020, { highpassHz: 420 })],
    // Outside on wet glass: rubber swishing through the rain.
    [run(wipers, 'wipers_on_wet_glass_outside_01', [[60, -0.02]], 6020)],
    // Almost dry glass: the blades squeak on every sweep.
    cycles(6020, 1505, [{ startMs: 301 }, { startMs: 1981 }, { startMs: 3631 }], { source: 'cc0/machines-wipers/dry_wipers_squeak_01.flac', highpassHz: 90, lowpassHz: 9000 }),
  ] },
  'gas-cap-open': { designs: [
    // The plastic cap twisted off, ratcheting.
    [[gasCap('fuel_cap_unscrewed_01', 1140, { durationMs: 1400, fadeInMs: 6, fadeOutMs: 160, pitch: [-0.4, 0.4] }), gasCap('fuel_cap_unscrewed_01', 545, { durationMs: 1500, fadeInMs: 6, fadeOutMs: 160, pitch: [-0.4, 0.4] })]],
    // A truck's cap clicks round and comes off.
    [[gasCap('truck_cap_twisted_off_01', 2050, { durationMs: 1760, fadeInMs: 4, fadeOutMs: 160, pitch: [-0.5, 0.5] })]],
    // Another car: the cap is stiff, then it comes loose.
    [[gasCap('car_cap_unscrewed_01', 1360, { durationMs: 1050, fadeInMs: 10, fadeOutMs: 200, pitch: [-0.5, 0.5] })]],
  ] },
  'gas-cap-close': { designs: [
    // Screwed back on until it clicks.
    [[gasCap('fuel_cap_screwed_on_01', 735, { durationMs: 1350, fadeInMs: 2, fadeOutMs: 150, pitch: [-0.4, 0.4] }), gasCap('fuel_cap_screwed_on_02', 150, { durationMs: 1400, fadeInMs: 2, fadeOutMs: 150, pitch: [-0.4, 0.4] })]],
    // A truck's cap turned tight in three grips.
    [[gasCap('truck_cap_twisted_on_01', 4, { durationMs: 1550, fadeInMs: 1, fadeOutMs: 160, pitch: [-0.5, 0.5] })]],
    // Turned slowly, and the ratchet snaps over twice.
    [[gasCap('truck_cap_twisted_on_02', 560, { durationMs: 1560, fadeInMs: 6, fadeOutMs: 200, pitch: [-0.5, 0.5] })]],
  ] },
  'fuel-flap-open': { designs: [
    // The flap over the filler neck springs open.
    [takes(gasCap, 'fuel_flap_opens', [[1, 215], [2, 215], [3, 178]], { durationMs: 420, fadeOutMs: 150, pitch: [-0.4, 0.4] })],
    // The remote catch lets go under the panel.
    [[gasCap('fuel_door_releases_01', 1, { durationMs: 400, fadeOutMs: 200, pitch: [-0.5, 0.5] })]],
    // Pushed in, and it pops out on its spring.
    [[gasCap('fuel_door_pops_open_01', 60, { durationMs: 520, fadeInMs: 2, fadeOutMs: 200, pitch: [-0.5, 0.5] })]],
  ] },
  'fuel-flap-close': { designs: [
    // Pushed shut with a thumb: a flat, light clap.
    [takes(gasCap, 'fuel_flap_shuts', [[1, 3]], { durationMs: 420, fadeOutMs: 200, pitch: [-0.4, 0.4] }), takes(gasCap, 'fuel_flap_shuts', [[2, 3]], { gainDb: [-9, -7], pitch: [2, 3], durationMs: 200, fadeOutMs: 120 })],
    // Harder.
    [takes(gasCap, 'fuel_flap_shuts', [[3, 130]], { durationMs: 420, fadeOutMs: 200, pitch: [-0.4, 0.4] })],
    // Another car, lower.
    [takes(gasCap, 'fuel_flap_shuts', [[2, 3]], { durationMs: 420, fadeOutMs: 200, pitch: [-1, 0] })],
  ] },
  'gas-nozzle-insert': { designs: [
    // The nozzle knocks into the filler neck.
    [[gasPump('nozzle_into_tank_01', 5, { durationMs: 1480, fadeOutMs: 200, highpassHz: 60, pitch: [-0.4, 0.4] })]],
    // Slid in with one scrape and a clunk.
    [[gasPump('nozzle_into_tank_02', 305, { durationMs: 700, fadeInMs: 3, fadeOutMs: 250, highpassHz: 60, pitch: [-0.4, 0.4] })]],
    // Pushed in hard, and it settles.
    [[gasPump('nozzle_into_tank_03', 80, { durationMs: 1000, fadeInMs: 3, fadeOutMs: 250, highpassHz: 90, pitch: [-0.4, 0.4] })]],
  ] },
  'gas-nozzle-click': { designs: [
    // The tank is full: the trigger snaps off.
    [[gasPump('nozzle_clicks_off_01', 2, { durationMs: 560, fadeOutMs: 350, pitch: [-0.4, 0.4] })], [gasPump('nozzle_click_02', 4, { atMs: [0, 2], durationMs: 200, fadeOutMs: 120, gainDb: [-10, -7] }), gasPump('nozzle_click_01', 4, { atMs: [0, 2], durationMs: 200, fadeOutMs: 120, gainDb: [-10, -7] })]],
    // Another pump, a duller snap.
    [[gasPump('nozzle_clicks_off_02', 435, { durationMs: 330, fadeInMs: 2, fadeOutMs: 200, highpassHz: 90, pitch: [-0.4, 0.4] })], [gasPump('nozzle_click_01', 4, { gainDb: [-8, -6], durationMs: 200, fadeOutMs: 120 })]],
    // The trigger let go by hand.
    [[gasPump('nozzle_trigger_01', 10, { durationMs: 330, fadeInMs: 1, fadeOutMs: 120, highpassHz: 60, pitch: [-0.4, 0.4] })], [gasPump('nozzle_clicks_off_01', 2, { atMs: [174, 176], durationMs: 260, fadeOutMs: 160, gainDb: [-3, -1], pitch: [1.5, 2.5] })]],
  ] },
  'gas-nozzle-hang-up': { designs: [
    // Hung back on the pump.
    [[gasPump('nozzle_hung_up_01', 64, { durationMs: 960, fadeOutMs: 250, pitch: [-0.4, 0.4] })]],
    // Knocked into its cradle twice before it sits.
    [[gasPump('nozzle_hung_up_02', 690, { durationMs: 1350, fadeInMs: 2, fadeOutMs: 250, highpassHz: 100, pitch: [-0.4, 0.4] })]],
    // Dropped in with one clack.
    [[gasPump('nozzle_hung_up_02', 2400, { durationMs: 460, fadeInMs: 2, fadeOutMs: 160, highpassHz: 100, pitch: [-0.4, 0.4] })], [gasPump('nozzle_lifted_out_01', 455, { gainDb: [-6, -4], durationMs: 300, fadeInMs: 1, fadeOutMs: 200 })]],
  ] },
  'refuel-pump': { loopMs: 8000, designs: [
    // Petrol running into the tank, heard at the filler neck.
    [run(gasPump, 'petrol_flows_01', [[300, -0.321], [1350, -0.337]], 8000)],
    // The pump itself, working beside the car.
    [run(gasPump, 'filling_station_pump_runs_01', [[2850, 0.334], [300, -0.211]], 8000, { highpassHz: 90 })],
    // A lonely station at night: a rounder hum and the ticking meter.
    [run(gasPump, 'night_station_pump_runs_01', [[1350, -0.199], [300, 0.041]], 8000, { highpassHz: 300 })],
  ] },
  'tire-deflate': { designs: [
    // Stabbed: the tread pops and the air bursts out, then dies away.
    [
      [tireAir('tire_stabbed_01', 6, { durationMs: 1680, fadeOutMs: 700, pitch: [-0.5, 0.5] })],
      [tireAir('bike_valve_released_01', 300, { atMs: 500, durationMs: 2300, fadeInMs: 500, fadeOutMs: 1700, gainDb: [-10, -8], pitch: [-1, 0] })],
    ],
    // The valve is pressed and the air rushes out, slower and slower.
    [
      [tireAir('bike_valve_released_01', 10, { durationMs: 3600, fadeInMs: 8, fadeOutMs: 1900, gainDb: 4, pitch: [-0.5, 0.5] })],
      [tireAir('inner_tube_let_out_02', 8, { durationMs: 700, fadeInMs: 1, fadeOutMs: 600, lowpassHz: 12000, gainDb: [-6, -4], pitch: [-1, 0] })],
    ],
    // Two short presses on the valve of an inner tube.
    [
      [tireAir('inner_tube_let_out_02', 8, { durationMs: 430, fadeInMs: 2, fadeOutMs: 60, lowpassHz: 13000, pitch: [-0.8, 0.2] })],
      [tireAir('inner_tube_let_out_03', 8, { atMs: [560, 640], durationMs: 720, fadeInMs: 2, fadeOutMs: 80, lowpassHz: 13000, gainDb: [-2, 0], pitch: [-0.8, 0.2] })],
    ],
    // Let down in one short push.
    [[tireAir('bike_tire_let_down_01', 14, { durationMs: 1600, fadeInMs: 2, fadeOutMs: 180, pitch: [-0.5, 0.5] }), tireAir('bike_tire_let_down_02', 10, { durationMs: 1560, fadeInMs: 2, fadeOutMs: 180, pitch: [-0.5, 0.5] })]],
  ] },
  'tire-inflate': { designs: [
    // The air hose of a petrol station: a hiss as the chuck goes on, then the compressor chugs.
    [[tirePump('gas_station_compressor_01', 250, { durationMs: 3300, fadeInMs: 6, fadeOutMs: 500 })]],
    // A hand pump, stroke after stroke.
    [
      [tirePump('hand_pump_strokes_01', 1080, { durationMs: 2500, fadeInMs: 4, fadeOutMs: 120, highpassHz: 90, lowpassHz: 14000, pitch: [-0.5, 0.5] }), tirePump('hand_pump_strokes_01', 2960, { durationMs: 2500, fadeInMs: 4, fadeOutMs: 120, highpassHz: 90, lowpassHz: 14000, pitch: [-0.5, 0.5] })],
      [tirePump('bike_pump_stroke_01', 0, { durationMs: 900, fadeInMs: 30, fadeOutMs: 300, gainDb: [-14, -11] }), tirePump('bike_pump_stroke_03', 0, { durationMs: 900, fadeInMs: 30, fadeOutMs: 300, gainDb: [-14, -11] })],
    ],
    // A workshop air line fills the tyre in two pushes.
    [
      [tireAir('air_line_burst_02', 4, { durationMs: 700, fadeOutMs: 200, lowpassHz: 14000, pitch: [-0.5, 0.5] })],
      [tireAir('air_line_long_01', 4, { atMs: [620, 720], durationMs: 1900, fadeInMs: 1, fadeOutMs: 700, lowpassHz: 14000, pitch: [-0.5, 0.5] })],
    ],
    // A floor pump worked fast.
    [
      [tirePump('bike_pump_fast_02', 0, { durationMs: 2650, fadeInMs: 10, fadeOutMs: 180, lowpassHz: 13000, pitch: [-0.5, 0.5] }), tirePump('bike_pump_fast_02', 1230, { durationMs: 2650, fadeInMs: 10, fadeOutMs: 180, lowpassHz: 13000, pitch: [-0.5, 0.5] })],
    ],
  ] },
  'glovebox-open': { designs: [
    // An old Mustang: the button snaps, the lid falls onto its stop.
    [
      [glove('mustang_glovebox_opens_01', 14, { durationMs: 760, fadeOutMs: 260, pitch: [-0.6, 0.6] })],
      [glove('latch_open_lid_drops_01', 40, { durationMs: 120, fadeOutMs: 70, highpassHz: 300, gainDb: [-12, -9], pitch: [-1, 1] })],
    ],
    // The handle is pulled, the damped lid creaks down and knocks at the bottom.
    [
      [glove('car_glovebox_opens_03', 78, { durationMs: 1300, fadeInMs: 1, fadeOutMs: 250, highpassHz: 60, pitch: [-0.5, 0.5] })],
    ],
    // A plastic glovebox: a squeezed latch, then the lid swings down and lands.
    [
      [glove('latch_open_lid_drops_01', 38, { durationMs: 830, fadeOutMs: 200, pitch: [-0.6, 0.6] })],
      [glove('mustang_glovebox_opens_01', 14, { durationMs: 70, fadeOutMs: 45, highpassHz: 900, gainDb: [-14, -11], pitch: [1, 3] })],
    ],
    // A family car: the catch lets go and the lid drops open.
    [
      [glove('car_glovebox_opens_01', 415, { durationMs: 850, fadeOutMs: 250, highpassHz: 60, gainDb: 3, pitch: [-0.4, 0.4] })],
      [glove('plastic_glovebox_opens_01', 180, { atMs: [10, 12], durationMs: 90, fadeOutMs: 60, highpassHz: 300, gainDb: [-7, -4], pitch: [-0.6, 0.6] })],
    ],
  ] },
  'van-door-slide': { designs: [
    // The side door of a delivery truck rolls along its rail and slams.
    [
      [vanDoor('truck_sliding_door_shuts_01', 130, { durationMs: 1600, fadeInMs: 4, fadeOutMs: 260, highpassHz: 70, pitch: [-0.5, 0.5] }), vanDoor('truck_sliding_door_shuts_02', 75, { durationMs: 1290, fadeInMs: 4, fadeOutMs: 260, highpassHz: 70, pitch: [-0.5, 0.5] }), vanDoor('truck_sliding_door_shuts_03', 190, { durationMs: 1360, fadeInMs: 4, fadeOutMs: 260, highpassHz: 70, pitch: [-0.5, 0.5] })],
    ],
    // A mail van's door: lighter rollers, a sharp bang at the end.
    [takes(truckDoor, 'mail_truck_door_slides_shut', [[3, 155], [5, 240], [7, 90], [2, 380]], { durationMs: 1690, fadeInMs: 6, fadeOutMs: 260, pitch: [-0.4, 0.4] })],
    // A minivan's electric door glides shut and pulls itself into the latch.
    [[vanDoor('minivan_door_slides_shut_01', 300, { durationMs: 2600, fadeInMs: 20, fadeOutMs: 250, highpassHz: 60, pitch: [-0.3, 0.3] })]],
    // Shut slowly, with a long rumble.
    [takes(truckDoor, 'mail_truck_door_slides_shut', [[8, 60]], { durationMs: 2560, fadeInMs: 6, fadeOutMs: 300, pitch: [-0.4, 0.4] })],
  ] },
  'bus-door-open': { designs: [
    // Folding doors swing open and knock against the stops.
    [[busDoor('bus_door_folds_open_01', 12, { durationMs: 1980, fadeInMs: 4, fadeOutMs: 180, pitch: [-0.4, 0.4] })]],
    // One long breath of air pushes the leaves open, then they knock home.
    [
      [busDoor('bus_door_mechanical_opens_01', 325, { durationMs: 1370, fadeInMs: 2, fadeOutMs: 40, lowpassHz: 13000, pitch: [-0.4, 0.4] })],
      [busDoor('bus_door_folds_open_01', 1480, { atMs: [1290, 1330], durationMs: 520, fadeInMs: 4, fadeOutMs: 200, gainDb: [-3, -1], pitch: [-0.4, 0.4] })],
    ],
    // A puff of air and the doors fold back.
    [[busDoor('bus_door_air_opens_01', 20, { durationMs: 1600, fadeInMs: 8, fadeOutMs: 300, highpassHz: 120, pitch: [-0.4, 0.4] })]],
  ] },
  'bus-door-close': { designs: [
    // The air is let off, the leaves unfold and slam shut.
    [
      [busDoor('bus_door_air_hiss_01', 40, { durationMs: 1000, fadeInMs: 4, fadeOutMs: 260, gainDb: -7 })],
      [busDoor('bus_door_folds_shut_01', 560, { atMs: [760, 800], durationMs: 2050, fadeInMs: 60, fadeOutMs: 260, highpassHz: 130 })],
    ],
    // An old city bus: a long rush of air and the leaves clap together.
    [[busMore('bus_doors_hiss_01', 850, { durationMs: 2250, fadeInMs: 3, fadeOutMs: 350, highpassHz: 90, pitch: [-0.4, 0.4] })], [busDoor('bus_door_folds_shut_01', 1920, { atMs: 1880, durationMs: 420, fadeOutMs: 260, gainDb: [-9, -7], highpassHz: 80 })]],
    // The same doors further back: air, a thump and a rattle.
    [[busMore('bus_doors_hiss_02', 90, { durationMs: 2500, fadeInMs: 3, fadeOutMs: 500, highpassHz: 90, pitch: [-0.4, 0.4] }), busMore('bus_doors_hiss_03', 170, { durationMs: 2400, fadeInMs: 3, fadeOutMs: 500, highpassHz: 90, pitch: [-0.4, 0.4] })]],
  ] },
  'bus-idle': { loopMs: 8000, designs: [
    // A bus with its engine cover rattling, close to the exhaust.
    [run(bus, 'bus_starts_idles_stops_01', [[900, -0.327], [300, -0.327]], 8000)],
    // A school bus waiting at the kerb, its diesel knocking. The second layer is the same moment without its lows, so the ticking comes through.
    [run(bus, 'school_bus_idles_01', [[300, 0.174]], 8000, { highpassHz: 125 }), run(bus, 'school_bus_idles_01', [[300, 0.174]], 8000, { highpassHz: 900, gainDb: -6 })],
    // A city bus standing at the stop.
    [run(bus, 'bus_standing_01', [[160, -0.231]], 8000)],
  ] },
  'garbage-truck': { designs: tuned([
    // The lift whines, the bin bangs against the truck and is shaken empty.
    [[garbage('garbage_truck_loads_bin_01', 300, { durationMs: 5400, fadeInMs: 60, fadeOutMs: 700, highpassHz: 110 })]],
    // A steel dumpster is knocked empty over the hopper, again and again.
    [[garbage('dumpster_slammed_empty_01', 300, { durationMs: 4300, fadeInMs: 60, fadeOutMs: 900 }), garbage('dumpster_lifted_banged_01', 200, { durationMs: 4600, fadeInMs: 60, fadeOutMs: 900 })]],
    // Rubbish crashes into the hopper over the running engine.
    [[garbage('garbage_truck_eats_rubbish_01', 120, { durationMs: 4600, fadeInMs: 60, fadeOutMs: 800 })]],
  ]) },
  excavator: { loopMs: 8000, designs: [
    // On a building site: the diesel holds its revs while the arm swings.
    [run(digger, 'excavator_works_on_site_01', [[1200, 0.333], [1750, 0.303], [300, 0.216]], 8000, { highpassHz: 210 })],
    // Digging in sand: stones rattle off the bucket. The second layer is the same moment without its highs, so the engine isn't lost under them.
    [run(digger, 'excavator_digs_sand_01', [[300, 0.291]], 8000, { highpassHz: 400 }), run(digger, 'excavator_digs_sand_01', [[300, 0.291]], 8000, { highpassHz: 130, lowpassHz: 900, gainDb: -5 })],
    // The same machine as the first, later and working harder.
    [run(digger, 'excavator_works_on_site_02', [[360, -0.286], [2760, 0.274]], 8000, { highpassHz: 210 })],
  ] },
  'excavator-bucket': { designs: [
    // The bucket is shaken empty, steel clapping on steel.
    [[digger('excavator_bucket_shaken_01', 540, { durationMs: 1950, fadeInMs: 4, fadeOutMs: 400, pitch: [-0.5, 0.5] })]],
    // A digger rattles its bucket on the arm.
    [[digger('excavator_bucket_rattled_01', 940, { durationMs: 2300, fadeInMs: 8, fadeOutMs: 500, pitch: [-0.5, 0.5] }), digger('excavator_bucket_rattled_01', 130, { durationMs: 2300, fadeInMs: 8, fadeOutMs: 500, pitch: [-0.5, 0.5] })]],
    // It drops on the ground and scrapes over stones.
    [[digger('excavator_bucket_scrapes_01', 62, { durationMs: 2700, fadeInMs: 6, fadeOutMs: 600, pitch: [-0.5, 0.5] })]],
  ] },
  forklift: { loopMs: 8000, designs: [
    // A forklift rolling over concrete, forks rattling.
    [run(forklift, 'forklift_drives_concrete_01', [[300, -0.17]], 8000, { lowpassHz: 12000 })],
    // A large one driven past at speed, below and above the whine of its motor (662 Hz).
    [run(forklift, 'large_forklift_rides_01', [[901, -0.34]], 8000, { lowpassHz: 420 }), run(forklift, 'large_forklift_rides_01', [[901, -0.34]], 8000, { highpassHz: 1000 })],
    [run(forklift, 'forklift_drives_concrete_02', [[300, 0.128]], 8000, { lowpassHz: 12000 })],
  ] },
  'concrete-mixer': { loopMs: 7500, designs: [
    // A small mixer turning empty, the drum grinding on its rollers.
    [run(mixer, 'small_mixer_grinds_01', [[300, 0.044], [950, -0.023]], 7500, { highpassHz: 60 })],
    // Gravel and cement tumble round over the grind of the drum. The gravel keeps only its highs: the gears of that mixer whistle at 1150 Hz.
    [run(mixer, 'cement_mixer_turning_01', [[300, 0.001]], 7500, { highpassHz: 2800 }), run(mixer, 'small_mixer_grinds_01', [[950, -0.023]], 7500, { highpassHz: 60, lowpassHz: 1500, gainDb: -3 })],
    // An old drum mixer; again without the note of its motor (450 Hz).
    [run(mixer, 'mixer_drum_turns_01', [[301, 0.153]], 7500, { lowpassHz: 290 }), run(mixer, 'mixer_drum_turns_01', [[301, 0.153]], 7500, { highpassHz: 720 })],
  ] },
  'pile-driver': { designs: [
    // The ram drops on a steel pile and the whole site rings.
    [takes(piles, 'nyc_pile_driver_blow', [[1, 0], [2, 0], [4, 0], [6, 0], [9, 0]], { durationMs: 980, fadeOutMs: 420, pitch: [-0.5, 0.5] }), [piles('ottawa_pile_driver_blast_01', 66, { atMs: [11, 14], durationMs: 700, fadeOutMs: 400, gainDb: [-11, -8] })]],
    // A dock post driven into the harbour bed: steel on steel, shaking water loose.
    [
      takes(piles, 'dock_pile_blow', [[1, 4], [2, 4], [3, 4], [4, 4], [7, 4]], { durationMs: 1080, fadeInMs: 1, fadeOutMs: 700, highpassHz: 60, gainDb: [-5, -4], pitch: [-0.5, 0.5] }),
      [strike('steel_on_steel_01', 6), strike('steel_on_steel_05', 6), strike('steel_on_steel_02', 6)],
      [piles('ottawa_pile_driver_blast_01', 66, { atMs: [0, 2], durationMs: 500, fadeOutMs: 350, gainDb: [-7, -5] })],
    ],
    // One heavy diesel blast from further off.
    [[piles('ottawa_pile_driver_blast_01', 66, { durationMs: 840, fadeInMs: 1, fadeOutMs: 350, pitch: [-0.5, 0.5] })], takes(piles, 'nyc_pile_driver_blow', [[3, 0], [7, 0], [8, 0]], { durationMs: 400, fadeOutMs: 300, highpassHz: 700, gainDb: [-9, -6] })],
  ] },
  'crane-winch': { designs: tuned([
    // A ship's crane: the switch clacks, the motor hauls, the brake snaps in. Two layers of the same moment, below and above the whine of its motor (984 Hz).
    [
      [winch('ship_crane_runs_01', 6, { durationMs: 3380, fadeInMs: 1, fadeOutMs: 200, highpassHz: 60, lowpassHz: 480 })],
      [winch('ship_crane_runs_01', 6, { durationMs: 3380, fadeInMs: 1, fadeOutMs: 200, highpassHz: 1900 })],
    ],
    // An electric hoist starts, lifts and stops with a clank.
    onOff(winch('electric_hoist_starts_01', 330, { durationMs: 2200 }), winch('electric_hoist_run_and_stop_01', 300, { durationMs: 3200, fadeOutMs: 700, gainDb: 1.5 })),
    // A harbour crane takes up the weight of a yacht, groans and eases off.
    [[winch('harbour_crane_lifts_01', 250, { durationMs: 5000, fadeInMs: 150, fadeOutMs: 900, highpassHz: 70 })]],
    // An industrial crane: a rush of air, then its motor takes the load.
    [[winch('industrial_crane_moves_01', 60, { durationMs: 5400, fadeInMs: 20, fadeOutMs: 900 })]],
  ]) },
  'truck-roll-door-open': { designs: [
    // Pushed up in a delivery truck: slat after slat runs over the rollers, then it bumps at the top.
    [[rollDoor('truck_roll_door_goes_up_01', 430, { durationMs: 3650, fadeInMs: 30, fadeOutMs: 450, pitch: [-0.4, 0.4] })]],
    // Thrown up in one go.
    [
      [rollDoor('truck_roll_door_goes_up_02', 500, { durationMs: 2500, fadeInMs: 20, fadeOutMs: 500, pitch: [-0.4, 0.4] })],
    ],
    // The door of a trailer rolls up, slats rattling in their rails.
    [[rollDoor('truck_trailer_door_rolls_up_01', 300, { durationMs: 2700, fadeInMs: 8, fadeOutMs: 350, highpassHz: 60, pitch: [-0.4, 0.4] })]],
  ] },
  'truck-roll-door-close': { designs: [
    // The roll-up door at the back of a trailer rattles down its rails and hits the floor.
    [[rollDoor('truck_trailer_door_rolls_down_01', 325, { durationMs: 2500, fadeInMs: 15, fadeOutMs: 350, highpassHz: 60, pitch: [-0.4, 0.4] })]],
    // Pulled down with a long roar.
    [
      [rollDoor('truck_roll_door_comes_down_01', 1000, { durationMs: 2050, fadeInMs: 25, fadeOutMs: 500, pitch: [-0.4, 0.4] })],
    ],
    // A heavier door: slow at first, then it runs down and slams.
    [
      [rollDoor('truck_roll_door_comes_down_01', 420, { durationMs: 2500, fadeInMs: 40, fadeOutMs: 300, pitch: [-2.5, -1.5] })],
      [rollDoor('truck_trailer_door_rolls_down_01', 1500, { atMs: 1250, durationMs: 1300, fadeInMs: 250, fadeOutMs: 350, highpassHz: 60, gainDb: [-3, -1], pitch: [-1.5, -0.5] })],
    ],
  ] },
  'trailer-unlatch': { designs: [
    // The handle of a truck's cargo door is thrown over: a hard clack, the bar rings and swings free.
    [
      [trailer('truck_cargo_door_unlatched_03', 134, { durationMs: 1400, fadeOutMs: 250, pitch: [-0.5, 0.5] }), trailer('truck_cargo_door_unlatched_02', 28, { durationMs: 1300, fadeOutMs: 250, pitch: [-0.5, 0.5] })],
      [trailer('truck_latch_handled_04', 4, { atMs: [0, 2], durationMs: 230, fadeOutMs: 160, gainDb: [-10, -7], pitch: [-0.5, 0.5] })],
    ],
    // The locking bar of a semi trailer is lifted, rattled free and swung back.
    [[trailer('semi_trailer_latch_undone_01', 4, { durationMs: 1650, fadeOutMs: 250, pitch: [-0.5, 0.5] })]],
    // The latch of a delivery truck: worked loose, then two hard clanks.
    [[trailer('truck_latch_handled_01', 175, { durationMs: 1600, fadeInMs: 2, fadeOutMs: 400, pitch: [-0.5, 0.5] })]],
    // The catch is knocked open and drops against the door.
    [
      [trailer('truck_latch_handled_02', 68, { durationMs: 1600, fadeInMs: 2, fadeOutMs: 400, pitch: [-0.5, 0.5] })],
      [trailer('semi_trailer_latch_locked_01', 82, { atMs: [0, 2], durationMs: 420, fadeOutMs: 200, gainDb: [-8, -5], pitch: [-0.5, 0.5] })],
    ],
  ] },
  'go-kart': { loopMs: 8000, designs: [
    // Rental karts on a circuit: their engines hold their note, one after another goes by.
    [run(kart, 'kart_track_passes_04', [[410, 0.242], [1010, -0.348]], 8000)],
    // A kart ticking over in the pit lane while the others race behind it.
    [run(kart, 'kart_engine_idles_01', [[60, -0.2], [1000, 0.2]], 8000), run(kart, 'kart_track_passes_02', [[1650, 0.133]], 8000, { gainDb: -9 })],
    // Closer to the road: they rush by, one tyre slapping.
    [run(kart, 'kart_track_passes_02', [[1650, 0.133], [300, -0.106]], 8000)],
    // Later in the race, more karts further round the bend.
    [run(kart, 'kart_track_passes_04', [[7210, 0.36]], 8000)],
  ] },
  'quad-bike': { loopMs: 4900, designs: [
    // Blipping the throttle: it revs up, drops and pops.
    [run(quad, 'quad_revs_01', [[300, 0.149], [4100, -0.253], [4700, -0.266]], 4900)],
    // Held at half throttle, a rough even growl.
    [run(quad, 'quad_steady_revs_01', [[100, -1.1]], 4900, { highpassHz: 200 })],
    // From a slow idle up to full noise and back.
    [run(quad, 'quad_revs_from_idle_01', [[460, 0.227]], 4900)],
  ] },
  snowmobile: { designs: tuned([
    // Full throttle: it howls away over the snow.
    [[snowmobile('snowmobile_pulls_away_01', 250, { durationMs: 3950, fadeInMs: 40, fadeOutMs: 900, pitch: [-0.4, 0.4] })]],
    // Pull start, a rattling idle, then the throttle.
    [
      [snowmobile('snowmobile_starts_idles_01', 100, { durationMs: 2300, fadeInMs: 2, fadeOutMs: 200 })],
      [snowmobile('snowmobile_revs_and_leaves_01', 300, { atMs: 2100, durationMs: 3800, fadeInMs: 200, fadeOutMs: 1300, gainDb: -3 })],
    ],
    // It coughs, catches and rides off.
    [[snowmobile('snowmobile_starts_and_leaves_01', 20, { highpassHz: 240, durationMs: 5600, fadeInMs: 6, fadeOutMs: 1500, pitch: [-0.4, 0.4] })]],
  ]) },
  'bicycle-brake': { designs: [
    // Old rim brakes grab and squeal to a stop.
    [[brake('squealing_brakes_01', 40, { durationMs: 1850, fadeInMs: 3, fadeOutMs: 120, lowpassHz: 9000, pitch: [-0.5, 0.5] }), brake('squealing_brakes_02', 42, { durationMs: 1860, fadeInMs: 3, fadeOutMs: 160, lowpassHz: 9000, pitch: [-0.5, 0.5] })]],
    // The tyre scrubs over a forest path while the pads whine, and the bike comes to rest with a clack.
    [
      [brake('bike_stops_in_woods_01', 300, { durationMs: 1120, fadeInMs: 4, fadeOutMs: 60 })],
      [brake('squealing_brakes_02', 900, { atMs: [180, 240], durationMs: 860, fadeInMs: 120, fadeOutMs: 250, lowpassHz: 7000, gainDb: [-3, -1], pitch: [0.6, 1.4] })],
      [brake('bike_stops_in_woods_01', 1400, { atMs: 1100, durationMs: 640, fadeInMs: 15, fadeOutMs: 350, gainDb: -4 })],
    ],
    // The rear wheel locks and the tyre skids over concrete.
    [
      [brake('bike_skids_on_concrete_01', 30, { durationMs: 1110, fadeInMs: 3, fadeOutMs: 250, highpassHz: 60, pitch: [-0.6, 0.6] })],
      [brake('squealing_brakes_01', 60, { atMs: [10, 40], durationMs: 420, fadeInMs: 20, fadeOutMs: 250, lowpassHz: 8000, gainDb: [-13, -10], pitch: [-1, 1] })],
    ],
  ] },
  'bicycle-chain': { designs: [
    // Pedalled up to speed, then left to spin on.
    [[chain('pedalled_then_coasting_01', 300, { durationMs: 3300, fadeInMs: 15, fadeOutMs: 700, pitch: [-0.4, 0.4] })]],
    // Close to the chain: it whirrs over the sprockets, the feet stop, the hub clicks slower and slower.
    [[chain('chain_closeup_coasts_01', 1250, { durationMs: 3280, fadeInMs: 15, fadeOutMs: 200, highpassHz: 120, pitch: [-0.4, 0.4] })]],
    // Another bike on a stand, lighter and quicker.
    [[chain('chain_pedalled_coasts_01', 700, { durationMs: 3700, fadeInMs: 15, fadeOutMs: 700, highpassHz: 500, pitch: [-0.4, 0.4] }), chain('chain_pedalled_coasts_02', 300, { durationMs: 3400, fadeInMs: 15, fadeOutMs: 700, highpassHz: 500, pitch: [-0.4, 0.4] })]],
  ] },
  'shopping-cart-roll': { loopMs: 8000, designs: [
    // A steel cart pushed over rough ground, wheels chattering.
    [run(cart, 'grocery_cart_bumpy_01', [[7300, 0.255], [300, -0.345]], 8000)],
    // A plastic one on tarmac, rattling lightly.
    [run(cart, 'plastic_cart_rolls_01', [[300, -0.255]], 8000)],
  ] },
  escalator: { loopMs: 8000, designs: [
    // A Kone escalator: the steps click round over the hum of the drive.
    [run(stairs, 'kone_escalator_runs_01', [[1300, -0.146], [300, 0.349]], 8000)],
    // An old one in Paris that squeaks.
    [run(stairs, 'paris_escalator_squeaks_01', [[4450, 0.34], [300, -0.279], [2850, 0.315]], 8000)],
    // At a Dutch train station: a heavy, even clatter.
    [run(stairs, 'dutch_station_escalator_01', [[300, -0.116], [900, -0.118]], 8000, { highpassHz: 90 })],
  ] },
  treadmill: { loopMs: 8000, designs: [
    // Someone runs on it: quick footsteps over the whirr of the belt.
    [run(treadmill, 'gym_treadmill_running_01', [[2150, -0.002], [300, 0.359]], 8000)],
    // Another runner in a gym, going hard.
    [run(treadmill, 'runner_on_treadmill_01', [[1101, -0.182], [301, -0.139]], 8000)],
    // The empty belt turning, seen from beside it.
    [run(treadmill, 'belt_runs_01', [[300, -0.086], [5900, 0.211], [8100, 0.35]], 8000, { lowpassHz: 8000 })],
  ] },
  'car-wash': { loopMs: 8000, designs: [
    // Sitting in the car while the water jets drum on the roof.
    [run(wash, 'inside_car_wash_spray_01', [[110, 0.341], [3410, 0.341]], 8000)],
    // The rinse in another wash, water streaming down the windows.
    [run(wash, 'car_wash_rinse_01', [[260, 0.05], [960, 0.185]], 8000)],
    // Big brushes roll over the car.
    [run(wash, 'inside_car_wash_brushes_01', [[12600, 0.34], [300, -0.099], [11500, 0.315]], 8000)],
    // An automatic wash heard from further back: the brushes slap round once a second.
    [run(wash, 'automatic_wash_brushes_01', [[850, -0.054], [1650, 0.067], [300, -0.065]], 8000)],
  ] },
  'leaf-blower': { designs: tuned([
    // A garden blower is switched on, roars and winds down.
    onOff(blower('garden_blower_starts_01', 0, { durationMs: 2300 }), blower('garden_blower_stops_01', 1400, { durationMs: 3300, fadeOutMs: 900, gainDb: -1.2 }), 250),
    // From idle to full blast across the yard.
    [[blower('yard_blower_revs_up_01', 300, { durationMs: 5000, fadeInMs: 30, fadeOutMs: 1400, pitch: [-0.4, 0.4] })]],
    // A petrol blower: one pull, it catches, revs and is let go.
    onOff(blower('petrol_blower_pull_start_01', 300, { durationMs: 3000 }), blower('petrol_blower_stops_01', 301, { durationMs: 3300, fadeOutMs: 700, gainDb: 1.9 }), 250),
  ]) },
  'weed-trimmer': { designs: tuned([
    // Switched on in the front yard, swung through the grass, let go.
    onOff(trimmer('front_yard_trimmer_starts_01', 3, { durationMs: 2600 }), trimmer('front_yard_trimmer_stops_01', 300, { durationMs: 2950, fadeOutMs: 400, gainDb: -5 }), 250),
    // Long grass: the line chops stalks, then whirrs down.
    onOff(trimmer('lawn_strimmer_starts_01', 30, { durationMs: 2600 }), trimmer('lawn_strimmer_stops_01', 300, { durationMs: 2900, fadeOutMs: 900, gainDb: -9.5 }), 250),
    // Another one, revved in bursts.
    onOff(trimmer('electric_strimmer_works_01', 0, { durationMs: 2600, fadeInMs: 30 }), trimmer('electric_strimmer_stops_01', 300, { durationMs: 2950, fadeOutMs: 800, gainDb: -2 }), 250),
  ]) },
  sander: { designs: tuned([
    // An orbital sander: it spins up, works over a board and is switched off.
    onOff(sander('orbital_sander_starts_01', 3, { durationMs: 2300, highpassHz: 420 }), sander('orbital_sander_stops_01', 1000, { durationMs: 3400, fadeOutMs: 250, highpassHz: 420 })),
    // A belt sander: it grabs at once and growls over the board.
    onOff(sander('belt_sander_switched_on_01', 5, { durationMs: 2000 }), sander('belt_sander_switched_off_01', 300, { durationMs: 3300, fadeOutMs: 1700, gainDb: -2.7 })),
    // A small sheet sander buzzing back and forth over wood.
    onOff(sander('wood_sander_starts_01', 5, { durationMs: 2400, highpassHz: 430 }), sander('wood_sander_stops_01', 300, { durationMs: 3500, highpassHz: 430, fadeOutMs: 700, gainDb: 2.6 }), 250),
    // Another orbital sander in a workshop, with a long run-down.
    onOff(sander('sander_starts_01', 0, { durationMs: 2700 }), sander('sander_runs_down_01', 300, { durationMs: 3300, fadeOutMs: 1500, gainDb: -2.2 })),
  ]) },
  'reciprocating-saw': { designs: tuned([
    // The trigger is squeezed, the blade hammers back and forth, then it is let go.
    onOff(saw('hackzall_start_run_01', 5, { durationMs: 1800 }), saw('hackzall_stop_01', 1400, { durationMs: 1640, gainDb: -1.8 })),
    // Another saw, through a piece of wood: it digs in, labours and stops.
    [[saw('garden_saw_cuts_wood_02', 20, { durationMs: 2560, fadeInMs: 3, fadeOutMs: 160, pitch: [-0.4, 0.4] }), saw('garden_saw_cuts_wood_04', 60, { durationMs: 2700, fadeInMs: 3, fadeOutMs: 160, pitch: [-0.4, 0.4] })]],
    onOff(saw('hackzall_start_run_stop_02', 5, { durationMs: 1500 }), saw('hackzall_start_run_stop_02', 3000, { durationMs: 2440, gainDb: -0.3 })),
  ]) },
  'shop-vac': { designs: tuned([
    // A garage vacuum is switched on, howls and runs down.
    [
      [vac('garage_vac_on_and_off_01', 5, { durationMs: 4900, fadeInMs: 1, fadeOutMs: 1200, pitch: [-0.5, 0.5] })],
    ],
    // A bigger one with a click of the switch.
    onOff(vac('shop_vac_starts_01', 0, { durationMs: 2100, highpassHz: 560 }), vac('shop_vac_stops_01', 300, { durationMs: 2900, fadeOutMs: 1100, highpassHz: 560, gainDb: -0.5 })),
  ]) },
  'snow-shovel': { designs: [
    // The blade cuts into deep snow, lifts a load and tosses it aside.
    [takes(snow, 'snow_dug_and_tossed', [[2, 25], [4, 32], [7, 38], [3, 22]], { durationMs: 1550, fadeInMs: 2, fadeOutMs: 300, pitch: [-0.5, 0.5] })],
    // Pushed under a layer of powder, then thrown off.
    [
      takes(snow, 'snow_shovel_push', [[1, 30], [2, 22], [4, 25]], { durationMs: 760, fadeInMs: 3, fadeOutMs: 160, highpassHz: 80, pitch: [-0.5, 0.5] }),
      takes(snow, 'snow_thrown_off', [[1, 18], [2, 22]], { atMs: [600, 660], durationMs: 760, fadeInMs: 25, fadeOutMs: 250, highpassHz: 80, gainDb: [-2, 0], pitch: [-0.5, 0.5] }),
    ],
    // Slower: a long scrape, the load slides off the blade.
    [takes(snow, 'snow_dug_and_tossed', [[1, 36], [5, 24], [6, 44], [8, 45]], { durationMs: 1750, fadeInMs: 2, fadeOutMs: 300, gainDb: 2, pitch: [-0.5, 0.5] })],
  ] },
  rake: { designs: [
    // Two pulls through dry leaves.
    [
      takes(rake, 'leaf_rake_stroke', [[1, 0], [2, 3], [3, 40], [5, 25]], { durationMs: 500, fadeInMs: 4, fadeOutMs: 120, pitch: [-0.5, 0.5] }),
      takes(rake, 'leaf_rake_stroke', [[9, 3], [10, 15], [11, 40], [13, 10]], { atMs: [440, 500], durationMs: 680, fadeInMs: 25, fadeOutMs: 200, gainDb: [-2, 0], pitch: [-0.5, 0.5] }),
    ],
    // One slow pull: the tines comb through crisp leaves and drag the pile along.
    [
      takes(rake, 'dry_leaves_raked', [[1, 90], [5, 60], [7, 25], [8, 30]], { durationMs: 1220, fadeInMs: 8, fadeOutMs: 250, pitch: [-0.5, 0.5] }),
      takes(rake, 'dry_leaves_raked', [[2, 40], [4, 30], [6, 30], [9, 60]], { atMs: [10, 60], durationMs: 1130, fadeInMs: 40, fadeOutMs: 250, gainDb: [-2, 0], pitch: [-0.5, 0.5] }),
      takes(rake, 'leaf_rake_stroke', [[9, 3], [10, 15], [15, 20]], { atMs: [120, 200], durationMs: 620, fadeInMs: 120, fadeOutMs: 250, gainDb: [-7, -5], pitch: [-1, 0] }),
    ],
    // A wire rake through a deep pile, one long pull.
    [
      takes(rake, 'raking_leaves_stroke', [[1, 0], [4, 0], [6, 0], [7, 0]], { durationMs: 1120, fadeInMs: 10, fadeOutMs: 260, highpassHz: 90, pitch: [-0.5, 0.5] }),
      takes(rake, 'raking_leaves_stroke', [[2, 0], [3, 0], [10, 0], [12, 0]], { atMs: [90, 180], durationMs: 760, fadeInMs: 40, fadeOutMs: 250, highpassHz: 90, gainDb: [-2, 0], pitch: [-0.5, 0.5] }),
      takes(rake, 'leaf_rake_stroke', [[2, 3], [5, 25], [10, 15]], { atMs: [420, 520], durationMs: 540, fadeInMs: 90, fadeOutMs: 220, gainDb: [-6, -4], pitch: [-1, 0] }),
    ],
  ] },
  'pruning-shears': { designs: [
    // Garden pruners: the blades shut with a crisp snap.
    [
      takes(shears, 'pruners_snip', [[1, 3], [3, 3], [5, 237]], { durationMs: 330, fadeOutMs: 160, pitch: [-0.6, 0.6] }),
      takes(shears, 'garden_shears_snip', [[1, 125], [3, 99], [4, 74]], { durationMs: 160, fadeOutMs: 90, gainDb: [-9, -6], pitch: [-1, 1] }),
    ],
    // Through a green stem: the blades slide in, then the stem gives.
    [
      takes(shears, 'shears_cut_through_stem', [[1, 60], [2, 40], [3, 45]], { durationMs: 380, fadeInMs: 6, fadeOutMs: 180, pitch: [-0.3, 0.3] }),
      // the same snap from the pruners, for the body of the blades closing
      takes(shears, 'pruners_snip', [[1, 3], [3, 3]], { atMs: [79, 82], durationMs: 220, fadeOutMs: 150, gainDb: [-6, -4], pitch: [-1, 0.5] }),
    ],
    // One clean bite of small secateurs, a dry click.
    [
      takes(shears, 'pruning_shears_snap', [[1, 7], [2, 7], [4, 41], [5, 6], [6, 5], [7, 3], [8, 6]], { durationMs: 300, fadeOutMs: 160, pitch: [-0.6, 0.6] }),
      takes(shears, 'garden_shears_snip', [[1, 125], [3, 100], [4, 76]], { durationMs: 180, fadeOutMs: 110, gainDb: [-4, -2], pitch: [-1, 1] }),
    ],
    // Snip and open again: the spring clicks the handles apart.
    [
      takes(shears, 'garden_shears_snip', [[2, 58], [5, 60], [6, 25], [7, 35]], { durationMs: 340, fadeInMs: 2, fadeOutMs: 140, pitch: [-0.6, 0.6] }),
      takes(shears, 'pruners_snip', [[1, 3], [3, 3]], { atMs: [5, 7], durationMs: 200, fadeOutMs: 120, highpassHz: 700, gainDb: [-10, -7], pitch: [-1, 1] }),
    ],
  ] },
  'paint-roller': { designs: [
    // A wet roller on a long pole: up the wall and down again.
    [
      takes(roller, 'wet_roller_stroke', [[1, 0], [2, 0], [11, 350]], { durationMs: 1720, fadeInMs: 25, fadeOutMs: 160, pitch: [-0.6, 0.6] }),
      takes(roller, 'wet_roller_stroke', [[3, 0], [6, 0], [8, 0]], { atMs: 1590, durationMs: 1150, fadeInMs: 60, fadeOutMs: 160, gainDb: [-3, -1], pitch: [-0.6, 0.6] }),
    ],
    // A small dry roller close up: the sleeve crackles as it lifts off the paint.
    [
      takes(roller, 'roller_on_wall', [[1, 0], [2, 0], [6, 60], [7, 0]], { gainDb: -1, durationMs: 2300, fadeInMs: 20, fadeOutMs: 200, highpassHz: 60, pitch: [-0.6, 0.6] }),
      takes(roller, 'wet_roller_stroke', [[4, 0], [7, 0], [12, 0]], { durationMs: 1200, fadeInMs: 30, fadeOutMs: 200, gainDb: [-3, -1] }),
      takes(roller, 'wet_roller_stroke', [[3, 0], [6, 0], [8, 0]], { atMs: 1000, durationMs: 1200, fadeInMs: 120, fadeOutMs: 250, gainDb: [-4, -2] }),
    ],
    // Three quick strokes to fill a corner.
    [
      takes(roller, 'wet_roller_stroke', [[9, 0], [10, 0]], { durationMs: 800, fadeInMs: 20, fadeOutMs: 100, pitch: [-0.6, 0.6] }),
      takes(roller, 'wet_roller_stroke', [[4, 120], [8, 150]], { atMs: 700, durationMs: 850, fadeInMs: 60, fadeOutMs: 120, gainDb: [-2, 0], pitch: [-0.6, 0.6] }),
      takes(roller, 'wet_roller_stroke', [[5, 100], [7, 250]], { atMs: 1430, durationMs: 1000, fadeInMs: 60, fadeOutMs: 250, gainDb: [-3, -1], pitch: [-0.6, 0.6] }),
    ],
  ] },
  'hot-air-balloon-burner': { designs: [
    // A long blast of the burner under the balloon, then the flame shuts off.
    [
      [balloon('balloon_burner_burst_09', 25, { durationMs: 3450, fadeInMs: 4, fadeOutMs: 350, pitch: [-0.5, 0.5] })],
      [lib('gear-torch/gas_fire_lit_01', 0, { durationMs: 900, fadeInMs: 4, fadeOutMs: 500, highpassHz: 300, gainDb: [-14, -11] })],
    ],
    // Two short bursts, as the pilot holds the height.
    [
      [balloon('balloon_burner_double_01', 40, { durationMs: 2440, fadeInMs: 4, fadeOutMs: 200, pitch: [-0.5, 0.5] })],
      [balloon('balloon_burner_burst_08', 40, { atMs: [2380, 2420], durationMs: 1200, fadeInMs: 60, fadeOutMs: 400, gainDb: [-3, -1], pitch: [-0.5, 0.5] }), balloon('balloon_burner_burst_06', 25, { atMs: [2380, 2420], durationMs: 1250, fadeInMs: 60, fadeOutMs: 400, gainDb: [-3, -1], pitch: [-0.5, 0.5] })],
    ],
    // The quiet burner: softer and deeper, a low roar that swells.
    [
      [balloon('balloon_burner_burst_02', 40, { durationMs: 4300, fadeInMs: 4, fadeOutMs: 500, pitch: [-0.5, 0.5] })],
    ],
  ] },
  'rc-car': { designs: tuned([
    // It drives past: full throttle, then coasting.
    [[rcCar('toy_car_drives_01', 350, { durationMs: 4000, fadeInMs: 60, fadeOutMs: 500, highpassHz: 200, pan: -0.6, panTo: 0.6, pitch: [-0.4, 0.4] })]],
    // Short squirts of throttle, turning on the spot, then away.
    [
      [rcCar('toy_car_bursts_01', 0, { durationMs: 2380, fadeInMs: 5, fadeOutMs: 120, highpassHz: 200, pan: 0.2, panTo: -0.2 })],
      [rcCar('toy_car_bursts_02', 0, { atMs: [2250, 2400], durationMs: 1740, fadeInMs: 20, fadeOutMs: 300, highpassHz: 200, pan: -0.2, panTo: 0.7 })],
    ],
    // Another one held off the ground: the wheels spin free, then run down.
    [[rcCar('toy_motor_released_01', 10, { durationMs: 2500, fadeInMs: 25, fadeOutMs: 250, highpassHz: 200, pitch: [-0.5, 0.5] })]],
    // It comes round a bend and lets off.
    [[rcCar('toy_car_drives_02', 300, { durationMs: 4200, fadeInMs: 60, fadeOutMs: 400, highpassHz: 200, pan: 0.6, panTo: -0.6, pitch: [-0.4, 0.4] })]],
  ]) },
};
