// Every take here is cut with its contact at 12 ms, so startMs 10 opens just before the hit.
const pick = (id, options) => ({ source: `cc0/pickaxe/pickaxe_strike_${id}.flac`, startMs: 10, ...options });
const chips = (id, startMs) => ({ source: `cc0/pickaxe/rock_chips_falling_0${id}.flac`, startMs });
const hammer = id => ({ source: `cc0/rock-hammer/hammer_strike_rock_0${id}.flac`, startMs: 10 });
const axe = (id, options) => ({ source: `cc0/axe-chop/${id}.flac`, startMs: 10, ...options });

// Hard steel on stone, tightening the edge of the same strike.
const edge = [1, 2, 3, 4, 5, 6, 7].map(id => ({ ...hammer(id), pitch: [-2, 2], gainDb: [-11, -8], holdMs: 12, decayMs: 18 }));
// The weight of the rock under the point.
const rock = [1, 2, 3, 4, 5, 6].map(id => ({
  source: `cc0/stone/stone_sphere_hit_0${id}.flac`, startMs: 5, pitch: [-7, -4], lowpassHz: 1200, gainDb: [-9, -6], holdMs: 16, decayMs: 26, durationMs: 150, fadeOutMs: 30,
}));
// Loose chips dropping away from the hole.
const fall = [chips(1, 48), chips(1, 200), chips(2, 78), chips(2, 318)]
  .map(take => ({ ...take, atMs: [95, 150], pitch: [-1, 3], gainDb: [-22, -18], durationMs: 260, fadeOutMs: 90 }));

export default {
  'pickaxe-hit-rock': {
    designs: [
      // A clean strike in the open.
      [
        ['01', '02', '03', '05', '06', '08', '09', '10'].map(id => pick('rock_' + id, { pitch: [-1.5, 1], fadeOutMs: 90 })),
        rock, edge, fall,
      ],
      // The rock gives way and chips spill off it.
      [
        [
          pick('rock_with_chips_02'), pick('rock_with_chips_03'), pick('rock_with_chips_05'), pick('rock_with_chips_07'),
        ].map(take => ({ ...take, pitch: [-1.5, 1], fadeOutMs: 120 })),
        rock,
      ],
      // Point into a solid wall. The open tail is damped so the crack stays dry.
      [
        ['01', '02', '03', '04', '05'].map(id => pick('rock_wall_' + id, { pitch: [-1.5, 1], holdMs: 24, decayMs: 48, durationMs: 380, fadeOutMs: 120 })),
        edge, fall,
      ],
    ],
  },
  'axe-chop-wood': {
    designs: [
      // Into a standing trunk, which answers with its own low note.
      [
        ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'].map(id => axe('axe_chop_tree_trunk_' + id, { pitch: [-1.5, 1], holdMs: 170, decayMs: 70, fadeOutMs: 90 })),
        ['04', '05', '06', '08', '09'].map(id => axe('axe_chop_split_log_' + id, { pitch: [-2, 1], highpassHz: 1400, gainDb: [-9, -6], holdMs: 14, decayMs: 22, durationMs: 120, fadeOutMs: 30 })),
      ],
      // Into a dry log on the block.
      [
        ['04', '05', '06', '08', '09', '11', '12', '14'].map(id => axe('axe_chop_split_log_' + id, { pitch: [-1.5, 1], fadeOutMs: 60 })),
        ['01', '02', '04'].map(id => axe('axe_chop_firewood_' + id, { pitch: [-4, -1], lowpassHz: 900, gainDb: [-4, -2], holdMs: 26, decayMs: 24, durationMs: 60, fadeOutMs: 20 })),
      ],
      // The blade opens the grain and splinters follow the bite.
      [
        [
          axe('axe_chop_block_01', { durationMs: 212 }), axe('axe_chop_block_soft_01', { durationMs: 300 }), axe('axe_chop_wood_debris_01', { highpassHz: 170, holdMs: 45, decayMs: 90, durationMs: 420 }),
          axe('axe_chop_split_log_07', { holdMs: 24, decayMs: 60 }),
        ].map(take => ({ ...take, pitch: [-1.5, 1], fadeOutMs: 80 })),
        // Fibres tearing apart behind the blade. Even stretches only, so no single crack sounds like a second blow.
        [['conifer_tree_cracks', 580], ['gum_tree_splintering', 1110], ['conifer_tree_cracks', 1510], ['gum_tree_splintering', 1840], ['conifer_tree_cracks', 1050]].map(([id, startMs]) => ({
          source: `cc0/tree-fall/${id}_01.flac`, startMs, atMs: [22, 45], pitch: [1, 4], gainDb: [-19, -15], fadeInMs: 14, holdMs: 90, decayMs: 80, durationMs: 330, fadeOutMs: 120,
        })),
      ],
    ],
  },
};
