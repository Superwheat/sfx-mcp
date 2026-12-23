// Toys, arcade, party and comedy instruments. Times in ms point just before the contact named in the comment.
// The comedy sounds are made for video cuts too: they hit at once, make one gesture and end in silence.
const from = pack => (id, startMs, options) => ({ source: `cc0/${pack}/${id}.flac`, startMs, ...options });
// The same settings for every take of one slot. A take's own settings win.
const all = (settings, pool) => pool.map(layer => ({ ...settings, ...layer }));

const vibraslap = from('fun-vibraslap'), spring = from('fun-spring'), squeak = from('fun-squeaky-toy'), horn = from('fun-horn'), duck = from('fun-rubber-duck'), cube = from('fun-cube');
const clack = from('fun-castanets'), saw = from('fun-saw'), blaster = from('fun-dart-blaster');
const bell = from('fun-cowbell'), guiro = from('fun-guiro');
const flexa = from('fun-flexatone');
const kazoo = from('fun-kazoo');
const arcade = from('fun-arcade'), pinball = from('fun-pinball');
const vuvu = from('fun-vuvuzela'), slap = from('fun-slapstick'), ratchet = from('fun-ratchet');
const balloon = from('fun-balloon'), call = from('fun-duck-call'), jaw = from('fun-jaw-harp');
const brick = from('fun-bricks'), bongo = from('fun-bongo');
const harp = from('fun-harmonica');
const maraca = from('fun-maracas'), coco = from('fun-coconuts'), confetti = from('fun-confetti');
const shoe = from('fun-squeaky-shoes'), marimba = from('fun-marimba');
const pan = from('fun-pan-flute');
const tap = from('fun-tap-dance');
const bird = from('fun-bird-whistle');
const didge = from('fun-didgeridoo');
const spark = from('fun-sparkler');
const hockey = from('fun-air-hockey'), foos = from('fun-foosball'), cap = from('fun-cap-gun');
const slinky = from('fun-slinky');
const blocks = from('fun-blocks'), gum = from('fun-gumball');
const whoop = from('fun-whoopee-cushion');
const boing = from('edits-boing'), block = from('wood-blocks');

// The palm hitting the wooden ball: a dry knock that gives a rattle its front.
const knock = options => all({ gainDb: [-11, -8], pitch: [-1, 2], highpassHz: 500, durationMs: 70, fadeOutMs: 45, ...options },
  [block('hollow_block_knock_01', 7), block('hollow_block_knock_02', 7), block('hollow_block_knock_03', 7)]);

