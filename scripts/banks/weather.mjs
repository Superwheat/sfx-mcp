// Weather. Every loop is a real recording of that weather on that thing.
// Loops run 10 s, so each layer plays 11 s and its end folds over the start.

// How far the loudest drop stands over the rest of each recording, 0 s and 3.4 s in.
// Adding it back brings every bed to the same loudness and keeps left and right even.
const LIFT = {
  'rain/rain_near_drops_01': [6.2, 5.5], 'rain/rain_wood_deck_01': [10.4, 10.7], 'rain/rain_dripping_yard_01': [0.1, 0.3],
  'rain/heavy_rain_open_01': [2.7, 2.8], 'rain/heavy_rain_street_01': [1.5, 2.9],
  'rain-window/rain_window_pane_01': [-0.3, 1.1], 'rain-window/rain_window_brittle_01': [3, 3.1],
  'rain-window/rain_window_heavy_01': [0.1, 0.4], 'rain-window/rain_window_light_01': [1.5, 1.8],
  'rain-indoors/rain_skylight_room_01': [-3.2, -2.6], 'rain-indoors/rain_wood_shed_roof_01': [-2.2, -2.4],
  'rain-metal/rain_tin_shed_roof_01': [2.7, 2.4], 'rain-metal/rain_car_roof_01': [7.3, 8.5], 'rain-metal/rain_metal_awning_01': [-0.1, 3.7],
   'rain-metal/rain_tin_vent_01': [9.3, 10.1],
  'rain-tent/rain_small_tent_heavy_01': [8.3, 8.3], 'rain-tent/rain_tent_big_drops_01': [12.6, 12], 'rain-tent/rain_tent_inside_01': [4.2, 4.1],
  'rain-tent/rain_fabric_big_drops_01': [1.1, 1],
  'rain-leaves/rain_leaves_popping_01': [15.6, 15.1], 'rain-leaves/rain_big_leaves_01': [4.8, 3.8], 'rain-leaves/rain_corn_leaves_01': [7.5, 7.5],
  'wind-howl/wind_howl_flat_01': [-4.2], 'wind-howl/wind_howl_flat_02': [-6.1], 'wind-howl/wind_howl_stairwell_01': [-2], 'wind-howl/wind_howl_stairwell_02': [-4.8],
  'wind-howl/wind_howl_window_crack_01': [-1.1], 'wind-howl/wind_howl_window_crack_02': [-0.9],
  'wind/wind_gusty_lookout_01': [-1.2, -0.7], 'wind/wind_snowstorm_01': [-1.3, -1.4], 'wind/wind_window_gusts_01': [-0.9], 'wind/wind_window_gusts_02': [-0.3], 'wind/blizzard_lashing_snow_01': [-3, -2.2], 'wind/blizzard_lashing_snow_02': [-4.1, -4.2], 'wind/wind_noreaster_01': [-3.2], 'wind/wind_coast_storm_01': [-3.3, -3],
  'wind-trees/wind_poplar_leaves_01': [3.9, 3.7], 'wind-trees/wind_poplar_leaves_02': [0.4, 0.4], 'wind-trees/wind_pines_mistral_01': [-5.5, -5.8],
  'wind-hollow/wind_chimney_boom_01': [-0.8, 1.1], 'wind-hollow/wind_chimney_boom_02': [0.2], 'wind-hollow/wind_chimney_hearth_01': [-2, -1.4], 'wind-hollow/wind_stairwell_low_01': [-5.7], 'wind-hollow/wind_stairwell_low_02': [-6.3],
  'rain/rain_on_grass_01': [8.7, 11.6], 'rain-indoors/rain_quiet_room_01': [-3.6, 1],
  'wind/wind_bush_grass_01': [4.4, 5.4], 'wind/wind_dry_field_01': [1.7], 'wind/wind_dry_field_02': [-0.6], 'wind/wind_tall_grass_01': [-4.4, 0.3],
  'wind-trees/wind_dry_leaves_01': [-5.6], 'wind-trees/wind_dry_leaves_02': [-6.6],
  'hail/hail_window_01': [1.2, 2.7], 'hail-metal/hail_iron_roof_01': [2.4, 2.5],
  'gutter/roof_meltwater_dribble_01': [-0.4, -0.5], 'gutter/gutter_drainpipe_01': [8.6, 8.4], 'gutter/rain_tin_can_01': [-2.2, -1.5], 'gutter/gutter_pipe_drip_01': [8, 8],
  'hail-metal/hail_tin_01': [10.3], 'hail-metal/hail_tin_02': [11.1], 'hail-metal/graupel_tin_roof_01': [2.2, 2.4],
};
const part = (id, moment, db, options) => ({
  source: `cc0/weather-${id}.flac`, startMs: [0, 3400][moment], durationMs: 11050, fadeInMs: 20, fadeOutMs: 20, highpassHz: 60,
  gainDb: +(LIFT[id][moment] + db).toFixed(1), ...options,
});
// One place from both sides: two moments of the same recording, left and right.
const wide = (id, db, options) => [[part(id, 0, db, { pan: -0.7, ...options })], [part(id, 1, db, { pan: 0.7, ...options })]];
// Something closer, in the middle. Either moment of the recording will do.
const close = (id, db, options) => [part(id, 0, db, options), part(id, 1, db, options)];
// One take in a one-shot. A [low, high] start or gain is drawn per seed.
const take = (id, startMs, durationMs, gainDb, options) => ({ source: `cc0/weather-${id}.flac`, startMs, durationMs, gainDb, fadeOutMs: 500, ...options });
const thunder = (id, ...rest) => take('thunder/thunder_' + id + '_01', ...rest);
const near = [-1, 1]; // A semitone either way, drawn per seed.
const thunderB = (id, ...rest) => take('thunder/thunder_' + id + '_02', ...rest);
const thunderC = (id, ...rest) => take('thunder/thunder_' + id + '_03', ...rest);
const gust = (id, ...rest) => take('wind-gust/wind_gust_' + id, ...rest);
// Twenty seconds of rain: the two moments follow each other on one side and swap places on the other.
const longRain = (id, db, options) => [[-0.7, 0], [0.7, 1]].flatMap(([pan, first]) => [
  [part(id, first, db, { startMs: [0, 2900][first], pan, durationMs: 11000, fadeOutMs: 1000, ...options })],
  [part(id, 1 - first, db, { startMs: [0, 2900][1 - first], pan, atMs: 9500, durationMs: 11550, fadeInMs: 1000, ...options })]]);
