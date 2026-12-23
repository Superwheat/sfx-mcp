const chime = 'fsd/marimba-xylophone/33eb501f.wav';
const bell = 'fsd/marimba-xylophone/938869a6.wav';
const glass = 'fsd/marimba-xylophone/f1a847da.wav';
const wind = 'oga/wind/ignasd/wind/Wind3.ogg';
const boom = { source: 'kenney/scifi/Audio/lowFrequency_explosion_001.ogg', startMs: 61, pitch: [-1, 4] };
const flame = id => `oga/rpg/spell_fire_0${id}.ogg`;
const rush = id => `fsd50k/whoosh-swoosh-swish/${id}.wav`;
const field = id => `kenney/scifi/Audio/forceField_00${id}.ogg`;

export default {
  // Keep the C–E–G–C rise in tune across takes. Only timing and timbre change.
  'spell-heal': [
    [
      { source: chime, pitch: -12, lowpassHz: 2900, fadeInMs: 16, holdMs: 202, decayMs: 160 },
      { source: glass, pitch: -23.03, highpassHz: 175, fadeInMs: 9, holdMs: 202, decayMs: 157, gainDb: -2 },
    ],
    [
      { source: bell, pitch: -13.07, lowpassHz: 2640, fadeInMs: 15, holdMs: 180, decayMs: 160, atMs: [61, 84], gainDb: -3 },
      { source: chime, pitch: -8, lowpassHz: 2400, fadeInMs: 6, holdMs: 201, decayMs: 158, atMs: [60, 79], gainDb: -5 },
    ],
    [
      { source: glass, pitch: -16.03, highpassHz: 180, fadeInMs: 5, atMs: [139, 161], gainDb: -4.5, holdMs: 164, decayMs: 159 },
      { source: 'fsd/marimba-xylophone/c8184b62.wav', pitch: -24, highpassHz: 185, lowpassHz: 2300, fadeInMs: 5, atMs: [131, 156], gainDb: -2, holdMs: 164, decayMs: 159 },
    ],
    [
      { source: chime, lowpassHz: 2030, fadeInMs: 5, holdMs: 170, decayMs: 270, atMs: [205, 238], gainDb: -5 },
      { source: bell, pitch: -5.07, lowpassHz: 3600, fadeInMs: 6, fadeOutMs: 260, atMs: [211, 245], gainDb: -3 },
    ],
    [
      { source: field(3), pitch: 7, gainDb: -5 },
      { source: field(4), pitch: 4.8, gainDb: -5 },
    ],
  ],
  'spell-fire': [
    [{ source: flame(7), startMs: 86, pitch: [-7, -3], holdMs: 202, decayMs: 114 }],
    [
      { ...boom, gainDb: -3, holdMs: 70, decayMs: 91 },
      { source: rush(367182), startMs: 190, pitch: [-9, -6], gainDb: -3 },
      { source: 'kenney/scifi/Audio/explosionCrunch_000.ogg', pitch: [-5, 0], lowpassHz: 330, gainDb: -3, holdMs: 74, decayMs: 85 },
      { source: 'kenney/scifi/Audio/explosionCrunch_001.ogg', pitch: [-5, -2], startMs: 40, lowpassHz: 630, holdMs: 96, decayMs: 114, gainDb: -3 },
    ],
    [
      { source: flame(2), gainDb: -4, pitch: [-6, -1], lowpassHz: 7500, holdMs: 330, decayMs: 198 },
      { source: flame(6), gainDb: -4, pitch: [-6, -3], holdMs: 155, decayMs: 155 },
      { source: flame(1), startMs: 105, pitch: [-6, -3], gainDb: -4, holdMs: 200, decayMs: 193 },
      { source: flame(5), pitch: [-5, -2], gainDb: -4, startMs: 132, holdMs: 231, decayMs: 155 },
    ],
    [
      { source: flame(3), startMs: 40, atMs: [70, 90], pitch: [-6, -3], highpassHz: 1250, gainDb: -4, holdMs: 335, decayMs: 122 },
      { source: flame(4), startMs: 125, atMs: [70, 105], pitch: [-4, -1], highpassHz: 1250, gainDb: -5, holdMs: 335, decayMs: 122 },
    ],
  ],
  // Reverse the glass so shards gather after the crack instead of falling away.
  'spell-ice': [
    [[1, 268, 215, 85, 114], [2, 109, 315, 125, 142], [3, 154, 345, 85, 112]].map(([id, startMs, durationMs, holdMs, decayMs]) => ({
      source: `oga/crunch/impcrunch/impactcrunch0${id}.mp3.flac`, startMs, pitch: [-4, -1], durationMs, fadeOutMs: 60, holdMs, decayMs,
    })),
    [
      { source: 'oga/breaking/bfh1_glass_falling_02.ogg', reverse: true, gainDb: -5, atMs: 10, pitch: [2, 4], highpassHz: 600, durationMs: 400, fadeInMs: 8, fadeOutMs: 110 },
      { source: 'fsd/shatter/85287219.wav', reverse: true, gainDb: -10, pitch: [2, 4], highpassHz: 600, durationMs: 345, fadeInMs: 15, fadeOutMs: 150 },
    ],
    [
      { source: glass, pitch: [-2, 2], fadeInMs: 38, highpassHz: 270, gainDb: -9, atMs: [9, 17], holdMs: 325, decayMs: 125 },
      { source: chime, pitch: [1, 3], fadeInMs: 30, gainDb: -9, atMs: [9, 17], holdMs: 325, decayMs: 125 },
    ],
    [
      { source: flame(5), pitch: [-3, 1], gainDb: -8, highpassHz: 1600, holdMs: 285, decayMs: 156 },
      { source: flame(6), pitch: [-4, -1], gainDb: -9, highpassHz: 1600, holdMs: 230, decayMs: 160 },
    ],
    [
      { source: rush(367182), pitch: [-4, -2], gainDb: -4 },
      { source: rush(127196), pitch: [-5, -2], gainDb: -4 },
    ],
  ],
  'spell-dark': [
    [{
      source: 'oga/ghost/qubodup-GhostMoans/mp3/qubodup-GhostMoan05.mp3', startMs: [411, 459], reverse: true,
      pitch: [-5, 1], highpassHz: 470, durationMs: 1010, holdMs: 347, decayMs: 173, fadeInMs: 15, fadeOutMs: 420, gainDb: -6,
    }],
    [
      { source: 'oga/rpg/creature_roar_01.ogg', reverse: true, pitch: [-8, -4], gainDb: -6, highpassHz: 55, durationMs: 680, fadeInMs: 120, holdMs: 436, decayMs: 209 },
      { source: 'oga/rpg/creature_roar_02.ogg', startMs: 75, pitch: [-10, -6], gainDb: -4, highpassHz: 55, holdMs: 248, decayMs: 212 },
    ],
    [
      { ...boom, gainDb: -1, holdMs: 90, decayMs: 141 },
      { source: 'kenney/scifi/Audio/impactMetal_003.ogg', lowpassHz: 540, pitch: [-5, -1], gainDb: -3, fadeInMs: 12 },
      { source: rush(367182), startMs: 184, pitch: [-10, -7], gainDb: -2 },
    ],
    [
      { source: rush(352719), pitch: [-12, -8], gainDb: -12 },
      { source: wind, pitch: [-8, -4], gainDb: -8, startMs: 630, fadeInMs: 10, holdMs: 130, decayMs: 125 },
    ],
  ],
  // The sweep lands at 233 Hz, an octave above the field and two below the chime.
  'spell-portal': [
    [{ source: chime, pitch: -2, atMs: 115, highpassHz: 300, gainDb: -10, fadeInMs: 180, holdMs: 335, decayMs: 175 }],
    [
      { source: field(1), pitch: -3.27, gainDb: -7 },
      { source: field(3), pitch: -6.9, gainDb: -7 },
    ],
    [
      { source: rush(367182), pitch: [-9, -6], highpassHz: 96, gainDb: -4 },
      { source: rush(127196), pitch: [-10, -7], highpassHz: 96, gainDb: -3 },
    ],
    [{
      source: 'kenney/digital/Audio/zapThreeToneUp.ogg', pitch: -5, atMs: 70, gainDb: -11,
      fadeInMs: 78, lowpassHz: 1500, holdMs: 351, decayMs: 160,
    }],
    [
      { source: flame(5), pitch: [-4, -2], gainDb: -12, startMs: 195, holdMs: 231, decayMs: 175 },
      { source: flame(6), pitch: [-5, -2], gainDb: -11, holdMs: 154, decayMs: 176 },
    ],
  ],
};
