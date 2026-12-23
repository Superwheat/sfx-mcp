// Trailer hits, braams, risers, stingers, drones and time effects for video.
// Each design names what plays; every contact inside one hit lands within 3 ms.
const take = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
const all = (settings, pool) => pool.map(l => ({ ...settings, ...l }));
const brass = take('cinema-brass'), drum = take('cinema-drums'), gong = take('cinema-gongs'), strings = take('cinema-strings'), ice = take('cinema-ice'),
  room = take('cinema-rooms'), cymbal = take('cinema-cymbals'), timpani = take('cinema-timpani'), organ = take('cinema-organ'), piano = take('cinema-piano'), bell = take('cinema-bells');

// A braam note: swells to its loudest at 0.35 s, sags, and is let go after about 1.2 s.
const blare = (gainDb, pan, pool, options) => all({ durationMs: 2300, fadeInMs: 345, holdMs: 350, decayMs: 620, fadeOutMs: 900, gainDb, pan, ...options }, pool);
// The players' first bite, at once and shorter.
const bite = (gainDb, pan, pool, options) => all({ durationMs: 900, holdMs: 220, decayMs: 260, fadeOutMs: 300, gainDb, pan, ...options }, pool);
const front = (gainDb, pool, options) => all({ durationMs: 2200, holdMs: 250, decayMs: 600, fadeOutMs: 900, gainDb, ...options }, pool);

const hardDrum = [drum('bass_drum_hard_01', 0), drum('bass_drum_firm_02', 0), drum('bass_drum_hard_02', 0), drum('bass_drum_firm_01', 0)];
const wideDrum = [drum('bass_drum_boom_01', 0), drum('bass_drum_boom_03', 0), drum('bass_drum_boom_02', 0), drum('bass_drum_boom_04', 0)];
const stickDrum = [drum('timpani_snare_tenor_01', 0), drum('giant_drum_sticks_01', 0), drum('timpani_snare_tenor_02', 0), drum('giant_drum_mallet_01', 0)];

// Trombones blaring into the crest: each blast starts so that its own loudest moment lands at `peak`.
const blast = { as1: [['trombone_as1_blast_01', 216], ['trombone_as1_blast_02', 218]], as2: [['trombone_as2_blast_01', 85], ['trombone_as2_blast_02', 113]],
  as3: [['trombone_as3_blast_01', 87], ['trombone_as3_blast_02', 89]], d4: [['trombone_d4_blast_01', 74], ['trombone_d4_blast_02', 64]],
  f2: [['trombone_f2_blast_01', 158], ['trombone_f2_blast_02', 171]], f3: [['trombone_f3_blast_02', 100], ['trombone_f3_blast_01', 44]], f4: [['trombone_f4_blast_01', 97], ['trombone_f4_blast_02', 86]] };
const crest = (gainDb, pan, note, options = {}, peak = 350) => blast[note].map(([name, at]) => ({ ...brass(name, Math.max(0, at - peak)), atMs: Math.max(0, peak - at), fadeInMs: Math.min(at, 110), durationMs: 1000, holdMs: Math.min(at, peak) + 60, decayMs: 260, fadeOutMs: 350, gainDb, pan, ...options }));


const metal = take('cinema-metal'), thunder = take('weather-thunder'), screech = take('music-violin-screech'), oldPiano = take('music-piano'), dive = take('water-dive'), under = take('water-underwater'), pane = take('guns2-window-smash'), window = take('ruin-window'), lightning = take('edits-lightning'), cloth = take('transitions-cloth'), swing = take('transitions-swing');
// A hit in one stroke, let ring for `ring` ms.
const hit = (gainDb, pool, options) => all({ gainDb, durationMs: 2400, holdMs: 200, decayMs: 700, fadeOutMs: 900, ...options }, pool);
// The room answering a hit: real bursts in churches, halls and under bridges, without their own lows.
const hall = (gainDb, options) => all({ gainDb, durationMs: 2000, fadeOutMs: 700, highpassHz: 140, ...options }, [room('church_burst_01', 0), room('concert_hall_burst_01', 0, { durationMs: 1700 }), room('church_burst_03', 0), room('bridge_burst_02', 0)]);
const bigCrash = (gainDb, options) => all({ gainDb, durationMs: 2600, holdMs: 200, decayMs: 800, fadeOutMs: 1200, highpassHz: 200, ...options }, [cymbal('crash_big_01', 0), cymbal('crash_loose_01', 0), cymbal('crash_wide_01', 0), cymbal('crash_big_02', 0)]);
// Real swells whose loudest moment lands at T and which stop there. Each entry names the take and where its own peak is.
const swellTo = (T, takes, options) => takes.map(([make, name, at, more]) => ({ ...make(name, Math.max(0, at - T)), atMs: Math.max(0, T - at), durationMs: Math.min(T, at) + (options?.stop ? 0 : 25), fadeInMs: Math.min(T, at) * 0.5, fadeOutMs: options?.stop ? 3 : 25, ...options, stop: undefined, ...more }));
// A burst or a hit played backwards so that its attack ends at T.
const suckTo = (T, length, options, pool) => all({ reverse: true, atMs: T - length, durationMs: length, fadeInMs: length * 0.35, fadeOutMs: 3, ...options }, pool);


// The edge of a hit: one sharp real crack, highs only, gone in a moment.
const crack = (gainDb, options) => all({ gainDb, durationMs: 420, holdMs: 30, decayMs: 110, fadeOutMs: 150, highpassHz: 900, ...options }, [room('church_burst_01', 0), room('concert_hall_burst_01', 0), room('tunnel_burst_01', 4), room('chapel_burst_01', 18), room('bridge_burst_02', 0)]);

const drone = take('cinema-drones'), long = take('cinema-longstrings'), voice = take('cinema-voices'), clock = take('clockwork-clock-ticking'), heart = take('voices-heart');
// A loop bed: one place from two different moments, left and right.
const wide = (gainDb, name, options) => [all({ gainDb, durationMs: 13100, fadeInMs: 10, fadeOutMs: 10, pan: -0.7, ...options }, [drone(name, 0)]), all({ gainDb, durationMs: 13100, fadeInMs: 10, fadeOutMs: 10, pan: 0.7, ...options }, [drone(name, 9500)])];
const bed = (gainDb, pan, pool, options) => all({ gainDb, pan, durationMs: 13100, fadeInMs: 10, fadeOutMs: 10, ...options }, pool);
// Held notes that take over from each other inside a loop, like players changing bows.
const relay = (gainDb, pan, pool, atMs, durationMs, options) => all({ gainDb, pan, atMs, durationMs, fadeInMs: atMs ? 1600 : 10, fadeOutMs: 1600, ...options }, pool);


const bowed = take('cinema-bowed'), chime = take('cinema-chimes'), harp = take('cinema-harp'), raw = take('cinema-rawpiano'), guitar = take('cinema-guitar'), glass = take('cinema-glass'), water = take('cinema-water'), blown = take('cinema-air');
const air = take('transitions-air'), jet = take('transitions-vehicle'), gust = take('edits-wind'), howl = take('weather-wind-howl'), snare = take('music-drum-roll'), beat = take('edits-heartbeat'), whisper = take('creatures-whisper'), tick = take('music-ticks');
// Notes that all climb towards T and stop there together. `at` staggers the entries.
const climb = (T, gainDb, pan, at, pool, options) => all({ gainDb, pan, atMs: at, durationMs: T - at + 12, fadeInMs: (T - at) * 0.9, fadeOutMs: 12, ...options }, pool);
// Real rolls and swells whose own loudest moment lands on T. Each entry: make, name, where that moment is in the file.
const rolls = { cymbal: [[cymbal, 'swell_peak_2282_01', 2282], [cymbal, 'swell_peak_1531_01', 1531], [cymbal, 'swell_peak_1226_01', 1226]], bigCymbal: [[cymbal, 'swell_peak_3493_01', 3493], [cymbal, 'swell_peak_3732_01', 3732], [cymbal, 'swell_loud_long_01', 4098], [cymbal, 'swell_peak_4105_01', 4105]],
  gong: [[gong, 'gong_roll_swell_01', 4095], [gong, 'gong_roll_swell_02', 3300]], bassDrum: [[drum, 'bass_drum_roll_swell_01', 4225], [drum, 'bass_drum_roll_swell_03', 4171], [drum, 'bass_drum_roll_swell_02', 4341]] };
const roll = (T, gainDb, pan, kind, options) => swellTo(T, rolls[kind], { gainDb, pan, ...options });
// The last pull before a stop: a crash or gong played backwards, its attack exactly on T.
const pull = (T, gainDb, pool, options) => suckTo(T, 1300, { gainDb, highpassHz: 90, fadeInMs: 900, ...options }, pool);
const backCrash = [cymbal('crash_big_01', 18), cymbal('crash_loose_01', 90), cymbal('crash_big_02', 30), cymbal('crash_wide_01', 14)];
// Trombones swelling, each note starting so that its own loudest moment is T.
const swellNote = { f2: 1414, gs2: 2648, as2: 2094, c3: 1961, ds3: 2010, f3: 2471, gs3: 1663, as3: 1833, c4: 2238, d4: 2061, ds4: 2164 };
const bones = (T, gainDb, pan, note, options) => { const at = swellNote[note]; return all({ gainDb, pan, atMs: Math.max(0, T - at), durationMs: Math.min(at, T) + 30, fadeInMs: Math.min(at, T) * 0.8, fadeOutMs: 30, ...options }, [brass(`trombone_${note}_swell_01`, Math.max(0, at - T))]); };
// Strokes that come faster and louder until T. Returns one pool per stroke.
const rush = (T, from, first, last, count, gainFrom, gainTo, takes, options) => { const gaps = Array.from({ length: count - 1 }, (_, i) => first * (last / first) ** (i / Math.max(1, count - 2))); const sum = gaps.reduce((a, b) => a + b, 0); let t = from; const k = (T - from) / sum;
  return Array.from({ length: count }, (_, i) => { const at = Math.round(t + (i && i < count - 1 ? [3, -5, 6, -2, 0, 5, -4][i % 7] : 0)); if (i < count - 1) t += gaps[i] * k; const g = gainFrom + (gainTo - gainFrom) * (i / (count - 1)) ** 1.2;
    return [0, 1].map(j => ({ ...takes[(i * 2 + j + (j ? 1 : 0)) % takes.length], atMs: at, gainDb: +g.toFixed(1), pan: [-0.15, 0.2, 0.05, -0.25, 0.25][i % 5], ...options, ...(options?.end ? { end: undefined, durationMs: Math.min(options.durationMs, options.end - at), fadeOutMs: Math.min(options.fadeOutMs, (options.end - at) * 0.6) } : {}) })); }); };


// A short chord stab: every note pool lands with players' looseness at `at`.
const stab = (at, gainDb, notes, options) => notes.map((pool, i) => all({ gainDb: gainDb - [0, 1, 2, 2.5, 3, 4][i % 6], atMs: Math.max(0, at + [0, 4, 7, 2, 9, 5][i % 6]), pan: [0, -0.35, 0.35, -0.15, 0.2, 0.45][i % 6], durationMs: 900, holdMs: 150, decayMs: 200, fadeOutMs: 250, ...options }, pool));
const stringLow = { c2: [strings('cellos_c2_stab_01', 12), strings('cellos_c2_stab_02', 14)], e2: [strings('cellos_e2_stab_01', 8), strings('cellos_e2_stab_02', 12)], g2: [strings('cellos_g2_stab_01', 6), strings('cellos_g2_stab_02', 4)], b2: [strings('cellos_b2_stab_01', 12), strings('cellos_b2_stab_02', 12)], d3: [strings('cellos_d3_stab_01', 10), strings('cellos_d3_stab_02', 10)], f3: [strings('cellos_f3_stab_01', 12), strings('cellos_f3_stab_02', 8)] };
const swish = take('transitions-swing'), wrap = take('transitions-cloth'), fire = take('transitions-fire'), churchBell = take('music-bells'), ding = take('edits-glass-ding'), gasp = take('edits-crowd-gasp');


// Players swell to T and let go of the note over `out` ms.
const swell = (T, out, gainDb, pan, pool, options) => all({ gainDb, pan, durationMs: T + out, fadeInMs: T, fadeOutMs: out, ...options }, pool);
const brassSwell = (T, gainDb, pan, note, options) => bones(T, gainDb, pan, note, { durationMs: Math.min(swellNote[note], T) + 800, fadeOutMs: 780, ...options });
// Notes rolled one after the other like a hand on a harp: [at, gain, pool].
const rolled = (notes, options) => notes.map(([at, gainDb, pool], i) => all({ atMs: at, gainDb, pan: [-0.2, 0.25, -0.05, 0.35, -0.35, 0.1][i % 6], durationMs: 2800, holdMs: 300, decayMs: 800, fadeOutMs: 1000, ...options }, pool));
const celesta = take('celesta'), singer = take('edits-singing-bowl'), bowedMetal = take('edits-bowed-metal'), kitchen = take('clockwork-kitchen-timer');
const wallTicks = [32, 1168, 2302, 3438].map(t => clock('junghans_wall_clock_ticking_01', t - 4)), pendulumTicks = [534, 1578, 2618, 3658].map(t => clock('pendulum_wall_clock_ticking_01', t - 4)), alarmTicks = [408, 1602, 2796, 3988].map(t => clock('alarm_clock_ticking_01', t - 4)), metronome = [1, 2, 3, 4].map(n => tick(`metronome_0${n}`, 0));
const heartPair = [heart('slow_heart_02', 960), beat('heart_beat_02', 0), beat('heart_beat_01', 0), heart('slow_heart_02', 1850), beat('heart_beat_04', 0), beat('heart_beat_03', 0)];


const film = take('transitions-film'), shutter = take('transitions-camera'), flash = take('edits-camera-flash'), triangle = take('music-triangle'), wind = take('music-wind-chimes'), handbell = take('handbells'), bang = take('edits-echo-bang'), crowd = take('voices-crowd'), tapes = take('transitions-tape'), swipe = take('edits-swipe');
// A light sound that opens to its brightest at T and fades away again.
const glow = (T, out, gainDb, pan, pool, options) => all({ gainDb, pan, durationMs: T + out, fadeInMs: T, holdMs: T, decayMs: out * 0.3, fadeOutMs: out * 0.5, ...options }, pool);
// Everything played backwards into a dead stop at T.
const back = (T, gainDb, pan, pool, options) => suckTo(T, T, { gainDb, pan, fadeInMs: T * 0.5, ...options }, pool);
const smash = [1, 4, 10, 14].map(n => pane(`window_pane_smash_${String(n).padStart(2, '0')}`, 17));
const cane = [1, 2, 3, 4, 5, 6].map(n => swish(`cane_swing_0${n}`, 0));


