// Transitions for video editing: whooshes, swipes and material wipes. Every one is layered from CC0 recordings of things that really moved.
// Each take is placed so that its loudest moment lands on the same millisecond in every seed. An editor puts that moment on the cut.
// Loudest moment and length of every recording, in ms from the start of the file.
const TAKES = {
  '/edits-orchestra-drum/bass_drum_fff_01': [10, 5425], '/edits-wall-slam/concrete_wall_slam_01': [8, 3018], '/edits-wall-slam/concrete_wall_slam_02': [7, 1120], '/edits-echo-bang/echo_bang_01': [9, 2462], '/edits-echo-bang/echo_bang_02': [9, 2504], '/edits-echo-bang/echo_bang_03': [8, 2539],
  '/edits-lightning/lightning_strike_01': [9, 5173], '/music-war-drum/large_bass_drum_01': [7, 3506], '/edits-firework/firework_crack_01': [9, 2370], '/edits-firework/firework_crack_04': [10, 1380], '/edits-firework/firework_crack_05': [11, 1248],
  '/music-cymbals/studio_crash_01': [259, 5410], '/music-cymbals/stick_crash_01': [39, 4986], '/music-cymbals/china_cymbal_01': [157, 4002], '/signals-radio-tuning/fm_wheel_01': [1010, 2200], '/signals-radio-tuning/fm_wheel_02': [460, 2600],
  '/signals-radio-tuning/fm_wheel_03': [500, 1800],
  '/doors-metal-door/heavy_metal_door_close_b_02': [12, 2194], '/palm-on-rock/palm_on_rock_01': [10, 166], '/ruin-drum/oil_tank_boom_03': [21, 2200], '/sports-firework/burst_j1': [3, 699], '/sports-firework/burst_l1': [10, 4000],
  '/sports-firework/burst_p3': [19, 2600], '/trains-pass-by/express_pass_close_01': [2400, 16000], '/trains-pass-by/passenger_pass_close_01': [4550, 13500], '/trains-pass-by/steam_pass_flying_scotsman_01': [6000, 11000], '/vehicles-jet-pass/eurofighter_pass_01': [2970, 5900],
  '/vehicles-jet-pass/eurofighter_pass_02': [2095, 5900], '/vehicles-jet-pass/tiger_f5_pass_01': [2800, 5950], '/water-bucket/bucket_floor_1': [305, 3430], '/water-bucket/bucket_floor_3': [785, 3570], '/water-bucket/bucket_floor_4': [345, 4220],
  '/water-bucket/bucket_floor_5': [255, 4599], '/water-dive/cannonball_2': [1130, 2600], '/water-dive/cannonball_3': [415, 2670], '/water-sail/sail_flap_1': [150, 650], '/water-sail/sail_flap_3': [140, 620],
  '/water-sail/sail_flap_7': [105, 620], '/water-surface/dunk_1': [255, 840], '/water-surface/dunk_3': [335, 880], '/water-surface/dunk_5': [200, 910], '/water-surface/rise_1': [230, 2100],
  '/water-waves-beach/pebble_beach_1': [8325, 15100], '/water-waves-beach/pebble_beach_2': [4300, 15099], '/water-waves-beach/surf_2': [4050, 15100], '/weather-wind-gust/wind_gust_corridor_01': [2895, 5900], '/weather-wind-gust/wind_gust_corridor_02': [3180, 5900],
  '/weather-wind-gust/wind_gust_hard_01': [1450, 3400], '/weather-wind-gust/wind_gust_hard_02': [640, 4600], '/weather-wind-gust/wind_gust_window_01': [1615, 5900], '/weather-wind-gust/wind_gust_window_02': [1615, 5900], '/wooden-chest/wooden_chest_full_lid_close_01': [125, 736],
  '/wooden-chest/wooden_chest_full_lid_close_02': [130, 638], 'air/mic_over_vent_01': [665, 1225], 'air/mic_over_vent_02': [590, 1487], 'air/mic_over_vent_03': [800, 1463], 'air/mic_over_vent_04': [325, 1125],
  'air/mic_over_vent_06': [425, 1425], 'air/tube_suck_01': [1500, 1700], 'air/wind_gust_short_01': [1500, 2600], 'camera/compact_camera_shutter_01': [50, 450], 'camera/compact_camera_shutter_02': [60, 460],
  'camera/compact_camera_wind_01': [80, 580], 'camera/compact_camera_wind_02': [80, 530], 'camera/compact_camera_wind_03': [80, 500], 'camera/digital_camera_shutter_01': [100, 500], 'camera/film_camera_lever_01': [200, 550],
  'camera/film_camera_lever_02': [200, 550], 'camera/film_camera_lever_03': [200, 550], 'camera/film_camera_lever_04': [200, 550], 'camera/film_camera_shutter_a_01': [120, 620], 'camera/film_camera_shutter_a_02': [200, 600],
  'camera/film_camera_shutter_b_01': [120, 570], 'camera/film_camera_shutter_b_02': [120, 560], 'camera/film_camera_shutter_b_03': [120, 540], 'cloth/blanket_shake_01': [500, 781], 'cloth/blanket_shake_02': [450, 800],
  'cloth/blanket_shake_03': [450, 1050], 'cloth/blanket_shake_06': [500, 1000], 'cloth/blanket_shake_09': [560, 1060], 'cloth/blanket_shake_10': [520, 1020], 'cloth/body_movement_air_01': [145, 705],
  'cloth/curtain_draw_02': [700, 1100], 'cloth/curtain_draw_03': [600, 1050], 'cloth/curtain_draw_04': [500, 900], 'cloth/curtain_sweep_01': [454, 974], 'cloth/jacket_swing_02': [350, 750],
  'cloth/jacket_swing_03': [300, 700], 'cloth/jacket_swing_04': [350, 750], 'cloth/jacket_swing_05': [300, 700], 'cloth/jacket_swing_06': [300, 700], 'cloth/leather_jacket_swing_01': [250, 600],
  'cloth/leather_jacket_swing_02': [300, 650], 'cloth/shirt_swish_01': [300, 800], 'cloth/shirt_swish_03': [300, 800], 'cloth/shirt_swish_05': [350, 800], 'cloth/shirt_swish_06': [350, 850],
  'cloth/tshirt_shake_02': [250, 455], 'cloth/tshirt_shake_03': [250, 550], 'cloth/tshirt_shake_04': [250, 550], 'cloth/tshirt_shake_05': [250, 550], 'cloth/umbrella_flap_05': [320, 650],
  'cloth/umbrella_flap_06': [300, 650], 'cloth/umbrella_flap_08': [300, 650], 'cloth/umbrella_flap_09': [320, 670], 'film/film_projector_16mm_01': [420, 1320], 'film/film_projector_8mm_01': [700, 1300],
  'film/super8_projector_01': [580, 1480], 'film/super8_projector_02': [1000, 1850], 'fire/alcohol_flame_01': [250, 700], 'fire/alcohol_flame_02': [250, 700], 'fire/alcohol_flame_03': [250, 700],
  'fire/alcohol_flame_04': [250, 700], 'fire/fireball_burst_01': [250, 750], 'fire/fireball_burst_02': [250, 750], 'fire/fireball_burst_04': [300, 800], 'fire/torch_swing_02': [450, 1150],
  'fire/torch_swing_03': [450, 1150], 'fire/torch_swing_04': [450, 1150], 'fire/torch_swing_05': [450, 1150], 'fire/torch_swing_06': [700, 1500], 'fire/torch_swing_07': [1000, 1900],
  'metal/knife_on_steel_02': [300, 700], 'metal/knife_on_steel_03': [300, 700], 'metal/knife_on_steel_04': [300, 800], 'metal/knife_sharpen_01': [200, 500], 'metal/knife_sharpen_02': [200, 450],
  'metal/sabre_sheath_01': [600, 1100], 'metal/sword_sheath_01': [400, 850], 'metal/sword_sheath_02': [450, 800], 'metal/tape_measure_retract_02': [250, 500], 'metal/tape_measure_retract_03': [250, 500],
  'metal/tape_measure_retract_04': [560, 760], 'metal/venetian_blind_drop_02': [180, 780], 'metal/venetian_blind_drop_03': [200, 700], 'metal/venetian_blind_drop_04': [140, 520], 'paper/book_page_turn_01': [200, 580],
  'paper/book_page_turn_02': [200, 580], 'paper/book_page_turn_03': [220, 580], 'paper/book_page_turn_04': [210, 590], 'paper/book_page_turn_05': [300, 720], 'paper/book_page_turn_06': [420, 820],
  'paper/book_page_turn_07': [220, 640], 'paper/book_page_turn_08': [250, 630], 'paper/book_page_turn_09': [250, 630], 'paper/book_page_turn_10': [250, 630], 'paper/book_page_turn_11': [250, 630],
  'paper/envelope_slide_01': [450, 800], 'paper/paper_map_open_03': [250, 550], 'paper/paper_map_open_04': [200, 600], 'paper/paper_map_open_05': [200, 600], 'paper/paper_slide_01': [1250, 1550],
  'paper/paper_stack_throw_01': [550, 1450], 'paper/paper_stack_throw_02': [500, 1200], 'paper/paper_stack_throw_03': [450, 850], 'paper/paper_stack_throw_06': [120, 470], 'paper/paper_swipe_01': [290, 664],
  'paper/paper_wave_01': [250, 650], 'paper/paper_wave_02': [250, 700], 'paper/paper_wave_03': [250, 700], 'paper/paper_wave_08': [250, 650], 'paper/stiff_paper_sweep_02': [300, 800],
  'paper/stiff_paper_sweep_03': [350, 650], 'paper/stiff_paper_sweep_04': [250, 950], 'slide/cardboard_box_rub_01': [320, 800], 'slide/cardboard_box_rub_02': [500, 750], 'slide/cardboard_box_rub_04': [400, 680],
  'slide/cardboard_box_rub_05': [400, 780], 'slide/cardboard_box_rub_06': [480, 830], 'slide/shower_curtain_pull_01': [250, 750], 'slide/sliding_door_open_01': [500, 1100], 'slide/sliding_door_rail_02': [320, 1020],
  'slide/sliding_door_rail_03': [450, 1050], 'static/long_wave_static_01': [230, 650], 'static/long_wave_static_02': [260, 610], 'static/long_wave_static_03': [150, 450], 'static/medium_wave_static_01': [300, 700],
  'static/medium_wave_static_02': [250, 550], 'static/medium_wave_static_03': [350, 850], 'static/speaker_crackle_01': [250, 600], 'static/speaker_crackle_02': [250, 600], 'static/walkie_talkie_burst_01': [60, 160],
  'swing/bamboo_swish_01': [170, 670], 'swing/bamboo_swish_02': [150, 390], 'swing/bamboo_swish_03': [180, 580], 'swing/beach_bat_fan_01': [250, 500], 'swing/beach_bat_fan_02': [250, 500],
  'swing/bullroarer_turn_01': [310, 640], 'swing/bullroarer_turn_02': [310, 640], 'swing/bullroarer_turn_03': [310, 650], 'swing/bullroarer_turn_04': [310, 640], 'swing/bullroarer_turn_06': [210, 440],
  'swing/bullroarer_turn_07': [210, 440], 'swing/bullroarer_turn_08': [210, 440], 'swing/bullroarer_turn_09': [210, 440], 'swing/bullroarer_turn_10': [210, 440], 'swing/bullroarer_whirl_01': [900, 1600],
  'swing/bullroarer_whirl_02': [900, 1600], 'swing/bullroarer_whirl_03': [900, 1600], 'swing/cane_swing_02': [220, 570], 'swing/cane_swing_03': [220, 570], 'swing/cane_swing_04': [220, 570],
  'swing/cane_swing_05': [220, 570], 'swing/cardboard_throw_01': [187, 437], 'swing/cheese_grater_swish_01': [250, 650], 'swing/cheese_grater_swish_02': [250, 650], 'swing/cheese_grater_swish_03': [250, 650],
  'swing/coat_hanger_swing_01': [90, 320], 'swing/coat_hanger_swing_02': [140, 430], 'swing/coat_hanger_swing_03': [150, 450], 'swing/coat_hanger_swing_04': [160, 440], 'swing/coat_hanger_swing_05': [150, 450],
  'swing/door_swing_air_01': [350, 750], 'swing/door_swing_air_02': [180, 580], 'swing/door_swing_air_03': [350, 800], 'swing/fishing_rod_swish_01': [250, 600], 'swing/fishing_rod_swish_02': [300, 650],
  'swing/fishing_rod_swish_04': [300, 650], 'swing/fishing_rod_swish_05': [300, 650], 'swing/fishing_rod_swish_06': [300, 600], 'swing/fishing_rod_swish_07': [300, 700], 'swing/fishing_rod_swish_08': [300, 700],
  'swing/fishing_rod_swish_09': [300, 600], 'swing/flyswatter_swish_01': [100, 450], 'swing/flyswatter_swish_02': [100, 450], 'swing/flyswatter_swish_03': [100, 450], 'swing/flyswatter_swish_04': [100, 450],
  'swing/flyswatter_swish_05': [100, 450], 'swing/golf_club_swing_01': [300, 560], 'swing/golf_club_swing_02': [350, 850], 'swing/golf_club_swing_03': [350, 650], 'swing/plastic_gutter_swish_01': [220, 550],
  'swing/plastic_gutter_swish_03': [220, 550], 'swing/plastic_gutter_swish_04': [220, 550], 'swing/plastic_gutter_swish_05': [220, 550], 'swing/plastic_gutter_swish_06': [220, 550], 'swing/plastic_hanger_swish_01': [100, 400],
  'swing/plastic_hanger_swish_02': [100, 400], 'swing/plastic_hanger_swish_03': [100, 400], 'swing/plastic_hanger_swish_04': [100, 400], 'swing/plastic_hanger_swish_05': [100, 330], 'swing/plastic_pipe_swoosh_01': [250, 600],
  'swing/plastic_pipe_swoosh_02': [250, 600], 'swing/plastic_pipe_swoosh_03': [250, 550], 'swing/plastic_pipe_swoosh_04': [250, 600], 'swing/plastic_pipe_swoosh_05': [250, 600], 'swing/plastic_rod_spin_01': [900, 1600],
  'swing/plastic_rod_spin_02': [900, 1600], 'swing/plastic_rod_spin_03': [1000, 1500], 'swing/plastic_rod_whip_01': [200, 500], 'swing/plastic_rod_whip_02': [220, 470], 'swing/plastic_rod_whip_03': [250, 550],
  'swing/plastic_rod_whip_05': [250, 400], 'swing/plastic_rod_whip_06': [200, 500], 'swing/racket_swing_04': [250, 550], 'swing/rope_whirl_01': [1500, 2100], 'swing/skipping_rope_turns_01': [1100, 2100],
  'swing/skipping_rope_turns_03': [1200, 2100], 'swing/slotted_spoon_swish_01': [250, 650], 'swing/slotted_spoon_swish_02': [250, 650], 'swing/slotted_spoon_swish_03': [250, 650], 'swing/slotted_spoon_swish_05': [250, 600],
  'swing/spiral_hose_swish_01': [400, 820], 'swing/spiral_hose_swish_02': [400, 900], 'swing/spiral_hose_swish_03': [450, 1000], 'swing/spiral_hose_swish_04': [450, 1050], 'swing/spiral_hose_swish_05': [450, 1000],
  'swing/spiral_hose_swish_06': [450, 1050], 'swing/spiral_hose_swish_07': [500, 1100], 'swing/spiral_hose_swish_08': [384, 1034], 'swing/spiral_hose_swish_09': [450, 1050], 'swing/spiral_hose_swish_10': [600, 1300],
  'swing/spiral_hose_swish_11': [600, 1300], 'swing/stick_swish_01': [130, 490], 'swing/stick_whirl_01': [900, 1350], 'swing/stick_whirl_02': [900, 1350], 'swing/tennis_racket_swing_01': [160, 460],
  'swing/tennis_racket_swing_02': [160, 460], 'swing/tennis_racket_swing_03': [160, 460], 'swing/tennis_racket_swing_04': [160, 460], 'swing/tube_swing_01': [159, 209], 'swing/tube_swing_02': [230, 400],
  'tape/cassette_deck_key_01': [60, 290], 'tape/cassette_deck_stop_a_01': [500, 950], 'tape/cassette_deck_stop_b_01': [700, 1120], 'tape/cassette_deck_stop_b_02': [700, 1150], 'tape/cassette_rewind_01': [900, 2600],
  'tape/cassette_rewind_02': [900, 2300], 'tape/reel_to_reel_key_01': [60, 560], 'tape/reel_to_reel_rewind_01': [1600, 3400], 'tape/reel_to_reel_rewind_02': [1300, 3000], 'tape/reel_to_reel_stop_01': [700, 1300],
  'tape/tape_deck_key_01': [60, 610], 'tape/tape_deck_rewind_01': [1200, 2950], 'vehicle/car_pass_country_road_01': [2500, 5000], 'vehicle/car_pass_fast_01': [2200, 3700], 'vehicle/car_pass_wet_road_01': [2500, 4700],
  'vehicle/electric_train_pass_01': [2600, 5600], 'vehicle/hawk_jet_low_pass_01': [1850, 4850], 'vehicle/ice_train_pass_close_01': [822, 3822], 'vehicle/long_haul_train_pass_01': [2600, 5600], 'vehicle/motorcycle_pass_01': [1500, 3000],
  'vehicle/mountain_bike_pass_01': [1700, 3400], 'vehicle/skate_scooter_pass_01': [1700, 3300], 'vehicle/ski_pass_01': [700, 2200], 'vehicle/ski_pass_02': [1300, 3200], 'vehicle/small_motorbike_pass_01': [2200, 4200],
  'vehicle/snowboard_pass_01': [1500, 3500], 'vehicle/sports_bike_pass_01': [1800, 3600], 'water/water_flick_01': [200, 500], 'water/water_flick_03': [200, 500], 'water/water_flick_04': [200, 500],
  'zip/backpack_zip_01': [420, 750], 'zip/backpack_zip_02': [380, 710], 'zip/large_zip_01': [1250, 1500], 'zip/rope_on_rope_01': [200, 395], 'zip/rope_on_rope_02': [160, 360],
  'zip/rope_on_rope_03': [120, 260],
};
// Names that start with a slash are recordings the library already had.
// One layer whose loudest moment lands `peak` ms after the sound starts, at any pitch or slide. `length` is the longest it may last.
const move = (peak, length) => (id, options = {}) => {
  const { pitch = 0, pitchTo = pitch, reverse, rise = 0.9, fall = 0.7, at = 0, decay = 0.6 * (length - peak), top = TAKES[id][0], ...rest } = options;
  const size = TAKES[id][1], a = 2 ** (pitch / 12), b = 2 ** (pitchTo / 12), k = Math.log(b / a);
  const inFile = reverse ? size - top : top, lead = peak + at;
  // Milliseconds of recording played after t ms of a layer that lasts n ms.
  const played = (t, n) => (k ? n * a * (Math.exp(k * t / n) - 1) / k : a * t);
  let wait = 0, n = length + at, start = 0;
  for (let i = 0; i < 40; i++) {
    start = inFile - played(lead - wait, n);
    if (start < 0) { wait += -start / a; n = length + at - wait; start = 0; continue; }
    const spare = size - start - played(n, n);
    if (spare < 0) n += spare / b;
  }
  const used = played(n, n);
  return { source: id[0] === '/' ? `cc0${id}.flac` : `cc0/transitions-${id}.flac`, startMs: Math.max(0, Math.round((reverse ? size - start - used : start) * 10) / 10), ...(wait > 0.5 && { atMs: Math.round(wait * 10) / 10 }),
    durationMs: Math.floor(n), ...(pitch && { pitch }), ...(k && { pitch, pitchTo }), ...(reverse && { reverse }),
    fadeInMs: Math.max(2, Math.round((lead - wait) * rise)), fadeOutMs: Math.max(4, Math.round((n - lead + wait) * fall)), ...(decay && { holdMs: Math.round(lead - wait), decayMs: Math.round(decay) }), ...rest };
};
// A click, slam or shutter: starts just before its attack instead of fading in.
const hit = (peak, length, lead = 8) => (id, { pitch = 0, top = TAKES[id][0], at = 0, ...rest } = {}) => {
  const rate = 2 ** (pitch / 12), before = Math.min(lead, top / rate);
  return { source: id[0] === '/' ? `cc0${id}.flac` : `cc0/transitions-${id}.flac`, startMs: Math.max(0, Math.round(top - before * rate)), atMs: Math.round(peak + at - before),
    durationMs: Math.floor(Math.min(length, (TAKES[id][1] - top) / rate + before)), ...(pitch && { pitch }), fadeInMs: 1, fadeOutMs: Math.round(length * 0.5), ...rest };
};
const pool = (make, ids, options = {}) => ids.map(id => (Array.isArray(id) ? make(id[0], { ...options, ...id[1] }) : make(id, options)));
// Air crosses the picture from left to right, or back.
// The numbers are uneven because the loudest moment comes a third of the way in and should sit in the middle.
const LR = { pan: -0.72, panTo: 1 }, RL = { pan: 0.72, panTo: -1 }, lr = { pan: -0.4, panTo: 0.55 }, rl = { pan: 0.4, panTo: -0.55 };