// Winds run 14 s. A howl is a melody, so left and right are recordings of different moments.
const wind = (id, db, options) => part(id, 0, db, { durationMs: 15050, ...options });
const winds = (id, db, options) => wide(id, db, { durationMs: 15050, highpassHz: 70, ...options });
const sides = (a, b, db, options) => [[wind(a, db, { pan: -0.6, ...options })], [wind(b, db, { pan: 0.6, ...options })]];
const ice = (id, startMs, durationMs, gainDb, options) => take('ice/ice_' + id, startMs, durationMs, gainDb, { fadeOutMs: 40, highpassHz: 60, ...options });
const icicle = (id, startMs, durationMs, gainDb, options) => take('icicle/icicle' + id, startMs, durationMs, gainDb, { fadeOutMs: 60, highpassHz: 150, ...options });
const snow = (id, startMs, durationMs, gainDb, options) => take('snow/' + (id[0] === '/' ? id.slice(1) : 'snow' + id), startMs, durationMs, gainDb, { fadeOutMs: 120, highpassHz: 40, ...options });
const thud = (id, startMs, durationMs, gainDb, options) => ({ source: `fsd50k/thump-thud/${id}.wav`, startMs, durationMs, gainDb, fadeOutMs: 120, highpassHz: 35, ...options });

