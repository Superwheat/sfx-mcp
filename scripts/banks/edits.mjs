// Sounds for video editing: risers, impacts, title hits, pops, writing and small cues. See EDITING.md: every seed of one sound peaks at the same time.
const take = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
// The same settings for every take of one slot.
const all = (settings, pool) => pool.map(layer => ({ ...settings, ...layer }));

const door = take('edits-door-slam'), dumpster = take('edits-dumpster'), wall = take('edits-wall-slam'), drum = take('edits-orchestra-drum');
const firework = take('edits-firework'), timber = take('melee-timber'), steel = take('steel-strikes'), cupboard = take('kitchen-cupboards');

// A real decay played backwards: it grows out of nothing and ends on its own attack at `peakMs`.
const swellTo = (peakMs, lengthMs, options, pool) => all({ reverse: true, atMs: peakMs - lengthMs, durationMs: lengthMs, fadeInMs: lengthMs * 0.9, fadeOutMs: 3, ...options }, pool);
// What rings on after the peak of a riser, from the same kind of object.
const ringOut = (peakMs, options, pool) => all({ atMs: peakMs - 8, fadeInMs: 8, gainDb: [-13, -11], durationMs: 700, fadeOutMs: 600, ...options }, pool);

const container = take('edits-container'), cymbal = take('edits-cymbal'), sheet = take('edits-thunder-sheet'), tank = take('edits-gas-tank'), cabinet = take('edits-filing-cabinet'), plate = take('guns2-steel-plate'), keg = take('ruin-drum'), boiler = take('trains-boiler');
const anchor = take('water-anchor'), echo = take('edits-echo-bang'), lightning = take('edits-lightning');

// The crack at the front of a boom: a real sharp contact, high-passed so it only adds the edge. It also fixes the loudest moment to the cut.
const woodCrack = options => all({ pitch: [-0.5, 0.5], gainDb: [-1.5, 0], highpassHz: 400, durationMs: 260, fadeOutMs: 160, ...options },
  [timber('axe_into_hollow_boat_01', 5), timber('axe_into_hollow_boat_03', 8), cupboard('cabinet_door_close_01', 411), cupboard('cabinet_door_close_03', 751)]);
// The brightest cracks only, for drums and doors that have little edge of their own.
const snap = options => all({ pitch: [-0.3, 1], gainDb: [-2, -1], highpassHz: 900, durationMs: 260, fadeOutMs: 180, ...options },
  [cupboard('cabinet_door_close_01', 411), firework('firework_crack_03', 6), cupboard('cabinet_door_close_03', 751), cabinet('cabinet_bang_01', 5)]);
const steelCrack = options => all({ pitch: [-1, 0.5], gainDb: [-3, -1.5], highpassHz: 500, durationMs: 300, fadeOutMs: 200, ...options },
  [steel('steel_on_steel_04', 8), steel('steel_on_steel_05', 8), steel('steel_on_steel_10', 7), steel('steel_on_steel_01', 8)]);
const fireworkCrack = options => all({ pitch: [-1, 1], gainDb: [-1.5, 0], highpassHz: 250, durationMs: 900, fadeOutMs: 600, ...options },
  [firework('firework_crack_04', 8), firework('firework_crack_05', 9), firework('firework_crack_01', 7)]);
// The same crack backwards: it closes a reversed boom with a hard edge at 1 s.
const backCrack = options => all({ pitch: 0, gainDb: [-2, 0], reverse: true, atMs: 700, highpassHz: 400, durationMs: 300, fadeInMs: 200, fadeOutMs: 1, ...options },
  [timber('axe_into_hollow_boat_01', 6.5), timber('axe_into_hollow_boat_03', 9), cupboard('cabinet_door_close_01', 412), cupboard('cabinet_door_close_03', 752)]);
// Real reverb behind a drier hit: the ends of two slams in a big hall, one left and one right, high-passed.
const hall = options => ['01', '02'].map((take, i) => all({ gainDb: [-15, -13], highpassHz: 220, fadeInMs: 40, durationMs: 3000, fadeOutMs: 1600, pitch: [-1, 1], pan: i ? 0.65 : -0.65, ...options }, [door(`hall_metal_door_slam_${take}`, i ? 90 : 60)]));
// Weight under a boom, open enough to keep its beater.
const weight = options => all({ gainDb: [-10, -8], highpassHz: 35, durationMs: 1400, fadeOutMs: 700, ...options },
  [drum('bass_drum_fff_01', 9), drum('bass_drum_fff_01', 9, { pitch: [-1.5, -1] })]);

const many = (play, prefix, list) => list.map(([number, startMs]) => play(`${prefix}_${String(number).padStart(2, '0')}`, startMs));
const clock = take('clockwork-clock-ticking'), timer = take('clockwork-kitchen-timer'), block = take('wood-blocks');
// One tick of a real clock, on the beat.
const metronomeTicks = many(take('music-ticks'), 'metronome', [[1, 10], [2, 10], [3, 9], [4, 9]]);
const clockTick = options => all({ gainDb: [-9, -7], highpassHz: 600, pitch: [-1, 1], durationMs: 90, fadeOutMs: 60, ...options }, metronomeTicks);

// A dry wooden knock on the front of a beat.
const beat = options => all({ gainDb: [-4, -2], highpassHz: 350, pitch: [-1, 1], durationMs: 120, fadeOutMs: 80, ...options },
  [timber('axe_into_hollow_boat_01', 5), timber('axe_into_hollow_boat_03', 8), cupboard('cabinet_door_close_01', 411)]);
const strings = take('music-strings-long'), harp = take('music-harp'), vibes = take('music-vibraphone'), tube = take('music-bells'), howl = take('weather-wind-howl');
const gong = take('edits-gong'), bowed = take('edits-bowed-metal'), wave = take('water-waves-rocks'), gust = take('weather-wind-gust'), swell = take('edits-wind'), cello = take('edits-cello-slide'), timpani = take('edits-timpani');
const chime = take('hand-chimes'), celesta = take('celesta'), piano = take('music-piano');
// One chord on one instrument: every note backwards into `atMs`, then the same notes struck together there. Nothing follows them.
const reveal = (atMs, swellDb, notes, ring, backMs = 0) => notes.flatMap(([play, id, startMs, pitch, gainDb]) => [
  [play(id, startMs + backMs, { reverse: true, pitch, gainDb: gainDb + swellDb, atMs: 0, durationMs: atMs, fadeInMs: atMs * 0.9, fadeOutMs: 6, highpassHz: 90 })],
  [play(id, startMs, { pitch, gainDb, atMs, durationMs: ring, fadeOutMs: ring * 0.6, highpassHz: 60 })],
]);
const till = take('clockwork-cash-register'), coin = take('coins'), pour = take('coins-pour');
const type = take('clockwork-typewriter');
// A burst of typed letters in an even rhythm: the first at once, the last and firmest at 0.8 s with a second machine's weight under it.
const typed = (keys, count, weightKey) => {
  const everyMs = 795 / (count - 1);
  return [...Array.from({ length: count }, (_, i) => {
    const first = !i, last = i === count - 1, at = everyMs * i, sway = everyMs * 0.08;
    return keys.map((_, k) => keys[(k + i * 3) % keys.length]).map(([id, peakMs]) => type(id, peakMs - 5, {
      atMs: first || last ? at : [at - sway, at + sway], pitch: [-0.4, 0.4], gainDb: last ? 0 : [-7, -4], durationMs: last ? 190 : everyMs + 60, fadeOutMs: last ? 110 : 40, highpassHz: 90 }));
  }), [type(weightKey[0], weightKey[1] - 5, { atMs: 795, gainDb: [-8, -6], pitch: [-1, 0], durationMs: 170, fadeOutMs: 110, highpassHz: 90 })]];
};

const pop = take('edits-mouth-pop'), cork = take('kitchen-cork'), bubble = take('water-bubbles'), chess = take('sports-chess'), piece = take('sports-game-piece'), torch = take('gear-flashlight'), camera = take('clockwork-camera');
const handbell = take('handbells'), glass = take('glass'), stamp = take('clockwork-rubber-stamp'), heart = take('edits-heartbeat');
const wrap = take('edits-bubble-wrap'), lid = take('edits-small-lid');
const button = take('edits-plastic-button'), smallBlock = take('edits-wood-block'), dingGlass = take('edits-glass-ding'), bowl = take('edits-singing-bowl');
const tonguePops = many(pop, 'tongue_pop', [[2, 9], [6, 9], [8, 9], [9, 9], [10, 9], [15, 9], [16, 9], [3, 9], [18, 9]]);
const highPops = many(pop, 'lip_pop_high', [[4, 8], [6, 9], [8, 9], [11, 7], [3, 10], [9, 7]]);
const lowPops = many(pop, 'lip_pop_low', [[2, 9], [6, 9], [4, 9], [3, 8]]);

const chalk = take('edits-chalk'), marker = take('edits-marker'), sketch = take('edits-pencil-circle'), pencil = take('gear-pencil'), slam = take('edits-stamp'), sticker = take('edits-sticker');
const scratch = take('edits-record-scratch'), polaroid = take('edits-polaroid'), swipe = take('edits-swipe'), paper = take('gear-paper-slide'), slap = take('melee-slap'), stick = take('melee-stick');
// The tip touches down: this first contact is the loudest moment of every written sound, so it can sit on a frame.
const chalkTap = options => all({ pitch: [-1, 1], highpassHz: 150, durationMs: 70, fadeOutMs: 45, ...options }, [chalk('chalk_stroke_01', 6), chalk('chalk_stroke_02', 6), chalk('chalk_stroke_03', 6), chalk('chalk_words_06', 6)]);
const markerTap = options => all({ pitch: [0, 2], highpassHz: 220, durationMs: 60, fadeOutMs: 45, ...options }, [marker('whiteboard_marker_short_03', 6), marker('whiteboard_marker_short_04', 5), marker('whiteboard_marker_short_01', 5)]);
const pencilTap = options => all({ pitch: [0, 2], highpassHz: 220, durationMs: 40, fadeOutMs: 28, ...options }, [pencil('pencil_on_card_04', 408), pencil('pencil_on_card_01', 415)]);

