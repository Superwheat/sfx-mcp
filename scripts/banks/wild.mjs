// Birds, insects, frogs, leaves and the places they live in.
// Calls: every design is one real animal recorded on its own. Its single calls are put together again
// in a new order and spacing, at most half a semitone off, so no two seeds are the same call.
// Places: 10 s loops of real field recordings, two different moments left and right.

// How far the loudest bird stands over the rest of each recording (dB, less 15).
// Adding it back brings every bed to the same loudness and keeps left and right even.
// LIFT
const LIFT = {
  'cicada/cicadas_swelling': [1.9, 2.7],
  'cicada/mediterranean_cicadas': [0, 0],
  'cicada/provence_cicadas': [1.2, 0.5],
  'dawn/garden_dawn': [6.6, 6],
  'dawn/scottish_dawn': [4.1, 6.9],
  'dawn/woodland_pigeons_wren': [1.7, 1.3],
  'farm/farm_chicks': [9.7, 10.3],
  'farm/sheep_pasture': [16.1, 9.3],
  'farm/village_morning': [7.9, 0.7],
  'forest/forest_breeze_birds': [-0.7, 3.3],
  'forest/quiet_woods': [5, 5.4],
  'forest/spring_forest_birds': [3.7, 4.9],
  'frogs/jungle_frogs_night': [8.1, 8.1],
  'frogs/pond_toads': [2.2, 1.9],
  'frogs/swamp_frogs_croaking': [0.6, 2.7],
  'frogs/tasmanian_frogs': [4.3, 6.4],
  'frogs/toads_frogs_night': [4, 2],
  'frogs/wetland_callers': [2.5, 2.5],
  'jungle/amazon_insects': [3.7, 2.5],
  'jungle/thai_jungle_day': [5.8, 5.5],
  'jungle/tropical_garden': [1.2, 8.3],
  'meadow/meadow': [7.6, 4.1],
  'meadow/pond_meadow': [2.9, 4.6],
  'meadow/skylark_song': [5.9, 5.5],
  'night/backyard_crickets': [-0.5, -1.1],
  'night/field_crickets_near': [0.5, -0.4],
  'night/field_crickets_thick': [0.3, -0.3],
  'night/forest_evening': [-1.1, -0.9],
  'night/forest_night_katydids': [-0.3, 0.5],
  'night/katydid_pulses': [1.4, 4.8],
  'sea/baltic_beach_gulls': [3.3, 3.5],
  'sea/gull_colony': [6.2, 8.7],
  'sea/gulls_on_water': [7.1, 2.2],
};
// END LIFT

const src = id => `cc0/wild-${id}.flac`;
const nn = n => String(n).padStart(2, '0');
const near = [-0.5, 0.5];
// Any of these takes: call('crow/raven_croak', [1, 4, 7], { atMs: 900 })
const call = (id, takes, options) => takes.map(n => ({ source: src(`${id}_${nn(n)}`), startMs: 0, pitch: near, fadeOutMs: 30, ...options }));
// Part of a take: [take, from, how long]. A call is cut at its own pauses and put together from different takes.
const part = (id, parts, options) => parts.map(([n, startMs, durationMs]) => ({
  source: src(`${id}_${nn(n)}`), startMs, ...(durationMs && { durationMs }), pitch: [-0.3, 0.3], fadeOutMs: 12, ...options,
}));
const cut = (id, startMs, options) => [{ source: src(id), startMs, fadeOutMs: 60, ...options }];

