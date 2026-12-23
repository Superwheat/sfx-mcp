// Clocks, wind-up mechanisms, office machines and small machinery. Every lead is a recording of the real machine.
const from = pack => (id, startMs, options) => ({ source: `cc0/clockwork-${pack}/${id}.flac`, startMs, ...options });
const type = from('typewriter'), camera = from('camera'), bells = from('clock-bells'), ticking = from('clock-ticking');
const alarm = from('alarm-clock'), winding = from('clock-winding'), till = from('cash-register');
const gears = from('gears'), motor = from('spring-motors'), crank = from('cranks'), toy = from('wind-up-toys'), box = from('music-box');
const print = from('printer'), gate = from('turnstile');
const staple = from('stapler'), stamp = from('rubber-stamp'), press = from('press'), steam = from('steam-engine'), hoist = from('hoist');
const punch = from('hole-punch'), sew = from('sewing-machine'), film = from('projector'), vend = from('vending-machine');
const timer = from('kitchen-timer'), pulley = from('pulley'), valve = from('valve'), belt = from('conveyor');

// One typed letter. The strike leads and a second machine adds weight on the same contact.
const letter = (takes, body, options) => [
  takes.map(([id, startMs]) => type(id, startMs, { pitch: [-0.8, 0.8], durationMs: 230, holdMs: 70, decayMs: 40, fadeOutMs: 40, ...options })),
  body.map(([id, startMs]) => type(id, startMs, { pitch: [-2, 0], gainDb: [-12, -9], lowpassHz: 1600, holdMs: 40, decayMs: 25, durationMs: 140, fadeOutMs: 30 })),
];

// Key strokes of a winding key, one after another, each a different turn of the same key.
const strokes = (slots, everyMs, options) => slots.map((takes, i) => takes.map(([id, startMs, durationMs]) => winding(id, startMs, {
  atMs: i ? [everyMs * i - 25, everyMs * i + 25] : 0, durationMs, gainDb: i ? [-1.5, 0.5] : 0, fadeOutMs: 90, ...options,
})));

// Ticking that repeats exactly: the window starts just before a tick and may start on any later beat.
const clock = (id, startMs, beatMs, beats, options) => [
  Array.from({ length: beats }, (_, i) => ticking(id, startMs + i * beatMs, { durationMs: 9100, fadeInMs: 2, fadeOutMs: 20, ...options })),
];
const steady = { durationMs: 9700, fadeInMs: 20, fadeOutMs: 20 };
const run = (id, startMs, options) => (/gear|sprocket|cogwheel/.test(id) && id !== 'spinning_gear_01' ? gears : motor)(id, startMs, { ...steady, ...options });

// One stroke of the hour. The clock goes on ticking in the recording, so after half a second only the ring itself is kept.
// `join` is the gain that puts the ring back at the level it had in the recording.
const strike = (id, startMs, ringMs, fadeOutMs, join) => [
  [bells(id, startMs, { durationMs: 620, fadeOutMs: 220 })],
  [bells(id, startMs + 400, { atMs: 400, gainDb: join, lowpassHz: 1500, durationMs: ringMs - 400, fadeInMs: 220, fadeOutMs })],
];

// Single notes of one music box. The box was touched while each note rang, so after 0.2 s only the ring itself is kept.
// The number is the gain that puts the ring back at its recorded level.
const ringOn = { d1: -6.6, e1: -6.7, fsharp1: -11.2, g1: -10.7, a1: -25.2, b1: -16, csharp2: -13.1, d2: -10.5, e2: -16.4, fsharp2: -19.8, g2: -19.3 };
const chime = (note, atMs, gainDb = 0) => [
  [box(`music_box_note_${note}_01`, 0, { atMs, gainDb, durationMs: 290, fadeInMs: 0.5, fadeOutMs: 90 })],
  [box(`music_box_note_${note}_01`, 200, { atMs: atMs + 200, gainDb: gainDb + ringOn[note], lowpassHz: 2200, durationMs: 2000, fadeInMs: 90, fadeOutMs: 1100 })],
];
// The same for four notes of a small toy music box, where it keeps the hiss of the recording out of the ring.
const toyRingOn = { d5: -8.6, g5: -19.4, b5: -24.2, g6: -14 };
const toyChime = (note, atMs, gainDb = 0) => [
  [box(`toy_music_box_note_${note}_01`, 0, { atMs, gainDb, durationMs: 290, fadeInMs: 0.5, fadeOutMs: 90 })],
  [box(`toy_music_box_note_${note}_01`, 200, { atMs: atMs + 200, gainDb: gainDb + toyRingOn[note], lowpassHz: 2600, durationMs: 1000, fadeInMs: 90, fadeOutMs: 700 })],
];

