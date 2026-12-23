// Animals. Every layer is a real recording of that animal at its own pitch, and a second call comes from the same animal (one terrier's yap is followed by another terrier's growl).
// Times in ms point just before the call named in the comment.
const from = pack => (id, startMs = 0, options) => ({ source: `cc0/animals-${pack}/${id}.flac`, startMs, ...options });
const dog = from('dog');
const horse = from('horse');
const cat = from('cat');
const cow = from('cow');
const sheep = from('sheep');
const goat = from('goat');
const pig = from('pig');
const donkey = from('donkey');
const hen = from('chicken');
const wolf = from('wolf');
const bear = from('bear');
const lion = from('lion');
const elephant = from('elephant');
const ape = from('monkey');
const rat = from('rat');
const bat = from('bat');
const frog = from('frog');
const snake = from('rattlesnake');
const bee = from('bee');
const fly = from('fly');
const insect = from('insect');
const turkey = from('turkey');
const tiger = from('tiger');
const seaLion = from('sea-lion');
const fox = from('fox');

// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));
// Enough drift that a repeat is never exact, too little to change the size of the animal.
const near = [-0.3, 0.3];
const call = (pool, settings) => all(pool, { pitch: near, ...settings });
// Loop beds run a second past the loop, where the render folds them back onto the start.
const bed = (loopMs, pool, settings) => all(pool, { durationMs: loopMs + 1100, fadeInMs: 20, fadeOutMs: 20, ...settings });

// A walking horse puts its feet down one at a time, evenly, with the front pair a little louder. Each step is another real hoof fall.
// The steps run on past the loop in the same places, so the walk doesn't stumble at the seam.
const drift = [0, 14, -9, 6, -12, 10, 3, -7, 12, -4, 8, -14, 5, -8, 11, -3];
const walk = (hooves, beatMs, beats, settings) => Array.from({ length: beats + Math.ceil(1200 / beatMs) }, (_, i) => [0, 5, 11].map(skip => ({
  ...hooves[(i % beats * 7 + skip) % hooves.length], atMs: 40 + i * beatMs + drift[i % beats % drift.length], gainDb: i % 2 ? [-5, -2] : [-2, 0], pitch: [-0.4, 0.4], ...settings,
})));
const shod = ['01', '02', '03', '04', '06', '07', '08', '09', '10', '11', '12', '13', '16'].map(n => horse(`shod_hoof_on_stone_${n}`, 0));

// A gallop is one four-beat stride and a gap, over and over. Every stride is a real one from the same ride.
const stride = (takes, beatMs, beats, settings) => Array.from({ length: beats + Math.ceil(1200 / beatMs) }, (_, i) => [0, 3, 7].map(skip => ({
  ...takes[(i % beats * 5 + skip) % takes.length], atMs: i * beatMs, gainDb: [-2, 0], ...settings,
})));
const dirt = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13'].map(n => horse(`gallop_dirt_stride_${n}`, 0));
const grass = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'].map(n => horse(`gallop_stride_${n}`, 0));

