// Hand tools, power tools and crafting. Every lead is a recording of that tool on the named material.
const from = pack => (id, startMs, options) => ({ source: `cc0/workshop-${pack}/${id}.flac`, startMs, ...options });
const anvil = from('anvil'), nail = from('hammer-nail'), handsaw = from('handsaw'), hacksaw = from('hacksaw'), file = from('metal-file');
const bellows = from('bellows'), quench = from('quench'), bench = from('bench-grinder');
const saw = from('power-saw'), grinder = from('angle-grinder'), chainsaw = from('chainsaw'), drill = from('drill'), impact = from('impact-wrench');
const nailer = from('nail-gun'), welder = from('welding'), breaker = from('jackhammer'), generator = from('generator'), compressor = from('compressor');
const mower = from('lawnmower'), pump = from('water-pump'), loom = from('loom');
const mason = from('stone-chisel'), carve = from('wood-chisel'), plane = from('wood-plane'), sand = from('sandpaper'), hoe = from('hoe');
const tape = from('tape-measure'), cutter = from('bolt-cutter'), box = from('toolbox');
const crop = from('harvest'), plant = from('planting'), brush = from('paint-brush'), sew = from('sewing'), screw = from('screwdriver'), socket = from('socket-wrench');
const other = (id, startMs, options) => ({ source: `cc0/${id}.flac`, startMs, ...options });
const two = n => String(n).padStart(2, '0');
// Numbered takes of one recording. Every single blow is cut 8 ms before its contact, so 5 ms in all of them line up.
const takes = (load, id, numbers, options) => numbers.map(n => load(`${id}_${two(n)}`, 5, options));

// Rubbing strokes one after another. Each slot holds [start, length] of different strokes of the same tool, all in the same direction.
// Strokes join at the quiet turn between two directions, so nothing is heard there.
const strokes = (slots, options) => {
  let at = 0;
  return slots.map(({ load, id, list, gainDb = [-1.5, 0], ...own }) => {
    const atMs = at;
    at += list[list.length >> 1][1];
    return list.map(([start, length]) => load(id, Math.max(0, start - 12), { atMs, durationMs: length + 62, fadeInMs: 14, fadeOutMs: 56, gainDb, pitch: [-0.4, 0.4], ...options, ...own }));
  });
};

// The same strokes again from another saw, low-passed: the board humming under the teeth.
const hum = (load, id, list, options) => list.map(([start, length]) => load(id, start, { durationMs: length, fadeInMs: 40, fadeOutMs: 120, lowpassHz: 900, gainDb: [-9, -6], pitch: [-1, 1], ...options }));

// Loop beds run a second past the loop, where the render folds them back onto the start.
// Every [start, pitch] pair was measured so that the rhythm of the machine carries on over that seam. The pitch stays fixed.
const run = (load, id, spots, loopMs, options) => spots.map(([startMs, pitch]) => load(id, startMs, { pitch, durationMs: loopMs + 1100, fadeInMs: 20, fadeOutMs: 20, ...options }));
// Pieces of one recording joined inside a steady stretch, so the machine seems never to have stopped.
const piece = (load, spots, atMs, durationMs, options) => spots.map(([id, startMs, gainDb = 0]) => load(id, startMs, { atMs, durationMs, gainDb, fadeInMs: 60, fadeOutMs: 60, ...options }));

// The same region of several takes: [id, start].
const cuts = (load, list, options) => list.map(([id, startMs]) => load(id, startMs, options));

