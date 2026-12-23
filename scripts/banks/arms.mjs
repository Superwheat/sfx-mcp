// Named guns, blades, bows and siege gear. Every layer is a real recording.
// Every staged shot starts 2 ms before its onset, so shots laid at the same atMs meet on one contact.
const file = pack => (id, startMs = 0, options) => ({ source: `cc0/arms-${pack}/${id}.flac`, startMs, ...options });
const all = (takes, options) => takes.map(take => ({ ...options, ...take }));
const colt = file('1911'), glock = file('glock21'), snub = file('sw642'), ruger = file('ruger22'), six = file('single-six');
const ak = file('ak47'), wasr = file('wasr10'), ar = file('ar15'), m16 = file('m16a1');
const enfield = file('m1917'), arisaka = file('arisaka'), mosin = file('mosin'), tikka = file('tikka'), savage = file('savage');
const marlin = file('marlin336'), winchester = file('win1894');
const cd = file('shotgun-cd'), model12 = file('model12'), mossberg = file('mossberg'), nova = file('nova');
const kulspruta = file('m45'), ppsh = file('ppsh'), scar = file('scar-h'), lever = file('lever-action'), far = file('far-shots');
const garand = (id, startMs, options) => ({ source: `cc0/guns2-rifles/garand_room_shot_${id}.flac`, startMs, ...options });
const bolt = (id, startMs, options) => ({ source: `cc0/rifle-bolt-action/${id}.flac`, startMs, ...options });
const hinge = (id, startMs, options) => ({ source: `cc0/guns2-break-action/${id}.flac`, startMs, ...options });

// Bodies sit 1.5 ms and weights 3 ms behind the lead's spike: still one contact, but a thicker blast.
const BODY = { atMs: 1.5 }, WEIGHT = { atMs: 3 };
const num = (make, name, list, startMs = 0, options) => list.map(i => make(`${name}_${String(i).padStart(2, '0')}`, startMs, options));
const axes = file('axe-hits'), daggers = file('dagger-hits'), maces = file('mace-hits'), katanas = file('katana-hits'), hilts = file('hilt-hits'), spears = file('spear-hits');
const knives = file('sword-knife'), scrape = file('blade-scrape'), katana = file('katana'), dagger = file('dagger-draw');
const quiver = file('quiver');
const live = (pack, id, startMs = 0, options) => ({ source: `cc0/${pack}/${id}.flac`, startMs, ...options });
const field = file('range'), battery = file('artillery'), sack = file('sandbag'), fuse = file('fuse');
// Shots of a loop: [ms, takes, dB, pan]
const spread = events => events.map(([atMs, takes, gainDb, pan]) => all(takes, { atMs, gainDb: [gainDb - 1, gainDb + 1], pan, pitch: [-0.8, 0.8], fadeOutMs: 420 }));
// The first shot of a loop also closes it, so its tail runs on over the join.
const across = (atMs, loopMs, take, gainDb, pan) => [atMs, atMs + loopMs].map(ms => [{ ...take, atMs: ms, gainDb, pan }]);
// The blast itself: the first 100 ms of a shot, unfiltered, before the valley answers.
const BLAST = { durationMs: 105, fadeOutMs: 55 };
// The gun's own echo, read from the point where it has turned smooth, so the shot only ever falls. Two stretches of it cover each other's gaps.
const tail = (make, name, startMs, gainDb, atMs = 16, decayMs = 350, options) => num(make, name, [1, 2], startMs, { fadeInMs: 8, atMs, gainDb: [gainDb - 0.7, gainDb + 0.7], decayMs, durationMs: 950, fadeOutMs: 760, ...options });
const tails = (make, name, [start1, gain1, at1, decay1], [start2, gain2, at2, decay2]) => [tail(make, name, start1, gain1, at1, decay1), tail(make, name, start2, gain2, at2, decay2, { pitch: [0.6, 1.2] })];
// A long smooth roll over open land, for the shots heard from far off.
const land = (gainDb, startMs = 570) => [far('rifle_medium_echo_01', startMs, { atMs: 60, fadeInMs: 60, gainDb: [gainDb - 1, gainDb + 1], durationMs: 780, fadeOutMs: 620, pitch: [-1, 0.5] })];
// An open echo: the gun's own first quarter second, then the land rolling it away.
const open = (make, name, startMs, gainDb, atMs, landDb, decayMs = 600) => [tail(make, name, startMs, gainDb, atMs, decayMs, { durationMs: 290, fadeOutMs: 230 }), tail(make, name, startMs + 24, gainDb - 2, atMs + 12, decayMs, { durationMs: 266, fadeOutMs: 220, pitch: [0.6, 1.2] }), land(landDb)];
// One take's echo laid twice from two places, for guns whose field takes differ.
const field2 = (make, one, two) => [one, two].map(([id, startMs, gainDb, atMs, decayMs]) => [make(id, startMs, { fadeInMs: 8, atMs, gainDb: [gainDb - 0.7, gainDb + 0.7], decayMs, durationMs: 950, fadeOutMs: 700 })]);
// The same gun's own echo laid straight behind its blast, so the shot rolls away without a gap.
const ROLL = { atMs: 8, fadeInMs: 8, durationMs: 1050, fadeOutMs: 550 };

// One blast per round of a burst, on the round's own time.
const ROUND = { durationMs: 84, fadeOutMs: 45 };
const rounds = (times, takes, options) => times.map((atMs, i) => all(takes.map((_, k) => takes[(i * 2 + k) % takes.length]).slice(0, 3), { ...ROUND, ...options, atMs }));
// A lever action worked once: the whole stroke leads, another rifle's steel stands under the opening and the closing clack.
const stroke = (lead, open, close, n) => {
  const turn = takes => [...takes.slice(n), ...takes.slice(0, n)].slice(0, 3);
  return [
    [lead],
    all(turn([bolt('mosin_nagant_open_01', 20), hinge('single_barrel_open_01', 15), bolt('sniper_rifle_bolt_back_01', 55), hinge('single_barrel_open_02', 23)]),
      { atMs: open, gainDb: [-11, -8], highpassHz: 120, holdMs: 14, decayMs: 26, durationMs: 90, fadeOutMs: 30 }),
    all(turn([bolt('mauser_k98_close_01', 446), hinge('single_barrel_snap_01', 15), bolt('enfield_303_open_01', 906), hinge('single_barrel_lock_01', 53)]),
      { atMs: close, gainDb: [-7, -4], highpassHz: 90, holdMs: 20, decayMs: 32, durationMs: 140, fadeOutMs: 45 }),
  ];
};
// The valley answering the earlier rounds of a burst, so the gaps between rounds aren't dead.
const valley = (times, takes) => times.map(atMs => all(takes, { fadeInMs: 8, atMs: atMs + 8, gainDb: [-6, -5], durationMs: 460, fadeOutMs: 240 }));

// Takes placed so that the moment given for each (its contact, in ms into the file) lands `when` ms into the sound.
const cue = (when, pack, takes, { atMs = 0, ...options } = {}) => takes.map(([id, contact]) => ({ source: `cc0/${pack}/${id}.flac`, startMs: Math.max(0, contact - when), atMs: Math.max(0, when - contact) + atMs, ...options }));

// Two weapons meeting: the take that shows what they are leads, a heavier contact stands under it, a longer blade rings on.
const clash = (lead, body, ring, ringDb = -8) => [
  all(lead, { pitch: [-0.8, 0.8], durationMs: 300, fadeOutMs: 160 }),
  all(body, { atMs: 0.6, gainDb: [-5, -3], pitch: [-1.2, 0.4], durationMs: 220, fadeOutMs: 110 }),
  all(ring, { atMs: 0.3, gainDb: [ringDb - 1, ringDb + 1], pitch: [-1.5, 1.5], highpassHz: 700, durationMs: 900, fadeOutMs: 420 }),
];

