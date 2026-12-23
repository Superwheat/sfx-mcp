// Alarms, telephones, radios, machines and switches. Times in ms point just before the contact named in the comment.
// Every bell, siren, phone and whistle is one real device close to its own pitch. Nothing is stacked into a chord.
const from = pack => (id, startMs, options) => ({ source: `cc0/signals-${pack}/${id}.flac`, startMs, ...options });
const phone = from('telephone');
const police = from('police-siren');
const alarm = from('alarm-siren');
const airRaid = from('air-raid-siren');
const fire = from('fire-alarm');
const whistle = from('whistle');
const button = from('button');
const toggle = from('toggle-switch');
const keypad = from('keypad');
const radio = from('radio');
const walkie = from('walkie-talkie');
const power = from('power');
const tube = from('fluorescent-light');
const arc = from('electric-arc');
const handset = from('telephone-handset');
const vibrate = from('phone-vibrate');
const geiger = from('geiger-counter');
const mouse = from('mouse-click');
const cassette = from('cassette');
const drive = from('hard-drive');
const room = from('computer-room');
const smoke = from('smoke-detector');
const intercom = from('intercom');
const scanner = from('scanner');
const morse = from('morse');
const tuning = from('radio-tuning');
const hum = from('electric-hum');
const neon = from('neon');
const modem = from('modem');
const tv = from('television');
const feedback = from('microphone-feedback');
const spark = (id, startMs, options) => ({ source: `cc0/electric-spark/${id}.flac`, startMs, ...options });
const wallSwitch = (id, startMs, options) => ({ source: `cc0/heavy-switches/${id}.flac`, startMs, ...options });

// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));
// Loop beds run a second past the loop, where the render folds them back onto the start.
const bed = (loopMs, pool, settings) => all(pool, { durationMs: loopMs + 1100, fadeInMs: 20, fadeOutMs: 20, ...settings });
// A room is two different windows of one long recording, left and right.
const wide = (loopMs, left, right, settings) => [bed(loopMs, left, { pan: -0.7, ...settings }), bed(loopMs, right, { pan: 0.7, ...settings })];
// The same event every beatMs, each time another take. The last one has to run on past the loop point.
const every = (beatMs, count, firstMs, pool, settings) => Array.from({ length: count }, (_, i) =>
  all(pool.map((_, k) => pool[(k + i) % pool.length]), { atMs: firstMs + i * beatMs, ...settings }));

