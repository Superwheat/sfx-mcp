// Machines and fixtures of a house. Times in ms point just before the contact named in the comment.
// Takes cut on a hit start 8 ms before it, so startMs 5 puts every contact 3 ms in and layers fuse.
const from = pack => (id, startMs, options) => ({ source: `cc0/home-${pack}/${id}.flac`, startMs, ...options });
const hair = from('hair-dryer');
const razor = from('electric-razor');
const brush = from('electric-toothbrush');
const tumble = from('clothes-dryer');
const dish = from('dishwasher');
const seat = from('toilet-seat');
const bin = from('pedal-bin');
const wash = from('washer-door');
const ice = from('ice-dispenser');
const chew = from('garbage-disposal');
const plunge = from('plunger');
const gas = from('gas-stove');
const chain = from('lamp-chain');
const mbox = from('mailbox');
const slot = from('mail-slot');
const shop = from('shop-door-bell');
const fresh = from('air-freshener');
const steam = from('iron-steam');
const spray = from('spray-bottle');
const plug = from('plug');
const opener = from('can-opener');
const drain = from('drain-plug');
const towel = from('towel-shake');
const wring = from('wring');
const pillow = from('pillow-fluff');
const curtain = from('shower-curtain');
const tub = from('bathtub');
const hose = from('garden-hose');
const drip = from('tap-drip');
const hand = from('hand-dryer');
const mill = from('coffee-grinder');
const coffee = from('coffee-machine');
const froth = from('milk-frother');
const mixer = from('electric-mixer');
const door = from('dishwasher-door');
const spritz = from('sprinkler');
const cool = from('air-conditioner');
const flame = from('gas-burner');
const perc = from('percolator');
const pourer = from('watering-can');
const sack = from('trash-bag');
const wipe = from('window-wipe');
const pane = from('knock-on-glass');
const knob = from('stove-knob');
const dial = from('rotary-switch');
const board = from('floorboard');
const mop = from('mop-bucket');

// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));

// Loop beds run a second past the loop, where the render folds them back onto the start.
const bed = (loopMs, pool, settings) => all(pool, { durationMs: loopMs + 1200, fadeInMs: 20, fadeOutMs: 20, ...settings });