const gasp = take('edits-crowd-gasp'), vinyl = take('edits-vinyl'), hiss = take('edits-tape-hiss'), cine = take('edits-film-camera'), projector = take('clockwork-projector');
const charge = take('flash-charge');
const rim = take('edits-rimshot'), flash = take('edits-camera-flash'), boing = take('edits-boing'), breath = take('voices-breath');
// A loop recorded in mono, made wide: two different stretches of the same recording, left and right.
const wide = (play, id, left, right, options) => [[play(id, left, { pan: -0.7, ...options })], [play(id, right, { pan: 0.7, ...options })]];

export default {
  'text-pop': {
    designs: [
      // A tongue pop, dry and round, with a knock of hollow wood in it.
      [all({ pitch: [-1, 1], highpassHz: 90 }, tonguePops), all({ gainDb: [-11, -9], pitch: [0, 2], highpassHz: 300, durationMs: 90, fadeOutMs: 50 }, many(block, 'hollow_block_knock', [[1, 7], [2, 7], [3, 7]]))],
      // Lips pop open: the note jumps upwards.
      [all({ pitch: [-0.5, 1.5], highpassHz: 90 }, highPops), all({ gainDb: [-13, -11], pitch: [2, 4], highpassHz: 900, durationMs: 60, fadeOutMs: 40 }, tonguePops)],
      // The cap comes off a tiny glass vial.
      [all({ pitch: [-0.5, 1.5], highpassHz: 90, durationMs: 170, fadeOutMs: 120 }, [lid('vial_pop_01', 10)]), all({ gainDb: [-9, -7], pitch: [2, 4], highpassHz: 700, durationMs: 60, fadeOutMs: 40 }, tonguePops)],
      // A small cork twisted out of its bottle.
      [all({ pitch: [-0.5, 1], highpassHz: 90, durationMs: 120, fadeOutMs: 70 }, [cork('cork_twist_pop_01', 52), cork('cork_pulled_pop_04', 32), cork('cork_pulled_pop_03', 32)]), all({ gainDb: [-3, -1], pitch: [1, 2], highpassHz: 150, durationMs: 90, fadeOutMs: 60 }, highPops)],
    ],
  },
  'pop-soft': {
    designs: [
      // Lips part softly: a low, round plop.
      [all({ pitch: [-0.5, 1], highpassHz: 60 }, lowPops), all({ gainDb: [-15, -13], pitch: [-2, 0], highpassHz: 500, durationMs: 70, fadeOutMs: 50 }, tonguePops)],
      // One bubble breaks at the surface.
      [all({ pitch: [0, 1], highpassHz: 90, durationMs: 62, fadeOutMs: 40 }, [bubble('air_burst_2', 440)]), all({ gainDb: [-9, -7], pitch: [-1, 1], highpassHz: 300, durationMs: 70, fadeOutMs: 50 }, highPops)],
      // A stopper leaves a decanter with a soft breath of air.
      [all({ pitch: [-0.5, 1.5], highpassHz: 80, durationMs: 100, fadeOutMs: 75 }, many(cork, 'bottle_cork_pop', [[1, 5], [2, 6], [3, 7], [8, 4]])), all({ gainDb: [-5, -3], pitch: [-3, -1], highpassHz: 300, durationMs: 70, fadeOutMs: 50 }, tonguePops)],
    ],
  },
  'pop-bubble': {
    designs: [
      // One blister of bubble wrap pressed flat, with a round pop inside it.
      [all({ pitch: [-1, 1], highpassHz: 150, durationMs: 80, fadeOutMs: 50 }, many(wrap, 'bubble_wrap_pop', [[1, 7], [2, 7], [3, 7], [4, 7], [6, 7], [8, 7], [10, 7]])), all({ gainDb: [-3, -1], pitch: [1, 3], highpassHz: 150, durationMs: 80, fadeOutMs: 55 }, highPops)],
      // A soap bubble's blip: lips and water, quick and wet.
      [all({ pitch: [2, 3], highpassHz: 150, durationMs: 100, fadeOutMs: 60 }, highPops), all({ gainDb: [-7, -5], pitch: [3, 5], highpassHz: 250, durationMs: 110, fadeOutMs: 70 }, [bubble('air_burst_2', 440), bubble('air_burst_4', 224)])],
      // An air bubble breaks at the surface of the water.
      [all({ pitch: [1, 2], highpassHz: 120, durationMs: 62, fadeOutMs: 46 }, [bubble('air_burst_2', 440)]), all({ gainDb: [-9, -7], pitch: [2, 4], highpassHz: 1000, durationMs: 50, fadeOutMs: 35 }, many(wrap, 'bubble_wrap_pop', [[1, 7], [2, 7], [3, 7]]))],
    ],
  },
  'click-soft': {
    designs: [
      // One soft plastic button.
      [all({ pitch: [-0.5, 1.5], highpassHz: 120, durationMs: 24, fadeOutMs: 14 }, [button('plastic_button_click_01', 0)]), all({ gainDb: [-7, -5], pitch: [0, 2], highpassHz: 900, durationMs: 40, fadeOutMs: 25 }, [torch('small_flashlight_click_01', 5), torch('mag_light_switch_04', 5)])],
      // The rubber button of a torch, pressed gently.
      [all({ pitch: [-1, 0.5], highpassHz: 90, durationMs: 60, fadeOutMs: 40 }, [torch('mag_light_switch_04', 5), torch('mag_light_switch_06', 5), torch('mag_light_switch_05', 5)]), all({ gainDb: [6, 7], pitch: [-3, -1], durationMs: 60, fadeOutMs: 40, highpassHz: 90 }, [piece('counter_a1', 14), piece('counter_a2', 11)])],
      // The little shutter of a compact camera, a small pop of the lips under it.
      [all({ pitch: [-1, 0.5], highpassHz: 90, durationMs: 60, fadeOutMs: 40 }, [camera('yunon_shutter_02', 7)]), all({ gainDb: [-13, -11], pitch: [2, 4], durationMs: 32, fadeOutMs: 22, highpassHz: 120 }, highPops)],
    ],
  },
  'tick-soft': {
    designs: [
      // A small wood block touched with a hard mallet.
      [all({ pitch: [-0.5, 1.5], highpassHz: 150, durationMs: 90, fadeOutMs: 60 }, many(smallBlock, 'small_wood_block', [[1, 6], [4, 6], [5, 5], [6, 5]])), all({ gainDb: [-9, -7], pitch: [2, 4], highpassHz: 300, durationMs: 60, fadeOutMs: 40 }, many(block, 'hollow_block_knock', [[1, 7], [2, 7], [3, 7]]))],
      // One beat of an old clockwork metronome.
      [all({ pitch: [-1, 1], highpassHz: 150, durationMs: 100, fadeOutMs: 60 }, metronomeTicks), all({ gainDb: [-9, -7], pitch: [2, 4], highpassHz: 300, durationMs: 60, fadeOutMs: 40 }, many(block, 'hollow_block_knock', [[1, 7], [2, 7], [3, 7]]))],
      // A counter set down on a wooden board with one finger.
      [all({ pitch: [0, 2], highpassHz: 150, durationMs: 60, fadeOutMs: 40 }, [piece('piece_b10', 12), piece('piece_b4', 11), piece('piece_b7', 13)]), all({ gainDb: [-13, -11], highpassHz: 1500, pitch: [0, 2], durationMs: 40, fadeOutMs: 25 }, [torch('mag_light_switch_04', 5), torch('mag_light_switch_06', 5)])],
      // One tick of an old clock with a wooden case.
      [all({ pitch: [-1, 1], highpassHz: 400, durationMs: 50, fadeOutMs: 35 }, [clock('slava_alarm_clock_ticking_01', 1401), clock('slava_alarm_clock_ticking_01', 5187)]), all({ gainDb: [-7, -5], pitch: [2, 4], highpassHz: 300, durationMs: 60, fadeOutMs: 40 }, many(block, 'hollow_block_knock', [[1, 7], [2, 7], [3, 7]]))],
    ],
  },
  'ding-clean': {
    designs: [
      // A kitchen timer's bell, with a hand chime ringing the same note an octave below.
      [all({ pitch: [-0.1, 0.1], durationMs: 1500, fadeOutMs: 1200, highpassHz: 200 }, [timer('kitchen_timer_ding_01', 38)]), all({ gainDb: [-7, -5], pitch: -0.66, durationMs: 1500, fadeOutMs: 1100, highpassHz: 200 }, [chime('hand_chime_as5', 6)])],
      // Two small handbells, a clean fifth.
      [all({ pitch: 0, durationMs: 1600, fadeOutMs: 1200, highpassHz: 200 }, [handbell('handbell_e1', 7), handbell('handbell_f1', 7, { pitch: -0.88 })]), all({ gainDb: [-7, -5], pitch: 0.12, durationMs: 1400, fadeOutMs: 1100, highpassHz: 200 }, [handbell('handbell_b1', 7)])],
      // An empty wine glass tapped with a teaspoon.
      [all({ pitch: [0, 0.6], durationMs: 1340, fadeOutMs: 900, highpassHz: 200 }, [dingGlass('wine_glass_spoon_01', 5)]), all({ gainDb: [-13, -11], pitch: 0, durationMs: 300, fadeOutMs: 200, highpassHz: 4000 }, many(dingGlass, 'glass_fork_tap', [[3, 8], [5, 8], [6, 9]]))],
    ],
  },
  'bell-soft': {
    designs: [
      // A Himalayan singing bowl touched with a felt beater, a hand chime ringing the same A.
      [all({ pitch: 0, durationMs: 2600, fadeInMs: 14, fadeOutMs: 2200, highpassHz: 90 }, [bowl('himalayan_bowl_d_01', 4)]), all({ gainDb: [-9, -7], pitch: 0.03, durationMs: 2600, fadeOutMs: 2200, highpassHz: 90 }, [chime('hand_chime_a4', 7)])],
      // A tubular bell touched softly, a vibraphone bar ringing the same C.
      [all({ pitch: 0, durationMs: 2600, fadeOutMs: 2200, highpassHz: 90 }, [tube('tubular_bell_c_01', 4)]), all({ gainDb: [-9, -7], pitch: -0.12, durationMs: 2600, fadeOutMs: 2100, highpassHz: 90 }, [vibes('vibraphone_c5_01', 8)])],
      // A lower Himalayan bowl, tapped with a wooden stick.
      [all({ pitch: 0, durationMs: 2600, fadeInMs: 6, fadeOutMs: 2200, highpassHz: 90 }, [bowl('himalayan_bowl_a_01', 4)]), all({ gainDb: [-17, -15], pitch: 0, durationMs: 260, fadeOutMs: 200, highpassHz: 1500 }, [bowl('tibetan_bowl_stick_01', 0)])],
    ],
  },
  'heartbeat-hit': {
    designs: [
      // A real heart with a soft-beaten bass drum behind both beats.
      [all({ pitch: [0, 1], durationMs: 260, fadeOutMs: 120, highpassHz: 35 }, [heart('heart_beat_01', 62), heart('heart_beat_02', 40), heart('heart_beat_03', 40)]),
        all({ gainDb: [-4, -2], pitch: [0, 1], holdMs: 70, decayMs: 90, durationMs: 270, fadeOutMs: 100, highpassHz: 40 }, [drum('bass_drum_soft_beater_01', 0)]),
        all({ atMs: 280, gainDb: [-5, -3], pitch: [2, 3], durationMs: 300, fadeOutMs: 180, highpassHz: 40 }, [heart('heart_beat_04', 40), heart('heart_beat_05', 40)]),
        all({ atMs: 280, gainDb: [-9, -7], pitch: [2, 3], holdMs: 60, decayMs: 110, durationMs: 500, fadeOutMs: 300, highpassHz: 45 }, [drum('bass_drum_muted_01', 5)])],
      // Taiko skin struck softly twice, like a heart in a film.
      [all({ pitch: [-2, -1], holdMs: 80, decayMs: 90, durationMs: 270, fadeOutMs: 100, highpassHz: 35 }, [drum('taiko_stroke_01', 9), drum('taiko_stroke_02', 9)]),
        all({ gainDb: [-4, -2], pitch: [0, 1], durationMs: 260, fadeOutMs: 120, highpassHz: 35 }, [heart('heart_beat_02', 40), heart('heart_beat_01', 62)]),
        all({ atMs: 280, gainDb: [-6, -4], pitch: [0, 1], holdMs: 60, decayMs: 120, durationMs: 600, fadeOutMs: 350, highpassHz: 40 }, [drum('taiko_stroke_03', 9), drum('taiko_stroke_04', 9)])],
      // A muffled concert drum beats like a heart in an empty hall.
      [all({ pitch: [-1, 0], holdMs: 70, decayMs: 90, durationMs: 270, fadeOutMs: 100, highpassHz: 35 }, [drum('bass_drum_muted_01', 5)]),
        all({ gainDb: [-6, -4], pitch: [1, 2], durationMs: 260, fadeOutMs: 120, highpassHz: 45 }, [heart('heart_beat_04', 40), heart('heart_beat_03', 40)]),
        all({ atMs: 280, gainDb: [-5, -3], pitch: [1, 2], holdMs: 60, decayMs: 130, durationMs: 700, fadeOutMs: 400, highpassHz: 40 }, [drum('bass_drum_soft_beater_01', 0)])],
    ],
  },
  'stamp-title': {
    designs: [
      // A post office stamp comes down like a hammer.
      [all({ pitch: [-0.8, 0.8], highpassHz: 60, durationMs: 400, fadeOutMs: 220 }, [slam('post_stamp_slam_01', 5)]), all({ gainDb: [-3, -1], pitch: [-1, 1], holdMs: 60, decayMs: 150, durationMs: 600, fadeOutMs: 350, highpassHz: 45 }, [timber('log_impact_01', 6), timber('log_impact_03', 8)])],
      // An office stamp slammed on the desk so hard that the desk booms.
      [all({ pitch: [-1, 0.5], highpassHz: 60, durationMs: 190, fadeOutMs: 110 }, [stamp('office_stamp_04', 79), stamp('office_stamp_02', 75), stamp('office_stamp_05', 102)]),
        all({ gainDb: [-1, 0], pitch: [-1, 1], holdMs: 60, decayMs: 160, durationMs: 700, fadeOutMs: 400, highpassHz: 45 }, [timber('log_impact_01', 6), timber('log_impact_03', 8)]), weight({ gainDb: [-4, -2], durationMs: 500, fadeOutMs: 350 })],
      // A heavy wooden stamp: one dull thump and its handle.
      [all({ pitch: [-1, 0.5], highpassHz: 60, durationMs: 500, fadeOutMs: 300 }, [stamp('traditional_stamp_01', 30)]), snap({ gainDb: [-6, -4], highpassHz: 500, durationMs: 200 })],
    ],
  },
  'impact-cinematic': {
    designs: [
      // A steel door slams shut in a huge hall and the hall rings on.
      [all({ pitch: [-0.8, 0.8], holdMs: 60, decayMs: 2200, durationMs: 4000, fadeOutMs: 1500 }, [door('hall_metal_door_slam_01', 17), door('hall_metal_door_slam_02', 21)]), woodCrack({ gainDb: [0, 1] }), weight()],
      // A bang in an empty parking garage: a hard crack and its echo running down the deck.
      [all({ pitch: [-0.8, 0.8], durationMs: 2500, fadeOutMs: 1300 }, [echo('echo_bang_01', 5), echo('echo_bang_03', 6), echo('echo_bang_02', 6)]), weight({ gainDb: [-3, -1], durationMs: 2000, fadeOutMs: 1200 })],
      // One great drum stroke with a struck thunder sheet shaking behind it.
      [all({ pitch: [-0.5, 1], durationMs: 3000, fadeOutMs: 1700, highpassHz: 40 }, [drum('bass_drum_fff_01', 9)]), all({ gainDb: [-8, -6], pitch: [-0.8, 0.8], durationMs: 2800, fadeOutMs: 2500, highpassHz: 150 }, [sheet('sheet_strike_01', 3)]), snap({ gainDb: [-1, 0], highpassHz: 700 }), fireworkCrack({ gainDb: [-5, -3], highpassHz: 600 })],
      // A fist on a concrete wall in an empty hall.
      [all({ pitch: [-0.8, 0.8], holdMs: 40, decayMs: 900, durationMs: 2900, fadeOutMs: 900 }, [wall('concrete_wall_slam_01', 5)]), fireworkCrack(), ...hall()],
      // Lightning strikes right next to the microphone and rolls away.
      [all({ pitch: [-0.8, 0.8], holdMs: 60, decayMs: 1300, durationMs: 3600, fadeOutMs: 1800, highpassHz: 35 }, [lightning('lightning_strike_01', 5)]), fireworkCrack({ gainDb: [0, 1], highpassHz: 700 })],
    ],
  },
  'impact-title': {
    designs: [
      // A load slams into a dumpster: short and tight.
      [all({ pitch: [-0.8, 0.8], holdMs: 60, decayMs: 260, durationMs: 1300, fadeOutMs: 500 }, [dumpster('dumpster_throw_01', 9), dumpster('dumpster_boom_02', 8)]), steelCrack({ gainDb: [0, 1] })],
      // One orchestral bass drum stroke as hard as it goes, with the crack of a slammed cupboard.
      [all({ pitch: [-0.5, 1], gainDb: -1.5, holdMs: 120, decayMs: 500, durationMs: 1500, fadeOutMs: 700, highpassHz: 45 }, [drum('bass_drum_fff_01', 9)]), snap(), fireworkCrack({ gainDb: [-5, -3] })],
      // A steel cabinet goes off like a gun over a short drum.
      [all({ pitch: [-0.8, 0.8], durationMs: 1300, fadeOutMs: 600 }, [cabinet('cabinet_bang_01', 5)]), all({ gainDb: [-3, -1], pitch: [-0.5, 1], durationMs: 1300, fadeOutMs: 700, highpassHz: 45 }, [drum('bass_drum_muted_01', 5)])],
      // The front door on its own: wood, wall and hallway.
      [all({ pitch: [-0.8, 0.8], holdMs: 80, decayMs: 500, durationMs: 1400, fadeOutMs: 600 }, [door('front_door_slam_01', 33), door('front_door_slam_02', 72)]), snap({ highpassHz: 600, gainDb: [-1, 0] }), fireworkCrack({ gainDb: [-7, -5] })],
    ],
  },
  'impact-metal': {
    designs: [
      // A gas tank struck with a hammer: a hard clank and the tank's own ring.
      [all({ pitch: [-0.8, 0.8], durationMs: 2600, fadeOutMs: 1500 }, [tank('propane_tank_hit_01', 10)]), steelCrack({ gainDb: [-4, -2], highpassHz: 900 }), all({ gainDb: [-9, -7], durationMs: 1500, fadeOutMs: 900, pitch: [-1, 0] }, [container('container_boom_02', 0), container('container_boom_01', 0)])],
      // Bang inside a steel filing cabinet.
      [all({ pitch: [-0.8, 0.8], durationMs: 2000, fadeOutMs: 900 }, [cabinet('cabinet_bang_01', 5)]), all({ gainDb: [-9, -7], highpassHz: 500, pitch: [-1, 1], durationMs: 1700, fadeOutMs: 1100 }, [plate('steel_plate_16mm_hit_01', 1), plate('steel_plate_16mm_ring_01', 1)]), ...hall({ gainDb: [-19, -17], durationMs: 1800 })],
      // A steel weight dropped on steel decking.
      [all({ pitch: [-0.8, 0.8], durationMs: 610, fadeOutMs: 380 }, [anchor('heavy_drop_2', 20), anchor('heavy_drop_3', 41)]), all({ gainDb: [-7, -5], pitch: [-1, 1], durationMs: 2200, fadeOutMs: 1400, highpassHz: 300 }, [boiler('steel_barrel_ring_03', 68), boiler('steel_barrel_ring_05', 66)]), ...hall({ gainDb: [-18, -16], durationMs: 1800 })],
      // A thunder sheet struck once: a slap, then the whole sheet booms.
      [all({ pitch: [-0.8, 0.8], durationMs: 2600, fadeOutMs: 1800, highpassHz: 60 }, [sheet('sheet_strike_01', 3)]), steelCrack({ gainDb: [-4, -2] }), all({ gainDb: [-8, -6], pitch: [-1, 1], durationMs: 1800, fadeOutMs: 1000 }, [door('echoing_steel_door_01', 24)])],
    ],
  },
  'impact-deep': {
    designs: [
      // A shipping container struck from outside: the deep note of the whole box.
      [all({ pitch: [-1, 0.5], durationMs: 2900, fadeOutMs: 1500 }, [container('container_boom_01', 0), container('container_boom_02', 0)]), all({ gainDb: [-5, -4], pitch: 0, highpassHz: 450, durationMs: 900, fadeOutMs: 600 }, [container('container_boom_01', 0)]), woodCrack({ gainDb: [0, 1] })],
      // The concrete wall again, from close up.
      [all({ pitch: [-1.2, 0], holdMs: 60, decayMs: 550, durationMs: 1100, fadeOutMs: 500 }, [wall('concrete_wall_slam_02', 5)]), fireworkCrack(), all({ gainDb: [-9, -7], pitch: [-1, 0], durationMs: 2600, fadeOutMs: 1400 }, [container('container_boom_02', 0), container('container_boom_01', 0)])],
      // A soft beater on a huge bass drum.
      [all({ pitch: [-1, 0.5], durationMs: 2600, fadeOutMs: 1500 }, [drum('bass_drum_soft_beater_01', 0)]), snap({ gainDb: [-1, 0], highpassHz: 600 }), fireworkCrack({ gainDb: [-3, -1], highpassHz: 500 }), ...hall({ gainDb: [-17, -15], durationMs: 2400 })],
      // A big empty gas tank struck once: a deep hollow boom that hangs on.
      [all({ pitch: [-1, 0.5], durationMs: 2900, fadeOutMs: 1700 }, [tank('big_propane_tank_hit_01', 5), tank('big_propane_tank_hit_02', 5)]), woodCrack({ gainDb: [-3, -2] }), weight({ gainDb: [-2, 0] })],
    ],
  },
  'impact-double': {
    designs: [
      // Two loads into the dumpster, the second one heavier.
      [all({ pitch: [-0.6, 0.6], gainDb: [-7, -5], holdMs: 50, decayMs: 110, durationMs: 300, fadeOutMs: 60 }, [dumpster('dumpster_boom_02', 8), dumpster('dumpster_throw_02', 8)]),
        steelCrack({ gainDb: [-10, -8], durationMs: 200 }),
        all({ atMs: 300, pitch: [-0.6, 0.6], holdMs: 60, decayMs: 450, durationMs: 2000, fadeOutMs: 900 }, [dumpster('dumpster_boom_01', 10), dumpster('dumpster_throw_01', 9)]), steelCrack({ atMs: 300, gainDb: [0, 1] }), ...hall({ atMs: 300, gainDb: [-17, -15], durationMs: 2000 })],
      // The front door shakes, then slams.
      [all({ pitch: [-0.6, 0.6], gainDb: [-7, -5], holdMs: 60, decayMs: 90, durationMs: 300, fadeOutMs: 60 }, [door('front_door_slam_02', 72)]),
        woodCrack({ gainDb: [-9, -7], durationMs: 200 }),
        all({ atMs: 300, pitch: [-0.6, 0.6], holdMs: 100, decayMs: 600, durationMs: 1600, fadeOutMs: 700 }, [door('front_door_slam_01', 33)]), woodCrack({ atMs: 300, highpassHz: 250, gainDb: [-3, -1] }), snap({ atMs: 300, gainDb: [-4, -2] })],
      // Bass drum: a soft stroke, then the full one.
      [all({ pitch: [0, 1], gainDb: [-6, -4], holdMs: 60, decayMs: 110, durationMs: 300, fadeOutMs: 60 }, [drum('bass_drum_soft_beater_01', 0)]),
        all({ atMs: 300, pitch: [-0.4, 0.6], durationMs: 2200, fadeOutMs: 1300, gainDb: -1.5 }, [drum('bass_drum_fff_01', 9)]), snap({ atMs: 300, highpassHz: 600, gainDb: [-1, 0] }), fireworkCrack({ atMs: 300, gainDb: [-5, -3] })],
    ],
  },
  'impact-reverse': {
    designs: [
      // The slam in the hall played backwards: the room gathers and stops dead on the door.
      [all({ pitch: [-0.8, 0.8], reverse: true, durationMs: 1000, fadeInMs: 500, fadeOutMs: 3 }, [door('hall_metal_door_slam_01', 24), door('hall_metal_door_slam_02', 28)]), backCrack({ gainDb: [-4, -2] })],
      // The concrete wall backwards.
      [all({ pitch: [-0.8, 0.8], reverse: true, durationMs: 1000, fadeInMs: 950, fadeOutMs: 3 }, [wall('concrete_wall_slam_01', 6)]), backCrack()],
      // A thunder sheet and a bass drum, both backwards.
      [all({ pitch: [-0.8, 0.8], reverse: true, durationMs: 1000, fadeInMs: 800, fadeOutMs: 3, highpassHz: 60 }, [sheet('sheet_strike_01', 6)]), all({ gainDb: [-3, -1], pitch: [-0.5, 1], reverse: true, durationMs: 1000, fadeInMs: 950, fadeOutMs: 3, highpassHz: 40 }, [drum('bass_drum_fff_01', 22)]), backCrack()],
    ],
  },
  'sub-drop': {
    designs: [
      // The container's deep note slides down after the hit.
      [all({ pitch: [-0.5, 0.5], pitchTo: [-6, -5], durationMs: 2700, fadeOutMs: 1500 }, [container('container_boom_01', 0), container('container_boom_02', 0)]), woodCrack({ gainDb: [0, 1] })],
      // The great bass drum, its skin sinking.
      [all({ pitch: [0, 1], pitchTo: [-6, -5], durationMs: 3000, fadeOutMs: 1600 }, [drum('bass_drum_fff_01', 9)]), snap({ gainDb: [-1, 0], highpassHz: 700 }), fireworkCrack({ gainDb: [-2, 0], highpassHz: 600 })],
      // The concrete hall sinks.
      [all({ pitch: [-0.5, 0.5], pitchTo: [-6, -5], holdMs: 100, decayMs: 900, durationMs: 2600, fadeOutMs: 1200 }, [wall('concrete_wall_slam_01', 5)]), fireworkCrack({ gainDb: [-1, 0] }), snap({ gainDb: [-3, -2] })],
      // A great gas tank booms and its note runs down.
      [all({ pitch: [0, 1], pitchTo: [-6, -5], durationMs: 2900, fadeOutMs: 1500 }, [tank('big_propane_tank_hit_02', 5), tank('big_propane_tank_hit_01', 5)]), woodCrack({ gainDb: [-2, 0] }), weight({ gainDb: [-3, -1], pitch: 0, pitchTo: [-6, -5], durationMs: 2000, fadeOutMs: 1300 })],
    ],
  },
  'riser-short': {
    designs: [
      // A real mallet roll on a cymbal climbs, with a hall behind it.
      [all({ pitch: [-1.5, -1], pitchTo: [2, 2.5], gainDb: -4, durationMs: 2600, fadeInMs: 900, fadeOutMs: 560, highpassHz: 90 }, [cymbal('cymbal_swell_01', 700)]),
        swellTo(2000, 1500, { gainDb: [-9, -7], pitch: -1, pitchTo: 2, highpassHz: 80 }, [door('hall_metal_door_slam_01', 24), door('hall_metal_door_slam_02', 28)]),
        swellTo(2000, 700, { highpassHz: 500 }, [cymbal('crash_cymbal_02', 2), cymbal('crash_cymbal_03', 12)])],
      // A crash cymbal backwards, faster and brighter towards the hit.
      [swellTo(2000, 2000, { pitch: -1.5, pitchTo: [1.5, 2], gainDb: -5, fadeInMs: 1950, highpassHz: 90 }, [cymbal('crash_cymbal_01', 0)]),
        swellTo(2000, 1100, { pitch: 0, highpassHz: 200 }, [cymbal('crash_cymbal_02', 2), cymbal('crash_cymbal_03', 12)]),
        ringOut(2000, {}, [cymbal('crash_cymbal_02', 300), cymbal('crash_cymbal_03', 60)])],
      // A thunder sheet shaken harder and harder.
      [all({ pitch: [-1.5, -1], pitchTo: [2, 2.5], gainDb: -5, durationMs: 2600, fadeInMs: 1950, fadeOutMs: 560, highpassHz: 70 }, [sheet('sheet_roll_01', 300)]),
        swellTo(2000, 900, { gainDb: [-1.5, 0], pitch: -1, pitchTo: 1, highpassHz: 250 }, [cymbal('crash_cymbal_02', 2), cymbal('crash_cymbal_03', 12)]),
        swellTo(2000, 500, { gainDb: [-4, -2], pitch: 0, highpassHz: 60 }, [door('hall_metal_door_slam_01', 24), door('front_door_slam_01', 38)])],
    ],
  },
  'riser-long': {
    designs: [
      // One long mallet roll on a cymbal, from a murmur to full force.
      [all({ pitch: [-1, -0.5], pitchTo: [1.5, 2], durationMs: 5400, fadeInMs: 1200, fadeOutMs: 850, highpassHz: 60 }, [cymbal('cymbal_roll_crescendo_01', 0)]),
        swellTo(4500, 3600, { gainDb: [-10, -8], pitch: -1, pitchTo: 2, highpassHz: 45 }, [door('hall_metal_door_slam_02', 40), door('hall_metal_door_slam_01', 30)]),
        swellTo(4500, 900, { gainDb: [-2, 0], highpassHz: 500 }, [cymbal('crash_cymbal_02', 2), cymbal('soft_crash_cymbal_01', 62)])],
      // Thunder rolls in backwards until the strike.
      [swellTo(4500, 4500, { gainDb: -2, pitch: -1.5, pitchTo: [2, 2.5], fadeInMs: 4400, highpassHz: 50 }, [lightning('lightning_strike_01', 9)]),
        swellTo(4500, 3000, { gainDb: [-6, -4], pitch: -1, pitchTo: 1.5, highpassHz: 300 }, [cymbal('big_crash_cymbal_01', 90), cymbal('crash_cymbal_01', 0)]),
        swellTo(4500, 900, { gainDb: [-2, 0], highpassHz: 500 }, [cymbal('crash_cymbal_02', 2)]),
        ringOut(4500, { durationMs: 1000, fadeOutMs: 900 }, [lightning('lightning_strike_01', 700)])],
      // A big gong and a thunder sheet, both backwards.
      [swellTo(4500, 4500, { pitch: -1.5, pitchTo: [1.5, 2], fadeInMs: 3600, gainDb: -2, highpassHz: 50 }, [gong('gong_after_roll_01', 60)]),
        swellTo(4500, 3300, { gainDb: [-6, -4], pitch: -1.5, pitchTo: [1.5, 2], highpassHz: 70 }, [sheet('sheet_roll_01', 2300)]),
        swellTo(4500, 1000, { gainDb: [0, 1], pitch: -1, pitchTo: 1, highpassHz: 400 }, [cymbal('crash_cymbal_02', 2)]),
        ringOut(4500, { durationMs: 1000, fadeOutMs: 900 }, [gong('gong_after_roll_01', 300)])],
    ],
  },
  'riser-reverse-cymbal': {
    designs: [
      // A twenty inch crash cymbal, plainly backwards.
      [swellTo(2500, 2500, { pitch: [-0.5, 0.5], fadeInMs: 500, highpassHz: 90 }, [cymbal('big_crash_cymbal_01', 88)]), swellTo(2500, 700, { gainDb: [-5, -3], highpassHz: 1000 }, [cymbal('crash_cymbal_02', 2)])],
      // A dark, heavily rung crash with a bass drum backwards under it.
      [swellTo(2500, 2500, { pitch: [-0.5, 0.5], fadeInMs: 2450, highpassHz: 90 }, [cymbal('crash_cymbal_01', 0)]), swellTo(2500, 900, { gainDb: [-3, -1], highpassHz: 500 }, [cymbal('soft_crash_cymbal_01', 62)]),
        swellTo(2500, 1400, { gainDb: [-6, -4], pitch: [-1, 0], highpassHz: 45 }, [drum('bass_drum_fff_01', 22)])],
      // A thin one with a long whisper before it.
      [swellTo(2500, 2500, { pitch: [-0.5, 0.5], fadeInMs: 400, highpassHz: 90 }, [cymbal('crash_cymbal_03', 12)]), swellTo(2500, 450, { gainDb: [-6, -4], highpassHz: 1500 }, [cymbal('crash_cymbal_02', 2)]),
        swellTo(2500, 1700, { gainDb: [-5, -3], pitch: [-1, 0], highpassHz: 90 }, [door('hall_metal_door_slam_01', 24), door('hall_metal_door_slam_02', 28)])],
    ],
  },
  'riser-metal': {
    designs: [
      // A bowed china cymbal backwards: thin lines of metal thicken into a scream.
      [swellTo(3000, 3000, { pitch: -1.5, pitchTo: [2, 2.5], fadeInMs: 900, highpassHz: 90 }, [bowed('bowed_china_cymbal_01', 530)]),
        swellTo(3000, 1800, { gainDb: [-7, -5], pitch: -1, pitchTo: 2, highpassHz: 70 }, [tank('propane_tank_hit_01', 14)]),
        ringOut(3000, {}, [bowed('bowed_china_cymbal_01', 700)])],
      // A gong and a struck gas tank gather backwards.
      [swellTo(3000, 3000, { pitch: -1.5, pitchTo: [2, 2.5], fadeInMs: 2600, highpassHz: 60 }, [gong('gong_after_roll_01', 60)]),
        swellTo(3000, 900, { gainDb: [-4, -2], pitch: 0, highpassHz: 300 }, [boiler('steel_barrel_ring_03', 74), boiler('steel_barrel_ring_05', 70)]),
        swellTo(3000, 500, { gainDb: [-2, 0], pitch: 0, highpassHz: 500 }, [plate('steel_plate_16mm_hit_01', 3)]),
        ringOut(3000, {}, [gong('gong_after_roll_01', 300)])],
      // A steel stand bowed harder and harder.
      [swellTo(3000, 3000, { gainDb: -3, pitch: -1.5, pitchTo: [2, 2.5], fadeInMs: 2950, highpassHz: 90 }, [bowed('bowed_music_stand_02', 280)]),
        swellTo(3000, 1100, { gainDb: [0, 1], pitch: -1, pitchTo: 1, highpassHz: 200 }, [plate('steel_plate_16mm_hit_01', 3), tank('propane_tank_hit_01', 14)]),
        ringOut(3000, {}, [bowed('bowed_music_stand_02', 3000)])],
      // A cymbal scraped from the bell out to its edge.
      [all({ pitch: -1.5, pitchTo: [1.5, 2], gainDb: -3, durationMs: 3500, fadeInMs: 2950, fadeOutMs: 480, highpassHz: 90 }, [bowed('scraped_cymbal_01', 80)]),
        swellTo(3000, 900, { gainDb: [0, 1], pitch: 0, highpassHz: 300 }, [plate('steel_plate_16mm_hit_01', 3), tank('propane_tank_hit_01', 14)])],
    ],
  },
  'riser-wind': {
    designs: [
      // A gust against a window grows from nothing to a roar.
      [all({ pitch: -3, pitchTo: [2.5, 3], durationMs: 3500, fadeInMs: 2950, fadeOutMs: 480, holdMs: 3000, decayMs: 260, highpassHz: 90 }, [swell('window_gust_02', 1300)]),
        all({ gainDb: -5, pitch: -2, pitchTo: 2, durationMs: 3500, fadeInMs: 2950, fadeOutMs: 480, holdMs: 3000, decayMs: 260, highpassHz: 90 }, [swell('gust_swell_01', 1500)]),
        swellTo(3000, 700, { gainDb: [-3, -2], pitch: 0, highpassHz: 250, fadeOutMs: 60 }, [gust('wind_gust_hard_02', 640), gust('wind_gust_hard_02', 1370)])],
      // A gust builds against a window until it whistles.
      [all({ gainDb: [-8, -7], pitch: -1.5, pitchTo: [2, 2.5], durationMs: 3500, fadeInMs: 2600, fadeOutMs: 480, highpassHz: 110 }, [swell('window_gust_01', 180)]),
        all({ gainDb: 0, pitch: -4, pitchTo: [0.5, 1], atMs: 1150, durationMs: 2350, fadeInMs: 1700, fadeOutMs: 480, highpassHz: 90 }, [gust('wind_gust_window_01', 0)])],
      // Wind climbs a stairwell until it howls.
      [all({ pitch: -2, pitchTo: [3, 3.5], durationMs: 3500, fadeInMs: 2950, fadeOutMs: 480, holdMs: 3000, decayMs: 260, highpassHz: 110 }, [howl('wind_howl_stairwell_01', 200)]),
        all({ gainDb: -3, pitch: -1, pitchTo: 1.5, durationMs: 3500, fadeInMs: 2950, fadeOutMs: 480, holdMs: 3000, decayMs: 260, highpassHz: 400 }, [gust('wind_gust_corridor_02', 100)]),
        swellTo(3000, 700, { gainDb: [-3, -2], pitch: 0, highpassHz: 250, fadeOutMs: 60 }, [gust('wind_gust_hard_02', 640), gust('wind_gust_hard_02', 1370)])],
    ],
  },
  'riser-tension': {
    designs: [
      // A cymbal bowed from nothing to a howl, a kettledrum groaning under it.
      [all({ pitch: -3, pitchTo: [0.5, 1], durationMs: 4560, fadeInMs: 4000, fadeOutMs: 560, highpassHz: 90 }, [bowed('bowed_cymbal_swell_01', 0), bowed('bowed_cymbal_build_01', 500)]),
        all({ gainDb: [-10, -8], pitch: -3, pitchTo: 1, durationMs: 4100, fadeInMs: 2600, fadeOutMs: 500, highpassHz: 60 }, [timpani('timpani_groan_01', 0)]),
        swellTo(4000, 1300, { gainDb: [-3, -2], highpassHz: 250 }, [cymbal('crash_cymbal_02', 2)])],
      // A string section trembles its way up, with a gong gathering behind it.
      [all({ pitch: -4, pitchTo: 3, durationMs: 4500, fadeInMs: 3950, fadeOutMs: 480, holdMs: 4000, decayMs: 260, highpassHz: 80 }, [strings('cellos_e2_tremolo_01', 300), strings('cellos_g2_tremolo_01', 300)]),
        all({ gainDb: [-3, -2], pitch: -4, pitchTo: 3, durationMs: 4500, fadeInMs: 3950, fadeOutMs: 480, holdMs: 4000, decayMs: 260, highpassHz: 200 }, [strings('violins_a3_tremolo_01', 1500), strings('violas_a4_tremolo_01', 3500)]),
        swellTo(4000, 4000, { gainDb: [-8, -6], pitch: -1.5, pitchTo: 2, fadeInMs: 2500, highpassHz: 60 }, [gong('gong_strike_01', 380)]),
        swellTo(4000, 1100, { gainDb: [1, 2], highpassHz: 300 }, [cymbal('crash_cymbal_02', 2), cymbal('crash_cymbal_03', 12)])],
      // A steel stand creaks under the bow and never lets go.
      [all({ gainDb: -4, pitch: -2, pitchTo: [1.5, 2], durationMs: 4500, fadeInMs: 4000, fadeOutMs: 480, highpassHz: 90 }, [bowed('bowed_music_stand_03', 100)]),
        swellTo(4000, 2600, { gainDb: [-2, -1], pitch: -1, pitchTo: 2, highpassHz: 150 }, [bowed('bowed_cymbal_swell_01', 3000)]),
        swellTo(4000, 700, { gainDb: [-3, -2], highpassHz: 300 }, [cymbal('crash_cymbal_02', 2)]),
        all({ gainDb: [-9, -7], pitch: -4, pitchTo: 1, durationMs: 4100, fadeInMs: 2600, fadeOutMs: 500, highpassHz: 60 }, [timpani('timpani_groan_01', 0)])],
    ],
  },
  'downlifter': {
    designs: [
      // A crash cymbal sinks away.
      [all({ pitch: [1, 1.5], pitchTo: [-5, -4], durationMs: 3000, fadeInMs: 4, fadeOutMs: 2000, highpassHz: 90 }, [cymbal('crash_cymbal_01', 2)]),
        all({ gainDb: [-7, -5], pitch: 0, pitchTo: [-5, -4], durationMs: 3000, fadeOutMs: 2000, highpassHz: 60 }, [door('hall_metal_door_slam_01', 30), door('hall_metal_door_slam_02', 50)])],
      // Thunder rolls off and down.
      [all({ pitch: [0.5, 1], pitchTo: [-5, -4], durationMs: 3600, fadeInMs: 3, fadeOutMs: 2400, highpassHz: 50 }, [lightning('lightning_strike_01', 5)]),
        all({ gainDb: [-8, -6], pitch: 1, pitchTo: [-5, -4], durationMs: 2600, fadeInMs: 4, fadeOutMs: 1800, highpassHz: 700 }, [cymbal('crash_cymbal_03', 12), cymbal('crash_cymbal_02', 2)])],
      // The thunder sheet lets go.
      [all({ pitch: [1, 1.5], pitchTo: [-5, -4], gainDb: -5, durationMs: 3600, fadeInMs: 40, fadeOutMs: 2600, highpassHz: 60 }, [sheet('sheet_roll_01', 2200)]), all({ pitch: [0.5, 1], pitchTo: [-5, -4], durationMs: 3000, fadeOutMs: 2000, highpassHz: 60 }, [sheet('sheet_strike_01', 3)]),
        all({ gainDb: [-3, -1], pitch: 1, pitchTo: [-4, -3], durationMs: 2400, fadeInMs: 3, fadeOutMs: 1700, highpassHz: 500 }, [cymbal('crash_cymbal_02', 2), cymbal('crash_cymbal_03', 12)])],
    ],
  },
  'logo-reveal': {
    designs: [
      // Harp: a wide C major chord swells up backwards and is plucked, with a soft drum under it.
      [...reveal(1000, -8, [[harp, 'harp_e3_01', 5, -3.95, -2], [harp, 'harp_g3_01', 5, 0.1, -5], [harp, 'harp_d4_01', 4, -1.87, -4], [harp, 'harp_c5_01', 4, 0.11, -4], [harp, 'harp_e5_01', 4, 0.12, -5], [harp, 'harp_g5_01', 5, 0.08, -7]], 2600),
        swellTo(1000, 900, { gainDb: [-15, -13], highpassHz: 1500 }, [cymbal('crash_cymbal_02', 2), cymbal('crash_cymbal_03', 12)]),
        weight({ atMs: 1000, gainDb: [-5, -3], highpassHz: 45 })],
      // Piano: open fifths over three octaves.
      [...reveal(1000, -9, [[piano, 'upright_c2_01', 0, 0.1, -4], [piano, 'upright_c3_01', 0, 0.02, -4], [piano, 'upright_g3_01', 0, 0.03, -6], [piano, 'upright_c4_01', 0, 0.03, -4], [piano, 'upright_g4_01', 2, -0.05, -6], [piano, 'upright_c5_01', 0, -0.05, -7]], 3000, 12),
        swellTo(1000, 900, { gainDb: [-17, -15], highpassHz: 1500 }, [cymbal('crash_cymbal_03', 12), cymbal('crash_cymbal_02', 2)])],
      // Celesta: a bright open fifth.
      [...reveal(1000, -8, [[celesta, 'celesta_hard_c3', 0, -0.04, -3], [celesta, 'celesta_hard_gs3', 4, -1.04, -5], [celesta, 'celesta_hard_c4', 0, -0.04, -4], [celesta, 'celesta_hard_gs4', 0, -1.28, -7], [celesta, 'celesta_hard_c5', 0, -0.24, -8]], 2600),
        swellTo(1000, 900, { gainDb: [-15, -13], highpassHz: 1500 }, [cymbal('crash_cymbal_02', 2), cymbal('crash_cymbal_03', 12)]),
        weight({ atMs: 1000, gainDb: [-5, -3], highpassHz: 45 })],
    ],
  },
  'text-type': {
    designs: [
      // A small portable: sharp, quick letters.
      typed([['portable_typewriter_key_01', 36], ['portable_typewriter_key_02', 37], ['portable_typewriter_key_03', 40], ['portable_typewriter_key_04', 32]], 8, ['heavy_typewriter_key_02', 58]),
      // A heavy office machine: slower, with its frame behind every letter.
      typed([['heavy_typewriter_key_01', 54], ['heavy_typewriter_key_04', 57], ['heavy_typewriter_key_07', 53], ['heavy_typewriter_key_09', 51], ['heavy_typewriter_key_11', 58]], 6, ['desk_typewriter_key_04', 64]),
      // An old thin machine at full speed.
      typed([['old_typewriter_key_01', 40], ['old_typewriter_key_02', 44], ['old_typewriter_key_04', 42], ['old_typewriter_key_05', 48], ['old_typewriter_key_03', 84]], 10, ['heavy_typewriter_key_08', 57]),
      // A big desk typewriter: seven letters.
      typed([['desk_typewriter_key_03', 93], ['desk_typewriter_key_04', 64], ['desk_typewriter_key_01', 98], ['desk_typewriter_key_02', 126]], 7, ['heavy_typewriter_key_10', 54]),
    ],
  },
  'cash-in': {
    designs: [
      // The till's bell, and coins drop into the drawer.
      [all({ pitch: [-0.5, 0.5], durationMs: 1300, fadeOutMs: 900 }, [till('antique_register_bell_03', 48), till('antique_register_bell_02', 43)]),
        all({ atMs: [110, 140], gainDb: [-7, -5], pitch: [-1, 1], durationMs: 420, fadeOutMs: 200 }, [coin('gold_coins_drop_on_coins_01', 2), pour('coin_handful_onto_pile_01', 15)])],
      // A handful of coins is slapped down, with the bell behind it.
      [all({ pitch: [-0.6, 0.6], durationMs: 560, fadeOutMs: 200 }, [coin('coin_bag_pick_up_drop_01', 366), coin('coin_bag_pick_up_drop_01', 366, { pitch: [-1.6, -1] })]),
        all({ gainDb: [-7, -5], pitch: [-0.5, 0.5], durationMs: 1200, fadeOutMs: 800, highpassHz: 1200 }, [till('antique_register_bell_05', 150), till('antique_register_bell_04', 194)])],
      // Ka-ching: the whole till goes at once.
      [all({ pitch: [-0.5, 0.5], durationMs: 760, fadeOutMs: 450 }, [till('antique_register_open_bell_01', 302)]),
        all({ gainDb: [-9, -7], pitch: [-1, 1], atMs: [60, 80], durationMs: 420, fadeOutMs: 250, highpassHz: 500 }, [coin('gold_coins_drop_on_coins_01', 38), coin('money_bag_drop_01', 40)])],
    ],
  },
  'countdown-beat': {
    designs: [
      // A big taiko stroke with a clock's tick on it.
      [all({ pitch: [-0.4, 0.4], holdMs: 120, decayMs: 260, durationMs: 700, fadeOutMs: 250 }, [drum('taiko_stroke_01', 9), drum('taiko_stroke_02', 9), drum('taiko_stroke_03', 9)]), beat(), snap({ gainDb: [0, 1], highpassHz: 700, durationMs: 140, fadeOutMs: 100 }), clockTick()],
      // A muted orchestral bass drum, short and hard.
      [all({ pitch: [-0.4, 0.4], holdMs: 100, decayMs: 200, durationMs: 700, fadeOutMs: 250 }, [drum('bass_drum_muted_01', 5)]), beat(), snap({ gainDb: [0, 1], highpassHz: 700, durationMs: 140, fadeOutMs: 100 }), fireworkCrack({ gainDb: [-3, -1], highpassHz: 700, durationMs: 160, fadeOutMs: 110 }), clockTick({ gainDb: [-7, -5] })],
      // A log dropped flat, dry and woody.
      [all({ pitch: [-0.4, 0.4], durationMs: 420, fadeOutMs: 200 }, [timber('log_impact_01', 6), timber('log_impact_03', 8)]), clockTick(),
        all({ gainDb: [-7, -5], pitch: [-1, 0], holdMs: 60, decayMs: 130, durationMs: 420, fadeOutMs: 150 }, [drum('bass_drum_soft_beater_01', 0), drum('bass_drum_muted_01', 5)])],
    ],
  },
  'marker-write': {
    designs: [
      // A few letters on a whiteboard, the felt tip knocking at the start of each one.
      [all({ pitch: [-0.5, 0.5], highpassHz: 110, durationMs: 600, fadeOutMs: 60 }, [marker('whiteboard_marker_short_01', 5), marker('whiteboard_marker_short_02', 5)]),
        all({ atMs: [560, 600], gainDb: [-5, -3], pitch: [-0.5, 0.5], highpassHz: 110, durationMs: 610, fadeOutMs: 90 }, [marker('whiteboard_marker_short_02', 5), marker('whiteboard_marker_short_01', 5)])],
      // A thick pen on paper, written fast.
      [all({ gainDb: -4, pitch: [-0.5, 0.5], highpassHz: 160, durationMs: 1200, fadeOutMs: 120 }, [marker('sharpie_words_01', 0), marker('sharpie_words_02', 0)]), markerTap()],
      // The same words written with more pressure on a pad.
      [all({ gainDb: -3, pitch: [-0.5, 0.5], highpassHz: 160, durationMs: 1200, fadeOutMs: 120 }, [marker('sharpie_words_04', 40), marker('sharpie_words_05', 32)]), markerTap({ gainDb: [-1, 0] })],
    ],
  },
  'marker-underline': {
    designs: [
      // One quick line with a permanent marker, the felt singing on the paper.
      [all({ gainDb: -3, pitch: [-0.5, 1], highpassHz: 160, durationMs: 330, pan: -0.45, panTo: 0.45, fadeInMs: 10, fadeOutMs: 90 }, many(marker, 'marker_circle', [[2, 20], [3, 20], [4, 20], [5, 8]])), markerTap({ gainDb: 0 })],
      // A thick pen, drier and lower.
      [all({ gainDb: -2, pitch: [-1, 0.5], highpassHz: 160, durationMs: 330, pan: -0.45, panTo: 0.45, fadeInMs: 6, fadeOutMs: 90 }, [marker('sharpie_circle_01', 20)]), markerTap({ gainDb: 0 })],
      // A line on a whiteboard, two short pushes in one breath.
      [all({ pitch: [-0.5, 1], highpassHz: 110, durationMs: 330, pan: -0.45, panTo: 0.45, fadeOutMs: 90 }, [marker('whiteboard_marker_short_01', 5)]), all({ gainDb: [-6, -4], pitch: [0, 1], highpassHz: 1500, durationMs: 330, pan: -0.45, panTo: 0.45, fadeInMs: 20, fadeOutMs: 90 }, many(marker, 'marker_circle', [[1, 40], [6, 120]]))],
    ],
  },
  'pencil-circle': {
    designs: [
      // A soft pencil draws one slow round.
      [all({ gainDb: -3, pitch: [-0.5, 1], highpassHz: 120, durationMs: 1050, fadeInMs: 20, fadeOutMs: 160 }, [sketch('pencil_circle_a_01', 60), sketch('pencil_circle_a_02', 60)]), pencilTap({ gainDb: 0 })],
      // A harder pencil, thinner and quicker.
      [all({ gainDb: -3, pitch: [0, 1.5], highpassHz: 120, durationMs: 910, fadeInMs: 20, fadeOutMs: 100 }, [sketch('pencil_circle_b_01', 50)]), pencilTap({ gainDb: 0 })],
      // Round and round on a piece of card.
      [all({ gainDb: -2, pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 980, fadeInMs: 10, fadeOutMs: 120 }, [pencil('pencil_on_card_03', 250), pencil('pencil_on_card_03', 480)]), pencilTap({ gainDb: 0 })],
    ],
  },
  'chalk-write': {
    designs: [
      // A word on a slate blackboard, each stroke starting with a tap.
      [all({ gainDb: -1.5, pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 1080, fadeOutMs: 120 }, [chalk('chalk_words_03', 5), chalk('chalk_words_06', 6), chalk('chalk_words_07', 6)]), chalkTap({ gainDb: 0 })],
      // Three long strokes with a dry stick.
      [all({ pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 440, fadeOutMs: 60 }, [chalk('chalk_stroke_03', 6), chalk('chalk_stroke_01', 6)]),
        all({ atMs: [430, 460], gainDb: [-4, -2], pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 330, fadeOutMs: 60 }, [chalk('chalk_stroke_02', 6)]),
        all({ atMs: [770, 810], gainDb: [-3, -2], pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 460, fadeOutMs: 120 }, [chalk('chalk_stroke_01', 6), chalk('chalk_stroke_03', 6)])],
      // In an empty classroom, the room answering.
      [all({ pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 500, fadeOutMs: 100 }, [chalk('chalk_line_room_03', 5)]), chalkTap({ gainDb: [-3, -2] }),
        all({ atMs: [430, 470], gainDb: [-4, -3], pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 420, fadeOutMs: 100 }, [chalk('chalk_line_room_04', 5), chalk('chalk_line_room_01', 2)]),
        all({ atMs: [800, 840], gainDb: [-3, -2], pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 620, fadeOutMs: 250 }, [chalk('chalk_line_room_01', 2), chalk('chalk_line_room_04', 5)])],
    ],
  },
  'sticker-slap': {
    designs: [
      // A sticker pressed down flat with the whole hand.
      [all({ pitch: [-0.5, 1.5], highpassHz: 80, durationMs: 110, fadeOutMs: 70 }, many(sticker, 'sticker_press', [[1, 6], [2, 4], [3, 3], [4, 3]])), all({ gainDb: [-4, -2], pitch: [-0.5, 1], highpassHz: 500, durationMs: 160, fadeOutMs: 110 }, [sticker('sticker_palm_01', 61), sticker('sticker_palm_01', 40)])],
      // Slapped hard on a wall in an empty room.
      [all({ pitch: [-0.5, 1], highpassHz: 80, durationMs: 620, fadeOutMs: 420 }, [sticker('sticker_slap_wall_01', 118)]), all({ gainDb: [-3, -1], pitch: [0, 1.5], highpassHz: 250, durationMs: 110, fadeOutMs: 70 }, many(sticker, 'sticker_press', [[3, 3], [4, 3]]))],
      // A palm comes down on the plastic in one slap.
      [all({ gainDb: [-6, -5], pitch: [-0.5, 1], highpassHz: 90, durationMs: 300, fadeOutMs: 240 }, [sticker('sticker_palm_01', 40)]), all({ gainDb: [-1, 0], pitch: [-1, 0.5], highpassHz: 60, durationMs: 160, fadeOutMs: 100 }, [slap('hand_smack_01', 0)]), all({ gainDb: [-1, 0], pitch: [-2, -0.5], highpassHz: 70, durationMs: 110, fadeOutMs: 70 }, many(sticker, 'sticker_press', [[1, 6], [2, 4]]))],
    ],
  },
  'record-scratch': {
    designs: [
      // The record is yanked back under the needle, once.
      [all({ pitch: [-1, 1], highpassHz: 70, durationMs: 440, fadeOutMs: 120 }, [scratch('dj_scratch_single_01', 0)]), all({ gainDb: [-5, -3], pitch: [-1, 1], highpassHz: 300, durationMs: 180, fadeOutMs: 30 }, [scratch('dj_scratch_phrase_03', 0)])],
      // Back and forward in one move of the hand.
      [all({ pitch: [-1, 1], highpassHz: 80, durationMs: 195, fadeInMs: 40, fadeOutMs: 40 }, [scratch('dj_scratch_phrase_04', 78)]), all({ gainDb: [-8, -6], pitch: [-1, 1], highpassHz: 400, durationMs: 270, fadeInMs: 20, fadeOutMs: 160 }, [scratch('dj_scratch_cut_02', 30)])],
      // The needle rips right across the grooves.
      [all({ pitch: [-0.5, 1], highpassHz: 70, durationMs: 600, fadeOutMs: 160 }, [scratch('needle_slide_01', 0)])],
    ],
  },
  'polaroid-print': {
    designs: [
      // A Sun 600: click, the motor whirrs and the photo slides out.
      [all({ pitch: [-0.5, 0.5], highpassHz: 90, durationMs: 2500, fadeOutMs: 350 }, [polaroid('sun_600_photo_01', 9)]), all({ atMs: [1550, 1600], gainDb: [-9, -7], pitch: [-1, 1], highpassHz: 600, durationMs: 560, fadeInMs: 60, fadeOutMs: 200 }, [paper('small_card_slide_01', 20)])],
      // A Polaroid 600, thinner and busier.
      [all({ pitch: [-0.5, 0.5], highpassHz: 90, durationMs: 2150, fadeOutMs: 200 }, [polaroid('polaroid_600_photo_01', 6)]), all({ pitch: [-0.5, 0.5], gainDb: [1, 2], highpassHz: 90, durationMs: 200, fadeOutMs: 140 }, [camera('yunon_shutter_01', 18)])],
      // A 650 held close, heavier rollers.
      [all({ pitch: [-0.5, 0.5], highpassHz: 110, durationMs: 1950, fadeOutMs: 350 }, [polaroid('polaroid_650_photo_01', 11)]), all({ pitch: [-0.5, 0.5], gainDb: 0, highpassHz: 90, durationMs: 200, fadeOutMs: 140 }, [camera('yunon_shutter_01', 18), camera('yunon_shutter_02', 7)])],
    ],
  },
  'text-swipe': {
    designs: [
      // A hand sweeps across the page.
      [all({ pan: -0.45, panTo: 0.45, pitch: [0, 1], pitchTo: [2, 3], highpassHz: 110, durationMs: 340, fadeInMs: 80, fadeOutMs: 180 }, [swipe('hand_swipe_01', 195)]), all({ pan: -0.45, panTo: 0.45, gainDb: [-10, -8], pitch: [0, 2], highpassHz: 1500, durationMs: 260, fadeInMs: 60, fadeOutMs: 140 }, [paper('small_card_slide_01', 120)])],
      // A sheet of paper whisked over the desk.
      [all({ pan: -0.45, panTo: 0.45, pitch: [-0.5, 1], highpassHz: 110, durationMs: 330, fadeInMs: 80, fadeOutMs: 170 }, [paper('sheet_across_table_01', 155)]), all({ pan: -0.45, panTo: 0.45, gainDb: [-4, -2], pitch: [-1, 0.5], highpassHz: 110, durationMs: 240, fadeInMs: 40, fadeOutMs: 100 }, [paper('paper_on_desk_01', 5), paper('paper_on_desk_09', 42)])],
      // An envelope slides off a stack.
      [all({ pan: -0.45, panTo: 0.45, pitch: [0, 1.5], highpassHz: 110, durationMs: 270, fadeInMs: 25, fadeOutMs: 120 }, [take('gear-envelope')('envelope_on_desk_01', 32)]), all({ pan: -0.45, panTo: 0.45, gainDb: [-7, -5], pitch: [-1, 1], highpassHz: 200, durationMs: 300, fadeInMs: 90, fadeOutMs: 170 }, [take('jacket-movement')('jacket_move_04', 131)])],
      // A sleeve brushes over the table.
      [all({ pan: -0.45, panTo: 0.45, pitch: [0, 1.5], highpassHz: 110, durationMs: 330, fadeInMs: 70, fadeOutMs: 190 }, [take('jacket-movement')('jacket_move_04', 131)]), all({ pan: -0.45, panTo: 0.45, gainDb: [-9, -7], pitch: [0.5, 1.5], highpassHz: 1500, durationMs: 210, fadeInMs: 40, fadeOutMs: 110 }, [paper('paper_on_desk_09', 28), paper('paper_on_desk_03', 34)])],
    ],
  },
  'camera-flash': {
    designs: [
      // An external flash tube fires: one sharp crack.
      [all({ pitch: [-0.5, 0.5], highpassHz: 90, durationMs: 140, fadeOutMs: 60 }, many(flash, 'flash_pop', [[1, 9], [2, 7]])), all({ atMs: [0, 1], gainDb: [-5, -3], pitch: [-7, -5], highpassHz: 70, durationMs: 145, fadeOutMs: 90 }, many(flash, 'flash_pop', [[3, 6], [4, 6]]))],
      // A small built-in flash, thinner and drier.
      [all({ pitch: [-0.5, 0.5], highpassHz: 110, durationMs: 110, fadeOutMs: 70 }, [flash('disposable_flash_01', 9)]), all({ gainDb: [-7, -5], pitch: [1, 2.5], highpassHz: 400, durationMs: 120, fadeOutMs: 60 }, many(flash, 'flash_pop', [[3, 6], [4, 6]]))],
      // An old bulb flash: it burns up with a crackle.
      [all({ gainDb: -1, pitch: [-0.5, 0.5], highpassHz: 90, durationMs: 860, fadeOutMs: 350 }, [flash('flash_bulb_crackle_01', 5)]), all({ gainDb: [-3, -1], pitch: [-4, -2], highpassHz: 80, durationMs: 140, fadeOutMs: 80 }, many(flash, 'flash_pop', [[2, 7], [1, 9]]))],
    ],
  },
  'camera-flash-charge': {
    designs: [
      // An old flash gun winds itself up, two notes climbing together.
      [all({ pitch: 0, highpassHz: 1200, durationMs: 2500, fadeInMs: 90, fadeOutMs: 700 }, [flash('old_flash_whine_01', 100)])],
      // A pro flash charging: a thin whine that climbs for four seconds.
      [all({ pitch: 0, highpassHz: 1200, lowpassHz: 14000, durationMs: 4300, fadeInMs: 60, fadeOutMs: 900 }, [charge('flash_charging_01', 20), charge('flash_charging_02', 20), charge('flash_charging_03', 20)])],
      // Another flash gun, slower and higher.
      [all({ pitch: [-2, -1.5], highpassHz: 1200, durationMs: 3700, fadeInMs: 80, fadeOutMs: 900 }, [flash('flash_recharge_whine_01', 10)])],
    ],
  },
  'rimshot': {
    designs: [
      // One hard crack on the rim and the head of a snare.
      [all({ gainDb: 0, pitch: [-0.3, 0.3], highpassHz: 80, durationMs: 420, fadeOutMs: 260 }, [rim('snare_rimshot_01', 0)]), all({ gainDb: [-10, -8], pitch: [-2, -1], highpassHz: 80, durationMs: 300, fadeOutMs: 200 }, [rim('snare_rimshot_02', 0)])],
      // A tighter snare, higher and drier.
      [all({ gainDb: 0, pitch: [0.5, 1.5], highpassHz: 90, durationMs: 330, fadeOutMs: 210 }, [rim('snare_rimshot_02', 0)]), all({ gainDb: [-9, -7], pitch: [2, 3], highpassHz: 900, durationMs: 200, fadeOutMs: 130 }, [rim('snare_rimshot_03', 0)])],
      // A deep snare hit harder.
      [all({ gainDb: 0, pitch: [-1, -0.3], highpassHz: 60, durationMs: 480, fadeOutMs: 300 }, [rim('snare_rimshot_03', 0)]), all({ gainDb: [-9, -7], pitch: [-4, -3], highpassHz: 60, durationMs: 300, fadeOutMs: 200 }, [rim('snare_rimshot_01', 0)])],
    ],
  },
  'boing': {
    designs: [
      // A jaw harp plucked once: it opens and closes, wow, wow.
      [all({ pitch: [-0.5, 1.5], highpassHz: 90, durationMs: 1100, fadeOutMs: 500 }, [boing('jaw_harp_wow_01', 10)]), all({ gainDb: [-5, -3], pitch: [0, 1], highpassHz: 200, durationMs: 700, fadeOutMs: 450 }, [boing('door_stopper_spring_04', 4), boing('door_stopper_spring_03', 6)])],
      // The spring of a door stopper flicked with a toe.
      [all({ pitch: [0, 2], highpassHz: 90, durationMs: 1000, fadeOutMs: 550 }, [boing('door_stopper_spring_03', 6), boing('door_stopper_spring_04', 4)]), all({ gainDb: [-6, -4], pitch: [-1, 0], highpassHz: 200, durationMs: 460, fadeOutMs: 200 }, [boing('jaw_harp_down_01', 7)])],
      // A long, loose door stopper: brrrroing.
      [all({ gainDb: -2, pitch: [-0.5, 1], highpassHz: 90, durationMs: 1100, fadeOutMs: 700 }, many(boing, 'loose_door_stopper', [[1, 7], [2, 7], [3, 7]])), all({ gainDb: 0, pitch: [-1, 1], highpassHz: 150, durationMs: 85, fadeOutMs: 60 }, [boing('door_stopper_spring_04', 4)]), all({ gainDb: [-5, -3], pitch: [0, 1.5], highpassHz: 150, durationMs: 900, fadeOutMs: 500 }, [boing('jaw_harp_wow_01', 10)])],
      // A ruler twanged on the edge of a table and pulled in, so the note climbs.
      [all({ gainDb: -2, pitch: [1, 1.5], pitchTo: [5, 6], highpassHz: 200, durationMs: 900, fadeOutMs: 500 }, [boing('ruler_twang_01', 5)]), all({ gainDb: [-2, -1], pitch: [0, 1], highpassHz: 200, durationMs: 460, fadeOutMs: 250 }, [boing('jaw_harp_down_01', 7)]), all({ gainDb: [-4, -2], pitch: [0, 2], highpassHz: 500, durationMs: 240, fadeOutMs: 160 }, [boing('door_stopper_spring_04', 4)])],
    ],
  },
  'crowd-gasp-short': {
    designs: [
      // Five or six people right next to you.
      [all({ pitch: [-0.5, 0.5], highpassHz: 110, durationMs: 760, fadeInMs: 230, holdMs: 250, decayMs: 260, fadeOutMs: 300 }, [gasp('small_group_gasp_01', 0, { pan: -0.15 })]), all({ atMs: [85, 95], gainDb: [-9, -7], pitch: [-0.5, 0.5], highpassHz: 200, durationMs: 380, fadeInMs: 100, fadeOutMs: 200 }, [gasp('one_person_gasp_02', 57, { pan: 0.45 }), gasp('one_person_gasp_01', 0, { pan: 0.45 })])],
      // A studio audience.
      [all({ pitch: [-0.5, 0.5], highpassHz: 110, durationMs: 820, fadeInMs: 230, holdMs: 250, decayMs: 260, fadeOutMs: 300 }, [gasp('studio_crowd_gasp_01', 130, { pan: -0.25 }), gasp('studio_crowd_gasp_03', 130, { pan: -0.25 })]), all({ gainDb: [-8, -6], pitch: [-0.5, 0.5], highpassHz: 150, durationMs: 800, fadeInMs: 230, holdMs: 250, decayMs: 260, fadeOutMs: 300 }, [gasp('classroom_gasp_01', 280, { pan: 0.55 })])],
      // A bigger hall.
      [all({ pitch: [-0.5, 0.5], highpassHz: 110, durationMs: 850, fadeInMs: 230, holdMs: 250, decayMs: 260, fadeOutMs: 300 }, [gasp('audience_gasp_01', 390, { pan: -0.25 })]), all({ gainDb: [-6, -4], pitch: [-0.5, 0.5], highpassHz: 150, durationMs: 800, fadeInMs: 230, holdMs: 250, decayMs: 260, fadeOutMs: 300 }, [gasp('studio_crowd_gasp_02', 250, { pan: 0.55 })])],
    ],
  },
  'vinyl-crackle': {
    loopMs: 12600,
    designs: [
      // Dust in the groove of an old record: a fine, busy crackle.
      wide(vinyl, 'dusty_vinyl_crackle_01', [0, 900], [3900, 4850], { highpassHz: 60, durationMs: 13600 }),
      // The needle caught in the last groove, one tick every turn of the record.
      [[vinyl('locked_groove_crackle_01', [0, 1800], { highpassHz: 60, durationMs: 13600 })], [vinyl('locked_groove_crackle_01', [9000, 14000], { highpassHz: 700, durationMs: 13600, pan: 0.6, gainDb: [-9, -7] })], [vinyl('dusty_vinyl_crackle_01', [0, 4850], { highpassHz: 300, durationMs: 13600, pan: -0.6, gainDb: [-9, -7] })]],
      // A worn single, thinner, with a pop on every turn.
      [[vinyl('worn_vinyl_crackle_01', [0, 6500], { highpassHz: 80, durationMs: 13600 })], [vinyl('dusty_vinyl_crackle_01', [0, 4850], { highpassHz: 1200, durationMs: 13600, pan: 0.6, gainDb: [-12, -10] })], [vinyl('worn_vinyl_crackle_01', [0, 6500], { highpassHz: 900, durationMs: 13600, pan: -0.6, gainDb: [-8, -6] })]],
    ],
  },
  'tape-hiss': {
    loopMs: 10000,
    designs: [
      // Fifty year old reel tape, the hiss fluttering as the reel turns.
      wide(hiss, 'quarter_inch_tape_hiss_01', [0, 2000], [3500, 6500], { highpassHz: 260, durationMs: 11000 }),
      // A blank cassette in a good deck.
      wide(hiss, 'cassette_tape_hiss_01', [0, 5000], [7500, 13500], { highpassHz: 90, durationMs: 11000 }),
      // A worn cassette with no treble left, its hiss swelling and sinking.
      wide(hiss, 'undulating_tape_hiss_01', [0, 6000], [9000, 18000], { highpassHz: 90, lowpassHz: 5500, durationMs: 11000 }),
    ],
  },
  'film-grain': {
    loopMs: 10000,
    designs: [
      // An 8mm camera running, with dust ticking on the soundtrack.
      [[cine('bell_howell_8mm_rolling_01', [0, 9000], { highpassHz: 250, durationMs: 11000 })], ...wide(vinyl, 'dusty_vinyl_crackle_01', [0, 2500], [4500, 7400], { highpassHz: 500, durationMs: 11000, gainDb: [-6, -4] })],
      // An old print: scratches and pops first, the projector far behind them.
      [...wide(vinyl, 'dusty_vinyl_crackle_01', [0, 2500], [4500, 7400], { highpassHz: 250, durationMs: 11000 }), [projector('cine_projector_running_01', [20, 1500], { highpassHz: 300, durationMs: 11000, gainDb: [-15, -13] })]],
      // A Super 8 projector in the next room, thin dust over it.
      [[projector('super8_projector_01', [0, 1900], { highpassHz: 200, durationMs: 11000 })], ...wide(vinyl, 'worn_vinyl_crackle_01', [0, 3500], [5000, 9500], { highpassHz: 800, durationMs: 11000, gainDb: [-7, -5] })],
    ],
  },
};
