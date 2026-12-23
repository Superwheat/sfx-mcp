// People. A voice is one person at a time: each design is a different performer, and its pool holds several of their performances.
const said = (pack, name, options) => ({ source: `cc0/voices-${pack}/${name}.flac`, ...options });
const snap = (id, startMs, options) => ({ source: `fsd/finger-snapping/${id}.wav`, startMs, ...options });
const snap50k = (id, startMs, options) => ({ source: `fsd50k/finger-snapping/${id}.wav`, startMs, ...options });
const clap = (file, startMs, options) => ({ source: `${file}.wav`, startMs, ...options });
// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ startMs: 0, ...settings, ...layer }));

const pain = (name, options) => said('pain', name, options);
// A voice is never pitched down (it turns into a monster) and never more than a semitone up.
const natural = [0, 0.9];
// Cut a cry where the breath runs out, a little earlier or later each time.
const cry = (pool, settings) => all(pool, { highpassHz: 90, pitch: natural, fadeOutMs: 90, ...settings });

// Stop in a pause between two laughs or sobs, never inside one. Ending there needs an almost fixed pitch.
const stop = (layer, pauseMs) => ({ ...layer, durationMs: pauseMs + 20, pitch: [0, 0.3], fadeOutMs: 60 });

const effort = (name, options) => said('effort', name, options);
const laugh = (name, options) => said('laugh', name, options);

// The loop point falls on the same beat it started from. Both layers must play the same take, so each take is its own design.
const beat = (take, pitch, lowpassHz, edge) => {
  const layer = said('heart', take, { startMs: 100, durationMs: 11550, pitch, highpassHz: 30, lowpassHz, fadeInMs: 10, fadeOutMs: 10 });
  return [[layer], [{ ...layer, highpassHz: 110, gainDb: [edge - 2, edge + 1] }]];
};

const weep = (name, options) => said('cry', name, options);
const body = (name, options) => said('body', name, options);
// Takes already in the library.
const lib = (file, startMs, options) => ({ source: `${file}.wav`, startMs, ...options });
const breath = (name, options) => said('breath', name, options);
const gasped = { pitch: natural, highpassHz: 110, fadeInMs: 4, fadeOutMs: 90 };
// One breath in and out, cut in the still moments around it. Two pools take turns, so the same breath never comes twice running.
const puffs = (name, takes, count, step) => Array.from({ length: count }, (_, i) => all(takes.filter((_, k) => k % 2 === i % 2).map(([startMs, durationMs]) => breath(name, { startMs, durationMs })), { atMs: i ? [i * step, i * step + 12] : 0, highpassHz: 90, fadeInMs: 12, fadeOutMs: 30 }));
// One long performance, folded where a breath in meets a breath in.
const breathing = (loopMs, name, startMs, pitch, options) => [[breath(name, { startMs, pitch, durationMs: loopMs + 1050, highpassHz: 90, fadeInMs: 10, fadeOutMs: 10, ...options })]];
const scream = (name, options) => said('scream', name, options);
const crowd = (name, options) => said('crowd', name, options);

const asleep = { durationMs: 13050, highpassHz: 60, fadeInMs: 15, fadeOutMs: 15 };
const murmur = pan => ({ pan, startMs: [0, 400], durationMs: 13100, pitch: natural, highpassHz: 80, fadeInMs: 10, fadeOutMs: 10 });

// A fist or a boot landing on a body. The grunt sits under it and never leads.
const fist = (takes, settings) => all(takes.map(([id, startMs]) => ({ source: `cc0/body-blows/${id}.flac`, startMs })), { pitch: [-2, 0.5], holdMs: 90, decayMs: 48, durationMs: 260, fadeOutMs: 50, ...settings });
const thump = settings => all([[344149, 88], [344153, 146], [344152, 180]].map(([id, startMs]) => ({ source: `fsd50k/thump-thud/${id}.wav`, startMs })), { pitch: [-1, 1], lowpassHz: 1200, gainDb: [-8, -6], holdMs: 70, decayMs: 44, durationMs: 250, fadeOutMs: 50, ...settings });
const knuckles = () => all([{ source: 'oga/breaking/bfh1_hit_08.ogg', startMs: 9 }, { source: 'oga/foley-b/sfx100v2_hit_02.ogg', startMs: 23 }], { pitch: [-3, -1], gainDb: [-5, -3], holdMs: 55, decayMs: 40, durationMs: 200, fadeOutMs: 40 });
const grunt = (pool, settings) => cry(pool, { durationMs: 330, fadeOutMs: 110, atMs: [18, 45], gainDb: [-11, -8], ...settings });
const ribs = [['fist_on_flesh_04', 16], ['fist_on_flesh_02', 6]], gut = [['fist_on_flesh_08', 11], ['fist_on_flesh_01', 17]], jaw = [['steak_on_wood_02', 9], ['fist_on_flesh_06', 7], ['steak_on_wood_01', 9]];
// Clothes give a little with the weight.
const clothes = (atMs, gainDb) => all([['Cloth_04', 138], ['Cloth_05', 74]].map(([id, startMs]) => ({ source: `oga/home-foley/Cloth/${id}.wav`, startMs })), { atMs, gainDb, pitch: [-3, 0], highpassHz: 200, holdMs: 80, decayMs: 50, durationMs: 260, fadeOutMs: 50 });
// Knees first, then the whole body, then nothing.
const collapse = (knees, floor) => [
  thump({ atMs: knees, pitch: [-2, 0], lowpassHz: 1400, gainDb: [-7, -5], holdMs: 60, decayMs: 40 }),
  all([{ source: 'fsd50k/thump-thud/344149.wav', startMs: 78 }, { source: 'fsd50k/slam/208695.wav', startMs: 150 }, { source: 'fsd50k/thump-thud/344152.wav', startMs: 175 }], { atMs: floor, pitch: [-5, -3], lowpassHz: 1400, gainDb: [0, 1], holdMs: 135, decayMs: 70, durationMs: 480, fadeOutMs: 90 }),
  clothes(floor, [-9, -6]),
  // The jacket moves all the way down, so the fall is one movement and not three hits.
  all([['jacket_move_06', 60], ['jacket_move_01', 200], ['jacket_move_02', 200], ['jacket_move_05', 60]].map(([id, startMs]) => ({ source: `cc0/jacket-movement/${id}.flac`, startMs })), { atMs: [140, 190], pitch: [-1, 1], highpassHz: 180, gainDb: [-15, -12], durationMs: floor[0] + 80, fadeInMs: 60, fadeOutMs: 160 }),
];