export default {
  // .45 ACP: a big slow bullet, a round heavy bark with a short crack.
  'pistol-45-shot': { designs: [
    // the 1911 up close, its second round under it, and the field answering
    [all([colt('m1911_45_close_01'), colt('m1911_45_close_02')], { ...BLAST, pitch: [-0.6, 0.4] }),
      all([colt('m1911_45_farther_01'), colt('m1911_45_farther_02')], { ...BODY, gainDb: [-3, -1], pitch: [-2, -1], durationMs: 70, fadeOutMs: 35 }),
      all([mossberg('mossberg_12ga_farther_01'), nova('nova_12ga_farther_02'), mossberg('mossberg_12ga_farther_03')], { ...WEIGHT, gainDb: [-3, -1], pitch: [-1, 1], durationMs: 80, fadeOutMs: 45 }),
      ...tails(colt, 'm1911_45_close', [394, -8, 30, 350], [394, -3, 16, 140])],
    // the Glock 21 over open ground: a hard snap that runs out into its own tail
    [all([glock('glock21_45_field_02'), glock('glock21_45_field_01'), glock('glock21_45_field_04')], { gainDb: -1, durationMs: 170, fadeOutMs: 110, pitch: [-0.6, 0.4] }),
      all([colt('m1911_45_close_02'), colt('m1911_45_close_01')], { ...WEIGHT, gainDb: [-2, 0], pitch: [-2, -1], ...BLAST }),
      all([mossberg('mossberg_12ga_farther_02'), nova('nova_12ga_farther_01'), cd('cd_12ga_farther_02')], { atMs: 4, gainDb: [-3, -1], pitch: [0, 1], durationMs: 78, fadeOutMs: 45 }),
      ...field2(glock, ['glock21_45_field_03', 82, -4, 16, 900], ['glock21_45_field_02', 82, -6, 50, 900])],
    // the 1911 from a few metres to the side, thick, with the ground under it
    [all([colt('m1911_45_farther_02'), colt('m1911_45_farther_01')], { durationMs: 74, fadeOutMs: 30, pitch: [-0.6, 0.4] }),
      all([glock('glock21_45_field_03'), glock('glock21_45_field_05'), glock('glock21_45_field_02')], { ...BODY, gainDb: [-2, -1], durationMs: 170, fadeOutMs: 110 }),
      all([mossberg('mossberg_12ga_farther_02'), nova('nova_12ga_farther_01'), cd('cd_12ga_farther_01')], { ...WEIGHT, gainDb: [-1, 0], pitch: [0, 2], durationMs: 78, fadeOutMs: 45 }),
      ...open(colt, 'm1911_45_farther', 418, -4, 16, -11)],
  ] },
  // 7.62x39: a flat hard crack with a lot of low push.
  'ak47-shot': { designs: [
    [all([ak('ak47_close_02'), ak('ak47_close_04'), ak('ak47_close_01')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([ak('ak47_farther_burst_01', 8), ak('ak47_farther_burst_03', 8), ak('ak47_farther_burst_02', 8)], { ...BODY, gainDb: [-6, -4], durationMs: 62, fadeOutMs: 25 }),
      ...tails(ak, 'ak47_close', [166, -4, 24, 900], [418, -5, 6, 140])],
    [all([ak('ak47_range_01'), ak('ak47_range_03'), ak('ak47_range_05'), ak('ak47_range_02')], { durationMs: 190, fadeOutMs: 130, pitch: [-0.5, 0.5] }),
      all([wasr('wasr10_field_02'), wasr('wasr10_field_01'), wasr('wasr10_field_03')], { ...BODY, gainDb: [-3, -1], durationMs: 170, fadeOutMs: 110 }),
      all([ak('ak47_close_03'), ak('ak47_close_01')], { ...WEIGHT, gainDb: [-1, 0], pitch: [-2, -1], ...BLAST }),
      all([ak('ak47_farther_burst_01', 8), ak('ak47_farther_burst_04', 8)], { atMs: 4, gainDb: [-2, -1], durationMs: 62, fadeOutMs: 25 }),
      ...field2(wasr, ['wasr10_field_02', 94, -10, 6, 900], ['wasr10_field_02', 406, -3, 16, 220])],
    [all([ak('ak47_farther_burst_02', 8), ak('ak47_farther_burst_04', 8), ak('ak47_farther_burst_01', 8)], { durationMs: 68, fadeOutMs: 26, pitch: [-0.5, 0.5] }),
      all([wasr('wasr10_field_04'), wasr('wasr10_field_03'), wasr('wasr10_field_01')], { ...BODY, gainDb: [-4, -2], durationMs: 90, fadeOutMs: 50 }),
      all([nova('nova_12ga_farther_01'), cd('cd_12ga_farther_02'), mossberg('mossberg_12ga_farther_01')], { ...WEIGHT, gainDb: [-6, -4], pitch: [0, 2], durationMs: 78, fadeOutMs: 45 }),
      tail(ak, 'ak47_close_burst', 418, -4, 6, 600, { durationMs: 700, fadeOutMs: 600 }), land(-11)],
  ] },
  // 5.56: faster and sharper than the AK, with a thinner body.
  'ar15-shot': { designs: [
    [all([ar('ar15_close_01'), ar('ar15_close_02')], { ...BLAST, pitch: [-0.4, 0.8] }),
      all([ar('ar15_farther_02'), ar('ar15_farther_01')], { ...BODY, gainDb: [-5, -3], durationMs: 68, fadeOutMs: 28, pitch: [-1, 0] }),
      ...tails(ar, 'ar15_close', [214, -6, 16, 350], [346, -3, 30, 90])],
    [all([m16('m16a1_field_02'), m16('m16a1_field_04'), m16('m16a1_field_03')], { durationMs: 170, fadeOutMs: 110, pitch: [-0.4, 0.8] }),
      all([ar('ar15_close_02'), ar('ar15_close_01')], { ...WEIGHT, gainDb: [-2, 0], pitch: [-1, 0], ...BLAST }),
      all([ar('ar15_farther_01'), ar('ar15_farther_02')], { atMs: 4.5, gainDb: [-3, -1], pitch: [-1, 0], durationMs: 70, fadeOutMs: 30 }),
      ...field2(m16, ['m16a1_field_04', 82, -4, 30, 900], ['m16a1_field_04', 358, -4, 16, 350])],
    [all([ar('ar15_farther_01'), ar('ar15_farther_02')], { durationMs: 72, fadeOutMs: 28, pitch: [-0.4, 0.8] }),
      all([m16('m16a1_field_05'), m16('m16a1_field_01'), m16('m16a1_field_06')], { ...BODY, gainDb: [-2, 0], durationMs: 170, fadeOutMs: 110 }),
      all([ar('ar15_close_01'), ar('ar15_close_02')], { ...WEIGHT, gainDb: [-2, 0], pitch: [-2, -1], ...BLAST }),
      ...open(ar, 'ar15_farther', 298, -5, 16, -11)],
  ] },
  // .38 Special from a snub-nosed revolver: short, round and dry.
  'revolver-38-shot': { designs: [
    [all([snub('sw642_38_close_01'), snub('sw642_38_close_02')], { ...BLAST, pitch: [-0.6, 0.4] }),
      all([snub('sw642_38_farther_02'), snub('sw642_38_farther_01')], { ...BODY, gainDb: [-6, -4], durationMs: 68, fadeOutMs: 28 }),
      all([winchester('win1894_close_01'), cd('cd_12ga_close_01'), winchester('win1894_close_02')], { ...WEIGHT, gainDb: [-6, -4], pitch: [0, 2], ...BLAST }),
      ...tails(snub, 'sw642_38_close', [370, -4, 12, 120], [370, -10, 40, 150])],
    [all([snub('sw642_38_farther_01'), snub('sw642_38_farther_02')], { durationMs: 72, fadeOutMs: 28, pitch: [-0.6, 0.4] }),
      all([six('single_six_22_farther_01'), six('single_six_22_close_01')], { ...BODY, gainDb: [-7, -5], pitch: [-2, -1], durationMs: 40, fadeOutMs: 20 }),
      all([mossberg('mossberg_12ga_farther_01'), nova('nova_12ga_farther_02')], { ...WEIGHT, gainDb: [-5, -3], pitch: [1, 3], durationMs: 76, fadeOutMs: 45 }),
      ...tails(snub, 'sw642_38_farther', [346, -5, 6, 350], [346, -9, 30, 350])],
    [all([snub('sw642_38_close_02'), snub('sw642_38_close_01')], { ...BLAST, pitch: [0.6, 1.4] }),
      all([marlin('marlin336_3030_farther_01'), marlin('marlin336_3030_farther_02')], { ...BODY, gainDb: [-4, -2], pitch: [1, 2], durationMs: 70, fadeOutMs: 34 }),
      all([snub('sw642_38_farther_01'), snub('sw642_38_farther_02')], { ...WEIGHT, gainDb: [-2, 0], pitch: [-1, 0], durationMs: 66, fadeOutMs: 28 }),
      tail(marlin, 'marlin336_3030_close', 154, -7, 16, 900), tail(snub, 'sw642_38_close', 358, -8, 16, 350), land(-10)],
  ] },
  // .22 long rifle: a small dry snap.
  'pistol-22-shot': { designs: [
    [all([ruger('ruger_mk3_22_close_01'), ruger('ruger_mk3_22_close_02')], { ...BLAST, pitch: [-0.5, 0.8] }),
      all([ruger('ruger_mk3_22_farther_02'), ruger('ruger_mk3_22_farther_01')], { ...BODY, gainDb: [-5, -3], durationMs: 90, fadeOutMs: 45 }),
      ...tails(ruger, 'ruger_mk3_22_close', [142, -6, 6, 900], [322, -5, 30, 350])],
    [all([six('single_six_22_farther_01'), six('single_six_22_farther_02')], { durationMs: 75, fadeOutMs: 30, pitch: [-0.5, 0.8] }),
      all([ruger('ruger_mk3_22_farther_01'), ruger('ruger_mk3_22_farther_02')], { ...BODY, gainDb: [-4, -2], pitch: [-1, 0], durationMs: 100, fadeOutMs: 50 }),
      ...open(six, 'single_six_22_farther', 382, -6, 10, -14)],
    [all([ruger('ruger_mk3_22_farther_02'), ruger('ruger_mk3_22_farther_01')], { durationMs: 75, fadeOutMs: 34, pitch: [-0.5, 0.8] }),
      all([six('single_six_22_close_01'), six('single_six_22_close_02')], { ...BODY, gainDb: [-2, 0], ...BLAST }),
      ...tails(ruger, 'ruger_mk3_22_farther', [370, -4, 16, 140], [406, -9, 30, 140])],
  ] },
  // A 12 gauge a few steps away.
  'shotgun-close-shot': { designs: [
    [all([cd('cd_12ga_close_01'), cd('cd_12ga_close_02')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([cd('cd_12ga_farther_02'), cd('cd_12ga_farther_01')], { ...BODY, gainDb: [-3, -1], durationMs: 74, fadeOutMs: 30 }),
      ...tails(cd, 'cd_12ga_close', [158, -7, 8, 900], [262, -11, 24, 900])],
    [all([model12('model12_12ga_close_02'), model12('model12_12ga_close_01')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([nova('nova_12ga_farther_01'), nova('nova_12ga_farther_02')], { ...BODY, gainDb: [-3, -1], durationMs: 80, fadeOutMs: 40 }),
      ...tails(model12, 'model12_12ga_close', [130, -9, 30, 900], [190, -6, 16, 350])],
    [all([mossberg('mossberg_12ga_farther_02'), mossberg('mossberg_12ga_farther_01'), mossberg('mossberg_12ga_farther_03')], { durationMs: 95, fadeOutMs: 50, pitch: [-0.5, 0.5] }),
      all([nova('nova_12ga_close_01'), mossberg('mossberg_12ga_close_02'), nova('nova_12ga_close_02')], { ...BODY, gainDb: [-2, 0], ...BLAST }),
      ...open(model12, 'model12_12ga_farther', 330, -5, 30, -11)],
  ] },
  // 7.62x39 on full automatic, about 650 rounds a minute.
  'ak47-burst': { designs: [
    // four rounds up close
    [[ak('ak47_close_burst_01', 0, { durationMs: 1450, fadeOutMs: 500 })],
      ...rounds([1.5, 94.5, 184.5, 275.5], [wasr('wasr10_field_02'), wasr('wasr10_field_04'), wasr('wasr10_field_01'), ak('ak47_range_02')], { gainDb: [-6, -4] }),
      all([ak('ak47_close_02', 158), ak('ak47_close_04', 158)], { ...ROLL, atMs: 20, gainDb: [-9, -7], durationMs: 420, fadeOutMs: 200 }),
      all([ak('ak47_close_03', 158), ak('ak47_close_01', 158)], { ...ROLL, atMs: 284, gainDb: [-4, -3] })],
    // five rounds on an open range
    [...rounds([0, 93, 187, 279, 374], [ak('ak47_range_01'), ak('ak47_range_03'), ak('ak47_range_05'), ak('ak47_range_02'), ak('ak47_range_04')], { durationMs: 330, fadeOutMs: 240 }),
      ...rounds([1.5, 94.5, 188.5, 280.5, 375.5], [ak('ak47_close_03'), ak('ak47_close_02'), ak('ak47_close_04')], { gainDb: [-5, -3], pitch: [-1, 0] }),
      all([ak('ak47_range_04', 60), ak('ak47_range_02', 60)], { atMs: 390, fadeInMs: 12, gainDb: [-9, -7], durationMs: 550, fadeOutMs: 350 })],
    // three rounds from a few metres to the side
    [all([ak('ak47_farther_burst_01', 6), ak('ak47_farther_burst_02', 6)], { durationMs: 700, fadeOutMs: 380 }),
      ...valley([0], [ak('ak47_close_01', 158), ak('ak47_close_04', 158)]),
      ...rounds([5, 90, 196], [ak('ak47_close_04'), ak('ak47_close_01'), ak('ak47_close_02')], { gainDb: [-3, -1], pitch: [-1, 0] }),
      ...rounds([7, 92, 198], [nova('nova_12ga_farther_01'), cd('cd_12ga_farther_02')], { gainDb: [-8, -6], pitch: [1, 3], durationMs: 70, fadeOutMs: 40 }),
      all([ak('ak47_close_02', 158), ak('ak47_close_03', 158)], { ...ROLL, atMs: 206, gainDb: [-5, -4] })],
    // ten rounds held down
    [[ak('ak47_close_long_burst_01', 0, { durationMs: 2250, fadeOutMs: 700 })],
      ...valley([0, 98], [ak('ak47_close_01', 158), ak('ak47_close_03', 158)]),
      ...rounds([1.5, 100.5, 191.5, 285.5, 378.5, 470.5, 559.5, 649.5, 741.5, 832.5], [ak('ak47_range_03'), wasr('wasr10_field_02'), ak('ak47_range_05'), wasr('wasr10_field_04')], { gainDb: [-7, -4] }),
      all([ak('ak47_close_04', 158), ak('ak47_close_02', 158)], { ...ROLL, atMs: 840, gainDb: [-5, -4] })],
  ] },
  // The big submachine gun of the last war: nearly a thousand rounds a minute, light and ripping.
  'ppsh-burst': { designs: [
    [[ppsh('ppsh_close_long_burst_01', 0, { durationMs: 1950, fadeOutMs: 600 })],
      ...valley([0, 83], [ppsh('ppsh_close_01', 158), ppsh('ppsh_close_02', 158)]),
      ...rounds([1.5, 84.5, 180.5, 271.5, 366.5, 460.5, 553.5, 646.5, 742.5, 838.5, 931.5], [ppsh('ppsh_close_01'), kulspruta('m45_close_01'), ppsh('ppsh_close_02')], { gainDb: [-7, -5], durationMs: 60, fadeOutMs: 30 }),
      all([ppsh('ppsh_close_02', 158), ppsh('ppsh_close_01', 158)], { ...ROLL, atMs: 940, gainDb: [-6, -5] })],
    [[ppsh('ppsh_farther_burst_04', 0, { durationMs: 2100, fadeOutMs: 1000 })],
      ...rounds([1.5, 54.5, 106.5, 170.5, 231.5], [ppsh('ppsh_close_02'), ppsh('ppsh_close_01'), glock('glock21_45_field_02')], { gainDb: [-4, -2], durationMs: 56, fadeOutMs: 28 }),
      all([ppsh('ppsh_close_01', 158), ppsh('ppsh_close_02', 158)], { ...ROLL, atMs: 238, gainDb: [-7, -5] })],
    [[ppsh('ppsh_farther_long_burst_01', 0, { durationMs: 2700, fadeOutMs: 1200 })],
      ...rounds([1.5, 52.5, 103.5, 199.5, 295.5, 395.5, 487.5], [kulspruta('m45_close_02'), ppsh('ppsh_close_02'), ppsh('ppsh_close_01')], { gainDb: [-4, -2], durationMs: 56, fadeOutMs: 28 }),
      all([ppsh('ppsh_close_02', 158), ppsh('ppsh_close_01', 158)], { ...ROLL, atMs: 494, gainDb: [-7, -5] })],
    [[ppsh('ppsh_farther_burst_05', 0, { durationMs: 2100, fadeOutMs: 1000 })],
      ...rounds([1.5, 53.5, 152.5, 205.5, 258.5], [ppsh('ppsh_close_01'), kulspruta('m45_close_01'), ppsh('ppsh_close_02')], { gainDb: [-4, -2], durationMs: 56, fadeOutMs: 28 }),
      all([ppsh('ppsh_close_01', 158), ppsh('ppsh_close_02', 158)], { ...ROLL, atMs: 266, gainDb: [-7, -5] })],
  ] },
  // Carl Gustaf m/45: slow and steady, every round heard on its own.
  'm45-burst': { designs: [
    [[kulspruta('m45_close_burst_03', 0, { durationMs: 1550, fadeOutMs: 600 })],
      ...rounds([1.5, 105.5, 205.5, 353.5], [kulspruta('m45_close_01'), glock('glock21_45_field_04'), kulspruta('m45_close_02')], { gainDb: [-1.5, 0], pitch: [-1, 0] }),
      ...rounds([3.2, 107.2, 207.2, 355.2], [colt('m1911_45_farther_01'), kulspruta('m45_farther_02'), colt('m1911_45_farther_02')], { gainDb: [-2, 0], pitch: [0, 1], durationMs: 66, fadeOutMs: 30 }),
      ...valley([0, 104, 204], [kulspruta('m45_close_02', 158), kulspruta('m45_close_01', 158)]),
      all([kulspruta('m45_close_01', 158), kulspruta('m45_close_02', 158)], { ...ROLL, atMs: 361, gainDb: [-5, -4] })],
    [[kulspruta('m45_farther_burst_03', 0, { durationMs: 2900, fadeOutMs: 1200 })],
      ...rounds([1.5, 104.5, 207.5, 308.5, 410.5, 511.5, 612.5, 713.5], [kulspruta('m45_close_02'), kulspruta('m45_close_01')], { gainDb: [-1.5, 0], pitch: [-1, 0] }),
      ...rounds([3.2, 106.2, 209.2, 310.2, 412.2, 513.2, 614.2, 715.2], [colt('m1911_45_farther_01'), kulspruta('m45_farther_02'), colt('m1911_45_farther_02')], { gainDb: [-2, 0], pitch: [0, 1], durationMs: 66, fadeOutMs: 30 }),
      ...valley([0, 206, 409, 611], [kulspruta('m45_close_01', 158), kulspruta('m45_close_02', 158)]),
      all([kulspruta('m45_close_02', 158), kulspruta('m45_close_01', 158)], { ...ROLL, atMs: 730, gainDb: [-7, -5] })],
    [[kulspruta('m45_close_burst_01', 0, { durationMs: 1450, fadeOutMs: 600 }), kulspruta('m45_close_burst_02', 0, { durationMs: 1450, fadeOutMs: 600 })],
      ...rounds([1.5, 106, 206], [glock('glock21_45_field_02'), glock('glock21_45_field_05'), colt('m1911_45_close_01')], { gainDb: [-1.5, 0] }),
      ...rounds([3.2, 107.7, 207.7], [colt('m1911_45_farther_01'), kulspruta('m45_farther_02'), colt('m1911_45_farther_02')], { gainDb: [-2, 0], pitch: [0, 1], durationMs: 66, fadeOutMs: 30 }),
      ...valley([0, 104], [kulspruta('m45_close_01', 158), kulspruta('m45_close_02', 158)]),
      all([kulspruta('m45_farther_01', 118), kulspruta('m45_farther_02', 118)], { ...ROLL, atMs: 214, gainDb: [-6, -5], durationMs: 1300, fadeOutMs: 700 })],
    [[kulspruta('m45_close_long_burst_01', 0, { durationMs: 1950, fadeOutMs: 700 })],
      ...rounds([1.5, 104.5, 204.5, 306.5, 407.5, 507.5, 609.5, 710.5, 811.5], [kulspruta('m45_farther_01'), glock('glock21_45_field_04'), kulspruta('m45_farther_02')], { gainDb: [-3, -1], durationMs: 60, fadeOutMs: 30 }),
      ...rounds([3.2, 106.2, 206.2, 308.2, 409.2, 509.2, 611.2, 712.2, 813.2], [colt('m1911_45_farther_01'), kulspruta('m45_farther_02'), colt('m1911_45_farther_02')], { gainDb: [-2, 0], pitch: [0, 1], durationMs: 66, fadeOutMs: 30 }),
      ...valley([0, 204, 407, 609], [kulspruta('m45_close_02', 158), kulspruta('m45_close_01', 158)]),
      all([kulspruta('m45_close_01', 158), kulspruta('m45_close_02', 158)], { ...ROLL, atMs: 819, gainDb: [-5, -4] })],
  ] },
  // A full-power service rifle: .30-06 and 7.62x54R, thick and long.
  'battle-rifle-shot': { designs: [
    [all([enfield('m1917_3006_close_01'), enfield('m1917_3006_close_02')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([enfield('m1917_3006_farther_02'), enfield('m1917_3006_farther_01')], { ...BODY, gainDb: [-3, -1], durationMs: 70, fadeOutMs: 28 }),
      all([scar('scar_h_range_01'), scar('scar_h_range_02'), scar('scar_h_range_03')], { ...WEIGHT, gainDb: [-9, -7], holdMs: 30, decayMs: 55, durationMs: 420, fadeOutMs: 160 }),
      tail(enfield, 'm1917_3006_close', 322, -4, 8, 300), tail(enfield, 'm1917_3006_close', 154, -9, 12, 500, { pitch: [0.6, 1.2] }), land(-9)],
    [all([mosin('mosin_close_02'), mosin('mosin_close_01'), mosin('mosin_close_03')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([garand('01', 5), garand('02', 9), garand('04', 7)], { ...BODY, gainDb: [-5, -3], durationMs: 260, fadeOutMs: 140 }),
      all([mosin('mosin_farther_01', 13), mosin('mosin_farther_02', 13)], { ...WEIGHT, gainDb: [-1, 0], durationMs: 58, fadeOutMs: 28 }),
      all([mosin('mosin_close_01', 158), mosin('mosin_close_03', 158)], { ...ROLL, gainDb: [-2, -1] })],
    [all([arisaka('arisaka_3006_farther_01'), arisaka('arisaka_3006_farther_02')], { durationMs: 74, fadeOutMs: 28, pitch: [-0.5, 0.5] }),
      all([arisaka('arisaka_3006_close_02'), arisaka('arisaka_3006_close_01')], { ...BODY, gainDb: [-1, 0], ...BLAST }),
      all([enfield('m1917_3006_farther_01'), enfield('m1917_3006_farther_02')], { atMs: 4.5, gainDb: [-2, -1], pitch: [-1, 0], durationMs: 70, fadeOutMs: 28 }),
      all([scar('scar_h_range_02'), scar('scar_h_range_03')], { ...WEIGHT, gainDb: [-9, -7], holdMs: 26, decayMs: 45, durationMs: 360, fadeOutMs: 140 }),
      ...tails(arisaka, 'arisaka_3006_farther', [370, -4, 8, 110], [346, -7, 24, 110])],
  ] },
  // One round from a scoped bolt gun across open country.
  'hunting-rifle-shot': { designs: [
    [all([tikka('tikka_3006_close_01'), tikka('tikka_3006_close_02')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([tikka('tikka_3006_farther_01'), tikka('tikka_3006_farther_02')], { ...BODY, gainDb: [-4, -2], durationMs: 74, fadeOutMs: 30 }),
      ...open(tikka, 'tikka_3006_farther', 370, -4, 12, -10)],
    [all([savage('savage_300blk_close_01'), savage('savage_300blk_close_02')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([marlin('marlin336_3030_farther_01'), marlin('marlin336_3030_farther_02')], { ...BODY, gainDb: [-3, -1], pitch: [-2, -1], durationMs: 72, fadeOutMs: 30 }),
      all([savage('savage_300blk_farther_01'), savage('savage_300blk_farther_02')], { ...WEIGHT, gainDb: [-5, -3], durationMs: 90, fadeOutMs: 45 }),
      ...tails(savage, 'savage_300blk_close', [346, -3, 6, 220], [418, -9, 30, 140])],
    [all([far('rifle_medium_echo_01')], { durationMs: 260, fadeOutMs: 180, pitch: [-0.6, 0.6] }),
      all([tikka('tikka_3006_close_02'), arisaka('arisaka_3006_close_01'), tikka('tikka_3006_close_01')], { gainDb: [-1, 1], atMs: 4, ...BLAST }),
      [far('rifle_medium_echo_01', 406, { atMs: 6, fadeInMs: 8, gainDb: [-6, -4], decayMs: 350, durationMs: 1500, fadeOutMs: 900 })], [far('rifle_medium_echo_01', 202, { atMs: 6, fadeInMs: 8, gainDb: -20, durationMs: 1500, fadeOutMs: 900, pitch: [0.6, 1.2] })]],
  ] },
  // .30-30 out of a lever gun: a round bark, softer edged than a modern rifle.
  'lever-action-shot': { designs: [
    [all([marlin('marlin336_3030_close_02'), marlin('marlin336_3030_close_01')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([marlin('marlin336_3030_farther_01'), marlin('marlin336_3030_farther_02')], { ...BODY, gainDb: [-3, -1], durationMs: 72, fadeOutMs: 30 }),
      ...tails(marlin, 'marlin336_3030_close', [158, -5, 7, 900], [250, -9, 22, 900])],
    [all([winchester('win1894_close_01'), winchester('win1894_close_02')], { ...BLAST, pitch: [-0.5, 0.5] }),
      all([winchester('win1894_farther_02'), winchester('win1894_farther_01')], { ...BODY, gainDb: [-3, -1], durationMs: 100, fadeOutMs: 45 }),
      ...tails(winchester, 'win1894_close', [130, -3, 6, 900], [154, -3, 6, 900])],
    [all([winchester('win1894_farther_01'), winchester('win1894_farther_02')], { durationMs: 100, fadeOutMs: 50, pitch: [-0.5, 0.5] }),
      all([snub('sw642_38_close_01'), marlin('marlin336_3030_close_01')], { ...BODY, gainDb: [-4, -2], ...BLAST }),
      ...open(winchester, 'win1894_farther', 322, -4, 16, -12)],
  ] },
  // The lever thrown down and pulled home: the bolt runs back, the next round lifts, steel closes.
  'lever-action-cycle': { designs: [
    stroke(lever('winchester_1873_cycle_03', 40, { fadeOutMs: 120 }), 55, 349, 0),
    stroke(lever('quick_lever_cycle_02', 8, { fadeOutMs: 90 }), 83, 464, 1),
    stroke(lever('loose_lever_cycle_03', 55, { fadeOutMs: 90 }), 118, 439, 2),
    stroke(lever('winchester_1873_cycle_02', 85, { fadeOutMs: 120 }), 30, 364, 1),
    stroke(lever('quick_lever_cycle_01', 14, { fadeOutMs: 90 }), 87, 586, 0),
    stroke(lever('loose_lever_cycle_02', 75, { fadeOutMs: 90 }), 95, 549, 2),
  ] },
  // An axe head caught on a blade.
  'axe-clash': { designs: [
    clash(num(axes, 'axe_on_sword', [1, 5, 6]), num(axes, 'axe_haft_on_sword', [2, 1, 3]), num(knives, 'sword_on_knife', [4, 1])),
    clash(num(axes, 'axe_on_katana', [2, 5, 1]), num(maces, 'mace_on_axe', [2, 3]), num(knives, 'sword_on_knife', [5, 3])),
    clash(num(axes, 'axe_on_spear', [2, 5, 6]), num(axes, 'axe_haft_on_katana', [5, 6]), num(knives, 'sword_on_knife', [16, 9])),
    clash(num(axes, 'axe_on_sabre_hilt', [3, 4]), num(axes, 'axe_haft_on_sword', [3, 5]), num(knives, 'sword_on_knife', [2, 5])),
  ] },
  // Short blades: light, quick, high.
  'dagger-clash': { designs: [
    clash(num(daggers, 'dagger_on_sword', [1, 4, 5]), num(daggers, 'dagger_on_katana', [2, 3]), num(knives, 'sword_on_knife', [8, 18]), -4),
    clash(num(daggers, 'seax_on_dagger', [1, 5, 3]), num(daggers, 'dagger_on_axe', [6, 2]), num(knives, 'sword_on_knife', [1, 3]), -7),
    clash(num(daggers, 'dagger_on_axe', [1, 2]), num(axes, 'axe_haft_on_katana', [5, 6]), num(daggers, 'dagger_on_spear', [1, 2]), -6),
    clash(num(daggers, 'dagger_on_katana', [1, 3]), num(daggers, 'seax_on_dagger', [3, 4]), num(knives, 'sword_on_knife', [2, 13]), -5),
  ] },
  // Long shafts with steel at the end: wood and iron together.
  'spear-clash': { designs: [
    clash(num(spears, 'spear_on_spear', [1, 2, 5]), num(spears, 'spear_shaft_on_shaft', [6, 1]), num(knives, 'sword_on_knife', [9, 1]), -9),
    clash(num(spears, 'spear_shaft_on_shaft', [6, 3]), num(spears, 'spear_on_shaft', [5, 6]), num(spears, 'spear_on_spear', [7, 8]), -5),
    clash(num(spears, 'spear_shaft_on_sword', [3, 1, 2]), num(spears, 'spear_shaft_on_sabre', [4, 1]), num(knives, 'sword_on_knife', [2, 3]), -9),
    clash(num(spears, 'spear_on_sabre_hilt', [5, 4]), num(spears, 'spear_on_shaft', [5, 6]), num(knives, 'sword_on_knife', [16, 9]), -9),
  ] },
  // A mace head knocking a sword aside.
  'mace-on-sword': { designs: [
    clash(num(maces, 'mace_on_sword', [1, 5, 6]), num(maces, 'mace_on_axe', [2, 4]), num(knives, 'sword_on_knife', [4, 5]), -7),
    clash(num(maces, 'mace_on_sabre', [2, 5, 6]), num(axes, 'axe_haft_on_sword', [3, 5]), num(knives, 'sword_on_knife', [16, 9]), -7),
    clash(num(maces, 'mace_on_katana', [6, 2, 4]), num(maces, 'mace_on_seax', [3, 5]), num(knives, 'sword_on_knife', [5, 2]), -7),
    clash(num(maces, 'mace_on_seax', [5, 3]), num(axes, 'axe_haft_on_katana', [5, 6]), num(knives, 'sword_on_knife', [1, 3]), -7),
  ] },
  // Edge to edge with a katana: bright and hard.
  'katana-clash': { designs: [
    clash(num(katanas, 'sword_on_katana', [8, 5, 1]), num(axes, 'axe_haft_on_katana', [5, 6]), num(knives, 'sword_on_knife', [4, 2]), -6),
    clash(num(daggers, 'dagger_on_katana', [1, 4]), num(spears, 'spear_shaft_on_katana', [2, 1]), num(knives, 'sword_on_knife', [16, 18]), -6),
    clash(num(katanas, 'sword_on_katana', [4, 3]), num(maces, 'mace_on_katana', [2, 6]), num(knives, 'sword_on_knife', [5, 1]), -6),
  ] },
  // The guard or pommel driven against the other weapon: a blunt knock with steel in it.
  'hilt-strike': { designs: [
    clash(num(hilts, 'axe_haft_on_sabre_hilt', [5, 2]), num(axes, 'axe_on_sabre_hilt', [3, 4]), num(knives, 'sword_on_knife', [4, 16]), -6),
    clash(num(axes, 'axe_on_sabre_hilt', [3, 4]), num(maces, 'mace_on_axe', [4, 5]), num(hilts, 'sabre_hilt_on_katana', [1, 2], 0, { durationMs: 300 }), -4),
    clash(num(spears, 'spear_on_sabre_hilt', [4, 5]), num(spears, 'spear_shaft_on_sabre', [1, 4]), num(knives, 'sword_on_knife', [9, 1]), -9),
  ] },
  // Blades locked and pushed along each other until one slips free.
  'blade-lock-scrape': { designs: [
    [[scrape('sword_scrape_long_02', 350, { fadeInMs: 40, durationMs: 1500, fadeOutMs: 700, pitch: [-1, 0.5] }), scrape('sword_scrape_long_01', 420, { fadeInMs: 40, durationMs: 1400, fadeOutMs: 700, pitch: [-1, 0.5] })],
      num(katanas, 'sword_on_katana', [5, 8], 0, { gainDb: [-3, -1], durationMs: 420, fadeOutMs: 160 }),
      [scrape('sword_scrape_ring_01', 130, { atMs: 380, gainDb: [-6, -4], fadeInMs: 20, durationMs: 1100, fadeOutMs: 600 }), scrape('sword_scrape_ring_03', 60, { atMs: 420, gainDb: [-6, -4], fadeInMs: 20, durationMs: 1100, fadeOutMs: 600 })]],
    [[scrape('sword_scrape_ring_02', 50, { atMs: 30, fadeInMs: 20, durationMs: 1300, fadeOutMs: 700, pitch: [-1, 1] }), scrape('sword_scrape_ring_04', 50, { atMs: 30, fadeInMs: 20, durationMs: 1300, fadeOutMs: 700, pitch: [-1, 1] })],
      num(maces, 'mace_on_sabre', [2, 6], 0, { gainDb: [-6, -4], durationMs: 420, fadeOutMs: 160 }),
      [scrape('sword_scrape_long_04', 20, { atMs: 40, gainDb: [-7, -5], fadeInMs: 40, durationMs: 900, fadeOutMs: 450 })]],
    [[scrape('sword_scrape_long_03', 90, { fadeInMs: 20, durationMs: 1500, fadeOutMs: 700, pitch: [-1, 1] }), scrape('sword_scrape_long_05', 60, { fadeInMs: 20, durationMs: 1500, fadeOutMs: 800, pitch: [-1, 1] })],
      num(axes, 'axe_on_katana', [2, 6], 0, { gainDb: [-5, -3], durationMs: 420, fadeOutMs: 160 }),
      [live('transitions-metal', 'knife_on_steel_02', 118, { atMs: 60, gainDb: [-7, -5], durationMs: 500, fadeOutMs: 250 }), live('transitions-metal', 'knife_on_steel_03', 12, { atMs: 60, gainDb: [-7, -5], durationMs: 550, fadeOutMs: 250 })]],
  ] },
  // Thumb on the guard, a fast pull through the wooden mouth of the scabbard, the edge ringing free.
  'katana-draw': { designs: [
    [[katana('sword_unsheathed_long_01', 700, { atMs: 55, fadeInMs: 40, durationMs: 860, fadeOutMs: 200, pitch: [-0.5, 1] })], [katana('sword_unsheathed_long_01', 20, { gainDb: [-6, -4], durationMs: 110, fadeOutMs: 60 }), katana('katana_guard_click_01', 65, { gainDb: [-6, -4], durationMs: 150, fadeOutMs: 80 })], [scrape('sword_scrape_long_04', 10, { atMs: 60, gainDb: [-9, -7], fadeInMs: 60, durationMs: 1050, fadeOutMs: 600, highpassHz: 1500 })]],
    [[dagger('dagger_draw_slow_01', 160, { atMs: 60, fadeInMs: 40, durationMs: 560, fadeOutMs: 220, pitch: [-2, -1] }), dagger('dagger_draw_slow_02', 60, { atMs: 60, fadeInMs: 40, durationMs: 780, fadeOutMs: 260, pitch: [-2, -1] })], [katana('katana_guard_click_01', 65, { gainDb: [-3, -1], durationMs: 150, fadeOutMs: 80 }), katana('katana_loosened_01', 145, { gainDb: [-5, -3], durationMs: 200, fadeOutMs: 100 })], [scrape('sword_scrape_ring_02', 60, { atMs: 200, gainDb: [-8, -6], fadeInMs: 120, durationMs: 1000, fadeOutMs: 600, highpassHz: 900 }), scrape('sword_scrape_ring_04', 60, { atMs: 200, gainDb: [-8, -6], fadeInMs: 120, durationMs: 1000, fadeOutMs: 600, highpassHz: 900 })]],
    [[scrape('sword_scrape_long_04', 10, { atMs: 50, fadeInMs: 60, durationMs: 1100, fadeOutMs: 650, gainDb: -3, pitch: [-1, 1] })], [katana('katana_guard_click_01', 65, { gainDb: [-2, 0], durationMs: 160, fadeOutMs: 80 })], [katana('sword_unsheathed_long_01', 900, { atMs: 60, fadeInMs: 40, gainDb: [-2, 0], durationMs: 460, fadeOutMs: 180, pitch: [1, 2] })]],
  ] },
  // The blade runs down the wooden scabbard and the guard clicks home.
  'katana-sheath': { designs: [
    [[katana('katana_into_sheath_fast_03', 170, { durationMs: 560, fadeOutMs: 160 }), katana('katana_into_sheath_fast_07', 60, { durationMs: 560, fadeOutMs: 160 })], [katana('lacquer_sheath_01', 0, { gainDb: [-9, -7], durationMs: 380, fadeOutMs: 120 })]],
    [[katana('lacquer_sheath_01', 0, { fadeOutMs: 80, pitch: [-1, 1] })], [katana('katana_into_sheath_fast_01', 60, { gainDb: [-6, -4], durationMs: 430, fadeOutMs: 120 }), katana('katana_into_sheath_fast_02', 60, { gainDb: [-6, -4], durationMs: 430, fadeOutMs: 120 })]],
    [[katana('katana_into_sheath_fast_06', 130, { durationMs: 620, fadeOutMs: 180, pitch: [1, 2] }), katana('katana_into_sheath_fast_05', 130, { durationMs: 620, fadeOutMs: 180, pitch: [1, 2] })], num(dagger, 'dagger_draw_slow', [1, 3], 120, { atMs: 5, gainDb: [-10, -8], fadeInMs: 30, durationMs: 330, fadeOutMs: 140 })],
  ] },
  // A thin edge cutting air: a quick hiss, no weight.
  'katana-swing': { designs: [
    [cue(100, 'arms-katana', [['katana_swing_08', 145], ['katana_swing_06', 155]], { highpassHz: 420, fadeInMs: 40, durationMs: 280, fadeOutMs: 170, pitch: [0, 2] }), cue(100, 'arms-dagger-draw', [['dagger_swing_03', 145], ['dagger_swing_05', 145]], { gainDb: [-7, -5], highpassHz: 700, fadeInMs: 40, durationMs: 240, fadeOutMs: 140 })],
    [cue(45, 'melee-whoosh', [['fast_whoosh_03', 50], ['fast_whoosh_05', 55]], { highpassHz: 500, durationMs: 200, fadeOutMs: 110, pitch: [1, 3] }), cue(45, 'melee-whoosh', [['fast_whoosh_06', 52], ['fast_whoosh_09', 45]], { gainDb: [-5, -3], highpassHz: 700, durationMs: 200, fadeOutMs: 120 })],
    [cue(125, 'melee-whoosh', [['heavy_whoosh_02', 104], ['heavy_whoosh_01', 143]], { highpassHz: 480, durationMs: 400, fadeOutMs: 220, pitch: [1, 3] }), cue(125, 'arms-dagger-draw', [['dagger_swing_06', 110], ['dagger_swing_05', 145], ['dagger_swing_03', 140]], { gainDb: [-3, -1], highpassHz: 450, fadeInMs: 30, durationMs: 250, fadeOutMs: 150 })],
  ] },
  // A short blade pulled out of its sheath, the steel singing for a moment as it clears.
  'dagger-draw': { designs: [
    [num(dagger, 'dagger_draw_fast', [1, 3, 2], 40, { durationMs: 560, fadeOutMs: 260, pitch: [-0.8, 0.8] }), [dagger('knife_unsheathed_02', 105, { gainDb: [-8, -6], durationMs: 300, fadeOutMs: 120 })]],
    [[dagger('knife_unsheathed_04', 40, { durationMs: 420, fadeOutMs: 180, pitch: [-0.8, 0.8] }), dagger('knife_unsheathed_02', 100, { durationMs: 370, fadeOutMs: 160, pitch: [-0.8, 0.8] })], num(dagger, 'dagger_draw_fast', [2, 3], 60, { gainDb: [-7, -5], durationMs: 460, fadeOutMs: 220 })],
    [num(dagger, 'dagger_draw_slow', [1, 3], 120, { fadeInMs: 30, durationMs: 700, fadeOutMs: 260, pitch: [-0.8, 0.8] }), [dagger('seax_unsheathed_01', 100, { gainDb: [-9, -7], durationMs: 200, fadeOutMs: 90, highpassHz: 150 }), dagger('seax_unsheathed_03', 90, { gainDb: [-9, -7], durationMs: 240, fadeOutMs: 90, highpassHz: 150 })]],
  ] },
  // Pushed back in, and the short stop of the guard on leather.
  'dagger-sheath': { designs: [
    [num(dagger, 'dagger_into_sheath', [1, 2], 140, { fadeInMs: 6, durationMs: 380, fadeOutMs: 160, pitch: [-0.8, 0.8] }), num(dagger, 'knife_into_sheath', [2, 3], 90, { gainDb: [-9, -7], durationMs: 260, fadeOutMs: 140 })],
    [num(dagger, 'knife_into_sheath', [1, 4], 100, { fadeInMs: 6, durationMs: 460, fadeOutMs: 200, pitch: [-0.8, 0.8] }), num(dagger, 'dagger_into_sheath', [7, 8], 240, { gainDb: [-6, -4], durationMs: 340, fadeOutMs: 160 })],
    [num(dagger, 'seax_into_sheath', [1, 2], 60, { fadeInMs: 6, highpassHz: 220, durationMs: 340, fadeOutMs: 130, pitch: [-0.8, 0.8] }), num(dagger, 'dagger_into_sheath', [6, 9], 170, { gainDb: [-3, -1], highpassHz: 220, durationMs: 360, fadeOutMs: 160 })],
  ] },
  // A broad head on a long haft hauled through the air.
  'axe-swing': { designs: [
    [cue(110, 'arms-pole-swings', [['axe_swing_02', 195], ['axe_swing_04', 210]], { highpassHz: 220, fadeInMs: 50, durationMs: 330, fadeOutMs: 200, pitch: [-1, 1] }), cue(110, 'melee-whoosh', [['heavy_whoosh_01', 143], ['heavy_whoosh_06', 136]], { gainDb: [-5, -3], highpassHz: 350, durationMs: 330, fadeOutMs: 200 })],
    [cue(110, 'melee-whoosh', [['heavy_whoosh_03', 178], ['heavy_whoosh_07', 191]], { highpassHz: 220, fadeInMs: 60, durationMs: 520, fadeOutMs: 280, pitch: [-1, 0.5] }), cue(95, 'arms-pole-swings', [['axe_swing_05', 249], ['axe_swing_06', 212]], { atMs: 15, gainDb: [-5, -3], highpassHz: 240, fadeInMs: 50, durationMs: 330, fadeOutMs: 220 })],
    [cue(80, 'arms-pole-swings', [['axe_swing_06', 212], ['axe_swing_05', 249]], { highpassHz: 300, fadeInMs: 40, durationMs: 260, fadeOutMs: 170, pitch: [1.5, 3] }), cue(80, 'melee-whoosh', [['heavy_whoosh_06', 136], ['heavy_whoosh_01', 143]], { gainDb: [-5, -3], highpassHz: 600, durationMs: 300, fadeOutMs: 180 })],
  ] },
  // A long thin shaft whipped round: lighter and higher than the axe.
  'spear-swing': { designs: [
    [cue(90, 'melee-whoosh', [['staff_whoosh_low_01', 98], ['staff_whoosh_low_02', 89]], { highpassHz: 320, durationMs: 270, fadeOutMs: 150, pitch: [0, 2] }), cue(90, 'arms-pole-swings', [['spear_swing_04', 207], ['spear_swing_02', 170]], { gainDb: [-6, -4], highpassHz: 450, lowpassHz: 11000, fadeInMs: 50, durationMs: 210, fadeOutMs: 130 })],
    [cue(100, 'arms-pole-swings', [['spear_swing_04', 207], ['spear_swing_03', 193]], { highpassHz: 350, lowpassHz: 11000, fadeInMs: 70, durationMs: 230, fadeOutMs: 150, pitch: [0, 1.5] }), cue(100, 'melee-whoosh', [['fast_whoosh_07', 67], ['fast_whoosh_02', 43]], { gainDb: [-6, -4], highpassHz: 500, durationMs: 220, fadeOutMs: 120 })],
    [cue(70, 'melee-whoosh', [['net_pole_whoosh_01', 67], ['net_pole_swish_01', 67]], { highpassHz: 400, durationMs: 220, fadeOutMs: 130, pitch: [-4, -2] }), cue(70, 'melee-whoosh', [['bamboo_staff_whoosh_02', 101], ['bamboo_staff_whoosh_01', 87]], { gainDb: [-3, -1], highpassHz: 320, durationMs: 240, fadeOutMs: 140 })],
  ] },
  // String off the fingers, limbs slapping home, the arrow already gone.
  'longbow-shot': { designs: [
    [cue(3, 'arms-bows', [['longbow_loose_04', 35], ['longbow_loose_06', 32], ['longbow_loose_01', 33]], { durationMs: 330, fadeOutMs: 140, pitch: [-0.8, 0.8] }), cue(3, 'arms-bows', [['recurve_loose_07', 41], ['recurve_loose_04', 37]], { gainDb: [-9, -7], pitch: [-2, -1], durationMs: 240, fadeOutMs: 100 }), cue(3, 'arms-arrow-flight', [['heavy_arrow_leaves_05', 60], ['heavy_arrow_leaves_06', 80]], { atMs: 4, gainDb: [-9, -7], highpassHz: 350, fadeInMs: 12, durationMs: 380, fadeOutMs: 200 })],
    [cue(3, 'bow-and-arrow', [['longbow_release_02', 15], ['longbow_release_03', 14]], { durationMs: 220, fadeOutMs: 90, pitch: [-1, 0.6] }), cue(3, 'arms-bows', [['longbow_loose_02', 33], ['longbow_loose_03', 35]], { gainDb: [-4, -2], durationMs: 300, fadeOutMs: 120 }), cue(3, 'arms-arrow-flight', [['arrow_whoosh_01', 46], ['arrow_whoosh_04', 31]], { atMs: 6, gainDb: [-9, -7], highpassHz: 350, durationMs: 280, fadeOutMs: 150 })],
    [cue(3, 'arms-bows', [['recurve_loose_01', 32], ['recurve_loose_06', 35], ['recurve_loose_08', 46]], { highpassHz: 170, pitch: [-2, -1], durationMs: 260, fadeOutMs: 110 }), cue(3, 'bow-and-arrow', [['light_bow_release_02', 6], ['light_bow_release_01', 10]], { highpassHz: 170, gainDb: [-5, -3], pitch: [-1, 1], durationMs: 460, fadeOutMs: 240 })],
  ] },
  // The nock pushed onto the string: a small wooden click against the bow.
  'arrow-nock': { designs: [
    [cue(3, 'arms-bows', [['longbow_set_arrow_04', 14], ['longbow_set_arrow_09', 11], ['longbow_set_arrow_02', 13]], { durationMs: 170, fadeOutMs: 80, pitch: [-0.8, 0.8] }), cue(3, 'arms-crossbow', [['string_onto_nut_04', 21], ['string_onto_nut_01', 10]], { atMs: 1.5, gainDb: [-2, 0], durationMs: 100, fadeOutMs: 40 })],
    [cue(3, 'arms-bows', [['longbow_nock_01', 12], ['longbow_nock_06', 12]], { holdMs: 10, decayMs: 50, durationMs: 260, fadeOutMs: 120, pitch: [-0.8, 0.8] }), cue(3, 'arms-bows', [['longbow_set_arrow_10', 6], ['recurve_nock_04', 13]], { gainDb: [-7, -5], durationMs: 210, fadeOutMs: 100 })],
    [cue(3, 'arms-bows', [['recurve_nock_01', 11], ['recurve_nock_07', 8]], { durationMs: 200, fadeOutMs: 80, pitch: [-0.8, 0.8] }), cue(3, 'arms-bows', [['longbow_set_arrow_05', 13], ['longbow_set_arrow_03', 15]], { gainDb: [-5, -3], durationMs: 200, fadeOutMs: 80 })],
  ] },
  // An arrow going past the ear: feathers hissing, gone in a fifth of a second.
  'arrow-pass-by': { designs: [
    [cue(110, 'arms-arrow-flight', [['heavy_arrow_passby_01', 141], ['heavy_arrow_passby_04', 156], ['heavy_arrow_passby_02', 144]], { highpassHz: 300, durationMs: 250, fadeInMs: 15, fadeOutMs: 110, pitch: [-1, 1] }), cue(110, 'arms-arrow-flight', [['arrow_passby_05', 146]], { gainDb: [-9, -7], highpassHz: 500, durationMs: 230, fadeOutMs: 110 })],
    [cue(50, 'arms-arrow-flight', [['arrow_whoosh_01', 88], ['arrow_whoosh_04', 83], ['arrow_whoosh_03', 61]], { highpassHz: 450, durationMs: 220, fadeInMs: 8, fadeOutMs: 120, pitch: [0, 2] }), cue(50, 'arms-arrow-flight', [['arrow_passby_06', 118], ['arrow_passby_04', 130]], { gainDb: [-4, -2], highpassHz: 1000, durationMs: 170, fadeOutMs: 90 })],
    [cue(80, 'arms-arrow-flight', [['heavy_arrow_leaves_05', 116], ['heavy_arrow_leaves_06', 138], ['heavy_arrow_leaves_04', 113]], { highpassHz: 280, durationMs: 420, fadeInMs: 15, fadeOutMs: 230, pitch: [-1, 1] }), cue(80, 'arms-arrow-flight', [['bolt_passby_03', 112], ['bolt_passby_02', 112]], { gainDb: [-7, -5], highpassHz: 450, durationMs: 200, fadeOutMs: 100 })],
  ] },
  // A broadhead going in: a dull wet punch with the shaft shivering behind it.
  'arrow-hit-flesh': { designs: [
    [cue(3, 'guns2-flesh-hits', [['arrow_into_melon_01', 11], ['arrow_into_melon_02', 9]], { durationMs: 300, fadeOutMs: 130, pitch: [-1, 0.5] }), cue(3, 'guns2-flesh-hits', [['gore_hit_03', 12], ['gore_hit_02', 11]], { atMs: 1, gainDb: [-8, -6], highpassHz: 300, durationMs: 220, fadeOutMs: 120 })],
    [cue(3, 'guns2-flesh-hits', [['arrow_into_melon_05', 10], ['arrow_into_melon_03', 12]], { durationMs: 320, fadeOutMs: 140, pitch: [-1, 0.5] }), cue(3, 'bow-and-arrow', [['arrow_hit_target_08', 14], ['arrow_hit_target_04', 14]], { gainDb: [-4, -2], durationMs: 160, fadeOutMs: 70 })],
    [cue(3, 'bow-and-arrow', [['arrow_hit_target_09', 4], ['arrow_hit_target_07', 15]], { durationMs: 260, fadeOutMs: 110, pitch: [-1.5, 0] }), cue(3, 'guns2-flesh-hits', [['gore_hit_04', 9], ['gore_hit_01', 3]], { atMs: 1, gainDb: [-5, -3], highpassHz: 200, durationMs: 240, fadeOutMs: 130 })],
  ] },
  // The point biting into a wooden shield with iron on it, the shaft left humming.
  'arrow-hit-shield': { designs: [
    [cue(3, 'bow-and-arrow', [['arrow_hit_wooden_shed_01', 22]], { durationMs: 170, fadeOutMs: 70, pitch: [-0.8, 0.8] }), cue(3, 'melee-shield', [['sword_hits_shield_hard_01', 7], ['sword_hits_shield_hard_07', 7], ['sword_hits_shield_hard_05', 6]], { gainDb: [-9, -7], pitch: [-3, -1], durationMs: 360, fadeOutMs: 200 }), cue(3, 'melee-stick', [['stick_hits_tree_01', 7], ['stick_hits_tree_02', 7]], { gainDb: [-6, -4], durationMs: 240, fadeOutMs: 120 })],
    [cue(3, 'melee-stick', [['wooden_sticks_hit_02', 7], ['wooden_sticks_hit_03', 6], ['wooden_sticks_hit_04', 7]], { pitch: [-4, -2], durationMs: 180, fadeOutMs: 80 }), cue(3, 'bow-and-arrow', [['arrow_hit_target_09', 4], ['arrow_hit_target_06', 15]], { gainDb: [-3, -1], durationMs: 260, fadeOutMs: 110 }), cue(3, 'arms-spear-hits', [['spear_on_sabre_hilt_04', 2], ['spear_on_sabre_hilt_05', 2]], { gainDb: [-11, -9], durationMs: 240, fadeOutMs: 120 })],
    [cue(3, 'arms-spear-hits', [['spear_on_shaft_05', 2], ['spear_on_shaft_06', 2]], { pitch: [-2, 0], durationMs: 280, fadeOutMs: 130 }), cue(3, 'melee-stick', [['stick_hits_tree_03', 6], ['stick_hits_tree_04', 6]], { gainDb: [-4, -2], durationMs: 190, fadeOutMs: 90 })],
  ] },
  // Steel head on rock, then the shaft skittering away.
  'arrow-hit-stone': { designs: [
    [cue(3, 'stone-strikes', [['washer_ricochet_off_rock_04', 8], ['washer_ricochet_off_rock_01', 10]], { durationMs: 240, fadeOutMs: 100, pitch: [-1, 1] }), cue(3, 'ruin-brick', [['stone_block_knock_02', 9], ['stone_block_knock_08', 9]], { gainDb: [-4, -2], durationMs: 120, fadeOutMs: 50 }), cue(3, 'melee-stick', [['wooden_sticks_hit_05', 7], ['wooden_sticks_hit_06', 7]], { atMs: 1, gainDb: [-8, -6], pitch: [1, 3], durationMs: 60, fadeOutMs: 35 })],
    [cue(3, 'ruin-brick', [['stone_block_knock_03', 9], ['stone_block_knock_05', 9]], { durationMs: 160, fadeOutMs: 70, pitch: [0, 2] }), cue(3, 'stone-strikes', [['washer_ricochet_off_rock_02', 8], ['washer_ricochet_off_rock_03', 11]], { gainDb: [-3, -1], durationMs: 300, fadeOutMs: 140 }), cue(3, 'melee-stick', [['stick_hits_stick_01', 6]], { atMs: 1, gainDb: [-8, -6], pitch: [2, 4], durationMs: 60, fadeOutMs: 35 })],
    [cue(3, 'arms-brick', [['brick_tap_04', 1], ['brick_tap_06', 1]], { durationMs: 140, fadeOutMs: 60, pitch: [1, 3] }), cue(3, 'guns2-bullet-flyby', [['ricochet_22_off_rock_01', 24]], { gainDb: [-9, -7], highpassHz: 500, durationMs: 260, fadeOutMs: 140 }), cue(3, 'melee-stick', [['wooden_sticks_hit_06', 7], ['wooden_sticks_hit_01', 7]], { atMs: 1, gainDb: [-6, -4], pitch: [1, 3], durationMs: 60, fadeOutMs: 35 })],
  ] },
  // A quiver shifting on the back: leather creaks and the shafts knock together.
  'quiver-rustle': { designs: [
    [[quiver('quiver_leather_08', 10, { durationMs: 350, fadeOutMs: 100, pitch: [-1, 1] }), quiver('quiver_leather_07', 5, { durationMs: 345, fadeOutMs: 100, pitch: [-1, 1] })], [quiver('arrow_into_quiver_02', 25, { gainDb: [-7, -5], durationMs: 480, fadeOutMs: 140 }), quiver('arrow_into_quiver_07', 35, { gainDb: [-7, -5], durationMs: 620, fadeOutMs: 200 })]],
    [[quiver('arrow_out_of_quiver_06', 15, { durationMs: 570, fadeOutMs: 160, pitch: [-1, 1] }), quiver('arrow_out_of_quiver_01', 15, { durationMs: 560, fadeOutMs: 160, pitch: [-1, 1] })], [quiver('quiver_leather_11', 12, { gainDb: [-6, -4], durationMs: 430, fadeOutMs: 120 }), quiver('quiver_leather_13', 15, { gainDb: [-6, -4], durationMs: 470, fadeOutMs: 120 })]],
    [[quiver('quiver_leather_05', 85, { durationMs: 360, fadeOutMs: 100, pitch: [-1, 1] }), quiver('quiver_leather_12', 10, { durationMs: 540, fadeOutMs: 140, pitch: [-1, 1] })], [quiver('arrow_into_quiver_05', 24, { gainDb: [-5, -3], durationMs: 560, fadeOutMs: 180 }), quiver('arrow_into_quiver_06', 25, { gainDb: [-5, -3], durationMs: 560, fadeOutMs: 180 })]],
  ] },
  // The string hauled back until the nut catches it.
  'crossbow-load': { designs: [
    [cue(420, 'arms-crossbow', [['mini_crossbow_string_drawn_01', 602]], { durationMs: 560, fadeInMs: 25, fadeOutMs: 80, pitch: [-1.5, 0] }), cue(420, 'arms-crossbow', [['string_onto_nut_04', 21], ['string_onto_nut_01', 10]], { gainDb: [-6, -4], durationMs: 160, fadeOutMs: 60 }), cue(420, 'gear-rope', [['rope_snap_tight_05', 10], ['rope_tug_01', 16]], { gainDb: [-9, -7], durationMs: 220, fadeOutMs: 120 })],
    [cue(260, 'arms-crossbow', [['mini_crossbow_string_drawn_02', 434], ['mini_crossbow_string_drawn_03', 314]], { gainDb: -5, durationMs: 380, fadeInMs: 25, fadeOutMs: 80, pitch: [-2, -0.5] }), cue(260, 'arms-crossbow', [['crossbow_lever_05', 159], ['crossbow_lever_10', 184]], { gainDb: [-1, 0], durationMs: 340, fadeOutMs: 80 })],
    [cue(200, 'arms-crossbow', [['mini_crossbow_string_drawn_04', 230]], { gainDb: -8, durationMs: 340, fadeInMs: 15, fadeOutMs: 90, pitch: [-2, 0] }), cue(200, 'arms-crossbow', [['string_onto_nut_04', 21], ['string_onto_nut_02', 11]], { durationMs: 150, fadeOutMs: 70 })],
  ] },
  // String back, a bolt laid in the groove, the lever closed.
  'crossbow-reload': { designs: [
    [cue(300, 'arms-crossbow', [['mini_crossbow_string_drawn_02', 434], ['mini_crossbow_string_drawn_03', 314]], { gainDb: -3, durationMs: 500, fadeInMs: 25, fadeOutMs: 220, pitch: [-2, 0] }), cue(590, 'arms-crossbow', [['bolt_into_groove_01', 167], ['bolt_into_groove_04', 174]], { gainDb: [-3, -1], fadeInMs: 30, durationMs: 340, fadeOutMs: 160 }), cue(850, 'arms-crossbow', [['crossbow_lever_05', 159], ['crossbow_lever_09', 124]], { gainDb: [-4, -2], fadeInMs: 20, durationMs: 250, fadeOutMs: 100 })],
    [cue(200, 'arms-crossbow', [['mini_crossbow_string_drawn_04', 230]], { gainDb: -8, durationMs: 440, fadeInMs: 15, fadeOutMs: 200, pitch: [-2, 0] }), cue(200, 'arms-crossbow', [['string_onto_nut_04', 21], ['string_onto_nut_02', 11]], { gainDb: -2, durationMs: 150, fadeOutMs: 70 }), cue(620, 'arms-crossbow', [['bolt_into_groove_06', 388], ['bolt_into_groove_02', 287]], { gainDb: -2, fadeInMs: 40, durationMs: 520, fadeOutMs: 180 }), cue(850, 'arms-crossbow', [['mini_crossbow_clack_03', 54], ['mini_crossbow_clack_02', 58]], { gainDb: [-8, -6], durationMs: 200, fadeOutMs: 90 })],
    [cue(8, 'arms-crossbow', [['mini_crossbow_clack_01', 50], ['mini_crossbow_clack_03', 53]], { gainDb: [-4, -2], durationMs: 230, fadeOutMs: 120 }), cue(600, 'arms-crossbow', [['mini_crossbow_string_drawn_01', 602]], { durationMs: 760, fadeInMs: 60, fadeOutMs: 160, pitch: [-1.5, 0] }), cue(870, 'arms-crossbow', [['bolt_into_groove_07', 154], ['bolt_into_groove_10', 212]], { gainDb: [-3, -1], fadeInMs: 30, durationMs: 340, fadeOutMs: 130 })],
  ] },
  // A folding or spring blade flying open and locking.
  'knife-flip-open': { designs: [
    [cue(12, 'arms-knife', [['switchblade_side_08', 125], ['switchblade_side_01', 129], ['switchblade_side_05', 129]], { durationMs: 130, fadeOutMs: 50, pitch: [-0.8, 0.8] }), cue(12, 'arms-knife', [['spring_blade_02', 15], ['spring_blade_05', 38]], { gainDb: [-5, -3], durationMs: 260, fadeOutMs: 120 })],
    [cue(110, 'arms-knife', [['butterfly_knife_open_01', 244], ['butterfly_knife_open_03', 284]], { durationMs: 240, fadeOutMs: 90, pitch: [-0.8, 0.8] }), cue(110, 'arms-knife', [['lock_blade_open_01', 57], ['pocket_knife_open_03', 68]], { gainDb: [-7, -5], durationMs: 180, fadeOutMs: 70 })],
    [cue(40, 'arms-knife', [['lock_blade_open_01', 57], ['pocket_knife_flip_01', 51]], { durationMs: 190, fadeOutMs: 80, pitch: [-0.8, 0.8] }), cue(40, 'arms-knife', [['pocket_knife_open_01', 62], ['folding_knife_flick_01', 107]], { gainDb: [-3, -1], durationMs: 140, fadeOutMs: 60 })],
    [cue(8, 'arms-knife', [['switchblade_front_02', 34], ['switchblade_front_01', 31]], { durationMs: 100, fadeOutMs: 35, pitch: [-0.8, 0.8] }), cue(8, 'arms-knife', [['spring_blade_01', 30], ['spring_blade_03', 18]], { gainDb: [-3, -1], durationMs: 280, fadeOutMs: 130 })],
  ] },
  // A telescopic steel baton flicked out: the sections run and lock one after another.
  'baton-extend': { designs: [
    [cue(60, 'arms-baton', [['expandable_baton_08', 117], ['expandable_baton_14', 127]], { durationMs: 330, fadeOutMs: 140, pitch: [-0.8, 0.8] }), cue(60, 'melee-whoosh', [['fast_whoosh_03', 55], ['fast_whoosh_05', 55]], { gainDb: [-13, -10], highpassHz: 500, durationMs: 220, fadeOutMs: 100 })],
    [cue(40, 'arms-baton', [['baton_flick_05', 69], ['baton_flick_04', 109]], { durationMs: 340, fadeOutMs: 150, pitch: [-0.8, 0.8] }), cue(40, 'arms-baton', [['expandable_baton_05', 3], ['expandable_baton_04', 3]], { gainDb: [-7, -5], durationMs: 260, fadeOutMs: 130 })],
    [cue(35, 'arms-baton', [['expandable_baton_15', 35], ['expandable_baton_17', 56], ['expandable_baton_10', 31]], { durationMs: 330, fadeOutMs: 140, pitch: [-0.8, 0.8] }), cue(35, 'arms-baton', [['baton_flick_09', 2]], { gainDb: [-6, -4], durationMs: 300, fadeOutMs: 150 })],
  ] },
  // A held stun gun: a hard, fast rattle of sparks.
  'taser': { designs: [
    [[file('taser')('taser_long_01', 9, { durationMs: 950, fadeOutMs: 25, pitch: [-0.8, 0.8] }), file('taser')('taser_long_01', 440, { durationMs: 960, fadeOutMs: 25, pitch: [-0.8, 0.8] })], cue(2, 'arms-taser', [['stun_gun_pop_01', 11]], { gainDb: [-4, -2], durationMs: 150, fadeOutMs: 60 })],
    [[file('taser')('stun_gun_zap_02', 4, { durationMs: 400, fadeOutMs: 25, pitch: [-0.8, 0.8] }), file('taser')('stun_gun_zap_03', 2, { durationMs: 430, fadeOutMs: 25, pitch: [-0.8, 0.8] })], cue(2, 'electric-spark', [['taser_spark_03', 6], ['taser_spark_04', 5]], { gainDb: [-3, -1] })],
    [[file('taser')('stun_gun_zap_01', 9, { durationMs: 745, fadeOutMs: 20, pitch: [-2, -0.8] })], cue(2, 'electric-spark', [['stun_gun_spark_01', 4], ['bug_zapper_spark_01', 8]], { gainDb: [-3, -1], pitch: [-2, 0] })],
  ] },
  // One hard jab: two or three fat arcs and the snap of the air.
  'cattle-prod-zap': { designs: [
    [cue(2, 'arms-taser', [['high_voltage_arc_01', 1]], { durationMs: 420, fadeOutMs: 200, pitch: [-1.5, 0] }), cue(2, 'electric-spark', [['bug_zapper_spark_01', 8]], { gainDb: [-4, -2], pitch: [-3, -1] })],
    [cue(2, 'arms-taser', [['stun_gun_pop_01', 11]], { pitch: [-2.5, -1], durationMs: 165, fadeOutMs: 40 }), cue(2, 'arms-taser', [['high_voltage_arc_02', 2]], { gainDb: [-9, -7], durationMs: 380, fadeOutMs: 180, pitch: [-1, 1] })],
    [cue(2, 'arms-taser', [['high_voltage_arc_03', 1]], { durationMs: 420, fadeOutMs: 200, pitch: [0, 1.5] }), cue(2, 'electric-spark', [['taser_spark_05', 6], ['gas_igniter_spark_01', 9]], { gainDb: [-3, -1], pitch: [-3, -1] })],
  ] },
  // One detent of a scope turret.
  'scope-click': { designs: [
    [cue(16, 'arms-scope', [['scope_click_01', 29]], { fadeOutMs: 15, pitch: [-1, 1] }), cue(16, 'rifle-bolt-action', [['sauer_404_magazine_click_01', 22]], { gainDb: [-11, -9], highpassHz: 600, durationMs: 60, fadeOutMs: 25 })],
    [cue(42, 'arms-scope', [['scope_click_02', 56]], { fadeOutMs: 15, pitch: [-1, 1] }), cue(42, 'rifle-ar15', [['ar15_catch_click_01', 16]], { gainDb: [-9, -7], highpassHz: 600, durationMs: 70, fadeOutMs: 30 })],
    [cue(34, 'arms-scope', [['scope_click_03', 46]], { fadeOutMs: 15, pitch: [-1, 1] }), cue(34, 'rifle-ar15', [['ar15_catch_click_02', 31]], { gainDb: [-7, -5], highpassHz: 500, durationMs: 70, fadeOutMs: 30 })],
  ] },
  // A heavy bolt dragged back and let go.
  'gun-cock-heavy': { designs: [
    [cue(60, 'arms-cocking', [['heavy_machine_gun_cocked_01', 122]], { durationMs: 370, fadeOutMs: 120, pitch: [-1, 0.5] }), cue(420, 'arms-cocking', [['heavy_machine_gun_cocked_02', 79]], { durationMs: 200, fadeOutMs: 80, pitch: [-1, 0.5] }), cue(420, 'rifle-m1-garand', [['m1_garand_bolt_home_01', 71], ['m1_garand_bolt_home_02', 75]], { gainDb: [-6, -4], pitch: [-2, -1], durationMs: 170, fadeOutMs: 70 })],
    [cue(35, 'arms-cocking', [['ak_charging_handle_01', 74]], { durationMs: 640, fadeOutMs: 350, pitch: [-1.5, 0] }), cue(35, 'arms-cocking', [['heavy_machine_gun_cocked_02', 79]], { gainDb: [-6, -4], pitch: [-2, 0], durationMs: 180, fadeOutMs: 80 })],
    [cue(28, 'arms-cocking', [['heavy_machine_gun_cocked_03', 32]], { durationMs: 330, fadeOutMs: 120, pitch: [-1, 0.5] }), cue(400, 'arms-cocking', [['heavy_machine_gun_cocked_04', 57]], { durationMs: 340, fadeOutMs: 160, pitch: [-1, 0.5] }), cue(400, 'rifle-ak47', [['ak47_handle_release_01', 78]], { gainDb: [-6, -4], pitch: [-3, -1], durationMs: 240, fadeOutMs: 120 })],
  ] },
  // A rifle half a mile off: the crack worn soft, the land answering.
  'rifle-shot-distant': { designs: [
    [all([far('rifle_distant_reverb_01')], { durationMs: 180, fadeOutMs: 120, pitch: [-0.8, 0.8] }),
      tail(arisaka, 'arisaka_3006_farther', 418, -5, 16, 800, { durationMs: 545, fadeOutMs: 330 }), tail(arisaka, 'arisaka_3006_farther', 434, -7, 6, 800, { pitch: [0.6, 1.2], durationMs: 545, fadeOutMs: 330 }), land(-13)],
    [all([far('far_echo_shot_04', 55), far('far_echo_shot_06', 55), far('far_echo_shot_07', 55)], { durationMs: 180, fadeOutMs: 110, pitch: [-0.8, 0.8] }),
      all([tikka('tikka_3006_farther_01'), savage('savage_300blk_farther_01'), arisaka('arisaka_3006_farther_02')], { gainDb: [-7, -5], durationMs: 72, fadeOutMs: 32 }),
      tail(arisaka, 'arisaka_3006_farther', 434, -9, 16, 800), [far('far_echo_shot_04', 498, { atMs: 16, fadeInMs: 8, gainDb: [-9, -8], decayMs: 350, durationMs: 1500, fadeOutMs: 900 }), far('far_echo_shot_07', 498, { atMs: 16, fadeInMs: 8, gainDb: [-9, -8], decayMs: 350, durationMs: 1500, fadeOutMs: 900 })]],
    [all([field('outdoor_range_shot_03'), field('outdoor_range_shot_04'), field('outdoor_range_shot_06')], { durationMs: 74, fadeOutMs: 36, pitch: [-0.8, 0.8] }),
      [field('outdoor_range_shot_02', 194, { atMs: 30, fadeInMs: 8, gainDb: [-5, -4], decayMs: 800, durationMs: 780, fadeOutMs: 560 })], [field('outdoor_range_shot_02', 210, { atMs: 6, fadeInMs: 6, gainDb: [-6, -5], decayMs: 800, durationMs: 780, fadeOutMs: 560, pitch: [0.6, 1.2] })], tail(arisaka, 'arisaka_3006_farther', 434, -14, 40, 800)],
  ] },
  // A handgun somewhere across the field: a small flat pop and a long thin answer.
  'pistol-shot-distant': { designs: [
    [all([colt('m1911_45_farther_01'), colt('m1911_45_farther_02')], { gainDb: -3, highpassHz: 90, durationMs: 60, fadeOutMs: 40, pitch: [0, 1] }),
      tail(colt, 'm1911_45_farther', 418, -7, 6, 800, { durationMs: 545, fadeOutMs: 330 }), tail(colt, 'm1911_45_farther', 450, -9, 16, 800, { pitch: [0.6, 1.2], durationMs: 545, fadeOutMs: 330 }), land(-9)],
    [all([snub('sw642_38_farther_01'), snub('sw642_38_farther_02')], { gainDb: -3, highpassHz: 90, durationMs: 60, fadeOutMs: 40, pitch: [0, 1] }),
      all([glock('glock21_45_field_03', 12), glock('glock21_45_field_05', 12)], { atMs: 4, gainDb: [-6, -4], fadeInMs: 4, durationMs: 60, fadeOutMs: 40 }),
      tail(snub, 'sw642_38_farther', 370, -6, 12, 220, { durationMs: 545, fadeOutMs: 330 }), tail(snub, 'sw642_38_farther', 346, -9, 30, 220, { pitch: [0.6, 1.2], durationMs: 545, fadeOutMs: 330 })],
    [all([glock('glock21_45_field_01'), glock('glock21_45_field_04'), glock('glock21_45_field_02')], { gainDb: -3, highpassHz: 90, durationMs: 150, fadeOutMs: 90, pitch: [0, 1] }),
      [far('shot_very_distant_01', 90, { atMs: 8, fadeInMs: 8, gainDb: [-11, -9], decayMs: 230, durationMs: 1000, fadeOutMs: 800, pitch: [0, 1] }), far('shot_very_distant_01', 150, { atMs: 8, fadeInMs: 8, gainDb: [-11, -9], decayMs: 230, durationMs: 1000, fadeOutMs: 800, pitch: [-1, 0] })], tail(six, 'single_six_22_farther', 418, -13, 16, 350)],
  ] },
  // A 12 gauge beyond the trees: a broad thump rolling off the hills.
  'shotgun-shot-distant': { designs: [
    [all([far('shotgun_medium_01', 29)], { durationMs: 330, fadeOutMs: 220, pitch: [-0.8, 0.8] }),
      ...tails(model12, 'model12_12ga_farther', [94, -9, 30, 900], [106, -9, 16, 900])],
    [all([far('shot_very_distant_01')], { lowpassHz: 7000, durationMs: 1300, fadeOutMs: 800, pitch: [-1, 0.5] }),
      all([cd('cd_12ga_farther_02'), cd('cd_12ga_farther_01')], { gainDb: [-5, -4], durationMs: 70, fadeOutMs: 44 }),
      ...tails(cd, 'cd_12ga_farther', [106, -8, 6, 900], [286, -4, 30, 350])],
    [all([mossberg('mossberg_12ga_farther_03'), nova('nova_12ga_farther_01'), mossberg('mossberg_12ga_farther_02')], { gainDb: -2, durationMs: 90, fadeOutMs: 50, pitch: [-1, 0] }),
      tail(model12, 'model12_12ga_farther', 290, -6, 24, 500), tail(mossberg, 'mossberg_12ga_farther', 286, -8, 8, 300), land(-8)],
  ] },
  // A supersonic round going past: the whip-crack at the ear, its hiss, and the crack running off over the land.
  'bullet-pass-by-crack': { designs: [
    [all([tikka('tikka_3006_crack_01'), arisaka('arisaka_3006_crack_01'), tikka('tikka_3006_crack_02')], { pitch: [-1, 1] }), cue(3, 'guns2-bullet-flyby', [['flyby_snap_01', 12]], { gainDb: [-5, -3], durationMs: 170, fadeOutMs: 110 }), tail(arisaka, 'arisaka_3006_farther', 346, -17, 14, 350), tail(tikka, 'tikka_3006_farther', 370, -14, 6, 180)],
    [cue(3, 'guns2-bullet-flyby', [['flyby_snap_01', 12]], { durationMs: 170, fadeOutMs: 90, pitch: [0, 2] }), all([marlin('marlin336_3030_crack_01'), marlin('marlin336_3030_crack_02')], { gainDb: [-2, 0], atMs: 1 }), cue(3, 'guns2-bullet-flyby', [['ricochet_whine_05', 5], ['ricochet_whine_03', 3]], { gainDb: [-13, -10], highpassHz: 900, durationMs: 110, fadeOutMs: 70 }), tail(savage, 'savage_300blk_farther', 370, -17, 8, 90)],
    [all([ar('ar15_crack_01'), ar('ar15_crack_02')], { pitch: [-1, 1] }), cue(8, 'guns2-bullet-flyby', [['flyby_zip_01', 118]], { gainDb: [-6, -4], highpassHz: 400, durationMs: 85, fadeOutMs: 45 }), cue(3, 'guns2-bullet-flyby', [['flyby_hum_01', 16]], { gainDb: [-11, -9], highpassHz: 600, durationMs: 170, fadeOutMs: 120 }), tail(ar, 'ar15_farther', 346, -15, 14, 350), land(-17, 545)],
  ] },
  // A round into a brick wall: a hard crack, then chips and grit coming down.
  'bullet-hit-brick': { designs: [
    [cue(3, 'arms-brick', [['clay_brick_06', 1], ['clay_brick_08', 1], ['clay_brick_14', 1]], { durationMs: 200, fadeOutMs: 90, pitch: [0, 1.5] }), cue(3, 'guns2-bullet-flyby', [['ricochet_22_off_rock_02', 1]], { gainDb: [-4, -2], highpassHz: 300, durationMs: 200, fadeOutMs: 130 }), cue(3, 'ruin-brick', [['brick_on_gravel_01', 9], ['paver_on_gravel_01', 9]], { atMs: 70, gainDb: [-17, -14], highpassHz: 500, fadeInMs: 20, durationMs: 420, fadeOutMs: 260 })],
    [cue(3, 'stone-strikes', [['stone_impact_rubble_01', 2]], { durationMs: 560, fadeOutMs: 340, pitch: [0, 2] }), cue(3, 'arms-brick', [['brick_tap_04', 1], ['brick_tap_06', 1], ['brick_tap_11', 1]], { gainDb: [-1, 1], durationMs: 120, fadeOutMs: 60 })],
    [cue(3, 'ruin-brick', [['brick_on_brick_05', 9], ['brick_on_brick_03', 9], ['brick_on_brick_08', 9]], { durationMs: 180, fadeOutMs: 80, pitch: [1, 3] }), cue(3, 'stone-strikes', [['stone_impact_debris_01', 25], ['stone_impact_debris_02', 21]], { gainDb: [-4, -2], durationMs: 620, fadeOutMs: 380 }), cue(3, 'arms-brick', [['clay_brick_12', 1], ['clay_brick_05', 1]], { gainDb: [-3, -1], durationMs: 130, fadeOutMs: 60 })],
  ] },
  // Into wet ground: a thick slap, and clods landing after it.
  'bullet-hit-mud': { designs: [
    [cue(3, 'steps2-mud', [['mud_cold_a_01', 10]], { durationMs: 170, fadeOutMs: 80, pitch: [0, 1.5] }), cue(3, 'arms-mud', [['mud_splat_01', 4]], { gainDb: [-3, -1], highpassHz: 200, durationMs: 46, fadeOutMs: 18 }), cue(3, 'dirt-strikes', [['stick_into_soft_dirt_08', 10], ['stick_into_soft_dirt_11', 10]], { gainDb: [-5, -3], durationMs: 100, fadeOutMs: 50 })],
    [cue(3, 'arms-mud', [['mud_splat_01', 4]], { durationMs: 50, fadeOutMs: 18, pitch: [-2, 0] }), cue(3, 'steps2-mud', [['mud_boot_11', 8], ['mud_boot_09', 8]], { gainDb: [-3, -1], durationMs: 300, fadeOutMs: 160 }), cue(3, 'dirt-strikes', [['stick_into_dirt_08', 10], ['stick_into_dirt_04', 10]], { gainDb: [-4, -2], durationMs: 110, fadeOutMs: 60 })],
    [cue(3, 'steps2-mud', [['mud_boot_04', 10], ['mud_kid_boot_02', 12], ['mud_boot_08', 10]], { durationMs: 145, fadeOutMs: 80, pitch: [-1, 1] }), cue(3, 'steps2-mud', [['mud_cold_b_01', 11], ['mud_cold_a_01', 10]], { gainDb: [-4, -2], durationMs: 150, fadeOutMs: 80 }), cue(3, 'dirt-strikes', [['stick_into_soft_dirt_04', 10], ['stick_into_soft_dirt_07', 10]], { gainDb: [-3, -1], durationMs: 100, fadeOutMs: 50 })],
  ] },
  // Through a car door: thin sheet steel punched in, the panel booming behind it.
  'bullet-hit-car': { designs: [
    [cue(3, 'vehicles-car-crash', [['car_door_hit_01', 15]], { highpassHz: 300, durationMs: 300, fadeOutMs: 160, pitch: [0, 2] }), cue(3, 'guns2-steel-plate', [['metal_target_ping_04', 7], ['metal_target_ping_05', 11]], { gainDb: [-6, -4], pitch: [-5, -3], holdMs: 15, decayMs: 45, durationMs: 220, fadeOutMs: 100 }), cue(3, 'ruin-metal-bend', [['steel_plate_pop_09', 8], ['steel_plate_pop_05', 7]], { gainDb: [-5, -3], durationMs: 180, fadeOutMs: 90 })],
    [cue(3, 'ruin-metal-bend', [['sheet_metal_bend_04', 2]], { durationMs: 260, holdMs: 40, decayMs: 80, fadeOutMs: 140, pitch: [0, 2] }), cue(3, 'guns2-steel-plate', [['steel_plate_3mm_hit_01', 1]], { gainDb: [-5, -3], holdMs: 20, decayMs: 70, durationMs: 330, fadeOutMs: 190 }), cue(3, 'stone-strikes', [['washer_ricochet_off_rock_04', 8]], { gainDb: [-2, 0], durationMs: 80, fadeOutMs: 40 })],
    [cue(3, 'ruin-metal-bend', [['steel_plate_pop_03', 10], ['steel_plate_pop_08', 8], ['steel_plate_pop_01', 7]], { durationMs: 260, fadeOutMs: 130, pitch: [0, 2] }), cue(3, 'metal-sheet', [['metal_sheet_hit_01', 9], ['metal_sheet_hit_02', 10]], { gainDb: [-3, -1], holdMs: 40, decayMs: 90, durationMs: 380, fadeOutMs: 200 }), cue(3, 'guns2-steel-plate', [['metal_target_ping_02', 12], ['metal_target_ping_01', 11]], { gainDb: [-4, -2], pitch: [-4, -2], holdMs: 14, decayMs: 45, durationMs: 220, fadeOutMs: 100 }), cue(3, 'vehicles-car-crash', [['car_door_hit_01', 15]], { gainDb: [-9, -7], pitch: [2, 3], durationMs: 220, fadeOutMs: 120 })],
  ] },
  // Swallowed by sand: a dead smack and a puff of grain.
  'bullet-hit-sandbag': { designs: [
    [all([sack('rice_sack_drop_04'), sack('rice_sack_drop_01'), sack('rice_sack_drop_05')], { durationMs: 300, fadeOutMs: 170, pitch: [0, 2] }), all([sack('flour_bag_drop_01'), sack('flour_bag_drop_04')], { gainDb: [-4, -2], durationMs: 180, fadeOutMs: 90 })],
    [cue(2, 'arms-sandbag', [['sandbag_drop_01', 5]], { durationMs: 420, holdMs: 14, decayMs: 50, fadeOutMs: 200, pitch: [0, 2] }), cue(2, 'dirt-strikes', [['stick_into_dirt_08', 10], ['stick_into_dirt_09', 9]], { gainDb: [-2, 0], durationMs: 110, fadeOutMs: 60 })],
    [cue(2, 'arms-sandbag', [['flour_bag_drop_04', 1], ['flour_bag_drop_01', 1]], { durationMs: 200, fadeOutMs: 110, pitch: [2, 4] }), cue(2, 'dirt-strikes', [['stick_into_soft_dirt_04', 10], ['stick_into_soft_dirt_12', 10]], { gainDb: [-2, 0], durationMs: 100, fadeOutMs: 50 }), cue(2, 'steps2-sand', [['dry_sand_a_01', 3], ['sand_boot_02', 6]], { gainDb: [-8, -6], highpassHz: 500, durationMs: 340, fadeOutMs: 240 })],
  ] },
  // The main gun: a slab of pressure, then the whole range rolling.
  'tank-shot': { designs: [
    [all([file('tank-gun')('tank_range_shot_02', 9), file('tank-gun')('tank_range_shot_03', 7)], { holdMs: 45, decayMs: 260, durationMs: 1900, fadeOutMs: 900, pitch: [-1, 1] }), all([nova('nova_12ga_close_01'), cd('cd_12ga_close_02')], { gainDb: [-3, -1], pitch: [-3, -2], ...BLAST }), all([file('artillery')('artillery_gun_02'), file('artillery')('artillery_gun_01')], { atMs: 3, gainDb: [-7, -5], holdMs: 60, decayMs: 420, durationMs: 1600, fadeOutMs: 700 })],
    [all([file('tank-gun')('tank_shot_heavy_01'), file('tank-gun')('tank_shot_heavy_03')], { holdMs: 40, decayMs: 240, durationMs: 2100, fadeOutMs: 1000, pitch: [-1, 1] }), all([model12('model12_12ga_close_01'), mossberg('mossberg_12ga_close_02')], { gainDb: [-3, -1], pitch: [-3, -2], ...BLAST }), all([file('tank-gun')('tank_range_shot_04', 24), file('tank-gun')('tank_range_shot_07')], { atMs: 4, gainDb: [-9, -7], highpassHz: 300, holdMs: 30, decayMs: 300, durationMs: 1700, fadeOutMs: 800 })],
    [all([file('tank-gun')('tank_firing_01')], { holdMs: 60, decayMs: 170, durationMs: 690, fadeOutMs: 260, pitch: [-1, 1] }), all([cd('cd_12ga_close_01'), nova('nova_12ga_close_02')], { gainDb: [-2, 0], pitch: [-2, -1], ...BLAST }), all([file('tank-gun')('tank_shot_heavy_02', 4), file('tank-gun')('tank_range_shot_06', 33)], { atMs: 6, gainDb: [-9, -7], fadeInMs: 6, holdMs: 40, decayMs: 380, durationMs: 1900, fadeOutMs: 900 })],
  ] },
  // A log swung by many hands into a barred gate: one deep blow, the planks and iron jumping.
  'battering-ram': { designs: [
    [cue(3, 'melee-timber', [['log_impact_02', 2], ['log_impact_03', 2]], { durationMs: 420, fadeOutMs: 220, pitch: [-2, -1] }), cue(3, 'doors-pounding', [['door_pound_a_01', 10], ['door_pound_a_04', 10], ['door_pound_a_06', 10]], { gainDb: [-3, -1], pitch: [-2, -1], durationMs: 800, fadeOutMs: 420 }), cue(3, 'doors-wooden-gate', [['wooden_gate_latch_a_01', 9], ['garden_gate_latch_d_02', 16]], { atMs: 14, gainDb: [-6, -4], pitch: [-3, -1], durationMs: 520, fadeOutMs: 260 })],
    [cue(3, 'melee-timber', [['axe_into_hollow_boat_02', 9], ['axe_into_hollow_boat_01', 7]], { pitch: [-3, -2], durationMs: 420, fadeOutMs: 260 }), cue(3, 'doors-kicked', [['old_door_kicked_open_b_01', 15]], { gainDb: [-3, -1], pitch: [-3, -1], durationMs: 760, fadeOutMs: 420 }), cue(3, 'wood-strikes', [['axe_chop_wood_03', 11], ['axe_chop_wood_06', 13]], { gainDb: [1, 3], pitch: [-2, -1], durationMs: 200, fadeOutMs: 90 })],
    [cue(3, 'doors-pounding', [['door_pound_single_b_01', 10], ['door_pound_a_07', 11], ['door_pound_a_05', 11]], { pitch: [-3, -2], durationMs: 800, fadeOutMs: 420 }), cue(3, 'melee-timber', [['log_impact_01', 4], ['log_impact_03', 2]], { gainDb: [-2, 0], pitch: [-1, 0], durationMs: 500, fadeOutMs: 280 }), cue(3, 'doors-wood-splitting', [['plank_break_a_01', 4]], { gainDb: [-4, -2], pitch: [-3, -1], durationMs: 420, fadeOutMs: 260 })],
  ] },
  // The rope lets go, the arm sweeps up and slams into the crossbeam.
  'catapult': { designs: [
    [all([file('catapult')('catapult_launch_04'), file('catapult')('catapult_launch_10')], { gainDb: -2, holdMs: 50, decayMs: 70, durationMs: 420, fadeOutMs: 200, pitch: [-0.8, 0.8] }), cue(4, 'gear-rope', [['string_whip_03', 9], ['rope_snap_tight_04', 10]], { gainDb: [-3, -1], durationMs: 300, fadeOutMs: 160 }), cue(560, 'melee-whoosh', [['heavy_whoosh_09', 141], ['heavy_whoosh_08', 141]], { gainDb: [-9, -7], pitch: [-3, -1], fadeInMs: 80, durationMs: 620, fadeOutMs: 320 }), cue(711, 'melee-timber', [['log_impact_02', 2], ['log_impact_03', 2]], { gainDb: [0, 1], pitch: [-2, -1], durationMs: 420, fadeOutMs: 240 }), cue(711, 'arms-catapult', [['catapult_launch_04', 711], ['catapult_launch_10', 711]], { gainDb: [-3, -2], fadeInMs: 6, holdMs: 90, decayMs: 90, durationMs: 700, fadeOutMs: 300 }).map(take => ({ ...take, startMs: 703, atMs: 703 })), cue(40, 'gear-rope', [['mooring_strain_02', 250], ['mooring_strain_01', 800]], { gainDb: [-11, -9], fadeInMs: 40, durationMs: 660, fadeOutMs: 160, pitch: [-3, -1] })],
    [cue(4, 'gear-rope', [['rope_snap_tight_05', 10], ['leash_snap_taut_01', 7]], { gainDb: [-1, 0], durationMs: 320, fadeOutMs: 170 }), all([file('catapult')('catapult_launch_08')], { gainDb: -4, holdMs: 50, decayMs: 70, durationMs: 420, fadeOutMs: 200, pitch: [-0.8, 0.8] }), cue(600, 'melee-whoosh', [['heavy_whoosh_07', 191], ['heavy_whoosh_09', 141]], { gainDb: [-9, -7], pitch: [-3, -1], fadeInMs: 80, durationMs: 660, fadeOutMs: 340 }), cue(758, 'melee-timber', [['axe_into_hollow_boat_02', 9], ['axe_into_hollow_boat_03', 2]], { gainDb: [0, 1], pitch: [-3, -2], durationMs: 420, fadeOutMs: 260 }), [file('catapult')('catapult_launch_08', 750, { atMs: 750, gainDb: [-3, -2], fadeInMs: 6, holdMs: 90, decayMs: 90, durationMs: 700, fadeOutMs: 300 })], cue(40, 'gear-rope', [['hemp_creak_03', 250], ['hemp_creak_01', 120]], { gainDb: [-11, -9], fadeInMs: 40, durationMs: 660, fadeOutMs: 160, pitch: [-3, -1] })],
    [all([file('catapult')('catapult_launch_01')], { gainDb: -2, holdMs: 50, decayMs: 70, durationMs: 420, fadeOutMs: 200, pitch: [-0.8, 0.8] }), cue(4, 'gear-rope', [['rope_snap_tight_03', 14], ['leash_snap_taut_02', 7]], { gainDb: [-3, -1], durationMs: 300, fadeOutMs: 160 }), cue(530, 'melee-whoosh', [['heavy_whoosh_08', 141], ['heavy_whoosh_07', 191]], { gainDb: [-9, -7], pitch: [-3, -1], fadeInMs: 80, durationMs: 620, fadeOutMs: 320 }), cue(676, 'melee-timber', [['log_impact_01', 4], ['log_impact_03', 2]], { gainDb: [0, 1], pitch: [-1, 0], durationMs: 460, fadeOutMs: 260 }), cue(676, 'doors-pounding', [['door_pound_a_03', 10], ['door_pound_a_05', 11]], { gainDb: [-5, -3], pitch: [-2, -1], durationMs: 600, fadeOutMs: 360 }), [file('catapult')('catapult_launch_01', 668, { atMs: 668, gainDb: [-4, -3], fadeInMs: 6, holdMs: 90, decayMs: 90, durationMs: 700, fadeOutMs: 300 })], cue(40, 'gear-rope', [['mooring_strain_01', 1300], ['mooring_strain_02', 700]], { gainDb: [-11, -9], fadeInMs: 40, durationMs: 660, fadeOutMs: 160, pitch: [-3, -1] })],
  ] },
  // Two sides trading fire over open ground, a hundred metres apart.
  'gunfire-exchange': { loopMs: 9000, designs: [
    [[field('desert_gun_battle_01', 60, { durationMs: 10150, pan: -0.3 }), field('desert_gun_battle_01', 2700, { durationMs: 10150, pan: -0.3 })], ...spread([[1450, [field('outdoor_range_shot_02'), field('outdoor_range_shot_04')], -5, 0.6], [3350, [field('outdoor_range_shot_03'), field('outdoor_range_shot_06')], -7, 0.45], [3620, [field('outdoor_range_shot_05')], -6, 0.5], [6050, [field('outdoor_range_shot_04'), field('outdoor_range_shot_02')], -4, 0.6], [8150, [field('outdoor_range_shot_06'), field('outdoor_range_shot_03')], -6, 0.5]])],
    [[field('desert_gun_battle_01', 4900, { gainDb: -11, durationMs: 10150 })], ...spread([[1180, [wasr('wasr10_field_01'), wasr('wasr10_field_02')], -2, -0.55], [1420, [wasr('wasr10_field_03')], -3, -0.55], [2310, [m16('m16a1_field_01'), m16('m16a1_field_04')], -1, 0.5], [2590, [m16('m16a1_field_02')], -3, 0.55], [2790, [m16('m16a1_field_05')], -2, 0.5], [4080, [ak('ak47_range_01'), ak('ak47_range_04')], -2, -0.6], [4175, [ak('ak47_range_03')], -3, -0.6], [4270, [ak('ak47_range_05')], -2, -0.6], [5520, [m16('m16a1_field_06')], -2, 0.45], [6460, [wasr('wasr10_field_04'), wasr('wasr10_field_02')], -1, -0.5], [7030, [m16('m16a1_field_03')], -3, 0.55], [7125, [m16('m16a1_field_01')], -3, 0.55], [7215, [m16('m16a1_field_05')], -2, 0.55], [8240, [wasr('wasr10_field_03'), wasr('wasr10_field_01')], -2, -0.55]])],
    [[field('desert_gun_battle_01', 1100, { gainDb: -10, durationMs: 10150 })], ...spread([[1100, [field('outdoor_range_shot_04'), field('outdoor_range_shot_02')], -1, 0.5], [1890, [ak('ak47_range_02'), ak('ak47_range_04')], -2, -0.55], [1985, [ak('ak47_range_01')], -2, -0.55], [2080, [ak('ak47_range_05')], -3, -0.55], [2175, [ak('ak47_range_03')], -2, -0.55], [3560, [field('outdoor_range_shot_03')], -2, 0.6], [4410, [field('outdoor_range_shot_05'), field('outdoor_range_shot_06')], -1, 0.45], [5230, [wasr('wasr10_field_02')], -2, -0.45], [6340, [field('outdoor_range_shot_06')], -3, 0.55], [6910, [ak('ak47_range_04')], -2, -0.6], [7005, [ak('ak47_range_02')], -2, -0.6], [7100, [ak('ak47_range_01')], -3, -0.6], [8050, [field('outdoor_range_shot_02'), field('outdoor_range_shot_04')], -2, 0.5]])],
  ] },
  // Guns working beyond the horizon: slow heavy thuds, each one rolling into the next.
  'artillery-distant': { loopMs: 14000, designs: [
    [...across(250, 14000, battery('howitzer_afar_01', 30, { durationMs: 4800, fadeOutMs: 900 }), 0, -0.3), ...spread([[3900, [battery('howitzer_afar_02', 30, { durationMs: 3450 })], -2, 0.35], [7000, [battery('howitzer_afar_01', 30, { durationMs: 4800, pitch: [-2, -1] })], -1, 0.1], [10900, [battery('howitzer_afar_03', 30, { durationMs: 3600 }), battery('howitzer_afar_02', 30, { durationMs: 3450 })], -1, -0.4]])],
    [...across(200, 14000, battery('distant_tank_shot_04', 0, { durationMs: 1240, fadeOutMs: 420 }), 0, 0.3), ...across(210, 14000, battery('howitzer_afar_02', 60, { durationMs: 3400, fadeInMs: 60, fadeOutMs: 1200 }), -8, 0.3), ...spread([[2700, [battery('distant_tank_shot_02', 0, { durationMs: 740 })], -2, -0.35], [2710, [battery('howitzer_afar_01', 60, { durationMs: 4700, fadeInMs: 60, fadeOutMs: 1500 })], -8, -0.35], [6300, [battery('distant_tank_shot_03', 0, { durationMs: 1240 })], -3, 0.1], [6310, [battery('howitzer_afar_03', 60, { durationMs: 3500, fadeInMs: 60, fadeOutMs: 1200 })], -9, 0.1], [9200, [battery('distant_tank_shot_05', 0, { durationMs: 740 })], -1, 0.4], [9210, [battery('howitzer_afar_01', 60, { durationMs: 4700, fadeInMs: 60, fadeOutMs: 1500 })], -8, 0.4], [12100, [battery('distant_tank_shot_04', 0, { durationMs: 1240, pitch: [-2, -1] })], -5, -0.2], [12110, [battery('howitzer_afar_02', 60, { durationMs: 3400, fadeInMs: 60, fadeOutMs: 1200 })], -9, -0.2]])],
    [...across(200, 14000, live('guns2-heavy-guns', 'cannon_boom_afar_01', 0, { durationMs: 2550, fadeOutMs: 900, lowpassHz: 9000 }), 0, 0.25), ...spread([[1900, [battery('howitzer_afar_03', 30, { durationMs: 3600, fadeOutMs: 1200 })], -5, -0.4], [4900, [live('guns2-heavy-guns', 'cannon_boom_afar_01', 0, { durationMs: 2550, pitch: [-2, -1.2], lowpassHz: 9000 })], -3, -0.1], [5000, [battery('howitzer_afar_02', 60, { durationMs: 3400, fadeInMs: 60, fadeOutMs: 1200 })], -9, -0.1], [7900, [battery('howitzer_afar_01', 30, { durationMs: 4800, fadeOutMs: 1500 })], -3, 0.45], [11400, [live('guns2-heavy-guns', 'cannon_boom_afar_01', 0, { durationMs: 2550, pitch: [-3.5, -2.5], lowpassHz: 9000 })], -2, -0.35], [11500, [battery('howitzer_afar_03', 60, { durationMs: 3500, fadeInMs: 60, fadeOutMs: 1200 })], -9, -0.35]])],
  ] },
  // A lit fuse eating its way down: a hard sputtering hiss with sparks snapping off it.
  'dynamite-fuse': { loopMs: 5500, designs: [
    [[fuse('firework_fuse_01', 60, { durationMs: 6600, highpassHz: 1300 }), fuse('firework_fuse_01', 900, { durationMs: 6600, highpassHz: 1300 })], [live('gear-torch', 'small_fire_crackle_01', 200, { gainDb: [2, 4], highpassHz: 1200, durationMs: 6600 }), live('gear-torch', 'small_fire_crackle_01', 2900, { gainDb: [2, 4], highpassHz: 1200, durationMs: 6600 })]],
    [[fuse('sparkling_fuse_01', 20, { durationMs: 6600, highpassHz: 1300, lowpassHz: 8500 })], [fuse('firework_fuse_01', 500, { gainDb: [-11, -9], durationMs: 6600, highpassHz: 7000 }), fuse('firework_fuse_01', 1000, { gainDb: [-11, -9], durationMs: 6600, highpassHz: 7000 })], [live('gear-torch', 'brushwood_fire_01', 300, { gainDb: [0, 2], highpassHz: 900, durationMs: 6600 }), live('gear-torch', 'brushwood_fire_02', 1800, { gainDb: [0, 2], highpassHz: 900, durationMs: 6600 })]],
    [[fuse('burning_fuse_01', 100, { durationMs: 6600, highpassHz: 1300 })], [live('campfire', 'dry_wood_fire_01', 500, { gainDb: [3, 5], highpassHz: 900, durationMs: 6600 }), live('campfire', 'dry_wood_fire_01', 8600, { gainDb: [3, 5], highpassHz: 900, durationMs: 6600 })]],
  ] },
};