export default {
  'hair-dryer': { loopMs: 10000, designs: [
    // A hair dryer at full power close to the ear: motor whirr under a strong rush of air.
    [
      bed(10000, [hair('hair_dryer_01', [0, 3000])]),
      bed(10000, [hair('hair_dryer_high_01', [0, 3000])], { gainDb: [-12, -9], highpassHz: 700 }),
    ],
    // The low setting: a softer, slower stream of air.
    [
      bed(10000, [hair('hair_dryer_low_01', [0, 3000])]),
      bed(10000, [hair('hair_dryer_revlon_01', [0, 3000])], { gainDb: [-14, -11], highpassHz: 2500 }),
    ],
    // A small, fast travel dryer: more hiss and a higher motor.
    [
      bed(10000, [hair('hair_dryer_revlon_01', [0, 3000])]),
      bed(10000, [hair('hair_dryer_01', [0, 3000])], { gainDb: [-14, -11], highpassHz: 900 }),
    ],
  ] },
  'electric-razor': { loopMs: 10000, designs: [
    // An electric shaver working over a stubbly cheek, the buzz deepening where the hair is thick.
    [
      bed(10000, [razor('electric_shaver_01', [0, 3500]), razor('electric_shaver_02', [0, 3500])]),
      bed(10000, [razor('rotary_shaver_02', [0, 3000])], { gainDb: [-14, -11], highpassHz: 1500 }),
    ],
    // A rotary shaver circling on the skin, its cutters rasping through hair.
    [
      bed(10000, [razor('rotary_shaver_02', [0, 3000])]),
      bed(10000, [razor('electric_shaver_02', [0, 3500])], { gainDb: [-13, -10], highpassHz: 1200 }),
    ],
    // The same kind of shaver held steady, before it touches the face.
    [
      bed(10000, [razor('rotary_shaver_01', [0, 3000])]),
      bed(10000, [razor('electric_shaver_01', [0, 3500])], { gainDb: [-12, -9], highpassHz: 900 }),
    ],
  ] },
  'electric-toothbrush': { loopMs: 10000, designs: [
    // Brushing with an electric toothbrush, the buzz changing from tooth to tooth.
    [
      bed(10000, [brush('brushing_02', [0, 3500])]),
      bed(10000, [brush('brushing_03', [0, 3500])], { gainDb: [-9, -6], highpassHz: 2500 }),
    ],
    // A round head on the low setting, humming close by.
    [
      bed(10000, [brush('toothbrush_low_01', [0, 800])]),
      bed(10000, [brush('brushing_02', [0, 3500])], { gainDb: [-8, -5], highpassHz: 900 }),
    ],
    // Brushing with a mouth full of foam, slower and wetter.
    [
      bed(10000, [brush('brushing_03', [0, 3500])]),
      bed(10000, [brush('toothbrush_low_01', [0, 800])], { gainDb: [-8, -5], highpassHz: 900 }),
    ],
  ] },
  'clothes-dryer': { loopMs: 12000, designs: [
    // A tumble dryer turning a full load, buttons and zips clicking on the drum.
    [
      bed(12000, [tumble('dryer_clacking_01', [0, 3000])]),
      bed(12000, [tumble('dryer_old_full_01', [0, 3000])], { gainDb: [-9, -6] }),
    ],
    // A heavy load of towels thumping round and round, close to the machine.
    [
      bed(12000, [tumble('dryer_01', [0, 3000])], { highpassHz: 170 }),
      bed(12000, [tumble('dryer_clacking_01', [0, 3000])], { gainDb: [0, 2], highpassHz: 300 }),
      bed(12000, [tumble('dryer_cycle_01', [0, 3000])], { gainDb: [-10, -7], highpassHz: 900 }),
    ],
    // An old dryer, quieter, with metal ticking against the drum.
    [
      bed(12000, [tumble('dryer_old_full_01', [0, 3000])]),
      bed(12000, [tumble('dryer_cycle_01', [0, 3000])], { gainDb: [-4, -2], highpassHz: 500 }),
    ],
  ] },
  'dishwasher': { loopMs: 12000, designs: [
    // A dishwasher washing: jets of water sweep round against the plates.
    [
      bed(12000, [dish('dishwasher_splash_01', [0, 3000])]),
      bed(12000, [dish('dishwasher_01', [0, 3000])], { gainDb: [-13, -10], highpassHz: 1500 }),
    ],
    // An older one, louder: pump, rushing water and a rattling rack.
    [
      bed(12000, [dish('dishwasher_01', [0, 3000])]),
      bed(12000, [dish('dishwasher_splash_01', [0, 3000])], { gainDb: [-9, -6], highpassHz: 1200 }),
    ],
    // Heard from across the kitchen: a steady motor and a soft swish.
    [
      bed(12000, [dish('dishwasher_motor_01', [0, 3000])]),
      bed(12000, [dish('dishwasher_splash_01', [0, 3000])], { gainDb: [-10, -7], highpassHz: 500 }),
    ],
  ] },
  'toilet-seat': { designs: [
    // The seat drops onto the bowl: one hard plastic clack on porcelain.
    [
      [seat('lid_down_01', 5)],
      all([seat('seat_down_03', 5), seat('seat_down_05', 5), seat('seat_down_01', 5)], { gainDb: [-9, -6] }),
    ],
    // A hotel seat that slams down hard and rings on the tiles.
    [
      [seat('hotel_seat_slam_01', 5), seat('hotel_seat_slam_02', 5), seat('hotel_seat_slam_03', 5)],
      [seat('lid_down_01', 5, { gainDb: [-5, -2] })],
      all([seat('seat_down_01', 5), seat('seat_down_05', 5)], { gainDb: [-9, -6] }),
    ],
    // A heavier seat let go from halfway.
    [
      [seat('seat_down_01', 5), seat('seat_down_03', 5), seat('seat_down_05', 5), seat('seat_down_07', 5)],
      [seat('lid_down_01', 5, { gainDb: [-3, -1] })],
    ],
    // Lid and seat come down together, one just behind the other.
    [
      [seat('lid_and_seat_down_01', 5)],
      all([seat('seat_down_04', 5), seat('seat_down_02', 5), seat('seat_down_07', 5)], { gainDb: [-9, -6] }),
    ],
  ] },
  'pedal-bin': { designs: [
    // A foot on the pedal flips the metal lid up, then it falls shut on the liner bag.
    [
      [bin('bin_liner_pedal_01', 5, { durationMs: 1000, fadeOutMs: 300, gainDb: -3 }), bin('bin_liner_pedal_02', 5, { durationMs: 1000, fadeOutMs: 300, gainDb: -3 })],
      [bin('bin_liner_close_01', 5, { atMs: [760, 980] }), bin('bin_liner_close_02', 5, { atMs: [760, 980] })],
    ],
    // A steel pedal bin: the lid springs open with a clank and claps down again.
    [
      [bin('bin_metal_pedal_01', 5, { durationMs: 860, fadeOutMs: 260 })],
      [bin('bin_metal_close_01', 5, { atMs: [640, 900], gainDb: [-2, 0] })],
    ],
    // The lid pops up with a boing of thin steel and rattles on its hinge.
    [
      [bin('trashcan_pop_01', 5, { fadeOutMs: 300 })],
      [bin('bin_metal_pedal_01', 5, { gainDb: [-10, -7], durationMs: 420, fadeOutMs: 200 })],
    ],
    // A bigger plastic bin: soft pedal, solid lid.
    [
      all([bin('bin_pedal_02', 20), bin('bin_pedal_03', 45), bin('bin_pedal_04', 125)], { durationMs: 480, fadeOutMs: 200, gainDb: [-4, -2], highpassHz: 60 }),
      all([bin('bin_close_02', 5), bin('bin_close_04', 5), bin('bin_close_05', 5)], { atMs: [560, 820] }),
    ],
  ] },
  'washer-door': { designs: [
    // The round door of a washing machine pushed shut: the glass meets the seal, then the latch snaps.
    [
      [wash('washer_shut_01', 5)],
      all([wash('washer_door_push_01', 5), wash('washer_door_push_03', 5)], { atMs: 50, gainDb: [-9, -6], fadeOutMs: 120 }),
    ],
    // A tumble dryer's door pushed to: the hook rattles in and the door thumps home.
    [
      [wash('tumble_dryer_shut_02', 4), wash('tumble_dryer_shut_01', 26), wash('tumble_dryer_shut_03', 21)],
      all([wash('washer_latch_04', 5), wash('washer_latch_05', 5)], { gainDb: [-10, -7] }),
    ],
    // A steel dryer door thrown shut, the thin panel ringing.
    [
      [wash('dryer_shut_01', 5), wash('dryer_shut_02', 5), wash('dryer_shut_03', 5)],
      all([wash('washer_latch_01', 5), wash('washer_latch_06', 5)], { gainDb: [-9, -6] }),
    ],
    // One quick push and the catch clicks home.
    [
      all([wash('washer_door_push_01', 5), wash('washer_door_push_02', 5), wash('washer_door_push_03', 5)], { fadeOutMs: 120 }),
      all([wash('washer_latch_03', 5), wash('washer_latch_05', 5), wash('dryer_shut_02', 5)], { gainDb: [-8, -5] }),
    ],
    // The lid of a top loader slammed down.
    [
      [wash('washer_slam_01', 5)],
      all([wash('dryer_shut_02', 5), wash('washer_latch_04', 5)], { gainDb: [-10, -7] }),
    ],
  ] },
  'ice-dispenser': { designs: [
    // The motor clunks and turns, then ice cubes tumble out of the fridge door.
    [
      [ice('ice_cubes_01', 5, { durationMs: 1050, fadeOutMs: 120 })],
      [ice('ice_cubes_01', [2660, 2700], { atMs: 900, durationMs: 3400, fadeInMs: 80, fadeOutMs: 400 })],
      [ice('ice_into_glass_01', 280, { atMs: 1130, durationMs: 2600, fadeOutMs: 700, gainDb: [-14, -10] })],
    ],
    // An older machine: it grinds for a moment and drops a burst of cubes.
    [
      [ice('ice_machine_01', 5, { durationMs: 4080, fadeOutMs: 250 })],
      [ice('ice_into_glass_01', 280, { atMs: 1860, durationMs: 1900, fadeOutMs: 700, gainDb: [-13, -9] })],
    ],
    // Crushed ice churns out of the fridge door into a plastic cup.
    [
      [ice('crushed_ice_cup_01', 600, { durationMs: 3600, fadeInMs: 15, fadeOutMs: 400 })],
      [ice('crushed_ice_01', [200, 700], { atMs: 300, durationMs: 3000, fadeInMs: 200, fadeOutMs: 500, gainDb: [-11, -8] })],
    ],
    // Cubes clatter into a glass, one after another, until it is full.
    [
      [ice('ice_into_glass_01', [200, 280], { durationMs: 3400, fadeOutMs: 300 })],
      [ice('ice_cubes_01', 2690, { atMs: 80, durationMs: 2500, fadeInMs: 40, fadeOutMs: 700, gainDb: [-12, -9] })],
    ],
  ] },
  'garbage-disposal': { designs: [
    // A sink disposal roars up, grinds the scraps and winds down.
    [
      [chew('disposal_01', 5, { durationMs: 2150, fadeInMs: 15, fadeOutMs: 150 })],
      [chew('disposal_stop_01', [60, 260], { atMs: 2000, durationMs: 2550, fadeInMs: 150, fadeOutMs: 200 })],
      [chew('disposal_grinding_01', [2500, 2700], { atMs: [350, 700], durationMs: 1300, fadeInMs: 120, fadeOutMs: 500, gainDb: [-8, -5] })],
    ],
    // A faster unit catches something hard on the way.
    [
      [chew('disposal_grinding_01', 40, { durationMs: 700, fadeInMs: 15, fadeOutMs: 150 })],
      [chew('disposal_grinding_01', 2350, { atMs: 550, durationMs: 1900, fadeInMs: 150, fadeOutMs: 150 })],
      [chew('disposal_grinding_stop_01', 60, { atMs: 2300, durationMs: 1700, fadeInMs: 150, fadeOutMs: 400 })],
      [chew('disposal_01', [1200, 3200], { atMs: 200, durationMs: 2200, fadeInMs: 200, fadeOutMs: 500, gainDb: [-11, -8] })],
    ],
    // Switched on with a clatter, left to clear, switched off and coasting down.
    [
      [chew('disposal_short_run_01', 22, { fadeOutMs: 900, highpassHz: 480 })],
      [chew('disposal_grinding_01', [2500, 2700], { atMs: [300, 500], durationMs: 1700, fadeInMs: 150, fadeOutMs: 500, gainDb: [-3, -1], highpassHz: 200 })],
    ],
  ] },
  'plunger': { designs: [
    // The rubber cup lets go of the drain with a hollow pop.
    [
      [plunge('plunger_pop_01', 5), plunge('plunger_pop_03', 5), plunge('plunger_pop_02', 5)],
      [plunge('plunger_pop_04', 5, { gainDb: [-8, -5], pitch: [-1, 1] })],
    ],
    // Pumped in a wet toilet bowl until the cup breaks free: slap, suck, pop.
    [
      [plunge('toilet_plunging_01', 520, { durationMs: 1300, fadeOutMs: 250, gainDb: -5 }), plunge('toilet_plunging_02', 370, { durationMs: 1300, fadeOutMs: 250, gainDb: -5 }), plunge('toilet_plunging_04', 30, { durationMs: 1300, fadeOutMs: 250, gainDb: -5 })],
      [plunge('plunger_pop_04', 5, { atMs: [1120, 1240] }), plunge('plunger_pop_01', 5, { atMs: [1120, 1240] })],
    ],
    // Stuck to the tiles, then torn off: a deep thup.
    [
      [plunge('plunger_pop_05', 5)],
      all([plunge('plunger_pop_01', 5), plunge('plunger_pop_03', 5)], { gainDb: [-8, -5] }),
    ],
    // A dry suction cup pulled off a smooth surface: a short snap.
    [
      [plunge('plunger_pop_04', 5)],
      all([plunge('plunger_pop_01', 5), plunge('plunger_pop_02', 5)], { gainDb: [-7, -4], pitch: [0, 1.5] }),
    ],
  ] },
  'gas-stove-ignite': { designs: [
    // The igniter ticks three times, the gas catches, and the ring settles into a flame.
    [
      [gas('gas_hob_ignite_01', 5, { durationMs: 2500, fadeOutMs: 900 })],
      [gas('gas_ignite_02', 1078, { atMs: 682, durationMs: 1500, fadeInMs: 2, fadeOutMs: 900, gainDb: [-6, -4] })],
    ],
    // Five ticks before it lights with a soft whoomph.
    [
      [gas('gas_ignite_sparks_01', 5, { durationMs: 2600, fadeOutMs: 900, gainDb: -3 })],
      [gas('gas_whoomph_01', 5, { atMs: 985, gainDb: [-12, -9], fadeOutMs: 120 })],
      [gas('gas_ignite_02', 1078, { atMs: 988, durationMs: 1700, fadeInMs: 2, fadeOutMs: 900, gainDb: [-9, -7] })],
    ],
    // Two clicks and it lights at once, close to the burner.
    [
      [gas('gas_ignite_01', 5, { durationMs: 2100, fadeOutMs: 900 })],
      [gas('gas_whoomph_01', 5, { atMs: 306, gainDb: [-1, 1], fadeOutMs: 120 })],
      [gas('gas_burner_ignite_01', 900, { atMs: 480, durationMs: 1700, fadeInMs: 250, fadeOutMs: 900, gainDb: [-12, -9] })],
    ],
    // Gas hisses out first, then ticks and ignites in one low puff.
    [
      [gas('gas_ignite_02', 200, { durationMs: 2700, fadeInMs: 30, fadeOutMs: 900, highpassHz: 160 })],
      all([gas('gas_spark_01', 5), gas('gas_spark_02', 5), gas('gas_spark_03', 5)], { atMs: 180, gainDb: [-5, -3] }),
      all([gas('gas_spark_02', 5), gas('gas_spark_01', 5)], { atMs: 530, gainDb: [-5, -3] }),
      all([gas('gas_spark_01', 5), gas('gas_spark_03', 5)], { atMs: 875, gainDb: [0, 2] }),
    ],
  ] },
  'lamp-chain-pull': { designs: [
    // A bead chain pulled on a desk lamp: beads tick, the switch snaps over and springs back.
    [
      [chain('chain_pull_01', 110)],
      all([chain('chain_switch_03', 100), chain('chain_switch_05', 90)], { atMs: 58, durationMs: 160, fadeOutMs: 100, gainDb: [-12, -9], highpassHz: 300 }),
    ],
    // A cellar light: a firm clunk as the chain comes down, a click as it is let go.
    [
      all([chain('chain_switch_01', 90), chain('chain_switch_03', 60), chain('chain_switch_04', 70), chain('chain_switch_05', 60), chain('chain_switch_07', 60)], { fadeOutMs: 180 }),
      [chain('chain_click_01', 5, { atMs: 60, gainDb: [-12, -9] })],
    ],
    // An old brass lamp with a quick double click.
    [
      all([chain('lamp_chain_01', 48), chain('lamp_chain_02', 60), chain('lamp_chain_03', 38), chain('lamp_chain_05', 62), chain('lamp_chain_06', 44)], { highpassHz: 220, fadeOutMs: 120 }),
      [chain('chain_click_01', 5, { atMs: 8, gainDb: [-13, -9] })],
    ],
    // A light bulb on a string: a soft tug and a snap up at the ceiling.
    [
      [chain('pull_string_01', 40, { durationMs: 420, fadeOutMs: 200 }), chain('pull_string_02', 48, { durationMs: 420, fadeOutMs: 200 })],
      all([chain('chain_switch_06', 80), chain('chain_switch_02', 60)], { atMs: 5, durationMs: 200, fadeOutMs: 120, gainDb: [-8, -5] }),
    ],
  ] },
  'mailbox-open': { designs: [
    // The little metal door is pulled down: the catch lets go, the hinge gives, the sheet metal shivers.
    [
      [mbox('mailbox_open_02', 60)],
      all([mbox('old_mailbox_open_02', 5), mbox('steel_mailbox_open_02', 5)], { durationMs: 420, fadeOutMs: 260, gainDb: [-11, -8] }),
    ],
    // An old post box: the flap drops open and rattles on its pin.
    [
      all([mbox('old_mailbox_open_01', 5), mbox('old_mailbox_open_02', 5), mbox('old_mailbox_open_03', 5), mbox('old_mailbox_open_04', 5)], { durationMs: 850, fadeOutMs: 350, highpassHz: 90 }),
      [mbox('mailbox_open_01', 5, { gainDb: [-8, -5] })],
    ],
    // A stiff steel box yanked open, banging as the door hits its stop.
    [
      all([mbox('steel_mailbox_open_01', 5), mbox('steel_mailbox_open_02', 5), mbox('steel_mailbox_open_03', 5), mbox('steel_mailbox_open_04', 5)], { fadeOutMs: 250 }),
      [mbox('mailbox_open_02', 60, { gainDb: [-9, -6] })],
    ],
    // A plastic box: the lid scrapes and pops loose.
    [
      [mbox('plastic_mailbox_open_01', 5)],
      [mbox('mailbox_open_01', 5, { atMs: 60, gainDb: [-9, -6] })],
    ],
  ] },
  'mailbox-close': { designs: [
    // A metal mailbox slammed shut, the whole box ringing for a moment.
    [
      [mbox('mailbox_slam_01', 5)],
      all([mbox('mailbox_close_01', 5), mbox('mailbox_close_03', 5)], { gainDb: [-8, -5] }),
    ],
    // Pushed shut with a flat hand: bang, and a short rattle of the door.
    [
      [mbox('mailbox_close_01', 5), mbox('mailbox_close_02', 5), mbox('mailbox_close_03', 5)],
      all([mbox('steel_mailbox_close_01', 5), mbox('steel_mailbox_close_03', 5)], { gainDb: [-9, -6], fadeOutMs: 200 }),
    ],
    // A heavier steel box.
    [
      all([mbox('steel_mailbox_close_01', 5), mbox('steel_mailbox_close_02', 5), mbox('steel_mailbox_close_03', 5), mbox('steel_mailbox_close_04', 5)], { fadeOutMs: 220 }),
      [mbox('mailbox_slam_01', 5, { gainDb: [-11, -8] })],
    ],
    // An old box that has to be clapped shut.
    [
      all([mbox('old_mailbox_close_01', 5), mbox('old_mailbox_close_02', 5), mbox('old_mailbox_close_03', 5), mbox('old_mailbox_close_04', 5)], { fadeOutMs: 180 }),
      all([mbox('mailbox_close_02', 5), mbox('mailbox_close_01', 5)], { gainDb: [-6, -4] }),
    ],
  ] },
  'mail-slot': { designs: [
    // Letters are pushed through the slot, brush past the flap, and it claps shut behind them.
    [
      [slot('mail_push_01', 20)],
      [slot('slot_snap_01', 5, { atMs: 595, gainDb: [-8, -5] })],
    ],
    // The post comes through a front door and drops onto the mat.
    [
      [slot('letters_through_slot_01', 60)],
      [slot('mail_flap_01', 5, { atMs: 750, gainDb: [-5, -2] })],
    ],
    // One letter: a scuff of paper and the flap clacks down.
    [
      [slot('letter_flap_01', 5)],
      [slot('slot_flap_01', 5, { atMs: 285, gainDb: [-8, -5], fadeOutMs: 200 })],
    ],
    // A big brass slot at the post office: it squeaks open, mail slides in, the flap bangs.
    [
      [slot('post_office_slot_01', 5, { durationMs: 480, fadeOutMs: 160, gainDb: -7 })],
      [slot('post_office_flap_close_01', 5, { atMs: 620, fadeOutMs: 400, gainDb: -4 })],
      [slot('mail_flap_01', 5, { atMs: 886 })],
      [slot('mail_delivery_02', 300, { atMs: 330, durationMs: 420, fadeInMs: 40, fadeOutMs: 160, gainDb: [-12, -9] })],
    ],
  ] },
  'shop-door-bell': { designs: [
    // The bell above a shop door, bright and quick.
    [
      [shop('shop_bell_01', 5), shop('shop_bell_02', 5), shop('shop_bell_03', 5)],
      [shop('shop_bell_04', 5, { gainDb: [-12, -9], pitch: [1, 2], durationMs: 700, fadeOutMs: 400 })],
    ],
    // Bells on a string, shaken by the door.
    [
      [shop('string_bells_01', 5), shop('string_bells_02', 5), shop('string_bells_03', 5)],
    ],
    // An older shop: little bells that take their time.
    [
      [shop('string_bells_05', 5, { fadeOutMs: 400 }), shop('string_bells_04', 5, { durationMs: 1700, fadeOutMs: 500 })],
    ],
  ] },
  'air-freshener': { designs: [
    // An automatic dispenser: a tiny motor whirs, puffs once, and turns back.
    [
      [fresh('auto_freshener_01', 5)],
      [fresh('freshener_can_01', 5, { atMs: 480, durationMs: 230, fadeInMs: 25, fadeOutMs: 120, gainDb: [-10, -7] })],
    ],
    // A spray can held down for a second.
    [
      [fresh('freshener_can_01', 5, { fadeOutMs: 120 })],
      [fresh('freshener_can_03', 40, { atMs: 30, durationMs: 1000, fadeInMs: 30, fadeOutMs: 200, gainDb: [-10, -7] })],
    ],
    // A pump bottle pressed once: a click and a quick, wide puff.
    [
      [fresh('pump_freshener_01', 22)],
      [fresh('freshener_can_01', 5, { atMs: 25, durationMs: 420, fadeInMs: 20, fadeOutMs: 250, gainDb: [-3, -1] })],
    ],
    // A plug-in dispenser that clicks and lets out one long breath.
    [
      [fresh('auto_freshener_02', 5)],
      [fresh('freshener_can_03', 300, { atMs: 330, durationMs: 480, fadeInMs: 40, fadeOutMs: 220, gainDb: [-9, -6] })],
    ],
    // Two short bursts across the room.
    [
      [fresh('freshener_can_03', 5, { durationMs: 420, fadeOutMs: 60 })],
      [fresh('freshener_can_02', 5, { atMs: [560, 680], durationMs: 620, fadeOutMs: 120, gainDb: [-2, 0] })],
    ],
  ] },
  'iron-steam': { designs: [
    // The steam button clicks and a hot cloud bursts out of the iron.
    [
      [steam('steam_iron_01', 5), steam('steam_iron_02', 5), steam('steam_iron_03', 5)],
      [steam('steam_puff_01', 130, { atMs: 90, durationMs: 700, fadeInMs: 20, fadeOutMs: 400, gainDb: [-10, -7] })],
    ],
    // The iron set on the board: water knocks inside and steam pours through the cloth.
    [
      [steam('iron_on_board_03', 22, { fadeOutMs: 500 }), steam('iron_on_board_05', 68, { fadeOutMs: 400 }), steam('iron_on_board_04', 95, { fadeOutMs: 500 })],
      [steam('steam_iron_05', 5, { atMs: 60, durationMs: 700, fadeOutMs: 350, gainDb: [-11, -8] })],
    ],
    // An older iron spits and hisses in one short puff.
    [
      [steam('steam_puff_01', 60, { fadeOutMs: 300 })],
      [steam('steam_iron_05', 5, { atMs: 40, durationMs: 900, fadeOutMs: 450, gainDb: [-9, -6] }), steam('steam_iron_04', 60, { atMs: 40, durationMs: 900, fadeOutMs: 450, gainDb: [-9, -6] })],
    ],
    // One stroke of the ironing: the iron lands on the cloth and breathes out steam.
    [
      [steam('steam_stroke_01', 23, { fadeOutMs: 350 }), steam('steam_stroke_02', 15, { fadeOutMs: 350 }), steam('steam_stroke_03', 14, { fadeOutMs: 350 })],
      [steam('iron_on_board_01', 40, { atMs: 150, durationMs: 520, fadeInMs: 60, fadeOutMs: 300, gainDb: [2, 4] })],
    ],
  ] },
  'spray-bottle': { designs: [
    // The trigger is squeezed and a fine mist hisses out.
    [
      [spray('window_cleaner_spray_01', 15, { fadeOutMs: 150 })],
      all([spray('trigger_01', 40), spray('trigger_02', 30), spray('trigger_04', 5)], { durationMs: 380, fadeOutMs: 100, gainDb: [-12, -8] }),
    ],
    // Two quick squirts of water on the plants.
    [
      [spray('mist_spray_01', 20, { fadeOutMs: 60 }), spray('mist_spray_02', 20, { fadeOutMs: 60 }), spray('mist_spray_06', 20, { fadeOutMs: 60 })],
      [spray('mist_spray_03', 20, { atMs: [390, 460] }), spray('mist_spray_04', 20, { atMs: [390, 460] }), spray('mist_spray_05', 20, { atMs: [390, 460] })],
      [spray('spray_06', 5, { atMs: 60, gainDb: [-12, -9], fadeInMs: 20 })],
    ],
    // One longer squeeze from a small metal bottle.
    [
      [spray('spray_05', 5), spray('spray_04', 5), spray('spray_01', 5)],
      all([spray('trigger_04', 5), spray('trigger_01', 40)], { gainDb: [-7, -4], fadeOutMs: 80 }),
    ],
  ] },
  'plug-in': { designs: [
    // The prongs scrape across the holes, find them, and the plug seats with a clack.
    [
      [plug('plug_in_01', 5)],
      [plug('plug_in_02', 5, { atMs: 408, gainDb: [-9, -6] })],
    ],
    // The pins chatter against the socket and snap home.
    [
      [plug('plug_in_05', 45, { fadeOutMs: 150 })],
      [plug('plug_in_07', 46, { atMs: 210, gainDb: [-9, -6], fadeOutMs: 150 }), plug('plug_in_08', 21, { atMs: 210, gainDb: [-9, -6], fadeOutMs: 150 })],
      [plug('plug_in_02', 5, { atMs: 210, gainDb: [-4, -2] })],
    ],
    // Both pins slide in and the plug hits the wall plate.
    [
      [plug('plug_in_04', 23)],
      [plug('plug_in_01', 401, { atMs: 137, gainDb: [-8, -5] })],
    ],
    // A square three-pin plug pushed home in one go.
    [
      [plug('plug_in_02', 5)],
      [plug('plug_in_01', 401, { gainDb: [-8, -5] })],
    ],
    // A loose outlet: the plug rattles in and is pressed tight.
    [
      [plug('plug_in_03', 5)],
      [plug('plug_in_02', 5, { atMs: 125, gainDb: [-7, -4] })],
    ],
  ] },
  'plug-out': { designs: [
    // A plug wiggled free: two clicks and the prongs slide out.
    [
      [plug('plug_out_01', 58)],
      [plug('plug_out_02', 5, { atMs: 0, gainDb: [-9, -6] })],
    ],
    // The plug sticks, gives with a snap and is out.
    [
      [plug('plug_out_04', 112, { durationMs: 420, fadeOutMs: 250 })],
      [plug('plug_out_03', 120, { atMs: 45, gainDb: [-10, -7], fadeOutMs: 200 })],
    ],
    // A three-pin plug pulled straight out of the wall.
    [
      [plug('plug_out_02', 5)],
      [plug('plug_out_01', 58, { atMs: 60, gainDb: [-9, -6] })],
    ],
    // One pull: the pins leave the socket and the plug knocks on the wall plate.
    [
      [plug('plug_out_05', 13)],
      [plug('plug_out_02', 5, { atMs: 3, durationMs: 250, fadeOutMs: 150, gainDb: [-4, -1] })],
    ],
  ] },
  'can-opener': { designs: [
    // It bites through the lid, air hisses in, and the key is wrung round in short, hard twists.
    [
      [opener('can_opener_pierce_01', 5, { highpassHz: 190, fadeOutMs: 250 })],
      [opener('can_opener_twist_01', 60, { atMs: 640, fadeOutMs: 150, gainDb: -2 }), opener('can_opener_twist_04', 5, { atMs: 700, fadeOutMs: 150, gainDb: -2 })],
      [opener('can_opener_twist_02', 20, { atMs: 1330, fadeOutMs: 150, gainDb: -2 }), opener('can_opener_twist_03', 40, { atMs: 1330, fadeOutMs: 150, gainDb: -2 })],
      [opener('can_opener_bite_01', 5, { highpassHz: 190, gainDb: [-8, -5] })],
    ],
    // A hand opener cranked round a tin: every turn clicks and squeaks on the rim.
    [
      [opener('can_opener_crank_01', [0, 620], { durationMs: 2600, fadeInMs: 10, fadeOutMs: 200 })],
      [opener('can_opener_bite_01', 5, { highpassHz: 190, atMs: 0, gainDb: [-8, -5] })],
    ],
    // Metal wheels grind along the seam until the lid pops free.
    [
      [opener('can_opener_manual_01', 60, { highpassHz: 190, durationMs: 2050, fadeInMs: 15, fadeOutMs: 150 })],
      [opener('can_opener_pop_01', 5, { atMs: 2000, gainDb: -3 })],
      [opener('can_opener_crank_01', 1000, { atMs: 40, durationMs: 1800, fadeInMs: 40, fadeOutMs: 200, gainDb: [-2, 0] })],
    ],
  ] },
  'drain-plug': { designs: [
    // The plug is tugged out of the bath and the water starts to run away.
    [
      [drain('bath_plug_01', 180)],
      [drain('sink_drain_01', [420, 1300], { highpassHz: 170, atMs: 120, durationMs: 2300, fadeInMs: 200, fadeOutMs: 900, gainDb: [-9, -6] })],
    ],
    // A sink plug comes out with a hollow plop, its chain rattling, and the water runs off.
    [
      all([drain('sink_plug_03', 14), drain('sink_plug_04', 34), drain('sink_plug_02', 17)], { fadeOutMs: 80 }),
      [drain('drain_gurgle_01', [100, 1800], { atMs: 170, durationMs: 2000, fadeInMs: 200, fadeOutMs: 900, gainDb: [-8, -5] })],
    ],
    // A sink plug pops loose; the drain gulps and swallows.
    [
      all([drain('plug_pull_04', 15), drain('plug_pull_03', 95)], { fadeOutMs: 150 }),
      [drain('drain_gurgle_01', [100, 1800], { highpassHz: 220, atMs: 150, durationMs: 2100, fadeInMs: 180, fadeOutMs: 900, gainDb: [-6, -3] })],
    ],
    // Lifted by its chain: water rushes down the pipe straight away.
    [
      [drain('sink_drain_01', 25, { highpassHz: 240, durationMs: 2700, fadeOutMs: 1000 })],
      all([drain('plug_pull_03', 95), drain('plug_pull_01', 60)], { gainDb: [-8, -5], fadeOutMs: 150 }),
    ],
  ] },
  'towel-shake': { designs: [
    // A towel flapped once, hard: the cloth cracks in the air and drops.
    [
      [towel('towel_flap_01', 95, { fadeOutMs: 160, highpassHz: 240 }), towel('towel_flap_02', 145, { fadeOutMs: 160, highpassHz: 240 })],
      all([towel('towel_whip_04', 5, { highpassHz: 200 }), towel('towel_whip_02', 5, { highpassHz: 200 })], { atMs: 3, gainDb: [-7, -4], fadeOutMs: 160 }),
    ],
    // Snapped out over the arm, dry and close.
    [
      all([towel('towel_whip_01', 5, { highpassHz: 200 }), towel('towel_whip_02', 5, { highpassHz: 200 }), towel('towel_whip_03', 5, { highpassHz: 200 }), towel('towel_whip_04', 5, { highpassHz: 200 })], { fadeOutMs: 150 }),
      all([towel('towel_shake_02', 90), towel('towel_shake_01', 230)], { atMs: [60, 110], gainDb: [-9, -6], highpassHz: 240, fadeInMs: 20, fadeOutMs: 200 }),
    ],
    // A heavy, damp towel shaken twice.
    [
      all([towel('towel_shake_02', 90), towel('towel_shake_01', 225), towel('towel_shake_03', 40)], { highpassHz: 240, fadeInMs: 8, fadeOutMs: 160 }),
      all([towel('towel_whip_01', 5, { highpassHz: 200 }), towel('towel_whip_03', 5, { highpassHz: 200 })], { atMs: [380, 460], gainDb: [-3, -1], fadeOutMs: 160 }),
      [towel('towel_flap_02', 145, { highpassHz: 240, atMs: [380, 460], gainDb: [-8, -5], fadeOutMs: 160 })],
    ],
  ] },
  'pillow-fluff': { designs: [
    // Two soft punches into a feather pillow.
    [
      all([pillow('pillow_pat_04', 5), pillow('pillow_pat_05', 5)], { highpassHz: 90, fadeOutMs: 180 }),
      all([pillow('pillow_pat_02', 5), pillow('pillow_pat_03', 5)], { atMs: [330, 400], highpassHz: 90, fadeOutMs: 200 }),
      all([pillow('pillow_punch_01', 5), pillow('pillow_punch_04', 5)], { gainDb: [-7, -4], highpassHz: 220 }),
      all([pillow('feather_pillow_03', 145), pillow('feather_pillow_01', 150), pillow('feather_pillow_04', 72)], { gainDb: [6, 8], highpassHz: 700, fadeInMs: 10, fadeOutMs: 200 }),
    ],
    // A feather pillow plumped up between two hands: whump, whump.
    [
      all([pillow('feather_pillow_01', 150), pillow('feather_pillow_03', 145), pillow('feather_pillow_04', 72), pillow('feather_pillow_02', 95)], { fadeInMs: 10, fadeOutMs: 160, highpassHz: 60 }),
      all([pillow('pillow_punch_01', 5), pillow('pillow_punch_04', 5)], { atMs: [40, 55], gainDb: [-6, -3], highpassHz: 200 }),
    ],
    // A big pillow shaken twice by its corners, the filling slumping inside.
    [
      all([pillow('pillow_shake_01', 16), pillow('pillow_shake_02', 40), pillow('pillow_shake_04', 5)], { highpassHz: 130, fadeInMs: 10, fadeOutMs: 150 }),
      all([pillow('pillow_shake_05', 19), pillow('pillow_shake_04', 5), pillow('pillow_shake_02', 40)], { atMs: [430, 540], highpassHz: 130, fadeInMs: 10, fadeOutMs: 180 }),
      all([pillow('pillow_punch_02', 5), pillow('pillow_punch_04', 5)], { atMs: [40, 70], gainDb: [1, 3], highpassHz: 200 }),
    ],
  ] },
  'shower-curtain': { designs: [
    // Metal rings run along the rail as the curtain is pulled across.
    [
      [curtain('curtain_metal_rungs_01', 80)],
      [curtain('old_curtain_03', 420, { atMs: 60, durationMs: 1150, fadeInMs: 60, fadeOutMs: 300, gainDb: [-6, -4] })],
    ],
    // Plastic rings clatter along the rail in one full pull.
    [
      [curtain('curtain_pull_01', 20, { fadeOutMs: 250 })],
      [curtain('curtain_metal_rungs_01', 200, { atMs: 80, durationMs: 1200, fadeInMs: 60, fadeOutMs: 300, gainDb: [-5, -3] })],
    ],
    // A longer pull: the rings hiss over the rod and bunch up at the end.
    [
      [curtain('curtain_rings_01', 330, { fadeInMs: 25, fadeOutMs: 200 }), curtain('curtain_rings_02', 60, { fadeInMs: 25, fadeOutMs: 200 })],
      [curtain('curtain_metal_rungs_01', 330, { atMs: 500, durationMs: 700, fadeInMs: 40, fadeOutMs: 250, gainDb: [-8, -5] })],
      [curtain('curtain_pull_01', 1000, { atMs: [640, 780], durationMs: 380, fadeInMs: 4, fadeOutMs: 220, gainDb: [2, 4] })],
    ],
    // An old plastic curtain dragged round a claw-foot tub.
    [
      [curtain('old_curtain_03', 300, { fadeInMs: 40, fadeOutMs: 250 }), curtain('old_curtain_01', 100, { durationMs: 1700, fadeInMs: 40, fadeOutMs: 350 })],
      [curtain('curtain_rings_01', 600, { atMs: 60, durationMs: 1200, fadeInMs: 80, fadeOutMs: 350, gainDb: [-12, -9] })],
      [curtain('curtain_pull_01', 1000, { atMs: [640, 780], durationMs: 380, fadeInMs: 4, fadeOutMs: 220, gainDb: [2, 4] })],
    ],
  ] },
  'hand-dryer': { designs: [
    // A washroom hand dryer: it kicks in, blasts air over the hands and winds down.
    [
      [hand('hand_dryer_on_01', 5, { durationMs: 2300, fadeInMs: 4, fadeOutMs: 200 })],
      [hand('hand_dryer_off_01', 60, { atMs: 2100, durationMs: 3200, fadeInMs: 200, fadeOutMs: 900 })],
      [hand('washroom_dryer_on_01', [900, 2600], { atMs: 250, durationMs: 2700, fadeInMs: 300, fadeOutMs: 700, gainDb: [-11, -8], highpassHz: 700 })],
    ],
    // A blade dryer: a hard sheet of air, close and bright.
    [
      [hand('blade_dryer_on_01', 60, { durationMs: 2400, fadeInMs: 10, fadeOutMs: 250 })],
      [hand('blade_dryer_off_01', 60, { atMs: 2150, durationMs: 2500, fadeInMs: 250, fadeOutMs: 700 })],
      [hand('hand_dryer_on_01', [500, 1100], { atMs: 400, durationMs: 1900, fadeInMs: 300, fadeOutMs: 500, gainDb: [-14, -11] })],
    ],
    // An old machine in a tiled washroom, the air loud against wet palms.
    [
      [hand('washroom_dryer_on_01', 10, { durationMs: 2600, fadeInMs: 4, fadeOutMs: 250 })],
      [hand('washroom_dryer_off_01', 60, { atMs: 2350, durationMs: 2700, fadeInMs: 250, fadeOutMs: 700 })],
      [hand('jet_dryer_on_01', [900, 1900], { atMs: 300, durationMs: 1900, fadeInMs: 300, fadeOutMs: 500, gainDb: [-12, -9], highpassHz: 700 })],
    ],
    // A jet dryer spinning up to a roar and down again.
    [
      [hand('jet_dryer_on_01', 5, { durationMs: 2700, fadeInMs: 10, fadeOutMs: 250 })],
      [hand('jet_dryer_off_01', 60, { atMs: 2450, durationMs: 3300, fadeInMs: 250, fadeOutMs: 900 })],
      [hand('blade_dryer_on_01', [900, 2200], { atMs: 700, durationMs: 1900, fadeInMs: 400, fadeOutMs: 500, gainDb: [-12, -9], highpassHz: 1500 })],
    ],
  ] },
  'coffee-grinder': { designs: [
    // An electric grinder at a cafe chews through a dose of beans and cuts out.
    [
      [mill('cafe_grinder_on_01', 20, { durationMs: 1700, fadeInMs: 4, fadeOutMs: 150 })],
      [mill('cafe_grinder_off_01', 60, { atMs: 1550, durationMs: 1700, fadeInMs: 150, fadeOutMs: 150 })],
      [mill('coffee_mill_on_01', [400, 1100], { atMs: 60, durationMs: 2500, fadeInMs: 60, fadeOutMs: 250, gainDb: [-11, -8] })],
    ],
    // An antique box mill cranked by hand, the beans cracking and the handle ringing.
    [
      [mill('antique_mill_02', [40, 500], { durationMs: 2700, fadeOutMs: 250 })],
      [mill('manual_grinder_01', 5, { atMs: 40, durationMs: 2500, fadeInMs: 40, fadeOutMs: 400, gainDb: [-10, -7] })],
    ],
    // A small blade mill: beans rattle against the lid, crack, and thin out to powder.
    [
      [mill('coffee_mill_on_01', 60, { durationMs: 1900, fadeInMs: 4, fadeOutMs: 150 })],
      [mill('coffee_mill_off_01', 60, { atMs: 1750, durationMs: 2150, fadeInMs: 150, fadeOutMs: 200 })],
      [mill('manual_grinder_03', [100, 900], { atMs: 200, durationMs: 2300, fadeInMs: 200, fadeOutMs: 700, gainDb: [-12, -9] })],
    ],
    // Cranked by hand, beans crunching between steel burrs.
    [
      [mill('manual_grinder_01', 5, { fadeOutMs: 200 }), mill('manual_grinder_03', 60, { durationMs: 2900, fadeOutMs: 300 })],
      [mill('coffee_mill_on_01', [300, 1200], { atMs: 60, durationMs: 2300, fadeInMs: 100, fadeOutMs: 500, gainDb: [-16, -13], highpassHz: 1500 })],
    ],
  ] },
  'coffee-machine': { designs: [
    // An espresso machine: the pump knocks into life, coffee runs, and it stops with a sigh.
    [
      [coffee('espresso_pump_on_01', 5, { durationMs: 2700, fadeInMs: 2, fadeOutMs: 250, highpassHz: 150 })],
      [coffee('espresso_pump_off_01', 60, { atMs: 2450, durationMs: 3000, fadeInMs: 250, fadeOutMs: 700, highpassHz: 150 })],
      [coffee('espresso_run_on_01', [500, 1400], { atMs: 120, durationMs: 3500, fadeInMs: 200, fadeOutMs: 600, gainDb: [-14, -10], highpassHz: 500 })],
    ],
    // One short push of water through the coffee, buzzing and hissing.
    [
      [coffee('espresso_burst_01', 5, { fadeOutMs: 200, highpassHz: 260 })],
      [coffee('espresso_pump_on_01', [300, 1500], { atMs: 90, durationMs: 1700, fadeInMs: 60, fadeOutMs: 250, gainDb: [-11, -8] })],
    ],
    // A bean-to-cup machine: it finishes grinding, taps the coffee down, and the pump starts.
    [
      [coffee('bean_to_cup_01', [500, 800], { durationMs: 4400, fadeInMs: 12, fadeOutMs: 500, highpassHz: 90 })],
      [coffee('espresso_run_on_01', [500, 1200], { atMs: 2400, durationMs: 2000, fadeInMs: 250, fadeOutMs: 500, gainDb: [-9, -6], highpassHz: 300 })],
    ],
  ] },
  'milk-frother': { designs: [
    // A battery frother dips into the milk, the whisk slowing as it froths.
    [
      [froth('frother_on_01', 40, { durationMs: 3200, fadeOutMs: 500 })],
      [froth('frother_on_03', [200, 700], { atMs: 200, durationMs: 2800, fadeInMs: 100, fadeOutMs: 500, gainDb: [-12, -9] })],
    ],
    // The steam wand of an espresso machine tearing into cold milk.
    [
      [froth('steam_wand_01', 80, { fadeOutMs: 250 })],
      [froth('frother_on_01', 700, { atMs: 60, durationMs: 1600, fadeInMs: 80, fadeOutMs: 500, gainDb: [-12, -9] })],
    ],
    // Clicked on, whirring in the cup, clicked off.
    [
      [froth('frother_on_02', 30, { durationMs: 1700, fadeOutMs: 200 })],
      [froth('frother_off_02', 60, { atMs: 1500, durationMs: 2000, fadeInMs: 200, fadeOutMs: 500 })],
      [froth('frother_on_01', 500, { atMs: 150, durationMs: 1900, fadeInMs: 200, fadeOutMs: 500, gainDb: [-12, -9] })],
    ],
  ] },
  'electric-mixer': { designs: [
    // A hand mixer spins up, whips for a few seconds and runs down.
    [
      [mixer('hand_mixer_01', 5, { fadeOutMs: 200 })],
      [mixer('beating_eggs_01', [0, 2500], { atMs: 250, durationMs: 2900, fadeInMs: 250, fadeOutMs: 900, gainDb: [-14, -11], highpassHz: 1500 })],
    ],
    // Straight to high speed, beaters rattling in the bowl.
    [
      [mixer('mixer_high_on_01', 5, { durationMs: 1900, fadeOutMs: 200 })],
      [mixer('mixer_high_off_01', 700, { atMs: 1700, durationMs: 2600, fadeInMs: 200, fadeOutMs: 500 })],
      [mixer('beating_eggs_01', [0, 2500], { atMs: 200, durationMs: 2300, fadeInMs: 200, fadeOutMs: 600, gainDb: [-9, -6], highpassHz: 900 })],
    ],
    // A stand mixer turning slowly through thick dough.
    [
      [mixer('mixer_on_01', 5, { durationMs: 2300, fadeOutMs: 200 })],
      [mixer('mixer_off_01', 60, { atMs: 2100, durationMs: 2100, fadeInMs: 200, fadeOutMs: 400 })],
      [mixer('mixer_low_on_01', 700, { atMs: 300, durationMs: 2100, fadeInMs: 200, fadeOutMs: 600, gainDb: [-10, -7] })],
    ],
  ] },
  'bathtub-fill': { loopMs: 10000, designs: [
    // Both taps running hard into a filling bath, deep and full.
    [
      bed(10000, [tub('both_taps_01', [0, 1800], { pan: -0.7, highpassHz: 240 })]),
      bed(10000, [tub('both_taps_01', [2600, 4400], { pan: 0.7, highpassHz: 240 })]),
      bed(10000, [tub('bath_filling_02', [0, 2000])], { gainDb: [-15, -12], highpassHz: 1200 }),
    ],
    // One tap splashing onto shallow water, bright drops everywhere.
    [
      bed(10000, [tub('bath_filling_02', [0, 900], { pan: -0.5 })]),
      bed(10000, [tub('bath_filling_02', [1100, 2000], { pan: 0.5 })]),
      bed(10000, [tub('bath_filling_01', [0, 3800])], { gainDb: [-7, -5] }),
    ],
    // A steady stream into an old tub, close to the spout.
    [
      bed(10000, [tub('bath_filling_01', [0, 1500], { pan: -0.7 })]),
      bed(10000, [tub('bath_filling_01', [2300, 3800], { pan: 0.7 })]),
      bed(10000, [tub('both_taps_01', [0, 4400])], { gainDb: [-12, -9] }),
    ],
  ] },
  'garden-hose': { loopMs: 8000, designs: [
    // A garden hose playing over paving stones, the spray wandering.
    [
      bed(8000, [hose('hose_on_pavement_02', [0, 3500], { pan: -0.6 })]),
      bed(8000, [hose('hose_on_pavement_02', [3800, 7200], { pan: 0.6 })]),
      bed(8000, [hose('hose_mist_01', [0, 450])], { gainDb: [0, 2] }),
    ],
    // The nozzle on a flat fan of water, hissing out over the grass.
    [
      bed(8000, [hose('hose_flat_01', [0, 500])]),
      bed(8000, [hose('hose_on_pavement_02', [0, 7200])], { gainDb: [0, 1] }),
    ],
    // Hosing down a driveway: water drums on the concrete close by.
    [
      bed(8000, [hose('hose_pavement_01', [0, 200])]),
      bed(8000, [hose('hose_flat_01', [0, 500])], { gainDb: [-9, -7], highpassHz: 900 }),
    ],
    // The soaker setting: a loose, heavy pour splattering on the ground.
    [
      bed(8000, [hose('hose_soaker_01', [0, 900])], { highpassHz: 170 }),
      bed(8000, [hose('hose_pavement_01', [0, 200])], { gainDb: [-3, -1] }),
    ],
  ] },
  'sprinkler': { loopMs: 8000, designs: [
    // An impact sprinkler ticks across the lawn, then rattles quickly back to its start.
    [
      bed(8000, [spritz('impact_sprinkler_01', 40)]),
      bed(8000, [hose('hose_mist_01', [0, 450])], { gainDb: [-18, -14], highpassHz: 1500 }),
    ],
    // A lawn sprinkler throws water in quick, even pulses.
    [
      bed(8000, [spritz('lawn_sprinkler_01', [20, 90], { pitch: -0.069 })]),
      bed(8000, [spritz('rotary_sprinkler_01', [200, 700], { pitch: -0.028 })], { gainDb: [-15, -12] }),
    ],
    // A rotary sprinkler further off in the garden, chirping round slowly.
    [
      bed(8000, [spritz('rotary_sprinkler_01', [200, 700], { pitch: -0.028 }), spritz('rotary_sprinkler_01', [11400, 11900], { pitch: -0.028 })]),
      bed(8000, [hose('hose_mist_01', [0, 450])], { gainDb: [-20, -16], highpassHz: 1500 }),
    ],
  ] },
  'dripping-tap': { loopMs: 10000, designs: [
    // A kitchen tap that will not close: drop after drop into a wet steel sink.
    [
      bed(10000, [drip('tap_drip_fast_01', [0, 3500])]),
      bed(10000, [drip('tap_drip_slow_01', [0, 6000])], { gainDb: [-12, -8], highpassHz: 300 }),
    ],
    // Slow drips in a quiet room, with long gaps between them.
    [
      bed(10000, [drip('tap_drip_slow_01', [0, 6000])], { highpassHz: 250 }),
      bed(10000, [drip('sink_drops_01', [0, 8000])], { gainDb: [-4, -2] }),
    ],
    // Barely turned on: a thin trickle breaking into drops.
    [
      bed(10000, [drip('tap_dribble_01', 0)]),
      bed(10000, [drip('tap_drip_fast_01', [0, 3500])], { gainDb: [-6, -4] }),
    ],
  ] },
  'gas-burner': { loopMs: 8000, designs: [
    // A gas ring burning on the stove, close to the flames.
    [
      bed(8000, [flame('burner_02', [0, 700])]),
      bed(8000, [flame('gas_hob_burning_01', [0, 400])], { gainDb: [-9, -6] }),
    ],
    // Turned up high: a hard, even hiss of gas.
    [
      bed(8000, [flame('gas_hob_burning_01', [0, 400])]),
      bed(8000, [flame('burner_01', [0, 3000])], { gainDb: [-8, -5] }),
    ],
    // A small camping burner, low and breathy.
    [
      bed(8000, [flame('burner_01', [0, 3000])]),
      bed(8000, [flame('burner_02', [0, 700])], { gainDb: [-10, -7] }),
    ],
  ] },
  'air-conditioner': { loopMs: 12000, designs: [
    // A window air conditioner blowing into a room.
    [
      bed(12000, [cool('window_ac_01', [0, 2500])]),
      bed(12000, [cool('ac_unit_01', [0, 2500])], { gainDb: [-10, -7], highpassHz: 400 }),
    ],
    // A wall unit in an office corridor: a softer fan and a steady rush of cold air.
    [
      bed(12000, [cool('ac_unit_01', [0, 2500])]),
      bed(12000, [cool('window_ac_01', [0, 2500])], { gainDb: [-9, -6], highpassHz: 1200 }),
    ],
    // An older unit hanging in a window: a deeper compressor under the rush of air.
    [
      bed(12000, [cool('window_ac_02', [0, 2500])], { highpassHz: 280 }),
      bed(12000, [cool('ac_unit_01', [0, 2500])], { gainDb: [-9, -6], highpassHz: 1500 }),
    ],
  ] },
  'percolator': { loopMs: 12000, designs: [
    // A stove-top coffee pot gurgles and spits as the coffee comes up.
    [
      bed(12000, [perc('moka_pot_01', [0, 150])]),
      bed(12000, [perc('bialetti_01', [0, 2500])], { gainDb: [-12, -9], highpassHz: 300 }),
    ],
    // A percolator at full boil, bubbling and knocking in its basket.
    [
      bed(12000, [perc('percolator_01', [0, 1100])]),
      bed(12000, [perc('stove_percolator_01', [0, 3000])], { gainDb: [-5, -3] }),
    ],
    // A bigger pot rumbling on the ring, steam pushing through.
    [
      bed(12000, [perc('bialetti_01', [0, 2500])]),
      bed(12000, [perc('moka_pot_01', [0, 150])], { gainDb: [-9, -6] }),
    ],
  ] },
  'watering-can': { designs: [
    // Water patters from the rose of a watering can onto leaves and soil.
    [
      [pourer('watering_flowers_01', 30, { durationMs: 3200, fadeInMs: 40, fadeOutMs: 900 })],
      [pourer('watering_can_01', [500, 5500], { atMs: 80, durationMs: 2900, fadeInMs: 300, fadeOutMs: 1100, gainDb: [-9, -6] })],
    ],
    // A full can tipped over a flower bed, heavy drops splashing.
    [
      [pourer('watering_plant_01', 250, { durationMs: 3200, fadeInMs: 60, fadeOutMs: 900 }), pourer('watering_plant_01', 2300, { durationMs: 3200, fadeInMs: 60, fadeOutMs: 700 })],
      [pourer('watering_can_shower_01', [200, 3500], { atMs: 60, durationMs: 2900, fadeInMs: 300, fadeOutMs: 1100, gainDb: [-11, -8] })],
    ],
    // A light, steady sprinkle.
    [
      [pourer('watering_can_01', [4480, 4900], { durationMs: 3300, fadeInMs: 80, fadeOutMs: 900 })],
      [pourer('watering_flowers_01', 60, { atMs: 60, durationMs: 3000, fadeInMs: 200, fadeOutMs: 1000, gainDb: [-7, -4] })],
    ],
  ] },
  'trash-bag-drop': { designs: [
    // A full bag tugged out of the bin, thin plastic rustling, and dropped on the floor.
    [
      [sack('trash_bag_pulled_01', 60, { fadeOutMs: 300 })],
      [sack('trash_bag_thud_01', 5, { atMs: [780, 900], gainDb: [-3, -1] })],
      [sack('thin_plastic_rustle_01', 60, { atMs: 120, durationMs: 800, fadeInMs: 60, fadeOutMs: 250, gainDb: [-12, -9] }), sack('thin_plastic_rustle_02', 60, { atMs: 120, durationMs: 800, fadeInMs: 60, fadeOutMs: 250, gainDb: [-12, -9] })],
    ],
    // Thrown on the pile: a slither of plastic and a heavy, soft landing.
    [
      [sack('trash_bag_thrown_01', 60, { fadeOutMs: 400 })],
      [sack('thick_plastic_crumple_01', 100, { atMs: 330, durationMs: 800, fadeInMs: 30, fadeOutMs: 300, gainDb: [-9, -6] })],
      [sack('trash_bag_tug_01', 60, { atMs: 0, durationMs: 380, fadeInMs: 20, fadeOutMs: 120, gainDb: [-7, -4] })],
    ],
  ] },
  'trash-bag-rustle': { designs: [
    // A new bag shaken open with two big snaps of plastic.
    [
      [sack('trash_bag_open_01', 700, { fadeInMs: 15, fadeOutMs: 300 })],
      [sack('thick_plastic_crumple_02', 300, { atMs: 60, durationMs: 900, fadeInMs: 40, fadeOutMs: 250, gainDb: [-12, -9] }), sack('thick_plastic_crumple_01', 60, { atMs: 60, durationMs: 900, fadeInMs: 40, fadeOutMs: 250, gainDb: [-12, -9] })],
    ],
    // The top gathered up, twisted and pulled into a knot.
    [
      [sack('trash_bag_tied_01', 20, { fadeOutMs: 250 }), sack('trash_bag_tied_02', 5, { fadeOutMs: 250 })],
      [sack('thin_plastic_rustle_02', 100, { atMs: 40, durationMs: 950, fadeInMs: 80, fadeOutMs: 300, gainDb: [-1, 1] })],
    ],
  ] },
  'window-wipe': { designs: [
    // A wet pane rubbed clean: the cloth squeaks one way and back.
    [
      all([wipe('squeaky_wipes_01', 5), wipe('squeaky_wipes_02', 5), wipe('squeaky_wipes_03', 5), wipe('squeaky_wipes_04', 20), wipe('squeaky_wipes_05', 20)], { fadeInMs: 10, fadeOutMs: 60 }),
      all([wipe('cloth_wipe_02', 40), wipe('cloth_wipe_04', 20)], { gainDb: [-10, -7], highpassHz: 150, fadeOutMs: 350 }),
    ],
    // A dry duster swept over the glass in two soft strokes.
    [
      [wipe('cloth_wipe_04', 10, { highpassHz: 80, fadeOutMs: 200 })],
      all([wipe('cloth_wipe_02', 40)], { atMs: [480, 580], highpassHz: 80, fadeInMs: 60, fadeOutMs: 250 }),
    ],
    // A rubber squeegee pulled down the wet pane, juddering as it goes.
    [
      [wipe('squeegee_pull_01', 20, { fadeInMs: 8, fadeOutMs: 200, highpassHz: 150 }), wipe('squeegee_pull_02', 10, { fadeInMs: 8, fadeOutMs: 200, highpassHz: 200 })],
      [wipe('squeegee_02', 150, { atMs: 20, durationMs: 600, fadeInMs: 60, fadeOutMs: 200, gainDb: [-9, -6], highpassHz: 1500 })],
    ],
  ] },
  'knock-on-glass': { designs: [
    // Knuckles on a cabin window: four quick, bright knocks.
    [
      all([pane('cabin_window_knock_01', 5), pane('cabin_window_knock_05', 5), pane('cabin_window_knock_09', 5)], { gainDb: [-2, 0] }),
      all([pane('cabin_window_knock_02', 5), pane('cabin_window_knock_06', 5), pane('cabin_window_knock_10', 5)], { atMs: [205, 235], gainDb: [-2, 0] }),
      all([pane('cabin_window_knock_03', 5), pane('cabin_window_knock_07', 5), pane('cabin_window_knock_11', 5)], { atMs: [425, 460], gainDb: [-4, -1] }),
      all([pane('cabin_window_knock_04', 5), pane('cabin_window_knock_08', 5), pane('cabin_window_knock_12', 5)], { atMs: [650, 730] }),
      all([pane('window_tap_01', 5, { highpassHz: 260 }), pane('window_tap_08', 5, { highpassHz: 260 })], { gainDb: [-5, -2], fadeOutMs: 100 }),
    ],
    // Three light taps with a fingernail on a window pane.
    [
      all([pane('window_tap_01', 5, { highpassHz: 260 }), pane('window_tap_08', 5, { highpassHz: 260 })], { fadeOutMs: 90 }),
      all([pane('window_tap_02', 5, { highpassHz: 260 }), pane('window_tap_05', 5, { highpassHz: 260 })], { atMs: [165, 190], fadeOutMs: 90 }),
      all([pane('window_tap_03', 5, { highpassHz: 260 }), pane('window_tap_07', 5, { highpassHz: 260 })], { atMs: [360, 390] }),
      [pane('glass_knock_02', 5, { highpassHz: 260, atMs: 0, durationMs: 160, fadeOutMs: 80, gainDb: [-9, -6] })],
    ],
    // Pounding on the window with the side of a fist, the pane booming in its frame.
    [
      all([pane('cabin_window_pound_01', 5, { highpassHz: 110 }), pane('cabin_window_pound_04', 5, { highpassHz: 110 }), pane('cabin_window_pound_07', 5, { highpassHz: 110 })], { fadeOutMs: 90 }),
      all([pane('cabin_window_pound_02', 5, { highpassHz: 110 }), pane('cabin_window_pound_05', 5, { highpassHz: 110 }), pane('cabin_window_pound_08', 5, { highpassHz: 110 })], { atMs: [240, 275], fadeOutMs: 90 }),
      all([pane('cabin_window_pound_03', 5, { highpassHz: 110 }), pane('cabin_window_pound_06', 5, { highpassHz: 110 }), pane('cabin_window_pound_09', 5, { highpassHz: 110 })], { atMs: [490, 545], gainDb: [0, 1], fadeOutMs: 90 }),
      all([pane('window_thump_01', 5), pane('window_thump_05', 5)], { gainDb: [-4, -2], highpassHz: 200, fadeOutMs: 90 }),
      all([pane('window_thump_02', 5), pane('window_thump_06', 5)], { atMs: [490, 545], gainDb: [-12, -9], highpassHz: 200, fadeOutMs: 90 }),
    ],
    // Two firm knocks on a glass door.
    [
      all([pane('glass_knock_02', 5, { highpassHz: 260 }), pane('glass_knock_01', 5, { highpassHz: 260 })], { fadeOutMs: 120 }),
      all([pane('glass_knock_03', 5, { highpassHz: 260 }), pane('glass_knock_01', 5, { highpassHz: 260 })], { atMs: [250, 290] }),
      all([pane('window_tap_09', 5, { highpassHz: 260 }), pane('window_tap_03', 5, { highpassHz: 260 })], { gainDb: [-7, -4], fadeOutMs: 150 }),
    ],
  ] },
  'stove-knob': { designs: [
    // An oven switch turned fast through its settings: three solid clacks.
    [
      [knob('oven_switch_turn_01', 5)],
      all([knob('stove_knob_01', 5), knob('stove_knob_06', 5)], { gainDb: [-9, -6] }),
      [knob('stove_dial_07', 30, { gainDb: [0, 2] }), knob('stove_dial_10', 30, { gainDb: [0, 2] })],
    ],
    // A stove knob pushed in and turned until it clicks.
    [
      all([knob('stove_knob_01', 5), knob('stove_knob_02', 5), knob('stove_knob_04', 5), knob('stove_knob_06', 5)], { highpassHz: 480, durationMs: 260, fadeOutMs: 180 }),
      [knob('oven_switch_turn_01', 5, { durationMs: 90, fadeOutMs: 50, gainDb: [-8, -5] })],
    ],
    // A timer dial ratcheting round.
    [
      [knob('timer_dial_01', 10, { fadeOutMs: 200 }), knob('timer_dial_02', 5, { durationMs: 950, fadeOutMs: 250 })],
      [knob('dryer_dial_02', 10, { atMs: 70, gainDb: [-12, -9] })],
    ],
    // An old electric stove: the dial snaps from one setting to the next.
    [
      [knob('stove_dial_07', 30), knob('stove_dial_02', 23), knob('stove_dial_05', 30)],
      [knob('stove_dial_09', 36, { atMs: [210, 300], gainDb: [-3, -1] }), knob('stove_dial_10', 30, { atMs: [210, 300], gainDb: [-3, -1] }), knob('stove_dial_08', 29, { atMs: [210, 300], gainDb: [-3, -1] })],
      [knob('stove_knob_01', 5, { gainDb: [-7, -4], highpassHz: 480, durationMs: 260, fadeOutMs: 180 }), knob('stove_knob_06', 5, { gainDb: [-7, -4], highpassHz: 480, durationMs: 260, fadeOutMs: 180 })],
    ],
  ] },
  'rotary-switch': { designs: [
    // One hard click: a panel switch turned to the next position.
    [
      [dial('dial_switch_01', 5), dial('dial_switch_02', 5)],
      all([dial('rotary_dial_01', 5), dial('rotary_dial_02', 5), dial('rotary_dial_05', 5)], { highpassHz: 250, durationMs: 160, fadeOutMs: 100, gainDb: [-8, -5] }),
    ],
    // The dial of an old meter run through several notches in one twist.
    [
      all([dial('rotary_turn_01', 5), dial('rotary_turn_02', 5), dial('rotary_turn_03', 5)], { highpassHz: 250, fadeOutMs: 180 }),
      [dial('dial_switch_02', 5, { gainDb: [-9, -6] }), dial('dial_switch_01', 5, { gainDb: [-9, -6] })],
    ],
    // A stiff appliance dial: it snaps over once and then once more.
    [
      [knob('stove_dial_06', 27), knob('stove_dial_04', 34), knob('stove_dial_03', 29)],
      [knob('stove_dial_01', 27, { atMs: [170, 240], gainDb: [-2, 0] }), knob('stove_dial_08', 29, { atMs: [170, 240], gainDb: [-2, 0] })],
      all([dial('rotary_dial_03', 5), dial('rotary_dial_02', 5)], { highpassHz: 250, durationMs: 160, fadeOutMs: 100, gainDb: [-8, -5] }),
    ],
  ] },


  'floorboard-creak': { designs: [
    // A foot comes down on a loose board: it knocks and creaks as the weight settles.
    [
      all([board('floor_step_creak_07', 9), board('floor_step_creak_06', 11), board('floor_step_creak_02', 11), board('floor_step_creak_01', 9)], { fadeOutMs: 150 }),
      all([board('board_snap_01', 11), board('board_snap_01', 179)], { atMs: [90, 150], gainDb: [-10, -7], fadeOutMs: 150 }),
    ],
    // An old board rubs on its nail as the weight comes off it: a long, ragged creak.
    [
      all([board('floorboard_01', 20), board('floorboard_02', 34), board('floorboard_05', 22)], { highpassHz: 90, fadeInMs: 5, fadeOutMs: 100 }),
      all([board('floor_step_creak_08', 10), board('floor_step_creak_09', 12)], { atMs: [40, 160], gainDb: [-7, -4], fadeOutMs: 150 }),
    ],
    // Slow steps on dry wood: it cracks in separate little snaps.
    [
      all([board('floor_step_creak_03', 17), board('floor_step_creak_08', 77), board('floor_step_creak_09', 12), board('floor_step_creak_10', 11)], { fadeOutMs: 150 }),
      all([board('parquet_creak_03', 60), board('parquet_creak_05', 60)], { atMs: [30, 90], gainDb: [-12, -9], highpassHz: 300, fadeInMs: 6, fadeOutMs: 150 }),
    ],
    // Parquet clicks and gives underfoot, dry and close.
    [
      all([board('parquet_creak_02', 60), board('parquet_creak_03', 60), board('parquet_creak_04', 100)], { highpassHz: 130, fadeInMs: 6, fadeOutMs: 120 }),
      all([board('floor_step_creak_05', 11), board('floor_step_creak_10', 11)], { atMs: [20, 90], gainDb: [-5, -2], fadeOutMs: 150 }),
    ],
  ] },

  'mop-bucket-down': { designs: [
    // An empty mop bucket put down on a hard floor, the wire handle dropping after it.
    [
      [mop('bucket_down_01', 5), mop('bucket_down_02', 5)],
      [mop('bucket_pick_up_01', 5, { atMs: [330, 420], gainDb: [-9, -6] }), mop('bucket_pick_up_02', 5, { atMs: [330, 420], gainDb: [-9, -6] })],
    ],
    // Set down in two goes: one edge, then the rest.
    [
      [mop('bucket_down_06', 5), mop('bucket_down_07', 5)],
      [mop('bucket_down_03', 5, { atMs: [150, 200], gainDb: [-7, -4] })],
    ],
    // Dropped the last bit of the way: a flat clap and a rattle.
    [
      [mop('bucket_down_04', 5), mop('bucket_down_05', 5)],
      [mop('bucket_pick_up_03', 180, { atMs: [210, 280], gainDb: [-8, -5] })],
    ],
  ] },
  'mop-bucket-roll': { designs: [
    // Pushed along on squeaky little wheels.
    [
      [mop('bucket_wheels_squeak_01', 40, { fadeInMs: 40, fadeOutMs: 350 }), mop('bucket_wheels_squeak_02', 60, { fadeInMs: 40, fadeOutMs: 350 })],
      all([mop('bucket_down_05', 5), mop('bucket_down_03', 5)], { gainDb: [-9, -6] }),
    ],
  ] },
  'wring-cloth': { designs: [
    // A wet rag twisted hard over a bucket: a burst of water, then the last drops.
    [
      [wring('rag_wring_01', [0, 60], { fadeInMs: 20, fadeOutMs: 250, durationMs: 2900, highpassHz: 110 })],
      [wring('mop_drip_01', [2300, 2500], { atMs: [1500, 1800], fadeInMs: 150, fadeOutMs: 300, durationMs: 850, gainDb: [-12, -9], highpassHz: 300 })],
    ],
    // A soaked towel wrung out on paving, the water splattering on stone.
    [
      [wring('towel_wring_01', [250, 350], { fadeInMs: 60, fadeOutMs: 700, durationMs: 2900, highpassHz: 110 })],
    ],
    // A mop held over its bucket: drops, a gush, drops.
    [
      [wring('mop_drip_01', [250, 400], { fadeInMs: 10, fadeOutMs: 350, durationMs: 2900, highpassHz: 130 })],
      [wring('rag_wring_02', 60, { atMs: [1250, 1400], fadeInMs: 80, fadeOutMs: 300, durationMs: 1100, gainDb: [-8, -5], highpassHz: 200 })],
    ],
  ] },
  'dishwasher-door': { designs: [
    // The dishwasher door swung up and pushed home: the catch clunks and the plates shake once.
    [
      [door('dishwasher_shut_05', 5)],
      [door('dishwasher_shut_01', 46, { gainDb: [-7, -4], fadeOutMs: 200 }), door('dishwasher_shut_02', 150, { gainDb: [-7, -4], fadeOutMs: 200 })],
      [door('dishwasher_rack_02', 5, { atMs: [50, 80], gainDb: [-15, -12], fadeInMs: 10, fadeOutMs: 300 })],
    ],
    // Slammed: the panel booms and every cup in the rack jumps.
    [
      [door('dishwasher_slam_01', 5, { fadeOutMs: 200 })],
      [door('dishwasher_shut_05', 5, { atMs: 9, gainDb: [-7, -4] })],
    ],
    // It bounces on a full rack and needs a second push before it locks.
    [
      [door('dishwasher_shut_03', 5, { fadeOutMs: 300 })],
      [door('dishwasher_shut_05', 5, { atMs: 336, gainDb: [-6, -3] })],
      [door('dishwasher_rack_03', 15, { atMs: 5, durationMs: 520, fadeOutMs: 250, gainDb: [-15, -12] })],
    ],
    // A quick shove: the door touches, then the latch bites.
    [
      [door('dishwasher_shut_01', 5), door('dishwasher_shut_02', 101)],
      [door('dishwasher_shut_05', 5, { atMs: 47, gainDb: [-8, -5] })],
    ],
  ] },
}
