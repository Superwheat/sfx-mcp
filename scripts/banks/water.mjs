// Water and boats. Every sound is real water, or a real boat on it, at its natural pitch.

// How far the loudest splash stands over the rest of each recording, for each moment of it that plays.
// Adding it back brings every bed to the same loudness and keeps left and right even.
const LIFT = {
  'boat-creak/below_deck_1': [-0.4], 'boat-creak/below_deck_2': [-1.5], 'boat-creak/pontoon_squeaks_1': [6.5], 'boat-creak/pontoon_squeaks_2': [1.3],
  'boiling/kettle_pan_1': [3.4], 'boiling/kettle_pan_2': [6.2], 'boiling/kitchen_boil_1': [3.5, 2.5], 'boiling/saucepan_boil_1': [4.9, 5.1],
  'cave/grotto_drips_1': [12.2], 'cave/grotto_drips_2': [12.4], 'cave/ice_cave_drips_1': [22.8], 'cave/ice_cave_drips_2': [28.8],
  'cave/quarry_drips_1': [5.6], 'cave/quarry_drips_2': [11], 'fountain/abbey_fountain_1': [7, 5.7], 'fountain/garden_fountain_1': [-0.3, -1.9],
  'fountain/small_fountain_1': [3.7, 3.7], 'fountain/splashy_fountain_1': [-2.5, -2.2], 'hot-spring/hot_bubbles_1': [9.8, 5.3],
  'hot-spring/rushing_bubbles_1': [-4.3, -5.6], 'hot-spring/sulphur_pool_1': [-0.4, -0.2], 'hull/dinghy_tow_1': [1.9], 'hull/dinghy_tow_2': [3.1],
  'hull/gondola_laps_1': [5.4], 'hull/gondola_laps_2': [9.5], 'hull/hollow_waves_1': [38.7], 'hull/hollow_waves_2': [33.9],
  'hull/pier_splash_1': [7], 'hull/pier_splash_2': [7.1], 'hull/sailing_side_1': [-0.9, -2.5], 'hull/sailing_side_2': [1.9],
  'hull/wake_1': [2.9, 4.1], 'hull/wake_2': [0.4], 'lake/bay_gurgle_1': [1.6], 'lake/bay_gurgle_2': [2.8], 'lake/gravel_shore_1': [7.5],
  'lake/gravel_shore_2': [7.5], 'lake/park_shore_1': [22.8], 'lake/park_shore_2': [23.9], 'mud/steaming_mud_1': [8.7, 8.6],
  'mud/thick_pool_1': [8.1], 'river/burbling_creek_1': [3.9, 11.7], 'river/dam_creek_1': [-4.6, -4.6], 'river/glacier_river_1': [-6, -6.3],
  'river/mountain_river_1': [-0.9, -1], 'stream/forest_trickle_1': [6.7, 6.6], 'stream/forest_trickle_2': [7], 'stream/meadow_stream_1': [-0.5],
  'stream/meadow_stream_2': [2.2], 'stream/small_stream_1': [-4.7, -3], 'underwater/bubble_stream_1': [7.7], 'underwater/bubble_stream_2': [12.3],
  'underwater/pool_bubbles_1': [9, 8.3], 'underwater/scuba_1': [0.1], 'underwater/snorkel_1': [1.9, 1.6], 'waterfall/alpine_cascade_1': [3.8, 3.8],
  'waterfall/big_fall_1': [-6.9, -7.1], 'waterfall/narrow_fall_1': [-6.1, -5.8], 'waterfall/pool_fall_1': [-5, -5.1],
  'waves-beach/foam_beach_1': [-1.5, -3.4], 'waves-beach/gentle_beach_1': [-4.4, -4.6], 'waves-beach/pebble_beach_1': [4.6],
  'waves-beach/pebble_beach_2': [4.3], 'waves-beach/shingle_1': [-2.8, -0.3], 'waves-beach/surf_1': [-2.6], 'waves-beach/surf_2': [-0.1],
  'waves-rocks/lapping_rocks_1': [2.8], 'waves-rocks/lapping_rocks_2': [6.3], 'waves-rocks/low_rocks_1': [3.1, 3.2], 'waves-rocks/sea_cave_1': [1],
  'waves-rocks/sea_cave_2': [1.7],
};
// Steady water loops for 10 s, waves for 14 s. Each bed plays 1 s longer and its end folds over the start.
const part = (id, moment, db, options) => ({
  source: `cc0/water-${id}.flac`, startMs: moment * 3500, durationMs: 11050, fadeInMs: 20, fadeOutMs: 20, highpassHz: 60,
  gainDb: +(LIFT[id][moment] + db).toFixed(1), ...options,
});
// One place from both sides: two moments of the same recording, left and right.
const wide = (id, db, options) => [[part(id, 0, db, { pan: -0.7, ...options })], [part(id, 1, db, { pan: 0.7, ...options })]];
const pair = (a, b, db, options) => [[part(a, 0, db, { pan: -0.7, ...options })], [part(b, 0, db, { pan: 0.7, ...options })]];
// Something closer, in the middle.
const close = (id, db, options) => LIFT[id].map((_, moment) => part(id, moment, db, options));
const wave = { durationMs: 15050 };
// A take of this theme, or one that was in the library before it (cc0/...).
const file = id => id.startsWith('cc0/') ? `${id}.flac` : `cc0/water-${id}.flac`;
// One take in a one-shot. A [low, high] gain or time is drawn per seed.
const take = (id, startMs, durationMs, gainDb, options) => ({ source: file(id), startMs, durationMs, gainDb, fadeOutMs: 300, ...options });
const pool = (takes, options) => takes.map(t => ({ ...t, ...options }));
// A creak somewhere along the boat.
const creak = (id, startMs, durationMs, atMs, gainDb, pan) => [{ source: file(id), startMs, durationMs, atMs, gainDb, pan, highpassHz: id.startsWith('ship') ? 280 : 200, fadeInMs: 60, fadeOutMs: 200 }];
const waves = (id, db) => [[part(id, 0, db, { ...wave, pan: -0.7 })], [part(id, 1, db, { ...wave, startMs: 5000, pan: 0.7 })]];