export default {
  'dog-bark': { designs: [
    // Labrador: one full bark, then another.
    [
      call([dog('labrador_bark_01', 0), dog('labrador_bark_03', 28)], { durationMs: 560, fadeOutMs: 200, gainDb: 0 }),
      call([dog('labrador_bark_02', 22)], { atMs: [430, 560], durationMs: 740, fadeOutMs: 200, gainDb: [-3, -1] }),
    ],
    // A small terrier: one sharp yap with the growl it starts from.
    [
      call([dog('jack_russell_bark', 60), dog('jack_russell_bark', 95)], { durationMs: 560, fadeOutMs: 200, gainDb: 0 }),
      call([dog('jack_russell_growl_05', 480), dog('jack_russell_growl_07', 60), dog('jack_russell_growl_08', 300)], { atMs: [330, 420], durationMs: [380, 520], fadeInMs: 60, fadeOutMs: 220, gainDb: [-15, -11] }),
    ],
    // A wolfhound at close range: two hard barks.
    [
      call([dog('wolfhound_bark_01', 5), dog('wolfhound_bark_02', 3)], { durationMs: 340, fadeOutMs: 120, gainDb: 0 }),
      call([dog('wolfhound_bark_03', 3), dog('wolfhound_bark_04', 8)], { atMs: [370, 480], durationMs: 340, fadeOutMs: 120, gainDb: [-2, 0] }),
    ],
    // A mid-sized dog: three quick barks.
    [
      call([dog('close_dog_bark_01', 40), dog('close_dog_bark_03', 15)], { durationMs: 290, fadeOutMs: 100, gainDb: [-2, -1] }),
      call([dog('close_dog_bark_02', 12), dog('close_dog_bark_07', 12)], { atMs: [235, 290], durationMs: 290, fadeOutMs: 100, gainDb: 0 }),
      call([dog('close_dog_bark_05', 15), dog('close_dog_bark_06', 15)], { atMs: [540, 660], durationMs: 290, fadeOutMs: 100, gainDb: [-3, -1] }),
    ],
    // A mixed breed: a huff through closed lips, then the bark.
    [
      call([dog('mixed_breed_bark_02', 40), dog('mixed_breed_bark_03', 45)], { durationMs: 500, fadeOutMs: 150, gainDb: 0 }),
      call([dog('mixed_breed_bark_01', 12), dog('mixed_breed_bark_04', 65)], { atMs: [560, 700], durationMs: 320, fadeOutMs: 120, gainDb: [-2, 0] }),
    ],
    // A small lapdog: two yaps.
    [
      call([dog('small_dog_bark_01', 5)], { durationMs: 390, fadeOutMs: 200, gainDb: 0 }),
      call([dog('small_dog_bark_02', 0)], { atMs: [360, 450], durationMs: 420, fadeOutMs: 220, gainDb: [-2, 0] }),
    ],
  ] },
  'dog-growl': { designs: [
    // A terrier warning somebody off: one long growl, a breath, then a shorter one.
    [
      call([dog('jack_russell_growl_05', 60), dog('jack_russell_growl_03', 40), dog('jack_russell_growl_08', 60)], { durationMs: 1120, fadeInMs: 15, fadeOutMs: 180, gainDb: 0 }),
      call([dog('jack_russell_growl_04', 1100), dog('jack_russell_growl_06', 850), dog('jack_russell_growl_02', 1150)], { atMs: [1000, 1060], durationMs: 850, fadeInMs: 110, fadeOutMs: 200, gainDb: [-4, -2] }),
    ],
    // A shepherd cross: a deep throaty snarl that swells.
    [
      call([dog('shepherd_growl_04', 50), dog('shepherd_growl_01', 500)], { durationMs: 900, fadeInMs: 15, fadeOutMs: 200, gainDb: 0 }),
      call([dog('shepherd_growl_05', 60), dog('shepherd_growl_03', 480)], { atMs: [780, 830], durationMs: 850, fadeInMs: 90, fadeOutMs: 220, gainDb: [-3, -1] }),
    ],
    // A shih tzu: a low rattle in the throat.
    [
      call([dog('shih_tzu_growl', 10), dog('shih_tzu_growl', 150)], { durationMs: 900, fadeInMs: 15, fadeOutMs: 200, gainDb: 0 }),
    ],
  ] },
  'dog-whine': { designs: [
    // Two short hurt whimpers.
    [
      call([dog('short_whimper_01', 5), dog('short_whimper_02', 25), dog('short_whimper_04', 25)], { durationMs: 660, fadeOutMs: 200, gainDb: 0 }),
      call([dog('short_whimper_03', 30), dog('short_whimper_05', 25)], { atMs: [600, 760], durationMs: 560, fadeOutMs: 260, gainDb: [-5, -3] }),
    ],
    // One long whine that climbs.
    [
      call([dog('rising_whine', 700), dog('rising_whine', 580)], { durationMs: 1480, fadeInMs: 60, fadeOutMs: 320, gainDb: 0 }),
    ],
    // A shepherd begging at the door: a high whine and an answer.
    [
      call([dog('white_shepherd_whine_04', 50), dog('white_shepherd_whine_03', 800)], { durationMs: 640, fadeInMs: 10, fadeOutMs: 120, gainDb: 0 }),
      call([dog('white_shepherd_whine_01', 210)], { atMs: [700, 850], durationMs: 1100, fadeInMs: 20, fadeOutMs: 250, gainDb: [-4, -2] }),
    ],
  ] },
  'horse-neigh': { designs: [
    // A full neigh and the shorter calls it breaks into.
    [
      call([horse('long_neigh_02', 40)], { durationMs: 2100, fadeOutMs: 80, gainDb: 0 }),
      call([horse('long_neigh_02', 2130)], { atMs: [2110, 2200], durationMs: 760, fadeInMs: 10, fadeOutMs: 150, gainDb: [-5, -3] }),
    ],
    // A sharp whinny that drops into a flutter.
    [
      call([horse('whinny_01', 20)], { durationMs: 1180, fadeOutMs: 150, gainDb: 0 }),
    ],
    // A horse calling across the yard.
    [
      call([horse('whinny_04', 40), horse('whinny_03', 200), horse('whinny_05', 20)], { durationMs: 1250, fadeOutMs: 250, gainDb: 0 }),
    ],
  ] },
  'horse-snort': { designs: [
    // A long blow through loose lips.
    [
      call([horse('snort_04', 25), horse('snort_01', 70)], { durationMs: 630, fadeOutMs: 170, gainDb: 0 }),
    ],
    // Another horse: two soft puffs, one after the other.
    [
      call([horse('soft_blow_01', 0)], { durationMs: 490, fadeOutMs: 60, highpassHz: 90, gainDb: 0 }),
      call([horse('soft_blow_02', 40)], { atMs: [520, 640], durationMs: 480, fadeInMs: 20, fadeOutMs: 60, highpassHz: 90, gainDb: [-3, 0] }),
    ],
    // A third horse: one short, wet snort.
    [
      call([horse('snort_06', 0), horse('snort_07', 10)], { durationMs: 440, fadeOutMs: 120, gainDb: 0 }),
    ],
    // A breath first, then the blow.
    [
      call([horse('snort_05', 510), horse('snort_02', 60)], { durationMs: 530, fadeInMs: 20, fadeOutMs: 110, gainDb: 0 }),
    ],
    // A horse in a field, blowing out hard.
    [
      call([horse('relaxed_blow_01', 90), horse('relaxed_blow_02', 90)], { durationMs: 490, fadeOutMs: 160, highpassHz: 90, gainDb: 0 }),
    ],
  ] },
  'cow-moo': { designs: [
    // One long full moo from a cow close by.
    [
      call([cow('loud_moo_01', 40)], { durationMs: 2300, fadeOutMs: 250, gainDb: 0 }),
    ],
    // An upset cow: two short bellows.
    [
      call([cow('angry_moo_05', 60), cow('angry_moo_07', 80), cow('angry_moo_09', 120)], { durationMs: 800, fadeInMs: 10, fadeOutMs: 160, gainDb: 0 }),
      call([cow('angry_moo_06', 40), cow('angry_moo_08', 110)], { atMs: [900, 1080], durationMs: 800, fadeInMs: 10, fadeOutMs: 160, gainDb: [-2, 0] }),
    ],
    // Another cow, a rising call that opens up.
    [
      call([cow('loud_moo_02', 580)], { durationMs: 2540, fadeInMs: 60, fadeOutMs: 250, gainDb: 0 }),
    ],
    // The upset cow again, one drawn-out call.
    [
      call([cow('angry_moo_03', 80), cow('angry_moo_02', 60)], { durationMs: 1700, fadeInMs: 20, fadeOutMs: 200, gainDb: 0 }),
    ],
  ] },
  'sheep-baa': { designs: [
    // One ewe close to the microphone.
    [
      call([sheep('farm_baa_03', 40), sheep('farm_baa_06', 130), sheep('farm_baa_05', 50)], { durationMs: 1220, fadeOutMs: 150, gainDb: 0 }),
    ],
    // A deeper sheep in a barn, with a shorter answer.
    [
      call([sheep('barn_baa_01', 400)], { durationMs: 1150, fadeInMs: 15, fadeOutMs: 150, gainDb: 0 }),
      call([sheep('barn_baa_02', 280)], { atMs: [1250, 1450], durationMs: 900, fadeInMs: 15, fadeOutMs: 150, gainDb: [-4, -2] }),
    ],
    // One sheep calling in the middle of a flock.
    [
      call([sheep('flock_baa_01', 40), sheep('flock_baa_02', 80)], { durationMs: 1650, fadeInMs: 20, fadeOutMs: 200, gainDb: 0 }),
    ],
  ] },
  'goat-bleat': { designs: [
    // One loud bleat, then a shakier one.
    [
      call([goat('barn_bleat_01', 60)], { durationMs: 880, fadeOutMs: 120, gainDb: 0 }),
      call([goat('barn_bleat_02', 60)], { atMs: [980, 1160], durationMs: 880, fadeOutMs: 120, gainDb: [-3, -1] }),
    ],
    // A baby goat, high and broken.
    [
      call([goat('baby_bleat_05', 40), goat('baby_bleat_03', 60), goat('baby_bleat_01', 20)], { durationMs: 740, fadeOutMs: 150, highpassHz: 150, gainDb: 0 }),
    ],
    // A cheerful goat in a barn: a long laughing bleat.
    [
      call([goat('loud_bleat_02', 5), goat('loud_bleat_01', 5)], { durationMs: 1700, fadeOutMs: 150, gainDb: 0 }),
    ],
    // A kid calling for its mother.
    [
      call([goat('kid_bleat_03', 60), goat('kid_bleat_02', 60)], { durationMs: 1250, fadeOutMs: 200, highpassHz: 180, gainDb: 0 }),
    ],
  ] },
  'pig-grunt': { designs: [
    // A big pig in a barn: a grunt, then another.
    [
      call([pig('barn_grunt_01', 18), pig('barn_grunt_06', 20), pig('barn_grunt_10', 115), pig('barn_grunt_07', 25)], { durationMs: 560, fadeOutMs: 200, gainDb: 0 }),
      call([pig('barn_grunt_02', 18), pig('barn_grunt_11', 30), pig('barn_grunt_09', 20)], { atMs: [420, 560], durationMs: 560, fadeOutMs: 200, gainDb: [-4, -1] }),
    ],
    // One deep, rolling grunt.
    [
      call([pig('deep_grunt_01', 15)], { durationMs: 1100, fadeOutMs: 250, gainDb: 0 }),
    ],
    // A younger pig, half grunt and half squeal.
    [
      call([pig('pig_squeal_grunt_01', 12)], { durationMs: 760, fadeOutMs: 150, gainDb: 0 }),
    ],
  ] },
  'donkey-bray': { designs: [
    // Hee-haw, hee-haw, close by.
    [
      call([donkey('field_bray_01', 10), donkey('field_bray_02', 1650)], { durationMs: 2250, fadeOutMs: 120, gainDb: 0 }),
    ],
    // The long rising bray that tips over into the low haw.
    [
      call([donkey('morning_bray_03', 60), donkey('morning_bray_01', 700)], { durationMs: 2800, fadeOutMs: 200, gainDb: 0 }),
    ],
    // A donkey in the mountains, wheezing in and honking out.
    [
      call([donkey('mountain_bray_01', 20), donkey('mountain_bray_02', 40), donkey('mountain_bray_01', 1080)], { durationMs: 1980, fadeOutMs: 120, gainDb: 0 }),
    ],
    // One long haw, then the wheeze back in.
    [
      call([donkey('enclosure_bray_01', 30), donkey('enclosure_bray_02', 250)], { durationMs: 2420, fadeOutMs: 100, gainDb: 0 }),
    ],
  ] },
  'chicken-cluck': { designs: [
    // A hen: bu-bu-bukAAAK, and a few soft clucks after it.
    [
      call([hen('hen_cackle_02', 540), hen('hen_cackle_03', 340), hen('hen_cackle_07', 380), hen('hen_cackle_05', 720)], { durationMs: [1150, 1250], fadeInMs: 4, fadeOutMs: 150, gainDb: 0 }),
    ],
    // An alarm call: buk, buk-bukAAAW, buk.
    [
      call([hen('alarm_cluck_01', 5)], { durationMs: 1050, fadeOutMs: 200, gainDb: 0 }),
    ],
    // Another hen, very close: buk, buk, bukAAAK.
    [
      call([hen('barnyard_cackle_01', 440), hen('barnyard_cackle_01', 685)], { durationMs: 1350, fadeOutMs: 250, gainDb: 0 }),
    ],
  ] },
  'wolf-howl': { designs: [
    // A lone wolf in open country.
    [
      call([wolf('lone_howl_03', 30), wolf('lone_howl_01', 30)], { durationMs: 4800, fadeOutMs: 1500, gainDb: 0 }),
    ],
    // A whole pack close by, howling over each other.
    [
      call([wolf('wolf_pack_howl_01', 60), wolf('wolf_pack_howl_03', 100)], { durationMs: 5000, fadeInMs: 200, fadeOutMs: 1500, gainDb: 0 }),
    ],
    // Wolves answering each other across a valley.
    [
      call([wolf('valley_howls_01', 60), wolf('valley_howls_02', 250)], { durationMs: 4400, fadeInMs: 60, fadeOutMs: 1200, highpassHz: 120, lowpassHz: 5000, gainDb: 0 }),
    ],
  ] },
  'bear-growl': { designs: [
    // A grizzly over its food: a long growl that breaks open.
    [
      call([bear('grizzly_growl_01', 1500), bear('grizzly_growl_01', 1900)], { durationMs: 2500, fadeInMs: 60, fadeOutMs: 350, highpassHz: 110, gainDb: 0 }),
    ],
    // Another grizzly right at you: an open-mouthed roar.
    [
      call([bear('grizzly_yell_01', 60)], { durationMs: 1600, fadeInMs: 20, fadeOutMs: 200, gainDb: 0 }),
    ],
    // Deep in the chest, a slow rumbling growl.
    [
      call([bear('grizzly_rumble_01', 60), bear('grizzly_rumble_01', 420)], { durationMs: 2000, fadeInMs: 30, fadeOutMs: 350, highpassHz: 160, gainDb: 0 }),
    ],
    // A growl that swells into a roar and snaps off.
    [
      call([bear('grizzly_yell_03', 350)], { durationMs: 1850, fadeInMs: 60, fadeOutMs: 100, gainDb: 0 }),
    ],
  ] },
  'lion-roar': { designs: [
    // A full roar at night, close to the bars.
    [
      call([lion('night_roar_05', 420), lion('night_roar_06', 120), lion('night_roar_07', 560)], { durationMs: 1950, fadeInMs: 15, fadeOutMs: 250, gainDb: 0 }),
    ],
    // Another lion: a deep bellow and the start of the next. The same take again without its low end keeps the throat in it.
    [
      call([lion('zoo_bellow_04', 40)], { durationMs: 1750, fadeInMs: 10, fadeOutMs: 250, gainDb: 0, pitch: 0 }),
      call([lion('zoo_bellow_04', 40)], { durationMs: 1750, fadeInMs: 10, fadeOutMs: 250, highpassHz: 450, gainDb: -4, pitch: 0 }),
    ],
    // A third lion: a short roar thrown out hard.
    [
      call([lion('old_lion_roar_03', 70), lion('old_lion_roar_01', 100), lion('old_lion_roar_06', 60), lion('old_lion_roar_02', 100)], { durationMs: 1150, fadeInMs: 10, fadeOutMs: 250, gainDb: 0 }),
    ],
    // The long one, further off in the same night.
    [
      call([lion('night_roar_08', 10)], { durationMs: 2100, fadeOutMs: 250, gainDb: 0 }),
    ],
    // The bellowing lion again, one longer call.
    [
      call([lion('zoo_bellow_03', 40)], { durationMs: 1800, fadeInMs: 10, fadeOutMs: 250, gainDb: 0, pitch: 0 }),
      call([lion('zoo_bellow_03', 40)], { durationMs: 1800, fadeInMs: 10, fadeOutMs: 250, highpassHz: 450, gainDb: -4, pitch: 0 }),
    ],
  ] },
  'elephant-trumpet': { designs: [
    // One full trumpet.
    [
      call([elephant('trumpet_02', 40)], { durationMs: 1900, fadeOutMs: 300, gainDb: 0 }),
    ],
    // Another elephant in a herd, short and brassy.
    [
      call([elephant('herd_trumpet_05', 60), elephant('herd_trumpet_04', 25), elephant('herd_trumpet_03', 45)], { durationMs: 1100, fadeOutMs: 350, gainDb: 0 }),
    ],
    // A rough, angry blast.
    [
      call([elephant('short_trumpet_02', 60), elephant('short_trumpet_05', 60), elephant('short_trumpet_03', 60)], { durationMs: 1150, fadeOutMs: 200, gainDb: 0 }),
    ],
    // Two blasts, the second smaller.
    [
      call([elephant('trumpet_03', 60)], { durationMs: 1400, fadeOutMs: 250, gainDb: 0 }),
      call([elephant('trumpet_04', 250)], { atMs: [1400, 1550], durationMs: 1550, fadeOutMs: 250, gainDb: [-3, -1] }),
    ],
  ] },
  'cat-hiss': { designs: [
    // A long hiss through bared teeth.
    [
      call([cat('hiss_03', 50), cat('hiss_05', 40), cat('hiss_06', 60)], { durationMs: 820, fadeInMs: 8, fadeOutMs: 150, highpassHz: 150, gainDb: 0 }),
    ],
    // Another cat, short: one quick hiss and it backs off. In two pieces, to leave out a click in the recording.
    [
      call([cat('hiss_01', 30)], { durationMs: 262, fadeInMs: 3, fadeOutMs: 14, highpassHz: 120, gainDb: 0 }),
      call([cat('hiss_01', 300)], { atMs: 248, durationMs: 185, fadeInMs: 14, fadeOutMs: 110, highpassHz: 120, gainDb: 0 }),
    ],
    // A third cat, rougher, half a growl in it.
    [
      call([cat('hiss_02', 90)], { durationMs: 760, fadeOutMs: 200, gainDb: 0 }),
    ],
    // The same cat spitting at another one. In two pieces, to leave out a click.
    [
      call([cat('angry_spit_01', 90)], { durationMs: 202, fadeOutMs: 10, highpassHz: 150, lowpassHz: 8000, gainDb: 0 }),
      call([cat('angry_spit_01', 301)], { atMs: 192, durationMs: 510, fadeInMs: 10, fadeOutMs: 150, highpassHz: 150, lowpassHz: 8000, gainDb: 0 }),
    ],
  ] },
  'cat-angry': { designs: [
    // It lashes out with a shriek that turns into a long low howl.
    [
      call([cat('attack_howl_01', 40)], { durationMs: 2300, fadeInMs: 10, fadeOutMs: 500, highpassHz: 120, gainDb: 0 }),
    ],
    // Another cat: a rising yowl that ends in a spit.
    [
      call([cat('angry_yowl_01', 40)], { durationMs: 1200, fadeInMs: 20, fadeOutMs: 150, highpassHz: 150, lowpassHz: 6500, gainDb: 0 }),
      call([cat('angry_spit_01', 60)], { atMs: 1180, durationMs: 232, fadeInMs: 20, fadeOutMs: 10, highpassHz: 150, lowpassHz: 8000, gainDb: -1 }),
      call([cat('angry_spit_01', 301)], { atMs: 1402, durationMs: 510, fadeInMs: 10, fadeOutMs: 150, highpassHz: 150, lowpassHz: 8000, gainDb: -1 }),
    ],
    // A sharp howl, then a long one that sinks into a growl.
    [
      call([cat('howl_01', 150)], { durationMs: 860, fadeInMs: 20, fadeOutMs: 120, highpassHz: 150, gainDb: 0 }),
      call([cat('howl_02', 200)], { atMs: [820, 950], durationMs: 1500, fadeInMs: 60, fadeOutMs: 400, highpassHz: 150, gainDb: [-3, -1] }),
    ],
  ] },
  'monkey-screech': { designs: [
    // A small monkey, excited: rising squeals.
    [
      call([ape('monkey_squeals_04', 95), ape('monkey_squeals_02', 100), ape('monkey_squeals_01', 30)], { durationMs: [860, 960], fadeOutMs: 60, highpassHz: 250, gainDb: 0 }),
    ],
    // A chimp losing its temper: a run of screams.
    [
      call([ape('chimp_scream_02', 60), ape('chimp_scream_02', 680)], { durationMs: 1550, fadeOutMs: 150, highpassHz: 150, gainDb: 0 }),
    ],
    // A cornered monkey, two harsh squeals.
    [
      call([ape('monkey_distress_02', 30), ape('monkey_distress_04', 20), ape('monkey_distress_03', 30)], { durationMs: [980, 1080], fadeOutMs: 120, highpassHz: 200, gainDb: 0 }),
    ],
    // Another chimp: hoots that build into screams.
    [
      call([ape('chimp_hoots_01', 700)], { durationMs: 920, fadeOutMs: 40, highpassHz: 150, gainDb: [-4, -3] }),
      call([ape('chimp_scream_01', 40)], { atMs: 905, durationMs: 1400, fadeInMs: 10, fadeOutMs: 200, highpassHz: 150, gainDb: 0 }),
    ],
  ] },
  'rat-squeak': { designs: [
    // One loud squeak and a short one after it.
    [
      call([rat('pet_rat_squeak_10', 12), rat('pet_rat_squeak_04', 20), rat('pet_rat_squeak_07', 12)], { durationMs: 260, fadeOutMs: 40, highpassHz: 400, gainDb: 0 }),
      call([rat('pet_rat_squeak_06', 12), rat('pet_rat_squeak_02', 15), rat('pet_rat_squeak_08', 12)], { atMs: [250, 340], durationMs: 200, fadeOutMs: 30, highpassHz: 400, gainDb: [-6, -3] }),
    ],
    // A rat screaming at another one.
    [
      call([rat('rat_scream_01', 45), rat('rat_scream_02', 60)], { durationMs: 600, fadeOutMs: 250, highpassHz: 200, gainDb: 0 }),
    ],
    // A smaller rat: two thin squeaks.
    [
      call([rat('small_rat_squeak_02', 25), rat('small_rat_squeak_04', 20)], { durationMs: 260, fadeInMs: 4, fadeOutMs: 60, highpassHz: 1200, gainDb: 0 }),
      call([rat('small_rat_squeak_03', 35), rat('small_rat_squeak_01', 20)], { atMs: [380, 480], durationMs: 280, fadeInMs: 4, fadeOutMs: 60, highpassHz: 1200, gainDb: [-3, 0] }),
    ],
  ] },
  'bat-chirp': { designs: [
    // One bat close by: a short run of chirps.
    [
      call([bat('close_chirps_01', 950), bat('close_chirps_01', 1560), bat('close_chirps_02', 130)], { durationMs: [560, 760], fadeInMs: 4, fadeOutMs: 60, highpassHz: 1200, gainDb: 0 }),
    ],
    // A bat in a cave, scolding: a long buzzy chirp and a short one.
    [
      call([bat('cave_squeal_02', 3), bat('cave_squeal_08', 5), bat('cave_squeal_09', 5)], { durationMs: 700, fadeOutMs: 60, highpassHz: 900, gainDb: 0 }),
      call([bat('cave_squeal_01', 5), bat('cave_squeal_07', 5), bat('cave_squeal_10', 5)], { atMs: [800, 950], durationMs: 330, fadeOutMs: 40, highpassHz: 900, gainDb: [-4, -2] }),
    ],
    // Many bats under a temple roof, chittering at once.
    [
      call([bat('bat_colony_01', 500), bat('bat_colony_01', 2300), bat('bat_colony_01', 3300)], { durationMs: 1300, fadeInMs: 40, fadeOutMs: 300, highpassHz: 3500, gainDb: 0 }),
    ],
  ] },
  'frog-croak': { designs: [
    // A green frog: rib-bit.
    [
      call([frog('green_frog_croaks_05', 15), frog('green_frog_croaks_07', 15), frog('green_frog_croaks_01', 20)], { durationMs: 1150, fadeOutMs: 250, gainDb: 0 }),
    ],
    // A tree frog: co-kee.
    [
      call([frog('coqui_call_01', 40)], { durationMs: 880, fadeOutMs: 200, gainDb: 0 }),
    ],
    // A banjo frog: bonk, and again.
    [
      call([frog('banjo_frog_bonk_01', 12)], { durationMs: 560, fadeOutMs: 250, highpassHz: 150, gainDb: 0 }),
      call([frog('banjo_frog_bonk_02', 25)], { atMs: [560, 720], durationMs: 560, fadeOutMs: 250, highpassHz: 150, gainDb: [-3, -1] }),
    ],
  ] },
  'rattlesnake': { designs: [
    // A dry rattle right in front of you, every shake a crisp tick.
    [
      call([snake('dry_rattle_01', 20), snake('dry_rattle_01', 120)], { durationMs: 1750, fadeInMs: 60, fadeOutMs: 350, gainDb: 0 }),
      call([snake('dry_rattle_02', 60), snake('dry_rattle_02', 180)], { durationMs: 1700, fadeInMs: 60, fadeOutMs: 350, gainDb: [-3, -1] }),
      call([snake('rattle_01', 200), snake('rattle_01', 2900)], { durationMs: 1800, fadeInMs: 80, fadeOutMs: 400, gainDb: [-4, -3] }),
    ],
    // Another snake: a steady rattle, then it strikes with a hiss.
    [
      call([snake('rattle_02', 300), snake('rattle_02', 3100), snake('rattle_03', 300)], { durationMs: 1500, fadeInMs: 80, fadeOutMs: 300, gainDb: [-3, -1] }),
      call([snake('hiss_strike_02', 5), snake('hiss_strike_04', 5), snake('hiss_strike_03', 60)], { atMs: [1150, 1350], durationMs: 760, fadeOutMs: 150, gainDb: 0 }),
    ],
    // A long angry hiss with the tail shaking under it.
    [
      call([snake('hiss_strike_01', 8)], { durationMs: 2100, fadeOutMs: 200, gainDb: 0 }),
      call([snake('dry_rattle_02', 300), snake('dry_rattle_01', 200)], { atMs: [200, 350], durationMs: 1650, fadeInMs: 60, fadeOutMs: 300, gainDb: [-5, -3] }),
    ],
  ] },
  'horse-walk': { loopMs: 9000, designs: [
    // Iron shoes on paving, a calm four-beat walk.
    walk(shod, 300, 30, { durationMs: 200, fadeOutMs: 60, highpassHz: 90 }),
    // A horse clip-clopping downhill on a hard road.
    [
      bed(9000, [horse('clip_clop_downhill_01', 0), horse('clip_clop_downhill_01', 730)], { gainDb: 0 }),
    ],
    // One horse in a street.
    [
      bed(9000, [horse('walk_on_street_01', 570)], { gainDb: 0, highpassHz: 60 }),
    ],
  ] },
  'horse-gallop': { loopMs: 8000, designs: [
    // A horse on a dirt track: ba-da-dum, ba-da-dum, every hoof clear.
    stride(dirt, 8000 / 15, 15, { durationMs: 550, fadeInMs: 4, fadeOutMs: 60, highpassHz: 50 }),
    // Turf, with the thud and swish of every stride.
    stride(grass, 500, 16, { durationMs: 575, fadeInMs: 25, fadeOutMs: 70, highpassHz: 60 }),
  ] },
  'dog-pant': { loopMs: 10000, designs: [
    // A dog right next to you, quick and light.
    [
      [dog('crisp_panting_01', 1430, { durationMs: 6420, fadeInMs: 5, fadeOutMs: 400, gainDb: 0 })],
      [dog('crisp_panting_02', 190, { atMs: 6020, durationMs: 5080, fadeInMs: 400, fadeOutMs: 20, gainDb: 0 })],
    ],
    // A retriever, deeper and faster.
    [
      bed(10000, [dog('retriever_panting_03', 2250)], { gainDb: 0, highpassHz: 60 }),
    ],
    // A beagle after a run, with a hoarse edge. The pieces join on the beat of its breath.
    [
      [dog('beagle_panting_01', 580, { durationMs: 4740, fadeInMs: 20, fadeOutMs: 300, gainDb: 0 })],
      [dog('beagle_panting_01', 770, { atMs: 4440, durationMs: 4710, fadeInMs: 300, fadeOutMs: 300, gainDb: 0 })],
      [dog('beagle_panting_01', 110, { atMs: 8850, durationMs: 2250, fadeInMs: 300, fadeOutMs: 20, gainDb: 0 })],
    ],
  ] },
  'cat-purr': { loopMs: 9000, designs: [
    // A cat purring against the microphone, in and out.
    [
      bed(9000, [cat('close_purr_01', 4200), cat('close_purr_01', 610), cat('close_purr_02', 340)], { gainDb: 0, highpassHz: 60 }),
    ],
    // Another cat: deep, with a rough edge.
    [
      bed(9000, [cat('rough_purr_01', 7190), cat('rough_purr_01', 7970), cat('rough_purr_01', 290)], { gainDb: 0, highpassHz: 320 }),
    ],
  ] },
  'bee-buzz': { loopMs: 9000, designs: [
    // One bee circling close to your ear, hardly ever stopping.
    [
      [bee('bee_long_flight_01', 60, { durationMs: 7600, fadeInMs: 20, fadeOutMs: 40, gainDb: 0 })],
      [bee('bee_long_flight_02', 150, { atMs: 7600, durationMs: 3400, fadeInMs: 20, fadeOutMs: 40, gainDb: 0 })],
    ],
    // Another bee: it flies up close, lands, and flies on.
    [
      [bee('bee_flight_01', 60, { atMs: 60, durationMs: 4020, fadeInMs: 40, fadeOutMs: 40, gainDb: 0 })],
      [bee('bee_flight_03', 150, { atMs: 4250, durationMs: 6000, fadeInMs: 150, fadeOutMs: 40, gainDb: [-1, 0] })],
    ],
    // A third one, going from flower to flower.
    [
      [bee('bee_takeoffs_01', 0, { atMs: 100, durationMs: 5600, fadeInMs: 10, fadeOutMs: 40, gainDb: 0 }), bee('bee_takeoffs_03', 0, { atMs: 100, durationMs: 5600, fadeInMs: 10, fadeOutMs: 40, gainDb: 0 })],
      [bee('bee_takeoffs_02', 100, { atMs: 5000, durationMs: 5700, fadeInMs: 60, fadeOutMs: 40, gainDb: [-2, 0] })],
    ],
  ] },
  'fly-buzz': { loopMs: 9000, designs: [
    // A house fly at the window: it comes close, circles off and comes back.
    [
      [fly('window_fly_01', 900, { durationMs: 3250, fadeInMs: 60, fadeOutMs: 250, gainDb: 0 })],
      [fly('window_fly_01', 7000, { atMs: 3000, durationMs: 3900, fadeInMs: 200, fadeOutMs: 300, gainDb: 0 })],
      [fly('window_fly_02', 8230, { atMs: 6650, durationMs: 3600, fadeInMs: 200, fadeOutMs: 200, gainDb: 0 })],
    ],
    // A restless one: two circles close by, a stop on the glass, then off again.
    [
      [fly('window_fly_02', 250, { durationMs: 4200, fadeInMs: 60, fadeOutMs: 300, gainDb: 0 })],
      [fly('window_fly_02', 5350, { atMs: 4300, durationMs: 1600, fadeInMs: 120, fadeOutMs: 200, gainDb: [-3, -1] })],
      [fly('window_fly_01', 7000, { atMs: 5750, durationMs: 4400, fadeInMs: 200, fadeOutMs: 300, gainDb: 0 })],
    ],
    // A fly caught in a jar, buzzing and bumping into the side.
    [
      [fly('fly_in_jar_01', 100, { atMs: 50, durationMs: 4250, fadeInMs: 40, fadeOutMs: 60, highpassHz: 120, gainDb: 0 })],
      [fly('fly_in_jar_02', 40, { atMs: 4500, durationMs: 2100, fadeInMs: 40, fadeOutMs: 60, highpassHz: 120, gainDb: [-2, 0] })],
      [fly('fly_in_jar_05', 0, { atMs: 6750, durationMs: 2000, fadeInMs: 40, fadeOutMs: 60, highpassHz: 120, gainDb: [-2, 0] })],
      [fly('fly_in_jar_04', 60, { atMs: 9080, durationMs: 1100, fadeInMs: 40, fadeOutMs: 60, highpassHz: 120, gainDb: [-2, 0] })],
    ],
  ] },
  'insect-swarm': { loopMs: 10000, designs: [
    // A cloud of flies, wings darting past.
    [
      bed(10000, [insect('cloud_of_flies_01', 120), insect('cloud_of_flies_01', 10200), insect('cloud_of_flies_01', 7060)], { gainDb: 0 }),
    ],
    // A swarm of bees hanging on a branch: one thick hum, and a few bees flying around it.
    [
      bed(10000, [insect('bee_swarm_on_branch_01', 770), insect('bee_swarm_on_branch_01', 7570)], { gainDb: 0 }),
      [bee('bee_short_flights_01', 3150, { atMs: [700, 1500], durationMs: 1600, fadeInMs: 300, fadeOutMs: 400, gainDb: [-10, -7], pan: [-0.6, -0.2] })],
      [bee('bee_long_flight_01', 2500, { atMs: [4000, 5200], durationMs: 2200, fadeInMs: 600, fadeOutMs: 700, gainDb: [-11, -8], pan: [0.2, 0.6] })],
      [bee('bee_takeoffs_03', 3700, { atMs: [7300, 8000], durationMs: 1700, fadeInMs: 400, fadeOutMs: 500, gainDb: [-12, -9], pan: [-0.5, 0.1] })],
    ],
    // Wasps flying in and out of a nest.
    [
      bed(10000, [insect('wasps_around_nest_01', 630), insect('wasps_around_nest_02', 790), insect('wasps_around_nest_02', 4880)], { gainDb: 0 }),
    ],
    // Right at the hive entrance, wings everywhere.
    [
      bed(10000, [insect('beehive_02', 9370), insect('beehive_02', 10080), insect('beehive_02', 7000)], { gainDb: 0 }),
    ],
  ] },
  'sea-lion-bark': { designs: [
    // A sea lion in the harbour: two rough barks.
    [
      call([seaLion('port_bark_05', 40), seaLion('port_bark_01', 85)], { durationMs: 480, fadeOutMs: 130, gainDb: 0 }),
      call([seaLion('port_bark_03', 50), seaLion('port_bark_04', 45)], { atMs: [560, 680], durationMs: 760, fadeOutMs: 150, gainDb: [-3, 0] }),
    ],
    // A big bull, one long honking bark and a shorter one.
    [
      call([seaLion('market_bark_01', 170), seaLion('market_bark_03', 40)], { durationMs: 900, fadeInMs: 6, fadeOutMs: 200, gainDb: 0 }),
      call([seaLion('market_bark_02', 130), seaLion('market_bark_05', 40), seaLion('market_bark_04', 40)], { atMs: [1080, 1250], durationMs: 760, fadeInMs: 6, fadeOutMs: 200, gainDb: [-3, -1] }),
    ],
    // A younger one yelling for fish.
    [
      call([seaLion('market_scream_03', 25), seaLion('market_scream_01', 25)], { durationMs: 560, fadeInMs: 6, fadeOutMs: 200, gainDb: 0 }),
      call([seaLion('market_scream_02', 120)], { atMs: [680, 820], durationMs: 540, fadeInMs: 6, fadeOutMs: 200, gainDb: [-3, -1] }),
    ],
  ] },
  'turkey-gobble': { designs: [
    // One full gobble, right in front of you.
    [
      call([turkey('gobble_01', 0)], { durationMs: 980, fadeOutMs: 120, gainDb: 0 }),
    ],
    // Another gobble with a cluck after it.
    [
      call([turkey('gobble_02', 15)], { durationMs: 1110, fadeOutMs: 300, gainDb: 0 }),
      call([turkey('cluck_01', 20), turkey('cluck_02', 15)], { atMs: [1000, 1160], durationMs: 280, fadeOutMs: 80, gainDb: [-5, -2] }),
    ],
    // A third gobble, shorter, that breaks off into two clucks.
    [
      call([turkey('gobble_03', 10)], { durationMs: 580, fadeOutMs: 60, gainDb: 0 }),
      call([turkey('cluck_03', 0)], { atMs: [580, 680], durationMs: 290, fadeOutMs: 60, gainDb: [-3, -1] }),
    ],
  ] },
  'pig-squeal': { designs: [
    // A pig screaming, loud and short.
    [
      call([pig('scream_01', 60)], { durationMs: 1000, fadeOutMs: 250, gainDb: 0 }),
    ],
    // A long protesting squeal that climbs.
    [
      call([pig('scream_02', 80)], { durationMs: 1950, fadeInMs: 20, fadeOutMs: 200, gainDb: 0 }),
    ],
    // A pig that won't be held: harsh from the first moment.
    [
      call([pig('scream_03', 20)], { durationMs: 1650, fadeOutMs: 200, gainDb: 0 }),
    ],
  ] },
  'fox-scream': { designs: [
    // A fox outside at night: one hoarse scream.
    [
      call([fox('night_fox_scream_02', 40), fox('night_fox_scream_01', 50), fox('night_fox_scream_03', 30)], { durationMs: 700, fadeOutMs: 250, highpassHz: 250, gainDb: 0 }),
    ],
    // Another fox deeper in the woods, longer and falling.
    [
      call([fox('forest_fox_scream_01', 90), fox('forest_fox_scream_02', 60), fox('forest_fox_scream_03', 20)], { durationMs: 1050, fadeInMs: 20, fadeOutMs: 400, highpassHz: 250, lowpassHz: 7500, gainDb: 0 }),
    ],
    // A vixen in spring: short, raspy, cut off.
    [
      call([fox('spring_fox_call_02', 40), fox('spring_fox_call_03', 40), fox('spring_fox_call_05', 0)], { durationMs: 390, fadeInMs: 10, fadeOutMs: 120, highpassHz: 500, gainDb: 0 }),
    ],
  ] },
  'tiger-growl': { designs: [
    // An angry tiger behind bars: a snarl that swells.
    [
      call([tiger('caged_tiger_snarl_02', 850), tiger('caged_tiger_snarl_01', 60), tiger('caged_tiger_snarl_03', 30)], { durationMs: 1700, fadeInMs: 40, fadeOutMs: 350, highpassHz: 60, gainDb: 0 }),
    ],
    // Another tiger: one roar.
    [
      call([tiger('zoo_tiger_roar_01', 60)], { durationMs: 1400, fadeInMs: 20, fadeOutMs: 350, highpassHz: 60, gainDb: 0 }),
    ],
    // A third tiger, growling while it circles, ending in a spit.
    [
      call([tiger('circling_tiger_growl_01', 730)], { durationMs: 2350, fadeInMs: 40, fadeOutMs: 120, highpassHz: 60, gainDb: 0 }),
    ],
  ] },
};