const bed = (id, n, db, options) => ({
  source: src(`bed-${id}_${nn(n)}`), startMs: 0, durationMs: 11050, fadeInMs: 20, fadeOutMs: 20, highpassHz: 120,
  gainDb: +(LIFT[id][n - 1] + db).toFixed(1), ...options,
});
// One place from both sides: two moments of the same recording, left and right.
const wide = (id, db = 0, options) => [[bed(id, 1, db, { pan: -0.7, ...options })], [bed(id, 2, db, { pan: 0.7, ...options })]];
// Something further off, in the middle. Either moment of the recording will do.
const mid = (id, db, options) => [bed(id, 1, db, options), bed(id, 2, db, options)];
// One call far away: thin, and never louder than the place around it.
const far = (id, takes, atMs, gainDb, pan) => call(id, takes, { atMs, gainDb, pan, highpassHz: 350, lowpassHz: 3500, fadeOutMs: 400 });
// The woody weight under a crack: a boot on a rotten log, starting right at its knock.
const log = (n, startMs, gainDb) => [{ source: `cc0/steps2-twigs/rotten_log_step_${nn(n)}.flac`, startMs, durationMs: 260, gainDb, pitch: [-1, 1], fadeOutMs: 120, highpassHz: 70 }];
// Waves from the beach recordings, both sides.
const waves = (id, gainDb) => [[0, -0.7], [4000, 0.7]].map(([startMs, pan]) => [{ source: `cc0/${id}.flac`, startMs, durationMs: 11050, fadeInMs: 20, fadeOutMs: 20, highpassHz: 60, gainDb, pan }]);