export default {
  // Hit on the body, with a short grunt under the blow.
  'hurt-male': { designs: [
    // In the ribs: a short, pressed grunt.
    [fist(ribs), thump(), knuckles(), grunt([effort('man_b_strain_04'), pain('man_b_pain_02'), effort('man_b_strain_05'), effort('man_b_strain_01'), effort('man_b_strain_02')])],
    // In the stomach: the air goes first.
    [fist(gut), thump(), knuckles(), grunt([pain('man_e_pain_02'), pain('man_e_pain_01')])],
    // Harder and higher up.
    [fist(jaw), thump({ gainDb: [-10, -8] }), knuckles(), grunt([pain('man_j_pain_01'), pain('man_j_pain_02')])],
    // In the ribs again, a younger man, higher.
    [fist(ribs), thump(), knuckles(), grunt([pain('man_f_pain_03'), pain('man_f_pain_01'), pain('man_f_pain_02')])],
    // A hoarse shout, over at once.
    [fist(jaw), thump({ gainDb: [-10, -8] }), knuckles(), grunt([pain('man_q1_pain_01'), pain('man_q1_pain_02')])],
    // No voice to speak of, only the breath leaving.
    [fist(gut), thump(), knuckles(), grunt([pain('man_i_pain_02'), pain('man_i_pain_01')])],
  ] },
  // A swing, a jump, a heave.
  'effort-male': { designs: [
    // Short, pushed out with the breath.
    [cry([effort('man_b_strain_05'), effort('man_b_strain_02'), effort('man_b_strain_04'), effort('man_b_strain_01', { durationMs: 400 })])],
    // Lifting, then letting go.
    [cry([effort('man_g_strain_01', { durationMs: [240, 330] })])],
    // Through the teeth.
    [cry([pain('man_f_pain_04'), pain('man_f_pain_05'), pain('man_f_pain_02')])],
  ] },
  'effort-female': { designs: [
    // Short and hard, like a tennis serve.
    [cry([effort('woman_a_strain_01'), effort('woman_a_strain_03'), effort('woman_a_strain_05', { durationMs: 420 })])],
    // Lighter, with the breath behind it.
    [cry([effort('woman_c_strain_02', { durationMs: [330, 420] }), effort('woman_c_strain_01'), effort('woman_c_strain_04'), effort('woman_c_strain_05')])],
    // Low and sharp.
    [cry([effort('woman_r_strain_01'), effort('woman_r_strain_02', { durationMs: 380 })])],
    // Through the teeth.
    [cry([effort('woman_e_strain_01'), effort('woman_e_strain_02')])],
  ] },
  // The blow, a short grunt, the knees, the body on the floor, and it stops.
  'death-male': { designs: [
    // Hit in the ribs, down in one go.
    [fist(ribs), thump(), knuckles(), grunt([effort('man_b_strain_04'), pain('man_b_pain_02')]), ...collapse([330, 390], [610, 700])],
    // Hit in the face, on his feet a moment longer.
    [fist(jaw), thump({ gainDb: [-10, -8] }), knuckles(), grunt([pain('man_e_pain_01'), pain('man_e_pain_02')]), ...collapse([400, 460], [720, 820])],
    // Hit in the stomach, folding at once.
    [fist(gut), thump(), knuckles(), grunt([pain('man_j_pain_01'), pain('man_j_pain_02')]), ...collapse([290, 340], [520, 600])],
  ] },
  'death-female': { designs: [
    // Hit in the ribs, down in one go.
    [fist(ribs), thump(), knuckles(), grunt([effort('woman_a_strain_05'), effort('woman_a_strain_04')]), ...collapse([330, 390], [610, 700])],
    // Hit in the stomach, on her feet a moment longer.
    [fist(gut), thump(), knuckles(), grunt([pain('woman_e_pain_03'), pain('woman_e_pain_02')]), ...collapse([400, 460], [720, 820])],
    // Hit in the face, folding at once.
    [fist(jaw), thump({ gainDb: [-10, -8] }), knuckles(), grunt([effort('woman_r_strain_01'), pain('woman_q_pain_01')]), ...collapse([290, 340], [520, 600])],
  ] },
  // Terror or agony at full voice.
  'scream-male': { designs: [
    // Short and hoarse, breaking on the way down.
    [cry([scream('man_q1_scream_01'), scream('man_q1_scream_02'), scream('man_q1_scream_03'), scream('man_q1_scream_04')])],
    // Raw, tearing the throat.
    [cry([scream('man_m_scream_01'), scream('man_m_scream_07'), scream('man_m_scream_06', { durationMs: [1100, 1650] }), scream('man_m_scream_04')])],
    // In agony: it breaks off, comes back and gives out.
    [cry([scream('man_h1_scream_01'), scream('man_h1_scream_02'), scream('man_h1_scream_05')], { fadeOutMs: 160 })],
  ] },
  'scream-female': { designs: [
    // Hysterical, rough all the way.
    [cry([scream('woman_h_scream_01', { startMs: [0, 550], fadeInMs: 8 })])],
    // Shrieks from someone being chased.
    [cry([scream('woman_u_scream_01'), scream('woman_u_scream_03'), scream('woman_u_scream_02'), scream('woman_u_scream_04')], { highpassHz: 180 })],
    // Clear and piercing, up and then down again.
    [cry([scream('woman_y1_scream_01'), scream('woman_y1_scream_02')], { highpassHz: 160 })],
    // Her voice cracks halfway.
    [cry([scream('woman_z_scream_01', { startMs: 20 })], { highpassHz: 160 })],
  ] },
  // The laugh of one person, from the first ha to the last breath of it.
  'laugh-male': { designs: [
    // Big and round, from the belly.
    [cry([laugh('man_c_laugh_01'), laugh('man_c_laugh_02')])],
    // Easy, a little nasal.
    [cry([laugh('man_a_laugh_02'), laugh('man_a_laugh_04'), stop(laugh('man_a_laugh_05'), 1870), stop(laugh('man_a_laugh_04'), 1680), stop(laugh('man_a_laugh_05'), 2270)])],
    // Can hardly get it out.
    [cry([laugh('man_f_laugh_01'), stop(laugh('man_f_laugh_03'), 2045), laugh('man_f_laugh_02'), laugh('man_f_laugh_04')])],
    // Low, then it runs away with him.
    [cry([laugh('man_b_laugh_01'), laugh('man_b_laugh_02'), stop(laugh('man_b_laugh_01'), 1610)])],
  ] },
  'laugh-female': { designs: [
    // Warm, dying away in little steps.
    [cry([stop(laugh('woman_b_laugh_04'), 2400), laugh('woman_b_laugh_03'), stop(laugh('woman_b_laugh_04'), 2080)])],
    // Bursting out.
    [cry([laugh('woman_e_laugh_01'), laugh('woman_e_laugh_04'), laugh('woman_e_laugh_03')])],
    // Gasping for air between the laughs.
    [cry([laugh('woman_f_laugh_03'), laugh('woman_f_laugh_04')])],
    // High and giggly.
    [cry([laugh('woman_c_laugh_01'), laugh('woman_p_laugh_01', { highpassHz: 180 })])],
  ] },
  // Villains. The cuts start on different laughs, always in the gap before one.
  'laugh-evil': { designs: [
    // She has lost her mind.
    [cry([laugh('woman_p_evil_laugh_01'), laugh('woman_p_evil_laugh_04'), laugh('woman_p_evil_laugh_03'), laugh('woman_p_evil_laugh_05')], { highpassHz: 180 })],
    // An old crone.
    [cry([laugh('woman_t_evil_laugh_02'), stop(laugh('woman_t_evil_laugh_01'), 2650)])],
    // A witch's cackle, faster and faster.
    [cry([laugh('woman_s_evil_laugh_01', { startMs: 885 }), laugh('woman_s_evil_laugh_01', { startMs: 1330 }), stop(laugh('woman_s_evil_laugh_01', { startMs: 360 }), 2900)], { fadeInMs: 3 })],
    // An old man who has won.
    [cry([laugh('man_g1_evil_laugh_01'), laugh('man_g1_evil_laugh_01', { startMs: 505 }), laugh('man_g1_evil_laugh_01', { startMs: 825 })], { fadeOutMs: 200 })],
  ] },
  'hurt-female': { designs: [
    // In the ribs: a hard, falling grunt.
    [fist(ribs), thump(), knuckles(), grunt([effort('woman_a_strain_05'), effort('woman_a_strain_04'), pain('woman_a_pain_01')])],
    // In the face: clipped, half breath.
    [fist(jaw), thump({ gainDb: [-10, -8] }), knuckles(), grunt([pain('woman_e_pain_02'), pain('woman_e_pain_03'), pain('woman_e_pain_01')])],
    // In the stomach: one tiny, choked sound.
    [fist(gut), thump(), knuckles(), grunt([pain('woman_f_pain_01'), pain('woman_f_pain_02')])],
    // A short yelp.
    [fist(ribs), thump(), knuckles(), grunt([pain('woman_q_pain_01')])],
    // The breath leaving.
    [fist(gut), thump(), knuckles(), grunt([pain('woman_e_pain_04'), pain('woman_e_pain_05')])],
  ] },

  'fart': { designs: [
    // A long flutter that slows down.
    [cry([lib('fsd50k/fart/346143', 8, { durationMs: 420 }), lib('fsd50k/fart/346145', 48, { durationMs: 420 })], { highpassHz: 60, pitch: [-1.5, 1] })],
    // Short and wet.
    [cry([lib('fsd50k/fart/26793', 12, { durationMs: 340 }), lib('fsd50k/fart/163382', 38, { durationMs: 280 })], { highpassHz: 60, pitch: [-1.5, 1] })],
    // Rattling to a stop, one flap at a time.
    [cry([lib('fsd50k/fart/163386', 38, { durationMs: 600 })], { highpassHz: 60, pitch: [-1.5, 1] })],
    // Low, trailing off.
    [cry([lib('fsd/fart/60b984e4', 0, { durationMs: 500 })], { highpassHz: 60, pitch: [-1.5, 1] })],
  ] },
  // At rest, in and out through the nose.
  'breathing-calm': { loopMs: 15000, designs: [
    // A woman, slow and deep.
    breathing(15000, 'woman_x_calm_01', [130, 160], 0.2),
    // A man, with a pause after each breath.
    breathing(15000, 'man_n_calm_01', [150, 175], 0.1),
    // The woman again, deeper and more even.
    breathing(15000, 'woman_x_calm_03', [110, 135], 0.05),
    // The man again, later in the same recording.
    breathing(15000, 'man_n_calm_02', [0, 20], 1),
    // And once more, with longer pauses.
    breathing(15000, 'man_n_calm_03', [120, 150], 1),
  ] },
  // After running, or in fear.
  'breathing-heavy': { loopMs: 10600, designs: [
    // A woman, faster and faster.
    breathing(10600, 'woman_x_heavy_01', [80, 100], 0.55),
    // A man, worn out.
    puffs('man_i1_heavy_01', [[0, 1350], [1334, 1360], [2689, 1355], [4012, 1345]], 9, 1325),
    // Shaking with panic.
    breathing(10600, 'man_o_panicked_01', [70, 95], 1, { highpassHz: 180 }),
    // The woman, steady and hard.
    breathing(10600, 'woman_x_heavy_03', [125, 145], 0.05),
    // Light and quick, getting his breath back.
    puffs('person_i1_quick_01', [[1160, 1590], [2810, 1590], [4560, 1590]], 8, 1514),
  ] },
  // A sharp breath in.
  'gasp': { designs: [
    // Startled, a man.
    [all([lib('fsd/gasp/62add2ca', 98), lib('fsd/gasp/bce6cc8c', 222)], { ...gasped, durationMs: 420 })],
    // Up from under water: a long pull of air, sometimes with the breath out after it.
    [all([breath('man_j1_surfacing_gasp_01', { durationMs: 850 }), breath('man_j1_surfacing_gasp_01', { durationMs: 1500 })], gasped)],
    // Shocked, a woman.
    [all([lib('fsd/gasp/60d8c5e8', 168, { durationMs: 420 }), lib('fsd/gasp/7e1f58d2', 25, { durationMs: 560 })], gasped)],
    // Jumping at something, a woman.
    [all([breath('woman_w_gasp_01')], gasped)],
    // Air, at last.
    [all([1, 2, 3, 5].map(n => breath(`woman_y_sharp_inhale_0${n}`)), { ...gasped, highpassHz: 160 })],
    // A man, low and quick.
    [all([lib('fsd/gasp/8dab22a2', 118, { durationMs: 460 })], gasped)],
  ] },
  'kiss': { designs: [
    // A quick peck.
    [all([body('person_g1_kiss_02'), body('person_g1_kiss_04'), body('person_g1_kiss_07'), body('person_g1_kiss_06')], { highpassHz: 120, pitch: [-0.8, 0.9], fadeOutMs: 60 })],
    // Lips drawn in, then the smack.
    [all([body('person_f1_kiss_01')], { highpassHz: 120, pitch: [-0.8, 0.9], startMs: [0, 60], fadeInMs: 6, fadeOutMs: 40 })],
    // Short and crisp, right by the ear.
    [all([body('person_k1_kiss_01')], { highpassHz: 120, pitch: [-0.8, 0.9], fadeOutMs: 60 })],
    // Long and wet.
    [all([body('person_g1_kiss_12'), body('person_g1_kiss_14'), body('person_g1_kiss_13')], { highpassHz: 120, pitch: [-0.8, 0.9], fadeOutMs: 60 })],
  ] },

  // A real heart, through a stethoscope. The second layer is the same beats without the deepest part, so small speakers have something to play.
  'heartbeat': { loopMs: 10500, designs: [
    // Resting.
    beat('slow_heart_01', 0.25, 700, -4),
    // Racing.
    beat('racing_heart_01', 0.05, 500, -5),
    // Quickened, nervous.
    beat('quick_heart_01', 0.7, 420, -5),
    // Racing, another stretch.
    beat('racing_heart_02', -0.6, 500, -5),
    // Quickened, another stretch.
    beat('quick_heart_02', 0.8, 420, -5),
  ] },

  // A crowd is many people already. The second layer is the same crowd running out, so it ends by itself.
  'crowd-applause': { designs: [
    // Fifty people in a small club, every clap close.
    [
      all([crowd('club_applause_01', { startMs: [25, 60] }), crowd('club_applause_01', { startMs: [900, 1300] })], { pitch: natural, durationMs: 3600, fadeInMs: 4, fadeOutMs: 1500, highpassHz: 90 }),
      all([crowd('club_applause_end_01')], { pitch: natural, gainDb: -1, atMs: [2000, 2300], fadeInMs: 1300, fadeOutMs: 200, highpassHz: 90 }),
    ],
    // A concert hall that means it.
    [
      all([crowd('hall_applause_01'), crowd('hall_applause_02'), crowd('hall_applause_03')], { startMs: [0, 400], pitch: natural, durationMs: 3800, fadeInMs: 25, fadeOutMs: 1500, highpassHz: 90 }),
      all([crowd('hall_applause_end_01')], { startMs: [800, 1200], pitch: natural, gainDb: -2, atMs: [2000, 2300], fadeInMs: 1300, fadeOutMs: 400, highpassHz: 90 }),
    ],
    // Polite, from the back of a theatre.
    [
      all([crowd('theatre_applause_02'), crowd('theatre_applause_01'), crowd('theatre_applause_03')], { startMs: [0, 500], pitch: natural, durationMs: 3500, fadeInMs: 25, fadeOutMs: 1400, highpassHz: 90 }),
      all([crowd('theatre_applause_end_01'), crowd('theatre_applause_end_02')], { pitch: natural, gainDb: -3, atMs: [2000, 2300], fadeInMs: 1200, fadeOutMs: 400, highpassHz: 90 }),
    ],
    // Thirty people in a room, down to the last clap.
    [all([crowd('room_applause_01')], { startMs: [0, 900], pitch: natural, fadeInMs: 4, fadeOutMs: 60, highpassHz: 90 })],
  ] },
  'crowd-cheer': { designs: [
    // A square full of people when the ball goes in.
    [
      all([crowd('stadium_goal_01', { startMs: [40, 110] })], { pitch: natural, durationMs: [4300, 5400], fadeInMs: 15, fadeOutMs: 2600, highpassHz: 70 }),
      all([crowd('arena_cheer_01'), crowd('arena_cheer_02'), crowd('arena_cheer_03')], { startMs: [0, 700], pitch: natural, gainDb: [-14, -10], atMs: [60, 200], durationMs: 4200, fadeInMs: 300, fadeOutMs: 2200, highpassHz: 120 }),
    ],
    // An indoor crowd clapping, hollering and whistling.
    [
      all([crowd('arena_cheer_01'), crowd('arena_cheer_02'), crowd('arena_cheer_03')], { startMs: [0, 500], pitch: natural, durationMs: 3900, fadeInMs: 25, fadeOutMs: 1500, highpassHz: 70 }),
      all([crowd('arena_cheer_end_01')], { startMs: [1600, 2000], pitch: natural, gainDb: -2, atMs: [2300, 2600], fadeInMs: 1300, fadeOutMs: 400, highpassHz: 70 }),
    ],
    // A theatre audience with a few loud fans in it.
    [
      all([crowd('theatre_whoops_01', { startMs: [150, 700] }), crowd('theatre_applause_04', { startMs: [0, 400] })], { pitch: natural, durationMs: [4000, 4700], fadeInMs: 25, fadeOutMs: 2000, highpassHz: 80 }),
      all([crowd('hall_applause_02'), crowd('hall_applause_03')], { startMs: [0, 700], pitch: natural, gainDb: [-9, -6], durationMs: 4500, fadeInMs: 25, fadeOutMs: 2400, highpassHz: 120 }),
    ],
  ] },
  'crowd-boo': { designs: [
    // A theatre audience, close and furious.
    [all([crowd('theatre_boo_01', { startMs: [70, 130], durationMs: [4600, 6000] }), crowd('theatre_boo_01', { startMs: [1450, 1700] })], { pitch: natural, fadeInMs: 15, fadeOutMs: 1200, highpassHz: 80 })],
    // Thousands in an arena, swelling up after a bad call.
    [
      all([crowd('arena_boo_01', { startMs: [100, 350] }), crowd('arena_boo_02', { startMs: [150, 400] }), crowd('arena_boo_03', { startMs: [500, 1200] })], { pitch: natural, durationMs: [3900, 4500], fadeInMs: 40, fadeOutMs: 1700, highpassHz: 70 }),
      all([crowd('group_boo_01'), crowd('group_boo_02'), crowd('group_boo_03')], { startMs: [0, 600], pitch: natural, gainDb: [-14, -11], atMs: [200, 500], durationMs: 3400, fadeInMs: 500, fadeOutMs: 1700, highpassHz: 120 }),
    ],
    // A sports hall, whistling through the fingers.
    [all([crowd('sports_boo_02'), crowd('sports_boo_01'), crowd('sports_boo_03')], { startMs: [0, 500], pitch: natural, durationMs: [4300, 5200], fadeInMs: 40, fadeOutMs: 2200, highpassHz: 80 })],
    // Twenty people holding the note.
    [all([crowd('group_boo_01'), crowd('group_boo_02'), crowd('group_boo_03'), crowd('group_boo_04')], { startMs: [0, 700], pitch: natural, durationMs: [3400, 4200], fadeInMs: 40, fadeOutMs: 1500, highpassHz: 80 })],
  ] },

  'crowd-laugh': { designs: [
    // A hall of students roaring, then running out of breath.
    [all([crowd('student_laugh_01', { startMs: [140, 180], durationMs: 5000, fadeOutMs: 2600 }), crowd('student_laugh_01', { startMs: [560, 700], durationMs: 3600, fadeOutMs: 2000 })], { pitch: natural, fadeInMs: 25, highpassHz: 90 })],
    // A studio audience that catches the joke, with a second wave.
    [all([crowd('studio_laugh_01', { startMs: 30, durationMs: 2380, fadeOutMs: 260 }), crowd('studio_laugh_01', { startMs: 30, durationMs: 4150, fadeOutMs: 900 })], { pitch: [0, 0.3], fadeInMs: 6, highpassHz: 90 })],
    // A small theatre, rising and tipping over into applause.
    [all([crowd('revue_laugh_01', { startMs: [40, 90], durationMs: 2300 }), crowd('revue_laugh_01', { startMs: [350, 480], durationMs: 2500 })], { pitch: natural, fadeInMs: 20, fadeOutMs: 900, highpassHz: 90 })],
  ] },

  // People talking all around, no voice near enough to follow. Two stretches of the same room, one on each side.
  'crowd-murmur': { loopMs: 12000, designs: [
    // The foyer of a concert hall before the doors open.
    [
      all([crowd('foyer_murmur_01'), crowd('foyer_murmur_03')], murmur(-0.7)),
      all([crowd('foyer_murmur_02'), crowd('foyer_murmur_04')], murmur(0.7)),
    ],
    // A seated audience, heard from the stage.
    [
      all([crowd('hall_murmur_01', { lowpassHz: 13000 })], murmur(-0.7)),
      all([crowd('hall_murmur_02', { lowpassHz: 13000 })], murmur(0.7)),
    ],
    // A big party indoors, everyone talking at once.
    [
      all([crowd('party_murmur_01')], murmur(-0.7)),
      all([crowd('party_murmur_02'), crowd('party_murmur_03')], murmur(0.7)),
    ],
  ] },
  // Everyone breathes in at once.
  'crowd-gasp': { designs: [
    // Eight people, short and sharp.
    [all([crowd('small_gasp_01')], { startMs: [0, 40], pitch: natural, highpassHz: 90, fadeInMs: 12, fadeOutMs: 200 })],
    // A bigger group that carries on into an "ohh".
    [all([crowd('group_gasp_01')], { startMs: [40, 120], durationMs: [1500, 2600], pitch: natural, highpassHz: 90, fadeInMs: 12, fadeOutMs: 900 })],
    // A theatre audience, further away.
    [all([crowd('theatre_gasp_01')], { startMs: [60, 140], durationMs: [1500, 2100], pitch: natural, highpassHz: 90, fadeInMs: 20, fadeOutMs: 700 })],
  ] },

  // Crying that comes in gulps.
  'sob': { designs: [
    // A woman, trying to hold it in.
    [cry([weep('woman_a_sob_02'), weep('woman_a_sob_01'), weep('woman_a_sob_03')], { fadeOutMs: 150 })],
    // A man who can't.
    [cry([weep('man_c_sob_01'), weep('man_c_sob_02'), weep('man_c_sob_03'), stop(weep('man_c_sob_03'), 2475)], { fadeOutMs: 200 })],
    // Small, short sobs.
    [cry([stop(weep('woman_c_sob_01'), 1920), stop(weep('woman_c_sob_03'), 1870), stop(weep('woman_c_sob_02'), 2240), weep('woman_c_sob_01'), stop(weep('woman_c_sob_02'), 2845)], { fadeOutMs: 250 })],
  ] },
  // A few cries of one baby.
  'baby-cry': { designs: [
    // A newborn: short cries, one after another.
    [cry([weep('baby_b_cry_03'), weep('baby_b_cry_02'), weep('baby_b_cry_04'), weep('baby_b_cry_06')], { fadeOutMs: 120 })],
    // A long wail, then the sobbing breath in.
    [cry([weep('baby_d_cry_01'), weep('baby_d_cry_04'), weep('baby_d_cry_02'), weep('baby_d_cry_03')], { fadeOutMs: 120 })],
    // Winding up slowly.
    [cry([weep('baby_a_cry_01'), weep('baby_a_cry_06'), weep('baby_a_cry_05'), weep('baby_a_cry_04')], { fadeOutMs: 120 })],
  ] },
  // A dry cough, two pushes of air.
  'cough': { designs: [
    // A man, dry, from the chest.
    [cry([body('man_r_cough_02'), body('man_r_cough_04'), body('man_r_cough_03'), body('man_r_cough_05')], { fadeOutMs: 120 })],
    // A woman, lighter, once or twice.
    [cry([body('woman_l_cough_01'), body('woman_l_cough_02'), body('woman_l_cough_03')], { fadeOutMs: 120 })],
    // A fit that doesn't want to stop.
    [cry([body('man_q_cough_01', { durationMs: [840, 1100] }), body('man_q_cough_02')], { fadeOutMs: 120 })],
  ] },
  // The breath catches, then it bursts out.
  'sneeze': { designs: [
    // A woman, with the breath before it.
    [cry([body('woman_m_sneeze_02'), body('woman_m_sneeze_01', { durationMs: 700 }), body('woman_m_sneeze_03', { durationMs: 700 })], { fadeOutMs: 160 })],
    // A man, wound up or straight into it.
    [cry([body('man_s_sneeze_01'), body('man_s_sneeze_01', { startMs: 335 })], { fadeOutMs: 160 })],
    // Loud and careless.
    [cry([lib('fsd50k/sneeze/391301', 80), lib('fsd50k/sneeze/391301', 240)], { fadeOutMs: 160 })],
    // Half held back.
    [cry([lib('fsd50k/sneeze/399660', 165), lib('fsd/sneeze/8c031a20', 10)], { fadeOutMs: 160 })],
  ] },
  // Mouth wide open, the breath sinking at the end.
  'yawn': { designs: [
    // A man, open and voiced.
    [cry([body('man_t_yawn_02'), body('man_t_yawn_01'), body('man_t_yawn_04')], { fadeOutMs: 200 })],
    // A woman, short and breathy.
    [cry([body('woman_n_yawn_01', { durationMs: [980, 1150] })], { fadeOutMs: 200 })],
    // Long, with a stretch in it.
    [cry([body('person_u_yawn_01', { durationMs: [2700, 3300] }), body('person_u_yawn_02', { durationMs: [1600, 2400] })], { fadeOutMs: 500 })],
  ] },
  // One jerk of the chest.
  'hiccup': { designs: [
    // A man caught by surprise.
    [cry(['01', '02', '04', '05', '07', '09'].map(n => body('man_x_hiccup_' + n)), { fadeOutMs: 120 })],
    // A woman, small and high.
    [cry(['01', '03', '05', '04', '02'].map(n => body('woman_o_hiccup_' + n)), { fadeOutMs: 80 })],
    // A man, short and dry.
    [cry([body('man_y_hiccup_01')], { fadeOutMs: 40 })],
  ] },
  // Air pulled up through the nose.
  'sniff': { designs: [
    // One quick, dry sniff.
    [cry([body('man_z_sniff_02'), body('man_z_sniff_03'), body('man_z_sniff_04')], { highpassHz: 250, durationMs: 260, fadeOutMs: 90 })],
    // Twice in a row, with a cold.
    [cry([body('person_c_sniff_02', { durationMs: 740 }), body('person_c_sniff_01'), body('person_c_sniff_04', { startMs: 265 }), body('person_c_sniff_03')], { highpassHz: 250, fadeOutMs: 90 })],
    // A soft one, then a shorter one.
    [
      cry([body('woman_l_sniff_01')], { highpassHz: 250, fadeOutMs: 110, pitch: 0.2 }),
      cry([body('woman_l_sniff_03')], { highpassHz: 250, fadeOutMs: 110, pitch: 0.2, atMs: [390, 620], gainDb: [-5, -1] }),
    ],
  ] },
  // Finger on the lips.
  'shush': { designs: [
    // Quick.
    [cry([body('person_b_shush_01')], { highpassHz: 250, durationMs: 330, fadeOutMs: 100 })],
    // Drawn out.
    [cry([body('person_a_shush_01', { durationMs: [1050, 1690] })], { highpassHz: 250, fadeOutMs: 260 })],
    // Sharp and impatient.
    [cry([body('man_k_shush_03'), body('man_k_shush_04'), body('man_k_shush_05')], { highpassHz: 250, durationMs: 260, fadeOutMs: 80 })],
  ] },
  // Out through the lips.
  'spit': { designs: [
    // One quick "pt".
    [cry([body('man_d1_spit_03'), body('man_d1_spit_01'), body('man_d1_spit_05', { durationMs: 230 }), body('man_d1_spit_10', { durationMs: 230 })], { highpassHz: 150, durationMs: 270, fadeOutMs: 110 })],
    // Hawked up first.
    [
      cry([body('man_d1_hawk_01'), body('man_d1_hawk_02'), body('man_d1_hawk_03')], { highpassHz: 130, durationMs: 610, fadeOutMs: 60 }),
      cry([body('man_d1_spit_07'), body('man_d1_spit_02', { durationMs: 160 }), body('man_d1_spit_08')], { highpassHz: 150, atMs: [650, 760], gainDb: [-2, 1], durationMs: 330, fadeOutMs: 120 }),
    ],
    // Another man, drier.
    [cry([body('man_e1_spit_01')], { highpassHz: 150, durationMs: [230, 330], fadeOutMs: 100 })],
    // Wet, with a spray behind it.
    [cry([body('man_d1_spit_11'), body('man_d1_spit_12', { durationMs: 310 }), body('man_d1_spit_07')], { highpassHz: 150, durationMs: 360, fadeOutMs: 120 })],
  ] },
  // Asleep. Every loop point lies in the pause after a breath out.
  'snore': { loopMs: 12000, designs: [
    // Regular, on the back.
    [all([said('snore', 'man_f1_snore_01', { startMs: 104, pitch: 0.1 }), said('snore', 'man_f1_snore_02', { startMs: 104, pitch: 0.3 })], asleep)],
    // Deep, with long pauses.
    [all([said('snore', 'man_f2_snore_01', { startMs: 104, pitch: 0.9 })], asleep)],
    // Someone in the next bed.
    [all([said('snore', 'man_f3_snore_01', { startMs: [90, 150], lowpassHz: 7000 })], asleep)],
  ] },
  // Straight up from the stomach.
  'burp': { designs: [
    // One rich one, sometimes with a satisfied breath after it.
    [cry([body('man_v_burp_01'), body('man_v_burp_02')], { fadeOutMs: 120 })],
    // Short and hollow.
    [cry([lib('fsd50k/burping-eructation/178612', 122), lib('fsd50k/burping-eructation/187333', 116)], { durationMs: [330, 460], fadeOutMs: 120 })],
    // Small and tight.
    [cry([lib('fsd/burping-eructation/e54df473', 92)], { durationMs: [300, 410], fadeOutMs: 90 })],
  ] },
  // One breath out.
  'exhale': { designs: [
    // Slow, through an open mouth.
    [cry([breath('man_a_exhale_01', { durationMs: [900, 1400] }), breath('man_a_exhale_02'), breath('man_a_exhale_03')], { highpassHz: 110, fadeOutMs: 180 })],
    // Blown out through pursed lips.
    [cry([breath('woman_b_exhale_02', { durationMs: [440, 520], fadeOutMs: 200 }), breath('woman_b_exhale_01', { durationMs: [700, 960], fadeOutMs: 520 })], { highpassHz: 110 })],
    // Pushed out hard after running.
    [cry([breath('woman_x_exhale_01'), breath('woman_x_exhale_02'), breath('woman_x_exhale_03'), breath('woman_x_exhale_05')], { highpassHz: 110, fadeOutMs: 160 })],
    // Relief, all the air at once.
    [cry([breath('man_j1_exhale_01')], { highpassHz: 110, fadeOutMs: 160 })],
  ] },
  // Tired, bored or giving in: longer than a plain breath, and it sinks.
  'sigh': { designs: [
    // A woman, annoyed.
    [cry([breath('woman_k_sigh_01', { durationMs: [950, 1400] })], { highpassHz: 110, fadeOutMs: 350 })],
    // A man, worn out.
    [cry([breath('man_o_sigh_01', { durationMs: [1000, 1500] })], { highpassHz: 110, fadeOutMs: 400 })],
    // With a little voice in it.
    [cry([breath('man_a_sigh_01', { durationMs: [850, 1180] })], { fadeOutMs: 250 })],
  ] },

  // Two palms, once. A second clap on the same contact changes the cup of the hand.
  'hand-clap': { designs: [
    // One pair of hands in a small room.
    [
      all([1, 2, 3, 4].map(n => body(`person_j1_single_clap_0${n}`)), { highpassHz: 110, pitch: [-1, 1], durationMs: [260, 420], startMs: 5, fadeOutMs: 140 }),
      all([clap('fsd/clapping/23f3be5c', 20)], { highpassHz: 110, pitch: [-2, 0], gainDb: [-3, -1], holdMs: 25, decayMs: 50, durationMs: 240, fadeOutMs: 80 }),
    ],
    // Close and dry.
    [
      all([clap('fsd/clapping/685d5ea3', 0)], { highpassHz: 110, pitch: [-1.5, 1], durationMs: 260, fadeOutMs: 120 }),
      all([clap('fsd50k/clapping/251931', 0), clap('fsd50k/clapping/196559', 4)], { highpassHz: 110, pitch: [-2, 0.5], gainDb: [-6, -3], holdMs: 25, decayMs: 40, durationMs: 220, fadeOutMs: 80 }),
    ],
    // Flat palms, bright.
    [
      all([clap('fsd50k/clapping/251931', 0)], { highpassHz: 110, pitch: [-1, 1], durationMs: 230, fadeOutMs: 60 }),
      all([clap('fsd/clapping/23f3be5c', 20), clap('fsd50k/clapping/196559', 4)], { highpassHz: 140, pitch: [-2, 0], gainDb: [-8, -5], holdMs: 30, decayMs: 45, durationMs: 200, fadeOutMs: 60 }),
    ],
    // Cupped, in a live room.
    [
      all([clap('fsd/clapping/85613354', 2)], { highpassHz: 110, pitch: [-1.5, 0.5], holdMs: 4, decayMs: 42, durationMs: 420, fadeOutMs: 200 }),
      all([clap('fsd/clapping/685d5ea3', 0), clap('fsd50k/clapping/251931', 0)], { highpassHz: 160, pitch: [-1.5, 1], gainDb: [-7, -4], durationMs: 160, fadeOutMs: 80 }),
    ],
    // Quick and light.
    [
      all([clap('fsd50k/clapping/196559', 4)], { highpassHz: 110, pitch: [-1, 1], holdMs: 60, decayMs: 70, durationMs: 300, fadeOutMs: 120 }),
      all([clap('fsd/clapping/685d5ea3', 0)], { highpassHz: 140, pitch: [-3, -1], gainDb: [-4, -1], durationMs: 160, fadeOutMs: 80 }),
    ],
  ] },

  // Thumb and finger, one crack. A second snap under it lends the other hand's body.
  'finger-snap': { designs: [
    // The finger slides, then lands in the palm.
    [
      all([snap50k('148092', 45)], { highpassHz: 160, pitch: [-1.5, 0.5], durationMs: 230, fadeOutMs: 90 }),
      all([snap50k('189567', 196), snap('fc01bdda', 0)], { highpassHz: 250, pitch: [-2, 0], gainDb: [-8, -5], durationMs: 60, fadeOutMs: 30 }),
    ],
    // Fleshier, with more of the palm in it.
    [
      all([snap50k('189567', 196)], { highpassHz: 160, pitch: [-2, 0], durationMs: 90, fadeOutMs: 45 }),
      all([snap('fc01bdda', 0), snap('864d840f', 0)], { highpassHz: 160, pitch: [-1, 1], gainDb: [-6, -3], holdMs: 40, decayMs: 40, durationMs: 180, fadeOutMs: 60 }),
    ],
    // Bright, in a small room.
    [
      all([snap('6473d6f0', 13)], { highpassHz: 160, pitch: [-2, 0], holdMs: 2, decayMs: 24, gainDb: [-6, -4], durationMs: 200, fadeOutMs: 80 }),
      all([snap50k('148092', 54), snap50k('33835', 0)], { highpassHz: 200, pitch: [-3, -1], durationMs: 120, fadeOutMs: 40 }),
    ],
    // Dry and close.
    [
      all([snap('e5805ab2', 377), snap('9a22459e', 383)], { highpassHz: 160, pitch: [-1.5, 0.5], durationMs: 170, fadeOutMs: 60 }),
      all([snap50k('189567', 199), snap('864d840f', 0)], { highpassHz: 200, pitch: [-2, 0], gainDb: [-5, -3], holdMs: 20, decayMs: 25, durationMs: 110, fadeOutMs: 40 }),
    ],
  ] },
};
