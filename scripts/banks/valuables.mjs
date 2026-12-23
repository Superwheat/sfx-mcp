const coins = (id, startMs, options) => ({ source: `cc0/coins/${id}.flac`, startMs, ...options });
const keys = (id, startMs, options) => ({ source: `cc0/foley-props/keys_${id}.flac`, startMs, ...options });
const clink = (id, startMs, options) => ({ source: `cc0/glass/glass_clink_0${id}.flac`, startMs, ...options });
const drop = (id, startMs, options) => ({ source: `fsd50k/coin-dropping/${id}.wav`, startMs, ...options });

// Any window of these keeps the same handful of coins moving.
const handful = [
  coins('coin_pouch_rummage_01', [0, 5300]), coins('gold_coins_rummage_01', [140, 1100]),
  coins('gold_coins_rummage_02', [320, 1800]), coins('gold_coins_rummage_03', [1520, 1900]),
];

const pour = (id, startMs, options) => ({ source: `cc0/coins-pour/${id}.flac`, startMs, ...options });

export default {
  'coin-drop': [
    [
      coins('gold_coin_single_drop_on_coins_01', 7), coins('gold_coins_drop_on_coins_01', 1), coins('gold_coins_drop_on_coins_01', 38),
      drop('369701', 4, { durationMs: 420 }), drop('405426', 8),
    ].map(take => ({ ...take, pitch: [-3, 0], fadeOutMs: 45 })),
    // The pile settling around it.
    handful.map(take => ({ ...take, atMs: [14, 34], pitch: [-3, 0], gainDb: [-16, -12], fadeInMs: 12, holdMs: 60, decayMs: 55, durationMs: 330, fadeOutMs: 90 })),
  ],
  'coins-pour': {
    designs: [
      [
        [coins('coin_pouch_empty_onto_wood_01', [280, 340], { pitch: [-3, 0], fadeInMs: 8, fadeOutMs: 80 })],
        handful.map(take => ({ ...take, atMs: [30, 110], pitch: [-4, -1], gainDb: [-8, -5], fadeInMs: 40, durationMs: 1600, fadeOutMs: 420 })),
      ],
      // A purse lands on a wooden table and tips out. The coins tumble in bursts until the last ones settle.
      [
        [coins('money_bag_drop_01', 21, { pitch: [-2, 0], gainDb: [-4, -2], durationMs: 700, fadeOutMs: 120 })],
        [pour('coins_tipped_onto_table_01', 7), pour('coins_tipped_onto_table_02', 5), pour('coins_tipped_onto_table_03', 9)]
          .map(take => ({ ...take, pitch: [-2, 0], fadeInMs: 1, fadeOutMs: 200 })),
        handful.map(take => ({ ...take, atMs: [200, 320], pitch: [-4, -1], gainDb: [-9, -6], fadeInMs: 60, durationMs: 1200, fadeOutMs: 420 })),
      ],
      // A fistful hits the pile, then the rest runs out of the jar.
      [
        [pour('coins_pour_jar_01', 1180, { fadeOutMs: 120 }), pour('coins_pour_jar_02', 130, { fadeOutMs: 160 })]
          .map(take => ({ ...take, atMs: [40, 80], pitch: [-2, 0], gainDb: [-3, -1], fadeInMs: 20 })),
        [pour('coin_handful_onto_pile_01', 20), coins('gold_coins_drop_on_coins_01', 1)]
          .map(take => ({ ...take, pitch: [-3, 0], fadeOutMs: 60 })),
        [drop('369701', 4, { durationMs: 420 }), drop('405426', 8), coins('gold_coin_single_drop_on_coins_01', 7)]
          .map(take => ({ ...take, atMs: [1600, 1800], pitch: [-3, 0], gainDb: [-9, -6], fadeOutMs: 45 })),
      ],
    ],
  },
  'coins-rummage': [
    // Each window opens on a clear clink.
    [
      coins('coin_pouch_rummage_01', 236), coins('coin_pouch_rummage_01', 720), coins('coin_pouch_rummage_01', 902),
      coins('gold_coins_rummage_01', 140), coins('gold_coins_rummage_01', 1545),
      coins('gold_coins_rummage_02', 325), coins('gold_coins_rummage_02', 1500),
      coins('gold_coins_rummage_03', 295), coins('gold_coins_rummage_03', 2059),
    ].map(take => ({ ...take, pitch: [-2, 0], fadeInMs: 1, durationMs: 1050, fadeOutMs: 200 })),
    [coins('coin_pouch_pick_up_01', [150, 330]), coins('coin_bag_shake_01', [60, 420]), coins('coin_pouch_rummage_01', [0, 5300])]
      .map(take => ({ ...take, atMs: [20, 90], pitch: [-4, -1], gainDb: [-9, -6], fadeInMs: 20, durationMs: 900, fadeOutMs: 160 })),
  ],
  'coin-bag-drop': [
    [
      coins('money_bag_drop_01', 21, { durationMs: 400 }), coins('coin_bag_pick_up_drop_01', 354, { durationMs: 380 }),
      coins('coin_pouch_place_on_wood_01', 7, { durationMs: 320 }), coins('coin_pouch_place_on_wood_02', 22, { durationMs: 400 }),
      coins('coin_pouch_drop_soft_01', 214, { durationMs: 400 }),
    ].map(take => ({ ...take, pitch: [-3, 0], holdMs: 110, decayMs: 90, fadeOutMs: 70 })),
    [{ source: 'kenney/rpg/dropLeather.ogg', startMs: 60 }, { source: 'fsd50k/thump-thud/344153.wav', startMs: 147, lowpassHz: 600 },
      { source: 'fsd50k/thump-thud/344152.wav', startMs: 182, lowpassHz: 600 }]
      .map(take => ({ lowpassHz: 1800, ...take, pitch: [-4, -1], gainDb: [-6, -3], holdMs: 34, decayMs: 42, durationMs: 200, fadeOutMs: 40 })),
    handful.map(take => ({ ...take, atMs: [26, 60], pitch: [-4, -1], gainDb: [-15, -11], fadeInMs: 14, holdMs: 90, decayMs: 70, durationMs: 420, fadeOutMs: 110 })),
  ],
  'keys-jingle': [
    [
      keys('jingle_handle_01', 131), keys('jingle_handle_01', 412), keys('jingle_handle_02', 811), keys('jingle_handle_02', 939),
      keys('jingle_handle_03', 112), keys('jingle_handle_03', 378), keys('jingle_handle_04', 282),
    ].map(take => ({ ...take, pitch: [-2, 1], fadeInMs: 1, durationMs: 620, fadeOutMs: 110 })),
    ['03f91aaf', '1c46064a', '22af36ad', '2842633f', '46bd52a4', '50d1c179'].map(id => ({
      source: `fsd/keys-jangling/${id}.wav`, atMs: [30, 180], pitch: [-3, 0], gainDb: [-11, -7], fadeOutMs: 60,
    })),
  ],
  'keys-drop': [
    [keys('drop_tile_01', 12), keys('drop_tile_02', 147), keys('drop_tile_03', 6, { durationMs: 330 }), keys('drop_tile_04', 6)]
      .map(take => ({ ...take, pitch: [-3, 0], holdMs: 90, decayMs: 80, fadeOutMs: 70 })),
    // The hard floor under the metal.
    [1, 2, 3].map(id => ({
      source: `cc0/stone/stone_sphere_hit_0${id + 3}.flac`, startMs: 5, pitch: [1, 4], gainDb: [-13, -10], holdMs: 10, decayMs: 12, durationMs: 80, fadeOutMs: 20,
    })),
  ],
  // Start each riffle so its final slap lands at 225 ms, then a second one on top.
  'card-shuffle': [
    [[1, 244], [2, 258], [3, 88], [4, 103], [5, 176], [6, 66]].map(([id, startMs]) => ({
      source: `cc0/foley-props/cards_shuffle_0${id}.flac`, startMs, pitch: [-0.4, 0.4], fadeInMs: 8, fadeOutMs: 30,
    })),
    [[1, 244], [2, 258], [3, 88], [4, 103], [5, 176], [6, 66]].map(([id, startMs]) => ({
      source: `cc0/foley-props/cards_shuffle_0${id}.flac`, startMs, atMs: [265, 300], pitch: [-1.5, 0], gainDb: [-3, 0], fadeInMs: 14, fadeOutMs: 30,
    })),
  ],
  // Two glasses meeting. Both speak in the same millisecond.
  'glass-clink': [
    [clink(1, 5), clink(2, 5), clink(4, 6), clink(5, 6), clink(6, 5), clink(7, 5)]
      .map(take => ({ ...take, pitch: [-1.5, 1.5], fadeOutMs: 50 })),
    [clink(1, 5), clink(2, 5), clink(4, 6), clink(6, 5)]
      .map(take => ({ ...take, pitch: [-5, -2.5], gainDb: [-8, -4], fadeOutMs: 60 })),
  ],
  'glass-settle': [
    [[1, 82], [2, 56], [3, 49], [4, 5], [5, 58], [6, 42]].map(([id, startMs]) => ({
      source: `cc0/glass/glass_drop_rattle_on_table_0${id}.flac`, startMs, pitch: [-2.5, 1.5], fadeOutMs: 60,
    })),
    // The table under the first contact.
    [{ source: 'cc0/wooden-chest/chest_lid_slam_01.flac', startMs: 31 }, { source: 'cc0/wooden-chest/wooden_chest_lid_close_01.flac', startMs: 91 },
      { source: 'cc0/wooden-chest/wooden_chest_full_lid_close_02.flac', startMs: 126 }]
      .map(take => ({ ...take, atMs: 1, pitch: [1, 4], lowpassHz: 1600, gainDb: [-14, -10], holdMs: 12, decayMs: 18, durationMs: 110, fadeOutMs: 25 })),
  ],
};