const tone = (gainDb, name, pan = 0) => [0, 90, 180].map(startMs => take('cinema-ringing')(name, startMs, { gainDb, pan, durationMs: 5520, fadeInMs: 2, fadeOutMs: 2 }));
const projector = take('clockwork-projector');
// A real sound sinking like a record under a thumb, or pulled back up to speed.
const sink = (gainDb, pan, pool, options) => all({ gainDb, pan, durationMs: 2000, fadeInMs: 60, holdMs: 60, decayMs: 620, fadeOutMs: 700, pitch: 0, pitchTo: -12, highpassHz: 40, ...options }, pool);
const spool = (T, out, gainDb, pan, pool, options) => all({ gainDb, pan, durationMs: T + out, fadeInMs: T, holdMs: T, decayMs: out * 0.3, fadeOutMs: out * 0.7, highpassHz: 90, ...options }, pool);
// Events on a steady beat inside a loop. The first second repeats after the loop point, so the seam lands on itself.
const pulse = (loop, step, offset, make) => Array.from({ length: Math.ceil((loop + 900 - offset) / step) }, (_, i) => { const at = offset + i * step, n = Math.round(loop / step), first = at < 1000 || at >= loop, pool = make(i % n).map(l => ({ ...l, atMs: Math.round(at) })); return first ? [pool[0]] : pool; });
const turn = (pool, i, settings) => all(settings, [pool[i % pool.length], pool[(i + 1) % pool.length]]);
const beds = (gainDb, pan, pool, options) => bed(gainDb, pan, pool, { durationMs: 10050, ...options });
const slowHeart = [heart('slow_heart_02', 960), heart('slow_heart_02', 1850), heart('slow_heart_02', 3756), heart('slow_heart_02', 4774)], deepHeart = [heart('slow_heart_01', 2314), heart('slow_heart_01', 6064), heart('slow_heart_01', 7076), heart('slow_heart_01', 9070)], closeHeart = [beat('heart_beat_01', 0), beat('heart_beat_02', 0), beat('heart_beat_03', 0), beat('heart_beat_04', 0), beat('heart_beat_05', 0)];


