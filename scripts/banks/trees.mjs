const tree = (id, startMs, options) => ({ source: `cc0/tree-fall/${id}_01.flac`, startMs, ...options });
// The trunk letting go. Each opens on a loud crack.
const conifer = [205, 266, 341, 594].map(startMs => tree('conifer_tree_cracks', startMs, { pitch: [-3, 0], durationMs: 420, fadeOutMs: 160 }));
const gum = [954, 1394, 1487].map(startMs => tree('gum_tree_splintering', startMs, { pitch: [-3, 0], durationMs: 420, fadeOutMs: 160 }));
// A heavy log hitting dirt, landing with the trunk.
const ground = (atMs, gainDb) => [1, 2, 3, 4].map(id => ({
  source: `cc0/tree-fall/log_drop_dirt_0${id}.flac`, startMs: 10, atMs, pitch: [-4, -1], gainDb, fadeOutMs: 100,
}));

// The falls are never pitched at random, so the landings stay together.
export default {
  'tree-fall': {
    designs: [
      // A straight trunk: a few cracks, the rush of the fall, one heavy landing.
      [
        [tree('timber_tree_fall', 10, { durationMs: 4100, fadeOutMs: 1100 })],
        conifer.map(take => ({ ...take, gainDb: [-7, -4], durationMs: 650, fadeOutMs: 300 })),
        ground(2282, [-1, 1]),
      ],
      // A big gum splinters through and brings its whole canopy with it.
      [
        [tree('gum_tree_fall', 443, { durationMs: 4100, fadeOutMs: 1300 })],
        conifer.map(take => ({ ...take, gainDb: [-7, -4] })),
        ground(2655, [-8, -5]),
      ],
      // A tall conifer gives its last creaks, hangs for a moment and crashes down.
      [
        [tree('conifer_tree_fall', 961, { pitch: -1, durationMs: 3200, fadeOutMs: 900 })],
        gum.map(take => ({ ...take, gainDb: [-3, 0] })),
        ground(1355, [-7, -4]),
      ],
      // A smaller tree that snaps and drops quickly.
      [
        [tree('gum_tree_splintering', 954, { pitch: [-2, 0], durationMs: 660, fadeOutMs: 240, gainDb: -3 })],
        [tree('timber_tree_fall', 1500, { atMs: 330, fadeInMs: 220, durationMs: 2700, fadeOutMs: 1100 })],
        ground(1122, [-1, 1]),
      ],
    ],
  },
};