export default {
  'anvil-hit': { designs: [
    // A sledge on a big anvil. The whole block rings on and the stump under it takes the weight.
    [
      takes(anvil, 'forge_anvil_long_ring', [1, 2, 3, 4], { pitch: [-1, 0.3], highpassHz: 160, durationMs: 2300, fadeOutMs: 1300 }),
      takes(anvil, 'bright_anvil_hit', [1, 2, 3, 4], { gainDb: [-8, -5], pitch: [-1, 1], durationMs: 500, fadeOutMs: 260 }),
      takes(nail, 'hammer_nail_heavy', [1, 2, 3, 4], { gainDb: [-10, -7], pitch: [-3, -1], lowpassHz: 900, durationMs: 260, fadeOutMs: 160 }),
    ],
    // A clean blow on a small bright anvil.
    [
      takes(anvil, 'hammer_anvil_ring', [2, 3, 4, 7], { pitch: [-1, 1], durationMs: 1700, fadeOutMs: 900 }),
      takes(anvil, 'light_hammer_anvil', [1, 2, 3, 4, 5, 6, 7], { gainDb: [-9, -6], pitch: [-2, 0], durationMs: 420, fadeOutMs: 200 }),
      takes(nail, 'hammer_nail_workbench', [1, 2, 4, 6], { gainDb: [-10, -7], pitch: [-3, -1], lowpassHz: 900, durationMs: 220, fadeOutMs: 140 }),
    ],
    // One hard blow, then the hammer bounces on the face and settles.
    [
      takes(anvil, 'forge_anvil_hit', [1, 2, 3, 4, 5], { pitch: [-0.6, 0.6], highpassHz: 160, durationMs: 1300, fadeOutMs: 900 }),
      takes(anvil, 'bright_anvil_hit', [1, 2, 3, 4], { gainDb: [-6, -4], durationMs: 420, fadeOutMs: 240 }),
      takes(nail, 'hammer_nail_heavy', [1, 2, 3, 4], { gainDb: [-9, -6], pitch: [-3, -1], lowpassHz: 900, durationMs: 240, fadeOutMs: 150 }),
      takes(anvil, 'light_hammer_anvil', [2, 3, 5, 6], { atMs: [255, 285], gainDb: [-12, -9], pitch: [-1, 1], durationMs: 520, fadeOutMs: 260 }),
      takes(anvil, 'light_hammer_anvil', [1, 4, 7], { atMs: [440, 470], gainDb: [-18, -15], pitch: [-1, 1], durationMs: 520, fadeOutMs: 260 }),
    ],
    // Hot iron between hammer and anvil: a shorter, duller clank.
    [
      takes(anvil, 'bright_anvil_hit', [1, 2, 3, 4], { pitch: [-2.5, -1], durationMs: 620, fadeOutMs: 380 }),
      takes(anvil, 'light_hammer_anvil', [3, 4, 6], { gainDb: [-7, -4], pitch: [-3, -1], durationMs: 360, fadeOutMs: 200 }),
      takes(nail, 'hammer_nail_heavy', [1, 2, 3, 4], { gainDb: [-8, -5], pitch: [-2, 0], lowpassHz: 900, durationMs: 260, fadeOutMs: 160 }),
    ],
  ] },

  'hammer-nail': { designs: [
    // A framing hammer drives a big nail into a beam. The nail rings and the beam takes the blow.
    [
      takes(nail, 'framing_hammer_nail', [1, 3, 4, 5, 6, 7, 8], { pitch: [-1.5, 1], durationMs: 430, fadeOutMs: 160 }),
      [
        ...takes(nail, 'hammer_nail_workbench', [1, 3, 6, 7], { gainDb: [-5, -2], pitch: [-3, 0], lowpassHz: 900, durationMs: 300, fadeOutMs: 180 }),
        ...takes(nail, 'hammer_nail_heavy', [1, 3, 4], { gainDb: [-5, -2], pitch: [-3, 0], lowpassHz: 1200, durationMs: 300, fadeOutMs: 180 }),
      ],
      [
        ...takes(nail, 'hammer_nail_thin_ring', [1, 2, 3, 4], { gainDb: [-7, -4], pitch: [-6, -2], durationMs: 400, fadeOutMs: 180 }),
        ...takes(nail, 'hammer_nail_ringing', [1, 2, 4, 5], { gainDb: [-7, -4], pitch: [-3, 1], highpassHz: 2500, durationMs: 420, fadeOutMs: 200 }),
      ],
    ],
    // A long nail half way in. It sings after each blow.
    [
      takes(nail, 'hammer_nail_ringing', [1, 2, 3, 4, 5, 6, 8, 9], { pitch: [-2, 1.5], durationMs: 450, fadeOutMs: 200 }),
      [
        ...takes(nail, 'hammer_nail_heavy', [1, 2, 3, 4], { gainDb: [-7, -4], pitch: [-1, 2], lowpassHz: 700, durationMs: 300, fadeOutMs: 180 }),
        ...takes(nail, 'hammer_nail_workbench', [2, 4, 6], { gainDb: [-9, -6], pitch: [0, 3], lowpassHz: 700, durationMs: 300, fadeOutMs: 180 }),
      ],
    ],
    // Close to a board on the bench: a hard, dry crack.
    [
      takes(nail, 'hammer_wood_close', [2, 3, 4, 5, 6, 7, 8, 9], { pitch: [-2, 0.5], durationMs: 230, fadeOutMs: 110 }),
      [
        ...takes(nail, 'hammer_nail_heavy', [1, 3, 4], { gainDb: [-4, -1], pitch: [0, 2], lowpassHz: 800, durationMs: 170, fadeOutMs: 110 }),
        ...takes(nail, 'framing_hammer_nail', [3, 5, 6, 8], { gainDb: [-6, -3], pitch: [-3, -1], lowpassHz: 1600, durationMs: 170, fadeOutMs: 110 }),
      ],
    ],
    // The last blow drives the head flush with the wood: more thud than ring.
    [
      [
        ...takes(nail, 'hammer_nail_workbench', [1, 2, 4, 6, 8], { pitch: [-1, 1], durationMs: 420, fadeOutMs: 200 }),
        ...takes(nail, 'hammer_nail_heavy', [1, 2, 3, 4], { pitch: [-1, 1], durationMs: 420, fadeOutMs: 200 }),
      ],
      [
        ...takes(nail, 'hammer_nail_slow', [1, 2, 3, 4, 5, 6], { gainDb: [-4, -1], pitch: [-2, 0], durationMs: 240, fadeOutMs: 130 }),
        ...takes(nail, 'framing_hammer_nail', [4, 5, 7], { gainDb: [-7, -4], pitch: [-2, 0], durationMs: 240, fadeOutMs: 130 }),
      ],
    ],
    // A light hammer taps a small nail into thin board.
    [
      takes(nail, 'pin_hammer_tap', [1, 2, 4, 5, 6], { pitch: [0, 2.5], durationMs: 240, fadeOutMs: 120 }),
      takes(nail, 'hammer_nail_steady', [1, 2, 5, 7, 9], { gainDb: [-1, 0], pitch: [0, 3], durationMs: 260, fadeOutMs: 120 }),
    ],
  ] },

  'saw-wood': { designs: [
    // A sharp panel saw in a thick beam: bite, draw back, bite, draw back.
    [
      ...strokes([
        { load: handsaw, id: 'handsaw_thick_beam_run_01', list: [[265, 270], [910, 285], [2215, 260], [2865, 265]] },
        { load: handsaw, id: 'handsaw_thick_beam_run_01', list: [[535, 375], [1195, 370], [1840, 375], [2475, 390]], gainDb: [-9, -7] },
        { load: handsaw, id: 'handsaw_thick_beam_run_02', list: [[635, 265], [1970, 250], [2615, 250], [3270, 255], [3915, 270]] },
        { load: handsaw, id: 'handsaw_thick_beam_run_02', list: [[270, 365], [900, 405], [1570, 400], [2220, 395]], gainDb: [-12, -10] },
      ]),
      hum(handsaw, 'handsaw_deep_plank_run_01', [[745, 370], [1480, 365], [2890, 370], [3635, 315]]),
      hum(handsaw, 'handsaw_deep_plank_run_01', [[2190, 340], [4320, 330], [5020, 330]], { atMs: 640 }),
    ],
    // Long, slow strokes with a coarse saw. Three pulls of the arm.
    [
      ...strokes([
        { load: handsaw, id: 'handsaw_long_strokes_run_01', list: [[875, 450], [2715, 430], [3610, 395]] },
        { load: handsaw, id: 'handsaw_long_strokes_run_01', list: [[1325, 470], [2235, 480], [3145, 465]], gainDb: [-6, -4] },
        { load: handsaw, id: 'handsaw_long_strokes_run_01', list: [[1795, 440], [4510, 470], [5450, 415]] },
      ]),
      hum(handsaw, 'big_saw_run_01', [[595, 280], [1720, 255], [2265, 270], [3365, 280]], { atMs: 60, lowpassHz: 1400 }),
      hum(handsaw, 'big_saw_run_01', [[1165, 250], [3920, 245], [5055, 250]], { atMs: 960, lowpassHz: 1400 }),
    ],
    // Quick short strokes in a plank, five of them.
    [
      ...strokes([
        { load: handsaw, id: 'handsaw_board_run_01', list: [[1075, 240], [1605, 240], [2120, 230], [2640, 230]] },
        { load: handsaw, id: 'handsaw_board_run_01', list: [[1315, 290], [1845, 275], [2870, 280], [3375, 285]], gainDb: [-10, -8] },
        { load: handsaw, id: 'handsaw_board_run_01', list: [[3150, 225], [3660, 245], [4190, 230], [4710, 235]] },
        { load: handsaw, id: 'handsaw_board_run_01', list: [[3905, 285], [4420, 290], [4945, 285]], gainDb: [-10, -8] },
        { load: handsaw, id: 'handsaw_board_run_02', list: [[270, 215], [770, 240], [1300, 225], [2305, 235]] },
      ]),
      hum(handsaw, 'handsaw_deep_plank_run_02', [[0, 260], [720, 260], [1410, 260], [2115, 260]], { gainDb: [-8, -5] }),
      hum(handsaw, 'handsaw_deep_plank_run_02', [[0, 260], [720, 260], [1410, 260], [2115, 260]], { atMs: 525, gainDb: [-8, -5] }),
    ],
    // A deep-toothed saw tears through a wide plank, two heavy strokes.
    [
      ...strokes([
        { load: handsaw, id: 'handsaw_deep_plank_run_02', list: [[0, 310], [720, 315], [1410, 330]] },
        { load: handsaw, id: 'handsaw_deep_plank_run_02', list: [[310, 410], [1035, 375], [1740, 375]], gainDb: [-12, -10] },
        { load: handsaw, id: 'handsaw_deep_plank_run_01', list: [[2890, 370], [4320, 330], [5020, 330]] },
      ]),
      strokes([{ load: handsaw, id: 'big_saw_run_02', list: [[0, 290], [1435, 215], [1900, 205], [4080, 225]] }], { gainDb: [-8, -5] })[0],
    ],
    // A fine saw working fast.
    [
      ...strokes([
        { load: handsaw, id: 'handsaw_fast_run_02', list: [[0, 250], [480, 235], [950, 215]] },
        { load: handsaw, id: 'handsaw_fast_run_02', list: [[250, 230], [715, 235], [1165, 250]], gainDb: [-6, -4] },
        { load: handsaw, id: 'handsaw_fast_run_01', list: [[720, 225], [1180, 245], [1645, 250]] },
        { load: handsaw, id: 'handsaw_fast_run_01', list: [[490, 230], [945, 235], [1895, 230]], gainDb: [-6, -4] },
        { load: handsaw, id: 'handsaw_fast_run_01', list: [[265, 225], [2125, 245], [3065, 250]] },
        { load: handsaw, id: 'handsaw_fast_run_01', list: [[2370, 230], [2830, 235], [3805, 230]], gainDb: [-7, -5] },
      ]),
      hum(handsaw, 'big_saw_run_02', [[545, 205], [1000, 200], [2325, 200]], { atMs: 10, lowpassHz: 1500 }),
      hum(handsaw, 'big_saw_run_02', [[2780, 200], [3220, 200], [4510, 225]], { atMs: 465, lowpassHz: 1500 }),
    ],
  ] },

  'file-metal': { designs: [
    // One long push of a rasp along steel, then a shorter one.
    [
      [1, 2, 3].map(n => file(`rasp_steel_stroke_${two(n)}`, [[], [20, 60], [70, 120], [30, 90]][n], { durationMs: [740, 800], fadeInMs: 25, fadeOutMs: 160, pitch: [-1.5, 1] })),
      [4, 6, 8, 10].map(n => file(`rasp_steel_stroke_${two(n)}`, [0, 15], { atMs: [600, 660], durationMs: 460, fadeInMs: 12, fadeOutMs: 100, gainDb: [-4, -1], pitch: [-1.5, 1] })),
    ],
    // A flat file goes back and forth quickly over an edge.
    [
      ...strokes([
        { load: file, id: 'file_metal_quick_run_01', list: [[625, 155], [1195, 160], [1510, 150], [1800, 155]] },
        { load: file, id: 'file_metal_quick_run_01', list: [[1055, 140], [1355, 155], [1660, 140], [1955, 140]], gainDb: [-6, -4] },
        { load: file, id: 'file_metal_quick_run_02', list: [[130, 145], [410, 145], [1240, 145], [1660, 150]] },
        { load: file, id: 'file_metal_quick_run_02', list: [[275, 135], [820, 145], [1100, 140], [1385, 140]], gainDb: [-3, -1] },
        { load: file, id: 'file_metal_quick_run_02', list: [[555, 130], [685, 135], [965, 135], [1810, 140]] },
        { load: file, id: 'file_metal_quick_run_01', list: [[475, 150], [780, 135], [3090, 130], [3640, 140]], gainDb: [-5, -3] },
      ]),
      hum(file, 'file_steel_chain_run_01', [[210, 180], [835, 155], [1120, 165]], { lowpassHz: 1800, gainDb: [-10, -7] }),
    ],
    // Smoothing the edge of an aluminium sheet. The whole sheet answers.
    [
      ...strokes([
        { load: file, id: 'file_aluminium_sheet_run_01', list: [[265, 240], [735, 250], [1200, 240], [1665, 260]] },
        { load: file, id: 'file_aluminium_sheet_run_01', list: [[505, 230], [985, 215], [1440, 225], [1925, 220]], gainDb: [-5, -3] },
        { load: file, id: 'file_aluminium_sheet_run_01', list: [[2145, 255], [2625, 255], [3105, 255], [3585, 270]] },
        { load: file, id: 'file_aluminium_sheet_run_01', list: [[2400, 225], [2880, 225], [3360, 225], [3855, 225]], gainDb: [-5, -3] },
      ], { highpassHz: 420 }),
      [5, 7, 9].map(n => file(`rasp_steel_stroke_${two(n)}`, 10, { atMs: [0, 20], durationMs: 260, fadeInMs: 30, fadeOutMs: 90, gainDb: [-11, -8], pitch: [-3, -1] })),
      [4, 8, 10].map(n => file(`rasp_steel_stroke_${two(n)}`, 10, { atMs: [470, 490], durationMs: 260, fadeInMs: 30, fadeOutMs: 90, gainDb: [-11, -8], pitch: [-3, -1] })),
    ],
    // Slower strokes with a file that chatters on the edge.
    [
      ...strokes([
        { load: file, id: 'file_steel_chain_run_01', list: [[210, 180], [540, 160], [835, 155], [1120, 165]] },
        { load: file, id: 'file_steel_chain_run_01', list: [[390, 150], [700, 135], [990, 130], [1565, 125]], gainDb: [-7, -5] },
        { load: file, id: 'file_steel_chain_run_01', list: [[1400, 165], [1690, 140], [1945, 140], [2490, 140]] },
        { load: file, id: 'file_steel_chain_run_01', list: [[2365, 125], [2630, 125], [2900, 125]], gainDb: [-7, -5] },
        { load: file, id: 'file_steel_chain_run_01', list: [[2755, 145], [3025, 145], [2490, 140]] },
      ], { highpassHz: 180 }),
      ...strokes([
        { load: file, id: 'file_metal_quick_run_03', list: [[270, 165], [435, 165], [880, 150]] },
        { load: file, id: 'file_metal_quick_run_03', list: [[600, 135], [1845, 150], [2565, 125]] },
        { load: file, id: 'file_metal_quick_run_03', list: [[735, 145], [1995, 145], [2420, 145]] },
        { load: file, id: 'file_metal_quick_run_03', list: [[3395, 120], [2690, 140], [2565, 125]] },
        { load: file, id: 'file_metal_quick_run_03', list: [[2830, 145], [3105, 140], [3245, 150]] },
      ], { gainDb: [-6, -4] }),
    ],
  ] },

  hacksaw: { designs: [
    // Sawing through a steel bolt: two hard strokes, two light ones.
    [
      ...strokes([
        { load: hacksaw, id: 'hacksaw_steel_bolt_run_01', list: [[1010, 230], [1500, 240], [2000, 240], [2505, 255]] },
        { load: hacksaw, id: 'hacksaw_steel_bolt_run_01', list: [[1240, 260], [1740, 260], [2240, 265], [2760, 260]], gainDb: [-9, -7] },
        { load: hacksaw, id: 'hacksaw_steel_bolt_run_01', list: [[3020, 255], [3520, 250], [4020, 235], [5020, 235]] },
        { load: hacksaw, id: 'hacksaw_steel_bolt_run_01', list: [[3275, 245], [3770, 250], [4255, 260], [5255, 260]], gainDb: [-10, -8] },
      ]),
      hum(hacksaw, 'hacksaw_metal_run_01', [[685, 230], [1300, 230], [1930, 230]], { lowpassHz: 1200 }),
      hum(hacksaw, 'hacksaw_metal_run_01', [[3960, 230], [4245, 230], [4835, 230]], { atMs: 495, lowpassHz: 1200 }),
    ],
    // A coarse blade in a thick bar, close and rough.
    [
      ...strokes([
        { load: hacksaw, id: 'hacksaw_metal_run_01', list: [[1300, 320], [2245, 330], [2910, 325]] },
        { load: hacksaw, id: 'hacksaw_metal_run_01', list: [[980, 320], [1620, 310], [2575, 335]], gainDb: [-3, -1] },
        { load: hacksaw, id: 'hacksaw_metal_run_01', list: [[3960, 285], [4245, 310], [5110, 270]] },
      ]),
      hum(hacksaw, 'hacksaw_iron_run_01', [[0, 270], [585, 290], [3655, 275]], { lowpassHz: 1600 }),
    ],
    // Quick strokes on an iron pipe that sings along.
    [
      ...strokes([
        { load: hacksaw, id: 'hacksaw_iron_run_01', list: [[0, 270], [585, 290], [3655, 275]] },
        { load: hacksaw, id: 'hacksaw_iron_run_01', list: [[270, 315], [875, 255], [1325, 290]], gainDb: [-6, -4] },
        { load: hacksaw, id: 'hacksaw_iron_run_01', list: [[1615, 185], [2025, 205], [2885, 185]] },
        { load: hacksaw, id: 'hacksaw_iron_run_01', list: [[1800, 225], [2230, 185], [2555, 180]], gainDb: [-6, -4] },
        { load: hacksaw, id: 'hacksaw_iron_run_01', list: [[3070, 195], [4640, 200], [4245, 160]] },
      ]),
      hum(hacksaw, 'hacksaw_steel_bolt_run_02', [[250, 260], [780, 245], [1300, 250]], { lowpassHz: 5000 }),
    ],
    // The bolt is nearly through: strokes get longer and the cut starts to sing.
    [
      ...strokes([
        { load: hacksaw, id: 'hacksaw_steel_bolt_run_03', list: [[265, 275], [850, 270], [1425, 275]] },
        { load: hacksaw, id: 'hacksaw_steel_bolt_run_03', list: [[540, 310], [1120, 305], [2020, 300]], gainDb: [-9, -7] },
        { load: hacksaw, id: 'hacksaw_steel_bolt_run_03', list: [[1700, 320], [2320, 320], [2640, 285]] },
      ]),
      hum(hacksaw, 'hacksaw_metal_run_01', [[4245, 260], [4555, 260], [5655, 260]], { lowpassHz: 1200 }),
    ],
  ] },

  generator: { loopMs: 6000, designs: [
    // A small diesel set on a building site, its single cylinder knocking.
    [
      run(generator, 'small_diesel_generator_run_01', [[2300, 0.181], [1300, 0.306], [3800, -0.97], [250, -0.849]], 6000),
      run(generator, 'emergency_generator_run_01', [[1750, 0], [250, 0.4], [4350, 0.6]], 6000, { gainDb: [-13, -10], lowpassHz: 300 }),
    ],
    // A big standby set: a wall of engine with a slow throb.
    [
      run(generator, 'big_diesel_generator_run_01', [[250, -0.012], [1500, -0.017], [2700, -0.803], [3600, 0.323]], 6000),
      run(generator, 'small_diesel_generator_run_01', [[750, 0], [2750, 0], [4750, 0]], 6000, { gainDb: [-14, -11], highpassHz: 1800 }),
    ],
    // A portable petrol set puttering behind a stall.
    [
      run(generator, 'portable_generator_run_01', [[250, -0.273], [1050, 0.957]], 6000),
      run(generator, 'small_diesel_generator_run_01', [[750, -0.5], [2750, 0.4], [4750, 0]], 6000, { gainDb: [-12, -9] }),
    ],
    // A large emergency set in its housing, deep and heavy.
    [
      run(generator, 'emergency_generator_run_01', [[1750, -0.474], [250, 0.657], [2900, -0.241], [1000, -0.474]], 6000),
      run(generator, 'big_diesel_generator_run_01', [[250, 0], [2100, 0], [4000, 0]], 6000, { gainDb: [-9, -6], highpassHz: 500 }),
    ],
  ] },

  'generator-start': { designs: [
    // The starter turns a small diesel over, it knocks twice and runs.
    [
      [generator('small_diesel_generator_start_01', [30, 60], { durationMs: 4300, fadeInMs: 6, fadeOutMs: 900, pitch: [-0.8, 0.8], gainDb: [-3, -2] })],
      [generator('big_diesel_generator_start_01', 1500, { atMs: 1560, durationMs: 2700, fadeInMs: 200, fadeOutMs: 900, gainDb: [-13, -10], lowpassHz: 500 })],
    ],
    // A big standby set: a relay, a heavy starter, then the engine roars up.
    [
      [generator('big_diesel_generator_start_01', [40, 70], { durationMs: 4400, fadeInMs: 6, fadeOutMs: 900, gainDb: [-3, -2], pitch: [-0.8, 0.8] })],
      [generator('small_diesel_generator_start_01', [60, 90], { durationMs: 1500, fadeInMs: 6, fadeOutMs: 500, gainDb: [-9, -6] })],
    ],
    // A small petrol set on a pull cord. One pull for nothing, the second one catches and it revs up.
    [
      [generator('small_engine_pull_start_01', 60, { durationMs: 720, fadeInMs: 4, fadeOutMs: 240, gainDb: [-6, -4], pitch: [-1, 1] })],
      cuts(chainsaw, [['chainsaw_failed_pull_01', 150], ['chainsaw_failed_pull_02', 90], ['chainsaw_failed_pull_04', 80]], { durationMs: 700, fadeInMs: 6, fadeOutMs: 160, gainDb: [-10, -7], highpassHz: 160, pitch: [-4, -2] }),
      piece(generator, [['small_engine_pull_start_01', 1330, -3]], 640, 1700, { fadeInMs: 40, fadeOutMs: 160 }),
      piece(generator, [['small_engine_pull_start_01', 3520], ['small_engine_pull_start_01', 3600]], 2180, 1900, { fadeInMs: 160, fadeOutMs: 900 }),
    ],
  ] },

  'air-compressor': { loopMs: 6000, designs: [
    // One big cylinder pumping steadily.
    [
      run(compressor, 'piston_compressor_run_01', [[4100, -0.055], [3450, 0.902], [4750, -0.055]], 6000),
      run(compressor, 'garage_compressor_run_01', [[250, 0], [2250, -0.5], [3750, 0.5]], 6000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
    // A garage compressor filling its tank, a hard electric rattle.
    [
      run(compressor, 'garage_compressor_run_01', [[3050, 0.798], [3700, -0.515]], 6000),
      run(compressor, 'piston_compressor_run_01', [[250, 0], [4250, 0.3]], 6000, { gainDb: [-14, -11], lowpassHz: 700 }),
    ],
    // A workshop compressor in the corner, fast and tinny.
    [
      run(compressor, 'workshop_compressor_run_01', [[250, -0.429], [1450, -0.864], [2700, 0.422]], 6000, { lowpassHz: 8000 }),
      run(compressor, 'piston_compressor_run_01', [[750, 0], [3750, 0]], 6000, { gainDb: [-11, -8], lowpassHz: 900 }),
    ],
  ] },

  lawnmower: { loopMs: 6000, designs: [
    // A petrol mower standing with the engine running, close.
    [
      run(mower, 'petrol_mower_idle_01', [[1000, -0.113], [5150, 0.083]], 6000),
      run(mower, 'petrol_mower_walking_01', [[250, 0], [2750, 0.5], [5250, -0.5]], 6000, { gainDb: [-13, -10], highpassHz: 2500 }),
    ],
    // A small mower cutting at full speed.
    [
      run(mower, 'small_mower_run_01', [[1800, -0.385], [3700, 0.275], [1150, -0.37]], 6000),
      run(mower, 'petrol_mower_idle_01', [[500, 0], [3000, 0.4], [5500, -0.4]], 6000, { gainDb: [-12, -9], lowpassHz: 900 }),
    ],
    // Pushed up and down the lawn, so it swells and turns away.
    [
      run(mower, 'petrol_mower_walking_01', [[4700, -0.692]], 6000),
      run(mower, 'petrol_mower_idle_01', [[1000, -0.1], [3000, 0.3], [5500, -0.3]], 6000, { gainDb: [-14, -11], lowpassHz: 1500 }),
    ],
    // Low throttle on thick grass.
    [
      run(mower, 'low_throttle_mower_01', [[900, -0.928], [250, -0.788]], 6000),
      run(mower, 'small_mower_run_01', [[250, -0.5], [2250, 0], [4250, 0.5]], 6000, { gainDb: [-15, -12], highpassHz: 1500 }),
    ],
  ] },

  'water-pump': { loopMs: 6000, designs: [
    // A cast-iron village pump. The handle clanks and water falls in the trough.
    [
      run(pump, 'village_hand_pump_run_01', [[1950, 0.687], [250, 0.643], [5650, 0.45]], 6000),
      run(pump, 'yard_hand_pump_run_01', [[250, 0], [1500, 0], [2300, 0]], 6000, { gainDb: [-14, -11], highpassHz: 1500 }),
    ],
    // A yard pump with a loose handle, water gushing hard.
    [
      run(pump, 'yard_hand_pump_run_01', [[350, 0.249], [1050, 0.112], [2300, 0.385]], 6000),
      run(pump, 'village_hand_pump_run_01', [[450, 0.4], [2750, -0.4], [5500, 0]], 6000, { gainDb: [-15, -12], lowpassHz: 1200 }),
    ],
    // A rusty pump knocks on every stroke and spits water in bursts.
    [
      run(pump, 'rusty_pump_water_run_01', [[250, -0.32], [1050, 0.261]], 6000, { gainDb: [-2, 0] }),
      run(pump, 'rusty_hand_pump_run_01', [[3450, 0.801], [2100, 0.817], [250, 0.77]], 6000, { gainDb: [-5, -3] }),
    ],
  ] },

  welding: { loopMs: 6000, designs: [
    // An arc held steady on a seam, spitting.
    [
      run(welder, 'arc_weld_run_01', [[2400, -0.644], [1450, -0.113], [650, 0.317]], 6000),
      run(welder, 'stick_weld_starts_run_01', [[900, 0.715], [250, -0.02]], 6000, { gainDb: [-15, -12], highpassHz: 2000 }),
    ],
    // On a building site: a fierce even arc that throws a shower of sparks.
    [
      run(welder, 'site_arc_weld_run_01', [[250, 0.709], [3300, 0.69], [4700, -0.918], [950, -0.122]], 6000, { highpassHz: 1800 }),
      run(welder, 'arc_weld_long_run_01', [[250, 0.169], [1100, -0.218], [4700, -0.13]], 6000, { gainDb: [-13, -10] }),
    ],
    // A long bead on thick plate, close to the shower of sparks.
    [
      run(welder, 'arc_weld_long_run_01', [[250, 0.169], [4700, -0.13], [1100, -0.218]], 6000),
      run(welder, 'arc_weld_run_01', [[250, 0.8], [2250, -0.8]], 6000, { gainDb: [-12, -9], lowpassHz: 1500 }),
    ],
  ] },

  'chainsaw-idle': { loopMs: 5000, designs: [
    // A big felling saw ticking over between cuts.
    [
      run(chainsaw, 'forest_chainsaw_idle_01', [[1800, 0.319], [6200, 0.93], [4800, -0.445]], 5000),
      run(chainsaw, 'chainsaw_idle_02', [[500, 0], [2000, 0]], 5000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
    // A small saw close by, lumpy and rattling.
    [
      run(chainsaw, 'chainsaw_idle_02', [[1100, -0.946], [350, -0.435], [2050, 0.956], [2950, 0.606]], 5000),
      run(chainsaw, 'forest_chainsaw_idle_01', [[250, 0.4], [3250, -0.4], [6250, 0]], 5000, { gainDb: [-12, -9], lowpassHz: 600 }),
    ],
    // A two-stroke with a loud exhaust, set down on the ground and left running.
    [
      run(chainsaw, 'chainsaw_exterior_idle_01', [[350, 0.045], [1200, 0.159]], 5000),
      run(chainsaw, 'chainsaw_idle_01', [[450, 0.121], [1100, 0.387]], 5000, { gainDb: [-10, -7], highpassHz: 900 }),
    ],
    // Fresh from a cold start, idling fast and uneven.
    [
      run(chainsaw, 'chainsaw_cold_idle_01', [[500, -0.157], [1150, -0.635]], 5000),
      run(chainsaw, 'forest_chainsaw_idle_01', [[750, 0], [3750, 0], [6450, 0]], 5000, { gainDb: [-12, -9], lowpassHz: 700 }),
    ],
  ] },

  'circular-saw': { designs: [
    // A table saw bites into a plank, screams through it and lets the offcut go.
    [
      piece(saw, [['table_saw_cut_01', 620], ['table_saw_cut_02', 250, -0.7]], 0, 1500, { fadeInMs: 40, fadeOutMs: 140 }),
      piece(saw, [['table_saw_cut_04', 250, 1.5], ['table_saw_cut_02', 3910, 0], ['table_saw_cut_01', 4550, 0.5]], 1370, 1600, { fadeInMs: 140, fadeOutMs: 650 }),
    ],
    // The blade jumps to speed, then goes straight into the wood.
    [
      piece(saw, [['circular_saw_spin_up_01', 0, -5], ['circular_saw_spin_up_01', 12, -5]], 0, 620, { fadeInMs: 3, fadeOutMs: 200 }),
      piece(saw, [['circular_saw_plank_start_01', 250], ['circular_saw_plank_start_01', 350]], 380, 1500, { fadeInMs: 200, fadeOutMs: 200 }),
      piece(saw, [['circular_saw_plank_end_01', 250], ['circular_saw_plank_end_01', 390]], 1680, 1900, { fadeInMs: 200, fadeOutMs: 1000 }),
    ],
    // A chop saw spins up, slices through plywood and runs down.
    [
      piece(saw, [['chop_saw_start_01', 45, -3]], 0, 1250, { fadeInMs: 2, fadeOutMs: 220 }),
      piece(saw, [['chop_saw_cut_plywood_01', 250], ['chop_saw_cut_plywood_01', 400], ['chop_saw_cut_plywood_01', 1550, -0.5]], 1030, 1100, { fadeInMs: 220, fadeOutMs: 160 }),
      piece(saw, [['chop_saw_spin_down_01', 250, -3.5], ['chop_saw_spin_down_01', 330, -3.5]], 1970, 1900, { fadeInMs: 160, fadeOutMs: 900 }),
    ],
    // A thick board on a big table saw: it snaps at the edge, tears through and drops off.
    [
      piece(saw, [['table_saw_board_start_02', 110, -1.5], ['table_saw_board_start_01', 250]], 0, 1500, { fadeInMs: 4, fadeOutMs: 200 }),
      piece(saw, [['table_saw_board_end_01', 700, -1.5], ['table_saw_board_end_02', 800, 1.5], ['table_saw_board_end_02', 950, 1.5]], 1300, 1700, { fadeInMs: 200, fadeOutMs: 700 }),
    ],
    // A hand-held saw on a two-by-six: a click, the motor howls, the blade labours.
    [
      piece(saw, [['circular_saw_cut_board_01', 60]], 0, 1100, { fadeInMs: 2, fadeOutMs: 150 }),
      piece(saw, [['circular_saw_cut_board_01', 2900], ['circular_saw_cut_board_01', 3500], ['circular_saw_cut_board_01', 4100]], 950, 900, { fadeInMs: 150, fadeOutMs: 150 }),
      piece(saw, [['circular_saw_cut_board_end_01', 100], ['circular_saw_cut_board_end_01', 220]], 1700, 1900, { fadeInMs: 150, fadeOutMs: 900 }),
    ],
  ] },

  'angle-grinder': { designs: [
    // A big disc, already spinning, touches down on a bolt head, grinds through and lifts off.
    [
      piece(grinder, [['big_angle_grinder_cut_01', 180], ['big_angle_grinder_cut_01', 300]], 0, 1750, { fadeInMs: 30, fadeOutMs: 160 }),
      piece(grinder, [['big_angle_grinder_cut_off_01', 450], ['big_angle_grinder_cut_off_01', 250]], 1600, 1700, { fadeInMs: 160, fadeOutMs: 800 }),
    ],
    // Three short touches on a weld.
    [
      ...[0, 640, 1230].map((atMs, i) => cuts(grinder, [['angle_grinder_metal_bar_run_01', 250], ['angle_grinder_metal_bar_run_01', 1450], ['angle_grinder_metal_bar_run_01', 3750], ['angle_grinder_metal_bar_run_01', 5550], ['angle_grinder_metal_bar_run_01', 7450]].filter((_, k) => k % 3 !== i), { atMs: atMs ? [atMs - 40, atMs + 40] : 0, durationMs: [400, 340, 620][i], fadeInMs: 12, fadeOutMs: [150, 130, 320][i], gainDb: [-1.5, 0], pitch: [-1, 1] })),
      cuts(grinder, [['angle_grinder_free_spin_01', 250], ['angle_grinder_free_spin_02', 250], ['angle_grinder_free_spin_02', 1350]], { durationMs: 2300, fadeInMs: 30, fadeOutMs: 700, gainDb: [-11, -9], pitch: [-1, 1] }),
    ],
    // The switch clicks, the motor winds up, and the disc leans into the steel.
    [
      piece(grinder, [['flex_angle_grinder_start_01', 380], ['flex_angle_grinder_start_01', 250]], 0, 1150, { fadeInMs: 4, fadeOutMs: 260 }),
      piece(grinder, [['flex_angle_grinder_grind_01', 4050], ['flex_angle_grinder_grind_01', 3900], ['flex_angle_grinder_grind_01', 250]], 880, 1650, { fadeInMs: 200, fadeOutMs: 480 }),
      piece(grinder, [['angle_grinder_free_spin_01', 2650], ['angle_grinder_free_spin_01', 2850]], 1900, 1500, { gainDb: [-9, -7], fadeInMs: 300, fadeOutMs: 900 }),
    ],
  ] },

  'impact-wrench': { designs: [
    // Trigger, trigger, and a long pull: the nut is tight and the air motor winds down.
    [
      cuts(impact, [['air_wrench_bursts_01', 0], ['air_wrench_bursts_02', 380], ['air_wrench_bursts_03', 330], ['air_wrench_bursts_03', 0]], { durationMs: 1720, fadeInMs: 3, fadeOutMs: 450, pitch: [-1, 1] }),
      piece(impact, [['nut_gun_run_01', 600], ['nut_gun_run_01', 1500], ['nut_gun_run_01', 2400]], 0, 230, { gainDb: [-9, -6], fadeInMs: 3, fadeOutMs: 60, pitch: [-2, 0] }),
    ],
    // An air wrench on a wheel nut: a short burst, then it leans in and hammers it tight.
    [
      piece(impact, [['nut_gun_run_01', 4420], ['nut_gun_run_01', 4350], ['nut_gun_run_01', 4480]], 0, 520, { fadeInMs: 3, fadeOutMs: 160 }),
      piece(impact, [['nut_gun_run_01', 25], ['nut_gun_run_01', 40]], 340, 520, { fadeInMs: 3, fadeOutMs: 50 }),
      piece(impact, [['nut_gun_run_01', 4060], ['nut_gun_run_01', 3930], ['nut_gun_run_01', 4000]], 810, 760, { fadeInMs: 50, fadeOutMs: 60 }),
    ],
    // A cordless driver runs the bolt home and chatters against the stop.
    [
      [
        ['impact_driver_seat_screw_01', 250], ['impact_driver_seat_screw_02', 230], ['impact_driver_seat_screw_03', 250], ['impact_driver_seat_screw_04', 300], ['impact_driver_drive_screw_02', 250],
      ].map(([id, startMs]) => impact(id, startMs, { durationMs: 1150, fadeInMs: 10, fadeOutMs: 200, pitch: [-1, 1] })),
      piece(impact, [['impact_driver_spin_03', 100], ['impact_driver_drive_screw_01', 250]], 0, 420, { gainDb: [-13, -10], fadeInMs: 8, fadeOutMs: 200 }),
    ],
    // A one-inch gun on a truck wheel. The air sighs out when the trigger goes.
    [
      piece(impact, [['one_inch_impact_gun_01', 10], ['one_inch_impact_gun_01', 120], ['one_inch_impact_gun_01', 230]], 0, 1330, { fadeInMs: 3, fadeOutMs: 250, pitch: [-1.5, 0] }),
      piece(impact, [['nut_gun_run_01', 600], ['nut_gun_run_01', 1500], ['nut_gun_run_01', 2400]], 0, 900, { gainDb: [-9, -6], fadeInMs: 3, fadeOutMs: 120, pitch: [-2, 0] }),
    ],
    // A garage wrench loosens a stubborn nut: slow blows, then it spins free.
    [
      piece(impact, [['impact_wrench_burst_01', 280], ['impact_wrench_burst_04', 180], ['impact_wrench_burst_03', 180]], 0, 900, { fadeInMs: 12, fadeOutMs: 80 }),
      piece(impact, [['impact_wrench_burst_01', 1050], ['impact_wrench_burst_04', 2150], ['impact_wrench_burst_03', 3350]], 830, 850, { fadeInMs: 80, fadeOutMs: 250 }),
    ],
  ] },

  'nail-gun': { designs: [
    // A brad nailer against a board: the shot, the driver coming back, a puff of air.
    [
      takes(nailer, 'brad_nailer_shot', [1, 2, 3, 4, 5, 6, 7, 8, 9], { durationMs: 460, fadeOutMs: 200, pitch: [-1.5, 0.5] }),
      takes(nail, 'hammer_nail_workbench', [1, 2, 3, 4, 6, 7], { gainDb: [-8, -5], lowpassHz: 700, durationMs: 260, fadeOutMs: 160, pitch: [-2, 0] }),
    ],
    // A framing nailer: one hard bang into a beam.
    [
      [nailer('nail_gun_shot_01', 0, { durationMs: 340, fadeOutMs: 100, pitch: [-1.5, 1] })],
      takes(nailer, 'brad_nailer_shot', [1, 3, 4, 6, 7, 9], { gainDb: [-9, -6], durationMs: 420, fadeOutMs: 180, pitch: [-1, 1] }),
      takes(nail, 'framing_hammer_nail', [3, 4, 5, 6, 7], { gainDb: [-10, -7], lowpassHz: 1500, durationMs: 220, fadeOutMs: 130, pitch: [-3, -1] }),
    ],
    // A stapler gun slams a staple into plywood and the handle springs back.
    [
      takes(nailer, 'staple_gun_plywood', [1, 2, 3, 4], { durationMs: 580, fadeOutMs: 200, pitch: [-1.5, 1] }),
      takes(nail, 'hammer_nail_heavy', [1, 2, 3, 4], { gainDb: [-9, -6], lowpassHz: 700, durationMs: 240, fadeOutMs: 150, pitch: [-1, 1] }),
    ],
    // A heavy air nailer thumps and vents.
    [
      [nailer('air_nailer_double_shot_01', 16, { durationMs: 300, fadeOutMs: 160, pitch: [-1, 1] }), nailer('air_nailer_double_shot_01', 326, { durationMs: 380, fadeOutMs: 200, pitch: [-1, 1] })],
      takes(nailer, 'brad_nailer_shot', [2, 5, 7, 8], { gainDb: [-7, -4], highpassHz: 1200, durationMs: 420, fadeOutMs: 180, pitch: [-3, -1] }),
      takes(nail, 'hammer_nail_heavy', [1, 2, 3, 4], { gainDb: [-8, -5], lowpassHz: 500, durationMs: 240, fadeOutMs: 150, pitch: [-2, 0] }),
    ],
  ] },

  'chisel-stone': { designs: [
    // A steel chisel rings on marble and a few chips drop.
    [
      takes(mason, 'chisel_ring_blow', [1, 2, 3, 5, 6, 7, 9, 10], { durationMs: 215, fadeOutMs: 90, pitch: [-1.5, 0.5] }),
      takes(mason, 'hammer_rock_blow', [1, 4, 9, 11, 12, 14], { gainDb: [-7, -4], lowpassHz: 1800, durationMs: 200, fadeOutMs: 130, pitch: [-1, 2] }),
      [1, 2, 3].map(n => other(`stone-strikes/stone_impact_debris_0${n}`, [300, 900], { atMs: [70, 110], durationMs: 420, fadeInMs: 20, fadeOutMs: 260, gainDb: [-24, -20], highpassHz: 900 })),
    ],
    // A hard dry blow: the point cracks into sandstone.
    [
      takes(mason, 'chisel_dry_stone_hit', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], { durationMs: 360, fadeOutMs: 220, pitch: [-1.5, 1] }),
      takes(mason, 'hammer_rock_blow', [2, 3, 5, 8, 10, 13, 16], { gainDb: [-6, -3], lowpassHz: 2500, durationMs: 260, fadeOutMs: 160, pitch: [-1, 1] }),
    ],
    // Two quick taps on a fine chisel. The steel sings after the second one.
    [
      takes(mason, 'chisel_marble_hit', [2, 3, 6, 7, 8, 9, 10, 11], { gainDb: [-5, -3], durationMs: 280, fadeOutMs: 120, pitch: [-1, 1] }),
      takes(mason, 'chisel_marble_hit', [3, 6, 8, 9, 11], { atMs: [185, 230], durationMs: 430, fadeOutMs: 200, pitch: [-1, 1] }),
      takes(mason, 'chisel_dry_blow', [1, 3, 4, 5, 7], { gainDb: [-7, -4], durationMs: 230, fadeOutMs: 110, pitch: [-1, 1] }),
      [1, 2, 3].map(n => other(`stone-strikes/stone_impact_debris_0${n}`, [300, 900], { atMs: [260, 300], durationMs: 380, fadeInMs: 20, fadeOutMs: 240, gainDb: [-22, -18], highpassHz: 900 })),
    ],
    // A heavy hammer on a blunt point: the block takes most of it.
    [
      takes(mason, 'hammer_rock_blow', [2, 3, 5, 8, 13, 14, 16], { durationMs: 420, fadeOutMs: 220, pitch: [-1, 1.5] }),
      takes(mason, 'chisel_dry_blow', [1, 2, 3, 4, 5, 6, 7, 8], { gainDb: [-2, 0], durationMs: 230, fadeOutMs: 110, pitch: [-3, -1] }),
    ],
  ] },

  'chisel-wood': { designs: [
    // A mallet drives the chisel into oak and a chip splits off.
    [
      takes(carve, 'mallet_chisel_wood', [1, 2, 3, 4, 5, 8, 9, 10], { durationMs: 480, fadeOutMs: 300, pitch: [-1, 1] }),
      cuts(carve, [['gouge_push_wood_02', 25], ['gouge_push_wood_04', 420], ['gouge_push_wood_01', 520]], { atMs: [18, 34], gainDb: [-9, -6], durationMs: 150, fadeInMs: 4, fadeOutMs: 70, pitch: [-1, 2] }),
    ],
    // A gouge pushed by hand curls off a long shaving.
    [
      cuts(carve, [['gouge_push_wood_01', 100], ['gouge_push_wood_04', 20], ['gouge_push_wood_05', 30], ['gouge_push_wood_03', 40]], { durationMs: 600, fadeInMs: 15, fadeOutMs: 80, highpassHz: 110, pitch: [-1, 1] }),
      cuts(carve, [['knife_carve_wood_01', 20], ['knife_carve_wood_02', 20]], { atMs: [380, 440], gainDb: [-5, -2], durationMs: 165, fadeInMs: 10, fadeOutMs: 30, pitch: [-1, 1] }),
    ],
    // One knock to set the edge, then it is worked down along the grain.
    [
      takes(carve, 'mallet_chisel_wood', [2, 4, 5, 8, 10], { gainDb: [-3, -1], durationMs: 420, fadeOutMs: 260, pitch: [0, 2] }),
      cuts(carve, [['chisel_door_wood_run_01', 180], ['chisel_door_wood_run_01', 760], ['chisel_door_wood_run_01', 3080], ['chisel_door_wood_run_01', 3980]], { atMs: [130, 180], durationMs: 560, fadeInMs: 25, fadeOutMs: 120, highpassHz: 110, pitch: [-1, 1] }),
    ],
  ] },

  'plane-wood': { designs: [
    // One full push of a jointer plane. The blade bites and the shaving hisses through the mouth.
    [
      cuts(plane, [['jointer_plane_stroke_01', 140], ['jointer_plane_stroke_02', 235], ['jointer_plane_stroke_03', 320], ['jointer_plane_stroke_04', 130], ['jointer_plane_stroke_05', 40]], { durationMs: 900, fadeInMs: 15, fadeOutMs: 160, pitch: [-1, 1] }),
      cuts(plane, [['long_board_plane_stroke_01', 1200], ['long_board_plane_stroke_02', 1500], ['long_board_plane_stroke_03', 1700]], { gainDb: [-14, -11], durationMs: 820, fadeInMs: 160, fadeOutMs: 200, lowpassHz: 1600 }),
    ],
    // Two short strokes with a small smoothing plane.
    [
      cuts(plane, [['smoothing_plane_run_01', 250], ['smoothing_plane_run_01', 820], ['smoothing_plane_run_01', 1365]], { durationMs: 380, fadeInMs: 14, fadeOutMs: 130, highpassHz: 90, pitch: [-0.5, 0.5] }),
      cuts(plane, [['smoothing_plane_run_01', 2640], ['smoothing_plane_run_01', 3190], ['smoothing_plane_run_01', 1365]], { atMs: [350, 390], durationMs: 380, fadeInMs: 24, fadeOutMs: 130, highpassHz: 90, pitch: [-0.5, 0.5] }),
      cuts(plane, [['jointer_plane_stroke_02', 420], ['jointer_plane_stroke_03', 560], ['jointer_plane_stroke_05', 260]], { gainDb: [-9, -6], durationMs: 330, fadeInMs: 40, fadeOutMs: 130, pitch: [1, 3] }),
      cuts(plane, [['jointer_plane_stroke_01', 360], ['jointer_plane_stroke_04', 380], ['jointer_plane_stroke_05', 400]], { atMs: 380, gainDb: [-9, -6], durationMs: 320, fadeInMs: 40, fadeOutMs: 90, pitch: [1, 3] }),
    ],
    // A long even push down a wide board.
    [
      piece(plane, [['long_board_plane_stroke_01', 20], ['long_board_plane_stroke_02', 60], ['long_board_plane_stroke_03', 100], ['long_board_plane_stroke_04', 60]], 0, 850, { fadeInMs: 12, fadeOutMs: 160 }),
      piece(plane, [['long_board_plane_stroke_01', 3300], ['long_board_plane_stroke_02', 3500], ['long_board_plane_stroke_03', 3700], ['long_board_plane_stroke_04', 3950]], 700, 850, { fadeInMs: 160, fadeOutMs: 160 }),
      cuts(plane, [['jointer_plane_stroke_02', 420], ['jointer_plane_stroke_03', 480]], { atMs: [80, 160], gainDb: [-8, -5], durationMs: 760, fadeInMs: 200, fadeOutMs: 260, pitch: [-2, 0] }),
    ],
  ] },

  sandpaper: { designs: [
    // Coarse paper back and forth over a board.
    strokes([
      { load: sand, id: 'sanding_board_run_01', list: [[210, 170], [1475, 170], [1645, 185], [1830, 185]] },
      { load: sand, id: 'sanding_board_run_01', list: [[380, 175], [745, 220], [2015, 190]], gainDb: [-4, -2] },
      { load: sand, id: 'sanding_board_run_01', list: [[2205, 180], [2385, 175], [1830, 185]] },
      { load: sand, id: 'sanding_board_run_02', list: [[955, 175], [1130, 185], [1315, 200]], gainDb: [-4, -2] },
      { load: sand, id: 'sanding_board_run_02', list: [[340, 235], [575, 200], [1515, 195], [1950, 205]] },
    ]),
    // Long firm strokes along the grain, three of them.
    [0, 470, 940].map((at, i) => [['1', 1230, 330], ['1', 2170, 390], ['1', 3230, 390], ['1', 4240, 370], ['1', 5250, 330], ['2', 190, 430], ['2', 1150, 360]].filter((_, k) => k % 3 !== i).map(([run, start, length]) => sand(`sanding_wood_slow_run_0${run}`, start - 50, { atMs: at ? [at - 20, at + 20] : 0, durationMs: length + 160, fadeInMs: 25, fadeOutMs: 110, gainDb: i === 1 ? [-4, -2] : [-1, 0], pitch: i === 1 ? [-2, -1] : [-0.5, 0.5] }))),
    // Quick little strokes with folded paper to knock an edge down.
    [
      cuts(sand, [['sanding_fast_run_01', 330], ['sanding_fast_run_01', 1080], ['sanding_fast_run_01', 1840], ['sanding_fast_run_01', 2585], ['sanding_fast_run_01', 3265]], { durationMs: 1000, fadeInMs: 10, fadeOutMs: 160, pitch: [-1, 1] }),
      cuts(sand, [['sanding_even_run_01', 345], ['sanding_even_run_01', 1490], ['sanding_even_run_01', 2260], ['sanding_even_run_01', 3150]], { durationMs: 980, fadeInMs: 10, fadeOutMs: 180, gainDb: [-4, -1], pitch: [-2, 0] }),
    ],
    // A sanding block in three slow strokes, each set down and lifted.
    [0, 540, 1080].map((atMs, i) => [[1, 60], [2, 60], [3, 60], [4, 70]].filter(([n]) => n !== i + 2).map(([n, startMs]) => sand(`sanding_block_stroke_${two(n)}`, startMs, { atMs, durationMs: 580, fadeInMs: 12, fadeOutMs: 130, gainDb: i === 1 ? [-3, -1] : [-1, 0], pitch: [-1, 1] }))),
  ] },

  'screwdriver-turn': { designs: [
    // A long screw creaks its way into the wood, two turns of the wrist.
    [
      cuts(screw, [['screw_into_wood_run_01', 270], ['screw_into_wood_run_01', 855], ['screw_into_wood_run_01', 2160]], { durationMs: 420, fadeInMs: 6, fadeOutMs: 140, pitch: [-1, 1] }),
      cuts(screw, [['screw_into_wood_run_02', 120], ['screw_into_wood_run_02', 1150], ['screw_into_wood_run_02', 2060]], { atMs: [330, 370], durationMs: 420, fadeInMs: 6, fadeOutMs: 160, pitch: [-1, 1] }),
      cuts(screw, [['ratchet_screwdriver_turn_01', 0], ['ratchet_screwdriver_turn_02', 0]], { gainDb: [-14, -11], durationMs: 560, fadeOutMs: 140, pitch: [-5, -3] }),
    ],
    // A ratchet handle: a quick wind of clicks, then the screw takes the load.
    [
      cuts(screw, [['ratchet_screwdriver_turn_01', 30], ['ratchet_screwdriver_turn_02', 20], ['click_screwdriver_run_01', 240], ['click_screwdriver_run_02', 270]], { durationMs: 480, fadeInMs: 4, fadeOutMs: 120, pitch: [-4, -2] }),
      cuts(screw, [['screw_into_wood_run_01', 855], ['screw_into_wood_run_01', 2160], ['screw_into_wood_run_02', 1150]], { atMs: [360, 400], gainDb: [-2, 0], durationMs: 360, fadeInMs: 8, fadeOutMs: 140, pitch: [-1, 1] }),
    ],
    // A dry screw in chipboard squeaks with every twist.
    [
      cuts(screw, [['squeaky_screw_run_01', 185], ['squeaky_screw_run_01', 1110], ['squeaky_screw_run_03', 270], ['squeaky_screw_run_05', 400]], { durationMs: 460, fadeInMs: 8, fadeOutMs: 160, pitch: [-1, 1] }),
      cuts(screw, [['squeaky_screw_run_03', 2070], ['squeaky_screw_run_03', 1220], ['squeaky_screw_run_05', 1410]], { atMs: [360, 410], durationMs: 420, fadeInMs: 8, fadeOutMs: 160, pitch: [-1, 1] }),
      cuts(screw, [['screw_into_wood_run_01', 270], ['screw_into_wood_run_02', 1150]], { durationMs: 620, fadeInMs: 20, fadeOutMs: 200, gainDb: [-10, -7], pitch: [0, 2] }),
    ],
  ] },

  'wrench-turn': { designs: [
    // One swing of a ratchet wrench: the pawl runs over the teeth.
    [
      cuts(socket, [['ratchet_wrench_slow_turn_01', 20], ['ratchet_wrench_slow_turn_02', 15], ['ratchet_wrench_slow_turn_03', 50], ['ratchet_wrench_slow_turn_04', 15], ['ratchet_wrench_slow_turn_05', 20], ['ratchet_wrench_slow_turn_06', 30]], { durationMs: 480, fadeInMs: 3, fadeOutMs: 160, pitch: [-2, 0] }),
      cuts(socket, [['socket_ratchet_tighten_03', 60], ['socket_ratchet_tighten_08', 60], ['socket_ratchet_tighten_06', 60]], { gainDb: [-8, -5], durationMs: 440, fadeInMs: 3, fadeOutMs: 140, pitch: [-2, 0] }),
    ],
    // The socket snaps on and the bolt comes tight in one pull.
    [
      takes(socket, 'socket_click_on', [1, 2], { durationMs: 330, fadeOutMs: 150, pitch: [-1.5, 0.5] }).map(layer => ({ ...layer, startMs: 19 })),
      cuts(socket, [['socket_ratchet_tighten_04', 40], ['socket_ratchet_tighten_09', 40], ['socket_ratchet_tighten_10', 40], ['socket_ratchet_tighten_12', 40]], { atMs: [220, 270], durationMs: 470, fadeInMs: 3, fadeOutMs: 120, pitch: [-1, 1] }),
    ],
    // A big socket on a tight bolt, clunk by clunk, until it will not go further.
    [
      [1, 2, 4, 5, 6, 7, 8, 9].map(n => socket(`socket_wrench_heavy_turn_${two(n)}`, 14, { durationMs: [0, 760, 520, 0, 520, 540, 600, 640, 420, 660][n], fadeInMs: 2, fadeOutMs: 120, pitch: [-1.5, 0.5] })),
      cuts(socket, [['ratchet_wrench_slow_turn_01', 20], ['ratchet_wrench_slow_turn_03', 50], ['ratchet_wrench_slow_turn_05', 20]], { gainDb: [-4, -2], durationMs: 480, fadeInMs: 3, fadeOutMs: 200, pitch: [-5, -3] }),
    ],
    // A loose nut run down with quick flicks of the wrist.
    [
      [socket('socket_wrench_quick_twist_01', 24, { durationMs: 170, fadeOutMs: 60, pitch: [-2, 1] })],
      cuts(socket, [['socket_ratchet_tighten_01', 60], ['socket_ratchet_tighten_02', 60], ['socket_ratchet_tighten_05', 60], ['socket_ratchet_tighten_07', 60], ['socket_ratchet_tighten_11', 60]], { atMs: [130, 160], gainDb: [-3, -1], durationMs: 230, fadeInMs: 3, fadeOutMs: 70, pitch: [-1, 1] }),
      [socket('socket_wrench_quick_twist_01', 24, { atMs: [330, 370], durationMs: 240, fadeOutMs: 120, pitch: [-4, -2.5] })],
    ],
  ] },

  'paint-brush': { designs: [
    // Across the wall and back with a wide brush.
    [
      cuts(brush, [1, 3, 5, 7, 9].map(n => [`brush_stroke_wall_${two(n)}`, 0]), { durationMs: 480, fadeInMs: 25, fadeOutMs: 110, highpassHz: 350, pitch: [-1, 1] }),
      cuts(brush, [2, 4, 8, 11, 12].map(n => [`brush_stroke_wall_${two(n)}`, 0]), { atMs: [410, 460], durationMs: 480, fadeInMs: 25, fadeOutMs: 130, highpassHz: 350, gainDb: [-3, -1], pitch: [-1, 1] }),
    ],
    // A loaded brush laid on, pulled and flicked off, twice.
    [
      takes(brush, 'wall_paint_dab', [1, 2, 3, 4, 5], { startMs: 8, durationMs: 290, fadeOutMs: 100, highpassHz: 200, pitch: [-2, 0] }),
      takes(brush, 'wall_paint_dab', [1, 2, 3, 4, 5], { startMs: 8, atMs: [270, 310], durationMs: 290, fadeOutMs: 110, highpassHz: 200, gainDb: [-5, -3], pitch: [-3, -1] }),
      cuts(brush, [7, 11, 13].map(n => [`brush_stroke_wall_${two(n)}`, 0]), { atMs: 20, durationMs: 560, fadeInMs: 40, fadeOutMs: 260, highpassHz: 400, gainDb: [-3, 0], pitch: [-1, 1] }),
    ],
    // One long wet pull along a panel with a big soft brush.
    [
      cuts(brush, [['wide_paint_brush_run_01', 620], ['wide_paint_brush_run_01', 1650], ['wide_paint_brush_run_01', 3150], ['wide_paint_brush_run_01', 4080]], { durationMs: 920, fadeInMs: 40, fadeOutMs: 260, highpassHz: 200, pitch: [-1, 1] }),
      [brush('wall_paint_strokes_run_01', [20, 160], { durationMs: 880, fadeInMs: 30, fadeOutMs: 260, highpassHz: 300, gainDb: [-9, -6], pitch: [-2, 0] })],
    ],
  ] },

  'sew-stitch': { designs: [
    // The needle pops through and the thread is drawn after it.
    [
      takes(sew, 'pin_through_cloth', [1, 2, 4, 5, 6], { durationMs: 160, fadeOutMs: 130, gainDb: [-2, 0], pitch: [-2, 0] }),
      cuts(sew, [['long_thread_pull_01', 380], ['long_thread_pull_01', 480], ['long_thread_pull_02', 100], ['long_thread_pull_02', 420]], { atMs: [60, 90], durationMs: 260, fadeInMs: 30, fadeOutMs: 190, highpassHz: 500, gainDb: [-9, -7], pitch: [-1, 1.5] }),
      takes(sew, 'thread_pull_through', [6, 3, 8, 9], { atMs: [90, 120], durationMs: 300, fadeInMs: 6, fadeOutMs: 140, highpassHz: 260, gainDb: [-3, -1], pitch: [-1, 1] }),
    ],
    // Waxed thread zips through thick cloth, then one short tug to set the stitch.
    [
      cuts(sew, [['thread_pull_through_01', 8], ['thread_pull_through_02', 20], ['thread_pull_through_01', 260], ['thread_pull_through_04', 10]], { durationMs: 470, fadeInMs: 12, fadeOutMs: 150, highpassHz: 260, pitch: [0, 2] }),
      cuts(sew, [['thread_pull_through_03', 8], ['thread_pull_through_06', 8], ['thread_pull_through_08', 8], ['thread_pull_through_09', 8]], { atMs: [390, 440], durationMs: 300, fadeInMs: 6, fadeOutMs: 120, highpassHz: 260, gainDb: [-3, 0], pitch: [1, 3] }),
      takes(sew, 'pin_through_cloth', [1, 2, 4, 5, 6], { durationMs: 160, fadeOutMs: 130, gainDb: [-15, -12], pitch: [-2, 0] }),
    ],
    // A long pull until the knot sits, then the stitch is tightened.
    [
      cuts(sew, [['long_thread_pull_01', 200], ['long_thread_pull_01', 700], ['long_thread_pull_02', 250], ['long_thread_pull_02', 800]], { durationMs: 300, fadeInMs: 20, fadeOutMs: 200, highpassHz: 600, gainDb: [-7, -5], pitch: [1, 3] }),
      cuts(sew, [['thread_pull_through_03', 8], ['thread_pull_through_04', 10], ['thread_pull_through_06', 8], ['embroidery_thread_linen_06', 100], ['embroidery_thread_linen_02', 240]], { atMs: [250, 290], durationMs: 300, fadeInMs: 10, fadeOutMs: 130, highpassHz: 300, gainDb: [-3, 0], pitch: [-1, 1] }),
    ],
  ] },

  'hoe-soil': { designs: [
    // The blade bites through turf. Roots tear and the clod crumbles.
    [
      takes(hoe, 'shovel_into_turf', [1, 2, 3, 4, 5], { durationMs: 760, fadeOutMs: 360, highpassHz: 70, pitch: [-1, 1] }),
      takes(hoe, 'shovel_chop_dirt', [1, 2, 3, 4, 6, 10], { gainDb: [-8, -5], durationMs: 260, fadeOutMs: 160, pitch: [-3, -1] }),
      cuts(hoe, [['hoe_soil_run_01', 250], ['hoe_soil_run_01', 990], ['hoe_soil_run_01', 1670]], { atMs: [120, 170], gainDb: [-9, -6], durationMs: 560, fadeInMs: 80, fadeOutMs: 260, pitch: [-1, 1] }),
    ],
    // The blade chops into dry garden soil and drags it back.
    [
      cuts(hoe, [['hoe_soil_run_02', 250], ['hoe_soil_run_02', 1150], ['hoe_soil_run_02', 2690], ['hoe_soil_run_02', 4890], ['hoe_soil_run_02', 7520]], { durationMs: 560, fadeInMs: 10, fadeOutMs: 160, pitch: [-1, 1] }),
      [other('shovel/spade_chop_dirt_01', 16, { gainDb: [-6, -3], durationMs: 240, fadeOutMs: 140, pitch: [-3, 0] }), ...cuts(hoe, [['mattock_chop_02', 0], ['mattock_chop_06', 0]], { gainDb: [-6, -3], durationMs: 240, fadeOutMs: 150, pitch: [-2, 0], lowpassHz: 2500 })],
    ],
    // The corner goes in with a stony chop and loose earth slides off the blade.
    [
      takes(hoe, 'shovel_chop_dirt', [1, 2, 3, 4, 6, 7, 9, 10], { durationMs: 420, fadeOutMs: 220, pitch: [-2, 0.5] }),
      cuts(hoe, [['hoe_soil_run_01', 250], ['hoe_soil_run_01', 990], ['hoe_soil_run_01', 1670]], { atMs: [40, 80], gainDb: [-5, -2], durationMs: 520, fadeInMs: 40, fadeOutMs: 220, pitch: [-1, 1] }),
    ],
    // A mattock goes in deep: a thud, then the clod breaks.
    [
      cuts(hoe, [['mattock_chop_02', 0], ['mattock_chop_06', 0], ['mattock_chop_08', 4], ['mattock_chop_10', 4]], { durationMs: 620, fadeOutMs: 260, highpassHz: 90, pitch: [-1, 1] }),
      takes(hoe, 'shovel_chop_dirt', [2, 3, 5, 6, 8, 10], { gainDb: [-6, -3], durationMs: 300, fadeOutMs: 180, pitch: [-3, -1] }),
      cuts(hoe, [['hoe_soil_run_01', 250], ['hoe_soil_run_01', 990], ['hoe_soil_run_01', 1670]], { atMs: [90, 140], gainDb: [-8, -5], durationMs: 480, fadeInMs: 40, fadeOutMs: 200, pitch: [-2, 0] }),
    ],
  ] },

  'plant-seed': { designs: [
    // A handful of seeds sprinkled into the furrow, then soil pushed over them.
    [
      [plant('handful_of_seeds_01', [0, 120], { durationMs: 700, fadeInMs: 8, fadeOutMs: 260, pitch: [-1, 1] }), plant('handful_of_seeds_01', [300, 340], { durationMs: 700, fadeInMs: 8, fadeOutMs: 260, pitch: [-1, 1] })],
      cuts(plant, [['soil_thrown_in_hole_02', 40], ['soil_thrown_in_hole_05', 10], ['soil_thrown_in_hole_06', 10]], { atMs: [480, 560], durationMs: 520, fadeInMs: 12, fadeOutMs: 200, highpassHz: 220, pitch: [-1, 2] }),
    ],
    // A small spade opens the soil, seeds drop in, a pat closes it.
    [
      cuts(plant, [['spade_into_soil_01', 56], ['spade_into_soil_02', 63], ['spade_into_soil_04', 14], ['spade_into_soil_05', 60], ['spade_into_soil_06', 24]], { durationMs: 380, fadeInMs: 2, fadeOutMs: 150, pitch: [-1, 2] }),
      [plant('handful_of_seeds_01', 200, { atMs: [150, 200], gainDb: [-6, -3], durationMs: 540, fadeInMs: 8, fadeOutMs: 160, pitch: [0, 2] }), plant('handful_of_seeds_01', 600, { atMs: [150, 200], gainDb: [-6, -3], durationMs: 540, fadeInMs: 8, fadeOutMs: 160, pitch: [0, 2] })],
      takes(plant, 'small_spade_dig', [2, 6], { atMs: [640, 700], gainDb: [-3, 0], durationMs: 240, fadeInMs: 1, fadeOutMs: 140, highpassHz: 120, pitch: [-2, 1] }),
      cuts(plant, [['soil_thrown_in_hole_02', 60], ['soil_thrown_in_hole_04', 300], ['soil_thrown_in_hole_02', 570]], { atMs: [560, 620], gainDb: [-8, -5], durationMs: 380, fadeInMs: 40, fadeOutMs: 160, highpassHz: 300, pitch: [0, 3] }),
    ],
    // Seeds tapped out of a paper packet into the hole, and a palm of soil on top.
    [
      [plant('shake_seed_packet_01', [40, 90], { gainDb: [-3, -1], durationMs: 460, fadeInMs: 6, fadeOutMs: 120, pitch: [-1, 1] }), plant('shake_seed_packet_01', [560, 700], { gainDb: [-3, -1], durationMs: 460, fadeInMs: 6, fadeOutMs: 120, pitch: [-1, 1] })],
      cuts(plant, [['shake_seed_packet_02', 30], ['shake_seed_packet_03', 110], ['shake_seed_packet_04', 50], ['pour_seeds_from_packet_01', 130]], { atMs: [350, 400], durationMs: 420, fadeInMs: 6, fadeOutMs: 160, pitch: [-1, 1] }),
      cuts(plant, [['soil_thrown_in_hole_01', 20], ['soil_thrown_in_hole_04', 40], ['soil_thrown_in_hole_05', 10], ['soil_thrown_in_hole_06', 10]], { atMs: [660, 720], gainDb: [-3, 0], durationMs: 520, fadeInMs: 20, fadeOutMs: 220, highpassHz: 300, pitch: [-1, 2] }),
    ],
  ] },

  'harvest-crop': { designs: [
    // An ear of corn twisted off its stalk: dry leaves rustle and the stem snaps.
    [
      cuts(crop, [['pick_corn_from_stalk_01', 220], ['pick_corn_from_stalk_02', 300], ['pick_corn_from_stalk_03', 130], ['pick_corn_from_stalk_04', 340]], { durationMs: 760, fadeInMs: 25, fadeOutMs: 260, highpassHz: 220, gainDb: [-3, -1], pitch: [-1, 1] }),
      cuts(crop, [['corn_stem_snap_01', 16], ['corn_stem_snap_02', 25], ['corn_stem_snap_01', 60]], { atMs: [280, 340], durationMs: 340, fadeInMs: 1, fadeOutMs: 160, pitch: [-1.5, 1] }),
    ],
    // A knife through a fistful of stalks: a crisp crunch and the plants come away.
    [
      cuts(crop, [['cut_plant_stalks_01', 40], ['cut_plant_stalks_02', 72], ['cut_plant_stalks_04', 93], ['cut_plant_stalks_05', 83]], { durationMs: 560, fadeInMs: 3, fadeOutMs: 300, pitch: [-2, 0.5] }),
      cuts(crop, [['sickle_grass_cut_01', 30], ['sickle_grass_cut_03', 20]], { gainDb: [-4, -1], durationMs: 380, fadeInMs: 6, fadeOutMs: 200, pitch: [-2, 0] }),
    ],
    // The dry husk torn open in two pulls.
    [
      cuts(crop, [['corn_husk_tear_02', 240], ['corn_husk_tear_01', 130], ['corn_husk_tear_03', 740]], { durationMs: 420, fadeInMs: 10, fadeOutMs: 110, gainDb: [-3, -1], pitch: [-1, 1] }),
      cuts(crop, [['corn_husk_tear_02', 950], ['corn_husk_tear_02', 1230], ['corn_husk_tear_01', 1560], ['corn_husk_tear_03', 2180], ['corn_husk_tear_03', 2420]], { atMs: [360, 410], durationMs: 560, fadeInMs: 10, fadeOutMs: 220, pitch: [-1, 1] }),
    ],
    // Grabbed at the root and torn out of the ground, soil falling off.
    [
      cuts(crop, [['rip_grass_out_01', 170], ['rip_grass_out_01', 420], ['rip_grass_out_01', 700], ['rip_grass_out_01', 900]], { durationMs: 800, fadeInMs: 10, fadeOutMs: 200, highpassHz: 380, pitch: [-1, 1] }),
      cuts(crop, [['cut_plant_stalks_02', 72], ['cut_plant_stalks_04', 93], ['cut_plant_stalks_05', 83]], { atMs: [520, 600], gainDb: [-5, -2], durationMs: 360, fadeInMs: 3, fadeOutMs: 200, pitch: [-4, -2] }),
      cuts(plant, [['soil_thrown_in_hole_01', 20], ['soil_thrown_in_hole_05', 10], ['soil_thrown_in_hole_06', 10]], { atMs: [620, 700], gainDb: [-9, -6], durationMs: 460, fadeInMs: 30, fadeOutMs: 220, highpassHz: 300, pitch: [0, 2] }),
    ],
    // Two sweeps of the sickle through standing grass.
    [
      cuts(crop, [['sickle_grass_cut_01', 25], ['sickle_grass_cut_02', 25]], { durationMs: 480, fadeInMs: 8, fadeOutMs: 200, pitch: [-1.5, 1] }),
      cuts(crop, [['sickle_grass_cut_03', 10], ['sickle_grass_cut_02', 25], ['sickle_grass_cut_01', 25]], { atMs: [430, 480], gainDb: [-2, 0], durationMs: 420, fadeInMs: 8, fadeOutMs: 200, pitch: [0, 2] }),
      cuts(crop, [['cut_plant_stalks_02', 60], ['cut_plant_stalks_04', 80], ['cut_plant_stalks_05', 70]], { atMs: [40, 70], gainDb: [-10, -7], durationMs: 360, fadeInMs: 6, fadeOutMs: 200, pitch: [0, 3] }),
    ],
  ] },

  'forge-bellows': { designs: [
    // Hand bellows at the forge: a hard blow, the leather draws, a second blow. The coals flare with each one.
    [
      cuts(bellows, [['hand_bellows_run_01', 60], ['hand_bellows_run_01', 960], ['hand_bellows_run_01', 1760], ['hand_bellows_run_02', 30], ['hand_bellows_run_02', 880], ['hand_bellows_run_02', 1660]], { durationMs: 1420, fadeInMs: 20, fadeOutMs: 160, highpassHz: 120, pitch: [-1.5, 0.5] }),
      [2, 3].map(n => other(`campfire/calm_log_fire_0${n}`, [2000, 9000], { durationMs: 1500, fadeInMs: 160, fadeOutMs: 500, gainDb: [-17, -14], highpassHz: 300 })),
    ],
    // The big smithy bellows: one deep long breath, the flap claps shut and the beam groans back.
    [
      cuts(bellows, [['mill_bellows_run_01', 10], ['mill_bellows_run_01', 2210], ['mill_bellows_run_02', 20], ['mill_bellows_run_02', 2350]], { durationMs: 1720, fadeInMs: 25, fadeOutMs: 520, highpassHz: 110, pitch: [-1, 1] }),
      cuts(bellows, [['hand_bellows_run_01', 960], ['hand_bellows_run_01', 1760], ['hand_bellows_run_02', 880]], { durationMs: 900, fadeInMs: 80, fadeOutMs: 560, gainDb: [-13, -10], highpassHz: 700, pitch: [-7, -5] }),
      [2, 3].map(n => other(`campfire/calm_log_fire_0${n}`, [2000, 9000], { durationMs: 1720, fadeInMs: 200, fadeOutMs: 900, gainDb: [-16, -13], highpassHz: 300 })),
    ],
    // Foot bellows, two quick treads with the valve knocking in between.
    [
      cuts(bellows, [['foot_bellows_run_01', 250], ['foot_bellows_run_01', 1420], ['foot_bellows_run_01', 2470], ['foot_bellows_run_02', 250], ['foot_bellows_run_02', 1300], ['foot_bellows_run_02', 2350]], { durationMs: 1560, fadeInMs: 20, fadeOutMs: 200, highpassHz: 110, pitch: [-1, 1] }),
      cuts(bellows, [['hand_bellows_run_01', 960], ['hand_bellows_run_02', 880], ['hand_bellows_run_02', 1660]], { atMs: [180, 220], durationMs: 420, fadeInMs: 40, fadeOutMs: 160, gainDb: [-6, -3], highpassHz: 300, pitch: [-1, 1] }),
    ],
  ] },

  quench: { designs: [
    // Red-hot steel goes under: a splash, a burst of steam, and it seethes until the metal is cold.
    [
      cuts(quench, [['hot_stone_water_burst_01', 40], ['hot_stone_water_burst_02', 20], ['hot_stone_water_burst_03', 50], ['hot_stone_water_burst_04', 60], ['hot_stone_water_burst_05', 15]], { durationMs: 2300, fadeInMs: 4, fadeOutMs: 1500, pitch: [-2, 0] }),
      [1, 3, 4, 5].map((n, i) => other(`water-surface/dunk_${n}`, [48, 46, 30, 57][i], { durationMs: 700, fadeOutMs: 420, gainDb: [-9, -6], pitch: [-1, 1] })),
      cuts(quench, [['smithy_quench_05', 250], ['smithy_quench_05', 490], ['smithy_quench_05', 790]], { atMs: [10, 50], durationMs: 1300, fadeInMs: 30, fadeOutMs: 1150, gainDb: [-9, -6], highpassHz: 1200, pitch: [-1, 1] }),
    ],
    // A whole glowing bar plunged in at once: the water explodes into steam.
    [
      cuts(quench, [['big_steam_burst_01', 50], ['big_steam_burst_02', 40], ['big_steam_burst_03', 40]], { durationMs: 2600, fadeInMs: 3, fadeOutMs: 1500, highpassHz: 80, pitch: [-1.5, 0.5] }),
      [1, 3, 4, 5].map((n, i) => other(`water-surface/dunk_${n}`, [48, 46, 30, 57][i], { durationMs: 800, fadeOutMs: 460, gainDb: [-6, -3], pitch: [-3, -1] })),
      cuts(quench, [['smithy_quench_05', 250], ['smithy_quench_05', 490], ['smithy_quench_05', 790]], { atMs: [40, 90], durationMs: 1300, fadeInMs: 60, fadeOutMs: 1150, gainDb: [-9, -6], highpassHz: 700, pitch: [-2, 0] }),
    ],
    // A blade dipped twice: a hiss, out again, then down for good while the water boils around it.
    [
      cuts(quench, [['hot_stone_water_burst_02', 20], ['hot_stone_water_burst_04', 60], ['hot_stone_water_burst_01', 40]], { durationMs: 760, fadeInMs: 4, fadeOutMs: 520, gainDb: [-5, -3], highpassHz: 90, pitch: [-1, 1] }),
      cuts(quench, [['hot_rocks_big_steam_01', 95], ['water_hot_steel_pan_01', 250], ['big_steam_burst_02', 40]], { atMs: [720, 780], durationMs: 2100, fadeInMs: 6, fadeOutMs: 1500, highpassHz: 90, pitch: [-1.5, 0.5] }),
      [1, 3, 4, 5].map((n, i) => other(`water-surface/dunk_${n}`, [48, 46, 30, 57][i], { durationMs: 500, fadeOutMs: 300, gainDb: [-7, -4], pitch: [-1, 1] })),
      [1, 3, 4, 5].map((n, i) => other(`water-surface/dunk_${n}`, [48, 46, 30, 57][i], { atMs: 730, durationMs: 800, fadeOutMs: 460, gainDb: [-5, -2], pitch: [-3, -1] })),
      [1, 2, 3].map(n => other(`water-bubbles/air_burst_${n}`, [0, 200], { atMs: [1100, 1300], durationMs: 1300, fadeInMs: 80, fadeOutMs: 700, gainDb: [-9, -6], pitch: [-1, 2] })),
    ],
    // A small piece dipped with the tongs: a sharp fizz that dies off in a second.
    [
      cuts(quench, [['water_hot_iron_pan_01', 95], ['hot_stone_dunk_01', 40], ['hot_stone_water_burst_03', 60], ['hot_stone_water_burst_05', 20]], { durationMs: 1350, fadeInMs: 4, fadeOutMs: 950, highpassHz: 200, pitch: [0, 2] }),
      cuts(quench, [['smithy_quench_05', 250], ['smithy_quench_05', 790], ['smithy_quench_01', 250]], { durationMs: 420, fadeInMs: 4, fadeOutMs: 300, gainDb: [-7, -4], highpassHz: 900, pitch: [0, 2] }),
      [1, 3, 4, 5].map((n, i) => other(`water-surface/dunk_${n}`, [48, 46, 30, 57][i], { durationMs: 380, fadeOutMs: 220, gainDb: [-10, -7], pitch: [2, 4] })),
    ],
  ] },

  loom: { loopMs: 6000, designs: [
    // A wooden hand loom at full speed: treadle, shuttle, beater, over and over.
    [
      run(loom, 'wooden_hand_loom_run_01', [[7050, -0.695], [6100, -0.629], [250, -0.373]], 6000),
      run(loom, 'loom_shuttle_run_02', [[1000, 0], [4000, 0], [7000, 0]], 6000, { gainDb: [-16, -13], highpassHz: 600 }),
    ],
    // The shuttle rolls across the warp and the beater knocks the thread home. Four throws.
    [
      ...[0, 1500, 3000, 4500, 6000].map((at, i) => [[600, 1050], [2200, 1000], [3750, 900], [5250, 950], [6650, 900], [8200, 950], [9700, 950], [11200, 1050], [12600, 950]].filter((_, k) => i === 4 || k % 4 === i || k % 3 === i).map(([start, length]) => loom('loom_shuttle_run_02', start, { atMs: [at + 60, at + 100], durationMs: length, fadeInMs: 50, fadeOutMs: 120, gainDb: [-7, -5], pitch: [-1, 0.5] }))),
      ...[1230, 2730, 4230, 5730].map((at, i) => [2, 3, 8, 9, 10, 11].filter(n => (n + i) % 3).map(n => loom(`loom_beater_${two(n)}`, 5, { atMs: [at - 15, at + 15], durationMs: 290, fadeOutMs: 120, gainDb: [-2, 0], pitch: [-1, 1] }))),
      run(loom, 'wooden_hand_loom_run_01', [[7050, 0], [3500, 0], [250, 0]], 6000, { gainDb: [-19, -16], lowpassHz: 3000 }),
    ],
    // A heavy loom at an easy pace: a long throw, then two thumps of the beater.
    [
      ...[0, 2000, 4000, 6000].map((at, i) => [[600, 1050], [2200, 1000], [5250, 950], [8200, 950], [11200, 1050], [12600, 950]].filter((_, k) => i === 3 || k % 3 !== i).map(([start, length]) => loom('loom_shuttle_run_02', start, { atMs: [at + 40, at + 90], durationMs: length * 1.25, fadeInMs: 50, fadeOutMs: 160, gainDb: [-8, -6], pitch: [-4.5, -3.5] }))),
      ...[1430, 3430, 5430].map(at => [1, 2, 3].map(n => loom(`loom_heavy_beat_${two(n)}`, 5, { atMs: at, durationMs: 420, fadeOutMs: 220, gainDb: [-2, 0], pitch: [-1, 1], highpassHz: 60 }))),
      ...[1430, 3430, 5430].map((at, i) => [6, 8, 10, 3].filter((_, k) => k !== i).map(n => loom(`loom_beater_${two(n)}`, 5, { atMs: at, durationMs: 280, fadeOutMs: 140, gainDb: [-6, -4], pitch: [-4, -2] }))),
      ...[1730, 3730, 5730].map((at, i) => [2, 9, 11, 5].filter((_, k) => k !== i).map(n => loom(`loom_beater_${two(n)}`, 5, { atMs: [at - 20, at + 20], durationMs: 290, fadeOutMs: 160, gainDb: [-7, -5], pitch: [-3, -1] }))),
      run(loom, 'wooden_hand_loom_run_01', [[7050, 0], [3500, 0], [250, 0]], 6000, { gainDb: [-19, -16], lowpassHz: 3000 }),
    ],
  ] },

  drill: { loopMs: 4000, designs: [
    // A pillar drill pressing through a block of wood.
    [
      run(drill, 'pillar_drill_wood_run_01', [[6750, -0.585], [1750, -0.585], [2400, -0.581], [8300, -0.581]], 4000),
      run(drill, 'drill_plank_run_03', [[250, 0], [650, 0]], 4000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
    // A wide flat bit chewing through plywood, low and rough.
    [
      run(drill, 'pillar_flat_bit_run_01', [[4550, 0.189], [8350, 0.03], [1600, 0.03], [5250, 0.185]], 4000),
      run(drill, 'drill_plank_run_01', [[400, 1], [700, 1]], 4000, { gainDb: [-15, -12], highpassHz: 2500 }),
    ],
    // A cordless drill boring steadily through a stud.
    [
      run(drill, 'cordless_drill_wood_run_01', [[750, 0.886], [100, 0.89]], 4000),
      run(drill, 'pillar_flat_bit_run_01', [[250, 0], [4250, 0], [8250, 0]], 4000, { gainDb: [-14, -11], lowpassHz: 1200 }),
    ],
    // A hand drill, close: the bit turns and chips curl out of the plank.
    [
      run(drill, 'drill_plank_run_01', [[200, -0.174], [850, -0.126]], 4000),
      run(drill, 'pillar_drill_wood_run_01', [[1000, 0], [4500, 0], [8000, 0]], 4000, { gainDb: [-15, -12], lowpassHz: 900 }),
    ],
    // A hammer drill going into brick, rattling hard.
    [
      piece(drill, [['hammer_drill_run_01', 100], ['hammer_drill_run_01', 300]], 0, 3400),
      piece(drill, [['hammer_drill_run_02', 0], ['hammer_drill_run_02', 60]], 3340, 1760),
      run(drill, 'drill_plank_run_03', [[250, 0], [650, 0]], 4000, { gainDb: [-15, -12], lowpassHz: 900 }),
    ],
  ] },

  jackhammer: { loopMs: 4000, designs: [
    // A heavy road breaker pounding through asphalt.
    [
      run(breaker, 'road_breaker_run_01', [[1000, 0.013], [250, 0.939]], 4000),
      run(breaker, 'close_jackhammer_run_01', [[250, 0], [600, 0]], 4000, { gainDb: [-15, -12], highpassHz: 3000 }),
    ],
    // A pneumatic hammer tearing up asphalt a few steps away.
    [
      run(breaker, 'asphalt_jackhammer_run_01', [[250, -0.545]], 4000),
      run(breaker, 'light_breaker_run_01', [[250, 0], [900, 0]], 4000, { gainDb: [-13, -10], highpassHz: 2000 }),
    ],
    // A light electric breaker, faster and drier.
    [
      run(breaker, 'light_breaker_run_01', [[250, -0.581], [1300, -0.469]], 4000),
      run(breaker, 'road_breaker_run_01', [[400, 1], [3900, 1], [6900, 1]], 4000, { gainDb: [-17, -14], lowpassHz: 350 }),
    ],
  ] },

  'chainsaw-start': { designs: [
    // A cold saw: the first pull does nothing, the second catches and the throttle clears it.
    [
      cuts(chainsaw, [['chainsaw_failed_pull_01', 150], ['chainsaw_failed_pull_02', 90], ['chainsaw_failed_pull_04', 80], ['chainsaw_failed_pull_05', 20]], { durationMs: 790, fadeInMs: 6, fadeOutMs: 160, gainDb: [-9, -7], highpassHz: 160, pitch: [-1, 1] }),
      [chainsaw('chainsaw_pull_start_01', 70, { atMs: [610, 680], durationMs: 1900, fadeInMs: 10, fadeOutMs: 420, pitch: [-0.6, 0.6] })],
      cuts(chainsaw, [['chainsaw_rev_settle_01', 450], ['chainsaw_rev_settle_01', 250]], { atMs: 2340, durationMs: 1700, fadeInMs: 380, fadeOutMs: 700, gainDb: [-2, 0] }),
    ],
    // One pull and it fires, ticks over, then growls as the throttle opens.
    [
      cuts(chainsaw, [['chainsaw_yard_start_cut_01', 5], ['chainsaw_yard_start_cut_01', 15]], { durationMs: 4100, fadeInMs: 2, fadeOutMs: 1000, pitch: [-1, 1] }),
      cuts(chainsaw, [['chainsaw_failed_pull_03', 20], ['chainsaw_failed_pull_05', 20], ['chainsaw_failed_pull_02', 90]], { durationMs: 420, fadeOutMs: 200, gainDb: [-9, -6], highpassHz: 160, pitch: [-1, 1] }),
    ],
    // A cold engine coughs on the choke, clears its throat, howls and settles.
    [
      cuts(chainsaw, [['chainsaw_cold_start_01', 20], ['chainsaw_cold_start_01', 320]], { durationMs: 4000, fadeInMs: 6, fadeOutMs: 700, pitch: [-0.8, 0.8] }),
      cuts(chainsaw, [['chainsaw_failed_pull_01', 150], ['chainsaw_failed_pull_02', 90], ['chainsaw_failed_pull_04', 80]], { durationMs: 640, fadeOutMs: 140, gainDb: [-8, -5], highpassHz: 160, pitch: [-1, 1] }),
    ],
    // Three quick pulls on a big old saw before the engine takes and roars.
    [
      cuts(chainsaw, [['forest_chainsaw_pull_start_01', 830], ['forest_chainsaw_pull_start_01', 250]], { durationMs: 4100, fadeInMs: 6, fadeOutMs: 700, pitch: [-0.8, 0.8] }),
      cuts(chainsaw, [['chainsaw_failed_pull_01', 150], ['chainsaw_failed_pull_02', 90], ['chainsaw_failed_pull_04', 80]], { atMs: 40, durationMs: 640, fadeOutMs: 140, gainDb: [-14, -11], highpassHz: 160, pitch: [-3, -1] }),
    ],
    // A warm saw: it starts on the first tug and gets a blip of gas.
    [
      [chainsaw('chainsaw_warm_start_01', 175, { durationMs: 1250, fadeOutMs: 300, gainDb: [-3, -1], pitch: [-1, 1] })],
      takes(chainsaw, 'chainsaw_short_rev', [1, 2, 3], { atMs: [900, 1050], durationMs: 1900, fadeInMs: 50, fadeOutMs: 900, pitch: [-1, 1] }),
    ],
  ] },

  'chainsaw-cut': { designs: [
    // Full throttle into a log. The chain bites, chews, and the engine drops when the wood falls.
    [
      cuts(chainsaw, [['chainsaw_start_into_cut_01', 150], ['chainsaw_start_into_cut_01', 250]], { durationMs: 1900, fadeInMs: 10, fadeOutMs: 420, gainDb: [-1, 0], pitch: [-0.6, 0.6] }),
      cuts(chainsaw, [['chainsaw_cut_log_end_01', 450], ['chainsaw_cut_log_end_01', 250]], { atMs: 1480, durationMs: 1950, fadeInMs: 400, fadeOutMs: 600, gainDb: [-1, 0], pitch: [-0.6, 0.6] }),
      cuts(chainsaw, [['chainsaw_yard_cut_run_01', 250], ['chainsaw_yard_cut_run_01', 3250]], { atMs: [420, 560], durationMs: 1900, fadeInMs: 200, fadeOutMs: 500, gainDb: [-9, -6], highpassHz: 1500, pitch: [-1, 1] }),
    ],
    // A sharp saw rips straight through a trunk.
    [
      [chainsaw('chainsaw_yard_start_cut_01', 2720, { durationMs: 1500, fadeInMs: 6, fadeOutMs: 420, pitch: [-0.6, 0.6] })],
      cuts(chainsaw, [['chainsaw_yard_cut_end_01', 550], ['chainsaw_yard_cut_end_01', 250]], { atMs: 1080, durationMs: 2150, fadeInMs: 400, fadeOutMs: 700, pitch: [-0.6, 0.6] }),
      cuts(chainsaw, [['chainsaw_cut_log_run_01', 1250], ['chainsaw_cut_log_run_01', 5250], ['chainsaw_cut_log_run_01', 3400]], { atMs: [260, 420], durationMs: 1500, fadeInMs: 200, fadeOutMs: 500, gainDb: [-9, -6], pitch: [-1, 1] }),
    ],
    // Bite by bite: the saw digs in, backs off and digs in again, chips flying.
    [
      cuts(chainsaw, [['chainsaw_bite_wood_02', 120], ['chainsaw_bite_wood_02', 3350]], { durationMs: 2350, fadeInMs: 10, fadeOutMs: 600, pitch: [-0.8, 0.8] }),
      takes(chainsaw, 'chainsaw_short_rev', [1, 2, 3], { atMs: [900, 1200], durationMs: 1200, fadeInMs: 80, fadeOutMs: 500, gainDb: [-10, -7], pitch: [-1, 1] }),
    ],
    // A thin branch: one blip of gas and it is off.
    [
      takes(chainsaw, 'chainsaw_short_rev', [1, 2, 3], { startMs: 20, durationMs: 1500, fadeInMs: 6, fadeOutMs: 700, pitch: [-0.6, 1.4] }),
      cuts(chainsaw, [['chainsaw_cut_log_run_01', 250], ['chainsaw_cut_log_run_01', 4400], ['chainsaw_yard_cut_run_01', 1250], ['chainsaw_yard_cut_run_01', 4500]], { atMs: [170, 230], durationMs: 520, fadeInMs: 60, fadeOutMs: 220, gainDb: [-4, -1], pitch: [-0.5, 1.5] }),
    ],
  ] },

  grindstone: { loopMs: 4000, designs: [
    // A knife laid on the turning stone, drawn along it and laid on again.
    [
      ...[0, 1333, 2667, 4000].map((at, i) => [[290, 1180], [1990, 1390], [3890, 1400], [5790, 1400], [9800, 1500], [11590, 1400]].filter((_, k) => i === 3 || k % 3 !== i).map(([start, length]) => bench('knife_on_grindstone_run_01', start, { atMs: [at - 15 < 0 ? 0 : at - 15, at + 25], durationMs: Math.min(length, 1420), fadeInMs: 30, fadeOutMs: 140, gainDb: [-2, 0], pitch: [-1, 1] }))),
      piece(bench, [['iron_grinder_run_01', 60], ['iron_grinder_run_01', 160]], 0, 5080, { gainDb: [-14, -12], lowpassHz: 2500 }),
    ],
    // Iron pressed on a coarse wheel, steady and gritty.
    [
      run(bench, 'iron_grinder_run_01', [[250, -0.874]], 4000, { durationMs: 5060 }),
      piece(bench, [['bench_grinder_grind_01', 300], ['bench_grinder_grind_03', 300]], [300, 900], 2400, { gainDb: [-11, -8], fadeInMs: 300, fadeOutMs: 500 }),
    ],
    // Short strokes of a small knife, five in a row, on a wheel that never stops.
    [
      ...[0, 800, 1600, 2400, 3200, 4000].map((at, i) => [[1, 480], [2, 560], [3, 580], [4, 660], [5, 420]].filter(([n]) => i === 5 || (n + i) % 5 > 1).map(([n, length]) => bench(`knife_on_grindstone_stroke_0${n}`, 0, { atMs: [at + 20, at + 60], durationMs: length + 80, fadeInMs: 4, fadeOutMs: 90, gainDb: [-3, 0], pitch: [-1, 1] }))),
      run(bench, 'bench_grinder_stone_run_01', [[0, 0], [400, 0], [1200, 0]], 4000, { durationMs: 5060, gainDb: [-9, -7], lowpassHz: 5000 }),
    ],
    // A steel edge on a bench wheel. It leans in, eases off and leans in again.
    [
      piece(bench, [['bench_grinder_grind_03', 250], ['bench_grinder_grind_03', 350]], 0, 2550, { fadeOutMs: 200 }),
      piece(bench, [['bench_grinder_grind_01', 250], ['bench_grinder_grind_01', 600]], 2350, 2800, { fadeInMs: 200 }),
      piece(bench, [['iron_grinder_run_01', 60], ['iron_grinder_run_01', 160]], 0, 5080, { gainDb: [-13, -10], lowpassHz: 3000 }),
    ],
  ] },

  'tape-measure-pull': { designs: [
    // Steel tape drawn out of its case in one pull.
    [cuts(tape, [['tape_measure_slide_snap_02', 10]], { durationMs: 420, fadeInMs: 8, fadeOutMs: 60, highpassHz: 90, pitch: [-1, 1] }), cuts(tape, [['tape_measure_slide_snap_04', 190], ['tape_measure_slide_snap_05', 20]], { atMs: [330, 360], durationMs: 240, gainDb: [-2, 0], fadeInMs: 50, fadeOutMs: 90, highpassHz: 90, pitch: [-1, 1] })],
    // Pulled out in two tugs.
    [cuts(tape, [['tape_measure_slide_snap_06', 10]], { durationMs: 285, fadeInMs: 6, fadeOutMs: 50, highpassHz: 90, pitch: [-1, 1] }), cuts(tape, [['tape_measure_slide_snap_02', 40]], { atMs: [340, 380], durationMs: 390, gainDb: [-1, 0], fadeInMs: 20, fadeOutMs: 70, highpassHz: 90, pitch: [-2, 0] })],
    // A short, quick one, the blade ticking on the case.
    [cuts(tape, [['tape_measure_slide_snap_04', 10]], { durationMs: 430, fadeInMs: 8, fadeOutMs: 60, highpassHz: 90, pitch: [0, 1.5] })],
  ] },
  'tape-measure-retract': { designs: [
    // It rattles back into the case.
    [cuts(tape, [['tape_measure_slide_snap_01', 40], ['tape_measure_slide_snap_03', 160], ['tape_measure_slide_snap_11', 50]], { durationMs: 620, fadeInMs: 4, fadeOutMs: 160, pitch: [-1, 1] })],
    // Button pressed: the whole length shoots home and the hook smacks the case.
    [
      cuts(tape, [['tape_measure_long_retract_01', 90]], { durationMs: 700, fadeInMs: 4, fadeOutMs: 160, pitch: [-1, 1] }),
      [tape('tape_measure_retract_01', 5, { atMs: [260, 300], durationMs: 480, fadeInMs: 20, fadeOutMs: 160, gainDb: [-3, -1], pitch: [-1, 1] })],
    ],
    // The last bit, let go: a zip and a hard snap.
    [cuts(tape, [['tape_measure_slide_snap_09', 10], ['tape_measure_slide_snap_12', 130], ['tape_measure_slide_snap_14', 170]], { durationMs: 480, fadeInMs: 4, fadeOutMs: 140, pitch: [-1, 1] }), [tape('tape_measure_retract_01', 180, { durationMs: 300, gainDb: [-9, -7], fadeInMs: 6, fadeOutMs: 120, pitch: [1, 3] })]],
  ] },

  'bolt-cutter': { designs: [
    // Long handles close on a thick bolt. It shears with a crack.
    [
      [cutter('large_bolt_cutter_snip_01', 0, { durationMs: 620, fadeInMs: 0.3, fadeOutMs: 340, pitch: [-1.5, 1] })],
      cuts(cutter, [['bolt_cutter_snip_01', 54], ['cage_lock_cut_01', 5], ['cage_lock_cut_02', 5]], { gainDb: [-6, -3], durationMs: 300, fadeOutMs: 180, pitch: [-1, 1] }),
    ],
    // Through the shackle of a padlock: one hard snap.
    [
      cuts(cutter, [['cage_lock_cut_01', 5], ['cage_lock_cut_02', 5]], { durationMs: 420, fadeOutMs: 240, pitch: [-1, 1] }),
      [cutter('large_bolt_cutter_snip_01', 0, { gainDb: [-7, -4], durationMs: 320, fadeOutMs: 200, pitch: [-3, -1] })],
    ],
    // A small cutter on wire: a squeeze, a snip, and the jaws open again.
    [
      [cutter('bolt_cutter_snip_01', [8, 12], { durationMs: 420, fadeInMs: 3, fadeOutMs: 180, pitch: [-1, 2] })],
      cuts(cutter, [['cage_lock_cut_01', 5], ['cage_lock_cut_02', 5]], { atMs: 41, gainDb: [-3, -1], durationMs: 260, fadeOutMs: 170, highpassHz: 150, pitch: [2, 4] }),
      takes(cutter, 'bolt_cutter_chain', [2, 3, 4, 8], { atMs: [14, 18], gainDb: [-11, -8], durationMs: 260, fadeOutMs: 140, pitch: [0, 3] }),
    ],
  ] },

  'toolbox-rummage': { designs: [
    // A hand digs through the box: sockets and spanners knock against the plastic and each other.
    [
      cuts(box, [['toolbox_search_run_01', 250], ['toolbox_search_run_02', 250], ['toolbox_search_run_02', 2130], ['toolbox_search_run_02', 3430]], { durationMs: 1350, fadeInMs: 20, fadeOutMs: 260, pitch: [-1, 1] }),
      cuts(box, [['tools_jingle_run_01', 1900], ['tools_jingle_run_01', 3500], ['tools_jingle_run_01', 4500]], { durationMs: 1450, fadeInMs: 30, fadeOutMs: 320, gainDb: [-7, -4], pitch: [-1, 1] }),
    ],
    // The box is dropped on the bench and everything inside jumps.
    [
      cuts(box, [['toolbox_drop_01', 23], ['toolbox_drop_02', 35], ['toolbox_drop_03', 39]], { durationMs: 400, fadeInMs: 0.5, fadeOutMs: 200, pitch: [-1.5, 0.5] }),
      cuts(box, [['tools_jingle_run_01', 738], ['tools_jingle_run_01', 4690], ['tools_jingle_run_01', 2140]], { atMs: [6, 14], durationMs: 620, fadeInMs: 1, fadeOutMs: 380, gainDb: [-6, -3], pitch: [-2, 0] }),
      cuts(box, [['toolbox_search_run_03', 780], ['toolbox_search_run_01', 270], ['toolbox_search_run_02', 550]], { atMs: [120, 170], durationMs: 420, fadeInMs: 20, fadeOutMs: 260, gainDb: [-10, -7], pitch: [-1, 1] }),
    ],
    // The box is dragged closer, a quick search, and one tool comes out ringing.
    [
      [box('toolbox_move_01', [10, 60], { durationMs: 700, fadeInMs: 20, fadeOutMs: 160, gainDb: [-5, -3], pitch: [-1, 1] })],
      cuts(box, [['toolbox_search_run_03', 1580], ['toolbox_search_run_01', 1320], ['toolbox_search_run_02', 2100], ['toolbox_search_run_02', 3480]], { atMs: [540, 600], durationMs: 620, fadeInMs: 20, fadeOutMs: 200, pitch: [-1, 1] }),
      cuts(box, [['tools_jingle_run_01', 738], ['tools_jingle_run_01', 4690], ['tools_jingle_run_01', 5650]], { atMs: [900, 980], durationMs: 560, fadeInMs: 4, fadeOutMs: 320, gainDb: [-3, 0], pitch: [0, 2] }),
    ],
  ] },
};
