// People: crowds, eating, hands and faces. A crowd is one real group in one real room, never pitched down and never more than a semitone up.
const take = pack => (name, options) => ({ source: `cc0/people-${pack}/${name}.flac`, startMs: 0, ...options });
// A take's own settings win over the pool's.
const all = (settings, pool) => pool.map(layer => ({ ...settings, ...layer }));
const natural = [0, 0.9];
const wow = take('crowd-wow'), aww = take('crowd-aww'), ooh = take('crowd-ooh'), ouch = take('crowd-ouch'), laugh = take('audience-laugh'), claps = take('clapping'), kids = take('kids-cheer');
const crowd = { pitch: natural, highpassHz: 90, fadeInMs: 4 };
// More of the same group behind the first voices, so the reaction is wider than the recording.
const behind = { pitch: natural, highpassHz: 160, fadeInMs: 40, gainDb: [-11, -8], atMs: [15, 70] };

const rhythm = take('clap-rhythm'), panic = take('crowd-panic'), charge = take('battle-cry'), ovation = take('standing-ovation'), few = take('small-applause');
const loop = { fadeInMs: 2, fadeOutMs: 2 };

const slapped = take('face-slap'), smack = take('hand-smack'), five = take('high-five'), belly = take('stomach'), palms = take('hand-rub'), scalp = take('scratch');
const contact = { pitch: [-1.2, 1.2], highpassHz: 60 };
const under = { pitch: [-2, 0], highpassHz: 70, lowpassHz: 5000, atMs: [0, 2], gainDb: [-9, -6] };

const baby = take('baby-laugh');
const child = { pitch: natural, highpassHz: 140, fadeInMs: 3 };

const kid = take('child-laugh'), babble = take('baby-babble');

const bite = take('bite'), chew = take('chewing'), eaten = (name, options) => ({ source: `cc0/eating/${name}.flac`, startMs: 0, ...options });
const crunch = { pitch: [-1.2, 1.2], highpassHz: 90 };

const corn = take('popcorn-eat'), bag = take('chip-bag'), wrapper = take('wrapper');

const popping = take('popcorn-popping');

const soda = take('soda'), champagne = take('champagne'), coffee = take('coffee'), popped = (name, options) => ({ source: `cc0/kitchen-cork/${name}.flac`, startMs: 0, ...options });
const fizzTail = { pitch: [-1, 1.5], highpassHz: 900, fadeInMs: 60, atMs: [60, 110], fadeOutMs: 900 };

const straw = take('straw'), slurp = take('slurp');

const gulp = take('swallow'), throat = take('throat'), gargling = take('gargle'), whisked = take('whisk');

const nose = take('nose-blow'), sneezed = take('sneeze');

const joint = take('knuckles');

const spray = take('spit-take');

const teeth = take('teeth');

const grater = take('grater');

const peeler = take('peeler'), pepper = take('pepper'), bread = take('bread-cut'), toast = take('toast'), cereal = take('cereal');
const shaved = (at, n) => [all({ pitch: [-0.8, 0.8], highpassHz: 170, atMs: at, gainDb: -5 }, [1, 2, 3, 4, 5, 6].map((i) => peeler(`peel_tick_0${i}`))), all({ pitch: [-0.8, 0.8], highpassHz: 170, atMs: [at[0] + 75, at[1] + 95] }, n.map((i) => peeler(`peel_shave_0${i}`)))];

const brushing = take('toothbrush');

const brushed = take('hair-brush'), filed = take('nail-file');

const shears = take('scissors'), razor = take('razor');
const snip = (at, n, o = {}) => all({ pitch: [-1, 1], highpassHz: 700, fadeOutMs: 60, atMs: at, ...o }, n.map((i) => shears(`hair_snip_${String(i).padStart(2, '0')}`)));

const zipped = take('zip'), coat = take('jacket');
const pull = (n, o = {}) => all({ pitch: [-0.8, 0.8], highpassHz: 130, fadeOutMs: 50, ...o }, n.map((i) => zipped(i)));

const lace = take('laces'), belt = take('belt');

const fingers = take('fingers'), blown = take('blow');
const roll = (at, n, o = {}) => all({ pitch: [-0.8, 0.8], highpassHz: 90, lowpassHz: 19000, atMs: at, ...o }, n.map((i) => fingers(i)));

const wolf = take('wolf-whistle'), whistled = take('whistle');

