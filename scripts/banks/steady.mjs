// Things that run steadily, as pure loops: no switching on or off, nothing else in them.
// The one-shots of the same names (hand-dryer, blender, phone-ring...) start and stop.
const from = pack => (id, startMs, options) => ({ source: `cc0/steady-${pack}/${id}.flac`, startMs, ...options });
const alarm_clock = from('alarm-clock');
const angle_grinder = from('angle-grinder');
const applause = from('applause');
const baby_cry = from('baby-cry');
const blender = from('blender');
const blowtorch = from('blowtorch');
const boo = from('boo');
const car_skid = from('car-skid');
const chainsaw = from('chainsaw');
const cheer = from('cheer');
const circular_saw = from('circular-saw');
const coffee_grinder = from('coffee-grinder');
const crane_winch = from('crane-winch');
const drag = from('drag');
const drum_roll = from('drum-roll');
const electric_arc = from('electric-arc');
const electric_mixer = from('electric-mixer');
const feedback = from('feedback');
const fishing_reel = from('fishing-reel');
const flamethrower = from('flamethrower');
const garbage_disposal = from('garbage-disposal');
const hacksaw = from('hacksaw');
const hand_dryer = from('hand-dryer');
const jigsaw = from('jigsaw');
const kettle_whistle = from('kettle-whistle');
const kitchen_timer = from('kitchen-timer');
const leaf_blower = from('leaf-blower');
const milk_frother = from('milk-frother');
const paper_shredder = from('paper-shredder');
const phone_ring = from('phone-ring');
const phone_vibrate = from('phone-vibrate');
const printer = from('printer');
const rattlesnake = from('rattlesnake');
const sander = from('sander');
const sandpaper = from('sandpaper');
const saw_wood = from('saw-wood');
const school_bell = from('school-bell');
const smoke_alarm = from('smoke-alarm');
const snowmobile = from('snowmobile');
const spray = from('spray');
const tape_rewind = from('tape-rewind');
const typewriter = from('typewriter');
const weed_trimmer = from('weed-trimmer');
const wind_up_toy = from('wind-up-toy');
const writing = from('writing');
const orchestra = (id, startMs, options) => ({ source: `cc0/music-drum-roll/${id}.flac`, startMs, ...options });

// A loop bed runs a second past the loop, where the render folds it back onto the start.
// Every [start, pitch] was measured so that level, colour and rhythm carry on over the seam.
const run = (load, id, spots, loopMs, options) => spots.map(([startMs, pitch]) => load(id, startMs, { pitch, durationMs: loopMs + Math.min(1000, loopMs / 4) + 20, fadeInMs: 20, fadeOutMs: 20, ...options }));
// Short pieces of one steady rub or spray joined end to end. Every piece can come from another moment.
const joined = (load, pieces, stepMs, options) => pieces.map((spots, i) => spots.map(([id, startMs]) => load(id, startMs, {
  atMs: i * stepMs, durationMs: stepMs + 300, pitch: [-0.4, 0.4], fadeInMs: i ? 300 : 20, fadeOutMs: 300, ...options,
})));

