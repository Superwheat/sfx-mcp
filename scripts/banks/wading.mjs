// Only shallow steps make contact with the ground.
// The Owlish takes sustain a louder thump at the same peak.
const sole = [
  { source: 'fsd/walk-footsteps/73308190.wav', startMs: 38, trimDb: 0 },
  { source: 'oga/owlish/Footsteps/step4.wav', startMs: 44, trimDb: -4 },
  { source: 'oga/owlish/Footsteps/step3.wav', startMs: 59, trimDb: -4 },
];
const slosh = (id, startMs) => ({ source: `fsd50k/splash-splatter/${id}.wav`, startMs });
const spray = (id, startMs) => ({ source: `oga/water/splash_${String(id).padStart(2, '0')}.ogg`, startMs });
const ripples = [slosh(151281, 193), slosh(151280, 241), slosh(151289, 110), slosh(151283, 294)]
  .map(take => ({ ...take, fadeInMs: 5, pitch: [-1.4, 0.6] }));

export default {
  'footstep-shallow-water': [
    // The heel and sole have about 5 ms of lead-in. The splash has only 3 ms.
    [2, 0, 1, 5].map(id => ({ source: `kenney/rpg/footstep0${id}.ogg`, pitch: [-2.7, -1.5],
      gainDb: [-6, -4], lowpassHz: 4700, holdMs: 65, decayMs: 32 })),
    sole.map(({ trimDb, ...take }) => ({ ...take, pitch: [-2.5, -1.5],
      gainDb: [trimDb - 3, trimDb - 1.5], lowpassHz: 630, holdMs: 70, decayMs: 43 })),
    [{ source: 'fsd50k/splash-splatter/364700.wav', startMs: 46, atMs: 2.5,
      pitch: [-1, 1], highpassHz: 85, holdMs: 260, decayMs: 110 }],
    [spray(8, 35), spray(5, 28), ...ripples].map(take => ({ ...take, atMs: [3, 7],
      gainDb: [-6, -3], highpassHz: 360, holdMs: 135, decayMs: 53 })),
  ],
  'footstep-deep-water': [
    [slosh(151281, 193), slosh(151280, 241), slosh(151289, 110), slosh(151283, 158)]
      .map(take => ({ ...take, fadeInMs: 13, highpassHz: 115, pitch: [-2.8, -0.5],
        gainDb: [-3.5, -2.5], holdMs: [230, 270], decayMs: [110, 145] })),
    // Skip the sharp smack at the front of the spray recordings.
    [spray(2, 121), spray(11, 163), spray(12, 140)].map(take => ({ ...take, atMs: [21, 47],
      pitch: [-2.5, 0.5], fadeInMs: 30, highpassHz: 240, gainDb: [-10, -8], holdMs: 205, decayMs: 100 })),
  ],
  'footstep-snow': [
    [3, 1, 4, 2].map(id => ({ source: `kenney/impact/footstep_snow_00${id}.ogg`, pitch: [-2.4, -0.4] })),
  ],
};
