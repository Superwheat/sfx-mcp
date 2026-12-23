// Messages, notifications, quiz, comedy, camera, paper and score sounds for video editors.
// The notes of one phrase come from one instrument and keep their pitch: seeds differ by instrument, phrase and recording, never by transposing.
const take = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
// The same settings for every take of one slot.
const all = (settings, pool) => pool.map(layer => ({ ...settings, ...layer }));

const vibes = take('social-vibraphone'), chime = take('social-hand-chimes'), marimba = take('social-marimba'), balafon = take('social-balafon'), glock = take('social-glockenspiel');
const xylo = take('social-xylophone'), kalimba = take('social-kalimba'), glass = take('social-glass'), celesta = take('celesta'), musicBox = take('clockwork-music-box'), harp = take('music-harp');
const smallBell = take('social-small-bells'), handbell = take('handbells'), triangle = take('music-triangle'), logDrum = take('social-log-drum'), woodBlock = take('edits-wood-block'), deskBell = take('edits-desk-bell');
const mouth = take('edits-mouth-pop'), bubble = take('creatures-bubble'), cork = take('kitchen-cork'), pillow = take('edits-bubble-wrap');
const cane = take('transitions-swing'), paper = take('transitions-paper'), mouse = take('signals-mouse-click');
const bassoon = take('social-bassoon'), cellos = take('social-cellos-pizzicato'), violins = take('social-violins-pizzicato'), lowBrass = take('social-low-brass'), trumpet = take('social-trumpet');
const buzzer = take('social-buzzer'), hallBuzzer = take('social-scoreboard-buzzer'), doorbell = take('kitchen-doorbell'), button = take('signals-button');
const bonk = take('social-bonk'), knock = take('wood-blocks'), pan = take('kitchen-pan-hit'), prop = take('social-comic-props'), saw = take('social-saw-wobble'), boing = take('edits-boing');
const shot = take('social-camera-shutter'), burst = take('social-camera-burst'), focus = take('social-camera-focus'), oldCamera = take('clockwork-camera'), smallCamera = take('transitions-camera');
const highlighter = take('social-highlighter'), sheet = take('gear-paper-slide');
const piano = take('social-piano'), organ = take('social-organ'), cymbal = take('social-cymbals'), snare = take('social-snare'), accordion = take('music-accordion'), timpani = take('music-timpani');
const violin = take('social-solo-violin'), whistle = take('social-slide-whistle'), slap = take('social-slapstick'), roll = take('music-drum-roll'), crash = take('music-cymbals'), rimshot = take('edits-rimshot');
const marker = take('social-marker'), whiteboard = take('edits-marker'), tap = take('signals-tap'), sticker = take('social-sticker'), stamp = take('social-stamp'), deskStamp = take('edits-stamp'), officeStamp = take('clockwork-rubber-stamp');
const stopwatch = take('social-stopwatch'), crown = take('social-stopwatch-crown'), counter = take('social-money-counter'), flap = take('social-split-flap'), clicker = take('social-clicker'), typewriter = take('clockwork-typewriter');
const clink = take('social-coin-clink'), coins = take('coins'), pour = take('coins-pour'), slot = take('social-slot-machine'), alarm = take('clockwork-alarm-clock'), register = take('clockwork-cash-register'), timer = take('clockwork-kitchen-timer'), ticking = take('clockwork-clock-ticking');
const bikeBell = take('vehicles-bicycle-bell'), lens = take('social-lens-mount'), money = take('office-paper-stack'), tone = take('social-test-tone');
const bongo = take('social-bongos'), whip = take('social-whip'), zip = take('social-quick-zip'), stairs = take('social-stairs'), splat = take('social-splat'), gulp = take('social-gulp');
const body = take('melee-body'), floor = take('wood-floor-landings'), stair = take('steps2-stairs'), squeak = take('steps2-shoe-squeak'), scrape = take('steps2-slip'), pots = take('kitchen-pots'), rope = take('transitions-zip'), slideWhistle = take('sports-slide-whistle');
const slime = take('creatures-slime'), egg = take('kitchen-egg'), bottle = take('water-bottle'), swallow = take('drinking'), run = take('steps2-wood-run'), handDrum = take('music-hand-drum');

// One struck note: `ring` is how long it may sound before the player damps it. Small human differences in time and strength, none in pitch.
const note = (play, id, atMs, gainDb, ring, options) => [play(id, 1, { atMs: atMs ? [atMs - 3, atMs + 4] : 0, gainDb: [gainDb - 1, gainDb], durationMs: ring, fadeOutMs: ring * 0.7, highpassHz: 120, ...options })];
// Two instruments struck together as one note: exact times, so their waves always add up the same way.
const exact = (play, id, atMs, gainDb, ring, options) => note(play, id, atMs, gainDb, ring, { atMs, ...options });
// The same note from two recordings.
const either = (play, ids, atMs, gainDb, ring, options) => ids.flatMap(id => note(play, id, atMs, gainDb, ring, options));
// Air that leaves with a sent message: a real sheet or stick swung past, thin and moving off to the right.
const away = (atMs, gainDb, pool) => all({ atMs, gainDb: [gainDb - 1, gainDb], highpassHz: 900, durationMs: 260, fadeInMs: 40, fadeOutMs: 170, pan: 0, panTo: 0.7 }, pool);
// The thumb on the button of a buzzer.
const press = gainDb => all({ gainDb: [gainDb - 2, gainDb], pitch: [-1, 1], highpassHz: 90, durationMs: 90, fadeOutMs: 50 }, [button('heavy_button_01', 5), button('heavy_button_02', 5), button('amplifier_button_01', 5)]);
// A run of single frames, a few ms uneven, each another click of the same camera; the first is the loudest.
const frames = (count, everyMs, swayMs, pool) => Array.from({ length: count }, (_, i) => all({ atMs: i ? [i * everyMs - swayMs, i * everyMs + swayMs] : 0, gainDb: i ? [-4, -2] : [-0.5, 0], pitch: 0, highpassHz: 60, durationMs: 420, fadeOutMs: 60 }, pool(i)));
// A small print that lands on the pile, softly.
const dropped = (atMs, gainDb) => all({ atMs, gainDb: [gainDb - 2, gainDb], pitch: [1, 3], highpassHz: 500, durationMs: 170, fadeInMs: 25, fadeOutMs: 110 }, [sheet('small_card_slide_01', 40), sheet('paper_on_desk_03', 60), sheet('paper_on_desk_08', 60)]);
// The head under a pan.
const skull = gainDb => all({ gainDb: [gainDb - 1, gainDb], pitch: [-3, -1], highpassHz: 60, durationMs: 220, fadeOutMs: 120 }, [bonk('hollow_bonk_07', 3), bonk('hollow_bonk_02', 3), bonk('melon_knock_05', 5), bonk('melon_knock_01', 12)]);
// A held note of a wind or string player: it speaks at once, may swell, and is let go over `release` ms.
const held = (play, id, atMs, gainDb, length, options) => [play(id, 1, { atMs: atMs ? [atMs - 6, atMs + 6] : [0, 6], gainDb: [gainDb - 1, gainDb], durationMs: length, fadeInMs: 3, fadeOutMs: 110, highpassHz: 45, ...options })];
// Several players on one chord, a few ms apart as people are.
const chord = (play, notes, atMs, length, options) => notes.map(([id, gainDb, pitch = 0]) => held(play, id, atMs, gainDb, length, { pitch, ...options }));
// A mouse button goes down and comes up again; what it sets off follows at 0.17 s.
const mouseClick = gainDb => all({ gainDb: [gainDb - 2, gainDb], pitch: [-1, 1], highpassHz: 200, durationMs: 165, fadeOutMs: 25 }, [mouse('office_mouse_click_02', 5), mouse('office_mouse_click_03', 5), mouse('office_mouse_click_06', 5), mouse('wheel_mouse_click_01', 9)]);
// A counter that runs up: `count` single clicks from 0 to `endMs`, closer together towards the end; `rush` 0.3 makes the first gap 1.3 and the last 0.7 of the average.
const tally = (count, endMs, rush, pool, lastPool, options) => Array.from({ length: count }, (_, i) => {
  const u = i / (count - 1), at = Math.round(endMs * (u * (1 + rush) - rush * u * u)), last = u === 1;
  return all({ atMs: last ? endMs : [Math.max(0, at - 3), at + 3], gainDb: last ? [-1, 0] : [-9, -6], pitch: 0, highpassHz: 150, durationMs: 140, fadeOutMs: 60, ...options }, last ? lastPool : pool(i));
});
const typeKeys = [['heavy_typewriter_key_02', 53], ['heavy_typewriter_key_08', 52], ['heavy_typewriter_key_09', 47], ['heavy_typewriter_key_06', 36], ['heavy_typewriter_key_05', 40]];
const tinCoins = [['coins_into_metal_06', 39], ['coins_into_metal_07', 40], ['coins_into_metal_08', 44], ['coins_into_metal_03', 35], ['coins_into_metal_04', 31]];
// The n-th of a list, round and round, with the one after it as the other choice.
const pick = (ids, i) => [ids[i % ids.length], ids[(i + 1) % ids.length]];
// Ticking that repeats exactly after 8 s: the window may open on any of the first beats.
const clock = (play, id, startMs, beatMs, beats, options) => [Array.from({ length: beats }, (_, i) => play(id, startMs + i * beatMs, { durationMs: 9005, fadeInMs: 2, fadeOutMs: 20, ...options }))];
// Plucked strings of one section, two recordings of every note; `cents` is how far a recording is off, `shift` borrows the note next door.
const plucked = (play, stem, cents) => (name, atMs, gainDb, ring = 420, shift = 0) => [1, 2].flatMap(take => note(play, `${stem}_${name}_0${take}`, atMs, gainDb, ring, { pitch: shift - (cents[name] ?? 0) / 100, highpassHz: 45 }));
const violinPizz = plucked(violins, 'violins_pizz', { d4: -5, d6: -11 }), celloPizz = plucked(cellos, 'cellos_pizz', { b2: -9 });
// A line of bowed or blown notes from one player: [note, time, gain, length, pitch], each running a little into the next.
const line = (play, stem, notes, options) => notes.map(([name, atMs, gainDb, length, pitch = 0, more]) => held(play, `${stem}_${name}_01`, atMs, gainDb, length, { pitch, ...options, ...more }));
// Layers whose contact lies `contact` ms into the recording, all meeting at `atMs`. `lead` ms of the recording are kept before the contact.
const meet = (atMs, lead, settings, pool) => pool.map(([play, id, contact, options]) => play(id, Math.max(0, contact - lead), { atMs: atMs - Math.min(lead, contact), ...settings, ...options }));
// What is left when a cartoon runner has gone: a stick swung past, quickly out of the picture.
const dash = atMs => all({ atMs, gainDb: [-2, -1], pitch: [2, 4], highpassHz: 300, durationMs: 330, fadeInMs: 20, fadeOutMs: 200, pan: 0, panTo: 0.8 }, [cane('cane_swing_01', 60), cane('cane_swing_04', 60), cane('bamboo_swish_02', 60)]);
const swish = gainDb => all({ gainDb: [gainDb - 2, gainDb], pitch: [1, 3], highpassHz: 400, durationMs: 150, fadeInMs: 50, fadeOutMs: 20 }, [cane('bamboo_swish_01', 50), cane('bamboo_swish_03', 60), cane('cane_swing_02', 100)]);
// Arms and coat through the air on the way down.
const flail = atMs => all({ atMs, gainDb: [-19, -17], pitch: [-1, 1], highpassHz: 200, durationMs: 380 - (atMs - 120), fadeInMs: 120, fadeOutMs: 80 }, [cane('cardboard_throw_01', 20), cane('door_swing_air_01', 100), cane('door_swing_air_02', 100)]);
const boards = (atMs, gainDb) => meet(atMs, 4, { gainDb: [gainDb - 1, gainDb], pitch: [-1, 1], highpassHz: 50, durationMs: 330, fadeOutMs: 200 }, [[floor, 'shed_floor_stomp_05', 25], [floor, 'shed_floor_stomp_18', 21], [floor, 'shed_floor_stomp_15', 23], [floor, 'loose_plank_jump_06', 16]]);
// A body arrives on a wooden floor, all of it at once.
const thud = atMs => [meet(atMs, 5, { gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 45, durationMs: 520, fadeOutMs: 300 }, [[body, 'body_falls_on_floor_02', 23], [body, 'body_falls_on_floor_04', 30], [body, 'body_falls_on_floor_03', 82]]), boards(atMs + 1, -2), meet(atMs + 1, 3, { gainDb: [-9, -7], pitch: [-2, 0], highpassHz: 500, durationMs: 130, fadeOutMs: 90 }, [[slap, 'slapstick_soft_01', 11], [slap, 'slapstick_soft_02', 11], [floor, 'plank_jump_02', 12]])];
const hips = [[floor, 'shed_floor_stomp_10', 20], [floor, 'loose_plank_jump_01', 20], [floor, 'shed_floor_stomp_18', 21], [floor, 'shed_floor_stomp_12', 35]], knees = [[floor, 'plank_jump_01', 17], [floor, 'plank_jump_03', 14], [floor, 'loose_plank_jump_b_02', 12], [floor, 'plank_jump_04', 11]], elbows = [[stair, 'creaky_staircase_02', 30], [stair, 'creaky_staircase_05', 24], [stair, 'creaky_staircase_07', 13], [stair, 'creaky_staircase_03', 34]];
const sneakers = [['sport_shoe_run_wood_01', 0], ['sport_shoe_run_wood_04', 0], ['sport_shoe_run_wood_07', 0], ['sport_shoe_run_wood_02', 0], ['sport_shoe_run_wood_09', 0], ['sport_shoe_run_wood_05', 0], ['sport_shoe_run_wood_11', 0]];
// How a violinist joins one long note to the next.
const bowed = { fadeInMs: 25, fadeOutMs: 110, highpassHz: 150 };
// A soft piano chord, rolled a little from the bottom: [note, gain, pitch].
const ring = (atMs, notes, length) => notes.map(([name, gainDb, pitch = 0], i) => note(piano, `piano_soft_${name}_01`, atMs + 4 + (notes.length - 1 - i) * 14, gainDb, length, { pitch, highpassHz: 35, fadeOutMs: length * 0.6 }));

// The pin of the bayonet drops into its hole.
const lockPin = (atMs, gainDb) => meet(atMs, 4, { gainDb: [gainDb - 2, gainDb], pitch: [-1, 1], highpassHz: 150, durationMs: 90, fadeOutMs: 50 }, [[lens, 'lens_seat_02', 36], [lens, 'lens_seat_04', 21], [lens, 'lens_seat_05', 100]]);

