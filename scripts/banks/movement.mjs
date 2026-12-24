const take = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
const scuff = take('boot-scuffs'), boots = take('boot-landings'), jacket = take('jacket-movement');
const harness = take('climbing-harness'), pack = take('running-backpack');
const dive = take('dive-into-dirt'), hill = take('dirt-hill-slide'), skid = take('boot-skids');
// A take's own settings win over the pool's.
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));

const thud = all([[244976, 86], [244977, 104], [244979, 118]].map(([id, startMs]) => ({
  source: `fsd50k/thump-thud/${id}.wav`, startMs,
})), { pitch: [-2, 1], highpassHz: 50, lowpassHz: 700, holdMs: 60, decayMs: 40 });

// The back comes down softly through the clothes.
const back = [
  { source: 'cc0/body-fall-sleeping-bag/sleeping_bag_body_fall_01.flac', startMs: 205, fadeInMs: 14, holdMs: 90, decayMs: 50, pitch: [-1, 2], gainDb: [-6, -4] },
  { ...thud[0], lowpassHz: 1500, fadeInMs: 4, gainDb: [-6, -4] },
  { ...thud[1], lowpassHz: 1500, fadeInMs: 4, gainDb: [-6, -4] },
];

// Cloth that follows the body for a moment.
const swing = { durationMs: 230, fadeInMs: 18, fadeOutMs: 140, highpassHz: 220, pitch: [0, 3] };
const nylon = all([jacket('jacket_move_02', 250), jacket('jacket_move_04', 215), jacket('jacket_move_01', 340)], swing);
const leather = all([jacket('leather_jacket_move_03', 60, { durationMs: 170, fadeOutMs: 110 }), jacket('leather_jacket_move_06', 60), jacket('leather_jacket_move_01', 100)], swing);
const webbing = all([harness('webbing_pull_05', 100), harness('webbing_pull_04', 180), jacket('jacket_move_06', 200)], swing);

