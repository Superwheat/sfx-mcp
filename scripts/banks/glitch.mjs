// Glitches, data, screens and signals for video edits and interfaces. The digital takes are CC0 recordings of program files and memory dumps played as audio
// (Glitch Noises, Vladislav Zharkov); the machines around them are real: televisions, video recorders, hard drives, radios, relays and switches.
// Sounds that sit on a cut have their loudest moment at the same time in every seed. See EDITING.md.
const take = pack => (name, startMs = 0, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
// The same settings for every take of one slot.
const all = (settings, pool) => pool.map(layer => ({ ...settings, ...layer }));
// '012 031' → that many takes of one kind.
const set = (pack, prefix) => (numbers, startMs = 0, options) => numbers.split(' ').map(n => take(pack)(`${prefix}_${n}`, startMs, options));

const bit = set('glitch-bits', 'digital_bit'), short = set('glitch-noise-short', 'short_glitch'), noise = set('glitch-noise', 'digital_glitch'), screech = set('glitch-noise', 'digital_screech');
const crackle = set('glitch-crackle', 'digital_crackle'), snap = set('glitch-crackle', 'short_crackle'), distortion = set('glitch-distortion', 'digital_distortion');
const beep = set('glitch-beeps', 'button_beep'), clicky = set('glitch-beeps', 'clicky_beep'), tiny = set('glitch-beeps', 'tiny_beep'), click = set('glitch-clicks', 'digital_click'), select = set('glitch-clicks', 'select_click'), scroll = set('glitch-clicks', 'scroll_tick');
const riser = take('glitch-risers'), whoosh = take('glitch-risers'), scrub = set('glitch-data', 'data_scrub'), shriek = set('glitch-data', 'data_screech'), reading = set('glitch-data', 'data_reading');
const telemetry = set('glitch-telemetry', 'telemetry'), shortTelemetry = set('glitch-telemetry', 'short_telemetry'), brokenTelemetry = set('glitch-telemetry', 'broken_telemetry'), processing = set('glitch-processing', 'processing'), interference = set('glitch-interference', 'digital_interference');
const buzzer = set('glitch-buzzers', 'digital_buzzer'), warning = set('glitch-alerts', 'warning_beep'), cancel = set('glitch-alerts', 'cancel_beep'), machine = take('glitch-machines');
const wall = take('edits-wall-slam'), bang = take('edits-echo-bang'), drum = take('edits-orchestra-drum'), war = take('music-war-drum'), firework = take('edits-firework'), lightning = take('edits-lightning');
const wallSwitch = take('heavy-switches'), power = take('signals-power'), spark = take('electric-spark'), arc = take('signals-electric-arc'), toggle = take('signals-toggle-switch');

// Fragments of a kind that share a character.
const blocks = bit('031 061 058 030 041 064 119'), chips = bit('006 025 029 036 043 060 063 066 144'), frozen = bit('039 079 085 086 054 101 103 059 078'), grains = bit('003 007 011 018 037 050 067 082 093 098 128 150');
const torn = short('038 040 051 065 107 061 110 130 143'), chopped = short('009 044 046 021 056 083 086 099 101 109 117 136 137'), rubbed = short('016 025 030 052 087 089 095 122 149');
const ticks = snap('008 039 006 014 015 027 035 047 049'), splits = snap('003 012 025 030 033 038 044 048');

// One chopped fragment: hard edges, the fizz above 8 kHz taken down.
const cut = (atMs, durationMs, gainDb, pool, options) => all({ atMs, durationMs, gainDb, fadeInMs: 0.5, fadeOutMs: 3, highpassHz: 70, lowpassHz: 8000, pitch: [-1, 1], ...options }, pool);
// Loose fragments, each from another take, at [time, length, level, pan]. The times breathe a little from seed to seed.
const crumbs = (list, pool, options) => list.map(([at, length, gainDb, pan = 0], i) => cut(at < 12 ? at : [at - Math.min(8, at * 0.03), at + Math.min(8, at * 0.03)], length, gainDb, pool.map((_, k) => pool[(k + i * 3) % pool.length]).slice(0, 5), { pan, ...options }));
// Weight under a hit: a real slam or drum, open and short.
const thump = (atMs, gainDb, options) => all({ atMs, gainDb, highpassHz: 38, durationMs: 230, holdMs: 45, decayMs: 55, fadeOutMs: 80, pitch: [-1.5, 0.5], ...options },
  [wall('concrete_wall_slam_01', 5), war('large_bass_drum_01', 9), wall('concrete_wall_slam_02', 5), war('big_ethnic_drum_mallet_01', 6)]);
// A relay or switch snaps on the first sample: the edge of a hit.
const relay = (atMs, gainDb, options) => all({ atMs, gainDb, highpassHz: 500, durationMs: 90, fadeOutMs: 60, pitch: [-2, 0.5], ...options },
  [wallSwitch('fuse_box_switch_01', 11), wallSwitch('circuit_breaker_throw_01', 9), wallSwitch('fuse_box_switch_04', 10), wallSwitch('metal_wall_switch_02', 9), wallSwitch('fuse_box_switch_05', 11)]);
const zap = (atMs, gainDb, options) => all({ atMs, gainDb, highpassHz: 300, lowpassHz: 9000, durationMs: 60, fadeOutMs: 30, pitch: [-4, -1], ...options },
  [spark('taser_spark_01', 1), spark('taser_spark_03', 5), spark('stun_gun_spark_01', 3), spark('bug_zapper_spark_01', 6), spark('taser_spark_04', 3)]);

// The same crumbs, but travelling across the picture: from one side at the first crumb to the other at the last.
const passing = (list, from, pool, options) => crumbs(list.map(([at, length, gainDb]) => [at, length, gainDb, +(from * (1 - 2 * (at - list[0][0]) / Math.max(1, list.at(-1)[0] - list[0][0]))).toFixed(2)]), pool, options);
const within = (from, to, pool) => pool.map(layer => ({ ...layer, startMs: [from, to] }));
const turn = (pool, by) => pool.map((_, k) => pool[(k + by) % pool.length]);
// The fragments run up to the hit faster and faster.
const rush = (hit, count, first, last, spread) => Array.from({ length: count }, (_, i) => { const x = i / (count - 1); return [Math.round(hit - spread * (1 - x) ** 1.7 - 26), Math.round(34 - 14 * x), +(first + (last - first) * x).toFixed(1)]; });
// The cut itself: weight, a snap and one block of data, all on the same moment.
const slam = (atMs, block = blocks, options) => [thump(atMs, -3, options), relay(atMs, -2), cut(atMs, 90, 0, block, { holdMs: 10, decayMs: 40 })];

const elock = take('electronic-lock');
const radio = take('signals-radio'), tube = take('signals-fluorescent-light'), drive = take('signals-hard-drive');
// Beeps on a pitch. Every note of one signal comes from the same beeper.
const beepers = {
  '046': beep('046')[0], '045': beep('045')[0], '048': beep('048')[0], '049': beep('049')[0], '031': beep('031')[0], '036': beep('036')[0], '011': beep('011')[0],
  desk: take('signals-scanner')('cash_desk_beep_01', 16), super: take('signals-scanner')('supermarket_scanner_beep_01', 21), market: take('signals-scanner')('market_scanner_beep_02', 24),
  keypad: take('signals-keypad')('alarm_keypad_beep_04', 102), motorola: take('signals-walkie-talkie')('motorola_double_beep_01', 10),
};
const tones = (atMs, pitch, gainDb, durationMs, name) => [[{ ...beepers[name], atMs, pitch, gainDb, durationMs, highpassHz: 250, lowpassHz: name === 'desk' ? 3000 : 3800, fadeInMs: 1, fadeOutMs: 8 }]];
const bolt = (atMs, gainDb) => all({ atMs, gainDb, durationMs: 200, fadeOutMs: 80, highpassHz: 70, pitch: [-4, -2] }, [take('doors-key-lock')('deadbolt_clunk_b_01', 13), take('doors-prison-door')('prison_door_lock_click_a_01', 143), take('doors-key-lock')('deadbolt_clunk_b_02', 37), take('doors-prison-door')('prison_door_lock_click_a_02', 36), take('doors-key-lock')('deadbolt_clunk_b_03', 15)]);
const push = (atMs, gainDb) => all({ atMs, gainDb, durationMs: 90, fadeOutMs: 50, highpassHz: 250, pitch: [-2, 1] }, [toggle('panel_switch_01', 11), toggle('metal_toggle_01', 10), toggle('metal_toggle_03', 18), toggle('rocker_switch_on_01', 20)]);
// The open channel of a hand radio.
const channel = (atMs, durationMs, gainDb, options) => all({ atMs, durationMs, gainDb, fadeInMs: 1, fadeOutMs: 5, highpassHz: 300, lowpassHz: 5000, ...options }, within(50, 3000, [take('signals-walkie-talkie')('open_channel_noise_01'), radio('beacon_static_01'), take('signals-walkie-talkie')('open_channel_noise_01')]));
// Words of telemetry at uneven moments round the loop.
const telemetryWords = (list, numbers) => list.map(([at, length], i) => cut([at, at + 60], length, i % 3 === 1 ? -4 : 0, turn(telemetry(numbers), i * 3).slice(0, 4), { pitch: [-2 + i % 3, i % 3], lowpassHz: 5500, highpassHz: 200, pan: i % 2 ? 0.5 : -0.4 }));
// Digits tick by, some fall into place with a higher note.
const digits = (from, count, every) => Array.from({ length: count }, (_, i) => { const at = Math.round(i * every + ((i * 7 + from) % 5) * 22); return cut(at, i % 7 === 5 ? 46 : 16, i % 7 === 5 ? -1 : -5, i % 7 === 5 ? beep('045 049 031 036') : turn(tiny('004 006 009 010 011 013 014 015 016 018 019 023'), i * 5 + from).slice(0, 4), { pitch: i % 7 === 5 ? [-7, -5] : [-4, 3], highpassHz: 300, lowpassHz: 6000, pan: ((i * 5) % 9) / 9 - 0.45 }); });
// Letters typed by a machine: words of so many letters, with a breath between them.
const typed = (words, step, pool, options) => { const out = []; let at = 0, k = 0; for (const n of words) { for (let i = 0; i < n; i++) { out.push(cut(at < 12 ? at : [at - 4, at + 4], 18, (k * 5) % 3 === 0 ? 0 : -2, turn(pool, k * 3).slice(0, 4), { highpassHz: 350, lowpassHz: 7000, pitch: [-1.5, 0.5], ...options })); at += step; k++; } at += step * 1.4; } return out; };
// Numbers rolling up: quick at first, slowing into the last ones while the pitch climbs.
const rolled = (count, end, from, to, pool) => Array.from({ length: count }, (_, i) => { const x = i / (count - 1); return cut(Math.round(end * (0.62 * x + 0.38 * x ** 3)), 16, +(-6 + 4 * x).toFixed(1), turn(pool, i).slice(0, 2), { highpassHz: 300, lowpassHz: 7000, pitch: [+(from + (to - from) * x - 0.2).toFixed(1), +(from + (to - from) * x + 0.2).toFixed(1)], pan: i % 2 ? 0.2 : -0.2 }); });
// The supply is cut: a real breaker, the picture tube dying, a disc running down.
const powerCut = atMs => [all({ atMs, gainDb: 0, durationMs: 420, fadeOutMs: 200, highpassHz: 34, pitch: [-2, 0] }, [power('big_breaker_off_01', 42), power('main_breaker_4000_amp_01', 60), wallSwitch('circuit_breaker_throw_01', 9)]), all({ atMs: atMs + 20, gainDb: -12, durationMs: 700, fadeOutMs: 450, highpassHz: 80, lowpassHz: 5000, pitch: 0, pitchTo: -7 }, [drive('ultrastar_spin_down_01', 1200), power('server_spin_down_01', 600), power('external_disk_power_off_01', 300)])];
// Small high notes light up in one chord.
const shimmer = (atMs, k) => [[0, -12], [64, -8], [118, -5], [190, 0], [270, 4]].map(([at, pitch], i) => cut(atMs + at, 70, -5 - i * 0.7, [[beep('049')[0], beep('045')[0]], [beep('048')[0], beep('049')[0]], [beep('045')[0], beep('031')[0]]][k], { pitch, highpassHz: 400, lowpassHz: 5000, holdMs: 10, decayMs: 22, pan: i % 2 ? 0.6 : -0.6 }));
const hologramHum = (atMs, gainDb, durationMs, options) => all({ atMs, gainDb, durationMs, fadeInMs: 300, fadeOutMs: 420, pitch: [4, 7], highpassHz: 320, lowpassHz: 4000, ...options }, within(500, 4000, [take('signals-electric-hum')('walk_in_fridge_buzz_01'), { ...take('signals-neon')('neon_sign_buzz_01'), pitch: [-9, -6] }, take('signals-electric-hum')('cabinet_hum_01')]));
// Beeps closing in on the target.
const closing = (name, pitch) => [0, 160, 292, 398, 482, 546].flatMap((at, i) => tones(at, pitch + i * 0.4, -3 + i * 0.4, 48 - i * 2, name));
const surge = (atMs, durationMs, gainDb) => { const swell = (at, gain, more) => all({ atMs: at, durationMs: durationMs - at + atMs, gainDb: gain, fadeInMs: durationMs - at + atMs - 20, fadeOutMs: 4, highpassHz: 34, lowpassHz: 7000, pitch: [-2, 0], pitchTo: [5, 7], ...more }, within(500, 3000, [take('signals-electric-hum')('walk_in_fridge_buzz_01'), take('signals-electric-hum')('tannoy_mains_hum_01'), take('signals-electric-hum')('cabinet_hum_01'), take('signals-neon')('neon_lamp_hum_01')])); return [swell(atMs, gainDb - 8), swell(atMs + 550, gainDb, { pitch: [2, 4], pitchTo: [9, 11] })]; };
const blownFuse = atMs => [all({ atMs, gainDb: 0, durationMs: 700, fadeOutMs: 400, highpassHz: 34, pitch: [-3, 0] }, [arc('flashover_bang_01', 8), bang('echo_bang_01', 6), bang('echo_bang_02', 5)]), all({ atMs, gainDb: -2, durationMs: 400, fadeOutMs: 200 }, [power('big_breaker_off_01', 42), wallSwitch('circuit_breaker_throw_01', 9), power('main_breaker_4000_amp_01', 60)]), all({ atMs: atMs + 60, gainDb: -13, durationMs: 600, fadeOutMs: 300, highpassHz: 600, pan: 0.4 }, [arc('spark_crackle_02', 900), arc('spark_crackle_01', 1000), arc('flashover_end_01', 50)])];
// Loose glitches strewn round a loop, never evenly.
const strewn = (from, count, pool) => Array.from({ length: count }, (_, i) => { const at = Math.round((i + 0.5 * ((i * 11 + from) % 7) / 7) * 7600 / count); return cut([at, at + 120], 24 + ((i * 37 + from * 5) % 90), -2 - (i * 3 + from) % 4, turn(pool, i * 4 + from).slice(0, 5), { pan: ((i * 7 + from) % 11) / 10 - 0.5, pitch: [-4, 2] }); });

const vhs = take('glitch-vhs'), tv = take('glitch-television'), phone = take('glitch-phone-interference'), disc = take('glitch-hard-drive'), cable = take('glitch-bad-cable'), digital = take('glitch-digital-radio'), relayed = take('glitch-relay'), clock = take('glitch-alarm-clock'), alarm = take('glitch-alarms');
const mouse = (name, numbers) => set('glitch-mouse', name)(numbers), floppy = set('glitch-floppy', 'amiga_floppy');
// A design may list a single take where it has no alternatives.
const boxed = design => design.map(pool => [pool].flat());
// A key of a real video recorder clunks down.
const deck = (atMs, gainDb) => all({ atMs, gainDb, durationMs: 300, fadeOutMs: 160, highpassHz: 60, pitch: [-3, 0] }, [vhs('vcr_key_01', 1), vhs('vcr_key_03', 1), vhs('vcr_key_07', 0), vhs('vcr_key_05', 0), vhs('vcr_key_04', 1), vhs('vcr_key_02', 0)]);
// The snow of an empty channel fades up on the screen.
const snow = (atMs, durationMs, gainDb, options) => all({ atMs, durationMs, gainDb, fadeInMs: 500, fadeOutMs: 420, highpassHz: 150, lowpassHz: 7000, ...options }, [tv('vintage_tv_static_01', [500, 4500]), { ...take('signals-television')('old_tube_tv_static_01', [300, 1500]), lowpassHz: 4000 }, tv('vintage_tv_static_01', [5000, 9000]), { ...take('signals-television')('tv_static_01', [300, 1500]), lowpassHz: 4000 }]);
// The picture shrinks to a dot.
const collapse = (atMs, gainDb) => all({ atMs, durationMs: 330, gainDb, fadeInMs: 1, holdMs: 30, decayMs: 90, fadeOutMs: 60, highpassHz: 120, lowpassHz: 7000, pitch: 2, pitchTo: -22 }, [tv('vintage_tv_static_01', [500, 9000]), take('signals-television')('old_tube_tv_static_01', [300, 1500]), take('signals-television')('tv_static_01', [300, 1500])]);
const knob = (atMs, gainDb) => all({ atMs, gainDb, durationMs: 240, fadeOutMs: 120, highpassHz: 60, pitch: [-4, -1] }, [vhs('vcr_key_04', 1), vhs('vcr_key_02', 0), wallSwitch('metal_wall_switch_04', 9), take('signals-button')('heavy_button_01', 9), vhs('vcr_key_03', 1)]);
const speakerHum = gainDb => all({ durationMs: 9300, gainDb, lowpassHz: 2500 }, [take('signals-electric-hum')('canal_transformer_01', [0, 3000]), take('signals-computer-room')('office_computer_running_01', [0, 3000])]);
// A digital hand radio losing its channel.
const drops = (times, gainDb) => times.map((at, i) => all({ atMs: [at, at + 250], gainDb: gainDb - i % 2 * 2, durationMs: [1000, 1500], highpassHz: 200, fadeInMs: 1, fadeOutMs: 5, pan: i % 2 ? 0.4 : -0.3 }, [digital('radio_dropouts_01', [0, 600]), digital('radio_dropouts_02', 0), digital('radio_dropouts_01', [300, 900])]));
// The focus motor of a camera lens, slowed down until it could move an arm.
const servo = (atMs, durationMs, gainDb, pitch, options) => all({ atMs, durationMs, gainDb, pitch, fadeInMs: 3, fadeOutMs: 8, highpassHz: 150, lowpassHz: 8000, ...options }, set('glitch-servo', 'lens_servo')(['01 04 09 07 15', '02 05 10 06 16'][Math.round(atMs) % 2], 70));
// A disc drive looking for something: arms and heads, without the whine of the motor.
const seeks = [disc('failing_drive_seeks_01', [3500, 5500], { highpassHz: 900 }), disc('conner_seek_test_01', 240, { highpassHz: 350 }), disc('failing_drive_seeks_03', [500, 9000], { highpassHz: 900 }), disc('caviar_seek_test_01', [700, 1900], { highpassHz: 350 }), disc('failing_drive_seeks_02', [500, 9000], { highpassHz: 900 })];
const chirps = [digital('usb_chatter_02', 100), digital('usb_chatter_02', 720), digital('usb_chatter_02', 1130), ...within(200, 4000, shriek('002 009 010'))];
// One beep of a clock on every step of the loop, so the loop closes on the beat.
const beeps = (every, pool, durationMs, gainDb, options, offset = 0) => Array.from({ length: Math.ceil(9000 / every) + 1 }, (_, i) => turn(pool, i).map(layer => ({ atMs: offset + i * every, durationMs, gainDb, fadeInMs: 1, fadeOutMs: 25, highpassHz: 200, ...options, ...layer })));

export default {
  // ---- glitches ----
  'glitch-hit': { designs: [
    // A block of data slams in, two crumbs fall off it, and it stops.
    [thump(0, -1), relay(0, -3), cut(0, 80, 0, blocks, { holdMs: 10, decayMs: 38 }), ...crumbs([[104, 36, -6, -0.5], [168, 24, -9, 0.5], [232, 12, -12, -0.2]], chips)],
    // The picture tears: a crackle with a spark in it, chopped twice.
    [thump(0, -2), zap(0, -3), cut(0, 100, 0, splits, { holdMs: 8, decayMs: 48 }), ...crumbs([[122, 40, -5, 0.5], [196, 18, -10, -0.5], [222, 14, -11, 0.3]], ticks.concat(splits))],
    // A frozen buffer buzzes for a moment, then breaks up.
    [thump(0, -1), relay(0, -4), cut(0, 34, -1, chips), cut(34, 105, -5, frozen, { pitch: [-5, -2], lowpassHz: 6000 }), ...crumbs([[162, 26, -7, -0.4], [214, 32, -9, 0.4]], chopped)],
    // Heavy distortion, cut off hard.
    [thump(0, -2), relay(0, -4), cut(0, 160, 0, distortion('002 015 016 017 020 018 019 013'), { holdMs: 8, decayMs: 75 }), ...crumbs([[186, 22, -8, 0.5], [240, 30, -11, -0.4]], blocks)],
    // Torn noise with its own gaps, one last tick.
    [thump(0, -1), zap(0, -5), cut(0, 220, 0, torn, { holdMs: 8, decayMs: 100 }), ...crumbs([[250, 14, -10, 0.4]], ticks)],
  ] },
  'glitch-short': { designs: [
    // Torn noise, gone at once.
    [cut(0, 130, 0, torn, { highpassHz: 160, holdMs: 40, decayMs: 50 }), relay(0, -6, { highpassHz: 900 }), thump(0, -10, { durationMs: 90 })],
    // Two chips of data with a hair of silence between them.
    [cut(0, 42, 0, chips, { highpassHz: 160 }), cut([60, 70], 30, -4, blocks, { highpassHz: 160, pan: 0.4 }), cut([104, 116], 14, -9, ticks, { highpassHz: 300, pan: -0.4 }), thump(0, -11, { durationMs: 90 })],
    // A crackle that snaps shut.
    [cut(0, 110, 0, splits, { highpassHz: 160, holdMs: 50, decayMs: 40 }), zap(0, -5, { pitch: [-2, 1] }), thump(0, -12, { durationMs: 90 })],
    // A selection beep that breaks.
    [cut(0, 120, 0, select('011 017 020 021 005 002'), { highpassHz: 160, lowpassHz: 7000, pitch: [-3, 0] }), cut([128, 138], 16, -8, chips, { highpassHz: 200 }), thump(0, -12, { durationMs: 90 })],
  ] },
  'glitch-stutter': { designs: [
    // The buffer catches faster and faster, each repeat another crumb and a little higher, then one block shuts it.
    [...[[0, 60, -3], [138, 52, -5], [250, 44, -5], [342, 36, -4], [416, 30, -4], [474, 26, -3], [520, 22, -3], [556, 18, -2]].map(([at, length, gain], i) => crumbs([[at, length, gain, i % 2 ? 0.45 : -0.45]], chopped.slice(i).concat(chopped), { pitch: [i * 0.7 - 1, i * 0.7] })[0]),
      cut(590, 95, 0, blocks, { holdMs: 50, decayMs: 40 }), thump(590, -2), relay(590, -5)],
    // It starts hard and runs down: the gaps widen and the crumbs sink.
    [thump(0, -2), relay(0, -5), ...[[0, 30, 0], [44, 28, -2], [96, 32, -3], [160, 36, -4], [242, 42, -5], [350, 48, -6], [494, 60, -7]].map(([at, length, gain], i) => crumbs([[at, length, gain, i % 2 ? -0.45 : 0.45]], frozen.slice(i).concat(frozen), { pitch: [-i * 1.2 - 1, -i * 1.2], lowpassHz: 6500 - i * 300 })[0])],
    // Two bursts and a stumble, like a scratched disc trying to read.
    [thump(0, -3), ...crumbs([[0, 34, -1, -0.4], [52, 26, -4, 0.4], [92, 20, -5, -0.2], [212, 44, -2, 0.4], [282, 22, -5, -0.4], [318, 18, -6, 0.2], [352, 14, -7, 0], [506, 80, -1, 0]], splits.concat(ticks)), relay(506, -5), thump(506, -5)],
    // A gate opens and closes over one torn stretch of noise, never for the same time twice.
    [thump(0, -3), ...crumbs([[0, 70, -1, 0.3], [96, 24, -4, -0.5], [146, 52, -3, 0.5], [232, 16, -6, -0.5], [270, 84, -2, 0.2], [384, 22, -5, -0.4], [424, 14, -7, 0.4], [470, 62, -4, 0]], short('005 006 010 018 034 049 058 081 094 132'))],
  ] },
  'glitch-crackle': { designs: [
    // A real cable with a broken wire.
    [thump(0, -8), all({ durationMs: 640, fadeInMs: 0.3, holdMs: 330, decayMs: 160, fadeOutMs: 60, highpassHz: 60, lowpassHz: 9000, pitch: [-2, 1] }, [cable('cable_sputter_02', 34), cable('cable_sputter_03', 48), cable('cable_crackle_03', 100), cable('cable_crackle_04', 2700)]), ...crumbs([[0, 50, -3, 0.4], [140, 24, -8, -0.4]], splits)],
    // Broken contacts spit, thinning out.
    [thump(0, -8), cut(0, 620, 0, crackle('016 019 020 005', 0), { holdMs: 160, decayMs: 230, highpassHz: 120, fadeOutMs: 40 }), cut(0, 700, -7, [arc('spark_crackle_01', 40), arc('spark_crackle_02', 20), arc('spark_crackle_01', 900), arc('spark_crackle_02', 1040)], { holdMs: 250, decayMs: 200, highpassHz: 700, pan: 0.4, fadeOutMs: 60 })],
    // Real electric sparks jump in a dry burst.
    [thump(0, -8), cut(0, 620, 0, [arc('spark_crackle_02', 300), arc('spark_crackle_01', 260), arc('spark_crackle_02', 1220), arc('spark_crackle_01', 1310)], { holdMs: 200, decayMs: 200, highpassHz: 160, pitch: [-5, -2], fadeOutMs: 60 }), ...crumbs([[0, 60, -3, -0.4], [180, 40, -6, 0.5], [330, 26, -9, -0.5]], splits)],
    // Short crackles tumble over each other.
    [thump(0, -7), ...crumbs([[0, 110, 0, 0], [128, 70, -4, 0.5], [214, 90, -4, -0.5], [330, 40, -7, 0.3], [402, 50, -8, -0.3], [498, 20, -11, 0.5], [560, 14, -13, -0.4]], splits.concat(snap('022 031 036 041 010 026')), { highpassHz: 120 })],
  ] },
  'glitch-long': { designs: [
    // A hit, then the signal sinks and drops out again and again until it dies.
    [thump(0, -1), relay(0, -4), cut(0, 330, 0, within(0, 60, noise('055 025 058 081 125 148 126 096')), { pitchTo: [-5, -3], holdMs: 200, decayMs: 200, fadeOutMs: 6 }), ...crumbs([[372, 46, -4, 0.5], [446, 150, -3, -0.3], [640, 30, -7, 0.5], [700, 24, -8, -0.5], [806, 190, -5, 0.2], [1040, 34, -9, -0.4], [1124, 18, -12, 0.4]], torn.concat(chopped), { pitch: [-4, -2] })],
    // Heavy distortion with its own holes, a frozen buffer in the middle of it.
    [thump(0, -2), zap(0, -5), cut(0, 1150, 0, distortion('012 014 017 020 021 013'), { holdMs: 500, decayMs: 500, fadeOutMs: 20, lowpassHz: 7000 }), cut([410, 430], 120, -4, frozen, { pitch: [-6, -3], pan: 0.5, lowpassHz: 5500 }), cut([760, 790], 70, -6, blocks, { pan: -0.5 }), cut([1190, 1210], 18, -10, ticks, { pan: 0.3 })],
    // Two signals fight for one channel: wobbling data against torn noise.
    [thump(0, -2), relay(0, -5), cut(0, 190, 0, within(200, 4000, shriek('001 002 003 004 010'))), cut(196, 88, -2, torn, { pan: 0.4 }), cut(290, 260, -2, within(200, 4000, shriek('009 016 010 002')), { pitch: [-5, -3], pan: -0.4 }), cut(560, 40, -5, blocks, { pan: 0.4 }), cut(636, 170, -4, within(200, 2800, shriek('003 006 001 024')), { pitch: [-8, -5], pitchTo: -12, pan: 0.2 }), ...crumbs([[840, 60, -5, -0.4], [942, 24, -9, 0.4], [1010, 40, -10, -0.2]], chopped)],
    // Crackle eats through a stuck picture, then the picture is gone.
    [thump(0, -2), zap(0, -4), cut(0, 900, -2, crackle('002 006 015 016 012'), { holdMs: 300, decayMs: 500, fadeOutMs: 30 }), ...crumbs([[0, 180, -1, 0], [236, 90, -4, 0.4], [420, 130, -4, -0.4], [640, 40, -7, 0.3]], frozen, { pitch: [-5, -2], lowpassHz: 6000 }), cut([1010, 1030], 90, -6, blocks, { holdMs: 40, decayMs: 40 })],
  ] },
  'glitch-text': { designs: [
    // Letters flicker through wrong signs and lock in place.
    [...crumbs([[0, 16, -5, -0.5], [38, 12, -8, 0.3], [70, 20, -6, -0.2], [128, 10, -9, 0.5], [156, 14, -7, -0.4], [214, 10, -9, 0.1], [240, 12, -8, 0.4], [312, 10, -10, -0.3], [372, 10, -9, 0.2]], chips.concat(ticks), { highpassHz: 500, lowpassHz: 7500, pitch: [0, 5] }), cut([466, 476], 70, 0, clicky('015 025 005 013 012 022'), { holdMs: 25, decayMs: 25, pitch: [-3, 0] }), cut([466, 476], 12, -4, ticks, { highpassHz: 300 })],
    // A quick rattle of little beeps that speeds up into one bright tick.
    [...[0, 74, 136, 190, 236, 276, 310, 338, 362].map((at, i) => cut(at, 13, +(-9 + i * 0.6).toFixed(1), turn(tiny('001 004 006 009 010 013 015 016 019 023'), i * 3).slice(0, 4), { highpassHz: 400, pitch: [i * 0.5 - 3, i * 0.5 - 1], pan: i % 2 ? 0.4 : -0.4 })), cut(392, 44, 0, chips, { highpassHz: 180, holdMs: 20, decayMs: 15 }), relay(392, -5, { highpassHz: 900 })],
    // The line tears twice and settles.
    [cut(0, 44, 0, torn, { highpassHz: 300 }), ...crumbs([[70, 14, -7, 0.4], [104, 10, -9, -0.4], [210, 34, -3, 0.3], [262, 12, -8, -0.3], [296, 12, -10, 0.5], [350, 10, -11, -0.2]], chopped, { highpassHz: 350, pitch: [0, 4] }), cut([430, 444], 70, -2, beep('045 047 048 049 033 031'), { holdMs: 20, decayMs: 25, pitch: [-5, -2] })],
  ] },
  'glitch-blip': { designs: [
    // One small tone with a torn edge.
    [cut(0, 70, 0, beep('045 049 031 032 047 033'), { highpassHz: 150, holdMs: 35, decayMs: 20, pitch: [-3, 1] }), cut(0, 9, -3, ticks, { highpassHz: 400 }), cut([78, 86], 12, -9, chips, { highpassHz: 400, pan: 0.4 })],
    // The tone jumps up before it is finished.
    [cut(0, 32, -1, beep('048 011 022 012 036'), { highpassHz: 150, pitch: [-7, -5] }), cut(38, 52, 0, beep('048 011 022 012 036'), { highpassHz: 150, holdMs: 20, decayMs: 20, pitch: [0, 2], pan: 0.2 }), relay(0, -8, { highpassHz: 1200, durationMs: 40, fadeOutMs: 25 })],
    // A chirp of raw data.
    [cut(0, 60, 0, clicky('016 021 009 012 005 013'), { highpassHz: 150, holdMs: 30, decayMs: 20, pitch: [-2, 2], pitchTo: 5 }), cut(0, 14, -4, chips, { highpassHz: 400 }), cut([66, 74], 10, -8, ticks, { highpassHz: 400, pan: -0.4 })],
    // Two broken bits stuck together.
    [cut(0, 24, 0, chips, { highpassHz: 200, pitch: [0, 3] }), cut(27, 40, -2, tiny('011 014 012 023 013'), { highpassHz: 200, pitch: [-4, -1], pan: 0.3 }), relay(0, -7, { highpassHz: 1200, durationMs: 40, fadeOutMs: 25 })],
  ] },
  'glitch-drop': { designs: [
    // The sound card runs out of power: a stuck block sinks two octaves and lands.
    [relay(0, -4), cut(0, 560, -1, within(100, 1400, reading('004 009 012 013')), { pitch: [0, 1], pitchTo: [-26, -22], fadeOutMs: 30, lowpassHz: 7000 }), cut(0, 520, -5, within(0, 60, noise('055 058 096 125 126 081')), { pitch: 0, pitchTo: -20, holdMs: 100, decayMs: 300 }), thump(560, 0, { durationMs: 420, holdMs: 90, decayMs: 110, fadeOutMs: 200, pitch: [-4, -2] }), cut(560, 40, -4, blocks), relay(560, -5)],
    // Wobbling data falls down a shaft.
    [cut(0, 580, -1, within(200, 4000, shriek('001 002 004 009 010 024')), { pitch: [2, 4], pitchTo: [-24, -20], lowpassHz: 7000, fadeOutMs: 30 }), relay(0, -5), ...crumbs([[120, 30, -8, 0.5], [262, 40, -8, -0.5], [430, 50, -8, 0.3]], chopped), relay(590, -4), cut(590, 40, -5, blocks), thump(590, 0, { durationMs: 420, holdMs: 90, decayMs: 110, fadeOutMs: 200, pitch: [-4, -2] })],
    // It falls in steps, each one lower and longer than the last.
    [relay(0, -5), ...[[0, 60], [66, 70], [146, 82], [242, 96], [354, 120], [492, 150]].map(([at, length], i) => cut(at, length, +(-1 - i * 0.8).toFixed(1), turn(blocks.concat(chips), i * 5).slice(0, 5), { pitch: [-i * 4 - 1, -i * 4 + 1], pitchTo: -i * 4 - 4, pan: i % 2 ? 0.25 : -0.25 })), relay(660, -4), cut(660, 40, -5, blocks), thump(660, 0, { durationMs: 420, holdMs: 90, decayMs: 110, fadeOutMs: 200, pitch: [-4, -2] })],
  ] },
  'glitch-riser': { designs: [
    // Interference climbs while fragments come faster and faster, then everything is cut. Loudest at 2.0 s.
    [all({ durationMs: 1996, fadeInMs: 1700, fadeOutMs: 4, gainDb: -13, pitch: [-6, -4], pitchTo: [2, 4], highpassHz: 60, lowpassHz: 7000 }, [riser('riser_interference', 300), riser('riser_wishmaster', 300), riser('riser_overwhelmed', 300), riser('riser_data_sent', 300)]), ...rush(2000, 15, -15, -3, 1900).map(([at, length, gain], i) => cut(at, Math.round(length * 1.7), gain, turn(chopped.concat(torn), i * 5).slice(0, 6), { pitch: [i * 0.5 - 6, i * 0.5 - 4], pan: +(0.6 - i * 0.08).toFixed(2) })), ...slam(2000)],
    // A stuck buffer is wound up from a growl to a scream. Loudest at 2.0 s.
    [all({ durationMs: 1996, fadeInMs: 1900, fadeOutMs: 4, gainDb: -13, pitch: [-22, -19], pitchTo: [3, 5], highpassHz: 60, lowpassHz: 7000 }, within(100, 1500, shriek('001 002 004 009 010 024'))), all({ atMs: 900, durationMs: 1096, fadeInMs: 1080, fadeOutMs: 4, gainDb: -3, pitch: [-13, -11], pitchTo: [4, 6], highpassHz: 60, lowpassHz: 7500, pan: 0.5, panTo: -0.3 }, within(100, 2500, shriek('009 010 024 001 002 004'))), all({ durationMs: 1996, fadeInMs: 1800, fadeOutMs: 4, gainDb: -14, pitch: 0, lowpassHz: 7000 }, [riser('riser_bsod', 300), riser('riser_disk_format', 300), riser('riser_confirm_deletion', 300)]), ...passing(rush(2000, 8, -18, -8, 1300), -0.6, splits), ...slam(2000, chips)],
    // A telemetry pulse doubles its speed and breaks at the top. Loudest at 2.0 s.
    [...rush(2000, 24, -14, -3, 1970).map(([at, length, gain], i) => cut(at, length, gain, turn(blocks.concat(chips), i * 3).slice(0, 6), { pitch: [i * 0.3 - 5, i * 0.3 - 3], pan: +(-0.6 + i * 0.05).toFixed(2) })), all({ durationMs: 1996, fadeInMs: 1700, fadeOutMs: 4, gainDb: -12, pitch: [-5, -3], pitchTo: [3, 5], lowpassHz: 7000 }, [riser('riser_kernel_panic', 300), riser('riser_static_void', 300), riser('riser_scraping', 300)]), ...slam(2000, frozen)],
  ] },
  'glitch-impact': { designs: [
    // A wall of sound comes down and the signal shatters after it.
    [all({ gainDb: 0, durationMs: 1500, fadeOutMs: 500, pitch: [-3, -1], highpassHz: 34 }, [bang('echo_bang_01', 6), bang('echo_bang_02', 5), bang('echo_bang_03', 5)]), [war('large_bass_drum_01', 9, { gainDb: -4, durationMs: 900, fadeOutMs: 400 })], relay(0, -4), cut(0, 160, -1, blocks, { holdMs: 10, decayMs: 70 }), ...crumbs([[190, 60, -8, 0.6], [296, 34, -11, -0.6], [372, 90, -12, 0.3], [530, 24, -15, -0.4], [640, 40, -17, 0.6], [820, 16, -20, -0.6]], chopped)],
    // Power bang, then sparks and loose bits rain down.
    [all({ gainDb: 0, durationMs: 1200, fadeOutMs: 500, pitch: [-4, -2], highpassHz: 34 }, [arc('flashover_bang_01', 8), wall('concrete_wall_slam_01', 5), wall('concrete_wall_slam_02', 5)]), [drum('bass_drum_fff_01', 8, { gainDb: -7, durationMs: 1200, fadeOutMs: 600 })], relay(0, -3), cut(0, 220, -1, distortion('002 015 016 017 020'), { holdMs: 8, decayMs: 85 }), cut([120, 140], 900, -12, [arc('spark_crackle_02', 0), arc('spark_crackle_01', 200), arc('spark_crackle_02', 900)], { pan: 0.5, decayMs: 500, highpassHz: 500, fadeOutMs: 200 }), ...crumbs([[230, 80, -9, -0.6], [402, 40, -13, 0.5], [560, 26, -16, -0.3], [700, 50, -18, 0.4]], frozen, { pitch: [-8, -4], lowpassHz: 5500 })],
    // One dead block and a long digital fall into silence.
    [all({ gainDb: 0, durationMs: 1000, fadeOutMs: 500, pitch: [-3, -1], highpassHz: 34 }, [wall('concrete_wall_slam_02', 5), bang('echo_bang_01', 6), wall('concrete_wall_slam_01', 5)]), [war('concert_bass_drum_01', 7, { gainDb: -8.5, durationMs: 1300, fadeOutMs: 700 })], relay(0, -4), cut(0, 1100, -5, within(200, 4000, shriek('002 004 009 010 001')), { pitch: [-2, 0], pitchTo: [-28, -24], holdMs: 20, decayMs: 330, fadeOutMs: 200, lowpassHz: 7000 }), cut(0, 90, 0, blocks, { holdMs: 10, decayMs: 40 }), ...crumbs([[260, 30, -12, 0.6], [410, 20, -15, -0.6], [610, 14, -18, 0.4]], ticks)],
  ] },
  'transition-glitch': { designs: [
    // Fragments rush in from the left, the cut lands, the rest falls to the right. Loudest at 0.2 s.
    [...passing(rush(200, 6, -13, -7, 172), 0.6, chopped), ...slam(200), ...passing([[298, 40, -7], [362, 26, -10], [424, 30, -11], [478, 14, -14]], -0.1, chips)],
    // The picture tears and snaps over. Loudest at 0.2 s.
    [cut(0, 196, -7, torn, { fadeInMs: 120, pan: 0.6, panTo: 0 }), ...passing(rush(200, 4, -14, -8, 120), -0.6, ticks), thump(200, -3), zap(200, -1), relay(200, -4), cut(200, 120, 0, splits, { holdMs: 8, decayMs: 50 }), ...passing([[330, 50, -6], [402, 20, -10], [450, 34, -12]], 0.5, chopped)],
    // Data is dragged up to the cut and jams there. Loudest at 0.2 s.
    [cut(0, 197, -6, within(200, 4000, shriek('001 002 004 009 010 024')), { fadeInMs: 100, pitch: [-14, -11], pitchTo: 2, pan: -0.6, panTo: 0.1, lowpassHz: 7000 }), ...slam(200, frozen), cut(282, 90, -5, frozen, { pitch: [-5, -2], pan: 0.3, lowpassHz: 6000 }), ...passing([[388, 26, -9], [452, 20, -12]], 0.5, blocks)],
    // Two false starts, then it goes. Loudest at 0.2 s.
    [cut(0, 36, -6, chips, { pan: -0.5 }), cut([86, 92], 54, -7, chopped, { pan: 0.5 }), ...slam(200, distortion('002 015 016 003 005')), cut([296, 304], 120, -6, crackle('006 012 015 024'), { holdMs: 40, decayMs: 60, pan: -0.4 }), ...passing([[440, 22, -11], [486, 12, -14]], 0.4, ticks)],
  ] },
  'transition-glitch-long': { designs: [
    // The signal comes apart, is cut, and never quite recovers. Loudest at 0.6 s.
    [cut(0, 560, -9, within(200, 4000, scrub('004 011 012 017 021')), { fadeInMs: 400, pitch: [-8, -6], pitchTo: 0, pan: -0.6, panTo: 0.2, lowpassHz: 7000 }), ...passing(rush(600, 10, -16, -7, 560), 0.6, chopped), ...slam(600), cut(690, 140, -5, frozen, { pitch: [-5, -2], pan: -0.3, lowpassHz: 6000 }), ...passing([[860, 60, -7], [960, 26, -10], [1030, 44, -10], [1130, 18, -13], [1210, 14, -16]], -0.5, torn)],
    // It breaks once, breathes, then breaks for good. Loudest at 0.6 s.
    [cut(0, 110, -5, distortion('012 014 017 020 021'), { pan: 0.5 }), ...passing([[150, 24, -10], [214, 14, -13]], 0.4, ticks), cut(330, 262, -6, torn, { fadeInMs: 220, pan: 0.6, panTo: -0.1 }), thump(600, -3), zap(600, -2), relay(600, -3), cut(600, 180, 0, distortion('002 015 013 003 005 006'), { holdMs: 8, decayMs: 85 }), ...passing([[806, 90, -6], [940, 30, -10], [1010, 60, -10], [1140, 16, -14], [1230, 12, -17]], -0.6, chopped)],
    // Data is wound up, jams, and is thrown away. Loudest at 0.6 s.
    [cut(0, 597, -6, within(200, 4000, shriek('001 002 004 009 010 024')), { fadeInMs: 420, pitch: [-20, -17], pitchTo: 3, pan: 0.6, panTo: -0.1, lowpassHz: 7000 }), ...passing(rush(600, 6, -15, -8, 330), -0.5, blocks), ...slam(600, chips), cut(684, 520, -5, within(200, 4000, shriek('002 010 001 009 024 004')), { pitch: [-2, 0], pitchTo: -22, holdMs: 60, decayMs: 260, fadeOutMs: 80, pan: 0, panTo: 0.6, lowpassHz: 7000 }), ...passing([[900, 30, -10], [1060, 22, -13], [1240, 12, -17]], -0.4, chips)],
  ] },
  'transition-data': { designs: [
    // A stream of data flies past and locks in. Loudest at 0.35 s.
    [cut(0, 348, -5, within(200, 4000, scrub('003 005 007 010 013 022')), { fadeInMs: 240, pitch: [-5, -3], pitchTo: 5, pan: -0.6, panTo: 0.3, lowpassHz: 7500 }), ...passing(rush(350, 8, -14, -8, 300), -0.6, clicky('005 012 013 015 021 022 025')), relay(350, -1), thump(350, -4), cut(350, 70, 0, chips, { holdMs: 8, decayMs: 32 }), cut(436, 60, -8, beep('045 049 048 036 011'), { holdMs: 20, decayMs: 20, pitch: [-2, 2], pan: 0.3 }), cut([530, 545], 34, -13, beep('045 049 048 036 011'), { pitch: [3, 5], pan: -0.2 })],
    // Telemetry ticks race across the picture. Loudest at 0.35 s.
    [...passing(rush(350, 11, -15, -6, 320), 0.6, tiny('001 004 006 009 010 013 015 016 019 023'), { pitch: [-2, 3] }), all({ durationMs: 347, fadeInMs: 260, fadeOutMs: 4, gainDb: -7, pitch: [-4, -2], pitchTo: 4, highpassHz: 200, lowpassHz: 7500, pan: 0.6, panTo: -0.3 }, within(200, 3000, telemetry('002 003').concat(brokenTelemetry('002 003 005 008')))), ...slam(350, blocks), ...passing([[452, 20, -9], [516, 16, -11], [600, 12, -14]], -0.1, clicky('005 012 013 015 022'))],
    // A file is read in one breath. Loudest at 0.35 s.
    [cut(0, 347, -4, within(100, 1100, reading('002 007 011 008')), { fadeInMs: 200, pitch: [-9, -7], pitchTo: 3, pan: 0.6, panTo: -0.1, lowpassHz: 7500 }), relay(350, -1), thump(350, -3), cut(350, 34, -1, chips, { holdMs: 8, decayMs: 15 }), cut(350, 90, -5, select('011 014 024 017'), { pitch: [-2, 1], lowpassHz: 7000 }), cut(446, 170, -6, within(100, 1100, reading('011 002 007 013')), { pitch: [0, 1], pitchTo: -9, decayMs: 70, pan: -0.1, panTo: -0.6 })],
  ] },

  // ---- data ----
  'data-scan': { designs: [
    // The beam sweeps across, reads the lines, and beeps.
    [cut(0, 760, -4, within(200, 4000, shriek('001 002 004 009 010 024')), { fadeInMs: 320, fadeOutMs: 200, pitch: [-13, -11], pitchTo: [1, 3], pan: -0.6, panTo: 0.6, highpassHz: 200, lowpassHz: 5500 }), [toggle('panel_switch_01', 11, { gainDb: -5, highpassHz: 300, durationMs: 80 })], ...passing([[150, 14, -9], [262, 12, -10], [330, 16, -9], [478, 12, -10], [560, 16, -9], [668, 12, -10]], -0.6, chips, { highpassHz: 400 }), ...tones(830, 0, 0, 90, 'desk'), ...tones(830, -4, -12, 120, '036')],
    // Two quick passes, up and back, over a ticking counter.
    [cut(0, 370, -4, within(200, 4000, shriek('002 010 004 001 009 024')), { fadeInMs: 200, fadeOutMs: 60, pitch: [-10, -8], pitchTo: [0, 2], pan: -0.6, panTo: 0.6, highpassHz: 200, lowpassHz: 5500 }), cut(400, 370, -5, within(200, 4000, shriek('010 001 002 024 004 009')), { fadeInMs: 40, fadeOutMs: 240, pitch: [0, 2], pitchTo: [-12, -10], pan: 0.6, panTo: -0.6, highpassHz: 200, lowpassHz: 5500 }), relay(0, -6, { highpassHz: 900 }), ...tones(820, -7, 0, 60, '048'), ...tones(884, -2, 0, 60, '048')],
    // A telemetry pulse walks across the field and is confirmed.
    [cut(0, 800, -3, within(100, 4000, telemetry('002 003').concat(brokenTelemetry('003 002'))), { fadeInMs: 40, fadeOutMs: 20, pitch: [-7, -5], pitchTo: [3, 5], pan: 0.6, panTo: -0.6, highpassHz: 180, lowpassHz: 6000 }), relay(0, -4, { highpassHz: 700 }), ...tones(850, 0, 0, 110, 'market'), ...tones(850, 0, -12, 60, '045')],
  ] },
  'data-read': { designs: [
    // A drive arm jumps and a block of data comes off the disc.
    [cut(0, 210, 0, within(100, 1100, reading('002 007 011 013')), { highpassHz: 120, lowpassHz: 7000 }), all({ gainDb: -2, durationMs: 900, highpassHz: 150, fadeOutMs: 40, pan: 0.3 }, seeks), relay(0, -4), ...crumbs([[252, 90, -3, -0.4], [376, 34, -6, 0.4], [430, 150, -3, -0.2], [620, 30, -7, 0.5], [686, 110, -5, 0]], chips.concat(chopped), { highpassHz: 160 })],
    // Bursts between pauses, every one from another place on the disc.
    [cut(0, 130, 0, within(200, 4000, scrub('003 005 007 010 013 022')), { highpassHz: 120 }), relay(0, -4), cut([176, 184], 60, -4, within(200, 4000, scrub('008 009 012 019 023 025')), { pan: 0.4 }), cut([276, 288], 190, -2, within(200, 4000, scrub('001 006 011 017 020 024')), { pan: -0.4 }), cut([512, 520], 44, -6, within(200, 4000, scrub('003 007 010 022')), { pan: 0.4 }), cut([590, 604], 130, -4, within(200, 4000, scrub('005 013 021 016')), { pan: 0 })],
    // A short telemetry word, twice, the second time complete.
    [cut(0, 260, 0, shortTelemetry('003 004 005 010 002'), { highpassHz: 120, lowpassHz: 7000 }), relay(0, -4), cut([330, 345], 460, -2, shortTelemetry('006 007 008 009 001'), { highpassHz: 120, lowpassHz: 7000, fadeOutMs: 8, pan: 0.2 }), ...tones(820, 0, -6, 60, '045')],
  ] },
  'data-transfer': { designs: [
    // Packets go out one after another, faster and higher, and the last one is confirmed.
    [...[0, 200, 380, 536, 670, 786, 886, 972].map((at, i) => cut(at, 74 - i * 3, -4 + (i % 2 ? -3 : 0), turn(clicky('016 021 009 012 005 013 022 025').concat(chips), i * 3).slice(0, 5), { highpassHz: 160, lowpassHz: 6500, pitch: [i - 5, i - 3], pan: +(-0.6 + i * 0.17).toFixed(2) })), cut(0, 1060, -14, within(200, 4000, scrub('002 006 013 016 018')), { fadeInMs: 300, fadeOutMs: 30, pan: -0.5, panTo: 0.5, pitch: [-4, -2], pitchTo: 3, lowpassHz: 5000, highpassHz: 250 }), relay(0, -5), ...tones(1080, -5, 0, 60, '045'), ...tones(1146, 0, 0, 70, '045')],
    // Two processors talk: one asks low, the other answers high.
    [cut(0, 420, -1, processing('004 008 013 025 003'), { pan: -0.4, lowpassHz: 6500, highpassHz: 120, fadeOutMs: 6 }), relay(0, -4), cut([470, 484], 620, -2, processing('006 011 022 018'), { pan: 0.4, lowpassHz: 6500, highpassHz: 160, fadeOutMs: 8, pitch: [1, 3] }), ...tones(1140, -5, -2, 70, '048'), ...tones(1206, 2, -2, 60, '048')],
    // A stream swells through the cable and stops dead at the end of the file.
    [cut(0, 1050, -2, within(100, 3000, brokenTelemetry('002 003 008 012').concat(telemetry('002'))), { fadeInMs: 200, pitch: [-6, -4], pitchTo: [4, 6], pan: -0.6, panTo: 0.6, lowpassHz: 6500, highpassHz: 140 }), relay(0, -6), relay(1052, -3), cut(1052, 40, -2, chips), ...tones(1150, 0, -3, 90, 'desk')],
  ] },
  'data-corrupt': { designs: [
    // It reads clean for a moment, trips, and tears itself apart.
    [cut(0, 240, -5, within(100, 3000, telemetry('002 003').concat(brokenTelemetry('003'))), { highpassHz: 200, lowpassHz: 6000, pitch: [0, 2] }), thump(250, -3), relay(250, -3), cut(250, 190, 0, torn, { pitchTo: -6 }), ...crumbs([[478, 60, -3, 0.5], [566, 130, -3, -0.4], [742, 30, -6, 0.5], [800, 80, -5, -0.2], [930, 20, -9, 0.4], [990, 12, -11, -0.3]], frozen.concat(chopped), { pitch: [-7, -2] })],
    // The file sinks while pieces fall out of it.
    [cut(0, 980, -2, within(200, 4000, scrub('005 007 010 013 022 003')), { pitch: [1, 2], pitchTo: [-20, -16], highpassHz: 80, lowpassHz: 7000, fadeOutMs: 12 }), relay(0, -4), ...crumbs([[190, 50, -2, 0.5], [330, 26, -4, -0.5], [476, 90, -2, 0.4], [650, 40, -4, -0.4], [790, 60, -4, 0.2]], splits.concat(chips)), cut(1010, 60, -2, blocks, { holdMs: 20, decayMs: 25 }), thump(1010, -4)],
    // A stuck word is repeated wrong, every time a little more broken.
    [cut(0, 120, -2, frozen, { pitch: [0, 1] }), relay(0, -5), cut(150, 96, -2, frozen, { pitch: [-2, -1], pan: 0.3 }), cut(290, 130, -1, frozen, { pitch: [-5, -3], pan: -0.3 }), cut(452, 50, -2, torn, { pan: 0.4 }), cut(560, 190, 0, frozen, { pitch: [-10, -8], pitchTo: -16, lowpassHz: 6000 }), ...crumbs([[784, 34, -5, -0.4], [858, 16, -8, 0.4], [906, 60, -5, 0]], splits), thump(560, -3)],
  ] },
  'data-processing': { designs: [
    // The machine thinks aloud in little phrases.
    [cut(0, 1300, 0, processing('011 017 012 022 019 018'), { lowpassHz: 6500, highpassHz: 110, fadeOutMs: 10, pan: -0.15 }), relay(0, -4), all({ gainDb: -8, durationMs: 1300, highpassHz: 200, fadeOutMs: 60, pan: 0.4 }, seeks)],
    // Drive arms chatter, answers flicker back.
    [all({ gainDb: 0, durationMs: 1350, highpassHz: 150, fadeOutMs: 40, pan: -0.2 }, seeks), ...crumbs([[90, 40, -4, 0.5], [212, 22, -7, 0.2], [330, 60, -4, 0.5], [520, 18, -7, 0.1], [574, 34, -5, 0.5], [760, 50, -4, 0.3], [858, 16, -8, 0.5], [1010, 70, -4, 0.4], [1130, 24, -7, 0.1]], clicky('005 009 012 013 016 021 022 025').concat(tiny('010 011 013 016')), { highpassHz: 200, lowpassHz: 6000, pitch: [-4, 3] }), relay(0, -4)],
    // Two short jobs and a longer one.
    [cut(0, 380, 0, processing('008 013 025 003'), { lowpassHz: 6500, highpassHz: 110, pan: -0.4 }), relay(0, -4), cut([420, 440], 300, -3, processing('004 013 023 024 016'), { lowpassHz: 6500, highpassHz: 160, pan: 0.4, pitch: [1, 3] }), cut([780, 800], 640, -1, processing('006 011 018 021'), { lowpassHz: 6500, highpassHz: 110, pan: 0, pitch: [-3, -1], fadeOutMs: 10 })],
  ] },
  'processing-complete': { designs: [
    [cut(0, 400, -4, processing('003 004 008 013 025'), { lowpassHz: 6000, highpassHz: 140, fadeOutMs: 6 }), relay(0, -7), ...tones(440, -7, 0, 90, '046'), ...tones(540, 0, 0, 108, '046'), relay(540, -8)],
    [...passing([[0, 40, -7], [74, 30, -8], [132, 26, -8], [180, 24, -7], [222, 22, -7], [258, 20, -6]], -0.5, tiny('010 011 013 016 018 023'), { highpassHz: 250, pitch: [-3, 3] }), ...tones(330, -8, 0, 60, '049'), ...tones(396, -4, 0, 60, '049'), ...tones(462, -1, 0, 80, '049'), relay(462, -6)],
    [all({ gainDb: -3, durationMs: 420, highpassHz: 200, fadeOutMs: 10 }, seeks), ...tones(430, 0, 0, 85, 'desk'), ...tones(540, 5, -1, 85, 'desk')],
    [cut(0, 380, -4, shortTelemetry('003 004 005 010 008'), { lowpassHz: 6000, highpassHz: 140, fadeOutMs: 6 }), relay(0, -7), ...tones(420, 0, 0, 85, 'super'), ...tones(520, 4, 0, 85, 'super'), relay(520, -9)],
  ] },
  'data-stream': { loopMs: 8000, designs: [
    // Files pour through a wide cable.
    [cut(0, 9200, 0, within(0, 500, scrub('002 006 018')), { pan: -0.6, lowpassHz: 5000, highpassHz: 150, pitch: 0, fadeOutMs: 5 }), cut(0, 9200, -1, within(0, 500, scrub('011 013 016')), { pan: 0.6, lowpassHz: 5000, highpassHz: 150, pitch: 0 })],
    // Packets: quick ticks with small holes between them.
    [cut(0, 9200, 0, within(0, 300, [take('glitch-telemetry')('telemetry_003'), take('glitch-telemetry')('broken_telemetry_003')]), { pitch: 0, lowpassHz: 5500, highpassHz: 250, pan: -0.3 }), cut(0, 9100, -4, [take('glitch-telemetry')('telemetry_002'), take('glitch-telemetry')('broken_telemetry_002')], { pan: 0.5, pitch: [-7.5, -7], lowpassHz: 5000, highpassHz: 200 }), cut(0, 9200, -16, within(0, 500, scrub('007 015 020')), { pitch: 0, lowpassHz: 3500, highpassHz: 200 })],
    // A warbling line, like a modem that never finishes.
    [cut(0, 9200, 0, within(0, 700, [machine('machine_hard_drive_goes_eeeeee'), shriek('001')[0], shriek('023')[0]]), { pan: 0.3, lowpassHz: 4000, highpassHz: 200, pitch: [-7, -5] }), cut(0, 9200, -6, within(0, 700, [machine('machine_scrambler'), machine('machine_data_cruncher')]), { pan: -0.6, lowpassHz: 5000, highpassHz: 200, pitch: 0 })],
  ] },
  'telemetry': { loopMs: 8000, designs: [
    // A satellite link: words of data with gaps, over the breath of the receiver.
    [cut(0, 9100, -9, within(0, 1500, [radio('longwave_static_01'), radio('beacon_static_01'), radio('beacon_static_02')]), { pitch: 0, lowpassHz: 5000, highpassHz: 150, fadeOutMs: 5 }), ...telemetryWords([[0, 700], [1050, 420], [1900, 900], [3150, 380], [3900, 720], [5000, 460], [5800, 800], [6980, 560], [7760, 200]], '001 005 010 011 015 017 012 014')],
    // The receiver itself, warbling.
    [cut(0, 9200, -2, within(0, 1200, [machine('machine_receiver'), machine('machine_jammer')]), { pitch: 0, lowpassHz: 5500, pan: -0.3 }), ...telemetryWords([[300, 460], [1300, 800], [2700, 420], [3500, 700], [4800, 380], [5500, 900], [6900, 520]], '005 010 012 015 017 014 011 001')],
    // One long broken transmission.
    [cut(0, 9200, 0, within(0, 200, [take('glitch-telemetry')('broken_telemetry_003'), take('glitch-telemetry')('telemetry_003'), take('glitch-telemetry')('broken_telemetry_005')]), { pitch: 0, lowpassHz: 5500, highpassHz: 160, pan: -0.25 }), cut(0, 9100, -12, within(0, 1500, [radio('beacon_static_02'), radio('longwave_static_01')]), { pitch: 0, lowpassHz: 5000, pan: 0.4 })],
  ] },
  'decrypting': { loopMs: 8000, designs: [
    // The key is searched: a wobbling cipher and digits that keep falling into place.
    [cut(0, 9200, -3, within(0, 1500, shriek('001 004 024')), { pitch: [-5, -3], lowpassHz: 5000, highpassHz: 200, pan: -0.4 }), ...digits(0, 38, 210)],
    [cut(0, 9200, 0, within(0, 1200, [machine('machine_decryption_server'), machine('machine_hard_drive_goes_eeeeee')]), { pitch: [-5, -3], lowpassHz: 5000, highpassHz: 160, pan: 0.3 }), ...digits(3, 30, 262)],
    [cut(0, 9200, -1, [machine('machine_melodic_data', 0), machine('machine_laz0rs', 1500)], { pitch: [-0.4, -0.2], lowpassHz: 5000, highpassHz: 160, pan: -0.3 }), ...digits(7, 34, 232)],
  ] },
  'terminal-text': { designs: [
    // Green letters run across an old screen, word by word.
    [...typed([5, 3, 7, 4, 6], 38, click('001 003 005 008 013 018 020 022')), relay(1190, -5, { highpassHz: 500 })],
    // Each letter has a small beep.
    [...typed([4, 8, 3, 6, 5], 40, tiny('010 016 023 014 013'), { pitch: [-3, -1.5], holdMs: 8, decayMs: 6 }), cut(1240, 40, -2, beep('045 049'), { pitch: [-6, -5], highpassHz: 200, holdMs: 20, decayMs: 12 })],
    // The line prints with a dry tick and ends on a key.
    [...typed([7, 2, 5, 6, 4], 36, scroll('011 012 013 015 016 020').concat(click('010 012 013'))), [toggle('metal_toggle_01', 9, { atMs: 1160, gainDb: -4, durationMs: 90, highpassHz: 300, fadeOutMs: 40 })]],
  ] },
  'count-up': { designs: [
    // A number rolls up, slows on the last digits and lands.
    [...rolled(26, 1000, -7, 5, tiny('010 016 023 013 014')), cut(1080, 60, 0, chips, { highpassHz: 200, holdMs: 15, decayMs: 20 }), relay(1080, -4), ...tones(1080, 0, 0, 70, '045')],
    [...rolled(22, 900, -5, 7, click('001 003 005 008 013 018')), ...rolled(22, 900, -7, 5, tiny('011 004 009 018')).map(p => p.map(l => ({ ...l, gainDb: l.gainDb - 7 }))), ...tones(980, 0, 0, 85, 'desk'), relay(980, -5)],
    [...rolled(24, 960, -8, 4, clicky('015 025 022 020')), ...tones(1040, -4, 0, 60, '045'), ...tones(1104, 0, 0, 70, '045'), relay(1104, -5)],
  ] },

  // ---- access, errors, power ----
  'access-granted': { designs: [
    // Two rising tones.
    [...tones(0, -7, 0, 95, '046'), ...tones(104, 0, 0, 108, '046')],
    // A real scanner beep, twice.
    [...tones(0, 0, 0, 80, 'super'), ...tones(100, 5, 0, 85, 'super')],
    // Three quick steps up.
    [...tones(0, -12, 0, 56, '049'), ...tones(62, -8, 0, 56, '049'), ...tones(124, -5, 0, 90, '049')],
    // A keypad accepts the code.
    [...tones(0, -7, 0, 120, 'keypad'), ...tones(140, -2, 0, 125, 'keypad')],
    // A word of data, then yes.
    [cut(0, 150, -4, clicky('016 018 009').concat(chips), { highpassHz: 200, lowpassHz: 6000 }), ...tones(180, -3, 0, 85, 'desk'), ...tones(280, 2, 0, 85, 'desk')],
  ] },
  'electronic-lock-open': { designs: [
    // The motor of an electronic deadbolt draws the bolt back and stops with a clack.
    [all({ durationMs: 1950, highpassHz: 90, fadeInMs: 6, fadeOutMs: 120, pitch: [-0.5, 0.5] }, [elock('servo_deadbolt_01', 30), elock('servo_deadbolt_02', 60)])],
    // A keycard lock: the magnet snaps and the latch is free.
    [all({ durationMs: 130, highpassHz: 150, fadeOutMs: 70, pitch: [-1, 1] }, [elock('hotel_lock_click_02', 6), elock('hotel_lock_click_01', 5)]), all({ atMs: [62, 74], gainDb: [-3, -1], durationMs: 240, highpassHz: 90, fadeOutMs: 140, pitch: [0, 2] }, [take('doors-key-lock')('deadbolt_clunk_b_02', 34), take('doors-key-lock')('deadbolt_clunk_b_01', 13)])],
    // The heavy bolt of a secured door.
    [relay(0, -5), bolt([38, 46], 0)],
  ] },
  'access-denied': { designs: [
    // Two low buzzes, the second one longer.
    [cut(0, 120, 0, buzzer('022'), { pitch: 0, lowpassHz: 3800 }), cut(185, 330, 0, buzzer('022'), { pitch: -1, lowpassHz: 3800 }), relay(0, -4), relay(185, -7)],
    // A tone that drops in the middle.
    [cut(0, 480, 0, warning('009 012 013'), { pitch: [-1, 0], lowpassHz: 4000, fadeOutMs: 10 }), relay(0, -4)],
    // Three short refusals.
    [cut(0, 80, 0, buzzer('009'), { pitch: 4, lowpassHz: 3500 }), cut(118, 80, -1, buzzer('009'), { pitch: 4, lowpassHz: 3500 }), cut(250, 290, 0, buzzer('009'), { pitch: 0, lowpassHz: 3500 }), relay(0, -4), relay(250, -7)],
    [cut(0, 130, 0, buzzer('012'), { pitch: 2, lowpassHz: 3800 }), cut(190, 270, 0, buzzer('012'), { pitch: -3, lowpassHz: 3800 }), relay(0, -4), thump(190, -9)],
    // One long refusal.
    [cut(0, 380, 0, buzzer('020'), { pitch: [-3, -2], lowpassHz: 4200 }), relay(0, -4)],
  ] },
  'system-error': { designs: [
    // A sour tone breaks up.
    [cut(0, 290, 0, warning('011 015 006'), { pitch: [-1, 1], lowpassHz: 5000 }), relay(0, -4), ...crumbs([[318, 40, -5, 0.4], [392, 24, -8, -0.4], [440, 14, -11, 0.2]], chopped)],
    // A burst of broken data, then a low verdict.
    [cut(0, 90, -2, blocks), thump(0, -4), relay(0, -4), cut([130, 140], 360, 0, buzzer('016 011 001 013'), { pitch: [-1, 1], lowpassHz: 4000, fadeOutMs: 8 })],
    // The falling pair.
    [cut(0, 280, 0, warning('007 004 001'), { pitch: [-5, -3], lowpassHz: 5000 }), relay(0, -4), cut([300, 312], 150, -3, frozen, { pitch: [-9, -7], lowpassHz: 5000 }), cut([484, 496], 16, -9, ticks)],
    // Three stabs, each lower.
    [cut(0, 80, 0, cancel('023'), { pitch: [0, 1], lowpassHz: 5000 }), cut(120, 90, -1, cancel('023'), { pitch: [-4, -3], lowpassHz: 5000 }), cut(262, 220, 0, buzzer('013 011 012'), { pitch: [-2, 0], lowpassHz: 4000 }), relay(0, -4), relay(262, -7)],
  ] },
  'system-warning': { designs: [
    // High, low, high.
    [...tones(0, -5, 0, 145, '046'), ...tones(200, -10, 0, 190, '046'), ...tones(440, -5, 0, 145, '046'), relay(0, -8)],
    // Three urgent pulses with a break after the second.
    [...tones(0, -6, 0, 95, '031'), ...tones(140, -6, -1, 95, '031'), ...tones(390, -6, 0, 95, '031'), ...tones(530, -3, 0, 80, '031'), relay(0, -8), relay(400, -9)],
    // Two two-tone calls, the second pushed higher.
    [...tones(0, -2, 0, 85, 'super'), ...tones(90, -7, 0, 110, 'super'), ...tones(320, 0, 0, 85, 'super'), ...tones(410, -5, 0, 120, 'super'), relay(0, -8)],
    // A double beep, and again lower.
    [...tones(0, 2, 0, 170, 'motorola'), ...tones(270, -3, 0, 230, 'motorola'), relay(0, -8)],
  ] },
  'system-crash': { designs: [
    // Everything freezes on one buzzing moment, stumbles, falls, and the power goes.
    [relay(0, -4), cut(0, 640, -2, within(100, 800, reading('004 009 012')), { pitch: [-3, -1], lowpassHz: 6000 }), cut([664, 676], 90, -3, frozen, { pan: 0.4 }), cut([786, 800], 60, -3, frozen, { pan: -0.4, pitch: [-4, -2] }), cut(880, 520, -2, within(200, 4000, shriek('001 002 004 009 010')), { pitch: [-5, -3], pitchTo: -30, lowpassHz: 6000, fadeOutMs: 20 }), ...powerCut(1420)],
    // A hard fault: hit, torn noise, one long stuck tone, dead.
    [thump(0, -1), relay(0, -4), cut(0, 170, 0, torn), cut([200, 212], 900, -3, [buzzer('024')[0], machine('machine_digital_fog_horn_001', 100), machine('machine_digital_fog_horn_003', 100), machine('machine_quad_damage', 0)], { pitch: [-3, 0], pitchTo: [-8, -5], lowpassHz: 5000, fadeOutMs: 6 }), ...crumbs([[420, 40, -4, 0.5], [690, 26, -5, -0.5], [900, 60, -4, 0.4]], chopped), ...powerCut(1180)],
    // The picture falls to bits faster and faster until nothing is left.
    [relay(0, -4), thump(0, -3), ...rush(1300, 15, -4, -2, 1274).map(([at, length, gain], i) => cut(at, Math.round(length * 2.2), gain, turn(frozen.concat(torn), i * 5).slice(0, 5), { pitch: [-i * 0.8, 1 - i * 0.8], pan: i % 2 ? 0.45 : -0.45 })), ...powerCut(1330)],
  ] },
  'system-boot': { designs: [
    // The button, the drive winding up, one test beep, the first files.
    [[take('glitch-floppy')('ibm_5150_switch_on_01', 2, { gainDb: 0, durationMs: 1200, fadeOutMs: 700, highpassHz: 60, lowpassHz: 9000 }), take('glitch-floppy')('pc_286_switch_on_01', 2, { gainDb: 0, durationMs: 1200, fadeOutMs: 700, highpassHz: 60, lowpassHz: 9000 })], relay(0, -4), all({ gainDb: -8, durationMs: 2300, fadeInMs: 300, fadeOutMs: 500, highpassHz: 90, lowpassHz: 6000 }, [drive('deskstar_spin_up_01', 200), power('hard_disks_spin_up_01', 300), power('server_spin_up_01', 300)]), ...tones(620, -5, 0, 90, '045'), all({ atMs: 940, gainDb: -3, durationMs: 700, highpassHz: 200, fadeOutMs: 30 }, seeks), cut(1700, 260, -5, processing('004 008 013 025'), { lowpassHz: 5500, highpassHz: 160 }), ...tones(2010, -7, -2, 90, '046'), ...tones(2110, 0, -2, 108, '046')],
    // Relays, a hum, data waking up in short words.
    [[wallSwitch('circuit_breaker_throw_01', 9, { gainDb: 0, durationMs: 260, fadeOutMs: 120 })], all({ atMs: 40, gainDb: -17, durationMs: 2000, fadeInMs: 200, fadeOutMs: 500, pitch: -9, pitchTo: 0, highpassHz: 90 }, [take('signals-neon')('neon_lamp_hum_01', 1000), take('signals-electric-hum')('tannoy_mains_hum_01', 1000)]), relay([240, 250], -6), ...crumbs([[430, 40, -7, -0.4], [560, 90, -6, 0.4], [760, 60, -6, -0.3], [900, 160, -5, 0.3], [1130, 240, -4, 0]], chips.concat(clicky('016 018 021')), { highpassHz: 160, lowpassHz: 6000 }), ...tones(1480, -12, 0, 70, '049'), ...tones(1556, -5, 0, 70, '049'), ...tones(1632, 0, 0, 70, '049'), relay(1632, -8)],
    // An old office machine: switch, fan, beep, floppy and disc.
    [[toggle('industrial_spring_switch_01', 18, { gainDb: 0, durationMs: 160, fadeOutMs: 80 })], all({ gainDb: -12, durationMs: 2200, fadeInMs: 400, fadeOutMs: 500, highpassHz: 130, lowpassHz: 5000 }, [take('signals-computer-room')('office_computer_running_01', 1000), take('signals-computer-room')('buzzing_pc_fan_01', 1000)]), all({ atMs: 260, gainDb: -7, durationMs: 1500, fadeInMs: 200, fadeOutMs: 300, highpassHz: 200, lowpassHz: 6000 }, [power('dvd_drive_spin_up_01', 200), power('external_disk_power_off_01', 1100)]), ...tones(700, 0, 0, 90, 'desk'), all({ atMs: 1050, gainDb: -4, durationMs: 900, highpassHz: 200, fadeOutMs: 60 }, seeks), relay(1960, -4), ...tones(1960, -4, -3, 80, '046')],
  ] },
  'hologram-on': { designs: [
    // The lamp flickers twice, the picture swells up out of the noise and stands there humming.
    [relay(0, -3), all({ gainDb: -3, durationMs: 500, highpassHz: 300, lowpassHz: 8000, fadeOutMs: 150 }, [tube('tube_start_03', 0), tube('tube_start_02', 0), tube('tube_restrike_01', 100)]), cut(120, 640, -4, within(200, 4000, shriek('001 002 004 009 010 024')), { fadeInMs: 420, fadeOutMs: 160, pitch: [-16, -13], pitchTo: [0, 2], lowpassHz: 4500, highpassHz: 160, pan: -0.5, panTo: 0.5 }), ...shimmer(420, 1), hologramHum(260, -14, 1000)],
    // It is drawn line by line from the floor up.
    [thump(0, -7), relay(0, -3), ...[0, 90, 165, 230, 286, 334, 376, 412].map((at, i) => cut(at, 60 - i * 3, -9 + i, turn(chips, i * 3).slice(0, 4), { pitch: [i * 1.6 - 9, i * 1.6 - 7], highpassHz: 160, lowpassHz: 5500, pan: +(-0.5 + i * 0.14).toFixed(2) })), ...shimmer(470, 0), hologramHum(180, -13, 1050)],
    // A glitch, then it is there.
    [relay(0, -4), cut(0, 90, -2, splits, { highpassHz: 160 }), cut([150, 162], 40, -6, torn, { pan: 0.5, highpassHz: 160 }), all({ atMs: 200, gainDb: -3, durationMs: 900, fadeInMs: 260, decayMs: 250, holdMs: 350, fadeOutMs: 250, lowpassHz: 5000, highpassHz: 140, pitch: [2, 5] }, [riser('whoosh_ocean_of_data', 150), riser('whoosh_sign', 250), riser('whoosh_indistinct', 150)]), ...shimmer(480, 2), hologramHum(300, -14, 900)],
  ] },
  'hologram-off': { designs: [
    // The hum sags, the picture shrinks to a point and pops.
    [cut(0, 420, -3, within(200, 4000, shriek('001 002 004 009 010 024')), { fadeInMs: 4, pitch: [-2, 0], pitchTo: [-26, -22], lowpassHz: 4500, highpassHz: 120, pan: 0.4, panTo: 0 }), relay(0, -5), hologramHum(0, -9, 460, { pitchTo: -14, fadeInMs: 5, fadeOutMs: 40 }), zap(440, 0, { highpassHz: 200 }), thump(440, -5)],
    // Line after line drops out.
    [...[0, 58, 124, 200, 288, 392].map((at, i) => cut(at, 44 + i * 5, -2 - i, turn(chips, i * 3).slice(0, 4), { pitch: [2 - i * 2.4, 4 - i * 2.4], highpassHz: 140, lowpassHz: 5500, pan: +(0.5 - i * 0.18).toFixed(2) })), relay(0, -4), hologramHum(0, -9, 520, { pitchTo: -10, fadeInMs: 5, fadeOutMs: 60 }), relay(500, -2), zap(500, -6)],
    // A flicker, a gulp, gone.
    [cut(0, 50, -2, splits, { highpassHz: 160 }), relay(0, -4), cut([90, 100], 30, -5, chopped, { pan: 0.4 }), all({ atMs: 140, gainDb: -2, durationMs: 330, fadeInMs: 200, fadeOutMs: 8, reverse: true, lowpassHz: 5000, highpassHz: 120, pitch: [0, 3] }, [riser('whoosh_sign', 300), riser('whoosh_indistinct', 200), riser('whoosh_ocean_of_data', 200)]), relay(470, 0), thump(470, -4)],
  ] },
  'target-lock': { designs: [
    // The beeps close in and hold.
    [...closing('049', -4), ...tones(620, -3, 0, 70, '049'), ...tones(684, 0, 0, 70, '049'), relay(620, -5)],
    [...closing('market', 0), ...tones(620, 5, 0, 60, 'market'), ...tones(676, 5, 0, 60, 'market'), relay(620, -4), cut(620, 26, -5, chips, { highpassHz: 300 })],
    [...closing('031', -2), cut(620, 260, 0, warning('020'), { pitch: -8.2, highpassHz: 200, lowpassHz: 3800, fadeOutMs: 8 }), relay(620, -4)],
  ] },
  'power-surge': { designs: [
    // The mains groan louder and louder, arcs jump, the breaker goes.
    [...surge(0, 1300, -3), all({ atMs: [420, 440], gainDb: -5, durationMs: 860, fadeInMs: 200, fadeOutMs: 6, highpassHz: 300, pan: -0.5, pitch: [-3, 0] }, [arc('spark_crackle_01', 200), arc('spark_crackle_02', 100), arc('spark_crackle_02', 1000)]), zap([610, 630], -5, { pan: 0.5 }), zap([980, 1000], -3, { pan: -0.4 }), ...blownFuse(1300)],
    // Lamps buzz and flicker, then a bang and the dark.
    [...surge(0, 1300, -9), all({ gainDb: -4, durationMs: 1290, highpassHz: 300, lowpassHz: 9000, fadeInMs: 30, fadeOutMs: 6, pan: 0.5 }, [tube('neon_tube_flicker_01', 1500), tube('bad_tube_ticks_02', 900), tube('bad_tube_ticks_01', 0), tube('bad_tube_ticks_02', 0)]), all({ atMs: 200, durationMs: 1096, gainDb: -3, fadeInMs: 500, fadeOutMs: 4, highpassHz: 200, lowpassHz: 4500, pitch: [-6, -4], pitchTo: 0, pan: -0.4 }, [relayed('jacobs_ladder_01', 200), relayed('jacobs_ladder_02', 100), relayed('jacobs_ladder_01', 1000)]), cut([900, 915], 380, -5, distortion('012 014 017 020 021'), { fadeInMs: 200, lowpassHz: 6000 }), ...blownFuse(1300)],
    // Three jolts, each stronger.
    [cut(0, 120, -8, [arc('arc_burst_end_01', 0), arc('arc_burst_end_02', 0)], { highpassHz: 200, lowpassHz: 9000, pan: -0.4 }), ...surge(0, 1300, -10), zap(0, -6), ...[[430, 260, -7], [800, 400, -4]].map(([at, length, gainDb]) => all({ atMs: at, durationMs: length, gainDb, fadeInMs: 2, holdMs: 60, decayMs: 120, lowpassHz: 7000 }, [cable('touched_jack_hum_01', 40), cable('jack_burst_01', 2), cable('touched_jack_hum_01', 2000)])), zap([430, 446], -4, { pan: 0.5 }), cut([430, 446], 150, -6, splits, { pan: 0.5 }), zap([800, 816], -3, { pan: -0.5 }), cut([800, 816], 240, -4, crackle('006 012 015 024'), { pan: -0.5 }), ...blownFuse(1300)],
  ] },
  'glitch-loop': { loopMs: 8000, designs: [
    [cut(0, 9200, 0, within(0, 200, [take('glitch-telemetry')('broken_telemetry_003'), take('glitch-telemetry')('broken_telemetry_001', 3000)]), { pitch: 0, pan: -0.4, lowpassHz: 5500 }), cut(0, 9200, -4, within(0, 500, scrub('002 011 018 020')), { pitch: 0, pan: 0.6, lowpassHz: 5000 }), ...strewn(0, 14, chopped.concat(blocks))],
    [cut(0, 9200, -1, within(0, 1200, [machine('machine_scrambler'), machine('machine_laz0rs'), machine('machine_data_drill_004')]), { pitch: [-3, -1], pan: 0.3, lowpassHz: 5500, highpassHz: 900 }), cut(0, 9200, -24, within(1000, 3000, [take('signals-neon')('neon_lamp_hum_01'), take('signals-electric-hum')('walk_in_fridge_buzz_01')]), { pitch: 0, pan: -0.5, lowpassHz: 4000, highpassHz: 900 }), ...strewn(4, 16, torn.concat(splits))],
    [cut(0, 9200, 0, within(0, 1500, interference('002 008 012')), { pitch: -2, pan: -0.5, lowpassHz: 4500 }), cut(0, 9200, -1, [take('glitch-telemetry')('broken_telemetry_005', 0), take('glitch-telemetry')('broken_telemetry_003', 100)], { pitch: 0, pan: 0.5, lowpassHz: 5500 }), ...strewn(9, 14, frozen.concat(chips))],
  ] },
  'radio-transmission-start': { designs: [
    // Key down, two beeps, the channel opens and is cut off.
    [push(0, -3), ...tones(60, 0, 0, 190, 'motorola'), channel(265, 230, -6)],
    [push(0, -3), channel(14, 90, -4), ...tones(120, -4, 0, 60, 'super'), ...tones(190, 1, 0, 80, 'super'), channel(280, 170, -8)],
    [push(0, -3), [take('signals-walkie-talkie')('toy_radio_burst_01', 0, { atMs: 20, gainDb: -2, highpassHz: 300, lowpassHz: 5000 })], ...tones(190, 0, -1, 80, 'market'), channel(270, 260, -9)],
  ] },
  'radio-transmission-end': { designs: [
    // The roger beep, the key let go, a last breath of the channel.
    [[take('signals-walkie-talkie')('handheld_beep_and_release_01', 232, { gainDb: 0, durationMs: 480, fadeOutMs: 60, highpassHz: 200, lowpassHz: 7000 })], channel(0, 100, -12)],
    [channel(0, 120, -6), ...tones(128, 0, 0, 190, 'motorola'), push(330, -3), channel(334, 120, -5, { decayMs: 40 })],
    [all({ gainDb: 0, durationMs: 480, highpassHz: 200, lowpassHz: 6500, fadeOutMs: 120 }, [take('signals-walkie-talkie')('squelch_tail_01', 130), take('signals-walkie-talkie')('squelch_tail_02', 150)]), push(300, -4), cut(306, 60, -8, set('glitch-radio-clicks', 'squelch_out')('004 005 008 012 014'), { highpassHz: 300, lowpassHz: 5000 })],
  ] },

  // ---- tape, television, radio, phone ----
  'transition-vhs': { designs: [
    // Tracking noise crawls up, the deck clunks, the picture jumps and the tape slows. Loudest at 0.3 s.
    [all({ durationMs: 298, gainDb: -7, fadeInMs: 200, fadeOutMs: 3, lowpassHz: 8000, pan: -0.6, panTo: 0.2 }, [vhs('tracking_rise_01', 3843), vhs('tracking_rise_02', 5160), vhs('tracking_noise_03', 11700)]), deck(300, 0), thump(300, -5), all({ atMs: 300, durationMs: 330, gainDb: -4, fadeOutMs: 90, lowpassHz: 7500, highpassHz: 90, pitch: 0, pitchTo: -5, pan: 0.2, panTo: 0.6 }, [vhs('vhs_picture_starts_01', 166), vhs('tracking_noise_03', 11850), vhs('tracking_noise_03', 9000)]), all({ atMs: 560, durationMs: 340, gainDb: -13, fadeInMs: 30, fadeOutMs: 260, highpassHz: 200, lowpassHz: 7000, pan: 0.4 }, [vhs('tape_break_01', 9000), vhs('tape_break_01', 10300), vhs('vcr_rewind_short_01', 300)])],
    // The tape is chewed, stops with a clunk, and starts again further on. Loudest at 0.3 s.
    [all({ durationMs: 292, gainDb: -8, fadeInMs: 90, fadeOutMs: 4, highpassHz: 160, lowpassHz: 8000, pitch: [-2, 0], pitchTo: 7, pan: 0.6, panTo: -0.1 }, [vhs('tape_break_01', 8200), vhs('tape_break_01', 10600), vhs('tape_break_01', 7000)]), deck(300, 0), thump(300, -5), ...crumbs([[352, 60, -8, -0.4], [452, 90, -7, -0.6], [590, 30, -11, -0.3]], [vhs('tracking_noise_03', 11700), vhs('tracking_noise_02', 9300), vhs('tracking_noise_01', 6900), vhs('vhs_picture_starts_01', 200)]), all({ atMs: 640, durationMs: 240, gainDb: -14, fadeInMs: 20, fadeOutMs: 180, highpassHz: 200, lowpassHz: 7000, pan: -0.5 }, [vhs('vhs_dropout_01', 0), vhs('tape_break_02', 20)])],
    // Fast wind, brake, picture. Loudest at 0.3 s.
    [all({ durationMs: 296, gainDb: -8, fadeInMs: 60, fadeOutMs: 5, highpassHz: 200, lowpassHz: 7500, pitch: [-4, -2], pitchTo: 10, pan: -0.6, panTo: 0 }, [take('signals-cassette')('automatic_deck_rewind_01', 1500), take('signals-cassette')('marantz_rewind_01', 1200), vhs('vcr_rewind_short_02', 200)]), all({ durationMs: 297, gainDb: -10, fadeInMs: 240, lowpassHz: 8000, pan: 0.5 }, [vhs('tracking_rise_02', 5160), vhs('tracking_rise_01', 3843)]), deck(300, 0), thump(300, -5), all({ atMs: 306, durationMs: 420, gainDb: -6, holdMs: 120, decayMs: 110, fadeOutMs: 120, lowpassHz: 7000, highpassHz: 90, pan: 0.1, panTo: 0.6 }, [vhs('tracking_noise_03', 10900), vhs('vhs_picture_starts_01', 166), vhs('tracking_noise_02', 9200)]), deck([600, 620], -14)],
  ] },
  'transition-signal-lost': { designs: [
    // The line crackles, one last burst, and it is dead. Loudest at 0.3 s.
    [all({ durationMs: 290, gainDb: -7, fadeInMs: 100, highpassHz: 100, lowpassHz: 8000, pan: -0.5, panTo: 0 }, [cable('cable_crackle_03', 700), cable('cable_crackle_02', 1450), cable('cable_crackle_04', 2500)]), thump(300, -3), relay(300, -2), all({ atMs: 300, durationMs: 240, gainDb: 0, fadeInMs: 0.3, holdMs: 70, decayMs: 60, lowpassHz: 8000 }, [cable('cable_sputter_02', 34), cable('cable_sputter_01', 44), cable('cable_sputter_03', 580)]), ...crumbs([[590, 16, -13, 0.4], [716, 10, -17, -0.3]], ticks)],
    // The channel drops out in pieces and closes. Loudest at 0.3 s.
    [all({ durationMs: 296, gainDb: -7, fadeInMs: 4, highpassHz: 200, pan: 0.5, panTo: -0.1 }, [digital('radio_dropouts_01', 60), digital('radio_dropouts_01', 660), digital('radio_dropouts_01', 1140)]), thump(300, -3), relay(300, -2), all({ atMs: 300, durationMs: 170, gainDb: -1, fadeOutMs: 5, highpassHz: 90, lowpassHz: 6500, pitch: 0, pitchTo: -9, pan: -0.2 }, [take('signals-television')('tv_cable_pulled_static_01', 400), tv('channel_change_burst_01', 120), take('signals-television')('tv_static_01', 800)]), ...crumbs([[520, 40, -8, -0.4], [610, 16, -13, 0.4]], [digital('radio_dropouts_01', 420), digital('radio_dropouts_01', 1500), digital('radio_dropouts_02', 700)], { highpassHz: 200 })],
    // A picture in noise, a plug pulled, a hum that dies. Loudest at 0.3 s.
    [all({ durationMs: 297, gainDb: -8, fadeInMs: 200, highpassHz: 120, lowpassHz: 7500, pan: -0.6, panTo: 0.2 }, [take('signals-television')('tv_static_01', 500), take('signals-television')('old_tube_tv_static_01', 500), tv('vintage_tv_static_01', 3000)]), ...crumbs([[90, 24, -8, 0.4], [204, 30, -7, -0.4]], torn), thump(300, -3), relay(300, -2), all({ atMs: 300, durationMs: 300, gainDb: -1, holdMs: 60, decayMs: 80, fadeInMs: 0.3, lowpassHz: 7000, pitch: [-1, 1] }, [cable('jack_burst_01', 2), cable('cable_sputter_02', 1267), cable('cable_sputter_03', 48)]), all({ atMs: 330, durationMs: 520, gainDb: -12, fadeInMs: 20, fadeOutMs: 420, pitch: 0, pitchTo: -14, lowpassHz: 3000 }, [cable('touched_jack_hum_01', 500), cable('touched_jack_hum_01', 2500)])],
  ] },
  'vhs-tracking': { loopMs: 8000, designs: [
    [all({ durationMs: 9200, gainDb: 0, lowpassHz: 7500, pan: -0.5 }, [vhs('tracking_noise_03', [0, 1000]), vhs('tracking_noise_03', [1000, 1900])]), all({ durationMs: 9200, gainDb: -2, lowpassHz: 7500, pan: 0.6, pitch: -4.8 }, [vhs('tracking_noise_01', 0)]), all({ durationMs: 9200, gainDb: -12, highpassHz: 200, lowpassHz: 7000 }, [vhs('tape_hiss_01', [0, 2500])])],
    // The tape itself is caught in the drum.
    [all({ durationMs: 9200, gainDb: 0, highpassHz: 150, lowpassHz: 5500, pan: 0.3 }, [vhs('tape_break_01', [300, 1200]), vhs('tape_break_01', [1200, 2200])]), all({ durationMs: 9200, gainDb: -3, lowpassHz: 7000, pan: -0.6, pitch: -4.8 }, [vhs('tracking_noise_01', 0)])],
    // A worn film: hiss with tearing that comes and goes.
    [all({ durationMs: 9200, gainDb: -7, highpassHz: 160, lowpassHz: 7000, pan: 0.4 }, [vhs('tape_hiss_01', [0, 2500])]), all({ durationMs: 9200, gainDb: -5, lowpassHz: 7000, pan: -0.5 }, [vhs('tracking_noise_03', [0, 1900])]), ...[[300, 1500, -3], [2300, 700, -5], [3500, 1900, -3], [6000, 1300, -4]].map(([at, length, gainDb], i) => all({ atMs: [at, at + 200], durationMs: length, gainDb, fadeInMs: 60, fadeOutMs: 80, lowpassHz: 7500, pan: i % 2 ? 0.4 : -0.3 }, [vhs('tracking_noise_01', [0, 5000]), vhs('tracking_noise_03', [0, 8000])]))],
  ] },
  'tv-on': { designs: [
    // The switch, the coil thumps, the tube crackles and the snow fades up.
    [all({ gainDb: 0, durationMs: 700, fadeOutMs: 400, lowpassHz: 9000, pitch: [-2, 0] }, [tv('old_tube_tv_on_01', 1), power('crt_tv_on_01', 31), deck(0, 0)[1]]), tv('crt_degauss_01', 1, { pitch: [-2, 1], atMs: [180, 210], gainDb: -4, durationMs: 1200, fadeOutMs: 200 }), snow(620, 1150, -12)],
    // A monitor: click, thump of the coil, static on the glass.
    [all({ gainDb: 0, durationMs: 420, fadeOutMs: 200 }, [tv('crt_monitor_on_01', 1), take('signals-button')('latching_button_01', 183), toggle('industrial_spring_switch_01', 18)]), tv('crt_degauss_01', 1, { atMs: [250, 280], gainDb: -2, durationMs: 1280, fadeOutMs: 200, pitch: [-1, 1] }), snow(760, 900, -16)],
    // A heavy old set.
    [tv('crt_set_on_01', 1, { gainDb: 0, durationMs: 1200, fadeOutMs: 700, lowpassHz: 8000, highpassHz: 140 }), tv('crt_degauss_01', 300, { pitch: [-2, 2], atMs: 420, gainDb: -9, durationMs: 900, fadeOutMs: 200 }), snow(500, 1300, -12)],
    // The button of a small set; the noise jumps in with the picture.
    [tv('vintage_tv_on_static_01', 1, { gainDb: 0, durationMs: 1900, fadeOutMs: 500, lowpassHz: 8000 }), snow(140, 1700, -11, { fadeInMs: 700 }), power('crt_tv_on_01', 31, { gainDb: -8, durationMs: 300, fadeOutMs: 150, lowpassHz: 10000 }), tv('crt_degauss_01', 1, { atMs: 120, gainDb: -8, durationMs: 1200, fadeOutMs: 200 })],
  ].map(boxed) },
  'tv-off': { designs: [
    // The switch cuts the snow, the picture collapses to a dot, the glass crackles.
    [tv('crt_set_off_01', 14, { gainDb: 0, durationMs: 340, fadeOutMs: 150, lowpassHz: 4500 }), relay(0, -8), collapse(0, -9), tv('crt_degauss_01', 330, { atMs: 90, gainDb: -13, durationMs: 700, fadeOutMs: 300 })],
    [power('crt_tv_off_01', 29, { gainDb: 0, durationMs: 420, fadeOutMs: 200, lowpassHz: 11000 }), collapse(0, -8), relay(0, -6), tv('crt_monitor_on_01', 2020, { atMs: 60, gainDb: -13, durationMs: 700, fadeOutMs: 300 })],
    [take('signals-television')('old_tube_tv_switch_off_01', 237, { gainDb: 0, durationMs: 700, fadeOutMs: 350, lowpassHz: 11000 }), collapse(0, -9), tv('crt_degauss_01', 1, { atMs: 30, gainDb: -10, durationMs: 700, fadeOutMs: 400 })],
  ].map(boxed) },
  'tv-channel-change': { designs: [
    // A knob clunks over, snow for a moment, the next channel locks.
    [knob(0, 0), snow(12, [230, 270], -7, { fadeInMs: 2, fadeOutMs: 5, pan: 0 }), knob([262, 290], -9), relay([262, 290], -12)],
    // Two channels further.
    [knob(0, 0), snow(10, 130, -8, { fadeInMs: 2, fadeOutMs: 4, pan: -0.2 }), knob([196, 212], -1), snow([210, 220], 190, -8, { fadeInMs: 2, fadeOutMs: 6, pan: 0.2 })],
    // The remote: a relay in the set, a burst, silence between the pictures.
    [relay(0, 0), all({ atMs: 40, durationMs: 210, gainDb: -5, fadeInMs: 3, fadeOutMs: 4, highpassHz: 90, lowpassHz: 7000 }, [tv('channel_change_burst_01', 60), tv('channel_change_burst_01', 330), take('signals-television')('tv_cable_pulled_static_01', 500)]), thump(40, -12), relay([330, 345], -6)],
  ].map(boxed) },
  'phone-interference': { loopMs: 8000, designs: [
    // A call comes in next to a loudspeaker: ticks, then the long buzz.
    [phone('gsm_ticks_then_buzz_03', 0, { atMs: 200, durationMs: 1960, gainDb: 0, lowpassHz: 6500, highpassHz: 180, fadeOutMs: 5 }), phone('gsm_ticks_then_buzz_03', 1960, { atMs: 2160, durationMs: 1500, gainDb: -13, lowpassHz: 6500, highpassHz: 180, fadeOutMs: 20 }), phone('gsm_pulse_01', 0, { atMs: 4500, durationMs: 3600, gainDb: -3, lowpassHz: 6000, highpassHz: 180 }), speakerHum(-26), phone('gsm_ticks_then_buzz_01', 200, { atMs: 8200, durationMs: 1700, gainDb: -3, lowpassHz: 6500 })],
    // Two messages, one after the other.
    [phone('gsm_ticks_then_buzz_01', 0, { atMs: 300, durationMs: 3480, gainDb: 0, lowpassHz: 6500 }), phone('gsm_ticks_then_buzz_02', 0, { atMs: 4100, durationMs: 4100, gainDb: 0, lowpassHz: 6500 }), phone('gsm_pulse_01', 0, { atMs: 0, durationMs: 7400, gainDb: -6, lowpassHz: 5000, pan: -0.5 }), phone('gsm_pulse_01', 0, { atMs: 7450, durationMs: 1900, gainDb: -6, lowpassHz: 5000, pan: -0.5 }), speakerHum(-24)],
    // The phone keeps searching for its network.
    [phone('gsm_pulse_01', 0, { atMs: 100, durationMs: 7400, gainDb: 0, lowpassHz: 6000 }), phone('gsm_pulse_01', 300, { atMs: 7560, durationMs: 1800, gainDb: 0, lowpassHz: 6000 }), phone('gsm_ticks_then_buzz_02', 0, { atMs: 2200, durationMs: 2400, gainDb: -4, lowpassHz: 6000, pan: 0.4 }), speakerHum(-24)],
  ].map(boxed) },
  'radio-interference': { loopMs: 8000, designs: [
    // Stations slide over each other on short wave.
    [digital('shortwave_sweeps_01', [0, 2600], { durationMs: 9200, gainDb: 0, lowpassHz: 5500, highpassHz: 150, pan: -0.3 }), digital('shortwave_sweeps_02', [0, 2600], { durationMs: 9200, gainDb: -4, lowpassHz: 5000, highpassHz: 200, pan: 0.6 }), ...drops([600, 3100, 5700], -7)],
    // A digital channel breaks in and out.
    [digital('digital_radio_noise_02', [0, 1000], { durationMs: 9200, gainDb: -8, highpassHz: 200, pan: -0.4 }), all({ durationMs: 9200, gainDb: -10, highpassHz: 150, lowpassHz: 5000, pan: 0.5 }, [radio('longwave_static_01', [0, 1500]), radio('beacon_static_02', [0, 1500])]), ...drops([200, 1900, 3300, 5200, 6900], 0)],
    // A data station fades up and down in the noise.
    [all({ durationMs: 9200, gainDb: -5, highpassHz: 150, lowpassHz: 4500, pan: -0.3 }, [digital('shortwave_data_01', [0, 2700]), digital('shortwave_data_02', [0, 2700])]), digital('shortwave_sweeps_02', [0, 2600], { durationMs: 9200, gainDb: -3, highpassHz: 150, lowpassHz: 5500, pan: 0.4 }), ...drops([1400, 4600, 6300], -5)],
  ].map(boxed) },

  // ---- machines ----
  'hard-drive-seek': { loopMs: 8000, designs: [
    [all({ durationMs: 9200, gainDb: 0, highpassHz: 900, lowpassHz: 9000, pan: -0.4 }, [disc('failing_drive_seeks_01', [0, 2700]), disc('failing_drive_seeks_03', [0, 2700])]), all({ durationMs: 9200, gainDb: -2, highpassHz: 900, lowpassHz: 9000, pan: 0.4, pitch: -2 }, [disc('failing_drive_seeks_02', [0, 1200]), disc('failing_drive_seeks_04', [0, 1200])]), all({ durationMs: 9200, gainDb: -20, highpassHz: 220, lowpassHz: 2500, pan: 0.3 }, [take('signals-computer-room')('office_computer_running_01', [0, 3000]), drive('compaq_drive_01', [0, 5000])])],
    [all({ durationMs: 9200, gainDb: -2, highpassHz: 400, lowpassHz: 9000, pan: -0.3 }, [drive('defrag_clicks_01', [0, 5000]), drive('defrag_clicks_02', [0, 4000])]), all({ durationMs: 9200, gainDb: -1, highpassHz: 1200, lowpassHz: 9000, pan: 0.5 }, [disc('failing_drive_seeks_03', [0, 2700]), disc('failing_drive_seeks_01', [0, 2700])])],
    // The head knocks against its stop now and then.
    [all({ durationMs: 9200, gainDb: -3, highpassHz: 900, lowpassHz: 9000, pan: 0.2 }, [disc('failing_drive_seeks_04', [0, 2700]), disc('failing_drive_seeks_02', [0, 2700])]), ...[[500, 'conner_seek_test_01', 250, 1150], [2700, 'caviar_seek_test_01', 700, 1200], [5300, 'conner_seek_test_01', 250, 900], [6700, 'caviar_seek_test_01', 1800, 900]].map(([at, name, start, length], i) => disc(name, start, { atMs: [at, at + 250], durationMs: length, gainDb: -1, highpassHz: 300, lowpassHz: 9000, fadeInMs: 4, fadeOutMs: 40, pan: i % 2 ? 0.3 : -0.2 })), all({ durationMs: 9200, gainDb: -21, highpassHz: 220, lowpassHz: 2500 }, [take('signals-computer-room')('office_computer_running_01', [0, 3000]), drive('compaq_drive_01', [0, 5000])])],
  ].map(boxed) },
  'mouse-scroll': { designs: [
    // Two flicks of a ratchet wheel.
    [all({ gainDb: 0, highpassHz: 350, pitch: [-2, 0], durationMs: 420 }, mouse('wheel_flick', '01 03 04 05 07 10')), all({ atMs: [330, 390], gainDb: -2, highpassHz: 350, pitch: [-2, 0], durationMs: 420 }, mouse('wheel_flick', '08 06 02 09 05 01'))],
    // One slow turn, notch by notch.
    [all({ gainDb: 0, highpassHz: 900, pitch: [-2, 1], durationMs: 760 }, [mouse('slow_wheel', '01')[0], { ...mouse('slow_wheel', '02')[0], durationMs: 900 }]), all({ atMs: [780, 840], gainDb: -3, highpassHz: 700, durationMs: 260 }, mouse('razor_wheel', '01 02 03 04'))],
    // Three quick flicks.
    [all({ gainDb: 0, highpassHz: 700, pitch: [-2, 0], durationMs: 230 }, mouse('razor_wheel', '01 02 03 04')), all({ atMs: [250, 280], gainDb: -2, highpassHz: 700, pitch: [-2, 0], durationMs: 230 }, mouse('razor_wheel', '04 03 01 02')), all({ atMs: [540, 580], gainDb: -1, highpassHz: 700, pitch: [-2, 0], durationMs: 230 }, mouse('razor_wheel', '02 04 03 01'))],
    // A soft rubber wheel.
    [all({ gainDb: 0, highpassHz: 300, lowpassHz: 11000, durationMs: 190, fadeOutMs: 80 }, mouse('gaming_wheel', '01 02 03 04 05')), all({ atMs: [240, 280], gainDb: -3, highpassHz: 300, lowpassHz: 11000, durationMs: 190, fadeOutMs: 80 }, mouse('gaming_wheel', '03 05 01 02 04')), all({ atMs: [530, 580], gainDb: -1, highpassHz: 300, lowpassHz: 11000, durationMs: 200, fadeOutMs: 90 }, mouse('gaming_wheel', '05 01 02 04 03'))],
  ] },
  'mouse-double-click': { designs: [
    [all({ gainDb: 0, highpassHz: 250, pitch: [-4, -2], durationMs: 420 }, mouse('double_click', '01 02 03')), all({ gainDb: -9, highpassHz: 150, lowpassHz: 5000, durationMs: 60, pitch: [-2, 0] }, [take('signals-mouse-click')('office_mouse_click_02', 0), take('signals-mouse-click')('studio_mouse_click_01', 0)])],
    [all({ gainDb: 0, highpassHz: 400, pitch: [-3, -1], durationMs: 420 }, mouse('double_click', '09'))],
    [all({ gainDb: 0, highpassHz: 700, pitch: [-3, 0], durationMs: 420 }, mouse('double_click', '05 07 06'))],
    [all({ gainDb: 0, highpassHz: 300, pitch: [-4, -2], durationMs: 400 }, mouse('double_click', '08'))],
    [all({ gainDb: 0, highpassHz: 300, pitch: [-1, 1], durationMs: 330 }, mouse('double_click', '10'))],
  ] },
  'robot-malfunction': { designs: [
    // An arm jerks, sticks, sparks and drops.
    [servo(0, 300, 0, [-7, -5]), relay(0, -4), servo(330, 110, -2, [-6, -4], { pan: 0.4 }), servo(470, 90, -3, [-3, -1], { pan: -0.4 }), zap([590, 604], -1, { pan: 0.3 }), ...crumbs([[600, 60, -5, 0.3], [700, 34, -8, -0.4]], splits), servo(780, 420, -1, [-6, -4], { pitchTo: -20 }), all({ atMs: 1210, gainDb: 0, durationMs: 420, fadeOutMs: 200, highpassHz: 60, pitch: [-5, -3] }, [relayed('pinball_knocker_01', 1), relayed('big_power_switch_01', 12), vhs('vcr_key_07', 0)])],
    // Its motors twitch faster and faster while its voice breaks up.
    [relay(0, -4), ...[[0, 200], [240, 150], [420, 110], [560, 90], [672, 70], [762, 60], [842, 50]].map(([at, length], i) => servo(at, length, -2, [-7 + i * 1.2, -5 + i * 1.2], { pan: i % 2 ? 0.4 : -0.4 })), cut([150, 170], 120, -4, chirps, { pitch: [-6, -3], pan: 0.3 }), cut([480, 500], 160, -4, chirps, { pitch: [-3, 0], pan: -0.3 }), zap(910, 0), cut(910, 420, -2, chirps, { pitch: [-2, 0], pitchTo: -22, fadeOutMs: 60 }), thump(910, -4)],
    // Sparks, a stuck joint, one last word.
    [zap(0, -1), all({ gainDb: -4, durationMs: 500, highpassHz: 400, lowpassHz: 9000, fadeOutMs: 60, pan: 0.4 }, [arc('spark_crackle_02', 300), arc('spark_crackle_01', 260), arc('spark_crackle_02', 1220)]), thump(0, -7), servo(90, 260, -1, [-9, -7]), servo(420, 60, -3, [-7, -5], { pan: 0.3 }), servo(516, 60, -3, [-8, -6], { pan: -0.3 }), servo(640, 60, -4, [-9, -7], { pan: 0.3 }), cut([760, 780], 330, 0, chirps, { pitch: [-9, -6], pitchTo: -15, lowpassHz: 5000 }), relay(1130, -1), servo(1130, 260, -5, [-10, -8], { pitchTo: -22 })],
  ].map(boxed) },
  'alarm-digital': { loopMs: 8000, designs: [
    // A bedside clock.
    beeps(500, [clock('bright_clock_01', 0), clock('bright_clock_01', 482), clock('bright_clock_01', 984), clock('bright_clock_01', 1487)], 420, -1, { lowpassHz: 6500 }),
    // A base alert, two notes in turn.
    beeps(500, [alarm('alarm_incoming', 0)], 230, 0, { lowpassHz: 5500 }).map((pool, i) => pool.map(layer => ({ ...layer, pitch: i % 2 ? -5 : -2 }))),
    // Four quick beeps and a pause.
    beeps(1000, [clock('travel_clock_01', 468), clock('travel_clock_01', 1468), clock('travel_clock_01', 2468)], 900, 0, { lowpassHz: 7000, pitch: -3 }),
    // A coarse old buzzer clock.
    beeps(500, [clock('eighties_clock_01', 0), clock('eighties_clock_01', 499), clock('eighties_clock_01', 998)], 330, 0, { lowpassHz: 5500 }),
    // A long rasping call.
    beeps(800, [alarm('alarm_invaders', 0)], 560, 0, { lowpassHz: 5000, pitch: -2 }),
    // A clock radio with a worn-out speaker.
    beeps(500, [clock('faulty_radio_clock_01', 0), clock('faulty_radio_clock_01', 500), clock('faulty_radio_clock_01', 1000)], 310, 0, { lowpassHz: 5000, pitch: -2 }),
    // A dying clock that crackles.
    beeps(500, [clock('dying_clock_01', 3505), clock('dying_clock_01', 4510), clock('dying_clock_01', 5515), clock('dying_clock_01', 8010)], 400, 0, { lowpassHz: 7000 }),
  ] },
  'vhs-play': { designs: [
    // The key goes down, the machine threads the tape, the picture starts.
    [deck(0, 0), all({ atMs: 260, gainDb: -3, durationMs: 1500, fadeInMs: 20, fadeOutMs: 200, highpassHz: 60 }, [vhs('vcr_play_01', 1650), vhs('vcr_stop_02', 200), vhs('vcr_play_01', 1100)]), all({ atMs: 1580, gainDb: -7, durationMs: 700, fadeInMs: 3, fadeOutMs: 480, lowpassHz: 6000, highpassHz: 100 }, [vhs('vhs_picture_starts_01', 166), vhs('tracking_noise_03', 9000), vhs('tracking_rise_02', 4500)])],
    // The cassette is pushed in and the machine takes it.
    [all({ gainDb: 0, durationMs: 1500, fadeOutMs: 200, highpassHz: 60 }, [vhs('vcr_eject_01', 176), vhs('vcr_play_01', 385)]), deck([1480, 1510], -2), all({ atMs: 1640, gainDb: -8, durationMs: 700, fadeInMs: 4, fadeOutMs: 480, lowpassHz: 6000, highpassHz: 100 }, [vhs('tracking_noise_03', 6000), vhs('vhs_picture_starts_01', 166), vhs('tracking_rise_01', 3300)])],
    // Quick: key, clunk, tearing picture.
    [deck(0, 0), deck([340, 370], -5), all({ atMs: 420, gainDb: -13, durationMs: 700, fadeInMs: 80, fadeOutMs: 200, highpassHz: 150, lowpassHz: 6000 }, [vhs('vcr_rewind_short_01', 200), vhs('vcr_rewind_short_02', 200)]), deck([900, 930], -3), all({ atMs: 960, gainDb: -7, durationMs: 800, fadeInMs: 3, fadeOutMs: 520, lowpassHz: 6000, highpassHz: 100 }, [vhs('tracking_rise_02', 4400), vhs('tracking_noise_03', 10000), vhs('vhs_picture_starts_01', 166)])],
  ] },
  'floppy-drive': { designs: [
    // The head steps in, reads, steps on.
    [all({ gainDb: -1, highpassHz: 120, pitch: [-1, 1] }, floppy('01 06', 15)), all({ atMs: [420, 460], gainDb: -3, highpassHz: 120, pitch: [-1, 1] }, floppy('04 05 03', 15)), all({ atMs: [700, 740], gainDb: 0, highpassHz: 120, pitch: [-1, 1] }, floppy('02 06', 15)), all({ atMs: [1190, 1230], gainDb: -4, highpassHz: 120, pitch: [-1, 1] }, floppy('05 03 04', 15))],
    // An old office computer looks for its disc.
    [all({ gainDb: 0, highpassHz: 120, lowpassHz: 8000, pitch: [-1, 1], durationMs: 480, fadeOutMs: 60 }, [take('glitch-floppy')('ibm_5150_floppy_01', 40), take('glitch-floppy')('ibm_5150_floppy_and_beep_01', 60, { durationMs: 370 })]), all({ atMs: [560, 600], gainDb: -3, highpassHz: 120, pitch: [-3, -1] }, floppy('03 05', 15)), all({ atMs: [800, 830], gainDb: -1, highpassHz: 120, lowpassHz: 8000, pitch: [-2, 0], durationMs: 480, fadeOutMs: 60 }, [take('glitch-floppy')('ibm_5150_floppy_01', 40), floppy('02', 15)[0]])],
    // Short nervous steps, then one long read.
    [all({ gainDb: -2, highpassHz: 120, pitch: [-2, 0] }, floppy('03 04 05', 15)), all({ atMs: [190, 215], gainDb: -3, highpassHz: 120, pitch: [-2, 0] }, floppy('04 05 03', 15)), all({ atMs: [440, 465], gainDb: -3, highpassHz: 120, pitch: [-2, 0] }, floppy('05 03 04', 15)), all({ atMs: [620, 650], gainDb: 0, highpassHz: 120, pitch: [-2, 0] }, floppy('02 01 06', 15))],
  ] },
  'relay-click': { designs: [
    [all({ gainDb: 0, durationMs: 150, fadeOutMs: 90, highpassHz: 90, lowpassHz: 11000, pitch: [-4, -1] }, [relayed('relay_single_01', 1), relayed('relay_triple_01', 123)]), all({ gainDb: -6, durationMs: 90, fadeOutMs: 60, highpassHz: 60, lowpassHz: 5000, pitch: [-3, 0] }, [wallSwitch('fuse_box_switch_01', 11), wallSwitch('fuse_box_switch_04', 10), wallSwitch('fuse_box_switch_05', 11)])],
    // A relay of a telephone exchange.
    [all({ gainDb: 0, durationMs: 190, fadeOutMs: 110, highpassHz: 90, pitch: [-2, 1] }, [relayed('crossbar_relays_01', 1012), relayed('crossbar_relays_01', 3035), relayed('crossbar_relays_01', 2020)])],
    // A big contactor pulls in.
    [all({ gainDb: 0, durationMs: 260, fadeOutMs: 160, highpassHz: 60, pitch: [-2, 1] }, [relayed('big_power_switch_01', 31), relayed('pinball_knocker_01', 0, { durationMs: 195 }), wallSwitch('circuit_breaker_throw_01', 9)]), all({ gainDb: -5, durationMs: 60, fadeOutMs: 40, highpassHz: 800, lowpassHz: 10000, pitch: [-5, -2] }, [relayed('relay_single_01', 1), relayed('relay_triple_01', 123)])],
  ] },
};