export default {
  // The ball is struck, then the teeth rattle in the box and die away.
  vibraslap: { designs: [
    // A big one with a loose, clattering rattle.
    [[vibraslap('loose_vibraslap_01', 8, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 1500, fadeOutMs: 300 })], knock()],
    // A bright studio one that rattles for a long time.
    [[vibraslap('vibraslap_01', 5, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 2500, fadeOutMs: 400 })], knock()],
    // A small dry one: over in a second.
    [[vibraslap('short_vibraslap_02', 5, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 1050, fadeOutMs: 150 }), vibraslap('short_vibraslap_01', 5, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 950, fadeOutMs: 150 })], knock()],
    // Metal teeth: a sharper, ringing buzz.
    [[vibraslap('metallic_vibraslap_01', 47, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 1700, fadeOutMs: 500 })], knock({ gainDb: [-3, -1] })],
    // A slow, even rattle in a studio.
    [[vibraslap('studio_vibraslap_01', 37, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 3000, fadeOutMs: 600 })], knock({ gainDb: [0, 1] })],
    // A dark wooden one, more box than teeth.
    [[vibraslap('dark_vibraslap_01', 142, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 1500, fadeOutMs: 500 })], knock()],
  ] },

  // The stopper is flicked and the spring wobbles to rest.
  'door-stopper-spring': { designs: [
    // A tight spring: a fast, bright brrrr.
    [[spring('door_spring_twang_01', 52, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 1700, fadeOutMs: 300 }), spring('door_spring_twang_02', 52, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 1800, fadeOutMs: 300 })]],
    // A long one on a wooden skirting board.
    [[boing('door_stopper_spring_01', 5, { pitch: [-0.7, 0.7], highpassHz: 220, durationMs: 1900, fadeOutMs: 400 }), boing('door_stopper_spring_02', 5, { pitch: [-0.7, 0.7], highpassHz: 220, durationMs: 1900, fadeOutMs: 400 })]],
    // Pulled far back and let go: slow, wide wobbles.
    [[spring('door_spring_twang_04', 46, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 1450, fadeOutMs: 250 }), spring('door_spring_twang_03', 48, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 1700, fadeOutMs: 300 })]],
    // Flicked gently: it starts small and buzzes against the wall.
    [[spring('door_spring_twang_05', 49, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 1900, fadeOutMs: 300 })]],
  ] },

  // The bulb is squeezed once: the reed honks going out and often again coming back.
  'clown-horn': { designs: [
    // The classic: honk-honk.
    [[horn('clown_horn_01', 5, { pitch: [-0.7, 0.7], highpassHz: 120, durationMs: 700, fadeOutMs: 200 })]],
    // A short toot, then a long one.
    [[horn('bicycle_horn_toot_02', 5, { pitch: [-0.7, 0.7], highpassHz: 120, durationMs: 620, fadeOutMs: 250 }), horn('bicycle_horn_toot_01', 5, { pitch: [-0.7, 0.7], highpassHz: 120, durationMs: 620, fadeOutMs: 250 }), horn('bicycle_horn_toot_03', 5, { pitch: [-0.7, 0.7], highpassHz: 120, durationMs: 560, fadeOutMs: 250 })]],
    // A small plastic horn: one low, rude honk.
    [[horn('toy_horn_01', 5, { pitch: [-0.7, 0.7], highpassHz: 120, lowpassHz: 15000, durationMs: 380, fadeOutMs: 150 })]],
    // Squeezed twice, fast.
    [[horn('clown_horn_02', 5, { pitch: [-0.7, 0.7], highpassHz: 120, durationMs: 800, fadeOutMs: 200 })]],
    // A flat, nasal street seller's horn.
    [[horn('street_bike_horn_02', 5, { pitch: [-0.7, 0.7], highpassHz: 120, durationMs: 545, fadeOutMs: 40 })]],
    // The small plastic one again, in and out.
    [[horn('toy_horn_03', 5, { pitch: [-0.7, 0.7], highpassHz: 120, lowpassHz: 18000, durationMs: 600, fadeOutMs: 200 })]],
  ] },

  // One squeeze: a squeak as the air goes out, a lower one as the toy fills again.
  'squeaky-toy': { designs: [
    // A dog's rubber toy, loud and close.
    [[squeak('squeeze_toy_squeak_02', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 610, fadeOutMs: 40 }), squeak('squeeze_toy_squeak_01', 24, { pitch: [-1, 1], highpassHz: 200, durationMs: 580, fadeOutMs: 40 })]],
    // A soft vinyl toy: eek-ook.
    [[squeak('squeak_toy_02', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 415, fadeOutMs: 30 }), squeak('squeak_toy_01', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 455, fadeOutMs: 30 })]],
    // A big, low, wheezy one.
    [[squeak('big_squeak_toy_02', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 450, fadeOutMs: 50 })]],
    // A tiny one: two quick squeaks.
    [[squeak('tiny_toy_squeak_01', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 310, fadeOutMs: 40 })]],
    // An old, tired squeaker.
    [[squeak('low_dog_toy_squeak_01', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 285, fadeOutMs: 40 }), squeak('low_dog_toy_squeak_02', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 270, fadeOutMs: 40 })]],
    // A plush toy's squeaker, pressed once.
    [[squeak('long_dog_toy_squeak_01', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 360, fadeOutMs: 60 }), squeak('long_dog_toy_squeak_02', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 370, fadeOutMs: 60 })]],
    // One long, whistling squeeze.
    [[squeak('dog_toy_squeak_02', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 410, fadeOutMs: 40 })]],
  ] },

  // A bath duck squeezed once and let go.
  'rubber-duck': { designs: [
    [[duck('bath_duck_squeak_02', 5, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 700, fadeOutMs: 100 }), duck('bath_duck_squeak_01', 5, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 480, fadeOutMs: 100 })]],
    // A big, soft duck with a low voice.
    [[duck('low_rubber_duck_squeak_01', 5, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 620, fadeOutMs: 60 }), duck('low_rubber_duck_squeak_02', 5, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 380, fadeOutMs: 60 })]],
    // One that wheezes before it squeaks.
    [[duck('rubber_duck_squeak_01', 14, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 490, fadeOutMs: 100 }), duck('rubber_duck_squeak_02', 14, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 410, fadeOutMs: 100 })]],
    // A tiny, high one.
    [[duck('high_rubber_duck_squeak_02', 5, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 490, fadeOutMs: 100 }), duck('high_rubber_duck_squeak_01', 5, { pitch: [-0.8, 0.8], highpassHz: 200, durationMs: 290, fadeOutMs: 100 })]],
  ] },

  // One face turned and stopped.
  'rubiks-cube': { designs: [
    // A small, loose cube: a quick rattling turn.
    [[cube('small_cube_turn_04', 0, { pitch: [-1, 1], highpassHz: 220, durationMs: 290, fadeOutMs: 30 }), cube('small_cube_turn_03', 0, { pitch: [-1, 1], highpassHz: 220, durationMs: 195, fadeOutMs: 30 })]],
    // A big cube: a dry slide and a knock as it lines up.
    [[cube('big_cube_turn_04', 30, { pitch: [-1, 1], highpassHz: 220, durationMs: 145, fadeOutMs: 40 }), cube('big_cube_turn_03', 5, { pitch: [-1, 1], highpassHz: 220, durationMs: 140, fadeOutMs: 40 })]],
    // The small one turned slowly over its clicks.
    [[cube('small_cube_turn_02', 3, { pitch: [-1, 1], highpassHz: 220, durationMs: 260, fadeOutMs: 40 }), cube('small_cube_turn_05', 8, { pitch: [-1, 1], highpassHz: 220, durationMs: 230, fadeOutMs: 40 })]],
    // One snap.
    [[cube('small_cube_turn_01', 0, { pitch: [-1, 1], highpassHz: 220, durationMs: 185, fadeOutMs: 40 }), cube('small_cube_turn_06', 0, { pitch: [-1, 1], highpassHz: 220, durationMs: 150, fadeOutMs: 40 })]],
  ] },

  // A dry wooden flourish: ta-ka-tak.
  castanets: { designs: [
    // Three even clacks.
    [[clack('castanet_figure_01', 5, { pitch: [-0.7, 0.7], highpassHz: 300, durationMs: 640, fadeOutMs: 200 }), clack('castanet_figure_02', 5, { pitch: [-0.7, 0.7], highpassHz: 300, durationMs: 610, fadeOutMs: 200 }), clack('castanet_figure_03', 5, { pitch: [-0.7, 0.7], highpassHz: 300, durationMs: 640, fadeOutMs: 200 })]],
    // A fast roll between the fingers.
    [[clack('castanet_roll_01', 5, { pitch: [-0.7, 0.7], highpassHz: 300, durationMs: 800, fadeOutMs: 300 })]],
    // A small dark pair: two quick ones and a last, louder clack.
    [
      all({ pitch: [-0.4, 0.4], highpassHz: 200, gainDb: [-3, -2], durationMs: 150, fadeOutMs: 60 }, [clack('castanet_clack_01', 5), clack('castanet_clack_02', 5)]),
      all({ atMs: [98, 106], pitch: [-0.4, 0.4], highpassHz: 200, gainDb: [-5, -3], durationMs: 150, fadeOutMs: 60 }, [clack('castanet_clack_03', 5), clack('castanet_clack_04', 5)]),
      all({ atMs: [200, 212], pitch: [-0.4, 0.4], highpassHz: 200, durationMs: 235, fadeOutMs: 80 }, [clack('castanet_clack_06', 5), clack('castanet_clack_02', 5), clack('castanet_clack_04', 5)]),
    ],
    // A bright, loud pair in a long roll that stops on one clack.
    [
      [clack('castanet_long_roll_01', 5, { pitch: [-0.3, 0.3], highpassHz: 300, gainDb: -1, durationMs: 592, fadeOutMs: 12 })],
      all({ atMs: [584, 590], pitch: [-0.3, 0.3], highpassHz: 300, durationMs: 290, fadeOutMs: 100 }, [clack('castanet_bright_clack_01', 5), clack('castanet_bright_clack_02', 5), clack('castanet_bright_clack_03', 5)]),
    ],
  ] },

  // A ruler held on the edge of a table and flicked: it buzzes against the wood and stops.
  'ruler-twang': { designs: [
    // A plastic one, long and rattling.
    [[spring('plastic_ruler_twang_01', 82, { pitch: [-1, 1], highpassHz: 90, fadeInMs: 7, durationMs: 1350, fadeOutMs: 250 })]],
    // A springy one with a low note.
    [[spring('ruler_twang_02', 40, { pitch: [-1, 1], highpassHz: 90, durationMs: 1100, fadeOutMs: 250 })]],
    // A stiff, short one.
    [[spring('plastic_ruler_twang_02', 60, { pitch: [-1, 1], highpassHz: 90, durationMs: 560, fadeOutMs: 150 }), spring('plastic_ruler_twang_03', 53, { pitch: [-1, 1], highpassHz: 90, durationMs: 600, fadeOutMs: 200 })]],
    // A heavy one on a hollow table: a deep brrrm.
    [[spring('plate_flick_01', 36, { pitch: [-1, 1], highpassHz: 90, durationMs: 950, fadeOutMs: 400 })]],
  ] },

  // A saw blade bent and let go: wob-wob-wob.
  'saw-wobble': { designs: [
    [[saw('saw_wobble_03', 8, { pitch: [-1, 1], highpassHz: 120, durationMs: 1700, fadeOutMs: 700 })]],
    [[saw('saw_wobble_01', 8, { pitch: [-1, 1], highpassHz: 320, durationMs: 1500, fadeOutMs: 600 })]],
    [[saw('saw_wobble_05', 6, { pitch: [-1, 1], highpassHz: 120, durationMs: 1700, fadeOutMs: 700 })], [saw('saw_wop_02', 8, { gainDb: [4, 5], pitch: [0, 1], highpassHz: 300, durationMs: 50, fadeOutMs: 40 })]],
    [[saw('saw_wop_01', 8, { pitch: [-1, 1], highpassHz: 120, durationMs: 700, fadeOutMs: 450 }), saw('saw_wop_02', 5, { pitch: [-1, 1], highpassHz: 120, durationMs: 700, fadeOutMs: 450 })]],
  ] },

  // Hit once with a stick: clonk.
  cowbell: { designs: [
    // A bright latin cowbell, hit on the mouth.
    [[bell('cowbell_01', 7, { pitch: [-0.7, 0.7], highpassHz: 200, fadeInMs: 2.5, durationMs: 420, fadeOutMs: 200 }), bell('cowbell_03', 5, { pitch: [-0.7, 0.7], highpassHz: 200, fadeInMs: 2.5, durationMs: 400, fadeOutMs: 200 })]],
    // A small, dry one.
    [[bell('dry_cowbell_01', 0, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 280, fadeOutMs: 120 })]],
    // A bell off a real cow, ringing on.
    [[bell('ringing_cowbell_01', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 1300, fadeOutMs: 600 })], [bell('cowbell_01', 5, { gainDb: [2, 3], pitch: [0, 1], highpassHz: 1500, durationMs: 40, fadeOutMs: 30 })]],
    // A thin, tuned one.
    [[bell('tuned_cowbell_01', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 360, fadeOutMs: 180 })]],
  ] },

  // A stick drawn once along the notches.
  guiro: { designs: [
    // A dry gourd close to the ear, one stroke.
    [[guiro('studio_guiro_01', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 640, fadeOutMs: 60 }), guiro('studio_guiro_02', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 640, fadeOutMs: 60 })]],
    // One long stroke and two short ones: rrrrp, chk, chk.
    [[guiro('long_guiro_scrape_01', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 800, fadeOutMs: 80 })]],
    // Short, bright and quick.
    [[guiro('guiro_scrape_05', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 460, fadeOutMs: 80 }), guiro('guiro_scrape_01', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 500, fadeOutMs: 80 })]],
    // A wooden one, played down and up.
    [[guiro('wooden_guiro_01', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 700, fadeOutMs: 60 }), guiro('wooden_guiro_02', 5, { pitch: [-0.7, 0.7], highpassHz: 200, durationMs: 740, fadeOutMs: 60 })]],
  ] },

  // The slide of a plastic dart blaster pulled back until it catches.
  'dart-blaster-cock': { designs: [
    // A pump: back, forward, clack.
    [[blaster('blaster_slide_shotgun_01', 70, { pitch: [-0.8, 0.8], highpassHz: 100, durationMs: 640, fadeOutMs: 100 }), blaster('blaster_slide_shotgun_02', 66, { pitch: [-0.8, 0.8], highpassHz: 100, durationMs: 740, fadeOutMs: 100 })]],
    // A small plastic hinge snaps shut.
    [[blaster('toy_shotgun_cock_01', 104, { pitch: [-0.8, 0.8], highpassHz: 100, durationMs: 300, fadeOutMs: 80 })]],
    // A pistol slide racked.
    [[blaster('blaster_slide_pistol_01', 176, { pitch: [-0.8, 0.8], highpassHz: 100, durationMs: 650, fadeOutMs: 100 })]],
    // The hammer of a revolver thumbed back.
    [[blaster('blaster_slide_revolver_01', 28, { pitch: [-0.8, 0.8], highpassHz: 100, durationMs: 530, fadeOutMs: 80 })]],
    // A double barrel clicked open.
    [[blaster('toy_shotgun_uncock_01', 26, { pitch: [-0.8, 0.8], highpassHz: 100, durationMs: 420, fadeOutMs: 100 })]],
  ] },

  // A bent steel tongue struck or shaken, so its note slides and warbles.
  flexatone: { designs: [
    // Shaken once, quickly up.
    [[flexa('flexatone_shake_01', 5, { pitch: [-1, 1], highpassHz: 300, durationMs: 1500, fadeOutMs: 250 })]],
    // Struck once; the note bends as it rings.
    [[flexa('flexatone_note_02', 5, { pitch: [-1, 1], highpassHz: 300, fadeInMs: 5, durationMs: 1700, fadeOutMs: 900 }), flexa('flexatone_note_01', 5, { pitch: [-1, 1], highpassHz: 300, fadeInMs: 5, durationMs: 1700, fadeOutMs: 900 })]],
    // A long trill, up and back down.
    [[flexa('flexatone_shake_02', 200, { pitch: [-1, 1], highpassHz: 300, durationMs: 2300, fadeOutMs: 900 })]],
    // A nervous, uneven one.
    [[flexa('flexatone_shake_03', 150, { pitch: [-1, 1], highpassHz: 300, durationMs: 2000, fadeOutMs: 700 })]],
  ] },

  // A silly toot on a kazoo.
  kazoo: { designs: [
    // One buzzing note.
    [[kazoo('kazoo_note_02', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 560, fadeOutMs: 60 }), kazoo('kazoo_note_01', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 680, fadeOutMs: 60 })]],
    // Two quick ones: doot-doot.
    [[kazoo('kazoo_two_notes_01', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 440, fadeOutMs: 60 }), kazoo('kazoo_two_notes_03', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 500, fadeOutMs: 60 })]],
    // A long, wavering hum on a tin one.
    [[kazoo('tin_kazoo_hum_01', 0, { pitch: [1, 3], highpassHz: 300, fadeInMs: 6, durationMs: 1000, fadeOutMs: 140 })]],
    // A short note and a long one: da-daaa.
    [[kazoo('kazoo_two_notes_02', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 660, fadeOutMs: 60 })]],
  ] },

  // A foam dart popped out by a spring and a puff of air.
  'dart-blaster-shot': { designs: [
    // A hammer revolver: snap, and the dart is gone.
    [[blaster('blaster_shot_revolver_02', 6, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 330, fadeOutMs: 120 }), blaster('blaster_shot_revolver_01', 14, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 340, fadeOutMs: 120 })]],
    // A small pistol with a hard click.
    [[blaster('blaster_shot_clean_01', 16, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 195, fadeOutMs: 80 }), blaster('blaster_shot_clean_04', 16, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 185, fadeOutMs: 80 })]],
    // A pump shotgun: a deep, springy thwop.
    [[blaster('blaster_shot_shotgun_01', 9, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 380, fadeOutMs: 150 }), blaster('blaster_shot_shotgun_02', 6, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 390, fadeOutMs: 150 }), blaster('blaster_shot_shotgun_03', 6, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 380, fadeOutMs: 150 })]],
    // A slide pistol whose plunger rattles after the shot.
    [[blaster('blaster_shot_pistol_01', 31, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 340, fadeOutMs: 120 })]],
    // A big one with a low thump.
    [[blaster('blaster_shot_clean_05', 15, { pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 330, fadeOutMs: 140 })]],
  ] },

  // A button on an arcade cabinet, pressed and let go.
  'arcade-buttons': { designs: [
    // A loud fighting game cabinet: click-clack.
    [[arcade('arcade_button_01', 6, { pitch: [-0.8, 0.8], highpassHz: 150, lowpassHz: 13000, durationMs: 200, fadeOutMs: 70 }), arcade('arcade_button_03', 6, { pitch: [-0.8, 0.8], highpassHz: 150, lowpassHz: 13000, durationMs: 200, fadeOutMs: 70 })]],
    // An old one with a deep wooden box behind it.
    [[arcade('old_arcade_button_01', 6, { pitch: [-0.8, 0.8], highpassHz: 150, lowpassHz: 13000, durationMs: 170, fadeOutMs: 60 }), arcade('old_arcade_button_04', 5, { pitch: [-0.8, 0.8], highpassHz: 150, lowpassHz: 13000, durationMs: 165, fadeOutMs: 60 })]],
    // Tapped fast, three or four times.
    [[arcade('arcade_button_05', 5, { pitch: [-0.8, 0.8], highpassHz: 150, lowpassHz: 13000, durationMs: 380, fadeOutMs: 60 })]],
    // Hit hard with the palm.
    [[arcade('arcade_button_02', 6, { pitch: [-0.8, 0.8], highpassHz: 150, lowpassHz: 13000, durationMs: 200, fadeOutMs: 80 }), arcade('arcade_button_04', 38, { pitch: [-0.8, 0.8], highpassHz: 150, lowpassHz: 13000, durationMs: 150, fadeOutMs: 60 })]],
  ] },

  // The ball hits a pop bumper and is kicked away.
  'pinball-bumper': { designs: [
    // A 1970s table: a heavy coil thump under the wood.
    [[pinball('pinball_bumper_01', 14, { pitch: [-0.8, 0.8], highpassHz: 60, durationMs: 400, fadeOutMs: 160 }), pinball('pinball_bumper_02', 17, { pitch: [-0.8, 0.8], highpassHz: 60, durationMs: 270, fadeOutMs: 100 })]],
    // A loud, clattering one.
    [[pinball('pinball_bumper_loud_02', 5, { pitch: [-0.8, 0.8], highpassHz: 60, durationMs: 125, fadeOutMs: 40 }), pinball('pinball_bumper_loud_01', 7, { pitch: [-0.8, 0.8], highpassHz: 60, durationMs: 215, fadeOutMs: 60 })]],
    // Two in a row: the ball bounces from one to the next.
    [[pinball('pinball_bumper_06', 22, { pitch: [-0.5, 0.5], highpassHz: 60, gainDb: [-3, -1], durationMs: 190, fadeOutMs: 60 })], [pinball('pinball_bumper_04', 34, { atMs: [150, 180], pitch: [-0.5, 0.5], highpassHz: 60, durationMs: 180, fadeOutMs: 80 }), pinball('pinball_bumper_02', 17, { atMs: [150, 180], pitch: [-0.5, 0.5], highpassHz: 60, durationMs: 270, fadeOutMs: 100 })]],
  ] },

  // A plastic stadium horn blown hard.
  vuvuzela: { designs: [
    // One long, buzzing blow.
    [[vuvu('vuvuzela_01', 5, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 980, fadeOutMs: 60 })]],
    // Two short ones, out in the open: baa-baaa.
    [[vuvu('loud_vuvuzela_01', 5, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 370, fadeOutMs: 80 })], [vuvu('loud_vuvuzela_02', 0, { atMs: 375, pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 530, fadeOutMs: 120 })]],
    // A deep, rough one.
    [[vuvu('loud_vuvuzela_05', 5, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 440, fadeOutMs: 90 }), vuvu('loud_vuvuzela_06', 3, { pitch: [-0.7, 0.7], highpassHz: 90, durationMs: 440, fadeOutMs: 90 })]],
  ] },

  // Two hinged boards clapped together: one hard, dry crack.
  'slide-clap': { designs: [
    [[slap('slapstick_01', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 420, fadeOutMs: 200 })]],
    // A smaller, closer one.
    [[slap('slapstick_02', 1, { pitch: [-1, 1], highpassHz: 150, durationMs: 280, fadeOutMs: 120 })]],
    // Loose boards: the hinge ticks just before they meet.
    [[slap('slapstick_03', 13, { pitch: [-1, 1], highpassHz: 150, durationMs: 90, fadeOutMs: 50 })], [slap('slapstick_01', 7, { atMs: 6, gainDb: [-6, -5], pitch: [-2, -1], highpassHz: 150, durationMs: 300, fadeOutMs: 180 })]],
  ] },

  // A wooden football rattle: the tongue clacks over a turning cog.
  'noise-ratchet': { designs: [
    // Started slowly, then faster.
    [[ratchet('noise_ratchet_speeding_up_01', 370, { pitch: [-1, 1], highpassHz: 200, durationMs: 1900, fadeOutMs: 60 })], [ratchet('matraca_04', 5, { gainDb: [2, 3], pitch: [-1, 0], highpassHz: 200, durationMs: 70, fadeOutMs: 40 })]],
    // Two fans swing big dry ones, every cog a hard clack.
    [
      [ratchet('matraca_01', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 1700, fadeOutMs: 80 })],
      [ratchet('matraca_02', 25, { atMs: [20, 60], gainDb: [-1, 1], pitch: [-3, -2], highpassHz: 200, durationMs: 1540, fadeOutMs: 80 })],
      [ratchet('matraca_03', 5, { atMs: [80, 120], gainDb: [-3, -1], pitch: [1, 2.5], highpassHz: 200, durationMs: 940, fadeOutMs: 60 })],
    ],
    // Whirled round at full speed.
    [[ratchet('noise_ratchet_whirl_01', 75, { pitch: [-1, 1], highpassHz: 200, durationMs: 1300, fadeOutMs: 60 })], [ratchet('matraca_04', 5, { gainDb: [2, 3], pitch: [0, 1], highpassHz: 200, durationMs: 330, fadeOutMs: 60 })]],
  ] },

  // A blown-up balloon let go: it zips round the room, flapping and sputtering.
  'balloon-release': { designs: [
    // It shoots off and slowly runs out of air.
    [[balloon('balloon_release_01', 42, { pitch: [-1, 0], pitchTo: [2, 3], highpassHz: 90, durationMs: 2400, fadeOutMs: 900 })]],
    // It whistles through its neck as it flies past.
    [[balloon('balloon_squeal_01', 60, { pitch: [1, 2], pitchTo: [-2, -1], pan: -0.4, panTo: 0.4, highpassHz: 300, durationMs: 1150, fadeOutMs: 300 })], [balloon('balloon_release_02', 3, { gainDb: [-7, -5], pitch: [0, 1], pan: -0.4, panTo: 0.4, highpassHz: 90, durationMs: 1300, fadeOutMs: 250 })]],
    // A deep, blubbering one.
    [[balloon('balloon_release_03', 88, { pitch: [0, 1.5], highpassHz: 200, durationMs: 1330, fadeOutMs: 120 })]],
    // A tiny one: one quick zip and it is empty.
    [[balloon('balloon_release_04', 14, { pitch: [1, 2], pitchTo: [4, 5], highpassHz: 90, durationMs: 520, fadeOutMs: 220 })]],
  ] },

  // Air let out of a balloon through its neck.
  'balloon-deflate': { designs: [
    // The neck pulled tight: a sliding squeal.
    [[balloon('balloon_squeal_01', 10, { pitch: [-1, 1], highpassHz: 200, durationMs: 1430, fadeOutMs: 100 })]],
    // A rush of air.
    [[balloon('balloon_hiss_01', 105, { pitch: [-1, 1], highpassHz: 120, durationMs: 1500, fadeOutMs: 180 })]],
    // A thin whine under the hiss.
    [[balloon('balloon_squeal_03', 42, { pitch: [-1, 1], highpassHz: 150, durationMs: 1900, fadeOutMs: 500 })]],
    // One quick puff.
    [[balloon('balloon_hiss_02', 108, { pitch: [-1, 1], highpassHz: 120, durationMs: 800, fadeOutMs: 200 })]],
  ] },

  // A finger drawn over a tight balloon.
  'balloon-squeak': { designs: [
    // It sticks and slips, faster and faster.
    [[balloon('balloon_rub_02', 20, { pitch: [-1, 1], highpassHz: 150, durationMs: 560, fadeOutMs: 60 }), balloon('balloon_rub_01', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 400, fadeOutMs: 60 })]],
    // A wet hand: a loud, groaning squeak.
    [[balloon('balloon_rub_loud_01', 5, { pitch: [-1, 1], highpassHz: 150, durationMs: 770, fadeOutMs: 60 })]],
    // Slowly, one stick after another.
    [[balloon('balloon_rub_03', 6, { pitch: [-1, 1], highpassHz: 150, durationMs: 440, fadeOutMs: 60 }), balloon('balloon_rub_05', 60, { pitch: [-1, 1], highpassHz: 150, durationMs: 640, fadeOutMs: 60 })]],
    // Twisted into a balloon animal: it creaks and groans in jerks.
    [[balloon('balloon_twist_01', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 1450, fadeOutMs: 100 }), balloon('balloon_twist_02', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 1420, fadeOutMs: 150 })]],
  ] },

  // A hunter's duck call blown like a joke: a rude, reedy quack.
  'duck-call': { designs: [
    [[call('duck_call_quack_01', 43, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 440, fadeOutMs: 160 }), call('duck_call_quack_02', 52, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 440, fadeOutMs: 160 }), call('duck_call_quack_03', 50, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 440, fadeOutMs: 160 })]],
    // Blown six times in a row, like a laugh.
    [[call('silly_duck_call_01', 8, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 1330, fadeOutMs: 80 })]],
    // Twice: quack, quack.
    [[call('duck_call_double_01', 44, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 720, fadeOutMs: 160 }), call('duck_call_double_02', 66, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 630, fadeOutMs: 60 })]],
    // A short, buzzing one.
    [[call('low_duck_call_01', 20, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 290, fadeOutMs: 40 })]],
    // It slides up and chokes.
    [[call('silly_duck_call_02', 5, { pitch: [-0.8, 0.8], highpassHz: 150, durationMs: 770, fadeOutMs: 60 })]],
  ] },

  // A jaw harp plucked once in front of the mouth.
  'jaw-harp': { designs: [
    // The mouth opens: boinnng-wah.
    [[jaw('jaw_harp_open_01', 6, { pitch: [-1, 1], highpassHz: 90, durationMs: 1200, fadeOutMs: 400 })]],
    // A bright, buzzing one.
    [[jaw('jaw_harp_buzz_02', 27, { pitch: [-1, 1], highpassHz: 90, durationMs: 580, fadeOutMs: 200 }), jaw('jaw_harp_buzz_01', 6, { pitch: [-1, 1], highpassHz: 90, durationMs: 395, fadeOutMs: 120 })]],
    // The mouth closes: weeow.
    [[jaw('jaw_harp_short_01', 3, { pitch: [-1, 1], highpassHz: 90, durationMs: 620, fadeOutMs: 200 })]],
    // Short and dropping.
    [[boing('jaw_harp_down_01', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 440, fadeOutMs: 80 })]],
    // Plucked twice while the mouth works: wah-wah.
    [[jaw('jaw_harp_wah_wah_01', 2, { pitch: [-1, 1], highpassHz: 90, durationMs: 1500, fadeOutMs: 400 })]],
  ] },

  // One toy brick pressed onto another until it snaps.
  'brick-toy-click': { designs: [
    // One clean click.
    [[brick('brick_click_01', 1, { pitch: [-1.5, 1.5], highpassHz: 250, durationMs: 85, fadeOutMs: 35 })]],
    // The studs scrape in, then it seats.
    [[brick('brick_press_01', 56, { pitch: [-1.5, 1.5], highpassHz: 250, durationMs: 150, fadeOutMs: 60 })]],
    // A small, thin piece.
    [[brick('brick_click_02', 5, { pitch: [-1.5, 1.5], highpassHz: 250, durationMs: 66, fadeOutMs: 30 })], [brick('brick_click_01', 1, { gainDb: [-9, -7], pitch: [2, 3], highpassHz: 400, durationMs: 60, fadeOutMs: 30 })]],
  ] },

  // Toy bricks tipped out of their box.
  'brick-toy-pour': { designs: [
    // The whole box at once, then the last few tumble.
    [[brick('brick_dump_02', 40, { pitch: [-1, 1], highpassHz: 150, durationMs: 1500, fadeOutMs: 450 })], [brick('brick_fall_02', 5, { atMs: [1330, 1450], gainDb: [-6, -4], pitch: [-1, 1], highpassHz: 200, durationMs: 560, fadeOutMs: 100 }), brick('brick_fall_03', 5, { atMs: [1330, 1450], gainDb: [-6, -4], pitch: [-1, 1], highpassHz: 200, durationMs: 360, fadeOutMs: 100 })]],
    // Only a handful, dropped brick by brick.
    [
      [brick('brick_fall_03', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 330, fadeOutMs: 100 }), brick('brick_fall_01', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 300, fadeOutMs: 100 })],
      [brick('brick_fall_02', 5, { atMs: [150, 210], gainDb: [-2, 0], pitch: [-1, 1], highpassHz: 200, durationMs: 560, fadeOutMs: 120 })],
      [brick('brick_fall_04', 5, { atMs: [660, 760], gainDb: [-5, -3], pitch: [-1, 1], highpassHz: 200, durationMs: 260, fadeOutMs: 80 }), brick('brick_fall_01', 5, { atMs: [660, 760], gainDb: [-5, -3], pitch: [1, 2], highpassHz: 200, durationMs: 300, fadeOutMs: 100 })],
    ],
    // A few fall first, then the rest come pouring after.
    [[brick('brick_fall_04', 5, { gainDb: [0, 2], pitch: [-1, 1], highpassHz: 200, durationMs: 270, fadeOutMs: 80 }), brick('brick_fall_03', 5, { gainDb: [0, 2], pitch: [-1, 1], highpassHz: 200, durationMs: 360, fadeOutMs: 80 })], [brick('brick_pour_01', 0, { atMs: [40, 80], gainDb: [-2, 0], pitch: [-1, 1], highpassHz: 150, fadeInMs: 260, durationMs: 1500, fadeOutMs: 600 })]],
  ] },

  // One hit on a bongo with the fingers.
  'bongo-hit': { designs: [
    // An open slap on the small drum.
    [[bongo('bongo_slap_01', 6, { pitch: [-1, 1], highpassHz: 90, durationMs: 400, fadeOutMs: 200 }), bongo('bongo_slap_02', 6, { pitch: [-1, 1], highpassHz: 90, durationMs: 310, fadeOutMs: 150 })]],
    // The big drum, low and round.
    [[bongo('bongo_low_01', 0, { pitch: [-1, 1], highpassHz: 90, durationMs: 330, fadeOutMs: 270 })]],
    // The small one, tight and dry.
    [[bongo('bongo_high_01', 0, { pitch: [-1, 1], highpassHz: 90, durationMs: 350, fadeOutMs: 180 })]],
    // An open tone that rings on.
    [[bongo('bongo_open_01', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 480, fadeOutMs: 220 }), bongo('bongo_open_02', 6, { pitch: [-1, 1], highpassHz: 90, durationMs: 330, fadeOutMs: 150 })]],
  ] },

  // One chord blown on a harmonica.
  'harmonica-chord': { designs: [
    // All the reeds at once, full and bright.
    [[harp('harmonica_chord_01', 5, { pitch: [-1, 1], highpassHz: 120, durationMs: 1700, fadeOutMs: 250 })]],
    // A bluesy one: it leans in and swells before it stops.
    [[harp('blues_harp_01', 5, { pitch: [-1, 1], highpassHz: 120, durationMs: 1180, fadeOutMs: 120 })]],
    // The hand opens and shuts over it: wah-wah-wah.
    [[harp('blues_harp_02', 5, { pitch: [-1, 1], highpassHz: 120, durationMs: 1420, fadeOutMs: 200 })]],
    // Two reeds held, plain and steady.
    [[harp('harmonica_note_01', 40, { pitch: [-1, 1], highpassHz: 120, durationMs: 1700, fadeOutMs: 200 }), harp('harmonica_note_02', 60, { pitch: [-1, 1], highpassHz: 120, durationMs: 600, fadeOutMs: 80 })]],
  ] },

  // A flipper button is pressed: the coil snaps the flipper up, then it falls back.
  'pinball-flipper': { designs: [
    // A heavy old table: a deep clunk up, a lighter one down.
    [[pinball('pinball_flipper_02', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 520, fadeOutMs: 150 }), pinball('pinball_flipper_03', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 500, fadeOutMs: 150 }), pinball('pinball_flipper_06', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 520, fadeOutMs: 150 })]],
    // Another table, brighter, with a quick tap.
    [[pinball('pinball_flip_01', 8, { pitch: [-1, 1], highpassHz: 60, durationMs: 340, fadeOutMs: 100 }), pinball('pinball_flip_02', 24, { pitch: [-1, 1], highpassHz: 60, durationMs: 320, fadeOutMs: 100 })]],
    // The button is hammered: up, down, up, down.
    [[pinball('pinball_flipper_07', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 1330, fadeOutMs: 200 })]],
    // Held up for a moment before it drops.
    [[pinball('pinball_flipper_05', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 750, fadeOutMs: 200 }), pinball('pinball_flip_06', 8, { pitch: [-1, 1], highpassHz: 60, durationMs: 660, fadeOutMs: 120 })]],
  ] },

  // A pair of maracas shaken once: the seeds are thrown and land together.
  maracas: { designs: [
    // Cha-cha: two quick shakes.
    [[maraca('bamboo_maraca_02', 14, { pitch: [-1, 1], highpassHz: 200, durationMs: 760, fadeOutMs: 200 })]],
    // Small, bright ones: one tight snap.
    [[maraca('mini_maracas_01', 8, { pitch: [-1, 1], highpassHz: 200, durationMs: 215, fadeOutMs: 60 })]],
    // The seeds roll round first, then snap.
    [[maraca('maraca_shake_01', 95, { pitch: [-1, 1], highpassHz: 200, durationMs: 460, fadeOutMs: 120 })]],
    // Shaken fast, like a drum roll.
    [[maraca('bamboo_maraca_04', 6, { pitch: [-1, 1], highpassHz: 200, durationMs: 700, fadeOutMs: 90 })]],
    // One hard throw.
    [[maraca('maraca_hit_01', 8, { pitch: [-1, 1], highpassHz: 200, durationMs: 260, fadeOutMs: 100 })]],
  ] },

  // Two halves of a coconut knocked together to play a horse.
  'clip-clop': { designs: [
    // A trot: clip, clop, clip, clop, clip.
    [[coco('coconut_trot_01', 1, { pitch: [-1, 1], highpassHz: 120, durationMs: 1000, fadeOutMs: 60 }), coco('coconut_trot_02', 1, { pitch: [-1, 1], highpassHz: 120, durationMs: 1080, fadeOutMs: 60 })]],
    // A gallop on another pair in a small room: da-da-dum, da-da-dum.
    [
      [coco('coconut_canter_01', 1, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 440, fadeOutMs: 120 }), coco('coconut_canter_02', 5, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 490, fadeOutMs: 120 })],
      [coco('coconut_canter_03', 5, { atMs: 530, pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 510, fadeOutMs: 160 }), coco('coconut_canter_04', 5, { atMs: 530, pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 520, fadeOutMs: 160 })],
    ],
    // Close and dry, three strides at a gallop.
    [
      [coco('coconut_gallop_03', 5, { pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 470, fadeOutMs: 60 })],
      [coco('coconut_gallop_02', 5, { atMs: 560, pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 500, fadeOutMs: 60 }), coco('coconut_gallop_01', 5, { atMs: 560, pitch: [-0.5, 0.5], highpassHz: 120, durationMs: 560, fadeOutMs: 60 })],
    ],
  ] },

  // A confetti cannon goes off: a sharp pop, then the paper flutters down.
  'confetti-cannon': { designs: [
    // A hand-held popper, close and dry.
    [[confetti('party_popper_01', 5, { pitch: [-1, 1], highpassHz: 60, fadeInMs: 3, durationMs: 520, fadeOutMs: 200 })], [confetti('paper_confetti_02', 60, { atMs: 60, gainDb: [-13, -11], pitch: [0, 1], highpassHz: 1200, fadeInMs: 60, durationMs: 1500, fadeOutMs: 1200 })]],
    // A loud one in a hall.
    [[confetti('party_popper_01', 5, { gainDb: [3, 4], pitch: [1, 2], highpassHz: 90, durationMs: 90, fadeOutMs: 60 })], [confetti('party_popper_bang_01', 8, { gainDb: [-7, -6], pitch: [-1, 1], highpassHz: 60, durationMs: 520, fadeOutMs: 200 })], [confetti('paper_confetti_01', 100, { atMs: 150, gainDb: [-20, -18], pitch: [0, 1], highpassHz: 1200, fadeInMs: 120, durationMs: 1800, fadeOutMs: 1500 })]],
    // Compressed air: a fat, short bang and a cloud of paper.
    [[confetti('confetti_cannon_01', 3, { pitch: [-2, -0.5], highpassHz: 60, durationMs: 345, fadeOutMs: 160 })], [confetti('paper_confetti_03', 100, { atMs: 40, gainDb: [-16, -14], pitch: [0, 1], highpassHz: 1200, fadeInMs: 100, durationMs: 1700, fadeOutMs: 1450 })]],
  ] },

  // One step in a shoe that squeaks.
  'squeaky-shoes': { designs: [
    // The heel lands and the sole creaks as the foot rolls over.
    [[shoe('squeaky_shoe_10', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 330, fadeOutMs: 120 }), shoe('squeaky_shoe_09', 183, { pitch: [-1, 1], highpassHz: 90, durationMs: 330, fadeOutMs: 120 })]],
    // A wet boot on tiles: a loud, squelching squeal.
    [[shoe('wet_boot_squeak_04', 28, { pitch: [-1, 1], highpassHz: 90, durationMs: 420, fadeOutMs: 180 }), shoe('wet_boot_squeak_05', 52, { pitch: [-1, 1], highpassHz: 90, durationMs: 400, fadeOutMs: 180 }), shoe('wet_boot_squeak_07', 6, { pitch: [-1, 1], highpassHz: 90, durationMs: 460, fadeOutMs: 180 })]],
    // Only the squeak: a quick chirp that slows down.
    [[shoe('squeaky_shoe_04', 62, { fadeInMs: 4, pitch: [0, 2], highpassHz: 300, durationMs: 200, fadeOutMs: 70 }), shoe('squeaky_shoe_06', 104, { pitch: [0, 2], highpassHz: 300, durationMs: 210, fadeOutMs: 70 }), shoe('squeaky_shoe_03', 92, { pitch: [0, 2], highpassHz: 300, durationMs: 200, fadeOutMs: 70 })]],
    // Two wet squeaks as the foot twists.
    [[shoe('wet_boot_squeak_02', 38, { pitch: [-1, 1], highpassHz: 90, durationMs: 560, fadeOutMs: 180 }), shoe('wet_boot_squeak_03', 30, { pitch: [-1, 1], highpassHz: 90, durationMs: 540, fadeOutMs: 180 })]],
  ] },

  // One marimba bar struck with a soft mallet.
  'marimba-note': { designs: [
    // A small marimba, warm and woody.
    [[marimba('marimba_01', 0, { pitch: [-2, 2], highpassHz: 60, durationMs: 800, fadeOutMs: 400 })]],
    // Bamboo tubes: hollow, with a rattle in the tone.
    [[marimba('bamboo_marimba_01', 0, { pitch: [-2, 2], highpassHz: 60, durationMs: 650, fadeOutMs: 250 })]],
    // A West African one, low, with a hard tap.
    [[marimba('ghanaian_marimba_01', 0, { fadeInMs: 6, pitch: [-2, 2], highpassHz: 60, durationMs: 1300, fadeOutMs: 500 })]],
  ] },

  // One breath across a pan flute.
  'pan-flute': { designs: [
    // One soft, airy note.
    [[pan('pan_flute_note_03', 30, { pitch: [-1, 1], highpassHz: 150, durationMs: 740, fadeOutMs: 80 }), pan('pan_flute_note_02', 40, { pitch: [-1, 1], highpassHz: 150, durationMs: 640, fadeOutMs: 80 }), pan('pan_flute_note_04', 14, { pitch: [-1, 1], highpassHz: 150, durationMs: 590, fadeOutMs: 80 })]],
    // The lips slide down across all the pipes.
    [[pan('pan_pipe_run_down_01', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 960, fadeOutMs: 200 })]],
    // A long, low note with a slow shake in the breath.
    [[pan('low_pan_pipe_01', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 2000, fadeOutMs: 500 })]],
    // A short toot.
    [[pan('pan_flute_note_05', 14, { pitch: [-1, 1], highpassHz: 150, durationMs: 250, fadeOutMs: 50 }), pan('pan_flute_note_06', 14, { pitch: [-1, 1], highpassHz: 150, durationMs: 290, fadeOutMs: 50 })]],
  ] },

  // A few bars of tap dancing on a wooden floor.
  'tap-dance': { designs: [
    // Hard shoes on a hollow stage.
    [[tap('hard_shoe_dance_01', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 2450, fadeOutMs: 250 }), tap('hard_shoe_dance_02', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 1700, fadeOutMs: 200 })]],
    // Fast and brilliant, in a bright studio.
    [[tap('tap_dancer_03', 55, { pitch: [-1, 1], highpassHz: 60, durationMs: 2350, fadeOutMs: 300 })]],
    // Heel, toe, heel, toe: slow and clear.
    [[tap('hard_shoe_dance_03', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 2550, fadeOutMs: 250 })]],
    // A steady, dry shuffle in metal taps.
    [[tap('tap_dance_01', 3, { pitch: [-1, 1], highpassHz: 90, lowpassHz: 11000, durationMs: 2330, fadeOutMs: 120 }), tap('tap_dance_01', 852, { pitch: [-1, 1], highpassHz: 90, lowpassHz: 11000, durationMs: 1480, fadeOutMs: 120 })]],
  ] },

  // A toy bird whistle half full of water: it warbles like a canary.
  'bird-whistle': { designs: [
    // Two quick chirps.
    [[bird('warbling_bird_whistle_01', 14, { pitch: [-1, 1], highpassHz: 300, durationMs: 780, fadeOutMs: 100 }), bird('warbling_bird_whistle_02', 14, { pitch: [-1, 1], highpassHz: 300, durationMs: 600, fadeOutMs: 80 })]],
    // Blown hard: one long, wobbling call.
    [[bird('bird_water_whistle_01', 5, { pitch: [-1, 1], highpassHz: 300, durationMs: 980, fadeOutMs: 150 }), bird('bird_water_whistle_02', 5, { pitch: [-1, 1], highpassHz: 300, durationMs: 1130, fadeOutMs: 120 })]],
    // A whole run of trills.
    [[bird('warbling_bird_whistle_03', 14, { pitch: [-1, 1], highpassHz: 300, durationMs: 1320, fadeOutMs: 100 }), bird('warbling_bird_whistle_04', 14, { pitch: [-1, 1], highpassHz: 300, durationMs: 790, fadeOutMs: 80 })]],
    // Up and down, over and over, further away.
    [[bird('bird_water_whistle_04', 5, { pitch: [-1, 1], highpassHz: 300, durationMs: 1950, fadeOutMs: 150 }), bird('bird_water_whistle_03', 5, { pitch: [-1, 1], highpassHz: 300, durationMs: 2050, fadeOutMs: 200 })]],
  ] },

  // A didgeridoo droning on one breath after another.
  didgeridoo: { loopMs: 10000, designs: [
    // Deep and buzzing, the mouth opening and closing slowly.
    [[didge('didgeridoo_01', 4500, { pitch: [-0.5, 0.5], highpassHz: 40, durationMs: 11200 })]],
    // A darker one with a quick, chewing rhythm.
    [[didge('didgeridoo_drone_01', 100, { pitch: [-0.3, 0.3], highpassHz: 40, durationMs: 11500 })]],
    // Plain and steady, from further down the pipe.
    [[didge('didgeridoo_01', 100, { pitch: [-2.5, -1.8], highpassHz: 40, durationMs: 11300 })]],
  ] },

  // A hand-held sparkler burning: a fierce fizz full of tiny cracks.
  sparkler: { loopMs: 11000, designs: [
    // Close by, spitting and popping.
    [[spark('crackling_sparkler_01', [100, 2200], { pitch: [-1, 1], highpassHz: 90, durationMs: 12400 })]],
    // A big one, burning hot and even.
    [[spark('sparkler_burning_01', [500, 15500], { pitch: [-1, 1], highpassHz: 90, durationMs: 12500 })]],
    // Another brand: brighter and thinner.
    [[spark('long_sparkler_01', [100, 1700], { pitch: [-1, 1], highpassHz: 90, durationMs: 12500 })]],
  ] },

  // A plastic puck smacked across an air hockey table.
  'air-hockey': { designs: [
    // One clean smack with the striker.
    [[hockey('air_hockey_smack_10', 5, { fadeInMs: 4, pitch: [-1, 1], highpassHz: 90, durationMs: 400, fadeOutMs: 200 }), hockey('air_hockey_smack_03', 47, { pitch: [-1, 1], highpassHz: 90, durationMs: 340, fadeOutMs: 160 }), hockey('air_hockey_smack_05', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 310, fadeOutMs: 150 })]],
    // Off the striker and straight into both cushions.
    [[hockey('air_hockey_smack_01', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 500, fadeOutMs: 150 }), hockey('air_hockey_smack_02', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 350, fadeOutMs: 150 }), hockey('air_hockey_smack_08', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 460, fadeOutMs: 150 })]],
    // A heavy arcade table: a harder, ringing clack.
    [[hockey('arcade_air_hockey_02', 5, { pitch: [-1, 1], highpassHz: 120, lowpassHz: 17000, durationMs: 340, fadeOutMs: 260 }), hockey('arcade_air_hockey_04', 5, { pitch: [-1, 1], highpassHz: 120, lowpassHz: 17000, durationMs: 330, fadeOutMs: 240 })]],
    // Off the cushion and into the goal: it drops with a clunk.
    [[hockey('air_hockey_smack_04', 5, { fadeInMs: 3, pitch: [-1, 1], highpassHz: 90, durationMs: 560, fadeOutMs: 150 }), hockey('air_hockey_smack_11', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 600, fadeOutMs: 200 })]],
  ] },

  // A shot on a table football table.
  foosball: { designs: [
    // A slap shot: the ball slams into the back of the goal and drops.
    [[foos('foosball_slap_shot_01', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 880, fadeOutMs: 200 }), foos('foosball_slap_shot_03', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 540, fadeOutMs: 200 })]],
    // A quick kick on a noisy bar table.
    [[foos('foosball_play_02', 6, { pitch: [-1, 1], highpassHz: 60, durationMs: 340, fadeOutMs: 220 }), foos('foosball_play_03', 14, { pitch: [-1, 1], highpassHz: 60, durationMs: 400, fadeOutMs: 250 })]],
  ] },

  // A toy cap gun fires one cap.
  'cap-gun': { designs: [
    // The hammer snaps down on the cap.
    [[cap('cap_gun_snap_01', 54, { pitch: [-1, 1], highpassHz: 150, durationMs: 260, fadeOutMs: 60 }), cap('cap_gun_snap_02', 39, { pitch: [-1, 1], highpassHz: 150, durationMs: 230, fadeOutMs: 80 }), cap('cap_gun_snap_04', 32, { pitch: [-1, 1], highpassHz: 150, durationMs: 210, fadeOutMs: 80 })]],
    // An old metal one: a fat, dry pop.
    [[cap('cap_gun_01', 26, { pitch: [-1, 1], highpassHz: 90, durationMs: 112, fadeOutMs: 60 })]],
    // Fired outside: a crack with a bit of air round it.
    [[cap('cap_gun_bang_01', 20, { pitch: [-1, 1], highpassHz: 90, durationMs: 450, fadeOutMs: 200 })]],
  ] },

  // A slinky: the coils pour over and clap together.
  slinky: { designs: [
    // Metal, walking down a step at a time.
    [[slinky('slinky_steps_01', 135, { pitch: [-1, 1], highpassHz: 500, durationMs: 1480, fadeOutMs: 200 }), slinky('slinky_steps_02', 55, { pitch: [-1, 1], highpassHz: 500, durationMs: 1900, fadeOutMs: 200 })]],
    // A plastic one tipped from hand to hand.
    [[slinky('plastic_slinky_01', 60, { pitch: [-1, 1], highpassHz: 200, durationMs: 2150, fadeOutMs: 200 }), slinky('plastic_slinky_03', 60, { pitch: [-1, 1], highpassHz: 200, durationMs: 2300, fadeOutMs: 200 })]],
    // Pulled open with a zing, then let snap shut.
    [[slinky('slinky_slink_01', 4, { pitch: [-1, 1], highpassHz: 300, durationMs: 1880, fadeOutMs: 160 })]],
    // Let go: the whole coil collapses into itself with a clap.
    [[slinky('slinky_collapse_01', 90, { pitch: [-1, 1], highpassHz: 90, durationMs: 700, fadeOutMs: 200 })]],
    // One quick pour from one hand into the other.
    [[slinky('plastic_slinky_04', 25, { pitch: [-1, 1], highpassHz: 200, durationMs: 900, fadeOutMs: 180 })]],
  ] },

  // A toy tower of wooden blocks comes down.
  'wooden-blocks-fall': { designs: [
    // A handful of small ones tumble onto the floor.
    [[blocks('wooden_blocks_fall_01', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 620, fadeOutMs: 120 })]],
    // A tall stacking tower gives way all at once.
    [[blocks('block_tower_crash_01', 100, { pitch: [-1, 1], highpassHz: 60, durationMs: 900, fadeOutMs: 200 })]],
    // Two or three knock and bounce, then lie still.
    [
      [blocks('block_drop_01', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 580, fadeOutMs: 150 }), blocks('block_drop_02', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 560, fadeOutMs: 150 })],
      [blocks('block_drop_03', 5, { atMs: [330, 390], gainDb: [-2, 0], pitch: [-1, 1], highpassHz: 60, durationMs: 580, fadeOutMs: 150 }), blocks('block_drop_05', 5, { atMs: [330, 390], gainDb: [-2, 0], pitch: [-1, 1], highpassHz: 60, durationMs: 640, fadeOutMs: 150 })],
      [blocks('block_drop_07', 5, { atMs: [600, 700], gainDb: [-7, -5], pitch: [0, 2], highpassHz: 60, durationMs: 460, fadeOutMs: 120 }), blocks('block_drop_06', 5, { atMs: [600, 700], gainDb: [-7, -5], pitch: [0, 2], highpassHz: 60, durationMs: 350, fadeOutMs: 120 })],
    ],
  ] },

  // The crank of a gumball machine is turned and a sweet drops.
  'gumball-machine': { designs: [
    // The crank ratchets round and stops with a clunk.
    [[gum('gumball_machine_crank_01', 200, { pitch: [-1, 1], highpassHz: 90, durationMs: 2100, fadeOutMs: 150 })]],
    // A coin goes in, the handle turns, and the ball rolls down the chute.
    [
      [gum('gumball_machine_coin_01', 5, { pitch: [-1, 1], highpassHz: 200, durationMs: 660, fadeOutMs: 80 })],
      [gum('gumball_machine_handle_01', 1150, { atMs: 620, gainDb: [0, 1], pitch: [-1, 1], highpassHz: 200, durationMs: 1000, fadeOutMs: 80 })],
      [gum('gumball_roll_01', 480, { atMs: 1560, gainDb: [0, 1], pitch: [-1, 1], highpassHz: 200, fadeInMs: 80, durationMs: 1130, fadeOutMs: 150 })],
    ],
    // One quick, hard turn.
    [[gum('gumball_machine_crank_02', 5, { pitch: [-1, 1], highpassHz: 90, durationMs: 2150, fadeOutMs: 200 })]],
  ] },

  // The plunger is let go: the spring slams home and the ball runs up the lane.
  'pinball-launch': { designs: [
    // A long run up the lane on a 1970s table.
    [[pinball('pinball_launch_01', 28, { pitch: [-1, 1], highpassHz: 60, durationMs: 2300, fadeOutMs: 900 })]],
    // A hard shot: the ball rolls away over bare wood.
    [[pinball('pinball_launch_02', 5, { pitch: [-1, 1], highpassHz: 60, durationMs: 2050, fadeOutMs: 700 })]],
    // An older table: it rattles up and round the top arch.
    [[pinball('pinball_launch_03', 455, { pitch: [-1, 1], highpassHz: 60, durationMs: 1750, fadeOutMs: 500 })]],
  ] },

  // An arcade stick is flicked over and springs back, its switches ticking.
  'arcade-joystick': { designs: [
    // Over and back.
    [[arcade('joystick_04', 5, { pitch: [-1, 1], highpassHz: 200, lowpassHz: 13000, durationMs: 250, fadeOutMs: 120 }), arcade('joystick_01', 5, { pitch: [-1, 1], highpassHz: 200, lowpassHz: 13000, durationMs: 250, fadeOutMs: 100 })]],
    // Three quick taps.
    [[arcade('joystick_07', 5, { pitch: [-1, 1], highpassHz: 200, lowpassHz: 13000, durationMs: 220, fadeOutMs: 60 }), arcade('joystick_02', 22, { pitch: [-1, 1], highpassHz: 200, lowpassHz: 13000, durationMs: 270, fadeOutMs: 80 })]],
    // Rolled all the way round.
    [[arcade('joystick_06', 23, { pitch: [-1, 1], highpassHz: 200, lowpassHz: 13000, durationMs: 440, fadeOutMs: 60 }), arcade('joystick_03', 5, { pitch: [-1, 1], highpassHz: 200, lowpassHz: 13000, durationMs: 400, fadeOutMs: 80 })]],
  ] },

  // Someone sits down on a whoopee cushion.
  'whoopee-cushion': { designs: [
    // A long, wet one that slides up at the end.
    [[whoop('whoopee_cushion_long_01', 3, { pitch: [-1, 1], highpassHz: 60, durationMs: 1650, fadeOutMs: 80 })]],
    // Short and flappy.
    [[whoop('whoopee_cushion_short_01', 3, { pitch: [-1.5, 1.5], highpassHz: 60, durationMs: 380, fadeOutMs: 100 })]],
    // One quick toot.
    [[whoop('whoopee_cushion_toot_01', 22, { pitch: [-2, 0], highpassHz: 60, durationMs: 330, fadeOutMs: 150 })]],
  ] },
};
