// Monsters from real animals and throats, magic from real fire, water, ice, glass, metal, stone, wind and cloth.
// A pitched-down animal keeps its breath and rasp: nothing here is low-passed, and each design has its own animal or object in the lead.
const two = n => String(n).padStart(2, '0');
const own = (pack, name) => (n, startMs, more) => ({ source: `cc0/creatures-${pack}/${name}${n ? `_${two(n)}` : ''}.flac`, startMs, ...more });
const cc0 = (pack, name) => (n, startMs, more) => ({ source: `cc0/${pack}/${name}_${two(n)}.flac`, startMs, ...more });
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));
const lion = own('lion', 'lion_roar'), lionLow = own('lion', 'lion_grunt_low'), oldLion = own('lion', 'old_lion_roar'), cough = own('lion', 'old_lion_cough');
const cow = own('cow', 'cow_scream'), gravel = own('cow', 'cow_moan_gravel'), cowBreath = own('cow', 'cow_breath');
const pig = own('pig', 'big_pig_grunt'), rhino = own('rhino', 'rhino_grunt'), rhinoSqueal = own('rhino', 'rhino_squeal_huff');
const buffalo = own('buffalo', 'buffalo_growl'), buffaloBreath = own('buffalo', 'buffalo_breath');
const umbrella = own('wings', 'umbrella_flap'), wing = own('wings', 'large_wing_beat');
const gator = own('gator', 'alligator_growl'), donkey = own('breath', 'donkey_breathing_long'), donkeyBreath = own('breath', 'donkey_breath_big');
const flame = own('fire', 'flame_burst'), jet = own('fire', 'flame_jet'), firework = own('blast', 'firework_boom');
const fish = own('slap', 'fish_slap'), rag = own('slap', 'wet_rag_hit'), antler = own('bones', 'antler_drop');
const calmMan = cc0('voices-breath', 'man_n_calm');
const cobble = own('stone', 'cobblestone_knock'), thrown = own('stone', 'heavy_stone_thrown'), rockFall = own('stone', 'big_rock_fall'), rock = cc0('ruin-large-rocks', 'large_rock_drop');
const crackle = own('ice', 'ice_crackle_creep');
const flash = own('lightning', 'megavolt_flash'), spark = cc0('electric-spark', 'taser_spark'), thunder = cc0('weather-thunder', 'thunder_strike_big'), clap = cc0('weather-thunder', 'thunder_clap_dry');
const iceSharp = cc0('weather-ice', 'ice_crack_sharp'), iceDeep = cc0('weather-ice', 'ice_crack_deep');
const iceBlock = cc0('weather-ice', 'ice_block_break'), iceSheet = cc0('weather-ice', 'ice_sheet_shatter'), icicles = cc0('weather-icicle', 'icicles_shatter'), lump = own('ice', 'ice_lump_burst');
const burst = l => cc0('ruin-concrete', `stone_burst_${l}`), smash = cc0('ruin-concrete', 'concrete_smash'), rubble = cc0('ruin-concrete', 'rubble_into_dumpster');
const spray = own('fire', 'spray_fire_burst'), cinder = own('stone', 'cinder_block_drop'), tarp = own('wind', 'tarp_whoosh'), rockSplash = own('water', 'rock_splash');
const gust = cc0('weather-wind-gust', 'wind_gust_hard'), snap = cc0('guns2-small-splashes', 'water_snap'), log = cc0('tree-fall', 'log_drop_dirt'), tear = cc0('melee-flesh', 'flesh_tear');
const cc0s = (pack, name) => (n, startMs, more) => ({ source: `cc0/${pack}/${name}_${n}.flac`, startMs, ...more });
const grape = cc0('melee-flesh', 'grapefruit_squash'), tomato = cc0('melee-flesh', 'tomato_squish');
const cannon = (n, startMs, more) => ({ source: `cc0/water-dive/cannonball_${n}.flac`, startMs, ...more });
const chime = (note, startMs, more) => ({ source: `cc0/hand-chimes/hand_chime_${note}.flac`, startMs, ...more }), box = (note, more) => ({ source: `cc0/clockwork-music-box/music_box_note_${note}_01.flac`, startMs: 0, ...more });
const glass = n => ({ source: `cc0/glass/glass_clink_0${n}.flac`, startMs: 6 });
const sticks = own('bones', 'falling_sticks'), bats = own('bats', 'bats_in_a_box');
const fox = own('fox', 'fox_wail'), seal = own('seal', 'seal_pup_wail'), howler = own('howler', 'howler_monkey_roar'), dogHowl = own('dog', 'excited_dog_howl');
const crackWind = cc0('weather-wind-howl', 'wind_howl_window_crack'), steam = cc0('trains-steam-hiss', 'locomotive_burst'), vent = cc0('trains-steam-hiss', 'boiler_vent'), whip = cc0('melee-whip', 'whip_crack'), lash = cc0('melee-whip', 'leather_lash');
const swing = cc0('melee-whoosh', 'heavy_whoosh'), sphere = cc0('stone', 'stone_sphere_hit'), clink = cc0('glass', 'glass_clink'), hotPan = cc0('kitchen-sizzle', 'splash_into_hot_pan');
const air = (kind, n, startMs, more) => ({ source: `cc0/water-bubbles/air_${kind}_${n}.flac`, startMs, ...more });
const jostle = own('bones', 'wood_pieces_jostled'), hopper = own('insect', 'grasshopper_clicks'), claw = own('skitter', 'claws_on_rock'), scamper = own('skitter', 'scamper_on_carpet'), sheet = own('wings', 'bed_sheet_flaps');
const contacts = (takes, times, more = {}) => times.map(([t, gainDb = 0], i) => takes.map((_, k) => takes[(i * 3 + k) % takes.length]).slice(0, 4).map(layer => ({ ...layer, ...more, atMs: [t, t + 9], gainDb })));
const claws = [claw(3, 14), claw(5, 26), claw(6, 20), claw(7, 14), claw(13, 14), claw(14, 16), claw(4, 24)];
const mortar = cc0('guns2-heavy-guns', 'mortar_line_shot'), glassy = cc0('weather-ice', 'ice_crash_glassy'), squish = own('slime', 'wet_fabric_squish'), discharge = own('lightning', 'sliding_discharge');
const boulder = l => cc0('ruin-rockslide', `boulder_bounce_${l}`), munch = own('eating', 'dog_crunching');
const deo = own('fire', 'deo_flame'), swung = own('fire', 'fire_swung'), crack = own('blast', 'firework_crack'), crust = own('ice', 'ice_crust_step');
const koshi = own('bells', 'koshi_phrase'), koshiNote = own('bells', 'koshi_note'), shaken = own('bells', 'crystal_bell_shaken'), bowl = own('bells', 'crystal_bowl_struck'), sung = own('bells', 'wine_glass_sung');
const bell = (note, more) => ({ source: `cc0/handbells/handbell_${note}.flac`, startMs: 6, ...more }), disk = cc0('ruin-steel-disk', 'steel_disk_drop'), cliff = cc0('ruin-rockslide', 'cliff_rockfall');
const tibetan = own('bells', 'tibetan_bowl_struck');
const gong = own('bells', 'gong_rubbed_low'), gongMoan = own('bells', 'gong_rubbed_moan');
const straw = own('bubble', 'straw_bubbles'), blurp = own('bubble', 'straw_bubble_burst'), rising = own('bubble', 'straw_bubbles_rising'), soup = own('bubble', 'boiling_soup');
const blanket = own('wings', 'blanket_fluffed'), bucket = own('water', 'bucket_emptied');
const nail = own('skitter', 'fingernail_tap'), flutter = own('wings', 'umbrella_flutter');
const nails = [nail(2, 5), nail(3, 5), nail(4, 5), nail(6, 5), nail(7, 5), nail(8, 5), nail(9, 5), nail(10, 5), nail(1, 5)];
const slab = cc0('ruin-stone-door', 'stone_slab_moved'), knock = cc0('doors-pressure-plate', 'stone_knock_c'), chew = cc0('eating', 'apple_chewing'), boneCrack = cc0('melee-bone', 'pig_bone_crack'), chicken = cc0('melee-bone', 'chicken_bone_break');
const drop = own('stone', 'heavy_stone_drop');
const horn = own('bones', 'horn_drop'), hornRattle = own('bones', 'horn_rattle');
const mud = cc0('steps2-mud', 'mud_boot'), bath = cc0s('water-drain', 'bath_gurgle');
const goose = own('goose', 'goose_hiss'), croaks = own('frog', 'cane_toad_croaks'), rattler = cc0('animals-rattlesnake', 'dry_rattle'), strike = cc0('animals-rattlesnake', 'hiss_strike');
const sponge = own('slime', 'sponge_squelch'), beetle = own('insect', 'elephant_beetle_squeak');
const horns = [antler(10, 12), antler(15, 20), antler(4, 14), antler(7, 18), antler(1, 12), antler(13, 16)];
const huff = own('hedgehog', 'hedgehog_huff');
export default {
  'ogre-grunt': { designs: [
    // A very big pig: throat first, then the breath leaves through the nose.
    [all([pig(1, 0), pig(4, 0), pig(7, 0), pig(12, 10), pig(21, 0)], { pitch: [-7, -5] }),
      all([cough(3, 28), cough(5, 30), cough(6, 25)], { pitch: [0, 2], gainDb: -11, highpassHz: 140 })],
    // A lion's short cough with a rough pig's snort inside it and a cow's breath out the end.
    [all([cough(3, 28), cough(6, 25), cough(2, 35)], { pitch: [1, 3], highpassHz: 140, gainDb: -2 }), all([pig(3, 0), pig(13, 0), pig(6, 0)], { pitch: [-9, -7], gainDb: -4, atMs: [0, 15] }),
      all([cowBreath(2, 0), cowBreath(3, 0), cowBreath(5, 0)], { pitch: [-4, -2], gainDb: -1, atMs: [120, 180] })],
    // A gravelly cow, cut to one bark.
    [all([gravel(1, 60), gravel(2, 850)], { pitch: [-6, -4], holdMs: 330, decayMs: 90 }),
      all([buffaloBreath(1, 0), buffaloBreath(2, 0), buffaloBreath(4, 0)], { pitch: [-4, -2], gainDb: -6, atMs: [260, 330] })],
  ] },
  'troll-roar': { designs: [
    // Lion, slowed a little, with a gravel throat inside it.
    [all([lion(1, 640), lion(2, 560), lion(3, 520), lion(7, 880)], { pitch: [-3, -1], fadeInMs: 25, highpassHz: 130 }),
      all([gravel(1, 20), gravel(2, 60), own('roar', 'throat_roar')(1, 30)], { pitch: [-6, -4], gainDb: -3, highpassHz: 300, atMs: [30, 90], fadeInMs: 40, fadeOutMs: 600 })],
    // A cow bellowing at full throat, far lower; the breath after it stays in.
    [all([cow(1, 560), cow(2, 20), cow(5, 380), cow(6, 40)], { pitch: [-10, -8], fadeInMs: 10 }),
      all([lionLow(4, 0), lionLow(5, 0), lion(6, 0)], { pitch: [-3, -1], gainDb: -5, highpassHz: 110, atMs: [20, 60] })],
    // A person's throat torn open, all rasp, over a bull that never stops growling.
    [[own('roar', 'throat_roar')(1, 170, { pitch: [-5, -3], fadeInMs: 15 })], [own('bull', 'bull_growl_long')(0, 150, { pitch: [-3, -1], gainDb: -8, highpassHz: 100, atMs: [40, 90], fadeInMs: 60, holdMs: 1100, decayMs: 450 }), own('bull', 'bull_growl_short')(0, 60, { pitch: [-5, -3], gainDb: -8, highpassHz: 100, atMs: [40, 90], fadeInMs: 60, holdMs: 1100, decayMs: 450 })]],
  ] },
  'wings-large': { designs: [
    // Two beats of an umbrella's cloth, each with the snap at the bottom of the stroke.
    [all([1, 2, 5, 8, 10, 16].map(n => umbrella(n, 40)), { pitch: [-3, -1] }), [2, 4, 5].map(n => blanket(n, 40, { pitch: [0, 2], gainDb: -5, highpassHz: 90, atMs: [0, 20] })),
      all([3, 6, 9, 12, 13, 17].map(n => umbrella(n, 0)), { pitch: [-3, -1], atMs: [560, 640] }), all([1, 2, 3].map(n => wing(n, 30)), { pitch: [3, 5], gainDb: -5, highpassHz: 110, atMs: [0, 20] }), all([4, 5].map(n => wing(n, 0)), { pitch: [3, 5], gainDb: -5, highpassHz: 110, atMs: [540, 600] })],
    // Three quicker beats of heavier foley wings: a low push with a cloth edge.
    [all([1, 2, 3].map(n => wing(n, 30)), { pitch: [2, 4], highpassHz: 100 }), all([4, 5].map(n => wing(n, 0)), { pitch: [2, 4], highpassHz: 100, atMs: [500, 560], gainDb: -1 }), all([1, 2, 3].map(n => wing(n, 0)), { pitch: [1, 3], highpassHz: 100, atMs: [1040, 1120], gainDb: -3 }),
      all([4, 7, 11, 14].map(n => umbrella(n, 60)), { pitch: [-2, 0], gainDb: 1, atMs: [0, 20] }), all([15, 18, 19].map(n => umbrella(n, 30)), { pitch: [-2, 0], gainDb: 0, atMs: [510, 560] }), all([4, 7, 11, 14].map(n => umbrella(n, 30)), { pitch: [-2, 0], gainDb: -2, atMs: [1050, 1120] })],
    // A bed sheet snapped open twice: more air, less skin.
    [[sheet(2, 60, { pitch: [1, 3], highpassHz: 90 }), sheet(1, 40, { pitch: [1, 3], highpassHz: 90 })], all([1, 5, 10].map(n => umbrella(n, 40)), { pitch: [-1, 1], gainDb: -5, atMs: [60, 100] }), all([2, 8, 16].map(n => umbrella(n, 40)), { pitch: [-1, 1], gainDb: -5, atMs: [470, 540] })],
  ] },
  'dragon-wings': { designs: [
    // Two slow strokes of a heavy blanket, pitched down until the arms that shake it are wings.
    [[1, 2, 3].map(n => blanket(n, 30, { pitch: [-5, -3], highpassHz: 80 })), [4, 5, 6, 7].map(n => blanket(n, 40, { pitch: [-6, -4], highpassHz: 80, atMs: [840, 920], gainDb: -1 })), all([5, 8, 16].map(n => umbrella(n, 40)), { pitch: [-6, -4], gainDb: -2, highpassHz: 200, atMs: [20, 50] }), all([4, 9, 15].map(n => umbrella(n, 20)), { pitch: [-6, -4], gainDb: -2, highpassHz: 200, atMs: [860, 940] })],
    // Two beats of an umbrella's skin, opened and shut by hand.
    [all([1, 2, 3, 5].map(n => own('wings', 'umbrella_two_beats')(n, 60)), { pitch: [-7, -5] }), all([1, 2, 3].map(n => wing(n, 0)), { pitch: [-2, 0], gainDb: -6, atMs: [30, 60] })],
    // A tent's canvas thrown up and pulled down, twice.
    [all([tarp(1, 60), tarp(2, 80)], { pitch: [-4, -2], highpassHz: 110, durationMs: 900, fadeOutMs: 250 }), all([tarp(3, 200), tarp(2, 80)], { pitch: [-5, -3], highpassHz: 110, durationMs: 1100, fadeOutMs: 350, atMs: [880, 980], gainDb: -1 }), all([4, 9, 15].map(n => umbrella(n, 20)), { pitch: [-7, -5], gainDb: 0, atMs: [260, 330] }), all([5, 8, 16].map(n => umbrella(n, 40)), { pitch: [-7, -5], gainDb: -1, atMs: [1180, 1280] })],
    // Heavy foley wings lead; the cloth only gives them an edge.
    [all([1, 4, 5].map(n => wing(n, 30)), { pitch: [-2, 0], highpassHz: 90 }), all([2, 3].map(n => wing(n, 0)), { pitch: [-2, 0], highpassHz: 90, atMs: [950, 1050], gainDb: -1 }),
      all([5, 8, 16].map(n => umbrella(n, 40)), { pitch: [-8, -6], gainDb: 1, atMs: [0, 20] }), all([4, 9, 15].map(n => umbrella(n, 20)), { pitch: [-8, -6], gainDb: 0, atMs: [950, 1050] })],
  ] },
  'tentacle-slap': { designs: [
    // Wet cloth lands flat, a fish slaps on top of it.
    [all([3, 6, 13, 18, 21].map(n => rag(n, 10)), { pitch: [-5, -3] }), all([fish(1, 28), fish(3, 25), fish(5, 32)], { pitch: [-2, 0], gainDb: -5, atMs: [0, 3] })],
    // A whole fish, slapped down hard.
    [all([fish(1, 28), fish(2, 40), fish(4, 40), fish(5, 32)], { pitch: [-5, -3] }), all([9, 13, 15, 20].map(n => rag(n, 10)), { pitch: [-8, -6], gainDb: -4 })],
    // A handful of minced meat thrown at a tiled wall, slowed to the weight of an arm.
    [[own('slap', 'mincemeat_slap')(0, 38, { pitch: [-6, -4], highpassHz: 80 })], all([10, 14, 17, 22].map(n => rag(n, 10)), { pitch: [-6, -4], gainDb: -6, atMs: [0, 3] })],
    // A slab of raw meat dropped in the dirt, with a wet edge on the slap.
    [[own('slap', 'raw_meat_falls')(0, 18, { pitch: [0, 2], highpassHz: 90 })], all([4, 10, 14, 17].map(n => rag(n, 10)), { pitch: [-3, -1], gainDb: 1, atMs: [0, 3] })],
  ] },
  'skeleton-rattle': { designs: [
    // Antler knocking on stone, a few bones at a time.
    [all([antler(2, 15), antler(3, 15), antler(11, 15), antler(5, 10)], { pitch: [-2, 1] }), all([antler(14, 20), antler(19, 10), antler(9, 12)], { pitch: [-4, -1], gainDb: -4, atMs: [230, 320] }), all([antler(10, 12), antler(18, 22), antler(13, 15)], { pitch: [0, 3], gainDb: -6, atMs: [470, 600], durationMs: 480, fadeOutMs: 200 })],
    // A hollow horn dances on a stone floor: arm bones against ribs.
    [[1, 2, 3, 4, 5].map(n => hornRattle(n, 0, { pitch: [-1, 2] })), [2, 4, 5, 3].map(n => hornRattle(n, 0, { pitch: [2, 5], gainDb: -4, atMs: [330, 420] })), [1, 3, 9, 10].map(n => horn(n, 0, { pitch: [-5, -3], gainDb: -3, atMs: [560, 680], durationMs: 400, fadeOutMs: 120 }))],
    // Dry pieces shaken in loose hands; a rib knocks last.
    [all([1, 4, 5, 7, 12].map(n => jostle(n, [0, 25, 0, 0, 15, 28, 0, 15, 0, 0, 18, 0, 30][n])), { pitch: [1, 4], durationMs: 760, fadeOutMs: 160, highpassHz: 160 }), all([antler(4, 10), antler(6, 10), antler(15, 10), antler(16, 10)], { pitch: [-1, 2], gainDb: -4, atMs: [600, 700], durationMs: 480, fadeOutMs: 200 })],
  ] },
  'creature-hurt': { designs: [
    // A pig's squeal, dropped into a big throat.
    [[1, 2, 6, 8].map(n => own('pig', 'pig_squeal')(n, 10, { pitch: [-9, -7], holdMs: 520, decayMs: 140 })), all([cough(3, 28), cough(5, 30), cough(6, 25)], { pitch: [-1, 1], gainDb: -7, highpassHz: 110 })],
    // The top of a cow's bellow and the breath it lets go after.
    [all([cow(1, 850), cow(2, 700), cow(5, 950), cow(6, 1000), cow(3, 1000)], { pitch: [-5, -3], fadeInMs: 5 })],
    // A rhino's squeal breaking into a huff.
    [all([rhinoSqueal(1, 0), rhinoSqueal(2, 0)], { pitch: [-5, -3] })],
    // A fighting pig, short and rough, and the air it lost.
    [[5, 7, 9, 10].map(n => own('pig', 'pig_squeal')(n, 10, { pitch: [-6, -4], holdMs: 480, decayMs: 120 })), all([cowBreath(3, 0), cowBreath(5, 0), cowBreath(6, 0)], { pitch: [-4, -2], gainDb: -8, atMs: [420, 520] })],
  ] },
  'creature-die': { designs: [
    // The whole bellow sinks, then one long breath out.
    [all([cow(1, 560), cow(2, 20), cow(6, 40)], { pitch: [-8, -6] }), all([buffaloBreath(1, 0), buffaloBreath(4, 0)], { pitch: [-6, -5], gainDb: -10, atMs: [1980, 2080], fadeOutMs: 260 })],
    // A lion's last roar, torn by a pig's rasp, running out of air.
    [all([lion(5, 20), lion(7, 40), lion(4, 380)], { pitch: [-2, 0], highpassHz: 120 }), all([own('roar', 'throat_roar')(1, 30), gravel(2, 60)], { pitch: [-3, -1], gainDb: -7, highpassHz: 350, atMs: [30, 80], fadeInMs: 40, fadeOutMs: 300 }), all([cowBreath(1, 0), cowBreath(4, 0), cowBreath(6, 0)], { pitch: [-8, -6], gainDb: -8, atMs: [1950, 2100], fadeOutMs: 250 })],
    // The rhino's long squeal gives out in a huff.
    [[rhinoSqueal(3, 0, { pitch: [-7, -5] })], all([gravel(1, 20), gravel(2, 60)], { pitch: [-9, -7], gainDb: -10, holdMs: 700, decayMs: 300, atMs: [40, 90] }), all([buffaloBreath(2, 0), buffaloBreath(3, 0)], { pitch: [-7, -5], gainDb: -9, atMs: [1780, 1880], fadeOutMs: 250 })],
  ] },
  'creature-eat': { designs: [
    // A bulldog at its bowl, slowed until it is far bigger.
    [all([1, 2, 3, 5, 6].map(n => own('eating', 'french_bulldog_eating')(n, 0)), { pitch: [-6, -4], highpassHz: 110 }), all([munch(1, 60), munch(3, 60), munch(5, 60)], { pitch: [-5, -3], gainDb: -6, atMs: [150, 350] })],
    // A big pig: smacking, then a snort of breath.
    [all([1, 2, 3].map(n => own('eating', 'big_pig_eating')(n, 0)), { pitch: [-5, -3] })],
    // Hard crunching between the teeth, a grunt over the food.
    [all([munch(1, 0), munch(3, 0), munch(4, 0), munch(6, 0), munch(7, 0)], { pitch: [-6, -4], highpassHz: 90 }), all([munch(2, 0), munch(5, 0)], { pitch: [-9, -7], gainDb: -1, atMs: [90, 180], highpassHz: 90 }), all([pig(2, 0), pig(19, 0), pig(5, 0)], { pitch: [-6, -4], gainDb: -3, atMs: [650, 850] })],
  ] },
  'hydra-hiss': { designs: [
    // Three throats of a barn owl, each on its own side, never quite together.
    [[own('hiss', 'barn_owl_hiss')(0, 45, { pitch: [-3, -1], pan: -0.6, durationMs: 1500, holdMs: 700, decayMs: 260 })], [own('hiss', 'barn_owl_hiss')(0, 1900, { pitch: [-6, -4], pan: 0.6, atMs: [120, 200], fadeInMs: 40, durationMs: 1500, holdMs: 600, decayMs: 260, gainDb: -1 })], [own('hiss', 'barn_owl_hiss')(0, 3600, { pitch: [1, 3], atMs: [280, 380], fadeInMs: 50, durationMs: 1100, holdMs: 450, decayMs: 260, gainDb: -3 })]],
    // A snake's pulsing hiss with two more behind it.
    [[own('hiss', 'snake_hiss_pulsing')(0, 60, { pitch: [-5, -3] })], [own('hiss', 'snake_hiss_pulsing')(0, 60, { pitch: [-9, -8], pan: -0.6, atMs: [110, 190], gainDb: -3 })], [own('hiss', 'barn_owl_hiss')(0, 900, { pitch: [-2, 0], pan: 0.6, atMs: [220, 320], fadeInMs: 60, holdMs: 500, decayMs: 260, durationMs: 1200, gainDb: -8 })]],
    // An angry goose, neck out, slowed to the size of a dragon's; two other heads strike past it.
    [[goose(0, 0, { pitch: [-7, -5], pan: -0.2, durationMs: 2100, holdMs: 900, decayMs: 420 })], [strike(2, 30), strike(3, 60), strike(4, 40)].map(l => ({ ...l, pitch: [-5, -3], pan: 0.7, atMs: [160, 260], gainDb: -3 })), [strike(5, 40), strike(1, 40)].map(l => ({ ...l, pitch: [-2, 0], pan: -0.7, atMs: [420, 560], durationMs: 800, fadeOutMs: 250, gainDb: -5 }))],
    // Three huffs of an angry hedgehog, slowed until each one is a head rearing back and spitting.
    [[huff(1, 0, { pitch: [-6, -4], pan: -0.5 }), huff(2, 0, { pitch: [-6, -4], pan: -0.5 })], [huff(3, 0, { pitch: [-9, -7], pan: 0.6, atMs: [260, 380], gainDb: -2 }), huff(2, 560, { pitch: [-9, -7], pan: 0.6, atMs: [260, 380], gainDb: -2, fadeInMs: 20 })], [strike(2, 30), strike(3, 60), strike(4, 40)].map(l => ({ ...l, pitch: [-7, -5], pan: 0.1, atMs: [620, 760], gainDb: -5 }))],
  ] },
  'creature-breathing': { loopMs: 10000, designs: [
    // A big pig that grunts softly on every breath out.
    [[own('pig', 'big_pig_breathing')(0, 5080, { pitch: -7.5, durationMs: 11100 }), own('pig', 'big_pig_breathing')(0, 160, { pitch: -5, durationMs: 11100 })]],
    // A long pair of lungs: a man breathing slowly, pitched down until it is something else.
    [[calmMan(2, 2980, { pitch: -5, durationMs: 11100 }), calmMan(1, 5440, { pitch: -5.5, durationMs: 11100 }), calmMan(3, 7100, { pitch: -7, durationMs: 11100 })]],
    // A donkey asleep on its feet, slowed until it is the size of a barn; every window starts and ends between two breaths.
    [[donkey(1, 9900, { pitch: -7.5, durationMs: 11100 }), donkey(2, 11700, { pitch: -8, durationMs: 11100 }), donkey(3, 4140, { pitch: -8, durationMs: 11100 })]],
  ] },
  'swamp-monster': { designs: [
    // An alligator's bellow with water draining off its back and air bubbling out past the teeth.
    [all([gator(1, 330), gator(3, 560), gator(4, 900), gator(5, 900)], { pitch: [1, 3], fadeInMs: 40, durationMs: 1900, holdMs: 1100, decayMs: 300, highpassHz: 80 }), [rising(0, 250), rising(0, 2150), rising(0, 4600), rising(0, 5500)].map(l => ({ ...l, pitch: [-9, -7], gainDb: -5, atMs: [60, 160], durationMs: 1500, fadeInMs: 120, fadeOutMs: 500 })), all([pig(4, 120), pig(12, 120), pig(21, 120)], { pitch: [-8, -6], gainDb: -10, highpassHz: 500, atMs: [200, 420], fadeInMs: 120, fadeOutMs: 300 })],
    // A buffalo growling up out of deep mud; the mud sucks as it lets go.
    [all([buffalo(2, 60), buffalo(2, 300)], { pitch: [-5, -3], fadeInMs: 30, highpassHz: 70, durationMs: 1700, fadeOutMs: 500 }), all([mud(1, 10), mud(3, 10), mud(5, 10), mud(8, 10)], { pitch: [-7, -5], gainDb: -2, atMs: [0, 40] }), [bath(1, 60), bath(1, 1400), bath(2, 2200)].map(l => ({ ...l, pitch: [-5, -3], gainDb: -6, atMs: [120, 240], durationMs: 1400, fadeInMs: 100, fadeOutMs: 500 }))],
    // Two croaks of a cane toad, slowed until every flap of its throat can be heard; something bubbles where it sits.
    [all([croaks(1, 20), croaks(2, 20), croaks(3, 20), croaks(4, 20), croaks(5, 20)], { pitch: [-11, -9], highpassHz: 110 }), [rising(0, 250), rising(0, 2150), rising(0, 4600), rising(0, 5500)].map(l => ({ ...l, pitch: [-7, -5], gainDb: -6, atMs: [380, 520], durationMs: 1300, fadeInMs: 120, fadeOutMs: 400 }))],
  ] },
  'dragon-breath': { designs: [
    // A flame jet catches with a thump and burns for two seconds; the throat behind it is a lion.
    [[own('fire', 'gunpowder_flash')(0, 3, { pitch: [-6, -4], gainDb: -3 })], [jet(0, 0, { pitch: [-3, -1], durationMs: 2300, holdMs: 1300, decayMs: 380, fadeOutMs: 600 })], all([lion(1, 700), lion(3, 600), lion(4, 500)], { pitch: [-6, -4], gainDb: -7, fadeInMs: 40, holdMs: 1100, decayMs: 300 })],
    // Burning gas forced out in gasps, close enough to hear it flutter, over a bull's growl.
    [[own('fire', 'deo_flame_breath')(0, 270, { pitch: [-3, -1] })], [jet(0, 60, { pitch: [1, 3], gainDb: -7, highpassHz: 900, durationMs: 1700, fadeInMs: 40, fadeOutMs: 400 })], [own('bull', 'bull_growl_long')(0, 500, { pitch: [-3, -1], gainDb: -9, highpassHz: 110, fadeInMs: 60, durationMs: 1900, fadeOutMs: 500 }), own('bull', 'bull_growl_short')(0, 60, { pitch: [-5, -3], gainDb: -9, highpassHz: 110, fadeInMs: 60, durationMs: 1900, fadeOutMs: 500 })]],
    // Fire swung through the dark in three heavy gusts, a torn throat pushing each one.
    [[own('fire', 'gunpowder_flash')(0, 3, { pitch: [-8, -6], gainDb: -5 })], [swung(11, 20, { pitch: [-5, -3], highpassHz: 60 }), swung(10, 20, { pitch: [-6, -4], highpassHz: 60 })], [swung(19, 40), swung(20, 40), swung(12, 40), swung(2, 40)].map(l => ({ ...l, pitch: [-5, -3], gainDb: -2, atMs: [520, 640], highpassHz: 60 })), [swung(17, 40), swung(15, 40), swung(22, 40), swung(9, 40)].map(l => ({ ...l, pitch: [-4, -2], gainDb: -3, atMs: [1150, 1300], highpassHz: 60, holdMs: 380, decayMs: 110, fadeOutMs: 400 })), [own('roar', 'throat_roar')(1, 30, { pitch: [-7, -5], gainDb: -5, fadeInMs: 40, durationMs: 1900, fadeOutMs: 400, highpassHz: 90 }), gravel(1, 20, { pitch: [-9, -7], gainDb: -5, fadeInMs: 40, fadeOutMs: 400, highpassHz: 90 })]],
  ] },
  'golem-step': { designs: [
    // One big rock dropped: the boom and the stone in a single recording, with a cobble cracking on the same contact.
    [[rockFall(0, 0, { pitch: [-5, -3], holdMs: 260, decayMs: 130 })], all([cobble(1, 10), cobble(4, 15), cobble(5, 15), cobble(9, 10), cobble(11, 10)], { pitch: [-6, -4], gainDb: -5 }), all([rock(4, 60), rock(16, 60), rock(18, 60), rock(23, 60)], { pitch: [-4, -2], gainDb: -14, highpassHz: 400, atMs: [70, 110], fadeInMs: 8 })],
    // A block of stone set down hard; the joint above it grinds shut.
    [[drop(5, 8), drop(6, 8), drop(7, 8), drop(9, 8)].map(l => ({ ...l, pitch: [-2, 0] })), all([cobble(3, 10), cobble(10, 8), cobble(13, 10), cobble(14, 10)], { pitch: [-7, -5], gainDb: -2 }), [slab(2, 100), slab(4, 40), slab(6, 100)].map(l => ({ ...l, pitch: [-4, -2], gainDb: -13, highpassHz: 300, atMs: [40, 80], fadeInMs: 20, durationMs: 380, fadeOutMs: 180 }))],
    // A heavy stone thrown down, grit crushed under it.
    [[thrown(1, 75, { pitch: [-5, -3] })], all([rock(1, 0), rock(5, 5), rock(15, 5)], { pitch: [-5, -3], gainDb: -3, atMs: [28, 32] })],
  ] },
  'spell-lightning': { designs: [
    // A real 1.2 million volt flash: the crack, then the hall it struck in.
    [[flash(1, 14, { pitch: [-2, 0], highpassHz: 60, holdMs: 500, decayMs: 260 })], all([spark(1, 2), spark(2, 6), spark(3, 6)], { pitch: [-4, -1], gainDb: -8, atMs: [0, 2] }), [clap(1, 20, { pitch: [1, 3], gainDb: -8, fadeInMs: 4, holdMs: 350, decayMs: 200 })]],
    // Thunder tearing right overhead, a spark at its tip.
    [[cc0('weather-thunder', 'thunder_strike_big')(1, 60, { pitch: [1, 3], holdMs: 650, decayMs: 330 }), cc0('weather-thunder', 'thunder_crack_rain')(1, 120, { pitch: [1, 3], holdMs: 650, decayMs: 330 })], [own('lightning', 'megavolt_flash_b')(0, 2, { pitch: [1, 3], gainDb: -3, holdMs: 200, decayMs: 160 })], all([spark(4, 2), spark(5, 2), spark(1, 2)], { pitch: [-2, 1], gainDb: -8 })],
    // The second flash, and current crawling over the insulator until it lets go.
    [[own('lightning', 'megavolt_flash_b')(0, 2, { pitch: [-3, -1], holdMs: 420, decayMs: 230 })], [discharge(2, 900, { pitch: [-3, 0], gainDb: -7, atMs: [30, 60], fadeInMs: 40, durationMs: 700, fadeOutMs: 420, highpassHz: 250 }), discharge(1, 400, { pitch: [-3, 0], gainDb: -8, atMs: [30, 60], fadeInMs: 40, durationMs: 600, fadeOutMs: 420, highpassHz: 250 })], all([burst('a')(1, 9), burst('d')(1, 0)], { pitch: [-2, 0], gainDb: -6, holdMs: 120, decayMs: 80 })],
  ] },
  'freeze': { designs: [
    // One crack, frost creeping outwards, then the ice locks.
    [all([iceSharp(3, 23), iceSharp(5, 11), iceSharp(9, 11)], { pitch: [-2, 0], gainDb: -3 }), all([crackle(1, 20), crackle(4, 60), crackle(5, 900)], { pitch: [-3, -1], gainDb: -2, durationMs: 760, fadeOutMs: 60, atMs: [10, 25] }), all([iceDeep(1, 11), iceDeep(2, 3), iceDeep(3, 11)], { pitch: [-5, -3], atMs: [640, 760] })],
    // A crust of ice crunches as it thickens and shuts with one deep knock.
    [all([crust(1, 5), crust(5, 25), crust(6, 5)], { pitch: [-4, -2], durationMs: 820, fadeOutMs: 80 }), all([iceSharp(1, 8), iceSharp(2, 4), iceSharp(8, 11)], { pitch: [-2, 0], gainDb: -5, atMs: [0, 6] }), [cc0('weather-ice', 'ice_lake_thud')(1, 17), cc0('weather-ice', 'ice_lake_thud')(4, 12), cc0('weather-ice', 'ice_hit')(1, 13)].map(l => ({ ...l, pitch: [-3, -1], atMs: [700, 800] })), all([crust(8, 5), crust(9, 5), crust(10, 5)], { pitch: [-3, -1], gainDb: -4, atMs: [700, 800] })],
    // A crack runs across the lake and stops.
    [[cc0('weather-ice', 'ice_crack_running')(1, 4, { pitch: [-3, -1] })], all([crackle(2, 20), crackle(3, 20), crackle(6, 20), crackle(7, 20)], { pitch: [-2, 0], gainDb: -5, atMs: [0, 20], durationMs: 700, fadeOutMs: 200 }), all([iceDeep(5, 10), iceDeep(6, 12), iceDeep(7, 11)], { pitch: [-6, -4], gainDb: -2, atMs: [560, 640] })],
  ] },
  'fireball-throw': { designs: [
    // A pinch of gunpowder goes up all at once and is slung away with a rush of air.
    [[own('fire', 'gunpowder_flash')(0, 3, { pitch: [-4, -2] })], all([swung(1, 40), swung(4, 40), swung(13, 40), swung(7, 30), swung(3, 20)], { pitch: [1, 3], gainDb: -4, atMs: [40, 90], highpassHz: 90 })],
    // The flame catches with a thump and is swung away: fire dragged through the air.
    [all([flame(1, 0), flame(2, 0), flame(3, 0)], { pitch: [0, 2], gainDb: -3, holdMs: 170, decayMs: 75 }), all([3, 5, 6, 8, 14].map(n => swung(n, 20)), { pitch: [0, 2], atMs: [30, 60], highpassHz: 90 }), [jet(0, 60, { pitch: [3, 5], durationMs: 520, holdMs: 150, decayMs: 130, gainDb: -8, atMs: [30, 60], fadeInMs: 30, highpassHz: 900 })]],
    // Spray lit by a flame: all hiss at first, then the body of the fire.
    [all([9, 15, 16, 17, 19].map(n => spray(n, 20)), { pitch: [-1, 2], durationMs: 760, fadeOutMs: 240 }), all([swing(2, 30), swing(5, 20), swing(8, 35)], { pitch: [1, 3], gainDb: -6, atMs: [20, 60] })],
    // One close burst of burning gas, thrown off to the end of its breath.
    [[deo(1, 140, { pitch: [-2, 0] }), deo(2, 365, { pitch: [-1, 1], durationMs: 620, fadeOutMs: 200 }), deo(3, 330, { pitch: [0, 2], durationMs: 620, fadeOutMs: 220 })], all([swung(1, 40), swung(4, 40), swung(13, 40), swung(7, 30)], { pitch: [1, 3], gainDb: -3, atMs: [60, 110], highpassHz: 90 })],
  ] },
  'fireball-hit': { designs: [
    // A firework bursting close by is the hit; the fire it leaves behind flares and goes out.
    [[firework(1, 14, { pitch: [-5, -3] }), firework(2, 15, { pitch: [-4, -2], holdMs: 420, decayMs: 200 })], all([flame(1, 0), flame(2, 0), flame(3, 0)], { pitch: [-3, 0], gainDb: -5, atMs: [6, 16], holdMs: 170, decayMs: 75 }), [jet(0, 900, { pitch: [-2, 1], durationMs: 700, holdMs: 120, decayMs: 150, gainDb: -9, atMs: [30, 60], fadeInMs: 20 })]],
    // One hard crack and its boom, with the fireball rolling over on itself behind it.
    [[crack(0, 5, { pitch: [-4, -2], holdMs: 420, decayMs: 230 })], all([4, 7, 8, 18].map(n => spray(n, 60)), { pitch: [-4, -2], gainDb: -4, atMs: [4, 12] }), all([2, 10, 11, 20].map(n => swung(n, 40)), { pitch: [-2, 0], gainDb: -8, atMs: [120, 200], fadeInMs: 60 })],
    // Stone struck by it: a hard crack, then flames.
    [[burst('a')(1, 9), burst('b')(1, 9)].map(l => ({ ...l, pitch: [-3, -1], holdMs: 260, decayMs: 140 })), all([firework(1, 14), firework(2, 15)], { pitch: [-8, -6], gainDb: -2, holdMs: 300, decayMs: 160 }), all([3, 9, 13, 20, 22].map(n => spray(n, 60)), { pitch: [-2, 0], gainDb: -4, atMs: [10, 25] })],
    // A mortar's crack in the open, and the flash of burning fuel.
    [all([mortar(4, 28), mortar(6, 14), mortar(7, 15)], { pitch: [-5, -3], holdMs: 380, decayMs: 180 }), [deo(2, 365), deo(3, 330)].map(l => ({ ...l, pitch: [-3, -1], gainDb: -4, atMs: [4, 12], durationMs: 800, fadeOutMs: 350 }))],
  ] },
  'ice-shatter': { designs: [
    // A lump of ice bursts on a road and the splinters scatter.
    [[lump(1, 18, { pitch: [-3, -1] }), own('ice', 'ice_piece_on_road')(0, 5, { pitch: [-3, -1] })], all([iceBlock(1, 9), iceBlock(3, 13), iceBlock(4, 8), iceBlock(9, 23)], { pitch: [-3, -1], gainDb: -3 }), all([icicles(1, 135), icicles(3, 8), icicles(2, 78)], { pitch: [-2, 1], gainDb: -10, atMs: [40, 80], durationMs: 900, fadeOutMs: 350 })],
    // A thick sheet cracks through and falls apart like glass.
    [all([glassy(1, 40), glassy(2, 33), glassy(4, 37)], { pitch: [-4, -2] }), all([iceDeep(1, 11), cc0('weather-ice', 'ice_lake_thud')(1, 16), cc0('weather-ice', 'ice_lake_thud')(4, 11)], { pitch: [-2, 0], gainDb: -3 }), all([iceSheet(1, 18), iceSheet(2, 8), iceSheet(3, 17), iceSheet(5, 11)], { pitch: [-2, 1], gainDb: -7, atMs: [30, 60] })],
    // Three pieces go one after another, very fast.
    [all([iceBlock(2, 0), iceBlock(6, 11), iceBlock(1, 9)], { pitch: [-4, -2] }), all([iceSharp(3, 23), iceSharp(5, 11), iceSharp(9, 11)], { pitch: [-3, -1], gainDb: -2 }), all([iceSheet(4, 11), iceSheet(6, 11), iceSheet(7, 11)], { pitch: [-3, -1], gainDb: -5, atMs: [70, 100] }), [icicles(3, 8, { pitch: [-1, 2], gainDb: -8, atMs: [110, 150], durationMs: 900, fadeOutMs: 350 }), glassy(3, 62, { pitch: [-2, 0], gainDb: -8, atMs: [110, 150], durationMs: 900, fadeOutMs: 350 })]],
  ] },
  'spell-earth': { designs: [
    // Rock splits, bursts out of the ground and rains back down.
    [all([cobble(3, 14), cobble(9, 15), cobble(10, 14), cobble(14, 15)], { pitch: [-7, -5] }), all([burst('a')(1, 9), burst('b')(1, 9), burst('c')(1, 0)], { pitch: [-4, -2], gainDb: -3 }), [rubble(1, 60, { pitch: [-3, -1], gainDb: -8, atMs: [25, 50], holdMs: 250, decayMs: 260 })]],
    // One slab breaks: a single deep crack and its two halves.
    [[smash(1, 86, { pitch: [-5, -3], holdMs: 700, decayMs: 260 })], [cinder(2, 9, { pitch: [-3, -1], gainDb: -3 })], [burst('d')(1, 0), burst('a')(1, 9)].map(l => ({ ...l, pitch: [-3, -1], gainDb: -2, holdMs: 260, decayMs: 140 })), all([boulder('a')(3, 8), boulder('e')(2, 9), boulder('f')(2, 8)], { pitch: [-5, -3], gainDb: -6, atMs: [60, 110] })],
    // A boulder is thrown up and lands beside you.
    [all([boulder('b')(2, 36), boulder('e')(2, 9), boulder('c')(2, 9)], { pitch: [-6, -4] }), [thrown(1, 75, { pitch: [-6, -4], gainDb: -1 })], all([rock(4, 60), rock(16, 60), rock(18, 60), rock(23, 60)], { pitch: [-3, -1], gainDb: -8, highpassHz: 200, atMs: [90, 150], fadeInMs: 8 })],
  ] },
  'fire-ignite': { designs: [
    // A burst of spray catches: a soft thump, then the flame rolls and goes out.
    [all([4, 5, 7, 8, 13, 18].map(n => spray(n, 40)), { pitch: [-1, 1] })],
    // It catches with one puff, holds its breath, then burns.
    [[deo(1, 10, { pitch: [-2, 0] }), deo(2, 10, { pitch: [-1, 1] }), deo(3, 5, { pitch: [0, 2] })]],
    // A match's first flare, and the bigger thing it lights.
    [[cc0('match-strike', 'match_strike_flare')(1, 24, { pitch: [-3, -1], durationMs: 700, holdMs: 260, decayMs: 200 })], all([3, 9, 14, 17, 19].map(n => spray(n, 20)), { pitch: [-3, -1], gainDb: -1, atMs: [110, 170] })],
    // Gas catches all at once with a low whoomph.
    [[own('fire', 'gas_stove_clicks_and_catches')(0, 770, { pitch: [-2, 0], durationMs: 480, lowpassHz: 900, gainDb: -2, fadeInMs: 4, fadeOutMs: 200 })], all([1, 2, 3].map(n => flame(n, 0)), { pitch: [-3, -1], gainDb: -3, atMs: [30, 45], holdMs: 260, decayMs: 120 })],
  ] },
  'spell-water': { designs: [
    // A rock the size of a head thrown into a creek: all of the water jumps at once.
    [[own('water', 'big_rock_splash')(0, 0, { pitch: [-2, 0], holdMs: 1150, decayMs: 330 })], all([snap(1, 6), snap(2, 6), snap(3, 6)], { pitch: [-2, 0], gainDb: -2 })],
    // Something heavy goes into a river: the slap, then the hole it made closes with a boom.
    [[own('water', 'river_splosh')(0, 3, { pitch: [1, 3], highpassHz: 130, holdMs: 900, decayMs: 300 })], [1, 2, 3, 4, 5].map(n => own('water', 'lake_splash')(n, 20, { pitch: [-2, 0], gainDb: -1, atMs: [2, 20] })), all([snap(2, 6), snap(1, 6), snap(3, 6)], { pitch: [-2, 0], gainDb: -2 })],
    // Water whipped off a hard rock.
    [[cc0('guns2-small-splashes', 'rock_splash')(1, 10, { pitch: [-3, -1], holdMs: 800, decayMs: 250 }), cc0('guns2-small-splashes', 'rock_on_stone_splash')(1, 76, { pitch: [-3, -1], holdMs: 800, decayMs: 250 })], all([rockSplash(2, 4), rockSplash(9, 10)], { pitch: [-4, -2], gainDb: -1, highpassHz: 110 }), all([snap(1, 6), snap(2, 6), snap(3, 6)], { pitch: [-3, -1], gainDb: -3 })],
    // A whole bucket flung out: a slap of water on stone, then the rest of it.
    [[bucket(0, 8, { pitch: [-2, 0], durationMs: 1700, fadeOutMs: 600 })], all([rockSplash(5, 14), rockSplash(6, 9), rockSplash(10, 60), rockSplash(12, 20)], { pitch: [-3, -1], gainDb: -2, highpassHz: 110, holdMs: 700, decayMs: 260 }), all([snap(1, 6), snap(2, 6), snap(3, 6)], { pitch: [-2, 0], gainDb: -2 })],
  ] },
  'spell-wind': { designs: [
    // A sheet of heavy cloth cuts the air and the gust follows it through.
    [all([tarp(1, 60), tarp(2, 80), tarp(3, 60)], { pitch: [1, 4], highpassHz: 160 }), all([gust(2, 1000), gust(1, 1150)], { pitch: [3, 6], gainDb: -7, fadeInMs: 160, durationMs: 1100, fadeOutMs: 500, highpassHz: 200 })],
    // A blast of steam pushes out, a gust whistles through behind it.
    [[steam(1, 45, { pitch: [1, 3], highpassHz: 150, holdMs: 350, decayMs: 260 }), steam(2, 40, { pitch: [1, 3], highpassHz: 150, holdMs: 350, decayMs: 260 })], [crackWind(2, 400, { pitch: [2, 4], gainDb: -5, highpassHz: 300, atMs: [60, 120], durationMs: 1100, fadeInMs: 80, fadeOutMs: 500 }), crackWind(1, 6000, { pitch: [0, 2], gainDb: -5, highpassHz: 300, atMs: [60, 120], durationMs: 1100, fadeInMs: 80, fadeOutMs: 500 })]],
    // A cloak whipped round: cloth snaps in front, a heavy pole's air goes past behind it.
    [[own('wings', 'jacket_waved')(0, 30, { pitch: [-1, 1], highpassHz: 110 }), blanket(3, 30, { pitch: [2, 4], highpassHz: 110 }), blanket(6, 40, { pitch: [2, 4], highpassHz: 110 })], all([swing(1, 60), swing(3, 85), swing(6, 25)], { pitch: [1, 3], gainDb: -3, highpassHz: 90 }), all([vent(1, 0), vent(2, 420)], { pitch: [-1, 2], gainDb: -9, highpassHz: 300, atMs: [40, 70], fadeInMs: 30, holdMs: 260, decayMs: 260 }), all([tarp(1, 60), tarp(2, 80)], { pitch: [5, 7], gainDb: -7, highpassHz: 250, atMs: [250, 330], fadeOutMs: 300 })],
  ] },
  'giant-step': { designs: [
    // One very heavy stone hits the ground: the crack, the boom and the shake are a single recording.
    [[drop(1, 8), drop(2, 8), drop(4, 8), drop(3, 8)].map(l => ({ ...l, pitch: [-4, -2] })), all([burst('c')(1, 0), burst('b')(1, 9)], { pitch: [-6, -4], gainDb: -6, highpassHz: 120, holdMs: 200, decayMs: 120 }), all([rock(1, 0), rock(5, 5), rock(15, 5)], { pitch: [-3, -1], gainDb: -9, highpassHz: 250, atMs: [8, 16] })],
    // A concrete block falls on gravel: short and hard, with the grit still in it.
    [[cinder(2, 9, { pitch: [-7, -5] })], all([burst('c')(1, 0), burst('a')(1, 9)], { pitch: [-6, -4], gainDb: -5, holdMs: 220, decayMs: 120 }), [drop(7, 8), drop(9, 8)].map(l => ({ ...l, pitch: [-6, -4], gainDb: -5 })), all([rock(1, 0), rock(5, 5), rock(15, 5)], { pitch: [-3, -1], gainDb: -8, highpassHz: 200, atMs: [8, 16] })],
    // Rock on rock: the ground itself gives a little and small stones jump.
    [[rockFall(0, 0, { pitch: [-8, -6] })], [drop(5, 8), drop(6, 8), drop(8, 8)].map(l => ({ ...l, pitch: [-5, -3], gainDb: -2 })), all([boulder('a')(3, 8), boulder('e')(3, 9), boulder('c')(2, 9)], { pitch: [-4, -2], gainDb: -7, highpassHz: 200, atMs: [20, 40] })],
  ] },
  'demon-laugh': { designs: [
    // A big man's laugh from low in the chest, slowed until it is bigger than a man.
    [[own('laugh', 'hearty_man_laugh')(1, 10, { pitch: [-7, -5] }), own('laugh', 'hearty_man_laugh')(2, 10, { pitch: [-7, -5] })]],
    // Short, hard laughs thrown at someone who has lost, the breath rasping out after the last one.
    [[own('laugh', 'mocking_man')(3, 0, { pitch: [-8, -6] }), own('laugh', 'mocking_man')(2, 0, { pitch: [-8, -6] }), own('laugh', 'mocking_man')(4, 0, { pitch: [-8, -6] }), own('laugh', 'mocking_man')(1, 0, { pitch: [-8, -6] })]],
    // A long laugh that starts with the breath drawn in and will not stop.
    [[own('laugh', 'long_man')(3, 0, { pitch: [-10, -8] }), own('laugh', 'long_man')(2, 0, { pitch: [-10, -8] }), own('laugh', 'long_man')(4, 0, { pitch: [-10, -8], durationMs: 2600, fadeOutMs: 200 })]],
    // Quick laughs running together into one long wheeze.
    [[own('laugh', 'short_man')(1, 0, { pitch: [-7, -5] })]],
  ] },
  'ghost-whisper': { loopMs: 10000, designs: [
    // One man whispering words that mean nothing, twice over himself, on both sides.
    [[own('whisper', 'man_whispering_nonsense')(0, 0, { pitch: -3, pan: -0.6 })], [own('whisper', 'man_whispering_nonsense')(0, 1900, { pitch: -5, pan: 0.6, atMs: 3300, gainDb: -2 })], [own('whisper', 'man_whispering_nonsense')(0, 0, { pitch: -4, pan: 0.1, atMs: 7000, gainDb: -1 })]],
    // Short whispers that answer each other from left to right, close to the ear.
    [[own('whisper', 'gibberish_whisper')(1, 0, { highpassHz: 140, pitch: -2, pan: -0.7 })], [own('whisper', 'gibberish_whisper')(9, 0, { highpassHz: 140, pitch: -4, pan: 0.65, atMs: 1500 })], [own('whisper', 'gibberish_whisper')(3, 0, { highpassHz: 140, pitch: -2, pan: -0.5, atMs: 3300 })], [own('whisper', 'gibberish_whisper')(10, 0, { highpassHz: 140, pitch: -4, pan: 0.2, atMs: 4500 })], [own('whisper', 'gibberish_whisper')(6, 0, { highpassHz: 140, pitch: -2, pan: 0.75, atMs: 6100 })], [own('whisper', 'gibberish_whisper')(8, 0, { highpassHz: 140, pitch: -3, pan: -0.7, atMs: 7300 })], [own('whisper', 'gibberish_whisper')(11, 0, { highpassHz: 140, pitch: -3, pan: 0.1, atMs: 7900 })]],
    // A room full of people whispering at once, run backwards so that no word can be made out.
    [[own('whisper', 'whispering_group')(1, 0, { pitch: -3, pan: -0.5, reverse: true, durationMs: 11200 })], [own('whisper', 'whispering_group')(2, 0, { pitch: -4, pan: 0.55, reverse: true, durationMs: 11200, gainDb: -1 })]],
  ] },
  'potion-bubble': { loopMs: 10000, designs: [
    // Fat bubbles pushed up through a pot, one after another; the pot simmers very quietly under them.
    [[straw(2, 0, { pitch: -4, durationMs: 11150, pan: -0.45 })], [straw(1, 0, { pitch: -5, durationMs: 11150, pan: 0.45, gainDb: -2 })], [soup(0, 3000, { pitch: -5, durationMs: 11150, gainDb: -16 })]],
    // Each bubble slides up as it comes loose from the bottom.
    [[rising(0, 0, { pitch: -7, durationMs: 11150, pan: -0.3 })], [straw(1, 0, { pitch: -9, durationMs: 11150, pan: 0.5, gainDb: -6 })], [soup(0, 9000, { pitch: -7, durationMs: 11150, gainDb: -17 })]],
    // Thick mud plopping under its own steam: slow, fat bubbles, one here and one there.
    [[cc0s('water-mud', 'steaming_mud')(1, 400, { pitch: -2, durationMs: 11150, pan: -0.5 })], [cc0s('water-mud', 'steaming_mud')(1, 4600, { pitch: -4, durationMs: 11150, pan: 0.5, gainDb: -1 })], [soup(0, 15000, { pitch: -6, durationMs: 11150, gainDb: -9 })]],
  ] },
  'skeleton-fall': { designs: [
    // An armful of dry sticks lets go all at once and the last ones settle.
    [[sticks(3, 0, { pitch: [-3, -1], holdMs: 500, decayMs: 330 }), sticks(4, 0, { pitch: [-3, -1], holdMs: 500, decayMs: 330 }), sticks(2, 0, { pitch: [-3, -1], holdMs: 500, decayMs: 330 })], all([antler(2, 15), antler(3, 15), antler(11, 15), antler(5, 10)], { pitch: [-3, 0], gainDb: -2, atMs: [0, 10] }), all([antler(14, 20), antler(19, 10), antler(9, 12)], { pitch: [-3, 0], gainDb: -6, atMs: [430, 560] })],
    // Horn and antler hit the floor one after another, the skull last.
    [[1, 2, 5].map(n => horn(n, 0, { pitch: [-5, -3] })), all([antler(4, 10), antler(6, 10), antler(7, 10)], { pitch: [-2, 1], gainDb: -2, atMs: [90, 130] }), [1, 3, 2].map(n => hornRattle(n, 0, { pitch: [-2, 1], gainDb: -1, atMs: [190, 250] })), all([antler(15, 10), antler(16, 10), antler(17, 10)], { pitch: [-1, 2], gainDb: -4, atMs: [330, 400] }), [9, 10, 3].map(n => horn(n, 0, { pitch: [-10, -8], gainDb: -1, atMs: [640, 740] })), [4, 5].map(n => hornRattle(n, 0, { pitch: [1, 3], gainDb: -7, atMs: [800, 900] }))],
    // The whole frame knocks together once, then comes apart.
    [[jostle(7, 140, { pitch: [-3, -1], durationMs: 1200, fadeOutMs: 300 }), jostle(10, 20, { pitch: [-3, -1], durationMs: 1200, fadeOutMs: 300 }), jostle(12, 30, { pitch: [-3, -1], durationMs: 1200, fadeOutMs: 300 }), jostle(13, 328, { pitch: [-3, -1], fadeOutMs: 200 })], all([sticks(1, 60), sticks(3, 0), sticks(4, 0)], { pitch: [-5, -3], gainDb: -5, atMs: [40, 80], durationMs: 700, fadeOutMs: 300 }), all([antler(1, 10), antler(5, 10), antler(3, 15)], { pitch: [-5, -3], gainDb: -3, atMs: [0, 3] })],
  ] },
  'werewolf-howl': { designs: [
    // A great dane howling, slowed into something heavier, with a throat growling under it.
    [[own('dog', 'great_dane_howl')(0, 0, { pitch: -4 })], [own('dog', 'great_dane_howl')(0, 0, { pitch: -4, highpassHz: 700, gainDb: -7 })], all([gravel(1, 20), gravel(2, 60), cow(1, 560)], { pitch: [-7, -5], gainDb: -14, highpassHz: 200, atMs: [60, 160], fadeInMs: 120, fadeOutMs: 300 })],
    // A dog's howl climbs, breaks over the top and falls; a lion's rasp opens it.
    [[dogHowl(1, 40, { pitch: [-6, -4], highpassHz: 130 }), dogHowl(2, 20, { pitch: [-6, -4], highpassHz: 130 })], all([own('bull', 'bull_growl_short')(0, 60), gravel(1, 20)], { pitch: [-2, 0], gainDb: -10, highpassHz: 140, atMs: [0, 60], fadeInMs: 60, holdMs: 700, decayMs: 260, fadeOutMs: 200 })],
    // A young dog throws its head back: one bark breaks into a long note that sinks at the end.
    [all([1, 2, 3].map(n => own('dog', 'young_dog_howl')(n, 10)), { pitch: [-7, -5], highpassHz: 100, durationMs: 4700, fadeOutMs: 1100 }), all([gravel(1, 20), gravel(2, 60), cow(1, 560)], { pitch: [-5, -3], gainDb: -11, highpassHz: 180, atMs: [0, 30], fadeInMs: 20, holdMs: 700, decayMs: 500 })],
  ] },
  'zombie-attack': { designs: [
    // A man's roar from the bottom of the throat with an animal's snarl over it.
    [[own('roar', 'man_roar')(1, 0, { pitch: [-6, -4], holdMs: 520, decayMs: 180, durationMs: 1200, fadeOutMs: 300, highpassHz: 90 })], [own('lion', 'lion_snarl_short')(0, 60, { pitch: [1, 3], gainDb: -3, highpassHz: 160 }), ...[pig(4, 0), pig(12, 0)].map(l => ({ ...l, pitch: [-4, -2], gainDb: -3, highpassHz: 160 }))]],
    // A torn throat: all air and rasp.
    [[own('roar', 'throat_roar')(1, 210, { pitch: [-2, 0], holdMs: 520, decayMs: 200 })], all([pig(3, 0), pig(13, 0), pig(11, 0)], { pitch: [-5, -3], gainDb: -5, atMs: [0, 10] })],
    // A snarl that keeps coming, spit rattling in it.
    [[own('snarl', 'beast_snarl')(0, 50, { pitch: [-3, -1], holdMs: 750, decayMs: 260 })], [cc0('animals-tiger', 'caged_tiger_snarl')(1, 60), cc0('animals-tiger', 'caged_tiger_snarl')(3, 40), cc0('animals-tiger', 'caged_tiger_snarl')(2, 900)].map(l => ({ ...l, pitch: [0, 2], gainDb: -2, highpassHz: 180, atMs: [0, 20], durationMs: 1250, holdMs: 700, decayMs: 260, fadeOutMs: 350 }))],
  ] },
  'zombie-eat': { designs: [
    // Flesh torn off, then chewed with the mouth open.
    [all([tear(1, 0), tear(7, 30), tear(9, 28)], { pitch: [-5, -3] }), all([1, 2, 3].map(n => own('eating', 'big_pig_eating')(n, 120)), { pitch: [-2, 0], gainDb: -1, atMs: [560, 680], durationMs: 900, fadeOutMs: 120 })],
    // Fingers go into something wet, a bone gives, slow jaws work on it.
    [[grape(1, 28), grape(2, 5), own('slap', 'mincemeat_slap')(0, 38)].map(l => ({ ...l, pitch: [-6, -4], gainDb: -2 })), [squish(1, 0), squish(2, 0), squish(4, 0), squish(7, 0)].map(l => ({ ...l, pitch: [-8, -6], gainDb: -5, atMs: [60, 120], durationMs: 700, fadeOutMs: 160 })), all([boneCrack(1, 20), boneCrack(2, 20)], { pitch: [-4, -2], gainDb: -4, atMs: [330, 450] }), all([chew(1, 200), chew(2, 180), chew(3, 220)], { pitch: [-5, -3], atMs: [640, 760] })],
    // Gristle first: it cracks between back teeth, then a swallow of breath through the nose.
    [all([munch(3, 180), munch(5, 100), munch(6, 160), munch(7, 0)], { pitch: [-3, -1], highpassHz: 90 }), all([chicken(2, 10), chicken(3, 4), chicken(1, 4)], { pitch: [-5, -3], gainDb: -4, atMs: [120, 240] }), all([tear(3, 20), tear(6, 0), tear(8, 10), tear(10, 50)], { pitch: [-6, -4], gainDb: -2, atMs: [420, 560] }), all([pig(6, 0), pig(16, 0), pig(19, 0)], { pitch: [-3, -1], gainDb: -5, atMs: [860, 980] })],
  ] },
  'slime-move': { designs: [
    // Wet cloth lets go of the floor, sags and lands again.
    [all([rag(1, 10), rag(2, 10), rag(7, 10), rag(8, 10), rag(11, 10)], { pitch: [-9, -7] }), [cc0('melee-flesh', 'wet_squeeze')(1, 0, { pitch: [-6, -4], gainDb: -3, atMs: [60, 110] })], all([rag(12, 10), rag(16, 10), rag(19, 10)], { pitch: [-7, -5], gainDb: -5, atMs: [470, 560] })],
    // One squelch, squeezed out and let go, with threads pulling off the floor.
    [[own('slime', 'squelch_toy')(1, 0, { pitch: [-7, -5] })], [squish(1, 0), squish(2, 0), squish(4, 0), squish(6, 0)].map(l => ({ ...l, pitch: [-9, -7], gainDb: -5, atMs: [0, 60] })), all([rag(5, 10), rag(14, 10), rag(17, 10)], { pitch: [-10, -8], gainDb: -5, atMs: [330, 420] })],
    // A soaked sponge pressed into a glass and drawn back out: the push, then the suck.
    [all([2, 7, 8, 13, 16].map(n => sponge(n, 0)), { pitch: [-8, -6] }), all([1, 6, 10, 12, 15].map(n => sponge(n, 0)), { pitch: [-10, -8], gainDb: -4, atMs: [270, 360] }), [squish(1, 0), squish(2, 0), squish(4, 0), squish(6, 0)].map(l => ({ ...l, pitch: [-11, -9], gainDb: -5, atMs: [20, 80] }))],
  ] },
  'bat-swarm': { loopMs: 10000, designs: [
    // Real bats in a nesting box, slowed until their squeaks come down to where people hear them; skin wings beat all round.
    [[bats(0, 0, { pitch: -10, durationMs: 11200, pan: -0.6 })], [bats(0, 7300, { pitch: -8, durationMs: 11200, pan: 0.6, gainDb: -1 })], [flutter(2, 0, { pitch: 4, durationMs: 6600, pan: 0.35, gainDb: -4, highpassHz: 220, fadeInMs: 500, fadeOutMs: 900 })], [flutter(3, 0, { pitch: 1, durationMs: 5200, atMs: 5900, pan: -0.35, gainDb: -4, highpassHz: 220, fadeInMs: 900, fadeOutMs: 700 })], [flutter(2, 200, { pitch: 6, durationMs: 6600, atMs: 3000, gainDb: -8, highpassHz: 260, fadeInMs: 800, fadeOutMs: 800 })]],
    // Wings first: a cloud of them going over, and a few voices in it.
    [[flutter(2, 0, { pitch: -2, durationMs: 11200, pan: -0.55, highpassHz: 160 })], [flutter(3, 0, { pitch: 3, durationMs: 4600, pan: 0.55, highpassHz: 200, fadeInMs: 300, fadeOutMs: 800, gainDb: -3 })], [flutter(2, 3600, { pitch: 3, durationMs: 5300, atMs: 3900, pan: 0.5, highpassHz: 200, fadeInMs: 800, fadeOutMs: 900, gainDb: -3 })], [flutter(1, 0, { pitch: 1, durationMs: 2700, atMs: 8300, pan: 0.4, highpassHz: 200, fadeInMs: 700, fadeOutMs: 300, gainDb: -7 })], [bats(0, 5100, { pitch: -12, durationMs: 11200, gainDb: -6, pan: 0.2 })]],
    // Deep inside the roost: bigger, lower voices, crowded together, hardly a wing moving.
    [[bats(0, 11700, { pitch: -14, durationMs: 11200, pan: -0.45 })], [bats(0, 3000, { pitch: -11, durationMs: 11200, pan: 0.45, gainDb: -2 })], [bats(0, 5000, { pitch: -7, durationMs: 11200, gainDb: -7 })], [flutter(2, 1500, { pitch: -4, durationMs: 11200, gainDb: -11, highpassHz: 200 })]],
  ] },
  'magic-chimes': { designs: [
    // A bamboo tube of eight tuned rods, turned once by hand.
    [all([1, 2, 3, 4, 5, 6, 7, 8].map(n => koshi(n, 0)), { pitch: [-1, 2], durationMs: 1900, fadeOutMs: 700 })],
    // Hand bells in one chord, struck lightly one after another, a crystal bell shivering behind the last.
    [[bell('c1'), bell('g1')], [bell('e1', { atMs: [90, 130], gainDb: -1 })], [bell('g1', { atMs: [200, 260], gainDb: -1 }), bell('a1', { atMs: [200, 260], gainDb: -1 })], [bell('c1', { atMs: [330, 420], gainDb: -2, pitch: 12 }), bell('e1', { atMs: [330, 420], gainDb: -2, pitch: 12 })], all([shaken(1, 26), shaken(3, 130), shaken(4, 48)], { pitch: [-2, 0], gainDb: -9, atMs: [340, 430] })],
    // Notes of a music box, one key, close together.
    [[box('d1'), box('fsharp1'), box('a1')], [box('d2', { atMs: [80, 120] }), box('a1', { atMs: [80, 120] })], [box('fsharp2', { atMs: [180, 240], gainDb: -1 })], [box('d2', { atMs: [300, 370], pitch: 7, gainDb: -2 }), box('fsharp2', { atMs: [300, 370], pitch: 8, gainDb: -3 })]].map(p => all(p, { holdMs: 700, decayMs: 380 })),
  ] },
  'ghost-moan': { designs: [
    // A fox wailing across a field at night, slowed until it is nobody's voice.
    [all([fox(1, 0), fox(2, 0), fox(3, 0)], { pitch: [-8, -6], highpassHz: 260, fadeInMs: 60, fadeOutMs: 350 })],
    // A seal pup crying, far lower, with wind through a cracked window under it.
    [all([seal(3, 60), seal(4, 100), seal(12, 150)], { pitch: [-9, -7], highpassHz: 240, fadeInMs: 90, fadeOutMs: 350 }), all([crackWind(2, 700), crackWind(1, 3050)], { pitch: [-4, -2], gainDb: -9, highpassHz: 200, durationMs: 2300, fadeInMs: 400, fadeOutMs: 900 })],
    // Only the wind, finding a note in a window and letting it sink.
    [[crackWind(2, 420, { pitch: [-3, -1], highpassHz: 260, durationMs: 2300, fadeInMs: 60, fadeOutMs: 700 }), crackWind(1, 6000, { pitch: [-5, -3], highpassHz: 260, durationMs: 2100, fadeInMs: 200, fadeOutMs: 700 })], all([fox(4, 0), fox(3, 0)], { pitch: [-13, -11], gainDb: -7, highpassHz: 160, atMs: [350, 600], fadeInMs: 200, fadeOutMs: 400 })],
    // A rubber ball dragged across a gong: it groans like something in the walls.
    [[gongMoan(0, 150, { pitch: [2, 4], durationMs: 2300, fadeInMs: 150, fadeOutMs: 900, highpassHz: 90 }), gongMoan(0, 1500, { pitch: [4, 6], durationMs: 2200, fadeInMs: 250, fadeOutMs: 900, highpassHz: 90 })], all([fox(1, 0), fox(2, 0)], { pitch: [-10, -8], gainDb: -6, highpassHz: 260, atMs: [200, 500], fadeInMs: 160, fadeOutMs: 500 })],
  ] },
  'spell-poison': { designs: [
    // Something wet hits, and what it hits starts to fizz and bubble.
    [all([rag(4, 10), rag(9, 10), rag(15, 10), rag(20, 10)], { pitch: [-4, -2] }), [own('bubble', 'fizzy_tablet_drop')(0, 60, { pitch: [-3, -1], gainDb: -3, atMs: [20, 40], durationMs: 1400, fadeOutMs: 500 })], [blurp(3, 0), blurp(4, 0), blurp(4, 900), blurp(9, 0)].map(l => ({ ...l, pitch: [-3, 0], gainDb: -3, atMs: [70, 120], durationMs: 1100, fadeOutMs: 350 }))],
    // A splash on something hot: it spits, sizzles and gives off gas.
    [[hotPan(1, 15, { pitch: [-3, -1], durationMs: 1400, fadeOutMs: 600 })], all([snap(3, 6), snap(5, 6), snap(8, 6)], { pitch: [-4, -2], gainDb: -2 }), [air('burst', 3, 280), air('burst', 5, 40), air('rise', 3, 300)].map(l => ({ ...l, pitch: [1, 4], gainDb: -4, atMs: [60, 110], durationMs: 800, fadeOutMs: 250 }))],
    // A fistful of slime bursts; its bubbles keep rising after it lands.
    [[own('slime', 'squelch_toy')(1, 90, { pitch: [-5, -3] })], [grape(1, 28), grape(2, 5), tomato(1, 20)].map(l => ({ ...l, pitch: [-5, -3], gainDb: -1 })), [rising(0, 250), rising(0, 2150), rising(0, 4600)].map(l => ({ ...l, pitch: [-2, 1], gainDb: -3, atMs: [80, 130], durationMs: 1150, fadeInMs: 20, fadeOutMs: 400 })), [cc0('kitchen-sizzle', 'water_on_hot_pan_sizzle')(1, 300), cc0('kitchen-sizzle', 'water_on_hot_pan_sizzle')(2, 1200)].map(l => ({ ...l, pitch: [-2, 0], gainDb: -12, atMs: [40, 80], durationMs: 1000, fadeInMs: 60, fadeOutMs: 600 }))],
  ] },
  'teleport': { designs: [
    // Air is sucked in, it snaps, and the place where someone stood is empty.
    [[steam(1, 45, { reverse: true, durationMs: 420, pitch: [0, 1], pitchTo: [4, 6], highpassHz: 200, gainDb: -5, fadeInMs: 200, fadeOutMs: 5 }), steam(2, 40, { reverse: true, durationMs: 420, pitch: [0, 1], pitchTo: [4, 6], highpassHz: 200, gainDb: -5, fadeInMs: 200, fadeOutMs: 5 })], [flash(1, 14, { pitch: [1, 3], atMs: 414, highpassHz: 90, holdMs: 130, decayMs: 130 })], all([spark(1, 2), spark(2, 6), spark(3, 6)], { pitch: [-2, 1], gainDb: -7, atMs: 414 }), all([tarp(1, 200), tarp(2, 200)], { pitch: [4, 7], gainDb: -9, highpassHz: 400, atMs: 425, fadeInMs: 20, durationMs: 500, fadeOutMs: 350 })],
    // A cloth pulled off something fast, and the crack of its end.
    [all([tarp(1, 100), tarp(2, 100)], { pitch: [3, 4], pitchTo: [7, 9], highpassHz: 200, durationMs: 330, fadeInMs: 120, fadeOutMs: 10, gainDb: -4 }), all([whip(1, 4), whip(2, 5), whip(3, 3)], { pitch: [-2, 0], atMs: 320 }), all([swing(1, 60), swing(4, 30), swing(5, 20)], { pitch: [2, 4], gainDb: -4, atMs: 330 })],
    // A bowl's ring runs backwards and bends upward until glass-hard ice cracks it off.
    [all([tibetan(1, 3), tibetan(3, 3), tibetan(2, 3)], { reverse: true, durationMs: 520, pitch: [2, 3], pitchTo: [6, 7], gainDb: -3, highpassHz: 200, fadeInMs: 180, fadeOutMs: 4 }), all([iceDeep(1, 11), iceSharp(5, 11), iceSharp(9, 11)], { pitch: [-3, -1], atMs: 514 }), [vent(1, 0), vent(2, 420)].map(l => ({ ...l, pitch: [2, 4], gainDb: -5, atMs: 516, highpassHz: 300, holdMs: 120, decayMs: 160 })), [koshiNote(1, 0), koshiNote(6, 0)].map(l => ({ ...l, pitch: [2, 3], gainDb: -10, atMs: 520, fadeOutMs: 300 }))],
  ] },
  'rune-activate': { designs: [
    // A stone tile drops into place and the note in it wakes up.
    [all([sphere(1, 5), sphere(3, 6), sphere(4, 5)], { pitch: [-5, -3] }), all([cobble(1, 10), cobble(4, 15), cobble(5, 15)], { pitch: [-2, 0], gainDb: -2, atMs: [0, 2] }), [koshiNote(1, 0), koshiNote(2, 0), koshiNote(4, 0), koshiNote(7, 0)].map(l => ({ ...l, pitch: [-5, -5], gainDb: -5, atMs: [70, 100], fadeInMs: 30, fadeOutMs: 250 })), [koshiNote(3, 0), koshiNote(5, 0), koshiNote(8, 0)].map(l => ({ ...l, pitch: [-5, -5], gainDb: -9, atMs: [170, 220], fadeInMs: 40, fadeOutMs: 350 }))],
    // A slab is pushed home, and a bowl's hum rises out of the rock.
    [[slab(1, 90), slab(2, 60), slab(4, 0), slab(6, 60)].map(l => ({ ...l, pitch: [-2, 0], gainDb: -2, durationMs: 420, fadeOutMs: 80 })), all([knock(1, 8), knock(2, 8), knock(4, 8)], { pitch: [-5, -3], atMs: 400 }), [tibetan(1, 3), tibetan(3, 3), tibetan(5, 3)].map(l => ({ ...l, pitch: [3, 4], gainDb: -4, atMs: 402, highpassHz: 180, durationMs: 1300, holdMs: 300, decayMs: 260, fadeOutMs: 300 }))],
    // Two knuckles on a hollow stone; the answer comes from inside it.
    [all([knock(3, 8), knock(5, 8)], { pitch: [-3, -1] }), all([knock(1, 8), knock(4, 8)], { pitch: [-6, -4], gainDb: 0, atMs: [150, 190] }), [chime('a4', 5), chime('e4', 5), chime('c5', 5)].map(l => ({ ...l, pitch: -5, gainDb: -7, atMs: [185, 200], fadeInMs: 20, holdMs: 180, decayMs: 170 })), all([shaken(5, 13), shaken(1, 26), shaken(2, 18)], { pitch: [-5, -4], gainDb: -12, atMs: [230, 270], fadeInMs: 60, durationMs: 420, fadeOutMs: 260 })],
  ] },
  'enchant': { designs: [
    // A crystal bell shaken twice, and one tuned rod rings under it as the light settles.
    [[shaken(1, 26), shaken(2, 18), shaken(3, 130), shaken(4, 48), shaken(5, 13)].map(l => ({ ...l, pitch: [-2, 1] })), [koshiNote(1, 0), koshiNote(3, 0), koshiNote(6, 0), koshiNote(7, 0)].map(l => ({ ...l, gainDb: -2, pitch: [0, 2], atMs: [0, 10] })), [koshi(1, 0), koshi(4, 0)].map(l => ({ ...l, gainDb: -7, pitch: 0, atMs: [230, 300], durationMs: 1300, fadeOutMs: 600 }))],
    // Three hand bells climb one chord close together and a crystal bell trembles over the top one.
    [[bell('c1'), bell('e1')], [bell('g1', { atMs: [70, 95], gainDb: -1 })], [bell('c1', { atMs: [150, 190], pitch: 12 }), bell('e1', { atMs: [150, 190], pitch: 12 })], all([shaken(2, 18), shaken(3, 130), shaken(5, 13)], { pitch: [-1, 2], gainDb: -5, atMs: [165, 215] }), [koshi(1, 0), koshi(4, 0)].map(l => ({ ...l, gainDb: -10, pitch: 0, atMs: [200, 260], durationMs: 1300, fadeOutMs: 700 }))],
    // Air drawn in backwards through a set of rods, then a clean strike.
    [all([2, 3, 7, 8].map(n => koshiNote(n, 0)), { reverse: true, durationMs: 420, pitch: [1, 3], gainDb: -5, fadeInMs: 120, fadeOutMs: 4 }), [glass(6), glass(7)].map(l => ({ ...l, atMs: 415, gainDb: -3 })), all([1, 2, 5, 8].map(n => koshi(n, 0)), { pitch: [2, 4], atMs: 415, durationMs: 1300, fadeOutMs: 700 })],
  ] },
  'spider-skitter': { designs: [
    // Claws on smooth rock, eight legs, running off in one burst.
    [...contacts(claws, [[0, -2], [52, -6], [91], [140, -4], [178, -1], [226, -7], [262, -2], [305], [350, -5], [388, -2], [437, -6], [470, -1], [516, -4], [561, -3], [612, -8], [655, -5], [713, -9], [768, -7]], { pitch: [-4, 1], highpassHz: 500, holdMs: 40, decayMs: 25 }),
      [scamper(1, 60), scamper(4, 100), scamper(6, 200)].map(l => ({ ...l, pitch: [4, 7], gainDb: -12, highpassHz: 500, durationMs: 780, fadeInMs: 30, fadeOutMs: 180 }))],
    // Hard legs on wood: a dash, a dead stop, three more steps.
    contacts(nails, [[0, -1], [44, -5], [78, -2], [119], [151, -4], [192, -1], [229, -6], [268], [301, -3], [346, -1], [380, -5], [424, -3], [592, -4], [646, -1], [705, -5]], { pitch: [-3, 2], highpassHz: 300 }),
    // A big one: legs as hard as horn, in pairs, each with the click of the claw at its tip.
    [...contacts(horns, [[0], [96, -3], [171, -1], [262, -4], [333], [429, -2], [498, -3], [588, -1], [667, -5], [752, -4]], { pitch: [-2, 2], highpassHz: 250, durationMs: 85, holdMs: 30, decayMs: 24, fadeOutMs: 20 }), ...contacts(claws, [[24, -4], [118, -7], [193, -3], [287, -6], [357, -4], [450, -7], [523, -5], [611, -4], [690, -8], [774, -7]], { pitch: [-5, -2], highpassHz: 500, holdMs: 40, decayMs: 25 })],
  ] },
  'insect-chitter': { designs: [
    // A grasshopper snapping its wings, slowed down until it is as big as a dog.
    [all([2, 4, 8, 9, 10].map(n => hopper(n, 0)), { pitch: [-10, -8], highpassHz: 250 }), all([3, 6, 7, 11, 13].map(n => hopper(n, 0)), { pitch: [-6, -4], gainDb: -6, atMs: [330, 520], highpassHz: 300 })],
    // An elephant beetle rubbing its wing case, slowed to a dry creaking shriek.
    [[beetle(1, 0, { pitch: [-13, -11], durationMs: 620, fadeOutMs: 60 }), beetle(2, 0, { pitch: [-14, -11], fadeOutMs: 60 })], all([3, 6, 7, 11, 13].map(n => hopper(n, 0)), { pitch: [-8, -6], gainDb: -2, atMs: [540, 660], highpassHz: 300 })],
    // Mouthparts clicking against each other: a dry rattle slowed until it can almost be counted, in two bursts.
    [[rattler(1, 0), rattler(1, 700), rattler(2, 400), rattler(2, 1100), rattler(3, 0)].map(l => ({ ...l, pitch: [-15, -12], durationMs: [420, 560], fadeOutMs: 40 })), [rattler(1, 300), rattler(2, 0), rattler(2, 800), rattler(3, 200)].map(l => ({ ...l, pitch: [-11, -9], atMs: [540, 640], durationMs: [260, 380], fadeOutMs: 40, gainDb: -3 }))],
  ] },
  'magic-shield': { designs: [
    // Something rushes up and closes with a clang: a singing bowl under a steel plate.
    [all([tarp(1, 60), tarp(2, 80)], { pitch: [4, 6], durationMs: 300, fadeOutMs: 60, gainDb: -7, highpassHz: 250 }), all([disk(3, 8), disk(6, 9), disk(7, 8), disk(1, 6)], { pitch: [-5, -3], atMs: 190 }), [tibetan(1, 3), tibetan(2, 3), tibetan(3, 3)].map(l => ({ ...l, pitch: [7, 9], atMs: 190, gainDb: -2, highpassHz: 200, holdMs: 420, decayMs: 260 }))],
    // Ice locking over a lake rings like this: one note that shoots away.
    [[cc0('weather-ice', 'ice_lake_ring')(1, 6), cc0('weather-ice', 'ice_lake_ring')(2, 6)].map(l => ({ ...l, pitch: [-4, -2] })), all([iceDeep(1, 11), iceDeep(5, 10), iceDeep(8, 11)], { pitch: [-4, -2], gainDb: -4 }), [bell('c1'), bell('e1'), bell('g1')].map(l => ({ ...l, pitch: [-9, -8], gainDb: -4, holdMs: 380, decayMs: 240 })), [tibetan(5, 3), tibetan(4, 3)].map(l => ({ ...l, pitch: [11, 13], gainDb: -7, highpassHz: 250, holdMs: 380, decayMs: 240 }))],
    // A crackle of current, and the plate it runs into sings.
    [[discharge(2, 200), discharge(1, 200)].map(l => ({ ...l, pitch: [0, 2], gainDb: -7, durationMs: 260, fadeInMs: 60, fadeOutMs: 20, highpassHz: 400 })), all([spark(1, 2), spark(3, 6), spark(4, 2)], { pitch: [-3, 0], gainDb: -4, atMs: 245 }), [cc0('kitchen-pan-hit', 'long_ringing_pan')(1, 7, { pitch: [2, 4], atMs: 246, holdMs: 420, decayMs: 280 })], all([tibetan(1, 3), tibetan(3, 3)], { pitch: [4, 5], atMs: 246, gainDb: -6, highpassHz: 200, holdMs: 380, decayMs: 260 })],
  ] },
  'curse': { designs: [
    // A singing bowl struck hard and slowed, with its own shadow a tritone below; a throat breathes in it.
    [all([tibetan(1, 3), tibetan(3, 3)], { pitch: [-4, -3], holdMs: 700, decayMs: 380 }), all([tibetan(2, 3), tibetan(4, 3)], { pitch: [-10, -9], gainDb: -3, atMs: [6, 14], holdMs: 700, decayMs: 380 }), all([gravel(1, 20), gravel(2, 60)], { pitch: [-11, -9], gainDb: -7, highpassHz: 160, atMs: [30, 80], fadeInMs: 120, fadeOutMs: 500, durationMs: 1500 })],
    // Hand bells pushed far below where they belong, and a cold draught.
    [[bell('as1'), bell('fs1'), bell('gs1')].map(l => ({ ...l, pitch: [-16, -14], holdMs: 700, decayMs: 380 })), [bell('e1'), bell('c1'), bell('d1')].map(l => ({ ...l, pitch: [-16, -14], gainDb: -2, atMs: [90, 150], holdMs: 700, decayMs: 380 })), [crackWind(2, 460), crackWind(1, 6050)].map(l => ({ ...l, pitch: [-7, -5], gainDb: -5, highpassHz: 200, durationMs: 1500, fadeInMs: 60, fadeOutMs: 800 }))],
    // A gong made to groan, a sheet of metal dropped on top of it.
    [[cc0('metal-sheet', 'metal_sheet_hit')(1, 9), cc0('metal-sheet', 'metal_sheet_hit')(3, 11), cc0('metal-sheet', 'metal_sheet_hit')(5, 12)].map(l => ({ ...l, pitch: [-4, -2] })), [gong(1, 200), gong(1, 1700), gong(2, 300), gong(2, 1500), gong(2, 2500)].map(l => ({ ...l, pitch: [2, 4], gainDb: -5, atMs: [5, 25], fadeInMs: 40, durationMs: 1700, fadeOutMs: 900 })), all([pig(12, 100), pig(8, 60), pig(18, 60)], { pitch: [-12, -10], gainDb: -10, highpassHz: 300, atMs: [120, 260], fadeInMs: 80, fadeOutMs: 300 })],
  ] },
  'summon': { designs: [
    // A rockfall runs backwards into one blow, and something is standing there, breathing.
    [[cliff(1, 480), cliff(2, 500)].map(l => ({ ...l, reverse: true, durationMs: 900, pitch: [-2, 0], gainDb: -3, fadeInMs: 350, fadeOutMs: 6 })), [cinder(2, 9, { pitch: [-6, -4], atMs: 902 })], [firework(1, 14, { pitch: [-7, -5], atMs: 903, gainDb: -2, holdMs: 420, decayMs: 260 })], all([buffaloBreath(1, 0), buffaloBreath(4, 0), cowBreath(5, 0)], { pitch: [-6, -4], gainDb: -8, atMs: [1220, 1320] })],
    // A bowl's ring gathers out of nothing, faster and faster, and the ground takes the weight.
    [all([tibetan(1, 3), tibetan(3, 3), tibetan(2, 3)], { reverse: true, durationMs: 1000, pitch: [-5, -4], gainDb: -3, fadeInMs: 500, fadeOutMs: 5 }), [steam(1, 45), steam(2, 40)].map(l => ({ ...l, reverse: true, durationMs: 700, atMs: 300, pitch: [-3, -2], pitchTo: [1, 3], gainDb: -5, fadeInMs: 450, fadeOutMs: 5, highpassHz: 120 })), [crack(0, 5, { pitch: [-6, -4], atMs: 1002, holdMs: 380, decayMs: 240 })], [rockFall(0, 0, { pitch: [-6, -4], atMs: 1002, gainDb: -2 })], [lionLow(5, 20), lionLow(4, 100), cough(6, 25)].map(l => ({ ...l, pitch: [-5, -3], gainDb: -9, atMs: [1300, 1400], fadeInMs: 40, highpassHz: 110 }))],
    // A gong groans louder and louder until fire bursts through the floor.
    [[gong(1, 1500), gong(2, 200), gong(2, 1700)].map(l => ({ ...l, pitch: [1, 2], pitchTo: [4, 5], durationMs: 1150, fadeInMs: 800, fadeOutMs: 8, gainDb: -3 })), [mortar(4, 28), mortar(6, 14), mortar(7, 15)].map(l => ({ ...l, pitch: [-6, -4], atMs: 1142, holdMs: 350, decayMs: 200 })), [spray(4, 60), spray(7, 60), spray(18, 60)].map(l => ({ ...l, pitch: [-5, -3], atMs: 1148, gainDb: -3 }))],
  ] },
};