export default {
  'hand-dryer-loop': { loopMs: 7000, designs: [
    // A blade dryer in a washroom: a hard, hissing sheet of air.
    [
      run(hand_dryer, 'blade_dryer_b_01', [[1650, 0], [4150, 0], [2970, 0]], 7000),
      run(hand_dryer, 'washroom_dryer_01', [[7780, 0], [7230, 0]], 7000, { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
    // A push-button wall dryer with hands turning under the warm air.
    [
      run(hand_dryer, 'washroom_dryer_01', [[7780, 0], [7230, 0], [2980, 0]], 7000, { highpassHz: 90 }),
      run(hand_dryer, 'blade_dryer_b_01', [[1650, 0], [4150, 0]], 7000, { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
    // Another blade dryer, closer, with more motor in it.
    [
      run(hand_dryer, 'blade_dryer_a_01', [[0, 0]], 7000),
      run(hand_dryer, 'washroom_dryer_01', [[7780, 0], [7230, 0]], 7000, { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
  ] },
  'coffee-grinder-loop': { loopMs: 5000, designs: [
    // A small electric mill chewing through beans.
    [
      run(coffee_grinder, 'coffee_mill_01', [[2740, 0], [1630, 0], [4030, 0]], 5000),
    ],
    // The big flat-burr grinder of a coffee bar.
    [
      run(coffee_grinder, 'cafe_grinder_01', [[500, 0], [10, 0]], 5000),
    ],
    // A home burr grinder running steadily.
    [
      run(coffee_grinder, 'coffee_mill_02', [[10910, 0], [10310, 0], [9870, 0]], 5000),
    ],
  ] },
  'milk-frother-loop': { loopMs: 6000, designs: [
    // The steam wand of an espresso machine deep in a jug of milk.
    [
      run(milk_frother, 'steaming_milk_02', [[2170, 0], [1410, 0], [1010, 0]], 6000),
      run(milk_frother, 'steaming_milk_03', [[6880, 0], [2060, 0]], 6000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
    // A louder machine, the steam tearing at the milk.
    [
      run(milk_frother, 'steaming_milk_03', [[6880, 0], [2060, 0], [3900, 0]], 6000, { highpassHz: 180 }),
    ],
    // Milk screaming in a metal jug.
    [
      run(milk_frother, 'steaming_milk_01', [[1670, 0], [6140, 0], [6540, 0]], 6000),
      run(milk_frother, 'steaming_milk_03', [[6880, 0], [2060, 0]], 6000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
    // A little battery whisk.
    [
      run(milk_frother, 'hand_frother_01', [[1320, 0], [920, 0], [1720, 0]], 6000),
    ],
  ] },
  'leaf-blower-loop': { loopMs: 7000, designs: [
    // A petrol leaf blower at full throttle.
    [
      run(leaf_blower, 'leaf_blower_a_01', [[370, 0]], 7000),
      run(leaf_blower, 'leaf_blower_b_01', [[610, 0], [200, 0]], 7000, { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
    // An electric one, whining over the rush of air.
    [
      run(leaf_blower, 'leaf_blower_b_01', [[610, 0], [200, 0]], 7000),
    ],
    // Close to the nozzle: mostly wind.
    [
      run(leaf_blower, 'leaf_blower_c_01', [[750, 0], [0, 0]], 7000),
      run(leaf_blower, 'leaf_blower_b_01', [[610, 0], [200, 0]], 7000, { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
  ] },
  'weed-trimmer-loop': { loopMs: 7000, designs: [
    // An electric strimmer working along a concrete edge.
    [
      run(weed_trimmer, 'strimmer_on_edging_01', [[7070, 0], [10990, 0], [7890, 0]], 7000),
    ],
    // Through long grass, the line slapping the stalks.
    [
      run(weed_trimmer, 'strimmer_long_grass_01', [[470, 0], [1590, 0], [0, 0]], 7000),
    ],
    // A petrol strimmer revving in and out of the weeds.
    [
      run(weed_trimmer, 'petrol_strimmer_01', [[4210, 0], [10840, 0], [80, 0]], 7000),
    ],
    // A strimmer close by, the motor bogging down and picking up.
    [
      run(weed_trimmer, 'strimmer_garden_01', [[0, 0]], 7000),
    ],
  ] },
  'sander-loop': { loopMs: 8000, designs: [
    // A belt sander on a plank.
    [
      run(sander, 'belt_sander_01', [[1090, 0], [6490, 0], [4590, 0]], 8000),
    ],
    // A random orbit sander, lighter and buzzier.
    [
      run(sander, 'orbital_sander_01', [[600, 0], [20, 0]], 8000),
    ],
    // A heavy sheet sander, low and rough.
    [
      run(sander, 'sander_01', [[9620, 0], [5760, 0], [10840, 0]], 8000),
      run(sander, 'orbital_sander_01', [[600, 0], [20, 0]], 8000, { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
  ] },
  'paper-shredder-loop': { loopMs: 4000, designs: [
    // An office shredder pulling a sheet through.
    [
      run(paper_shredder, 'shredder_a_01', [[230, 0]], 4000),
    ],
    // A small home shredder biting into thick paper.
    [
      run(paper_shredder, 'shredder_check_01', [[20, 0]], 4000),
    ],
    // A slower, duller one with a stack in its teeth.
    [
      run(paper_shredder, 'shredder_feeding_01', [[0, 0], [400, 0], [800, 0]], 4000, { highpassHz: 70 }),
    ],
  ] },
  'crane-winch-loop': { loopMs: 6000, designs: [
    // A harbour crane turning, low and heavy.
    [
      run(crane_winch, 'harbour_crane_01', [[6780, 0], [8220, 0], [1470, 0]], 6000),
    ],
    // An electric chain hoist lifting a load.
    [
      run(crane_winch, 'electric_hoist_01', [[2080, 0], [1650, 0], [2710, 0]], 6000),
    ],
    // A hydraulic hoist, its pump whining.
    [
      run(crane_winch, 'hydraulic_hoist_01', [[180, 0]], 6000),
    ],
  ] },
  'garbage-disposal-loop': { loopMs: 4500, designs: [
    // A kitchen waste disposer grinding wet scraps.
    [
      run(garbage_disposal, 'disposal_wet_food_01', [[830, 0], [430, 0], [1230, 0]], 4500),
    ],
    // With water running into it, the scraps knocking about.
    [
      run(garbage_disposal, 'disposal_with_water_01', [[10630, 0], [11890, 0], [10030, 0]], 4500),
    ],
    // Close to the drain, a loud empty roar.
    [
      run(garbage_disposal, 'disposal_close_01', [[1990, 0], [3020, 0], [4290, 0]], 4500),
    ],
    // An older unit, thinner and faster.
    [
      run(garbage_disposal, 'disposal_running_01', [[200, 0]], 4500),
    ],
  ] },
  'snowmobile-loop': { loopMs: 4500, designs: [
    // Riding along: the two-stroke buzzing, the track clattering.
    [
      run(snowmobile, 'snowmobile_riding_01', [[2340, 0], [1940, 0], [2740, 0]], 4500),
    ],
    // Circling close by at half throttle.
    [
      run(snowmobile, 'snowmobile_circling_01', [[2910, 0], [2510, 0], [760, 0]], 4500),
    ],
    // A rough old machine, everything rattling.
    [
      run(snowmobile, 'snowmobile_running_01', [[0, 0]], 4500),
    ],
  ] },
  'tape-rewind-loop': { loopMs: 7000, designs: [
    // A video recorder winding a tape back.
    [
      run(tape_rewind, 'vhs_player_rewind_01', [[8770, 0], [8360, 0], [7830, 0]], 7000),
    ],
    // An older VCR, a higher whirr.
    [
      run(tape_rewind, 'vcr_rewind_01', [[2510, 0], [14260, 0], [1730, 0]], 7000),
    ],
    // The reels of a cassette deck spinning.
    [
      run(tape_rewind, 'tapedeck_rewind_01', [[7670, 0], [7180, 0], [6750, 0]], 7000),
    ],
  ] },
  'blender-loop': { loopMs: 7000, designs: [
    // A kitchen blender on a thick smoothie.
    [
      run(blender, 'smoothie_maker_01', [[5070, 0], [4580, 0], [4050, 0]], 7000),
    ],
    // Running at full speed on a worktop.
    [
      run(blender, 'blender_b_01', [[28420, 0], [25680, 0], [9360, 0]], 7000),
      run(blender, 'smoothie_maker_01', [[5070, 0], [4580, 0]], 7000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
    // A lower, heavier jug blender.
    [
      run(blender, 'blender_a_01', [[90, 0], [560, 0], [4370, 0]], 7000),
      run(blender, 'smoothie_maker_01', [[5070, 0], [4580, 0]], 7000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
  ] },
  'electric-mixer-loop': { loopMs: 4500, designs: [
    // An electric hand mixer whipping egg whites in a glass bowl.
    [
      run(electric_mixer, 'egg_beater_01', [[14560, 0], [16370, 0], [19540, 0]], 4500),
    ],
    // Eggs and sugar, a softer whirr.
    [
      run(electric_mixer, 'hand_mixer_a_01', [[5000, 0], [6130, 0], [5730, 0]], 4500),
    ],
    // A stand mixer turning dough.
    [
      run(electric_mixer, 'kitchen_mixer_01', [[270, 0]], 4500),
    ],
  ] },
  'circular-saw-loop': { loopMs: 5000, designs: [
    // A circular saw all the way down a plank.
    [
      run(circular_saw, 'circular_saw_2x6_01', [[4650, 0], [1010, 0], [3900, 0]], 5000),
    ],
    // A sharp blade in thin wood.
    [
      run(circular_saw, 'circular_saw_a_01', [[10, 0]], 5000),
    ],
    // A chop saw held in the cut.
    [
      run(circular_saw, 'chop_saw_01', [[2950, 0], [2380, 0], [1980, 0]], 5000),
    ],
  ] },
  'angle-grinder-loop': { loopMs: 7000, designs: [
    // A small grinder leaning into steel.
    [
      run(angle_grinder, 'grinder_on_metal_01', [[4210, 0], [3770, 0], [4610, 0]], 7000),
    ],
    // A big two-handed one, rough and deep.
    [
      run(angle_grinder, 'big_grinder_01', [[6980, 0], [11650, 0], [3650, 0]], 7000),
    ],
    // A nine-inch disc, a wide rasping hiss.
    [
      run(angle_grinder, 'nine_inch_grinder_01', [[460, 0], [0, 0], [870, 0]], 7000),
    ],
  ] },
  'chainsaw-cut-loop': { loopMs: 7000, designs: [
    // A chainsaw at full bite in a trunk.
    [
      run(chainsaw, 'chainsaw_cut_a_01', [[350, 0], [10730, 0], [1070, 0]], 7000),
    ],
    // Another saw, louder, working through branches.
    [
      run(chainsaw, 'chainsaw_cut_c_01', [[1860, 0], [3470, 0], [0, 0]], 7000),
    ],
    // A small saw, lower and rounder.
    [
      run(chainsaw, 'chainsaw_cut_b_01', [[9620, 0], [3560, 0], [8980, 0]], 7000),
      run(chainsaw, 'chainsaw_cut_a_01', [[350, 0], [10730, 0]], 7000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
  ] },
  'kettle-whistle-loop': { loopMs: 6000, designs: [
    // A stove kettle at full whistle, steam spitting around the note.
    [
      run(kettle_whistle, 'kettle_on_gas_01', [[5690, 0], [6230, 0], [4850, 0]], 6000),
    ],
    // A two-note whistle, steady.
    [
      run(kettle_whistle, 'kettle_steady_01', [[21860, 0], [20600, 0], [15670, 0]], 6000),
    ],
    // A thin, shrill one.
    [
      run(kettle_whistle, 'kettle_thin_01', [[60, 0], [11470, 0], [12170, 0]], 6000),
    ],
    // One hard, piercing note.
    [
      run(kettle_whistle, 'kettle_shrill_01', [[930, 0], [530, 0], [80, 0]], 6000),
    ],
  ] },
  'microphone-feedback-loop': { loopMs: 4000, designs: [
    // A microphone too close to the speaker: one piercing note.
    [
      run(feedback, 'feedback_whine_01', [[600, -0.02734]], 4000),
    ],
    // A hollow, droning howl.
    [
      run(feedback, 'feedback_low_01', [[2400, -0.04306]], 4000),
    ],
  ] },
  'alarm-clock-ring-loop': { loopMs: 6000, designs: [
    // A wind-up alarm clock, both bells hammering.
    [
      run(alarm_clock, 'alarm_clock_a_01', [[770, 0], [240, 0]], 6000),
    ],
    // A bigger clock, rounder bells.
    [
      run(alarm_clock, 'alarm_clock_b_01', [[1170, 0], [720, 0], [280, 0]], 6000),
    ],
    // A clear, bright one.
    [
      run(alarm_clock, 'alarm_clock_c_01', [[130, 0], [530, 0], [1680, 0]], 6000),
    ],
  ] },
  'school-bell-loop': { loopMs: 3100, designs: [
    // A corridor bell hammered by its motor.
    [
      run(school_bell, 'bell_a_01', [[50, 0]], 3100),
    ],
    // A brighter bell in a stairwell.
    [
      run(school_bell, 'bell_b_01', [[220, 0], [1020, 0], [620, 0]], 3100),
    ],
    // A newer school bell, one plain note.
    [
      run(school_bell, 'bell_c_01', [[0, 0], [1230, 0], [400, 0]], 3100),
    ],
  ] },
  'smoke-alarm-loop': { loopMs: 3960, designs: [
    // Three beeps and a rest, close to the ceiling.
    [
      [smoke_alarm('smoke_alarm_a_01', 160, { durationMs: 2900, fadeInMs: 2, fadeOutMs: 60, highpassHz: 1500 })],
      [smoke_alarm('smoke_alarm_a_01', 160, { atMs: 3960.083, durationMs: 2900, fadeInMs: 2, fadeOutMs: 60, highpassHz: 1500 })],
    ],
    // Another detector, heard from across the room.
    [
      [smoke_alarm('smoke_alarm_b_01', 0, { durationMs: 3300, fadeInMs: 2, fadeOutMs: 200, highpassHz: 1500 })],
      [smoke_alarm('smoke_alarm_b_01', 0, { atMs: 3960.083, durationMs: 3300, fadeInMs: 2, fadeOutMs: 200, highpassHz: 1500 })],
    ],
    // A cheap one that chirps without a pause.
    [
      run(smoke_alarm, 'smoke_alarm_fast_01', [[690, 0.24], [1190, 0.24]], 3960, { highpassHz: 1500 }),
    ],
  ] },
  'phone-ring-loop': { loopMs: 6000, designs: [
    // An old rotary phone: a long ring, then silence.
    [
      [270, 12270, 24270].map(startMs => phone_ring('rotary_ring_01', startMs, { durationMs: 4900, fadeInMs: 4, fadeOutMs: 900 })),
      [6270, 18270].map(startMs => phone_ring('rotary_ring_01', startMs, { atMs: 6000, durationMs: 4900, fadeInMs: 4, fadeOutMs: 900 })),
    ],
    // The metal bells of a desk phone.
    [
      [250, 11860, 23480].map(startMs => phone_ring('metal_bell_ring_01', startMs, { durationMs: 4300, fadeInMs: 4, fadeOutMs: 900 })),
      [6290, 17900].map(startMs => phone_ring('metal_bell_ring_01', startMs, { atMs: 6000, durationMs: 4300, fadeInMs: 4, fadeOutMs: 900 })),
    ],
    // A British phone: ring-ring, ring-ring.
    [
      [6100, 9100].map(startMs => phone_ring('double_ring_01', startMs, { durationMs: 2600, fadeInMs: 4, fadeOutMs: 500, highpassHz: 300 })),
      [3120, 12100].map(startMs => phone_ring('double_ring_01', startMs, { atMs: 3000, durationMs: 2600, fadeInMs: 4, fadeOutMs: 500, highpassHz: 300 })),
      [12100].map(startMs => phone_ring('double_ring_01', startMs, { atMs: 6000, durationMs: 2600, fadeInMs: 4, fadeOutMs: 500, highpassHz: 300 })),
    ],
    // A house phone down the hall.
    [
      [230, 12230].map(startMs => phone_ring('desk_phone_ring_01', startMs, { durationMs: 4400, fadeInMs: 4, fadeOutMs: 900 })),
      [6230, 18230].map(startMs => phone_ring('desk_phone_ring_01', startMs, { atMs: 6000, durationMs: 4400, fadeInMs: 4, fadeOutMs: 900 })),
    ],
  ] },
  'phone-vibrate-loop': { loopMs: 6000, designs: [
    // A phone on a wooden desk, two seconds on, one off.
    [
      [6080].map(startMs => phone_vibrate('vibrate_long_01', startMs, { durationMs: 2420, fadeInMs: 3, fadeOutMs: 120 })),
      [3080, 9090, 15090].map(startMs => phone_vibrate('vibrate_long_01', startMs, { atMs: 3000, durationMs: 2420, fadeInMs: 3, fadeOutMs: 120 })),
      [6080].map(startMs => phone_vibrate('vibrate_long_01', startMs, { atMs: 6001.17, durationMs: 2420, fadeInMs: 3, fadeOutMs: 120 })),
    ],
    // Short, even buzzes that shake the table.
    [
      [2100].map(startMs => phone_vibrate('vibrate_desk_01', startMs, { durationMs: 1500, fadeInMs: 3, fadeOutMs: 200 })),
      [4110, 8110].map(startMs => phone_vibrate('vibrate_desk_01', startMs, { atMs: 2000, durationMs: 1500, fadeInMs: 3, fadeOutMs: 200 })),
      [6110, 110].map(startMs => phone_vibrate('vibrate_desk_01', startMs, { atMs: 4000, durationMs: 1500, fadeInMs: 3, fadeOutMs: 200 })),
      [2100].map(startMs => phone_vibrate('vibrate_desk_01', startMs, { atMs: 6001.42, durationMs: 1500, fadeInMs: 3, fadeOutMs: 200 })),
    ],
    // An older phone: three quick rattles at a time.
    [
      [1980, 7970].map(startMs => phone_vibrate('vibrate_triple_01', startMs, { durationMs: 1150, fadeInMs: 2, fadeOutMs: 60 })),
      [3970, 9970].map(startMs => phone_vibrate('vibrate_triple_01', startMs, { atMs: 2000, durationMs: 1150, fadeInMs: 2, fadeOutMs: 60 })),
      [5970].map(startMs => phone_vibrate('vibrate_triple_01', startMs, { atMs: 4000, durationMs: 1150, fadeInMs: 2, fadeOutMs: 60 })),
      [3970].map(startMs => phone_vibrate('vibrate_triple_01', startMs, { atMs: 6000, durationMs: 1150, fadeInMs: 2, fadeOutMs: 60 })),
    ],
  ] },
  'flamethrower-loop': { loopMs: 5500, designs: [
    // A flamethrower held open: a deep, wide roar.
    [
      run(flamethrower, 'flamethrower_a_01', [[1030, 0], [490, 0], [90, 0]], 5500),
    ],
    // A road burner, hard gas flames with a hiss on top.
    [
      run(flamethrower, 'road_burner_01', [[1310, 0], [2360, 0], [660, 0]], 5500),
    ],
    // Heard from the side, low and heavy.
    [
      run(flamethrower, 'flamethrower_c_01', [[220, 0]], 5500),
      run(flamethrower, 'road_burner_01', [[1310, 0], [2360, 0]], 5500, { gainDb: [-13, -10], highpassHz: 900 }),
    ],
  ] },
  'blowtorch-loop': { loopMs: 6000, designs: [
    // A big gas torch, the flame fluttering and roaring.
    [
      run(blowtorch, 'weed_torch_01', [[2260, 0], [1850, 0], [5230, 0]], 6000),
    ],
    // The same kind of torch wide open, steadier.
    [
      run(blowtorch, 'weed_torch_02', [[3220, 0], [180, 0], [2460, 0]], 6000),
    ],
    // A softer, breathier flame.
    [
      run(blowtorch, 'torch_playing_01', [[90, 0], [490, 0], [890, 0]], 6000),
    ],
  ] },
  'car-skid-loop': { loopMs: 5000, designs: [
    // Tyres spinning on the spot, squealing and tearing.
    [
      run(car_skid, 'burning_tyres_b_01', [[1730, 0], [2130, 0], [1330, 0]], 5000),
    ],
    // A long, howling slide round a bend.
    [
      run(car_skid, 'tyre_squeal_01', [[370, 0]], 5000),
      run(car_skid, 'burning_tyres_a_01', [[1610, 0], [40, 0]], 5000, { gainDb: [-15, -12], highpassHz: 1800 }),
    ],
    // The burnout at its loudest.
    [
      run(car_skid, 'burning_tyres_a_01', [[1610, 0], [40, 0], [1200, 0]], 5000),
    ],
  ] },
  'drum-roll-loop': { loopMs: 3600, designs: [
    // A snare drum rolled evenly, on and on.
    [
      run(drum_roll, 'snare_roll_a_01', [[940, 0], [10, 0], [540, 0]], 3600),
    ],
    // A louder orchestra snare.
    [
      run(orchestra, 'snare_roll_loud_01', [[1200, 0], [1300, 0]], 3600),
    ],
    // A deep field drum with the snares off.
    [
      run(drum_roll, 'tom_roll_01', [[470, 0], [4750, 0], [870, 0]], 3600),
    ],
  ] },
  'applause-loop': { loopMs: 8500, designs: [
    // A full hall clapping.
    [
      run(applause, 'applause_a_01', [[13850, 0], [13400, 0], [11720, 0]], 8500),
    ],
    // An ovation, closer to the front rows.
    [
      run(applause, 'ovation_01', [[520, 0], [80, 0]], 8500),
    ],
    // A smaller room, single hands standing out.
    [
      run(applause, 'applause_c_01', [[270, 0]], 8500, { highpassHz: 160 }),
    ],
  ] },
  'crowd-cheer-loop': { loopMs: 8000, designs: [
    // A crowd screaming and cheering.
    [
      run(cheer, 'crowd_screaming_01', [[1660, 0], [3150, 0], [2060, 0]], 8000),
    ],
    // A small, excited group.
    [
      run(cheer, 'small_crowd_01', [[960, 0], [560, 0], [1360, 0]], 8000),
    ],
    // An arena on its feet.
    [
      run(cheer, 'arena_cheer_01', [[2450, 0], [2050, 0], [1650, 0]], 8000),
    ],
  ] },
  'crowd-boo-loop': { loopMs: 8000, designs: [
    // A theatre crowd booing the villain.
    [
      run(boo, 'crowd_booing_01', [[7350, 0], [6950, 0], [8710, 0]], 8000),
    ],
    // A stadium booing the referee.
    [
      run(boo, 'sport_booing_01', [[460, 0], [40, 0]], 8000),
    ],
    // An angry mob, close.
    [
      run(boo, 'angry_mob_01', [[7360, 0], [4610, 0], [8710, 0]], 8000),
    ],
    // A huge crowd far off.
    [
      run(boo, 'large_crowd_01', [[2590, 0], [3880, 0], [4300, 0]], 8000),
    ],
  ] },
  'baby-cry-loop': { loopMs: 12000, designs: [
    // A newborn crying without a break.
    [
      run(baby_cry, 'newborn_crying_01', [[2570, 0.44], [12100, -0.48], [7200, 0.24]], 12000),
    ],
    // An older baby wailing, breath after breath.
    [
      run(baby_cry, 'baby_wailing_01', [[4400, 0.04], [10390, 0.16], [5160, 0.12]], 12000),
    ],
  ] },
  'rattlesnake-loop': { loopMs: 6000, designs: [
    // A rattlesnake that will not back down.
    [
      run(rattlesnake, 'rattlesnake_01', [[22860, 0], [10360, 0], [9730, 0]], 6000),
    ],
    // A drier, thinner rattle, close to the ground.
    [
      [rattlesnake('dry_rattle_01', 0, { durationMs: 2040, fadeInMs: 10, fadeOutMs: 120 })],
      [rattlesnake('dry_rattle_01', 100, { atMs: 1920, durationMs: 1900, fadeInMs: 120, fadeOutMs: 120, pitch: 0.3 })],
      [rattlesnake('dry_rattle_01', 0, { atMs: 3700, durationMs: 2040, fadeInMs: 120, fadeOutMs: 120, pitch: -0.3 })],
      [rattlesnake('dry_rattle_01', 60, { atMs: 5600, durationMs: 1400, fadeInMs: 120, fadeOutMs: 20 })],
    ],
  ] },
  'saw-wood-loop': { loopMs: 5000, designs: [
    // A hand saw going through a plank, stroke after stroke.
    [
      run(saw_wood, 'hand_saw_a_01', [[0, 0]], 5000),
    ],
    // The same saw, faster.
    [
      run(saw_wood, 'hand_saw_a_02', [[40, -0.08]], 5000),
    ],
    // A bigger saw in thick wood.
    [
      run(saw_wood, 'hand_saw_b_01', [[10, -0.04], [410, -0.08]], 5000, { highpassHz: 110 }),
    ],
  ] },
  'hacksaw-loop': { loopMs: 5000, designs: [
    // A hacksaw on a steel bar.
    [
      run(hacksaw, 'hacksaw_01', [[1550, -0.24], [790, -0.16]], 5000),
    ],
    // A little junior hacksaw, quick and light.
    [
      run(hacksaw, 'junior_hacksaw_01', [[8840, 0.08], [13910, 0.08], [10750, 0]], 5000, { highpassHz: 200 }),
    ],
  ] },
  'sandpaper-loop': { loopMs: 3500, designs: [
    // Coarse sandpaper rubbed along a plank.
    [
      run(sandpaper, 'sanding_a_01', [[190, 0.24], [910, 0.16]], 3500),
    ],
    // Finer paper, softer strokes.
    [
      run(sandpaper, 'sanding_a_02', [[1290, 0.12], [1810, 0.04]], 3500),
    ],
    // A sanding block, short and quick.
    [
      run(sandpaper, 'sanding_block_01', [[20, -0.6]], 3500),
    ],
  ] },
  'printer-loop': { loopMs: 3600, designs: [
    // A home printer, the head going to and fro.
    [
      run(printer, 'inkjet_b_01', [[1170, -0.6], [740, -0.6]], 3600),
    ],
    // Another inkjet, sharper strokes.
    [
      run(printer, 'inkjet_c_01', [[120, 0.28]], 3600, { highpassHz: 70 }),
    ],
    // A laser printer running at full speed.
    [
      run(printer, 'laser_printer_01', [[970, 0], [540, 0], [140, 0]], 3600),
    ],
  ] },
  'fishing-reel-loop': { loopMs: 3900, designs: [
    // A spinning reel wound in, ticking fast.
    [
      run(fishing_reel, 'rod_reel_01', [[880, -0.2], [480, -0.2], [20, -0.48]], 3900),
    ],
    // A fly reel running out.
    [
      run(fishing_reel, 'fly_reel_02', [[2390, 0], [1990, 0], [0, 0]], 3900, { highpassHz: 160 }),
    ],
    // A small, bright one.
    [
      run(fishing_reel, 'fly_reel_01', [[0, -0.6]], 3900),
    ],
  ] },
  'writing-loop': { loopMs: 6000, designs: [
    // A pencil writing line after line.
    [
      run(writing, 'pencil_writing_01', [[10170, 0], [10920, 0], [2380, 0]], 6000, { highpassHz: 900 }),
    ],
    // A ballpoint on a pad, tapping between words.
    [
      run(writing, 'pen_writing_01', [[290, 0], [700, 0]], 6000, { highpassHz: 220 }),
    ],
  ] },
  'wind-up-toy-loop': { loopMs: 4900, designs: [
    // A wind-up toy whirring along on its spring.
    [
      run(wind_up_toy, 'toy_a_01', [[660, 0], [2200, 0.48], [260, -0.04]], 4900),
    ],
    // A tin one, louder, wobbling as it goes.
    [
      run(wind_up_toy, 'toy_c_01', [[30, 0.04], [470, 0.08], [4800, -0.6]], 4900),
    ],
    // A small plastic walker, clattering.
    [
      run(wind_up_toy, 'toy_b_01', [[0, 0]], 4900),
    ],
    // A thin, high whirr.
    [
      run(wind_up_toy, 'toy_d_01', [[1800, 0], [1400, 0], [220, 0]], 4900),
    ],
  ] },
  'kitchen-timer-ticking': { loopMs: 5000, designs: [
    // An egg timer ticking on the worktop.
    [
      run(kitchen_timer, 'egg_timer_01', [[340, -0.12]], 5000),
    ],
    // Another timer, faster.
    [
      run(kitchen_timer, 'timer_ticking_01', [[2910, -0.16], [110, -0.16], [2230, -0.16]], 5000),
    ],
    // A cheap one that ticks very fast.
    [
      run(kitchen_timer, 'timer_metal_01', [[7810, -0.56], [6800, -0.56], [2640, -0.56]], 5000),
    ],
  ] },
  'typewriter-typing': { loopMs: 6000, designs: [
    // Someone typing fast on an old typewriter.
    [
      run(typewriter, 'typing_fast_01', [[7040, 0], [5040, 0], [6520, 0]], 6000),
    ],
    // A heavier machine, in bursts.
    [
      run(typewriter, 'typing_machine_01', [[0, 0]], 6000, { highpassHz: 110 }),
    ],
  ] },
  'electric-arc-loop': { loopMs: 8000, designs: [
    // A Tesla coil: a dense, bright crackle.
    [
      run(electric_arc, 'tesla_coil_01', [[18020, 0], [19050, 0], [16810, 0]], 8000),
    ],
    // High voltage jumping a gap, with the hum of the transformer.
    [
      run(electric_arc, 'high_voltage_01', [[11990, 0], [5260, 0], [1890, 0]], 8000),
    ],
    // A discharge crawling over glass, flaring up and dying down.
    [
      run(electric_arc, 'sliding_discharge_01', [[2310, 0], [2990, 0], [0, 0]], 8000),
    ],
  ] },
  'jigsaw-loop': { loopMs: 4500, designs: [
    // A jigsaw following a line.
    [
      run(jigsaw, 'jigsaw_01', [[900, 0], [1300, 0], [1710, 0]], 4500),
    ],
  ] },
  'spray-can-loop': { loopMs: 4000, designs: [
    // Paint going on in one long pass.
    [
      ...joined(spray, [[['aerosol_01', 0], ['aerosol_01', 199]], [['aerosol_01', 399], ['aerosol_01', 59]], [['aerosol_01', 259], ['aerosol_01', 458]]], 1900),
    ],
    // A softer can, more air in it.
    [
      ...joined(spray, [[['hairspray_01', 0], ['hairspray_01', 384]], [['hairspray_01', 769], ['hairspray_01', 114]]], 2400),
    ],
    // Swinging to and fro across the wall.
    [
      run(spray, 'spray_painting_01', [[1920, 0], [410, 0], [910, 0]], 4000, { highpassHz: 700 }),
    ],
  ] },
  'stone-grind-loop': { loopMs: 4000, designs: [
    // A stone slab grinding over rock.
    [
      ...joined(drag, [[['rock_grinding_01', 0], ['rock_grinding_03', 162], ['rock_grinding_02', 66]], [['rock_grinding_03', 325], ['rock_grinding_02', 9], ['rock_grinding_01', 139]], [['rock_grinding_02', 43], ['rock_grinding_01', 246], ['rock_grinding_03', 96]], [['rock_grinding_01', 63], ['rock_grinding_03', 259], ['rock_grinding_02', 86]]], 1250),
    ],
    // A heavy stone dragged over tiles.
    [
      ...joined(drag, [[['stone_on_tile_01', 0], ['stone_on_tile_02', 33]], [['stone_on_tile_02', 66], ['stone_on_tile_01', 64]], [['stone_on_tile_01', 283], ['stone_on_tile_02', 76]], [['stone_on_tile_02', 19], ['stone_on_tile_01', 348]]], 1200),
    ],
    // One concrete block over another.
    [
      ...joined(drag, [[['cinder_block_01', 0], ['cinder_block_01', 181]], [['cinder_block_01', 362], ['cinder_block_01', 53]], [['cinder_block_01', 235], ['cinder_block_01', 416]]], 1900),
    ],
  ] },
  'crate-push-loop': { loopMs: 4000, designs: [
    // A wooden crate shoved over boards.
    [
      ...joined(drag, [[['chair_drag_01', 0], ['chair_drag_01', 181]], [['chair_drag_01', 362], ['chair_drag_01', 53]], [['chair_drag_01', 235], ['chair_drag_01', 416]]], 2200),
    ],
    // A heavy one, low and juddering.
    [
      ...joined(drag, [[['furniture_drag_01', 0], ['furniture_drag_02', 366]], [['furniture_drag_02', 732], ['furniture_drag_01', 64]], [['furniture_drag_01', 283], ['furniture_drag_02', 841]]], 2300),
    ],
    // Over smooth tiles.
    [
      ...joined(drag, [[['chair_on_tile_02', 0], ['chair_on_tile_01', 51]], [['chair_on_tile_01', 103], ['chair_on_tile_02', 53]], [['chair_on_tile_02', 235], ['chair_on_tile_01', 119]], [['chair_on_tile_01', 30], ['chair_on_tile_02', 289]], [['chair_on_tile_02', 470], ['chair_on_tile_01', 46]]], 1000),
    ],
  ] },
};
