const voice = (id, pitch, gainDb = 0) => ({ source: `oga/creature/${id}.ogg`, pitch, gainDb });
const rpg = (id, pitch, gainDb = 0) => ({ source: `oga/rpg/creature_${id}.ogg`, pitch, gainDb });

// Keep the low voice, throat and breath close together so they read as one animal.
export default {
  'monster-growl': [
    [
      { ...voice('monster_07', [-2, 1.5]), startMs: 295 },
      { ...rpg('monster_03', [-1, 2]), startMs: 195 },
      { ...rpg('monster_04', [-3, 0]), startMs: 125 },
    ],
    [
      voice('grunt_01', [-4, -1], -3),
      { ...voice('roar_02', [-1, 1], -3), holdMs: 425, decayMs: 110 },
      rpg('roar_01', [-3, 0], -3),
    ],
    [
      voice('roar_03', [-9, -6], -10),
      { ...voice('monster_01', [-9, -6], -14), startMs: 81, holdMs: 390, decayMs: 65, lowpassHz: 3300 },
      { ...voice('monster_02', [-12, -9], -11), holdMs: 320, decayMs: 70 },
    ],
  ],
  'dragon-roar': [
    // Let the throat open before the higher cry, then ease it out with the growl.
    ['scream_01', 'scream_02'].map(id => ({
      ...voice(id, [-13, -10], -6), highpassHz: 145, startMs: 45, atMs: 35, fadeInMs: 120, holdMs: 700, decayMs: 215,
    })),
    [
      { ...rpg('roar_02', [-8, -6]), startMs: 88 },
      rpg('roar_03', [-7, -5]), voice('grunt_01', [-10, -8]),
      { ...voice('misc_05', [-12, -11], -3), startMs: 225, fadeInMs: 55, holdMs: 580, decayMs: 150 },
    ],
    [
      { ...rpg('monster_03', [-11, -8]), startMs: 150 },
      { ...voice('monster_07', [-5, -3], -3), startMs: 288 },
    ],
    [
      { ...voice('alien_02', [-16, -14], -9), startMs: 126, highpassHz: 460 },
      { ...voice('alien_03', [-15, -12], -10), startMs: 100, highpassHz: 460 },
      { ...voice('roar_03', [-13, -11], -10), highpassHz: 395 },
    ],
  ],
  'goblin-grunt': [
    [voice('grunt_04', [5, 8]), voice('grunt_05', [4, 7]), voice('misc_04', [2, 5]), voice('misc_08', [-4, -2])],
    [
      { source: 'oga/monster/Monster-Sounds-Volume-2/monster-10.wav', pitch: [0, 2], gainDb: -8 },
      { source: 'oga/monster/Monster-Sounds-Volume-2/Monster-8.wav', pitch: [1, 3], gainDb: -6 },
      { ...voice('monster_02', [0, 3], -8), holdMs: 130, decayMs: 36 },
    ],
  ],
  'zombie-moan': [
    [
      voice('misc_09', [-10, -7], -2),
      { ...rpg('roar_03', [-7, -4], -3), holdMs: 540, decayMs: 110 },
      voice('grunt_01', [-9, -6], -4),
    ],
    [{ source: 'oga/ghost/qubodup-GhostMoans/mp3/qubodup-GhostMoan05.mp3', pitch: [-2, 0],
      gainDb: -3, highpassHz: 140, holdMs: 690, decayMs: 145 }],
    [
      { source: 'fsd50k/human-voice/364695.wav', pitch: [-8, -5], gainDb: -6, fadeInMs: 45 },
      { source: 'fsd50k/human-voice/221543.wav', pitch: [-15, -12], gainDb: -10, fadeInMs: 140 },
    ],
  ],
  'alien-screech': [
    [
      { ...voice('alien_02', [-4, -1]), startMs: 145 },
      { ...voice('alien_03', [-4, -1]), startMs: 105 },
      { ...voice('alien_04', [-4, -1]), startMs: 150, holdMs: 275, decayMs: 65 },
    ],
    [
      { ...voice('scream_02', [7, 10], -7), startMs: 50, fadeInMs: 45 },
      voice('misc_01', [-6, -3], -6), voice('monster_02', [-6, -4], -7),
    ],
  ],
  'slime-gurgle': [
    ['burble_01', 'burble_02'].map(id => ({ ...voice(id, [1, 6]), holdMs: 280, decayMs: 60 })),
    [rpg('slime_02', [1, 6], -10), rpg('slime_03', [3, 7], -13), rpg('slime_04', [-3, 1], -15)],
  ],
  'snake-hiss': [
    ['5aad2d25', '74c3aa8a'].map(id => ({
      source: `fsd/hiss/${id}.wav`, pitch: [-1.5, 0.2], holdMs: 475, decayMs: 110,
    })),
    [
      { ...voice('monster_01', [0, 1.5], -9), holdMs: 300, decayMs: 65 },
      { source: 'fsd/hiss/6cd6aebf.wav', pitch: [-3, -1], gainDb: -9, startMs: 165, holdMs: 210, decayMs: 32 },
    ],
  ],
  'bird-chirp': [
    ['fsd/chirp-tweet/72f4da96.wav', 'fsd/chirp-tweet/a05829fd.wav', 'fsd/chirp-tweet/db467dc5.wav',
      'fsd50k/bird/405483.wav', 'fsd/chirp-tweet/23ef72c2.wav'].map(source => ({
      source, pitch: [-1, 1], highpassHz: 1400, fadeInMs: 5, fadeOutMs: 115,
    })),
  ],
  'cat-meow': [[
    { source: 'fsd/meow/4b37d584.wav', pitch: [-1, 2], highpassHz: 195 },
    { source: 'fsd50k/meow/100030.wav', pitch: [-1.6, 1], fadeInMs: 7 },
    { source: 'fsd50k/meow/260179.wav', pitch: [-3.5, -1.5], fadeInMs: 15, fadeOutMs: 65 },
  ]],
  'mouse-squeak': [[
    { source: 'fsd/squeak/3e1ad3bf.wav', pitch: [0.6, 3], durationMs: 550, fadeOutMs: 55 },
    { source: 'fsd/squeak/fdbb5cd6.wav', pitch: [2, 4], durationMs: 260, fadeOutMs: 20 },
  ]],
};
