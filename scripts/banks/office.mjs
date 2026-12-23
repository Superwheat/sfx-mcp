// Office, school and desk objects: pens, paper, keyboards, cabinets, lockers and old office machines. Every sound is layered from CC0 recordings of the real objects.
const from = pack => (id, startMs, options) => ({ source: `cc0/office-${pack}/${id}.flac`, startMs, ...options });
const lib = (id, startMs, options) => ({ source: `cc0/${id}.flac`, startMs, ...options });
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));
const bed = (loopMs, pool, settings) => all(pool, { durationMs: loopMs + 1000, fadeInMs: 20, fadeOutMs: 20, ...settings });
// Takes cut on their contact: name_01 … name_0n, all starting 4 ms before it.
const takes = (of, name, numbers, settings, startMs = 6) => numbers.map(n => of(`${name}_${String(n).padStart(2, '0')}`, startMs, settings));

const pen = from('pen'), marker = from('marker'), gavel = from('gavel'), clapper = from('clapperboard'), locker = from('locker'), typing = from('typing');
const cutter = from('paper-cutter'), scissors = from('scissors'), book = from('book-flip'), cabinet = from('filing-cabinet'), slide = from('slide-projector');
const shredder = from('shredder'), mask = from('respirator'), bell = from('school-bell'), coin = from('coin-spin'), fold = from('paper-fold'), news = from('newspaper');
const bubble = from('bubble-wrap'), copier = from('photocopier'), receipt = from('receipt-printer'), vhs = from('vhs'), pencil = from('pencil'), magnet = from('magnet');
const glasses = from('glasses-case'), cuff = from('blood-pressure-cuff');
const staple = from('staple-gun'), tray = from('disc-tray'), floppy = from('floppy-disk');
const calc = from('calculator'), rubber = from('eraser'), scan = from('scanner'), usb = from('usb');
const laptop = from('laptop'), binder = from('binder');