export default {
  // ---- calls ----
  'crow-caw': { designs: [
    // A hooded crow close by, two or three hoarse caws.
    [call('crow/hooded_crow_caw', [1, 5, 8, 12, 15]), call('crow/hooded_crow_caw', [2, 6, 9, 13, 16], { atMs: [650, 725], gainDb: [-2, 0] })],
    // A raven, deep and rattling.
    [call('crow/raven_croak', [2, 14, 15, 1], { fadeOutMs: 200 }), call('crow/raven_croak', [6, 5, 13, 7], { atMs: [690, 860], gainDb: [-3, -1], fadeOutMs: 200 })],
    // A crow on the roof: quick harsh caws.
    [call('crow/crow_caw_near', [3, 4]), call('crow/crow_caw_near', [5, 8], { atMs: [760, 830], gainDb: -1 }), call('crow/crow_caw_near', [1, 2, 6], { atMs: [1560, 1660], gainDb: -3, fadeOutMs: 200 })],
    // Ravens calling across a valley.
    [call('crow/raven_caw_series', [1, 3, 2], { highpassHz: 250, fadeOutMs: 200 })],
  ] },
  'seagull-cry': { designs: [
    // A herring gull throws its head back: one long cry, then quick ones.
    [call('gull/herring_gull_call', [1, 14]), ...[[2, 6, 10], [3, 7, 11], [4, 8], [5, 9]].map((t, i) => call('gull/herring_gull_call', t, { atMs: [512 + 308 * i, 520 + 308 * i], gainDb: -i, fadeOutMs: i === 3 ? 60 : 15 }))],
    // Big glaucous gull, slow falling cries.
    [call('gull/glaucous_gull_cry', [3, 6, 8], { highpassHz: 300 }), call('gull/glaucous_gull_cry', [4, 7, 9], { atMs: [850, 930], gainDb: -1, highpassHz: 300, fadeOutMs: 250 })],
    // One short yelp, then a second.
    [cut('gull/gull_yelp_01', 0, { pitch: near }), call('gull/herring_gull_call', [15, 13], { atMs: [380, 480], gainDb: -4 })],
  ] },
  'eagle-cry': { designs: [
    // The long falling scream of a red-tailed hawk, as eagles sound in films.
    [call('eagle/hawk_scream', [2, 3], { highpassHz: 700, fadeOutMs: 120 })],
    // A shorter, sharper cry.
    [call('eagle/hawk_cry_short', [1, 2, 3], { highpassHz: 700, fadeOutMs: 150 })],
    // Two cries, the second one from further off.
    [call('eagle/hawk_cry_short', [3, 1], { highpassHz: 700, fadeOutMs: 150 }), call('eagle/hawk_scream', [1], { startMs: 120, atMs: [900, 1050], gainDb: [-7, -5], highpassHz: 900, fadeInMs: 10, fadeOutMs: 150 })],
    // A real eagle: a string of thin, quick chirps.
    [call('eagle/eagle_chirps', [3], { highpassHz: 1500 }), call('eagle/eagle_chirps', [2, 1], { atMs: [535, 550], highpassHz: 1500, fadeOutMs: 250 })],
  ] },
  'owl-hoot': { designs: [
    // A tawny owl: one long hoot, a pause, then the wavering one.
    [part('owl/tawny_owl_hoot', [[2, 0, 1480]], { highpassHz: 250, lowpassHz: 5000, fadeOutMs: 250 }), part('owl/tawny_owl_hoot', [[3, 0]], { atMs: [1350, 1700], highpassHz: 250, lowpassHz: 5000, fadeInMs: 20, fadeOutMs: 250 })],
    // An eagle owl, two deep hoots.
    [call('owl/eagle_owl_hoot', [3, 1, 4], { highpassHz: 150, lowpassHz: 3000, fadeOutMs: 250 }), call('owl/eagle_owl_hoot', [5, 2, 6], { atMs: [1350, 1650], gainDb: [-4, -2], highpassHz: 150, lowpassHz: 3000, fadeInMs: 40, fadeOutMs: 250 })],
    // A barred owl: "who cooks for you, who cooks for you all".
    [part('owl/barred_owl_phrase', [[3, 0, 1430], [2, 0, 1450], [4, 0, 1440], [1, 0, 1470]], { highpassHz: 220, lowpassHz: 2600, fadeOutMs: 40 }), part('owl/barred_owl_phrase', [[4, 1430], [3, 1420], [1, 1460], [2, 1440]], { atMs: [1395, 1430], highpassHz: 220, lowpassHz: 2600, fadeInMs: 30, fadeOutMs: 250 })],
    // A slow hoot that sinks at the end.
    [call('owl/owl_hoot_slow', [1, 2], { highpassHz: 250, lowpassHz: 5000, fadeOutMs: 250 })],
  ] },
  'rooster-crow': { designs: [
    // A farm cock close by: the call of one crow, the last long note of another.
    [part('rooster/rooster_crow_a', [[1, 0, 1000]]), part('rooster/rooster_crow_b', [[1, 1015]], { atMs: [970, 1020], fadeOutMs: 100 })],
    // A big old cock with a hoarse end.
    [part('rooster/rooster_crow_c', [[1, 12, 318]]), part('rooster/rooster_crow_c', [[1, 328]], { atMs: [290, 350], fadeOutMs: 150 })],
    // Across a farmyard, the walls answer.
    [part('rooster/rooster_crow_yard', [[1, 0, 282], [2, 0, 290]]), part('rooster/rooster_crow_yard', [[2, 292], [1, 286]], { atMs: [265, 305], fadeOutMs: 250 })],
    // A village cock, drawn out and falling.
    [part('rooster/rooster_crow_village', [[5, 5, 325], [1, 5, 320], [4, 8, 345], [3, 8, 330]]), part('rooster/rooster_crow_village', [[3, 358], [5, 336], [1, 332], [4, 370]], { atMs: [300, 350], fadeOutMs: 300 })],
    // The farm cock again, a shorter call and a longer end.
    [part('rooster/rooster_crow_b', [[1, 12, 1005]]), part('rooster/rooster_crow_a', [[1, 1002]], { atMs: [980, 1030], fadeOutMs: 100 })],
  ] },
  'duck-quack': { designs: [
    // A loud mallard, quacks falling away.
    [call('duck/duck_quack_loud', [1], { fadeOutMs: 15 }), ...[[2], [3], [4, 5], [6]].map((t, i) => call('duck/duck_quack_loud', t, { atMs: [[326, 334], [658, 666], [948, 956], [1212, 1222]][i], gainDb: [-2, -3, -4, -6][i], fadeOutMs: i === 3 ? 150 : 15 }))],
    // Right next to you, two flat quacks.
    [call('duck/duck_quack_close', [1, 7, 3], { fadeOutMs: 100 }), call('duck/duck_quack_close', [2, 4, 6], { atMs: [500, 580], gainDb: -2, fadeOutMs: 150 })],
    // Farm ducks chattering over each other.
    [call('duck/duck_chatter', [1, 3, 2], { highpassHz: 150, fadeOutMs: 100 })],
    // The laughing call: a long row of quacks.
    [call('duck/duck_laugh', [1, 2], { highpassHz: 250, fadeOutMs: 200 })],
  ] },
  'goose-honk': { designs: [
    // A Canada goose, clear breaking honks.
    [call('goose/canada_goose_honk', [4, 2, 3], { highpassHz: 350, durationMs: 700, fadeOutMs: 60 }), call('goose/canada_goose_honk', [5], { atMs: [640, 700], gainDb: -1, highpassHz: 350, fadeOutMs: 300 })],
    // Farm geese, one honk after the other.
    [call('goose/geese_honk', [2, 3, 5], { fadeOutMs: 15 }), call('goose/geese_honk', [4], { atMs: [255, 265], gainDb: -1, fadeOutMs: 15 }), call('goose/geese_honk', [6, 9, 1], { atMs: [505, 515], gainDb: -2, fadeOutMs: 100 })],
    // A startled goose, one long blaring honk.
    [call('goose/goose_alarm', [1], { durationMs: [620, 900], fadeOutMs: 220 })],
    // One hard honk with a rasp behind it.
    [call('goose/goose_honk', [1]), call('goose/goose_honk', [2], { atMs: [262, 280] })],
  ] },
  'pigeon-coo': { designs: [
    // A wood pigeon close up: five round coos.
    [part('pigeon/wood_pigeon_coo', [[1, 0, 1790], [2, 0, 1835], [3, 0, 1900]], { highpassHz: 120, lowpassHz: 5000, fadeOutMs: 40 }), part('pigeon/wood_pigeon_coo', [[2, 1835], [1, 1790]], { atMs: [1735, 1800], highpassHz: 120, lowpassHz: 5000, fadeInMs: 25, fadeOutMs: 60 })],
    // A ring-necked dove.
    [part('pigeon/dove_coo', [[3, 0, 885], [6, 0, 885], [4, 0, 885]], { highpassHz: 150, fadeOutMs: 20 }), part('pigeon/dove_coo', [[7, 885], [3, 885], [6, 885]], { atMs: [860, 920], highpassHz: 150, fadeOutMs: 60 })],
    // A wood pigeon in the garden trees.
    [part('pigeon/wood_pigeon_garden', [[1, 0, 1545]], { highpassHz: 180, lowpassHz: 4000, fadeOutMs: 60 }), part('pigeon/wood_pigeon_garden', [[1, 1530]], { atMs: [1440, 1500], highpassHz: 180, lowpassHz: 4000, fadeInMs: 40, fadeOutMs: 200 })],
  ] },
  songbird: { designs: [
    // Blackbird: a slow fluted phrase and a twitter at its end.
    [part('songbird/blackbird_song', [[1, 40], [6, 24], [5, 30]], { highpassHz: 500, fadeOutMs: 80 }), part('songbird/blackbird_song', [[2, 935, 900], [4, 0]], { atMs: [2150, 2350], gainDb: -2, highpassHz: 500, fadeOutMs: 80 })],
    // Robin: thin silver notes.
    [part('songbird/robin_song', [[5, 0], [1, 6], [3, 52], [6, 238]], { highpassHz: 1200, fadeOutMs: 100 }), part('songbird/robin_song', [[2, 36, 1500], [1, 0, 1500], [4, 165], [5, 0]], { atMs: [1950, 2150], gainDb: -2, highpassHz: 1200, fadeOutMs: 100 })],
    // Wren: loud, fast, with a trill.
    [part('songbird/wren_song', [[4, 92], [1, 22], [3, 14]], { highpassHz: 1200, durationMs: [2600, 3400], fadeOutMs: 100 })],
    // Blackcap: a rich quick warble.
    [call('songbird/blackcap_song', [1, 2], { startMs: 1430, highpassHz: 1200, fadeOutMs: 100 })],
  ] },
  woodpecker: { designs: [
    // A big woodpecker drums on a hollow trunk, the wood rings on.
    [part('woodpecker/pileated_drum_roll', [[4, 4, 540], [1, 0, 541], [2, 2, 541], [3, 1, 541]], { pitch: 0, highpassHz: 120, fadeOutMs: 6 }), part('woodpecker/pileated_drum_roll', [[1, 541], [2, 543], [3, 542], [4, 545]], { pitch: 0, atMs: 538, highpassHz: 120, fadeInMs: 4, fadeOutMs: 300 })],
    // Hard single knocks, slowing down.
    [part('woodpecker/pileated_knocks', [[1, 0, 600], [2, 0, 630]], { highpassHz: 100, fadeOutMs: 30 }), part('woodpecker/pileated_knocks', [[2, 600], [1, 568]], { atMs: [555, 600], highpassHz: 100, fadeInMs: 15, fadeOutMs: 150 })],
    // A dry, even rattle.
    [part('woodpecker/woodpecker_rattle', [[1, 2, 990], [1, 132, 1068], [1, 198, 1208], [1, 392, 1086]], { highpassHz: 250, fadeOutMs: 40 })],
    // Great spotted woodpecker: a short, fast roll on a dry branch.
    [call('woodpecker/woodpecker_drum', [1, 3, 2], { highpassHz: 250, fadeOutMs: 100 })],
  ] },
  'parrot-squawk': { designs: [
    // A macaw screams twice.
    [call('parrot/macaw_scream', [4, 3, 5], { highpassHz: 250, fadeOutMs: 120 }), call('parrot/macaw_scream', [1, 2], { atMs: [500, 550], gainDb: -3, highpassHz: 250, fadeOutMs: 200 })],
    // One big macaw, a long rising screech.
    [call('parrot/zoo_macaw_screech', [1, 3, 2, 4], { highpassHz: 250, fadeOutMs: 200 })],
    // Cockatoos fly over, harsh and hoarse.
    [call('parrot/cockatoo_squawk', [1, 4], { highpassHz: 300, fadeOutMs: 60 }), call('parrot/cockatoo_squawk', [6, 5, 2], { atMs: [560, 600], highpassHz: 300, fadeOutMs: 200 })],
    // Parrots squabbling in a tree.
    [part('parrot/parrots_chatter', [[2, 60], [1, 60], [3, 105], [4, 45]], { highpassHz: 300, fadeOutMs: 200 })],
  ] },
  // ---- leaves, branches, wings ----
  'leaves-rustle': { designs: [
    // Dry leaves pushed aside, two quick strokes.
    [part('leaves/dry_leaves_rustle', [[8, 0, 460], [3, 22, 460], [6, 0]], { pitch: near, fadeOutMs: 160 }), call('leaves/dry_leaves_rustle', [5, 9, 2], { atMs: [325, 375], durationMs: [420, 600], gainDb: [-3, 0], fadeOutMs: 150 })],
    // A handful of leaves scrunched up.
    [call('leaves/leaves_scrunch', [4, 6, 2, 1], { fadeOutMs: 120 }), call('leaves/dry_leaves_rustle', [6, 1, 4], { gainDb: -10, durationMs: 450, fadeOutMs: 150 })],
    // Someone brushes past, then the leaves settle.
    [call('leaves/leaves_brush_past', [1], { highpassHz: 90, lowpassHz: 8000, durationMs: [950, 1300], gainDb: -5, fadeOutMs: 500 }), call('leaves/dry_leaves_rustle', [4, 1, 5], { gainDb: 0, fadeOutMs: 200 })],
  ] },
  'bush-rustle': { designs: [
    // Something breaks through a bush, twigs and all.
    [call('bush/bush_shake', [1, 3], { highpassHz: 90, fadeOutMs: 150 }), call('bush/bush_branches', [3], { gainDb: -7, highpassHz: 120, fadeOutMs: 400 })],
    // Stiff branches brushed aside.
    [call('bush/bush_branches', [2, 1], { startMs: 28, durationMs: [1200, 1450], fadeOutMs: 400 }), call('leaves/dry_leaves_rustle', [6, 8, 2], { gainDb: -9, fadeOutMs: 100 })],
    // A leafy shrub shaken by hand.
    [call('bush/foliage_shake', [2], { highpassHz: 90, fadeOutMs: 250 }),
      call('bush/foliage_shake', [1], { startMs: [100, 700], atMs: [330, 400], durationMs: [300, 380], gainDb: [-8, -6], highpassHz: 120, fadeInMs: 70, fadeOutMs: 200 }),
      call('bush/foliage_shake', [1], { startMs: [1100, 1900], atMs: [690, 800], durationMs: [350, 450], gainDb: [-11, -9], highpassHz: 120, fadeInMs: 90, fadeOutMs: 260 })],
  ] },
  'branch-break': { designs: [
    // A thick limb cracks through, splinters flying.
    [call('branch/limb_break', [1, 3, 2], { fadeOutMs: 150 }), call('branch/forest_crack', [1], { gainDb: -7, fadeOutMs: 200 })],
    // A dry branch over the knee: one crack and a crunch.
    [call('branch/branch_snap_crunch', [1], { startMs: 8, fadeOutMs: 150 }), log(1, 13, -7)],
    // A stick gives way in the woods, short and splintery.
    [call('branch/stick_break_crunch', [1], { highpassHz: 60, fadeOutMs: 150 }), log(7, 64, -9)],
    // It gives way in three cracks.
    [call('branch/limb_break', [6, 5], { fadeOutMs: 150 }), call('branch/branches_snapping', [1], { atMs: [60, 120], gainDb: -10, fadeOutMs: 200 })],
  ] },
  'grass-swish': { designs: [
    // A stick or blade whips through tall grass.
    [call('grass/tall_grass_hit', [1, 3, 4, 6, 2], { startMs: 16, fadeOutMs: 200 }), call('grass/dry_grass_swish', [3, 1, 2], { gainDb: -9, durationMs: [380, 520], fadeOutMs: 250 })],
    // Dry stalks brushed aside.
    [call('grass/dry_grass_swish', [3], { durationMs: [500, 620], fadeOutMs: 250 }), call('grass/dry_grass_swish', [1, 2, 3], { startMs: [20, 90], atMs: [330, 480], durationMs: [550, 700], gainDb: [-3, -1], fadeInMs: 40, fadeOutMs: 350 })],
    // Something moves through the grass.
    [call('grass/tall_grass_hit', [5], { startMs: 16, highpassHz: 160, gainDb: 0, fadeOutMs: 200 }), call('grass/grass_rustle', [2, 3], { highpassHz: 160, durationMs: [420, 520], gainDb: -5, fadeOutMs: 160 }), call('grass/grass_rustle', [3, 2], { highpassHz: 160, startMs: [600, 750], atMs: [360, 440], durationMs: [380, 460], gainDb: [-9, -7], fadeInMs: 50, fadeOutMs: 200 })],
  ] },
  'wings-flap': { designs: [
    // A pigeon claps up from the ground, right beside you.
    [call('wings/pigeon_take_off', [1], { startMs: 84, durationMs: 126, gainDb: -1, fadeOutMs: 40 }), call('wings/pigeon_take_off', [1], { startMs: 184, atMs: 100, gainDb: -3, fadeInMs: 25, fadeOutMs: 400 })],
    // Whistling wing beats as it passes.
    [part('wings/pigeon_wing_beats', [[1, 0, 565]], { fadeOutMs: 20 }), part('wings/pigeon_wing_beats', [[1, 385], [1, 245]], { atMs: [535, 555], fadeInMs: 20, fadeOutMs: 200 })],
    // Quick beats close to your ear.
    [part('wings/pigeon_wings_close', [[1, 408, 480], [1, 548, 480]], { highpassHz: 150, fadeOutMs: 25 }), part('wings/pigeon_wings_close', [[1, 0, 720], [1, 95, 640]], { atMs: [450, 462], highpassHz: 150, fadeInMs: 15, fadeOutMs: 250 })],
    // A small bird flutters off, light single beats.
    [call('wings/small_bird_flapping', [1], { highpassHz: 80, durationMs: 330, gainDb: -3, fadeOutMs: 30, pitch: 0 }), call('wings/small_bird_flapping', [1], { startMs: 300, atMs: 300, durationMs: 845, highpassHz: 80, fadeInMs: 30, fadeOutMs: 20, pitch: 0 }), call('wings/small_bird_flapping', [1], { startMs: [1125, 1140], atMs: 1130, highpassHz: 80, gainDb: -3, fadeInMs: 10, fadeOutMs: 300, pitch: 0 })],
  ] },
  'flock-takeoff': { designs: [
    // Doves scatter from a branch, quick and close.
    [call('wings/doves_fly_up', [1], { fadeOutMs: 700 }), call('wings/doves_fly_up', [2], { atMs: [900, 1100], gainDb: -7, fadeOutMs: 500 })],
    // A few birds, single wings beating past you.
    [cut('wings/pigeons_fly_away_01', 90, { fadeOutMs: 60, pitch: near }), cut('wings/pigeons_fly_away_02', 60, { atMs: 1810, fadeInMs: 40, fadeOutMs: 500, pitch: near })],
  // ---- places ----    // A whole flock of pigeons goes up at once.
    [call('wings/pigeon_flock_take_off', [1], { durationMs: [3800, 4500], fadeOutMs: 1500 }), call('wings/doves_fly_up', [1, 2], { atMs: [0, 250], gainDb: -2, fadeOutMs: 500 })],
    // They burst up together and circle away.
    [call('wings/pigeons_burst_up', [1], { durationMs: [2600, 3300], fadeOutMs: 1200 }), call('wings/pigeon_wing_beats', [1], { atMs: [80, 300], gainDb: -1, fadeOutMs: 200 })],
  ] },
  'forest-day': { loopMs: 10000, designs: [
    [...wide('forest/forest_breeze_birds'), mid('dawn/woodland_pigeons_wren', -9, { highpassHz: 250 })],
    [...wide('forest/spring_forest_birds'), mid('forest/forest_breeze_birds', -8)],
    [...wide('forest/quiet_woods', 0, { highpassHz: 200 }), mid('forest/spring_forest_birds', -7)],
  ] },
  'dawn-chorus': { loopMs: 10000, designs: [
    [...wide('dawn/scottish_dawn', 0, { highpassHz: 200 }), mid('dawn/woodland_pigeons_wren', -8, { highpassHz: 200 })],
    [...wide('dawn/garden_dawn', 0, { highpassHz: 200 }), mid('dawn/scottish_dawn', -7, { highpassHz: 200 })],
    [...wide('dawn/woodland_pigeons_wren', 0, { highpassHz: 200 }), mid('forest/spring_forest_birds', -9)],
  ] },
  jungle: { loopMs: 10000, designs: [
    // A tropical garden in the morning: many small birds, wind high in the trees.
    [...wide('jungle/tropical_garden'), mid('jungle/thai_jungle_day', -10, { lowpassHz: 4800 })],
    // Bright calls ring through a Thai forest. Its one shrill insect is turned down.
    [...wide('jungle/thai_jungle_day', 0, { lowpassHz: 3200 }), mid('jungle/tropical_garden', -3)],
    // The same kind of forest after dark: tree frogs whooping back and forth under the insects.
    [...wide('frogs/jungle_frogs_night', 0, { highpassHz: 200 }), mid('jungle/amazon_insects', -14, { lowpassHz: 3600 })],
  ] },
  meadow: { loopMs: 10000, designs: [
    // High summer: warblers in the hedge, crickets in the grass.
    [...wide('meadow/meadow'), mid('meadow/skylark_song', -12)],
    // A skylark hangs singing over dry grass in a breeze.
    [...wide('meadow/skylark_song', -3), ...waves('weather-wind/wind_dry_field_01', -8), mid('forest/forest_breeze_birds', -10)],
    // Wet meadow by a pond, small birds here and there.
    [...wide('meadow/pond_meadow', 0, { highpassHz: 250 }), mid('forest/spring_forest_birds', -9, { highpassHz: 250 })],
  ] },
  'farm-morning': { loopMs: 10000, designs: [
    // Chicks cheep around the yard, a cock answers from the next farm.
    [...wide('farm/farm_chicks'), mid('farm/village_morning', -7), far('rooster/rooster_crow_yard', [1, 2], 5200, -3, 0.4)],
    // A village in early summer: cocks answer each other over the fields.
    [...wide('farm/village_morning', 0, { highpassHz: 250 }), mid('farm/farm_chicks', -11), far('rooster/rooster_crow_yard', [1, 2], 700, -1, -0.5), far('rooster/rooster_crow_a', [1], 3700, -3, 0.6), far('rooster/rooster_crow_c', [1], 6700, -3, 0.1)],
    // Sheep on the pasture behind the house.
    [[bed('farm/sheep_pasture', 2, 0, { pan: -0.7 })], [bed('farm/sheep_pasture', 1, -9, { pan: 0.6 })], [bed('farm/farm_chicks', 1, -5, { pan: 0.7 })], far('rooster/rooster_crow_village', [1, 3], 6200, -8, 0.4)],
  ] },
  'seaside-gulls': { loopMs: 10000, designs: [
    // A beach on the Baltic: waves roll in, gulls circle further out.
    [...wide('sea/baltic_beach_gulls'), mid('sea/gull_colony', -9, { highpassHz: 400 })],
    // A colony quarrelling above the beach.
    [...wide('sea/gull_colony', 0, { highpassHz: 300 }), ...waves('water-waves-beach/surf_1', -4)],
    // Gulls bobbing on a calm sea, begging.
    [...wide('sea/gulls_on_water', 0, { highpassHz: 300 }), ...waves('water-waves-beach/gentle_beach_1', -3)],
  ] },
  'forest-night': { loopMs: 10000, designs: [
    // An evening wood: something calls low between the trees, near and then far.
    [...wide('night/forest_evening', 0, { lowpassHz: 6000 }), mid('night/field_crickets_near', -12)],
    // Katydids swell and fade in the tree tops.
    [...wide('night/katydid_pulses'), mid('night/forest_night_katydids', -10)],
    // Deep night, the whole wood is chirring.
    [...wide('night/forest_night_katydids', -3), mid('night/katydid_pulses', -1)],
  ] },
  'swamp-night': { loopMs: 10000, designs: [
    // Frogs croaking back and forth in the reeds, insects above them.
    [...wide('frogs/swamp_frogs_croaking'), mid('frogs/pond_toads', -9)],
    // Big slow frogs, deep in a jungle swamp.
    [...wide('frogs/jungle_frogs_night'), mid('frogs/pond_toads', -10)],
    // Toads and frogs around a village pond.
    [...wide('frogs/toads_frogs_night'), mid('frogs/jungle_frogs_night', -9)],
  ] },
  crickets: { loopMs: 10000, designs: [
    [...wide('night/field_crickets_near'), mid('night/field_crickets_thick', -9)],
    [...wide('night/backyard_crickets', 0, { highpassHz: 300 }), mid('night/field_crickets_near', -10)],
    [...wide('night/field_crickets_thick'), mid('night/backyard_crickets', -8, { highpassHz: 300 })],
  ] },
  cicadas: { loopMs: 10000, designs: [
    // They swell up, sag and start again.
    [...wide('cicada/cicadas_swelling'), mid('cicada/mediterranean_cicadas', -12)],
    // Pines in the south of France: a dry, sawing beat.
    [...wide('cicada/provence_cicadas'), mid('cicada/cicadas_swelling', -10)],
    // Noon heat, trees full of them.
    [...wide('cicada/mediterranean_cicadas'), mid('cicada/cicadas_swelling', -7)],
  ] },
  frogs: { loopMs: 10000, designs: [
    // Toads trilling low over a pond.
    [...wide('frogs/pond_toads'), mid('frogs/toads_frogs_night', -10)],
    // Two big callers answer each other across the marsh.
    [...wide('frogs/wetland_callers', -2), mid('frogs/swamp_frogs_croaking', -6)],
    // A pond full of small frogs, all chirping at once.
    [...wide('frogs/tasmanian_frogs'), mid('frogs/pond_toads', -5)],
  ] },
};