// Water slapping under the hull while it groans.
const lap = pool([take('hull/hollow_slap_1', 176, 560, 0), take('hull/hollow_slap_3', 186, 500, 0), take('hull/hollow_slap_2', 450, 290, 0)], { atMs: [250, 800], gainDb: [-13, -10], highpassHz: 90, fadeOutMs: 150 });

// Another body of water thrown up by the same entry.
const entry = (...takes) => takes.map(([id, startMs]) => take(id, startMs, 1500, [-7, -4], { atMs: [0, 12], pitch: [-1, 2], fadeOutMs: 900 }));

export default {
  river: { loopMs: 10000, designs: [
    // The river burbles into a hollow under the bank.
    [[part('river/burbling_creek_1', 0, 0)], ...wide('river/dam_creek_1', -10)],
    // Wide, fast water under a glacier, with an eddy gurgling at the bank.
    [...wide('river/glacier_river_1', -3), close('lake/bay_gurgle_1', 0)],
    // A mountain river between boulders: water knocks and gulps around the stones.
    [...wide('river/mountain_river_1', 0), close('stream/forest_trickle_2', -1)],
  ] },
  stream: { loopMs: 10000, designs: [
    // A brook bubbling through a meadow.
    pair('stream/meadow_stream_1', 'stream/meadow_stream_2', 0),
    // Trickles drop off a mossy ledge in the forest.
    [...wide('stream/forest_trickle_1', 0), close('stream/small_stream_1', -9)],
    // A small stream burbles over stones.
    [...wide('stream/small_stream_1', 0), close('stream/forest_trickle_2', -5)],
  ] },
  waterfall: { loopMs: 10000, designs: [
    // A bright cascade splashes down bare rock.
    [...wide('waterfall/alpine_cascade_1', 0), close('waterfall/narrow_fall_1', -5)],
    // Water falls into a forest pool.
    [...wide('waterfall/pool_fall_1', 0), close('stream/forest_trickle_1', -4)],
    // A big fall roars into the river; spray hits the rocks close by.
    [...wide('waterfall/big_fall_1', 0), close('waterfall/alpine_cascade_1', -7)],
  ] },
  'waves-beach': { loopMs: 14000, designs: [
    // Waves land on pebbles and drag them back down.
    [...pair('waves-beach/pebble_beach_1', 'waves-beach/pebble_beach_2', 0, wave), close('waves-beach/shingle_1', -8, wave)],
    // Small waves close by, with foam fizzing out between them.
    [...waves('waves-beach/foam_beach_1', 0), close('waves-beach/gentle_beach_1', -9, wave)],
    // Slow surf breaks, runs up the sand and draws back.
    [...pair('waves-beach/surf_1', 'waves-beach/surf_2', 0, wave), close('waves-beach/foam_beach_1', -9, wave)],
  ] },
  'waves-rocks': { loopMs: 14000, designs: [
    // Water slops in and out of the gaps between rocks.
    pair('waves-rocks/lapping_rocks_1', 'waves-rocks/lapping_rocks_2', 0, wave),
    // Waves rush into a sea cave and suck back out.
    pair('waves-rocks/sea_cave_1', 'waves-rocks/sea_cave_2', 0, wave),
    // Small waves gulp under low rocks and clap in the hollows.
    [...waves('waves-rocks/low_rocks_1', 0), close('hull/hollow_waves_2', -22, wave)],
  ] },
  'cave-drips': { loopMs: 10000, designs: [
    // Drops tick and plink all around a grotto.
    pair('cave/grotto_drips_1', 'cave/grotto_drips_2', 0),
    // Drops fall into a deep pool in a quarry tunnel.
    pair('cave/quarry_drips_1', 'cave/quarry_drips_2', 0),
    // Meltwater drips from the roof of an ice cave.
    [...pair('cave/ice_cave_drips_1', 'cave/ice_cave_drips_2', -22),
     // Three ringing drops nearby.
     ...[[3, 1400, -9, 0.4], [1, 4700, -9, -0.5], [2, 7900, -11, 0.1]].map(([n, atMs, gainDb, pan]) => [{ source: `cc0/water-cave/echo_drop_${n}.flac`, atMs, gainDb, pan }])],
  ] },
  underwater: { loopMs: 10000, designs: [
    // Snorkelling: surf rumbles overhead and small creatures crackle.
    [...wide('underwater/snorkel_1', 0)],
    // A chain of bubbles rises past.
    pair('underwater/bubble_stream_1', 'underwater/bubble_stream_2', 0, { lowpassHz: 7000 }),
    // Down with an air tank: a breath hisses in, bubbles roll out.
    [close('underwater/scuba_1', 0), ...wide('underwater/snorkel_1', -12)],
    // Bubbles billow in a pool.
    [...wide('underwater/pool_bubbles_1', 0), close('underwater/snorkel_1', -8)],
  ] },
  'boiling-water': { loopMs: 10000, designs: [
    // A saucepan at a full boil.
    [close('boiling/saucepan_boil_1', 0)],
    // Bubbles race up and burst in a wide pan.
    [close('boiling/kitchen_boil_1', 0)],
    // Water boils hard under a lid of steam. The lowpass takes out a whine at 9 kHz.
    pair('boiling/kettle_pan_2', 'boiling/kettle_pan_1', 0, { lowpassHz: 7000, pan: 0 }),
  ] },
  'mud-bubble': { loopMs: 9500, designs: [
    // Hot mud plops, with steam behind it.
    [close('mud/steaming_mud_1', 0, { durationMs: 10550 })],
    // Thick mud: slow, heavy bubbles swell and burst.
    [close('mud/thick_pool_1', 0, { durationMs: 10550 })],
    // A sulphur pot seethes while big bubbles plop through the mud.
    [close('hot-spring/sulphur_pool_1', 0, { durationMs: 10550 }), [part('mud/steaming_mud_1', 1, -5, { durationMs: 10550 })]],
  ] },
  fountain: { loopMs: 10000, designs: [
    // A small fountain: thin jets patter into the pool.
    [...wide('fountain/small_fountain_1', 0)],
    // Jets drop back into a stone basin in a courtyard.
    [...wide('fountain/abbey_fountain_1', 0)],
    // Water splashes down from bowl to bowl, close by.
    [...wide('fountain/splashy_fountain_1', 0), close('fountain/garden_fountain_1', -4)],
    // A garden fountain trickles from tier to tier.
    [...wide('fountain/garden_fountain_1', 0)],
  ] },
  'lake-shore': { loopMs: 10000, designs: [
    // Little waves gurgle and slap in a bay.
    pair('lake/bay_gurgle_1', 'lake/bay_gurgle_2', 0),
    // Small regular waves fall on gravel.
    pair('lake/gravel_shore_1', 'lake/gravel_shore_2', 0),
    // Still water slops among stones.
    [...pair('lake/park_shore_1', 'lake/park_shore_2', -20), close('lake/gravel_shore_2', -9)],
  ] },
  'boat-sailing': { loopMs: 10000, designs: [
    // Under sail: water rushes and tumbles along the side.
    pair('hull/sailing_side_1', 'hull/sailing_side_2', 0),
    // The wake curls and gurgles off the stern.
    pair('hull/wake_1', 'hull/wake_2', 0),
    // A dinghy tows behind and slaps over the wake.
    pair('hull/dinghy_tow_1', 'hull/dinghy_tow_2', 0),
  ] },
  'hot-spring': { loopMs: 10000, designs: [
    // A sulphur pool boils and spits.
    [...wide('hot-spring/sulphur_pool_1', 0)],
    // Bubbles rush up through a warm pool.
    [...wide('hot-spring/rushing_bubbles_1', 0)],
    // Hot water bubbles hard in a small pool.
    [...wide('hot-spring/hot_bubbles_1', 0), close('mud/steaming_mud_1', -8)],
  ] },
  'boat-creak': { loopMs: 14000, designs: [
    // Below deck: the timbers creak and groan while water sloshes along the hull.
    [...pair('boat-creak/below_deck_1', 'boat-creak/below_deck_2', -4, wave),
     creak('ship-groan/deep_creak_3', 0, 2150, 1200, 2, -0.4), creak('ship-groan/deep_creak_8', 0, 800, 5600, -1, 0.1), creak('ship-groan/deep_creak_2', 0, 1700, 9300, 1, 0.45)],
    // The boat rubs against its fenders at the quay.
    [...pair('boat-creak/pontoon_squeaks_1', 'boat-creak/pontoon_squeaks_2', 0, wave)],
    // Mooring lines creak and slacken while water laps at the side.
    [...pair('hull/gondola_laps_1', 'hull/gondola_laps_2', -2, wave),
     ...[['01', 960, 400, 0, -0.3], ['07', 1210, 2700, -1, 0.35], ['03', 910, 5300, -3, -0.1], ['06', 910, 7500, 0, 0.45], ['02', 660, 9700, -4, -0.45], ['05', 650, 11900, -2, 0.1]]
       .map(([n, durationMs, atMs, gainDb, pan]) => creak(`cc0/steps2-rope/mooring_rope_strain_${n}`, 0, durationMs, atMs, gainDb, pan))],
  ] },
  'boat-hull-water': { loopMs: 10000, designs: [
    // Water slaps and sucks at the sides of moored gondolas.
    pair('hull/gondola_laps_1', 'hull/gondola_laps_2', 0),
    // Small waves clap and gurgle in the hollow under the bow.
    [...pair('hull/hollow_waves_1', 'hull/hollow_waves_2', -30), close('hull/gondola_laps_1', -8)],
    // Waves slosh and gulp round the posts of a pier.
    pair('hull/pier_splash_1', 'hull/pier_splash_2', 0),
  ] },

  'dive-in': { designs: [
    // A jump into a lake: the slap, the hole closing over, spray falling back.
    [[take('cc0/steps2-water/jump_into_lake_01', 10, 2900, 0, { pitch: [-1, 1], fadeOutMs: 900 })],
     entry(['cc0/steps2-water/jump_into_water_01', 255], ['dive/cannonball_2', 142], ['dive/dock_jump_1', 252])],
    // Someone drops in feet first and goes deep.
    [pool([take('cc0/steps2-water/jump_into_water_01', 255, 1740, 0), take('cc0/steps2-water/jump_into_water_03', 118, 1880, 0)], { pitch: [-1, 1], fadeOutMs: 900 }),
     entry(['dive/cannonball_2', 142], ['dive/cannonball_3', 92], ['dive/springboard_1', 62])],
    // A cannonball: a hard slap and a big heavy splash.
    [pool([take('cc0/steps2-water/cannonball_pool_01', 90, 2450, 0), take('dive/cannonball_3', 92, 2530, 0)], { pitch: [-2, 0], fadeOutMs: 900 }),
     entry(['cc0/steps2-water/jump_into_water_02', 130], ['cc0/steps2-water/jump_into_lake_01', 10], ['cc0/steps2-water/jump_into_water_03', 118])],
    // A dive from the board: a sharp entry, then a rush of bubbles.
    [[take('dive/springboard_1', 62, 2950, 0, { pitch: [0, 1.5], fadeOutMs: 1100 })],
     entry(['cc0/steps2-water/jump_into_water_03', 118], ['cc0/steps2-water/cannonball_pool_01', 90], ['cc0/steps2-water/jump_into_water_01', 255])],
    // Off a dock.
    [[take('dive/dock_jump_1', 252, 2400, 0, { pitch: [-1, 1], fadeOutMs: 900 })],
     entry(['dive/cannonball_2', 142], ['cc0/steps2-water/jump_into_water_02', 130], ['cc0/steps2-water/jump_into_lake_01', 10])],
  ] },
  'bucket-splash': { designs: [
    // A bucket of water hits a hard floor, spreads and runs off.
    [[take('bucket/bucket_floor_4', 215, 3400, 0, { fadeOutMs: 900 })]],
    // Thrown out in one go; the last of it drips from the rim.
    [[take('bucket/bucket_floor_2', 395, 3200, 0, { fadeOutMs: 900 })]],
    // Tipped out fast on tiles.
    [pool([take('bucket/bucket_floor_1', 190, 2900, 0), take('bucket/bucket_floor_5', 215, 3300, 0), take('bucket/bucket_floor_3', 262, 2800, 0)], { fadeOutMs: 800 })],
  ] },
  'water-pour': { designs: [
    // Water poured into a tumbler.
    [pool([take('pour/tumbler_pour_1', 215, 2250, 0), take('pour/tumbler_pour_2', 365, 2400, 0), take('pour/tumbler_pour_5', 344, 2600, 0),
      take('pour/tumbler_pour_7', 636, 1500, 0), take('pour/tumbler_pour_4', 115, 3000, 0)], { fadeOutMs: 400 }),
     pool([take('pour/short_pour_1', 200, 850, -9), take('pour/short_pour_4', 190, 900, -9), take('pour/short_pour_5', 156, 900, -9)])],
    // A full stream into a glass bowl, ending in drips.
    [pool([take('pour/bowl_pour_3', 168, 2600, 0), take('pour/bowl_pour_2', 100, 3200, 0), take('pour/bowl_pour_1', 120, 3380, 0)]),
     pool([take('pour/short_pour_2', 395, 800, -10), take('pour/short_pour_3', 393, 800, -10)])],
    // A thin stream into a wine glass, close by.
    [pool([take('pour/glass_pour_1', 555, 3300, 0), take('pour/glass_pour_2', 416, 3200, 0)], { fadeOutMs: 400 }),
     pool([take('pour/short_pour_2', 395, 800, -10), take('pour/short_pour_6', 300, 1000, -10)])],
    // The end of a pour from a bottle, held high.
    [[take('pour/bottle_stream_end_1', 0, 2840, 0)], pool([take('pour/tumbler_pour_9', 336, 2000, -8), take('pour/tumbler_pour_12', 80, 2200, -8, { fadeOutMs: 900 })])],
  ] },
  'bottle-pour': { designs: [
    // A full bottle: three glugs, then it runs, and the glass is full.
    [[take('bottle/whiskey_pour_1', 88, 4100, 0)], [take('pour/short_pour_4', 190, 900, -15, { atMs: 1070 })]],
    // A bottle turned upside down empties in gulps.
    [pool([take('bottle/glugs_1', 52, 2400, 0), take('bottle/glugs_4', 40, 1850, 0), take('bottle/glugs_3', 79, 1450, 0)]),
     pool([take('pour/tumbler_pour_4', 115, 2300, -15), take('pour/tumbler_pour_5', 344, 2300, -15)], { fadeOutMs: 700 })],
    // Wine glugs into a glass and the last drops fall.
    [pool([take('bottle/wine_pour_end_1', 490, 2410, 0), take('bottle/wine_pour_end_2', 2, 3200, 0), take('bottle/wine_pour_end_3', 299, 2550, 0)])],
    // A new bottle, glug after glug, quicker and quicker.
    [[take('bottle/glug_pour_1', 32, 2550, 0, { fadeOutMs: 400 })]],
  ] },
  'water-fill': { designs: [
    // A bucket under the tap, nearly full; the tap closes and drips.
    [[take('fill/bucket_tap_1', 1005, 3670, 0, { fadeOutMs: 20 })], [take('fill/bucket_tap_1', 4655, 1450, -3, { atMs: 3650, fadeInMs: 20, fadeOutMs: 500 })]],
    // A glass fills up: the note climbs to the brim.
    [[take('fill/glass_tap_1', 0, 4300, 0, { fadeOutMs: 250, highpassHz: 80 })]],
    // A porcelain cup fills to the top, then the last drops.
    [[take('fill/porcelain_cup_1', 1360, 5300, 0, { lowpassHz: 14000 })]],
    // Water drums into an empty watering can.
    [[take('fill/watering_can_1', 40, 3600, 0, { fadeOutMs: 900 })]],
  ] },
  'water-drain': { designs: [
    // The last of a bath sucks and gurgles down the plughole.
    [[take('drain/bath_gurgle_1', 119, 4900, 0, { fadeOutMs: 500 })]],
    // The last mouthful of a sink: one choking glug.
    [[take('drain/sink_glug_1', 173, 770, 0, { fadeOutMs: 120 })], [take('drain/basin_drain_1', 86, 1700, -9, { fadeOutMs: 500 })]],
    // Water swirls out and the drain gulps air.
    [[take('drain/bath_drain_end_1', 312, 3600, 0, { fadeOutMs: 700 })]],
  ] },
  'swim-stroke': { designs: [
    // An arm goes in, pulls through and lifts out.
    [[take('swim/paddle_stroke_1', 36, 1560, 0)], pool([take('swim/swim_stroke_2', 54, 700, -8), take('swim/swim_stroke_1', 10, 1200, -8)])],
    // A strong stroke: the arm digs in and throws water behind it.
    [[take('swim/paddle_heavy_1', 26, 1450, 0)], pool([take('swim/swim_stroke_1', 10, 1200, -5), take('swim/swim_stroke_2', 54, 700, -5)])],
    // A long slow pull through a lake.
    [[take('swim/paddle_stroke_2', 94, 2250, 0)], [take('cc0/steps2-water/jump_into_lake_02', 6, 1450, -6, { fadeOutMs: 300 })]],
    // A stroke in a pool, with kicking behind it.
    [pool([take('swim/pool_strokes_1', 72, 1200, 0), take('swim/pool_strokes_2', 162, 1300, 0), take('swim/pool_strokes_1', 2078, 1300, 0), take('swim/pool_strokes_2', 1828, 1300, 0)], { fadeOutMs: 500 }),
     pool([take('swim/swim_stroke_1', 10, 1200, 0), take('swim/swim_stroke_2', 54, 700, 0)])],
  ] },
  'surface-from-water': { designs: [
    // Someone stands up: the water breaks, streams off and drips.
    [[take('surface/bath_rise_1', 290, 4300, 0, { fadeOutMs: 500 })]],
    // A quick rise out of the water.
    [[take('surface/rise_1', 110, 1980, 0)]],
    // A head and shoulders come up fast.
    [pool([take('surface/dunk_2', 12, 940, 0), take('surface/dunk_5', 0, 900, 0), take('surface/dunk_1', 48, 780, 0)]), pool([take('surface/dunk_4', 24, 960, 0), take('surface/dunk_3', 14, 870, 0)])],
  ] },
  'ice-cubes': { designs: [
    // Two cubes drop into a glass, one after the other.
    [pool([take('ice/cube_drop_1', 80, 730, 0), take('ice/cube_drop_4', 23, 770, 0)]),
     pool([take('ice/cube_drop_3', 13, 750, -3), take('ice/cube_drop_5', 27, 500, -3), take('ice/cube_drop_2', 26, 600, -3)], { atMs: [230, 330] })],
    // Ice clinks round in a drink as the glass is swirled.
    [[take('ice/ice_jangle_1', 480, 1900, 0, { fadeOutMs: 150 })]],
    // A single cube clinks into an empty glass.
    [[take('ice/single_cube_1', 222, 970, 0)], pool([take('ice/cube_drop_5', 27, 500, -8), take('ice/cube_drop_3', 95, 600, -8)])],
    // Cubes rattle in a shaken glass.
    [pool([take('ice/cube_shake_1', 43, 1040, 0), take('ice/cube_shake_2', 53, 1040, 0)])],
  ] },
  'boat-row': { designs: [
    // The oar dips, pulls a long swirl of water and lifts out dripping; the rowlock creaks.
    [pool([take('row/oar_stroke_1', 20, 1540, 0), take('row/oar_stroke_4', 97, 1850, 0), take('row/oar_stroke_7', 0, 2300, 0)], { fadeOutMs: 500, highpassHz: 80 }),
     pool([take('row/rowlock_creak_1', 50, 450, 0), take('row/rowlock_creak_2', 33, 400, 0), take('row/rowlock_creak_3', 77, 700, 0)], { gainDb: [-19, -16], atMs: [250, 420], highpassHz: 150, fadeOutMs: 120 })],
    // An old rowing boat: the rowlock groans on the pull, water runs along the side.
    [pool([take('row/rowboat_stroke_1', 100, 1950, -5), take('row/rowboat_stroke_3', 125, 1600, -5), take('row/rowboat_stroke_5', 60, 1370, -5), take('row/rowboat_stroke_6', 80, 1570, -5)], { fadeOutMs: 500, highpassHz: 80 }),
     pool([take('row/oar_stroke_6', 110, 2100, 0), take('row/oar_stroke_2', 0, 2900, 0)], { fadeOutMs: 500, highpassHz: 80 })],
    // The knock of the oar in its rowlock, then the stroke.
    [pool([take('row/oar_stroke_3', 24, 2800, 0), take('row/oar_stroke_8', 28, 2750, 0), take('row/oar_stroke_5', 45, 2500, 0)], { fadeOutMs: 500, highpassHz: 80 })],
  ] },
  'sail-flap': { designs: [
    // One sharp flap of canvas, and the cloth behind it.
    [pool([take('sail/sail_flap_6', 40, 600, 0), take('sail/sail_flap_7', 38, 570, 0), take('sail/sail_flap_5', 24, 640, 0), take('sail/sail_flap_8', 30, 660, 0), take('sail/sail_flap_4', 93, 640, 0)], { fadeOutMs: 120 }),
     pool([take('sail/sail_deploy_2', 380, 600, -8), take('sail/sail_deploy_3', 215, 700, -8)], { fadeInMs: 4 })],
    // The sail fills and snaps tight.
    [[take('sail/sail_deploy_2', 200, 790, 0, { fadeInMs: 6 })], pool([take('sail/sail_flap_1', 139, 480, -4), take('sail/sail_flap_7', 95, 480, -4)], { atMs: 238, fadeOutMs: 150 })],
    // Loose canvas flutters: three quick flaps.
    [pool([take('sail/sail_flap_5', 80, 560, 0), take('sail/sail_flap_7', 92, 500, 0)], { fadeOutMs: 200 }),
     pool([take('sail/sail_flap_8', 104, 560, -2), take('sail/sail_flap_1', 139, 480, -2)], { atMs: [170, 210], fadeOutMs: 200 }),
     pool([take('sail/sail_flap_6', 100, 520, 0), take('sail/sail_flap_4', 165, 560, 0)], { atMs: [350, 420], fadeOutMs: 200 })],
  ] },
  'ship-groan': { designs: [
    // Deep timbers creak slowly as the ship leans.
    [pool([take('ship-groan/deep_creak_1', 78, 1500, 0), take('ship-groan/deep_creak_2', 27, 1650, 0), take('ship-groan/deep_creak_9', 0, 1480, 0)], { highpassHz: 120 }), lap],
    // It rubs along its fenders: a stuttering groan.
    [pool([take('ship-groan/pontoon_squeak_1', 230, 1460, 0), take('ship-groan/pontoon_squeak_4', 400, 1330, 0), take('ship-groan/pontoon_squeak_6', 180, 1400, 0)], { highpassHz: 60 }), lap],
    // A long groan runs through the beams.
    [pool([take('ship-groan/deep_creak_6', 70, 2020, 0), take('ship-groan/deep_creak_4', 100, 2040, 0), take('ship-groan/deep_creak_5', 70, 2520, 0), take('ship-groan/deep_creak_7', 50, 2540, 0)], { highpassHz: 120, fadeOutMs: 400 }), lap],
    // One short, rough creak of the fender.
    [pool([take('ship-groan/pontoon_squeak_3', 90, 1040, 0), take('ship-groan/pontoon_squeak_5', 120, 870, 0), take('ship-groan/pontoon_squeak_2', 95, 600, 0)], { highpassHz: 60 }), lap],
  ] },
  'boat-hull-knock': { designs: [
    // The boat bumps the dock: a hollow thud, and the water under it claps.
    [[take('hull/hull_bump_1', 14, 260, 0, { fadeOutMs: 120 })], pool([take('hull/hull_knock_1', 13, 90, -5), take('hull/hull_knock_2', 11, 90, -5)], { fadeOutMs: 60 }),
     [take('hull/hollow_slap_1', 176, 560, -9, { atMs: 60 })]],
    // Wood on wood: a hard knock that rings through the hull.
    [[take('hull/dock_knock_1', 11, 240, 0, { fadeOutMs: 120 })], pool([take('hull/hull_bump_2', 14, 190, -6), take('hull/hull_bump_3', 14, 200, -6)], { fadeOutMs: 100 }),
     [take('hull/hollow_slap_3', 186, 500, -12, { atMs: 90 })]],
    // An oar or a gunwale taps the side.
    [pool([take('hull/hull_knock_3', 6, 140, 0), take('hull/hull_knock_4', 8, 230, 0)], { fadeOutMs: 70 }), [take('hull/hull_bump_1', 14, 260, -4, { fadeOutMs: 120 })],
     [take('hull/hollow_slap_2', 450, 290, -11, { atMs: 120, fadeOutMs: 100 })]],
  ] },
  'anchor-chain': { designs: [
    // A heavy length of chain crashes down on deck, link over link.
    [pool([take('anchor/heavy_drop_3', 33, 1390, 0), take('anchor/heavy_drop_1', 34, 1500, 0), take('anchor/heavy_drop_4', 27, 1300, 0), take('anchor/heavy_drop_9', 23, 1100, 0)]),
     pool([take('anchor/heavy_drop_5', 22, 1100, -9), take('anchor/heavy_drop_6', 9, 950, -9)], { atMs: [90, 180], highpassHz: 300 })],
    // Loose chain drags and rattles over the edge.
    [pool([take('anchor/heavy_rattle_1', 85, 1700, 0), take('anchor/heavy_rattle_3', 40, 1750, 0)]),
     pool([take('anchor/iron_chain_1', 0, 1400, -8), take('anchor/iron_chain_3', 0, 1400, -8)], { atMs: [40, 160], highpassHz: 350, fadeInMs: 10, fadeOutMs: 500 })],
    // It drops in a heap.
    [pool([take('anchor/heavy_drop_2', 20, 1640, 0), take('anchor/heavy_drop_7', 58, 1150, 0), take('anchor/heavy_drop_8', 21, 1100, 0), take('anchor/heavy_drop_6', 9, 980, 0)]),
     pool([take('anchor/heavy_rattle_2', 40, 1100, -9), take('anchor/iron_chain_2', 0, 1100, -9)], { atMs: [80, 200], highpassHz: 350, fadeInMs: 10, fadeOutMs: 500 })],
  ] },
  'bubbles-burst': { designs: [
    // A gulp of air comes up and bursts at the surface.
    [pool([take('bubbles/air_burst_1', 46, 1500, 0), take('bubbles/air_burst_5', 43, 1900, 0), take('bubbles/air_burst_3', 71, 1100, 0)], { highpassHz: 90 }),
     pool([take('bubbles/air_burst_4', 25, 850, -5), take('bubbles/air_burst_2', 230, 900, -5)], { highpassHz: 90 })],
    // A long stream of bubbles gurgles out.
    [pool([take('bubbles/air_gurgle_2', 40, 2950, 0), take('bubbles/air_gurgle_1', 81, 2100, 0), take('bubbles/air_gurgle_3', 1435, 1400, 0)], { highpassHz: 90 }),
     [take('underwater/scuba_1', 700, 2600, -14, { highpassHz: 90 })]],
    // One big bubble rolls up and breaks.
    [pool([take('bubbles/air_rise_1', 175, 1500, 0), take('bubbles/air_rise_3', 118, 1700, 0), take('bubbles/air_rise_4', 340, 1400, 0), take('bubbles/air_rise_2', 170, 1300, 0)], { highpassHz: 90 }),
     pool([take('bubbles/air_burst_4', 25, 850, -10), take('bubbles/air_burst_1', 46, 1400, -8)], { highpassHz: 200, atMs: [150, 300] })],
  ] },
};