export default {
  'audience-laugh': { designs: [
    // Fifteen people crack up together and calm down again.
    [all({ ...crowd, highpassHz: 110, durationMs: [3700, 5700], fadeOutMs: 900 }, [laugh('group_of_fifteen_01', { startMs: [20, 90] })])],
    // Three hundred people in a hall, roaring.
    [all({ ...crowd, highpassHz: 80, fadeInMs: 10, fadeOutMs: 1300 }, [laugh('big_hall_laugh_01', { startMs: [30, 90], durationMs: 3900 }), laugh('big_hall_laugh_02', { startMs: 60, durationMs: 3000 })]), all({ ...behind, durationMs: 3000, fadeOutMs: 1500 }, [laugh('big_hall_laugh_03', { startMs: 60 })])],
    // A comedy club gets the joke, all together, then dies down.
    [all({ ...crowd, highpassHz: 110, durationMs: [2900, 3500], fadeInMs: 25, fadeOutMs: 1200 }, [laugh('comedy_club_01', { startMs: 180 })]), all({ ...behind, durationMs: 2600, fadeOutMs: 1100 }, [laugh('comedy_club_04', { startMs: 200 }), laugh('comedy_club_03', { startMs: 100 })])],
    // Short and warm, a small room.
    [all({ ...crowd, highpassHz: 110, fadeOutMs: 600 }, [laugh('small_crowd_laugh_01', { startMs: 90 }), laugh('theatre_laugh_01', { startMs: 330 })])],
    // Laughter that turns into clapping.
    [all({ ...crowd, highpassHz: 110, fadeInMs: 10, fadeOutMs: 1800 }, [laugh('bar_laugh_and_clap_01', { startMs: [280, 420], durationMs: 5600 }), laugh('revue_laugh_and_clap_01', { startMs: [90, 140], durationMs: [5000, 6000] })])],
  ] },
  'crowd-wow': { designs: [
    // A small audience is impressed: "whoaa", up and slowly down.
    [all({ ...crowd, durationMs: [2700, 3300], fadeOutMs: 1100 }, [wow('rising_whoa_01'), wow('rising_whoa_02', { startMs: 260 })]), all({ ...behind, durationMs: 2600, fadeOutMs: 900 }, [wow('impressed_crowd_01', { startMs: 300 }), wow('impressed_crowd_02')])],
    // A group of children: "whoa!"
    [all({ ...crowd, highpassHz: 140, fadeOutMs: 200 }, [wow('kids_whoa_01', { startMs: 10 }), wow('kids_whoa_02', { startMs: 10 })])],
    // A studio audience: "wow", then a few still talk.
    [all({ ...crowd, durationMs: [1500, 1900], fadeOutMs: 700 }, [wow('gameshow_wow_01')]), all({ ...behind, gainDb: [-8, -5], durationMs: 1700, fadeOutMs: 700 }, [wow('gameshow_ahh_01', { startMs: 60 }), wow('gameshow_ahh_02', { startMs: 60 })])],
    // A small crowd: "aaah", up and down again.
    [all({ ...crowd, durationMs: [2600, 3400], fadeOutMs: 1000 }, [wow('impressed_crowd_02'), wow('impressed_crowd_01', { startMs: 180 })])],
  ] },
  'crowd-aww': { designs: [
    // A theatre company on a stage: "awww", sliding down.
    [all({ ...crowd, fadeOutMs: 500 }, [aww('theatre_aww_03', { startMs: 110 }), aww('theatre_aww_02', { startMs: 20 }), aww('theatre_aww_01', { startMs: 180 })])],
    // A warm mixed group, close by.
    [all({ ...crowd, fadeOutMs: 500 }, [aww('tender_group_01'), aww('tender_group_02', { startMs: 60 })])],
    // A studio audience, short and soft.
    [all({ ...crowd, fadeOutMs: 400 }, [aww('gameshow_aww_01', { startMs: 60 })])],
    // A group of children, in one voice.
    [all({ ...crowd, highpassHz: 140, fadeOutMs: 700 }, [aww('kids_aww_01')])],
  ] },
  'crowd-ooh': { designs: [
    // A studio audience, all at once: "oooh".
    [all({ ...crowd, fadeOutMs: 400 }, [ooh('gameshow_ooh_02'), ooh('gameshow_ooh_01', { startMs: 40 }), ooh('gameshow_ooh_03', { startMs: 20 })])],
    // A mixed group, excited.
    [all({ ...crowd, fadeOutMs: 300 }, [ooh('excited_group_01', { startMs: 30 })])],
    // A bigger crowd, slower, up and down again.
    [all({ ...crowd, durationMs: [2600, 3200], fadeOutMs: 1000 }, [ooh('third_crowd_ooh_01', { startMs: 180 })])],
  ] },
  'crowd-ouch': { designs: [
    // Somebody falls, and everybody feels it.
    [all({ ...crowd, durationMs: 2400, fadeOutMs: 500 }, [ouch('hurt_crowd_04', { startMs: [90, 130] })])],
    // A few men wince.
    [all({ ...crowd, fadeOutMs: 600 }, [ouch('men_wincing_01')])],
    // The same shock, longer.
    [all({ ...crowd, lowpassHz: 11000, durationMs: 2700, fadeOutMs: 700 }, [ouch('hurt_crowd_01', { startMs: [40, 80] })])],
  ] },
  'slow-clap': { designs: [
    // One man, one clap a second, not impressed.
    [all({ pitch: [-0.5, 0.5], highpassHz: 60, fadeOutMs: 150 }, [claps('one_man_slow_01', { durationMs: 5000 }), claps('one_man_slow_03', { durationMs: 5000 }), claps('one_man_slow_04', { durationMs: 5300 }), claps('one_man_slow_05', { durationMs: 5000 })])],
    // An audience claps in time, slowly, then a little faster.
    [all({ pitch: [-0.3, 0.6], highpassHz: 70, fadeOutMs: 700 }, [claps('audience_slow_build_01', { durationMs: 5400 }), claps('audience_slow_build_02', { durationMs: 5000 })])],
    // Slower still, in a big empty room.
    [all({ pitch: [-0.5, 0.5], highpassHz: 60, fadeOutMs: 250 }, [claps('lone_man_very_slow_01'), claps('lone_man_very_slow_02'), claps('lone_man_very_slow_03')])],
    // Three people who would rather not.
    [all({ pitch: [-0.5, 0.5], highpassHz: 80, fadeOutMs: 200 }, [claps('three_unimpressed_01'), claps('three_unimpressed_03')])],
  ] },
  'kids-cheer': { designs: [
    // A room full of children gets what it wanted: "yaaay!"
    [all({ ...crowd, highpassHz: 130, fadeOutMs: 900 }, [kids('hall_kids_cheer_01', { startMs: 60 })]), all({ ...behind, highpassHz: 200, durationMs: 1900, fadeOutMs: 700 }, [kids('boys_shout_yes_01', { startMs: 40 }), kids('boys_shout_yes_02', { startMs: 500 })])],
    // A school gym cheers and claps.
    [all({ ...crowd, highpassHz: 110, durationMs: [4300, 5200], fadeOutMs: 1800 }, [kids('school_gym_cheer_01', { startMs: [10, 60] }), kids('school_gym_cheer_02', { startMs: [0, 300] })])],
    // Clapping and cheering for a friend.
    [all({ ...crowd, highpassHz: 130, durationMs: [4200, 5000], fadeInMs: 12, fadeOutMs: 1500 }, [kids('clapping_kids_cheer_01', { startMs: [420, 460] }), kids('clapping_kids_cheer_02')])],
  ] },
  'standing-ovation': { designs: [
    // A concert hall gets to its feet: clapping, whistles and shouts.
    [all({ pitch: [-0.4, 0.5], highpassHz: 60, fadeInMs: 20, durationMs: 6000, fadeOutMs: 2600 }, [ovation('concert_erupts_01', { startMs: [150, 500] })])],
    // The crowd roars first, and the clapping takes over.
    [all({ pitch: [0, 0.6], highpassHz: 60, fadeInMs: 20, durationMs: 6500, fadeOutMs: 2800 }, [ovation('crowd_roars_and_claps_01', { startMs: [250, 420] })]), all({ pitch: [-0.4, 0.5], highpassHz: 160, atMs: [300, 700], fadeInMs: 700, durationMs: 5600, fadeOutMs: 2600, gainDb: [-10, -7] }, [ovation('hall_ovation_01', { startMs: 900 }), ovation('concert_erupts_01', { startMs: 2500 })])],
    // A theatre, dry and close, until the last few clap.
    [all({ pitch: [-0.4, 0.5], highpassHz: 60, fadeInMs: 60, durationMs: 6500, fadeOutMs: 500 }, [ovation('theatre_ovation_01', { startMs: [8300, 8700] })])],
  ] },
  'small-applause': { designs: [
    // Eighteen people, a small room.
    [all({ pitch: [-0.6, 0.8], highpassHz: 70, durationMs: [4600, 5400], fadeOutMs: 2200 }, [few('eighteen_people_01')])],
    // A small auditorium, warm and short.
    [all({ pitch: [-0.6, 0.8], highpassHz: 70, durationMs: 6000, fadeInMs: 60, fadeOutMs: 300 }, [few('small_auditorium_01', { startMs: [5200, 5600] })])],
    // The eighteen again, until the last pair of hands.
    [all({ pitch: [-0.6, 0.8], highpassHz: 70, fadeInMs: 60, fadeOutMs: 150 }, [few('eighteen_people_01', { startMs: [3900, 4300] })])],
  ] },
  'crowd-panic': { loopMs: 8000, designs: [
    // Men and women scream and run, all around.
    [all({ ...loop, highpassHz: 90, durationMs: 9050, pan: -0.6 }, [panic('mixed_crowd_screams_01', { startMs: [0, 400] })]), all({ ...loop, highpassHz: 90, durationMs: 9050, pan: 0.6 }, [panic('mixed_crowd_screams_02', { startMs: [0, 100] })])],
    // Three hundred people scream at once.
    [all({ ...loop, highpassHz: 80, durationMs: 9050, pan: [-0.2, 0.2] }, [panic('three_hundred_scream_01', { startMs: [0, 600] })])],
    // A packed hall, high voices, a few of them close.
    [all({ ...loop, highpassHz: 110, durationMs: 9050, pan: [0.3, 0.6] }, [panic('school_screams_01', { startMs: [0, 800] })]), all({ ...loop, highpassHz: 140, durationMs: 9050, pan: -0.6, gainDb: [-7, -5] }, [panic('mixed_crowd_screams_03', { startMs: [0, 500] })])],
  ] },
  'crowd-battle-cry': { designs: [
    // Three hundred people roar once.
    [all({ ...crowd, highpassHz: 70, fadeOutMs: 200 }, [charge('three_hundred_shout_01', { startMs: 60 })])],
    // The charge begins and goes on.
    [all({ ...crowd, highpassHz: 70, fadeInMs: 25, durationMs: [4200, 5200], fadeOutMs: 1600 }, [charge('charge_01', { startMs: [200, 280] })]), all({ ...behind, durationMs: 4300, fadeInMs: 120, fadeOutMs: 1400 }, [charge('gym_scream_01')])],
    // Two short shouts, and then everyone runs.
    [all({ ...crowd, highpassHz: 70, fadeOutMs: 300 }, [charge('three_hundred_shout_03', { startMs: 40 })])],
    // One long furious scream from a packed hall.
    [all({ ...crowd, highpassHz: 90, fadeInMs: 10, durationMs: [3000, 4200], fadeOutMs: 1500 }, [charge('gym_scream_01', { startMs: [0, 30] })]), all({ ...behind, highpassHz: 110, durationMs: 3400, fadeOutMs: 1200 }, [charge('three_hundred_shout_01', { startMs: 80 }), charge('three_hundred_shout_02', { startMs: 80 })])],
  ] },
  'clap-rhythm': { loopMs: 8000, designs: [
    // A concert hall claps for an encore, 151 claps a minute. The left and right halves of the hall are two moments on the same beat.
    [all({ ...loop, pitch: -0.17, highpassHz: 70, durationMs: 9900, pan: -0.6 }, [rhythm('concert_hall_in_time_01', { startMs: 30 })]), all({ ...loop, pitch: -0.17, highpassHz: 70, durationMs: 9900, pan: 0.6, gainDb: [-2, 0] }, [rhythm('concert_hall_in_time_02', { startMs: 30 })])],
    // Eight people in a dry room, 90 a minute, every clap a little apart.
    [all({ ...loop, pitch: -0.35, highpassHz: 80, durationMs: 9050, pan: -0.45 }, [rhythm('eight_people_in_time_01', { startMs: 530 })]), all({ ...loop, pitch: -0.35, highpassHz: 80, durationMs: 9050, pan: 0.55, gainDb: [-4, -2] }, [rhythm('eight_people_in_time_02', { startMs: 530 })])],
    // A theatre, 175 a minute.
    [all({ ...loop, pitch: -0.12, highpassHz: 70, durationMs: 9900, pan: 0.45 }, [rhythm('theatre_in_time_01', { startMs: 30 })]), all({ ...loop, pitch: -0.12, highpassHz: 120, durationMs: 9900, pan: -0.7, gainDb: [-8, -6] }, [rhythm('theatre_in_time_02', { startMs: 30 })])],
    // The eight again, a bigger circle.
    [all({ ...loop, pitch: -0.47, highpassHz: 80, durationMs: 9020, pan: 0.5 }, [rhythm('eight_people_in_time_03', { startMs: 900 })]), all({ ...loop, pitch: -0.47, highpassHz: 80, durationMs: 9020, pan: -0.6, gainDb: [-2, 0] }, [rhythm('eight_people_in_time_04', { startMs: 890 })])],
  ] },
  'face-slap': { designs: [
    // Flat hand on a cheek, a real one.
    [all(contact, [slapped('own_cheek_01')]), all(under, [smack('hand_smack_01'), smack('hand_smack_03'), smack('hand_smack_05')])],
    // Harder, with the whole palm.
    [all({ ...contact, holdMs: 25, decayMs: 110 }, [slapped('open_hand_01'), slapped('open_hand_03')]), all({ ...contact, highpassHz: 300, atMs: [0, 1], gainDb: [0, 2] }, [smack('hand_smack_01'), smack('hand_smack_05'), smack('hand_smack_07')])],
    // The soap opera slap.
    [all({ ...contact, highpassHz: 90, holdMs: 40, decayMs: 160 }, [slapped('huge_slap_01')]), all({ ...contact, atMs: [0, 1], gainDb: [-2, 0] }, [smack('hand_smack_02'), smack('hand_smack_04'), smack('hand_smack_06'), smack('hand_smack_07')])],
    // Quick and dry.
    [all(contact, [smack('hand_smack_02'), smack('hand_smack_04'), smack('hand_smack_06'), smack('hand_smack_07')]), all({ ...contact, atMs: [0, 2], gainDb: [-7, -4] }, [slapped('own_cheek_01')])],
  ] },
  'baby-laugh': { designs: [
    // A tickled baby boy laughs out loud and runs out of breath.
    [all({ ...child, fadeOutMs: 150 }, [baby('tickled_boy_03'), baby('tickled_boy_02')])],
    // Another baby, a real belly laugh.
    [all({ ...child, fadeOutMs: 120 }, [baby('belly_laugh_baby_02', { startMs: 20 }), baby('belly_laugh_baby_01')])],
    // Giggles that keep coming.
    [all({ ...child, fadeOutMs: 150 }, [baby('tickled_boy_06'), baby('tickled_boy_05'), baby('tickled_boy_04')])],
    // The belly laugh starts again and gets louder.
    [all({ ...child, fadeOutMs: 100 }, [baby('belly_laugh_baby_03', { startMs: 200 })])],
  ] },
  'child-laugh': { designs: [
    // A little girl laughs until there's no air left.
    [all({ ...child, highpassHz: 180, fadeOutMs: 80 }, [kid('girl_cant_stop_01'), kid('girl_cant_stop_02')])],
    // Three girls giggle at the same thing.
    [all({ ...child, highpassHz: 180, fadeOutMs: 100 }, [kid('three_girls_01'), kid('three_girls_02')])],
    // One short burst from a class of ten.
    [all({ ...child, highpassHz: 160, fadeOutMs: 100 }, [kid('school_kids_01')])],
    // The girls again, one big laugh.
    [all({ ...child, highpassHz: 180, fadeOutMs: 100 }, [kid('three_girls_03')]), all({ ...child, highpassHz: 220, atMs: [120, 260], gainDb: [-12, -9], fadeOutMs: 200 }, [kid('school_kids_01')])],
  ] },
  'baby-babble': { designs: [
    // Seven months old, talking to nobody before sleep.
    [all({ ...child, highpassHz: 190, fadeOutMs: 120 }, [babble('seven_month_girl_01'), babble('seven_month_girl_02')])],
    // Long vowels, up and down.
    [all({ ...child, highpassHz: 190, fadeOutMs: 120 }, [babble('seven_month_girl_04'), babble('seven_month_girl_06')])],
    // A pause, and then a longer sentence.
    [all({ ...child, highpassHz: 190, fadeOutMs: 120 }, [babble('seven_month_girl_03'), babble('seven_month_girl_05')])],
  ] },
  'high-five': { designs: [
    // Two palms meet, crisp and close.
    [all({ ...contact, highpassHz: 80 }, [five('studio_high_five_01')]), all({ ...under, lowpassHz: 7000, gainDb: [-7, -4] }, [five('friends_high_five_01')])],
    // Two friends in a room.
    [all(contact, [five('friends_high_five_01')]), all({ ...contact, highpassHz: 90, durationMs: 330, fadeOutMs: 120, atMs: [0, 1], gainDb: [-6, -3] }, [claps('one_man_slow_01'), claps('one_man_slow_03'), claps('one_man_slow_05')])],
    // A big swing, right on target.
    [all(contact, [five('studio_high_five_01')]), all({ ...contact, holdMs: 12, decayMs: 80, atMs: [0, 1], gainDb: [-3, -1] }, [slapped('open_hand_01'), slapped('open_hand_03')])],
  ] },
  'swallow': { designs: [
    // One loud, dry gulp.
    [all({ pitch: [-1, 1], highpassHz: 60, fadeOutMs: 40 }, [gulp('man_a_swallow_01')])],
    // Water going down, close to the throat.
    [all({ pitch: [-1, 1], highpassHz: 60, fadeOutMs: 40 }, [gulp('qubodup_swallow_01'), gulp('qubodup_swallow_03')])],
    // Somebody nervous, the throat clicks shut and open.
    [all({ pitch: [-1, 1], highpassHz: 90, fadeOutMs: 40 }, [gulp('dry_gulp_01')])],
  ] },
  'knuckle-crack': { designs: [
    // Three knuckles in a row.
    [all({ pitch: [-1, 1], highpassHz: 90, fadeOutMs: 60 }, [joint('whole_hand_01'), joint('whole_hand_02')])],
    // One finger, and then the next.
    [all({ pitch: [-2, 0], highpassHz: 90 }, [joint('whole_hand_06')]), all({ pitch: [-1.5, 1.5], highpassHz: 90, atMs: [150, 300], gainDb: [-3, 0] }, [joint('one_finger_01'), joint('one_finger_02')])],
    // The whole hand, uneven.
    [all({ pitch: [-1, 1], highpassHz: 90, fadeOutMs: 60 }, [joint('whole_hand_04'), joint('whole_hand_03')])],
  ] },
  'stomach-growl': { designs: [
    // An empty stomach, long, low and wandering.
    [all({ pitch: [-0.8, 1.2], highpassHz: 45, lowpassHz: 5500, fadeInMs: 15, fadeOutMs: 200 }, [belly('belly_a_growl_01')])],
    // Two short complaints with a gurgle between them.
    [all({ pitch: [-0.8, 1.2], highpassHz: 45, lowpassHz: 5500, fadeInMs: 8, fadeOutMs: 150 }, [belly('belly_a_growl_02')])],
    // It bubbles, stops and comes back.
    [all({ pitch: [-0.8, 1.2], highpassHz: 45, lowpassHz: 5500, fadeInMs: 10, fadeOutMs: 200 }, [belly('belly_a_growl_06'), belly('belly_a_growl_05')])],
  ] },
  'sneeze-big': { designs: [
    // Dust in the nose: a breath in, then an explosion.
    [all({ pitch: [-0.4, 0.8], highpassHz: 80, fadeOutMs: 80 }, [sneezed('dust_sneeze_01', { startMs: [0, 120] })])],
    // Pepper: two gasps and a hard, wet one.
    [all({ pitch: [-0.8, 0.6], highpassHz: 180, fadeOutMs: 100 }, [sneezed('pepper_sneeze_02', { startMs: [0, 40] })])],
  ] },
  'throat-clear': { designs: [
    // A man, one firm ahem.
    [all({ pitch: [-0.4, 0.8], highpassHz: 70, fadeOutMs: 60 }, [throat('man_b_throat_01')])],
    // A woman, twice, politely.
    [all({ pitch: [-0.2, 0.8], highpassHz: 90, fadeOutMs: 40 }, [throat('woman_throat_01')])],
    // Another man, longer and rougher.
    [all({ pitch: [-0.4, 0.8], highpassHz: 70, fadeOutMs: 80 }, [throat('man_a_throat_01')])],
  ] },
  'spit-take': { designs: [
    // A mouthful of water bursts out and splatters into the sink.
    [all({ pitch: [-1, 1], highpassHz: 90, fadeOutMs: 150 }, [spray('into_the_sink_01', { startMs: 12 })])],
    // Pfffft: it sprays over the table, and drops follow.
    [all({ pitch: [-1.5, 1], highpassHz: 160, fadeOutMs: 40 }, [spray('sprayed_01', { startMs: 30 })]), all({ pitch: [-1, 2], highpassHz: 300, atMs: [330, 400], gainDb: [-4, -1], fadeInMs: 30, fadeOutMs: 120 }, [spray('into_the_sink_01', { startMs: 200, durationMs: 650 })])],
    // Short burst, big splatter.
    [all({ pitch: [-1.5, 1], highpassHz: 160 }, [spray('sprayed_02')]), all({ pitch: [1.5, 3], highpassHz: 200, atMs: [25, 45], gainDb: [-3, 0], fadeInMs: 8, fadeOutMs: 150 }, [spray('into_the_sink_01', { startMs: 60 })])],
  ] },
  'wolf-whistle': { designs: [
    // Up, then up and down: the classic.
    [all({ pitch: [-0.9, 0.9], highpassHz: 350, fadeOutMs: 100 }, [wolf('woman_at_window_01')])],
    // A man, low and lazy.
    [all({ pitch: [-0.9, 0.9], highpassHz: 350, fadeOutMs: 60 }, [wolf('man_wolf_whistle_01')])],
    // Quick and cheeky, close by.
    [all({ pitch: [-0.9, 0.9], highpassHz: 350, fadeOutMs: 60 }, [wolf('studio_wolf_whistle_01'), wolf('studio_wolf_whistle_02'), wolf('studio_wolf_whistle_03')])],
  ] },
  'loud-whistle': { designs: [
    // Two fingers in the mouth: hey, over here.
    [all({ pitch: [-0.9, 0.9], highpassHz: 350, fadeOutMs: 60 }, [whistled('fingers_in_mouth_03'), whistled('fingers_in_mouth_07')])],
    // Longer, it dips and climbs.
    [all({ pitch: [-0.9, 0.9], highpassHz: 350, fadeOutMs: 60 }, [whistled('fingers_in_mouth_01'), whistled('fingers_in_mouth_04')])],
    // Short and sharp.
    [all({ pitch: [-0.9, 0.9], highpassHz: 350, fadeOutMs: 40 }, [whistled('fingers_in_mouth_05'), whistled('fingers_in_mouth_06')])],
  ] },
  'teeth-chatter': { designs: [
    // Someone is freezing: fast, uneven, then a pause.
    [all({ pitch: [-1, 1], highpassHz: 120, fadeOutMs: 30, durationMs: [1400, 2200] }, [teeth('freezing_teeth_02'), teeth('freezing_teeth_01')])],
    // A shaky breath with it.
    [all({ pitch: [0, 0.8], highpassHz: 250, fadeOutMs: 80 }, [teeth('cold_breath_01')]), all({ pitch: [0.5, 2], highpassHz: 300, atMs: [60, 160], gainDb: [-4, -1], durationMs: 1400 }, [teeth('freezing_teeth_03'), teeth('freezing_teeth_01')])],
    // Somebody else, softer.
    [all({ pitch: [-0.5, 1.5], highpassHz: 260, fadeOutMs: 60 }, [teeth('clattering_teeth_01'), teeth('clattering_teeth_02')])],
    // One short shiver.
    [all({ pitch: [-1.5, 0.5], highpassHz: 120, fadeOutMs: 30 }, [teeth('freezing_teeth_04'), teeth('freezing_teeth_03')])],
  ] },
  'blow-air': { designs: [
    // One long blow at the candles.
    [all({ pitch: [-0.5, 1], highpassHz: 70, fadeOutMs: 30 }, [blown('long_blow_01')])],
    // A short puff.
    [all({ pitch: [-0.5, 1], highpassHz: 90, fadeOutMs: 60 }, [4, 5, 7].map((i) => blown(`puff_0${i}`)))],
    // Two puffs, the dust will not come off.
    [all({ pitch: [-0.5, 1], highpassHz: 90, fadeOutMs: 60 }, [1, 2, 6].map((i) => blown(`puff_0${i}`))), all({ pitch: [-0.5, 1], highpassHz: 90, atMs: [440, 560], gainDb: [-1, 1], fadeOutMs: 60 }, [3, 4, 5].map((i) => blown(`puff_0${i}`)))],
  ] },
  'nose-blow': { designs: [
    // One wet blow into a tissue.
    [all({ pitch: [-0.8, 0.8], highpassHz: 90, fadeOutMs: 120 }, [nose('with_tissue_01'), nose('with_tissue_03'), nose('with_tissue_04')])],
    // A bad cold, long and loud.
    [all({ pitch: [-0.8, 0.8], highpassHz: 90, fadeOutMs: 60 }, [nose('bad_cold_01'), nose('bad_cold_02')])],
    // Short, short, and done.
    [all({ pitch: [-0.8, 0.8], highpassHz: 90, fadeOutMs: 120 }, [nose('with_tissue_02')])],
    // The other nostril.
    [all({ pitch: [-0.8, 0.8], highpassHz: 90, fadeOutMs: 60 }, [nose('bad_cold_04'), nose('bad_cold_03')])],
  ] },
  'gargle': { designs: [
    // Mouthwash, wet and lively.
    [all({ pitch: [0, 0.9], highpassHz: 90, fadeOutMs: 160 }, [gargling('mouthwash_01', { startMs: [0, 500] })])],
    // Deep in the throat, long.
    [all({ pitch: [0, 0.9], highpassHz: 70, fadeOutMs: 100 }, [gargling('man_a_gargle_04'), gargling('man_a_gargle_01')])],
    // One short go.
    [all({ pitch: [0, 0.9], highpassHz: 70, fadeOutMs: 100 }, [gargling('man_a_gargle_03')])],
  ] },
  'champagne-pop': { designs: [
    // The cork flies, and the foam rushes up.
    [all({ pitch: [-1, 1], highpassHz: 50, fadeOutMs: 200 }, [champagne('prosecco_cork_01')]), all({ ...fizzTail, durationMs: 2000, gainDb: [-15, -12] }, [soda('poured_and_fizzing_01', { startMs: [300, 900] })])],
    // Outdoors, a deep pop with a little echo.
    [all({ pitch: [-1, 1], highpassHz: 50 }, [champagne('champagne_cork_01')]), all({ ...fizzTail, durationMs: 1800, gainDb: [-16, -13] }, [soda('poured_and_fizzing_01', { startMs: [1200, 2600] })])],
    // Tight cork, dry pop, a long fizz.
    [all({ pitch: [2.5, 4], highpassHz: 120, durationMs: 260, fadeOutMs: 160 }, [champagne('prosecco_cork_01')]), all({ pitch: [4, 6], highpassHz: 400, gainDb: [-9, -6], durationMs: 120, fadeOutMs: 60 }, [popped('bottle_cork_pop_04'), popped('bottle_cork_pop_06'), popped('bottle_cork_pop_02')]), all({ pitch: [-1.5, 0], highpassHz: 500, atMs: [6, 14], gainDb: [-18, -15], fadeOutMs: 120 }, [soda('bottle_hiss_01', { startMs: 180 })]), all({ ...fizzTail, durationMs: 1900, gainDb: [-15, -12] }, [soda('poured_and_fizzing_01', { startMs: [400, 1400] })])],
  ] },
  'soda-fizz': { designs: [
    // A shaken bottle is opened a little too fast.
    [all({ pitch: [-1, 1], highpassHz: 120, fadeOutMs: 90 }, [soda('bottle_hiss_01', { startMs: 20 })]), all({ ...fizzTail, atMs: [350, 430], durationMs: 1500, gainDb: [-11, -8] }, [soda('poured_and_fizzing_01', { startMs: [700, 2200] })])],
    // One short "tsst", and the cap comes off.
    [all({ pitch: [-1, 1], highpassHz: 120, fadeOutMs: 90 }, [soda('bottle_hiss_02', { startMs: 8 })]), all({ pitch: [-1, 1], highpassHz: 200, atMs: [520, 640], gainDb: [-7, -4] }, [soda('cap_twist_01', { startMs: 420 })])],
    // A new bottle, a longer burst.
    [all({ pitch: [-1.5, 0], highpassHz: 120, fadeOutMs: 60 }, [soda('bottle_hiss_03', { startMs: 25 })]), all({ ...fizzTail, atMs: [180, 260], durationMs: 1200, gainDb: [-13, -10] }, [soda('poured_and_fizzing_01', { startMs: [2000, 3200] })])],
  ] },
  'coffee-pour': { designs: [
    // Steaming coffee into a cup, almost to the rim.
    [all({ pitch: [-0.8, 0.8], highpassHz: 110, fadeInMs: 30, fadeOutMs: 300 }, [coffee('steaming_cup_01', { startMs: [2440, 2560] })])],
    // From a pot into a mug.
    [all({ pitch: [-0.8, 0.8], highpassHz: 110, durationMs: [2800, 3600], fadeInMs: 25, fadeOutMs: 900 }, [coffee('coffee_in_mug_01', { startMs: [80, 300] })])],
    // The last drop of the kettle, a small mug.
    [all({ pitch: [-0.8, 0.8], highpassHz: 110, fadeOutMs: 200 }, [coffee('kettle_into_mug_01', { startMs: [0, 60] })])],
  ] },
  'straw-slurp': { designs: [
    // The last of a milkshake through a straw.
    [all({ pitch: [-1, 1], highpassHz: 150, fadeOutMs: 100 }, [straw('last_of_the_drink_02'), straw('last_of_the_drink_01')])],
    // An empty glass, and the straw hunts for the rest.
    [all({ pitch: [-1, 1], highpassHz: 150, fadeOutMs: 100 }, [straw('empty_glass_01'), straw('empty_glass_02'), straw('empty_glass_03')])],
    // Long, wet and rude.
    [all({ pitch: [-1, 1], highpassHz: 120, fadeOutMs: 150 }, [straw('straw_a_01', { durationMs: [1600, 2100] })])],
  ] },
  'soup-slurp': { designs: [
    // The spoon touches the plate, and the soup is slurped off it.
    [all({ highpassHz: 110, durationMs: 170, fadeOutMs: 60, gainDb: [2, 4] }, [slurp('soup_spoon_04')]), all({ highpassHz: 110, fadeInMs: 60, fadeOutMs: 150 }, [slurp('soup_spoon_04', { startMs: 130, atMs: 130 })])],
    // Hot soup, one long slurp.
    [all({ pitch: [-1, 1], highpassHz: 130, fadeOutMs: 120 }, [slurp('slurp_a_01')])],
    // Quick, spoon and all.
    [all({ highpassHz: 110, durationMs: 150, fadeOutMs: 60, gainDb: [2, 4] }, [slurp('soup_spoon_02'), slurp('soup_spoon_01'), slurp('soup_spoon_03')]), all({ pitch: [-0.6, 1], highpassHz: 110, fadeInMs: 50, fadeOutMs: 80 }, [slurp('soup_spoon_02', { startMs: 130, atMs: 130 }), slurp('soup_spoon_01', { startMs: 110, atMs: 130 })])],
    // Through the teeth, slow.
    [all({ pitch: [-1, 1], highpassHz: 130, durationMs: [1500, 2100], fadeInMs: 20, fadeOutMs: 200 }, [slurp('quiet_slurp_01', { startMs: [0, 200] })])],
  ] },
  'chip-bite': { designs: [
    // One big potato chip, a loud and crisp bite.
    [all({ ...crunch, highpassHz: 110 }, [bite('one_big_chip_01')])],
    // A corn chip between the front teeth.
    [all({ ...crunch, highpassHz: 110 }, [bite('chip_bite_03'), bite('chip_bite_01')]), all({ ...crunch, highpassHz: 200, atMs: [0, 15], gainDb: [-9, -6] }, [bite('chip_bite_02')])],
    // A few at once.
    [all({ ...crunch, highpassHz: 150, fadeOutMs: 80 }, [{ ...bite('chips_in_mouth_01'), durationMs: 450 }, { ...bite('chips_in_mouth_02'), durationMs: 450 }])],
    // All of it in the mouth.
    [all({ ...crunch, highpassHz: 260, fadeOutMs: 90 }, [bite('handful_of_chips_01')]), all({ ...crunch, highpassHz: 200, atMs: [20, 60], gainDb: [-8, -5] }, [bite('chip_bite_01'), bite('chip_bite_02')])],
  ] },
  'apple-bite': { designs: [
    // A big bite out of a crisp green apple.
    [all({ ...crunch, fadeOutMs: 100 }, [bite('granny_smith_01')])],
    // Teeth sink in, and the piece breaks off.
    [all({ ...crunch, fadeInMs: 10 }, [eaten('apple_bite_close_01', { startMs: 270 }), eaten('apple_bite_01', { startMs: 150 })])],
    // Very close, juice and all.
    [all({ ...crunch, fadeOutMs: 100 }, [bite('studio_apple_01')])],
    // Quick, with a second small crack.
    [all(crunch, [eaten('apple_bite_full_01', { startMs: 20 })])],
  ] },
  'carrot-bite': { designs: [
    // One hard snap between the front teeth.
    [all(crunch, [bite('carrot_snap_01')])],
    // It cracks, then it breaks.
    [all(crunch, [eaten('carrot_bite_01', { startMs: 70 }), eaten('carrot_bite_02', { startMs: 110 })])],
    // A short, dry one.
    [all(crunch, [{ ...eaten('carrot_bite_03', { startMs: 62 }), durationMs: 270, fadeOutMs: 110 }])],
    // A fast bite off the thin end.
    [all(crunch, [eaten('carrot_bite_04', { startMs: 96 })])],
  ] },
  'popcorn-eat': { designs: [
    // A handful at once: one big crunch and a second one.
    [all({ ...crunch, highpassHz: 200, fadeOutMs: 100 }, [corn('big_handful_01', { startMs: 190 }), corn('big_handful_02'), corn('big_handful_03')]), all({ ...crunch, highpassHz: 220, atMs: [20, 90], gainDb: [-3, 0], fadeOutMs: 200 }, [corn('kettle_corn_01'), corn('kettle_corn_03')])],
    // Kettle corn, lips closed.
    [all({ ...crunch, highpassHz: 220, fadeOutMs: 100 }, [corn('kettle_corn_01'), corn('kettle_corn_02'), corn('kettle_corn_03')])],
    // Plain popcorn, soft at first and then the hard bits.
    [all({ ...crunch, highpassHz: 220, fadeOutMs: 100 }, [corn('plain_popcorn_01'), corn('plain_popcorn_02')])],
  ] },
  'chewing': { loopMs: 9000, designs: [
    // Soft bread and pickles, mouth closed.
    [all({ ...loop, highpassHz: 420, durationMs: 10050, pan: [-0.15, 0.15] }, [chew('sandwich_01', { startMs: [0, 380] })])],
    // Crisp chips, bite after bite.
    [all({ ...loop, highpassHz: 160, durationMs: 10050, pan: [-0.15, 0.15] }, [chew('crisp_chips_01', { startMs: [0, 40] })])],
    // The sandwich a little earlier, slower.
    [all({ ...loop, highpassHz: 420, durationMs: 10050, pan: [-0.15, 0.15] }, [chew('sandwich_02', { startMs: [0, 380] })])],
  ] },
  'popcorn-popping': { loopMs: 10000, designs: [
    // A hand-cranked popper at full speed.
    [all({ ...loop, highpassHz: 90, durationMs: 11050, pan: [-0.35, -0.2] }, [popping('whirley_pop_01', { startMs: [0, 200] })]), all({ ...loop, highpassHz: 200, durationMs: 11050, pan: [0.5, 0.8], gainDb: [-11, -8] }, [popping('whirley_pop_02', { startMs: [0, 200] })])],
    // Kernels hit the lid of a thin steel pan, slower.
    [all({ ...loop, highpassHz: 90, durationMs: 11050, pan: -0.45 }, [popping('stove_pan_01', { startMs: [0, 200] })]), all({ ...loop, highpassHz: 90, durationMs: 11050, pan: 0.45, gainDb: [-3, 0] }, [popping('stove_pan_02', { startMs: [0, 200] })])],
    // Both at once: a pan at the end of its batch over the busy popper.
    [all({ ...loop, highpassHz: 90, durationMs: 11050, pan: [0.1, 0.3] }, [popping('whirley_pop_02', { startMs: [0, 200] })]), all({ ...loop, highpassHz: 300, durationMs: 11050, pan: [-0.7, -0.5], gainDb: [-10, -7] }, [popping('stove_pan_01', { startMs: [0, 200] })])],
  ] },
  'chips-bag-open': { designs: [
    // Two hands grab the bag, pull, and the seam rips.
    [all({ pitch: [-0.8, 0.8], highpassHz: 90, fadeOutMs: 80 }, [bag('bag_whole_01')])],
    // A bigger bag: crinkle, crinkle, rip.
    [all({ pitch: [-0.8, 0.8], highpassHz: 150, durationMs: [700, 1000], fadeOutMs: 160, gainDb: -5 }, [bag('crisps_bag_01'), bag('crisps_bag_02')]), all({ pitch: [-2.5, -1.2], highpassHz: 90, atMs: [620, 820], fadeOutMs: 80 }, [bag('bag_rip_01', { startMs: 300 })])],
    // Thick foil, slower, and open at last.
    [all({ pitch: [-0.8, 0.8], highpassHz: 150, fadeOutMs: 200, gainDb: -4 }, [bag('stiff_plastic_02', { durationMs: 1000 }), bag('stiff_plastic_01', { durationMs: 1000 })]), all({ pitch: [0.8, 2], highpassHz: 90, atMs: [780, 950], fadeOutMs: 80 }, [bag('bag_rip_01', { startMs: 330 })])],
  ] },
  'candy-unwrap': { designs: [
    // A peppermint in twisted cellophane.
    [all({ pitch: [-1, 1], highpassHz: 220, fadeOutMs: 100 }, [wrapper('peppermint_01')]), all({ pitch: [-1, 1], highpassHz: 220, atMs: [0, 90], gainDb: [-2, 1], fadeOutMs: 100 }, [wrapper('peppermint_02'), wrapper('peppermint_03')])],
    // A chocolate, the foil comes off in one go.
    [all({ pitch: [-1, 1], highpassHz: 200, durationMs: [1200, 1800], fadeOutMs: 200 }, [wrapper('chocolate_in_foil_01'), wrapper('chocolate_in_foil_02')])],
    // A stiff wrapper, corner by corner.
    [all({ pitch: [0, 2], highpassHz: 300, fadeOutMs: 100 }, [wrapper('crisp_wrapper_01'), wrapper('crisp_wrapper_03'), wrapper('crisp_wrapper_04')])],
  ] },
  'zip-jacket': { designs: [
    // Zipped all the way up.
    [pull(['hoodie_zip_01'])],
    // Zipped open in one go.
    [pull(['hoodie_zip_02'])],
    // A short, quick pull.
    [pull(['hoodie_zip_04', 'hoodie_zip_06', 'short_pulls_02'], { fadeOutMs: 15 })],
    // Heavy winter coat, coarse teeth.
    [pull(['winter_coat_zip_01'], { fadeOutMs: 80 })],
  ] },
  'jacket-on': { designs: [
    // An arm into the sleeve, then the coat settles.
    [all({ pitch: [-0.8, 0.8], highpassHz: 130, fadeOutMs: 150 }, [coat('winter_coat_01')]), all({ pitch: [-0.8, 0.8], highpassHz: 130, atMs: [1150, 1350], fadeInMs: 40, fadeOutMs: 150 }, [coat('winter_coat_03'), coat('winter_coat_04')])],
    // One long rustle, shrugged over the shoulders.
    [all({ pitch: [-0.8, 0.8], highpassHz: 130, fadeOutMs: 150 }, [coat('winter_coat_02')])],
    // Thrown on in a hurry.
    [all({ pitch: [0.8, 2], highpassHz: 130, fadeOutMs: 150 }, [coat('winter_coat_04', { startMs: [0, 60] })]), all({ pitch: [0.5, 1.5], highpassHz: 130, atMs: [520, 640], gainDb: [-5, -2], fadeInMs: 40, fadeOutMs: 150 }, [coat('winter_coat_03'), coat('winter_coat_01')])],
  ] },
  'belt-pull': { designs: [
    // A wide leather belt whipped out of the loops, the buckle jingles.
    [all({ pitch: [-0.8, 0.8], highpassHz: 130, fadeInMs: 20, fadeOutMs: 60 }, [belt('wide_belt_off_01', { startMs: [0, 700] })])],
    // The buckle comes open, the belt slides out of the loops.
    [all({ pitch: [-0.8, 0.8], highpassHz: 300, fadeOutMs: 100 }, [belt('belt_buckle_02'), belt('belt_buckle_01')]), all({ pitch: [-0.8, 0.8], highpassHz: 260, gainDb: [-3, 0], atMs: [520, 640], fadeOutMs: 100 }, [belt('leather_belt_02'), belt('leather_belt_04')])],
    // The last of it, buckle first.
    [all({ pitch: [0, 1.5], highpassHz: 130, fadeInMs: 20, fadeOutMs: 60 }, [belt('wide_belt_off_01', { startMs: [1850, 2050] })])],
  ] },
  'shoe-tie': { designs: [
    // Laces pulled tight, tug by tug.
    [all({ pitch: [-0.8, 0.8], highpassHz: 260, fadeOutMs: 80 }, [lace('lace_pulls_01')])],
    // The bow, and one last pull.
    [all({ pitch: [-0.8, 0.8], highpassHz: 260, fadeOutMs: 100 }, [lace('tight_bow_01', { startMs: [950, 965] })]), all({ pitch: [-0.8, 0.8], highpassHz: 260, gainDb: [-3, 0], atMs: [820, 900], fadeOutMs: 100 }, [lace('lace_pulls_02')])],
    // Loop by loop, unhurried.
    [all({ pitch: [-0.8, 0.8], highpassHz: 260, fadeOutMs: 100 }, [lace('tight_bow_02')])],
  ] },
  'finger-drum': { designs: [
    // Four fingers on the table, again and again.
    [roll([0, 0], ['tabletop_roll_02', 'tabletop_roll_04']), roll([640, 720], ['tabletop_roll_03', 'tabletop_roll_01'], { gainDb: [-3, 0] }), roll([1300, 1420], ['tabletop_roll_04', 'tabletop_roll_02', 'tabletop_roll_03'], { gainDb: [-3, 0] })],
    // A hollow desk, slower.
    [roll([0, 0], ['desk_roll_01', 'desk_roll_03']), roll([730, 810], ['desk_roll_02', 'desk_roll_04'], { gainDb: [-3, 0] })],
    // Once.
    [roll([0, 0], ['tabletop_roll_03', 'tabletop_roll_04', 'tabletop_roll_02'])],
  ] },
  'haircut-scissors': { designs: [
    // Two slow snips through thick hair.
    [snip([0, 0], [1, 2, 6]), snip([820, 960], [4, 5, 7, 8], { gainDb: [-4, 0] })],
    // A barber's quick little snips.
    [all({ pitch: [-0.8, 0.8], highpassHz: 900, fadeOutMs: 60 }, [shears('barber_snips_01'), shears('barber_snips_04')])],
    // One clean cut.
    [snip([0, 0], [3, 9, 8, 4])],
    // Scissors that crunch through a whole lock.
    [snip([0, 0], [10, 2])],
  ] },
  'razor-shave': { designs: [
    // A straight razor on stubble, stroke by stroke.
    [all({ pitch: [-0.8, 0.8], highpassHz: 1300, fadeOutMs: 80 }, [razor('straight_razor_01'), razor('straight_razor_02')])],
    // A safety razor down the cheek.
    [all({ pitch: [-0.8, 0.8], highpassHz: 300, fadeOutMs: 80 }, [razor('razor_blade_01'), razor('razor_blade_02'), razor('razor_blade_07')])],
    // Two longer scrapes along the jaw.
    [all({ pitch: [-0.8, 0.8], highpassHz: 1300, fadeOutMs: 80 }, [razor('straight_razor_04'), razor('straight_razor_05')])],
    // Safety razor, several short strokes.
    [all({ pitch: [-0.8, 0.8], highpassHz: 300, fadeOutMs: 80 }, [razor('razor_blade_03'), razor('razor_blade_04'), razor('razor_blade_05')])],
  ] },
  'tooth-brushing': { loopMs: 4000, designs: [
    // Short, quick strokes at the front.
    [all({ pitch: [-0.5, 0.8], highpassHz: 550, durationMs: 5100 }, [brushing('brushing_a_01')])],
    // Further back, the mouth is half open.
    [all({ pitch: [-0.5, 0.5], highpassHz: 160, durationMs: 5100 }, [brushing('brushing_b_01', { startMs: [0, 600] }), brushing('brushing_b_02', { startMs: [0, 900] })])],
    // The other side.
    [all({ pitch: [-0.5, 0.5], highpassHz: 550, durationMs: 5100 }, [brushing('brushing_a_02')])],
  ] },
  'nail-file': { designs: [
    // Quick back and forth with an emery board.
    [all({ pitch: [-0.8, 0.8], highpassHz: 400, fadeOutMs: 20 }, [filed('emery_board_01')])],
    // Slower, on one nail.
    [all({ pitch: [-0.8, 0.8], highpassHz: 400, fadeOutMs: 20 }, [filed('emery_board_03'), filed('emery_board_02')])],
    // A fine file, longer.
    [all({ pitch: [-0.8, 0.8], highpassHz: 1800, fadeOutMs: 40, durationMs: [1240, 1290] }, [filed('nail_board_01', { startMs: [0, 20] }), filed('nail_board_01', { startMs: [2660, 2680] })])],
  ] },
  'head-scratch': { designs: [
    // Fingernails on the scalp, quick.
    [all({ pitch: [-0.8, 0.8], highpassHz: 150, fadeOutMs: 100, durationMs: [1100, 1700] }, [scalp('nails_on_scalp_01', { startMs: [0, 60] }), scalp('nails_on_scalp_02', { startMs: [0, 100] })])],
    // Lighter and slower, thinking.
    [all({ pitch: [-0.8, 0.8], highpassHz: 150, fadeOutMs: 100 }, [scalp('nails_on_scalp_04', { startMs: [0, 500] })])],
    // It trails off.
    [all({ pitch: [-0.8, 0.8], highpassHz: 150, fadeOutMs: 150, durationMs: [1300, 1900] }, [scalp('nails_on_scalp_03', { startMs: [0, 300] })])],
  ] },
  'hand-rub': { designs: [
    // Rubbing cold hands, fast.
    [all({ pitch: [-0.5, 1], highpassHz: 120, durationMs: [1700, 2600], fadeInMs: 30, fadeOutMs: 160 }, [palms('palms_rubbed_01', { startMs: [0, 1200] }), palms('palms_rubbed_01', { startMs: [2200, 3100] })])],
  ] },
  'bread-cut': { designs: [
    // Sawing through a crust.
    [all({ pitch: [-0.8, 0.8], highpassHz: 110, fadeOutMs: 90 }, [bread('bread_knife_01'), bread('bread_knife_03')])],
    // A hard crust, pressed down.
    [all({ pitch: [-0.8, 0.8], highpassHz: 110, fadeOutMs: 90 }, [bread('bread_knife_02'), bread('bread_knife_04')])],
    // A soft loaf on a wooden board.
    [all({ pitch: [-0.5, 0.8], highpassHz: 130, fadeOutMs: 120, durationMs: [1800, 2600] }, [bread('fresh_loaf_01', { startMs: [780, 1500] })]), all({ pitch: [0.5, 2], highpassHz: 900, gainDb: [-7, -4], fadeOutMs: 120, durationMs: 1700 }, [bread('bread_knife_03'), bread('bread_knife_01')])],
  ] },
  'toast-scrape': { designs: [
    // Butter on crisp toast, two strokes.
    [all({ pitch: [-0.8, 0.8], highpassHz: 140, fadeOutMs: 90 }, [toast('knife_on_toast_01'), toast('knife_on_toast_04')])],
    // Scraping off the burnt bits.
    [all({ pitch: [-0.8, 0.8], highpassHz: 140, fadeOutMs: 90 }, [toast('burnt_toast_01')]), all({ pitch: [-0.8, 0.8], highpassHz: 140, atMs: [1150, 1230], fadeOutMs: 90 }, [toast('burnt_toast_02'), toast('burnt_toast_03')])],
    // Fast, back and forth.
    [all({ pitch: [-0.8, 0.8], highpassHz: 140, fadeOutMs: 90 }, [toast('knife_on_toast_02'), toast('knife_on_toast_05')])],
    // One long scrape.
    [all({ pitch: [-0.8, 0.8], highpassHz: 140, fadeOutMs: 90 }, [toast('knife_on_toast_03')])],
  ] },
  'whisk-bowl': { designs: [
    // A wire whisk in a steel bowl.
    [all({ pitch: [-0.8, 0.8], highpassHz: 130, durationMs: [2400, 3000], fadeOutMs: 200 }, [whisked('whisk_in_steel_bowl_01', { startMs: [0, 12] })])],
    // Eggs beaten with a fork, fast.
    [all({ pitch: [-0.8, 0.8], highpassHz: 150, durationMs: [2200, 2900], fadeOutMs: 180 }, [whisked('fork_in_eggs_01', { startMs: [0, 700] }), whisked('fork_in_eggs_02', { startMs: [0, 700] })])],
    // A deep metal bowl, slower and heavier.
    [all({ pitch: [-0.8, 0.8], highpassHz: 130, durationMs: [2200, 2900], fadeOutMs: 250 }, [whisked('eggs_in_iron_bowl_01')])],
    // A small ceramic cup, the fork rattles.
    [all({ pitch: [-0.8, 0.8], highpassHz: 170, durationMs: [2200, 2900], fadeOutMs: 180 }, [whisked('eggs_in_ramekin_01'), whisked('eggs_in_ramekin_02')])],
  ] },
  'vegetable-peel': { designs: [
    // Three strokes down a carrot.
    [...shaved([0, 0], [1, 2, 3]), ...shaved([640, 720], [4, 5, 6]), ...shaved([1300, 1440], [7, 8, 2])],
    // One long stroke.
    [...shaved([0, 0], [5, 6, 7])],
    // Two quick ones.
    [...shaved([0, 0], [8, 1, 4]), ...shaved([500, 580], [3, 7, 5])],
  ] },
  'vegetable-grate': { designs: [
    // Carrots on a steel grater, up and down.
    [all({ pitch: [-0.8, 0.8], highpassHz: 110, durationMs: [1700, 2600], fadeOutMs: 90 }, [grater('vegetable_fast_01', { startMs: [0, 1600] })])],
    // Slow strokes, the last bit of the carrot.
    [all({ pitch: [-0.8, 0.8], highpassHz: 110, fadeOutMs: 80 }, [grater('vegetable_slow_01'), grater('vegetable_slow_02')])],
    // A finer grater, short and quick.
    [all({ pitch: [1, 2.2], highpassHz: 150, durationMs: [1100, 1600], fadeOutMs: 90 }, [grater('vegetable_fast_02', { startMs: [1300, 2300] })])],
  ] },
  'pepper-grinder': { designs: [
    // A steel mill, fast turns.
    [all({ pitch: [-0.8, 0.8], highpassHz: 160, fadeOutMs: 90, durationMs: [1900, 2400] }, [pepper('steel_mill_01', { startMs: [0, 450] })]), all({ pitch: [0, 1.5], highpassHz: 200, gainDb: [-5, -2], fadeOutMs: 90, durationMs: 2000 }, [pepper('hand_grinder_01', { startMs: [0, 60] })])],
    // Right over the plate, coarse corns breaking.
    [all({ pitch: [-0.8, 0.8], highpassHz: 240, fadeOutMs: 120, durationMs: [1900, 2800] }, [pepper('close_grinder_01', { startMs: [0, 900] })]), all({ pitch: [1, 2.5], highpassHz: 5000, gainDb: [-10, -7], fadeOutMs: 120, durationMs: 1800 }, [pepper('steel_mill_01', { startMs: [0, 800] })])],
    // Wrist turns, one after the other.
    [all({ pitch: [-0.8, 0.8], highpassHz: 160, fadeOutMs: 90, durationMs: [1900, 2600] }, [pepper('hand_grinder_01', { startMs: [0, 60] }), pepper('hand_grinder_01', { startMs: [1080, 1120] })])],
  ] },
  'cereal-pour': { designs: [
    // A bowl of flakes from the box.
    [all({ pitch: [-0.8, 0.8], highpassHz: 190, fadeInMs: 25, fadeOutMs: 350, durationMs: [2500, 3300] }, [cereal('into_plastic_bowl_01', { startMs: [120, 600] })])],
    // Into a china bowl that rings a little.
    [all({ pitch: [-0.8, 0.8], highpassHz: 90, fadeInMs: 25, fadeOutMs: 350, durationMs: [2500, 3300] }, [cereal('into_china_bowl_01', { startMs: [0, 150] })])],
    // Filling up, the flakes land on flakes.
    [all({ pitch: [-0.8, 0.8], highpassHz: 90, fadeInMs: 25, fadeOutMs: 350, durationMs: [2300, 3200] }, [cereal('into_china_bowl_01', { startMs: [2700, 4300] })])],
  ] },
};