export default {
  // Each clock is tuned by a fraction of a semitone so a whole number of its beats fills the loop.
  'clock-tick': {
    loopMs: 8000,
    designs: [
      // A mechanical alarm clock close by: quick, loud and brassy.
      clock('alarm_clock_ticking_01', 110, 1193.2, 4, { pitch: -0.536 }),
      // A pendulum clock on the wall: a slow, woody tick and tock.
      clock('pendulum_wall_clock_ticking_01', 96, 2082, 3, { pitch: 0.696, highpassHz: 140 }),
      // A small alarm clock: light and very quick.
      clock('slava_alarm_clock_ticking_01', 196, 799.64, 5, { highpassHz: 250 }),
      // A Junghans wall clock with a bright metal tick.
      clock('junghans_wall_clock_ticking_01', 26, 1133.4, 3, { pitch: -0.144, highpassHz: 300 }),
      // A watch, one tick a second.
      clock('watch_ticking_01', 234, 2000.2, 3, { highpassHz: 80 }),
    ],
  },

  'clockwork-run': {
    loopMs: 8000,
    designs: [
      // A wind-up toy ticking along on its spring. Four seconds, twice, joined on a tick.
      [
        ...[0, 4000, 8000].map(atMs => [toy('wind_up_toy_running_01', 175, { atMs, durationMs: atMs < 8000 ? 4020 : 1100, fadeInMs: 4, fadeOutMs: 20 })]),
        [run('clockwork_toy_running_01', [100, 2200], { gainDb: [-15, -12] })],
      ],
      // Brass gears spinning freely.
      [[run('spinning_gear_01', [0, 2450])]],
      // A bigger toy whirring at speed, its gears chattering.
      [[run('clockwork_toy_running_01', [60, 2200])]],
      // The spring motor of an old film camera, clicking once a turn.
      [[run('spring_film_camera_running_01', 330, { pitch: -0.4 })]],
    ],
  },

  'gears-turn': {
    loopMs: 8610,
    designs: [
      // The big wooden gears of a watermill, seven turns of the small wheel.
      [
        [run('watermill_wooden_gear_01', [0, 2200])],
        [run('windmill_cogwheel_01', [0, 2200], { gainDb: [-12, -9], lowpassHz: 700 })],
      ],
      // Iron gears that clink once a turn.
      [
        [run('iron_gears_clinking_01', 120)],
        [run('rusty_gears_01', [0, 4000], { gainDb: [-17, -14], highpassHz: 1500 })],
      ],
      // Cogs of a windmill knocking as they mesh.
      [
        [run('windmill_cogwheel_01', [0, 2200])],
        [run('wooden_sprocket_rattle_01', [0, 2200], { gainDb: [-12, -9] })],
      ],
      // A loose wooden sprocket, rattling.
      [
        [run('wooden_sprocket_rattle_01', [0, 2200])],
        [run('watermill_wooden_gear_01', [0, 2200], { gainDb: [-14, -11], lowpassHz: 900 })],
      ],
    ],
  },

  'clock-strike': {
    designs: [
      // The bright bell of a fireplace clock.
      [
        [bells('fireplace_clock_strike_01', 25, { pitch: [-0.7, 0.7], durationMs: 4600, fadeOutMs: 2400 })],
        [bells('fireplace_clock_release_01', 52, { pitch: [-1, 1], gainDb: [-17, -14], durationMs: 120, fadeOutMs: 40 })],
      ],
      // A grandfather clock: a deep gong with a slow bloom.
      [
        ...strike('grandfather_clock_strike_01', 50, 5000, 2800, -6.6),
        [bells('fireplace_clock_release_01', 52, { pitch: [-1, 1], gainDb: [-15, -12], durationMs: 120, fadeOutMs: 40 })],
      ],
      // A 1930s wall clock with a rod gong, shorter and warmer.
      [
        ...strike('wall_clock_strike_01', 40, 3600, 1900, -9.4),
        [bells('fireplace_clock_release_01', 52, { pitch: [-1, 1], gainDb: [-15, -12], durationMs: 120, fadeOutMs: 40 })],
      ],
      // A Junghans clock striking on wire coils.
      [
        ...strike('junghans_clock_strike_01', 38, 3400, 1900, -4.1),
        [bells('fireplace_clock_release_01', 52, { pitch: [-1, 1], gainDb: [-16, -13], durationMs: 120, fadeOutMs: 40 })],
      ],
    ],
  },

  'cuckoo-clock': {
    designs: [
      // Three calls of a Black Forest clock, gong and cuckoo, then the little door snaps shut.
      [
        [bells('black_forest_cuckoo_three_calls_01', 38, { pitch: [-0.5, 0.5], durationMs: 3600, fadeOutMs: 900 })],
        [bells('small_cuckoo_one_call_01', 608, { atMs: 2155, gainDb: [-9, -6], durationMs: 150, fadeOutMs: 60 })],
      ],
      // A small clock: two quick calls and the door.
      [
        [bells('small_cuckoo_two_calls_01', 101, { pitch: [-0.6, 0.6], durationMs: 1250, fadeOutMs: 120 })],
        [bells('black_forest_cuckoo_door_01', 82, { atMs: 1122, gainDb: [-10, -7], durationMs: 160, holdMs: 50, decayMs: 35, fadeOutMs: 50 })],
      ],
      // A chalet clock with a loud gong: three calls and a double clack of the door.
      [
        [bells('chalet_cuckoo_three_calls_01', 26, { pitch: [-0.5, 0.5], durationMs: 3000, fadeOutMs: 700 })],
        [bells('small_cuckoo_one_call_01', 608, { atMs: 2101, gainDb: [-10, -7], durationMs: 150, fadeOutMs: 60 })],
      ],
    ],
  },

  'alarm-clock-ring': {
    designs: [
      // Twin bells hammered flat out, then the spring runs down and the bells ring off.
      [
        [alarm('twin_bell_alarm_ring_01', 16, { durationMs: 1900, fadeOutMs: 160 })],
        [alarm('twin_bell_alarm_ring_end_01', [1100, 1300], { atMs: 1740, durationMs: 3000, fadeInMs: 160, fadeOutMs: 900 })],
      ],
      // A brass clock with a thin, piercing bell.
      [
        [alarm('brass_alarm_ring_01', 57, { durationMs: 1300, fadeOutMs: 140 })],
        [alarm('brass_alarm_ring_01', [2500, 2700], { atMs: 1160, durationMs: 2600, fadeInMs: 140, fadeOutMs: 500 })],
      ],
      // A loud rattling clock with a slack hammer at the end.
      [
        [alarm('loud_alarm_ring_01', 32, { durationMs: 1300, fadeOutMs: 150 })],
        [alarm('loud_alarm_ring_end_01', [80, 280], { atMs: 1150, durationMs: 2900, fadeInMs: 150, fadeOutMs: 300 })],
      ],
      // An old clock with a dull bell inside its case.
      [
        [alarm('old_alarm_ring_01', 59, { durationMs: 1700, fadeOutMs: 150 })],
        [alarm('old_alarm_ring_end_01', [2020, 2100], { atMs: 1550, durationMs: 1300, fadeInMs: 150, fadeOutMs: 300 })],
      ],
    ],
  },

  'clockwork-windup': {
    designs: [
      // An old alarm clock wound with its butterfly key: three hard, quick turns.
      strokes([
        [['old_alarm_key_turn_01', 18, 620], ['old_alarm_key_turn_04', 18, 580]],
        [['old_alarm_key_turn_02', 18, 530], ['old_alarm_key_turn_05', 46, 570]],
        [['old_alarm_key_turn_03', 20, 600]],
      ], 640, { pitch: [-0.4, 0.4] }),
      // A wall clock wound with a big key: slow turns, heavy pawl.
      strokes([
        [['clock_key_turn_01', 100, 360], ['clock_key_turn_03', 50, 350]],
        [['clock_key_turn_02', 22, 528], ['clock_key_turn_05', 6, 534]],
        [['clock_key_turn_06', 75, 640], ['clock_key_turn_08', 83, 750]],
      ], 620, { pitch: [-0.4, 0.4] }),
      // A music box spring: light, dry clicks.
      strokes([
        [['music_spring_turn_02', 64, 610], ['music_spring_turn_07', 4, 760]],
        [['music_spring_turn_03', 5, 670], ['music_spring_turn_08', 9, 750]],
        [['music_spring_turn_04', 8, 650]],
      ], 740, { pitch: [-0.4, 0.4] }),
    ],
  },

  'crank-turn': {
    designs: [
      // The arm of an adding machine: pulled down through the works, then thrown back up.
      [
        [crank('adding_machine_crank_pull_01', 8, { pitch: [-0.6, 0.6], durationMs: 800, fadeOutMs: 80 })],
        [crank('adding_machine_crank_return_01', 262, { atMs: [700, 740], pitch: [-0.6, 0.6], durationMs: 560, fadeOutMs: 140 })],
        [crank('adding_machine_lever_02', 882, { atMs: 529, gainDb: [-8, -5], pitch: [-1, 1], durationMs: 240, fadeOutMs: 90 })],
      ],
      // A crank on a gear housing: three hard knocks as it goes round.
      [
        [crank('gear_handle_turn_01', 74, { pitch: [-1, 0.5], durationMs: 1250, fadeOutMs: 200 }), crank('gear_handle_turn_03', 642, { pitch: [-1, 0.5], durationMs: 1250, fadeOutMs: 100 })],
        [crank('gear_handle_turn_02', 74, { gainDb: [-9, -6], pitch: [-1, 1], durationMs: 200, fadeOutMs: 70 })],
      ],
      // The lever of another adding machine, thrown fast.
      [
        [crank('adding_machine_lever_01', 144, { pitch: [-0.8, 0.8], durationMs: 984, fadeOutMs: 60 })],
        [crank('adding_machine_lever_02', 18, { atMs: 302, gainDb: [-8, -5], pitch: [-1, 1], durationMs: 180, fadeOutMs: 70 })],
      ],
      // A loose workshop crank, three quick turns.
      [
        [crank('workshop_crank_turn_01', 88, { pitch: [-0.8, 0.8], durationMs: 2000, fadeOutMs: 60 })],
        [crank('gear_handle_turn_03', 640, { atMs: 704, gainDb: [-13, -10], pitch: [-1, 1], durationMs: 200, fadeOutMs: 70 })],
      ],
      // The squeaky crank of a greenhouse window.
      [
        [['greenhouse_crank_turn_01', 14]]
          .map(([id, startMs]) => crank(id, startMs, { pitch: [-0.8, 0.8], durationMs: 1200, fadeOutMs: 160 })),
        [['01', 22], ['02', 20], ['03', 18]].map(([n, startMs]) => crank(`greenhouse_window_clunk_${n}`, startMs, { pitch: [-0.8, 0.8], gainDb: [0, 2], durationMs: 420, fadeOutMs: 150 })),
      ],
    ],
  },

  'gear-grind': {
    designs: [
      // The iron burrs of a hand mill grinding dry, then letting go.
      [
        [crank('coffee_grinder_grind_01', [560, 760], { durationMs: 800, fadeInMs: 4, fadeOutMs: 100 })],
        [crank('coffee_grinder_stop_01', [900, 1050], { atMs: 700, durationMs: 1100, fadeInMs: 100, fadeOutMs: 100 })],
        [gears('rusty_gears_01', [0, 9000], { gainDb: [-14, -11], durationMs: 1250, fadeInMs: 4, fadeOutMs: 200 })],
      ],
      // Heavy iron gears forced round, ending on the clank of a tooth.
      [
        [gears('iron_gears_clinking_01', 3290, { pitch: [-0.8, 0.8], durationMs: 1650, fadeInMs: 4, fadeOutMs: 260 })],
        [crank('gear_handle_turn_01', 74, { pitch: [-1, 1], gainDb: [-4, -2], durationMs: 220, fadeOutMs: 80 })],
      ],
      // A rusty wheel that catches and scrapes.
      [
        [gears('rusty_wheel_mechanism_01', [300, 2600], { pitch: [-0.8, 0.8], durationMs: 1260, fadeInMs: 4, fadeOutMs: 70 })],
        [crank('gear_handle_turn_03', 74, { pitch: [-1, 1], gainDb: [-6, -4], durationMs: 180, fadeOutMs: 70 })],
        [crank('gear_handle_turn_01', 970, { atMs: [1150, 1210], pitch: [-1, 1], gainDb: [-4, -2], durationMs: 330, fadeOutMs: 150 })],
      ],
    ],
  },

  'music-box': {
    designs: [
      // Two broken chords and back home, each note plucked on its own tine.
      [
        ...[['d1', 0, -2], ['a1', 205], ['d2', 410], ['fsharp2', 615], ['g1', 820, -2], ['b1', 1025], ['d2', 1230], ['g2', 1435], ['d1', 1670, -2], ['fsharp2', 1674]]
          .flatMap(note => chime(...note)),
      ],
      // The last bars of Tchaikovsky's Swan Lake (1877) as the box runs out.
      [
        [box('swan_lake_music_box_phrase_02', 36, { durationMs: 5400, fadeOutMs: 1200 })],
      ],
      // A small toy music box: one bright chord rolled up and down again, a touch slower at the end.
      [
        ...[['d5', 0, -2], ['g5', 170, -1], ['b5', 340, -1], ['g6', 510], ['b5', 690, -4], ['g5', 880, -4], ['d5', 1090, -3], ['g5', 1330, -1], ['g6', 1334, -5]]
          .flatMap(note => toyChime(...note)),
      ],
    ],
  },

  'printer': {
    designs: [
      // An inkjet: the paper is grabbed, then the head runs across the page.
      [
        [print('inkjet_printer_start_01', 212, { durationMs: 560, fadeOutMs: 60 })],
        [print('inkjet_printer_pass_01', 60, { atMs: [520, 560], pitch: [-0.4, 0.4], durationMs: 1290, fadeInMs: 8, fadeOutMs: 60 })],
      ],
      // A dot matrix printer: four buzzing lines.
      [
        [print('dot_matrix_printer_02', 1134, { pitch: [-0.4, 0.4], durationMs: 2060, fadeOutMs: 60 }), print('dot_matrix_printer_01', 1222, { pitch: [-0.4, 0.4], durationMs: 1560, fadeOutMs: 60 })],
      ],
      // An office inkjet at speed, then the page is pushed out.
      [
        [print('office_printer_passes_01', 578, { pitch: [-0.4, 0.4], durationMs: 2080, fadeOutMs: 50 })],
        [print('office_printer_passes_01', 3724, { atMs: 2050, gainDb: [-2, 0], durationMs: 660, fadeInMs: 10, fadeOutMs: 80 })],
      ],
      // A small inkjet: the page is fed in, then printed in one long even pass.
        [
          [print('inkjet_printer_page_01', 425, { pitch: [-0.4, 0.4], durationMs: 1950, fadeInMs: 2, fadeOutMs: 70 })],
          [print('office_printer_feed_01', 5, { gainDb: [-9, -7], pitch: [-1, 1], durationMs: 420, fadeOutMs: 120 })],
        ],
    ],
  },

  'stapler': {
    designs: [
      // A desk stapler pushed down hard: the crunch, then the arm springs back.
      [
        [['01', 69], ['02', 76], ['03', 73], ['04', 82], ['05', 48], ['06', 63]]
          .map(([n, startMs]) => staple(`desk_stapler_${n}`, startMs, { pitch: [-0.7, 0.7], durationMs: 560, fadeOutMs: 120 })),
        [staple('small_stapler_01', 23, { pitch: [-1, 1], gainDb: [-11, -8], durationMs: 120, fadeOutMs: 50 })],
      ],
      // A wooden stapler: one dry snap and two light clicks as it lets go.
      [
        [['01', 18], ['02', 13], ['03', 42], ['04', 53], ['05', 21], ['06', 67], ['07', 66]]
          .map(([n, startMs]) => staple(`wooden_stapler_${n}`, startMs, { pitch: [-0.7, 0.7], durationMs: 400, fadeOutMs: 100 })),
        [staple('office_stapler_01', 15, { pitch: [-0.7, 0.7], gainDb: [-9, -6], durationMs: 260, fadeOutMs: 90 })],
        [['01', 5], ['02', 8], ['03', 4]]
          .map(([n, startMs]) => staple(`wooden_stapler_release_${n}`, startMs, { atMs: [250, 290], gainDb: [-17, -14], durationMs: 300, fadeOutMs: 80 })),
      ],
      // An office stapler with a long metal ring.
      [
        [['01', 15], ['03', 105], ['02', 32]]
          .map(([n, startMs]) => staple(`office_stapler_${n}`, startMs, { pitch: [-0.7, 0.7], durationMs: 300, fadeOutMs: 110 })),
        [['02', 425], ['05', 350], ['06', 410]]
          .map(([n, startMs]) => staple(`desk_stapler_${n}`, startMs, { atMs: [270, 310], pitch: [-0.7, 0.7], gainDb: [-14, -11], durationMs: 240, fadeOutMs: 90 })),
      ],
      // A small one: a light click down and up.
      [
        [staple('small_stapler_01', 23, { pitch: [-0.7, 0.7], durationMs: 400, fadeOutMs: 80 })],
        [staple('office_stapler_02', 32, { pitch: [0, 1], gainDb: [-10, -7], durationMs: 130, fadeOutMs: 50 })],
      ],
    ],
  },

  'hole-punch': {
    designs: [
      // A steel punch: the pins crunch through the paper, then the spring lifts the handle.
      [
        [punch('steel_hole_punch_01', 94, { pitch: [-0.7, 0.7], durationMs: 680, fadeOutMs: 160 })],
        [punch('office_hole_punch_01', 117, { atMs: [34, 38], pitch: [-0.7, 0.7], gainDb: [-9, -6], durationMs: 70, fadeOutMs: 30 })],
      ],
      // An office punch with a loose handle: down, click, and up again.
      [
        [punch('office_hole_punch_02', 40, { pitch: [-0.7, 0.7], durationMs: 460, fadeOutMs: 110 }), punch('office_hole_punch_01', 6, { pitch: [-0.7, 0.7], durationMs: 480, fadeOutMs: 110 })],
        [punch('steel_hole_punch_01', 122, { gainDb: [-9, -6], pitch: [-0.7, 0.7], durationMs: 110, fadeOutMs: 50 })],
      ],
      // A small one: a tight snap, then the light rattle of the return.
      [
        [punch('small_hole_punch_01', 146, { pitch: [-0.7, 0.7], durationMs: 540, fadeOutMs: 120 })],
        [punch('office_hole_punch_01', 118, { gainDb: [-8, -5], pitch: [0, 1], durationMs: 60, fadeOutMs: 25 })],
      ],
    ],
  },

  'sewing-machine': {
    loopMs: 8000,
    designs: [
      // An antique Singer at a steady run, five stitches a second.
      [[sew('antique_singer_sewing_01', 24, { ...steady, durationMs: 9100, pitch: -0.139 }), sew('antique_singer_sewing_01', 24 + 992, { ...steady, durationMs: 9100, pitch: -0.139 }), sew('antique_singer_sewing_01', 24 + 3968, { ...steady, durationMs: 9100, pitch: -0.139 })]],
      // A slow machine, two stitches a second, every part of the mechanism clear.
      [[sew('slow_sewing_machine_01', 1950, { ...steady, durationMs: 9100, pitch: -0.174, highpassHz: 60 }), sew('slow_sewing_machine_01', 1950 + 3168, { ...steady, durationMs: 9100, pitch: -0.174, highpassHz: 60 })]],
      // An electric machine flat out on a long seam.
      [[sew('electric_sewing_machine_01', [0, 3000], { ...steady, durationMs: 9100 })]],
    ],
  },

  'hydraulic-press': {
    designs: [
      // A hydraulic guillotine: the clamp comes down, the blade is driven through, the ram lets go.
      [
        [press('hydraulic_paper_cutter_cut_01', 30, { durationMs: 1300, fadeOutMs: 120 })],
        [press('hydraulic_paper_cutter_cut_03', 2140, { atMs: 1180, gainDb: [-1, 0], durationMs: 690, fadeInMs: 40, fadeOutMs: 260 })],
      ],
      // A 20 ton punch press: the clutch engages and the die slams home.
      [
        [press('punch_press_stroke_02', 32, { durationMs: 320, fadeOutMs: 180, gainDb: [-4, -2] })],
        [press('punch_press_stroke_02', 640, { atMs: [170, 190], pitch: [-0.5, 0.5], durationMs: 1000, fadeInMs: 60, fadeOutMs: 260 }), press('punch_press_stroke_03', 740, { atMs: [170, 190], pitch: [-0.5, 0.5], durationMs: 960, fadeInMs: 60, fadeOutMs: 260 })],
      ],
      // A baler: the valve kicks open, the ram judders as it crushes the load, then it locks with a clank.
      [
        [press('trash_compactor_kick_01', 18, { gainDb: [-2, 0], pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 220 })],
        [press('cardboard_baler_pressing_01', 30, { atMs: 10, gainDb: [-2, 0], pitch: [-0.6, 0.6], durationMs: 2350, fadeInMs: 60, fadeOutMs: 260 })],
        [press('cardboard_baler_clank_01', 24, { atMs: 2230, pitch: [-0.6, 0.6], durationMs: 540, fadeOutMs: 220 })],
      ],
    ],
  },

  'piston': {
    loopMs: 8430,
    designs: [
      // A big mill engine: ten strokes, steam let out on each.
      [[steam('large_steam_engine_running_01', 63, { pitch: -0.03, durationMs: 9500, fadeInMs: 20, fadeOutMs: 20 })]],
      // A small engine clattering quickly. The recording is a loop itself, so it is laid end to end.
      [
        ...[0, 8430].map(atMs => [steam('small_steam_engine_running_01', 0, { atMs, pitch: 0.075, durationMs: atMs ? 1060 : 8450, fadeInMs: 4, fadeOutMs: 20 })]),
      ],
      // The compound engine of a ship: slow, wet strokes.
      [[steam('ship_steam_engine_running_01', 0, { pitch: -0.37, durationMs: 9450, fadeInMs: 20, fadeOutMs: 20 })]],
    ],
  },

  'typewriter-key': {
    designs: [
      // A portable: one sharp crack of the type bar on the platen.
      letter([['portable_typewriter_key_01', 32], ['portable_typewriter_key_02', 33], ['portable_typewriter_key_03', 37], ['portable_typewriter_key_04', 29]],
        [['desk_typewriter_key_01', 87], ['desk_typewriter_key_04', 55]]),
      // A big desk machine: slower, with the whole frame behind it.
      letter([['desk_typewriter_key_03', 84], ['desk_typewriter_key_04', 54], ['desk_typewriter_key_01', 87], ['desk_typewriter_key_02', 114]],
        [['heavy_typewriter_key_02', 54], ['heavy_typewriter_key_05', 40]], { holdMs: 90 }),
      // An old office machine: thin, bright and dry.
      letter([['old_typewriter_key_01', 37], ['old_typewriter_key_02', 41], ['old_typewriter_key_04', 38], ['old_typewriter_key_03', 81], ['old_typewriter_key_05', 45]],
        [['desk_typewriter_key_02', 114], ['desk_typewriter_key_04', 55]]),
      // A heavy machine with a duller strike.
      letter([['heavy_typewriter_key_01', 46], ['heavy_typewriter_key_04', 51], ['heavy_typewriter_key_06', 37]],
        [['desk_typewriter_key_03', 84], ['desk_typewriter_key_01', 87]]),
      // An upright.
      letter([['upright_typewriter_key_01', 41], ['upright_typewriter_key_02', 45]],
        [['desk_typewriter_key_04', 55], ['heavy_typewriter_key_05', 40]]),
    ],
  },

  'typewriter-return': {
    designs: [
      // The carriage ratchets back and thumps into its stop.
      [
        [type('upright_typewriter_carriage_return_01', 30, { pitch: [-0.5, 0.5], durationMs: 850, fadeOutMs: 90 })],
        [type('heavy_typewriter_carriage_return_01', 712, { atMs: [655, 662], gainDb: [-8, -5], pitch: [-1, 1], durationMs: 260, fadeOutMs: 80 })],
      ],
      // A newsroom machine: a long smooth run into the stop.
      [
        [type('newsroom_typewriter_carriage_return_01', 205, { pitch: [-0.5, 0.5], durationMs: 1000, fadeInMs: 4, fadeOutMs: 200 })],
        [type('portable_typewriter_platen_turn_01', 60, { gainDb: [-13, -10], durationMs: 200, fadeOutMs: 60 })],
      ],
      // The lever clicks the paper up a line and the carriage is thrown across.
      [
        [type('portable_typewriter_platen_turn_02', 78, { gainDb: [-10, -8], durationMs: 250, fadeOutMs: 30 })],
        [type('writers_typewriter_carriage_return_01', 66, { atMs: [140, 170], pitch: [-0.5, 0.5], durationMs: 760, fadeOutMs: 120 })],
        [type('heavy_typewriter_carriage_return_01', 712, { atMs: 650, gainDb: [-8, -5], pitch: [-1, 1], durationMs: 260, fadeOutMs: 80 })],
      ],
      // A desk machine pushed back gently.
      [
        [type('desk_typewriter_carriage_return_01', 260, { pitch: [-0.5, 0.5], highpassHz: 90, durationMs: 1050, fadeInMs: 8, fadeOutMs: 160 })],
        [type('portable_typewriter_carriage_slide_01', 20, { gainDb: [-12, -9], durationMs: 500, fadeInMs: 8, fadeOutMs: 200 })],
      ],
    ],
  },
  'typewriter-bell': {
    designs: [
      // The small bell at the end of the line.
      [[type('upright_typewriter_margin_bell_01', 24, { pitch: [-0.4, 0.4], durationMs: 1700, fadeOutMs: 900 })], [type('upright_typewriter_key_01', 5, { gainDb: [-16, -13], durationMs: 90, fadeOutMs: 50 })]],
      // A lower bell in a newsroom machine.
      [[type('newsroom_typewriter_bell_01', 100, { pitch: [-0.4, 0.4], durationMs: 1100, fadeOutMs: 500 })], [type('upright_typewriter_margin_bell_02', 17, { gainDb: [-14, -11], pitch: [-3, -2], durationMs: 900, fadeOutMs: 500 })]],
      // Struck a little softer.
      [[type('upright_typewriter_margin_bell_02', 17, { pitch: [-1.8, -1.2], lowpassHz: 9000, durationMs: 1400, fadeOutMs: 700 })]],
    ],
  },

  'camera-shutter': {
    designs: [
      // A film SLR: the mirror slaps up, the curtain runs, the mirror drops.
      [
        [['minolta_slr_shutter_01', 16], ['minolta_slr_shutter_02', 17], ['minolta_slr_shutter_03', 10]]
          .map(([id, startMs]) => camera(id, startMs, { pitch: [-0.7, 0.7], durationMs: 330, fadeOutMs: 80 })),
        [camera('konica_shutter_01', 38, { pitch: [-1, 1], gainDb: [-11, -8], durationMs: 90, fadeOutMs: 30 })],
      ],
      // An old leaf shutter: one small, quick snap.
      [
        [['rolleiflex_shutter_01', 7], ['rolleiflex_shutter_02', 12], ['rolleiflex_shutter_03', 8]]
          .map(([id, startMs]) => camera(id, startMs, { pitch: [-0.7, 0.7], durationMs: 200, fadeOutMs: 60 })),
        [camera('konica_click_01', 11, { pitch: [0, 2], gainDb: [-11, -8], durationMs: 60, fadeOutMs: 30 })],
      ],
      // A digital SLR: a quick double clack.
      [
        [camera('nikon_dslr_shutter_01', 20, { pitch: [-0.7, 0.7], durationMs: 230, fadeOutMs: 60 })],
        [camera('yunon_shutter_01', 17, { atMs: 2, pitch: [-1, 1], gainDb: [-9, -6], durationMs: 90, fadeOutMs: 40 })],
      ],
      // A heavy film SLR with a deep mirror box.
      [
        [['pentax_film_slr_shutter_01', 5], ['pentax_film_slr_shutter_02', 6], ['pentax_film_slr_shutter_03', 10]]
          .map(([id, startMs]) => camera(id, startMs, { pitch: [-0.7, 0.7], durationMs: 300, fadeOutMs: 80 })),
        [camera('konica_click_01', 11, { pitch: [-1, 1], gainDb: [-10, -7], durationMs: 60, fadeOutMs: 30 })],
      ],
      // A small compact SLR, light and quick.
      [
        [camera('pentax_me_shutter_01', 0, { pitch: [-0.7, 0.7], durationMs: 220, fadeOutMs: 70 })],
        [camera('yunon_shutter_02', 6, { pitch: [-1, 1], gainDb: [-8, -5], durationMs: 60, fadeOutMs: 25 })],
      ],
    ],
  },
  'camera-film-wind': {
    designs: [
      // A thumb wheel: a quick run of small clicks.
      [
        [camera('yunon_film_wind_01', 21), camera('yunon_film_wind_02', 14), camera('yunon_film_wind_03', 26)].map(take => ({ ...take, pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 60 })),
        [camera('yunon_wind_stop_01', 5, { atMs: [330, 350], gainDb: [-10, -7], durationMs: 120, fadeOutMs: 60 })],
      ],
      // The lever of an SLR: pushed round, and it springs back.
      [
        [camera('minolta_film_advance_01', 8, { durationMs: 560 }), camera('minolta_film_advance_02', 110, { durationMs: 740 })].map(take => ({ ...take, pitch: [-0.6, 0.6], highpassHz: 90, fadeOutMs: 110 })),
        [camera('konica_film_advance_01', 5, { gainDb: [-11, -8], pitch: [-2, 0], durationMs: 200, fadeOutMs: 90 })],
      ],
      // A crank on the side of an old box camera, turned slowly.
      [
        [camera('rolleiflex_film_wind_01', 330, { durationMs: 1300 }), camera('rolleiflex_film_wind_02', 20, { durationMs: 660 })].map(take => ({ ...take, pitch: [-0.6, 0.6], highpassHz: 110, fadeInMs: 2, fadeOutMs: 120 })),
        [camera('yunon_wind_stop_01', 5, { gainDb: [-12, -9], pitch: [-3, -1], durationMs: 120, fadeOutMs: 60 })],
      ],
    ],
  },

  'cash-register': {
    designs: [
      // Ka-ching: the key goes down, the bell rings and the drawer rolls out to its stop.
      [
        [till('antique_register_key_press_02', 126, { gainDb: [-3, -1], pitch: [-0.6, 0.6], durationMs: 150, fadeOutMs: 40 })],
        [till('antique_register_open_bell_01', 268, { atMs: 125, pitch: [-0.4, 0.4], durationMs: 1700, fadeOutMs: 600 })],
      ],
      // A shop till: a key, the gears run and the drawer bings open.
      [
        [till('shop_register_key_01', 44, { pitch: [-0.5, 0.5], durationMs: 190, fadeOutMs: 50 })],
        [till('shop_register_drawer_bing_01', 232, { atMs: 110, pitch: [-0.4, 0.4], durationMs: 1200, fadeOutMs: 250 })],
      ],
      // The lock lets go with a crack, the bell rings and the drawer hits its stop.
      [
        [till('receipt_register_clack_01', 84, { pitch: [-0.5, 0.5], durationMs: 660, fadeOutMs: 340 })],
        [['antique_register_bell_02', 0], ['antique_register_bell_04', 0]]
          .map(([id, startMs]) => till(id, startMs, { atMs: 4, gainDb: [-4, -2], pitch: [-0.4, 0.4], durationMs: 1260, fadeOutMs: 700 })),
      ],
    ],
  },

  'turnstile': {
    designs: [
      // A metro turnstile: the bar is pushed, the ratchet runs past and the next bar drops into place.
      [
        [gate('metro_turnstile_pass_02', 58, { pitch: [-0.5, 0.5], durationMs: 1500, fadeOutMs: 420 })],
        [['metro_turnstile_clunk_01', 40], ['metro_turnstile_clunk_03', 34], ['metro_turnstile_clunk_04', 47]]
          .map(([id, startMs]) => gate(id, startMs, { atMs: 487, gainDb: [-5, -3], pitch: [-1, 1], durationMs: 200, fadeOutMs: 90 })),
      ],
      // A tripod gate in a school hall: a click as it unlocks, then the arm slams into its stop.
      [
        [gate('school_turnstile_turn_01', 20, { pitch: [-0.5, 0.5], durationMs: 1700, fadeOutMs: 500 })],
        [gate('metro_turnstile_clunk_03', 34, { atMs: 813, gainDb: [-9, -7], pitch: [-1, 0], durationMs: 160, fadeOutMs: 80 })],
      ],
      // Someone runs through: the ratchet at full speed.
      [
        [gate('metro_turnstile_pass_05', 133, { pitch: [-0.5, 0.5], durationMs: 1400, fadeOutMs: 420 }), gate('metro_turnstile_pass_04', 132, { pitch: [-0.5, 0.5], durationMs: 1400, fadeOutMs: 420 })],
      ],
    ],
  },

  'rubber-stamp': {
    designs: [
      // A heavy traditional stamp slammed onto the desk.
      [
        [stamp('traditional_stamp_01', 28, { pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 160 })],
        [stamp('office_stamp_04', 76, { atMs: 3, gainDb: [-7, -5], pitch: [-0.6, 0.6], highpassHz: 900, durationMs: 160, fadeOutMs: 80 })],
      ],
      // An office stamp thumps onto the paper and is lifted off.
      [
        [['office_stamp_04', 76], ['office_stamp_02', 72]]
          .map(([id, startMs]) => stamp(id, startMs, { pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 90 })),
        [stamp('office_stamp_05', 100, { gainDb: [-3, -1], pitch: [-1.5, -0.5], lowpassHz: 3500, durationMs: 170, fadeOutMs: 100 })],
      ],
      // A self-inking stamp: pressed down through its spring, then it snaps back up.
      [
        [stamp('self_inking_stamp_02', 58, { pitch: [-0.5, 0.5], durationMs: 740, fadeOutMs: 90 })],
        [stamp('office_stamp_03', 87, { atMs: 56, gainDb: [-6, -4], pitch: [-0.6, 0.6], durationMs: 130, fadeOutMs: 70 })],
      ],
      // Another self-inking stamp, crunched down hard once.
      [
        [stamp('self_inking_stamp_01', 228, { pitch: [-0.5, 0.5], durationMs: 300, fadeOutMs: 90 })],
        [stamp('office_stamp_01', 67, { atMs: 50, gainDb: [-4, -2], pitch: [-0.6, 0.6], durationMs: 150, fadeOutMs: 80 })],
      ],
    ],
  },

  'pulley-squeak': {
    designs: [
      // Two pulls on the line, the wheel squealing on its dry axle.
      [
        [pulley('clothesline_pulley_pulls_01', 34, { pitch: [-0.6, 0.6], durationMs: 1400, fadeOutMs: 120 })],
        [hoist('rope_pulley_pull_01', [220, 700], { gainDb: [-17, -14], pitch: [-1, 1], durationMs: 1350, fadeInMs: 40, fadeOutMs: 200 })],
      ],
      // A fast haul: short dry barks as the line runs over the wheel.
      [
        [pulley('clothesline_pulley_squeak_05', 18, { pitch: [-0.6, 0.6], durationMs: 1600, fadeOutMs: 80 })],
        [hoist('rope_pulley_pull_01', [10, 200], { gainDb: [-17, -14], pitch: [-1, 1], durationMs: 1550, fadeInMs: 40, fadeOutMs: 200 })],
      ],
      // A rope dragged through its block, the wheel giving one long squeak on the way.
      [
        [pulley('rope_pulley_slide_01', 48, { pitch: [-0.6, 0.6], gainDb: [-3, -1], durationMs: 960, fadeInMs: 3, fadeOutMs: 60 })],
        [['clothesline_pulley_squeak_10', 20], ['clothesline_pulley_squeak_08', 440]]
          .map(([id, startMs]) => pulley(id, startMs, { atMs: [90, 140], pitch: [-0.6, 0.6], durationMs: 390, fadeInMs: 3, fadeOutMs: 60 })),
        [pulley('rope_pulley_rattle_01', 40, { atMs: [560, 620], gainDb: [-8, -5], pitch: [-1, 1], durationMs: 290, fadeOutMs: 60 })],
      ],
    ],
  },

  'kitchen-timer': {
    designs: [
      // An egg timer goes off: the bell hammered for as long as the spring lasts.
      [
        [timer('egg_timer_ring_01', 30, { durationMs: 1300, fadeInMs: 1, fadeOutMs: 160 })],
        [timer('egg_timer_ring_01', 2560, { atMs: 1143, gainDb: 0, durationMs: 2400, fadeInMs: 160, fadeOutMs: 500 })],
      ],
      // One clear ding.
      [
        [timer('kitchen_timer_ding_01', 0, { durationMs: 2300, fadeOutMs: 1500 })],
        [timer('egg_timer_bell_ding_01', 4, { gainDb: [-15, -12], highpassHz: 3000, durationMs: 900, fadeOutMs: 600 })],
      ],
      // A bright little ping.
      [
        [timer('egg_timer_bell_ding_01', 4, { durationMs: 1500, fadeOutMs: 700 })],
        [timer('kitchen_timer_ding_01', 0, { gainDb: [-14, -11], pitch: [3, 5], durationMs: 700, fadeOutMs: 450 })],
      ],
    ],
  },

  'wind-up-toy': {
    designs: [
      // Let go, it whirrs until the spring is spent.
      [[toy('noisy_wind_up_toy_whirring_01', 5700, { durationMs: 1950, fadeInMs: 6, fadeOutMs: 80 })], [toy('noisy_wind_up_toy_whirring_01', 400, { gainDb: [-12, -10], pitch: [2, 3], highpassHz: 1500, durationMs: 1500, fadeInMs: 6, fadeOutMs: 500 })]],
      // A tin toy scuttles off over the floor.
      [[toy('tin_toy_scuttling_02', 3088, { durationMs: 1700, fadeInMs: 3, fadeOutMs: 160 })], [toy('tin_toy_scuttling_01', 700, { gainDb: [-9, -7], pitch: [-1, 1], durationMs: 1500, fadeInMs: 10, fadeOutMs: 400 })]],
      // A small walking toy: quick ticks, and it stops by itself.
      [[toy('wind_up_toy_running_01', 2200, { durationMs: 2200, fadeInMs: 4, fadeOutMs: 60 })]],
    ],
  },
  'wind-up-toy-wind': {
    designs: [
      // Two turns of a noisy key.
      [
        [toy('noisy_wind_up_toy_winding_01', 651, { pitch: [-0.4, 0.4], durationMs: 960, fadeOutMs: 60 }), toy('noisy_wind_up_toy_winding_01', 1172, { pitch: [-0.4, 0.4], durationMs: 960, fadeOutMs: 60 })],
        [toy('wind_up_toy_key_turn_02', 31, { atMs: [470, 500], gainDb: [-11, -8], pitch: [-3, -1], durationMs: 420, fadeOutMs: 60 })],
      ],
      // A tin toy's key, turned twice.
      [
        [toy('tin_toy_key_turn_01', 34, { pitch: [-0.4, 0.4], durationMs: 480, fadeOutMs: 30 })],
        [toy('tin_toy_key_turn_03', 32, { atMs: [448, 464], pitch: [-0.4, 0.4], durationMs: 480, fadeOutMs: 60 })],
      ],
      // A small key, slow clicks.
      [
        [toy('wind_up_toy_key_turn_02', 31, { pitch: [-0.4, 0.4], durationMs: 420, fadeOutMs: 30 })],
        [toy('wind_up_toy_key_turn_03', 31, { atMs: [385, 398], pitch: [-0.4, 0.4], durationMs: 420, fadeOutMs: 60 })],
      ],
    ],
  },

  'vending-machine': {
    designs: [
      // A coin rolls in, a button is pressed and the can crashes into the tray.
      [
        [vend('vending_coin_drop_01', 68, { durationMs: 700, fadeOutMs: 160 })],
        [vend('vending_button_press_02', 35, { atMs: 600, gainDb: [-3, -1], durationMs: 380, fadeOutMs: 100 })],
        [vend('vending_can_drop_01', 440, { atMs: 930, durationMs: 730, fadeInMs: 20, fadeOutMs: 160 })],
      ],
      // An older snack machine: the coin drops through the slot, the works turn over and the packet falls.
      [
        [vend('snack_machine_coin_01', 46, { durationMs: 520, fadeOutMs: 60 })],
        [vend('snack_machine_mechanism_01', 82, { atMs: 470, durationMs: 940, fadeInMs: 2, fadeOutMs: 100 })],
        [vend('snack_machine_drop_01', 0, { atMs: 1320, durationMs: 540, fadeInMs: 10, fadeOutMs: 100 })],
      ],
      // A soda machine: the button clunks, the machine whirrs and the can tumbles down and rolls to the front.
      [
        [vend('coke_machine_coin_and_button_01', 532, { gainDb: [-6, -4], pitch: [-0.4, 0.4], durationMs: 540, fadeOutMs: 140 })],
        [vend('coke_machine_can_drop_01', 60, { atMs: [400, 440], pitch: [-0.4, 0.4], durationMs: 2100, fadeInMs: 60, fadeOutMs: 420 })],
      ],
    ],
  },

  'valve-wheel-turn': {
    designs: [
      // A stuck wheel jerks loose on its spindle, a blast of steam gets out, then the wheel is worked round.
      [
        [valve('leaky_pipe_valve_turn_01', 22, { durationMs: 1850, fadeOutMs: 300 })],
        [valve('old_pressure_wheel_turn_01', 24, { gainDb: [-7, -5], pitch: [-1, 1], durationMs: 660, fadeOutMs: 200 })],
        [valve('old_pressure_wheel_turn_02', 0, { atMs: [900, 960], gainDb: [-9, -7], pitch: [-1, 1], durationMs: 460, fadeInMs: 20, fadeOutMs: 160 })],
      ],
      // A big pressure wheel hauled round hand over hand, three heaves.
      [
        [{ source: 'cc0/doors-pressure-wheel/pressure_wheel_turn_a_04.flac', startMs: 8, atMs: 0, gainDb: 0, pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 170 }],
        [{ source: 'cc0/doors-pressure-wheel/pressure_wheel_turn_a_02.flac', startMs: 9, atMs: [400, 440], gainDb: [-2, 0], pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 170 }],
        [{ source: 'cc0/doors-pressure-wheel/pressure_wheel_turn_a_05.flac', startMs: 9, atMs: [820, 880], gainDb: [-1, 0], pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 170 }],
        [valve('old_pressure_wheel_turn_01', 24, { gainDb: [-9, -7], pitch: [-2, 0], durationMs: 660, fadeOutMs: 200 })],
      ],
      // An old wheel gives a little at a time, grating on its thread, then runs free.
      [
        [valve('old_pressure_wheel_turn_01', 24, { pitch: [-1, 1], durationMs: 660, fadeOutMs: 200 })],
        [valve('old_pressure_wheel_turn_03', 0, { atMs: [520, 560], gainDb: [-3, -1], pitch: [-1, 1], durationMs: 400, fadeInMs: 15, fadeOutMs: 140 })],
        [{ source: 'cc0/doors-pressure-wheel/pressure_wheel_turn_a_06.flac', startMs: 204, atMs: [960, 1010], gainDb: [-3, -1], pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 170 }],
        [{ source: 'cc0/doors-pressure-wheel/pressure_wheel_turn_a_01.flac', startMs: 9, atMs: 0, gainDb: [-5, -3], pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 170 }],
      ],
    ],
  },

  'winch': {
    loopMs: 8000,
    designs: [
      // An electric hoist lifting a load.
      [[hoist('electric_hoist_lifting_01', [0, 300], { durationMs: 9400, fadeInMs: 20, fadeOutMs: 20 })]],
      // A chain hoist worked by hand, the chain rattling through its pulley.
      // Two stretches of the same pull, so one loud clank between them does not mark the repeat.
      [
        [hoist('chain_pulley_running_01', 100, { durationMs: 7750, fadeInMs: 20, fadeOutMs: 120 })],
        [hoist('chain_pulley_running_01', 8250, { atMs: 7630, gainDb: 2.5, durationMs: 1700, fadeInMs: 120, fadeOutMs: 20 })],
      ],
      // The winding engine of a coal mine hauling the cage up the shaft.
      [[hoist('mine_winding_engine_running_01', [100, 1500], { durationMs: 9400, fadeInMs: 20, fadeOutMs: 20 })]],
    ],
  },

  'film-projector': {
    loopMs: 8000,
    designs: [
      // A cine projector: the claw pulls the film down seventeen times a second.
      [[film('cine_projector_running_01', [20, 2000], { ...steady })]],
      // A bigger projector with the film fluttering through the gate.
      [[film('film_projector_running_01', [100, 1200], { ...steady })]],
      // A Super 8 projector on the table, softer and quicker.
      [[film('super8_projector_01', [500, 3200], { ...steady })]],
    ],
  },

  'conveyor': {
    loopMs: 8000,
    designs: [
      // A print shop conveyor with parcels knocking over the rollers one after another.
      [[belt('print_shop_conveyor_items_passing_01', 1300, { ...steady, durationMs: 9400, lowpassHz: 16500 })]],
      // The same line running fast with paper on it.
      [[belt('print_shop_conveyor_running_01', [100, 3000], { ...steady })]],
      // A heavy industrial belt.
      [[belt('industrial_belt_conveyor_running_01', [100, 1800], { ...steady })]],
    ],
  },
};