const plain = move(300, 800), fast = move(130, 400), slow = move(800, 1900), deep = move(400, 1100), soft = move(350, 950);
const first = move(150, 480), second = move(480, 1000), whip = move(130, 300), swipe = move(110, 330), slide = move(240, 640);
const zoomIn = move(480, 620), zoomOut = move(130, 760), pass = move(800, 2000), suck = move(650, 668), rise = move(350, 640);
const statics = move(180, 480), page = move(200, 560), paper = move(180, 560), cloth = move(200, 620), wind = move(800, 2200), water = move(420, 1200), fire = move(380, 1100);
const metal = move(260, 800), camera = move(150, 520), tape = move(450, 850), film = move(260, 800), windUp = move(450, 456), spin = move(800, 1350), train = move(900, 2400);

export default {
  // ---- plain whooshes ----
  'transition-whoosh': { designs: [
    // A length of spiral hose is whipped past the microphone.
    [pool(plain, [['swing/spiral_hose_swish_08', { at: -6 }], 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_09'], { gainDb: 0, highpassHz: 70, ...LR }),
      pool(plain, ['swing/plastic_pipe_swoosh_02', 'swing/plastic_pipe_swoosh_01', 'swing/plastic_pipe_swoosh_05'], { gainDb: -7, pitch: -4 }),
      pool(plain, ['swing/fishing_rod_swish_07', 'swing/fishing_rod_swish_04', 'swing/fishing_rod_swish_02'], { gainDb: -14, highpassHz: 3000, ...LR })],
    // A light sheet of cardboard is flung past.
    [pool(plain, ['swing/cardboard_throw_01'], { gainDb: 0, highpassHz: 70, pitch: -2, ...RL }),
      pool(plain, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_05'], { gainDb: -6, highpassHz: 900, ...RL }), pool(plain, ['swing/plastic_pipe_swoosh_05', 'swing/plastic_pipe_swoosh_01', 'swing/beach_bat_fan_02'], { gainDb: -8, pitch: -4 })],
    // A blanket is flung open.
    [pool(plain, ['cloth/blanket_shake_01', 'cloth/blanket_shake_09'], { gainDb: 0, highpassHz: 120, pitch: 3, ...LR }),
      pool(plain, ['swing/golf_club_swing_01', 'swing/golf_club_swing_02', 'swing/golf_club_swing_03'], { gainDb: -3, highpassHz: 90, ...LR })],
    // An umbrella is flapped through the air.
    [pool(plain, ['cloth/umbrella_flap_06', 'cloth/umbrella_flap_08', 'cloth/umbrella_flap_05'], { gainDb: 0, highpassHz: 90, pitch: -2, decay: 150, ...RL }),
      pool(plain, ['swing/plastic_pipe_swoosh_04', 'swing/plastic_pipe_swoosh_03'], { gainDb: -4, pitch: -3 })],
    // A softshell jacket is swung hard.
    [pool(plain, ['cloth/jacket_swing_02', 'cloth/jacket_swing_05', 'cloth/jacket_swing_06'], { gainDb: -2, highpassHz: 120, ...LR }),
      pool(plain, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_07'], { gainDb: 0, highpassHz: 600, ...LR })],
    // A golf club is swung.
    [pool(plain, ['swing/golf_club_swing_02', 'swing/golf_club_swing_03', 'swing/golf_club_swing_01'], { gainDb: 0, highpassHz: 80, pitch: -4, ...RL }),
      pool(plain, ['swing/door_swing_air_01', 'swing/door_swing_air_03', 'swing/door_swing_air_02'], { gainDb: -8, highpassHz: 60, pitch: -5 }), pool(plain, ['swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_01'], { gainDb: -6, highpassHz: 800, ...RL })],
  ] },
  'transition-whoosh-fast': { designs: [
    // Spiral hose, swung as hard as it goes.
    [pool(fast, ['swing/spiral_hose_swish_02', 'swing/spiral_hose_swish_01', 'swing/spiral_hose_swish_05'], { gainDb: 0, highpassHz: 80, ...LR }),
      pool(fast, ['swing/plastic_pipe_swoosh_01', 'swing/plastic_pipe_swoosh_05', 'swing/plastic_pipe_swoosh_02'], { gainDb: -6 }),
      pool(fast, ['swing/fishing_rod_swish_04', 'swing/fishing_rod_swish_06', 'swing/fishing_rod_swish_01'], { gainDb: -12, highpassHz: 3000, ...LR })],
    // A flyswatter.
    [pool(fast, ['swing/flyswatter_swish_05', 'swing/flyswatter_swish_01', 'swing/flyswatter_swish_02', 'swing/flyswatter_swish_04'], { gainDb: 0, highpassHz: 80, ...RL }),
      pool(fast, ['swing/coat_hanger_swing_02', 'swing/coat_hanger_swing_04', 'swing/coat_hanger_swing_05'], { gainDb: -5, highpassHz: 80, ...RL })],
    // A fishing rod cuts the air.
    [pool(fast, ['swing/fishing_rod_swish_05', 'swing/fishing_rod_swish_09', 'swing/fishing_rod_swish_02'], { gainDb: -2, pitch: -5, ...LR }),
      pool(fast, ['swing/plastic_hanger_swish_03', 'swing/plastic_hanger_swish_04', 'swing/plastic_hanger_swish_01'], { gainDb: 0, highpassHz: 260, ...lr })],
    // A plastic coat hanger.
    [pool(fast, ['swing/coat_hanger_swing_02', 'swing/coat_hanger_swing_04', 'swing/coat_hanger_swing_01', 'swing/coat_hanger_swing_03', 'swing/coat_hanger_swing_05'], { gainDb: 0, highpassHz: 80, ...RL }),
      pool(fast, ['swing/plastic_pipe_swoosh_04', 'swing/plastic_pipe_swoosh_03'], { gainDb: -5 })],
    // A tennis racket.
    [pool(fast, ['swing/tennis_racket_swing_02', 'swing/tennis_racket_swing_01', 'swing/tennis_racket_swing_04', 'swing/tennis_racket_swing_03'], { gainDb: 0, highpassHz: 80, ...LR }),
      pool(fast, ['swing/flyswatter_swish_03', 'swing/spiral_hose_swish_06', 'swing/spiral_hose_swish_09'], { gainDb: -5, highpassHz: 300, ...LR })],
    // A cheese grater.
    [pool(fast, ['swing/cheese_grater_swish_02', 'swing/cheese_grater_swish_03', 'swing/cheese_grater_swish_01'], { gainDb: 0, highpassHz: 80, ...RL }),
      pool(fast, ['swing/plastic_hanger_swish_02', 'swing/plastic_hanger_swish_05'], { gainDb: -4, highpassHz: 260, ...rl })],
  ] },
  'transition-whoosh-slow': { designs: [
    // A boom microphone sweeps across an air vent.
    [pool(slow, ['air/mic_over_vent_01', 'air/mic_over_vent_03', ['air/mic_over_vent_02', { at: 12 }]], { gainDb: -2, highpassHz: 60, ...lr }),
      pool(slow, ['swing/cardboard_throw_01', 'swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03'], { gainDb: 0, highpassHz: 80, pitch: -10, ...LR })],
    // A skier sweeps past.
    [pool(slow, ['vehicle/ski_pass_01', 'vehicle/ski_pass_02'], { gainDb: 0, highpassHz: 120, rise: 1, decay: 330, ...RL }),
      pool(slow, ['swing/golf_club_swing_01', ['swing/golf_club_swing_03', { at: 7 }], 'swing/golf_club_swing_02'], { gainDb: -1, highpassHz: 70, pitch: -11, ...rl })],
    // A burning torch is swung in a wide arc.
    [pool(slow, ['fire/torch_swing_02', 'fire/torch_swing_04', 'fire/torch_swing_05', 'fire/torch_swing_03'], { gainDb: -1, highpassHz: 50, pitch: -7, ...lr }),
      pool(slow, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_09'], { gainDb: 0, highpassHz: 350, pitch: -9, ...LR })],
    // A stick is drawn along a cardboard box.
    [pool(slow, ['slide/cardboard_box_rub_05', 'slide/cardboard_box_rub_01'], { gainDb: 0, highpassHz: 220, pitch: -5, decay: 260, fall: 1, ...RL }),
      pool(slow, [['swing/spiral_hose_swish_08', { at: -30 }], 'swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03'], { gainDb: -3, highpassHz: 80, pitch: -11, ...RL })],
    // Curtains sweep along their rail.
    [pool(slow, ['cloth/curtain_sweep_01'], { gainDb: 0, highpassHz: 180, pitch: -6, decay: 420, ...LR }),
      pool(slow, ['swing/door_swing_air_01', 'swing/door_swing_air_03', 'swing/door_swing_air_02'], { gainDb: -7, highpassHz: 90, pitch: -11, ...rl })],
    // A blanket is thrown over a bed: wide and airy.
    [pool(slow, ['cloth/blanket_shake_01', 'cloth/blanket_shake_09'], { gainDb: 0, highpassHz: 160, pitch: -8, decay: 420, ...RL }),
      pool(slow, ['swing/plastic_pipe_swoosh_01', 'swing/plastic_pipe_swoosh_05', 'swing/plastic_pipe_swoosh_02'], { gainDb: -9, highpassHz: 50, pitch: -11 })],
  ] },
  'transition-whoosh-deep': { designs: [
    // A wide plastic pipe is swung round.
    [pool(deep, ['swing/plastic_pipe_swoosh_01', 'swing/plastic_pipe_swoosh_02', 'swing/plastic_pipe_swoosh_05'], { gainDb: 0, pitch: -6, highpassHz: 40 }),
      pool(deep, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_11'], { gainDb: -3, pitch: -6, ...LR })],
    // A leather jacket is swung hard, low and wide.
    [pool(deep, ['cloth/leather_jacket_swing_01', 'cloth/leather_jacket_swing_02'], { gainDb: 0, highpassHz: 40, pitch: -6, ...rl }),
      pool(deep, ['swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_08'], { gainDb: -3, highpassHz: 90, pitch: -7, ...RL })],
    // A heavy blanket is shaken out.
    [pool(deep, ['cloth/blanket_shake_03', 'cloth/blanket_shake_02', 'cloth/blanket_shake_06'], { gainDb: 0, highpassHz: 40, pitch: -5, ...lr }),
      pool(deep, ['swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_09'], { gainDb: -4, pitch: -7, highpassHz: 300, ...LR })],
    // A light sheet of cardboard is flung past.
    [pool(deep, ['swing/cardboard_throw_01'], { gainDb: 0, highpassHz: 40, pitch: -8, ...RL }),
      pool(deep, ['swing/beach_bat_fan_01', 'swing/beach_bat_fan_02', 'swing/racket_swing_04'], { gainDb: -3, highpassHz: 40, pitch: -8 }), pool(deep, ['cloth/jacket_swing_05', 'cloth/jacket_swing_02', 'cloth/jacket_swing_04'], { gainDb: -6, highpassHz: 500, pitch: -4, ...RL })],
    // A microphone crosses an air vent.
    [pool(deep, ['air/mic_over_vent_02', 'air/mic_over_vent_06', 'air/mic_over_vent_04', 'air/mic_over_vent_01'], { gainDb: 0, highpassHz: 40, ...lr }),
      pool(deep, ['swing/tube_swing_02', 'swing/tube_swing_01'], { gainDb: -6, pitch: -7 }), pool(deep, ['swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_08'], { gainDb: -3, highpassHz: 500, pitch: -5, ...LR })],
    // A door is swung past the microphone.
    [pool(deep, ['swing/door_swing_air_01', 'swing/door_swing_air_03', 'swing/door_swing_air_02'], { gainDb: 0, highpassHz: 60, pitch: -7, ...rl }),
      pool(deep, ['swing/plastic_pipe_swoosh_04', 'swing/plastic_pipe_swoosh_03'], { gainDb: -2, pitch: -8 }), pool(deep, ['swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_06'], { gainDb: -7, highpassHz: 600, pitch: -5, ...RL })],
  ] },
  'transition-whoosh-soft': { designs: [
    // A blanket settles.
    [pool(soft, ['cloth/blanket_shake_01'], { gainDb: 0, highpassHz: 80, ...LR }),
      pool(soft, ['swing/beach_bat_fan_01', 'swing/beach_bat_fan_02', 'swing/golf_club_swing_02'], { gainDb: -7, pitch: -4, highpassHz: 90 })],
    // A shirt is swung lightly.
    [pool(soft, ['cloth/shirt_swish_05', 'cloth/shirt_swish_06', 'cloth/shirt_swish_01'], { gainDb: -1, highpassHz: 200, pitch: -2, ...rl }),
      pool(soft, ['swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_06'], { gainDb: -2, highpassHz: 300, ...RL })],
    // Curtains sweep softly along their rail.
    [pool(soft, ['cloth/curtain_sweep_01'], { gainDb: 0, highpassHz: 90, pitch: -2, ...LR }),
      pool(soft, ['swing/beach_bat_fan_02', 'swing/beach_bat_fan_01'], { gainDb: -9, highpassHz: 60, pitch: -4 })],
    // A curtain is drawn aside.
    [pool(soft, ['cloth/curtain_draw_03', 'cloth/curtain_draw_02'], { gainDb: -3, pitch: -7, highpassHz: 90, rise: 1, fall: 0.95, ...rl }),
      pool(soft, ['swing/spiral_hose_swish_11', 'swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03'], { gainDb: 0, highpassHz: 90, pitch: -3, ...RL })],
    // A soft blanket is waved.
    [pool(soft, ['cloth/blanket_shake_09', 'cloth/blanket_shake_10'], { gainDb: 0, highpassHz: 90, pitch: -1, ...RL }),
      pool(soft, ['swing/golf_club_swing_03', 'swing/golf_club_swing_01', 'swing/golf_club_swing_02'], { gainDb: -7, highpassHz: 90, pitch: -5 })],
    // Somebody moves past close to the microphone.
    [pool(soft, [['cloth/body_movement_air_01', { top: 120 }]], { gainDb: 0, highpassHz: 200, ...LR }),
      pool(soft, ['cloth/jacket_swing_03', ['cloth/jacket_swing_05', { at: 22 }], 'cloth/jacket_swing_04'], { gainDb: -5, highpassHz: 120, pitch: -3, ...LR })],
  ] },
  'transition-whoosh-double': { designs: [
    // Hose there and back.
    [pool(first, ['swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_01', 'swing/spiral_hose_swish_06'], { gainDb: -4, highpassHz: 80, ...LR }),
      pool(second, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_02'], { gainDb: 0, highpassHz: 80, rise: 0.5, ...RL }),
      pool(second, ['swing/plastic_pipe_swoosh_02', 'swing/plastic_pipe_swoosh_05'], { gainDb: -6, rise: 0.5 })],
    // Two swings of a plastic hanger.
    [pool(first, ['swing/coat_hanger_swing_04', 'swing/coat_hanger_swing_01', 'swing/coat_hanger_swing_05'], { gainDb: -4, highpassHz: 80, ...RL }),
      pool(second, ['swing/coat_hanger_swing_02', 'swing/coat_hanger_swing_03'], { gainDb: 0, highpassHz: 80, pitch: -1, ...LR }),
      pool(second, ['swing/plastic_pipe_swoosh_01', 'swing/plastic_pipe_swoosh_04'], { gainDb: -5 })],
    // A jacket swung out and back.
    [pool(first, ['cloth/jacket_swing_05', 'cloth/jacket_swing_02'], { gainDb: -4, highpassHz: 80, pitch: 2, ...LR }),
      pool(second, ['cloth/jacket_swing_06', 'cloth/jacket_swing_04'], { gainDb: 0, highpassHz: 80, ...RL }),
      pool(second, ['swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_03'], { gainDb: -6, highpassHz: 600, ...RL })],
  ] },
  'transition-whip-pan': { designs: [
    // The camera snaps round: hose and rod together, stopped short.
    [pool(whip, ['swing/spiral_hose_swish_02', 'swing/spiral_hose_swish_01', 'swing/spiral_hose_swish_06'], { gainDb: 0, highpassHz: 80, fall: 0.9, ...LR }),
      pool(whip, ['swing/fishing_rod_swish_06', 'swing/fishing_rod_swish_04', 'swing/fishing_rod_swish_05'], { gainDb: -8, highpassHz: 1500, fall: 0.9, ...LR })],
    // Flyswatter and a snapped shirt.
    [pool(whip, ['swing/flyswatter_swish_02', 'swing/flyswatter_swish_05', 'swing/flyswatter_swish_01'], { gainDb: 0, highpassHz: 80, fall: 0.9, pitch: 2, ...RL }),
      pool(whip, ['cloth/tshirt_shake_04', 'cloth/tshirt_shake_05', 'cloth/tshirt_shake_03'], { gainDb: -6, highpassHz: 120, fall: 0.9 })],
    // A plastic hanger and a cheese grater.
    [pool(whip, ['swing/plastic_hanger_swish_01', 'swing/plastic_hanger_swish_02', 'swing/plastic_hanger_swish_04'], { gainDb: 0, highpassHz: 260, fall: 0.9, ...lr }),
      pool(whip, ['swing/cheese_grater_swish_02', 'swing/cheese_grater_swish_03'], { gainDb: -2, highpassHz: 300, fall: 0.9, ...LR }),
      pool(whip, ['swing/fishing_rod_swish_02', 'swing/fishing_rod_swish_09'], { gainDb: -9, highpassHz: 1500, fall: 0.9, ...LR })],
    // Cane and coat hanger.
    [pool(whip, ['swing/cane_swing_02', 'swing/cane_swing_05', 'swing/cane_swing_04', 'swing/cane_swing_03'], { gainDb: 0, highpassHz: 90, fall: 0.9, ...RL }),
      pool(whip, ['swing/coat_hanger_swing_03', 'swing/coat_hanger_swing_05', 'swing/coat_hanger_swing_02'], { gainDb: -3, highpassHz: 400, fall: 0.9, ...RL })],
  ] },
  'transition-swipe': { designs: [
    // An envelope is flicked across a desk.
    [pool(swipe, ['paper/envelope_slide_01'], { gainDb: 0, pitch: 3, ...LR }), pool(swipe, ['swing/bamboo_swish_03', 'swing/bamboo_swish_01', 'swing/bamboo_swish_02'], { gainDb: -2, highpassHz: 90, ...LR })],
    // A sleeve brushes past.
    [pool(swipe, ['cloth/shirt_swish_05', 'cloth/shirt_swish_06', 'cloth/shirt_swish_01'], { gainDb: -3, highpassHz: 150, pitch: 3, ...RL }), pool(swipe, ['swing/slotted_spoon_swish_01', 'swing/slotted_spoon_swish_02', 'swing/slotted_spoon_swish_03'], { gainDb: 0, highpassHz: 120, ...RL })],
    // A rope runs quickly over a rope.
    [pool(swipe, ['zip/rope_on_rope_02', 'zip/rope_on_rope_01'], { gainDb: 0, highpassHz: 90, pitch: 3, ...LR }), pool(swipe, ['swing/cheese_grater_swish_01', 'swing/cheese_grater_swish_03', 'swing/cheese_grater_swish_02'], { gainDb: -2, highpassHz: 90, ...LR })],
    // A stiff card cuts the air.
    [pool(swipe, ['paper/stiff_paper_sweep_03', 'paper/stiff_paper_sweep_04'], { gainDb: -4, highpassHz: 300, pitch: 2, ...RL }), pool(swipe, ['swing/stick_swish_01', 'swing/plastic_rod_whip_02'], { gainDb: 0, highpassHz: 90, ...RL })],
  ] },
  'transition-slide': { designs: [
    // A curtain is yanked along its rail.
    [pool(slide, ['cloth/curtain_draw_04', 'cloth/curtain_draw_02'], { gainDb: 0, highpassHz: 90, ...LR }), pool(slide, ['swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_10'], { gainDb: -5, highpassHz: 90, ...LR })],
    // A closet door runs along its track.
    [pool(slide, ['slide/sliding_door_rail_03', 'slide/sliding_door_rail_02', 'slide/sliding_door_open_01'], { gainDb: 0, highpassHz: 80, ...RL }), pool(slide, ['swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_03'], { gainDb: -4, highpassHz: 300, ...RL })],
    // A stick is dragged along a cardboard box.
    [pool(slide, ['slide/cardboard_box_rub_06', ['slide/cardboard_box_rub_04', { top: 375 }], ['slide/cardboard_box_rub_01', { highpassHz: 450 }]], { gainDb: 0, highpassHz: 300, pitch: 2, ...RL }), pool(slide, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03'], { gainDb: -4, highpassHz: 90, ...RL })],
    // A shower curtain is swept aside.
    [pool(slide, ['slide/shower_curtain_pull_01'], { gainDb: 0, highpassHz: 90, ...LR }), pool(slide, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_08'], { gainDb: -3, highpassHz: 90, pitch: -2, ...LR })],
    // Paper glides over a table and stops.
    [pool(slide, ['paper/paper_slide_01', ['paper/paper_swipe_01', { decay: 120, top: 240 }]], { gainDb: 0, highpassHz: 90, ...RL }), pool(slide, ['swing/spiral_hose_swish_01', 'swing/spiral_hose_swish_06'], { gainDb: -4, highpassHz: 90, ...RL })],
  ] },
  'transition-zoom-in': { designs: [
    // A steel tape measure shoots back into its case.
    [pool(zoomIn, ['metal/tape_measure_retract_04', ['metal/tape_measure_retract_03', { at: 12 }], 'metal/tape_measure_retract_02'], { gainDb: 0, rise: 0.9, fall: 0.9, pitch: -5, pitchTo: 3, highpassHz: 90, ...rl }), pool(zoomIn, ['swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_10'], { gainDb: -2, rise: 0.9, pitch: -6, pitchTo: 4, highpassHz: 80, ...rl })],
    // A stick races along a cardboard box.
    [pool(zoomIn, ['slide/cardboard_box_rub_02', 'slide/cardboard_box_rub_06', ['slide/cardboard_box_rub_04', { at: 10 }]], { gainDb: 0, rise: 0.95, fall: 0.9, pitch: -4, pitchTo: 4, highpassHz: 280, ...LR }), pool(zoomIn, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_02'], { gainDb: -3, rise: 0.9, pitch: -5, pitchTo: 4, highpassHz: 500, ...LR })],
    // A zip is pulled shut, faster and faster.
    [pool(zoomIn, ['zip/large_zip_01'], { gainDb: 0, rise: 0.95, fall: 0.8, pitch: -3, pitchTo: 4, highpassHz: 90 }), pool(zoomIn, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_11', 'swing/spiral_hose_swish_03'], { gainDb: -3, rise: 0.9, pitch: -6, pitchTo: 4, highpassHz: 80, ...lr })],
    // One rope is pulled fast over another.
    [pool(zoomIn, ['zip/rope_on_rope_01', 'zip/rope_on_rope_02', 'zip/rope_on_rope_03'], { gainDb: 0, rise: 0.95, fall: 0.9, pitch: -7, pitchTo: 3, highpassHz: 90, ...rl }), pool(zoomIn, ['swing/plastic_pipe_swoosh_01', 'swing/plastic_pipe_swoosh_02', 'swing/plastic_pipe_swoosh_05'], { gainDb: -5, rise: 0.9, pitch: -3, pitchTo: 6, highpassHz: 70, ...rl })],
  ] },
  'transition-zoom-out': { designs: [
    // A hose whips away.
    [pool(zoomOut, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_02'], { gainDb: 0, pitch: 3, pitchTo: -6, highpassHz: 70, ...lr }), pool(zoomOut, ['metal/venetian_blind_drop_04', 'metal/venetian_blind_drop_03', 'metal/venetian_blind_drop_02'], { gainDb: -8, pitch: 2, pitchTo: -6, highpassHz: 120, ...rl })],
    // A backpack zip is ripped open.
    [pool(zoomOut, ['zip/backpack_zip_02', 'zip/backpack_zip_01'], { gainDb: 0, pitch: 4, pitchTo: -5, highpassHz: 90, ...rl }), pool(zoomOut, ['cloth/jacket_swing_05', 'cloth/jacket_swing_02', 'cloth/jacket_swing_03'], { gainDb: -1, pitch: 2, pitchTo: -6, highpassHz: 70, ...rl })],
    // A plastic gutter cuts the air and is gone.
    [pool(zoomOut, ['swing/plastic_gutter_swish_04', 'swing/plastic_gutter_swish_05', 'swing/plastic_gutter_swish_06', 'swing/plastic_gutter_swish_03'], { gainDb: 0, pitch: 3, pitchTo: -7, highpassHz: 80, ...LR }), pool(zoomOut, ['cloth/umbrella_flap_06', 'cloth/umbrella_flap_09', 'cloth/umbrella_flap_08'], { gainDb: -2, pitch: 2, pitchTo: -6, highpassHz: 90, ...lr })],
  ] },
  'transition-film': { designs: [
    // A Super 8 projector starts and its film slaps into the gate.
    [pool(film, ['film/super8_projector_01', 'film/super8_projector_02'], { gainDb: 0, highpassHz: 80, rise: 0.9, ...lr }), pool(film, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_05'], { gainDb: -8, highpassHz: 300, ...LR })],
    // The end of the reel flaps round.
    [pool(film, ['film/film_projector_8mm_01'], { gainDb: 0, highpassHz: 80, rise: 0.9, ...rl }), pool(film, ['swing/fishing_rod_swish_07', 'swing/fishing_rod_swish_08', 'swing/fishing_rod_swish_04', 'swing/coat_hanger_swing_02'], { gainDb: -9, highpassHz: 900, ...RL })],
    // A 16 mm projector is switched on.
    [pool(film, ['film/film_projector_16mm_01'], { gainDb: 0, highpassHz: 80, rise: 0.5, ...lr }), pool(film, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_04', 'swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_09'], { gainDb: -6, highpassHz: 300, ...LR })],
  ] },
  'transition-pass-by': { designs: [
    // A sports bike rips past.
    [pool(pass, ['vehicle/sports_bike_pass_01'], { gainDb: 0, highpassHz: 70, ...LR }), pool(pass, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_08'], { gainDb: -8, highpassHz: 300, pitch: -8, ...LR })],
    // A car on a country road.
    [pool(pass, [['vehicle/car_pass_country_road_01', { at: 14 }], 'vehicle/car_pass_fast_01'], { gainDb: 0, highpassHz: 100, pitch: 5, pitchTo: 2, decay: 400, ...RL }), pool(pass, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_10'], { gainDb: -5, highpassHz: 300, pitch: -8, ...RL })],
    // A skier or a snowboarder cuts across.
    [pool(pass, ['vehicle/ski_pass_01', 'vehicle/ski_pass_02', ['vehicle/snowboard_pass_01', { highpassHz: 250 }]], { gainDb: 0, highpassHz: 80, rise: 1, decay: 420, ...LR }), pool(pass, ['cloth/jacket_swing_02', 'cloth/jacket_swing_05', 'cloth/jacket_swing_04'], { gainDb: -6, highpassHz: 90, pitch: -8, ...LR })],
    // A mountain bike or a scooter shoots by.
    [pool(pass, ['vehicle/mountain_bike_pass_01', 'vehicle/skate_scooter_pass_01'], { gainDb: 0, highpassHz: 80, rise: 1, decay: 380, ...RL }), pool(pass, ['swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03'], { gainDb: -2, highpassHz: 300, pitch: -8, ...RL })],
    // A motorbike on a race track.
    [pool(pass, ['vehicle/motorcycle_pass_01'], { gainDb: 0, highpassHz: 70, ...LR }), pool(pass, ['swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_04'], { gainDb: -8, highpassHz: 300, pitch: -8, ...LR })],
    // A small moped.
    [pool(pass, ['vehicle/small_motorbike_pass_01'], { gainDb: 0, highpassHz: 70, pitch: 2, pitchTo: -1, rise: 1, decay: 450, ...RL }), pool(pass, ['swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_10'], { gainDb: -8, highpassHz: 300, pitch: -8, ...RL })],
    // A car on a wet road.
    [pool(pass, ['vehicle/car_pass_wet_road_01'], { gainDb: 0, highpassHz: 90, pitch: 2, pitchTo: -1, rise: 1, decay: 450, ...LR }), pool(pass, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_11'], { gainDb: -5, highpassHz: 300, pitch: -8, ...LR })],
  ] },
  'transition-whoosh-hit': { designs: [
    // A hose whips in and a huge bass drum lands.
    [pool(hit(350, 1500, 5), ['/edits-orchestra-drum/bass_drum_fff_01'], { gainDb: 0, highpassHz: 35, holdMs: 120, decayMs: 800, fadeOutMs: 800 }),
      pool(rise, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_09'], { gainDb: -4, at: -14, decay: 90, highpassHz: 90, ...LR }),
      pool(hit(350, 700, 5), ['/edits-firework/firework_crack_04', '/edits-firework/firework_crack_05', '/edits-firework/firework_crack_01'], { gainDb: -3, highpassHz: 300, fadeOutMs: 500 })],
    // A jacket swings in and lightning strikes.
    [pool(hit(350, 1700, 5), ['/edits-lightning/lightning_strike_01'], { gainDb: 0, highpassHz: 35, holdMs: 60, decayMs: 700, fadeOutMs: 1000 }),
      pool(rise, ['cloth/jacket_swing_05', 'cloth/jacket_swing_02', 'cloth/jacket_swing_06'], { gainDb: -4, at: -14, decay: 90, highpassHz: 90, ...RL }),
      pool(hit(350, 700, 5), ['/edits-firework/firework_crack_04', '/edits-firework/firework_crack_05', '/edits-firework/firework_crack_01'], { gainDb: -2, highpassHz: 600, fadeOutMs: 500 }),
      pool(hit(350, 900, 5), ['/edits-lightning/lightning_strike_01'], { gainDb: -3, highpassHz: 700, fadeOutMs: 700 })],
    // A sheet of cardboard is flung in and a concrete wall takes the blow.
    [pool(hit(350, 1400, 5), ['/edits-wall-slam/concrete_wall_slam_01', '/edits-wall-slam/concrete_wall_slam_02'], { gainDb: 0, highpassHz: 40, holdMs: 40, decayMs: 420, fadeOutMs: 700 }),
      pool(rise, ['swing/cardboard_throw_01', 'swing/plastic_pipe_swoosh_02', 'swing/plastic_pipe_swoosh_05'], { gainDb: -4, at: -14, decay: 90, highpassHz: 90, pitch: -3, ...LR }),
      pool(hit(350, 700, 5), ['/edits-firework/firework_crack_04', '/edits-firework/firework_crack_05', '/edits-firework/firework_crack_01'], { gainDb: -2, highpassHz: 300, fadeOutMs: 500 })],
    // A torch swings in and a bang rolls through an empty garage.
    [pool(hit(350, 1500, 5), ['/edits-echo-bang/echo_bang_01', '/edits-echo-bang/echo_bang_03', '/edits-echo-bang/echo_bang_02'], { gainDb: 0, highpassHz: 40, fadeOutMs: 1000 }),
      pool(rise, ['fire/torch_swing_02', 'fire/torch_swing_04', 'fire/torch_swing_05'], { gainDb: -4, at: -14, decay: 90, highpassHz: 90, ...RL }),
      pool(hit(350, 1300, 5), ['/music-war-drum/large_bass_drum_01', '/edits-orchestra-drum/bass_drum_fff_01'], { gainDb: 0, highpassHz: 35, holdMs: 100, decayMs: 700, fadeOutMs: 800 })],
  ] },
  'transition-suck-in': { designs: [
    // A crash cymbal runs backwards into the snap of an umbrella.
    [pool(suck, ['/music-cymbals/studio_crash_01', '/music-cymbals/stick_crash_01', '/music-cymbals/china_cymbal_01'], { gainDb: -3, reverse: true, pitch: -2, pitchTo: 2, rise: 1, fall: 0.5, highpassHz: 200, decay: 0, ...rl }),
      pool(suck, ['cloth/umbrella_flap_06', 'cloth/umbrella_flap_09', 'cloth/curtain_sweep_01'], { gainDb: 0, reverse: true, pitch: -5, pitchTo: 4, rise: 1, fall: 0.5, highpassHz: 80, ...lr })],
    // The ring of a steel door, backwards, into a hose.
    [pool(suck, ['/doors-metal-door/heavy_metal_door_close_b_02'], { gainDb: -2, reverse: true, rise: 1, fall: 0.5, highpassHz: 90 }),
      pool(suck, ['swing/spiral_hose_swish_04', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03'], { gainDb: 0, reverse: true, rise: 1, fall: 0.5, pitch: -5, pitchTo: 5, highpassHz: 200, ...rl })],
    // A stick on cardboard swells up over a fireball that runs backwards.
    [pool(suck, ['slide/cardboard_box_rub_02', 'slide/cardboard_box_rub_06', 'slide/cardboard_box_rub_04'], { gainDb: 0, pitch: -5, pitchTo: 4, rise: 0.6, fall: 0.5, highpassHz: 80, ...lr }),
      pool(suck, ['fire/fireball_burst_02', 'fire/fireball_burst_01'], { gainDb: -5, reverse: true, rise: 1, fall: 0.5, pitch: -3, pitchTo: 5, highpassHz: 300 }),
      pool(suck, ['/sports-firework/burst_p3'], { gainDb: -7, reverse: true, rise: 0.8, fall: 0.5, highpassHz: 150, decay: 0, ...rl })],
  ] },

  // ---- material wipes ----
  'transition-train': { designs: [
    // An ICE bursts past the platform.
    [pool(train, ['vehicle/ice_train_pass_close_01'], { gainDb: 0, highpassHz: 60, rise: 1, decay: 380, ...RL }), pool(train, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_11'], { gainDb: -3, highpassHz: 90, pitch: -10, ...RL })],
    // An electric train tears through at full speed.
    [pool(train, ['vehicle/electric_train_pass_01', ['vehicle/electric_train_pass_01', { top: 1500 }]], { gainDb: 0, highpassHz: 70, rise: 1, decay: 360, pitch: 1, pitchTo: -2, ...LR }), pool(train, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_09'], { gainDb: -2, highpassHz: 90, pitch: -10, ...LR })],
    // A long-haul train rushes by.
    [pool(train, ['vehicle/long_haul_train_pass_01', ['vehicle/long_haul_train_pass_01', { top: 3900 }]], { gainDb: 0, highpassHz: 70, rise: 1, decay: 380, ...LR }), pool(train, ['swing/door_swing_air_01', 'swing/door_swing_air_03'], { gainDb: -3, highpassHz: 60, pitch: -10, ...LR })],
    // A steam express storms past.
    [pool(train, ['/trains-pass-by/steam_pass_flying_scotsman_01'], { gainDb: 0, highpassHz: 60, rise: 1, decay: 380, ...RL }), pool(train, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_07'], { gainDb: -3, highpassHz: 90, pitch: -10, ...RL })],
    // A regional train passes close by.
    [pool(train, ['/trains-pass-by/passenger_pass_close_01', '/trains-pass-by/express_pass_close_01'], { gainDb: 0, highpassHz: 70, pitch: 2, rise: 1, decay: 380, ...LR }), pool(train, ['swing/spiral_hose_swish_06', 'swing/spiral_hose_swish_08'], { gainDb: -3, highpassHz: 90, pitch: -10, ...LR })],
  ] },
  'transition-spin': { designs: [
    // A plastic rod is spun round and round, then whipped past.
    [pool(spin, ['swing/plastic_rod_spin_01', 'swing/plastic_rod_spin_02', 'swing/plastic_rod_spin_03'], { gainDb: -3, highpassHz: 90, rise: 1, decay: 260, pitch: -2, pitchTo: 4, pan: -0.8, panTo: 0.8 }), pool(spin, ['swing/plastic_rod_whip_01', 'swing/plastic_rod_whip_02', 'swing/plastic_rod_whip_06'], { gainDb: 0, highpassHz: 80, decay: 0 }),
      pool(spin, ['swing/spiral_hose_swish_02', 'swing/spiral_hose_swish_05'], { gainDb: -4, highpassHz: 300, ...LR })],
    // A rope is whirled overhead and let go.
    [pool(spin, ['swing/rope_whirl_01'], { gainDb: 0, highpassHz: 90, pitch: 5, rise: 0.4, pan: 0.7, panTo: -0.7 }), pool(spin, ['swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_11'], { gainDb: -2, highpassHz: 90, ...RL })],
    // A stick is whirled faster and faster.
    [pool(spin, ['swing/stick_whirl_01', 'swing/stick_whirl_02'], { gainDb: 0, highpassHz: 90, rise: 1, decay: 230, pitch: -5, pitchTo: 3, pan: 0.8, panTo: -0.8 }), pool(spin, ['swing/plastic_gutter_swish_03', 'swing/plastic_gutter_swish_05', 'swing/plastic_gutter_swish_01'], { gainDb: 0, highpassHz: 90, ...RL })],
    // A skipping rope turns, and the last turn whips past.
    [pool(spin, ['swing/skipping_rope_turns_01', 'swing/skipping_rope_turns_03'], { gainDb: -4, highpassHz: 150, pitch: -2, pitchTo: 5, rise: 1, decay: 160, pan: -0.6, panTo: 0.6 }), pool(spin, ['swing/coat_hanger_swing_04', 'swing/coat_hanger_swing_01'], { gainDb: 0, highpassHz: 90, ...LR }),
      pool(spin, ['swing/plastic_pipe_swoosh_03', 'swing/plastic_pipe_swoosh_04'], { gainDb: -5 })],
  ] },
  'transition-paper': { designs: [
    // A stack of paper is thrown into the air.
    [pool(paper, ['paper/paper_stack_throw_03', 'paper/paper_stack_throw_02', 'paper/paper_stack_throw_06', 'paper/paper_stack_throw_01'], { gainDb: 0, highpassHz: 120, ...LR }),
      pool(paper, ['swing/spiral_hose_swish_02', 'swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_01'], { gainDb: -5, highpassHz: 120, ...LR })],
    // A stiff sheet is swept off a desk.
    [pool(paper, ['paper/stiff_paper_sweep_03', 'paper/stiff_paper_sweep_02', 'paper/stiff_paper_sweep_04'], { gainDb: 0, highpassHz: 150, ...RL }),
      pool(paper, ['swing/plastic_rod_whip_02', 'swing/plastic_rod_whip_03', 'swing/plastic_rod_whip_05'], { gainDb: -6, highpassHz: 100 })],
    // A map is snapped open.
    [pool(paper, ['paper/paper_map_open_05', 'paper/paper_map_open_03', 'paper/paper_map_open_04'], { gainDb: 0, highpassHz: 120, ...lr }),
      pool(paper, ['swing/spiral_hose_swish_04', 'swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_08'], { gainDb: -1, highpassHz: 120, ...LR })],
    // A sheet of paper is waved through the air.
    [pool(paper, ['paper/paper_wave_02', 'paper/paper_wave_01', 'paper/paper_wave_08', 'paper/paper_wave_03'], { gainDb: 0, highpassHz: 100, ...LR }),
      pool(paper, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_07'], { gainDb: -3, highpassHz: 120, ...LR })],
    // An envelope is swiped across a table.
    [pool(paper, ['paper/envelope_slide_01', 'paper/paper_swipe_01'], { gainDb: 0, ...RL }), pool(paper, ['swing/slotted_spoon_swish_01', 'swing/slotted_spoon_swish_03', 'swing/slotted_spoon_swish_05'], { gainDb: -4, highpassHz: 120, ...RL })],
  ] },
  'transition-cloth': { designs: [
    // A T-shirt is snapped out.
    [pool(cloth, ['cloth/tshirt_shake_02', 'cloth/tshirt_shake_04', 'cloth/tshirt_shake_05'], { gainDb: 0, highpassHz: 80, ...lr }),
      pool(cloth, ['swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_06'], { gainDb: -8, highpassHz: 800, ...LR })],
    // A leather jacket is swung.
    [pool(cloth, ['cloth/leather_jacket_swing_02', 'cloth/leather_jacket_swing_01'], { gainDb: 0, highpassHz: 80, ...RL }),
      pool(cloth, ['cloth/shirt_swish_05', 'cloth/shirt_swish_06', 'swing/spiral_hose_swish_10'], { gainDb: -3, highpassHz: 80, ...RL })],
    // A sail flaps hard.
    [pool(cloth, ['/water-sail/sail_flap_7', '/water-sail/sail_flap_1', ['/water-sail/sail_flap_3', { top: 118 }]], { gainDb: 0, highpassHz: 80, ...lr }),
      pool(cloth, ['cloth/jacket_swing_02', 'cloth/jacket_swing_05', 'swing/spiral_hose_swish_07'], { gainDb: -2, highpassHz: 200, ...LR })],
  ] },
  'transition-camera': { designs: [
    // A 35 mm shutter fires as the picture whips past, and the lever winds on.
    [pool(camera, ['camera/film_camera_lever_01', 'camera/film_camera_lever_02', 'camera/film_camera_lever_03', 'camera/film_camera_lever_04'], { gainDb: -1, highpassHz: 90, rise: 1 }),
      pool(camera, ['swing/spiral_hose_swish_02', 'swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_05'], { gainDb: -9, highpassHz: 400, ...LR })],
    // A leaf shutter, then the film advance rattles on.
    [pool(camera, ['camera/compact_camera_shutter_01', 'camera/compact_camera_shutter_02'], { gainDb: 0, rise: 0.1, highpassHz: 90 }),
      pool(camera, ['camera/compact_camera_wind_01', 'camera/compact_camera_wind_02', 'camera/compact_camera_wind_03'], { gainDb: -8, at: 60, rise: 0.1, ...lr }),
      pool(camera, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_06'], { gainDb: -6, highpassHz: 300, ...LR })],
    // The slap of an old Minolta.
    [pool(camera, ['camera/film_camera_shutter_b_01', 'camera/film_camera_shutter_b_02', 'camera/film_camera_shutter_b_03'], { gainDb: 0, rise: 0.2, highpassHz: 90 }),
      pool(camera, ['swing/spiral_hose_swish_04', 'swing/spiral_hose_swish_06', 'swing/spiral_hose_swish_01'], { gainDb: -9, highpassHz: 400, ...RL })],
    // A rangefinder and a digital body.
    [pool(camera, ['camera/film_camera_shutter_a_01', 'camera/digital_camera_shutter_01', 'camera/film_camera_shutter_a_02'], { gainDb: 0, rise: 0.2, highpassHz: 90 }),
      pool(camera, ['swing/coat_hanger_swing_02', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_02'], { gainDb: -6, highpassHz: 300, ...RL })],
  ] },
  'transition-tape': { designs: [
    // An open-reel machine winds faster and faster, then its key is slammed.
    [pool(hit(450, 420), ['tape/reel_to_reel_stop_01', 'tape/reel_to_reel_key_01'], { gainDb: 0, highpassHz: 70 }),
      pool(windUp, ['tape/reel_to_reel_rewind_01', 'tape/reel_to_reel_rewind_02'], { gainDb: -7, rise: 0.8, fall: 1, pitch: -10, pitchTo: 5, highpassHz: 90, ...lr })],
    // A four-track cassette deck rattles up to speed and stops.
    [pool(hit(450, 420), ['tape/cassette_deck_stop_a_01', 'tape/cassette_deck_key_01'], { gainDb: 0, highpassHz: 70 }),
      pool(windUp, ['tape/cassette_rewind_01', 'tape/cassette_rewind_02'], { gainDb: -6, rise: 0.8, fall: 1, pitch: -8, pitchTo: 7, highpassHz: 90, ...rl })],
    // A hi-fi deck whirrs up and its solenoid lets go.
    [pool(hit(450, 420), ['tape/tape_deck_key_01', 'tape/cassette_deck_stop_b_01', 'tape/cassette_deck_stop_b_02'], { gainDb: 0, highpassHz: 70 }),
      pool(windUp, ['tape/tape_deck_rewind_01'], { gainDb: -8, rise: 0.8, fall: 1, pitch: -9, pitchTo: 7, highpassHz: 300, ...lr })],
  ] },
  'transition-metal': { designs: [
    // A blade is pulled past.
    [pool(metal, ['metal/sword_sheath_02', 'metal/sword_sheath_01'], { gainDb: -3, ...lr }), pool(metal, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_10'], { gainDb: 0, highpassHz: 120, ...LR })],
    // Knife on a honing steel.
    [pool(metal, ['metal/knife_on_steel_04', 'metal/knife_on_steel_02', 'metal/knife_on_steel_03'], { gainDb: 0, ...rl }), pool(metal, ['swing/spiral_hose_swish_04', 'swing/spiral_hose_swish_06'], { gainDb: -3, highpassHz: 120, ...RL })],
    // Steel blinds are yanked down.
    [pool(metal, ['metal/venetian_blind_drop_02', 'metal/venetian_blind_drop_03', 'metal/venetian_blind_drop_04'], { gainDb: 0, ...lr }), pool(metal, ['swing/spiral_hose_swish_09', 'swing/spiral_hose_swish_10'], { gainDb: -5, highpassHz: 120, ...LR })],
    // A sabre leaves its scabbard.
    [pool(metal, ['metal/sabre_sheath_01'], { gainDb: 0, ...rl }), pool(metal, ['metal/knife_sharpen_01', 'metal/knife_sharpen_02'], { gainDb: -9, ...RL }), pool(metal, ['swing/spiral_hose_swish_05', 'swing/spiral_hose_swish_07'], { gainDb: -4, highpassHz: 120, ...RL })],
  ] },
  'transition-fire': { designs: [
    // A burning torch is swung past.
    [pool(fire, ['fire/torch_swing_02', ['fire/torch_swing_06', { top: 672 }], 'fire/torch_swing_04', 'fire/torch_swing_05'], { gainDb: 0, highpassHz: 60, decay: 280, ...lr }), pool(fire, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_11'], { gainDb: -6, highpassHz: 600, ...LR })],
    // A flame flares up from sprayed alcohol.
    [pool(fire, ['fire/alcohol_flame_02', ['fire/alcohol_flame_03', { at: 6 }], 'fire/alcohol_flame_01', 'fire/alcohol_flame_04'], { gainDb: 0, highpassHz: 160, rise: 1, decay: 140, ...RL }), pool(fire, ['swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_08'], { gainDb: -2, highpassHz: 300, ...RL })],
    // Fireballs burst from a spray can in a cellar.
    [pool(fire, ['fire/fireball_burst_02', 'fire/fireball_burst_01', 'fire/fireball_burst_04'], { gainDb: 0, highpassHz: 50, pitch: -3, decay: 320, ...rl }), pool(fire, ['fire/torch_swing_07', 'fire/torch_swing_06', 'fire/torch_swing_03'], { gainDb: -7, highpassHz: 200, ...RL }), pool(fire, ['swing/spiral_hose_swish_04', 'swing/spiral_hose_swish_08'], { gainDb: -8, highpassHz: 900, pitch: -4, ...rl })],
  ] },
  'transition-water': { designs: [
    // A bucket of water is thrown.
    [pool(water, ['/water-bucket/bucket_floor_5', '/water-bucket/bucket_floor_4', '/water-bucket/bucket_floor_1', '/water-bucket/bucket_floor_3'], { gainDb: 0, highpassHz: 90, decay: 300, ...LR }),
      pool(water, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_03', 'swing/spiral_hose_swish_11'], { gainDb: -5, highpassHz: 150, ...LR })],
    // A wave rushes up and breaks.
    [pool(water, ['/water-waves-beach/surf_2', ['/water-waves-beach/pebble_beach_2', { at: -14 }], '/water-waves-beach/pebble_beach_1'], { gainDb: 0, highpassHz: 60, pitch: -3, rise: 1, decay: 260, ...RL }),
      pool(water, ['/water-dive/cannonball_3', '/water-dive/cannonball_2'], { gainDb: -2, highpassHz: 120, rise: 1, decay: 280, ...rl })],
    // Water is flung off a wet hand.
    [pool(water, ['water/water_flick_01', 'water/water_flick_03', 'water/water_flick_04'], { gainDb: 0, highpassHz: 200, ...lr }),
      pool(water, ['swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_04', 'swing/spiral_hose_swish_03'], { gainDb: 0, highpassHz: 90, pitch: -3, ...LR })],
    // Arms sweep through water.
    [pool(water, ['/water-surface/dunk_1', '/water-surface/dunk_5', '/water-surface/dunk_3'], { gainDb: -1, highpassHz: 90, ...LR }),
      pool(water, [['/water-surface/rise_1', { top: 212 }]], { gainDb: 0, highpassHz: 90, decay: 260, ...lr }),
      pool(water, ['swing/spiral_hose_swish_07', 'swing/spiral_hose_swish_08'], { gainDb: -7, highpassHz: 150, ...LR })],
  ] },
  'transition-wind': { designs: [
    // A gust hits hard and tears past.
    [pool(wind, ['/weather-wind-gust/wind_gust_hard_02', ['/weather-wind-gust/wind_gust_hard_01', { at: 8 }]], { gainDb: 0, highpassHz: 160, rise: 1, decay: 420, ...LR }),
      pool(wind, ['swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_08', 'swing/spiral_hose_swish_03'], { gainDb: -2, highpassHz: 120, pitch: -9, ...LR })],
    // A short gust rolls by.
    [pool(wind, ['air/wind_gust_short_01'], { gainDb: 0, highpassHz: 90, rise: 1, decay: 420, pitch: -2, ...lr }), pool(wind, ['swing/cardboard_throw_01', 'cloth/curtain_sweep_01', 'swing/spiral_hose_swish_08'], { gainDb: -1, highpassHz: 160, pitch: -11, ...LR })],
    // It whistles through a window.
    [pool(wind, ['/weather-wind-gust/wind_gust_window_01', '/weather-wind-gust/wind_gust_window_02', ['/weather-wind-gust/wind_gust_window_01', { top: 3290, gainDb: 3 }]], { gainDb: 0, highpassHz: 130, rise: 1, decay: 420, ...RL }),
      pool(wind, ['swing/spiral_hose_swish_09', 'cloth/curtain_sweep_01', 'cloth/blanket_shake_09'], { gainDb: -3, highpassHz: 200, pitch: -9, ...RL })],
    // It rolls down a long corridor.
    [pool(wind, ['/weather-wind-gust/wind_gust_corridor_01', '/weather-wind-gust/wind_gust_corridor_02'], { gainDb: 0, highpassHz: 110, rise: 1, decay: 420, ...lr }),
      pool(wind, ['cloth/blanket_shake_09', 'swing/spiral_hose_swish_07'], { gainDb: -4, highpassHz: 160, pitch: -10, ...LR })],
  ] },
  'transition-page': { designs: [
    // A page of a book is turned quickly.
    [pool(page, ['paper/book_page_turn_01', 'paper/book_page_turn_02', 'paper/book_page_turn_03', 'paper/book_page_turn_04'], { gainDb: 0, highpassHz: 100, ...LR }),
      pool(page, ['swing/slotted_spoon_swish_01', 'swing/bamboo_swish_02', 'swing/slotted_spoon_swish_03'], { gainDb: -8, highpassHz: 90, ...LR })],
    // The wide, thin page of a large book sweeps over.
    [pool(page, ['paper/book_page_turn_05', 'paper/book_page_turn_07', 'paper/book_page_turn_06'], { gainDb: 0, highpassHz: 100, ...RL }),
      pool(page, ['swing/spiral_hose_swish_06', 'swing/spiral_hose_swish_10', 'swing/spiral_hose_swish_05'], { gainDb: -6, highpassHz: 120, ...RL })],
    // The thick leaf of a huge old book flops over.
    [pool(page, ['paper/book_page_turn_08', 'paper/book_page_turn_09', 'paper/book_page_turn_10', 'paper/book_page_turn_11'], { gainDb: 0, highpassHz: 80, ...lr }),
      pool(page, ['cloth/shirt_swish_06', 'cloth/shirt_swish_05', 'cloth/shirt_swish_03'], { gainDb: -5, highpassHz: 80 })],
  ] },
  'transition-static': { designs: [
    // The dial of an FM radio runs over the gaps between stations.
    [pool(statics, ['/signals-radio-tuning/fm_wheel_02', '/signals-radio-tuning/fm_wheel_01', '/signals-radio-tuning/fm_wheel_03'], { gainDb: 0, highpassHz: 150, rise: 0.6, decay: 0, ...LR }),
      pool(statics, ['static/walkie_talkie_burst_01'], { gainDb: -3, highpassHz: 200 })],
    // A loose speaker wire crackles.
    [pool(statics, ['static/speaker_crackle_02', 'static/speaker_crackle_01'], { gainDb: 0, highpassHz: 120, rise: 0.3, ...lr }),
      pool(statics, ['static/medium_wave_static_02', 'static/medium_wave_static_01', 'static/medium_wave_static_03'], { gainDb: -7, highpassHz: 300, ...LR })],
    // Noise and tones from the medium-wave dial.
    [pool(statics, ['static/medium_wave_static_01', 'static/medium_wave_static_02', 'static/medium_wave_static_03'], { gainDb: 0, highpassHz: 120, ...rl }),
      pool(statics, ['static/walkie_talkie_burst_01'], { gainDb: -5, highpassHz: 1500 })],
  ] },
};
