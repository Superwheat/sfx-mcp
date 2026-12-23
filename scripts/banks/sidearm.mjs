// Real pistols handled dry. Times in ms point just before the contact named in the comment.
const nine = (id, startMs, options) => ({ source: `cc0/pistol-9mm/${id}.flac`, startMs, ...options });
const glock = (id, startMs, options) => ({ source: `cc0/pistol-glock19/glock19_${id}.flac`, startMs, ...options });
const colt = (id, startMs, options) => ({ source: `cc0/pistol-1911/colt1911_${id}_01.flac`, startMs, ...options });
const studio = (id, startMs, options) => ({ source: `cc0/pistol-semi-auto/pistol_${id}_01.flac`, startMs, ...options });
const release = (id, startMs) => nine(`pistol_9mm_slide_release_${id}`, startMs);

const dry = (id, startMs) => ({ source: `cc0/pistol-dry-fire/${id}.flac`, startMs });
const magazine = (id, startMs) => ({ source: `cc0/magazine-removal/${id}.flac`, startMs });

export default {
  // Slide back, then forward. Each pull stops before its own release, so a rack never clacks twice.
  'pistol-rack': [
    [
      nine('pistol_9mm_slide_rack_03', 92, { durationMs: 132 }),
      nine('pistol_9mm_slide_rack_04', 103, { durationMs: 126 }),
      nine('pistol_9mm_slide_rack_05', 117, { durationMs: 124 }),
      nine('pistol_9mm_slide_rack_08', 125, { durationMs: 124 }),
      nine('taurus_9mm_quick_rack_01', 17, { durationMs: 104 }),
      nine('taurus_9mm_quick_rack_03', 28, { durationMs: 134 }),
      nine('taurus_9mm_quick_rack_05', 20, { durationMs: 145 }),
      colt('slide_pull_back', 48, { durationMs: 150 }),
      studio('slide_pull_back', 129, { durationMs: 150 }),
    ].map(take => ({ ...take, atMs: [0, 12], pitch: [-1.5, 0], gainDb: [-7, -4], fadeOutMs: 22 })),
    [
      release('01', 6), release('02', 7), release('03', 5), release('05', 5), release('07', 5),
      release('09', 6), release('10', 6), studio('slide_release', 52),
      glock('slide_clack_01', 50), glock('slide_clack_02', 20), glock('slide_clack_03', 57),
    ].map(take => ({ ...take, atMs: 192, pitch: [-1.5, 0] })),
    // The frame in the hand, under the release only.
    [release('04', 5), release('06', 6), release('08', 4)].map(take => ({
      ...take, atMs: 192, pitch: [-7, -5], lowpassHz: 1500, gainDb: [-11, -8], holdMs: 14, decayMs: 24,
    })),
  ],
  'pistol-dry-fire': {
    designs: [
      [
        [colt('trigger_hammer_fall', 2), colt('trigger_pull', 0, { durationMs: 150, fadeOutMs: 25 })]
          .map(take => ({ ...take, pitch: [-2, 0.5] })),
        [glock('small_click_01', 9), glock('small_click_02', 8), glock('small_click_03', 8)]
          .map(take => ({ ...take, pitch: [-2, 1], gainDb: [-11, -7], durationMs: 75, fadeOutMs: 20 })),
        [release('04', 5), release('06', 6)]
          .map(take => ({ ...take, pitch: [-8, -6], lowpassHz: 1300, gainDb: [-13, -10], holdMs: 8, decayMs: 14 })),
      ],
      // A big single-action revolver. The hammer drops with a ring of the frame.
      [
        [dry('ruger_revolver_dry_fire_01', 26), dry('ruger_revolver_dry_fire_02', 24)]
          .map(take => ({ ...take, pitch: [-2, 0.5], highpassHz: 90, holdMs: 45, decayMs: 30, durationMs: 130, fadeOutMs: 30 })),
        [release('04', 5), release('06', 6)]
          .map(take => ({ ...take, pitch: [-7, -5], lowpassHz: 1500, gainDb: [-12, -9], holdMs: 8, decayMs: 14 })),
      ],
      // A double-action revolver, a tighter snap.
      [
        [dry('revolver_dry_fire_01', 35), dry('revolver_dry_fire_03', 35), dry('revolver_dry_fire_02', 29)]
          .map(take => ({ ...take, pitch: [-2, 0.5], highpassHz: 90, holdMs: 45, decayMs: 30, durationMs: 130, fadeOutMs: 30 })),
        [dry('pistol_dry_fire_snap_01', 16)].map(take => ({ ...take, pitch: [-3, 0], gainDb: [-8, -5], durationMs: 110, fadeOutMs: 40 })),
        [release('08', 4), release('04', 5)]
          .map(take => ({ ...take, pitch: [-5, -3], lowpassHz: 1800, gainDb: [-11, -8], holdMs: 8, decayMs: 14 })),
      ],
    ],
  },
  // Button, then the magazine sliding clear of the grip.
  'magazine-eject': {
    designs: [
      [
        [glock('small_click_01', 9), glock('small_click_02', 8), glock('small_click_03', 8)]
          .map(take => ({ ...take, pitch: [-2, 1], gainDb: [-9, -6], durationMs: 70, fadeOutMs: 20 })),
        [colt('magazine_remove', 230, { atMs: [42, 60], pitch: [-1.5, 1], fadeOutMs: 60 })],
      ],
      // Pulled out by hand, one recording from the button to the feed lips clearing.
      [
        [magazine('pistol_magazine_remove_03', 19), magazine('pistol_magazine_remove_04', 23), magazine('pistol_magazine_remove_01', 16), magazine('pistol_magazine_remove_02', 84)]
          .map(take => ({ ...take, pitch: [-2, 0.5], fadeOutMs: 60 })),
        [release('04', 5), release('08', 4)]
          .map(take => ({ ...take, pitch: [-7, -5], lowpassHz: 1500, gainDb: [-14, -11], holdMs: 14, decayMs: 24 })),
      ],
      // The catch snaps and the magazine slides straight out of the well.
      [
        [magazine('smith_wesson_magazine_remove_01', 14)].map(take => ({ ...take, pitch: [-2, 0.5], gainDb: [-3, -1], fadeOutMs: 60 })),
        [magazine('rifle_magazine_slide_out_01', 14)].map(take => ({ ...take, atMs: [22, 40], pitch: [-1.5, 1], fadeInMs: 4, fadeOutMs: 60 })),
        [release('08', 4), release('04', 5)]
          .map(take => ({ ...take, pitch: [-7, -5], lowpassHz: 1500, gainDb: [-14, -11], holdMs: 14, decayMs: 24 })),
      ],
    ],
  },
};