const stack = from('paper-stack'), chair = from('chair'), brief = from('briefcase'), bulb = from('light-bulb'), board = from('whiteboard'), watch = from('stopwatch');
const card = from('card-swipe'), foam = from('styrofoam');
export default {
  // ---- on the desk ----
  'pen-click': { designs: [
    // A retractable pen, very close: down, and back up as the thumb lets go.
    [takes(pen, 'pen_c414_press', [1, 2, 3, 4, 5], { gainDb: 0, pitch: [-1, 0.4], durationMs: 110, fadeOutMs: 40 }),
      takes(pen, 'pen_c414_release', [1, 2, 3, 4, 5], { gainDb: [-1, 0], pitch: [-1, 0.4], atMs: [145, 185], durationMs: 140, fadeOutMs: 60 }),
      takes(pen, 'pen_thumb_press', [1, 3, 4, 5], { gainDb: -3, pitch: [-1.5, 0], durationMs: 130, fadeOutMs: 60 })],
    // A chunkier pen with a stiffer spring.
    [takes(pen, 'pen_thumb_press', [1, 3, 5, 8], { gainDb: 0, pitch: [-1, 0.5], durationMs: 130, fadeOutMs: 60 }),
      takes(pen, 'pen_thumb_release', [2, 3, 4, 5, 6], { gainDb: [-2, -0.5], pitch: [-1, 0.5], atMs: [170, 215], durationMs: 170, fadeOutMs: 80 }),
      takes(pen, 'pen_desk_press', [1, 2, 4], { gainDb: -6, pitch: [-1, 1], durationMs: 90, fadeOutMs: 50 })],
    // A cheap plastic ballpoint: a loose, springy in and out.
    [[pen('pen_springy_in_out_01', 60, { pitch: [-0.5, 0.8], durationMs: 420, fadeOutMs: 120 }), pen('pen_springy_in_out_01', 60, { pitch: [1, 2], durationMs: 400, fadeOutMs: 120 })],
      takes(pen, 'pen_desk_press', [1, 4, 6], { gainDb: -7, highpassHz: 900, durationMs: 60, fadeOutMs: 30 }),
      takes(pen, 'pen_c414_release', [1, 3, 5], { gainDb: -9, highpassHz: 900, atMs: 214, durationMs: 80, fadeOutMs: 40 })],
    // A slim metal pen: a dry tick down, a dry tick up.
    [takes(pen, 'pen_desk_press', [1, 2, 3, 4], { gainDb: 0, pitch: [-0.5, 1], durationMs: 100, fadeOutMs: 40 }),
      takes(pen, 'pen_desk_release', [1, 2, 3, 5], { gainDb: [-2, 0], pitch: [-0.5, 1], atMs: [160, 205], durationMs: 150, fadeOutMs: 60 }),
      takes(pen, 'pen_c414_press', [2, 3, 4], { gainDb: -6, pitch: [1, 2], highpassHz: 1200, durationMs: 60, fadeOutMs: 30 })],
  ] },
  'marker-cap': { designs: [
    // The cap of a fat marker snaps on.
    [takes(marker, 'marker_cap_on', [1, 2], { gainDb: 0, pitch: [-1, 1], durationMs: 170, fadeOutMs: 80 }),
      takes(marker, 'pen_cap_on', [2, 3, 4], { gainDb: -7, pitch: [-1, 1], highpassHz: 900, durationMs: 90, fadeOutMs: 50 })],
    // A permanent marker: the rim slides on, then the cap seats.
    [[marker('permanent_marker_cap_03', 1), marker('permanent_marker_cap_04', 1), marker('permanent_marker_cap_05', 1), marker('permanent_marker_cap_06', 1)].map(l => ({ ...l, gainDb: 0, pitch: [-0.5, 1], durationMs: 190, fadeOutMs: 90 })),
      takes(marker, 'pen_cap_on', [1, 2, 3], { gainDb: -6, pitch: [-1.5, 0], atMs: 58, durationMs: 120, fadeOutMs: 70 })],
    // A highlighter closed with one hard push.
    [[marker('highlighter_cap_on_01', 6, { pitch: [-0.8, 0.8] }), marker('highlighter_click_on_01', 6, { pitch: [-0.8, 0.8] }), marker('marker_lid_on_01', 6, { pitch: [-0.8, 0.8] })].map(l => ({ ...l, gainDb: 0, durationMs: 200, fadeOutMs: 100 })),
      takes(marker, 'marker_cap_on', [1, 2], { gainDb: -7, pitch: [0, 1.5], highpassHz: 1500, durationMs: 90, fadeOutMs: 50 })],
    // A felt-tip pen: a light click over the edge, then a snap.
    [takes(marker, 'pen_cap_edge', [1, 2], { gainDb: -8, pitch: [-0.5, 1], durationMs: 100, fadeOutMs: 40 }),
      takes(marker, 'pen_cap_on', [1, 2], { gainDb: 0, pitch: [-0.5, 1], atMs: [95, 130], durationMs: 190, fadeOutMs: 100 }),
      takes(marker, 'marker_cap_on', [1, 2], { gainDb: -9, highpassHz: 2000, atMs: 112, durationMs: 60, fadeOutMs: 30 })],
  ] },
  'pencil-snap': { designs: [
    // Snapped in half with one sharp crack.
    [[pencil('pencil_break_01', 6, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 480, fadeOutMs: 220 })],
      [pencil('pencil_snap_01', 6, { gainDb: -7, pitch: [-0.4, 0.8], durationMs: 260, fadeOutMs: 140 }), pencil('pencil_break_rough_01', 5, { gainDb: -8, durationMs: 120, fadeOutMs: 60 })]],
    // A dry double crack, the wood giving way and the lead after it.
    [[pencil('pencil_break_02', 6, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 340, fadeOutMs: 150 })],
      [pencil('pencil_snap_02', 6, { gainDb: -5, pitch: [-0.6, 0.6], durationMs: 60, fadeOutMs: 30 }), pencil('pencil_break_03', 6, { gainDb: -3, pitch: [-0.4, 0.8], durationMs: 200, fadeOutMs: 120 })],
      [pencil('pencil_break_01', 6, { gainDb: -5, pitch: [0, 1], durationMs: 200, fadeOutMs: 130 })]],
    // It creaks, splinters, and breaks.
    [[pencil('pencil_break_creak_01', 18, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 560, fadeOutMs: 200 })],
      [pencil('pencil_snap_01', 6, { gainDb: -3, pitch: [-0.6, 0.6], atMs: 224, durationMs: 320, fadeOutMs: 180 }), pencil('pencil_break_01', 6, { gainDb: -4, pitch: [-0.6, 0.6], atMs: 224, durationMs: 320, fadeOutMs: 180 })]],
    // A short, hard snap.
    [[pencil('pencil_snap_01', 6, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 380, fadeOutMs: 180 })],
      [pencil('pencil_break_03', 6, { gainDb: -5, pitch: [-0.4, 0.8], durationMs: 220, fadeOutMs: 130 }), pencil('pencil_break_02', 6, { gainDb: -6, pitch: [-0.4, 0.8], durationMs: 100, fadeOutMs: 60 })]],
  ] },
  'eraser-rub': { designs: [
    // Slow, firm strokes of a rubber over paper.
    [[rubber('eraser_strokes_slow_02', 0, { gainDb: 0 }), rubber('eraser_strokes_slow_01', 0, { gainDb: 0 }), rubber('eraser_strokes_slow_02', 1200, { gainDb: 0 })].map(l => ({ ...l, pitch: [-0.8, 0.4], durationMs: 1650, fadeInMs: 3, fadeOutMs: 90 })),
      [rubber('eraser_pencil_line_01', 4, { gainDb: -8, durationMs: 1500, fadeOutMs: 200 })]],
    // Quick back and forth over one word.
    [[rubber('eraser_strokes_fast_01', 4, { gainDb: 0 }), rubber('eraser_strokes_fast_01', 1060, { gainDb: 0 }), rubber('eraser_strokes_fast_02', 2, { gainDb: 0 })].map(l => ({ ...l, pitch: [-0.4, 0.8], durationMs: 1250, fadeInMs: 3, fadeOutMs: 70 })),
      [rubber('eraser_strokes_slow_01', 0, { gainDb: -9, durationMs: 1200, fadeOutMs: 200 })]],
    // Even rubbing, getting a little harder.
    [[rubber('eraser_strokes_01', 0, { gainDb: 0 }), rubber('eraser_strokes_02', 4, { gainDb: 0 }), rubber('eraser_strokes_02', 1070, { gainDb: 0 })].map(l => ({ ...l, pitch: [-1.2, 0], durationMs: 1420, fadeInMs: 3, fadeOutMs: 80 })),
      [rubber('eraser_pencil_line_01', 380, { gainDb: -6, durationMs: 1300, fadeOutMs: 200 })]],
  ] },
  'pencil-sharpener': { designs: [
    // A hand-cranked sharpener on the wall: the cutters grind round and the crank is let go.
    [[pencil('crank_sharpener_01', 76, { gainDb: 0, durationMs: 2700 }), pencil('crank_sharpener_02', 830, { gainDb: 0, durationMs: 2050 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeInMs: 4, fadeOutMs: 220 })),
      [pencil('crank_sharpener_04', 80, { gainDb: -7, highpassHz: 400, durationMs: 1450, fadeOutMs: 250 })]],
    // A little plastic sharpener, twisted by hand in three turns.
    [[pencil('hand_sharpener_twists_02', 40, { gainDb: 0, highpassHz: 260, durationMs: 1550, pitch: [-0.8, 0.8], fadeOutMs: 180 })],
      [pencil('hand_sharpener_twists_01', 90, { gainDb: -3, highpassHz: 260, atMs: [860, 1000], durationMs: 700, fadeInMs: 10, fadeOutMs: 180 })]],
    // An old desk sharpener with loose, clattering gears.
    [[pencil('crank_sharpener_05', 78, { gainDb: 0, durationMs: 2150 }), pencil('crank_sharpener_06', 190, { gainDb: 0, durationMs: 2400 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeOutMs: 200 })),
      [pencil('crank_sharpener_01', 300, { gainDb: -6, highpassHz: 300, durationMs: 1900, fadeInMs: 30, fadeOutMs: 400 })]],
  ] },
  'pencil-sharpener-electric': (() => {
    // The motor takes the pencil, and winds down when it is pulled out: both from one recording, joined while it runs.
    const run = (letter, startMs, endMs, pick = [1]) => [
      pick.map(n => pencil(`electric_sharpener_start_${letter}_0${n}`, startMs, { gainDb: 0, durationMs: 1500, fadeInMs: 5, fadeOutMs: 260 })),
      pick.map(n => pencil(`electric_sharpener_end_${letter}_0${n}`, endMs, { gainDb: 0, atMs: 1250, durationMs: 1900, fadeInMs: 250, fadeOutMs: 200 }))];
    return { designs: [
      // Switched on, the pencil bites, and it whirs to a stop.
      [...run('c', 45, 500), [pencil('electric_sharpener_04', 128, { gainDb: -9, highpassHz: 700, atMs: 400, durationMs: 1100, fadeOutMs: 250 })]],
      // A small classroom sharpener that rattles the pencil.
      [...run('b', 130, 330, [1, 2]), [pencil('electric_sharpener_02', 0, { gainDb: -9, highpassHz: 700, atMs: 420, durationMs: 1200, fadeInMs: 30, fadeOutMs: 250 })]],
      // A heavy desktop one with a deep grind.
      [...run('a', 35, 260), [pencil('electric_sharpener_05', 140, { gainDb: -8, highpassHz: 700, atMs: 150, durationMs: 1500, fadeInMs: 20, fadeOutMs: 300 })]],
      // A tiny battery one, straining a little.
      [[pencil('electric_sharpener_small_01', 40, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 2300, fadeInMs: 8, fadeOutMs: 200 })],
        [pencil('electric_sharpener_03', 14, { gainDb: -8, highpassHz: 700, durationMs: 1500, fadeInMs: 20, fadeOutMs: 400 })]],
      // A quick touch-up: in and out.
      [[pencil('electric_sharpener_02', 0, { gainDb: 0, durationMs: 1560 }), pencil('electric_sharpener_03', 14, { gainDb: 0, durationMs: 1580 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeOutMs: 100 })),
        [pencil('electric_sharpener_04', 128, { gainDb: -7, highpassHz: 700, durationMs: 1250, fadeOutMs: 250 })]],
    ] };
  })(),
  'scissors-cut-paper': { designs: [
    // One long cut through a sheet, ending in a snick.
    [[[1, 90], [3, 60]].map(([n, at]) => scissors(`scissors_cut_copy_paper_0${n}`, at, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 620, fadeInMs: 5, fadeOutMs: 170 })),
      [scissors('scissors_cut_sheet_01', 10, { gainDb: -7, durationMs: 420, fadeInMs: 20, fadeOutMs: 160 })]],
    // A firm snip: the blades close on the paper and open again.
    [[[1, 40], [2, 38], [3, 62], [4, 52], [6, 40], [7, 34]].map(([n, at]) => scissors(`scissors_cut_long_0${n}`, at, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 470, fadeOutMs: 160 })),
      [scissors('scissors_cut_sheet_01', 10, { gainDb: -6, durationMs: 330, fadeOutMs: 140 })]],
    // Two quick cuts.
    [takes(scissors, 'scissors_quick_snip', [1, 4], { gainDb: 0, pitch: [-0.6, 0.6], highpassHz: 150, durationMs: 215, fadeOutMs: 90 }),
      takes(scissors, 'scissors_quick_snip', [2, 3], { gainDb: -1, pitch: [-0.6, 0.6], highpassHz: 150, atMs: [270, 330], durationMs: 205, fadeOutMs: 90 }),
      [scissors('scissors_cut_copy_paper_04', 60, { gainDb: -8, durationMs: 520, fadeInMs: 15, fadeOutMs: 180 })]],
    // A slow, careful cut along a line.
    [[scissors('scissors_cut_sheet_01', 10, { gainDb: 0, durationMs: 800 }), scissors('scissors_cut_copy_paper_02', 30, { gainDb: 0, durationMs: 600 })].map(l => ({ ...l, pitch: [-0.6, 0.6], fadeInMs: 4, fadeOutMs: 160 })),
      takes(scissors, 'scissors_snip_sheet', [1, 2, 4], { gainDb: -7, pitch: [-1, 1], durationMs: 400, fadeOutMs: 160 }, 8)],
  ] },
  'paper-cutter': { designs: [
    // A guillotine: the blade shears through the sheets and thuds onto the table.
    [[cutter('guillotine_chop_01', 230, { gainDb: 0, durationMs: 600 }), cutter('guillotine_chop_04', 190, { gainDb: 0, durationMs: 590 })].map(l => ({ ...l, pitch: [-0.5, 0.5], highpassHz: 60, fadeInMs: 6, fadeOutMs: 180 })),
      [cutter('guillotine_slice_01', 340, { gainDb: -7, highpassHz: 300, atMs: 80, durationMs: 170, fadeInMs: 20, fadeOutMs: 30 })]],
    // A long arm brought down fast.
    [[cutter('guillotine_slice_01', 170, { gainDb: 0, durationMs: 345 }), cutter('guillotine_slice_02', 815, { gainDb: 0, durationMs: 345 })].map(l => ({ ...l, pitch: [-0.5, 0.5], highpassHz: 90, fadeInMs: 12, fadeOutMs: 20 })),
      takes(cutter, 'trimmer_lid_close', [1, 3], { gainDb: -2, pitch: [-2, -1], atMs: 330, durationMs: 300, fadeOutMs: 160 })],
    // The blade of a small trimmer runs down the ruler, then the guard snaps back.
    [takes(cutter, 'paper_trimmer_slice', [1, 2], { gainDb: -1, pitch: [-0.6, 0.6], fadeInMs: 110, durationMs: 560, fadeOutMs: 200 }, 60),
      takes(cutter, 'trimmer_lid_close', [2, 3, 4], { gainDb: 0, pitch: [-0.6, 0.6], atMs: [430, 490], durationMs: 330, fadeOutMs: 160 })],
  ] },
  'staple-gun': { designs: [
    // The spring slams a staple into wood, then the handle comes back up.
    [takes(staple, 'staple_gun_shot', [1, 2, 3, 4], { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 790, fadeOutMs: 160 }),
      [staple('heavy_staple_gun_01', 118, { gainDb: -5, pitch: [-1, 1], durationMs: 220, fadeOutMs: 130 })]],
    // A light tacker: one hard, bright snap.
    [[staple('staple_gun_snap_01', 6, { durationMs: 320 }), staple('staple_gun_snap_03', 6, { durationMs: 280 })].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.6], fadeOutMs: 140 })),
      takes(staple, 'staple_gun_shot', [1, 2, 3], { gainDb: -6, pitch: [0, 1.5], durationMs: 180, fadeOutMs: 110 })],
    // A big upholstery gun: the trigger gives, then it fires.
    [[staple('heavy_staple_gun_01', 25, { gainDb: 0, pitch: [-0.8, 0] }), staple('heavy_staple_gun_01', 25, { gainDb: 0, pitch: [0.4, 1.2] })].map(l => ({ ...l, durationMs: 400, fadeOutMs: 180 })),
      [staple('staple_gun_snap_01', 6), staple('staple_gun_snap_03', 6)].map(l => ({ ...l, gainDb: -6, pitch: [-1, 1], atMs: 92, durationMs: 200, fadeOutMs: 120 }))],
  ] },
  'binder-rings': { designs: [
    // The metal rings snap shut.
    [[binder('binder_rings_snap_01', 4, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 400, fadeOutMs: 200 }), binder('binder_rings_snap_02', 4, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 400, fadeOutMs: 200 })],
      [binder('binder_rings_open_01', 6, { gainDb: -7, pitch: [0.4, 1.4], durationMs: 250, fadeOutMs: 150 })]],
    // Popped open with the tabs.
    [[binder('binder_rings_open_02', 0, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 480, fadeOutMs: 200 })],
      [binder('binder_rings_snap_02', 4, { gainDb: -8, pitch: [-1, 0], atMs: [66, 68], durationMs: 260, fadeOutMs: 160 })]],
    // Open, and shut again on the new page.
    [[binder('binder_rings_open_01', 6, { gainDb: -2, pitch: [-0.6, 0.6], durationMs: 330, fadeOutMs: 160 })],
      [binder('binder_rings_snap_01', 4, { gainDb: 0, pitch: [-0.6, 0.6], atMs: [400, 520], durationMs: 400, fadeOutMs: 200 })]],
  ] },
  'magnet-snap': { designs: [
    // Two strong magnets leap together and chatter for an instant.
    [takes(magnet, 'magnet_click', [1, 2, 4, 5], { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 290, fadeOutMs: 130 }),
      takes(magnet, 'magnet_on_board', [4, 6], { gainDb: -8, durationMs: 220, fadeOutMs: 120 })],
    // A magnet slaps onto a steel board.
    [takes(magnet, 'magnet_on_board', [5, 6], { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 245, fadeOutMs: 120 }),
      takes(magnet, 'magnet_clack', [1, 6], { gainDb: -4, pitch: [0.5, 1.5], durationMs: 200, fadeOutMs: 120 })],
    // Small steel-hard magnets clack shut.
    [takes(magnet, 'magnet_clack', [2, 3, 5], { gainDb: 0, pitch: [-0.6, 0.8], durationMs: 240, fadeOutMs: 130 }),
      [[1, 0], [2, 1], [3, 81]].map(([n, at]) => magnet(`magnet_ball_click_0${n}`, at, { gainDb: -3, pitch: [-0.6, 0.6], durationMs: 82, fadeOutMs: 40 }))],
    // Toy magnets click together in the hand.
    [[[1, 0], [2, 1], [4, 5]].map(([n, at]) => magnet(`magnet_ball_click_0${n}`, at, { gainDb: 0, pitch: [-0.8, 0.6], durationMs: 140, fadeOutMs: 60 })),
      takes(magnet, 'magnet_click', [3, 4], { gainDb: -9, pitch: [0, 1], durationMs: 200, fadeOutMs: 120 })],
  ] },
  'calculator': { designs: [
    // Four figures on an old desk calculator, a beat, then the total.
    [[['01', 8, 790], ['02', 4, 620], ['04', 6, 560]].map(([n, at, ms]) => calc(`old_calculator_entry_${n}`, at, { gainDb: -1, pitch: [-0.4, 0.4], durationMs: ms, fadeOutMs: 60 })),
      takes(calc, 'old_calculator_key', [1, 2, 3, 4, 5], { gainDb: 0, pitch: [-0.8, 0], atMs: [860, 1020], durationMs: 180, fadeOutMs: 90 })].map(p => p.flat()),
    // A slim pocket calculator, tapped quickly.
    [[calc('pocket_calculator_entry_01', 2, { durationMs: 560 }), calc('pocket_calculator_entry_02', 6, { durationMs: 520 })].map(l => ({ ...l, gainDb: -1, pitch: [-0.4, 0.6], fadeOutMs: 60 })),
      takes(calc, 'pocket_calculator_key', [1, 2, 3, 4], { gainDb: 0, pitch: [-0.6, 0.4], atMs: [660, 800], durationMs: 210, fadeOutMs: 100 })],
    // Two hard presses and a pause: someone adding up slowly.
    [takes(calc, 'old_calculator_key', [2, 3, 5], { gainDb: -1, pitch: [-1.5, -0.6], durationMs: 200, fadeOutMs: 90 }),
      takes(calc, 'old_calculator_key', [1, 4], { gainDb: -2, pitch: [-1.5, -0.6], atMs: [330, 420], durationMs: 170, fadeOutMs: 80 }),
      takes(calc, 'pocket_calculator_key', [1, 2, 3], { gainDb: 0, pitch: [-2, -1], atMs: [820, 960], durationMs: 220, fadeOutMs: 100 })],
  ] },
  'coin-spin': { designs: [
    // A coin flicked into a spin on an oak table: it hums round, leans and drops flat.
    [[coin('coin_spin_table_02', 6, { gainDb: -3, durationMs: 330, fadeOutMs: 30 }), coin('coin_spin_table_03', 6, { gainDb: -3, durationMs: 330, fadeOutMs: 30 })],
      [coin('coin_spin_table_02', 316, { atMs: 310, durationMs: 3300 }), coin('coin_spin_table_03', 316, { atMs: 310, durationMs: 3330 }), coin('coin_spin_table_01', 740, { atMs: 310, durationMs: 3420 })].map(l => ({ ...l, gainDb: 0, pitch: [-0.4, 0.4], fadeInMs: 20, fadeOutMs: 60 })),
      [coin('large_coin_settle_02', 1300, { gainDb: -8, atMs: 1100, fadeInMs: 500, durationMs: 2300, fadeOutMs: 60 })]],
    // A big heavy coin, wobbling faster and faster until it stops.
    [[coin('large_coin_spin_01', 6, { pitch: [-0.6, 0.4], durationMs: 3650, fadeOutMs: 60 }), coin('large_coin_spin_02', 4, { pitch: [-0.4, 0.6], durationMs: 4150, fadeOutMs: 60 })],
      [coin('coin_spin_table_02', 6, { gainDb: -8, durationMs: 700, fadeOutMs: 500 }), coin('coin_spin_table_03', 6, { gainDb: -8, durationMs: 700, fadeOutMs: 500 })]],
    // A coin rattling round on a desk.
    [[coin('coin_spin_desk_01', 20, { gainDb: 0, pitch: [-0.8, 0] }), coin('coin_spin_desk_01', 20, { gainDb: 0, pitch: [0.4, 1.2] })].map(l => ({ ...l, durationMs: 3300, fadeOutMs: 120 })),
      [coin('coin_spin_table_01', 6, { gainDb: -6, durationMs: 1400, fadeOutMs: 900 })]],
  ] },
  // ---- paper ----
  'paper-fold': { designs: [
    // A sheet turned over on itself, then a thumb run along the crease.
    [[2, 7, 6].map(n => fold(`paper_fold_close_0${n}`, 20, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1050, fadeOutMs: 160 })).flat(),
      [fold('paper_crease_02', 90, { gainDb: -3, atMs: [960, 1040], durationMs: 560, fadeOutMs: 120 }), fold('paper_crease_01', 14, { gainDb: -4, atMs: [980, 1060], durationMs: 380, fadeOutMs: 100 })]],
    // Stiffer paper, folded in two quick moves.
    [[fold('paper_fold_rustle_01', 34), fold('paper_fold_rustle_03', 84), fold('paper_fold_rustle_04', 98)].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.6], durationMs: 880, fadeOutMs: 140 })),
      [fold('paper_crease_04', 0, { gainDb: -3, atMs: [770, 820], durationMs: 370, fadeOutMs: 90 }), fold('paper_crease_01', 14, { gainDb: -3, atMs: [770, 820], durationMs: 380, fadeOutMs: 100 })],
      [fold('paper_fold_close_03', 40, { gainDb: -8, durationMs: 800, fadeOutMs: 200 })]],
    // A letter folded in one slow, careful go.
    [[fold('paper_fold_01', 44, { gainDb: 0 }), fold('paper_fold_01', 1180, { gainDb: 0 })].map(l => ({ ...l, pitch: [-0.6, 0.6], durationMs: 1450, fadeOutMs: 180 })),
      [4, 5].map(n => fold(`paper_fold_close_0${n}`, 20, { gainDb: -5, durationMs: 1350, fadeOutMs: 250 }))],
  ] },
  'paper-stack-tap': { designs: [
    // A pile of sheets tapped on the desk three times to square it up.
    [takes(stack, 'stack_tap', [4, 1, 8], { gainDb: -1, pitch: [-0.6, 0.6], durationMs: 300, fadeOutMs: 140 }),
      takes(stack, 'stack_tap', [3, 7, 11], { gainDb: -1, pitch: [-0.6, 0.6], atMs: [300, 350], durationMs: 300, fadeOutMs: 140 }),
      takes(stack, 'stack_tap', [5, 6], { gainDb: 0, pitch: [-0.6, 0.6], atMs: [650, 720], durationMs: 420, fadeOutMs: 180 }),
      [stack('stack_tap_group_03', 780, { gainDb: -14, durationMs: 1050, fadeInMs: 60, fadeOutMs: 350 })]],
    // The sheets rustle straight between four quick taps.
    [[stack('stack_tap_group_01', 16, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1350, fadeOutMs: 250 }), stack('stack_tap_group_02', 368, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1200, fadeOutMs: 250 })],
      takes(stack, 'stack_tap', [2, 8], { gainDb: -5, durationMs: 230, fadeOutMs: 120 })],
    // Shuffled together, then knocked level.
    [[stack('stack_tap_group_05', 6, { gainDb: -1, pitch: [-0.6, 0.6], durationMs: 1250, fadeOutMs: 250 }), stack('stack_tap_group_04', 376, { gainDb: -1, pitch: [-0.6, 0.6], durationMs: 1160, fadeOutMs: 200 })],
      takes(stack, 'stack_tap', [9, 8, 7], { gainDb: 0, pitch: [-0.6, 0.6], atMs: [1080, 1160], durationMs: 280, fadeOutMs: 140 })],
  ] },
  'newspaper-rustle': { designs: [
    // A broadsheet opened wide with both hands.
    [[news('newspaper_open_01', 10, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1450, fadeOutMs: 200 })],
      [news('newspaper_unfold_01', 184, { gainDb: -7, atMs: [120, 260], durationMs: 1300, fadeOutMs: 250 })]],
    // The paper folded shut and shaken straight.
    [[news('newspaper_close_01', 100, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1450, fadeOutMs: 200 })],
      [news('newspaper_open_01', 460, { gainDb: -8, atMs: [200, 420], durationMs: 900, fadeOutMs: 250 })]],
    // A page turned over slowly.
    [[news('newspaper_unfold_01', 196, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1500, fadeOutMs: 250 })],
      [news('newspaper_close_01', 640, { gainDb: -8, atMs: [120, 300], durationMs: 900, fadeOutMs: 250 })]],
  ] },
  'book-flip': { designs: [
    // A thumb lets the pages of a paperback run past.
    [[book('page_riffle_01', 6, { durationMs: 1560 }), book('page_riffle_03', 4, { durationMs: 980 }), book('page_riffle_02', 4, { durationMs: 1340 })].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.6], fadeOutMs: 120 })),
      takes(book, 'page_thumb', [1, 4], { gainDb: -9, pitch: [0, 1], durationMs: 700, fadeOutMs: 250 }, 10)],
    // A quick flick through a thick book.
    [[book('page_thumb_02', 16, { durationMs: 540 }), book('page_thumb_03', 20, { durationMs: 1300 }), book('page_thumb_01', 6, { durationMs: 860 })].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.6], fadeOutMs: 140 })),
      [book('page_riffle_04', 4, { gainDb: -7, durationMs: 520, fadeOutMs: 200 }), book('page_riffle_07', 4, { gainDb: -7, durationMs: 520, fadeOutMs: 200 })]],
    // The whole book riffled end to end under one thumb, softly.
    [[book('page_riffle_05', 0, { durationMs: 880 }), book('page_riffle_06', 0, { durationMs: 860 })].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.8], fadeOutMs: 120 })),
      [book('page_riffle_04', 4, { gainDb: -8, durationMs: 640, fadeOutMs: 200 }), book('page_riffle_03', 300, { gainDb: -8, durationMs: 640, fadeOutMs: 200 })]],
  ] },
  'bubble-wrap-pop': { designs: [
    // One bubble pressed until it bursts, right at the ear.
    [[bubble('bubble_pop_studio_01', 0, { pitch: [-0.8, 0] }), bubble('bubble_pop_studio_01', 0, { pitch: [0.4, 1.4] })].map(l => ({ ...l, gainDb: 0, durationMs: 160, fadeOutMs: 100 })),
      takes((id, s, o) => lib(`edits-bubble-wrap/${id}`, s, o), 'bubble_wrap_pop', [1, 3, 4, 10], { gainDb: -5, pitch: [-1, 1], durationMs: 75, fadeOutMs: 30 }, 5)],
    // A small, sharp pop with the film still crackling.
    [[bubble('bubble_pop_sheet_01', 6), bubble('bubble_pop_sheet_04', 6), bubble('bubble_pop_sheet_03', 25), bubble('bubble_pop_sheet_08', 42)].map(l => ({ ...l, gainDb: 0, pitch: [-0.8, 0.8], durationMs: 95, fadeOutMs: 45 })),
      takes(bubble, 'bubble_pop_crinkly', [1, 7, 8], { gainDb: -7, pitch: [0, 1.5], durationMs: 80, fadeOutMs: 40 })],
    // A bigger, rounder bubble.
    [takes(bubble, 'bubble_pop_crinkly', [3, 6, 8, 9], { gainDb: 0, pitch: [-2, -0.5], durationMs: 170, fadeOutMs: 90 }),
      [bubble('bubble_pop_sheet_05', 6), bubble('bubble_pop_sheet_04', 6)].map(l => ({ ...l, gainDb: -4, pitch: [-3, -2], durationMs: 130, fadeOutMs: 70 }))],
  ] },
  'styrofoam-squeak': { designs: [
    // One long squeak, sliding up and down as two pieces rub together.
    [[foam('styrofoam_squeak_01', 60, { gainDb: 0, durationMs: 1150 }), foam('styrofoam_squeak_01', 420, { gainDb: 0, durationMs: 1250 })].map(l => ({ ...l, pitch: [-0.8, 0.6], highpassHz: 250, fadeInMs: 10, fadeOutMs: 130 })),
      [foam('styrofoam_rub_02', 40, { gainDb: -7, durationMs: 1050, fadeInMs: 20, fadeOutMs: 250 }), foam('styrofoam_rub_01', 30, { gainDb: -7, durationMs: 1050, fadeInMs: 20, fadeOutMs: 250 })]],
    // Quick back-and-forth squeaks, pulled out of a tight box.
    [[foam('styrofoam_squeak_02', 60, { gainDb: 0, pitch: [-0.8, 0.6], highpassHz: 250, fadeInMs: 10, durationMs: 1300, fadeOutMs: 130 })],
      [foam('styrofoam_scratch_03', 40, { gainDb: -5, durationMs: 850, fadeOutMs: 200 }), foam('styrofoam_scratch_01', 20, { gainDb: -5, durationMs: 900, fadeOutMs: 200 })]],
    // A dry, crunchy rub with a squeak under it.
    [[foam('styrofoam_crunch_01', 900, { gainDb: -2, durationMs: 1200 }), foam('styrofoam_scratch_01', 10, { gainDb: -2, durationMs: 940 })].map(l => ({ ...l, pitch: [-0.8, 0.6], fadeInMs: 6, fadeOutMs: 150 })),
      [foam('styrofoam_squeak_03', 300, { gainDb: 3, highpassHz: 250, durationMs: 950, fadeInMs: 40, fadeOutMs: 250 }), foam('styrofoam_squeak_03', 1500, { gainDb: 3, highpassHz: 250, durationMs: 950, fadeInMs: 40, fadeOutMs: 250 })]],
  ] },
  // ---- keyboards and computers ----
  'keyboard-typing': { loopMs: 12000, designs: [
    // An even typist on a desktop keyboard, with the space bar between words.
    [bed(12000, [typing('steady_typing_01', 0), typing('steady_typing_01', 30, { pitch: [-0.7, -0.4] })], { gainDb: 0 }),
      takes(typing, 'space_bar', [1, 3, 4], { gainDb: -11, atMs: [1500, 3200], durationMs: 200, fadeOutMs: 90 }),
      takes(typing, 'space_bar', [2, 7, 8], { gainDb: -11, atMs: [6000, 8800], durationMs: 200, fadeOutMs: 90 })],
    // Fast bursts on a mechanical keyboard.
    [[typing('mechanical_typing_02', 0, { gainDb: 0, durationMs: 5830 })],
      [typing('mechanical_typing_03', 0, { gainDb: 0, atMs: 5770, durationMs: 4060 })],
      [typing('mechanical_typing_01', 0, { gainDb: -2, atMs: 9780, durationMs: 2130 })],
      [typing('mechanical_typing_04', 0, { gainDb: -2, atMs: 11850, durationMs: 1940 })]].map(pool => all(pool, { fadeInMs: 20, fadeOutMs: 40, pitch: [-0.3, 0.3] })),
    // A quick, soft office keyboard that hardly stops.
    [bed(12000, [typing('fast_typing_01', 0), typing('fast_typing_01', 900), typing('fast_typing_02', 0), typing('fast_typing_03', 0), typing('fast_typing_03', 900)], { gainDb: 0 }),
      takes(typing, 'space_bar', [3, 4, 6], { gainDb: -8, atMs: [2500, 9000], durationMs: 200, fadeOutMs: 90 })],
    // Light, unhurried typing on a flat keyboard.
    [bed(12000, [typing('light_typing_01', 0), typing('light_typing_01', 900), typing('light_typing_02', 0), typing('light_typing_02', 900), typing('light_typing_03', 0)], { gainDb: 0 }),
      takes(typing, 'enter_key', [1, 3, 4], { gainDb: -11, atMs: [4000, 10500], durationMs: 200, fadeOutMs: 90 })],
    // The mechanical keyboard again: a slow start, then a long run.
    [[typing('mechanical_typing_04', 0, { gainDb: -1, durationMs: 1940 })],
      [typing('mechanical_typing_02', 0, { gainDb: 0, atMs: 1900, durationMs: 5830 })],
      [typing('mechanical_typing_01', 0, { gainDb: -2, atMs: 7680, durationMs: 2130 })],
      [typing('mechanical_typing_03', 0, { gainDb: 0, atMs: 9760, durationMs: 4060 })]].map(pool => all(pool, { fadeInMs: 20, fadeOutMs: 40, pitch: [-0.9, -0.4] })),
  ] },
  'keyboard-spacebar': { designs: [
    // A thumb on a wide key: a hollow clack, and the key coming back up.
    [takes(typing, 'space_bar', [1, 3, 4, 6, 7], { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 240, fadeOutMs: 100 }),
      takes(typing, 'mechanical_key', [2, 3], { gainDb: -4, pitch: [-2, -0.5], durationMs: 90, fadeOutMs: 50 }, 0)],
    // Slammed: a hard crack and a loud key coming back.
    [[typing('space_bar_slam_01', 6, { pitch: [-0.8, -0.1] }), typing('space_bar_slam_01', 6, { pitch: [0.3, 1] })].map(l => ({ ...l, gainDb: 0, durationMs: 300, fadeOutMs: 140 })),
      takes(typing, 'space_bar', [2, 5, 7], { gainDb: -6, pitch: [-2, -1], durationMs: 80, fadeOutMs: 50 })],
    // A flat little wireless keyboard: one short, soft tap.
    [takes(typing, 'space_bar_small', [1, 2, 3, 4, 5, 6, 7, 8], { gainDb: 0, pitch: [-0.8, 0.8], durationMs: 200, fadeOutMs: 90 }),
      takes(typing, 'space_bar', [6, 8], { gainDb: -1, pitch: [0.5, 2], durationMs: 170, fadeOutMs: 90 })],
    // A clicky mechanical switch under a wide key.
    [[typing('space_bar_blue_switch_01', 4, { pitch: [-0.6, 0.4], durationMs: 160, fadeOutMs: 40 }), typing('space_bar_blue_switch_01', 4, { pitch: [0.6, 1.4], durationMs: 150, fadeOutMs: 40 })],
      takes(typing, 'mechanical_key', [1, 2, 3], { gainDb: -4, pitch: [-2, -1], durationMs: 180, fadeOutMs: 90 }, 0)],
  ] },
  'laptop-close': { designs: [
    // The lid drops onto the keyboard: a flat plastic clap.
    [[laptop('laptop_close_01', 5, { gainDb: 0, pitch: [-0.8, 0] }), laptop('laptop_close_01', 5, { gainDb: 0, pitch: [0.4, 1.2] })].map(l => ({ ...l, highpassHz: 70, durationMs: 420, fadeOutMs: 200 })),
      [laptop('slim_laptop_close_01', 6, { gainDb: -3, highpassHz: 400, durationMs: 170, fadeOutMs: 100 }), laptop('slim_laptop_close_03', 6, { gainDb: -3, highpassHz: 400, durationMs: 170, fadeOutMs: 100 })]],
    // A slim metal laptop, shut gently.
    [[laptop('slim_laptop_close_01', 6), laptop('slim_laptop_close_03', 6)].map(l => ({ ...l, gainDb: 0, highpassHz: 110, pitch: [-0.6, 0.6], durationMs: 260, fadeOutMs: 140 })),
      [laptop('slim_laptop_close_05', 82, { gainDb: -6, pitch: [0, 1.5], highpassHz: 400, durationMs: 160, fadeOutMs: 90 }), laptop('slim_laptop_close_04', 6, { gainDb: -6, pitch: [0, 1.5], highpassHz: 400, durationMs: 160, fadeOutMs: 90 })]],
    // Slammed shut by someone who has had enough.
    [[laptop('laptop_slam_01', 6, { gainDb: 0, pitch: [-0.8, 0.6], highpassHz: 60, durationMs: 290, fadeOutMs: 120 })],
      [laptop('laptop_close_01', 5, { gainDb: -4, pitch: [-1, 0], highpassHz: 60, durationMs: 260, fadeOutMs: 150 })]],
    // An aluminium lid snapped shut in a hurry.
    [[laptop('aluminium_laptop_close_01', 6, { gainDb: 0, pitch: [-0.8, 0.8], highpassHz: 70, durationMs: 280, fadeOutMs: 160 })],
      [laptop('laptop_close_01', 5, { gainDb: -3, pitch: [1.5, 2.5], highpassHz: 200, durationMs: 260, fadeOutMs: 140 }), laptop('slim_laptop_close_05', 82, { gainDb: -3, pitch: [-0.6, 0.6], durationMs: 260, fadeOutMs: 150 })]],
  ] },
  'usb-plug-in': { designs: [
    // A stick feels for the port, slides in and seats.
    [[usb('usb_stick_in_01', 64, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 640, fadeOutMs: 160 })],
      [usb('usb_drive_in_01', 440, { gainDb: -7, atMs: 278, durationMs: 180, fadeOutMs: 100 })]],
    // A big plastic drive pushed into a laptop, catching on the way.
    [[usb('usb_drive_in_01', 134, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 540, fadeOutMs: 140 }), usb('usb_drive_in_02', 240, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 560, fadeOutMs: 100 })],
      [usb('usb_stick_in_02', 270, { gainDb: -8, atMs: 300, durationMs: 160, fadeOutMs: 90 })]],
    // Straight in, first time.
    [[usb('usb_stick_in_02', 12, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 480, fadeOutMs: 140 })],
      [usb('usb_drive_in_01', 440, { gainDb: -7, atMs: 264, durationMs: 180, fadeOutMs: 100 })]],
  ] },
  'disc-tray': { designs: [
    // The latch lets go and the tray whirs out to its stop.
    [[tray('disc_tray_open_01', 104, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1290, fadeOutMs: 160 })],
      [tray('dvd_tray_open_01', 132, { gainDb: -8, highpassHz: 400, durationMs: 1150, fadeOutMs: 300 })]],
    // A computer drive: a double click, a quick whine, and out.
    [[tray('dvd_tray_open_01', 132, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1380, fadeOutMs: 160 })],
      [tray('player_tray_open_01', 100, { gainDb: -7, durationMs: 420, fadeOutMs: 200 })]],
    // A heavy old CD player.
    [[tray('player_tray_open_01', 2, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1480, fadeOutMs: 160 })],
      [tray('cd_tray_open_01', 342, { gainDb: -7, atMs: 90, durationMs: 1000, fadeOutMs: 250 })]],
    // A cheap CD drive.
    [[tray('cd_tray_open_01', 342, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1200, fadeOutMs: 160 })],
      [tray('disc_tray_open_01', 299, { gainDb: -6, durationMs: 1000, fadeOutMs: 200 })]],
  ] },
  'floppy-disk': { designs: [
    // A disk pushed home: the shutter rattles and the drive catches it.
    [[floppy('amiga_floppy_insert_01', 40, { gainDb: 0, pitch: [-0.8, 0.2], durationMs: 380, fadeOutMs: 180 }), floppy('amiga_floppy_insert_01', 40, { gainDb: 0, pitch: [0.4, 1.2], durationMs: 360, fadeOutMs: 180 })],
      [floppy('mac_floppy_insert_01', 160, { gainDb: -6, atMs: 82, durationMs: 200, fadeOutMs: 120 })]],
    // Slid in slowly, then a hard clunk.
    [[floppy('floppy_insert_01', 740, { gainDb: 0, lowpassHz: 14000, pitch: [-0.6, 0.6], durationMs: 800, fadeOutMs: 160 })],
      [floppy('amiga_floppy_insert_01', 132, { gainDb: -6, atMs: 545, durationMs: 240, fadeOutMs: 140 })]],
    // An old desktop computer pulling the disk down.
    [[floppy('mac_floppy_insert_01', 10, { gainDb: 0, pitch: [-0.6, 0.8], durationMs: 380, fadeOutMs: 140 })],
      [floppy('amiga_floppy_insert_01', 90, { gainDb: -7, atMs: 125, durationMs: 220, fadeOutMs: 120 })]],
  ] },
  // ---- office machines ----
  'photocopier': { designs: [
    // Sheets run through one after another and drop in the tray.
    [[copier('copier_pages_01', 24, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 4100, fadeOutMs: 250 }), copier('copier_pages_01', 2218, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 3700, fadeOutMs: 350 })],
      [copier('copier_run_01', 0, { gainDb: -9, durationMs: 3000, fadeOutMs: 600 })]],
    // The drum turns, a page comes out, the machine winds down.
    [[copier('copier_run_03', 1200, { gainDb: -7, highpassHz: 1000, pitch: [-0.6, 0.6], fadeInMs: 6, durationMs: 3050, fadeOutMs: 60 })],
      [copier('copier_pages_01', 2980, { gainDb: 0, highpassHz: 90, atMs: 0, durationMs: 2950, fadeOutMs: 300 })]],
    // One pass of the scanning lamp, then the feed.
    [[copier('copier_run_04', 40, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 4200, fadeOutMs: 500 })],
      [copier('copier_pages_01', 710, { gainDb: -4, atMs: 1500, durationMs: 2700, fadeOutMs: 500 })]],
  ] },
  'scanner': { designs: [
    // A flatbed: the lamp bar finds its place, travels down the page and stops.
    [[scan('flatbed_scan_pass_01', 64, { gainDb: 0, pitch: [-0.4, 0.4], durationMs: 3500, fadeOutMs: 120 })],
      [scan('film_scanner_clunk_01', 6, { gainDb: -8, highpassHz: 150, durationMs: 160, fadeOutMs: 90 })]],
    // A sheet pulled quickly through a document scanner.
    [[scan('sheet_scan_01', 40, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 2180, fadeOutMs: 150 })],
      [scan('flatbed_scan_pass_02', 2440, { gainDb: -9, atMs: 380, durationMs: 1500, fadeInMs: 60, fadeOutMs: 250 })]],
    // The carriage shuffles back and forth, its motor singing up and down.
    [[scan('film_scanner_clunk_01', 6, { gainDb: 0, pitch: [-0.4, 0.4], durationMs: 900, fadeOutMs: 100 })],
      [scan('film_scanner_moves_01', 1660, { gainDb: -3, pitch: [-0.4, 0.4], atMs: [780, 830], durationMs: 2380, fadeInMs: 70, fadeOutMs: 100 }), scan('film_scanner_moves_02', 10, { gainDb: -3, pitch: [-0.4, 0.4], atMs: [780, 830], durationMs: 2500, fadeInMs: 70, fadeOutMs: 100 })]],
  ] },
  'receipt-printer': { designs: [
    // The paper feeds out in one go and the cutter bites.
    [[receipt('receipt_print_and_cut_01', 25, { gainDb: -2, highpassHz: 330, pitch: [-0.4, 0.4], durationMs: 985, fadeOutMs: 25 })],
      [receipt('receipt_print_and_cut_01', 1005, { gainDb: 0, highpassHz: 480, pitch: [-0.4, 0.4], atMs: 965, durationMs: 570, fadeInMs: 8, fadeOutMs: 80 })],
      [lib('clockwork-printer/receipt_printer_feed_03', 10, { gainDb: -7, highpassHz: 500, durationMs: 960, fadeOutMs: 60 }), lib('clockwork-printer/receipt_printer_feed_01', 10, { gainDb: -7, highpassHz: 500, durationMs: 960, fadeOutMs: 60 })]],
    // Line by line, in short pulls, then torn off by the blade.
    [[lib('clockwork-printer/receipt_printer_feed_01', 10, { gainDb: 0, durationMs: 1180 }), lib('clockwork-printer/receipt_printer_feed_03', 10, { gainDb: 0, durationMs: 1200 })].map(l => ({ ...l, highpassHz: 550, fadeOutMs: 60, pitch: [-0.6, 0.6] })),
      [receipt('receipt_print_and_cut_01', 1005, { gainDb: 0, highpassHz: 480, pitch: [-0.6, 0.6], atMs: [1130, 1160], durationMs: 570, fadeOutMs: 80 })]],
    // An older till printer chattering out a long slip.
    [[receipt('receipt_printout_01', 10, { gainDb: 0, highpassHz: 330, pitch: [-0.6, 0.6], durationMs: 1780, fadeOutMs: 120 })],
      [receipt('receipt_print_and_cut_01', 1005, { gainDb: -4, highpassHz: 480, atMs: 1240, durationMs: 420, fadeOutMs: 100 })]],
    // A pharmacy printer pushes out a long slip and cuts it.
    [[receipt('pharmacy_receipt_01', 12, { gainDb: -3, highpassHz: 330, pitch: [-0.6, 0.6], durationMs: 2620, fadeOutMs: 100 })],
      [receipt('receipt_print_and_cut_01', 1005, { gainDb: 0, highpassHz: 480, atMs: [2140, 2180], durationMs: 480, fadeOutMs: 90 })]],
  ] },
  'card-swipe': { designs: [
    // Into the slot, a quick drag, and out: a ticket machine's reader.
    [[[4, 10], [7, 15], [6, 14]].map(([n, at]) => card(`card_swipe_reader_0${n}`, at, { gainDb: 0, pitch: [-0.8, 0.8], durationMs: 480, fadeOutMs: 140 })),
      [card('card_swipe_lock_01', 218, { gainDb: -8, pitch: [-0.6, 0.6], atMs: [190, 215], durationMs: 150, fadeOutMs: 80 })]],
    // A firm swipe through a card terminal.
    [[card('card_swipe_reader_03', 18, { gainDb: 0, pitch: [-0.8, 0.8], durationMs: 620, fadeOutMs: 220 })],
      [card('card_swipe_machine_01', 0, { gainDb: -8, pitch: [0, 1], highpassHz: 200, atMs: 246, durationMs: 200, fadeInMs: 30, fadeOutMs: 60 })]],
    // A plastic card pulled through a lock, clicking over the contacts.
    [[card('card_swipe_lock_01', 46, { gainDb: 0, pitch: [-0.8, 0.8], durationMs: 350, fadeOutMs: 90 })],
      [card('card_swipe_reader_01', 40, { gainDb: -5, pitch: [0, 1], durationMs: 480, fadeOutMs: 160 }), card('card_swipe_reader_05', 226, { gainDb: -5, pitch: [0, 1], durationMs: 480, fadeOutMs: 160 })]],
  ] },
  'paper-shredder': { designs: [
    // A sheet goes in, crunches through and the motor runs down.
    [[shredder('paper_shredder_sheet_02', 400, { gainDb: -1, pitch: [-0.4, 0.4], durationMs: 5400, fadeOutMs: 300 })],
      [shredder('paper_shredder_sheet_01', 700), shredder('paper_shredder_sheet_03', 900)].map(l => ({ ...l, gainDb: 1, pitch: [-0.6, 0.6], atMs: [150, 300], highpassHz: 500, fadeInMs: 60, durationMs: 3000, fadeOutMs: 700 }))],
    // One sheet through a small home shredder: on, chewed, off.
    [[shredder('paper_shredder_sheet_04', 14, { gainDb: 0, highpassHz: 330, pitch: [-0.4, 0.4], durationMs: 3950, fadeOutMs: 150 })],
      [shredder('paper_shredder_sheet_02', 1300), shredder('paper_shredder_sheet_01', 900)].map(l => ({ ...l, gainDb: -3, pitch: [-0.6, 0.6], atMs: [80, 300], highpassHz: 900, fadeInMs: 60, durationMs: 2900, fadeOutMs: 500 }))],
    // A big office shredder eating a thick bundle.
    [[shredder('paper_shredder_sheet_03', 90, { gainDb: 0, pitch: [-0.4, 0.4], durationMs: 4500, fadeOutMs: 200 })],
      [shredder('paper_shredder_sheet_01', 900), shredder('paper_shredder_sheet_02', 1100)].map(l => ({ ...l, gainDb: -2, pitch: [-0.6, 0.6], atMs: [200, 420], highpassHz: 700, fadeInMs: 60, durationMs: 3400, fadeOutMs: 500 }))],
  ] },
  'slide-projector': { designs: [
    // Clunk, clunk: the tray steps on and the next slide drops into the light.
    [takes(slide, 'projector_advance_b', [1, 3, 5, 6], { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 1070, fadeOutMs: 110 }),
      takes(slide, 'projector_advance_a', [1, 5], { gainDb: -8, highpassHz: 500, durationMs: 210, fadeOutMs: 110 })],
    // A lighter machine with a snappier shutter.
    [takes(slide, 'projector_advance_a', [2, 3, 4, 7], { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 990, fadeOutMs: 100 }),
      takes(slide, 'projector_advance_b', [2, 7], { gainDb: -8, highpassHz: 500, durationMs: 200, fadeOutMs: 110 })],
    // Pulled across by hand: the arm takes one slide out and pushes the next one in.
    [[slide('slide_changer_out_01', 88, { gainDb: 0, pitch: [-0.4, 0.4], durationMs: 900, fadeOutMs: 300 })],
      [slide('slide_changer_in_01', 98, { gainDb: 0, pitch: [-0.4, 0.4], atMs: [590, 680], durationMs: 640, fadeOutMs: 180 })]],
  ] },
  'vhs-insert': { designs: [
    // The tape goes in, the machine takes it and pulls it down with a whirr.
    [[vhs('vhs_insert_01', 6, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 2250, fadeOutMs: 250 })],
      [vhs('vhs_load_02', 440, { gainDb: -8, atMs: 170, durationMs: 380, fadeOutMs: 200 })]],
    // Pushed home by hand: plastic rattle, flap, clunk.
    [[lib('signals-cassette/vhs_tape_insert_01', 14, { gainDb: 0, highpassHz: 190, pitch: [-0.5, 0.5], durationMs: 1150, fadeOutMs: 200 })],
      [vhs('vhs_load_02', 440, { gainDb: -4, pitch: [-0.5, 0.5], atMs: [872, 880], durationMs: 390, fadeOutMs: 220 })]],
    // An older deck: two solid clunks, then the motor threads the tape.
    [[vhs('vhs_load_01', 64, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 2300, fadeOutMs: 300 })],
      [vhs('vhs_insert_01', 180, { gainDb: -9, highpassHz: 200, durationMs: 420, fadeOutMs: 200 })]],
  ] },
  'vhs-rewind': { designs: [
    // The reels scream back to the start of the tape and clunk to a stop.
    [[vhs('vhs_rewind_end_01', 1600, { gainDb: 0, pitch: [-0.3, 0.3], fadeInMs: 40, durationMs: 3600, fadeOutMs: 300 })]],
    // Key down, the reels spin up, then run out and stop.
    [[vhs('vhs_key_press_01', 160, { gainDb: -2, pitch: [-0.4, 0.4], durationMs: 420, fadeOutMs: 250 }), vhs('vhs_key_press_02', 30, { gainDb: -2, pitch: [-0.4, 0.4], durationMs: 240, fadeOutMs: 180 })],
      [vhs('vhs_rewind_spin_up_01', 500, { gainDb: -3, highpassHz: 190, atMs: 60, durationMs: 3000, fadeInMs: 250, fadeOutMs: 700 })],
      [vhs('vhs_rewind_run_down_01', 3200, { gainDb: -2, highpassHz: 190, atMs: 2360, durationMs: 2350, fadeInMs: 700, fadeOutMs: 350 })]],
    // The last turns of a rewind, slowing until the deck lets go.
    [[vhs('vhs_rewind_run_down_01', 2300, { gainDb: 0, pitch: [-0.3, 0.3], highpassHz: 80, fadeInMs: 60, durationMs: 3250, fadeOutMs: 300 })],
      [vhs('vhs_key_press_01', 160, { gainDb: -3, atMs: 2710, durationMs: 420, fadeOutMs: 250 })]],
  ] },
  // ---- metal furniture ----
  'locker-open': { designs: [
    // An old locker: the latch, then the door squeals open and shakes.
    [[locker('squeaky_locker_open_01', 14, { gainDb: 0, pitch: [-0.5, 0.5], atMs: 260, durationMs: 2100, fadeOutMs: 200 })],
      [locker('squeaky_locker_latch_01', 40, { gainDb: -5, durationMs: 380, fadeOutMs: 120 })],
      [locker('locker_latch_lift_03', 92, { gainDb: -6, durationMs: 300, fadeOutMs: 150 }), locker('locker_latch_lift_02', 96, { gainDb: -6, durationMs: 300, fadeOutMs: 150 })]],
    // A tall locker yanked open, the whole door rattling.
    [[locker('music_locker_open_01', 14, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 1500, fadeOutMs: 350 })],
      [locker('locker_latch_lift_03', 92, { gainDb: -5, durationMs: 900, fadeOutMs: 250 }), locker('locker_latch_lift_01', 22, { gainDb: -5, durationMs: 900, fadeOutMs: 250 })]],
    // The handle lifts in three clunks and the thin door comes free.
    [[locker('locker_latch_lift_01', 22, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 1300, fadeOutMs: 400 })],
      [locker('music_locker_open_01', 100, { gainDb: 0, highpassHz: 150, atMs: 120, durationMs: 1000, fadeOutMs: 300 }), locker('music_locker_handle_04', 20, { gainDb: -3, highpassHz: 200, atMs: 0, durationMs: 600, fadeOutMs: 250 })]],
    // A long rusty squeal.
    [[locker('squeaky_locker_open_02', 30, { gainDb: 0, pitch: [-0.5, 0.5], atMs: 160, durationMs: 2500, fadeOutMs: 200 })],
      [locker('locker_latch_lift_02', 96, { gainDb: -4, durationMs: 340, fadeOutMs: 160 }), locker('hall_locker_open_01', 14, { gainDb: -4, durationMs: 340, fadeOutMs: 160 })]],
  ] },
  'locker-close': { designs: [
    // The door swings shut and the latch drops: a flat, ringing slam.
    [takes(locker, 'locker_slam', [1, 3], { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 850, fadeOutMs: 350 }),
      [locker('gym_locker_slam_01', 6), locker('hall_locker_close_01', 20)].map(l => ({ ...l, gainDb: -7, highpassHz: 90, durationMs: 420, fadeOutMs: 220 }))],
    // An old locker, bouncing once on its frame and shaking.
    [takes(locker, 'squeaky_locker_close', [1, 2], { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1400, fadeOutMs: 400 }),
      takes(locker, 'locker_slam', [1, 2, 3], { gainDb: -5, pitch: [-1, 0], durationMs: 420, fadeOutMs: 220 })],
    // A gym locker slammed hard.
    [takes(locker, 'gym_locker_slam', [1, 2], { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 700, fadeOutMs: 350 }),
      takes(locker, 'locker_slam', [2, 3], { gainDb: -4, pitch: [-0.5, 1], durationMs: 500, fadeOutMs: 250 })],
    // Pushed shut until it catches.
    [[locker('music_locker_close_01', 54), locker('music_locker_close_03', 6), locker('music_locker_close_04', 44)].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.6], durationMs: 740, fadeOutMs: 300 })),
      takes(locker, 'locker_slam', [1, 2], { gainDb: -6, pitch: [-1.5, 0], durationMs: 420, fadeOutMs: 220 })],
  ] },
  'filing-cabinet-open': { designs: [
    // The latch gives and a full drawer rolls out to its stop.
    [[cabinet('filing_drawer_open_01', 100, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 2150, fadeOutMs: 220 })],
      [cabinet('heavy_file_drawer_latch_01', 6, { gainDb: -1, durationMs: 340, fadeOutMs: 180 })],
      [cabinet('metal_drawer_open_01', 160, { gainDb: -3, atMs: 40, durationMs: 1000, fadeOutMs: 300 })]],
    // A heavy steel cabinet, pulled hard.
    [[cabinet('heavy_file_drawer_open_01', 104, { gainDb: 0, pitch: [-0.5, 0.5], highpassHz: 70, durationMs: 1950, fadeOutMs: 500 })],
      [cabinet('filing_drawer_open_02', 176, { gainDb: 0, durationMs: 1900, fadeOutMs: 300 })]],
    // A light, smooth archive drawer that clicks at the end.
    [[cabinet('archive_drawer_open_01', 0, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 1350, fadeOutMs: 200 })],
      [cabinet('metal_drawer_open_01', 160, { gainDb: -6, durationMs: 900, fadeOutMs: 250 })],
      [cabinet('heavy_file_drawer_latch_01', 6, { gainDb: -8, durationMs: 220, fadeOutMs: 120 })]],
    // A drawer that sticks for a moment, then runs.
    [[cabinet('filing_drawer_open_02', 176, { gainDb: 0, pitch: [-0.5, 0.5], durationMs: 2050, fadeOutMs: 200 })],
      [cabinet('metal_drawer_open_01', 160, { gainDb: -3, atMs: 60, durationMs: 950, fadeOutMs: 250 })]],
  ] },
  'filing-cabinet-close': { designs: [
    // The drawer rolls home and bangs shut.
    [[cabinet('filing_drawer_close_01', 1106, { gainDb: -9, fadeInMs: 6, durationMs: 790, fadeOutMs: 12 }), cabinet('filing_drawer_close_01', 1236, { gainDb: -9, atMs: 130, fadeInMs: 6, durationMs: 660, fadeOutMs: 12 })],
      [cabinet('filing_drawer_slam_01', 6, { gainDb: 0, pitch: [-0.5, 0.5], atMs: 780, durationMs: 800, fadeOutMs: 400 })],
      [cabinet('heavy_file_drawer_slam_01', 6, { gainDb: -5, atMs: 781, durationMs: 600, fadeOutMs: 320 })],
      [cabinet('metal_drawer_open_01', 160, { gainDb: -11, durationMs: 780, fadeInMs: 4, fadeOutMs: 60 })]],
    // A heavy cabinet shoved shut.
    [[cabinet('heavy_file_drawer_close_01', 1112, { gainDb: -8, fadeInMs: 6, durationMs: 700, fadeOutMs: 12 }), cabinet('heavy_file_drawer_close_02', 822, { gainDb: -8, fadeInMs: 6, durationMs: 700, fadeOutMs: 12 })],
      takes(cabinet, 'heavy_file_drawer_slam', [1, 2], { gainDb: 0, pitch: [-0.5, 0.5], atMs: 690, durationMs: 1000, fadeOutMs: 500 }),
      takes(cabinet, 'filing_drawer_slam', [1, 3], { gainDb: -4, atMs: 691, durationMs: 430, fadeOutMs: 220 })],
    // A light archive drawer: a smooth run and a click.
    [[cabinet('archive_drawer_close_01', 420, { gainDb: -3, fadeInMs: 6, durationMs: 512, fadeOutMs: 12 })],
      [cabinet('archive_drawer_slam_01', 6, { gainDb: 0, pitch: [-0.4, 0.4], atMs: 500, highpassHz: 110, durationMs: 460, fadeOutMs: 200 })],
      [cabinet('filing_drawer_slam_02', 6, { gainDb: -6, atMs: 501, durationMs: 420, fadeOutMs: 220 })]],
  ] },
  'office-chair-roll': { designs: [
    // Pushed across a hard floor: small plastic wheels rattling along.
    [[chair('chair_roll_hard_floor_02', 60), chair('chair_roll_hard_floor_01', 100), chair('chair_roll_hard_floor_03', 180)].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.6], durationMs: 2150, fadeInMs: 25, fadeOutMs: 300, pan: -0.25, panTo: 0.25 })),
      [chair('chair_roll_laminate_01', 210, { gainDb: -6, atMs: 60, durationMs: 1500, fadeOutMs: 300, pan: -0.25, panTo: 0.2 })]],
    // A short roll over laminate, clicking across the joints.
    [[chair('chair_roll_laminate_03', 70, { gainDb: 0, durationMs: 1650 }), chair('chair_roll_laminate_01', 36, { gainDb: 0, durationMs: 1650 })].map(l => ({ ...l, pitch: [-0.6, 0.6], fadeInMs: 6, fadeOutMs: 250, pan: 0.25, panTo: -0.25 })),
      [chair('chair_roll_mat_01', 15, { gainDb: -9, durationMs: 1600, fadeInMs: 30, fadeOutMs: 400 })]],
    // A heavy chair on a wooden floor, squeaking as it goes.
    [[chair('chair_roll_wood_01', 100, { gainDb: 0, durationMs: 2600 }), chair('chair_roll_wood_02', 560, { gainDb: 0, durationMs: 2600 })].map(l => ({ ...l, pitch: [-0.6, 0.6], fadeInMs: 25, fadeOutMs: 300, pan: -0.25, panTo: 0.25 })),
      [chair('chair_roll_hard_floor_04', 190, { gainDb: -7, durationMs: 2300, fadeInMs: 40, fadeOutMs: 400 })]],
  ] },
  'briefcase-open': { designs: [
    // Left latch, right latch, and the lid comes up.
    [[brief('case_latch_open_01', 16), brief('case_latch_open_02', 14)].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.6], durationMs: 260, fadeOutMs: 120, pan: -0.25 })),
      [brief('case_latch_open_03', 22, { gainDb: -1, pitch: [-0.4, 0.8], atMs: [260, 340], durationMs: 300, fadeOutMs: 150, pan: 0.25 })],
      [brief('briefcase_latch_02', 20, { gainDb: -11, atMs: [620, 700], durationMs: 460, fadeOutMs: 120 })]],
    // A stiff leather case, one clasp after the other.
    [[brief('briefcase_open_01', 36, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 1620, fadeOutMs: 180 })],
      [brief('case_latch_open_03', 40, { gainDb: -3, pitch: [0, 1], durationMs: 240, fadeOutMs: 130 }), brief('case_latch_open_01', 26, { gainDb: -3, pitch: [0, 1], durationMs: 240, fadeOutMs: 130 })],
      [brief('case_latch_close_01', 134, { gainDb: -1, atMs: 1222, durationMs: 170, fadeOutMs: 100 }), brief('case_latch_close_02', 112, { gainDb: -1, atMs: 1222, durationMs: 170, fadeOutMs: 100 })]],
    // Both thumbs at once.
    [[brief('case_latch_open_03', 22), brief('case_latch_open_02', 14)].map(l => ({ ...l, gainDb: 0, pitch: [-0.6, 0.2], durationMs: 330, fadeOutMs: 160, pan: -0.2 })),
      [brief('case_latch_open_01', 16, { gainDb: -3, pitch: [0.4, 1.2], atMs: [14, 28], durationMs: 300, fadeOutMs: 160, pan: 0.25 })],
      [brief('briefcase_latch_01', 20, { gainDb: -12, atMs: [360, 420], durationMs: 360, fadeOutMs: 100 })]],
  ] },
  'briefcase-close': { designs: [
    // The lid comes down and both latches are pressed home.
    [[brief('briefcase_shut_01', 163, { gainDb: -3, pitch: [-0.6, 0.6], durationMs: 360, fadeOutMs: 160 })],
      takes(brief, 'case_snap_shut', [1, 4], { gainDb: 0, pitch: [-0.6, 0.6], atMs: [420, 500], durationMs: 300, fadeOutMs: 140, pan: -0.25 }),
      takes(brief, 'case_snap_shut', [2, 3, 6], { gainDb: -1, pitch: [-0.6, 0.6], atMs: [720, 820], durationMs: 235, fadeOutMs: 120, pan: 0.25 }),
      [brief('briefcase_latch_04', 30, { gainDb: -16, atMs: 60, durationMs: 700, fadeInMs: 30, fadeOutMs: 150 })]],
    // Just the latches: click, click.
    [takes(brief, 'case_snap_shut', [5, 7], { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 290, fadeOutMs: 140, pan: -0.25 }),
      takes(brief, 'case_snap_shut', [1, 6, 4], { gainDb: -1, pitch: [-0.6, 0.6], atMs: [230, 310], durationMs: 320, fadeOutMs: 150, pan: 0.25 })],
    // Stiff old latches that need a push before they catch.
    [[brief('case_latch_close_01', 4, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 140, pan: -0.25 })],
      [brief('case_latch_close_02', 20, { gainDb: 0, pitch: [-0.6, 0.6], atMs: [480, 560], durationMs: 460, fadeOutMs: 150, pan: 0.25 })],
      [brief('briefcase_shut_01', 163, { gainDb: -8, durationMs: 300, fadeOutMs: 160 })]],
  ] },
  'glasses-case': { designs: [
    // A hard case snapped shut: the spring lid claps down.
    [[[6, 40], [1, 6], [3, 5]].map(([n, at]) => glasses(`eyeglass_case_snap_0${n}`, at, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 220 })),
      [glasses('spectacle_case_close_01', 2, { gainDb: -5, pitch: [-0.6, 0.6], highpassHz: 300, durationMs: 200, fadeOutMs: 120 })]].map(p => p.flat()),
    // A light plastic case, closed and clicked home.
    [[glasses('spectacle_case_close_02', 45, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 520, fadeOutMs: 110 })],
      [glasses('glasses_case_close_01', 6, { gainDb: -6, pitch: [0, 1], highpassHz: 250, durationMs: 200, fadeOutMs: 120 })]],
    // Shut with one hand.
    [[glasses('glasses_case_close_01', 6, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 200 })],
      [[1, 6], [4, 12]].map(([n, at]) => glasses(`eyeglass_case_snap_0${n}`, at, { gainDb: -6, pitch: [0, 1.2], durationMs: 300, fadeOutMs: 180 }))],
  ] },
  'glasses-case-open': { designs: [
    // The hinge creaks all the way up and pops over the spring.
    [[glasses('eyeglass_case_creak_open_01', 1220, { gainDb: 0, durationMs: 1250 }), glasses('eyeglass_case_creak_open_04', 128, { gainDb: 0, durationMs: 1100 })].map(l => ({ ...l, pitch: [-0.6, 0.6], fadeOutMs: 160 })),
      [glasses('eyeglass_case_snap_05', 45, { gainDb: -2, pitch: [-0.6, 0.6], atMs: 960, durationMs: 400, fadeOutMs: 220 }), glasses('eyeglass_case_snap_01', 6, { gainDb: -2, pitch: [-0.6, 0.6], atMs: 960, durationMs: 400, fadeOutMs: 220 })]],
    // A plastic case flipped open.
    [[glasses('spectacle_case_open_01', 90, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 760, fadeOutMs: 200 })],
      [glasses('glasses_case_open_01', 26, { gainDb: -5, pitch: [0, 1], atMs: [420, 428], durationMs: 330, fadeOutMs: 180 })]],
    // One quick flick.
    [[glasses('glasses_case_open_01', 24, { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 200 })],
      [glasses('eyeglass_case_snap_07', 5, { gainDb: -4, pitch: [-0.6, 0.6], durationMs: 420, fadeOutMs: 200 })]],
  ] },
  'light-bulb-screw': { designs: [
    // The metal cap grates round the thread, turn by turn.
    [[bulb('bulb_screw_02', 0, { gainDb: 0, durationMs: 2900 }), bulb('bulb_screw_03', 30, { gainDb: 0, durationMs: 2900 }), bulb('bulb_screw_01', 14, { gainDb: 0, durationMs: 2800 })].map(l => ({ ...l, pitch: [-0.6, 0.6], highpassHz: 90, fadeOutMs: 200 })),
      [bulb('bulb_turn_01', 3280, { gainDb: -7, atMs: [380, 460], durationMs: 1900, fadeOutMs: 300 })]],
    // An old lamp whose rusty socket squeaks.
    [[bulb('bulb_rusty_socket_04', 130, { gainDb: 0, durationMs: 1950 }), bulb('bulb_rusty_socket_03', 400, { gainDb: 0, durationMs: 1450 })].map(l => ({ ...l, pitch: [-0.6, 0.6], fadeOutMs: 180 })),
      [bulb('bulb_screw_01', 14, { gainDb: -5, durationMs: 2100, highpassHz: 90, fadeOutMs: 300 })]],
    // A loose bulb rattling round in its socket until it bites.
    [[bulb('bulb_turn_01', 2370, { gainDb: 0, highpassHz: 120, pitch: [-0.6, 0.6], durationMs: 2700, fadeOutMs: 250 })],
      [bulb('bulb_screw_03', 30, { gainDb: -5, durationMs: 2500, highpassHz: 90, fadeOutMs: 300 })]],
  ] },
  // ---- court, set, school and clinic ----
  'gavel': { designs: [
    // One firm strike on the sound block, with the courtroom answering.
    [takes(gavel, 'gavel_court_hit', [5, 6, 7], { gainDb: 0, pitch: [-0.6, 0.6], durationMs: 800, fadeOutMs: 300 }),
      takes(gavel, 'gavel_loud_hit', [1, 2, 3], { gainDb: -8, pitch: [0, 1.5], highpassHz: 900, durationMs: 60, fadeOutMs: 40 })],
    // A small gavel on a small block, close and dry.
    [takes(gavel, 'gavel_dry_hit', [1, 2, 3], { gainDb: 0, pitch: [-0.6, 0.8], durationMs: 70, fadeOutMs: 45 }),
      takes(gavel, 'gavel_block_hit', [1, 2], { gainDb: -3, pitch: [1.5, 3], highpassHz: 200, durationMs: 130, fadeOutMs: 80 })],
    // Hard wood on hard wood: a bright crack.
    [takes(gavel, 'gavel_loud_hit', [1, 2, 3], { gainDb: 0, pitch: [-0.6, 1], highpassHz: 120, durationMs: 560, fadeOutMs: 260 }),
      takes(gavel, 'gavel_block_hit', [1, 2], { gainDb: -4, pitch: [1, 2.5], highpassHz: 300, durationMs: 120, fadeOutMs: 80 })],
    // A heavy mallet on a thick block.
    [takes(gavel, 'gavel_block_hit', [1, 2], { gainDb: 0, pitch: [-2, -1], durationMs: 360, fadeOutMs: 180 }),
      takes(gavel, 'gavel_court_hit', [1, 2, 4], { gainDb: -6, pitch: [-1, 0], durationMs: 280, fadeOutMs: 140 })],
  ] },
  'gavel-three-knocks': { designs: [
    // Order in the court: three even strikes, each ringing into the next.
    [takes(gavel, 'gavel_court_hit', [5, 6], { gainDb: -1.5, pitch: [-0.3, 0.3], durationMs: 640, fadeOutMs: 300 }),
      takes(gavel, 'gavel_court_hit', [6, 7], { gainDb: -1.5, pitch: [-0.3, 0.3], atMs: [325, 350], durationMs: 640, fadeOutMs: 300 }),
      takes(gavel, 'gavel_court_hit', [5, 7], { gainDb: 0, pitch: [-0.5, 0.1], atMs: [670, 705], durationMs: 820, fadeOutMs: 300 }),
      takes(gavel, 'gavel_loud_hit', [1, 2, 3], { gainDb: -9, highpassHz: 900, durationMs: 60, fadeOutMs: 40 })],
    // An impatient judge: three quick, hard bangs.
    [takes(gavel, 'gavel_loud_hit', [1, 2], { gainDb: -1.5, pitch: [-0.5, 0], durationMs: 520, fadeOutMs: 300 }),
      takes(gavel, 'gavel_loud_hit', [2, 3], { gainDb: -1, pitch: [-0.4, 0.2], atMs: [238, 262], durationMs: 520, fadeOutMs: 300 }),
      takes(gavel, 'gavel_loud_hit', [1, 3], { gainDb: 0, pitch: [-0.6, 0], atMs: [490, 520], durationMs: 720, fadeOutMs: 280 }),
      takes(gavel, 'gavel_block_hit', [1, 2], { gainDb: -4, atMs: 0, durationMs: 200, fadeOutMs: 110 })],
    // Three measured knocks on a small block.
    [takes(gavel, 'gavel_block_hit', [1, 2], { gainDb: -1, durationMs: 400, fadeOutMs: 200 }),
      takes(gavel, 'gavel_block_hit', [1, 2], { gainDb: -1, pitch: [-0.3, 0.4], atMs: [420, 460], durationMs: 400, fadeOutMs: 200 }),
      takes(gavel, 'gavel_block_hit', [1, 2], { gainDb: 0, pitch: [-0.6, 0], atMs: [860, 910], durationMs: 420, fadeOutMs: 200 }),
      takes(gavel, 'gavel_dry_hit', [1, 2, 3], { gainDb: -7, durationMs: 60, fadeOutMs: 40 })],
  ] },
  'clapperboard': { designs: [
    // The slate claps shut on set.
    [takes(clapper, 'clapper_board', [1, 3, 6, 7], { gainDb: 0, pitch: [-0.7, 0.7], durationMs: 420, fadeOutMs: 200 }),
      [clapper('film_slate_dry_01', 6, { gainDb: -6, pitch: [-1, 1], durationMs: 120, fadeOutMs: 70 })]],
    // A crisp clap, right by the microphone.
    [takes(clapper, 'clapperboard_hit', [1, 2, 3, 7], { gainDb: 0, pitch: [-0.8, 0.8], highpassHz: 60, durationMs: 310, fadeOutMs: 180 }),
      [clapper('film_slate_dry_01', 6, { gainDb: -8, pitch: [1, 2.5], highpassHz: 600, durationMs: 110, fadeOutMs: 70 })]],
    // A big wooden board, slammed.
    [[clapper('film_slate_close_01', 6, { gainDb: 0, pitch: [-1.5, 0], durationMs: 310, fadeOutMs: 160 })],
      takes(clapper, 'clapper_board', [2, 4, 5, 8], { gainDb: -5, pitch: [-3, -2], durationMs: 420, fadeOutMs: 220 })],
  ] },
  'school-bell': { designs: [
    // The hallway bell rings out and stops.
    [[bell('school_bell_ring_end_01', 50, { gainDb: 0 }), bell('school_bell_ring_end_01', 650, { gainDb: 0 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeInMs: 3, durationMs: 5280, fadeOutMs: 1500 })),
      [bell('school_bell_ring_end_03', 40, { gainDb: -9, fadeInMs: 3, durationMs: 3400, fadeOutMs: 300 })]],
    // A wall bell heard down the corridor.
    [[bell('school_bell_ring_end_02', 600, { gainDb: 0 }), bell('school_bell_ring_end_02', 1300, { gainDb: 0 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeInMs: 3, durationMs: 3900, fadeOutMs: 500 })),
      [bell('school_bell_ring_end_01', 1050, { gainDb: -10, fadeInMs: 3, durationMs: 3400, fadeOutMs: 900 })]],
    // An old electric bell, close, ringing for a couple of seconds.
    [[bell('school_bell_ring_end_03', 600, { gainDb: 0 }), bell('school_bell_ring_end_03', 1300, { gainDb: 0 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeInMs: 3, durationMs: 4600, fadeOutMs: 900 })),
      [bell('school_bell_ring_end_04', 70, { gainDb: -9, fadeInMs: 3, durationMs: 4200, fadeOutMs: 1200 })]],
  ] },
  'whiteboard-wipe': (() => {
    // One rub: a swell out of the recording, faded on both sides so every stroke is heard on its own.
    const rub = (list, atMs, i, gainDb = 0) => list.map(([id, at]) => board(id, at, { gainDb, atMs: [atMs - 15, atMs + 15], pitch: [-0.8, 0.8], highpassHz: 400, durationMs: 390, fadeInMs: 70, fadeOutMs: 170, pan: i % 2 ? 0.25 : -0.25 }));
    return { designs: [
      // The eraser knocks onto the board, then rubs back and forth.
      [[board('eraser_tap_01', 8, { gainDb: -3, highpassHz: 90, durationMs: 320, fadeOutMs: 200 })],
        rub([['whiteboard_erase_01', 230], ['whiteboard_erase_02', 140]], 190, 0, -1),
        rub([['whiteboard_erase_01', 860], ['whiteboard_erase_02', 660]], 520, 1),
        rub([['whiteboard_erase_01', 1410], ['whiteboard_erase_01', 230]], 850, 0, -1),
        rub([['whiteboard_erase_02', 140], ['whiteboard_erase_01', 1960]], 1190, 1, -2)],
      // Two long, firm swipes across the board.
      [[board('board_wipe_01', 0), board('board_wipe_03', 0)].map(l => ({ ...l, gainDb: -1, pitch: [-0.7, 0.7], highpassHz: 110, durationMs: 680, fadeOutMs: 120, pan: -0.3, panTo: 0.2 })),
        [board('board_wipe_02', 0, { gainDb: 0, pitch: [-0.7, 0.7], highpassHz: 110, atMs: [690, 780], durationMs: 1180, fadeOutMs: 260, pan: 0.3, panTo: -0.3 })]],
      // A quick scrub at one small spot.
      [[board('eraser_tap_02', 2, { gainDb: -5, pitch: [-0.6, 0.6], highpassHz: 170, durationMs: 150, fadeOutMs: 90 })],
        [board('eraser_rub_short_01', 0, { gainDb: 0, pitch: [-0.8, 0.8], highpassHz: 1600, atMs: [110, 150], durationMs: 1150, fadeInMs: 20, fadeOutMs: 250 })]],
    ] };
  })(),
  'marker-squeak': { designs: [
    // Quick writing on a whiteboard, the felt tip squeaking on every stroke.
    [[board('marker_writing_squeak_01', 5, { gainDb: 0, durationMs: 2000 }), board('marker_writing_squeak_02', 64, { gainDb: 0, durationMs: 2000 })].map(l => ({ ...l, pitch: [-0.6, 0.6], fadeOutMs: 200 })),
      [board('marker_squeak_fast_01', 260, { gainDb: -9, highpassHz: 500, durationMs: 1500, fadeInMs: 30, fadeOutMs: 250 })]],
    // Bold strokes that squeal like chalk.
    [[board('marker_squeal_line_02', 0, { gainDb: 0, durationMs: 1200 }), board('marker_squeal_line_01', 6, { gainDb: 0, durationMs: 1400 })].map(l => ({ ...l, pitch: [-0.8, 0.8], highpassHz: 220, fadeOutMs: 90 })),
      [board('marker_line_squeak_03', 20, { gainDb: -10, highpassHz: 300, durationMs: 800, fadeInMs: 20, fadeOutMs: 200 }), board('marker_line_squeak_04', 40, { gainDb: -10, highpassHz: 300, durationMs: 780, fadeInMs: 20, fadeOutMs: 200 })]],
    // Fast scribbling.
    [[board('marker_squeak_fast_01', 0, { gainDb: 0, durationMs: 1500 }), board('marker_squeak_fast_01', 850, { gainDb: 0, durationMs: 1600 })].map(l => ({ ...l, pitch: [-0.8, 0.8], highpassHz: 220, fadeInMs: 6, fadeOutMs: 120 })),
      [board('marker_writing_squeak_03', 70, { gainDb: -7, highpassHz: 300, durationMs: 1200, fadeOutMs: 300 })]],
  ] },
  'respirator-breathing': (() => {
    // Length of each breath in, so that it always runs straight into the breath out.
    const inMs = [1440, 1200, 960, 1160, 1080, 1180, 1320, 1200, 1100, 1160, 1020, 1220, 1360];
    const breath = (i, everyMs, sets, settings) => [
      sets[i % sets.length].map(n => mask(`respirator_inhale_${String(n).padStart(2, '0')}`, 0, { gainDb: [-11, -8], atMs: i * everyMs + 1450 - inMs[n - 1], fadeInMs: 120, fadeOutMs: 30, ...settings })),
      sets[(i + 1) % sets.length].map(n => mask(`respirator_exhale_${String(n).padStart(2, '0')}`, 0, { gainDb: [-2, 0], atMs: i * everyMs + 1430, fadeInMs: 20, fadeOutMs: 480, ...settings }))];
    const twos = [[1, 4], [2, 5], [3, 6]];
    return { loopMs: 13000, designs: [
      // Slow breaths through a mask: a thin pull in, a heavy push out through the valve.
      [0, 1, 2, 3, 4, 5].flatMap(i => breath(i, 2600, [[1, 7], [2, 8], [3, 9], [4, 10], [5, 11], [6, 12]], { pitch: [-0.3, 0.3] })),
      // A rubber gas mask: the filter hisses in, the valve flutters out.
      [0, 1, 2, 3, 4].map(i => twos[i % 3].map(n => mask(`gas_mask_breath_0${n}`, 0, { gainDb: [-2, 0], pitch: [-0.3, 0.3], atMs: i * 3250, highpassHz: 50, fadeInMs: 150, fadeOutMs: 600, durationMs: 3600 }))),
      // Calm, hollow breaths in a full-face mask.
      [0, 1, 2, 3].flatMap(i => [
        [[1, 3], [2, 4]][i % 2].map(n => mask(`mask_breath_in_0${n}`, 0, { gainDb: [-5, -3], pitch: [-0.3, 0.3], atMs: i * 4333, highpassHz: 220, fadeInMs: 200, fadeOutMs: 250, durationMs: 2200 })),
        [[2, 4], [1, 3]][i % 2].map(n => mask(`mask_breath_out_0${n}`, 0, { gainDb: [-1, 0], pitch: [-0.3, 0.3], atMs: i * 4333 + 1980, highpassHz: 220, fadeInMs: 80, fadeOutMs: 450, durationMs: 2500 }))]),
    ] };
  })(),
  'stopwatch-wind': { designs: [
    // Two quick twists of the crown, the ratchet clicking.
    [[watch('stopwatch_wind_fast_01', 6, { gainDb: 0, durationMs: 660 }), watch('stopwatch_wind_fast_03', 10, { gainDb: 0, durationMs: 700 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeOutMs: 90 })),
      [watch('stopwatch_wind_fast_02', 34, { gainDb: -1, pitch: [-0.5, 0.5], atMs: [640, 700], durationMs: 820, fadeOutMs: 110 })]],
    // An even turn between finger and thumb.
    [[watch('stopwatch_wind_medium_02', 8, { gainDb: 0 }), watch('stopwatch_wind_medium_03', 92, { gainDb: 0 }), watch('stopwatch_wind_medium_01', 18, { gainDb: 0 })].map(l => ({ ...l, pitch: [-0.5, 0.5], durationMs: 900, fadeOutMs: 110 })),
      [watch('stopwatch_wind_fast_01', 6, { gainDb: -2, pitch: [-0.5, 0.5], atMs: [890, 950], durationMs: 640, fadeOutMs: 90 })]],
    // Wound slowly and carefully to the end.
    [[watch('stopwatch_wind_slow_02', 82, { gainDb: 0, durationMs: 1580 }), watch('stopwatch_wind_slow_03', 80, { gainDb: 0, durationMs: 1500 })].map(l => ({ ...l, pitch: [-0.5, 0.5], fadeOutMs: 110 }))],
  ] },
};