export default {
  'rain-light': { loopMs: 10000, designs: [
    // Single drops patter close by.
    [...wide('rain/rain_near_drops_01', 0), close('rain-leaves/rain_big_leaves_01', -10)],
    // On a wooden deck.
    [...wide('rain/rain_wood_deck_01', 0), close('rain/rain_near_drops_01', -9)],
    // Loose drops flick into the grass.
    [...wide('rain/rain_on_grass_01', 0), close('rain/rain_wood_deck_01', -10)],
  ] },
  'rain-heavy': { loopMs: 10000, designs: [
    // A downpour in the open, big drops splashing nearby.
    [...wide('rain/heavy_rain_open_01', 0), close('rain/rain_near_drops_01', -10)],
    // Hard rain hisses on a street.
    [...wide('rain/heavy_rain_street_01', 0), close('rain/heavy_rain_open_01', -9)],
    // It pours into a yard and runs off everything.
    [...wide('rain/rain_dripping_yard_01', 0), close('rain/rain_near_drops_01', -6)],
  ] },
  'rain-on-window': { loopMs: 10000, designs: [
    // Big drops drum on a small pane.
    [...wide('rain-window/rain_window_pane_01', 0), close('rain-window/rain_window_brittle_01', -14)],
    // Fine, brittle ticking on the glass.
    [...wide('rain-window/rain_window_brittle_01', 0), close('rain-window/rain_window_light_01', -12)],
    // A downpour against the window.
    [...wide('rain-window/rain_window_heavy_01', 0), close('rain-window/rain_window_light_01', -7)],
  ] },
  'rain-indoors': { loopMs: 10000, designs: [
    [...wide('rain-indoors/rain_skylight_room_01', 0), close('rain-indoors/rain_wood_shed_roof_01', -14, { lowpassHz: 4000 })],
    [...wide('rain-indoors/rain_quiet_room_01', 0), close('rain-window/rain_window_light_01', -12)],
    // Steady rain on the wooden roof of a shed.
    [...wide('rain-indoors/rain_wood_shed_roof_01', 0), close('rain-indoors/rain_skylight_room_01', -8)],
  ] },
  'rain-on-metal': { loopMs: 10000, designs: [
    // Under the tin roof of a garden shed.
    [...wide('rain-metal/rain_tin_shed_roof_01', 0), close('rain-metal/rain_metal_awning_01', -12)],
    // Drops knock on a car roof.
    [...wide('rain-metal/rain_car_roof_01', 0), close('rain-metal/rain_metal_awning_01', -12)],
    // A metal awning, with fat drops ringing on a vent cover.
    [...wide('rain-metal/rain_metal_awning_01', 0), close('rain-metal/rain_tin_vent_01', -4, { lowpassHz: 9000 })],
  ] },
  'rain-on-tent': { loopMs: 10000, designs: [
    // Hard rain on a small tent.
    [...wide('rain-tent/rain_small_tent_heavy_01', 0), close('rain-tent/rain_tent_inside_01', -12)],
    // The first big drops of a shower snap on the canvas.
    [...wide('rain-tent/rain_tent_big_drops_01', 0), close('rain-tent/rain_fabric_big_drops_01', -12)],
    // Steady rain all over a fabric roof.
    [...wide('rain-tent/rain_tent_inside_01', 0), close('rain-tent/rain_fabric_big_drops_01', -3)],
  ] },
  'rain-on-leaves': { loopMs: 10000, designs: [
    // Slow drops tap on large leaves.
    [...wide('rain-leaves/rain_big_leaves_01', 0), close('rain-leaves/rain_leaves_popping_01', -6, { highpassHz: 160 })],
    // A summer shower over a corn field.
    [...wide('rain-leaves/rain_corn_leaves_01', 0), close('rain-leaves/rain_big_leaves_01', -8)],
    // Fat drops pop on broad leaves right beside you.
    [...wide('rain-leaves/rain_leaves_popping_01', -8.5, { highpassHz: 160 }), close('rain-leaves/rain_corn_leaves_01', 0)],
  ] },
  'thunder-close': { designs: [
    // A bolt lands right there: a dry clap that splits twice, then the roll.
    [[thunder('clap_dry', 21, 5400, 0, { fadeOutMs: 1800, pitch: near })], [thunder('crack_rain', 122, 400, -2, { highpassHz: 300, holdMs: 40, decayMs: 90 })], [thunder('strike', 22, 2600, -5, { lowpassHz: 260, fadeOutMs: 1500 }), thunder('tear', 1, 2600, -5, { lowpassHz: 260, fadeOutMs: 1500 })], [thunder('murmur', 700, 4600, -17, { atMs: 700, fadeInMs: 500, fadeOutMs: 1500 })]],
    // The sky tears open with a full roar, then booms again.
    [[thunder('strike_big', 48, 5400, 0, { fadeOutMs: 2200, pitch: near })], [thunder('clap_dry', 22, 900, -3, { highpassHz: 400, holdMs: 60, decayMs: 160 })], [thunder('tear', 1, 5000, -6, { lowpassHz: 500, fadeOutMs: 2000 }), thunder('strike', 22, 5000, -6, { lowpassHz: 500, fadeOutMs: 2000 })]],
    // One heavy strike with a tearing crack on top, pounding on for seconds.
    [[thunder('strike', 22, 5400, 0, { fadeOutMs: 2200, pitch: near })], [thunder('clap_dry', 852, 1400, -5, { highpassHz: 700, holdMs: 90, decayMs: 260 }), thunder('strike_big', 100, 1400, -4, { highpassHz: 700, holdMs: 90, decayMs: 260 })]],
    // A short sharp crack in the rain, a deep roll under it.
    [[thunder('crack_rain', 27, 2500, 0, { fadeOutMs: 1200, pitch: near })], [thunder('clap_dry', 22, 1200, -6, { lowpassHz: 900, holdMs: 120, decayMs: 300 })], [thunder('roll_strike', 150, 5200, -7, { fadeInMs: 60, fadeOutMs: 2400 }), thunder('knocks', 270, 5200, -7, { fadeInMs: 60, fadeOutMs: 2400 })]],
  ] },
  'thunder-distant': { designs: [
    // A sudden boom behind the hills.
    [[thunder('boom_far', 70, 5000, 0, { fadeInMs: 15, fadeOutMs: 2600, pitch: near })], [thunder('murmur', 700, 5000, -9, { fadeInMs: 200, fadeOutMs: 2400 }), thunder('far_double', 300, 5000, -9, { fadeInMs: 200, fadeOutMs: 2400 })]],
    // A slow roll wells up far away, knocks once more and fades.
    [[thunder('roll_slow', 700, 4900, 0, { fadeInMs: 250, fadeOutMs: 1800, pitch: near })], [thunderB('roll_slow', 900, 4900, -9, { fadeInMs: 600, fadeOutMs: 1800 }), thunderB('roll_field', 900, 4900, -9, { fadeInMs: 600, fadeOutMs: 1800 })]],
    // A double thud across the fields.
    [[thunder('far_clap', 100, 4600, 0, { fadeInMs: 30, fadeOutMs: 2200, pitch: near })], [thunderC('roll_field', 300, 4600, -10, { fadeInMs: 200, fadeOutMs: 2200 }), thunder('murmur', 300, 4600, -8, { fadeInMs: 200, fadeOutMs: 2200 })]],
    // Three seconds of muffled roar behind a mountain.
    [[thunder('mountain_clap', 30, 5200, 0, { fadeInMs: 30, fadeOutMs: 1800, lowpassHz: 1800, pitch: near })], [thunder('murmur', 850, 5000, -8, { fadeInMs: 300, fadeOutMs: 2400 })]],
  ] },
  'thunder-rolling': { designs: [
    // Swells up, breaks and rolls away.
    [[thunder('roll_swell', 300, 5200, 0, { fadeInMs: 60, fadeOutMs: 2200, lowpassHz: 6500, pitch: near })], [thunder('roll_field', 300, 5500, -9, { fadeInMs: 200, fadeOutMs: 2200 }), thunder('roll_heavy', 300, 5500, -9, { fadeInMs: 200, fadeOutMs: 2200, lowpassHz: 2000 })]],
    // Loose knocks tumble closer until the last one tears.
    [[thunder('tear_roll', 230, 5300, 0, { fadeInMs: 5, fadeOutMs: 1500, pitch: near })], [thunder('roll_strike', 200, 5400, -10, { fadeInMs: 300, fadeOutMs: 1500 }), thunder('knocks', 200, 5400, -10, { fadeInMs: 300, fadeOutMs: 1500, lowpassHz: 2500 })]],
    // One wave after another, dry and wide.
    [[thunder('roll_dry', 200, 5300, 0, { fadeInMs: 60, fadeOutMs: 1600, lowpassHz: 2600, pitch: near })], [thunderC('roll_field', 200, 5600, -5, { fadeInMs: 100, fadeOutMs: 1600 }), thunderB('knocks', 200, 5600, -5, { fadeInMs: 100, fadeOutMs: 1600, lowpassHz: 2000 })]],
    // Uneven rumbling that trails off across the sky.
    [[thunder('roll_strike', 100, 5400, 0, { fadeInMs: 40, fadeOutMs: 2000, pitch: near })], [thunderB('roll_field', 1000, 4800, -8, { atMs: 700, fadeInMs: 400, fadeOutMs: 2000 })]],
  ] },
  // Heavy rain with thunder that rolls through and never cracks, so nothing marks the repeat.
  thunderstorm: { loopMs: 20000, designs: [
    [...longRain('rain/heavy_rain_open_01', 0), [thunder('roll_field', 100, 5700, -3, { atMs: 2500, pan: -0.35, fadeInMs: 500, fadeOutMs: 2200 })], [thunder('murmur', 100, 5700, -3.5, { atMs: 12200, pan: 0.4, fadeInMs: 600, fadeOutMs: 2400 })]],
    [...longRain('rain/rain_dripping_yard_01', 0), [thunder('roll_swell', 100, 5700, -2, { atMs: 5200, pan: 0.3, fadeInMs: 300, fadeOutMs: 2200, lowpassHz: 1800 })], [thunder('boom_far', 100, 5700, -5, { atMs: 14000, pan: -0.4, fadeInMs: 300, fadeOutMs: 2400 })]],
    [...longRain('rain/heavy_rain_street_01', 0), [thunder('roll_strike', 100, 5700, -2, { atMs: 1500, pan: 0.35, fadeInMs: 500, fadeOutMs: 2200, lowpassHz: 1500 })], [thunderC('roll_field', 100, 5700, -3, { atMs: 10800, pan: -0.35, fadeInMs: 500, fadeOutMs: 2400 })]],
  ] },
  'wind-howl': { loopMs: 14000, designs: [
    // The wind whistles up and down around a flat.
    [...sides('wind-howl/wind_howl_flat_01', 'wind-howl/wind_howl_flat_02', 0, { highpassHz: 100 }), [wind('wind/wind_snowstorm_01', -9)]],
    // Low, hollow howls through a door into a stairwell.
    [...sides('wind-howl/wind_howl_stairwell_01', 'wind-howl/wind_howl_stairwell_02', 0, { highpassHz: 100, lowpassHz: 4000 }), [wind('wind/wind_gusty_lookout_01', -10)]],
    // Bursts squeeze through a crack in a window.
    [...sides('wind-howl/wind_howl_window_crack_01', 'wind-howl/wind_howl_window_crack_02', 0, { highpassHz: 100, lowpassHz: 4200 }), [wind('wind-howl/wind_howl_flat_02', -10)]],
  ] },
  hail: { loopMs: 10000, designs: [
    // Hailstones clatter on sheet tin.
    [[part('hail-metal/hail_tin_01', 0, -3, { pan: -0.7, highpassHz: 120 })], [part('hail-metal/hail_tin_02', 0, -3, { pan: 0.7, highpassHz: 120 })], close('hail-metal/graupel_tin_roof_01', -7, { highpassHz: 120 })],
    // Fine ice pellets drum all over a tin roof, with a squall of them bouncing on concrete.
    [...wide('hail-metal/graupel_tin_roof_01', 0, { highpassHz: 120 }), [take('hail/hail_concrete_01', 10, 5200, -4, { atMs: 2400, fadeInMs: 900, fadeOutMs: 900, highpassHz: 120 })]],
    // Hail raps on a window pane, more of it on the roof outside.
    [...wide('hail/hail_window_01', 0, { highpassHz: 120 }), close('hail-metal/hail_iron_roof_01', -13, { highpassHz: 120 })],
  ] },
  'gutter-drip': { loopMs: 10000, designs: [
    // One slow drop after another knocks on a drainpipe.
    [[part('gutter/gutter_pipe_drip_01', 0, 0, { highpassHz: 100 }), part('gutter/gutter_pipe_drip_01', 1, 0, { highpassHz: 100 })], ...wide('gutter/gutter_drainpipe_01', -15, { highpassHz: 120 })],
    // Meltwater patters down inside a drainpipe.
    [...wide('gutter/gutter_drainpipe_01', 0, { highpassHz: 120 }), [part('gutter/gutter_pipe_drip_01', 0, -4, { highpassHz: 100 })]],
    // Meltwater dribbles off the edge of the roof, some of it into a can.
    [...wide('gutter/roof_meltwater_dribble_01', 0, { highpassHz: 120 }), [part('gutter/rain_tin_can_01', 0, -4, { highpassHz: 160 }), part('gutter/rain_tin_can_01', 1, -4, { highpassHz: 160 })]],
  ] },
  'ice-crack': { designs: [
    // One dry snap that rings out over a frozen lake.
    [[ice('crack_sharp_02', 11, 215, 0, { fadeOutMs: 130 }), ice('crack_sharp_11', 9, 105, 0, { fadeOutMs: 60 })], [ice('lake_thud_01', 24, 260, -7, { lowpassHz: 900 })], [ice('lake_ring_01', 30, 720, -13, { atMs: 20, fadeInMs: 10, fadeOutMs: 300 }), ice('lake_ring_02', 80, 700, -13, { atMs: 20, fadeInMs: 10, fadeOutMs: 300 })]],
    // A deep, heavy crack right underfoot.
    [[ice('crack_deep_01', 28, 280, 0), ice('crack_deep_07', 18, 140, 0)], [ice('crack_sharp_03', 21, 370, -2), ice('crack_sharp_01', 14, 300, -2)], [ice('lake_thud_02', 30, 290, -8, { lowpassHz: 700 })]],
    // A crack that runs on, splitting the ice as it goes.
    [[ice('crack_sharp_04', 18, 330, 0), ice('crack_deep_04', 8, 90, 0)], [ice('crack_running_01', 95, 690, -4, { fadeOutMs: 200 })], [ice('hit_01', 11, 400, -8, { lowpassHz: 1500 })]],
  ] },
  'ice-break': { designs: [
    // A thick block gives way with a bright crash and crumbles.
    [[ice('block_break_01', 7, 880, 0, { fadeOutMs: 150 })], [ice('crash_glassy_01', 38, 1100, -3, { highpassHz: 500, fadeOutMs: 300 })], [ice('lake_thud_01', 24, 260, -8, { lowpassHz: 500 })]],
    // A sheet of ice hits hard and rings apart in glassy pieces.
    [[ice('crash_glassy_02', 45, 880, 0, { fadeOutMs: 250 })], [ice('sheet_shatter_01', 16, 440, -4, { highpassHz: 1000 })], [ice('block_break_04', 6, 390, -5), ice('block_break_05', 12, 310, -5)]],
    // A solid lump smashes on the ground.
    [[ice('ball_smash_01', 0, 700, 0, { fadeOutMs: 200 })], [ice('block_break_03', 11, 480, -4, { fadeOutMs: 100 }), ice('block_break_02', 12, 560, -4, { fadeOutMs: 100 })], [ice('crash_glassy_03', 105, 1100, -8, { highpassHz: 500, fadeOutMs: 400 })]],
    // Thin ice shatters.
    [[ice('sheet_shatter_02', 15, 460, 0, { fadeOutMs: 80 })], [ice('crash_glassy_04', 45, 800, -5, { fadeOutMs: 250 })], [ice('block_break_05', 12, 310, -7)]],
  ] },
  'icicle-break': { designs: [
    // A clean snap, then the pieces tinkle down.
    [[icicle('_snap_01', 6, 150, 0)], [icicle('s_shatter_01', 8, 1500, -7, { fadeOutMs: 500 }), icicle('s_shatter_03', 9, 1300, -7, { fadeOutMs: 500 })]],
    // A whole row breaks off and shatters.
    [[icicle('s_shatter_02', 80, 1700, 0, { fadeOutMs: 700 })], [icicle('_snap_02', 110, 200, 0)]],
    // One icicle drops and bursts.
    [[icicle('_drop_01', 4, 740, 0, { fadeOutMs: 200 })], [icicle('s_shatter_03', 9, 1200, -5, { fadeOutMs: 500 }), icicle('s_shatter_01', 138, 1200, -5, { fadeOutMs: 500 })], [icicle('_drop_02', 20, 500, -6)]],
  ] },
  'snow-fall-from-roof': { designs: [
    // It slides, lets go and lands in one heavy lump.
    [[snow('_slide_02', 700, 800, -13, { highpassHz: 120, fadeInMs: 300, fadeOutMs: 90 })], [snow('_block_land_01', 1, 540, 0, { atMs: 740, pitch: [-1.5, 0] })], [thud('244976', 3, 420, -5, { atMs: 740, lowpassHz: 220 })], [snow('_splat_cement_01', 150, 950, -13, { atMs: 830, fadeInMs: 20, fadeOutMs: 300 }), snow('ball_smash_02', 100, 680, -13, { atMs: 830, fadeInMs: 20, fadeOutMs: 250 })]],
    // A wet slab drops and splashes apart on the ground.
    [[snow('_slide_01', 150, 560, -12, { highpassHz: 120, fadeInMs: 220, fadeOutMs: 80 })], [snow('_splat_cement_01', 17, 1050, 0, { atMs: 500, pitch: [-1.5, 0], fadeOutMs: 300 })], [snow('_block_land_01', 1, 500, -5, { atMs: 502, lowpassHz: 1200 })], [thud('344149', 76, 500, -6, { atMs: 502, lowpassHz: 250 })]],
    // A long rush of loose snow pours off the edge and piles up.
    [[snow('_mass_rush_01', 650, 1380, -3, { fadeInMs: 160, fadeOutMs: 260 })], [snow('_block_land_01', 1, 540, 0, { atMs: 1060, pitch: [-1.5, 0] })], [thud('244977', 9, 420, -4, { atMs: 1060, lowpassHz: 250 })], [snow('ball_smash_01', 130, 200, -16, { atMs: 1420 })]],
  ] },
  'wind-gust': { designs: [
    // A hard gust hits and tears past.
    [[gust('hard_01', 500, 2700, 0, { fadeInMs: 450, fadeOutMs: 1200, highpassHz: 60 })], [gust('corridor_01', 2300, 2600, -8, { fadeInMs: 500, fadeOutMs: 1300, highpassHz: 60 }), gust('lookout_01', 1300, 2600, -8, { fadeInMs: 500, fadeOutMs: 1300, highpassHz: 90 })]],
    // It howls through a window gap for a moment.
    [[gust('window_01', 950, 2500, 0, { fadeInMs: 350, fadeOutMs: 1500, highpassHz: 80 }), gust('window_02', 700, 2300, 0, { fadeInMs: 450, fadeOutMs: 1100, highpassHz: 80 })], [gust('corridor_02', 2300, 2500, -9, { fadeInMs: 500, fadeOutMs: 1500, highpassHz: 80, lowpassHz: 2500 })]],
    // Open air: a long gust rushes through the leaves.
    [[gust('lookout_01', 900, 4300, 0, { fadeInMs: 700, fadeOutMs: 1700, highpassHz: 90 })], [take('wind-trees/wind_poplar_leaves_01', 200, 4300, -6, { fadeInMs: 900, fadeOutMs: 2000, highpassHz: 250 })]],
    // Two blows, one right after the other.
    [[gust('hard_02', 200, 3400, 0, { fadeInMs: 250, fadeOutMs: 1500, highpassHz: 60 })], [gust('window_02', 1000, 3000, -9, { fadeInMs: 500, fadeOutMs: 1500, highpassHz: 80 })]],
    // A gust rushes down a corridor and dies away.
    [[gust('corridor_01', 1500, 3900, 0, { fadeInMs: 900, fadeOutMs: 1700, highpassHz: 60 })], [gust('lookout_01', 700, 3800, -8, { fadeInMs: 900, fadeOutMs: 1600, highpassHz: 120 })]],
  ] },
  'wind-trees': { loopMs: 14000, designs: [
    // Leaves slap and rustle all around you.
    [...winds('wind-trees/wind_poplar_leaves_02', 0), [wind('wind-trees/wind_pines_mistral_01', -4.5)]],
    // The deep rush of a strong wind in tall pines.
    [...winds('wind-trees/wind_pines_mistral_01', 0), [wind('wind-trees/wind_dry_leaves_02', -8)]],
    // Winter gusts through dry leaves.
    [...sides('wind-trees/wind_dry_leaves_01', 'wind-trees/wind_dry_leaves_02', 0, { highpassHz: 70 }), [wind('wind-trees/wind_poplar_leaves_01', -10, { highpassHz: 300 })]],
  ] },
  'wind-strong': { loopMs: 14000, designs: [
    // Cold gusts throw themselves at the house.
    [...sides('wind/wind_window_gusts_01', 'wind/wind_window_gusts_02', 0, { highpassHz: 70 }), [wind('wind/wind_noreaster_01', -11, { lowpassHz: 9000 })]],
    // Hard gusts over an open lookout.
    [...winds('wind/wind_gusty_lookout_01', 0), [wind('wind/wind_window_gusts_01', -11)]],
    // A storm pushes in from the sea.
    [...winds('wind/wind_coast_storm_01', 0), [wind('wind/wind_noreaster_01', -8, { lowpassHz: 9000 })]],
  ] },
  blizzard: { loopMs: 14000, designs: [
    // Wind lashes hard grains of snow past you.
    [...winds('wind/blizzard_lashing_snow_01', 0), [wind('wind/wind_noreaster_01', -10, { lowpassHz: 9000 })]],
    // The storm howls around a house, snow ticking against it.
    [...winds('wind/blizzard_lashing_snow_02', 0), [wind('wind-howl/wind_howl_flat_01', -7, { highpassHz: 100 })]],
    // Out in the open, one long roar.
    [...winds('wind/wind_snowstorm_01', 0), [wind('wind/blizzard_lashing_snow_01', -6, { highpassHz: 300 })]],
  ] },
  // Wind booming in chimneys and a stairwell: the nearest real thing to a cave or a shaft.
  'wind-hollow': { loopMs: 14000, designs: [
    // Deep booms down the pipe of a closed stove.
    [...sides('wind-hollow/wind_chimney_boom_01', 'wind-hollow/wind_chimney_boom_02', 0, { highpassHz: 45 }), [wind('wind-hollow/wind_stairwell_low_01', -10, { highpassHz: 60 })]],
    // Low air rolling through a bare stairwell.
    [...sides('wind-hollow/wind_stairwell_low_01', 'wind-hollow/wind_stairwell_low_02', 0, { highpassHz: 60 }), [wind('wind-hollow/wind_chimney_hearth_01', -7, { highpassHz: 45 })]],
    // Breathing over a wide hearth, with a far-off moan.
    [...winds('wind-hollow/wind_chimney_hearth_01', 0, { highpassHz: 45 }), [wind('wind-howl/wind_howl_stairwell_02', -4, { highpassHz: 60 })]],
  ] },
  'snowball-hit': { designs: [
    // Packed snow smacks a wooden fence and bursts.
    [[snow('ball_hit_fence_01', 9, 300, 0, { highpassHz: 80 }), snow('ball_hit_fence_05', 9, 330, 0, { highpassHz: 80 })], [snow('ball_smash_01', 14, 320, -3)]],
    // Wet snow splats on cement and crumbles.
    [[snow('_splat_cement_01', 18, 800, 0, { fadeOutMs: 300 })], [snow('ball_hit_fence_04', 8, 300, -7, { highpassHz: 80 }), snow('ball_hit_fence_03', 8, 300, -7, { highpassHz: 80 })]],
    // A hard one snaps apart on the spot.
    [[snow('ball_smash_02', 12, 700, 0, { fadeOutMs: 250 })], [snow('_block_land_01', 1, 230, -4, { fadeOutMs: 120 })], [snow('ball_hit_fence_02', 8, 220, -6, { highpassHz: 80 })]],
  ] },
  'wind-light': { loopMs: 14000, designs: [
    // A breeze stirs dry bushes and grass.
    [...winds('wind/wind_bush_grass_01', 0, { highpassHz: 120 }), [wind('wind/wind_dry_field_01', -12, { highpassHz: 150 })]],
    // Thin dry stalks rustle on an open field.
    [...sides('wind/wind_dry_field_01', 'wind/wind_dry_field_02', 0, { highpassHz: 120 }), [wind('wind/wind_tall_grass_01', -10, { highpassHz: 150 })]],
    // Tall grass sways and hisses close to you.
    [...winds('wind/wind_tall_grass_01', 0, { highpassHz: 120 }), [wind('wind/wind_bush_grass_01', -10, { highpassHz: 150 })]],
  ] },
  avalanche: { designs: [
    // The slab cracks, then the whole face comes down.
    [[snow('/glacier_crack_01', 12, 1300, -2, { fadeOutMs: 500 })], [snow('/glacier_break_roar_01', 300, 5400, 0, { atMs: 180, fadeInMs: 250, fadeOutMs: 2000 })], [snow('_mass_rush_01', 60, 1990, -4, { atMs: 1300, fadeInMs: 500, fadeOutMs: 500 })], [snow('_slide_02', 50, 2900, -9, { atMs: 2500, fadeInMs: 600, fadeOutMs: 1500, highpassHz: 120 }), snow('_slide_01', 50, 2300, -9, { atMs: 2600, fadeInMs: 600, fadeOutMs: 1200, highpassHz: 120 })]],
    // Loose snow lets go with a thump and rushes right past.
    [[snow('_block_land_01', 1, 540, -2)], [thud('244976', 3, 420, -5, { lowpassHz: 220 })], [snow('_mass_rush_01', 60, 1990, 0, { atMs: 120, fadeInMs: 120, fadeOutMs: 350 })], [snow('_slide_01', 50, 2300, -5, { atMs: 1500, fadeInMs: 500, fadeOutMs: 1300, highpassHz: 80 }), snow('_slide_02', 300, 2300, -5, { atMs: 1500, fadeInMs: 500, fadeOutMs: 1300, highpassHz: 80 })], [snow('_splat_cement_01', 200, 950, -12, { atMs: 2300, fadeInMs: 60, fadeOutMs: 400 })]],
    // A deep boom under the snow, then tons of it grind down the slope.
    [[snow('/ice_field_boom_01', 235, 1200, -5, { fadeInMs: 4, fadeOutMs: 700 })], [snow('/glacier_crack_01', 12, 900, 0, { fadeOutMs: 500 })], [snow('_block_land_01', 1, 500, -5)], [snow('/avalanche_slide_01', 300, 5000, 0, { atMs: 200, fadeInMs: 500, fadeOutMs: 2200, pitch: near })], [snow('_mass_rush_01', 60, 1990, -4, { atMs: 1500, fadeInMs: 600, fadeOutMs: 600 })]],
  ] },
};
