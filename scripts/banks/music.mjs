// Every take is cut with its contact 10 ms in, so startMs 6 starts 4 ms before the hit and layers with the same atMs land together.
const take = pack => (name, options) => ({ source: `cc0/music-${pack}/${name}.flac`, startMs: 6, ...options });
const joke = (path, startMs, options) => ({ source: `cc0/${path}.flac`, startMs, ...options });
const gong = take('gong'), bell = take('bells'), war = take('war-drum'), hand = take('hand-drum'), roll = take('drum-roll'), timp = take('timpani'), cym = take('cymbals'), tri = take('triangle'), tam = take('tambourine'), piano = take('piano'), harp = take('harp'), screech = take('violin-screech'), shake = take('shaker'), strings = take('strings-long'), chime = take('wind-chimes'), guitar = take('guitar'), lute = take('lute'), horn = take('horn'), organ = take('organ'), pipes = take('bagpipe'), accordion = take('accordion'), jingle = take('jingles'), snare = take('snare'), flute = take('flute'), tick = take('ticks'), celesta = (note, atMs, options) => ({ source: `cc0/celesta/celesta_hard_${note}.flac`, startMs: 0, atMs, ...options });
// Measured pitch of every tuned take, as a MIDI note. n(take, note) moves it exactly onto the note asked for, so a cue is always in tune.
const NOTES = {
  upright_c1: ['piano', 23.8], upright_c2: ['piano', 35.9], upright_c3: ['piano', 47.98], upright_g3: ['piano', 54.97], upright_c4: ['piano', 59.97], upright_g4: ['piano', 67.05], upright_c5: ['piano', 72.05],
  grand_c4: ['piano', 59.84], grand_e4: ['piano', 63.72], grand_g4: ['piano', 66.73],
  trumpet_as4_held: ['trumpet', 70.03], trumpet_d5_held: ['trumpet', 74.05], trumpet_f5_held: ['trumpet', 76.98], trumpet_c6_held: ['trumpet', 83.98], trumpet_as4_short: ['trumpet', 69.99], trumpet_d5_short: ['trumpet', 74.08], trumpet_f5_short: ['trumpet', 77.12],
  battle_horn: ['horn', 62.42], prillarhorn: ['horn', 62.5], medieval_horn: ['horn', 64.23], french_horn_f3: ['horn', 52.93], french_horn_a3: ['horn', 56.96], french_horn_c4: ['horn', 59.99],
  trombone_as2: ['trombone', 46], trombone_d3: ['trombone', 50], trombone_f3: ['trombone', 53], trombone_c4: ['trombone', 60], trombone_cs4: ['trombone', 61], trombone_c4_vibrato: ['trombone', 59.98],
  harp_e3: ['harp', 51.95], harp_g3: ['harp', 54.9], harp_b3: ['harp', 58.87], harp_d4: ['harp', 61.87], harp_f4: ['harp', 64.99], harp_a4: ['harp', 68.92], harp_c5: ['harp', 71.89], harp_e5: ['harp', 75.88], harp_g5: ['harp', 78.92], harp_b5: ['harp', 82.92],
  violins_b5: ['strings', 83.02], violins_e5: ['strings', 75.96], violins_g5: ['strings', 78.99], violins_fs4: ['strings', 65.99], violins_a4: ['strings', 68.95], cellos_e2: ['strings', 39.94], cellos_b2: ['strings', 47.05],
  bouzouki_d: ['lute', 49.97], bouzouki_a: ['lute', 57.02], bouzouki_e: ['lute', 63.99], bouzouki_d_thumb: ['lute', 49.99], bouzouki_a_thumb: ['lute', 57.03],
  vibraphone_c4: ['vibraphone', 60.13], vibraphone_g4: ['vibraphone', 67.11], vibraphone_c5: ['vibraphone', 72.12], vibraphone_e5: ['vibraphone', 76.12], kalimba_d5: ['kalimba', 74],
  xylophone_c5: ['xylophone', 72.12], xylophone_g5: ['xylophone', 79.14], xylophone_c6: ['xylophone', 84.15], xylophone_g6: ['xylophone', 91.16], xylophone_c7: ['xylophone', 96.17],
  accordion_c4: ['accordion', 60.04], accordion_e4: ['accordion', 64.05], accordion_g4: ['accordion', 67.07], accordion_bass_c: ['accordion', 36.02],
  organ_pedal_c2: ['organ', 35.94], organ_c4_reed: ['organ', 48.02], organ_c4: ['organ', 59.97], organ_fs4: ['organ', 66], organ_a4: ['organ', 68.98], organ_c5: ['organ', 71.99],
};
const n = (name, note, options) => ({ source: `cc0/music-${NOTES[name][0]}/${name}_01.flac`, startMs: 6, pitch: +(note - NOTES[name][1]).toFixed(2), ...options });
const long = { durationMs: 5600, fadeOutMs: 2600 };
// Notes struck together, [take, note, options] each. Every player is a touch louder or softer each time.
const touch = l => (Array.isArray(l.gainDb) ? l : { ...l, gainDb: [(l.gainDb ?? 0) - 1, (l.gainDb ?? 0) + .5] });
const together = (atMs, notes, options) => notes.map(([name, note, own]) => [touch(n(name, note, { atMs, ...options, ...own }))]);
// A run of harp strings: the nearest recorded string for every note, `gap(i)` ms after the one before.
const STRINGS = Object.keys(NOTES).filter(name => name.startsWith('harp_'));
const sweep = (notes, gap, last = 2400) => { let t = 0; return notes.map((note, i) => { const name = STRINGS.reduce((a, b) => Math.abs(NOTES[b][1] - note) < Math.abs(NOTES[a][1] - note) ? b : a), at = t; t += gap(i, notes.length); const end = i === notes.length - 1; return [touch(n(name, note, { atMs: i ? [Math.round(at) - 4, Math.round(at) + 4] : 0, durationMs: Math.round(last - at * .35), fadeOutMs: Math.round((last - at * .35) * .7), gainDb: end ? 0 : [-8, -4, -6][i % 3] }))]; }); };
const scale = (from, to, steps) => { const o = []; for (let v = from; v <= to; v++) if (steps.includes((v % 12))) o.push(v); return o; };
// The same cue in other keys: every note of it moves by the same step, so it stays in tune with itself.
const inKeys = (steps, ...designs) => steps.flatMap(step => designs.map(pools => pools.map(pool => pool.map(l => ({ ...l, pitch: Array.isArray(l.pitch) ? l.pitch.map(v => +(v + step).toFixed(2)) : +((l.pitch ?? 0) + step).toFixed(2) })))));
// A held bow for loops: [take, its own note, note wanted, options]. The start is random, so two layers of it never line up.
const bow = (name, own, note, options) => strings(`${name}_01`, { startMs: [60, 300], pitch: +(note - own).toFixed(2), fadeInMs: 900, fadeOutMs: 900, ...options });
// A run on the xylophone: the nearest recorded bar for every note.
const BARS = Object.keys(NOTES).filter(name => name.startsWith('xylophone_'));
const mallets = (notes, gap) => notes.map((note, i) => { const name = BARS.reduce((a, b) => Math.abs(NOTES[b][1] - note) < Math.abs(NOTES[a][1] - note) ? b : a), end = i === notes.length - 1; return [touch(n(name, note, { atMs: Math.round(i * gap + (i % 3 === 1 ? 4 : 0)), durationMs: end ? 1000 : 520, fadeOutMs: end ? 650 : 380, gainDb: end ? 0 : [-4, -6, -5][i % 3] }))]; });