export default {
  // The soles push away and the clothes follow. No landing, no weight.
  jump: { oneSet: true, designs: [
    // Off sandy ground.
    [
      all([scuff('sand_scuff_04', 9), scuff('sand_scuff_03', 11), scuff('sand_scuff_07', 10), scuff('sand_scuff_05', 15)], { highpassHz: 130, pitch: [0, 2] }),
      all([scuff('sand_push_off_03', 390), scuff('sand_push_off_01', 370), scuff('sand_push_off_05', 295), scuff('sand_push_off_02', 330)], { highpassHz: 200, fadeInMs: 6, fadeOutMs: 40, pitch: [0, 2], gainDb: [-13, -10] }),
      all(nylon, { atMs: [8, 24], gainDb: [-11, -8] }),
    ],
    // Off a hard floor. The rubber grips and lets go.
    [
      all([scuff('tile_scuff_05', 9), scuff('tile_scuff_01', 9), scuff('tile_scuff_02', 6), scuff('tile_scuff_04', 9)], { highpassHz: 130, pitch: [-2, 0], holdMs: 60, decayMs: 25 }),
      all(leather, { atMs: [8, 24], gainDb: [-11, -8] }),
      all([boots('tile_landing_04', 6), boots('rock_landing_04', 6), boots('tile_landing_03', 6)], { highpassHz: 160, pitch: [2, 4], gainDb: [-9, -6], holdMs: 20, decayMs: 18 }),
    ],
    // Off gravel, with small stones kicked back.
    [
      all([scuff('gravel_scuff_05', 8), scuff('gravel_scuff_02', 9), scuff('gravel_scuff_09', 8), scuff('gravel_scuff_06', 14)], { highpassHz: 150, pitch: [0.5, 2.5], holdMs: 60, decayMs: 40 }),
      all([scuff('grass_scuff_03', 8), scuff('grass_scuff_07', 13), scuff('grass_scuff_04', 19)], { highpassHz: 300, pitch: [0, 2], gainDb: [-7, -4] }),
      all([jacket('jacket_move_03', 295), jacket('jacket_move_05', 75), jacket('leather_jacket_move_06', 90)], { atMs: [4, 16], durationMs: 210, fadeInMs: 10, fadeOutMs: 130, highpassHz: 220, pitch: [0, 2], gainDb: [-8, -5], holdMs: 60, decayMs: 60 }),
    ],
  ] },

  // Shoulder, back, then feet: one tumble in contact with the ground all the way.
  'dodge-roll': { designs: [
    // Quick and low through grass.
    [
      all([boots('grass_landing_04', 20), boots('grass_landing_07', 28), boots('grass_landing_09', 48)], { highpassHz: 60, pitch: [-2, 0], gainDb: [-2, 0], holdMs: 60, decayMs: 45 }),
      all([scuff('grass_scrape_02', 70), scuff('grass_scrape_06', 130), scuff('grass_scrape_04', 90)], { atMs: [10, 25], fadeInMs: 25, durationMs: 400, fadeOutMs: 180, pitch: [-1, 1.5], gainDb: [-6, -3] }),
      [jacket('jacket_move_06', 180), jacket('jacket_move_05', 100)].map(layer => ({ ...layer, atMs: [0, 10], fadeInMs: 12, durationMs: 420, fadeOutMs: 200, pitch: [-2, 1], gainDb: [-11, -8] })),
      all(back, { atMs: [140, 165] }),
      all([scuff('grass_scuff_02', 14), scuff('grass_scuff_06', 28), scuff('grass_scuff_07', 13)], { atMs: [320, 360], pitch: [-2, 0], gainDb: [-6, -4], holdMs: 60, decayMs: 40 }),
    ],
    // A full body roll over hard dirt. The coat and the back are louder than the ground.
    [
      all([boots('sand_landing_04', 34), boots('mud_landing_03', 14), boots('sand_landing_01', 84)], { highpassHz: 50, pitch: [-3, -1], gainDb: [-2, 0], holdMs: 55, decayMs: 40 }),
      all([jacket('leather_jacket_move_02', 138), jacket('leather_jacket_move_04', 85), jacket('leather_jacket_move_03', 60)], { durationMs: 580, fadeOutMs: 160, pitch: [-2, 0], gainDb: [-5, -2] }),
      all([jacket('jacket_move_04', 55), jacket('jacket_move_03', 125), jacket('jacket_move_02', 190)], { fadeInMs: 40, durationMs: 460, fadeOutMs: 160, pitch: [-1, 1], gainDb: [-6, -3] }),
      all([back[1], back[2], back[0]], { atMs: [195, 225] }).map(layer => ({ ...layer, gainDb: [-7, -5] })),
      all([dive('dirt_dive_scrape_01', 12), dive('dirt_dive_scrape_02', 4)], { atMs: [130, 160], fadeInMs: 20, pitch: [-3, -1], gainDb: [-8, -5] }),
      all([scuff('sand_scrape_03', 100), scuff('sand_scrape_01', 110), scuff('sand_scrape_06', 50)], { atMs: [60, 85], fadeInMs: 60, durationMs: 420, fadeOutMs: 100, pitch: [-3, -1], gainDb: [-14, -11] }),
      all([scuff('sand_scuff_01', 6), scuff('sand_scuff_06', 18), scuff('sand_scuff_02', 10)], { atMs: [385, 420], pitch: [-2, 0], gainDb: [-6, -4] }),
    ],
    // Over leaves and stones with a pack on. The straps knock along.
    [
      all([boots('leaves_landing_02', 33), boots('leaves_landing_04', 28), boots('leaves_landing_01', 38)], { highpassHz: 60, pitch: [-2, 0], gainDb: [-2, 0], holdMs: 80, decayMs: 60 }),
      all([scuff('gravel_scrape_05', 70), scuff('gravel_scrape_01', 80), scuff('gravel_scrape_03', 70)], { atMs: [15, 30], fadeInMs: 25, durationMs: 420, fadeOutMs: 160, pitch: [-2, 0], gainDb: [-10, -7] }),
      [pack('backpack_stride_04', 20), pack('backpack_stride_05', 20)].map(layer => ({ ...layer, atMs: [0, 8], fadeOutMs: 180, pitch: [-4, -2], gainDb: [-11, -8] })),
      all([harness('harness_shake_02', 7), harness('harness_shake_07', 8), harness('harness_shake_03', 7)], { atMs: [10, 40], durationMs: 460, fadeOutMs: 160, pitch: [-3, 0], gainDb: [-6, -3] }),
      all([back[2], back[0], back[1]], { atMs: [170, 200] }),
      all([scuff('gravel_scuff_04', 12), scuff('gravel_scuff_10', 13), scuff('gravel_scuff_05', 8)], { atMs: [380, 415], pitch: [-2, 0], gainDb: [-6, -4], holdMs: 160, decayMs: 60 }),
    ],
  ] },

  // The feet dig in and the slide dies away.
  slide: { designs: [
    // Boots skid across packed dirt and grind to a stop.
    [
      all([skid('dirt_skid_02', 78), skid('dirt_skid_04', 52), skid('dirt_skid_06', 38), skid('dirt_skid_01', 60), skid('dirt_skid_05', 50), skid('dirt_skid_03', 66)], { highpassHz: 60, pitch: [-3, -1], durationMs: 850, fadeInMs: 3, fadeOutMs: 300, holdMs: 260, decayMs: 260 }),
      all([scuff('sand_scuff_01', 6), scuff('sand_scuff_06', 18), scuff('sand_scuff_02', 10)], { pitch: [-3, -1], gainDb: [-3, -1], holdMs: 60, decayMs: 50 }),
      all([boots('sand_landing_04', 34), boots('mud_landing_03', 14), boots('sand_landing_01', 84)], { highpassHz: 50, lowpassHz: 900, pitch: [-3, -1], gainDb: [-7, -5], holdMs: 50, decayMs: 45 }),
      all(nylon, { atMs: [0, 20], gainDb: [-15, -12] }),
    ],
    // Two soles skid on dry dirt, one just after the other.
    [
      all([scuff('sand_scrape_04', 110), scuff('sand_scrape_06', 70), scuff('sand_scrape_02', 110)], { highpassHz: 60, fadeInMs: 8, fadeOutMs: 120, holdMs: 180, decayMs: 160, pitch: [-2, 0] }),
      all([scuff('sand_scrape_03', 90), scuff('sand_scrape_01', 110), scuff('grass_scrape_03', 100)], { fadeInMs: 50, atMs: [190, 240], holdMs: 160, decayMs: 160, pitch: [-2, 0], gainDb: [-5, -3] }),
      all([scuff('sand_scuff_01', 6), scuff('sand_scuff_02', 10), scuff('sand_scuff_06', 18)], { pitch: [-2, 0], gainDb: [-3, 0] }),
      all(leather, { atMs: [0, 20], gainDb: [-14, -11] }),
    ],
    // A knee and hip down a loose bank.
    [
      all([hill('dirt_hill_slide_01', 30), hill('dirt_hill_slide_02', 120), hill('dirt_hill_slide_03', 330)], { highpassHz: 220, pitch: [-2, 0], durationMs: 900, fadeInMs: 4, fadeOutMs: 300, holdMs: 220, decayMs: 260 }),
      all([boots('sand_landing_04', 34), boots('gravel_landing_05', 11), boots('grass_landing_07', 28)], { highpassHz: 60, pitch: [-2, 0], gainDb: [-3, 0], holdMs: 60, decayMs: 40 }),
      all([scuff('grass_scrape_09', 100), scuff('grass_scrape_03', 100), scuff('grass_scrape_06', 130)], { fadeInMs: 20, atMs: [10, 50], fadeOutMs: 200, pitch: [-3, -1], gainDb: [-8, -5] }),
      all(webbing, { atMs: [0, 20], gainDb: [-13, -10] }),
    ],
  ] },

  // One running stride: everything lifts, drops and knocks back.
  'gear-rattle': { designs: [
    // Webbing and carabiners.
    [
      all([harness('harness_shake_02', 7), harness('harness_shake_03', 7), harness('harness_shake_01', 68), harness('harness_shake_04', 48), harness('harness_shake_09', 27)], { durationMs: 420, fadeOutMs: 160, pitch: [-2, 1] }),
      all([pack('backpack_stride_03', 26), pack('backpack_stride_06', 19)], { pitch: [-2, 1], gainDb: [-9, -6], fadeOutMs: 90 }),
      all([harness('strap_handling_02', 44), harness('strap_handling_01', 88)], { pitch: [-2, 1], gainDb: [-8, -5], holdMs: 90, decayMs: 50 }),
    ],
    // Steel buckles over a heavy strap.
    [
      all([harness('buckles_02', 9), harness('buckles_09', 7), harness('buckles_08', 7), harness('buckles_05', 7), harness('buckles_10', 7)], { durationMs: 400, fadeOutMs: 120, pitch: [-2, 1], gainDb: [-5, -3] }),
      all([harness('strap_handling_03', 26), harness('strap_handling_02', 44)], { pitch: [-2, 1], fadeOutMs: 120, gainDb: [-2, 0] }),
      all(leather, { gainDb: [-9, -6] }),
    ],
    // A full pack thumping on the back.
    [
      all([pack('backpack_stride_01', 14), pack('backpack_stride_05', 20), pack('backpack_stride_02', 12), pack('backpack_stride_04', 20)], { fadeOutMs: 130, pitch: [-2, 1] }),
      all([harness('harness_shake_10', 7), harness('harness_shake_08', 116), harness('harness_shake_06', 8)], { durationMs: 330, fadeOutMs: 120, pitch: [-2, 1], gainDb: [-7, -4] }),
      all(thud, { gainDb: [-8, -5] }),
    ],
  ] },
};