export default {
  'braam': { designs: [
    // Tubas and trombones on low B flat over a hard bass drum.
    [
      blare(1, -0.1, [brass('tuba_as1_loud_01', 140)]),
      crest(-7, 0.1, 'as1'),
      blare(-1, 0.25, [brass('trombone_f2_long_01', 40)]),
      blare(-2, -0.35, [brass('trombone_as2_long_01', 0)]),
      crest(-3, 0.4, 'as2'),
      blare(-4, 0.4, [brass('horn_as2_loud_01', 0)]),
      front(-9, hardDrum),
    ],
    // Cellos and basses dig into low C under a screeching metal growl.
    [
      blare(0, 0.1, [ice('saw_growl_01', 40, { pitch: -0.62 }), ice('saw_growl_01', 360, { pitch: -0.62 })]),
      blare(-1, -0.3, [strings('cellos_c2_tremolo_loud_01', 0)]),
      blare(-3, 0.3, [brass('horn_c2_loud_01', 60)]),
      blare(-6, 0, [strings('contrabass_c2_long_loud_01', 200)]),
      front(-7, [gong('gong_low_01', 0), gong('gong_low_02', 0)]),
      front(-10, hardDrum),
    ],
    // The pedals of a pipe organ with trombones and tuba on E flat, a huge gong opening behind them.
    [
      blare(0, 0, [organ('pedal_ds1_loud_01', 240)]),
      crest(1, -0.15, 'as2'),
      blare(-1, -0.3, [brass('tuba_ds2_loud_01', 60)]),
      blare(-3, 0.3, [brass('trombone_ds2_long_01', 0)]),
      blare(-6, 0.15, [brass('trombone_ds4_long_01', 60)]),
      blare(-7, 0.1, [gong('gong_huge_01', 0), gong('gong_hard_01', 0)], { decayMs: 900 }),
      front(-7, wideDrum),
    ],
    // One trombone section snarling on F, no chord, a clash of cymbals held in the hands behind it.
    [
      crest(0, 0.15, 'f2'),
      crest(-2, -0.3, 'f3'),
      blare(1, -0.2, [brass('tuba_f2_loud_01', 40)]),
      blare(-1, 0.3, [brass('trombone_f2_long_01', 40)]),
      crest(-5, 0.35, 'f4'),
      front(-7, stickDrum),
      front(-13, [cymbal('crash_wide_01', 0), cymbal('crash_loose_01', 0), cymbal('crash_wide_02', 0)], { pan: 0.2 }),
    ],
    // A saw blade howling on dry ice, French horns in D minor over it.
    [
      blare(0, 0, [ice('saw_moan_low_01', 380), ice('saw_moan_low_02', 380)]),
      crest(1, -0.15, 'd4'),
      blare(-4, 0.35, [brass('horn_d3_loud_01', 100)]),
      blare(-5, -0.35, [brass('horn_f3_loud_01', 100)]),
      blare(-5, 0.1, [brass('horn_a3_loud_01', 40)]),
      front(-7, wideDrum),
    ],
  ] },
  'boom-hall': { designs: [
    // A heavy door slams somewhere in an empty building.
    [
      all({ durationMs: 2500, fadeOutMs: 1200, pitch: [-0.6, 0.6] }, [room('big_door_slam_01', 5)]),
      all({ gainDb: [-5, -4], durationMs: 1500, holdMs: 60, decayMs: 500, fadeOutMs: 700 }, hardDrum),
    ],
    // One stroke on a great drum, answered by a stone church.
    [
      all({ durationMs: 2000, holdMs: 100, decayMs: 600, fadeOutMs: 900 }, wideDrum),
      all({ gainDb: [-3, -2], durationMs: 2000, fadeOutMs: 700, highpassHz: 160 }, [room('church_burst_01', 0), room('church_burst_03', 0), room('church_burst_02', 6)]),
      all({ gainDb: [-9, -8], durationMs: 2400, fadeOutMs: 1200, highpassHz: 90 }, [room('chapel_burst_01', 18)]),
    ],
    // Someone lands with both feet in a long tunnel.
    [
      all({ durationMs: 2300, fadeOutMs: 900, pitch: [-0.6, 0.4] }, [room('tunnel_stomp_01', 5)]),
      all({ gainDb: [-3, -2], durationMs: 1600, holdMs: 80, decayMs: 500, fadeOutMs: 800 }, hardDrum),
      all({ gainDb: [-4, -3], durationMs: 1500, fadeOutMs: 700, highpassHz: 300 }, [room('tunnel_burst_01', 4), room('concert_hall_burst_01', 0)]),
      crack(-4),
    ],
    // A steel door crashes shut at the bottom of a stairwell.
    [
      all({ durationMs: 2200, fadeOutMs: 1000, pitch: [-0.5, 0.5] }, [room('stairwell_slam_01', 15)]),
      all({ gainDb: [-6, -5], durationMs: 1700, fadeOutMs: 700, highpassHz: 200 }, [room('concert_hall_burst_01', 0), room('bridge_burst_02', 0), room('bridge_burst_01', 6)]),
      all({ gainDb: [-6, -5], durationMs: 1500, holdMs: 60, decayMs: 450, fadeOutMs: 700 }, hardDrum),
    ],
  ] },
  'braam-short': { designs: [
    // One blast from the whole trombone section, cut off at once.
    [
      crest(-4, 0.1, 'as1', { holdMs: 260, decayMs: 130, durationMs: 700 }, 220),
      crest(-3, -0.25, 'as2', { holdMs: 200, decayMs: 130, durationMs: 700 }, 220),
      blare(2, 0, [brass('tuba_as1_loud_01', 160)], { fadeInMs: 60, holdMs: 260, decayMs: 160, durationMs: 1000 }),
      front(-10, hardDrum, { holdMs: 120, decayMs: 220, durationMs: 1100 }),
    ],
    // Horns stab a D minor chord with the timpani.
    [
      bite(1, 0.3, [brass('horn_d3_stab_01', 0)], { atMs: 90 }),
      bite(-1, -0.3, [brass('horn_f3_stab_01', 0)], { atMs: 50 }),
      bite(-1, 0, [brass('horn_a3_stab_01', 0), brass('horn_a3_stab_02', 0)], { atMs: 110 }),
      crest(-2, 0.1, 'd4', { decayMs: 160 }, 200),
      front(-3, [timpani('timpani_d2_hard_01', 0, { pitch: 0.22 }), timpani('timpani_d2_hard_02', 0, { pitch: 0.2 })], { holdMs: 160, decayMs: 260, durationMs: 1200 }),
    ],
    // Dry-ice metal barks on low C with the cellos.
    [
      blare(0, 0, [ice('saw_growl_01', 1300, { pitch: -0.62 }), ice('saw_growl_01', 700, { pitch: -0.62 })], { fadeInMs: 170, holdMs: 200, decayMs: 140, durationMs: 900 }),
      bite(-1, -0.25, [strings('cellos_c2_stab_01', 0), strings('cellos_c2_stab_02', 0)], { atMs: 90, decayMs: 200 }),
      front(-5, [gong('gong_low_01', 0)], { holdMs: 100, decayMs: 220, durationMs: 1200 }),
      front(-3, stickDrum, { holdMs: 120, decayMs: 200, durationMs: 900 }),
    ],
  ] },
  'braam-double': { designs: [
    // Two blasts from tubas and trombones, the second lower and longer: B flat, then F.
    [
      crest(-3, 0.1, 'as2', { holdMs: 260, decayMs: 160, durationMs: 700 }, 200),
      blare(-4, -0.2, [brass('tuba_as2_loud_01', 60)], { fadeInMs: 160, holdMs: 330, decayMs: 160, durationMs: 800, fadeOutMs: 200 }),
      front(-7, hardDrum, { holdMs: 100, decayMs: 250, durationMs: 900 }),
      crest(1, 0.15, 'f2', {}, 1000),
      crest(-2, -0.3, 'f3', {}, 1000),
      blare(0, 0, [brass('tuba_f2_loud_01', 40)], { atMs: 650 }),
      blare(-3, 0.3, [brass('trombone_f2_long_01', 40)], { atMs: 650 }),
      front(-5, wideDrum, { atMs: 650 }),
    ],
    // Horns and dry-ice metal: a D minor blast, answered by the same chord with everyone in.
    [
      bite(-4, 0.3, [brass('horn_d3_stab_01', 0)], { atMs: 90 }),
      bite(-5, -0.3, [brass('horn_f3_stab_01', 0)], { atMs: 50 }),
      bite(-5, 0, [brass('horn_a3_stab_01', 0), brass('horn_a3_stab_02', 0)], { atMs: 110 }),
      front(-7, [timpani('timpani_d2_hard_01', 0, { pitch: 0.22 })], { holdMs: 160, decayMs: 260, durationMs: 1000 }),
      blare(0, 0, [ice('saw_moan_low_01', 0), ice('saw_moan_low_02', 0)], { atMs: 650 }),
      crest(0, -0.15, 'd4', {}, 1000),
      blare(-4, 0.35, [brass('horn_d3_loud_01', 100)], { atMs: 650 }),
      blare(-5, -0.35, [brass('horn_f3_loud_01', 100)], { atMs: 650 }),
      front(-5, [timpani('timpani_d2_hard_02', 0, { pitch: 0.2 })], { atMs: 650 }),
    ],
    // Organ pedals and tuba: low E flat twice, the second time held.
    [
      blare(-4, 0, [organ('pedal_ds2_loud_01', 200)], { fadeInMs: 160, holdMs: 330, decayMs: 160, durationMs: 800, fadeOutMs: 200 }),
      crest(-4, 0.2, 'as2', { holdMs: 260, decayMs: 160, durationMs: 700 }, 200),
      front(-7, stickDrum, { holdMs: 100, decayMs: 200, durationMs: 800 }),
      blare(0, 0, [organ('pedal_ds1_loud_01', 200)], { atMs: 650 }),
      blare(-1, -0.3, [brass('tuba_ds2_loud_01', 60)], { atMs: 650 }),
      crest(0, -0.15, 'as2', {}, 1000),
      blare(-5, 0.3, [brass('trombone_ds4_long_01', 60)], { atMs: 650 }),
      front(-5, wideDrum, { atMs: 650 }),
    ],
  ] },
  'bass-drop': { designs: [
    // A huge soft-headed drum whose note falls and falls.
    [
      all({ pitch: 9, pitchTo: -4, durationMs: 3600, fadeOutMs: 1500 }, [drum('bass_drum_soft_boom_01', 0), drum('bass_drum_soft_boom_02', 0)]),
      hit(-3, hardDrum, { durationMs: 1200, holdMs: 60, decayMs: 250 }),
      hit(-5, [room('church_burst_01', 0), room('church_burst_03', 0)], { highpassHz: 300, durationMs: 1800 }),
    ],
    // Cellos and tuba sink together from low C under a drum.
    [
      all({ pitch: 0, pitchTo: -12, durationMs: 3200, fadeInMs: 20, holdMs: 500, decayMs: 1500, fadeOutMs: 1400 }, [strings('cellos_c2_long_loud_01', 150), strings('contrabass_c2_long_loud_01', 600)]),
      all({ gainDb: -3, pitch: 2, pitchTo: -10, durationMs: 3200, fadeInMs: 20, holdMs: 500, decayMs: 1200, fadeOutMs: 1400, pan: 0.2 }, [brass('tuba_as1_loud_01', 150)]),
      hit(3, hardDrum, { durationMs: 1500 }),
      hall(-4),
    ],
    // A steel plate booms and its note runs down.
    [
      all({ pitch: 8, pitchTo: -3, durationMs: 3800, fadeOutMs: 1600 }, [metal('stove_plate_boom_01', 0), metal('stove_plate_boom_02', 0)]),
      hit(-4, stickDrum, { durationMs: 1000 }),
      hall(-8, { highpassHz: 400 }),
    ],
    // A low gong melts downwards.
    [
      all({ pitch: 2, pitchTo: -9, durationMs: 3800, fadeOutMs: 1700, holdMs: 400, decayMs: 2200 }, [gong('gong_low_01', 0), gong('gong_low_02', 0)]),
      hit(1, hardDrum, { durationMs: 1500 }),
      hall(-7, { highpassHz: 400 }),
      hit(-9, wideDrum, { pitch: 5, pitchTo: -5, durationMs: 2600, decayMs: 1200 }),
    ],
  ] },
  'boom-sub': { designs: [
    // A felt beater on the biggest drum of an orchestra.
    [
      all({ durationMs: 2900, fadeOutMs: 1400 }, [drum('bass_drum_soft_boom_01', 0), drum('bass_drum_soft_boom_02', 0)]),
      hit(-6, hardDrum, { durationMs: 900, holdMs: 40, decayMs: 200 }),
      hit(-14, [room('church_burst_01', 0), room('church_burst_03', 0)], { highpassHz: 500, durationMs: 1200 }),
    ],
    // The biggest drum again, tuned down, with the weight of a steel plate under it.
    [
      hit(0, wideDrum, { durationMs: 2900, holdMs: 400, decayMs: 900, pitch: -3 }),
      hit(-7, [metal('stove_plate_boom_01', 0), metal('stove_plate_boom_02', 0)], { durationMs: 3000, fadeOutMs: 1500, pitch: -4, lowpassHz: 420 }),
      hit(-5, [drum('giant_drum_hand_01', 0), drum('giant_drum_hand_02', 0)], { durationMs: 900 }),
    ],
    // A dark gong opening over a drum.
    [
      all({ gainDb: -6, durationMs: 3000, fadeOutMs: 1500, pitch: -4, lowpassHz: 600 }, [gong('gong_low_02', 0), gong('gong_low_01', 0)]),
      hit(0, wideDrum, { durationMs: 2600, decayMs: 900 }),
      hit(-8, stickDrum, { durationMs: 700 }),
    ],
  ] },
  'boom-distant': { designs: [
    // Thunder far off: one dull clap that rolls away.
    [
      all({ durationMs: 2900, fadeInMs: 4, holdMs: 250, decayMs: 650, fadeOutMs: 1500 }, [thunder('thunder_boom_far_01', 268), thunder('thunder_far_clap_01', 262)]),
      hit(-4, wideDrum, { durationMs: 2000, highpassHz: 40 }),
    ],
    // A bang on the far bank of a river, heard under a bridge.
    [
      all({ durationMs: 2500, fadeOutMs: 1200, pitch: [-1.5, -0.5] }, [room('bridge_burst_far_01', 4), room('bridge_burst_01', 6)]),
      hit(-4, wideDrum, { durationMs: 2200 }),
    ],
    // A heavy door somewhere else in the building.
    [
      all({ durationMs: 2700, fadeOutMs: 1300, pitch: [-1, 0] }, [room('stairwell_slam_01', 15), room('stairwell_slam_03', 40)]),
      hit(-6, [drum('bass_drum_soft_boom_02', 0), drum('bass_drum_soft_boom_01', 0)], { durationMs: 2400 }),
    ],
  ] },
  'hit-trailer': { designs: [
    // The whole orchestra on one low B flat: drums, trombones, tuba and cymbals.
    [
      hit(0, hardDrum),
      crest(-2, -0.2, 'as2', { fadeInMs: 0.5, decayMs: 420, durationMs: 1300 }, 60),
      crest(-3, 0.2, 'f3', { fadeInMs: 0.5, decayMs: 420, durationMs: 1300 }, 60),
      hit(-3, [timpani('timpani_as1_hard_01', 0)]),
      hit(-6, [piano('grand_c2_loud_01', 0, { pitch: -2 })], { pan: 0.3, durationMs: 2600 }),
      bigCrash(-8),
    ],
    // Cannon, gong and a stone church.
    [
      hit(0, [room('cannon_shot_01', 6)], { durationMs: 730, fadeOutMs: 350 }),
      hit(-2, wideDrum),
      hit(-4, [gong('gong_huge_01', 0), gong('gong_hard_01', 0)], { durationMs: 2700, decayMs: 1300 }),
      hall(-2, { highpassHz: 300 }),
    ],
    // Lightning and every drum in the room.
    [
      hit(0, [lightning('lightning_strike_01', 1)], { durationMs: 2500, holdMs: 60, decayMs: 700 }),
      hit(0, stickDrum),
      hit(-3, wideDrum),
      bigCrash(-6),
    ],
    // A struck iron sheet, a slammed door and a low piano.
    [
      hit(0, [room('big_door_slam_01', 5)], { durationMs: 2600 }),
      hit(-6, [metal('iron_sheet_hit_01', 0)], { durationMs: 2400, decayMs: 600 }),
      hit(-3, [piano('grand_c1_loud_01', 0), piano('grand_g1_loud_01', 0)], { durationMs: 2600, decayMs: 1200, pan: -0.2 }),
      hit(-3, hardDrum),
    ],
  ] },
  'title-slam': { designs: [
    // A door is thrown shut under a drum: over at once.
    [
      hit(0, [room('stairwell_slam_01', 15), room('big_door_slam_01', 5)], { holdMs: 90, decayMs: 220, durationMs: 1200, fadeOutMs: 500 }),
      hit(-2, [drum('bass_drum_muted_01', 0), drum('bass_drum_muted_02', 0)], { durationMs: 900 }),
    ],
    // Timpani and trombones on one short F.
    [
      hit(0, [timpani('timpani_f2_hard_01', 0), timpani('timpani_f2_hard_02', 0)], { holdMs: 100, decayMs: 260, durationMs: 1300, fadeOutMs: 500 }),
      crest(-1, 0.15, 'f3', { fadeInMs: 0.5, decayMs: 180, durationMs: 700 }, 60),
      crest(-3, -0.2, 'f4', { fadeInMs: 0.5, decayMs: 180, durationMs: 700 }, 80),
      hit(-2, stickDrum, { durationMs: 800 }),
    ],
    // Cymbals clashed and choked on a cannon shot.
    [
      hit(0, [room('cannon_shot_01', 6)], { durationMs: 720, fadeOutMs: 300, holdMs: 80, decayMs: 250 }),
      hit(-4, [cymbal('crash_choked_01', 0), cymbal('crash_choked_02', 0)], { durationMs: 1000, highpassHz: 180, fadeOutMs: 200 }),
      hit(-2, hardDrum, { holdMs: 80, decayMs: 300, durationMs: 1200 }),
    ],
    // A gong smacked with the hand still on it.
    [
      hit(0, wideDrum, { holdMs: 90, decayMs: 300, durationMs: 1300, fadeOutMs: 500 }),
      hit(-3, [gong('gong_smack_01', 0)], { holdMs: 80, decayMs: 320, durationMs: 1300, fadeOutMs: 500 }),
      hit(-6, [drum('giant_drum_sticks_02', 0), drum('giant_drum_sticks_03', 0)], { durationMs: 700 }),
    ],
  ] },
  'impact-drum': { designs: [
    // Three players hit the biggest drums they have together.
    [
      hit(0, [drum('giant_drum_mallet_01', 0), drum('giant_drum_mallet_02', 0), drum('giant_drum_mallet_03', 0)], { durationMs: 1400 }),
      hit(-2, hardDrum, { atMs: 1, pan: 0.3 }),
      hit(-3, [drum('giant_drum_sticks_01', 0), drum('giant_drum_sticks_02', 0), drum('giant_drum_sticks_03', 0)], { atMs: 2, pan: -0.35, durationMs: 1100 }),
      hall(-6),
      crack(-3),
    ],
    // One full stroke on an orchestra's bass drum in a hall.
    [
      hit(0, wideDrum, { durationMs: 2300, decayMs: 900 }),
      hit(-5, [room('concert_hall_burst_01', 0)], { highpassHz: 250, durationMs: 1600 }),
    ],
    // Sticks and snare: drums struck hard on the rim side.
    [
      hit(0, [drum('timpani_snare_tenor_01', 0), drum('timpani_snare_tenor_02', 0)], { durationMs: 900 }),
      hit(-3, [drum('bass_drum_muted_01', 0), drum('bass_drum_muted_02', 0)], { pan: 0.2, durationMs: 1500 }),
      hall(-8, { highpassHz: 300 }),
    ],
    // Hands on a huge skin, a low drum under them.
    [
      hit(0, [drum('giant_drum_hand_01', 0), drum('giant_drum_hand_02', 0)], { durationMs: 900 }),
      hit(-4, [drum('bass_drum_soft_boom_01', 0), drum('bass_drum_soft_boom_02', 0)], { durationMs: 2000 }),
      hit(-6, [room('cellar_hall_knock_01', 12)], { highpassHz: 300, durationMs: 1500 }),
    ],
  ] },
  'impact-thunder': { designs: [
    // Lightning strikes beside you on a drum stroke.
    [
      all({ durationMs: 2900, holdMs: 100, decayMs: 1100, fadeOutMs: 1300, pitch: [-0.6, 0.6] }, [lightning('lightning_strike_01', 3)]),
      hit(-4, stickDrum),
      crack(-1),
    ],
    // One clap over the mountains.
    [
      all({ durationMs: 3000, fadeOutMs: 1500, pitch: [-0.6, 0.6] }, [thunder('thunder_strike_big_01', 97)]),
      hit(-2, hardDrum),
      hall(-6, { highpassHz: 400 }),
    ],
    // Thunder cracks through rain and drops into a deep boom.
    [
      all({ durationMs: 2500, fadeOutMs: 1000, pitch: [-0.6, 0.6] }, [thunder('thunder_crack_rain_01', 20)]),
      hit(-4, hardDrum),
      crack(1, { highpassHz: 700 }),
      hit(-6, [gong('gong_low_02', 0), gong('gong_low_01', 0)], { durationMs: 2600 }),
    ],
    // A dry clap close by.
    [
      all({ durationMs: 2900, fadeOutMs: 1400, pitch: [-0.6, 0.6] }, [thunder('thunder_clap_dry_01', 1003), thunder('thunder_mountain_clap_01', 226)]),
      hit(0, stickDrum),
      hall(-4, { highpassHz: 500 }),
    ],
  ] },
  'impact-glass': { designs: [
    // A shop window goes on a drum hit.
    [
      all({ durationMs: 2300, fadeOutMs: 700 }, [window('window_smash_d_01', 28), window('window_smash_b_01', 0)]),
      hit(-1, hardDrum),
      hit(-5, [pane('window_pane_smash_01', 0), pane('window_pane_smash_09', 0), pane('window_pane_smash_12', 0)], { pan: 0.3, durationMs: 900 }),
    ],
    // A pane bursts in an empty hall.
    [
      all({ durationMs: 1800, fadeOutMs: 500 }, [pane('window_smash_indoors_19', 6, { durationMs: 820, fadeOutMs: 420 }), pane('window_smash_indoors_08', 6, { durationMs: 700, fadeOutMs: 380 }), pane('window_smash_indoors_05', 0)]),
      hit(-1, [room('big_door_slam_01', 5)], { durationMs: 2300 }),
      hit(-8, [pane('window_pane_smash_16', 0), pane('window_pane_smash_17', 0)], { pan: -0.4, durationMs: 1000 }),
    ],
    // Many panes at once under a cannon shot.
    [
      hit(0, [pane('window_pane_smash_14', 0), pane('window_pane_smash_10', 0)], { pan: -0.4, durationMs: 1100 }),
      hit(-1, [pane('window_smash_indoors_04', 0), pane('window_smash_indoors_05', 0)], { pan: 0.4, durationMs: 1300 }),
      hit(-1, [window('window_smash_a_01', 0), window('window_smash_e_01', 0)], { durationMs: 2300 }),
      hit(0, [room('cannon_shot_01', 6)], { durationMs: 720, fadeOutMs: 300 }),
    ],
  ] },
  'impact-water': { designs: [
    // A huge splash with a concert drum in the same instant.
    [
      all({ durationMs: 2700, holdMs: 120, decayMs: 650, fadeOutMs: 1000 }, [water('huge_splash_01', 3), water('huge_splash_01', 3, { pitch: -1.5 })]),
      hit(0, wideDrum),
      all({ gainDb: -3, durationMs: 1600, fadeOutMs: 700, highpassHz: 700, pan: -0.4 }, [dive('cannonball_2', 146), dive('cannonball_3', 116)]),
    ],
    // A body hits the surface under a drum, spray everywhere.
    [
      all({ durationMs: 2200, holdMs: 120, decayMs: 700, fadeOutMs: 900 }, [dive('dock_jump_1', 266), dive('cannonball_2', 146)]),
      all({ gainDb: -3, durationMs: 2300, fadeOutMs: 900, highpassHz: 500, pan: 0.4 }, [dive('cannonball_3', 116)]),
      hit(1, hardDrum),
      crack(-4),
      hit(-6, [room('tunnel_stomp_01', 5)], { durationMs: 1800 }),
    ],
    // Something heavy goes under, bubbles closing over it.
    [
      all({ durationMs: 1700, fadeOutMs: 700 }, [water('plunge_01', 0), dive('springboard_1', 100)]),
      all({ gainDb: -2, durationMs: 1500, holdMs: 120, decayMs: 500, fadeOutMs: 700, highpassHz: 700, pan: 0.4 }, [dive('cannonball_3', 116), dive('dock_jump_1', 266)]),
      hit(0, stickDrum, { durationMs: 2400, decayMs: 900 }),
      all({ gainDb: -9, atMs: 180, durationMs: 1900, fadeInMs: 300, fadeOutMs: 900 }, [under('bubble_stream_1', 300), under('bubble_stream_2', 300)]),
    ],
  ] },
  'impact-piano': { designs: [
    // Both fists on the lowest keys of a grand, pedal down.
    [
      hit(0, [piano('grand_c1_loud_01', 0)], { durationMs: 3000, holdMs: 500, decayMs: 1200, pan: -0.25 }),
      hit(-1, [piano('grand_g1_loud_01', 0), piano('grand_c2_loud_01', 0, { pitch: 1 })], { atMs: 2, durationMs: 3000, holdMs: 500, decayMs: 1200, pan: -0.1 }),
      hit(-2, [piano('grand_g2_loud_01', 0, { pitch: -1 }), piano('grand_c3_loud_01', 0, { pitch: 1 })], { atMs: 1, durationMs: 3000, holdMs: 500, decayMs: 1000, pan: 0.25 }),
      hit(-3, hardDrum),
    ],
    // The bass strings struck inside the piano, the case booming in a hall.
    [
      hit(0, [raw('bass_string_hit_01', 0), raw('bass_string_hit_03', 0), raw('bass_string_hit_04', 2)], { durationMs: 3200, holdMs: 500, decayMs: 1100, fadeOutMs: 1200 }),
      hit(-2, wideDrum),
      hall(-3),
    ],
    // An old piano banged with the lid open.
    [
      all({ durationMs: 2900, fadeOutMs: 1300, pitch: [-1, 0] }, [oldPiano('old_piano_bang_01', 6), oldPiano('piano_bash_low_02', 3)]),
      hit(-2, [room('cannon_shot_01', 6)], { durationMs: 720, fadeOutMs: 300 }),
      hall(-10),
    ],
    // A whole arm swept across the open strings while a drum lands.
    [
      hit(0, [raw('inside_gliss_02', 0), raw('inside_gliss_02', 60, { pitch: -1.5 })], { durationMs: 3000, holdMs: 250, decayMs: 800, fadeOutMs: 1200 }),
      hit(0, hardDrum),
      crack(-6),
      hall(-9),
    ],
    // A broken piano hit with a whole arm.
    [
      all({ durationMs: 1200, holdMs: 120, decayMs: 330, fadeOutMs: 500, pan: 0.15 }, [raw('broken_piano_stab_01', 0), raw('broken_piano_stab_01', 0, { pitch: -1.5 })]),
      hit(-3, [raw('bass_string_hit_02', 20), raw('inside_gliss_01', 0)], { durationMs: 2900, holdMs: 300, decayMs: 800, pan: -0.2 }),
      hit(-1, stickDrum),
      hall(-7),
    ],
  ] },
  'hit-timpani': { designs: [
    // Two kettledrums a fifth apart, struck together.
    [
      hit(0, [timpani('timpani_b1_hard_01', 0), timpani('timpani_b1_hard_02', 0)], { durationMs: 2600, decayMs: 1000, pan: -0.2 }),
      hit(-2, [timpani('timpani_fs1_hard_01', 0), timpani('timpani_fs1_hard_02', 0)], { atMs: 2, durationMs: 2600, decayMs: 1000, pan: 0.25 }),
      hit(-8, hardDrum),
    ],
    // One low F as hard as the skin takes it, with trombones biting on top.
    [
      hit(0, [timpani('timpani_f2_hard_01', 0), timpani('timpani_f2_hard_02', 0)], { durationMs: 2500, decayMs: 1000 }),
      crest(-5, 0.25, 'f3', { fadeInMs: 0.5, decayMs: 200, durationMs: 700 }, 60),
      hit(-6, wideDrum),
    ],
    // Low E with a roll of thunder in the drums.
    [
      hit(0, [timpani('timpani_e1_hard_01', 0), timpani('timpani_e1_hard_02', 0)], { durationMs: 2800, decayMs: 1200 }),
      hit(-5, stickDrum),
      hit(-9, [cymbal('crash_wide_02', 0), cymbal('crash_wide_01', 0)], { highpassHz: 300, durationMs: 2300 }),
    ],
    // A flat, D and the bass drum: a dark tritone.
    [
      hit(0, [timpani('timpani_gs1_hard_01', 0), timpani('timpani_gs1_hard_02', 0)], { durationMs: 2600, decayMs: 1000, pan: 0.2 }),
      hit(-1, [timpani('timpani_d2_hard_01', 0, { pitch: 0.2 }), timpani('timpani_d2_hard_02', 0, { pitch: 0.2 })], { atMs: 2, durationMs: 2600, decayMs: 900, pan: -0.25 }),
      hit(-6, hardDrum),
    ],
  ] },
  'drone-dark': { loopMs: 12000, designs: [
    // Air droning in long tubes under a road bridge, a drum skin rubbed slowly below it.
    [
      ...wide(0, 'harmonic_bridge_01'),
      bed(-7, 0, [drone('bridge_beam_02', 4000), drone('bridge_beam_02', 11000)]),
      relay(-8, 0.2, [drone('bass_drum_rub_01', 0)], 3000, 6000, { fadeInMs: 400 }),
    ],
    // A steel bridge humming through its beams, wind in the wires, a low string bass.
    [
      ...wide(-2, 'bridge_beam_01', { pitch: 3 }),
      ...wide(-3, 'antenna_wind_01'),
      bed(-6, 0, [long('contrabass_d2_long_01', 0)]),
    ],
    // Sea organ pipes slowed down, a gong rolling far below.
    [
      ...wide(-3, 'sea_organ_01', { pitch: -5 }),
      bed(0, 0, [drone('gong_roll_long_01', 0), drone('gong_roll_long_01', 1500)], { pitch: -3, durationMs: 13100 }),
      bed(-8, 0.1, [drone('antenna_wind_01', 6000)]),
    ],
    // A frozen steel bowl moaning over the deck of a ferry.
    [
      ...wide(-1, 'below_deck_01', { lowpassHz: 900 }),
      relay(-3, -0.2, [ice('strainer_omen_01', 0)], 0, 6500, { pitch: -2, highpassHz: 130, fadeOutMs: 2600 }),
      relay(-4, 0.25, [ice('bowl_groan_01', 200)], 4600, 7300, { pitch: -5, highpassHz: 90, fadeInMs: 2600 }),
      ...wide(-9, 'singing_bridge_01', { pitch: -4 }),
    ],
  ] },
  'drone-deep': { loopMs: 12000, designs: [
    // The car deck of a ferry, slowed until the hull rumbles, with a drum roll underneath.
    [
      ...wide(0, 'car_deck_01', { pitch: -5 }),
      bed(-5, 0, [drone('bass_drum_roll_long_01', 0), drone('bass_drum_roll_long_01', 1000)]),
    ],
    // A train crossing a steel bridge, heard from inside the steel.
    [
      bed(0, -0.6, [drone('train_on_bridge_01', 0)], { pitch: -2, durationMs: 13100 }),
      bed(0, 0.6, [drone('train_on_bridge_01', 7800)], { pitch: -2, durationMs: 13100 }),
      ...wide(-5, 'bridge_beam_02', { pitch: 2 }),
    ],
    // An air shaft booming in a big building.
    [
      ...wide(-1, 'dark_vent_01', { lowpassHz: 5000 }),
      ...wide(-4, 'antenna_wind_01', { pitch: -4 }),
      ...wide(-9, 'steel_cable_01'),
    ],
  ] },
  'drone-tension': { loopMs: 12000, designs: [
    // Wind howling through a wire fence with high strings trembling behind it.
    [
      ...wide(0, 'fence_howl_01'),
      relay(-7, -0.3, [long('violas_e5_tremolo_01', 0)], 0, 7000),
      relay(-7, 0.3, [long('violas_a4_tremolo_01', 0)], 5400, 7600),
    ],
    // A brass plate shivering, its overtones sliding past each other.
    [
      ...wide(0, 'brass_plate_01'),
      bed(-7, 0, [drone('cymbal_roll_low_01', 0), drone('cymbal_roll_low_01', 6000)]),
    ],
    // Bowed metal bars, one note into the next, over a bass that never stops.
    [
      relay(-1, -0.4, [bell('bowed_vibes_a5_01', 0)], 0, 5400, { fadeOutMs: 2200 }),
      relay(-3, 0.4, [bell('bowed_vibes_e6_01', 0)], 2800, 5000, { fadeInMs: 500, fadeOutMs: 2200, pitch: -1 }),
      relay(-1, 0.1, [bell('bowed_vibes_a3_01', 0)], 5200, 5500, { fadeInMs: 500, fadeOutMs: 2200, pitch: 1 }),
      relay(-2, -0.2, [bell('bowed_vibes_e4_01', 0)], 8000, 5000, { fadeInMs: 500, fadeOutMs: 1200 }),
      bed(-9, 0, [long('contrabass_d2_long_01', 0)]),
      ...wide(-6, 'singing_bridge_01'),
    ],
    // An iron footbridge singing in the wind, aluminium trembling over it.
    [
      ...wide(0, 'singing_bridge_01'),
      bed(-5, 0.2, [drone('aluminium_sheet_01', 0), drone('aluminium_sheet_01', 800)]),
      relay(-9, -0.3, [long('violas_b5_long_01', 0)], 2500, 9000, { fadeInMs: 2500, fadeOutMs: 2500 }),
    ],
  ] },
  'riser-hit': { designs: [
    // A cymbal roll and a played-backwards hall, straight into a drum and crash.
    [
      roll(2300, -5, 0.15, 'cymbal', { highpassHz: 90 }),
      suckTo(2300, 1700, { gainDb: -5, highpassHz: 70 }, [room('big_door_slam_01', 12), room('tunnel_stomp_01', 10)]),
      climb(2300, -8, -0.2, 0, [strings('cellos_c2_tremolo_loud_01', 700)]),
      hit(0, hardDrum, { atMs: 2300 }),
      bigCrash(-4, { atMs: 2300 }),
      hit(-2, [room('cannon_shot_01', 6)], { atMs: 2300, durationMs: 730, fadeOutMs: 300 }),
    ],
    // The string section climbs in tremolo and the whole orchestra lands.
    [
      climb(2300, -7, -0.3, 0, [strings('cellos_d3_tremolo_loud_01', 700)], { pitch: 0, pitchTo: 2 }),
      climb(2300, -7, 0.3, 300, [strings('violas_a4_tremolo_loud_01', 700)], { pitch: 0, pitchTo: 2 }),
      climb(2300, -8, 0, 700, [strings('violins_d6_tremolo_loud_01', 700)], { pitch: 0, pitchTo: 2 }),
      climb(2300, -8, 0.1, 200, [timpani('timpani_roll_d3_01', 600), timpani('timpani_roll_low_01', 600)]),
      hit(0, [timpani('timpani_e1_hard_01', 0), timpani('timpani_e1_hard_02', 0)], { atMs: 2300 }),
      hit(-1, stickDrum, { atMs: 2300 }),
      crest(-3, 0.2, 'f3', { pitch: -1, fadeInMs: 0.5, decayMs: 420, durationMs: 1300 }, 2330),
      bigCrash(-7, { atMs: 2300 }),
    ],
    // Dry-ice metal screams higher and higher until lightning cuts it off.
    [
      climb(2300, -7, 0.2, 0, [ice('scoop_scream_02', 1500), ice('metal_scream_01', 100)], { pitch: -5, pitchTo: 1 }),
      climb(2300, -8, -0.2, 0, [ice('saw_strain_01', 500), ice('saw_howl_01', 500)], { pitch: -3, pitchTo: 3 }),
      roll(2300, -6, 0, 'gong'),
      hit(1, [lightning('lightning_strike_01', 1)], { atMs: 2300, durationMs: 2400, holdMs: 60, decayMs: 700 }),
      crack(1, { atMs: 2300 }),
      hit(-1, wideDrum, { atMs: 2300 }),
      hit(-3, [gong('gong_huge_01', 0), gong('gong_hard_01', 0)], { atMs: 2300 }),
    ],
  ] },
  'riser-orchestra': { designs: [
    // Strings enter one section after another on E minor and swell over a drum roll.
    [
      climb(3500, 0, -0.35, 0, [strings('cellos_e2_tremolo_loud_01', 650)]),
      climb(3500, -1, -0.15, 0, [strings('cellos_b2_tremolo_loud_01', 650)]),
      climb(3500, -2, 0.1, 700, [strings('violas_g3_tremolo_loud_01', 700)]),
      climb(3500, -3, 0.3, 1200, [strings('violas_b3_tremolo_loud_01', 700)]),
      climb(3500, -3, 0.35, 1700, [strings('violins_e5_tremolo_loud_01', 700)]),
      climb(3500, -4, 0.2, 2100, [strings('violins_b5_tremolo_loud_01', 700)]),
      roll(3500, -5, 0, 'bigCymbal'),
      roll(3500, -6, 0, 'bassDrum'),
      pull(3500, 2, backCrash),
    ],
    // Trombones swell on F minor with cymbals.
    [
      bones(3500, 0, -0.3, 'gs2'),
      bones(3500, -1, 0.25, 'c4'),
      bones(3500, 0, 0, 'f3'),
      climb(3500, -3, 0.3, 0, [brass('horn_f3_loud_01', 300)]),
      climb(3500, -4, -0.2, 1200, [brass('trumpet_c4_loud_01', 200)]),
      climb(3500, -3, 0, 0, [strings('contrabass_e1_long_loud_01', 300, { pitch: 1 })]),
      roll(3500, -3, 0.1, 'bigCymbal'),
      pull(3500, 1, [gong('gong_smack_01', 60), gong('gong_low_01', 30)]),
    ],
    // An organist adds key after key and never lets go.
    [
      ...[['pedal_c1_loud_01', 0], ['manual_c2_loud_01', 0], ['manual_ds2_loud_01', 600], ['manual_fs2_loud_01', 1100], ['manual_a2_loud_01', 1530], ['manual_c3_loud_01', 1900], ['manual_ds3_loud_01', 2220], ['manual_fs3_loud_01', 2500], ['manual_a3_loud_01', 2750], ['manual_c4_loud_01', 2970]]
        .map(([name, at], i) => climb(3500, i ? -3 : 0, [0, -0.3, 0.3, -0.15, 0.15, -0.35, 0.35, -0.2, 0.2, 0][i], at, [organ(name, i ? 40 : 200)], { fadeInMs: i ? 60 : 800 })),
      roll(3500, -8, 0, 'bassDrum'),
      pull(3500, 3, [timpani('timpani_fs1_hard_01', 14), timpani('timpani_fs1_hard_02', 14)], { highpassHz: 28 }),
    ],
  ] },
  'riser-drums': { designs: [
    // A bass drum roll that grows until it fills the hall.
    [
      roll(3000, 0, 0, 'bassDrum'),
      climb(3000, -2, 0.2, 0, [timpani('timpani_roll_b1_01', 600), timpani('timpani_roll_low_01', 600)]),
      climb(3000, -4, -0.2, 600, [snare('snare_roll_loud_01', 300), snare('field_drum_roll_01', 100)]),
      roll(3000, -7, 0, 'cymbal'),
      pull(3000, 3, [drum('bass_drum_boom_01', 70), drum('bass_drum_boom_02', 70), drum('bass_drum_boom_03', 70)], { highpassHz: 28 }),
    ],
    // Giant drums struck faster and faster.
    [
      ...rush(3000, 0, 420, 95, 14, -12, 0, [drum('giant_drum_mallet_01', 0), drum('giant_drum_sticks_01', 0), drum('giant_drum_mallet_02', 0), drum('giant_drum_sticks_02', 0), drum('giant_drum_mallet_03', 0)], { durationMs: 700, holdMs: 60, decayMs: 150, fadeOutMs: 200 }),
      climb(3000, -10, 0, 800, [snare('snare_roll_loud_01', 300)]),
      pull(3000, -3, backCrash),
      crack(-3, { atMs: 3000 }),
    ],
    // Hands and sticks trading strokes, a low roll pushing from below.
    [
      ...rush(3000, 0, 330, 110, 12, -11, -1, [drum('giant_drum_hand_01', 0), drum('giant_drum_sticks_03', 0), drum('giant_drum_hand_02', 0), drum('timpani_snare_tenor_02', 0), drum('giant_drum_sticks_02', 0)], { durationMs: 600, holdMs: 50, decayMs: 130, fadeOutMs: 180 }),
      climb(3000, -2, 0, 0, [timpani('timpani_roll_d3_01', 600), timpani('timpani_roll_b1_01', 600)]),
      climb(3000, -6, 0.3, 1000, [snare('field_drum_roll_01', 100), snare('snare_roll_steady_01', 200)]),
      pull(3000, -2, [room('church_burst_01', 0), room('church_burst_03', 0)]),
      crack(2, { atMs: 3000 }),
    ],
  ] },
  'riser-air': { designs: [
    // A jet comes closer and closer, no pass.
    [
      all({ durationMs: 2400, atMs: 0, fadeInMs: 2100, fadeOutMs: 14, highpassHz: 120, pitch: -4, pitchTo: 3 }, [jet('hawk_jet_low_pass_01', 150), jet('hawk_jet_low_pass_01', 350)]),
      suckTo(2400, 1500, { gainDb: 1, highpassHz: 200 }, [room('concert_hall_burst_01', 10), room('church_burst_01', 6)]),
    ],
    // Air rushing out of a vent, higher and higher.
    [
      all({ durationMs: 1300, atMs: 1100, fadeInMs: 900, fadeOutMs: 14, highpassHz: 110, pitch: -2, pitchTo: 1 }, [air('mic_over_vent_07', 0), air('mic_over_vent_06', 0)]),
      climb(2400, -3, -0.4, 0, [howl('wind_howl_window_crack_01', 500), howl('wind_howl_window_crack_02', 500)], { highpassHz: 200, pitch: -4, pitchTo: 4 }),
      climb(2400, -2, 0.4, 0, [gust('window_gust_01', 2400), gust('window_gust_02', 3300)], { highpassHz: 200, pitch: -3, pitchTo: 3 }),
      suckTo(2400, 1200, { gainDb: 1, highpassHz: 300 }, [room('chapel_burst_01', 24), room('church_burst_03', 6)]),
    ],
    // One gust building with a hiss of cymbal behind it.
    [
      all({ durationMs: 1480, atMs: 920, fadeInMs: 700, fadeOutMs: 14, highpassHz: 110, pitch: -1, pitchTo: 1 }, [air('wind_gust_short_01', 0)]),
      climb(2400, -2, 0, 0, [gust('gust_swell_01', 1500), gust('gust_swell_01', 3000)], { highpassHz: 150, pitch: -5, pitchTo: 3 }),
      roll(2400, -8, 0.3, 'cymbal', { highpassHz: 1500 }),
      suckTo(2400, 1300, { gainDb: 1, highpassHz: 200 }, [room('bridge_burst_02', 4), room('church_burst_02', 12)]),
    ],
  ] },
  'riser-stop': { designs: [
    // Cymbals and trembling cellos cut off with one motion.
    [
      roll(2000, 0, 0.2, 'cymbal', { stop: true }),
      climb(2000, -2, -0.2, 0, [strings('cellos_g2_tremolo_loud_01', 700), strings('cellos_c2_tremolo_loud_01', 700)], { durationMs: 2000, fadeOutMs: 3, pitch: 0, pitchTo: 2 }),
      suckTo(2000, 1100, { gainDb: 1, highpassHz: 90 }, [room('big_door_slam_01', 12), room('stairwell_slam_01', 20)]),
    ],
    // Metal on dry ice winds itself up and is gone.
    [
      climb(2000, 0, 0.1, 0, [ice('saw_strain_02', 300), ice('saw_growl_01', 300)], { durationMs: 2000, fadeOutMs: 3, pitch: -3, pitchTo: 4 }),
      suckTo(2000, 1600, { gainDb: -5, highpassHz: 60 }, [gong('gong_hard_01', 20), gong('gong_huge_01', 20)]),
      suckTo(2000, 900, { gainDb: 3, highpassHz: 120 }, [room('concert_hall_burst_01', 10)]),
    ],
    // A piano's bass strings and a crash, both backwards, sucked into silence.
    [
      suckTo(2000, 2000, { gainDb: 0 }, [raw('bass_string_hit_01', 25), raw('inside_gliss_01', 30)]),
      suckTo(2000, 1700, { gainDb: -2, highpassHz: 150 }, [cymbal('crash_big_01', 25), cymbal('crash_wide_01', 25), cymbal('crash_loose_01', 100)]),
      climb(2000, -5, 0, 0, [snare('snare_roll_loud_01', 300)], { durationMs: 2000, fadeOutMs: 3 }),
    ],
  ] },
  'dun-dun-dun': { designs: [
    // Trombones, horns and timpani: two short D minor chords, then a semitone up and held.
    [
      ...stab(0, -5, [[brass('trombone_d4_blast_01', 0), brass('trombone_d4_blast_02', 0)], [brass('horn_f3_stab_01', 30)], [brass('horn_a3_stab_01', 0), brass('horn_a3_stab_02', 0)], [brass('horn_d3_stab_01', 0)]], { holdMs: 260, decayMs: 120, durationMs: 520 }),
      hit(-6, [timpani('timpani_d2_hard_01', 0, { pitch: 0.22 })], { durationMs: 520, holdMs: 200, decayMs: 200, fadeOutMs: 120 }),
      ...stab(480, -5, [[brass('trombone_d4_blast_02', 0), brass('trombone_d4_blast_01', 0)], [brass('horn_f3_stab_01', 30)], [brass('horn_a3_stab_02', 0), brass('horn_a3_stab_01', 0)], [brass('horn_d3_stab_01', 0)]], { holdMs: 260, decayMs: 120, durationMs: 520 }),
      hit(-6, [timpani('timpani_d2_hard_02', 0, { pitch: 0.2 })], { atMs: 480, durationMs: 520, holdMs: 200, decayMs: 200, fadeOutMs: 120 }),
      ...stab(960, 0, [[brass('tuba_ds2_loud_01', 220)], [brass('trombone_ds2_long_01', 0)], [brass('trombone_ds4_long_01', 60)], [brass('horn_as2_loud_01', 80)], [brass('trumpet_ds4_loud_01', 250)]], { durationMs: 1900, fadeInMs: 4, holdMs: 70, decayMs: 900, fadeOutMs: 700 }),
      hit(2, hardDrum, { atMs: 960 }),
      hit(-1, [timpani('timpani_ds2_hard_01', 0)], { atMs: 961, durationMs: 2300 }),
    ],
    // A church organ: the same crooked chord three times, the last one with the pedals and a drum.
    [
      ...stab(0, -5, [[organ('manual_fs2_loud_01', 60)], [organ('manual_a2_loud_01', 60)], [organ('manual_c3_loud_01', 60)], [organ('manual_ds3_loud_01', 60)]], { durationMs: 330, holdMs: 270, decayMs: 40, fadeOutMs: 60 }),
      ...stab(480, -5, [[organ('manual_fs2_loud_01', 60)], [organ('manual_a2_loud_01', 60)], [organ('manual_c3_loud_01', 60)], [organ('manual_ds3_loud_01', 60)]], { durationMs: 330, holdMs: 270, decayMs: 40, fadeOutMs: 60 }),
      ...stab(960, -1, [[organ('pedal_c1_loud_01', 60), organ('pedal_fs1_loud_01', 60)], [organ('manual_fs2_loud_01', 60)], [organ('manual_a2_loud_01', 60)], [organ('manual_c3_loud_01', 60)], [organ('manual_ds3_loud_01', 60)], [organ('manual_fs3_loud_01', 60)]], { durationMs: 1700, holdMs: 60, decayMs: 1500, fadeOutMs: 260 }),
      hit(2, hardDrum, { atMs: 960 }),
      hall(-5, { atMs: 960 }),
    ],
    // Cellos and violins dig in twice on E minor, then tremble on a clash with a gong.
    [
      ...stab(0, -5, [stringLow.e2, stringLow.b2, [strings('cellos_g4_stab_01', 10)], [strings('violins_b5_stab_01', 20)]], { durationMs: 480, holdMs: 200, decayMs: 110 }),
      ...stab(480, -5, [stringLow.e2.toReversed(), stringLow.b2.toReversed(), [strings('cellos_g4_stab_01', 10)], [strings('violins_b5_stab_01', 20)]], { durationMs: 480, holdMs: 200, decayMs: 110 }),
      ...stab(960, 0, [[strings('cellos_c2_tremolo_loud_01', 60)], [strings('cellos_b2_tremolo_loud_01', 30)], [strings('violas_f4_tremolo_loud_01', 80)], [strings('violins_b5_tremolo_loud_01', 40)], [strings('violins_c5_tremolo_loud_01', 40)]], { durationMs: 2000, fadeInMs: 3, holdMs: 70, decayMs: 800, fadeOutMs: 700 }),
      hit(3, stickDrum, { atMs: 960 }),
      hit(-3, [gong('gong_low_01', 0), gong('gong_low_02', 0)], { atMs: 960, durationMs: 2400 }),
    ],
    // Three blows on a grand piano's lowest octaves, the last with everything the player has.
    [
      ...stab(0, -5, [[piano('grand_c2_loud_01', 0)], [piano('grand_c3_loud_01', 0)], [piano('grand_g2_loud_01', 0, { pitch: 1 })]], { durationMs: 420, holdMs: 330, decayMs: 40, fadeOutMs: 60 }),
      ...stab(480, -5, [[piano('grand_c2_loud_01', 0)], [piano('grand_c3_loud_01', 0)], [piano('grand_g2_loud_01', 0, { pitch: 1 })]], { durationMs: 420, holdMs: 330, decayMs: 40, fadeOutMs: 60 }),
      ...stab(960, 0, [[piano('grand_c1_loud_01', 0, { pitch: 1 })], [piano('grand_c2_loud_01', 0, { pitch: 1 })], [piano('grand_c3_loud_01', 0, { pitch: 1 })], [piano('grand_g1_loud_01', 0)], [piano('grand_f3_loud_01', 0, { pitch: -1 })]], { durationMs: 2500, holdMs: 1200, decayMs: 600, fadeOutMs: 800 }),
      hit(-1, wideDrum, { atMs: 960 }),
    ],
  ] },
  'surprise-stab': { designs: [
    // The full orchestra jumps on one B flat chord and is gone.
    [
      ...stab(0, 0, [[brass('trombone_as2_blast_01', 40), brass('trombone_as2_blast_02', 60)], [brass('trombone_f3_blast_01', 10), brass('trombone_f3_blast_02', 50)], [brass('trombone_d4_blast_01', 30), brass('trombone_d4_blast_02', 20)], [brass('trumpet_as4_loud_01', 100)], [strings('violins_d6_stab_01', 60)]], { durationMs: 700, holdMs: 160, decayMs: 110 }),
      hit(-1, [timpani('timpani_as1_hard_01', 0)], { durationMs: 1000, holdMs: 140, decayMs: 200, fadeOutMs: 300 }),
      hit(-7, [cymbal('crash_choked_01', 0), cymbal('crash_choked_02', 0)], { durationMs: 700, fadeOutMs: 200, highpassHz: 300 }),
    ],
    // Violins and cellos spit out a sharp chord.
    [
      ...stab(0, 0, [[strings('violins_a4_stab_01', 60), strings('violins_c5_stab_01', 110)], [strings('violins_e5_stab_01', 20)], [strings('cellos_a3_stab_01', 60), strings('cellos_a3_stab_02', 60)], [strings('violins_g5_stab_01', 60)], stringLow.c2], { durationMs: 700, holdMs: 150, decayMs: 110 }),
      hit(-4, stickDrum, { durationMs: 600, holdMs: 50, decayMs: 110 }),
    ],
    // Horns shout a D minor chord on a drum.
    [
      ...stab(0, 0, [[brass('horn_a3_stab_01', 20), brass('horn_a3_stab_02', 10)], [brass('horn_d5_stab_01', 20)], [brass('horn_f3_stab_01', 60)], [brass('horn_d3_stab_01', 40)]], { durationMs: 700, holdMs: 180, decayMs: 110 }),
      hit(0, hardDrum, { durationMs: 900, holdMs: 60, decayMs: 160, fadeOutMs: 300 }),
    ],
  ] },
  'jumpscare': { designs: [
    // Violins, violas and trumpets a semitone apart at full force, a drum under them.
    [
      ...stab(0, -1, [[strings('violins_b5_tremolo_loud_01', 40, { pitch: 1 })], [strings('violins_d6_tremolo_loud_01', 60, { pitch: -1 })], [strings('violins_g5_tremolo_loud_01', 90)], [brass('trumpet_f5_loud_01', 120, { pitch: 1 })], [strings('violas_f4_tremolo_loud_01', 80)]], { durationMs: 1900, fadeInMs: 3, holdMs: 650, decayMs: 330, fadeOutMs: 600 }),
      hit(1, hardDrum),
      bigCrash(-4),
    ],
    // Metal shrieks on dry ice out of nowhere, a door crashes with it.
    [
      hit(0, [ice('saw_screech_01', 60), ice('metal_scream_02', 20)], { durationMs: 1400, fadeInMs: 2, holdMs: 500, decayMs: 280, fadeOutMs: 400, pan: 0.15 }),
      hit(-3, [ice('spoon_scream_01', 40), ice('saw_nerve_01', 200)], { durationMs: 1300, fadeInMs: 2, holdMs: 450, decayMs: 260, fadeOutMs: 400, pan: -0.25 }),
      hit(0, [room('big_door_slam_01', 5)]),
      hit(-1, stickDrum),
    ],
    // A bow torn across violin strings and a fist on the piano's low keys.
    [
      hit(0, [screech('violin_stab_harsh_01', 45)], { durationMs: 1300, fadeInMs: 1, holdMs: 400, decayMs: 260, fadeOutMs: 400 }),
      hit(-3, [screech('violin_screech_07', 180), screech('violin_screech_06', 500)], { durationMs: 700, fadeInMs: 4, holdMs: 300, decayMs: 200, pan: -0.3 }),
      hit(-1, [oldPiano('old_piano_bang_01', 6)], { durationMs: 2400 }),
      hit(-3, [piano('grand_c1_loud_01', 0)], { durationMs: 2200, pan: 0.2 }),
      hit(0, hardDrum),
      crack(-3),
    ],
    // The brass section shouts a cluster over lightning.
    [
      ...stab(0, 0, [[brass('trombone_f4_blast_01', 40), brass('trombone_f4_blast_02', 40)], [brass('trombone_d4_blast_02', 20, { pitch: 1 })], [brass('trumpet_ds4_loud_01', 300, { pitch: 1 })], [brass('trumpet_as4_loud_01', 150)], [brass('horn_a3_stab_01', 20)]], { durationMs: 1100, fadeInMs: 2, holdMs: 350, decayMs: 200, fadeOutMs: 300 }),
      hit(0, [lightning('lightning_strike_01', 1)], { durationMs: 2100, holdMs: 60, decayMs: 600 }),
      hit(-2, wideDrum),
    ],
  ] },
  'whoosh-boom': { designs: [
    // A church hall played backwards rushes in and a great drum lands in it.
    [
      suckTo(900, 900, { gainDb: -5, highpassHz: 90, pan: -0.5, panTo: 0 }, [room('concert_hall_burst_01', 30), room('chapel_burst_01', 45)]),
      all({ gainDb: -7, atMs: 250, durationMs: 700, fadeInMs: 350, fadeOutMs: 60, highpassHz: 100, pan: 0.6, panTo: 0, pitch: -2, pitchTo: 1 }, [fire('torch_swing_01', 0), fire('torch_swing_02', 0), fire('torch_swing_05', 0)]),
      hit(0, wideDrum, { atMs: 900 }),
      hit(-3, [room('church_burst_01', 0), room('church_burst_03', 0)], { atMs: 900, highpassHz: 140, durationMs: 1900 }),
    ],
    // A blanket thrown through the air, then a cannon.
    [
      all({ gainDb: -6, atMs: 120, durationMs: 800, fadeInMs: 500, fadeOutMs: 40, highpassHz: 80, pan: 0.6, panTo: -0.1, pitch: -5, pitchTo: -1 }, [air('wind_gust_short_01', 850)]),
      suckTo(900, 600, { gainDb: -7, highpassHz: 200 }, [cymbal('crash_wide_01', 30), cymbal('crash_wide_02', 30)]),
      hit(0, [room('cannon_shot_01', 6)], { atMs: 900, durationMs: 730, fadeOutMs: 320 }),
      hit(-1, hardDrum, { atMs: 900 }),
      hall(-5, { atMs: 900 }),
    ],
    // A jet of flame sweeps past and a steel door slams.
    [
      all({ gainDb: -5, atMs: 200, durationMs: 740, fadeInMs: 380, fadeOutMs: 50, highpassHz: 80, pan: -0.7, panTo: 0.1, pitch: -3, pitchTo: 1 }, [jet('hawk_jet_low_pass_01', 700)]),
      suckTo(900, 700, { gainDb: -6, highpassHz: 120 }, [room('bridge_burst_02', 25), room('church_burst_02', 30)]),
      hit(0, [room('big_door_slam_01', 5)], { atMs: 900, durationMs: 2500 }),
      hit(-2, hardDrum, { atMs: 900 }),
      crack(-3, { atMs: 900 }),
    ],
  ] },
  'stinger-horror': { designs: [
    // One high violin and the cellos a bad interval apart, a dark gong under them.
    [
      all({ gainDb: 0, durationMs: 2500, fadeInMs: 3, holdMs: 250, decayMs: 600, fadeOutMs: 900, pan: 0.2 }, [strings('solo_violin_g5_tremolo_loud_01', 60), strings('solo_violin_c6_tremolo_loud_01', 60, { pitch: -1 })]),
      all({ gainDb: -3, durationMs: 2500, fadeInMs: 3, holdMs: 250, decayMs: 600, fadeOutMs: 900, pan: -0.3 }, [strings('violins_d6_tremolo_loud_01', 60, { pitch: -1 }), strings('violas_f4_tremolo_loud_01', 80, { pitch: 1 })]),
      hit(-1, stringLow.c2, { durationMs: 1600 }),
      hit(0, [gong('gong_dark_01', 0), gong('gong_low_02', 0)], { durationMs: 3000, decayMs: 800, fadeOutMs: 1200 }),
    ],
    // The inside of a grand piano struck and scraped, cymbals moaning after it.
    [
      hit(0, [raw('bass_string_hit_01', 0), raw('bass_string_hit_03', 0), raw('bass_string_hit_02', 0)], { durationMs: 3000, decayMs: 800, fadeOutMs: 1200 }),
      hit(-3, [raw('inside_gliss_02', 0), raw('broken_piano_stab_01', 0, { durationMs: 1200, fadeOutMs: 400 })], { durationMs: 2600, pan: 0.25 }),
      hit(-9, [bowed('bowed_cymbal_hollow_01', 1500), bowed('bowed_cymbal_open_01', 700)], { durationMs: 2600, fadeInMs: 60, holdMs: 700, decayMs: 600, highpassHz: 150, pan: -0.3 }),
      hit(-2, wideDrum),
    ],
    // Metal crying on dry ice over two low trombones a semitone apart.
    [
      hit(0, [ice('metal_cry_01', 60), ice('saw_howl_01', 200), ice('strainer_omen_01', 200)], { durationMs: 1300, fadeInMs: 3, holdMs: 350, decayMs: 330, fadeOutMs: 500, pan: 0.2 }),
      crack(-4),
      hit(-1, [brass('trombone_as1_blast_01', 60), brass('trombone_as1_blast_02', 60)], { durationMs: 1700, holdMs: 200, decayMs: 350 }),
      hit(-3, [brass('trombone_cs2_long_01', 30, { pitch: -2 })], { durationMs: 1700, holdMs: 200, decayMs: 350, pan: -0.3 }),
      hit(1, hardDrum),
      hall(-6),
    ],
  ] },
  'stinger-soft': { designs: [
    // Four vibraphone notes rolled upward.
    rolled([[0, -2, [chime('vibes_c4_01', 0)]], [42, -3, [chime('vibes_g4_01', 0)]], [85, -2, [chime('vibes_b4_01', 0)]], [131, 0, [chime('vibes_d5_01', 0), chime('vibes_e6_01', 0)]]]),
    // A harp, a low string and three above it, left to ring.
    rolled([[0, 0, [harp('harp_a2_01', 0)]], [55, -3, [harp('harp_e3_01', 0)]], [106, -2, [harp('harp_c5_01', 0), harp('harp_b3_01', 0)]], [160, -1, [harp('harp_e5_01', 0), harp('harp_g5_01', 0)]]]),
    // Soft hands on a grand piano, a dark open chord.
    rolled([[0, 0, [piano('grand_c1_soft_01', 0)]], [6, -5, [piano('grand_g4_soft_01', 0)]], [11, -4, [piano('grand_b4_soft_01', 0)]], [9, -4, [piano('grand_e4_soft_01', 0)]], [14, -6, [piano('grand_d5_soft_01', 0)]]], { durationMs: 3000, decayMs: 900 }),
    // Hand chimes, an open A minor.
    rolled([[0, -1, [chime('hand_chime_c4_01', 0), chime('hand_chime_e4_01', 0)]], [60, -2, [chime('hand_chime_a5_01', 0)]], [121, -1, [chime('hand_chime_e5_01', 0)]], [180, -2, [chime('hand_chime_c6_01', 0), chime('hand_chime_e6_01', 0)]]]),
  ] },
  'logo-sting': { designs: [
    // Vibraphone, a bright open chord with the accent on its top note.
    rolled([[0, -5, [chime('vibes_c4_01', 0)]], [62, -5, [chime('vibes_g4_01', 0)]], [123, -4, [chime('vibes_d5_01', 0)]], [190, 0, [chime('vibes_e6_01', 0)]], [193, -3, [chime('vibes_b4_01', 0)]]]),
    // A grand piano: low octave first, then the whole hand.
    [
      ...rolled([[0, -5, [piano('grand_c2_loud_01', 0)]], [95, -6, [piano('grand_g2_loud_01', 0)]], [190, 0, [piano('grand_e4_loud_01', 0)]], [194, -1, [piano('grand_g4_loud_01', 0)]], [198, 0, [piano('grand_b4_loud_01', 0), piano('grand_c4_loud_01', 0)]], [192, -3, [piano('grand_c3_loud_01', 0)]]]),
    ],
    // A harp sweeping up G major in a fifth of a second.
    rolled([[0, -4, [harp('harp_g3_01', 0)]], [40, -4, [harp('harp_b3_01', 0)]], [81, -4, [harp('harp_d4_01', 0)]], [119, -3, [harp('harp_g5_01', 0)]], [157, -2, [harp('harp_b5_01', 0)]], [195, 0, [harp('harp_d6_01', 0)]]]),
    // Soft hands high on the piano, a warm ninth chord.
    rolled([[0, -5, [piano('grand_c4_soft_01', 0)]], [66, -4, [piano('grand_g4_soft_01', 0)]], [128, -3, [piano('grand_d5_soft_01', 0)]], [190, 0, [piano('grand_g6_soft_01', 0), piano('grand_c6_soft_01', 0)]], [195, -2, [piano('grand_e4_soft_01', 0)]]]),
    // Hand chimes, two and then three together.
    rolled([[0, -3, [chime('hand_chime_c4_01', 0)]], [96, -3, [chime('hand_chime_c5_01', 0)]], [190, 0, [chime('hand_chime_e5_01', 0)]], [194, -2, [chime('hand_chime_a5_01', 0)]], [198, -2, [chime('hand_chime_e6_01', 0)]]]),
  ] },
  'riser-heartbeat': { designs: [
    // A heart that starts to race while low strings and a drum roll come up.
    [
      ...rush(3850, 0, 880, 330, 8, -6, -3, heartPair, { durationMs: 520, fadeOutMs: 200, end: 4000 }),
      pull(4000, 0, [room('church_burst_01', 0), room('bridge_burst_02', 0)]),
      climb(4000, -5, 0, 0, [strings('contrabass_e1_tremolo_loud_01', 650), strings('contrabass_c2_tremolo_loud_01', 650)]),
      climb(4000, -5, 0.3, 900, [strings('violins_g5_tremolo_loud_01', 650), strings('violins_b5_tremolo_loud_01', 650)]),
      roll(4000, -4, 0, 'bassDrum'),
    ],
    // The same fear with moaning metal and a gong roll.
    [
      ...rush(3850, 0, 960, 300, 8, -6, -3, heartPair.toReversed(), { durationMs: 520, fadeOutMs: 200, end: 4000 }),
      climb(4000, -6, -0.2, 300, [ice('saw_moan_low_01', 200), ice('saw_growl_01', 0)]),
      roll(4000, -5, 0.2, 'gong'),
      pull(4000, -1, backCrash),
    ],
    // Heartbeats under a cymbal swell and breathing air.
    [
      ...rush(3850, 0, 800, 360, 8, -5, -3, heartPair.map(l => ({ ...l, pitch: -0.8 })), { durationMs: 520, fadeOutMs: 200, end: 4000 }),
      roll(4000, -5, -0.2, 'bigCymbal'),
      climb(4000, -5, 0.1, 0, [strings('cellos_c2_tremolo_loud_01', 650), strings('cellos_e2_tremolo_loud_01', 650)]),
      suckTo(4000, 1900, { gainDb: 0, fadeInMs: 1200, highpassHz: 80 }, [room('church_burst_01', 0), room('church_burst_03', 0)]),
    ],
  ] },
  'riser-ticking': { designs: [
    // A wall clock ticking faster and faster over trembling violins.
    [
      ...rush(3440, 0, 420, 62, 17, -4, 0, wallTicks, { durationMs: 160, fadeOutMs: 60, end: 3510 }),
      climb(3500, -6, 0.2, 0, [strings('violins_d6_tremolo_loud_01', 650), strings('violins_b5_tremolo_loud_01', 650)]),
      climb(3500, -6, -0.2, 0, [strings('cellos_b2_tremolo_loud_01', 650), strings('cellos_e2_tremolo_loud_01', 650)]),
      pull(3500, -1, backCrash),
    ],
    // A metronome running away, low strings and a cymbal.
    [
      ...rush(3440, 0, 460, 70, 16, -4, 0, metronome, { durationMs: 140, fadeOutMs: 60, end: 3510 }),
      climb(3500, -5, 0, 0, [strings('contrabass_c2_tremolo_loud_01', 650), strings('contrabass_e1_tremolo_loud_01', 650)]),
      roll(3500, -5, 0.2, 'bigCymbal'),
      pull(3500, -1, backCrash),
    ],
    // A pendulum clock, screeching bowed metal and a gong.
    [
      ...rush(3440, 0, 440, 66, 16, -3, 0, pendulumTicks, { durationMs: 170, fadeOutMs: 70, end: 3510 }),
      climb(3500, -7, -0.2, 500, [ice('saw_ghost_01', 200), ice('saw_strain_01', 200)]),
      roll(3500, -5, 0.1, 'gong'),
      pull(3500, -1, [room('church_burst_01', 0), room('church_burst_03', 0)]),
    ],
  ] },
  'riser-bells': { designs: [
    // Church tubes played backwards, bar chimes running up through them.
    [
      suckTo(3000, 3000, { gainDb: 0, fadeInMs: 1600, pan: -0.25 }, [bell('tubular_c4_loud_01', 0), bell('tubular_c5_loud_01', 0)]),
      suckTo(3000, 2600, { gainDb: -3, fadeInMs: 1600, pan: 0.3 }, [bell('tubular_g4_loud_01', 0), bell('tubular_e4_loud_01', 0)]),
      climb(3000, -7, 0.1, 400, [bell('bar_chimes_up_01', 0), bell('bar_chimes_up_quick_01', 0)], { highpassHz: 400 }),
      pull(3000, -7, backCrash, { highpassHz: 300 }),
    ],
    // A glockenspiel hammering faster and faster into a cymbal.
    [
      ...rush(2960, 0, 300, 58, 20, -9, -3, [chime('glock_g5_01', 0), chime('glock_c6_01', 0), chime('glock_g6_01', 0), chime('glock_c7_01', 0)], { durationMs: 900, holdMs: 40, decayMs: 200, fadeOutMs: 300, end: 3012 }),
      roll(3000, -3, 0, 'cymbal'),
      suckTo(3000, 2400, { gainDb: -2, fadeInMs: 1500 }, [chime('hand_chime_c5_01', 0), chime('hand_chime_c6_01', 0)]),
      suckTo(3000, 2200, { gainDb: -3, fadeInMs: 1500, pan: -0.3 }, [chime('hand_chime_e5_01', 0), chime('hand_chime_e4_01', 0)]),
    ],
    // A bell tree and bowed vibraphone bars, all pulled backwards.
    [
      suckTo(3000, 2200, { gainDb: -2, fadeInMs: 1300, pan: 0.2 }, [bell('bell_tree_01', 0), bell('bell_tree_02', 0, { durationMs: 2000, atMs: 1000 })]),
      climb(3000, -2, -0.3, 0, [bell('bowed_vibes_a5_01', 200), bell('bowed_vibes_e6_01', 200)]),
      climb(3000, -4, 0.3, 500, [bell('bowed_vibes_d5_01', 200), bell('bowed_vibes_e4_01', 200)]),
      suckTo(3000, 2800, { gainDb: -1, fadeInMs: 1600 }, [bell('tubular_d5_loud_01', 0), bell('tubular_a4_loud_01', 0)]),
      pull(3000, -7, backCrash, { highpassHz: 300 }),
    ],
  ] },
  'riser-voices': { designs: [
    // A choir sliding upward together.
    [
      all({ gainDb: 0, atMs: 0, durationMs: 3010, fadeInMs: 2600, fadeOutMs: 14, highpassHz: 80 }, [voice('choir_rise_01', 1850), voice('choir_rise_01', 1800, { pitch: 0.8 })]),
      pull(3000, -3, backCrash, { highpassHz: 250 }),
      roll(3000, -7, 0.2, 'cymbal'),
    ],
    // Women holding a chord that grows, whispers closing in.
    [
      climb(3000, -1, -0.15, 0, [voice('women_chord_02', 600), voice('women_chord_03', 700), voice('women_chord_01', 2200)], { highpassHz: 90 }),
      climb(3000, -7, 0.6, 500, [whisper('whispering_group_01', 200), whisper('whispering_group_02', 200)], { highpassHz: 200 }),
      suckTo(3000, 2000, { gainDb: -2, fadeInMs: 1300, highpassHz: 90 }, [room('chapel_burst_01', 18), room('concert_hall_burst_01', 0, { durationMs: 1700, atMs: 1300 })]),
    ],
    // Throat singing pushed louder and louder, a high voice above it.
    [
      climb(3000, -4, 0, 0, [voice('throat_drone_01', 1200), voice('throat_drone_01', 2400, { pitch: -0.6 })]),
      climb(3000, -9, 0.3, 900, [voice('high_chant_01', 1700, { pitch: -0.4 })], { highpassHz: 150 }),
      roll(3000, -7, -0.2, 'gong'),
      pull(3000, -3, backCrash),
    ],
  ] },
  'swell-strings': { designs: [
    // D minor, cellos to violins.
    [
      swell(2000, 1000, -2, -0.35, [strings('cellos_d3_long_loud_01', 250)]),
      swell(2000, 1000, -3, -0.15, [strings('cellos_a3_long_loud_01', 250)]),
      swell(2000, 1000, -2, 0.2, [strings('violas_f4_long_loud_01', 250)]),
      swell(2000, 1000, -2, 0.35, [strings('violas_a4_long_loud_01', 250), strings('violins_a4_long_loud_01', 250)]),
      swell(2000, 1000, -1, -0.45, [strings('violins_d6_long_loud_01', 250)]),
    ],
    // C major with everyone, from the basses up.
    [
      swell(2000, 1000, -1, 0.25, [strings('contrabass_c2_long_loud_01', 250), strings('cellos_c2_long_loud_01', 250)]),
      swell(2000, 1000, -3, -0.25, [strings('cellos_g2_long_loud_01', 250)]),
      swell(2000, 1000, -2, 0.35, [strings('cellos_e4_long_loud_01', 250)]),
      swell(2000, 1000, -1, -0.4, [strings('violins_g5_long_loud_01', 250)]),
      swell(2000, 1000, -2, 0.1, [strings('violins_c5_long_loud_01', 250), strings('violins_e5_long_loud_01', 250)]),
    ],
    // E minor, all bows trembling.
    [
      swell(2000, 1000, -1, 0.3, [strings('cellos_e2_tremolo_loud_01', 650)]),
      swell(2000, 1000, -3, -0.2, [strings('cellos_b2_tremolo_loud_01', 650)]),
      swell(2000, 1000, -2, 0.4, [strings('violas_g3_tremolo_loud_01', 650)]),
      swell(2000, 1000, -2, -0.4, [strings('violins_e5_tremolo_loud_01', 650), strings('violins_g5_tremolo_loud_01', 650)]),
      swell(2000, 1000, -3, 0.1, [strings('violins_b5_tremolo_loud_01', 650)]),
    ],
  ] },
  'swell-brass': { designs: [
    // Trombones on F minor, a cymbal opening with them.
    [ brassSwell(2000, 0, 0, 'f2'), brassSwell(2000, -2, -0.4, 'c4'), brassSwell(2000, -2, 0.4, 'gs3'), brassSwell(2000, -3, 0.15, 'f3'), roll(2000, -7, 0, 'cymbal', { fadeOutMs: 40, highpassHz: 300 }) ],
    // French horns alone, C over F.
    [ swell(2000, 800, 0, -0.3, [brass('horn_f3_loud_01', 250)]), swell(2000, 800, -1, 0.3, [brass('horn_a3_loud_01', 250)]), swell(2000, 800, -1, 0, [brass('horn_c4_loud_01', 250)]), swell(2000, 800, -2, 0.1, [brass('horn_c2_loud_01', 250)]) ],
    // Trumpets on top, a tuba far below.
    [ swell(2000, 800, 0, -0.35, [brass('trumpet_d5_loud_01', 250)]), swell(2000, 800, -2, 0.35, [brass('trumpet_as4_loud_01', 250)]), swell(2000, 800, -2, 0.1, [brass('trumpet_f5_loud_01', 250), brass('trumpet_f3_loud_01', 250)]), swell(2000, 800, 0, 0, [brass('tuba_as1_loud_01', 250), brass('tuba_as2_loud_01', 250)]) ],
    // Trombones on A flat major, a gong swelling under them.
    [ brassSwell(2000, 0, 0.1, 'gs2'), brassSwell(2000, -2, -0.4, 'ds4'), brassSwell(2000, -2, 0.4, 'c4'), brassSwell(2000, -3, -0.15, 'ds3'), roll(2000, -4, 0, 'gong', { fadeOutMs: 40 }) ],
  ] },
  'choir-heavenly': { designs: [
    // Clear girls' voices building a B major chord, one soprano floating above them.
    [
      swell(1000, 2300, 0, 0.05, [voice('girl_ooh_fs4_01', 250), voice('girl_ooh_fs4_01', 700)], { pitch: 0.23, holdMs: 1000, decayMs: 1100, highpassHz: 200 }),
      swell(1050, 2250, -3, -0.45, [voice('girl_ooh_fs4_01', 500), voice('girl_ooh_fs4_01', 100)], { pitch: 5.23, holdMs: 1000, decayMs: 1100, highpassHz: 200 }),
      swell(1100, 2200, -8, 0.5, [voice('girl_ooh_fs4_01', 300)], { pitch: 9.1, holdMs: 1000, decayMs: 1000, highpassHz: 200 }),
      swell(1000, 2300, -6, -0.2, [voice('women_chord_01', 300)], { holdMs: 1000, decayMs: 1100, highpassHz: 220 }),
      swell(1100, 2100, -13, 0.25, [voice('soprano_high_note_01', 200), voice('soprano_high_note_01', 1500)], { pitch: -1.45, holdMs: 1100, decayMs: 900, highpassHz: 500 }),
    ],
    // Women's voices on a major chord, wet glasses singing with them.
    [
      swell(1000, 2300, 0, -0.1, [voice('women_chord_03', 300), voice('women_chord_01', 2100)], { holdMs: 1000, decayMs: 1100, highpassHz: 90 }),
      swell(1000, 2300, -12, 0.35, [chime('wine_glass_fs5_01', 300, { pitch: 0.2 }), chime('wine_glass_ds5_01', 300, { pitch: -0.4 })], { holdMs: 1000, decayMs: 1100 }),
      swell(1000, 2300, -7, 0.4, [voice('women_chord_01', 300)], { holdMs: 1000, decayMs: 1100, highpassHz: 90 }),
    ],
    // The same kind of chord a little higher, with a harp opening it.
    [
      swell(1000, 2300, -2, 0.5, [voice('women_chord_02', 1000)], { pitch: 0.35, holdMs: 1000, decayMs: 1100, highpassHz: 90 }),
      swell(1000, 2300, 0, -0.4, [voice('women_chord_02', 200)], { pitch: 0.35, holdMs: 1000, decayMs: 1100, highpassHz: 90 }),
      ...rolled([[60, -15, [harp('harp_c5_01', 0)]], [190, -14, [harp('harp_e5_01', 0)]], [330, -14, [harp('harp_c5_01', 0, { pitch: 0.12 })]]]),
    ],
  ] },
  'reverse-bell': { designs: [
    // Church tubes, two notes of one chord.
    [ back(1500, 0, -0.2, [bell('tubular_c4_loud_01', 0), bell('tubular_f4_loud_01', 0)]), back(1500, -3, 0.25, [bell('tubular_c5_loud_01', 0)]) ],
    // Hand chimes.
    [ back(1500, 0, 0.2, [chime('hand_chime_a5_01', 0), chime('hand_chime_c6_01', 0)]), back(1500, -2, -0.25, [chime('hand_chime_e5_01', 0)]), back(1500, -2, 0, [chime('hand_chime_c5_01', 0), chime('hand_chime_c4_01', 0)]) ],
    // One big iron bell.
    [ back(1500, 0, 0, [churchBell('deep_bell_01', 3), churchBell('iron_bell_01', 8), churchBell('toll_bell_single_01', 6)]) ],
    // A pair of small brass handbells.
    [ back(1500, 0, -0.2, [handbell('handbell_c1', 5), handbell('handbell_e1', 5)]), back(1500, -2, 0.25, [handbell('handbell_g1', 5)]) ],
  ] },
  'reverse-piano': { designs: [
    // A big low C chord.
    [ back(1500, 0, -0.25, [piano('grand_c2_loud_01', 0), piano('grand_c1_loud_01', 0)]), back(1500, -1, 0.25, [piano('grand_g2_loud_01', 0)]), back(1500, -1, 0, [piano('grand_e4_loud_01', 0), piano('grand_c4_loud_01', 0)]), back(1500, -2, 0.1, [piano('grand_g4_loud_01', 0)]) ],
    // Soft hands in the middle, E minor.
    [ back(1500, 0, 0.2, [piano('grand_b4_soft_01', 0)]), back(1500, 0, -0.2, [piano('grand_g4_soft_01', 0)]), back(1500, 0, 0, [piano('grand_e4_soft_01', 0)]), back(1500, -2, 0.35, [piano('grand_d5_soft_01', 0)]) ],
    // The strings inside the piano.
    [ back(1500, 0, -0.15, [raw('inside_gliss_02', 0), raw('inside_gliss_01', 0)]), back(1500, -2, 0.2, [raw('bass_string_hit_01', 0), raw('bass_string_hit_03', 0)]) ],
    // High and glassy, A minor.
    [ back(1500, 0, 0.25, [piano('grand_a5_soft_01', 0)]), back(1500, -1, -0.25, [piano('grand_c6_soft_01', 0)]), back(1500, -2, 0, [piano('grand_a3_loud_01', 0)]), back(1500, -3, 0.1, [piano('grand_e4_soft_01', 0)]) ],
  ] },
  'reverse-glass': { designs: [
    // A window pane pulls itself together.
    [ back(1000, 4, -0.15, smash, { fadeInMs: 990 }), back(1000, 0, 0.5, smash.toReversed(), { highpassHz: 1500, fadeInMs: 990 }) ],
    // A big window indoors, with the room.
    [ back(1000, 0, 0.1, [glass('pane_smash_01', 0), pane('window_smash_indoors_01', 0)], { fadeInMs: 990 }), back(1000, -6, -0.5, [pane('window_smash_indoors_03', 0), pane('window_smash_indoors_02', 0)], { highpassHz: 900, fadeInMs: 990 }) ],
    // Knocked-out glass and falling splinters.
    [ back(1000, 0, 0, [window('window_smash_a_01', 6), window('window_smash_c_01', 6), window('window_smash_b_01', 6), window('window_smash_e_01', 6)], { fadeInMs: 990 }), back(1000, -5, 0.45, [window('window_smash_e_01', 6), window('window_smash_b_01', 6), window('window_smash_a_01', 6)], { highpassHz: 1500, fadeInMs: 990 }) ],
  ] },
  'reverse-voice': { designs: [
    // A choir breathing in its chord.
    [ back(1400, 0, 0, [voice('choir_chord_swell_01', 850), voice('choir_chord_swell_01', 850, { pitch: -0.9 })], { highpassHz: 90 }) ],
    // Whispered nonsense, backwards.
    [ back(1400, 0, -0.35, [whisper('gibberish_whisper_07', 0, { gainDb: 2 }), whisper('gibberish_whisper_01', 100, { gainDb: 4 })], { highpassHz: 180 }), back(1400, -4, 0.45, [whisper('whispering_group_01', 300), whisper('whispering_group_02', 300)], { highpassHz: 180 }) ],
    // Women singing a chord that is sucked away.
    [ back(1400, 0, -0.2, [voice('women_chord_01', 300), voice('women_chord_03', 300)], { highpassHz: 90, fadeInMs: 1300 }), back(1400, -9, 0.4, [whisper('gibberish_whisper_04', 0, { durationMs: 740, atMs: 660, fadeInMs: 500 })], { highpassHz: 300 }) ],
    // A long note from one singer and her room.
    [ back(1400, 0, 0.1, [voice('high_chant_01', 1500), voice('throat_drone_01', 700)], { highpassHz: 120, fadeInMs: 1300 }), back(1400, -9, -0.3, [cymbal('crash_wide_01', 14), cymbal('crash_wide_02', 14)], { highpassHz: 800 }) ],
  ] },
  'reverse-swish': { designs: [
    // A cane swung through the air, backwards.
    [ all({ reverse: true, durationMs: 330, atMs: 0, fadeInMs: 150, fadeOutMs: 6, highpassHz: 150, pan: -0.6, panTo: 0.3 }, cane.map(l => ({ ...l, startMs: 214 }))) ],
    // A leather jacket, backwards.
    [ all({ reverse: true, durationMs: 330, fadeInMs: 150, fadeOutMs: 6, highpassHz: 90, pan: 0.6, panTo: -0.3 }, [wrap('jacket_swing_05', 326, { gainDb: 4 }), wrap('jacket_swing_02', 370, { gainDb: 4 }), wrap('shirt_swish_01', 366, { gainDb: 4 })]) ],
    // A bamboo stick, backwards.
    [ all({ reverse: true, durationMs: 330, fadeInMs: 140, fadeOutMs: 6, highpassHz: 150, pan: -0.5, panTo: 0.5 }, [swish('bamboo_swish_01', 160, { gainDb: 3 }), swish('bamboo_swish_03', 168, { gainDb: 3 })]) ],
    // A cymbal choked, backwards.
    [ all({ reverse: true, durationMs: 330, fadeInMs: 220, fadeOutMs: 6, highpassHz: 300, pan: 0.5, panTo: -0.1 }, [cymbal('crash_choked_01', 8), cymbal('crash_choked_02', 8)]) ],
  ] },
  'shimmer': { designs: [
    // A hand run along hanging bar chimes.
    [ glow(450, 1900, 0, -0.3, [bell('bar_chimes_up_quick_01', 0), bell('bar_chimes_down_01', 0)], { panTo: 0.3, highpassHz: 300 }) ],
    // Glockenspiel and hand chimes scattered over one chord.
    [
      ...[[0, 'glock_g5_01'], [70, 'glock_c6_01'], [130, 'hand_chime_e6_01'], [200, 'glock_g6_01'], [265, 'hand_chime_c7_01'], [330, 'glock_c7_01'], [420, 'glock_g6_01'], [515, 'hand_chime_e6_01'], [640, 'glock_c7_01']].map(([at, name], i) => all({ atMs: [at, at + 14], gainDb: [-6, -4, -4, -2, -1, 0, -3, -5, -7][i], pan: [-0.5, 0.4, -0.2, 0.5, -0.4, 0.1, 0.4, -0.5, 0.2][i], durationMs: 1700, holdMs: 40, decayMs: 420, fadeOutMs: 700 }, [chime(name, 0)])),
    ],
    // A bell tree under a cymbal sung with a bow.
    [ glow(450, 1700, 0, 0.3, [bell('bell_tree_02', 0), bell('bell_tree_01', 200)], { panTo: -0.3, highpassHz: 300 }), glow(450, 1800, -9, -0.3, [bowed('bowed_cymbal_bright_01', 1500), bowed('bowed_cymbal_short_01', 90)], { highpassHz: 800 }) ],
    // Small metal chimes stirred by the wind.
    [ glow(450, 1800, 0, -0.35, [wind('small_metal_chimes_01', 4300), wind('small_metal_chimes_01', 6100)], { highpassHz: 500, panTo: 0.35 }), glow(450, 1700, -5, 0.4, [triangle('triangle_studio_01', 0), triangle('triangle_orchestra_01', 0)], { fadeInMs: 0, atMs: 440, durationMs: 1700, holdMs: 20 }) ],
  ] },
  'light-leak': { designs: [
    // A soft sweep of air and flame, two bowed metal bars glowing in it.
    [ all({ gainDb: 0, atMs: 170, durationMs: 800, fadeInMs: 380, holdMs: 430, decayMs: 160, fadeOutMs: 250, pan: -0.5, panTo: 0.4, highpassHz: 90, pitch: -5 }, [swipe('hand_swipe_01', 0)]), all({ gainDb: -7, atMs: 290, durationMs: 700, fadeInMs: 250, fadeOutMs: 350, highpassHz: 90, pitch: -3 }, [fire('alcohol_flame_01', 0), fire('alcohol_flame_03', 0)]), glow(600, 1100, -8, 0.3, [bell('bowed_vibes_e6_01', 300)]), glow(600, 1100, -7, -0.3, [bell('bowed_vibes_a5_01', 300), bell('bowed_vibes_g4_01', 300)]), glow(600, 1100, -6, 0, [bowed('bowed_cymbal_bright_01', 1400), bowed('bowed_cymbal_short_01', 100)], { highpassHz: 900 }) ],
    // Air over a cymbal played with a bow.
    [ glow(600, 1000, 0, 0.5, [blown('blown_swoosh_01', 250)], { panTo: -0.4, highpassHz: 90 }), glow(600, 1100, -5, -0.2, [bowed('bowed_cymbal_open_01', 850), bowed('bowed_cymbal_bright_01', 1400)], { highpassHz: 500 }) ],
    // A cymbal opening like a lens flare, film ticking behind it.
    [ suckTo(600, 600, { gainDb: -4, fadeInMs: 590, highpassHz: 300, pan: -0.3 }, [cymbal('crash_mallet_01', 60), cymbal('crash_mallet_02', 60)]), hit(1, [cymbal('crash_mallet_02', 40), cymbal('crash_mallet_01', 40)], { atMs: 598, fadeInMs: 2, durationMs: 1100, holdMs: 20, decayMs: 260, fadeOutMs: 400, highpassHz: 300, pan: 0.2 }), glow(600, 700, -10, 0.4, [film('film_projector_8mm_01', 200), film('super8_projector_02', 200)], { highpassHz: 300 }) ],
  ] },
  'flashback': { designs: [
    // A piano chord pulled backwards into a camera flash.
    [
      back(1200, -2, -0.25, [piano('grand_c2_loud_01', 0), piano('grand_c3_loud_01', 0)]), back(1200, -3, 0.25, [piano('grand_g4_loud_01', 0)]), back(1200, -3, 0, [piano('grand_e4_loud_01', 0), piano('grand_c4_loud_01', 0)]),
      hit(0, [flash('flash_pop_01', 5), flash('flash_pop_02', 0)], { atMs: 1200, durationMs: 140, fadeOutMs: 80 }),
      hall(-3, { atMs: 1200, durationMs: 1300, decayMs: 300, holdMs: 40 }), 
    ],
    // Whispers rush in, a flash, bowed bars ringing after it.
    [
      back(1200, -2, -0.4, [whisper('gibberish_whisper_07', 100), whisper('gibberish_whisper_01', 100)], { highpassHz: 180 }), back(1200, -3, 0.3, backCrash, { highpassHz: 300 }),
      hit(0, [flash('flash_pop_03', 0), flash('flash_pop_04', 0)], { atMs: 1200, durationMs: 140, fadeOutMs: 80 }),
      crack(-1, { atMs: 1200, durationMs: 900, decayMs: 200, highpassHz: 300 }),
      hit(-13, [bell('bowed_vibes_a5_01', 400)], { atMs: 1200, fadeInMs: 60, durationMs: 1300, holdMs: 60, decayMs: 280 }), hit(-13, [bell('bowed_vibes_d5_01', 400)], { atMs: 1200, fadeInMs: 60, durationMs: 1300, holdMs: 60, decayMs: 280 }),
    ],
    // An old film projector stutters, light swells up and bursts.
    [
      glow(1200, 120, -6, -0.2, [projector('projector_16mm_01', 1500), projector('projector_16mm_01', 4500)], { highpassHz: 150, fadeOutMs: 100, pitch: -3, pitchTo: 3 }),
      back(1200, 0, 0.2, [cymbal('crash_big_02', 26), cymbal('crash_wide_02', 14)], { highpassHz: 200 }),
      hit(0, [flash('flash_pop_02', 0), flash('flash_pop_04', 0)], { atMs: 1200, durationMs: 140, fadeOutMs: 80 }),
      hall(-1, { atMs: 1200, durationMs: 1300, decayMs: 300, holdMs: 40 }),
    ],
  ] },
  'slow-motion-in': { designs: [
    // A rush of air and a cymbal, both dragged down.
    [
      sink(0, -0.5, [jet('hawk_jet_low_pass_01', 1450)], { panTo: 0.3, pitch: 2, pitchTo: -11, highpassHz: 60 }),
      sink(-3, 0.2, [cymbal('crash_big_01', 0), cymbal('crash_loose_01', 0)], { fadeInMs: 40, pitchTo: -14 }),
    ],
    // A fan losing its speed over trembling basses.
    [
      sink(0, 0.4, [blown('fan_slowing_02', 150), blown('fan_slowing_02', 600)], { panTo: -0.3, pitch: 2, pitchTo: -9, highpassHz: 60 }),
      sink(-1, -0.2, [strings('contrabass_c2_tremolo_loud_01', 60), strings('contrabass_e1_tremolo_loud_01', 60)], { pitchTo: -9 }),
      sink(-6, 0, [strings('violins_d6_tremolo_loud_01', 60), strings('violins_g5_tremolo_loud_01', 60)], { pitchTo: -12 }),
    ],
    // A piano chord sinking like a stopped record.
    [
      sink(0, -0.25, [piano('grand_c3_loud_01', 0)], { fadeInMs: 1 }), sink(-1, 0.25, [piano('grand_g4_loud_01', 0)], { fadeInMs: 1 }), sink(-1, 0, [piano('grand_e4_loud_01', 0), piano('grand_c4_loud_01', 0)], { fadeInMs: 1 }),
      sink(-5, 0.1, [cymbal('crash_wide_01', 0), cymbal('crash_wide_02', 0)], { fadeInMs: 1, highpassHz: 200 }),
    ],
    // A gong whose note falls away under your feet.
    [
      sink(0, 0, [gong('gong_dark_01', 0), gong('gong_low_01', 0)], { fadeInMs: 1, pitchTo: -9 }),
      sink(-3, 0.4, [gust('window_gust_01', 2800), gust('window_gust_02', 3600)], { panTo: -0.4, pitch: 3, pitchTo: -10, highpassHz: 90 }),
    ],
  ] },
  'slow-motion-out': { designs: [
    // Air and a cymbal wind back up to speed and snap.
    [
      spool(1500, 60, 0, 0.5, [jet('hawk_jet_low_pass_01', 700)], { panTo: -0.2, pitch: -11, pitchTo: 2 }),
      back(1500, -2, -0.2, backCrash, { pitch: -12, pitchTo: 0, highpassHz: 60 }),
    ],
    // A fan and the strings spin up together.
    [
      spool(1500, 60, 0, -0.4, [blown('fan_slowing_02', 100), blown('fan_slowing_02', 700)], { reverse: true, panTo: 0.3, pitch: -10, pitchTo: 3 }),
      spool(1500, 60, -2, 0.2, [strings('cellos_c2_tremolo_loud_01', 650), strings('cellos_e2_tremolo_loud_01', 650)], { pitch: -10, pitchTo: 0, highpassHz: 50 }),
      back(1500, -5, 0, backCrash, { highpassHz: 300 }),
    ],
    // A piano chord dragged backwards up to its own attack.
    [
      back(1500, 0, -0.25, [piano('grand_c3_loud_01', 0)], { pitch: -10, pitchTo: 0 }), back(1500, -1, 0.25, [piano('grand_g4_loud_01', 0)], { pitch: -10, pitchTo: 0 }), back(1500, -1, 0, [piano('grand_e4_loud_01', 0), piano('grand_c4_loud_01', 0)], { pitch: -10, pitchTo: 0 }),
      back(1500, -5, 0.1, [cymbal('crash_wide_01', 14), cymbal('crash_wide_02', 14)], { pitch: -8, pitchTo: 0, highpassHz: 200 }),
    ],
  ] },
  'speed-ramp': { designs: [
    // A film projector racing away in a gust of air.
    [
      spool(900, 220, 0, -0.5, [projector('projector_16mm_01', 1200), projector('projector_16mm_01', 4200)], { panTo: 0.4, pitch: -9, pitchTo: 8, highpassHz: 180 }),
      spool(900, 220, 0, 0.3, [gust('window_gust_01', 2600), gust('window_gust_02', 3500)], { panTo: -0.3, pitch: -9, pitchTo: 5 }),
      suckTo(900, 700, { gainDb: 1, fadeInMs: 600, highpassHz: 90 }, [room('church_burst_02', 30), room('chapel_burst_01', 40)]),
    ],
    // A cane swung faster and faster.
    [
      ...rush(770, 0, 150, 52, 10, -14, -3, cane.map(l => ({ ...l, startMs: 90 })), { durationMs: 300, fadeInMs: 60, fadeOutMs: 100, highpassHz: 350 }),
      spool(860, 220, 0, -0.4, [blown('blown_swoosh_01', 0)], { panTo: 0.4, pitch: -1, pitchTo: 3, highpassHz: 90 }),
      suckTo(900, 700, { gainDb: 0, fadeInMs: 600, highpassHz: 250 }, [cymbal('crash_wide_01', 30), cymbal('crash_mallet_01', 60)]),
    ],
    // Tape spooling up to full speed.
    [
      spool(900, 200, 0, 0.5, [tapes('reel_to_reel_rewind_02', 300), tapes('reel_to_reel_rewind_01', 300)], { panTo: -0.4, pitch: -12, pitchTo: 4, highpassHz: 120 }),
      spool(900, 220, -2, -0.3, [jet('hawk_jet_low_pass_01', 900)], { panTo: 0.3, pitch: -8, pitchTo: 5 }),
      suckTo(900, 700, { gainDb: 0, fadeInMs: 600, highpassHz: 200 }, backCrash),
    ],
  ] },
  'time-freeze': { designs: [
    // Air is sucked in, a clock ticks once, two metal bars keep humming.
    [
      back(500, -2, -0.4, backCrash, { panTo: 0, highpassHz: 150 }),
      hit(0, wallTicks.map(l => ({ ...l, startMs: l.startMs + 4 })), { atMs: 500, durationMs: 200, fadeOutMs: 100 }),
      crack(-5, { atMs: 500, durationMs: 260, decayMs: 60 }),
      hit(-13, [bell('bowed_vibes_a5_01', 500), bell('bowed_vibes_d5_01', 500)], { atMs: 500, fadeInMs: 30, durationMs: 1700, holdMs: 150, decayMs: 400, pan: -0.3 }),
      hit(-13, [bell('bowed_vibes_e6_01', 500)], { atMs: 500, fadeInMs: 30, durationMs: 1700, holdMs: 150, decayMs: 400, pan: 0.3 }),
    ],
    // A projector grinds to a halt on a shutter click.
    [
      all({ gainDb: -1, durationMs: 500, fadeInMs: 60, fadeOutMs: 8, pitch: 4, pitchTo: -13, highpassHz: 120, pan: 0.4, panTo: 0 }, [projector('projector_16mm_01', 1500), projector('projector_16mm_01', 5000)]),
      back(500, -5, -0.3, [cymbal('crash_wide_01', 14), cymbal('crash_wide_02', 14)], { highpassHz: 200 }),
      hit(1, [shutter('film_camera_shutter_a_01', 112), shutter('film_camera_shutter_b_01', 112)], { atMs: 500, durationMs: 300, fadeOutMs: 120 }),
      hit(-5, [triangle('triangle_studio_01', 0), triangle('triangle_small_01', 0)], { atMs: 501, durationMs: 1700, holdMs: 100, decayMs: 500 }),
    ],
    // Three ticks, and then nothing moves but the air.
    [
      ...[0, 180, 350].map((at, i) => hit(-7 + i, [metronome[i], metronome[3 - i]], { atMs: at, durationMs: 130, fadeOutMs: 60 })),
      back(500, -4, 0.3, [room('church_burst_01', 0), room('church_burst_03', 0)], { highpassHz: 120 }),
      hit(0, [ding('glass_fork_tap_01', 6), ding('glass_fork_tap_03', 6)], { atMs: 500, durationMs: 600, fadeOutMs: 300 }),
      hit(-8, [bowed('bowed_cymbal_bright_01', 1700), bowed('bowed_cymbal_open_01', 1300)], { atMs: 500, fadeInMs: 40, durationMs: 1700, holdMs: 150, decayMs: 450, highpassHz: 600 }),
    ],
  ] },
  // Only the ringing, so that it can loop under anything. Each file joins itself after exactly 4.5 s, so never change its pitch or loopMs.
  // Only the ringing, so that it can loop under anything. Each file joins itself after exactly 4.5 s, so never change its pitch or loopMs.
  'ear-ringing': { loopMs: 4500, designs: [
    // One steady high ring.
    [tone(0, 'steady_feedback_ring_01'), tone(-17, 'laptop_whistle_ring_01')],
    // A lower, fuller ring with a thin one far above it.
    [tone(0, 'sm58_feedback_ring_01'), tone(-10, 'laptop_whistle_ring_02')],
    // Very high and thin.
    [tone(0, 'laptop_whistle_ring_02'), tone(-12, 'steady_feedback_ring_01')],
    // Two rings side by side, one in each ear.
    [tone(0, 'steady_feedback_ring_01', -0.6), tone(-2, 'sm58_feedback_ring_01', 0.6)],
  ] },
  'heartbeat-slow': { loopMs: 8000, designs: [
    // Six beats in eight seconds, heard through the chest.
    [ ...pulse(8000, 8000 / 6, 60, i => turn(slowHeart, i, { gainDb: 0, durationMs: 520, fadeInMs: 20, fadeOutMs: 200 })), ...pulse(8000, 8000 / 6, 88, i => turn([drum('bass_drum_muted_01', 0), drum('bass_drum_muted_02', 0)], i, { gainDb: -9, durationMs: 1000, holdMs: 60, decayMs: 130, fadeOutMs: 300 })) ],
    // Five beats, close to the ear.
    [ ...pulse(8000, 1600, 60, i => turn(closeHeart, i, { gainDb: 0, durationMs: 470, fadeInMs: 10, fadeOutMs: 150 })), ...pulse(8000, 1600, 80, i => turn([drum('bass_drum_muted_02', 0), drum('bass_drum_muted_01', 0)], i, { gainDb: -14, durationMs: 1000, holdMs: 60, decayMs: 130, fadeOutMs: 300 })) ],
    // Seven beats, another heart.
    [ ...pulse(8000, 8000 / 7, 60, i => turn(deepHeart, i, { gainDb: 0, durationMs: 520, fadeInMs: 20, fadeOutMs: 200 })), ...pulse(8000, 8000 / 7, 88, i => turn([drum('bass_drum_soft_boom_01', 0), drum('bass_drum_soft_boom_02', 0)], i, { gainDb: -11, durationMs: 1000, holdMs: 60, decayMs: 130, fadeOutMs: 300 })) ],
  ] },
  'suspense-strings': { loopMs: 9000, designs: [
    // E minor held very quietly, violas trembling in and out above it.
    [
      beds(0, 0.1, [long('contrabass_e1_long_01', 900)]), beds(-2, -0.4, [long('violas_g3_long_01', 700)]), beds(-2, 0.4, [long('violins_b3_long_01', 500)]),
      relay(-4, 0.3, [long('violas_e5_tremolo_01', 700), long('violas_b3_tremolo_01', 1700)], 0, 5200, { fadeOutMs: 2200 }), relay(-4, -0.3, [long('violins_g3_tremolo_01', 700), long('violas_b3_tremolo_01', 700)], 3600, 6450, { fadeInMs: 2200 }),
    ],
    // Cellos on an open fifth and one high note that never moves.
    [
      beds(0, 0.35, [long('cellos_c2_long_01', 700)]), beds(-2, 0.1, [long('cellos_g2_long_01', 700)]), beds(-4, -0.45, [long('violas_g5_long_01', 500)]),
      relay(-5, -0.1, [long('violins_g3_tremolo_01', 700), long('violas_c3_tremolo_01', 700)], 1800, 6200, { fadeInMs: 2600, fadeOutMs: 2600 }),
    ],
    // D and A in the middle, a very high string above, basses below.
    [
      beds(0, 0.2, [long('contrabass_d2_long_01', 900)]), beds(-2, -0.2, [long('violas_d4_long_01', 700)]), beds(-2, -0.45, [long('violins_a3_long_01', 500)]),
      relay(-6, 0.45, [long('violas_d6_long_01', 200), long('violins_d4_tremolo_01', 700)], 1200, 7400, { fadeInMs: 3000, fadeOutMs: 3000 }),
    ],
    // Violas on C against violins on B, a clash that never resolves.
    [
      beds(0, -0.3, [long('violas_c3_long_01', 700)]), beds(-3, 0.4, [long('violins_b3_long_01', 500)]), beds(-1, 0.1, [long('contrabass_c2_long_01', 900)]),
      relay(-5, 0.1, [long('violas_a4_tremolo_01', 700), long('violas_e5_tremolo_01', 700)], 1500, 6800, { fadeInMs: 2800, fadeOutMs: 2800 }),
    ],
  ] },
  'tension-pulse': { loopMs: 8000, designs: [
    // A bass drum on every beat, cellos trembling, a clock between the beats.
    [
      relay(-7, 0.2, [long('cellos_c2_tremolo_01', 650)], 0, 4800), relay(-7, 0.2, [long('cellos_c2_tremolo_01', 700)], 3300, 5000), relay(-7, 0.1, [long('cellos_c2_tremolo_01', 1200)], 6900, 2150), beds(-10, -0.3, [long('cellos_g2_long_01', 700)], { durationMs: 9050 }),
      ...pulse(8000, 500, 120, i => turn([drum('bass_drum_firm_01', 0), drum('bass_drum_firm_02', 0)], i, { gainDb: i % 4 ? -4 : -2.5, durationMs: 480, holdMs: 60, decayMs: 90, fadeOutMs: 200 })),
      ...pulse(8000, 500, 370, i => turn(wallTicks, i, { gainDb: -11, durationMs: 160, fadeOutMs: 60, pan: 0.45 })),
    ],
    // Cellos biting short eighth notes over a held bass.
    [
      beds(-9, 0.1, [long('contrabass_e1_long_01', 900)], { durationMs: 9050 }), beds(-13, -0.4, [long('violins_b3_long_01', 500)], { durationMs: 9050 }),
      ...pulse(8000, 250, 120, i => all({ gainDb: i % 8 === 0 ? 0 : i % 2 ? -7 : -4, durationMs: 300, holdMs: 90, decayMs: 70, fadeOutMs: 120, pan: [-0.2, 0.15][i % 2] }, i % 8 === 6 ? stringLow.g2 : i % 8 === 3 ? stringLow.b2 : stringLow.e2)),
      ...pulse(8000, 1000, 120, i => turn(stickDrum, i, { gainDb: -6, durationMs: 700, holdMs: 40, decayMs: 120, fadeOutMs: 300 })),
    ],
    // Two timpani strokes and a gap, wind over an iron bridge.
    [
      ...wide(-10, 'harmonic_bridge_01', { durationMs: 9050 }),
      ...pulse(8000, 1000, 120, i => turn([timpani('timpani_d2_hard_01', 0), timpani('timpani_d2_hard_02', 0)], i, { gainDb: -1, durationMs: 700, holdMs: 60, decayMs: 130, fadeOutMs: 300 })),
      ...pulse(8000, 1000, 370, i => turn([timpani('timpani_d2_hard_02', 0), timpani('timpani_d2_hard_01', 0)], i, { gainDb: -6, durationMs: 600, holdMs: 50, decayMs: 110, fadeOutMs: 250 })),
      ...pulse(8000, 500, 370, i => turn(metronome, i, { gainDb: -14, durationMs: 130, fadeOutMs: 60, pan: -0.45 })),
    ],
  ] },
};
