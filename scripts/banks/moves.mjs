// Transitions for video editing: whooshes, swipes and material wipes. Every one is layered from CC0 recordings of things that really moved.
// Each take is placed so that its loudest moment lands on the same millisecond in every seed. An editor puts that moment on the cut.
// Loudest moment and length of every recording, in ms from the start of the file.
const TAKES = {
  'bow/cellos_tremolo_a_01': [2000, 5200], 'bow/cellos_spiccato_a_01': [170, 1500], 'bow/cellos_spiccato_a_02': [142, 1500], '/signals-radio-tuning/fm_wheel_01': [880, 2200], '/signals-radio-tuning/fm_wheel_02': [1200, 2600], '/signals-radio-tuning/fm_wheel_03': [720, 1800],
  '/boot-landings/rock_landing_01': [15, 470], '/boot-landings/rock_landing_02': [15, 415], '/boot-landings/rock_landing_03': [10, 468], '/boot-landings/sand_landing_02': [100, 557], '/bow-and-arrow/english_longbow_shot_06': [35, 254],
  '/bow-and-arrow/light_bow_release_01': [35, 497], '/bow-and-arrow/longbow_release_01': [35, 344], '/clockwork-camera/konica_film_advance_01': [90, 500], '/clockwork-camera/konica_shutter_01': [40, 550], '/clockwork-camera/pentax_film_slr_shutter_01': [60, 400],
  '/clockwork-camera/pentax_me_shutter_01': [50, 300], '/clockwork-projector/cine_projector_running_01': [10895, 13000], '/clockwork-projector/film_projector_film_end_01': [1600, 3600], '/clockwork-projector/super8_projector_start_01': [385, 5000], '/creatures-bubble/straw_bubbles_01': [130, 8479],
  '/creatures-bubble/straw_bubbles_02': [5325, 9930], '/creatures-fire/gunpowder_flash': [110, 567], '/creatures-fire/spray_fire_burst_15': [160, 740], '/creatures-fire/spray_fire_burst_16': [215, 870], '/creatures-wind/tarp_whoosh_01': [360, 1600],
  '/creatures-wind/tarp_whoosh_02': [375, 1489], '/creatures-wings/jacket_waved': [50, 294], '/creatures-wings/umbrella_flap_03': [150, 510], '/creatures-wings/umbrella_flap_08': [165, 810], '/creatures-wings/umbrella_flap_10': [200, 810],
  '/doors-sliding-door/hall_door_slam_d_01': [1330, 3800], '/doors-sliding-door/hall_door_slam_d_05': [625, 3450], '/edits-cello-slide/cello_slide_01': [240, 1509], '/edits-cello-slide/cello_slide_02': [225, 1830], '/edits-cello-slide/cello_slide_04': [245, 1510],
  '/edits-cymbal/crash_cymbal_02': [15, 2000], '/edits-door-slam/church_door_slam_01': [15, 700], '/edits-door-slam/front_door_slam_01': [45, 1844], '/edits-door-slam/front_door_slam_02': [80, 1825], '/edits-lightning/lightning_strike_01': [80, 5173],
  '/edits-mouth-pop/finger_cheek_pop_01': [15, 98], '/edits-mouth-pop/tongue_pop_11': [15, 220], '/edits-mouth-pop/tongue_pop_18': [15, 220], '/edits-orchestra-drum/bass_drum_fff_01': [25, 5425], '/edits-polaroid/polaroid_650_photo_01': [25, 2140],
  '/edits-record-scratch/dj_scratch_cut_02': [80, 545], '/edits-record-scratch/dj_scratch_phrase_04': [45, 280], '/edits-record-scratch/dj_scratch_single_01': [120, 480], '/edits-record-scratch/needle_slide_01': [190, 640], '/edits-tape-hiss/blank_tape_hiss_01': [8065, 23300],
  '/edits-tape-hiss/cassette_tape_hiss_01': [1795, 25000], '/edits-tape-hiss/quarter_inch_tape_hiss_01': [15870, 17900], '/edits-tape-hiss/undulating_tape_hiss_01': [24375, 30200], '/edits-vinyl/dusty_vinyl_crackle_01': [15890, 18520], '/edits-vinyl/dusty_vinyl_crackle_02': [8505, 13600],
  '/gear-cape/cotton_flap_01': [95, 509], '/gear-cape/fabric_flap_07': [270, 713], '/gear-rope/rope_snap_tight_03': [30, 253], '/gear-rope/rope_snap_tight_04': [20, 358], '/gear-rope/rope_tug_01': [15, 268],
  '/gear-rope/rope_whoosh_01': [70, 326], '/gear-spray/paint_can_spray_01': [170, 1442], '/gear-spray/paint_can_spray_02': [60, 295], '/guns2-window-smash/window_pane_smash_07': [15, 1513], '/guns2-window-smash/window_pane_smash_09': [10, 699],
  '/guns2-window-smash/window_pane_smash_13': [15, 946], '/guns2-window-smash/window_smash_indoors_01': [20, 1284], '/guns2-window-smash/window_smash_indoors_06': [20, 648], '/guns2-window-smash/window_smash_indoors_18': [50, 1800], '/kitchen-cork/wine_cork_pop_01': [5, 240],
  '/kitchen-curtain/old_curtain_on_track_02': [405, 900], '/kitchen-curtain/old_curtain_on_track_03': [470, 1000], '/kitchen-curtain/old_curtain_on_track_04': [230, 800], '/kitchen-sizzle/hot_pan_spitting_02': [670, 1900], '/melee-whip/leather_lash_01': [25, 530],
  '/melee-whip/leather_lash_04': [20, 534], '/melee-whip/leather_lash_07': [25, 525], '/melee-whip/whip_lash_01': [270, 710], '/melee-whip/whip_lash_04': [235, 650], '/melee-whip/whip_lash_05': [265, 670],
  '/melee-whoosh/cable_whoosh_01': [170, 740], '/melee-whoosh/net_pole_swish_01': [65, 250], '/music-cymbals/china_cymbal_01': [100, 4002], '/music-cymbals/clash_cymbals_hard_01': [15, 4977], '/music-drum-roll/snare_roll_with_hit_01': [1200, 1470],
  '/music-guitar/steel_strum_c_01': [90, 1429], '/music-guitar/steel_strum_e_minor_01': [40, 1490], '/music-guitar/steel_strum_g_01': [40, 1208], '/music-organ/organ_c4_01': [565, 4275], '/music-organ/organ_fs4_01': [420, 3688],
  '/music-piano/old_piano_stab_01': [40, 4551], '/music-strings-long/violas_a4_tremolo_01': [6565, 10700], '/music-strings-long/violins_a3_tremolo_01': [8545, 10200], '/music-strings/violins_a4_01': [180, 1066], '/music-strings/violins_fs4_01': [150, 876],
  '/music-timpani/timpani_a_sharp_01': [25, 4010], '/music-timpani/timpani_high_f_01': [20, 4009], '/music-timpani/timpani_high_f_02': [20, 4009], '/music-war-drum/big_ethnic_drum_mallet_01': [15, 1482], '/music-war-drum/big_ethnic_drum_mallet_02': [15, 1506],
  '/music-war-drum/big_ethnic_drum_sticks_01': [20, 1506], '/music-war-drum/large_bass_drum_01': [15, 3506], '/office-card-swipe/card_swipe_machine_01': [135, 200], '/office-card-swipe/card_swipe_reader_02': [320, 575], '/office-slide-projector/projector_lamp_on_01': [10, 218],
  '/ruin-window/window_smash_c_01': [20, 2900], '/ruin-window/window_smash_d_01': [45, 2800], '/signals-cassette/cassette_player_key_01': [35, 600], '/signals-cassette/deck_button_hard_01': [15, 435], '/signals-cassette/marantz_rewind_02': [175, 5200],
  '/signals-cassette/tascam_play_01': [45, 830], '/signals-radio-tuning/car_radio_flip_01': [2125, 2169], '/signals-radio-tuning/old_radio_band_01': [1795, 3000], '/signals-radio-tuning/old_radio_band_02': [1255, 2600], '/signals-radio-tuning/shortwave_whistle_sweep_03': [1180, 2400],
  '/signals-radio-tuning/shortwave_whistle_sweep_07': [1450, 3200], '/sports-basketball/net_a3': [45, 360], '/sports-basketball/net_a5': [115, 320], '/sports-basketball/net_a6': [60, 500], '/sports-football/kick_b3': [50, 350],
  '/sports-football/kick_b9': [25, 340], '/sports-ice-skate/glide_a3': [560, 1350], '/sports-ice-skate/glide_a4': [505, 1120], '/sports-ice-skate/glide_a5': [325, 700], '/sports-tennis/hit_a1': [55, 599],
  '/sports-tennis/smash_b1': [5, 400], '/steps2-sand/dry_sand_a_02': [170, 387], '/steps2-sand/dry_sand_b_03': [105, 332], '/transitions-camera/compact_camera_wind_01': [80, 580], '/transitions-camera/compact_camera_wind_02': [80, 530],
  '/transitions-camera/digital_camera_shutter_01': [100, 500], '/transitions-camera/film_camera_shutter_a_01': [120, 620], '/transitions-camera/film_camera_shutter_a_02': [200, 600], '/transitions-cloth/blanket_shake_01': [500, 780], '/transitions-cloth/blanket_shake_02': [450, 800],
  '/transitions-cloth/blanket_shake_03': [450, 1050], '/transitions-cloth/blanket_shake_06': [500, 1000], '/transitions-cloth/blanket_shake_09': [560, 1060], '/transitions-cloth/blanket_shake_10': [520, 1020], '/transitions-cloth/body_movement_air_01': [70, 705],
  '/transitions-cloth/jacket_swing_02': [350, 750], '/transitions-cloth/jacket_swing_03': [300, 700], '/transitions-cloth/jacket_swing_04': [350, 750], '/transitions-cloth/jacket_swing_05': [300, 700], '/transitions-cloth/jacket_swing_06': [300, 700],
  '/transitions-cloth/leather_jacket_swing_01': [250, 600], '/transitions-cloth/leather_jacket_swing_02': [300, 650], '/transitions-cloth/leather_jacket_swing_03': [300, 600], '/transitions-cloth/shirt_swish_03': [300, 800], '/transitions-cloth/shirt_swish_06': [350, 850],
  '/transitions-cloth/shirt_swish_07': [350, 849], '/transitions-film/film_projector_16mm_02': [190, 370], '/transitions-film/film_projector_8mm_01': [495, 1300], '/transitions-film/super8_projector_02': [1000, 1850], '/transitions-fire/alcohol_flame_01': [250, 700],
  '/transitions-fire/alcohol_flame_02': [250, 700], '/transitions-fire/alcohol_flame_03': [250, 700], '/transitions-fire/alcohol_flame_04': [250, 699], '/transitions-static/long_wave_static_01': [230, 650], '/transitions-static/long_wave_static_02': [15, 610],
  '/transitions-static/medium_wave_static_01': [45, 699], '/transitions-static/medium_wave_static_02': [250, 550], '/transitions-static/medium_wave_static_03': [250, 850], '/transitions-static/walkie_talkie_burst_01': [60, 160], '/transitions-swing/cane_swing_02': [220, 570],
  '/transitions-swing/cane_swing_04': [220, 570], '/transitions-swing/cane_swing_05': [220, 570], '/transitions-swing/cane_swing_06': [220, 570], '/transitions-swing/coat_hanger_swing_02': [140, 429], '/transitions-swing/coat_hanger_swing_04': [160, 440],
  '/transitions-swing/door_swing_air_01': [350, 750], '/transitions-swing/door_swing_air_02': [180, 580], '/transitions-swing/door_swing_air_03': [350, 800], '/transitions-swing/fishing_rod_swish_02': [300, 650], '/transitions-swing/fishing_rod_swish_03': [300, 649],
  '/transitions-swing/fishing_rod_swish_04': [300, 650], '/transitions-swing/fishing_rod_swish_07': [300, 700], '/transitions-swing/fishing_rod_swish_08': [300, 700], '/transitions-swing/golf_club_swing_01': [300, 560], '/transitions-swing/golf_club_swing_02': [350, 850],
  '/transitions-swing/golf_club_swing_03': [350, 650], '/transitions-swing/plastic_pipe_swoosh_01': [250, 599], '/transitions-swing/plastic_pipe_swoosh_03': [250, 550], '/transitions-swing/plastic_pipe_swoosh_04': [250, 600], '/transitions-swing/plastic_pipe_swoosh_05': [250, 599],
  '/transitions-swing/plastic_rod_spin_01': [1445, 1600], '/transitions-swing/racket_swing_01': [250, 550], '/transitions-swing/racket_swing_03': [250, 550], '/transitions-swing/rope_whirl_01': [1500, 2100], '/transitions-swing/spiral_hose_swish_01': [400, 820],
  '/transitions-swing/spiral_hose_swish_02': [400, 900], '/transitions-swing/spiral_hose_swish_03': [450, 1000], '/transitions-swing/spiral_hose_swish_04': [450, 1050], '/transitions-swing/spiral_hose_swish_05': [450, 1000], '/transitions-swing/spiral_hose_swish_06': [450, 1050],
  '/transitions-swing/spiral_hose_swish_07': [500, 1100], '/transitions-swing/spiral_hose_swish_08': [385, 1034], '/transitions-swing/spiral_hose_swish_09': [450, 1050], '/transitions-swing/spiral_hose_swish_10': [600, 1300], '/transitions-swing/spiral_hose_swish_11': [600, 1300],
  '/transitions-swing/stick_whirl_01': [900, 1350], '/transitions-swing/tennis_racket_swing_01': [160, 460], '/transitions-swing/tennis_racket_swing_02': [160, 460], '/transitions-swing/tennis_racket_swing_03': [160, 460], '/transitions-swing/tennis_racket_swing_04': [160, 460],
  '/transitions-swing/tennis_racket_swing_05': [160, 460], '/transitions-tape/reel_to_reel_key_01': [60, 560], '/transitions-tape/reel_to_reel_rewind_01': [3265, 3400], '/transitions-tape/reel_to_reel_rewind_02': [65, 3000], '/transitions-tape/tape_deck_key_01': [65, 610],
  '/transitions-tape/tape_deck_rewind_01': [75, 2950], '/transitions-vehicle/mountain_bike_pass_01': [1700, 3400], '/transitions-vehicle/skate_scooter_pass_01': [1700, 3300], '/transitions-vehicle/ski_pass_01': [700, 2200], '/transitions-vehicle/ski_pass_02': [1395, 3200],
  '/transitions-zip/backpack_zip_01': [420, 750], '/transitions-zip/backpack_zip_02': [380, 710], '/transitions-zip/large_zip_01': [1270, 1500], '/transitions-zip/rope_on_rope_01': [200, 395], '/transitions-zip/rope_on_rope_02': [160, 360],
  '/transitions-zip/rope_on_rope_03': [120, 260], '/vehicles-bicycle-wheel/freewheel_clicks_01': [3810, 9050], '/vehicles-bicycle-wheel/freewheel_close_01': [3775, 4800], '/vehicles-car-pass/golf_pass_gritty_road_01': [2635, 6000], '/vehicles-car-pass/race_car_pass_02': [975, 2600],
  '/vehicles-car-pass/race_car_pass_03': [800, 3950], '/vehicles-car-pass/smart_car_pass_01': [2825, 6000], '/vehicles-car-skid/chrysler_tyre_squeal_01': [285, 900], '/vehicles-car-skid/chrysler_tyre_squeal_03': [290, 850], '/vehicles-car-skid/nissan_tyre_chirp_01': [340, 1000],
  '/vehicles-jet-pass/eurofighter_pass_01': [2970, 5900], '/vehicles-jet-pass/eurofighter_pass_02': [2100, 5900], '/vehicles-skateboard/ollie_indoors_01': [335, 1000], '/vehicles-skateboard/ollie_street_01': [440, 1238], '/voices-breath/man_a_exhale_02': [30, 860],
  '/voices-breath/man_j1_exhale_01': [70, 678], '/voices-breath/man_o_sigh_01': [195, 1714], '/voices-breath/woman_k_sigh_01': [110, 1532], '/voices-breath/woman_y_sharp_inhale_01': [210, 598], '/voices-breath/woman_y_sharp_inhale_05': [200, 612],
  '/voices-breath/woman_y_sharp_inhale_06': [185, 556], '/water-bubbles/air_burst_1': [100, 2020], '/water-bubbles/air_burst_2': [450, 1750], '/water-bubbles/air_burst_3': [440, 1599], '/water-sail/sail_flap_2': [175, 820],
  '/water-sail/sail_flap_3': [135, 620], '/water-underwater/bubble_stream_1': [7745, 11100], '/water-underwater/bubble_stream_2': [3870, 11100], '/weather-snow/snow_mass_rush_01': [1200, 2050], '/weather-thunder/thunder_crack_rain_01': [140, 2600],
  '/weather-thunder/thunder_mountain_clap_01': [235, 5900], '/weather-thunder/thunder_strike_big_01': [1025, 5900], '/weather-wind-gust/wind_gust_corridor_01': [2895, 5900], '/weather-wind-gust/wind_gust_hard_01': [1525, 3400], '/weather-wind-gust/wind_gust_hard_02': [1645, 4600],
  '/weather-wind-gust/wind_gust_lookout_01': [3210, 5900], '/wild-leaves/dry_leaves_rustle_06': [95, 280], '/wild-leaves/dry_leaves_rustle_07': [85, 460], '/wild-leaves/leaves_scrunch_03': [95, 390], '/wild-wings/doves_fly_up_01': [510, 1757],
  '/wild-wings/pigeon_flock_take_off_01': [405, 6140], '/wild-wings/pigeon_wing_beats_01': [730, 1465], '/wild-wings/pigeons_burst_up_01': [285, 4019], '/wild-wings/pigeons_fly_away_02': [580, 1550], '/wood-floor-landings/loose_plank_jump_01': [20, 615],
  '/wood-floor-landings/loose_plank_jump_b_02': [15, 658], '/wood-floor-landings/plank_jump_01': [20, 572], '/wood-floor-landings/plank_jump_02': [15, 655], '/wood-floor-landings/plank_jump_03': [35, 598], '/wood-floor-landings/plank_jump_04': [15, 652],
  '/wood-floor-landings/shed_floor_stomp_10': [20, 540], '/wood-floor-landings/shed_floor_stomp_14': [25, 370], '/wood-floor-landings/shed_floor_stomp_18': [25, 455], 'air/air_burst_can_01': [25, 442], 'air/compressor_burst_01': [104, 1010],
  'air/tyre_valve_01': [299, 1206], 'air/valve_release_01': [29, 936], 'arrow/arrow_flyby_01': [60, 132], 'arrow/arrow_flyby_02': [39, 126], 'arrow/arrow_loosed_01': [94, 226],
  'arrow/arrows_overhead_01': [799, 1106], 'arrow/arrows_overhead_02': [859, 1366], 'bass/double_bass_c_01': [145, 1252], 'bass/double_bass_e_01': [179, 1386], 'bass/double_bass_g_01': [180, 1287],
  'bass/double_bass_shake_e_01': [355, 1862], 'blade/blade_slide_01': [104, 526], 'blade/katana_cut_01': [79, 726],
  'blade/katana_cut_02': [69, 691], 'blade/knife_drawn_01': [599, 1006], 'blade/knife_drawn_02': [399, 706], 'blade/knife_scrape_01': [399, 656], 'blade/knife_scrape_02': [399, 806],
  'blade/sword_drawn_01': [899, 1606], 'breath/mouth_whoosh_01': [150, 392],
  'breath/sigh_01': [169, 1076], 'cable/cable_swing_01': [124, 351], 'cable/rope_swish_01': [59, 186], 'cable/rope_swish_02': [59, 266], 'cable/usb_cable_01': [95, 377],
  'card/card_flick_01': [239, 421], 'card/card_flick_02': [44, 226], 'card/card_flick_03': [34, 221], 'card/cards_thrown_01': [199, 466], 'card/cards_thrown_03': [59, 136],
  'card/cards_thrown_04': [199, 406], 'card/cards_thrown_05': [199, 456], 'clap/hands_big_01': [24, 256], 'clap/hands_big_02': [29, 241], 'clap/hands_circle_01': [39, 246],
  'clap/hands_circle_04': [39, 246], 'clap/hands_four_01': [29, 156], 'clap/hands_four_03': [29, 156], 'clap/hands_four_04': [24, 151], 'clap/hands_group_01': [20, 337],
  'clap/hands_group_02': [30, 307], 'clap/hands_group_03': [35, 317], 'clap/hands_group_04': [25, 317], 'clap/hands_many_01': [5, 342], 'clap/hands_three_03': [0, 182],
  'clap/high_five_01': [34, 281], 'clap/high_five_02': [29, 301], 'cloth/cloth_flap_01': [119, 456], 'cloth/parachute_swish_01': [119, 526], 'cloth/parachute_swish_02': [119, 526],
  'cloth/towel_throw_01': [99, 429], 'curtain/curtain_h2_01': [189, 606], 'curtain/curtains_drawn_01': [249, 456], 'curtain/curtains_drawn_02': [499, 706], 'curtain/shower_curtain_pull_01': [699, 1406],
  'curtain/shower_curtain_pull_02': [699, 1206], 'cymbal/clash_01': [65, 3572], 'cymbal/clash_02': [45, 3552], 'cymbal/suspended_swell_01': [1265, 3772], 'cymbal/suspended_swell_02': [1255, 3762],
  'door/truck_door_01': [40, 452], 'door/truck_door_02': [44, 476], 'drum/bass_drum_roll_01': [759, 2366], 'drum/bass_drum_roll_02': [1199, 2806], 'hand/cello_bow_swipe_01': [74, 321],
  'hand/cello_bow_swipe_02': [80, 352], 'hand/classic_swish_03': [69, 436], 'hand/gentle_swish_01': [69, 481], 'hand/quick_swish_01': [25, 167], 'hand/quick_swish_03': [40, 152],
  'hand/quick_swish_04': [35, 172], 'hand/quick_swish_05': [75, 307], 'hand/quick_swish_06': [35, 537], 'hand/swing_04': [99, 291], 'hand/swing_05': [89, 241],
  'hand/swing_06': [55, 117], 'hand/swing_07': [94, 291], 'hand/swing_08': [99, 286], 'hand/swing_09': [124, 316], 'hand/swing_10': [134, 656],
  'hand/twirl_02': [1070, 1565], 'hand/twirl_03': [1125, 1765], 'leaves/leaf_rake_02': [359, 666], 'leaves/leaf_rake_04': [199, 466], 'leaves/leaves_kicked_03': [199, 406],
  'leaves/leaves_kicked_04': [149, 356], 'lens/autofocus_01': [164, 571], 'lens/autofocus_02': [359, 486], 'lens/focus_ring_01': [309, 476], 'lens/zoom_motor_01': [89, 1096],
  'lens/zoom_motor_02': [39, 1046], 'lens/zoom_stop_01': [39, 86], 'mat/mat_woom_04': [154, 1061], 'mat/mat_woom_06': [164, 466], 'paper/hand_fan_01': [139, 406],
  'paper/paper_flutter_01': [60, 327], 'paper/paper_flutter_02': [44, 231], 'pass/bike_pass_01': [899, 1806], 'pass/bmx_pass_01': [899, 1406], 'pass/bmx_pass_02': [799, 1606],
  'pass/car_pass_01': [725, 2132], 'pass/skateboard_pass_01': [1199, 2406], 'photo/polaroid_shot_01': [74, 2781], 'pop/champagne_cork_01': [54, 351], 'pop/plastic_pop_01': [54, 301],
  'pop/plastic_pop_03': [69, 206], 'pop/plastic_pop_05': [24, 141], 'projector/super8_on_01': [199, 2706], 'projector/super8_run_up_01': [29, 2436], 'projector/super8_toggle_01': [85, 2592],
  'projector/super8_toggle_02': [59, 2566], 'projector/super8_toggle_04': [59, 366], 'projector/super8_toggle_05': [59, 366], 'rod/bamboo_stick_swing_01': [35, 132], 'rod/thin_rod_swoosh_01': [64, 271],
  'rod/thin_rod_swoosh_02': [64, 226], 'rod/thin_rod_swoosh_03': [64, 196], 'rod/thin_rod_swoosh_04': [64, 271], 'rod/thin_rod_swoosh_05': [64, 276], 'rod/thin_rod_swoosh_06': [64, 271],
  'rod/thin_rod_swoosh_08': [74, 196], 'rod/thin_rod_swoosh_09': [49, 146], 'rod/thin_rod_swoosh_10': [79, 171], 'rod/wooden_stick_flick_02': [60, 342], 'rod/wooden_stick_flick_03': [139, 446],
  'rope/rope_swing_01': [79, 241], 'rope/rope_swing_02': [79, 196], 'rope/rope_twirl_01': [999, 1126], 'rope/rope_twirl_02': [999, 1126], 'ruler/plastic_ruler_swish_01': [54, 296],
  'ruler/plastic_ruler_swish_02': [49, 206], 'sand/large_shaker_01': [115, 582], 'sand/large_shaker_03': [249, 766], 'sand/large_shaker_04': [135, 672], 'sand/rainstick_pass_01': [589, 926],
  'sand/rainstick_pass_02': [199, 756], 'sand/rainstick_pass_03': [699, 1006], 'skate/powerslide_01': [499, 876], 'skate/powerslide_02': [299, 806], 'snap/finger_snap_01': [39, 126],
  'snap/finger_snap_02': [34, 151], 'snap/finger_snap_03': [24, 106], 'snap/finger_snap_04': [15, 87], 'snap/finger_snap_05': [35, 92], 'snow/snow_shovelled_01': [199, 906],
  'snow/snow_shovelled_02': [199, 906], 'snow/snow_shovelled_03': [419, 1276], 'snow/snow_skid_02': [555, 902], 'snow/snowboard_slide_01': [699, 1606], 'snow/snowboard_slide_02': [699, 1606],
  'stomp/foot_stomp_01': [34, 431], 'stomp/foot_stomp_02': [29, 236], 'stomp/foot_stomp_03': [29, 236], 'stomp/foot_stomp_04': [29, 231], 'stomp/foot_stomp_05': [29, 236],
  'stomp/foot_stomp_06': [29, 226], 'stomp/heavy_stomp_01': [59, 326], 'stomp/heavy_stomp_02': [44, 311], 'stomp/heavy_stomp_03': [49, 316], 'stomp/heavy_stomp_04': [44, 311],
  'stomp/stairwell_stomp_01': [5, 912], 'vinyl/lazy_scratch_01': [29, 296], 'vinyl/lazy_scratch_02': [29, 296], 'vinyl/needle_lands_01': [59, 1616], 'vinyl/needle_lands_02': [179, 2086],
  'vinyl/needle_lands_03': [39, 2246], 'vinyl/needle_lands_04': [229, 2136], 'vinyl/needle_lands_05': [49, 1356], 'vinyl/needle_lands_06': [139, 2045], 'vinyl/record_drag_01': [199, 626],
  'vinyl/record_drag_02': [699, 1206], 'vinyl/record_drag_03': [29, 896], 'vinyl/record_pull_01': [49, 536], 'vinyl/record_scratched_01': [479, 812], 'vinyl/record_spin_01': [19, 726],
  'vinyl/record_stop_01': [70, 777], 'vinyl/record_stop_02': [19, 1393], 'whip/belt_snap_b_01': [15, 272], 'whip/belt_snap_b_02': [24, 281], 'whip/belt_snap_b_03': [24, 281],
  'whip/whip_crack_a_01': [39, 246], 'whip/whip_crack_a_02': [39, 246], 'whip/whip_crack_a_03': [39, 246], 'zip/jacket_zip_03': [399, 906], 'zip/jacket_zip_04': [899, 1246],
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
  return { source: id[0] === '/' ? `cc0${id}.flac` : `cc0/moves-${id}.flac`, startMs: Math.max(0, Math.round((reverse ? size - start - used : start) * 10) / 10), ...(wait > 0.5 && { atMs: Math.round(wait * 10) / 10 }),
    durationMs: Math.floor(n), ...(pitch && { pitch }), ...(k && { pitch, pitchTo }), ...(reverse && { reverse }),
    fadeInMs: Math.max(2, Math.round((lead - wait) * rise)), fadeOutMs: Math.max(4, Math.round((n - lead + wait) * fall)), ...(decay && { holdMs: Math.round(lead - wait), decayMs: Math.round(decay) }), ...rest };
};
// A click, slam or shutter: starts just before its attack instead of fading in.
const hit = (peak, length, lead = 8) => (id, { pitch = 0, top = TAKES[id][0], at = 0, lead: early = lead, ...rest } = {}) => {
  const rate = 2 ** (pitch / 12), before = Math.min(early, top / rate);
  return { source: id[0] === '/' ? `cc0${id}.flac` : `cc0/moves-${id}.flac`, startMs: Math.max(0, Math.round(top - before * rate)), atMs: Math.round(peak + at - before),
    durationMs: Math.floor(Math.min(length, (TAKES[id][1] - top) / rate + before)), ...(pitch && { pitch }), fadeInMs: early > 12 ? Math.round(early * 0.7) : 1, fadeOutMs: Math.round(length * 0.5), ...rest };
};
const pool = (make, ids, options = {}) => ids.map(id => (Array.isArray(id) ? make(id[0], { ...options, ...id[1] }) : make(id, options)));
// Air crosses the picture from left to right, or back.
// The numbers are uneven because the loudest moment comes a third of the way in and should sit in the middle.
const LR = { pan: -0.72, panTo: 1 }, RL = { pan: 0.72, panTo: -1 }, lr = { pan: -0.4, panTo: 0.55 }, rl = { pan: 0.4, panTo: -0.55 };
// Where each kind peaks, and the longest it lasts, in ms.
const light = move(80, 270), dress = move(150, 460), lash = move(100, 330), twice = move(370, 640), flutter = move(180, 520);
const cine = move(600, 1750), big = move(350, 1250), back = move(650, 800), rumble = move(450, 1500), burst = move(70, 650), turns = move(800, 1150), rise = move(330, 760), sink = move(300, 850);
// Transitions put the cut at 300 ms. `strike` is the contact on the cut, `close` the air that closes in on it, `wide` a longer pass.
const go = move(300, 850), close = move(294, 420), wide = move(450, 1400), strike = hit(300, 900), long = hit(300, 1700);
// Air to carry an object along: real things swung or shaken past a microphone.
const hose = ['/transitions-swing/spiral_hose_swish_08', '/transitions-swing/spiral_hose_swish_03', '/transitions-swing/spiral_hose_swish_09', '/transitions-swing/spiral_hose_swish_10'];
const hoseFast = ['/transitions-swing/spiral_hose_swish_02', '/transitions-swing/spiral_hose_swish_01', '/transitions-swing/spiral_hose_swish_05', '/transitions-swing/spiral_hose_swish_04'];
const jacket = ['/transitions-cloth/jacket_swing_05', '/transitions-cloth/jacket_swing_03', '/transitions-cloth/jacket_swing_04'];
const leather = ['/transitions-cloth/leather_jacket_swing_01', '/transitions-cloth/leather_jacket_swing_02', '/transitions-cloth/leather_jacket_swing_03'];
const duvet = ['/transitions-cloth/blanket_shake_09', '/transitions-cloth/blanket_shake_01', '/transitions-cloth/blanket_shake_10'];
const doorAir = ['/transitions-swing/door_swing_air_01', '/transitions-swing/door_swing_air_03', '/transitions-swing/door_swing_air_02'];
const golf = ['/transitions-swing/golf_club_swing_01', '/transitions-swing/golf_club_swing_03', '/transitions-swing/golf_club_swing_02'];
const rod = ['/transitions-swing/fishing_rod_swish_04', '/transitions-swing/fishing_rod_swish_07', '/transitions-swing/fishing_rod_swish_02'];
const cane = ['/transitions-swing/cane_swing_02', '/transitions-swing/cane_swing_04', '/transitions-swing/cane_swing_05'];
// The peak at the start: something is switched on, dropped or yanked and the rest follows.
const now = hit(60, 1900), nowShort = hit(60, 700), yank = move(80, 1150), slow = move(60, 1600), later = move(700, 1900);
export default {
  'swish-light': { designs: [
    // A thin rod, one clean flick.
    [pool(light, ['rod/thin_rod_swoosh_01', 'rod/thin_rod_swoosh_05', 'rod/thin_rod_swoosh_08', 'rod/thin_rod_swoosh_03'], { gainDb: 0, highpassHz: 300, pitch: 3, ...LR }),
      pool(light, ['hand/quick_swish_05', 'hand/quick_swish_06', 'hand/quick_swish_01'], { gainDb: -7, highpassHz: 1500, ...LR })],
    // A cello bow cut through the air.
    [pool(light, ['hand/cello_bow_swipe_01', 'hand/cello_bow_swipe_02'], { gainDb: 0, highpassHz: 250, pitch: 1, ...RL }),
      pool(light, ['rod/thin_rod_swoosh_09', 'rod/thin_rod_swoosh_10'], { gainDb: -7, highpassHz: 1500, ...RL })],
    // A plastic ruler, all edge and no weight.
    [pool(light, ['ruler/plastic_ruler_swish_01', 'ruler/plastic_ruler_swish_02'], { gainDb: 0, highpassHz: 250, ...RL }),
      pool(light, ['hand/gentle_swish_01', 'hand/swing_06', 'hand/quick_swish_03'], { gainDb: -8, highpassHz: 300, ...RL })],
    // A hand-made swish with a soft, bright edge.
    [pool(light, ['hand/classic_swish_03', 'hand/swing_08', 'hand/quick_swish_04'], { gainDb: 0, highpassHz: 250, ...LR }),
      pool(light, ['/transitions-swing/fishing_rod_swish_03', '/transitions-swing/fishing_rod_swish_08'], { gainDb: -13, highpassHz: 3000, ...LR })],
    // A wooden stick.
    [pool(light, ['rod/wooden_stick_flick_02', 'rod/bamboo_stick_swing_01', 'rod/wooden_stick_flick_03'], { gainDb: 0, highpassHz: 300, pitch: 2, ...RL }),
      pool(light, ['/melee-whoosh/net_pole_swish_01', '/transitions-swing/cane_swing_06'], { gainDb: -6, highpassHz: 1200, ...RL })],
  ] },
  'swish-cloth': { designs: [
    // A shirt is swept past.
    [pool(dress, ['/transitions-cloth/shirt_swish_07', '/transitions-cloth/shirt_swish_06', '/transitions-cloth/shirt_swish_03'], { gainDb: 0, highpassHz: 200, pitch: 2, decay: 60, ...LR }),
      pool(dress, ['/transitions-cloth/jacket_swing_03', '/transitions-cloth/jacket_swing_04'], { gainDb: -5, highpassHz: 900, pitch: 3, decay: 80, ...LR })],
    // A coat turns with its wearer.
    [pool(dress, ['/transitions-cloth/leather_jacket_swing_01', '/transitions-cloth/leather_jacket_swing_03', '/transitions-cloth/jacket_swing_05'], { gainDb: 0, highpassHz: 130, pitch: 1, rise: 1, decay: 220, ...RL }),
      pool(dress, ['/transitions-cloth/body_movement_air_01', '/gear-cape/fabric_flap_07'], { gainDb: -4, highpassHz: 300, ...RL })],
    // A sail catches a breath of wind.
    [pool(dress, ['/water-sail/sail_flap_2', '/water-sail/sail_flap_3'], { gainDb: 0, highpassHz: 160, pitch: 2, decay: 110, ...LR }),
      pool(dress, ['/transitions-cloth/jacket_swing_04', '/transitions-cloth/leather_jacket_swing_02'], { gainDb: -2, highpassHz: 500, decay: 130, ...LR })],
    // A sheet is thrown over a bed.
    [pool(dress, ['/transitions-cloth/blanket_shake_09', '/transitions-cloth/blanket_shake_10'], { gainDb: 0, highpassHz: 110, pitch: -1, decay: 160, ...RL }),
      pool(dress, ['/creatures-wings/jacket_waved', '/gear-cape/cotton_flap_01'], { gainDb: -5, highpassHz: 250, decay: 90, ...RL })],
  ] },
  'swish-double': { designs: [
    // A stick cuts out and back.
    [pool(twice, ['hand/swing_05', 'hand/swing_04', 'hand/swing_07'], { gainDb: -3, highpassHz: 180, at: -280, pan: -0.8, panTo: 0.6 }),
      pool(twice, ['hand/swing_09', 'hand/swing_08', 'hand/swing_10'], { gainDb: 0, highpassHz: 180, rise: 0.35, pan: 0.8, panTo: -0.8 }),
      pool(twice, ['/transitions-swing/plastic_pipe_swoosh_04', '/transitions-swing/plastic_pipe_swoosh_03'], { gainDb: -9, highpassHz: 90, rise: 0.3, decay: 90 })],
    // A tennis racket, forehand and backhand.
    [pool(twice, ['/transitions-swing/tennis_racket_swing_02', '/transitions-swing/tennis_racket_swing_04'], { gainDb: -3, highpassHz: 160, at: -280, pan: 0.8, panTo: -0.6 }),
      pool(twice, ['/transitions-swing/tennis_racket_swing_03', '/transitions-swing/tennis_racket_swing_05'], { gainDb: 0, highpassHz: 160, rise: 0.35, pan: -0.8, panTo: 0.8 }),
      pool(twice, ['/transitions-swing/racket_swing_01', '/transitions-swing/racket_swing_03'], { gainDb: -9, highpassHz: 90, rise: 0.3, decay: 90 })],
    // Two flicks of a thin rod.
    [pool(twice, ['rod/thin_rod_swoosh_04', 'rod/thin_rod_swoosh_02'], { gainDb: -3, highpassHz: 250, at: -280, pan: -0.8, panTo: 0.6 }),
      pool(twice, ['rod/thin_rod_swoosh_05', 'rod/thin_rod_swoosh_06'], { gainDb: 0, highpassHz: 250, pitch: 1.5, rise: 0.35, pan: 0.8, panTo: -0.8 }),
      pool(twice, ['/transitions-swing/cane_swing_02', '/transitions-swing/cane_swing_04'], { gainDb: -8, highpassHz: 120, rise: 0.3 })],
    // A coat sleeve, there and back.
    [pool(twice, ['/transitions-cloth/jacket_swing_06', '/transitions-cloth/jacket_swing_03'], { gainDb: -3, highpassHz: 160, pitch: 5, at: -280, pan: 0.8, panTo: -0.6 }),
      pool(twice, ['/transitions-cloth/jacket_swing_05', '/transitions-cloth/jacket_swing_02'], { gainDb: 0, highpassHz: 160, pitch: 4, rise: 0.35, pan: -0.8, panTo: 0.8 })],
  ] },
  'swish-flutter': { designs: [
    // An umbrella shivers as it is swung.
    [pool(flutter, ['/creatures-wings/umbrella_flap_08', '/creatures-wings/umbrella_flap_03', '/creatures-wings/umbrella_flap_10'], { gainDb: 0, highpassHz: 160, ...LR }),
      pool(flutter, ['/transitions-cloth/jacket_swing_03', '/transitions-cloth/jacket_swing_04'], { gainDb: -6, highpassHz: 200, ...LR })],
    // A sheet of paper rattles through the air.
    [pool(flutter, ['paper/paper_flutter_01', 'paper/paper_flutter_02', ['paper/hand_fan_01', { pitch: 0 }]], { gainDb: 0, highpassHz: 250, pitch: -2, ...RL }),
      pool(flutter, ['/transitions-swing/door_swing_air_01', '/transitions-cloth/jacket_swing_03'], { gainDb: -2, highpassHz: 120, ...RL })],
    // A towel is thrown and ripples.
    [pool(flutter, ['cloth/towel_throw_01', 'cloth/cloth_flap_01'], { gainDb: 0, highpassHz: 150, pitch: 1, ...LR }),
      pool(flutter, ['/transitions-cloth/leather_jacket_swing_02', '/transitions-cloth/jacket_swing_04'], { gainDb: -5, highpassHz: 500, ...LR })],
    // A parachute catches the air.
    [pool(flutter, ['cloth/parachute_swish_01', 'cloth/parachute_swish_02'], { gainDb: -2, highpassHz: 220, rise: 0.3, decay: 30, ...RL }),
      pool(flutter, ['/transitions-swing/spiral_hose_swish_01', '/transitions-swing/spiral_hose_swish_02'], { gainDb: -6, highpassHz: 1200, decay: 60, ...RL })],
  ] },
  'whoosh-cinematic': { designs: [
    // A jacket and a skier, slowed to a long sweep.
    [pool(cine, ['/transitions-cloth/jacket_swing_05', '/transitions-cloth/jacket_swing_02', '/transitions-cloth/jacket_swing_06'], { gainDb: 0, highpassHz: 60, pitch: -10, decay: 420, ...lr }),
      pool(cine, ['/transitions-vehicle/ski_pass_01', '/transitions-vehicle/ski_pass_02'], { gainDb: -5, highpassHz: 400, pitch: -3, decay: 420, ...LR }),
      pool(cine, ['mat/mat_woom_06', 'mat/mat_woom_04'], { gainDb: -10, highpassHz: 45, rise: 0.4, decay: 45 })],
    // Hard gusts of wind close in and sweep away.
    [pool(cine, ['/weather-wind-gust/wind_gust_hard_01', '/weather-wind-gust/wind_gust_corridor_01', '/weather-wind-gust/wind_gust_lookout_01'], { gainDb: 0, highpassHz: 140, decay: 380, ...rl }),
      pool(cine, ['/transitions-swing/spiral_hose_swish_09', '/transitions-swing/spiral_hose_swish_10'], { gainDb: -3, highpassHz: 250, pitch: -10, decay: 420, ...RL })],
    // A blade glides across ice.
    [pool(cine, ['/sports-ice-skate/glide_a5', '/sports-ice-skate/glide_a4', '/sports-ice-skate/glide_a3'], { gainDb: 0, highpassHz: 90, pitch: -9, decay: 420, ...LR }),
      pool(cine, ['/transitions-cloth/blanket_shake_09', '/transitions-cloth/blanket_shake_10', '/transitions-cloth/blanket_shake_02'], { gainDb: -3, highpassHz: 50, pitch: -9, decay: 420, ...lr })],
  ] },
  'whoosh-big': { designs: [
    // A heavy blanket and a chair mat push a wall of air.
    [pool(big, ['/transitions-cloth/blanket_shake_03', '/transitions-cloth/blanket_shake_06'], { gainDb: 0, highpassHz: 70, pitch: -4, ...lr }),
      pool(big, ['/transitions-swing/spiral_hose_swish_10', '/transitions-swing/spiral_hose_swish_11'], { gainDb: -2, highpassHz: 300, pitch: -8, ...LR }),
      pool(big, ['mat/mat_woom_04', 'mat/mat_woom_06'], { gainDb: -8, highpassHz: 45, rise: 0.5, decay: 45 })],
    // A tarpaulin is heaved past.
    [pool(big, ['/creatures-wind/tarp_whoosh_01', '/creatures-wind/tarp_whoosh_02'], { gainDb: 0, highpassHz: 80, pitch: -3, decay: 300, ...RL }),
      pool(big, ['/transitions-cloth/leather_jacket_swing_03', '/transitions-cloth/leather_jacket_swing_01'], { gainDb: -4, highpassHz: 300, pitch: -7, ...RL }),
      pool(big, ['mat/mat_woom_04', 'mat/mat_woom_06'], { gainDb: -8, highpassHz: 45, rise: 0.5, decay: 45 })],
    // A car tears by, then the air it drags.
    [pool(big, ['pass/car_pass_01'], { gainDb: 0, highpassHz: 80, pitch: -4, pitchTo: -6, decay: 300, ...LR }),
      pool(big, ['/transitions-swing/door_swing_air_01', '/transitions-swing/door_swing_air_02', '/transitions-swing/door_swing_air_03'], { gainDb: -1, highpassHz: 60, pitch: -8, ...lr })],
  ] },
  'whoosh-reverse': { designs: [
    // A skier played backwards: the hiss builds and is cut off.
    [pool(back, ['/transitions-vehicle/ski_pass_01'], { gainDb: 0, highpassHz: 120, reverse: true, rise: 1, fall: 0.9, decay: 40, ...LR }),
      pool(back, ['/transitions-swing/spiral_hose_swish_10', '/transitions-swing/spiral_hose_swish_08'], { gainDb: -1, highpassHz: 80, reverse: true, pitch: -10, rise: 1, decay: 40, ...lr })],
    // A gust of wind drawn in.
    [pool(back, ['/weather-wind-gust/wind_gust_hard_02', '/weather-wind-gust/wind_gust_hard_01'], { gainDb: 0, highpassHz: 160, reverse: true, rise: 1, decay: 40, pitch: 2, ...RL }),
      pool(back, ['/transitions-cloth/jacket_swing_03', '/transitions-cloth/jacket_swing_06'], { gainDb: -3, highpassHz: 250, reverse: true, pitch: -10, rise: 1, decay: 40, ...RL })],
    // An ice skate pulled back.
    [pool(back, ['/sports-ice-skate/glide_a5', '/sports-ice-skate/glide_a4'], { gainDb: 0, highpassHz: 120, reverse: true, pitch: -7, rise: 1, decay: 40, ...LR }),
      pool(back, ['/transitions-cloth/blanket_shake_09', '/transitions-cloth/blanket_shake_03'], { gainDb: -4, highpassHz: 60, reverse: true, pitch: -5, rise: 1, decay: 40, ...lr })],
  ] },
  'whoosh-rumble': { designs: [
    // Rubber mat and a duvet: weight and air together.
    [pool(rumble, ['/transitions-cloth/blanket_shake_10', '/transitions-cloth/blanket_shake_06'], { gainDb: 0, highpassHz: 60, pitch: -7, ...lr }),
      pool(rumble, ['mat/mat_woom_04', 'mat/mat_woom_06'], { gainDb: -11, highpassHz: 40, rise: 0.5, decay: 50, ...lr }),
      pool(rumble, ['/transitions-swing/spiral_hose_swish_10', '/transitions-swing/spiral_hose_swish_09'], { gainDb: -4, highpassHz: 400, pitch: -9, ...LR })],
    // A jet far overhead under a gust.
    [pool(rumble, ['/vehicles-jet-pass/eurofighter_pass_01', '/vehicles-jet-pass/eurofighter_pass_02'], { gainDb: 0, highpassHz: 45, pitch: -2, decay: 320, ...rl }),
      pool(rumble, ['/transitions-cloth/leather_jacket_swing_02', '/transitions-cloth/leather_jacket_swing_03'], { gainDb: -2, highpassHz: 250, pitch: -9, ...RL })],
    // A tarpaulin rolls over like a wave.
    [pool(rumble, ['/creatures-wind/tarp_whoosh_02', '/creatures-wind/tarp_whoosh_01'], { gainDb: 0, highpassHz: 45, pitch: -8, decay: 340, ...lr }),
      pool(rumble, ['/transitions-cloth/jacket_swing_05', '/transitions-cloth/jacket_swing_02'], { gainDb: -3, highpassHz: 300, pitch: -9, ...LR }),
      pool(rumble, ['mat/mat_woom_06', 'mat/mat_woom_04'], { gainDb: -9, highpassHz: 40, rise: 0.5, decay: 50 })],
  ] },
  'whoosh-air-burst': { designs: [
    // A valve lets go.
    [pool(burst, ['air/valve_release_01'], { gainDb: 0, highpassHz: 120, ...lr }),
      pool(burst, ['/transitions-cloth/blanket_shake_09', '/transitions-cloth/jacket_swing_04'], { gainDb: -1, highpassHz: 70, ...lr })],
    // A blast from an air compressor.
    [pool(burst, ['air/compressor_burst_01'], { gainDb: 0, highpassHz: 120, ...rl }),
      pool(burst, ['/transitions-cloth/jacket_swing_05', '/transitions-cloth/jacket_swing_06'], { gainDb: -3, highpassHz: 80, ...rl })],
    // A spray can, pushed hard.
    [pool(burst, ['/gear-spray/paint_can_spray_02', '/gear-spray/paint_can_spray_01'], { gainDb: -1, highpassHz: 300, pitch: -4, ...lr }),
      pool(burst, ['/creatures-wind/tarp_whoosh_02', '/creatures-wind/tarp_whoosh_01'], { gainDb: 0, highpassHz: 80, ...lr })],
    // Air bursts out of a tin.
    [pool(burst, ['air/air_burst_can_01'], { gainDb: 0, highpassHz: 110, ...rl }),
      pool(burst, ['air/tyre_valve_01', '/gear-spray/paint_can_spray_02'], { gainDb: -8, highpassHz: 1500, decay: 160, ...RL })],
  ] },
  'whoosh-spin': { designs: [
    // Something light twirled by hand, faster and faster.
    [pool(turns, ['hand/twirl_03', 'hand/twirl_02'], { gainDb: 0, highpassHz: 140, rise: 1, decay: 140, pitch: -3, pitchTo: 3, pan: -0.9, panTo: 0.9 }),
      pool(turns, ['/transitions-swing/plastic_pipe_swoosh_01', '/transitions-swing/plastic_pipe_swoosh_05'], { gainDb: -6, highpassHz: 80, decay: 130 })],
    // A rope whirled overhead and let go.
    [pool(turns, ['rope/rope_twirl_01', 'rope/rope_twirl_02'], { gainDb: 0, highpassHz: 140, rise: 1, decay: 140, pitch: -3, pitchTo: 3, at: 25, pan: 0.9, panTo: -0.9 }),
      pool(turns, ['/transitions-swing/spiral_hose_swish_05', '/transitions-swing/spiral_hose_swish_08'], { gainDb: -5, highpassHz: 300, decay: 130, ...RL })],
    // A stick spun like a propeller.
    [pool(turns, ['/transitions-swing/stick_whirl_01', '/transitions-swing/plastic_rod_spin_01'], { gainDb: 0, highpassHz: 140, rise: 1, decay: 140, pitch: -2, pitchTo: 4, pan: -0.9, panTo: 0.9 }),
      pool(turns, ['/transitions-cloth/jacket_swing_05', '/transitions-cloth/jacket_swing_04'], { gainDb: -4, highpassHz: 100, decay: 130, ...LR })],
  ] },
  'whoosh-up': { designs: [
    // Air through a hose climbs and thins out.
    [pool(rise, [['/transitions-swing/spiral_hose_swish_05', { at: 22 }], '/transitions-swing/spiral_hose_swish_01', '/transitions-swing/spiral_hose_swish_02'], { gainDb: 0, highpassHz: 700, pitch: -1, pitchTo: 5, decay: 170, ...LR }),
      pool(rise, ['/transitions-swing/spiral_hose_swish_09', '/transitions-swing/spiral_hose_swish_03', '/transitions-swing/spiral_hose_swish_07'], { gainDb: -7, highpassHz: 90, pitch: -9, pitchTo: -3, at: -70, decay: 70, ...LR })],
    // A cane is swept up and its edge whistles last.
    [pool(rise, ['/transitions-swing/cane_swing_02', '/transitions-swing/cane_swing_05', '/transitions-swing/cane_swing_04'], { gainDb: 0, highpassHz: 600, pitch: -3, pitchTo: 3, decay: 150, ...RL }),
      pool(rise, ['/transitions-swing/fishing_rod_swish_04', '/transitions-swing/fishing_rod_swish_07'], { gainDb: -6, highpassHz: 2000, pitch: -4, pitchTo: 2, at: 25, decay: 160, ...RL }),
      pool(rise, ['/transitions-cloth/jacket_swing_03', '/transitions-cloth/leather_jacket_swing_01'], { gainDb: -6, highpassHz: 100, pitch: -7, pitchTo: -1, at: -45, decay: 80, ...RL })],
    // A ski lifts off the snow.
    [pool(rise, ['/transitions-vehicle/ski_pass_01', '/transitions-vehicle/ski_pass_02'], { gainDb: 0, highpassHz: 600, pitch: -1, pitchTo: 5, rise: 1, decay: 170, ...LR }),
      pool(rise, ['/transitions-cloth/blanket_shake_10', '/transitions-cloth/blanket_shake_09'], { gainDb: -7, highpassHz: 80, pitch: -8, pitchTo: -2, at: -75, decay: 70, ...LR })],
  ] },
  'whoosh-down': { designs: [
    // A leather jacket swoops down.
    [pool(sink, ['/transitions-cloth/jacket_swing_05', '/transitions-cloth/jacket_swing_06'], { gainDb: 0, highpassHz: 80, pitch: -2, pitchTo: -9, decay: 270, ...LR }),
      pool(sink, ['/transitions-cloth/leather_jacket_swing_02', '/transitions-cloth/jacket_swing_04'], { gainDb: -4, highpassHz: 1100, pitch: 4, pitchTo: -2, at: -80, decay: 90, ...LR })],
    // A blade glides over ice and drops away.
    [pool(sink, ['/transitions-swing/door_swing_air_01', '/transitions-swing/door_swing_air_03'], { gainDb: 0, highpassHz: 80, pitch: -3, pitchTo: -10, decay: 270, ...RL }),
      pool(sink, ['/sports-ice-skate/glide_a5', '/sports-ice-skate/glide_a4', '/sports-ice-skate/glide_a3'], { gainDb: -3, highpassHz: 900, pitch: 4, pitchTo: -2, at: -80, decay: 100, ...RL })],
    // A plastic hose sinks into a deep breath of air.
    [pool(sink, ['/transitions-cloth/blanket_shake_10', '/transitions-cloth/blanket_shake_09'], { gainDb: 0, highpassHz: 70, pitch: -3, pitchTo: -10, decay: 280, ...lr }),
      pool(sink, ['/transitions-swing/spiral_hose_swish_04', '/transitions-swing/spiral_hose_swish_06', '/transitions-swing/spiral_hose_swish_05'], { gainDb: -3, highpassHz: 1200, pitch: 4, pitchTo: -2, at: -80, decay: 90, ...LR })],
  ] },
  'swish-cable': { designs: [
    // A USB cable is whipped past.
    [pool(lash, ['cable/usb_cable_01'], { gainDb: 0, highpassHz: 200, ...LR }),
      pool(lash, ['rod/thin_rod_swoosh_01', 'rod/thin_rod_swoosh_05', 'rod/thin_rod_swoosh_08'], { gainDb: -6, highpassHz: 200, ...LR })],
    // A longer cable, swung hard.
    [pool(lash, ['cable/cable_swing_01'], { gainDb: 0, highpassHz: 180, ...RL }),
      pool(lash, ['hand/quick_swish_05', 'hand/quick_swish_06', 'hand/quick_swish_01'], { gainDb: -6, highpassHz: 800, ...RL })],
    // A heavy cord on the end of an arm.
    [pool(lash, ['/melee-whoosh/cable_whoosh_01'], { gainDb: 0, highpassHz: 200, ...LR }),
      pool(lash, ['cable/rope_swish_01', 'cable/rope_swish_02'], { gainDb: -4, highpassHz: 300, ...LR })],
  ] },
  'transition-door': { designs: [
    // A wooden door swings and slams.
    [pool(strike, ['/edits-door-slam/front_door_slam_01', '/edits-door-slam/front_door_slam_02'], { gainDb: 0, highpassHz: 45, holdMs: 50, decayMs: 170 }),
      pool(strike, ['/edits-door-slam/church_door_slam_01'], { gainDb: -5, highpassHz: 200 }),
      pool(close, doorAir, { gainDb: -8, highpassHz: 80, rise: 1, ...LR })],
    // A truck door.
    [pool(strike, ['door/truck_door_01', 'door/truck_door_02'], { gainDb: 0, highpassHz: 50 }),
      pool(go, jacket, { gainDb: -2, highpassHz: 100, pitch: -3, rise: 1, ...RL })],
    // A sliding door runs shut along its track.
    [pool(go, ['/doors-sliding-door/hall_door_slam_d_05', ['/doors-sliding-door/hall_door_slam_d_01', { at: 14 }]], { gainDb: 0, highpassHz: 80, decay: 170, ...lr }),
      pool(close, duvet, { gainDb: -8, highpassHz: 200, rise: 1, ...LR })],
  ] },
  'transition-glass': { designs: [
    // Air rushes in and a window pane bursts on the cut.
    [pool(strike, ['/guns2-window-smash/window_pane_smash_09', '/guns2-window-smash/window_pane_smash_13', '/guns2-window-smash/window_pane_smash_07'], { gainDb: 0, highpassHz: 110, holdMs: 60, decayMs: 260 }),
      pool(close, hoseFast, { gainDb: -6, highpassHz: 120, rise: 1, ...LR })],
    // A big window goes, inside a room.
    [pool(strike, ['/guns2-window-smash/window_smash_indoors_01', '/guns2-window-smash/window_smash_indoors_06', ['/guns2-window-smash/window_smash_indoors_18', { durationMs: 370, fadeOutMs: 200 }]], { gainDb: 0, highpassHz: 90, holdMs: 60, decayMs: 280 }),
      pool(close, golf, { gainDb: -6, highpassHz: 110, rise: 1, ...RL })],
    // Thick glass breaks and its splinters fly off.
    [pool(strike, ['/ruin-window/window_smash_d_01', '/ruin-window/window_smash_c_01'], { gainDb: 0, highpassHz: 90, holdMs: 60, decayMs: 260 }),
      pool(close, jacket, { gainDb: -6, highpassHz: 110, rise: 1, ...LR })],
  ] },
  'transition-car': { designs: [
    // A race car tears past the camera.
    [pool(wide, ['/vehicles-car-pass/race_car_pass_03', '/vehicles-car-pass/race_car_pass_02'], { gainDb: 0, highpassHz: 70, pitch: 2, pitchTo: -2, rise: 1, decay: 300, ...LR }),
      pool(wide, hose, { gainDb: -6, highpassHz: 300, pitch: -8, ...LR })],
    // A car on a dry road, close by.
    [pool(wide, ['pass/car_pass_01'], { gainDb: 0, highpassHz: 80, pitch: 1, pitchTo: -2, rise: 1, decay: 300, ...RL }),
      pool(wide, leather, { gainDb: -6, highpassHz: 90, pitch: -8, ...RL })],
    // A small car at speed.
    [pool(wide, [['/vehicles-car-pass/smart_car_pass_01', { highpassHz: 130, decay: 170 }], '/vehicles-car-pass/golf_pass_gritty_road_01'], { gainDb: 0, highpassHz: 70, pitch: 3, pitchTo: -1, rise: 1, decay: 280, ...LR }),
      pool(wide, jacket, { gainDb: -7, highpassHz: 300, pitch: -9, ...LR })],
    // Its tyres cry out as it is thrown round the corner.
    [pool(wide, ['/vehicles-car-skid/chrysler_tyre_squeal_03', '/vehicles-car-skid/nissan_tyre_chirp_01', '/vehicles-car-skid/chrysler_tyre_squeal_01'], { gainDb: 0, highpassHz: 120, rise: 1, decay: 260, ...RL }),
      pool(wide, leather, { gainDb: -4, highpassHz: 90, pitch: -7, rise: 1, decay: 260, ...RL })],
  ] },
  'transition-zipper': { designs: [
    // A jacket is zipped up in one pull.
    [pool(go, ['zip/jacket_zip_04', 'zip/jacket_zip_03'], { gainDb: 0, highpassHz: 200, rise: 1, pitch: -1, pitchTo: 3, at: 10, decay: 120, ...LR }),
      pool(go, hose, { gainDb: -9, highpassHz: 150, ...LR })],
    // The long zip of a big bag.
    [pool(go, [['/transitions-zip/large_zip_01', { top: 560 }]], { gainDb: 0, highpassHz: 200, rise: 1, at: 32, pitch: 0, pitchTo: 3, decay: 120, ...RL }),
      pool(go, jacket, { gainDb: -8, highpassHz: 150, ...RL })],
    // A soft pocket zip.
    [pool(go, ['/transitions-zip/backpack_zip_02', '/transitions-zip/backpack_zip_01'], { gainDb: 0, highpassHz: 250, rise: 1, pitch: 2, pitchTo: 5, decay: 120, ...LR }),
      pool(go, golf, { gainDb: -6, highpassHz: 150, ...LR })],
  ] },
  'transition-card': { designs: [
    // A playing card is flicked past.
    [pool(go, ['card/card_flick_01', 'card/card_flick_02', 'card/card_flick_03'], { gainDb: 0, highpassHz: 250, ...LR }),
      pool(go, ['/transitions-swing/coat_hanger_swing_04', '/transitions-swing/coat_hanger_swing_02'], { gainDb: -4, highpassHz: 120, ...LR })],
    // A whole hand of cards is thrown on the table.
    [pool(go, ['card/cards_thrown_01', 'card/cards_thrown_03'], { gainDb: 0, highpassHz: 150, rise: 0.9, decay: 180, ...RL }),
      pool(go, hoseFast, { gainDb: -6, highpassHz: 150, ...RL })],
    // A bank card is swiped through its slot.
    [pool(go, ['/office-card-swipe/card_swipe_reader_02', '/office-card-swipe/card_swipe_machine_01'], { gainDb: 0, highpassHz: 200, rise: 1, ...LR }),
      pool(go, golf, { gainDb: -4, highpassHz: 120, ...LR })],
    // A few cards sail from the hand.
    [pool(go, ['card/cards_thrown_04', 'card/cards_thrown_05'], { gainDb: 0, highpassHz: 200, rise: 1, decay: 160, ...RL }),
      pool(go, jacket, { gainDb: -4, highpassHz: 120, ...RL })],
  ] },
  'transition-blade': { designs: [
    // A katana cuts across.
    [pool(go, [['blade/katana_cut_01', { at: -17 }], 'blade/katana_cut_02'], { gainDb: 0, highpassHz: 200, ...LR }),
      pool(go, leather, { gainDb: -5, highpassHz: 100, rise: 1, ...LR })],
    // A sword is drawn and sings.
    [pool(go, ['blade/sword_drawn_01'], { gainDb: 0, highpassHz: 300, rise: 1, decay: 220, ...RL }),
      pool(go, cane, { gainDb: -2, highpassHz: 100, ...RL })],
    // A knife leaves its sheath.
    [pool(go, ['blade/knife_drawn_01', 'blade/knife_drawn_02'], { gainDb: 0, highpassHz: 300, rise: 1, ...LR }),
      pool(go, hoseFast, { gainDb: -4, highpassHz: 120, ...LR })],
    // Steel slides over steel.
    [pool(go, ['blade/knife_scrape_02', 'blade/knife_scrape_01'], { gainDb: 0, highpassHz: 300, rise: 1, ...RL }),
      pool(go, golf, { gainDb: -4, highpassHz: 90, ...RL })],
    // One blade slides along another and rings.
    [pool(go, ['blade/blade_slide_01'], { gainDb: 0, highpassHz: 400, rise: 1, ...LR }),
      pool(go, jacket, { gainDb: 0, highpassHz: 90, ...LR })],
  ] },
  'transition-bird': { designs: [
    // Doves burst up in front of the camera.
    [pool(go, ['/wild-wings/doves_fly_up_01'], { gainDb: 0, highpassHz: 150, rise: 1, decay: 240, ...LR }),
      pool(go, jacket, { gainDb: 0, highpassHz: 90, ...LR })],
    // A flock of pigeons takes off at once.
    [pool(go, ['/wild-wings/pigeon_flock_take_off_01', '/wild-wings/pigeons_burst_up_01'], { gainDb: 0, highpassHz: 130, rise: 1, decay: 300, ...RL }),
      pool(go, duvet, { gainDb: -2, highpassHz: 100, ...RL })],
    // Strong wing beats sweep past.
    [pool(go, ['/wild-wings/pigeon_wing_beats_01', '/wild-wings/pigeons_fly_away_02'], { gainDb: 0, highpassHz: 130, rise: 1, decay: 170, ...LR }),
      pool(go, hose, { gainDb: -3, highpassHz: 300, ...LR })],
  ] },
  'transition-rope': { designs: [
    // A rope is swung round and past.
    [pool(go, ['rope/rope_swing_01', 'rope/rope_swing_02'], { gainDb: 0, highpassHz: 130, at: 30, ...LR }),
      pool(go, ['/transitions-zip/rope_on_rope_02', '/transitions-zip/rope_on_rope_01'], { gainDb: -5, highpassHz: 300, ...LR }), pool(go, jacket, { gainDb: -9, highpassHz: 200, rise: 1, ...LR })],
    // Rope runs out through a hand.
    [pool(go, ['/transitions-zip/rope_on_rope_03'], { gainDb: 0, highpassHz: 150, pitch: -2, ...RL }),
      pool(go, ['/gear-rope/rope_whoosh_01', '/transitions-swing/rope_whirl_01'], { gainDb: -3, highpassHz: 90, ...RL }), pool(go, duvet, { gainDb: -9, highpassHz: 200, rise: 1, ...RL })],
    // A skipping rope whips by and snaps tight.
    [pool(strike, ['/gear-rope/rope_snap_tight_04', '/gear-rope/rope_snap_tight_03', '/gear-rope/rope_tug_01'], { gainDb: 0, highpassHz: 120 }),
      pool(go, ['/transitions-swing/rope_whirl_01', 'rope/rope_swing_02'], { gainDb: -3, highpassHz: 150, ...LR })],
  ] },
  'transition-ball': { designs: [
    // A basketball drops through the net.
    [pool(go, ['/sports-basketball/net_a5', '/sports-basketball/net_a3', '/sports-basketball/net_a6'], { gainDb: 0, highpassHz: 150, ...LR }),
      pool(go, jacket, { gainDb: -4, highpassHz: 90, rise: 1, ...LR })],
    // A football is struck hard.
    [pool(strike, ['/sports-football/kick_b3', '/sports-football/kick_b9'], { gainDb: 0, highpassHz: 60 }),
      pool(go, hoseFast, { gainDb: -6, highpassHz: 90, ...RL })],
    // A tennis smash.
    [pool(strike, ['/sports-tennis/smash_b1', '/sports-tennis/hit_a1'], { gainDb: 0, highpassHz: 80 }),
      pool(go, ['/transitions-swing/tennis_racket_swing_02', '/transitions-swing/tennis_racket_swing_04', '/transitions-swing/tennis_racket_swing_01'], { gainDb: -5, highpassHz: 90, ...LR })],
  ] },
  'transition-skate': { designs: [
    // A skateboard rolls past.
    [pool(wide, ['pass/skateboard_pass_01'], { gainDb: 0, highpassHz: 90, pitch: 2, pitchTo: -1, rise: 1, decay: 260, ...LR }),
      pool(wide, hose, { gainDb: -8, highpassHz: 400, pitch: -6, ...LR })],
    // The wheels slide sideways.
    [pool(wide, ['skate/powerslide_02', 'skate/powerslide_01'], { gainDb: 0, highpassHz: 90, lowpassHz: 5500, rise: 1, decay: 220, ...RL }),
      pool(wide, jacket, { gainDb: -4, highpassHz: 90, ...RL })],
    // The tail cracks down and the board is gone.
    [pool(hit(450, 700), ['/vehicles-skateboard/ollie_street_01', '/vehicles-skateboard/ollie_indoors_01'], { gainDb: 0, highpassHz: 80, holdMs: 60, decayMs: 200 }),
      pool(wide, ['/transitions-vehicle/skate_scooter_pass_01'], { gainDb: -3, highpassHz: 120, rise: 1, decay: 240, ...LR })],
  ] },
  'transition-thunder': { designs: [
    // The wind pulls in, thunder cracks on the cut and rolls off.
    [pool(long, ['/weather-thunder/thunder_crack_rain_01'], { gainDb: 0, highpassHz: 45, holdMs: 120, decayMs: 420 }),
      pool(close, hose, { gainDb: -9, highpassHz: 150, pitch: -4, rise: 1, ...LR })],
    // A dry strike close by.
    [pool(long, ['/edits-lightning/lightning_strike_01'], { gainDb: 0, highpassHz: 45, holdMs: 70, decayMs: 420 }),
      pool(close, duvet, { gainDb: -8, highpassHz: 100, rise: 1, ...RL })],
    // A big strike rips open and rumbles away.
    [pool(long, ['/weather-thunder/thunder_strike_big_01'], { gainDb: 0, highpassHz: 90, lead: 60, holdMs: 120, decayMs: 420 }),
      pool(close, leather, { gainDb: -4, highpassHz: 200, fall: 1, rise: 1, ...LR })],
  ] },
  'transition-sand': { designs: [
    // Grains swept past in a wide shaker.
    [pool(go, ['sand/large_shaker_03', 'sand/large_shaker_04', 'sand/large_shaker_01'], { gainDb: 0, highpassHz: 200, pitch: -3, ...LR }),
      pool(go, jacket, { gainDb: -6, highpassHz: 90, ...LR })],
    // Fine grain pours past the ear, inside a long tube.
    [pool(go, ['sand/rainstick_pass_01', 'sand/rainstick_pass_03', 'sand/rainstick_pass_02'], { gainDb: 0, highpassHz: 200, pitch: -4, rise: 1, decay: 260, ...RL }),
      pool(go, golf, { gainDb: -5, highpassHz: 90, ...RL })],
    // Boots kick up dry sand.
    [pool(go, ['/steps2-sand/dry_sand_b_03', '/steps2-sand/dry_sand_a_02', '/boot-landings/sand_landing_02'], { gainDb: 0, highpassHz: 200, ...LR }),
      pool(go, duvet, { gainDb: -7, highpassHz: 100, ...LR })],
  ] },
  'transition-clap': { designs: [
    // One pair of hands, with air sucked in before it.
    [pool(strike, ['clap/hands_big_01', ['clap/hands_big_02', { holdMs: 14, decayMs: 22 }]], { gainDb: 0, highpassHz: 120 }),
      pool(go, ['/transitions-swing/spiral_hose_swish_02', '/transitions-swing/spiral_hose_swish_01', '/transitions-swing/spiral_hose_swish_05'], { gainDb: -7, highpassHz: 100, ...LR })],
    // Several people clap at once.
    [pool(strike, ['clap/hands_group_03', 'clap/hands_group_02', 'clap/hands_group_01', 'clap/hands_group_04'], { gainDb: 0, highpassHz: 120 }),
      pool(go, jacket, { gainDb: -7, highpassHz: 100, ...RL })],
    // A high five.
    [pool(strike, ['clap/high_five_01', 'clap/high_five_02'], { gainDb: 0, highpassHz: 100 }),
      pool(go, golf, { gainDb: -6, highpassHz: 90, ...LR })],
    // Three or four friends clap together.
    [pool(strike, ['clap/hands_four_01', 'clap/hands_three_03', 'clap/hands_four_04'], { gainDb: 0, highpassHz: 120 }),
      pool(go, duvet, { gainDb: -7, highpassHz: 100, ...RL })],
    // A room full of people claps once.
    [pool(strike, ['clap/hands_many_01', 'clap/hands_circle_01', 'clap/hands_circle_04'], { gainDb: 0, highpassHz: 110 }),
      pool(go, hose, { gainDb: -7, highpassHz: 100, ...LR })],
  ] },
  'transition-snap': { designs: [
    // Air flicks in and a finger snap lands on the cut.
    [pool(strike, ['snap/finger_snap_01'], { gainDb: 0, highpassHz: 200 }),
      pool(go, hoseFast, { gainDb: -6, highpassHz: 120, ...LR })],
    // A dry snap, close by, carried by a thin rod.
    [pool(strike, ['snap/finger_snap_02'], { gainDb: 0, highpassHz: 200 }),
      pool(go, ['rod/thin_rod_swoosh_01', 'rod/thin_rod_swoosh_05', 'rod/thin_rod_swoosh_08'], { gainDb: -6, highpassHz: 150, ...RL }), pool(close, duvet, { gainDb: -10, highpassHz: 250, rise: 1, fall: 1, ...RL })],
    // A hearty snap from a big hand and a sleeve.
    [pool(strike, ['snap/finger_snap_03'], { gainDb: 0, highpassHz: 160 }),
      pool(go, jacket, { gainDb: -6, highpassHz: 120, ...LR })],
  ] },
  'transition-stomp': { designs: [
    // A boot comes down on a shed floor.
    [pool(strike, ['/wood-floor-landings/shed_floor_stomp_10', '/wood-floor-landings/shed_floor_stomp_14', '/wood-floor-landings/shed_floor_stomp_18'], { gainDb: 0, highpassHz: 45, holdMs: 50, decayMs: 90 }),
      pool(close, duvet, { gainDb: -8, highpassHz: 160, rise: 1, ...LR })],
    // A foot stamps on a hard floor.
    [pool(strike, ['stomp/heavy_stomp_03', 'stomp/heavy_stomp_02', 'stomp/heavy_stomp_04'], { gainDb: 0, highpassHz: 60 }),
      pool(close, jacket, { gainDb: -5, highpassHz: 160, rise: 1, ...RL })],
    // Two feet land on loose planks.
    [pool(strike, ['/wood-floor-landings/plank_jump_01', '/wood-floor-landings/plank_jump_03', '/wood-floor-landings/loose_plank_jump_01'], { gainDb: 0, highpassHz: 50 }),
      pool(close, hose, { gainDb: -8, highpassHz: 200, pitch: -4, rise: 1, ...LR })],
    // Boots hit rock.
    [pool(strike, ['/boot-landings/rock_landing_03', '/boot-landings/rock_landing_01'], { gainDb: 0, highpassHz: 50 }),
      pool(close, leather, { gainDb: -8, highpassHz: 200, rise: 1, ...RL })],
  ] },
  'transition-drum': { designs: [
    // A concert bass drum on the cut.
    [pool(long, ['/edits-orchestra-drum/bass_drum_fff_01', '/music-war-drum/large_bass_drum_01'], { gainDb: 0, highpassHz: 80, holdMs: 100, decayMs: 520 }),
      pool(close, duvet, { gainDb: -3, highpassHz: 400, rise: 1, fall: 1, ...LR })],
    // A big skin drum hit with a mallet.
    [pool(long, ['/music-war-drum/big_ethnic_drum_mallet_01', '/music-war-drum/big_ethnic_drum_mallet_02', '/music-war-drum/big_ethnic_drum_sticks_01'], { gainDb: 0, highpassHz: 70 }),
      pool(close, hose, { gainDb: -3, highpassHz: 300, pitch: -1, rise: 1, fall: 1, ...RL })],
    // A snare roll runs into its last hit.
    [pool(go, ['/music-drum-roll/snare_roll_with_hit_01'], { gainDb: 0, highpassHz: 80, rise: 1, decay: 300 }),
      pool(close, jacket, { gainDb: -9, highpassHz: 160, rise: 1, ...LR })],
    // Kettle drums.
    [pool(long, ['/music-timpani/timpani_a_sharp_01', '/music-timpani/timpani_high_f_01', '/music-timpani/timpani_high_f_02'], { gainDb: 0, highpassHz: 60, holdMs: 100, decayMs: 700 }),
      pool(close, leather, { gainDb: -5, highpassHz: 200, rise: 1, ...RL })],
  ] },
  'transition-whip': { designs: [
    // The lash flies round and cracks on the cut.
    [pool(go, ['/melee-whip/whip_lash_01', '/melee-whip/whip_lash_04', '/melee-whip/whip_lash_05'], { gainDb: -5, highpassHz: 120, rise: 0.6 }),
      pool(strike, ['whip/whip_crack_a_01', 'whip/whip_crack_a_02', 'whip/whip_crack_a_03'], { gainDb: 0, highpassHz: 160 }),
      pool(close, jacket, { gainDb: -7, highpassHz: 200, at: -12, rise: 1, ...LR })],
    // A leather belt snaps.
    [pool(strike, ['whip/belt_snap_b_01', 'whip/belt_snap_b_02', 'whip/belt_snap_b_03'], { gainDb: 0, highpassHz: 150 }),
      pool(go, ['/melee-whoosh/cable_whoosh_01'], { gainDb: -4, highpassHz: 150, ...RL }), pool(close, hoseFast, { gainDb: -7, highpassHz: 200, at: -12, rise: 1, ...RL })],
    // A short leather lash.
    [pool(strike, ['/melee-whip/leather_lash_04', '/melee-whip/leather_lash_07', '/melee-whip/leather_lash_01'], { gainDb: 0, highpassHz: 120 }),
      pool(go, ['/gear-rope/rope_whoosh_01', 'rope/rope_swing_02'], { gainDb: -1, highpassHz: 150, ...LR }), pool(close, leather, { gainDb: -7, highpassHz: 200, at: -12, rise: 1, ...LR })],
  ] },
  'transition-arrow': { designs: [
    // An arrow hisses past the ear.
    [pool(go, ['arrow/arrow_flyby_01', 'arrow/arrow_flyby_02'], { gainDb: 0, highpassHz: 200, ...LR }),
      pool(go, rod, { gainDb: -6, highpassHz: 400, ...LR }), pool(go, golf, { gainDb: -1, highpassHz: 100, ...LR })],
    // A volley goes over.
    [pool(go, ['arrow/arrows_overhead_01', 'arrow/arrows_overhead_02'], { gainDb: -4, highpassHz: 900, rise: 1, decay: 35, ...RL }),
      pool(go, cane, { gainDb: 0, highpassHz: 120, decay: 180, ...RL })],
    // The string lets go and the arrow is gone.
    [pool(strike, ['/bow-and-arrow/light_bow_release_01', '/bow-and-arrow/longbow_release_01', '/bow-and-arrow/english_longbow_shot_06'], { gainDb: 0, highpassHz: 130 }),
      pool(go, ['arrow/arrow_loosed_01'], { gainDb: -3, highpassHz: 200, ...LR }), pool(go, hoseFast, { gainDb: -3, highpassHz: 150, ...LR })],
  ] },
  'transition-curtain': { designs: [
    // A shower curtain is whipped across.
    [pool(go, ['curtain/shower_curtain_pull_01', ['curtain/shower_curtain_pull_02', { at: 40 }]], { at: 10, gainDb: 0, highpassHz: 150, rise: 1, ...LR }),
      pool(go, duvet, { gainDb: -6, highpassHz: 100, ...LR })],
    // An old curtain runs along its track.
    [pool(go, ['/kitchen-curtain/old_curtain_on_track_04', '/kitchen-curtain/old_curtain_on_track_02', '/kitchen-curtain/old_curtain_on_track_03'], { gainDb: 0, highpassHz: 150, rise: 1, ...RL }),
      pool(go, jacket, { gainDb: -6, highpassHz: 100, ...RL })],
    // Rings slide along a rod.
    [pool(go, ['curtain/curtains_drawn_01', 'curtain/curtain_h2_01', 'curtain/curtains_drawn_02'], { gainDb: 0, highpassHz: 150, rise: 1, ...LR }),
      pool(go, hose, { gainDb: 0, highpassHz: 100, pitch: -3, ...LR })],
  ] },
  'transition-bike': { designs: [
    // A BMX rushes past.
    [pool(wide, ['pass/bmx_pass_01'], { gainDb: 0, highpassHz: 200, rise: 1, pitch: 1, pitchTo: -1, decay: 45, ...LR }),
      pool(wide, hose, { gainDb: -2, highpassHz: 300, pitch: -5, ...LR })],
    // A mountain bike on a forest road.
    [pool(wide, ['pass/bike_pass_01'], { gainDb: 0, highpassHz: 110, rise: 1, pitch: 2, pitchTo: 0, decay: 260, ...RL }),
      pool(wide, jacket, { gainDb: -2, highpassHz: 100, pitch: -6, ...RL })],
    // The freewheel ticks as it goes by.
    [pool(wide, ['/vehicles-bicycle-wheel/freewheel_clicks_01', '/vehicles-bicycle-wheel/freewheel_close_01'], { gainDb: -6, highpassHz: 300, rise: 1, pitch: 2, pitchTo: -2, decay: 260, ...LR }),
      pool(wide, ['pass/bmx_pass_02', '/transitions-vehicle/mountain_bike_pass_01'], { gainDb: 0, highpassHz: 110, rise: 1, decay: 260, ...LR })],
  ] },
  'transition-leaves': { designs: [
    // A foot sweeps through dry leaves.
    [pool(go, ['leaves/leaves_kicked_03', 'leaves/leaves_kicked_04'], { gainDb: 0, highpassHz: 160, rise: 1, decay: 90, ...LR }),
      pool(go, jacket, { gainDb: -6, highpassHz: 90, ...LR })],
    // Somebody runs a hand through a bush.
    [pool(go, ['/wild-leaves/dry_leaves_rustle_06', '/wild-leaves/leaves_scrunch_03', '/wild-leaves/dry_leaves_rustle_07'], { gainDb: 0, highpassHz: 200, rise: 1, ...RL }),
      pool(go, golf, { gainDb: -5, highpassHz: 90, ...RL })],
    // A gust lifts a raked pile.
    [pool(go, ['leaves/leaf_rake_04', 'leaves/leaf_rake_02'], { gainDb: 0, highpassHz: 200, rise: 1, decay: 200, ...LR }),
      pool(go, duvet, { gainDb: -4, highpassHz: 90, ...LR })],
  ] },
  'transition-snow': { designs: [
    // A snowboard edge skids.
    [pool(go, ['snow/snowboard_slide_01', 'snow/snowboard_slide_02', 'snow/snow_skid_02'], { gainDb: 0, highpassHz: 150, rise: 1, decay: 220, ...LR }),
      pool(go, hoseFast, { gainDb: -8, highpassHz: 120, ...LR })],
    // A shovel throws snow.
    [pool(go, ['snow/snow_shovelled_01', 'snow/snow_shovelled_02', 'snow/snow_shovelled_03'], { gainDb: 0, highpassHz: 150, rise: 1, ...RL }),
      pool(go, duvet, { gainDb: -5, highpassHz: 90, ...RL })],
    // A mass of snow lets go.
    [pool(wide, ['/weather-snow/snow_mass_rush_01'], { gainDb: 0, highpassHz: 120, rise: 1, at: -125, decay: 320, ...LR }),
      pool(go, jacket, { gainDb: 0, highpassHz: 90, pitch: -3, ...LR })],
  ] },
  'transition-bubbles': { designs: [
    // A burst of air bubbles rises past the camera.
    [pool(go, ['/water-bubbles/air_burst_1', '/water-bubbles/air_burst_3', '/water-bubbles/air_burst_2'], { gainDb: 0, highpassHz: 120, rise: 1, decay: 200, ...LR }),
      pool(go, jacket, { gainDb: -8, highpassHz: 200, ...LR })],
    // Bubbles blown through a straw, all at once.
    [pool(go, ['/creatures-bubble/straw_bubbles_01', '/creatures-bubble/straw_bubbles_02'], { gainDb: 0, highpassHz: 150, pitch: 2, pitchTo: 5, rise: 1, decay: 170, ...RL }),
      pool(go, hose, { gainDb: -7, highpassHz: 150, ...RL })],
    // A stream of bubbles under water.
    [pool(go, ['/water-underwater/bubble_stream_1', '/water-underwater/bubble_stream_2'], { gainDb: 0, highpassHz: 120, pitch: 0, pitchTo: 4, rise: 1, decay: 170, ...LR }),
      pool(go, duvet, { gainDb: -6, highpassHz: 120, ...LR })],
  ] },
  'transition-photo': { designs: [
    // A Polaroid fires and pushes its picture out.
    [pool(long, ['photo/polaroid_shot_01', '/edits-polaroid/polaroid_650_photo_01'], { gainDb: 0, highpassHz: 90, holdMs: 110, decayMs: 300 }),
      pool(close, hoseFast, { gainDb: -4, highpassHz: 150, rise: 1, ...LR })],
    // A film camera: shutter, then the film moves on.
    [pool(strike, ['/transitions-camera/film_camera_shutter_a_01', '/transitions-camera/film_camera_shutter_a_02', '/clockwork-camera/konica_shutter_01'], { gainDb: 0, highpassHz: 100 }),
      pool(strike, ['/transitions-camera/compact_camera_wind_01', '/transitions-camera/compact_camera_wind_02', '/clockwork-camera/konica_film_advance_01'], { gainDb: -9, highpassHz: 250, at: 130, fadeInMs: 6, decayMs: 200 }),
      pool(go, golf, { gainDb: -7, highpassHz: 120, ...RL })],
    // A digital camera and a sleeve.
    [pool(strike, ['/transitions-camera/digital_camera_shutter_01', '/clockwork-camera/pentax_film_slr_shutter_01', '/clockwork-camera/pentax_me_shutter_01'], { gainDb: 0, highpassHz: 90, lead: 20 }),
      pool(go, jacket, { gainDb: -6, highpassHz: 120, ...LR })],
  ] },
  'transition-lens': { designs: [
    // A zoom lens drives in and stops on the cut.
    [pool(go, ['lens/zoom_motor_01', 'lens/zoom_motor_02'], { gainDb: -4, highpassHz: 300, reverse: true, rise: 1, pitch: -3, pitchTo: 3, decay: 60 }),
      pool(strike, ['lens/zoom_stop_01'], { gainDb: 0, highpassHz: 200 }), pool(go, hoseFast, { gainDb: -8, highpassHz: 120, ...LR })],
    // The autofocus motor swings over.
    [pool(go, ['lens/autofocus_02', 'lens/autofocus_01'], { gainDb: 0, highpassHz: 300, rise: 1, pitch: -1, pitchTo: 2, ...RL }),
      pool(go, golf, { gainDb: -9, highpassHz: 100, ...RL })],
    // Somebody turns the focus ring.
    [pool(go, ['lens/focus_ring_01'], { gainDb: 0, highpassHz: 300, rise: 1, ...LR }),
      pool(go, jacket, { gainDb: -5, highpassHz: 100, ...LR })],
  ] },
  'transition-pop': { designs: [
    // Air is drawn in and a cork pops on the cut.
    [pool(strike, ['pop/champagne_cork_01', '/kitchen-cork/wine_cork_pop_01'], { gainDb: 0, highpassHz: 110 }),
      pool(go, hoseFast, { gainDb: -7, highpassHz: 150, ...LR })],
    // A mouth pop.
    [pool(strike, ['/edits-mouth-pop/tongue_pop_11', '/edits-mouth-pop/tongue_pop_18', '/edits-mouth-pop/finger_cheek_pop_01'], { gainDb: 0, highpassHz: 120 }),
      pool(go, golf, { gainDb: -7, highpassHz: 150, ...RL })],
    // A plastic lid pops off.
    [pool(strike, ['pop/plastic_pop_01', 'pop/plastic_pop_03', 'pop/plastic_pop_05'], { gainDb: 0, highpassHz: 120 }),
      pool(go, jacket, { gainDb: -7, highpassHz: 150, ...LR })],
  ] },
  'transition-vinyl': { designs: [
    // A record is yanked back under the needle as the picture flies by.
    [pool(go, ['/edits-record-scratch/dj_scratch_single_01', '/edits-record-scratch/dj_scratch_phrase_04'], { gainDb: 0, highpassHz: 120, rise: 0.5, ...lr }),
      pool(go, hoseFast, { gainDb: -6, highpassHz: 150, ...LR })],
    // The needle slides right across the grooves.
    [pool(go, ['/edits-record-scratch/needle_slide_01', 'vinyl/record_scratched_01'], { gainDb: 0, highpassHz: 160, rise: 1, decay: 150, ...rl }),
      pool(go, jacket, { gainDb: -3, highpassHz: 100, ...RL })],
    // A slow hand drags the record under the needle.
    [pool(go, ['vinyl/record_drag_01', 'vinyl/record_pull_01', ['vinyl/record_drag_02', { highpassHz: 160, at: 12, decay: 90 }]], { gainDb: 0, highpassHz: 130, rise: 1, ...lr }),
      pool(go, leather, { gainDb: 0, highpassHz: 110, ...LR })],
  ] },
  'transition-cymbal': { designs: [
    // A cymbal swells under the mallets and stops.
    [pool(wide, [['cymbal/suspended_swell_01', { at: 20, decay: 110 }], 'cymbal/suspended_swell_02'], { gainDb: 0, highpassHz: 150, rise: 1, decay: 260, ...lr }),
      pool(wide, hose, { gainDb: -9, highpassHz: 200, pitch: -6, ...LR })],
    // A crash drawn in backwards, then struck.
    [pool(wide, ['/edits-cymbal/crash_cymbal_02'], { gainDb: -5, highpassHz: 200, reverse: true, rise: 1, decay: 20 }),
      pool(hit(450, 1300), ['/edits-cymbal/crash_cymbal_02'], { gainDb: 0, highpassHz: 150, holdMs: 100, decayMs: 200 })],
    // Two hand cymbals clash.
    [pool(hit(450, 1300), ['cymbal/clash_01', 'cymbal/clash_02', '/music-cymbals/clash_cymbals_hard_01'], { gainDb: 0, highpassHz: 120, holdMs: 100, decayMs: 420 }),
      pool(wide, duvet, { gainDb: -7, highpassHz: 160, pitch: -4, fall: 1, decay: 60, ...RL })],
    // The same with a trashy china cymbal.
    [pool(wide, ['/music-cymbals/china_cymbal_01'], { gainDb: -5, highpassHz: 200, reverse: true, rise: 1, decay: 20 }),
      pool(hit(450, 1300), ['/music-cymbals/china_cymbal_01'], { gainDb: 0, highpassHz: 150, holdMs: 25, decayMs: 190 })],
  ] },
  'transition-bass': { designs: [
    // A double bass digs in as the air goes by.
    [pool(wide, ['bass/double_bass_c_01', 'bass/double_bass_e_01', ['bass/double_bass_g_01', { at: 10 }]], { gainDb: 0, highpassHz: 50, rise: 0.9, decay: 420 }),
      pool(wide, duvet, { gainDb: -3, highpassHz: 200, pitch: -4, ...LR })],
    // A bass drum rolls up to the cut.
    [pool(wide, ['drum/bass_drum_roll_01', 'drum/bass_drum_roll_02'], { gainDb: 0, highpassHz: 80, rise: 1, decay: 420 }),
      pool(wide, jacket, { gainDb: -2, highpassHz: 200, pitch: -5, ...RL })],
    // A low string shivers and swells.
    [pool(wide, ['bass/double_bass_shake_e_01'], { gainDb: 0, highpassHz: 35, rise: 1, decay: 380 }),
      pool(wide, hose, { gainDb: 0, highpassHz: 150, pitch: -5, ...LR })],
  ] },
  'transition-breath': { designs: [
    // A whoosh made with the mouth.
    [pool(go, ['breath/mouth_whoosh_01'], { gainDb: 0, highpassHz: 120, ...LR }),
      pool(go, hoseFast, { gainDb: -9, highpassHz: 300, ...LR })],
    // A sharp breath in, cut off at the top.
    [pool(go, ['/voices-breath/woman_y_sharp_inhale_01', '/voices-breath/woman_y_sharp_inhale_05', '/voices-breath/woman_y_sharp_inhale_06'], { gainDb: 0, highpassHz: 200, rise: 1, decay: 140 }),
      pool(go, hoseFast, { gainDb: -9, highpassHz: 150, ...LR })],
    // Somebody blows the picture away.
    [pool(go, ['/voices-breath/man_a_exhale_02', '/voices-breath/man_j1_exhale_01'], { gainDb: 0, highpassHz: 150, rise: 1, ...lr }),
      pool(go, jacket, { gainDb: -8, highpassHz: 120, ...LR })],
    // A long sigh.
    [pool(go, ['/voices-breath/woman_k_sigh_01', 'breath/sigh_01', '/voices-breath/man_o_sigh_01'], { gainDb: 0, highpassHz: 180, rise: 1, ...rl }),
      pool(go, golf, { gainDb: -9, highpassHz: 120, ...RL })],
  ] },
  'transition-bow': { designs: [
    // One slide on a cello string.
    [pool(wide, ['/edits-cello-slide/cello_slide_01', ['/edits-cello-slide/cello_slide_04', { at: 25 }], '/edits-cello-slide/cello_slide_02'], { gainDb: 0, highpassHz: 70, rise: 0.9, decay: 380 }),
      pool(wide, jacket, { gainDb: -8, highpassHz: 200, pitch: -6, ...LR })],
    // The cellos tremble up to the cut and bite.
    [pool(wide, [['bow/cellos_tremolo_a_01', { top: 1200 }], ['bow/cellos_tremolo_a_01', { top: 3400 }]], { gainDb: -4, highpassHz: 90, rise: 1, decay: 60 }),
      pool(hit(450, 1100), ['bow/cellos_spiccato_a_01', 'bow/cellos_spiccato_a_02'], { gainDb: 0, highpassHz: 90, lead: 90 }),
      pool(wide, hose, { gainDb: -8, highpassHz: 200, pitch: -6, rise: 1, ...RL })],
    // Violins swell and stop together.
    [pool(wide, [['/music-strings/violins_a4_01', { at: 8 }], '/music-strings/violins_fs4_01'], { gainDb: 0, highpassHz: 120, rise: 1, decay: 360 }),
      pool(wide, duvet, { gainDb: -11, highpassHz: 200, pitch: -4, ...LR })],
  ] },
  'vinyl-spinback': { designs: [
    // A DJ throws the record backwards and it runs down.
    [pool(yank, ['vinyl/record_drag_03', ['vinyl/record_pull_01', { pitch: 7, pitchTo: -10 }]], { gainDb: 0, highpassHz: 80, pitch: 9, pitchTo: -9, decay: 300 }),
      pool(yank, ['vinyl/record_spin_01'], { gainDb: -5, highpassHz: 200, pitch: 5, pitchTo: -7, decay: 380 })],
    // One hard pull with the platter still turning.
    [pool(yank, ['vinyl/record_spin_01'], { gainDb: 0, highpassHz: 80, pitch: 7, pitchTo: -8, decay: 420 }),
      pool(yank, ['/edits-record-scratch/dj_scratch_cut_02', '/edits-record-scratch/dj_scratch_single_01'], { gainDb: -5, highpassHz: 300, pitch: 6, pitchTo: -6, decay: 300 })],
    // The record is dragged back until the motor gives in.
    [pool(yank, ['vinyl/record_stop_01', 'vinyl/record_stop_02'], { gainDb: 0, highpassHz: 80, pitch: 7, pitchTo: -2, decay: 420 }),
      pool(yank, ['vinyl/lazy_scratch_01', 'vinyl/lazy_scratch_02'], { gainDb: -4, highpassHz: 200, pitch: 3, pitchTo: -4 })],
  ] },
  'needle-drop': { designs: [
    // The needle lands with a soft thump and finds the groove.
    [pool(now, ['vinyl/needle_lands_06', 'vinyl/needle_lands_05'], { gainDb: 0, highpassHz: 120, lead: 55 }),
      pool(hit(300, 1600, 150), ['/edits-vinyl/dusty_vinyl_crackle_01'], { gainDb: -9, highpassHz: 500, top: 13000, fadeInMs: 140, fadeOutMs: 700 })],
    // It drops into the groove from a finger's height.
    [pool(now, ['vinyl/needle_lands_01', ['vinyl/needle_lands_03', { durationMs: 480, fadeOutMs: 250 }]], { gainDb: 0, highpassHz: 120, lead: 40 }),
      pool(hit(300, 1600, 150), ['/edits-vinyl/dusty_vinyl_crackle_02'], { gainDb: -10, highpassHz: 500, top: 5000, fadeInMs: 140, fadeOutMs: 700 })],
    // A worn record, full of dust.
    [pool(now, ['vinyl/needle_lands_04', ['vinyl/needle_lands_02', { at: 16, durationMs: 430, fadeOutMs: 200 }]], { gainDb: 0, highpassHz: 120, lead: 45 }),
      pool(hit(300, 1600, 150), ['/edits-vinyl/dusty_vinyl_crackle_01'], { gainDb: -11, highpassHz: 500, top: 9500, fadeInMs: 140, fadeOutMs: 700 })],
  ] },
  'film-burn': { designs: [
    // The film sticks in the gate, flutters and goes up in flames.
    [pool(later, ['/clockwork-projector/film_projector_film_end_01'], { gainDb: -3, highpassHz: 150, rise: 0.4, decay: 260 }),
      pool(later, ['/transitions-fire/alcohol_flame_01', '/transitions-fire/alcohol_flame_02'], { gainDb: 0, highpassHz: 90, pitch: -3, decay: 420 }),
      pool(later, ['/creatures-fire/gunpowder_flash'], { gainDb: -8, highpassHz: 1200, decay: 420 })],
    // A hot flash eats a hole in the picture.
    [pool(later, ['/creatures-fire/gunpowder_flash'], { gainDb: 0, highpassHz: 120, pitch: -4, decay: 480 }),
      pool(later, ['/transitions-film/super8_projector_02'], { gainDb: -4, highpassHz: 200, rise: 0.4, decay: 200 }),
      pool(later, ['/creatures-fire/spray_fire_burst_15', '/creatures-fire/spray_fire_burst_16'], { gainDb: -3, highpassHz: 90, decay: 420 })],
    // The reel runs out and the last frames burn.
    [pool(later, ['/transitions-fire/alcohol_flame_03', '/transitions-fire/alcohol_flame_04'], { gainDb: 0, highpassHz: 90, pitch: -4, decay: 480 }),
      pool(later, ['/transitions-film/film_projector_8mm_01'], { gainDb: -4, highpassHz: 200, rise: 0.4, decay: 220 }),
      pool(later, ['/kitchen-sizzle/hot_pan_spitting_02'], { gainDb: -9, highpassHz: 1500, rise: 0.5, decay: 420 })],
  ] },
  'projector-start': { designs: [
    // A switch, and a Super 8 projector clatters up to speed.
    [pool(now, ['projector/super8_on_01', 'projector/super8_toggle_01'], { gainDb: 0, highpassHz: 70, holdMs: 40, decayMs: 180 }),
      pool(hit(200, 1700), ['projector/super8_run_up_01'], { gainDb: -8, highpassHz: 200, fadeOutMs: 500 })],
    // A small projector starts at once.
    [pool(now, ['projector/super8_toggle_04', 'projector/super8_toggle_05', 'projector/super8_toggle_02'], { gainDb: 0, highpassHz: 70, holdMs: 40, decayMs: 180 }),
      pool(slow, ['/clockwork-projector/super8_projector_start_01'], { gainDb: -14, highpassHz: 150, pitch: -7, pitchTo: 0, rise: 0.5, decay: 0, fadeOutMs: 500 })],
    // A big 16 mm machine: lamp, then film.
    [pool(now, ['/office-slide-projector/projector_lamp_on_01', '/transitions-film/film_projector_16mm_02'], { gainDb: 0, highpassHz: 70, holdMs: 60, decayMs: 220 }),
      pool(hit(160, 1750, 100), ['/clockwork-projector/cine_projector_running_01'], { gainDb: -7, highpassHz: 120, top: 600, pitch: -8, pitchTo: 0, fadeInMs: 60, fadeOutMs: 500 })],
  ] },
  'tape-start': { designs: [
    // A four-track: the key goes down, the heads swing in and the tape hisses.
    [pool(now, ['/signals-cassette/tascam_play_01'], { gainDb: 0, highpassHz: 70, lead: 45, fadeInMs: 2 }),
      pool(hit(200, 1400, 150), ['/edits-tape-hiss/cassette_tape_hiss_01', '/edits-tape-hiss/blank_tape_hiss_01'], { gainDb: -20, highpassHz: 500, top: 400, fadeInMs: 120, fadeOutMs: 700 })],
    // A cassette player with a stiff key.
    [pool(now, ['/signals-cassette/cassette_player_key_01', '/signals-cassette/deck_button_hard_01'], { gainDb: 0, highpassHz: 70 }),
      pool(hit(200, 1400, 150), ['/edits-tape-hiss/undulating_tape_hiss_01', '/edits-tape-hiss/cassette_tape_hiss_01'], { gainDb: -20, highpassHz: 500, top: 400, fadeInMs: 120, fadeOutMs: 700 })],
    // The big lever of an open-reel machine.
    [pool(now, ['/transitions-tape/reel_to_reel_key_01', '/transitions-tape/tape_deck_key_01'], { gainDb: 0, highpassHz: 60 }),
      pool(hit(200, 1500, 150), ['/edits-tape-hiss/quarter_inch_tape_hiss_01'], { gainDb: -20, highpassHz: 500, top: 400, fadeInMs: 120, fadeOutMs: 700 })],
  ] },
  'tape-slow-down': { designs: [
    // A guitar chord on a tape that runs down.
    [pool(slow, ['/music-guitar/steel_strum_c_01', '/music-guitar/steel_strum_g_01', '/music-guitar/steel_strum_e_minor_01'], { gainDb: 0, highpassHz: 40, pitch: 0, pitchTo: -26, decay: 700, fadeOutMs: 500 }),
      pool(slow, ['/transitions-tape/reel_to_reel_rewind_01', '/transitions-tape/reel_to_reel_rewind_02'], { gainDb: -14, highpassHz: 80, top: 400, pitch: -2, pitchTo: -24, decay: 0, fadeOutMs: 500 })],
    // Violas and violins sink and stop.
    [pool(slow, ['/music-strings-long/violas_a4_tremolo_01', ['/music-strings-long/violins_a3_tremolo_01', { top: 3293 }]], { gainDb: 0, highpassHz: 60, top: 3267, pitch: 0, pitchTo: -26, decay: 420, rise: 0.9, fadeOutMs: 600 }),
      pool(slow, ['/signals-cassette/marantz_rewind_02'], { gainDb: -14, highpassHz: 100, top: 1200, pitch: 0, pitchTo: -22, decay: 0, fadeOutMs: 500 })],
    // An organ chord loses its speed.
    [pool(slow, ['/music-organ/organ_c4_01', '/music-organ/organ_fs4_01'], { gainDb: 0, highpassHz: 40, top: 900, pitch: 0, pitchTo: -26, decay: 700, fadeOutMs: 600 }),
      pool(slow, ['/transitions-tape/reel_to_reel_rewind_02', '/transitions-tape/tape_deck_rewind_01'], { gainDb: -14, highpassHz: 80, top: 500, pitch: -2, pitchTo: -24, decay: 0, fadeOutMs: 500 })],
    // One stab on an old piano, dragged down to nothing.
    [pool(slow, ['/music-piano/old_piano_stab_01'], { gainDb: 0, highpassHz: 50, pitch: 0, pitchTo: -26, rise: 0.15, decay: 0, fadeOutMs: 700 }),
      pool(slow, ['/transitions-tape/reel_to_reel_rewind_01', '/signals-cassette/marantz_rewind_02'], { gainDb: -14, highpassHz: 100, top: 900, pitch: -1, pitchTo: -23, decay: 0, fadeOutMs: 500 })],
  ] },
  'radio-transition': { designs: [
    // An old set sweeps over a station.
    [pool(wide, [['/signals-radio-tuning/old_radio_band_02', { top: 1255 }], ['/signals-radio-tuning/old_radio_band_01', { top: 860, at: -4 }]], { gainDb: 0, highpassHz: 150, rise: 1, decay: 170, ...LR }),
      pool(wide, ['/transitions-static/medium_wave_static_02', '/transitions-static/medium_wave_static_03'], { gainDb: -8, highpassHz: 400, ...LR })],
    // The FM dial turned: hiss, with a station missed here and there.
    [pool(wide, ['/signals-radio-tuning/fm_wheel_01', '/signals-radio-tuning/fm_wheel_02', '/signals-radio-tuning/fm_wheel_03'], { gainDb: 0, highpassHz: 200, rise: 1, decay: 170, ...RL }),
      pool(wide, ['/transitions-static/long_wave_static_01', '/transitions-static/long_wave_static_02'], { gainDb: -9, highpassHz: 400, top: 300, ...RL })],
    // Someone flips the dial of a car radio.
    [pool(wide, [['/signals-radio-tuning/car_radio_flip_01', { top: 830 }]], { gainDb: 0, highpassHz: 150, rise: 0.9, decay: 260, ...LR }),
      pool(wide, ['/transitions-static/walkie_talkie_burst_01', '/transitions-static/medium_wave_static_01'], { gainDb: -6, highpassHz: 500, ...LR })],
  ] },
  'clap-stomp': { designs: [
    // One person: foot, then hands.
    [pool(hit(40, 300), ['/wood-floor-landings/shed_floor_stomp_14', '/wood-floor-landings/shed_floor_stomp_18'], { gainDb: -13, highpassHz: 60 }),
      pool(hit(340, 400), ['clap/hands_big_01', ['clap/hands_big_02', { holdMs: 14, decayMs: 22 }]], { gainDb: 0, highpassHz: 120 })],
    // Three or four friends, together.
    [pool(hit(40, 300), ['stomp/heavy_stomp_03', 'stomp/heavy_stomp_02'], { gainDb: -7, highpassHz: 60 }),
      pool(hit(340, 400), ['clap/hands_four_01', 'clap/hands_four_03', 'clap/hands_four_04'], { gainDb: 0, highpassHz: 120 })],
    // A whole row of people on a wooden floor.
    [pool(hit(40, 300), ['/wood-floor-landings/plank_jump_01', '/wood-floor-landings/plank_jump_03'], { gainDb: -6, highpassHz: 60 }),
      pool(hit(340, 500), [['clap/hands_group_03', { at: -9 }], 'clap/hands_group_02', 'clap/hands_many_01'], { gainDb: 0, highpassHz: 120 })],
  ] },
  'group-stomp': { designs: [
    // Heavy boots on a hall floor, all at once.
    [pool(hit(30, 600), ['stomp/heavy_stomp_01', 'stomp/heavy_stomp_03'], { gainDb: 0, highpassHz: 40 }),
      pool(hit(30, 400), ['/wood-floor-landings/plank_jump_02', '/wood-floor-landings/plank_jump_01'], { gainDb: -4, highpassHz: 220, at: 2, pan: -0.5 }),
      pool(hit(30, 400), ['stomp/foot_stomp_04', 'stomp/foot_stomp_05'], { gainDb: -5, highpassHz: 260, at: 14, pan: 0.5 }),
      pool(hit(30, 400), ['/boot-landings/rock_landing_01', '/boot-landings/rock_landing_03'], { gainDb: -7, highpassHz: 350, at: 24, pan: -0.2 })],
    // A crowd on wooden boards.
    [pool(hit(30, 600), ['/wood-floor-landings/shed_floor_stomp_18', '/wood-floor-landings/shed_floor_stomp_10'], { gainDb: 0, highpassHz: 40 }),
      pool(hit(30, 400), ['/wood-floor-landings/loose_plank_jump_01', '/wood-floor-landings/loose_plank_jump_b_02'], { gainDb: -3, highpassHz: 220, at: 2, pan: 0.5 }),
      pool(hit(30, 400), ['/wood-floor-landings/plank_jump_03', '/wood-floor-landings/plank_jump_04'], { gainDb: -5, highpassHz: 260, at: 16, pan: -0.5 }),
      pool(hit(30, 400), ['stomp/foot_stomp_02', 'stomp/foot_stomp_06'], { gainDb: -6, highpassHz: 350, at: 26, pan: 0.2 })],
    // Feet in a stairwell.
    [pool(hit(30, 900), ['stomp/heavy_stomp_02', 'stomp/heavy_stomp_04'], { gainDb: 0, highpassHz: 40 }),
      pool(hit(30, 900), ['stomp/stairwell_stomp_01'], { gainDb: -3, highpassHz: 160, at: 1 }),
      pool(hit(30, 400), ['/boot-landings/rock_landing_02', '/boot-landings/rock_landing_01'], { gainDb: -6, highpassHz: 300, at: 15, pan: -0.5 }),
      pool(hit(30, 400), ['stomp/foot_stomp_03', 'stomp/foot_stomp_01'], { gainDb: -6, highpassHz: 300, at: 24, pan: 0.5 })],
  ] },
  'snap-double': { designs: [
    // Two dry snaps of the same fingers.
    [pool(hit(40, 160), ['snap/finger_snap_01'], { gainDb: -2, highpassHz: 130 }),
      pool(hit(200, 260), ['snap/finger_snap_02'], { gainDb: 0, highpassHz: 160 })],
    // Close to the ear.
    [pool(hit(40, 160), ['snap/finger_snap_04'], { gainDb: -4, highpassHz: 160, holdMs: 9, decayMs: 4 }),
      pool(hit(200, 260), ['snap/finger_snap_05'], { gainDb: 0, highpassHz: 160, holdMs: 14, decayMs: 12 })],
    // A hearty one, answered by the other hand.
    [pool(hit(40, 160), ['snap/finger_snap_03'], { gainDb: -3, highpassHz: 160, pan: -0.3 }),
      pool(hit(200, 260), [['snap/finger_snap_04', { holdMs: 9, decayMs: 4 }], 'snap/finger_snap_05'], { gainDb: 0, highpassHz: 160, holdMs: 14, decayMs: 12, pan: 0.3 })],
  ] },
};