export default {
  gong: { designs: [
    // Large orchestra gong struck as hard as it goes, with the edge of a small sun gong in the same strike.
    [[gong('orchestra_gong_hard_01', { ...long, pitch: [-.8, .8] })], [gong('sun_gong_02', { durationMs: 2600, fadeOutMs: 1800, gainDb: [-12, -9], highpassHz: 500 }), gong('sun_gong_04', { durationMs: 2600, fadeOutMs: 1800, gainDb: [-12, -9], highpassHz: 500 })]],
    // Flat sun gong, clear and pitched, over the bloom of a soft studio gong.
    [[gong('sun_gong_03', { ...long, durationMs: 4500, pitch: [-1, .5] }), gong('sun_gong_01', { ...long, durationMs: 5200, pitch: [-1, .5] })], [gong('studio_gong_soft_01', { ...long, gainDb: [-7, -5] })]],
    // Rough tam-tam, dark and wide; a stick smack gives the metal its front.
    [[gong('rough_tam_tam_01', { ...long, pitch: [-1, .6], highpassHz: 75 })], [gong('gong_stick_smack_01', { durationMs: 2200, fadeOutMs: 1500, gainDb: [-9, -6] })], [gong('orchestra_gong_mallet_01', { ...long, gainDb: [-9, -6] })]],
  ] },
  'church-bell': { designs: [
    // Bronze village bell struck close, ringing out over the square.
    [[bell('village_bell_01', { durationMs: 3600, fadeOutMs: 2000, pitch: [-.8, .8] }), bell('village_bell_03', { durationMs: 1940, fadeOutMs: 1100, pitch: [-.8, .8] })], [bell('harbour_bell_01', { durationMs: 2400, fadeOutMs: 1700, gainDb: [-16, -13] })]],
    // A smaller, clanging iron bell.
    [[bell('iron_bell_01', { durationMs: 2280, fadeOutMs: 900, pitch: [-.6, 1] }), bell('iron_bell_02', { durationMs: 2260, fadeOutMs: 900, pitch: [-.6, 1] })], [bell('tower_bell_swing_01', { durationMs: 1780, fadeOutMs: 1200, gainDb: [-9, -7] })]],
    // Two bells swinging in the tower, the second answering lower.
    [[bell('tower_bell_swing_01', { durationMs: 1780, fadeOutMs: 900, pitch: [0, .6] }), bell('tower_bell_swing_03', { durationMs: 2400, fadeOutMs: 1400, pitch: [0, .6] })], [bell('harbour_bell_01', { atMs: [860, 920], durationMs: 2500, fadeOutMs: 1500, lowpassHz: 11000, gainDb: [-2, 0] }), bell('harbour_bell_02', { atMs: [860, 920], durationMs: 2450, fadeOutMs: 1500, lowpassHz: 11000, gainDb: [-2, 0] })]],
  ] },
  'bell-toll': { designs: [
    // One deep bell strike with a long hum.
    [[bell('deep_bell_01', { ...long, durationMs: 5800, pitch: [-1, .3] })], [bell('toll_bell_01', { durationMs: 1700, fadeOutMs: 1400, gainDb: [-15, -12], pitch: [-.6, 0] })]],
    // The village bell cast many times larger: slow, heavy, the deep bell humming under it.
    [[bell('village_bell_01', { ...long, pitch: [-7, -6] })], [bell('deep_bell_01', { ...long, gainDb: [-9, -7], pitch: [-.6, 0] })]],
    // Dark iron toll with a hard clapper.
    [[bell('toll_bell_single_01', { ...long, pitch: [-1, .4] }), bell('toll_bell_01', { ...long, durationMs: 3950, fadeOutMs: 2200, pitch: [-1, .4] })], [bell('iron_bell_02', { durationMs: 1500, fadeOutMs: 1200, gainDb: [-14, -11], pitch: -.4 })]],
  ] },
  'war-drum': { designs: [
    // Huge skin drum with a felt mallet, concert bass drum landing with it.
    [[war('big_ethnic_drum_mallet_01', { pitch: [-1, .5] }), war('big_ethnic_drum_mallet_02', { pitch: [-1, .5] })], [war('concert_bass_drum_01', { durationMs: 2200, fadeOutMs: 1500, gainDb: [-6, -4] })], [war('big_ethnic_drum_sticks_01', { durationMs: 300, fadeOutMs: 220, highpassHz: 800, gainDb: [-5, -3] })]],
    // Deepest bass drum, hard hit, sticks on the big skin for the crack.
    [[war('large_bass_drum_01', { durationMs: 2600, fadeOutMs: 1700, pitch: [-.6, .8] })], [war('big_ethnic_drum_sticks_01', { gainDb: [-1, 0] })], [war('davul_beat_03', { durationMs: 160, fadeOutMs: 100, highpassHz: 500, gainDb: [-2, 0] })]],
    // Davul: a tighter, more wooden war drum, the beater's crack in front and the bass drum under it.
    [[war('davul_beat_01', { durationMs: 430, fadeOutMs: 200, pitch: [-1.5, 0] })], [war('concert_bass_drum_01', { durationMs: 1300, fadeOutMs: 1000, gainDb: [-7, -5], pitch: [1, 2] })], [war('davul_beat_02', { durationMs: 130, fadeOutMs: 80, highpassHz: 500, gainDb: [-3, -1] }), war('davul_beat_03', { durationMs: 140, fadeOutMs: 80, highpassHz: 500, gainDb: [-3, -1] })]],
  ] },
  'hand-drum': { designs: [
    // Open djembe tone, a thumb on the frame drum under it.
    [[hand('djembe_01'), hand('djembe_02', { durationMs: 700, fadeOutMs: 400 })].map(l => ({ ...l, pitch: [-1, 1] })), [hand('frame_drum_thumb_01', { durationMs: 420, fadeOutMs: 320, gainDb: [-10, -8] })]],
    // Sharp slap at the edge of the skin.
    [[hand('quinto_slap_01', { pitch: [-1.5, 1] })], [hand('doumbek_tek_01', { durationMs: 700, fadeOutMs: 450, gainDb: [-7, -5] }), hand('quinto_01', { durationMs: 700, fadeOutMs: 400, gainDb: [-7, -5] })]],
    // Deep centre stroke of a doumbek.
    [[hand('doumbek_doum_01', { durationMs: 700, fadeOutMs: 580, pitch: [-1, 1.5] })], [hand('djembe_02', { durationMs: 500, fadeOutMs: 350, gainDb: [0, 1], highpassHz: 250 })]],
  ] },
  // Only the roll, growing until it stops. Put the hit you want on the end, or use drum-roll-hit.
  'drum-roll': { designs: [
    // A snare roll growing out of nothing.
    [[roll('snare_roll_growing_01', { startMs: 2050, durationMs: 2440, fadeInMs: 250, fadeOutMs: 60 })]],
    // A tight orchestra roll swelling fast.
    [[roll('snare_roll_loud_01', { startMs: [200, 1800], durationMs: 1950, fadeInMs: 1500, fadeOutMs: 50 })]],
    // Snares off: a deep field drum.
    [[roll('field_drum_roll_01', { startMs: [380, 460], durationMs: 2180, fadeInMs: 900, fadeOutMs: 60 })]],
    [[roll('snare_roll_steady_01', { startMs: [100, 2600], durationMs: 2300, fadeInMs: 1700, fadeOutMs: 50 })]],
  ] },
  'drum-roll-hit': { designs: [
    // Snare roll growing out of nothing, closed by one hard stroke.
    [[roll('snare_roll_growing_01', { startMs: 2050, durationMs: 2440, fadeInMs: 250, fadeOutMs: 60 })], [roll('snare_roll_with_hit_01', { startMs: 1165, atMs: 2400, durationMs: 320, fadeOutMs: 140 })], [war('concert_bass_drum_01', { atMs: 2408, durationMs: 1100, fadeOutMs: 850, gainDb: [-9, -7] })]],
    // Tight orchestra roll swelling fast into the hit.
    [[roll('snare_roll_loud_01', { startMs: [200, 1800], durationMs: 1950, fadeInMs: 1500, fadeOutMs: 50 })], [roll('snare_roll_with_hit_01', { startMs: 1165, atMs: 1910, durationMs: 320, fadeOutMs: 140, gainDb: 1 })], [war('big_ethnic_drum_sticks_01', { atMs: 1918, durationMs: 700, fadeOutMs: 500, gainDb: [-7, -5] })]],
    // Snares off: a deep field drum, rolled and struck.
    [[roll('field_drum_roll_01', { startMs: [380, 460], durationMs: 2180, fadeInMs: 900, fadeOutMs: 60 })], [war('big_ethnic_drum_mallet_01', { atMs: 2140, durationMs: 1300, fadeOutMs: 900 })], [war('concert_bass_drum_01', { atMs: 2140, durationMs: 1500, fadeOutMs: 1100, gainDb: [-6, -4] })]],
    [[roll('snare_roll_steady_01', { startMs: [100, 2600], durationMs: 2300, fadeInMs: 1700, fadeOutMs: 50 })], [roll('snare_roll_with_hit_01', { startMs: 1165, atMs: 2260, durationMs: 320, fadeOutMs: 140, gainDb: 1 })], [war('large_bass_drum_01', { atMs: 2268, durationMs: 1200, fadeOutMs: 900, gainDb: [-9, -7] })]],
  ] },
  'timpani-hit': { designs: [
    // High drum, hard sticks, the bass drum's weight in the same stroke.
    [[timp('timpani_high_f_01', { durationMs: 2800, fadeOutMs: 1800, pitch: [-1, 1] }), timp('timpani_high_f_02', { durationMs: 2800, fadeOutMs: 1800, pitch: [-1, 1] })], [war('concert_bass_drum_01', { durationMs: 1200, fadeOutMs: 900, gainDb: [-13, -10] })], [war('big_ethnic_drum_sticks_01', { durationMs: 200, fadeOutMs: 140, highpassHz: 900, gainDb: [-9, -7] })]],
    // A big kettle hit full force close to the microphone.
    [[timp('kettle_drum_g_01', { durationMs: 3000, fadeOutMs: 2000, pitch: [-1.5, 0] }), timp('kettle_drum_g_02', { durationMs: 3000, fadeOutMs: 2000, pitch: [-1.5, 0] })], [timp('timpani_a_sharp_01', { durationMs: 1500, fadeOutMs: 1100, gainDb: [-14, -11] })]],
    // The low drum with a harder mallet, short and dark.
    [[timp('timpani_a_sharp_01', { durationMs: 1700, fadeOutMs: 1100, pitch: [-1.5, 1] })], [war('large_bass_drum_01', { durationMs: 1400, fadeOutMs: 1000, gainDb: [-13, -10] })], [war('big_ethnic_drum_mallet_01', { durationMs: 200, fadeOutMs: 140, highpassHz: 900, gainDb: [-9, -7] })]],
    [[timp('kettle_drum_d_sharp_01', { durationMs: 2800, fadeOutMs: 1900, pitch: [.5, 2] })], [war('big_ethnic_drum_sticks_01', { durationMs: 250, fadeOutMs: 180, highpassHz: 700, gainDb: [-11, -8] })]],
  ] },
  'cymbal-crash': { designs: [
    // Two orchestral cymbals clashed hard and opened, a stick crash in the same instant.
    [[cym('clash_cymbals_hard_01', { durationMs: 3600, fadeOutMs: 2000, pitch: [-.7, .7] })], [cym('stick_crash_01', { durationMs: 2000, fadeOutMs: 1500, gainDb: [-10, -7] })]],
    // Trashy china, bright and quick to die.
    [[cym('china_cymbal_01', { durationMs: 2600, fadeOutMs: 1600, pitch: [-1, .8] })], [cym('clash_cymbals_01', { durationMs: 2200, fadeOutMs: 1500, gainDb: [-9, -6] })]],
    // Large studio crash with a long wash.
    [[cym('studio_crash_01', { durationMs: 3800, fadeOutMs: 2300, pitch: [-1, .8] })], [cym('stick_crash_01', { durationMs: 1500, fadeOutMs: 1100, gainDb: [-6, -4] })]],
    [[cym('stick_crash_01', { durationMs: 3000, fadeOutMs: 1800, pitch: [-1.2, .6] })], [cym('dark_cymbal_hit_01', { durationMs: 3000, fadeOutMs: 1800, gainDb: [-8, -5] })]],
  ] },
  'cymbal-swell': { designs: [
    // Soft mallets rolling up to a full wash that then rings away. The two swells peak together.
    [[cym('cymbal_swell_quick_01', { startMs: 100, durationMs: 4300, fadeOutMs: 1600, pitch: [-.6, .6] })], [cym('cymbal_swell_soft_01', { startMs: 850, durationMs: 3800, fadeInMs: 600, fadeOutMs: 1500, gainDb: [-8, -5] })]],
    // A quick one: under a second up, then the ring.
    [[cym('cymbal_swell_mallets_01', { startMs: 1500, durationMs: 3300, fadeInMs: 500, fadeOutMs: 1500, pitch: [-.8, .5] })], [cym('cymbal_swell_even_01', { startMs: 2090, durationMs: 3000, fadeInMs: 500, fadeOutMs: 1400, gainDb: [-7, -4] })]],
    // Long swell into a struck crash.
    [[cym('cymbal_swell_big_01', { startMs: 900, durationMs: 4300, fadeInMs: 500, fadeOutMs: 1700, pitch: [-.5, .8] })], [cym('studio_crash_01', { atMs: 2330, durationMs: 2600, fadeOutMs: 1800, gainDb: [-4, -2] })], [cym('cymbal_swell_soft_01', { startMs: 340, durationMs: 3600, fadeInMs: 300, fadeOutMs: 1500, gainDb: [-9, -6] })]],
    // Slow build, grabbed and stopped by hand at its loudest: a lead-in to a cut or a drop.
    [[cym('cymbal_swell_even_01', { startMs: 900, durationMs: 2260, fadeInMs: 500, fadeOutMs: 130, pitch: [-.7, .7] })], [cym('cymbal_swell_mallets_01', { startMs: 350, durationMs: 2230, fadeInMs: 400, fadeOutMs: 110, gainDb: [-6, -4] })]],
  ] },
  'horn-call': { designs: [
    // A battle horn blown hard, the kind you hear across a valley.
    [[n('battle_horn', 62.4, { durationMs: 2300, fadeOutMs: 400 })], [n('battle_horn', 62.4, { durationMs: 2300, fadeOutMs: 400, highpassHz: 900, gainDb: -6 })], [n('medieval_horn', 62.4, { durationMs: 1500, fadeOutMs: 400, gainDb: [-10, -8] })]],
    // Shorter and rougher: a medieval signal horn.
    [[n('medieval_horn', 64.2, { durationMs: 2000, fadeOutMs: 400 })], [n('prillarhorn', 64.2, { durationMs: 1600, fadeOutMs: 400, gainDb: [-10, -8] })]],
    // Two notes on one French horn, the second a fifth higher and held.
    [[n('french_horn_a3', 53, { durationMs: 580, fadeOutMs: 100 })], [n('french_horn_a3', 60, { atMs: 540, durationMs: 1900, fadeOutMs: 500 })], [n('french_horn_c4', 60, { atMs: 540, durationMs: 1900, fadeOutMs: 500, gainDb: [-8, -6] })]],
  ] },
  'trumpet-fanfare': { designs: [
    ...inKeys([0, -1, 1],
    // Four trumpet notes straight up the chord, the last one held by three players.
    [...together(0, [['trumpet_as4_short', 70]], { durationMs: 260, fadeOutMs: 70 }), ...together(150, [['trumpet_d5_short', 74]], { durationMs: 260, fadeOutMs: 70 }), ...together(300, [['trumpet_f5_short', 77]], { durationMs: 260, fadeOutMs: 70 }), ...together(450, [['trumpet_c6_held', 82], ['trumpet_f5_held', 77, { gainDb: -4 }], ['trumpet_d5_held', 74, { gainDb: -5 }]], { durationMs: 1900, fadeOutMs: 500 })],
    // Two players, short short long, a third apart.
    [...together(0, [['trumpet_d5_short', 74], ['trumpet_as4_short', 70, { gainDb: -3 }]], { durationMs: 300, fadeOutMs: 80 }), ...together(210, [['trumpet_f5_short', 74], ['trumpet_as4_held', 70, { gainDb: -3, durationMs: 180, fadeOutMs: 70 }]], { durationMs: 300, fadeOutMs: 80 }), ...together(420, [['trumpet_f5_held', 77], ['trumpet_as4_held', 70, { gainDb: -2 }], ['trumpet_d5_held', 74, { gainDb: -4 }]], { durationMs: 2000, fadeOutMs: 500 })],
    // A lone call: a held note, a leap, and the top note.
    [...together(0, [['trumpet_as4_held', 70]], { durationMs: 430, fadeOutMs: 90 }), ...together(400, [['trumpet_f5_short', 77]], { durationMs: 280, fadeOutMs: 80 }), ...together(610, [['trumpet_c6_held', 82], ['trumpet_as4_held', 70, { gainDb: -8 }]], { durationMs: 1900, fadeOutMs: 500 })],
    ),
  ] },
  'harp-glissando': { designs: [
    ...inKeys([0, -1, 1],
    // A hand drawn up the whole harp.
    sweep(scale(50, 84, [0, 2, 4, 5, 7, 9, 11]), (i, k) => 42 - 10 * i / k + (i % 4 === 2 ? 5 : 0)),
    // A thumb dragged across every string of an autoharp, two plucked harp notes carrying the start.
    [[harp('autoharp_sweep_01', { startMs: 8, durationMs: 3200, fadeOutMs: 2100, pitch: [-1, 1] })], [harp('harp_g3_01', { durationMs: 1500, fadeOutMs: 1100, gainDb: -16 })]],
    // Down the harp and settling on the lowest string.
    sweep(scale(50, 83, [0, 2, 4, 7, 9]).reverse(), (i, k) => 44 + 22 * (i / k) ** 2 + (i % 3 === 1 ? 5 : 0), 2600),
    // Dreamy whole-tone sweep upward.
    sweep(scale(52, 84, [0, 2, 4, 6, 8, 10]), (i, k) => 48 - 12 * i / k + (i % 5 === 3 ? 6 : 0)),
    ),
  ] },
  'piano-note': { designs: [
    // One key struck firmly. A second piano plays the same note quietly with it.
    [[n('upright_c4', 60, { durationMs: 2600, fadeOutMs: 1700 })], [n('grand_c4', 60, { durationMs: 2000, fadeOutMs: 1500, gainDb: [-14, -11] })]],
    [[n('grand_g4', 67, { durationMs: 2600, fadeOutMs: 1700 })], [n('upright_g4', 67, { durationMs: 1800, fadeOutMs: 1400, gainDb: [-9, -7] })]],
    // A low key; the octave above speaks faintly in it.
    [[n('upright_c3', 48, { durationMs: 3000, fadeOutMs: 1900 })], [n('grand_c4', 60, { durationMs: 1500, fadeOutMs: 1200, gainDb: [-22, -19] })]],
    [[n('upright_c5', 72, { durationMs: 2200, fadeOutMs: 1500 })], [n('upright_c4', 60, { durationMs: 1200, fadeOutMs: 900, gainDb: [-24, -21] })]],
    [[n('grand_e4', 64, { durationMs: 2600, fadeOutMs: 1700 })], [n('upright_c4', 64, { durationMs: 1500, fadeOutMs: 1200, gainDb: [-12, -10] })]],
  ] },
  'piano-chord': { designs: [
    ...inKeys([0, -1, 1],
    // C major, five notes in both hands, struck as one.
    together(0, [['upright_c3', 48], ['upright_g3', 55, { gainDb: -3 }], ['upright_c4', 60, { gainDb: -3 }], ['grand_e4', 64, { gainDb: -3 }], ['upright_g4', 67, { gainDb: -1 }]], { durationMs: 3000, fadeOutMs: 1900 }),
    // C minor, rolled from the bottom up.
    [...together(0, [['upright_c2', 36]], { durationMs: 3200, fadeOutMs: 2000 }), ...together(55, [['upright_g3', 55, { gainDb: -3 }]], { durationMs: 3100, fadeOutMs: 2000 }), ...together(108, [['grand_c4', 60, { gainDb: -3 }]], { durationMs: 3100, fadeOutMs: 2000 }), ...together(158, [['grand_e4', 63, { gainDb: -1 }]], { durationMs: 3000, fadeOutMs: 2000 }), ...together(205, [['grand_g4', 67, { gainDb: -2 }]], { durationMs: 3000, fadeOutMs: 2000 }), ...together(250, [['upright_c5', 72]], { durationMs: 2900, fadeOutMs: 2000 })],
    // F major high on the keys, small and bright.
    together(0, [['grand_c4', 60, { gainDb: -3 }], ['grand_g4', 65, { gainDb: -2 }], ['grand_g4', 69, { gainDb: -2 }], ['upright_c5', 72], ['upright_c5', 77, { gainDb: -2 }]], { durationMs: 2400, fadeOutMs: 1600 }),
    // A minor, low octave in the left hand and the chord right above it.
    together(0, [['upright_c2', 33], ['upright_c3', 45, { gainDb: -2 }], ['upright_g3', 57, { gainDb: -2 }], ['upright_c4', 60, { gainDb: -3 }], ['grand_e4', 64, { gainDb: -1 }]], { durationMs: 3200, fadeOutMs: 2100 }),
    ),
  ] },
  'piano-smash': { designs: [
    // Both forearms on an old upright: a real slam of the keys, with a tight cluster of loud low and high notes struck in the same instant.
    [[piano('old_piano_bang_01', { durationMs: 1220, fadeOutMs: 700, highpassHz: 45 })], [n('upright_c1', 24, { durationMs: 3200, fadeOutMs: 2000, gainDb: [-8, -6] })], [n('upright_c2', 37, { durationMs: 3200, fadeOutMs: 2000, gainDb: [-9, -6] })], [n('upright_g4', 66, { durationMs: 2600, fadeOutMs: 1800, gainDb: [-6, -4] })], [n('upright_c5', 71, { durationMs: 2600, fadeOutMs: 1800, gainDb: [-5, -3] })], [n('upright_c5', 73, { durationMs: 2600, fadeOutMs: 1800, gainDb: [-7, -5] })]],
    // A flat hand high on the keys, brittle and out of tune.
    [[piano('old_piano_stab_01', { durationMs: 2300, fadeOutMs: 1600 })], [n('grand_g4', 68, { durationMs: 1800, fadeOutMs: 1300, gainDb: [-5, -3] })], [n('upright_g4', 70, { durationMs: 1800, fadeOutMs: 1300, gainDb: [-5, -3] })], [n('upright_c5', 75, { durationMs: 1800, fadeOutMs: 1300, gainDb: [-4, -2] })], [n('upright_c5', 77, { durationMs: 1700, fadeOutMs: 1300, gainDb: [-6, -4] })], [n('upright_c3', 47, { durationMs: 1500, fadeOutMs: 1200, gainDb: -11 })]],
    // Hands dropped on the lowest keys and bare strings, thunderous, the upper keys cracking on top.
    [[piano('piano_bash_low_01', { durationMs: 3800, fadeOutMs: 2200 }), piano('piano_bash_low_02', { durationMs: 3800, fadeOutMs: 2200 })], [n('upright_c1', 25, { durationMs: 3400, fadeOutMs: 2200, gainDb: [-7, -5] })], [n('upright_c1', 23, { durationMs: 3400, fadeOutMs: 2200, gainDb: [-9, -7] })], [n('upright_c3', 47, { durationMs: 2600, fadeOutMs: 1800, gainDb: -9 })], [n('upright_c5', 74, { durationMs: 1800, fadeOutMs: 1300, gainDb: [-5, -3] })], [piano('old_piano_stab_02', { durationMs: 270, fadeOutMs: 160, gainDb: [-3, -1] }), piano('old_piano_stab_03', { durationMs: 270, fadeOutMs: 160, gainDb: [-2, 0] })], [piano('old_piano_stab_01', { durationMs: 500, fadeOutMs: 380, highpassHz: 1800, gainDb: [-4, -2] })]],
    // Two fists in the middle of the keyboard, hard and boxy.
    [[piano('old_piano_stab_03', { durationMs: 275, fadeOutMs: 160 }), piano('old_piano_stab_02', { durationMs: 270, fadeOutMs: 160 })], [piano('old_piano_bang_01', { durationMs: 700, fadeOutMs: 520, highpassHz: 900, gainDb: [-2, 0] })], [piano('old_piano_stab_01', { durationMs: 400, fadeOutMs: 300, highpassHz: 1800, gainDb: [-6, -4] })], [n('upright_c4', 59, { durationMs: 2200, fadeOutMs: 1500, gainDb: [-3, -1] })], [n('upright_c4', 61, { durationMs: 2200, fadeOutMs: 1500, gainDb: [-3, -1] })], [n('grand_e4', 65, { durationMs: 2000, fadeOutMs: 1400, gainDb: [-4, -2] })], [n('upright_g3', 54, { durationMs: 2300, fadeOutMs: 1600, gainDb: [-4, -2] })], [n('upright_g3', 56, { durationMs: 2300, fadeOutMs: 1600, gainDb: [-5, -3] })], [n('upright_c2', 35, { durationMs: 2400, fadeOutMs: 1700, gainDb: [-10, -8] })]],
  ] },
  'flute-trill': { designs: [
    // Leaps up into a fast trill, a second flute holding the note an octave lower.
    [[flute('recorder_trill_flourish_01', { startMs: 0, durationMs: 1650, fadeInMs: 4, fadeOutMs: 260, })], [flute('flute_c5_held_01', { startMs: 0, atMs: 262, durationMs: 1390, fadeInMs: 6, fadeOutMs: 300, pitch: 2.4, gainDb: [-11, -9] })]],
    // Bright trill from the first moment, a flute holding low under it.
    [[flute('recorder_trill_bright_01', { startMs: 0, durationMs: 860, fadeInMs: 3, fadeOutMs: 120 })], [flute('flute_c5_held_01', { startMs: 0, durationMs: 900, fadeInMs: 3, fadeOutMs: 160, pitch: 2.4, gainDb: [-9, -7] })]],
    // Slow trill settling onto its last note.
    [[flute('recorder_trill_ending_01', { startMs: 0, durationMs: 2100, fadeInMs: 12, fadeOutMs: 60 })], [flute('flute_c5_held_02', { startMs: 0, durationMs: 1500, fadeInMs: 6, fadeOutMs: 500, pitch: -1.3, gainDb: [-10, -8] })]],
    // Trill winding down, two flutes an octave apart.
    [[flute('recorder_trill_slowing_01', { startMs: 0, durationMs: 1300, fadeInMs: 10, fadeOutMs: 160 })], [flute('flute_c5_held_02', { startMs: 0, durationMs: 1300, fadeInMs: 4, fadeOutMs: 200, pitch: 2.3, gainDb: [-9, -7] })]],
  ] },
  'violin-stab': { designs: [
    ...inKeys([0, -1, 1],
    // The whole section on one short down-bow, cellos under the violins: an E minor hit.
    [...together(0, [['violins_e5', 76], ['violins_g5', 79, { gainDb: -2 }], ['violins_b5', 83, { gainDb: -3 }], ['cellos_b2', 47, { gainDb: -2 }], ['cellos_e2', 40, { gainDb: -1 }]])],
    // One player attacking the string so hard it barks, the section a semitone apart behind.
    [[screech('violin_stab_harsh_01', { durationMs: 900, fadeOutMs: 600 })], ...together(0, [['violins_g5', 79, { gainDb: -3 }], ['violins_g5', 80, { gainDb: -5 }], ['cellos_e2', 40, { gainDb: -6 }]])],
    // Cellos alone, dug in low, a half step rubbing in the chord.
    [...together(0, [['cellos_e2', 40], ['cellos_b2', 47, { gainDb: -1 }], ['cellos_b2', 48, { gainDb: -3 }], ['cellos_e2', 42, { gainDb: -6 }]]), [screech('violin_scratch_01', { durationMs: 140, fadeOutMs: 100, pitch: -5, gainDb: [-15, -13] })]],
    ),
  ] },
  'violin-screech': { designs: [
    // The bow ground into the string: it catches at once and squeals.
    [[screech('violin_scratch_02', { durationMs: 1150, fadeOutMs: 350, pitch: [-1, 1] }), screech('violin_scratch_04', { durationMs: 1200, fadeOutMs: 350, pitch: [-1, 1] })], [screech('violin_screech_02', { durationMs: 1200, fadeOutMs: 350, gainDb: [-8, -5] })]],
    // Out-of-tune scrape with a clean room around it, a high whistle of the same bow above.
    [[screech('violin_screech_03', { durationMs: 1700, fadeOutMs: 300, pitch: [0, 2] }), screech('violin_screech_01', { durationMs: 1500, fadeOutMs: 300, pitch: [0, 2] })], [screech('bow_squeal_01', { startMs: 0, durationMs: 740, fadeInMs: 60, fadeOutMs: 350, gainDb: [-9, -6] })]],
    // Short and nasty, like a door you should not have opened.
    [[screech('violin_stab_harsh_01', { durationMs: 800, fadeOutMs: 500, pitch: [1, 3] })], [screech('violin_screech_07', { durationMs: 700, fadeOutMs: 450, gainDb: [-5, -3] }), screech('violin_screech_06', { durationMs: 1000, fadeOutMs: 400, gainDb: [-5, -3] })], [screech('bow_squeal_03', { startMs: 500, durationMs: 520, fadeInMs: 20, fadeOutMs: 250, gainDb: [-8, -6] })]],
  ] },
  'cello-drone': { loopMs: 8000, designs: [
    // Cello section holding one low C, a double bass in the same bow.
    [[bow('cellos_c2_long', 36.02, 36, { durationMs: 9400, pan: -.35 })], [bow('contrabass_c2_long', 36, 36, { durationMs: 9000, gainDb: [-7, -5], pan: .4 })]],
    // One player drawing slow bows on the open string, each stroke crossing into the next.
    [[strings('solo_cello_c2_01', { lowpassHz: 7000, startMs: 0, pitch: -.06, durationMs: 3900, fadeInMs: 350, fadeOutMs: 700 })], [strings('solo_cello_c2_01', { lowpassHz: 7000, atMs: 3150, startMs: [20, 120], pitch: -.06, durationMs: 3800, fadeInMs: 550, fadeOutMs: 700, gainDb: [-2, 0] })], [strings('solo_cello_c2_01', { lowpassHz: 7000, atMs: 6200, startMs: [20, 120], pitch: -.06, durationMs: 3800, fadeInMs: 550, fadeOutMs: 700 })], [bow('cellos_g2_long', 42.98, 43, { durationMs: 9400, gainDb: [-11, -9], pan: .4 })]],
    // The open fifth, C and G, darker and a third lower.
    [[bow('contrabass_c2_long', 36, 33, { durationMs: 9400, startMs: [20, 60], pan: -.2 })], [bow('cellos_g2_long', 42.98, 40, { durationMs: 9400, gainDb: [-3, -1], pan: .4 })]],
  ] },
  'wind-chimes': { loopMs: 11000, designs: [
    // Koshi chimes in their bamboo tube, soft and round, thin metal tubes ticking far behind.
    [[chime('bamboo_koshi_chime_02', { startMs: [0, 700], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: -.5 }), chime('bamboo_koshi_chime_02', { startMs: [4800, 5600], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: -.5 })], [chime('bamboo_koshi_chime_01', { startMs: [300, 900], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: .6, gainDb: [-2, 0] }), chime('bamboo_koshi_chime_01', { startMs: [3200, 3800], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: .6, gainDb: [-2, 0] })], [chime('metal_tube_chimes_busy_01', { startMs: [0, 3500], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, gainDb: [-18, -16] })]],
    // Big garden chimes, low and slow.
    [[chime('garden_chimes_low_01', { lowpassHz: 7000, startMs: [400, 900], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: -.5 })], [chime('garden_chimes_low_02', { lowpassHz: 7000, startMs: [400, 1200], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: .5 })], [chime('bamboo_koshi_chime_01', { startMs: [500, 8000], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, gainDb: [-9, -7] })]],
    // Another set, lower and calmer, single notes hanging in the air.
    [[chime('koshi_chime_slow_01', { startMs: [4500, 5500], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: -.6 }), chime('koshi_chime_slow_01', { startMs: [7800, 8600], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: -.6 })], [chime('koshi_chime_slow_02', { startMs: [100, 800], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: .6 }), chime('koshi_chime_slow_02', { startMs: [9000, 10200], durationMs: 12400, fadeInMs: 500, fadeOutMs: 900, pan: .6 })]],
  ] },
  triangle: { designs: [
    // A steel triangle struck open and left to ring.
    [[tri('triangle_studio_01', { durationMs: 3000, fadeOutMs: 1800, pitch: [-.8, .8] })], [tri('triangle_small_01', { gainDb: [-10, -8] })]],
    [[tri('triangle_orchestra_01', { durationMs: 3200, fadeOutMs: 1800, pitch: [-.8, .8] })], [tri('triangle_studio_01', { durationMs: 1200, fadeOutMs: 900, gainDb: [-14, -11] })]],
    [[tri('triangle_medium_01', { durationMs: 3000, fadeOutMs: 1800, pitch: [-.8, .8] })], [tri('triangle_orchestra_01', { durationMs: 2000, fadeOutMs: 1300, gainDb: [-9, -6] })]],
  ] },
  tambourine: { designs: [
    // Hit with the fingertips, jingles loud and bright.
    [[tam('tambourine_hit_bright_01', { durationMs: 580, fadeOutMs: 260, pitch: [-1, 1] })], [tam('tambourine_palm_01', { gainDb: [-7, -4] })]],
    // Struck on the knee, woodier.
    [[tam('tambourine_knee_01', { pitch: [-1, 1] })], [tam('tambourine_tap_short_01', { gainDb: [-8, -5] })]],
    // Struck, then the jingles shaken for a moment.
    [[tam('tambourine_tap_short_01', { pitch: [-1, .5] })], [tam('tambourine_palm_01', { gainDb: [-5, -3], pitch: [-1, 1] })], [tam('tambourine_shake_01', { startMs: 270, atMs: 70, durationMs: 620, fadeInMs: 40, fadeOutMs: 300, gainDb: [-9, -7] })]],
    // Heel of the hand, short and dry.
    [[tam('tambourine_palm_01', { durationMs: 420, fadeOutMs: 300, pitch: [-1.5, 0] })], [tam('tambourine_knee_01', { durationMs: 300, fadeOutMs: 220, gainDb: [-9, -7] })]],
  ] },
  shaker: { designs: [
    // One flick of a plastic egg, beads landing together, a maraca with it.
    [[shake('egg_shaker_04', { startMs: 118, durationMs: 230, fadeOutMs: 90, pitch: [-1, 1] }), shake('egg_shaker_02', { startMs: 124, durationMs: 200, fadeOutMs: 90, pitch: [-1, 1] })], [shake('maraca_01', { durationMs: 260, fadeOutMs: 150, gainDb: [0, 1] })], [shake('cabasa_turn_01', { startMs: 47, durationMs: 240, fadeInMs: 4, fadeOutMs: 150, gainDb: [-8, -6] })]],
    // Maraca: seeds in a gourd, a small shaker inside the same stroke.
    [[shake('maraca_01', { pitch: [-1, 1.5] })], [shake('shaker_single_01', { gainDb: [-5, -3] })]],
    // Steel beads flicked once around a cabasa.
    [[shake('cabasa_single_01', { pitch: [-1.5, .5], durationMs: 230, fadeOutMs: 190 })], [shake('cabasa_turn_01', { startMs: 47, durationMs: 150, fadeInMs: 4, fadeOutMs: 100, gainDb: [-13, -11] })], [shake('egg_shaker_03', { startMs: 128, durationMs: 180, fadeOutMs: 90, gainDb: [2, 4] })]],
  ] },
  'guitar-strum': { designs: [
    // Steel-string guitar, one hard down-stroke across a G chord, a second guitar ringing on.
    [[guitar('steel_strum_g_01', { pitch: .45, durationMs: 1150, fadeOutMs: 950 })], [guitar('steel_string_chord_01', { durationMs: 2600, fadeOutMs: 1700, gainDb: [-3, -1] })]],
    // Nylon strings, A minor, thumbed; the pick of a steel guitar on the front.
    [[guitar('nylon_a_minor_01', { pitch: .07, durationMs: 2600, fadeOutMs: 1700 })], [guitar('steel_strum_a_minor_01', { pitch: .38, durationMs: 700, fadeOutMs: 620, gainDb: [-5, -3] })]],
    // E minor, choked early.
    [[guitar('steel_strum_e_minor_01', { pitch: .43, durationMs: 1000, fadeOutMs: 450 })], [guitar('steel_string_chord_01', { durationMs: 700, fadeOutMs: 500, gainDb: [-12, -10] })]],
    // Classical guitar, B flat, rolled gently.
    [[guitar('classical_chord_01', { pitch: -.48, durationMs: 2600, fadeOutMs: 1800 })], [guitar('steel_strum_c_01', { pitch: -1.57, durationMs: 1200, fadeOutMs: 1000, gainDb: [-11, -9] })]],
    // C major, wide open.
    [[guitar('steel_strum_c_01', { pitch: .43, durationMs: 1300, fadeOutMs: 1050 })], [guitar('nylon_c_major_01', { pitch: .15, durationMs: 2600, fadeOutMs: 1700, gainDb: [-3, -1] })]],
  ] },
  'lute-pluck': { designs: [
    // One course of a bouzouki plucked hard, the lower string of the pair speaking with it.
    [[n('bouzouki_a_thumb', 57, { durationMs: 2400, fadeOutMs: 1500 }), n('bouzouki_a', 57, { durationMs: 2400, fadeOutMs: 1500 })], [n('bouzouki_d', 50, { durationMs: 1200, fadeOutMs: 900, gainDb: [-17, -14] })]],
    // Three strings rolled with the thumb.
    [[n('bouzouki_d_thumb', 50, { durationMs: 2400, fadeOutMs: 1500 })], [n('bouzouki_a', 57, { atMs: [38, 48], durationMs: 2300, fadeOutMs: 1500, gainDb: [-3, -1] })], [n('bouzouki_e', 62, { atMs: [82, 98], durationMs: 2300, fadeOutMs: 1500, gainDb: [-4, -2] })]],
    // The thin top string, bright and short.
    [[n('bouzouki_e', 64, { durationMs: 1700, fadeOutMs: 1200 })], [n('bouzouki_a', 57, { durationMs: 900, fadeOutMs: 700, gainDb: [-16, -13] })]],
  ] },
  bagpipe: { designs: [
    // Drones humming, the chanter flicking down onto one held note.
    [[pipes('bagpipe_drones_02', { startMs: [300, 2000], durationMs: 2700, fadeInMs: 120, fadeOutMs: 350, gainDb: -2 })], [pipes('bagpipe_g5_01', { startMs: 300, atMs: 60, durationMs: 75, fadeInMs: 6, fadeOutMs: 10, gainDb: -4 })], [pipes('bagpipe_e5_01', { startMs: 200, atMs: 128, durationMs: 2560, fadeInMs: 8, fadeOutMs: 300, gainDb: -3 })]],
    // Three notes climbing the chord over the drones.
    [[pipes('bagpipe_drones_02', { startMs: [300, 1800], durationMs: 2900, fadeInMs: 120, fadeOutMs: 350, gainDb: -2 })], [pipes('bagpipe_b4_01', { startMs: 200, atMs: 40, durationMs: 420, fadeInMs: 8, fadeOutMs: 12, gainDb: -4 })], [pipes('bagpipe_e5_01', { startMs: 400, atMs: 448, durationMs: 420, fadeInMs: 8, fadeOutMs: 12, gainDb: -3 })], [pipes('bagpipe_g5_01', { startMs: 300, atMs: 856, durationMs: 2000, fadeInMs: 8, fadeOutMs: 300, gainDb: -3 })]],
    // The drones struck in, reeds catching, then two notes falling on the chanter.
    [[pipes('bagpipe_drones_01', { startMs: [0, 60], durationMs: 2900, fadeInMs: 25, fadeOutMs: 350, pitch: .12, gainDb: -1 })], [pipes('bagpipe_g5_01', { startMs: 600, atMs: 640, durationMs: 560, fadeInMs: 8, fadeOutMs: 12, gainDb: -4 })], [pipes('bagpipe_b4_01', { startMs: 500, atMs: 1188, durationMs: 1700, fadeInMs: 8, fadeOutMs: 300, gainDb: -3 })]],
  ] },
  'accordion-chord': { designs: [
    ...inKeys([0, -1, 1],
    // C major squeezed out with both hands, let go cleanly.
    [...together(0, [['accordion_c4', 60], ['accordion_e4', 64], ['accordion_g4', 67], ['accordion_bass_c', 36, { gainDb: -2, startMs: 8 }]], { startMs: 0, durationMs: 640, fadeInMs: 5, fadeOutMs: 90 })],
    // Oom-pah: the bass button, then the chord button answering.
    [...together(0, [['accordion_bass_c', 36]], { startMs: 8, durationMs: 240, fadeInMs: 2, fadeOutMs: 60 }), [accordion('accordion_c_major_short_01', { startMs: 0, atMs: 235, durationMs: 242, fadeInMs: 3, fadeOutMs: 20, gainDb: [-1, 0] })], ...together(235, [['accordion_g4', 67, { gainDb: -6 }]], { startMs: 0, durationMs: 230, fadeInMs: 5, fadeOutMs: 40 })],
    // A minor, melancholy: chord button over a held bass.
    [...together(0, [['accordion_c4', 60], ['accordion_e4', 64], ['accordion_g4', 69, { gainDb: -1 }], ['accordion_bass_c', 33, { gainDb: -1, startMs: 8 }]], { startMs: 0, durationMs: 620, fadeInMs: 5, fadeOutMs: 90 }), [accordion('accordion_a_minor_short_01', { startMs: 0, durationMs: 235, fadeInMs: 3, fadeOutMs: 40, gainDb: [-6, -5] })]],
    ),
  ] },
  'organ-chord': { designs: [
    ...inKeys([0, -1, 1],
    // Full pipe organ, C major, feet and both hands.
    together(0, [['organ_pedal_c2', 36], ['organ_c4_reed', 48], ['organ_c4', 60, { gainDb: -2 }], ['organ_fs4', 64, { gainDb: -3 }], ['organ_a4', 67, { gainDb: -3 }], ['organ_c5', 72, { gainDb: -1 }]], { durationMs: 3600, fadeOutMs: 900 }),
    // C minor, close and ominous.
    together(0, [['organ_pedal_c2', 36, { gainDb: -1 }], ['organ_c4', 60], ['organ_fs4', 63, { gainDb: -1 }], ['organ_a4', 67, { gainDb: -2 }], ['organ_c4_reed', 48, { gainDb: -6 }]], { durationMs: 3600, fadeOutMs: 900 }),
    // One dramatic crushed chord on a church organ, let go into the stone hall.
    [[organ('church_organ_hit_01', { durationMs: 2950, fadeOutMs: 1500 })], ...together(0, [['organ_pedal_c2', 31.2, { gainDb: -4 }]], { durationMs: 1500, fadeOutMs: 900 })],
    ),
  ] },
  'xylophone-run': { designs: [
    ...inKeys([0, -1, 1],
    // Up the bars and a bright knock at the top.
    mallets([72, 76, 79, 84, 88, 91, 96], 62),
    // Tumbling down the scale.
    mallets([96, 95, 93, 91, 89, 88, 86, 84, 83, 81, 79], 52),
    // Zigzag in thirds, a cartoon tiptoe.
    mallets([79, 83, 81, 84, 83, 86, 84, 91], 78),
    ),
  ] },
  victory: { designs: [
    ...inKeys([0, -1, 1],
    // Full brass: two short chords, then the big one held.
    [...together(0, [['trumpet_d5_short', 74], ['trumpet_as4_short', 70, { gainDb: -3 }], ['trombone_f3', 53, { gainDb: -4, durationMs: 230 }]], { durationMs: 300, fadeOutMs: 80 }), ...together(230, [['trumpet_f5_short', 77], ['trumpet_d5_short', 72, { gainDb: -3 }], ['trombone_d3', 53, { gainDb: -4, durationMs: 230 }]], { durationMs: 300, fadeOutMs: 80 }), ...together(500, [['trumpet_c6_held', 82], ['trumpet_f5_held', 77, { gainDb: -3 }], ['trumpet_d5_held', 74, { gainDb: -4 }], ['trombone_c4', 58, { gainDb: -4 }], ['trombone_as2', 46, { gainDb: -3 }]], { durationMs: 2000, fadeOutMs: 500 })],
    // Piano: up the chord in three quick notes and down on it with both hands.
    [...together(0, [['upright_g3', 55, { gainDb: -5 }]], { durationMs: 900, fadeOutMs: 600 }), ...together(120, [['upright_c4', 60, { gainDb: -4 }]], { durationMs: 900, fadeOutMs: 600 }), ...together(240, [['grand_e4', 64, { gainDb: -3 }]], { durationMs: 900, fadeOutMs: 600 }), ...together(380, [['upright_c2', 36], ['upright_c3', 48, { gainDb: -2 }], ['upright_g4', 67, { gainDb: -2 }], ['upright_c5', 72], ['upright_c5', 76, { gainDb: -3 }]], { durationMs: 2300, fadeOutMs: 1500 })],
    // Low brass climbing: trombones and horns, a proud last chord.
    [...together(0, [['trombone_as2', 46]], { durationMs: 330, fadeOutMs: 80 }), ...together(290, [['trombone_f3', 53]], { durationMs: 330, fadeOutMs: 80 }), ...together(580, [['trombone_c4', 58], ['trombone_cs4', 62], ['french_horn_f3', 53, { gainDb: -5 }], ['trombone_as2', 46, { gainDb: -1 }], ['trumpet_as4_held', 70, { gainDb: -6 }]], { durationMs: 2000, fadeOutMs: 500 })],
    ),
  ] },
  defeat: { designs: [
    ...inKeys([0, -1, 1],
    // Trombone sinking down a minor chord, the last note held.
    [...together(0, [['trombone_c4', 60]], { durationMs: 420, fadeOutMs: 110 }), ...together(380, [['trombone_f3', 56]], { durationMs: 420, fadeOutMs: 110 }), ...together(760, [['trombone_f3', 53], ['french_horn_f3', 53, { gainDb: -8 }], ['trombone_d3', 48, { gainDb: -6 }]], { durationMs: 1900, fadeOutMs: 700 })],
    // Piano: three falling notes and a low minor chord left to ring.
    [...together(0, [['upright_c4', 63, { gainDb: -4 }]], { durationMs: 1000, fadeOutMs: 700 }), ...together(260, [['upright_c4', 60, { gainDb: -4 }]], { durationMs: 1000, fadeOutMs: 700 }), ...together(520, [['upright_g3', 55, { gainDb: -3 }]], { durationMs: 1000, fadeOutMs: 700 }), ...together(820, [['upright_c1', 24, { gainDb: -3 }], ['upright_c2', 36], ['upright_c3', 48, { gainDb: -3 }], ['upright_c3', 51, { gainDb: -4 }]], { durationMs: 2500, fadeOutMs: 1700 })],
    // Cellos and basses: three bowed notes stepping down, violins joining the last one, a low drum under it.
    [...together(0, [['cellos_b2', 47]], { gainDb: -3, durationMs: 420, fadeOutMs: 150 }), ...together(330, [['cellos_e2', 43]], { gainDb: -2, durationMs: 420, fadeOutMs: 150 }), ...together(660, [['cellos_e2', 40], ['cellos_b2', 47, { gainDb: -3 }], ['violins_fs4', 67, { gainDb: -5 }]], {}), [war('concert_bass_drum_01', { atMs: 660, durationMs: 1300, fadeOutMs: 1000, gainDb: [-8, -6] })]],
    ),
  ] },
  'clue-found': { designs: [
    ...inKeys([0, -1, 1],
    // Vibraphone: three soft notes that never quite resolve.
    [...together(0, [['vibraphone_g4', 67]], { durationMs: 1700, fadeOutMs: 1200, gainDb: [-4, -3] }), ...together(170, [['vibraphone_c5', 73]], { durationMs: 1700, fadeOutMs: 1200, gainDb: [-3, -2] }), ...together(340, [['vibraphone_e5', 78], ['vibraphone_c4', 61, { gainDb: -9 }]], { durationMs: 2000, fadeOutMs: 1400 })],
    // Celesta, high and curious, three equal steps up.
    [[celesta('gs4', 0, { pitch: -.28, durationMs: 1100, fadeOutMs: 800, gainDb: [-4, -3] })], [celesta('c5', 140, { pitch: -.24, durationMs: 1100, fadeOutMs: 800, gainDb: [-3, -2] })], [celesta('e5', 280, { pitch: -.41, durationMs: 1500, fadeOutMs: 1100 })], ...together(0, [['vibraphone_e5', 76, { gainDb: -11 }]], { durationMs: 1500, fadeOutMs: 1100 })],
    // Harp plucked upward in fifths, like a question.
    [...together(0, [['harp_b3', 59]], { durationMs: 2000, fadeOutMs: 1500, gainDb: -3 }), ...together(120, [['harp_f4', 66]], { durationMs: 2000, fadeOutMs: 1500, gainDb: -2 }), ...together(240, [['harp_c5', 73]], { durationMs: 2000, fadeOutMs: 1500, gainDb: -1 }), ...together(370, [['harp_g5', 80]], { durationMs: 2000, fadeOutMs: 1500 })],
    ),
  ] },
  'danger-sting': { designs: [
    ...inKeys([0, -1, 1],
    // Low piano, a tritone hammered at the bottom of the keyboard.
    [...together(0, [['upright_c1', 24], ['upright_c2', 36, { gainDb: -1 }], ['upright_c2', 37, { gainDb: -3 }], ['upright_g3', 54, { gainDb: -3 }], ['upright_g4', 66, { gainDb: -5 }]], { durationMs: 2600, fadeOutMs: 1800 })],
    // Strings: two short strokes, the second a half step higher and harder.
    [...together(0, [['cellos_e2', 40], ['cellos_b2', 47, { gainDb: -2 }], ['violins_a4', 69, { gainDb: -4 }]], { gainDb: -3, durationMs: 420, fadeOutMs: 160 }), ...together(300, [['cellos_e2', 41], ['cellos_b2', 47], ['violins_e5', 76, { gainDb: -2 }], ['violins_g5', 77, { gainDb: -3 }], ['violins_a4', 70, { gainDb: -3 }]])],
    // Low brass snarling on a clash of neighbouring notes.
    [...together(0, [['trombone_as2', 46], ['trombone_d3', 47, { gainDb: -1 }], ['trombone_f3', 52, { gainDb: -2 }], ['trombone_c4', 58, { gainDb: -4 }]], { durationMs: 1500, fadeOutMs: 500 }), [war('large_bass_drum_01', { durationMs: 1500, fadeOutMs: 1100, gainDb: -4 })]],
    ),
  ] },
  tension: { loopMs: 9000, designs: [
    // Low cellos trembling on the bow, violins a half step out high above.
    [[bow('cellos_c2_tremolo', 35.94, 36, { startMs: [20, 80], durationMs: 5700, fadeInMs: 700, fadeOutMs: 1100, pan: -.4 })], [bow('cellos_c2_tremolo', 35.94, 36, { atMs: 4600, startMs: [150, 300], durationMs: 5600, fadeInMs: 1100, fadeOutMs: 1000, pan: -.4 })], [bow('violins_a3_tremolo', 57, 55, { durationMs: 10100, gainDb: [-9, -7], pan: .5 })], [bow('violas_a4_tremolo', 68.97, 68, { startMs: [700, 1000], durationMs: 10000, gainDb: [-13, -11], pan: .2 })]],
    // Double bass alone in the dark, a tritone shivering over it.
    [[bow('contrabass_c2_tremolo', 35.88, 34, { startMs: [40, 120], durationMs: 5700, fadeInMs: 800, fadeOutMs: 1100 })], [bow('contrabass_c2_tremolo', 35.88, 34, { atMs: 4600, startMs: [1500, 2200], durationMs: 5600, fadeInMs: 1100, fadeOutMs: 1000 })], [bow('violas_a4_tremolo', 68.97, 70, { startMs: [100, 300], durationMs: 10000, gainDb: [-9, -7], pan: -.5 })], [bow('violins_a3_tremolo', 57, 58, { durationMs: 10000, gainDb: [-10, -8], pan: .5 })]],
    // The whole section on one tight, growling chord.
    [[bow('cellos_e2_tremolo', 40.06, 40, { startMs: [20, 120], durationMs: 5700, fadeInMs: 800, fadeOutMs: 1100, pan: -.5 })], [bow('cellos_g2_tremolo', 42.99, 43, { atMs: 4600, startMs: [150, 500], durationMs: 5600, fadeInMs: 1100, fadeOutMs: 1000, pan: .4 })], [bow('cellos_g2_tremolo', 42.99, 41, { startMs: [30, 200], durationMs: 5700, fadeInMs: 800, fadeOutMs: 1100, gainDb: -3, pan: .4 })], [bow('cellos_e2_tremolo', 40.06, 40, { atMs: 4600, startMs: [300, 900], durationMs: 5600, fadeInMs: 1100, fadeOutMs: 1000, pan: -.5 })], [bow('violas_a4_tremolo', 68.97, 71, { startMs: [100, 300], durationMs: 10000, gainDb: [-11, -9] })]],
  ] },
  'countdown-tick': { designs: [
    // Claves: two hardwood sticks, one dry tick.
    [[tick('claves_01', { durationMs: 220, fadeOutMs: 150, pitch: [-1.5, .5] })], [tick('wood_click_01', { durationMs: 120, fadeOutMs: 80, gainDb: [-9, -7] })]],
    // The knock of an old wind-up metronome.
    [[tick('metronome_01', { durationMs: 98, fadeOutMs: 60, pitch: [-1, 1] }), tick('metronome_02', { durationMs: 98, fadeOutMs: 60, pitch: [-1, 1] }), tick('metronome_03', { durationMs: 98, fadeOutMs: 60, pitch: [-1, 1] }), tick('metronome_04', { durationMs: 98, fadeOutMs: 60, pitch: [-1, 1] })], [tick('wood_click_01', { durationMs: 110, fadeOutMs: 70, gainDb: [-7, -5] })], [tick('frog_block_01', { durationMs: 90, fadeOutMs: 70, gainDb: [-9, -7] })]],
    [[tick('wood_click_01', { durationMs: 95, fadeOutMs: 75, pitch: [-1, 1.5] })], [tick('metronome_03', { durationMs: 90, fadeOutMs: 60, gainDb: [-3, -1], highpassHz: 500 }), tick('metronome_01', { durationMs: 90, fadeOutMs: 60, gainDb: [-3, -1], highpassHz: 500 })]],
    // A hollow wooden block, one knock.
    [[tick('frog_block_01', { durationMs: 110, fadeOutMs: 85, pitch: [-1, 1] })], [tick('claves_01', { durationMs: 110, fadeOutMs: 80, gainDb: [-13, -10] })]],
  ] },
  achievement: { designs: [
    ...inKeys([0, -1, 1],
    // Vibraphone running up a major chord and landing on it.
    [...together(0, [['vibraphone_g4', 67]], { durationMs: 700, fadeOutMs: 500, gainDb: -5 }), ...together(85, [['vibraphone_c5', 72]], { durationMs: 700, fadeOutMs: 500, gainDb: -4 }), ...together(170, [['vibraphone_e5', 76]], { durationMs: 700, fadeOutMs: 500, gainDb: -3 }), ...together(300, [['vibraphone_e5', 79], ['vibraphone_c5', 72, { gainDb: -3 }], ['vibraphone_e5', 76, { gainDb: -4 }], ['vibraphone_c4', 60, { gainDb: -4 }]], { durationMs: 1900, fadeOutMs: 1400 })],
    // Harp: a rolled chord, bright at the top.
    [...together(0, [['harp_g3', 55]], { durationMs: 1700, fadeOutMs: 1200, gainDb: -4 }), ...together(45, [['harp_d4', 60]], { durationMs: 1700, fadeOutMs: 1200, gainDb: -4 }), ...together(90, [['harp_f4', 64]], { durationMs: 1700, fadeOutMs: 1200, gainDb: -4 }), ...together(135, [['harp_a4', 67]], { durationMs: 1700, fadeOutMs: 1200, gainDb: -3 }), ...together(180, [['harp_c5', 72]], { durationMs: 1700, fadeOutMs: 1200, gainDb: -2 }), ...together(225, [['harp_e5', 76]], { durationMs: 1700, fadeOutMs: 1200, gainDb: -1 }), ...together(330, [['harp_g5', 79], ['harp_b5', 84, { gainDb: -1 }]], { durationMs: 1900, fadeOutMs: 1400 })],
    // Piano: two quick chords, the second higher and ringing.
    [...together(0, [['upright_c4', 60, { gainDb: -4 }], ['grand_e4', 64, { gainDb: -4 }], ['upright_g4', 67, { gainDb: -3 }]], { durationMs: 300, fadeOutMs: 150 }), ...together(190, [['upright_c3', 48, { gainDb: -3 }], ['grand_g4', 67, { gainDb: -3 }], ['upright_c5', 72], ['upright_c5', 76, { gainDb: -1 }]], { durationMs: 1900, fadeOutMs: 1400 })],
    ),
  ] },
  unlock: { designs: [
    ...inKeys([0, -1, 1],
    // Kalimba, two quick thumbs upward, a vibraphone sounding the same notes.
    [...together(0, [['kalimba_d5', 72], ['vibraphone_c5', 72, { gainDb: -5 }]], { durationMs: 420, fadeOutMs: 260, gainDb: -3 }), ...together(95, [['kalimba_d5', 76], ['vibraphone_e5', 76, { gainDb: 0 }], ['vibraphone_c4', 60, { gainDb: -5 }]], { durationMs: 1200, fadeOutMs: 900 })],
    // Harp: three strings snapped upward.
    [...together(0, [['harp_c5', 72]], { durationMs: 900, fadeOutMs: 600, gainDb: -3 }), ...together(70, [['harp_e5', 77]], { durationMs: 900, fadeOutMs: 600, gainDb: -2 }), ...together(140, [['harp_b5', 84], ['harp_c5', 72, { gainDb: -6 }]], { durationMs: 1300, fadeOutMs: 950 })],
    // Vibraphone, a short note and its octave.
    [...together(0, [['vibraphone_g4', 67]], { durationMs: 260, fadeOutMs: 160, gainDb: -2 }), ...together(110, [['vibraphone_e5', 79], ['vibraphone_c5', 74, { gainDb: -5 }]], { durationMs: 1300, fadeOutMs: 950 })],
    ),
  ] },
  checkpoint: { designs: [
    ...inKeys([0, -1, 1],
    // Vibraphone: two soft notes, the second a fourth up and left to ring.
    [...together(0, [['vibraphone_g4', 67]], { durationMs: 900, fadeOutMs: 700, gainDb: -3 }), ...together(150, [['vibraphone_c5', 72], ['vibraphone_c4', 60, { gainDb: -8 }]], { durationMs: 1600, fadeOutMs: 1200 })],
    // Xylophone, dry and woody, the same idea an octave up.
    [...together(0, [['xylophone_g5', 79]], { durationMs: 500, fadeOutMs: 350, gainDb: -3 }), ...together(120, [['xylophone_c6', 84], ['xylophone_c5', 72, { gainDb: -6 }]], { durationMs: 1100, fadeOutMs: 800 })],
    // Harp: a fifth, then its octave.
    [...together(0, [['harp_f4', 65], ['harp_c5', 72, { gainDb: -3 }]], { durationMs: 1200, fadeOutMs: 900, gainDb: -3 }), ...together(170, [['harp_g5', 77], ['harp_a4', 69, { gainDb: -4 }]], { durationMs: 1700, fadeOutMs: 1300 })],
    ),
  ] },
  'round-start': { designs: [
    // Three big drums: two to get ready, one to go.
    [[war('big_ethnic_drum_sticks_01', { durationMs: 300, fadeOutMs: 200, highpassHz: 500, gainDb: [-3, -2] })], [war('big_ethnic_drum_sticks_01', { atMs: 260, durationMs: 300, fadeOutMs: 200, highpassHz: 500, pitch: 1, gainDb: [-2, -1] })], [war('big_ethnic_drum_mallet_01', { durationMs: 420, fadeOutMs: 260, gainDb: -7 })], [war('big_ethnic_drum_mallet_02', { atMs: 260, durationMs: 420, fadeOutMs: 260, gainDb: -6 })], [war('large_bass_drum_01', { atMs: 520, durationMs: 1900, fadeOutMs: 1300 })], [war('big_ethnic_drum_sticks_01', { atMs: 520, gainDb: [-1, 0] })], [cym('stick_crash_01', { atMs: 520, durationMs: 1700, fadeOutMs: 1300, gainDb: [-8, -6] })]],
    // Trumpets: two short calls and a higher one, all on their feet.
    [...together(0, [['trumpet_as4_short', 70], ['trumpet_d5_short', 74, { gainDb: -3 }]], { durationMs: 280, fadeOutMs: 80, gainDb: -2 }), ...together(240, [['trumpet_as4_short', 70], ['trumpet_f5_short', 74, { gainDb: -3 }]], { durationMs: 280, fadeOutMs: 80, gainDb: -2 }), ...together(480, [['trumpet_c6_held', 82], ['trumpet_f5_held', 77, { gainDb: -3 }], ['trumpet_as4_held', 70, { gainDb: -4 }]], { durationMs: 950, fadeOutMs: 300 })],
    // A short snare roll snapping into a cymbal crash.
    [[roll('snare_roll_loud_01', { startMs: [200, 3000], durationMs: 680, fadeInMs: 380, fadeOutMs: 40, gainDb: -3 })], [roll('snare_roll_with_hit_01', { startMs: 1165, atMs: 640, durationMs: 320, fadeOutMs: 140 })], [cym('clash_cymbals_hard_01', { atMs: 648, durationMs: 1900, fadeOutMs: 1400, gainDb: [-2, 0] })], [war('concert_bass_drum_01', { atMs: 648, durationMs: 900, fadeOutMs: 700, gainDb: [-8, -6] })]],
  ] },
  'ba-dum-tss': { designs: [
    // Snare, snare, then kick and cymbal together: the drummer after a bad joke.
    [[snare('snare_rimshot_01', { durationMs: 260, fadeOutMs: 160, gainDb: [-3, -2] })], [snare('snare_rimshot_01', { atMs: [138, 146], durationMs: 300, fadeOutMs: 180, pitch: -2, gainDb: [-2, -1] })], [cym('stick_crash_01', { atMs: 470, durationMs: 1700, fadeOutMs: 1300 })], [war('concert_bass_drum_01', { atMs: 470, durationMs: 380, fadeOutMs: 280, gainDb: [-3, -1] })]],
    // Two toms and a trashy china.
    [[war('big_ethnic_drum_sticks_01', { durationMs: 300, fadeOutMs: 200, pitch: 4, gainDb: -1 })], [snare('snare_rimshot_01', { durationMs: 180, fadeOutMs: 120, highpassHz: 900, gainDb: [-7, -5] })], [war('big_ethnic_drum_sticks_01', { startMs: 8, atMs: 165, durationMs: 340, fadeOutMs: 220, pitch: 1, gainDb: 0 })], [snare('snare_rimshot_01', { startMs: 8, atMs: 165, durationMs: 180, fadeOutMs: 120, highpassHz: 900, gainDb: [-7, -5] })], [cym('china_cymbal_01', { atMs: 500, durationMs: 1500, fadeOutMs: 1100, gainDb: -1 })], [war('big_ethnic_drum_mallet_01', { atMs: 500, durationMs: 400, fadeOutMs: 300, gainDb: [-2, 0] })]],
    // Snare into tom, a big studio crash.
    [[snare('snare_rimshot_01', { durationMs: 260, fadeOutMs: 160, pitch: 1.5, gainDb: [-3, -2] })], [war('big_ethnic_drum_sticks_01', { atMs: [122, 130], durationMs: 340, fadeOutMs: 220, pitch: 2, gainDb: [-1, 0] })], [cym('studio_crash_01', { atMs: 420, durationMs: 1900, fadeOutMs: 1500 })], [war('large_bass_drum_01', { atMs: 420, durationMs: 450, fadeOutMs: 330, gainDb: [-3, -1] })]],
    // A warm old kit.
    [[joke('edits-rimshot/badumtss_classic_01', 5, { durationMs: 2900, fadeOutMs: 1500 })], [joke('edits-cymbal/crash_cymbal_02', 2, { atMs: 460, gainDb: [-7, -5], highpassHz: 600, pan: 0.4, durationMs: 1800, fadeOutMs: 1300 })]],
    // A dry studio kit.
    [[joke('edits-rimshot/badumtss_open_01', 5, { durationMs: 2600, fadeOutMs: 1400 }), joke('edits-rimshot/badumtss_dry_01', 0, { durationMs: 2600, fadeOutMs: 1400 })], [joke('edits-cymbal/crash_cymbal_03', 12, { atMs: 456, gainDb: [-6, -4], highpassHz: 500, pan: 0.4, durationMs: 1700, fadeOutMs: 1200 })]],
  ] },
  'chime-sweep': { designs: [
    // A finger run along a rack of bar chimes, high to low.
    [[jingle('bar_chimes_sweep_01', { startMs: 6, durationMs: 4300, fadeOutMs: 2400, pitch: [-1.5, 0] })], [jingle('bar_chimes_falling_01', { startMs: [900, 1100], durationMs: 3400, fadeInMs: 500, fadeOutMs: 2000, gainDb: [-8, -6] })]],
    [[jingle('bar_chimes_falling_01', { startMs: 0, durationMs: 3900, fadeOutMs: 2200, pitch: [-1, 1] })], [jingle('bar_chimes_sweep_01', { startMs: 6, atMs: 200, durationMs: 2600, fadeInMs: 200, fadeOutMs: 1800, gainDb: [-12, -9] })]],
    // Brushed with the whole hand, all the bars at once, warmer.
    [[jingle('bar_chimes_brush_01', { startMs: 20, durationMs: 3800, fadeInMs: 60, fadeOutMs: 2300, pitch: [-1, 1] })], [jingle('bar_chimes_sweep_01', { startMs: 6, durationMs: 3000, fadeOutMs: 2000, gainDb: [-9, -7] })]],
  ] },
  'sad-trombone': { designs: [
    ...inKeys([0, -1, 1],
    // Four notes sliding down by half steps, the last one wobbling.
    [...together(0, [['trombone_cs4', 62]], { durationMs: 380, fadeOutMs: 90, gainDb: -1 }), ...together(370, [['trombone_cs4', 61]], { durationMs: 380, fadeOutMs: 90, gainDb: -1, startMs: 14 }), ...together(740, [['trombone_c4', 60]], { durationMs: 380, fadeOutMs: 90, gainDb: -1 }), ...together(1110, [['trombone_c4_vibrato', 59]], { durationMs: 2100, fadeOutMs: 600 })],
    // Three heavy steps down, lower and slower.
    [...together(0, [['trombone_f3', 54]], { durationMs: 420, fadeOutMs: 100, gainDb: -1 }), ...together(420, [['trombone_f3', 53]], { durationMs: 420, fadeOutMs: 100, gainDb: -1, startMs: 16 }), ...together(840, [['trombone_d3', 51], ['trombone_as2', 46, { gainDb: -10 }]], { durationMs: 1900, fadeOutMs: 600 })],
    // Two players, a third apart, giving up together.
    [...together(0, [['trombone_cs4', 61], ['trombone_c4', 58, { gainDb: -3 }]], { durationMs: 330, fadeOutMs: 90 }), ...together(320, [['trombone_c4', 60], ['trombone_f3', 56, { gainDb: -3 }]], { durationMs: 330, fadeOutMs: 90 }), ...together(640, [['trombone_c4_vibrato', 58], ['trombone_f3', 54, { gainDb: -3 }]], { durationMs: 2000, fadeOutMs: 600 })],
    ),
  ] },
  'sleigh-bells': { designs: [
    // One shake of a strap of sleigh bells.
    [[jingle('sleigh_bells_01', { startMs: 3, durationMs: 700, fadeOutMs: 350, pitch: [-1, 1] })], [jingle('sleigh_bells_orchestra_01', { startMs: 10, durationMs: 900, fadeOutMs: 600, gainDb: [-9, -6] })]],
    [[jingle('sleigh_bells_orchestra_01', { startMs: 10, durationMs: 1200, fadeOutMs: 800, pitch: [-1, 1] })], [jingle('sleigh_bells_01', { startMs: 3, durationMs: 300, fadeOutMs: 220, gainDb: [-12, -9] })]],
    // Shaken twice, like a horse taking a step.
    [[jingle('sleigh_bells_01', { startMs: 3, durationMs: 330, fadeOutMs: 220, gainDb: [-3, -1] })], [jingle('sleigh_bells_orchestra_01', { startMs: 10, atMs: [235, 260], durationMs: 1000, fadeOutMs: 700, pitch: [0, 1.5] })], [jingle('sleigh_bells_01', { startMs: 3, atMs: [238, 263], durationMs: 500, fadeOutMs: 350, gainDb: [-5, -3], pitch: -1 })]],
  ] },
};