export default {
  'police-siren': { loopMs: 14400, designs: [
    // An American patrol car wails up and down three times.
    [bed(14400, [police('us_police_wail_01', 0), police('us_police_wail_01', 500)], { pitch: 0 })],
    // A London car close by, its wail bouncing off the houses.
    [bed(14400, [police('london_police_wail_01', 150), police('london_police_wail_01', 1700)], { pitch: -0.775 })],
    // Fast yelp of a siren box.
    [bed(14400, [police('whelen_yelp_01', 0), police('whelen_yelp_01', 1300)], { pitch: 0 })],
    [bed(14400, [police('london_police_yelp_01', 0), police('london_police_yelp_01', 1300)], { pitch: -0.08 })],
  ] },
  'alarm-siren': { loopMs: 11400, designs: [
    // A submarine's klaxon blasts three times, its motor winding up before each blast.
    every(3800, 3, 900, [alarm('submarine_klaxon_04', 5), alarm('submarine_klaxon_02', 75), alarm('submarine_klaxon_03', 80)], { durationMs: 3900, fadeOutMs: 60 }),
    // A mine's blast warning winds up and slowly sinks again.
    [bed(11400, [alarm('mine_blast_siren_01', 0)], { pitch: -0.15 })],
    // The dive alarm of a warship.
    every(2280, 5, 1240, [alarm('dive_alarm_blast_01', 30), alarm('dive_alarm_blast_02', 40)], { durationMs: 2140, fadeOutMs: 40 }),
    // An electric factory hooter in short blasts.
    every(2850, 4, 1900, [alarm('factory_hooter_short_01', 10)], { durationMs: 1960, fadeOutMs: 40 }),
  ] },
  'air-raid-siren': { loopMs: 15000, designs: [
    // A mechanical siren in a factory yard spins up, holds and runs down.
    [[airRaid('factory_siren_rise_01', 100, { durationMs: 7000, fadeInMs: 20, fadeOutMs: 400 })],
      [airRaid('factory_siren_fall_01', 100, { atMs: 6600, durationMs: 9500, fadeInMs: 400, fadeOutMs: 20 })]],
    // The classic wail over a town, one rise and fall per loop.
    [bed(15000, [airRaid('civil_defence_wail_01', 150), airRaid('civil_defence_wail_01', 850)], { pitch: -0.05 })],
    // A tornado siren on its pole.
    [[airRaid('tornado_siren_rise_01', 300, { durationMs: 5000, fadeInMs: 20, fadeOutMs: 400 })],
      [airRaid('tornado_siren_fall_01', 100, { atMs: 4600, durationMs: 11500, fadeInMs: 400, fadeOutMs: 20 })]],
    // A fire brigade's siren cranked by hand.
    [bed(15000, [airRaid('hand_cranked_siren_01', 400)], { pitch: 0 })],
  ] },
  'fire-alarm': { loopMs: 11760, designs: [
    // An electric fire bell rings twice.
    every(5880, 2, 900, [fire('solenoid_fire_bell_ring_03', 70), fire('solenoid_fire_bell_ring_04', 60)], { durationMs: 5980, fadeOutMs: 60 }),
    // A hospital's fire alarm, one buzz a second.
    [[fire('hospital_fire_alarm_01', 1060, { durationMs: 6400, fadeInMs: 10, fadeOutMs: 60 })], [fire('hospital_fire_alarm_01', 1060, { atMs: 6414, durationMs: 6400, fadeInMs: 10, fadeOutMs: 60 })]],
    // The horn in an apartment hallway, three blasts and a pause.
    [[fire('apartment_fire_alarm_01', 0, { durationMs: 7860, fadeInMs: 20, fadeOutMs: 20 })], [fire('apartment_fire_alarm_01', 0, { atMs: 7850, durationMs: 5200, fadeInMs: 20, fadeOutMs: 20 })]],
    // The same pattern from an office's sounder.
    [bed(11760, [fire('office_fire_alarm_01', 50)], { pitch: 0 })],
  ] },
  'phone-ring': { designs: [
    // A wall phone in a kitchen, its slow clapper hammering both bells.
    [all([phone('kitchen_phone_ring_01', 640), phone('kitchen_phone_ring_01', 840), phone('kitchen_phone_ring_01', 40)], { durationMs: 3000, fadeOutMs: 900, pitch: [-0.3, 0.3] })],
    // A British phone rings twice in short order.
    [all([phone('gpo_phone_double_ring_01', 40), phone('gpo_phone_double_ring_02', 50)], { durationMs: 2700, fadeOutMs: 900, pitch: [-0.3, 0.3] })],
    // An American desk phone with a deep pair of bells.
    [all([phone('stromberg_phone_ring_01', 650), phone('stromberg_phone_ring_02', 650)], { durationMs: 3200, fadeOutMs: 1000, pitch: [-0.3, 0.3] })],
    // A post office phone, short and dry.
    [all([phone('fetap_phone_ring_01', 32), phone('fetap_phone_ring_02', 34)], { durationMs: 2300, fadeOutMs: 900, pitch: [-0.3, 0.3] })],
    // Grandmother's phone in the hall.
    [all([phone('grandma_phone_ring_01', 40), phone('grandma_phone_ring_01', 740)], { durationMs: 2700, fadeOutMs: 700, pitch: [-0.3, 0.3] })],
    // An old German desk phone, one short bright ring.
    [all([phone('w48_phone_ring_01', 30), phone('w48_phone_ring_01', 226)], { durationMs: 2700, fadeOutMs: 1200, pitch: [-0.3, 0.3] })],
  ] },

  'police-whoop': { designs: [
    // The patrol car taps its siren once: whoop.
    [all([police('us_siren_blip_03', 34), police('us_siren_blip_01', 42)], { durationMs: 830, fadeOutMs: 80, pitch: [-0.5, 0.5] })],
    // An ambulance blips its siren twice between tall buildings.
    [all([police('nyc_siren_blip_03', 28), police('nyc_siren_blip_01', 6)], { durationMs: 900, fadeOutMs: 200, pitch: [-0.5, 0.5] })],
    // Two honks on the car's electronic air horn.
    [all([police('us_air_horn_double_01', 34), police('us_air_horn_double_02', 44)], { durationMs: 800, fadeOutMs: 80, pitch: [-0.5, 0.5] })],
  ] },
  'button-click': { designs: [
    // A plastic button on a device goes down: one crisp click.
    [all([button('studio_button_05', 14), button('studio_button_04', 18), button('studio_button_09', 14), button('studio_button_07', 12), button('studio_button_12', 10), button('studio_button_01', 12)], { durationMs: 130, fadeOutMs: 50, pitch: [-0.7, 0.7] }),
      all([button('heater_button_01', 0)], { durationMs: 90, fadeOutMs: 50, lowpassHz: 900, gainDb: [-12, -9] })],
    // The big snap button of a stereo amplifier, with some cabinet behind it.
    [all([button('amplifier_button_01', 0)], { durationMs: 240, fadeOutMs: 120, highpassHz: 90, pitch: [-0.8, 1] }),
      all([button('studio_button_10', 7), button('studio_button_03', 15)], { durationMs: 70, fadeOutMs: 30, highpassHz: 1500, gainDb: [-11, -8] })],
    // A selector button on a control panel, metal under the plastic.
    [all([button('selector_button_01', 20)], { durationMs: 150, fadeOutMs: 60, highpassHz: 80, pitch: [-0.8, 0.8] }),
      all([button('radio_button_01', 0)], { durationMs: 110, fadeOutMs: 60, gainDb: [-10, -7] })],
    // A soft plastic key, small and close.
    [all([button('plastic_button_01', 0)], { durationMs: 110, fadeOutMs: 40, highpassHz: 120, pitch: [-0.8, 1.2] }),
      all([button('studio_button_08', 12), button('studio_button_11', 6)], { durationMs: 70, fadeOutMs: 30, highpassHz: 2500, gainDb: [-9, -6] })],
    // A heavy push button goes down and pops back up.
    [all([button('heavy_button_01', 8), button('heavy_button_02', 12)], { durationMs: 230, fadeOutMs: 70, highpassHz: 60, pitch: [-0.8, 0.8] }),
      all([button('amplifier_button_01', 0)], { durationMs: 110, fadeOutMs: 60, highpassHz: 90, gainDb: [-4, -2] })],
  ] },
  'toggle-switch': { designs: [
    // A small metal toggle snaps over.
    [all([toggle('metal_toggle_02', 14), toggle('metal_toggle_04', 14), toggle('metal_toggle_06', 12), toggle('metal_toggle_08', 10), toggle('metal_toggle_05', 12)], { durationMs: 220, fadeOutMs: 110, pitch: [-0.7, 0.7] }),
      all([button('heavy_button_01', 9), button('heavy_button_02', 13)], { durationMs: 90, fadeOutMs: 50, lowpassHz: 1200, gainDb: [-11, -8] })],
    // A big panel switch, loud and springy.
    [all([toggle('panel_switch_01', 4), toggle('panel_switch_02', 10)], { durationMs: 330, fadeOutMs: 150, highpassHz: 70, pitch: [-0.8, 0.8] })],
    // A bedside lamp's flip switch.
    [all([toggle('lamp_switch_01', 6)], { durationMs: 230, fadeOutMs: 110, pitch: [-0.8, 0.8] }),
      all([button('amplifier_button_01', 0)], { durationMs: 130, fadeOutMs: 80, highpassHz: 200, gainDb: [-6, -4] })],
    // A rocker switch on a machine: on, or off.
    [all([toggle('rocker_switch_on_01', 10), toggle('rocker_switch_off_01', 4)], { durationMs: 320, fadeOutMs: 150, highpassHz: 70, pitch: [-0.8, 0.8] })],
    // The steel toggle of a guitar pedal.
    [all([toggle('pedal_toggle_02', 8), toggle('pedal_toggle_01', 6)], { durationMs: 120, fadeOutMs: 50, pitch: [-0.8, 0.8] }),
      all([wallSwitch('metal_wall_switch_08', 0)], { durationMs: 160, fadeOutMs: 90, gainDb: [-12, -9] })],
  ] },
  'keypad-press': { designs: [
    // A finger pushes a chunky steel key on a cash machine, and it comes back up.
    [all([keypad('atm_button_04', 10), keypad('atm_button_02', 10), keypad('atm_button_03', 10), keypad('atm_button_01', 136), keypad('atm_button_05', 8)], { durationMs: 270, fadeOutMs: 100, highpassHz: 140, pitch: [-0.5, 0.5] })],
    // The small hard key of a code lock.
    [all([keypad('home_keypad_click_04', 38), keypad('home_keypad_click_01', 26), keypad('home_keypad_click_03', 46)], { durationMs: 150, fadeOutMs: 80, pitch: [0.5, 1.5], highpassHz: 200 }),
      all([button('studio_button_08', 12), button('studio_button_11', 6)], { durationMs: 90, fadeOutMs: 40, highpassHz: 900, gainDb: [-6, -4] })],
    // A rubber key on a house alarm.
    [all([keypad('home_keypad_click_01', 26), keypad('home_keypad_click_03', 46), keypad('home_keypad_click_04', 38), keypad('home_keypad_click_02', 54)], { durationMs: 240, fadeOutMs: 130, highpassHz: 90, pitch: [-0.6, 0.6] }),
      all([button('heater_button_01', 0)], { durationMs: 140, fadeOutMs: 80, highpassHz: 150, gainDb: [-7, -5] })],
  ] },
  'keypad-beep': { designs: [
    // A key on an alarm panel answers with a short, bright beep.
    [all([keypad('alarm_keypad_beep_02', 70), keypad('alarm_keypad_beep_04', 98), keypad('alarm_keypad_beep_05', 96), keypad('alarm_keypad_beep_01', 112)], { durationMs: 170, highpassHz: 400, fadeInMs: 1, fadeOutMs: 40 })],
    // A home panel: thinner, and a little longer.
    [all([keypad('home_keypad_beep_01', 185), keypad('home_keypad_beep_02', 185), keypad('home_keypad_beep_03', 185)], { durationMs: 260, highpassHz: 1200, fadeInMs: 1, fadeOutMs: 180 })],
    // The same alarm panel, lower.
    [all([keypad('alarm_keypad_beep_06', 96), keypad('alarm_keypad_beep_03', 96)], { durationMs: 170, pitch: -4, highpassHz: 300, fadeInMs: 1, fadeOutMs: 40 })],
  ] },
  'radio-static': { loopMs: 12000, designs: [
    // Medium wave at night: the noise swells and fades as the signal drifts.
    [bed(12000, [radio('beacon_static_01', 0), radio('beacon_static_01', 1500)], { pitch: [-0.5, 0.5] })],
    // Long wave crackle with a faint wavering whistle in it.
    [bed(12000, [radio('longwave_static_01', 0), radio('longwave_static_01', 5200)], { pitch: [-0.1, 0.3] })],
    // A radio beacon keys its call sign behind the noise.
    [bed(12000, [radio('beacon_static_02', 200), radio('beacon_static_02', 1500)], { pitch: [-0.3, 0.3] })],
    // A broken valve radio spits and crackles.
    [bed(12000, [radio('tube_radio_crackle_01', 3590), radio('tube_radio_crackle_01', 60)], { highpassHz: 180, pitch: [-0.1, 0.4] })],
  ] },
  'power-up': { designs: [
    // A breaker is thrown and a server's fans roar up.
    [all([power('big_breaker_on_01', 112)], { durationMs: 420, fadeOutMs: 200, gainDb: [-3, -2], pitch: [-0.6, 0.6] }),
      all([power('server_spin_up_01', 60), power('server_power_button_01', 1500)], { atMs: 60, durationMs: 3200, fadeInMs: 120, fadeOutMs: 900, highpassHz: 60, gainDb: -1, pitch: [-0.6, 1.2] })],
    // A big valve amplifier: the switch snaps and the transformer lands with a deep thump and hums on.
    [all([toggle('panel_switch_01', 4), toggle('panel_switch_02', 10)], { durationMs: 260, fadeOutMs: 160, highpassHz: 120, gainDb: 0, pitch: [-1.5, 0] }),
      all([power('amplifier_power_on_01', 8)], { durationMs: 2300, fadeInMs: 1, fadeOutMs: 1100, highpassHz: 55, gainDb: -2, pitch: [0, 1.5] })],
    // A hard drive gets power: click, then its motor whines up to speed.
    [all([button('latching_button_01', 182)], { durationMs: 200, fadeOutMs: 100, highpassHz: 100, gainDb: [-3, -1] }),
      all([drive('deskstar_spin_up_01', 60)], { atMs: 40, durationMs: 3200, fadeInMs: 30, fadeOutMs: 800, highpassHz: 90, gainDb: [-1, 0], pitch: [0, 1.5] })],
    // A paper shredder's motor winds itself up.
    [all([toggle('rocker_switch_on_01', 10)], { durationMs: 250, fadeOutMs: 120, highpassHz: 90, gainDb: [-2, 0] }),
      all([power('shredder_motor_start_01', 100)], { atMs: 30, durationMs: 3200, fadeInMs: 60, fadeOutMs: 700, highpassHz: 50, gainDb: -4, pitch: [-0.4, 1.5] })],
  ] },
  'power-down': { designs: [
    // The breaker drops out and the server's fans run down.
    [all([power('big_breaker_off_01', 28)], { durationMs: 420, fadeOutMs: 200, pitch: [-0.8, 0.4] }),
      all([power('server_spin_down_01', 640)], { atMs: 10, durationMs: 3400, fadeInMs: 4, fadeOutMs: 900, highpassHz: 50, gainDb: -2, pitch: [-1, 0.4] })],
    // An office computer is switched off: its fan and disk sink together.
    [all([toggle('rocker_switch_off_01', 4)], { durationMs: 300, fadeOutMs: 160, highpassHz: 90, gainDb: [-3, -1] }),
      all([power('pc_shutdown_01', 420)], { atMs: 6, durationMs: 3000, fadeInMs: 4, fadeOutMs: 1200, highpassHz: 60, gainDb: -4, pitch: [-1, 0] })],
    // A big hard drive loses power: the heads clack home and its whine slides down.
    [all([drive('ultrastar_spin_down_01', 72)], { durationMs: 3400, fadeOutMs: 1100, highpassHz: 80, pitch: [-0.6, 1] }),
      all([power('external_disk_power_off_01', 20)], { durationMs: 130, fadeOutMs: 90, highpassHz: 60, gainDb: [-2, 0] })],
    // A rack of fans loses power.
    [all([power('main_breaker_4000_amp_01', 26)], { durationMs: 700, fadeOutMs: 350, gainDb: [-2, 0] }),
      all([power('server_fans_slowing_01', 700)], { atMs: 10, durationMs: 1900, fadeInMs: 4, fadeOutMs: 900, highpassHz: 60, gainDb: -4, pitch: [-1, 0] })],
  ] },
  'light-flicker': { designs: [
    // A fluorescent tube tries to start: tick, tick, tick, and it lights with a ping.
    [all([tube('tube_start_02', 140), tube('tube_start_02', 250)], { durationMs: 1300, fadeOutMs: 400, highpassHz: 90, pitch: [-0.5, 0.8] })],
    // A tube that stutters and buzzes on.
    [all([tube('switch_and_tube_start_02', 370), tube('switch_and_tube_start_01', 480)], { durationMs: 2000, fadeInMs: 4, fadeOutMs: 500, highpassHz: 90, pitch: [-0.4, 0.6] })],
    // A worn out neon tube blinks in fits over its own hum.
    [all([tube('neon_tube_flicker_01', 204), tube('neon_tube_flicker_01', 2228), tube('neon_tube_flicker_01', 988)], { durationMs: 1500, fadeOutMs: 300, highpassHz: 110, pitch: [-0.4, 0.6] })],
    // One bright ping from a dying tube, then the starter ticks.
    [all([tube('bad_tube_ticks_01', 26), tube('bad_tube_ticks_02', 56), tube('bad_tube_ticks_01', 2656)], { durationMs: 1100, fadeOutMs: 250, highpassHz: 120, pitch: [-0.5, 0.7] })],
    // Two quick tries and it lights.
    [all([tube('tube_start_01', 254), tube('tube_start_03', 22)], { durationMs: 1250, fadeOutMs: 400, highpassHz: 90, pitch: [-0.5, 0.8] })],
  ] },
  'fuse-blow': { designs: [
    // A flash and a bang from the fuse box, sparks spitting after it.
    [all([arc('flashover_bang_01', 10)], { durationMs: 750, holdMs: 40, decayMs: 170, fadeOutMs: 200, highpassHz: 70, pitch: [-1, 1] }),
      all([arc('spark_crackle_01', 432), arc('spark_crackle_02', 92), arc('spark_crackle_01', 180)], { atMs: 70, durationMs: 330, decayMs: 150, fadeOutMs: 60, gainDb: [-10, -7] })],
    // The wire burns through: a buzzing arc that dies in the room.
    [all([arc('flashover_bang_01', 10)], { durationMs: 90, fadeOutMs: 70, highpassHz: 200, gainDb: [-2, 0], pitch: [1, 3] }),
      all([arc('arc_burst_end_01', 400), arc('arc_burst_end_02', 350)], { durationMs: 1300, fadeInMs: 2, holdMs: 170, decayMs: 260, fadeOutMs: 300, highpassHz: 80, gainDb: -2 })],
    // Short circuit: a hard spark and the breaker slams out.
    [all([spark('taser_spark_05', 0), spark('taser_spark_01', 0), spark('taser_spark_03', 0)], { durationMs: 160, fadeOutMs: 60, gainDb: [-3, -1], pitch: [-3, 0] }),
      all([power('main_breaker_4000_amp_01', 26)], { atMs: 2, durationMs: 800, fadeOutMs: 400, gainDb: 0, pitch: [0, 1] }),
      all([power('big_breaker_off_01', 28)], { atMs: 2, durationMs: 160, fadeOutMs: 80, highpassHz: 300, gainDb: [-5, -3] })],
    // A flashover snaps off with a short tail.
    [all([arc('flashover_end_01', 520)], { durationMs: 1100, fadeInMs: 1, decayMs: 280, holdMs: 120, fadeOutMs: 300, highpassHz: 80, pitch: [-1, 1] }),
      all([spark('taser_spark_02', 0), spark('taser_spark_04', 0)], { durationMs: 80, fadeOutMs: 40, gainDb: [-3, -1] })],
  ] },
  'walkie-talkie': { designs: [
    // The talk button goes down, the set beeps and lets go with a click.
    [all([walkie('handheld_beep_and_release_01', 230)], { durationMs: 560, fadeOutMs: 160, highpassHz: 120, pitch: [-0.6, 0.6] })],
    // End of a message: hiss, a burst of squelch noise and silence.
    [all([walkie('squelch_tail_01', 0), walkie('squelch_tail_02', 12)], { durationMs: 620, fadeInMs: 1, fadeOutMs: 200, highpassHz: 150, pitch: [-0.5, 0.5] }),
      all([walkie('handheld_beep_and_release_01', 14)], { durationMs: 80, fadeOutMs: 40, highpassHz: 200, gainDb: [-4, -2] })],
    // Two beeps from a two-way radio.
    [all([walkie('motorola_double_beep_01', 0)], { durationMs: 235, fadeOutMs: 12, highpassHz: 200, pitch: [-0.6, 0.6] }),
      all([walkie('handheld_beep_and_release_01', 548)], { atMs: 226, durationMs: 230, fadeOutMs: 120, highpassHz: 200, gainDb: [-6, -4] })],
    // The channel opens for a moment and closes again.
    [all([walkie('handheld_beep_and_release_01', 14)], { durationMs: 80, fadeOutMs: 40, highpassHz: 200, gainDb: [-3, -1] }),
      all([walkie('open_channel_noise_01', 300), walkie('open_channel_noise_01', 1500), walkie('open_channel_noise_01', 2600)], { atMs: 8, durationMs: 420, fadeInMs: 2, fadeOutMs: 4, highpassHz: 200, gainDb: -7 }),
      all([walkie('toy_radio_burst_01', 8)], { atMs: 424, durationMs: 140, fadeInMs: 2, fadeOutMs: 20, highpassHz: 200, gainDb: [-3, -1] })],
  ] },
  'phone-pickup': { designs: [
    // The receiver comes off a heavy rotary phone and the hook springs up, its bell humming inside.
    [all([handset('rotary_pick_up_01', 38), handset('rotary_pick_up_03', 50), handset('rotary_pick_up_02', 92)], { durationMs: 620, fadeOutMs: 300, highpassHz: 90, pitch: [-0.7, 0.7] })],
    // A plastic handset rattles out of its cradle.
    [all([handset('wired_handset_pick_up_01', 96)], { durationMs: 560, fadeOutMs: 250, highpassHz: 80, pitch: [-0.7, 0.7] })],
    // Someone grabs an old black phone.
    [all([handset('black_phone_pick_up_01', 150)], { durationMs: 560, fadeOutMs: 220, highpassHz: 80, pitch: [-0.7, 0.7] })],
    // A quick answer, one short clatter.
    [all([handset('radio_play_pick_up_01', 34)], { durationMs: 330, fadeOutMs: 180, highpassHz: 90, pitch: [-0.7, 0.7] })],
  ] },
  'phone-hangup': { designs: [
    // The receiver is slammed down hard enough to ring the bell.
    [all([handset('rotary_slam_with_bell_01', 16)], { durationMs: 1700, fadeOutMs: 900, highpassHz: 60, pitch: [-0.7, 0.7] })],
    // A desk phone's handset drops into its cradle, end first.
    [all([handset('desk_phone_hang_up_01', 10)], { durationMs: 620, fadeOutMs: 260, highpassHz: 70, pitch: [-0.8, 0.8] })],
    // Put down in a hurry on a wired plastic phone.
    [all([handset('wired_handset_hang_up_02', 94), handset('wired_handset_hang_up_03', 38)], { durationMs: 460, fadeOutMs: 220, highpassHz: 80, pitch: [-0.7, 0.7] })],
    // A heavy rotary phone, put down firmly.
    [all([handset('rotary_hang_up_hard_01', 38), handset('rotary_hang_up_swift_01', 92)], { durationMs: 800, fadeOutMs: 420, highpassHz: 70, pitch: [-0.7, 0.7] })],
    // A post office phone, the handset rattling into place.
    [all([handset('fetap_hang_up_01', 10)], { durationMs: 620, fadeOutMs: 240, highpassHz: 80, pitch: [-0.7, 0.7] })],
  ] },
  'phone-dial': { designs: [
    // One number on a rotary dial: wound up with a finger, then it ticks back.
    [all([handset('dutch_phone_dial_four_01', 100), handset('dutch_phone_dial_four_02', 108), handset('dutch_phone_dial_four_03', 82)], { durationMs: 2050, fadeOutMs: 200, highpassHz: 80, pitch: [-0.5, 0.5] })],
    // An old American phone, softer and with a longer whirr.
    [all([handset('rotary_dial_five_01', 130), handset('rotary_dial_zero_01', 466)], { durationMs: 1650, fadeOutMs: 220, highpassHz: 80, pitch: [-0.5, 0.5] })],
    // A heavy dial clicking home, close by.
    [all([handset('heavy_phone_dial_01', 156), handset('heavy_phone_dial_02', 54), handset('heavy_phone_dial_03', 298)], { durationMs: 1380, fadeOutMs: 90, highpassHz: 120, pitch: [-0.5, 0.5] })],
    // A black desk phone with a loud governor.
    [all([handset('black_phone_dial_01', 40), handset('black_phone_dial_02', 1158)], { durationMs: 1560, fadeOutMs: 120, highpassHz: 80, pitch: [-0.5, 0.5] })],
  ] },
  'phone-vibrate': { designs: [
    // A phone buzzes twice on a wooden table.
    [all([vibrate('vibrate_wood_table_01', 0), vibrate('vibrate_wood_table_03', 30, { highpassHz: 150 })], { durationMs: 640, fadeOutMs: 30, highpassHz: 60, pitch: [-0.4, 0.4] }),
      all([vibrate('vibrate_wood_table_02', 28)], { atMs: 900, durationMs: 640, fadeOutMs: 30, highpassHz: 60 })],
    // One long buzz on a hollow desk.
    [all([vibrate('vibrate_desk_01', 66), vibrate('vibrate_desk_02', 70)], { durationMs: 1500, fadeOutMs: 350, highpassHz: 60, pitch: [-0.4, 0.4] })],
    // Rattling against a metal tin.
    [all([vibrate('vibrate_metal_tin_01', 22), vibrate('vibrate_metal_tin_02', 16), vibrate('vibrate_metal_tin_03', 28)], { durationMs: 1250, fadeOutMs: 200, highpassHz: 70, pitch: [-0.4, 0.4] })],
    // Twice on a glass top.
    [all([vibrate('vibrate_glass_table_01', 4), vibrate('vibrate_glass_table_03', 14)], { durationMs: 600, fadeOutMs: 30, highpassHz: 80, pitch: [-0.4, 0.4] }),
      all([vibrate('vibrate_glass_table_02', 24)], { atMs: 850, durationMs: 600, fadeOutMs: 30, highpassHz: 80 })],
  ] },
  'mouse-click': { designs: [
    // Press and release of an office mouse, crisp and dry.
    [all([mouse('office_mouse_click_02', 4), mouse('office_mouse_click_04', 4), mouse('office_mouse_click_03', 4), mouse('office_mouse_click_05', 4), mouse('office_mouse_click_06', 4)], { durationMs: 165, fadeOutMs: 40, highpassHz: 150, pitch: [-0.8, 0.8] })],
    // A heavier mouse with a deeper shell.
    [all([mouse('logitech_click_02', 7), mouse('logitech_click_01', 6), mouse('logitech_click_03', 8), mouse('logitech_click_04', 8)], { durationMs: 240, fadeOutMs: 60, highpassHz: 100, pitch: [-0.8, 0.8] })],
    // A soft click of a wheel mouse.
    [all([mouse('wheel_mouse_click_01', 8), mouse('wheel_mouse_click_04', 6), mouse('wheel_mouse_click_05', 8), mouse('wheel_mouse_click_03', 7), mouse('wheel_mouse_click_02', 9)], { durationMs: 230, fadeOutMs: 60, highpassHz: 120, pitch: [-0.8, 0.8] })],
  ] },
  'geiger-counter': { loopMs: 12000, designs: [
    // The probe sweeps over something hot: single clicks, a rush, and single clicks again.
    [bed(12000, [geiger('hotspot_sweep_01', 0), geiger('hotspot_sweep_01', 140)], { pitch: [-0.2, 0.2] })],
    // Clicks that come and go in bursts.
    [bed(12000, [geiger('ticking_erratic_01', 0), geiger('ticking_erratic_01', 2600)], { pitch: [-0.2, 0.3] })],
    // An old civil defence counter ticking steadily in a quiet room.
    [bed(12000, [geiger('civil_defence_counter_01', 0), geiger('civil_defence_counter_01', 2500)], { pitch: 0 }), bed(12000, [geiger('civil_defence_counter_01', 15000)], { gainDb: [-3, -1], pitch: 0 }), bed(12000, [geiger('civil_defence_counter_01', 8300)], { gainDb: [-3, -1], pitch: 0 })],
  ] },
  'cassette-insert': { designs: [
    // A cassette slides into a portable recorder and the door snaps shut on it.
    [all([cassette('marantz_cassette_slides_in_01', 112), cassette('marantz_cassette_slides_in_02', 50)], { durationMs: 440, fadeOutMs: 120, highpassHz: 90, gainDb: [-7, -5], pitch: [-0.6, 0.6] }),
      all([cassette('marantz_door_shut_01', 18)], { atMs: [330, 390], durationMs: 460, fadeOutMs: 220, highpassHz: 60, pitch: [-0.5, 0.5] })],
    // Pushed into a studio deck: tap, rattle, clunk.
    [all([cassette('tascam_cassette_insert_01', 264), cassette('tascam_cassette_insert_02', 216)], { durationMs: 1050, fadeOutMs: 260, highpassHz: 80, pitch: [-0.6, 0.6] })],
    // Loaded into a home stereo and pressed home.
    [all([cassette('home_deck_load_01', 144)], { durationMs: 850, fadeOutMs: 160, highpassHz: 80, pitch: [-0.6, 0.6] })],
    // A player's lid closes over the tape with two clicks.
    [all([cassette('player_insert_02', 730), cassette('player_insert_01', 94)], { durationMs: 850, fadeOutMs: 160, highpassHz: 90, pitch: [-0.6, 0.6] })],
  ] },
  'cassette-rewind': { designs: [
    // Key down, the reels whirr and tick, and the key pops up.
    [all([cassette('tascam_rewind_01', 24)], { durationMs: 1530, fadeOutMs: 30, highpassHz: 80 }),
      all([cassette('tascam_rewind_01', 2601)], { atMs: 1500, durationMs: 1150, fadeInMs: 30, fadeOutMs: 300, highpassHz: 80 })],
    // An automatic deck shifts its gears, spins the tape back and stops.
    [all([cassette('automatic_deck_rewind_01', 280)], { durationMs: 2000, fadeOutMs: 40, highpassHz: 80 }),
      all([cassette('automatic_deck_rewind_01', 3600)], { atMs: 1960, durationMs: 950, fadeInMs: 40, fadeOutMs: 350, highpassHz: 80 })],
    // A portable recorder winds back quickly and its key snaps up.
    [all([cassette('marantz_rewind_02', 72)], { durationMs: 1740, fadeInMs: 1, fadeOutMs: 60, highpassHz: 110, gainDb: -4, pitch: [-0.3, 0.6] }),
      all([cassette('marantz_stop_01', 10), cassette('marantz_stop_02', 8)], { atMs: 1690, durationMs: 420, fadeOutMs: 200, highpassHz: 60, pitch: [-0.5, 0.5] })],
    // The first deck again, a longer wind.
    [all([cassette('tascam_rewind_02', 28)], { durationMs: 2100, fadeOutMs: 30, highpassHz: 80, pitch: 0.3 }),
      all([cassette('tascam_rewind_02', 2289)], { atMs: 2070, durationMs: 1100, fadeInMs: 30, fadeOutMs: 300, highpassHz: 80, pitch: 0.3 })],
    // Shorter winds on both decks.
    [all([cassette('tascam_rewind_01', 24)], { durationMs: 1130, fadeOutMs: 30, highpassHz: 80, pitch: 0.5 }),
      all([cassette('tascam_rewind_01', 2601)], { atMs: 1100, durationMs: 1100, fadeInMs: 30, fadeOutMs: 300, highpassHz: 80, pitch: 0.5 })],
    [all([cassette('automatic_deck_rewind_01', 280)], { durationMs: 1440, fadeOutMs: 40, highpassHz: 80, pitch: -0.4 }),
      all([cassette('automatic_deck_rewind_01', 3600)], { atMs: 1400, durationMs: 950, fadeInMs: 40, fadeOutMs: 350, highpassHz: 80, pitch: -0.4 })],
  ] },
  'tape-stop': { designs: [
    // The stop key of a tape deck: a solid clunk and the works let go.
    [all([cassette('tascam_stop_01', 316), cassette('tascam_stop_03', 290), cassette('tascam_stop_02', 298), cassette('tascam_stop_04', 288)], { durationMs: 420, fadeOutMs: 200, highpassHz: 60, pitch: [-0.7, 0.7] }),
      all([cassette('marantz_stop_01', 10), cassette('marantz_stop_02', 8)], { atMs: 1, durationMs: 260, fadeOutMs: 140, highpassHz: 90, gainDb: [-4, -2] })],
    // A big lever on an old reel to reel recorder.
    [all([cassette('reel_recorder_stop_01', 26)], { durationMs: 520, fadeOutMs: 260, highpassHz: 55, pitch: [-0.8, 0.8] })],
    // A piano key on a tape recorder, pushed hard.
    [all([cassette('deck_button_hard_01', 7), cassette('deck_button_hard_02', 5), cassette('deck_button_hard_03', 3), cassette('deck_button_hard_04', 13)], { durationMs: 400, fadeOutMs: 180, highpassHz: 60, pitch: [-0.7, 0.7] })],
    // A cheap deck clacks and its door jumps loose.
    [all([cassette('home_deck_stop_01', 0)], { durationMs: 240, fadeOutMs: 90, highpassHz: 80, pitch: [-0.7, 0.7] }),
      all([cassette('marantz_stop_02', 8), cassette('marantz_stop_01', 10)], { atMs: 1, durationMs: 300, fadeOutMs: 150, highpassHz: 60, gainDb: [-3, -1] })],
  ] },
  'hard-drive': { loopMs: 12000, designs: [
    // An old drive being defragmented, its heads chattering without a pause.
    [bed(12000, [drive('defrag_clicks_01', 0), drive('defrag_clicks_02', 0), drive('defrag_clicks_01', 1700)], { highpassHz: 60, pitch: [-0.2, 0.2] })],
    // A nineties office PC at work, fan and disk together.
    [bed(12000, [drive('compaq_drive_01', 0), drive('compaq_drive_01', 3400)], { highpassHz: 140, pitch: [-0.4, 0.2] })],
    // One seek after another on a fast drive.
    [bed(12000, [drive('deskstar_seeks_01', 0), drive('deskstar_seeks_01', 1900)], { highpassHz: 60, pitch: [-0.4, 0] })],
  ] },
  'server-room': { loopMs: 12000, designs: [
    // Between the racks of a machine room, fans on both sides.
    wide(12000, [room('machine_room_fans_01', 0)], [room('machine_room_fans_01', 1500)], { highpassHz: 40, pitch: [-0.4, 0] }),
    // A data centre, lower and wider.
    wide(12000, [room('data_centre_01', 0)], [room('data_centre_01', 1500)], { highpassHz: 40, pitch: [-0.4, 0] }),
    // A small server room with an electric buzz over its fans.
    wide(12000, [room('server_room_buzz_01', 0)], [room('server_room_buzz_01', 1500)], { highpassHz: 40, pitch: [-0.4, 0] }),
    // Right next to one roaring rack.
    [bed(12000, [room('rack_fans_roar_01', 0), room('rack_fans_roar_01', 1500)], { highpassHz: 50, pitch: [-0.6, 0.3] })],
  ] },
  'smoke-detector-beep': { designs: [
    // The alarm in a hallway: two beeps, ringing off the walls.
    [all([smoke('smoke_alarm_beeps_01', 46), smoke('smoke_alarm_beeps_02', 56), smoke('smoke_alarm_beeps_03', 74)], { durationMs: 2050, fadeOutMs: 400, highpassHz: 300, pitch: [-0.4, 0.4] })],
    // The single chirp of a smoke detector that wants a new battery.
    [all([smoke('low_battery_chirp_02', 10), smoke('low_battery_chirp_01', 90), smoke('low_battery_chirp_03', 36)], { durationMs: 340, fadeOutMs: 160, highpassHz: 400, pitch: [-0.4, 0.4] })],
    // The test button held down: two dry beeps close to the ear.
    [all([smoke('smoke_detector_test_01', 1068), smoke('smoke_detector_test_02', 1080)], { durationMs: 1640, fadeOutMs: 60, highpassHz: 300, pitch: [-0.4, 0.4] })],
  ] },
  'intercom-buzz': { designs: [
    // The door buzzer of an apartment house, one rough buzz.
    [all([intercom('apartment_buzzer_01', 40)], { durationMs: [620, 900], fadeOutMs: 25, highpassHz: 90, pitch: [-0.5, 0.5] })],
    // The handset by the door rings with a warbling tone.
    [all([intercom('moscow_intercom_ring_01', 44), intercom('moscow_intercom_ring_02', 124), intercom('moscow_intercom_ring_03', 186)], { durationMs: 860, fadeOutMs: 200, highpassHz: 200, pitch: [-0.4, 0.4] })],
    // Someone leans on the bell downstairs, and the tone cuts off with a click.
    [all([intercom('apartment_bell_tone_01', 18), intercom('apartment_bell_tone_02', 12)], { durationMs: 480, fadeOutMs: 6, highpassHz: 200, gainDb: -2 }),
      all([intercom('apartment_bell_tone_01', 1290)], { atMs: 474, durationMs: 450, fadeInMs: 6, fadeOutMs: 200, highpassHz: 200, gainDb: -2 })],
  ] },
  'barcode-beep': { designs: [
    // A cash desk scanner, one clean beep with the shop's echo.
    [all([scanner('cash_desk_beep_01', 12)], { durationMs: 340, fadeOutMs: 180, highpassHz: 500, pitch: [-0.5, 0.5] })],
    // A handheld library scanner, higher and shorter.
    [all([scanner('library_scanner_beep_01', 14)], { durationMs: 170, fadeOutMs: 90, highpassHz: 900, pitch: [-0.5, 0.5] })],
    // A market till, a short dull beep.
    [all([scanner('market_scanner_beep_02', 20), scanner('market_scanner_beep_03', 16), scanner('market_scanner_beep_01', 26)], { durationMs: 110, fadeOutMs: 20, highpassHz: 300, pitch: [-0.5, 0.5] })],
  ] },
  'morse-code': { designs: [
    // S O S on an electronic keyer.
    [all([morse('sos_keyer_01', 12), morse('sos_keyer_02', 14), morse('sos_keyer_03', 16), morse('sos_keyer_04', 22)], { durationMs: 1520, fadeOutMs: 120, highpassHz: 250, pitch: [-0.8, 0.8] })],
    // Short, long on the key of an old ship, its contacts clicking.
    [all([morse('ship_key_dit_dah_01', 8)], { durationMs: 885, fadeOutMs: 60, highpassHz: 250, pitch: 0 }),
      all([morse('ship_key_dit_dah_02', 18)], { atMs: 830, durationMs: 1050, fadeInMs: 50, fadeOutMs: 160, highpassHz: 250, pitch: 0 })],
    // A hand keyed station heard through the noise of short wave.
    [all([morse('shortwave_straight_key_01', 20), morse('shortwave_straight_key_02', 20), morse('shortwave_straight_key_03', 20)], { durationMs: 1900, fadeInMs: 3, fadeOutMs: 120, highpassHz: 250, pitch: [-0.6, 0.6] })],
  ] },
  'radio-tune': { designs: [
    // Turning the knob of a shortwave radio: the whistle of a station swoops down and up again.
    [all([tuning('shortwave_whistle_sweep_01', 60), tuning('shortwave_whistle_sweep_03', 60), tuning('shortwave_whistle_sweep_05', 340), tuning('shortwave_whistle_sweep_07', 60), tuning('shortwave_whistle_sweep_02', 1000)], { durationMs: 2150, fadeInMs: 6, fadeOutMs: 160, highpassHz: 110, pitch: [-0.4, 0.4] })],
    // The wheel of a pocket FM radio: hiss that ducks and gulps as stations fly past.
    [all([tuning('fm_wheel_01', 700), tuning('fm_wheel_02', 200), tuning('fm_wheel_03', 260)], { durationMs: 1450, fadeInMs: 6, fadeOutMs: 120, highpassHz: 140, pitch: [-0.4, 0.6] })],
    // An old set scratches across the band and catches a squealing carrier.
    [all([tuning('old_radio_band_01', 420), tuning('old_radio_band_01', 200)], { durationMs: 2000, fadeInMs: 6, fadeOutMs: 200, highpassHz: 160, pitch: [-0.4, 0.4] })],
    // A flip across the FM dial with a mobile phone beating into it.
    [all([tuning('car_radio_flip_01', 20), tuning('car_radio_flip_01', 230)], { durationMs: 1850, fadeInMs: 4, fadeOutMs: 120, highpassHz: 120, pitch: [-0.4, 0.6] })],
  ] },
  'modem': { designs: [
    // Two modems meet: answer tones, two hard buzzes, then the rush of data.
    [all([modem('modem_handshake_01', 90), modem('modem_handshake_01', 1035)], { durationMs: 4300, fadeInMs: 3, fadeOutMs: 500, highpassHz: 120, pitch: [-0.3, 0.3] })],
    // A 14k modem heard through the case: warble, chirps and a roaring carrier.
    [all([modem('modem_handshake_02', 125), modem('modem_handshake_02', 715)], { durationMs: 3500, fadeInMs: 3, fadeOutMs: 500, highpassHz: 160, pitch: [-0.3, 0.3] })],
    // The tinny speaker of a laptop modem, thin beeps and buzzes.
    [all([modem('modem_handshake_04', 100), modem('modem_handshake_03', 2230), modem('modem_handshake_03', 240)], { durationMs: 3500, fadeInMs: 3, fadeOutMs: 450, highpassHz: 300, lowpassHz: 4000, pitch: [-0.4, 0.2] })],
  ] },
  'computer-fan': { loopMs: 9000, designs: [
    // A worn fan in an old PC, its bearing buzzing along.
    [bed(9000, [room('buzzing_pc_fan_01', 100), room('buzzing_pc_fan_01', 2300), room('buzzing_pc_fan_01', 4200)], { highpassHz: 60, pitch: [-0.39, 0.19] })],
    // An office PC under the desk.
    [bed(9000, [room('office_computer_running_01', 0), room('office_computer_running_01', 2500)], { highpassHz: 50, pitch: [-0.17, 0.19] })],
    // A gaming computer moving a lot of air.
    [bed(9000, [room('gaming_computer_hum_01', 140), room('gaming_computer_hum_01', 420)], { highpassHz: 50, pitch: [-0.1, 0] })],
  ] },
  'electric-hum': { loopMs: 7500, designs: [
    // The cooling unit of a walk-in fridge, a rough buzz in sheet metal.
    [bed(7500, [hum('walk_in_fridge_buzz_01', 100), hum('walk_in_fridge_buzz_01', 4300)], { highpassHz: 60, pitch: [-0.2, 0.2] })],
    // A public address horn with the mains leaking into it.
    [bed(7500, [hum('tannoy_mains_hum_01', 0), hum('tannoy_mains_hum_01', 60)], { highpassHz: 130, pitch: [-0.3, 0] })],
    // Hum behind a cabinet door, uneven and dusty.
    [bed(7500, [hum('cabinet_hum_01', 2140), hum('cabinet_hum_01', 200), hum('cabinet_hum_01', 3900)], { highpassHz: 60, pitch: [-0.25, 0.1] })],
  ] },
  'transformer-hum': { loopMs: 12000, designs: [
    // A big transformer beside a canal, a grainy electric buzz.
    [bed(12000, [hum('canal_transformer_01', 0), hum('canal_transformer_01', 700)], { highpassHz: 220, pitch: 0 })],
    // A studio's power transformer close up, deep and heavy.
    [bed(12000, [hum('studio_transformer_01', 2540), hum('studio_transformer_01', 300)], { highpassHz: 60, pitch: [-0.04, 0] })],
    // The transformer box of a village at night, its casing trembling. The second layer is the same moment without its low end, so it still speaks on small speakers.
    [bed(12000, [hum('night_transformer_box_01', 60)], { highpassHz: 60, pitch: 0 }), bed(12000, [hum('night_transformer_box_01', 60)], { highpassHz: 320, gainDb: -6, pitch: 0 })],
  ] },
  'neon-buzz': { loopMs: 10000, designs: [
    // A dying neon tube that keeps going out and flashing back.
    [bed(10000, [tube('neon_tube_flicker_01', 1700), tube('neon_tube_flicker_01', 3500)], { highpassHz: 90, pitch: [-0.3, 0.3] })],
    // A neon lamp on the wall, low and warm.
    [bed(10000, [neon('neon_lamp_hum_01', 1820), neon('neon_lamp_hum_01', 70)], { highpassHz: 60, pitch: [-0.35, 0.37] })],
    // A lamp whose tube won't settle: the low hum with small hard ticks in the glass.
    [bed(10000, [neon('neon_lamp_hum_01', 900), neon('neon_lamp_hum_01', 2600)], { highpassHz: 90, gainDb: -9, pitch: [0.8, 1.2] }), bed(10000, [tube('neon_tube_flicker_01', 2600), tube('neon_tube_flicker_01', 900)], { highpassHz: 1200, gainDb: 0, pitch: [-1.2, -0.8] })],
  ] },
  'tv-static': { loopMs: 9000, designs: [
    // An old tube television without a signal: rough, buzzing snow that shifts as the picture drifts.
    [bed(9000, [tv('old_tube_tv_static_01', 1160), tv('old_tube_tv_static_01', 8260)], { highpassHz: 90, lowpassHz: 11000, pitch: [-0.1, 0.2] })],
    // The cable is pulled out of a cheap set, a boxy hiss from its small speaker.
    [all([tv('tv_cable_pulled_static_01', 0), tv('tv_cable_pulled_static_01', 60)], { durationMs: 4650, fadeInMs: 20, fadeOutMs: 300, highpassHz: 120, pitch: [-0.1, 0.1] }),
      all([tv('tv_cable_pulled_static_01', 20)], { atMs: 4350, durationMs: 4650, reverse: true, fadeInMs: 300, fadeOutMs: 300, highpassHz: 120, pitch: [-0.1, 0.1] }),
      all([tv('tv_cable_pulled_static_01', 2900)], { atMs: 8700, durationMs: 1700, fadeInMs: 300, fadeOutMs: 20, highpassHz: 120, pitch: 0 })],
    // Off the air after midnight, a soft wide rush.
    [bed(9000, [tv('tv_off_air_noise_01', 0), tv('tv_off_air_noise_01', 600)], { highpassHz: 60, pitch: [-0.4, 0.1] })],
    // Bright digital era snow.
    [bed(9000, [tv('tv_static_01', 0), tv('tv_static_01', 600)], { highpassHz: 60, pitch: [-0.4, 0.1] })],
  ] },
  'microphone-feedback': { designs: [
    // A stage microphone is knocked and squeals for a moment.
    [all([feedback('sm58_tap_feedback_03', 62, { durationMs: 700 }), feedback('sm58_tap_feedback_04', 500, { durationMs: 900 }), feedback('sm58_tap_feedback_06', 158, { durationMs: 760 })], { fadeInMs: 1, fadeOutMs: 160, highpassHz: 110, pitch: [-0.8, 0.4] })],
    // A megaphone held too close whoops up and is let go.
    [all([feedback('megaphone_feedback_03', 290), feedback('megaphone_feedback_06', 360), feedback('megaphone_feedback_01', 370), feedback('megaphone_feedback_04', 250), feedback('megaphone_feedback_05', 230)], { durationMs: 520, fadeInMs: 4, fadeOutMs: 80, highpassHz: 200, pitch: [-0.8, 0.8] })],
    // A low howl builds in the room and its overtones slide down.
    [all([feedback('low_feedback_howl_01', 960), feedback('low_feedback_howl_01', 1500)], { durationMs: 1700, fadeInMs: 6, fadeOutMs: 300, highpassHz: 240, pitch: [-0.5, 0.8] })],
  ] },
};