export default {
  // Two quick rising notes that take off; the second one leaves with a little air.
  'message-send': { designs: [
    // marimba, a fourth up
    [note(marimba, 'marimba_med_g5_01', 0, -4, 260), note(marimba, 'marimba_med_b5_01', 75, 0, 420, { pitch: 1 }), away(60, -17, [cane('bamboo_swish_01', 60), cane('bamboo_swish_02', 60)])],
    // a finger pop out of the cheek that turns into a glass note with a hand chime inside
    [all({ gainDb: [-3, -2], pitch: [2, 3], pitchTo: 5, durationMs: 90, fadeOutMs: 40, highpassHz: 150 }, [mouth('finger_cheek_pop_01', 7), mouth('finger_cheek_pop_02', 8)]), either(glass, ['glass_fs5_01', 'glass_fs5_02'], 80, -1, 420, { atMs: 80 }), exact(vibes, 'vibraphone_soft_g4_01', 80, -6, 420, { pitch: -1 })],
    // thumb piano, a fourth up
    [note(kalimba, 'kalimba_cs5_01', 0, -4, 240, { pitch: -0.2 }), note(kalimba, 'kalimba_fs5_01', 80, 0, 480, { pitch: -0.42 }), away(70, -24, [cane('bamboo_swish_02', 60), cane('bamboo_swish_03', 60)])],
    // glass over soft vibraphone, a fifth up
    [either(glass, ['glass_d5_02', 'glass_d5_04'], 0, -7, 220), note(vibes, 'vibraphone_soft_d5_01', 0, -9, 200), either(glass, ['glass_a5_05', 'glass_a5_01'], 72, -2, 420, { atMs: 72 }), exact(vibes, 'vibraphone_soft_a5_01', 73, -4, 420), away(50, -18, [cane('bamboo_swish_02', 60), paper('paper_swipe_01', 60)])],
    // xylophone, an octave up
    [note(xylo, 'xylophone_g5_01', 0, -5, 200, { pitch: -0.14 }), exact(xylo, 'xylophone_g6_01', 78, -1, 300, { pitch: -0.16 }), exact(marimba, 'marimba_med_g5_01', 78, -3, 320), away(60, -18, [cane('bamboo_swish_03', 60), cane('bamboo_swish_01', 60)])],
    // balafon, a fifth up
    [note(balafon, 'balafon_f5_01', 0, -3, 220), note(balafon, 'balafon_c6_01', 78, 0, 380), away(60, -20, [cane('bamboo_swish_02', 60), cane('bamboo_swish_01', 60)])],
  ] },
  // A small thing that lands: it comes down and settles on its last note.
  'message-receive': { designs: [
    // glass over hand chime, a fourth down
    [either(glass, ['glass_e6_04', 'glass_e6_06'], 0, -7, 260), either(glass, ['glass_b5_02'], 95, -1, 560, { atMs: 95 }), exact(vibes, 'vibraphone_soft_b4_01', 95, -5, 560)],
    // marimba, a fifth down
    [note(marimba, 'marimba_med_g5_01', 0, -4, 240), note(marimba, 'marimba_med_c5_01', 95, 0, 520)],
    // a drop of water, then a hand chime under it
    [all({ gainDb: [-2, -1], pitch: [1, 2], durationMs: 100, fadeOutMs: 50, highpassHz: 200 }, [bubble('straw_bubble_burst_02', 40), bubble('straw_bubble_burst_05', 76), bubble('straw_bubble_burst_01', 140)]), note(chime, 'hand_chime_d5_01', 92, 0, 640), note(glock, 'glockenspiel_medium_g5_01', 92, -9, 300, { pitch: -5.08 })],
    // thumb piano over hand chime, a fourth down
    [note(kalimba, 'kalimba_cs5_01', 0, -4, 260, { pitch: -0.2 }), exact(kalimba, 'kalimba_gs4_01', 95, 0, 620, { pitch: -0.26 }), exact(chime, 'hand_chime_gs5_01', 95, -6, 560)],
    // vibraphone, a third down with the lower octave
    [note(vibes, 'vibraphone_hard_c6_01', 0, -5, 280), exact(vibes, 'vibraphone_hard_a5_01', 95, 0, 600), exact(vibes, 'vibraphone_hard_a3_01', 95, -6, 500), exact(xylo, 'xylophone_g6_01', 95, -8, 90, { pitch: 1.84 })],
    // music box, a fifth down
    [note(musicBox, 'music_box_note_e2_01', 0, -5, 300, { startMs: 0 }), exact(musicBox, 'music_box_note_a1_01', 95, -2, 560, { startMs: 0, fadeInMs: 1 }), exact(vibes, 'vibraphone_soft_b4_01', 95, -4, 560, { pitch: -2 })],
  ] },
  // One small round bubble. No notes.
  'chat-bubble': { designs: [
    // lips: a high, round pop
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 90, durationMs: 120, fadeOutMs: 50 }, [mouth('lip_pop_high_06', 9), mouth('lip_pop_high_03', 10), mouth('lip_pop_high_08', 9)]), all({ gainDb: [-10, -8], pitch: [0, 2], durationMs: 60, fadeOutMs: 30, highpassHz: 300 }, [pillow('air_pillow_pop_01', 4), pillow('air_pillow_pop_02', 4)])],
    // a cork that leaves a small bottle
    [all({ gainDb: [-4, -3], pitch: [6, 8], pitchTo: 10, highpassHz: 220, durationMs: 100, fadeOutMs: 80 }, [cork('bottle_cork_pop_04', 4), cork('bottle_cork_pop_05', 4), cork('bottle_cork_pop_06', 4)]), all({ gainDb: [-1, 0], pitch: [0, 2], durationMs: 60, fadeOutMs: 30, highpassHz: 500 }, [mouth('tongue_pop_02', 8), mouth('tongue_pop_08', 8)])],
    // a bubble that bursts at the end of a straw
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 120, durationMs: 62, fadeOutMs: 32 }, [bubble('straw_bubble_burst_01', 145), bubble('straw_bubble_burst_05', 78), bubble('straw_bubble_burst_02', 44)]), all({ gainDb: [-6, -4], pitch: [-2, 0], highpassHz: 90, durationMs: 100, fadeOutMs: 50 }, [mouth('lip_pop_high_01', 9), mouth('lip_pop_high_05', 10)])],
    // tongue against the palate
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 90, durationMs: 130, fadeOutMs: 60 }, [mouth('tongue_pop_01', 9), mouth('tongue_pop_04', 8), mouth('tongue_pop_14', 9)]), all({ gainDb: [-8, -6], pitch: [2, 3], durationMs: 110, fadeOutMs: 70, highpassHz: 150 }, [cork('bottle_cork_pop_01', 4), cork('bottle_cork_pop_03', 4)])],
  ] },
  // Bars of wood, two or three rising notes; the loudest at 0.12 s.
  'notification-marimba': { designs: [
    // marimba: C, G, C
    [note(marimba, 'marimba_med_c5_01', 0, -6, 320), note(marimba, 'marimba_med_g5_01', 60, -5, 320), note(marimba, 'marimba_loud_b5_01', 120, 0, 620, { pitch: 1 })],
    // balafon: a fifth up
    [note(balafon, 'balafon_f5_01', 0, -4, 380), note(balafon, 'balafon_c6_01', 120, 0, 560)],
    // marimba in its warm low register: a fifth, then an octave on top
    [note(marimba, 'marimba_med_f4_01', 0, -5, 420), note(marimba, 'marimba_med_c5_01', 4, -7, 380), note(marimba, 'marimba_loud_f4_01', 120, -4, 640), note(marimba, 'marimba_loud_g5_01', 122, 0, 620, { pitch: -2 })],
    // xylophone with the marimba an octave under it: down a fourth
    [note(xylo, 'xylophone_c6_01', 0, -5, 260, { pitch: -0.15 }), exact(xylo, 'xylophone_g5_01', 120, 0, 420, { pitch: -0.14 }), exact(marimba, 'marimba_med_g3_01', 120, -4, 520)],
    // marimba: G major, broken upwards
    [note(marimba, 'marimba_med_c5_01', 0, -5, 340, { pitch: 2 }), note(marimba, 'marimba_med_g5_01', 60, -4, 360), note(marimba, 'marimba_med_b5_01', 120, 0, 600)],
  ] },
  // Tapped drinking glasses; the loudest at 0.12 s.
  'notification-glass': { designs: [
    // two glasses, a fourth down
    [either(glass, ['glass_cs6_05', 'glass_cs6_01'], 0, -5, 320), note(glass, 'glass_gs5_01', 120, 0, 900)],
    // two glasses, a fourth up
    [either(glass, ['glass_b5_02'], 0, -4, 420), either(glass, ['glass_e6_06', 'glass_e6_04'], 120, 0, 800, { fadeInMs: 2 })],
    // three glasses upwards: D, A, D
    [either(glass, ['glass_d5_02', 'glass_d5_04'], 0, -7, 420), note(glass, 'glass_a5_01', 60, -5, 420), either(glass, ['glass_d6_06', 'glass_d6_03'], 120, 0, 850, { fadeInMs: 2 })],
    // three glasses downwards: F, C sharp, G sharp
    [either(glass, ['glass_f6_02', 'glass_f6_01'], 0, -6, 300), either(glass, ['glass_cs6_01'], 60, -5, 320), note(glass, 'glass_gs5_02', 120, 0, 900)],
    // one full wine glass, just touched before it rings
    [either(glass, ['glass_f6_01', 'glass_f6_02'], 0, -13, 120), all({ atMs: [117, 121], gainDb: [-1, 0], highpassHz: 200, durationMs: 1000, fadeOutMs: 700 }, [take('edits-glass-ding')('wine_glass_spoon_01', 4)]), either(glass, ['glass_cs5_01'], 119, -6, 700)],
  ] },
  // Soft mallets, tubes, a harp and a thumb piano; the loudest at 0.12 s.
  'notification-soft': { designs: [
    // hand chimes, a third up
    [note(chime, 'hand_chime_e5_01', 0, -4, 600), note(chime, 'hand_chime_gs5_01', 120, 0, 900)],
    // vibraphone with soft mallets, a fifth up
    [note(vibes, 'vibraphone_soft_d5_01', 0, -4, 600), exact(vibes, 'vibraphone_soft_a5_01', 118, 0, 900), exact(xylo, 'xylophone_g5_01', 118, -7, 120, { pitch: 1.86 })],
    // harp: C, E, G
    [note(harp, 'harp_c5_01', 0, -5, 700, { startMs: 5, pitch: 0.11 }), note(harp, 'harp_e5_01', 60, -4, 700, { startMs: 5, pitch: 0.11 }), note(harp, 'harp_g5_01', 118, 0, 950, { startMs: 6, pitch: 0.07 })],
    // thumb piano inside a hand chime, a third up
    [note(kalimba, 'kalimba_ds5_01', 0, -4, 400, { pitch: -0.27 }), exact(kalimba, 'kalimba_fs5_01', 120, 0, 700, { pitch: -0.42 }), exact(chime, 'hand_chime_fs5_01', 121, -6, 850)],
    // celesta, a fourth down
    [note(celesta, 'celesta_hard_c4', 0, -5, 420, { pitch: 0.97 }), note(celesta, 'celesta_hard_gs3', 119, 0, 900)],
  ] },
  // Small bells; the loudest at 0.12 s.
  'notification-bell': { designs: [
    // two brass handbells, a fifth up
    [note(handbell, 'handbell_e1', 0, -5, 420, { startMs: 5, pitch: -0.12 }), exact(handbell, 'handbell_b1', 119, 0, 1000, { startMs: 5 }), exact(glock, 'glockenspiel_soft_c6_01', 119, -5, 800, { pitch: -1.12 })],
    // glockenspiel with soft beaters, a fifth up
    [note(glock, 'glockenspiel_soft_c6_01', 0, -4, 500), note(glock, 'glockenspiel_soft_g6_01', 120, 0, 1000)],
    // one round temple bell after a light touch
    [note(smallBell, 'finger_cymbals_01', 0, -13, 160), note(smallBell, 'brass_handbell_01', 120, 0, 1100)],
    // high hand chimes with a glockenspiel beater on top
    [note(chime, 'hand_chime_d6_01', 0, -4, 420), exact(chime, 'hand_chime_fs6_01', 120, -4, 900), exact(glock, 'glockenspiel_medium_g6_01', 120, 0, 700, { pitch: -1.12 })],
    // two higher handbells, a third down
    [note(handbell, 'handbell_as1', 0, -5, 380, { startMs: 9 }), exact(handbell, 'handbell_g1', 119, 0, 1000, { startMs: 5, pitch: -0.1 })],
  ] },
  // The same small strike twice, the second a little firmer at 0.14 s.
  'notification-double': { designs: [
    [note(marimba, 'marimba_med_g5_01', 0, -3, 260), note(marimba, 'marimba_loud_g5_01', 140, 0, 520)],
    [note(glass, 'glass_b5_02', 0, -3, 300), exact(glass, 'glass_b5_04', 140, -1, 620, { fadeInMs: 2 }), exact(vibes, 'vibraphone_soft_b4_01', 140, -7, 520)],
    [note(kalimba, 'kalimba_fs5_01', 0, -4, 260, { pitch: -0.42 }), exact(kalimba, 'kalimba_fs5_01', 140, 0, 500, { pitch: -0.42 }), exact(chime, 'hand_chime_fs5_01', 141, -7, 680)],
    [note(balafon, 'balafon_c6_01', 0, -3, 260), note(balafon, 'balafon_c6_hard_01', 140, 0, 420), note(balafon, 'balafon_c5_01', 141, -8, 420)],
    [note(vibes, 'vibraphone_hard_f5_01', 0, -3, 240), exact(vibes, 'vibraphone_hard_f5_01', 140, 0, 620), exact(xylo, 'xylophone_g6_01', 140, -7, 120, { pitch: -2.16 })],
  ] },

  // ---- pops
  // A round pop with one tiny bright note on top of it: a like, a heart, a thumbs up.
  'like-pop': { designs: [
    [all({ gainDb: [-1, 0], pitch: [0, 1], pitchTo: 4, highpassHz: 90, durationMs: 120, fadeOutMs: 50 }, [mouth('lip_pop_high_06', 9), mouth('lip_pop_high_07', 7), mouth('lip_pop_high_08', 9)]), exact(kalimba, 'kalimba_fs5_01', 2, -6, 380, { pitch: 4.64 })],
    [all({ gainDb: [-1, 0], pitch: [6, 7], pitchTo: 9, highpassHz: 220, durationMs: 110, fadeOutMs: 80 }, [cork('bottle_cork_pop_04', 4), cork('bottle_cork_pop_06', 4)]), all({ gainDb: [-3, -2], pitch: [0, 1], durationMs: 60, fadeOutMs: 30, highpassHz: 500 }, [mouth('tongue_pop_02', 8), mouth('tongue_pop_08', 8)]), either(glass, ['glass_e6_04', 'glass_e6_06'], 2, -6, 420, { atMs: 2 })],
    [all({ gainDb: [-1, 0], pitch: [0, 1], highpassHz: 90, durationMs: 130, fadeOutMs: 60 }, [mouth('tongue_pop_01', 9), mouth('tongue_pop_04', 8), mouth('tongue_pop_14', 9)]), exact(glock, 'glockenspiel_soft_g6_01', 2, -7, 500)],
    [all({ gainDb: [-1, 0], pitch: [1, 2], pitchTo: 5, highpassHz: 120, durationMs: 90, fadeOutMs: 45 }, [mouth('finger_cheek_pop_01', 7), mouth('finger_cheek_pop_02', 8)]), exact(chime, 'hand_chime_fs6_01', 2, -7, 480)],
  ] },
  // A pop that bends upwards, cute and quick.
  'emoji-pop': { designs: [
    [all({ gainDb: [-1, 0], pitch: [-3, -2], pitchTo: 6, highpassHz: 90, durationMs: 140, fadeOutMs: 60 }, [mouth('lip_pop_high_04', 8), mouth('lip_pop_high_10', 5), mouth('lip_pop_high_11', 6)]), all({ gainDb: [-9, -7], pitch: [1, 3], durationMs: 50, fadeOutMs: 30, highpassHz: 700 }, [mouth('tongue_pop_09', 8), mouth('tongue_pop_17', 8)])],
    [all({ gainDb: [-5, -4], pitch: [2, 3], pitchTo: 14, highpassHz: 200, durationMs: 130, fadeOutMs: 100 }, [cork('bottle_cork_pop_01', 4), cork('bottle_cork_pop_05', 4), cork('bottle_cork_pop_03', 4)]), all({ gainDb: [-1, 0], pitch: [0, 2], durationMs: 60, fadeOutMs: 25, highpassHz: 300 }, [mouth('finger_cheek_pop_02', 8), mouth('simple_tongue_pop_01', 5)])],
    [all({ gainDb: [-1, 0], pitch: [-1, 0], pitchTo: 7, highpassHz: 90, durationMs: 110, fadeOutMs: 50 }, [mouth('tongue_pop_13', 9), mouth('tongue_pop_14', 10), mouth('tongue_pop_18', 8)]), all({ gainDb: [-6, -4], pitch: [6, 7], pitchTo: 13, durationMs: 100, fadeOutMs: 70, highpassHz: 220 }, [cork('bottle_cork_pop_04', 4), cork('bottle_cork_pop_06', 4)]), all({ gainDb: [-8, -6], pitch: [2, 4], pitchTo: 8, durationMs: 60, fadeOutMs: 40, highpassHz: 300 }, [pillow('air_pillow_pop_01', 4), pillow('air_pillow_pop_02', 4)])],
    [all({ gainDb: [-1, 0], pitch: [0, 1], pitchTo: 8, highpassHz: 200, durationMs: 90, fadeOutMs: 45 }, [bubble('straw_bubble_burst_01', 145), bubble('straw_bubble_burst_05', 78)]), all({ gainDb: [-3, -2], pitch: [2, 3], pitchTo: 7, highpassHz: 150, durationMs: 70, fadeOutMs: 35 }, [mouth('lip_pop_high_02', 11), mouth('lip_pop_high_09', 7)])],
  ] },
  // Three pops in a row, each a little higher, not quite even: three words or stickers appear.
  'pop-triple': { designs: [
    // one pair of lips
    [[mouth('lip_pop_high_03', 10, { pitch: -4 }), mouth('lip_pop_high_05', 10, { pitch: -4 })], [mouth('lip_pop_high_06', 9, { pitch: -1 }), mouth('lip_pop_high_01', 9, { pitch: -1 })], [mouth('lip_pop_high_08', 9, { pitch: 3 }), mouth('lip_pop_high_11', 6, { pitch: 3 })]]
      .map((pool, i) => all({ atMs: i ? [i * 125 - 6, i * 125 + 6] : 0, gainDb: [i - 3, i - 2], highpassHz: 90, durationMs: 110, fadeOutMs: 50 }, pool)),
    // one tongue
    [['tongue_pop_12', 'tongue_pop_05'], ['tongue_pop_06', 'tongue_pop_14'], ['tongue_pop_16', 'tongue_pop_17']]
      .flatMap((ids, i) => [all({ atMs: i * 125, gainDb: [i - 3, i - 2], pitch: [-2, 1, 5][i], highpassHz: 90, durationMs: 120, fadeOutMs: 60 }, ids.map(id => mouth(id, 9))), all({ atMs: i * 125 + 2, gainDb: [i - 6, i - 5], pitch: [2, 5, 9][i], highpassHz: 90, durationMs: 80, fadeOutMs: 40 }, [mouth(['lip_pop_low_01', 'lip_pop_low_03', 'lip_pop_low_05'][i], 5)])]),
    // three corks out of three small bottles
    [['bottle_cork_pop_04'], ['bottle_cork_pop_05'], ['bottle_cork_pop_06']]
      .map((ids, i) => all({ atMs: i ? [i * 125 - 6, i * 125 + 6] : 0, gainDb: [i - 5, i - 4], pitch: [3, 6, 10][i], highpassHz: 220, durationMs: 110, fadeOutMs: 85 }, ids.map(id => cork(id, 4))))
      .concat([0, 125, 250].map((atMs, i) => all({ atMs, gainDb: [i - 3, i - 2], pitch: i * 2, highpassHz: 400, durationMs: 50, fadeOutMs: 25 }, [mouth('tongue_pop_02', 8), mouth('tongue_pop_08', 8), mouth('tongue_pop_19', 8)]))),
    // three little air cushions, each with the hollow of a bottle neck
    [0, 1, 2].flatMap(i => [
      all({ atMs: i * 125, gainDb: [i - 3, i - 2], pitch: [0, 3, 6][i], highpassHz: 110, durationMs: 80, fadeOutMs: 40 }, i % 2 ? [pillow('air_pillow_pop_02', 4), pillow('air_pillow_pop_01', 4)] : [pillow('air_pillow_pop_01', 4), pillow('air_pillow_pop_02', 4)]),
      all({ atMs: i * 125 + 1, gainDb: [i - 6, i - 5], pitch: [5, 9, 12][i], highpassHz: 250, durationMs: 90, fadeOutMs: 70 }, [cork(['bottle_cork_pop_03', 'bottle_cork_pop_01', 'bottle_cork_pop_03'][i], 4)]),
    ]),
  ] },
  // A pop made with the mouth, dry and close.
  'pop-mouth': { designs: [
    [all({ gainDb: [-1, 0], pitch: [-0.5, 0.5], highpassHz: 60, durationMs: 95, fadeOutMs: 30 }, [mouth('finger_cheek_pop_01', 6), mouth('finger_cheek_pop_02', 6)]), all({ gainDb: [-13, -11], pitch: [-4, -2], highpassHz: 60, durationMs: 80, fadeOutMs: 40 }, [mouth('lip_pop_low_03', 9), mouth('lip_pop_low_05', 10)])],
    [all({ gainDb: [-1, 0], pitch: [-1, 0.5], highpassHz: 60, durationMs: 140, fadeOutMs: 50 }, [mouth('lip_pop_high_09', 7), mouth('lip_pop_high_02', 11), mouth('lip_pop_high_10', 5)]), all({ gainDb: [-14, -12], pitch: [-1, 1], highpassHz: 1500, durationMs: 40, fadeOutMs: 25 }, [mouth('dry_mouth_pop_01', 1)])],
    [all({ gainDb: [-1, 0], pitch: [-1, 0.5], highpassHz: 60, durationMs: 180, fadeOutMs: 80 }, [mouth('tongue_pop_03', 9), mouth('tongue_pop_10', 8), mouth('tongue_pop_11', 9), mouth('tongue_pop_16', 8)]), all({ gainDb: [-14, -12], pitch: [-3, -1], highpassHz: 60, durationMs: 80, fadeOutMs: 40 }, [mouth('lip_pop_low_03', 9), mouth('lip_pop_low_04', 12)])],
    [all({ gainDb: [-1, 0], pitch: [-0.5, 1], highpassHz: 60, durationMs: 85, fadeOutMs: 30 }, [mouth('lip_pop_low_02', 12), mouth('lip_pop_low_06', 12)]), all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 300, durationMs: 70, fadeOutMs: 35 }, [mouth('simple_tongue_pop_01', 5), mouth('tongue_pop_07', 11)])],
  ] },
  // ---- quiz
  // Two or three quick rising notes on one bright instrument; the last, at 0.2 s, rings.
  'correct-answer': { designs: [
    // vibraphone: F, A, C with a glockenspiel beater on the last
    [note(vibes, 'vibraphone_hard_f5_01', 0, -6, 420), note(vibes, 'vibraphone_hard_a5_01', 100, -4, 420), exact(vibes, 'vibraphone_hard_c6_01', 200, 0, 1000), exact(glock, 'glockenspiel_medium_c6_01', 200, -5, 900, { pitch: -0.12 })],
    // glockenspiel: G, C, G
    [note(glock, 'glockenspiel_soft_g5_01', 0, -5, 420), note(glock, 'glockenspiel_soft_c6_01', 100, -4, 420), note(glock, 'glockenspiel_medium_g6_01', 200, 0, 1100)],
    // xylophone over marimba: C, then the octave
    [exact(xylo, 'xylophone_g5_01', 0, -4, 260, { pitch: -0.14 }), exact(marimba, 'marimba_med_g5_01', 0, -9, 300), exact(xylo, 'xylophone_c6_01', 100, -4, 260, { pitch: -0.15 }), exact(xylo, 'xylophone_g6_01', 200, 0, 460, { pitch: -0.16 }), exact(marimba, 'marimba_loud_g5_01', 200, -4, 560)],
    // hand chimes: D, F sharp, A
    [note(chime, 'hand_chime_d5_01', 0, -5, 420), note(chime, 'hand_chime_fs5_01', 100, -4, 460), exact(chime, 'hand_chime_a5_01', 200, 0, 1000), exact(glock, 'glockenspiel_soft_g5_01', 200, -6, 700, { pitch: 1.92 })],
    // music box: A, C sharp, E
    [note(musicBox, 'music_box_note_a1_01', 0, -5, 420, { startMs: 0 }), note(musicBox, 'music_box_note_csharp2_01', 100, -4, 380, { startMs: 0 }), note(musicBox, 'music_box_note_e2_01', 200, 0, 1000, { startMs: 0, fadeInMs: 1 })],
    // balafon: F, C, F
    [note(balafon, 'balafon_f5_01', 0, -5, 320), note(balafon, 'balafon_c6_01', 100, -4, 340), note(balafon, 'balafon_f6_01', 200, 0, 480, { pitch: 0.12 }), note(balafon, 'balafon_c6_hard_01', 202, -7, 420)],
  ] },
  // The big prize: a run up into a full chord at 0.4 s that rings out.
  'correct-big': { designs: [
    // hand chimes in D, with a stroke down a bell tree
    [note(chime, 'hand_chime_d5_01', 0, -7, 500), note(chime, 'hand_chime_fs5_01', 100, -6, 500), note(chime, 'hand_chime_a5_01', 200, -4, 500), note(chime, 'hand_chime_d6_01', 300, -3, 500), exact(chime, 'hand_chime_d5_01', 400, -4, 1700), exact(chime, 'hand_chime_a5_01', 401, 0, 1500), exact(chime, 'hand_chime_d6_01', 402, 0, 1500), exact(chime, 'hand_chime_fs6_01', 403, -5, 1500), all({ atMs: 395, gainDb: [-14, -12], highpassHz: 1500, durationMs: 1700, fadeOutMs: 900 }, [smallBell('bell_tree_stroke_02', 1), smallBell('bell_tree_stroke_04', 1)])],
    // vibraphone in F with glockenspiel on top
    [note(vibes, 'vibraphone_hard_f5_01', 0, -6, 500), note(vibes, 'vibraphone_hard_a5_01', 100, -5, 500), note(vibes, 'vibraphone_hard_c6_01', 200, -4, 500), note(vibes, 'vibraphone_hard_e6_01', 300, -4, 420, { pitch: 1 }), exact(vibes, 'vibraphone_hard_a3_01', 400, -6, 1600), exact(vibes, 'vibraphone_hard_f5_01', 401, -4, 1700), exact(vibes, 'vibraphone_hard_c6_01', 402, -3, 1700), exact(glock, 'glockenspiel_medium_c6_01', 402, -2, 1500, { pitch: -0.12 }), exact(vibes, 'vibraphone_hard_e6_01', 403, -4, 1600, { pitch: 1 })],
    // xylophone run into a marimba and glockenspiel chord of C
    [note(xylo, 'xylophone_g5_01', 0, -5, 260, { pitch: -0.14 }), note(xylo, 'xylophone_c6_01', 100, -4, 260, { pitch: -0.15 }), note(xylo, 'xylophone_c6_01', 200, -3, 260, { pitch: 3.85 }), note(xylo, 'xylophone_g6_01', 300, -2, 260, { pitch: -0.16 }), exact(xylo, 'xylophone_c7_01', 400, 0, 420, { pitch: -0.17 }), exact(marimba, 'marimba_loud_c5_01', 400, -4, 900), exact(marimba, 'marimba_loud_g5_01', 401, -4, 800), exact(glock, 'glockenspiel_medium_c6_01', 401, -3, 1500, { pitch: -0.12 }), exact(glock, 'glockenspiel_medium_g6_01', 402, -4, 1500, { pitch: -0.12 })],
    // harp in C, upwards, with a triangle on the chord
    [note(harp, 'harp_g3_01', 0, -8, 1500, { startMs: 6, pitch: 0.11 }), note(harp, 'harp_c5_01', 100, -6, 1500, { startMs: 5, pitch: 0.12 }), note(harp, 'harp_e5_01', 200, -5, 1500, { startMs: 5, pitch: 0.11 }), note(harp, 'harp_g5_01', 300, -4, 1500, { startMs: 6, pitch: 0.05 }), exact(harp, 'harp_c5_01', 398, -1, 1900, { startMs: 5, pitch: 0.12 }), exact(harp, 'harp_e5_01', 399, -1, 1900, { startMs: 5, pitch: 0.11 }), exact(harp, 'harp_g5_01', 400, 0, 1900, { startMs: 6, pitch: 0.05 }), exact(harp, 'harp_b5_01', 402, 0, 1700, { startMs: 5, pitch: 1.08 }), all({ atMs: 400, gainDb: [-15, -13], highpassHz: 2500, durationMs: 1500, fadeOutMs: 900 }, [triangle('triangle_medium_01', 8), triangle('triangle_orchestra_01', 3)])],
  ] },
  // Two low notes that fall: no. The second, at 0.18 s, is the lower and firmer one.
  'wrong-answer': { designs: [
    // slit drum: high tongue, low tongue
    [note(logDrum, 'log_drum_high_21', 0, -3, 300, { highpassHz: 60 }), [logDrum('log_drum_low_21', 1), logDrum('log_drum_low_22', 1)].map(layer => ({ ...layer, atMs: [197, 203], gainDb: [-1, 0], durationMs: 620, fadeOutMs: 400, highpassHz: 60 }))],
    // bassoon: A flat, then D
    [note(bassoon, 'bassoon_short_g3_01', 0, -3, 200, { pitch: 1, highpassHz: 60 }), note(bassoon, 'bassoon_short_e3_01', 168, 0, 500, { pitch: -2, highpassHz: 60 })],
    // marimba over cellos: G, then D flat
    [exact(marimba, 'marimba_loud_g3_01', 0, -3, 320, { highpassHz: 60 }), exact(cellos, 'cellos_pizz_g2_01', 0, -6, 320, { highpassHz: 60 }), exact(marimba, 'marimba_loud_c3_01', 192, 0, 620, { pitch: 1, highpassHz: 60 }), exact(cellos, 'cellos_pizz_d3_01', 190, -4, 620, { pitch: -1, highpassHz: 60 })],
    // trombone and tuba: D, then G sharp
    [note(lowBrass, 'trombone_short_d4_01', 0, -4, 220, { highpassHz: 60 }), note(lowBrass, 'tuba_short_d3_01', 0, -7, 220, { highpassHz: 60 }), note(lowBrass, 'trombone_short_as3_01', 145, 0, 420, { pitch: -2, highpassHz: 60 }), note(lowBrass, 'tuba_short_as2_01', 145, -4, 420, { pitch: -2, highpassHz: 60 })],
  ] },

  // A real buzzer: flat, rude, over in 0.7 s. The thumb hits its button first.
  'wrong-buzzer': { designs: [
    // the standard game show box
    [all({ gainDb: [-1, 0], pitch: [-1.5, 0], highpassHz: 60, durationMs: [660, 760], fadeInMs: 2, fadeOutMs: 14 }, [buzzer('standard_buzzer_01', 200), buzzer('standard_buzzer_01', 700), buzzer('standard_buzzer_01', 1000)]), press(-12)],
    // an electric door buzzer in a hard hallway, tuned down
    [all({ gainDb: [-1, 0], pitch: [-7.5, -6], highpassHz: 60, durationMs: 1100, fadeOutMs: 260 }, [buzzer('berlin_door_buzz_01', 18), buzzer('berlin_door_buzz_02', 16)]), press(-14)],
    // the rattling hammer of an old bell box
    [all({ gainDb: [-3, -2], pitch: [-2, 0], highpassHz: 60, durationMs: 950, fadeOutMs: 220 }, [doorbell('doorbell_buzz_01', 45), doorbell('doorbell_buzz_02', 60), doorbell('doorbell_buzz_03', 65)]), all({ gainDb: [-1, 0], pitch: [-3, -2], highpassHz: 60, durationMs: 640, fadeInMs: 3, fadeOutMs: 40 }, [buzzer('apartment_buzzer_02', 60), buzzer('apartment_buzzer_03', 60)])],
    // a warning buzzer out of a dashboard, cut by its own switch
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 60, durationMs: 860, fadeInMs: 2, fadeOutMs: 160 }, [buzzer('bus_buzzer_02', 1390), buzzer('bus_buzzer_02', 1290)]), press(-12)],
  ] },
  // Time is up: one long buzzer that fills a hall, about 1.6 s.
  'time-up-buzzer': { designs: [
    // the scoreboard of a sports hall
    [all({ gainDb: [-1, 0], pitch: [-3, -2], highpassHz: 60, durationMs: 2400, fadeOutMs: 700 }, [hallBuzzer('sports_hall_buzzer_01', 45)]), all({ gainDb: [-4, -3], pitch: -12, highpassHz: 60, durationMs: 1500, fadeInMs: 4, fadeOutMs: 220 }, [hallBuzzer('sports_hall_buzzer_01', 60), hallBuzzer('sports_hall_buzzer_01', 160)])],
    // a studio box, held down, that stops dead
    [all({ gainDb: [-1, 0], pitch: [-3, -2], highpassHz: 50, durationMs: [1500, 1650], fadeInMs: 2, fadeOutMs: 14 }, [buzzer('standard_buzzer_01', 0), buzzer('standard_buzzer_01', 120)]), press(-12)],
    // a dashboard warning buzzer
    [all({ gainDb: [-1, 0], pitch: [-3, -1.5], highpassHz: 50, durationMs: 1900, fadeInMs: 2, fadeOutMs: 220 }, [buzzer('bus_buzzer_02', 560), buzzer('bus_buzzer_02', 460)])],
  ] },
  // ---- camera
  // Continuous shooting: a handful of frames, the shutter of one camera each time, starting at once.
  'camera-burst': { designs: [
    // eight frames a second
    frames(6, 128, 3, i => ['01', '02', '03', '04', '05', '06'].map((_, k, n) => shot(`canon_7d_shot_${n[(i + k * 2) % 6]}`, 22))),
    // a heavier mirror, five and a half frames a second
    frames(5, 182, 3, i => i === 4 ? [shot('nikon_d800_shot_05', 10)] : [1, 2].map(k => shot(`nikon_d800_shot_0${(i + k) % 4 + 1}`, 10))),
    // a fast run of six, a breath, one more
    [all({ gainDb: [-1, 0], highpassHz: 60, durationMs: 1000, fadeOutMs: 90 }, [burst('nikon_d850_burst_01', 14)]), all({ atMs: [1120, 1180], gainDb: [-3, -1], highpassHz: 60, durationMs: 400, fadeOutMs: 200 }, [shot('nikon_d850_shot_01', 20), shot('nikon_d850_shot_02', 18)])],
    // a film camera with its winder pulling every frame along
    frames(4, 372, 2, i => [1, 2].map(k => shot(`nikon_film_slr_shot_0${(i * 2 + k) % 7 + 1}`, 12))),
    // the front row at a press call: two cameras, left and right
    [[all({ gainDb: [-1, 0], highpassHz: 60, durationMs: 1200, fadeOutMs: 250, pan: -0.45 }, [burst('canon_7d_fast_burst_01', 20)])],
      [all({ atMs: [290, 330], gainDb: [-3, -2], highpassHz: 60, durationMs: 1200, fadeOutMs: 250, pan: 0.45 }, [burst('nikon_d750_burst_01', 14)])]].flat(),
  ] },
  // The lens hunts, stops, and the camera says beep beep at 0.45 s.
  'camera-focus': { designs: [
    [all({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 90, durationMs: 420, fadeOutMs: 60 }, [focus('compact_focus_motor_01', 12), focus('compact_focus_motor_03', 14)]), all({ atMs: 450, gainDb: [-5, -4], highpassHz: 300, durationMs: 110, fadeOutMs: 10 }, [focus('focus_beep_nikon_01', 5)])],
    [all({ gainDb: [-1, 0], pitch: [1, 2], highpassHz: 90, durationMs: 250, fadeOutMs: 50 }, [focus('lens_focus_whirr_01', 60), focus('lens_focus_whirr_02', 70)]), all({ atMs: 250, gainDb: [-3, -2], pitch: [-2, -1], highpassHz: 90, durationMs: 170, fadeInMs: 20, fadeOutMs: 50 }, [focus('lens_focus_whirr_03', 90), focus('lens_focus_whirr_02', 200)]), all({ atMs: 450, gainDb: [-5, -4], highpassHz: 300, durationMs: 115, fadeOutMs: 10 }, [focus('focus_beep_sony_01', 4)])],
    [all({ gainDb: [-1, 0], pitch: [1, 2], highpassHz: 90, durationMs: 180, fadeOutMs: 40 }, [focus('cheap_lens_hunting_01', 28)]), all({ atMs: 215, gainDb: [-2, -1], pitch: [-1, 0], highpassHz: 90, durationMs: 200, fadeOutMs: 40 }, [focus('cheap_lens_hunting_02', 230)]), all({ atMs: 450, gainDb: [-5, -4], pitch: 2, highpassHz: 300, durationMs: 100, fadeOutMs: 10 }, [focus('focus_beep_nikon_01', 5)])],
  ] },
  // One light leaf shutter and the picture dropping onto the pile: a screenshot was taken. No phone in it.
  // One light, short shutter: a screenshot was taken. Nothing after it.
  'screenshot': { designs: [
    [all({ gainDb: [-1, 0], pitch: [0, 1], highpassHz: 90, durationMs: 160, fadeOutMs: 70 }, [oldCamera('rolleiflex_shutter_01', 8), oldCamera('rolleiflex_shutter_02', 12)]), all({ gainDb: [-11, -9], pitch: [2, 4], highpassHz: 1500, durationMs: 80, fadeOutMs: 45 }, [oldCamera('konica_click_01', 11)])],
    [all({ gainDb: [-1, 0], pitch: [0, 1], highpassHz: 90, durationMs: 150, fadeOutMs: 70 }, [oldCamera('yunon_shutter_01', 17), smallCamera('compact_camera_shutter_01', 37)]), all({ gainDb: [-10, -8], pitch: [3, 5], highpassHz: 1200, durationMs: 80, fadeOutMs: 45 }, [oldCamera('yunon_shutter_02', 6)])],
    [all({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 90, durationMs: 150, fadeOutMs: 60 }, [oldCamera('konica_shutter_01', 36)]), all({ gainDb: [-3, -2], pitch: [1, 3], highpassHz: 90, durationMs: 90, fadeOutMs: 50 }, [button('studio_button_04', 5), button('studio_button_07', 5), button('radio_button_01', 5)])],
    [all({ gainDb: [-1, 0], pitch: [2, 3], highpassHz: 90, durationMs: 180, fadeOutMs: 60 }, [oldCamera('pentax_me_shutter_01', 1), smallCamera('digital_camera_shutter_01', 42), oldCamera('nikon_dslr_shutter_01', 42)]), all({ gainDb: [-11, -9], pitch: [4, 6], highpassHz: 1500, durationMs: 70, fadeOutMs: 40 }, [oldCamera('konica_click_01', 11)])],
  ] },
  // ---- paper
  // A felt tip pulled once across a line of text, left to right; the loudest at about 0.15 s.
  'highlighter-swipe': { designs: [
    // one quick stroke
    [all({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 90, durationMs: 330, fadeInMs: 25, fadeOutMs: 120, pan: -0.4, panTo: 0.4 }, [highlighter('highlighter_stroke_10', 25), highlighter('highlighter_stroke_02', 35), highlighter('highlighter_stroke_08', 25)]), all({ gainDb: [-11, -9], pitch: [-3, -2], highpassHz: 90, lowpassHz: 5000, durationMs: 330, fadeInMs: 60, fadeOutMs: 150, pan: -0.4, panTo: 0.4 }, [sheet('paper_on_desk_01', 60), sheet('paper_on_desk_04', 60)])],
    // a broad tip that presses harder on the way
    [all({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 90, durationMs: 420, fadeInMs: 60, fadeOutMs: 160, pan: -0.4, panTo: 0.4 }, [marker('highlighter_line_long_02', 700), marker('highlighter_line_long_02', 60)]), all({ gainDb: [-5, -4], pitch: [-4, -3], highpassHz: 90, durationMs: 330, fadeInMs: 60, fadeOutMs: 140, pan: -0.4, panTo: 0.4 }, [highlighter('highlighter_stroke_01', 10), highlighter('highlighter_stroke_04', 20)])],
    // two passes over the same line, the second on top of the end of the first
    [all({ gainDb: [-1, 0], pitch: [0, 1], highpassHz: 90, durationMs: 230, fadeInMs: 20, fadeOutMs: 70, pan: -0.4, panTo: 0.4 }, [highlighter('highlighter_stroke_05', 5), highlighter('highlighter_stroke_08', 40)]), all({ atMs: [250, 262], gainDb: [-4, -3], pitch: [1, 2], highpassHz: 90, durationMs: 230, fadeInMs: 20, fadeOutMs: 90, pan: 0.4, panTo: -0.4 }, [highlighter('highlighter_stroke_11', 20), highlighter('highlighter_stroke_04', 40)])],
    // a short, dry stroke
    [all({ atMs: 30, gainDb: [-1, 0], pitch: [0, 1], highpassHz: 120, durationMs: 270, fadeInMs: 12, fadeOutMs: 60, pan: -0.4, panTo: 0.4 }, [marker('highlighter_short_02', 0, { atMs: 120 }), marker('highlighter_short_04', 0, { atMs: 45 }), marker('highlighter_short_07', 10, { atMs: 130 })]), all({ atMs: 90, gainDb: [-5, -4], pitch: [-1, 0], highpassHz: 120, durationMs: 230, fadeInMs: 40, fadeOutMs: 100, pan: -0.4, panTo: 0.4 }, [highlighter('highlighter_stroke_12', 40), highlighter('highlighter_stroke_03', 40)])],
  ] },
  // ---- comedy
  // Hollow wood on a head: one hit, a short comic ring.
  'bonk': { designs: [
    // the hollow one
    [all({ gainDb: [-1, 0], pitch: [-0.5, 0.5], highpassHz: 60, durationMs: 330, fadeOutMs: 160 }, [bonk('hollow_bonk_07', 3), bonk('hollow_bonk_12', 14), bonk('hollow_bonk_02', 3), bonk('hollow_bonk_06', 3)]), all({ gainDb: [-9, -7], pitch: [-1, 1], highpassHz: 60, durationMs: 120, fadeOutMs: 60 }, [bonk('melon_knock_02', 8), bonk('melon_knock_07', 9)])],
    // temple block
    [all({ gainDb: [-1, 0], pitch: [-6, -5], highpassHz: 60, durationMs: 300, fadeOutMs: 170 }, [knock('hollow_block_knock_01', 1), knock('hollow_block_knock_02', 1), knock('hollow_block_knock_04', 1)]), all({ gainDb: [-3, -2], pitch: [2, 3], highpassHz: 60, durationMs: 130, fadeOutMs: 60 }, [bonk('melon_knock_01', 12), bonk('melon_knock_05', 5)])],
    // slit drum with a hard beater, bent down
    [all({ gainDb: [-1, 0], pitch: [7, 8], pitchTo: 5, highpassHz: 60, durationMs: 330, fadeOutMs: 200 }, [logDrum('log_drum_high_21', 1), logDrum('log_drum_high_22', 1)]), all({ gainDb: [-3, -2], pitch: [-5, -4], highpassHz: 200, durationMs: 120, fadeOutMs: 70 }, [woodBlock('small_wood_block_01', 6), woodBlock('small_wood_block_04', 6)])],
    // a wooden stick on the hollow one, a size smaller
    [all({ gainDb: [-1, 0], pitch: [4, 5], pitchTo: 3, highpassHz: 60, durationMs: 300, fadeOutMs: 170 }, [bonk('hollow_bonk_13', 9), bonk('hollow_bonk_01', 3), bonk('hollow_bonk_10', 5)]), all({ gainDb: [-7, -6], pitch: [-4, -3], highpassHz: 60, durationMs: 160, fadeOutMs: 90 }, [knock('hollow_block_knock_03', 1), knock('hollow_block_knock_01', 1)])],
  ] },
  // A frying pan or pot lid on a head: a dull metal bong that is soon damped.
  'bonk-metal': { designs: [
    [all({ gainDb: [-1, 0], pitch: [-1, 0.5], highpassHz: 60, durationMs: 650, fadeOutMs: 480 }, [pan('cast_iron_pan_03', 0), pan('cast_iron_pan_01', 0)]), skull(-6)],
    [all({ gainDb: [-1, 0], pitch: [-1, 0.5], highpassHz: 60, durationMs: 700, fadeOutMs: 520 }, [pan('long_ringing_pan_01', 6)]), skull(-5)],
    [all({ gainDb: [-1, 0], pitch: [-1, 0.5], highpassHz: 60, durationMs: 600, fadeOutMs: 430 }, [pan('saucepan_wooden_spoon_02', 0), pan('saucepan_wooden_spoon_08', 0), pan('saucepan_wooden_spoon_05', 0)]), skull(-5)],
    [all({ gainDb: [-1, 0], pitch: [-2, 0], highpassHz: 60, durationMs: 600, fadeOutMs: 430 }, [prop('metal_thunk_01', 1), prop('metal_thunk_03', 1)]), skull(-6)],
  ] },
  // A springy pluck that bends upwards.
  'boink': { designs: [
    // a flexed saw blade
    [all({ gainDb: [-1, 0], pitch: [-2, -1], pitchTo: 6, highpassHz: 70, durationMs: 420, fadeOutMs: 260 }, [saw('saw_wop_01', 1), saw('saw_wop_02', 1), saw('saw_wop_03', 1)])],
    // a jaw harp
    [all({ gainDb: [-1, 0], pitch: [0, 1], pitchTo: 6, highpassHz: 70, durationMs: 430, fadeOutMs: 200 }, [boing('jaw_harp_wow_01', 4)]), all({ gainDb: [-7, -6], pitch: [2, 3], pitchTo: 7, highpassHz: 150, durationMs: 200, fadeOutMs: 150 }, [saw('saw_flick_02', 1), saw('saw_flick_04', 1)])],
    // a ruler on the edge of a desk
    [all({ gainDb: [-2, -1], pitch: [5, 6], pitchTo: 12, highpassHz: 180, durationMs: 420, fadeOutMs: 240 }, [boing('ruler_twang_01', 5)]), all({ gainDb: [-2, -1], pitch: [0, 1], pitchTo: 5, highpassHz: 200, durationMs: 220, fadeOutMs: 160 }, [saw('saw_wobble_05', 8), saw('saw_wobble_02', 3)])],
    // a door stopper spring, held short
    [all({ gainDb: [-1, 0], pitch: [1, 2], pitchTo: 7, highpassHz: 70, durationMs: 400, fadeOutMs: 260 }, [boing('door_stopper_spring_02', 6), boing('door_stopper_spring_01', 1)]), all({ gainDb: [-6, -5], pitch: [-5, -4], pitchTo: 0, highpassHz: 150, durationMs: 300, fadeOutMs: 220 }, [saw('saw_wobble_04', 8), saw('saw_wobble_08', 1)])],
  ] },

  // ---- show
  // Ta - da! A short chord, then the big one at 0.24 s that is held and cut off.
  'ta-da': { designs: [
    // brass in B flat with choked cymbals
    [...chord(trumpet, [['trumpet_short_as4_01', -5], ['trumpet_short_d5_01', -5], ['trumpet_short_f5_01', -4]], 0, 210), ...chord(lowBrass, [['trombone_short_as3_01', -6], ['trombone_short_f3_01', -7], ['tuba_short_as2_01', -8]], 0, 210),
      ...chord(trumpet, [['trumpet_held_as4_01', -4], ['trumpet_held_d5_01', -4], ['trumpet_held_f5_01', -2]], 240, 1300), ...chord(lowBrass, [['trombone_held_f3_01', -5], ['trombone_held_ds4_01', -6, -1], ['tuba_held_as1_01', -5]], 240, 1300),
      all({ atMs: [250, 256], gainDb: [-7, -6], highpassHz: 300, durationMs: 1000, fadeOutMs: 500 }, [cymbal('clash_cymbals_choked_01', 4), cymbal('clash_cymbals_choked_02', 1)])],
    // the piano in the pit of a small theatre, with one cymbal
    [...[['piano_firm_c3_01', -7], ['piano_firm_g4_01', -5], ['piano_firm_c4_01', -6], ['piano_firm_e4_01', -5]].map(([id, gainDb]) => note(piano, id, 0, gainDb, 230, { highpassHz: 45 })),
      ...[['piano_firm_c2_01', -4], ['piano_firm_c3_01', -5], ['piano_firm_g4_01', -3], ['piano_firm_b4_01', -4, 1], ['piano_firm_e4_01', -4], ['piano_firm_d5_01', -3, 2]].map(([id, gainDb, pitch = 0]) => note(piano, id, 240, gainDb, 1300, { pitch, highpassHz: 45, fadeOutMs: 500 })),
      all({ atMs: [240, 246], gainDb: [-8, -7], highpassHz: 400, durationMs: 1100, fadeOutMs: 700 }, [crash('stick_crash_01', 4), crash('studio_crash_01', 4)])],
    // a circus accordion with a snare drum
    [all({ gainDb: [-3, -2], highpassHz: 60, durationMs: 200, fadeOutMs: 40 }, [accordion('accordion_c_major_short_01', 0)]), all({ gainDb: [-9, -8], highpassHz: 90, durationMs: 200, fadeOutMs: 90 }, [snare('snare_hit_07', 1)]),
      ...[['accordion_c4_01', -4], ['accordion_e4_01', -4], ['accordion_g4_01', -3], ['accordion_c4_01', -4, 12]].map(([id, gainDb, pitch = 0]) => held(accordion, id, 236, gainDb, 520, { startMs: 0, pitch, highpassHz: 60 })), held(accordion, 'accordion_bass_c_01', 236, -5, 400, { startMs: 0 }),
      all({ atMs: [250, 254], gainDb: [-6, -5], highpassHz: 300, durationMs: 1000, fadeOutMs: 500 }, [cymbal('clash_cymbals_choked_02', 1), cymbal('clash_cymbals_choked_01', 4)])],
    // the organ of a ball park
    [held(organ, 'organ_c4_01', 0, -3, 85, { fadeOutMs: 25 }), held(organ, 'organ_ds4_01', 80, -3, 85, { pitch: 1, fadeOutMs: 25 }), held(organ, 'organ_fs4_01', 160, -3, 85, { pitch: 1, fadeOutMs: 25 }),
      ...chord(organ, [['organ_c2_01', -9], ['organ_c4_01', -4], ['organ_ds4_01', -4, 1], ['organ_fs4_01', -3, 1], ['organ_c5_01', -3]], 240, 1000)],
  ] },
  // Four quick notes and a long one, 1.3 s: somebody arrives.
  'fanfare-short': { designs: [
    // one trumpet in B flat, two more join on the last note
    [note(trumpet, 'trumpet_short_f4_01', 0, -5, 190, { fadeOutMs: 60 }), note(trumpet, 'trumpet_short_as4_01', 170, -4, 130, { fadeOutMs: 50 }), note(trumpet, 'trumpet_short_as4_02', 290, -4, 130, { fadeOutMs: 50 }), note(trumpet, 'trumpet_short_d5_01', 410, -3, 180, { fadeOutMs: 60 }),
      ...chord(trumpet, [['trumpet_held_f5_01', 0], ['trumpet_held_d5_01', -5], ['trumpet_held_as4_01', -5]], 590, 900)],
    // horns over a kettle drum in F
    [note(lowBrass, 'horn_short_c4_01', 0, -4, 200, { fadeOutMs: 60, highpassHz: 60 }), note(lowBrass, 'horn_short_c4_01', 170, -5, 130, { fadeOutMs: 50, highpassHz: 60 }), note(lowBrass, 'horn_short_f3_01', 290, -5, 130, { fadeOutMs: 50, highpassHz: 60 }), note(lowBrass, 'horn_short_a3_01', 410, -3, 180, { fadeOutMs: 60, highpassHz: 60 }),
      ...chord(lowBrass, [['horn_held_c4_01', 0], ['horn_held_a3_01', -2], ['horn_held_f3_01', -3], ['trombone_held_f4_01', -5]], 590, 950), all({ atMs: [588, 594], gainDb: [-7, -6], highpassHz: 45, durationMs: 1000, fadeOutMs: 600 }, [timpani('timpani_low_f_01', 5), timpani('timpani_high_f_01', 5)])],
    // a muted trumpet, small and cheeky, in G
    [note(trumpet, 'trumpet_muted_d4_01', 0, -4, 190, { fadeOutMs: 60 }), note(trumpet, 'trumpet_muted_g4_01', 170, -3, 130, { fadeOutMs: 50 }), note(trumpet, 'trumpet_muted_g4_01', 290, -3, 130, { startMs: 0, fadeOutMs: 50 }), note(trumpet, 'trumpet_muted_as4_01', 410, -3, 180, { pitch: 1, fadeOutMs: 60 }), held(trumpet, 'trumpet_muted_d5_01', 590, 0, 850)],
    // trumpets, trombones and tuba together in E flat
    [...[[0, 'as4', 'as3', 0], [170, 'as4', 'as3', 0], [290, 'as4', 'as3', 0], [410, 'd5', 'as3', 1]].flatMap(([atMs, high, low], i) => [note(trumpet, `trumpet_short_${high}_0${i % 2 + 1}`, atMs, -5, i ? 130 : 180, { fadeOutMs: 50 }), note(lowBrass, 'trombone_short_as3_01', atMs, -8, 130, { fadeOutMs: 50, highpassHz: 60 })]),
      ...chord(trumpet, [['trumpet_held_ds4_01', -4], ['trumpet_held_as4_01', -3], ['trumpet_held_d5_01', -1, 1]], 590, 950), ...chord(lowBrass, [['trombone_held_ds4_01', -4], ['trombone_held_as2_01', -6], ['tuba_held_ds2_01', -5]], 590, 950)],
  ] },
  // A roll that grows for 1.5 s and lands on one crash.
  'drum-roll-crash': { designs: [
    [all({ gainDb: [-9, -8], highpassHz: 60, durationMs: 1505, fadeInMs: 1300, fadeOutMs: 12 }, [snare('snare_roll_05', 400), snare('snare_roll_05', 1500), snare('snare_roll_05', 2600)]), all({ atMs: 1500, gainDb: [-2, -1], highpassHz: 60, durationMs: 1700, fadeOutMs: 1000 }, [cymbal('clash_cymbals_loud_01', 1), cymbal('clash_cymbals_loud_02', 1)]), all({ atMs: 1500, gainDb: [-3, -2], highpassHz: 40, durationMs: 1200, fadeOutMs: 700 }, [cymbal('bass_drum_07', 1), cymbal('bass_drum_05', 1)]), all({ atMs: 1500, gainDb: [-5, -4], highpassHz: 90, durationMs: 300, fadeOutMs: 200 }, [snare('snare_hit_09', 1)])],
    [all({ gainDb: [-8, -7], highpassHz: 60, durationMs: 1505, fadeInMs: 900, fadeOutMs: 12 }, [roll('snare_roll_loud_01', 300), roll('snare_roll_steady_01', 300)]), all({ atMs: 1500, gainDb: [-1, 0], highpassHz: 60, durationMs: 1700, fadeOutMs: 1000 }, [crash('studio_crash_01', 4, { gainDb: [-4, -3] }), crash('stick_crash_01', 4)]), all({ atMs: 1500, gainDb: [-2, -1], highpassHz: 60, durationMs: 400, fadeOutMs: 250 }, [rimshot('snare_rimshot_01', 5), rimshot('snare_rimshot_02', 5)])],
    [all({ gainDb: [-8, -7], highpassHz: 60, durationMs: 1505, fadeInMs: 1100, fadeOutMs: 12 }, [roll('field_drum_roll_01', 300), roll('field_drum_roll_01', 900)]), all({ atMs: 1500, gainDb: [-1, 0], highpassHz: 60, durationMs: 1700, fadeOutMs: 900 }, [crash('clash_cymbals_hard_01', 4), crash('clash_cymbals_01', 4)]), all({ atMs: 1500, gainDb: [-3, -2], highpassHz: 40, durationMs: 1200, fadeOutMs: 700 }, [timpani('timpani_a_sharp_01', 5), timpani('kettle_drum_g_01', 5)])],
  ] },

  // ---- buttons, bells and bleeps
  // A mouse click, then the little bell at 0.17 s.
  'subscribe-bell': { designs: [
    // the bell on a hotel desk
    [mouseClick(-5), all({ atMs: 168, gainDb: [-1, 0], highpassHz: 200, durationMs: 1500, fadeOutMs: 900 }, [deskBell('service_bell_01', 1)])],
    // a small hand bell, shaken once: the clapper goes there and back
    [mouseClick(-7), note(smallBell, 'brass_handbell_03', 170, 0, 900), note(smallBell, 'brass_handbell_01', 264, -5, 1100)],
    // the bell on a bicycle, thumbed twice
    [mouseClick(-4), all({ atMs: 170, gainDb: [-1, 0], highpassHz: 300, durationMs: 1100, fadeOutMs: 500 }, [bikeBell('bike_bell_ding_ding_01', 0)])],
    // the bell of an egg timer
    [mouseClick(-5), all({ atMs: 168, gainDb: [-1, 0], pitch: 0, highpassHz: 200, durationMs: 1000, fadeOutMs: 600 }, [timer('egg_timer_bell_ding_01', 3)]), note(smallBell, 'finger_cymbals_01', 169, -9, 900)],
    // a brass handbell
    [mouseClick(-6), note(handbell, 'handbell_g1', 168, 0, 1300, { startMs: 5 })],
  ] },
  // The 1 kHz test tone over a word: on at once, off at once. Seeds differ in length and in the equipment that plays it.
  // Its overtones are what a loudspeaker adds when it is driven: the same tone at two and three times the pitch, far below it.
  'censor-beep': { designs: [
    [500, []], [330, [[12, -30], [19.02, -24]]], [800, [[12, -36]]], [420, [[19.02, -17], [12, -34]]], [620, [[12, -20], [19.02, -32]]], [1000, [[19.02, -30]]],
  ].map(([ms, overtones]) => [[0, 0], ...overtones].map(([pitch, gainDb]) => [tone('line_up_tone_01', 0, { pitch, gainDb, durationMs: ms, fadeInMs: 3, fadeOutMs: 3 })])) },

  // ---- pens, stickers and stamps
  // A circle around the thing to look at, drawn in one quick turn of about 0.6 s.
  'marker-circle': { designs: [
    // a felt tip on paper
    [all({ gainDb: [-1, 0], pitch: [0, 1], highpassHz: 150, durationMs: 560, fadeInMs: 8, fadeOutMs: 50 }, [marker('marker_circle_01', 30), marker('marker_circle_04', 30), marker('marker_circle_06', 10), marker('marker_circle_02', 32)]), all({ gainDb: [-14, -12], pitch: [-3, -2], highpassHz: 90, durationMs: 520, fadeInMs: 40, fadeOutMs: 150 }, [sheet('paper_on_desk_01', 60), sheet('paper_on_desk_04', 60)])],
    // a permanent marker that squeaks
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 150, durationMs: 520, fadeInMs: 4, fadeOutMs: 50 }, [marker('sharpie_circle_01', 20)]), all({ gainDb: [-9, -7], pitch: [-1, 1], highpassHz: 200, durationMs: 520, fadeInMs: 30, fadeOutMs: 80 }, [marker('marker_circle_03', 30), marker('marker_circle_05', 25)])],
    // on a whiteboard
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 140, durationMs: 580, fadeInMs: 25, fadeOutMs: 60 }, [whiteboard('whiteboard_marker_short_01', 40), whiteboard('whiteboard_marker_short_02', 30)]), all({ gainDb: [-9, -7], pitch: [0, 2], highpassHz: 90, durationMs: 120, fadeOutMs: 70 }, [whiteboard('whiteboard_marker_short_04', 4), whiteboard('whiteboard_marker_short_03', 4)])],
    // a broad highlighter
    [all({ gainDb: [-1, 0], pitch: [1, 2], highpassHz: 150, durationMs: 560, fadeInMs: 20, fadeOutMs: 70 }, [marker('highlighter_line_long_02', 60), marker('highlighter_line_long_02', 420)]), all({ gainDb: [-6, -5], pitch: [-3, -2], highpassHz: 150, durationMs: 560, fadeInMs: 30, fadeOutMs: 80 }, [marker('marker_circle_03', 30), marker('marker_circle_05', 25)])],
  ] },
  // A corner lifts, then the whole sticker comes off at 0.35 s.
  'sticker-peel': { designs: [
    // vinyl, off a smooth wall
    [all({ gainDb: [-10, -8], pitch: [0, 1], highpassHz: 200, durationMs: 200, fadeInMs: 5, fadeOutMs: 60 }, [sticker('film_peel_ticks_01', 34), sticker('film_peel_01', 48)]), all({ atMs: 54, gainDb: [-1, 0], highpassHz: 120, durationMs: 800, fadeInMs: 30, fadeOutMs: 120 }, [sticker('film_peel_fast_01', 0)])],
    // foil, off a book
    [all({ atMs: 126, gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 120, durationMs: 560, fadeInMs: 20, fadeOutMs: 100 }, [sticker('sticker_rip_foil_01', 0)]), all({ gainDb: [-12, -10], pitch: [1, 2], highpassHz: 300, durationMs: 230, fadeInMs: 5, fadeOutMs: 80 }, [sticker('film_peel_ticks_02', 22), sticker('film_peel_long_01', 120)]), all({ atMs: 60, gainDb: [-8, -7], pitch: [2, 3], highpassHz: 200, durationMs: 420, fadeInMs: 90, fadeOutMs: 100 }, [sticker('sticker_rip_fabric_01', 30)])],
    // paper, off cardboard
    [all({ gainDb: [-9, -7], pitch: [0, 1], highpassHz: 200, durationMs: 240, fadeInMs: 5, fadeOutMs: 90 }, [sticker('film_peel_ticks_02', 22), sticker('film_peel_ticks_01', 34)]), all({ atMs: 186, gainDb: [-1, 0], highpassHz: 120, durationMs: 360, fadeInMs: 15, fadeOutMs: 120 }, [sticker('sticker_rip_paper_01', 0)]), all({ atMs: 184, gainDb: [-6, -4], highpassHz: 200, durationMs: 330, fadeInMs: 20, fadeOutMs: 120 }, [sticker('sticker_rip_fingers_01', 0), sticker('sticker_rip_foil_01', 56)]), all({ atMs: 120, gainDb: [-11, -10], pitch: [-2, -1], highpassHz: 200, durationMs: 380, fadeInMs: 90, fadeOutMs: 100 }, [sticker('sticker_rip_fabric_01', 120)])],
    // cloth tape, off its roll
    [all({ gainDb: [-1, 0], pitch: [0, 1], highpassHz: 120, durationMs: 480, fadeInMs: 6, fadeOutMs: 60 }, [sticker('sticker_rip_fabric_01', 20)]), all({ atMs: 153, gainDb: [0, 1], pitch: [0, 1], highpassHz: 300, durationMs: 300, fadeInMs: 40, fadeOutMs: 100 }, [sticker('sticker_rip_palm_01', 0)])],
  ] },
  // Pressed down on the paper at 0.1 s, and lifted off again.
  'stamp-ink': { designs: [
    // a self-inking stamp on an office desk
    [[stamp('inking_stamp_02', 41, { atMs: 0 }), stamp('inking_stamp_03', 39, { atMs: 0 }), stamp('inking_stamp_05', 0, { atMs: 4 })].map(layer => ({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 70, durationMs: 470, fadeInMs: 3, fadeOutMs: 100, ...layer })), all({ atMs: 98, gainDb: [-7, -5], highpassHz: 60, durationMs: 160, fadeOutMs: 110 }, [officeStamp('traditional_stamp_01', 29), deskStamp('post_stamp_slam_01', 5)])],
    // a wooden stamp with a rubber face
    [[officeStamp('office_stamp_01', 0, { atMs: 21 }), officeStamp('office_stamp_02', 0, { atMs: 13 }), officeStamp('office_stamp_04', 0, { atMs: 10 }), officeStamp('office_stamp_05', 14, { atMs: 0 })].map(layer => ({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 70, durationMs: 460, fadeInMs: 3, fadeOutMs: 100, ...layer })), all({ atMs: 98, gainDb: [-7, -5], pitch: [1, 2], highpassHz: 70, durationMs: 150, fadeOutMs: 110 }, [officeStamp('traditional_stamp_01', 29)])],
    // the fist on a post office stamp
    [all({ atMs: 90, gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 60, durationMs: 400, fadeOutMs: 200 }, [deskStamp('post_stamp_slam_01', 1)]), [officeStamp('traditional_stamp_01', 27, { atMs: 92 }), officeStamp('office_stamp_03', 86, { atMs: 86 })].map(layer => ({ gainDb: [-7, -5], pitch: [0, 1], highpassHz: 150, durationMs: 420, fadeOutMs: 150, ...layer })), all({ gainDb: [-20, -18], pitch: [0, 1], highpassHz: 400, durationMs: 95, fadeInMs: 40, fadeOutMs: 10 }, [cane('cardboard_throw_01', 60)])],
    // a bigger self-inking stamp with a stiff spring
    [[deskStamp('self_inking_stamp_01', 41, { atMs: 0 })].map(layer => ({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 70, durationMs: 470, fadeInMs: 4, fadeOutMs: 120, ...layer })), all({ atMs: 98, gainDb: [-4, -3], pitch: [-2, 0], highpassHz: 60, durationMs: 150, fadeOutMs: 110 }, [stamp('inking_stamp_03', 137), stamp('inking_stamp_02', 139)])],
  ] },
  // A lens is turned and clicks into place at 0.45 s.
  'camera-lens-turn': { designs: [
    // onto the mount until it locks
    [[lens('lens_twist_10', 0, { atMs: 57 }), lens('lens_twist_08', 0, { atMs: 42 }), lens('lens_twist_04', 0, { atMs: 17 })].map(layer => ({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 120, durationMs: 520, fadeInMs: 10, fadeOutMs: 40, ...layer })), lockPin(452, -8)],
    // a stiffer ring, a click at every stop
    [all({ gainDb: [-8, -6], pitch: [0, 1], highpassHz: 150, durationMs: 470, fadeInMs: 20, fadeOutMs: 60 }, [oldCamera('rolleiflex_film_wind_02', 60)]), [lens('lens_seat_02', 0, { atMs: 418 }), lens('lens_seat_03', 0, { atMs: 410 }), lens('lens_seat_06', 0, { atMs: 430 })].map(layer => ({ gainDb: [-1, 0], highpassHz: 120, durationMs: 110, fadeInMs: 4, fadeOutMs: 50, ...layer }))],
    // a long lens: half a turn, a short rest, then the lock
    [[lens('lens_twist_11', 174, { atMs: 0 }), lens('lens_twist_05', 56, { atMs: 0 })].map(layer => ({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 120, durationMs: 520, fadeInMs: 15, fadeOutMs: 40, ...layer })), lockPin(456, -10)],
    // off the mount: the pin first, then the ring turns free and stops
    [all({ gainDb: [-7, -5], highpassHz: 120, durationMs: 120, fadeInMs: 2, fadeOutMs: 60 }, [lens('lens_seat_01', 18), lens('lens_seat_07', 20)]), [lens('lens_twist_02', 130, { atMs: 98 }), lens('lens_twist_09', 90, { atMs: 109 })].map(layer => ({ gainDb: [-1, 0], pitch: [1, 2], highpassHz: 120, durationMs: 450, fadeInMs: 15, fadeOutMs: 40, ...layer }))],
  ] },

  // ---- clocks and counters
  // The thumb on the crown of a stopwatch: down and up, one crisp click.
  'stopwatch-click': { designs: [
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 120, durationMs: 260, fadeOutMs: 90 }, [stopwatch('stopwatch_start_01', 92), stopwatch('stopwatch_reset_01', 147)]), all({ atMs: [96, 118], gainDb: [-14, -12], pitch: [1, 3], highpassHz: 200, durationMs: 70, fadeOutMs: 45 }, [stopwatch('stopwatch_release_01', 64)])],
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 120, durationMs: 300, fadeOutMs: 90 }, [stopwatch('pocket_stopwatch_01', 40), stopwatch('pocket_stopwatch_02', 48)]), all({ atMs: 0, gainDb: [-7, -5], pitch: [-1, 0], highpassHz: 100, durationMs: 60, fadeOutMs: 40 }, [stopwatch('stopwatch_reset_01', 147), stopwatch('stopwatch_release_01', 64)])],
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 120, durationMs: 290, fadeOutMs: 90 }, [stopwatch('steel_stopwatch_01', 37)]), all({ atMs: 0, gainDb: [-6, -4], pitch: [2, 3], highpassHz: 120, durationMs: 60, fadeOutMs: 40 }, [stopwatch('stopwatch_release_01', 64), stopwatch('stopwatch_start_01', 92)])],
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 120, durationMs: 240, fadeOutMs: 90 }, [stopwatch('stopwatch_stop_01', 204)]), all({ atMs: 1, gainDb: [-14, -12], pitch: [0, 1], highpassHz: 200, durationMs: 60, fadeOutMs: 40 }, [stopwatch('stopwatch_release_01', 64)])],
  ] },
  // A clock that hurries: a loop of 8 s.
  'clock-fast~': { loopMs: 8000, designs: [
    // a plastic egg timer, more than four a second
    clock(timer, 'egg_timer_ticking_01', 274, 454.76, 2, { pitch: 0.399, highpassHz: 180 }),
    // a tin alarm clock with a limp, four a second
    clock(ticking, 'alarm_clock_ticking_01', 186, 1193.21, 2, { pitch: 3.058, highpassHz: 350 }),
    // a clockwork timer with a heavier tick
    clock(timer, 'clockwork_timer_ticking_01', 19, 474.73, 2, { pitch: 0.932, highpassHz: 150 }),
  ] },
  // Points run up and stop on a bell, at 1.2 s.
  'score-tally': { designs: [
    // the flaps of a score board
    [[flap('flap_run_01', 338, { gainDb: [-3, -2] }), flap('flap_run_03', 620, { gainDb: [-3, -2] })].map(layer => ({ highpassHz: 120, durationMs: 1195, fadeInMs: 4, fadeOutMs: 25, ...layer })), all({ atMs: 1200, gainDb: [-1, 0], highpassHz: 200, durationMs: 1100, fadeOutMs: 700 }, [deskBell('reception_bell_01', 14)])],
    // a hand clicker as fast as a thumb can go
    [all({ gainDb: [-4, -3], highpassHz: 150, durationMs: 1180, fadeInMs: 2, fadeOutMs: 20 }, [clicker('clicker_run_01', 104), clicker('clicker_run_01', 367)]), note(smallBell, 'brass_handbell_01', 1200, 0, 1000)],
    // the keys of an adding machine, then the bell of the till
    [...tally(13, 1200, 0.3, i => pick(typeKeys, i).map(([id, startMs]) => typewriter(id, startMs)), [register('antique_register_bell_05', 134), register('antique_register_bell_04', 194)].map(layer => ({ ...layer, durationMs: 1000, fadeOutMs: 600 }))), all({ atMs: 1200, gainDb: [-9, -7], highpassHz: 150, durationMs: 120, fadeOutMs: 60 }, typeKeys.slice(0, 3).map(([id, startMs]) => typewriter(id, startMs)))],
    // bars of wood, the same note over and over, and one bright bar an octave higher
    [...tally(14, 1100, 0.15, () => [marimba('marimba_med_g5_01', 1), marimba('marimba_loud_g5_01', 1)], [marimba('marimba_loud_g5_01', 1)], { gainDb: [-7, -5], durationMs: 200, fadeOutMs: 120 }), exact(xylo, 'xylophone_g6_01', 1200, -1, 500, { pitch: -0.16 }), exact(glock, 'glockenspiel_medium_g6_01', 1200, 0, 1000, { pitch: -0.12 })],
  ] },
  // Coins counted into a pile one by one, faster and faster; the last one at 1.3 s.
  'coin-count': { designs: [
    tally(9, 1300, 0.35, i => pick(['01', '02', '03', '07', '08', '09', '10'], i * 2).map(n => clink(`coin_clink_${n}`, 2)), [clink('coin_clink_07', 2), clink('coin_clink_08', 2)], { durationMs: 260, fadeOutMs: 150, highpassHz: 200 }),
    // into a tin
    tally(7, 1300, 0.35, i => pick(tinCoins, i).map(([id, startMs]) => slot(id, startMs)), [slot('coins_into_metal_06', 39), slot('coins_into_metal_08', 44)], { durationMs: 180, fadeOutMs: 110 }),
    // light coins, quick fingers
    tally(12, 1300, 0.3, i => pick(['04', '05', '06', '13', '14'], i).map(n => clink(`coin_clink_${n}`, 2)), [clink('coin_clink_11', 2), clink('coin_clink_12', 2)], { durationMs: 200, fadeOutMs: 120, highpassHz: 150 }),
  ] },
  // Three in a row: the bell on top of the machine goes off and tokens pour into the tray.
  'slot-machine-win': { designs: [
    [all({ gainDb: [-1, 0], highpassHz: 80, durationMs: 3300, fadeInMs: 4, fadeOutMs: 200 }, [slot('token_payout_01', 700)]), all({ gainDb: [-4, -3], highpassHz: 300, durationMs: 2100, fadeOutMs: 500 }, [alarm('twin_bell_alarm_ring_01', 17)])],
    [all({ gainDb: [-1, 0], highpassHz: 80, durationMs: 2700, fadeInMs: 6, fadeOutMs: 250 }, [slot('token_payout_02', 1300)]), all({ gainDb: [-6, -5], highpassHz: 300, durationMs: 1900, fadeOutMs: 400 }, [alarm('brass_alarm_ring_01', 60)])],
    [all({ gainDb: [-1, 0], highpassHz: 80, durationMs: 2900, fadeInMs: 6, fadeOutMs: 300 }, [slot('token_payout_end_01', 60)]), all({ gainDb: [-5, -4], highpassHz: 80, durationMs: 2000, fadeInMs: 6, fadeOutMs: 600 }, [slot('coins_into_metal_01', 60), slot('coins_into_metal_02', 90)]), all({ gainDb: [-5, -4], highpassHz: 300, durationMs: 1800, fadeOutMs: 400 }, [alarm('old_alarm_ring_01', 24)])],
  ] },
  // A machine riffles through a stack of notes and runs out after about two seconds.
  'money-counter': { designs: [
    // a full stack that slows down at the end
    [all({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 90, durationMs: 1900, fadeInMs: 6, fadeOutMs: 250 }, [counter('banknote_counter_01', 1000)]), all({ gainDb: [-7, -6], pitch: [1, 2], highpassHz: 90, durationMs: 1500, fadeInMs: 20, fadeOutMs: 400 }, [counter('banknote_counter_02', 1100)])],
    // a small stack: the motor winds up, and out they are
    [all({ gainDb: [-1, 0], pitch: [2, 3], highpassHz: 90, durationMs: 700, fadeInMs: 6, fadeOutMs: 200 }, [counter('banknote_counter_02', 0)]), all({ atMs: 510, gainDb: [-1, 0], pitch: [2, 3], highpassHz: 90, durationMs: 950, fadeInMs: 200, fadeOutMs: 350 }, [counter('banknote_counter_02', 2750)])],
    // two short batches
    [all({ gainDb: [-1, 0], highpassHz: 90, durationMs: 620, fadeInMs: 6, fadeOutMs: 60 }, [counter('banknote_counter_03', 300), counter('banknote_counter_03', 900)]), all({ atMs: [800, 830], gainDb: [-1, 0], pitch: [0, 1], highpassHz: 90, durationMs: 1100, fadeInMs: 6, fadeOutMs: 200 }, [counter('banknote_counter_03', 1500)])],
  ] },

  // ---- comedy
  // Two tiny ticks, shut and open.
  'eye-blink': { designs: [
    // the tongue
    [all({ gainDb: [-3, -2], pitch: [4, 5], highpassHz: 250, durationMs: 45, fadeOutMs: 25 }, [mouth('tongue_pop_02', 8), mouth('tongue_pop_08', 8)]), all({ atMs: [70, 74], gainDb: [-1, 0], pitch: [7, 8], highpassHz: 250, durationMs: 60, fadeOutMs: 35 }, [mouth('tongue_pop_19', 8), mouth('tongue_pop_17', 9)])],
    // two bars of a xylophone, damped at once
    [note(xylo, 'xylophone_c7_01', 0, -3, 45, { pitch: -0.14, fadeOutMs: 35 }), note(xylo, 'xylophone_g7_01', 72, 0, 90, { pitch: -0.14, fadeOutMs: 60 })],
    // two small wood blocks
    [all({ gainDb: [-3, -2], pitch: [2, 3], highpassHz: 300, durationMs: 60, fadeOutMs: 35 }, [woodBlock('small_wood_block_01', 5), woodBlock('small_wood_block_02', 5)]), all({ atMs: [68, 74], gainDb: [-1, 0], pitch: [5, 6], highpassHz: 300, durationMs: 90, fadeOutMs: 60 }, [woodBlock('small_wood_block_03', 5), woodBlock('small_wood_block_05', 5)])],
    // the lips, dry
    [all({ gainDb: [-3, -2], pitch: [1, 2], highpassHz: 250, durationMs: 45, fadeOutMs: 25 }, [mouth('dry_mouth_pop_01', 7)]), all({ atMs: [70, 74], gainDb: [-1, 0], pitch: [4, 5], highpassHz: 250, durationMs: 60, fadeOutMs: 35 }, [mouth('simple_tongue_pop_01', 7), mouth('dry_mouth_pop_01', 7)])],
  ] },
  // Off like a shot: a quick rising zip, strongest around 0.25 s.
  'cartoon-zip': { designs: [
    [all({ gainDb: [-1, 0], pitch: [-1, 0], pitchTo: 6, highpassHz: 150, durationMs: 400, fadeInMs: 10, fadeOutMs: 100, pan: -0.2, panTo: 0.5 }, [zip('quick_zip_05', 0), zip('quick_zip_03', 0), zip('quick_zip_02', 0)]), all({ atMs: 150, gainDb: [-13, -11], pitch: [3, 5], highpassHz: 500, durationMs: 240, fadeInMs: 40, fadeOutMs: 150, pan: 0, panTo: 0.7 }, [cane('bamboo_swish_01', 60), cane('bamboo_swish_02', 60)])],
    // on a slide whistle, with the zip under it
    [all({ gainDb: [-1, 0], pitch: [5, 6], highpassHz: 200, durationMs: 420, fadeInMs: 3, fadeOutMs: 60 }, [whistle('slide_whistle_rise_02', 0), whistle('slide_whistle_rise_03', 5)]), all({ gainDb: [-8, -7], pitch: [0, 1], pitchTo: 6, highpassHz: 300, durationMs: 380, fadeInMs: 20, fadeOutMs: 80 }, [zip('quick_zip_07', 10), zip('quick_zip_06', 10)])],
    // a stretched rubber band under a thumbnail
    [all({ gainDb: [-1, 0], pitch: [1, 2], pitchTo: 7, highpassHz: 150, durationMs: 420, fadeInMs: 6, fadeOutMs: 100, pan: -0.2, panTo: 0.5 }, [zip('elastic_zip_11', 105), zip('elastic_zip_05', 135), zip('elastic_zip_08', 80)]), all({ gainDb: [-2, -1], pitch: [-3, -2], pitchTo: 3, highpassHz: 200, durationMs: 400, fadeInMs: 40, fadeOutMs: 100, pan: -0.2, panTo: 0.5 }, [zip('quick_zip_01', 0)]), all({ gainDb: [-6, -4], pitch: [6, 8], pitchTo: 14, highpassHz: 200, durationMs: 300, fadeOutMs: 200 }, [boing('ruler_twang_01', 10)])],
    // the zip of a jacket, all the way up
    [all({ gainDb: [-1, 0], pitch: [1, 2], pitchTo: 7, highpassHz: 150, durationMs: 400, fadeInMs: 30, fadeOutMs: 110, pan: -0.2, panTo: 0.5 }, [zip('zipper_close_01', 145)]), all({ atMs: 90, gainDb: [-6, -5], pitch: [-1, 1], pitchTo: 5, highpassHz: 250, durationMs: 300, fadeInMs: 6, fadeOutMs: 90 }, [rope('rope_on_rope_01', 45), rope('rope_on_rope_02', 30)]), all({ atMs: [385, 392], gainDb: [-5, -4], pitch: [0, 2], highpassHz: 200, durationMs: 110, fadeInMs: 1, fadeOutMs: 60 }, [lens('lens_seat_06', 14), lens('lens_seat_03', 34)])],
  ] },
  // Feet scramble on the spot for 0.85 s, then the runner is gone.
  'cartoon-run': { designs: [
    // bongos, two hands
    [...Array.from({ length: 15 }, (_, i) => all({ atMs: i ? [i * 58 - 4, i * 58 + 4] : 0, gainDb: [i * 0.4 - 9, i * 0.4 - 7], pitch: 0, highpassHz: 70, durationMs: 200, fadeOutMs: 120 }, pick(i % 2 ? ['01', '04', '06', '08', '10', '12', '02', '05'] : ['02', '05', '08', '10', '04', '06', '01'], i >> 1).map(n => bongo(`bongo_${i % 2 ? 'high' : 'low'}_${n}`, 0)))), dash(850)],
    // sneakers on floorboards
    [...Array.from({ length: 11 }, (_, i) => all({ atMs: i ? [i * 78 - 6, i * 78 + 6] : 0, gainDb: [i * 0.5 - 7, i * 0.5 - 5], pitch: [2, 3], highpassHz: 80, durationMs: 150, fadeOutMs: 80 }, pick(sneakers, i).map(([id, startMs]) => run(id, startMs)))), ...[0, 156, 312, 468, 624, 780].map((atMs, i) => meet(atMs + 5, 5, { gainDb: [i * 0.7 - 7, i * 0.7 - 5], pitch: [1, 2], highpassHz: 90, durationMs: 170, fadeOutMs: 110 }, pick(knees, i))), all({ atMs: [20, 40], gainDb: [-8, -6], pitch: [1, 3], highpassHz: 600, durationMs: 160, fadeOutMs: 60 }, [squeak('shoe_squeak_tile_floor_03', 8), squeak('shoe_squeak_tile_floor_04', 8)]), dash(860)],
    // the fingers of one hand on the skin of a hand drum
    [...Array.from({ length: 13 }, (_, i) => all({ atMs: i ? [i * 66 - 4, i * 66 + 4] : 0, gainDb: [i * 0.4 - 7, i * 0.4 - 5], pitch: [i * 0.2, i * 0.2 + 0.5], highpassHz: 90, durationMs: 170, fadeOutMs: 110 }, i % 2 ? [handDrum('quinto_slap_01', 0), handDrum('doumbek_tek_01', 0)] : [handDrum('quinto_01', 0), handDrum('djembe_02', 6)])), dash(855)],
    // wood blocks like little hooves
    [...Array.from({ length: 15 }, (_, i) => all({ atMs: i ? [i * 58 - 4, i * 58 + 4] : 0, gainDb: [i * 0.4 - 7, i * 0.4 - 5], pitch: i % 2 ? 0 : -3, highpassHz: 200, durationMs: 110, fadeOutMs: 70 }, pick(['01', '03', '05', '02', '06', '04'], i).map(n => woodBlock(`small_wood_block_${n}`, 5)))), dash(850)],
  ] },
  // Down goes the whistle, and a thud at 1.1 s.
  'cartoon-fall': { designs: [
    [all({ gainDb: [-6, -5], highpassHz: 200, durationMs: 1075, fadeInMs: 3, fadeOutMs: 40 }, [whistle('slide_whistle_drop_03', 0)]), ...thud(1100)],
    [all({ gainDb: [-6, -5], pitch: [-1, 0], highpassHz: 200, durationMs: 1060, fadeInMs: 3, fadeOutMs: 40 }, [whistle('slide_whistle_flutter_drop_01', 0)]), ...thud(1100), all({ atMs: 1104, gainDb: [-10, -8], highpassHz: 300, durationMs: 380, fadeOutMs: 200 }, [pots('lid_dropped_02', 24), pots('lid_dropped_01', 16)])],
    [all({ gainDb: [-8, -7], pitch: [-4, -3], highpassHz: 200, durationMs: 1070, fadeInMs: 3, fadeOutMs: 40 }, [slideWhistle('down_c1', 8)]), ...thud(1100)],
    [all({ gainDb: [-8, -7], pitch: [0, 1], highpassHz: 200, durationMs: 1080, fadeInMs: 8, fadeOutMs: 40 }, [whistle('slide_whistle_wobble_drop_02', 1040), whistle('slide_whistle_wobble_drop_01', 1140)]), ...thud(1100)],
  ] },
  // A shoe loses its grip, a short silence, and the body lands at 0.5 s.
  'slip-fall': { designs: [
    // wet tiles
    [all({ gainDb: [-6, -5], pitch: [-1, 1], highpassHz: 300, durationMs: 330, fadeOutMs: 120 }, [squeak('shoe_squeak_tile_floor_02', 8), squeak('shoe_squeak_tile_floor_05', 6), squeak('shoe_squeak_tile_floor_01', 8)]), flail(120), meet(500, 5, { gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 45, durationMs: 480, fadeOutMs: 160 }, [[body, 'body_falls_on_tile_06', 13], [body, 'body_falls_on_tile_05', 31], [body, 'body_falls_on_tile_09', 7]].map(([play, id, at]) => [play, id, at, { gainDb: [-9, -8] }])), ...thud(500)],
    // a sole that scrapes over concrete
    [all({ gainDb: [-7, -6], pitch: [0, 2], highpassHz: 200, durationMs: 380, fadeInMs: 4, fadeOutMs: 120 }, [scrape('shoe_scrape_concrete_01', 10), scrape('shoe_scrape_concrete_03', 10), scrape('shoe_scrape_concrete_06', 10)]), flail(140), meet(500, 5, { gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 45, durationMs: 620, fadeOutMs: 300 }, [[body, 'body_falls_on_floor_02', 23], [body, 'body_falls_on_floor_04', 30]]), boards(501, -1), meet(500, 4, { gainDb: [-4, -3], pitch: [-1, 1], highpassHz: 50, durationMs: 300, fadeOutMs: 200 }, [[floor, 'plank_jump_04', 11], [floor, 'plank_jump_01', 17]])],
    // a banana skin, and up go the legs
    [all({ gainDb: [-7, -6], pitch: [0, 2], highpassHz: 200, durationMs: 170, fadeOutMs: 60 }, [slime('squelch_toy_01', 40), splat('soft_splat_01', 10)]), all({ atMs: 90, gainDb: [-9, -8], pitch: [6, 7], highpassHz: 300, durationMs: 370, fadeInMs: 4, fadeOutMs: 50 }, [whistle('slide_whistle_rise_01', 5), whistle('slide_whistle_rise_03', 5)]), ...thud(500)],
    // with a tray of pots
    [all({ gainDb: [-7, -6], pitch: [-1, 1], highpassHz: 300, durationMs: 330, fadeOutMs: 120 }, [squeak('squeak_marble_03', 50), squeak('squeak_marble_08', 78), squeak('squeak_marble_12', 8)]), flail(120), ...thud(500), all({ atMs: 506, gainDb: [-4, -3], highpassHz: 90, durationMs: 700, fadeOutMs: 350 }, [pots('pot_lids_clatter_01', 24), pots('pot_lids_clatter_03', 6)])],
  ] },
  // Head over heels down a wooden staircase; the last landing at 2.6 s.
  'stairs-fall': { designs: [
    [all({ gainDb: [-3, -2], highpassHz: 50, durationMs: 2560, fadeOutMs: 160 }, [stairs('tumble_down_stairs_01', 24)]), ...thud(2600)],
    // every step another part of the body
    [...[0, 230, 400, 640, 800, 1010, 1270, 1430, 1660, 1860, 2130].map((atMs, i) => meet(atMs + 10, 8, { gainDb: [-7, -4], pitch: [-1, 1], highpassHz: 50, durationMs: 330, fadeOutMs: 200 }, i % 3 === 1 ? pick(elbows, i) : i % 3 ? pick(knees, i) : pick(hips, i / 3))), ...thud(2600)],
    [all({ gainDb: [-2, -1], highpassHz: 50, durationMs: 2500, fadeOutMs: 200 }, [stairs('tumble_down_stairs_02', 70)]), ...[270, 830, 1390, 1950].map((atMs, i) => meet(atMs, 4, { gainDb: [-9, -7], pitch: [0, 2], highpassHz: 120, durationMs: 260, fadeOutMs: 160 }, pick(elbows, i))), ...thud(2600)],
    // a wooden puppet
    [all({ gainDb: [-2, -1], pitch: [0, 1], highpassHz: 70, durationMs: 2480, fadeOutMs: 200 }, [prop('wooden_figure_falls_downstairs_01', 28)]), ...thud(2600)],
  ] },
  // A tomato, a pie or an egg meets a face.
  'splat-comic': { designs: [
    [meet(6, 6, { gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 70, durationMs: 620, fadeOutMs: 200 }, [[splat, 'mushy_splat_08', 57], [splat, 'mushy_splat_02', 32], [splat, 'mushy_splat_03', 29]]), meet(6, 4, { gainDb: [-5, -4], pitch: [0, 1], highpassHz: 300, durationMs: 420, fadeOutMs: 200 }, [[splat, 'wet_splat_01', 26]])],
    // it squirts between the fingers
    [meet(6, 6, { gainDb: [-1, 0], pitch: [0, 2], highpassHz: 70, durationMs: 560, fadeOutMs: 150 }, [[splat, 'mushy_splat_05', 30], [splat, 'mushy_splat_07', 29]]), meet(6, 3, { gainDb: [-7, -5], pitch: [-3, -1], highpassHz: 200, durationMs: 120, fadeOutMs: 80 }, [[slap, 'slapstick_soft_01', 11], [slap, 'slapstick_soft_02', 11]])],
    // thinner and wetter
    [meet(6, 6, { gainDb: [-1, 0], pitch: [-2, 0], highpassHz: 80, durationMs: 540, fadeOutMs: 250 }, [[splat, 'wet_splat_01', 26]]), all({ atMs: [60, 90], gainDb: [-10, -8], pitch: [-2, 0], highpassHz: 250, durationMs: 420, fadeInMs: 20, fadeOutMs: 200 }, [slime('wet_fabric_squish_06', 60), slime('wet_fabric_squish_02', 50), slime('stress_ball_squish_01', 230)]), meet(6, 4, { gainDb: [-4, -3], pitch: [-1, 1], highpassHz: 60, durationMs: 200, fadeOutMs: 140 }, [[splat, 'mushy_splat_01', 30], [splat, 'mushy_splat_09', 49]])],
    // a raw egg
    [meet(6, 4, { gainDb: [-3, -2], pitch: [-1, 1], highpassHz: 150, durationMs: 160, fadeOutMs: 100 }, [[egg, 'egg_crack_01', 10], [egg, 'eggshell_crack_02', 8]]), meet(8, 4, { gainDb: [-1, 0], pitch: [2, 3], highpassHz: 120, durationMs: 480, fadeOutMs: 200 }, [[splat, 'mushy_splat_06', 34], [splat, 'mushy_splat_07', 29]])],
  ] },
  // The lash swings back and cracks at 0.15 s.
  'whip-comic': { designs: [
    [swish(-14), meet(150, 6, { gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 90, durationMs: 380, fadeOutMs: 220 }, [[whip, 'whip_crack_01', 63], [whip, 'whip_crack_05', 59], [whip, 'whip_crack_10', 49], [whip, 'whip_crack_07', 55]])],
    // two slats of wood instead of leather
    [swish(-10), meet(150, 5, { gainDb: [-3, -2], pitch: [0, 2], highpassHz: 120, durationMs: 300, fadeOutMs: 180 }, [[slap, 'slapstick_01', 8], [slap, 'slapstick_02', 9], [slap, 'slapstick_03', 10]]), meet(150, 4, { gainDb: [-6, -5], pitch: [-2, 0], highpassHz: 90, durationMs: 220, fadeOutMs: 140 }, [[body, 'body_slap_01', 9]]), meet(152, 3, { gainDb: [-1, 0], pitch: [2, 4], highpassHz: 110, durationMs: 260, fadeOutMs: 160 }, [[rimshot, 'snare_rimshot_02', 11], [rimshot, 'snare_rimshot_01', 4]])],
    // a wet towel in a changing room
    [swish(-12), meet(150, 5, { gainDb: [-1, 0], pitch: [1, 2], highpassHz: 150, durationMs: 300, fadeOutMs: 180 }, [[whip, 'whip_swish_01', 128]]), meet(151, 5, { gainDb: [-4, -3], pitch: [-3, -2], highpassHz: 90, durationMs: 260, fadeOutMs: 180 }, [[whip, 'whip_crack_09', 51], [whip, 'whip_crack_11', 53]]), meet(151, 4, { gainDb: [-3, -2], pitch: [0, 1], highpassHz: 70, durationMs: 260, fadeOutMs: 160 }, [[body, 'wet_towel_thump_01', 28]])],
  ] },
  // A lump goes down a throat.
  'gulp-comic': { designs: [
    [all({ gainDb: [-1, 0], pitch: [-2, 0], highpassHz: 70, durationMs: 280, fadeInMs: 4, fadeOutMs: 60 }, [gulp('cartoony_gulp_01', 25)]), all({ atMs: [180, 190], gainDb: [-8, -6], pitch: [-4, -2], highpassHz: 90, durationMs: 130, fadeOutMs: 70 }, [mouth('tongue_pop_01', 9), mouth('tongue_pop_04', 8)])],
    // out of a bottle
    [all({ gainDb: [-1, 0], pitch: [-1, 1], highpassHz: 70, durationMs: 330, fadeInMs: 4, fadeOutMs: 90 }, [bottle('gulp_1', 76), bottle('gulp_2', 94)]), all({ atMs: [68, 74], gainDb: [-9, -7], pitch: [-3, -1], highpassHz: 90, durationMs: 90, fadeOutMs: 50 }, [mouth('lip_pop_low_01', 12), mouth('lip_pop_low_05', 12)])],
    // a dry throat with the tongue in it
    [all({ gainDb: [-1, 0], pitch: [-3, -1], highpassHz: 60, durationMs: 230, fadeInMs: 4, fadeOutMs: 50 }, [gulp('throat_gulp_02', 18), gulp('throat_gulp_01', 16)]), all({ atMs: [128, 136], gainDb: [-4, -3], pitch: [-7, -5], pitchTo: -9, highpassHz: 90, durationMs: 160, fadeOutMs: 90 }, [mouth('lip_pop_low_02', 6), mouth('lip_pop_low_04', 6)])],
    // one big swallow
    [all({ gainDb: [-1, 0], pitch: [-1, 0], highpassHz: 70, durationMs: 330, fadeInMs: 5, fadeOutMs: 90 }, [swallow('bottle_swallow_01', 158), swallow('flask_swallow_01', 166)]), all({ atMs: [60, 66], gainDb: [-7, -5], pitch: [-2, 0], highpassHz: 90, durationMs: 250, fadeInMs: 4, fadeOutMs: 80 }, [gulp('heavy_swallow_01', 225)])],
  ] },

  // ---- short phrases
  // Creeping up on someone: single steps, a third of a second apart, that climb and stop.
  'tiptoe': { designs: [
    // plucked violins, by half steps
    [violinPizz('b3', 0, -4), violinPizz('b3', 330, -4, 420, 1), violinPizz('d4', 660, -3), violinPizz('d4', 990, -3, 420, 1), violinPizz('fs4', 1320, -2, 420, -1), violinPizz('fs4', 1650, -1), violinPizz('b5', 2020, 0, 700)],
    // a bassoon on its toes
    line(bassoon, 'bassoon_short', [['a2', 0, -2, 210], ['c3', 330, -2, 210], ['ds3', 660, -1, 210], ['e3', 990, -1, 210], ['ds3', 1320, -2, 210], ['e3', 1650, -1, 210], ['a3', 2020, 0, 330]], { fadeOutMs: 70 }),
    // two bars of a marimba, back and forth, with a wooden clock beside it
    [note(marimba, 'marimba_med_b3_01', 0, -3, 420), note(marimba, 'marimba_med_f4_01', 330, -2, 420), note(marimba, 'marimba_med_b3_01', 660, -3, 420), note(marimba, 'marimba_med_f4_01', 990, -2, 420), note(marimba, 'marimba_med_g3_01', 1320, -3, 420), note(marimba, 'marimba_med_b3_01', 1650, -2, 420), note(marimba, 'marimba_med_c5_01', 2020, 0, 800),
      ...[0, 330, 660, 990, 1320, 1650].map((atMs, i) => all({ atMs: atMs ? [atMs - 3, atMs + 4] : 0, gainDb: [-16, -14], pitch: i % 2 ? 2 : 0, highpassHz: 300, durationMs: 80, fadeOutMs: 50 }, [woodBlock('small_wood_block_02', 5), woodBlock('small_wood_block_04', 5)]))],
    // a thumb piano, small feet
    [['cs4', -24], ['ds4', 6], ['fs4', -10], ['gs4', -32], ['b4', -12], ['cs5', -16], ['fs5', -42]].map(([name, cents], i) => note(kalimba, `kalimba_${name}_01`, [0, 330, 660, 990, 1320, 1650, 2020][i], i === 6 ? 0 : -3, i === 6 ? 900 : 480, { pitch: cents / 100 })),
  ] },
  // Up to no good: low plucked bass and a sly little line on top; stops dead.
  'sneaky-pizzicato': { designs: [
    // E minor, on the beat and off it
    [celloPizz('e2', 0, 0, 520), violinPizz('b3', 250, -4, 300), celloPizz('b2', 500, -1, 480), celloPizz('e4', 750, -3, 300), celloPizz('e2', 1000, 0, 520), violinPizz('fs4', 1125, -4, 260), celloPizz('g4', 1250, -2, 340), celloPizz('b2', 1500, -1, 480), violinPizz('fs4', 1625, -4, 260), violinPizz('d4', 1750, -3, 320, 1), celloPizz('e2', 2000, 0, 800), celloPizz('e4', 2003, -3, 700)],
    // C minor with a sour note on the way up
    [celloPizz('c2', 0, 0, 520), celloPizz('c4', 280, -3, 300), violinPizz('d4', 420, -4, 300, 1), celloPizz('g2', 560, -1, 480), violinPizz('fs4', 840, -2, 420), celloPizz('c2', 1120, 0, 520), violinPizz('fs4', 1260, -4, 240, -1), violinPizz('d4', 1400, -3, 300, 1), celloPizz('g2', 1680, -1, 420), celloPizz('c4', 1820, -3, 300), celloPizz('c2', 2240, 0, 800), violinPizz('c5', 2243, -5, 700)],
    // down the stairs by half steps, then two quick ones
    [celloPizz('e4', 0, -2, 380), celloPizz('e4', 300, -2, 380, -1), violinPizz('d4', 600, -2, 380), celloPizz('c4', 900, -2, 380, 1), celloPizz('c4', 1200, -2, 380), violinPizz('b3', 1500, -2, 420), ...[0, 600, 1200].map(atMs => celloPizz('e2', atMs + 3, -2, 460)), violinPizz('b3', 2050, -2, 200), celloPizz('e4', 2200, 0, 700), celloPizz('e2', 2203, 0, 800)],
    // D minor, swung, violins only over one low note
    [celloPizz('d3', 0, 0, 480), violinPizz('d4', 0, -4, 380), violinPizz('fs4', 330, -3, 260, -1), violinPizz('a4', 500, -2, 420), celloPizz('a3', 660, -2, 460), violinPizz('a4', 990, -4, 260, -1), violinPizz('a4', 1160, -2, 420), celloPizz('d3', 1320, 0, 480), violinPizz('fs4', 1650, -3, 300, -1), violinPizz('d6', 1990, -3, 500), celloPizz('d3', 1993, 0, 800)],
  ] },
  // The smallest violin in the world: a few slow notes down, the last one held; about 3 s.
  'sad-violin': { designs: [
    line(violin, 'solo_violin', [['e5', 0, -2, 800], ['c5', 720, -2, 800, -0.05], ['a4', 1440, 0, 1900, 0, { fadeOutMs: 900 }]], bowed),
    line(violin, 'solo_violin', [['a4', 0, -2, 760], ['g4', 680, -2, 760], ['e4', 1360, 0, 1900, 0, { fadeOutMs: 900 }]], bowed),
    // lower, on the thick strings
    line(violin, 'solo_violin', [['e4', 0, -2, 860], ['c4', 780, -2, 860, -0.23], ['a3', 1560, 0, 1900, 0, { fadeOutMs: 900 }]], bowed),
    // it sighs twice
    line(violin, 'solo_violin', [['a5', 0, -3, 520], ['g5', 440, -3, 900, 0, { fadeOutMs: 350 }], ['e5', 1300, -1, 520], ['c5', 1740, 0, 1800, -0.05, { fadeOutMs: 900 }]], bowed),
  ] },
  // A few slow notes in a minor key, the last chord left to ring; about 3.5 s.
  'sad-piano': { designs: [
    // A minor, falling
    [note(piano, 'piano_soft_d5_01', 0, -3, 900, { pitch: -2, highpassHz: 40 }), note(piano, 'piano_soft_a3_01', 6, -7, 1500, { highpassHz: 40 }), note(piano, 'piano_soft_b4_01', 520, -4, 800, { highpassHz: 40 }), ...ring(1040, [['g4', -2, 2], ['e4', -6], ['c4', -7], ['g2', -5, 2]], 2500)],
    // D minor to a low D
    [note(piano, 'piano_soft_a5_01', 0, -4, 900, { pitch: 0, highpassHz: 40 }), note(piano, 'piano_soft_f5_01', 480, -3, 900, { pitch: -0.12, highpassHz: 40 }), note(piano, 'piano_soft_f3_01', 6, -8, 1300, { highpassHz: 40 }), note(piano, 'piano_soft_d5_01', 960, -3, 800, { highpassHz: 40 }), ...ring(1440, [['a4', -2], ['f3', -5], ['a3', -7], ['c3', -4, 2]].map(([name, ...more]) => name === 'a4' ? ['b4', more[0], -2] : [name, ...more]), 2400)],
    // F major seventh to E minor, two slow chords
    [...ring(0, [['e4', -2], ['c4', -5], ['a3', -7], ['f3', -5]], 1400), ...ring(1150, [['g4', -1], ['e4', -5], ['b4', -6], ['c3', -5, -1.0], ['f3', -8, -1]], 2500)],
    // C minor: one voice alone in the low middle
    [note(piano, 'piano_soft_g4_01', 0, -3, 720, { highpassHz: 40 }), note(piano, 'piano_soft_f3_01', 560, -4, 720, { pitch: 0, highpassHz: 40 }), note(piano, 'piano_soft_e4_01', 1120, -3, 720, { pitch: -1, highpassHz: 40 }), ...ring(1680, [['c4', 0], ['g2', -5], ['c2', -4]], 2300)],
  ] },
  // Wah, wah, wah, waaah: three notes down and one that sags, about 2.4 s.
  'fail-horn': { designs: [
    // a trombone
    line(lowBrass, 'trombone_held', [['ds4', 0, -2, 330, -1], ['cs4', 400, -2, 330], ['c4', 800, -2, 330], ['c4', 1200, 0, 1250, -1, { pitchTo: -2.6, fadeOutMs: 300 }]]),
    // a trumpet with a mute in it
    line(trumpet, 'trumpet_muted', [['d5', 0, -2, 330], ['as4', 400, -2, 330], ['g4', 800, -2, 330], ['d4', 1200, 0, 1250, 0, { pitchTo: -1.6, fadeOutMs: 300 }]]),
    // a tuba that is just as disappointed
    line(lowBrass, 'tuba_held', [['f3', 0, -2, 340], ['d3', 400, -2, 340], ['as2', 800, -2, 340], ['f2', 1200, 0, 1300, 0, { pitchTo: -1.5, fadeOutMs: 300 }]]),
    // a bassoon
    line(bassoon, 'bassoon_held', [['g4', 0, -2, 330], ['e4', 400, -2, 330], ['c4', 800, -2, 330], ['g3', 1200, 0, 1250, 0, { pitchTo: -1.6, fadeOutMs: 300 }]]),
  ] },
};
