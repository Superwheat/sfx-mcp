// Real spent brass. Times in ms point just before the first contact, or the bounce named in the comment.
const brass = (id, startMs, options) => ({ source: `cc0/brass-casings/brass_${id}.flac`, startMs, ...options });
const all = (takes, options) => takes.map(take => ({ ...take, ...options }));

const concrete = [
  brass('concrete_drop_01', 9), brass('concrete_drop_02', 12), brass('concrete_drop_05', 2), brass('concrete_drop_08', 1),
  brass('concrete_drop_06', 7), brass('concrete_drop_09', 9), brass('concrete_drop_03', 5),
];
const tile = [
  brass('tile_drop_01', 12), brass('tile_drop_06', 10), brass('tile_drop_05', 6), brass('tile_drop_07', 10),
  brass('tile_drop_02', 174), brass('tile_drop_09', 0),
];
const wood = [brass('rifle_bounce_02', 10), brass('rifle_bounce_04', 4), brass('rifle_bounce_01', 7)];

// A second case struck on the same contact, damped, so the ring is never one recording's own.
const ring = (gainDb = [-8, -6]) => all([
  brass('30cal_drop_01', 9), brass('30cal_drop_02', 8), brass('303_drop_01', 8, { decayMs: 30 }),
].map(take => ({ decayMs: 55, ...take })), { pitch: [-3, 1], highpassHz: 1500, gainDb, holdMs: 30, durationMs: 230, fadeOutMs: 90 });
// The floor under the first contact.
const floor = (gainDb = [-9, -6]) => all([
  brass('rifle_bounce_01', 7), brass('rifle_bounce_02', 10), brass('rifle_bounce_04', 4), brass('rifle_bounce_03', 273),
], { pitch: [-7, -4], lowpassHz: 1800, gainDb, holdMs: 12, decayMs: 20, durationMs: 90, fadeOutMs: 20 });
const drop = (takes, options) => all(takes, { pitch: [-1.5, 1], fadeOutMs: 120, ...options });
const handful = (id, startMs) => brass(`handful_concrete_0${id}`, startMs);

export default {
  // One empty case. Every bounce is the case's own.
  'shell-casing-drop': { designs: [
    // Concrete: three or four quick bounces.
    [drop(concrete), ring(), floor()],
    // A rifle case hopping on a wooden floor.
    [drop(wood, { durationMs: 1000, fadeOutMs: 260 }), ring([-6, -4]), floor([-7, -5])],
    // Lands and rolls away.
    [drop([brass('concrete_roll_02', 7), brass('concrete_roll_01', 24)], { pitch: [-1.5, 0.5], durationMs: 1500, fadeOutMs: 600 }), ring([-7, -5]), floor([-8, -6])],
  ] },
  'shell-casings-scatter': { designs: [
    // A handful let go over concrete.
    [
      drop([handful(1, 10), handful(4, 2), handful(5, 24), handful(2, 12), handful(3, 2)], { pitch: [-1, 1] }),
      drop([handful(6, 28), handful(7, 27)], { atMs: [40, 75], pitch: [-3.5, -2], gainDb: [-6, -3] }),
      drop([concrete[0], concrete[3], concrete[5]], { atMs: [260, 420], gainDb: [-9, -6] }),
      floor(),
    ],
    // Brass raining from an automatic, case after case.
    [
      drop([concrete[0], concrete[2], concrete[3]]),
      drop([tile[0], tile[2], tile[3]], { atMs: [75, 100], pitch: [-2, 0], gainDb: [-3, -1] }),
      drop([concrete[1], concrete[5], concrete[6]], { atMs: [165, 200], gainDb: [-3, 0] }),
      drop([tile[1], tile[4], tile[5]], { atMs: [255, 300], pitch: [-1, 1], gainDb: [-4, -1] }),
      drop([concrete[4], brass('concrete_drop_07', 9)], { atMs: [350, 400], pitch: [-2, 0], gainDb: [-3, -1] }),
      ring(), floor(),
    ],
    // A revolver's six cases dumped at once.
    [
      [brass('six_revolver_cases_01', 70, { pitch: [-1.5, 1], durationMs: 1300, fadeOutMs: 350 })],
      drop([brass('tile_pair_01', 310), brass('tile_drop_04', 1), handful(6, 28)], { atMs: [55, 95], pitch: [-3, -1], gainDb: [-7, -4] }),
      drop([tile[2], tile[3], concrete[0]], { atMs: [190, 260], gainDb: [-8, -5], durationMs: 950, fadeOutMs: 300 }),
      floor(),
    ],
    // Rifle cases tumbling over boards.
    [
      drop([wood[0], wood[1]], { fadeOutMs: 260 }),
      drop([wood[2]], { atMs: [60, 95], pitch: [-3, -1], gainDb: [-3, -1], fadeOutMs: 260 }),
      drop([brass('rifle_bounce_03', 273), brass('rifle_bounce_03', 453)], { atMs: [170, 230], pitch: [0.5, 2], gainDb: [-4, -1], fadeOutMs: 260 }),
      ring([-7, -5]),
      all(ring([-10, -7]), { atMs: [180, 230] }),
    ],
  ] },
};
