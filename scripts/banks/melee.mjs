// Close combat: blades, maces, staffs, shields, armour and bodies. Every sound is layered from CC0 recordings of the real objects.
const m = (pack, id, startMs, options) => ({ source: `cc0/melee-${pack}/${id}.flac`, startMs, ...options });
const lib = (id, startMs, options) => ({ source: `cc0/${id}.flac`, startMs, ...options });
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));

// Weight of a struck body, open enough to stay a blow and quiet enough not to cover the attack.
const bodyWeight = all([
  m('body', 'clothed_punch_04', 4), m('body', 'chest_punch_04', 8), m('body', 'chest_punch_05', 7), m('body', 'chest_punch_03', 6),
], { pitch: [-2, 0], gainDb: -9, lowpassHz: 1600, durationMs: 230, fadeOutMs: 90 });
// Cloth giving way under the blow.
const clothEdge = all([
  m('body', 'clothed_body_hit_01', 7, { holdMs: 9, decayMs: 7, durationMs: 120 }), m('body', 'clothed_body_hit_02', 5, { durationMs: 170 }), m('body', 'wet_towel_thump_01', 19, { durationMs: 160 }),
], { pitch: [-1, 2], gainDb: -7, highpassHz: 1000, fadeOutMs: 60 });
// Wet edge of torn flesh.
const wetEdge = all([
  m('flesh', 'wet_rag_slap_03', 5), m('flesh', 'wet_rag_slap_07', 8), m('flesh', 'wet_rag_slap_02', 4), m('flesh', 'wet_rag_slap_08', 5),
], { pitch: [-2, 1], gainDb: -6, highpassHz: 900, fadeOutMs: 60 });
// Low ring of a big piece of steel, under a brighter strike.
const steelBody = all([
  lib('steel-strikes/metal_clang_01', 7), lib('steel-strikes/metal_clang_02', 11), lib('steel-strikes/metal_clang_04', 7),
], { pitch: [-4, -2], gainDb: -8, lowpassHz: 2600, holdMs: 60, decayMs: 160, fadeOutMs: 60 });
// A heavy log answering, under a split or a chop.
const logBody = all([
  m('timber', 'log_impact_01', 13), m('timber', 'log_impact_03', 13), lib('axe-chop/axe_chop_tree_trunk_03', 10),
], { pitch: [-3, -1], gainDb: -8, lowpassHz: 1800, durationMs: 300, fadeOutMs: 120 });

export default {
  // ---- blows to a body ----
  'punch-heavy': { designs: [
    // A fist drives into a chest: a hard knock with skin on top.
    [[m('body', 'chest_punch_02', 8, { pitch: [-2, 0], gainDb: 0, durationMs: 300, fadeOutMs: 120 })],
      [m('slap', 'hand_smack_01', 5, { pitch: [-3, -1], gainDb: -3, highpassHz: 700, durationMs: 160, fadeOutMs: 80 }), m('slap', 'skin_slap_02', 5, { pitch: [-3, -1], gainDb: -6, highpassHz: 900, durationMs: 170, fadeOutMs: 90 })],
      bodyWeight],
    // A crunching body shot.
    [[m('flesh', 'lettuce_hit_01', 24, { pitch: [-2, 0], gainDb: 0, highpassHz: 90, durationMs: 260, fadeOutMs: 120 })],
      [m('flesh', 'meat_slap_02', 5, { pitch: [-3, -1], gainDb: -3, highpassHz: 1200, durationMs: 160, fadeOutMs: 80 }), m('body', 'body_punch_01', 4, { pitch: [-2, 0], gainDb: -2, highpassHz: 900, durationMs: 160, fadeOutMs: 80 })],
      bodyWeight],
    // Bare knuckles on bare skin.
    [[m('body', 'body_punch_02', 4, { pitch: [-2, 0], gainDb: 0, durationMs: 260, fadeOutMs: 120 })],
      [m('slap', 'skin_slap_03', 4, { pitch: [-4, -2], gainDb: -5, highpassHz: 500, durationMs: 200, fadeOutMs: 100 }), m('slap', 'face_slap_07', 2, { pitch: [-4, -2], gainDb: -4, highpassHz: 500, durationMs: 180, fadeOutMs: 90 })],
      bodyWeight],
    // A thick, meaty blow.
    [[m('flesh', 'meat_slap_01', 8, { pitch: [-1, 1], gainDb: 0, highpassHz: 60, holdMs: 8, decayMs: 26, durationMs: 260, fadeOutMs: 120 })],
      [m('body', 'chest_punch_06', 5, { pitch: [-2, 0], gainDb: -3, durationMs: 240, fadeOutMs: 100 }), m('body', 'chest_punch_05', 7, { pitch: [-1, 1], gainDb: -3, durationMs: 240, fadeOutMs: 100 })]],
    // A swing that lands square on the ribs.
    [[m('body', 'chest_punch_06', 5, { pitch: [-1, 1], gainDb: 0, durationMs: 260, fadeOutMs: 110 })],
      [m('bone', 'chicken_bone_break_01', 4, { pitch: [-5, -3], gainDb: -6, durationMs: 150, fadeOutMs: 80 }), m('body', 'body_punch_01', 4, { pitch: [-3, -1], gainDb: -2, highpassHz: 600, durationMs: 180, fadeOutMs: 90 })],
      bodyWeight],
  ] },
  'player-hit': { designs: [
    // A hard blow to a jacketed shoulder: cloth snaps, the body takes it.
    [[m('body', 'clothed_body_hit_01', 7, { pitch: [-2, 0], gainDb: 0, holdMs: 9, decayMs: 7, durationMs: 120, fadeOutMs: 60 })],
      [m('body', 'chest_punch_02', 8, { pitch: [-1, 1], gainDb: -2, durationMs: 240, fadeOutMs: 100 }), m('body', 'chest_punch_06', 5, { pitch: [-2, 0], gainDb: -2, durationMs: 240, fadeOutMs: 100 })],
      [m('slap', 'hand_smack_01', 5, { pitch: [-3, -1], gainDb: -6, highpassHz: 700, durationMs: 160, fadeOutMs: 80 })]],
    // Something heavy slams into a coat.
    [[m('body', 'wet_towel_thump_01', 19, { pitch: [1, 3], gainDb: 0, highpassHz: 70, holdMs: 12, decayMs: 30, durationMs: 260, fadeOutMs: 120 })],
      [m('body', 'chest_punch_05', 7, { pitch: [-1, 1], gainDb: -2, durationMs: 240, fadeOutMs: 100 }), m('body', 'clothed_punch_10', 5, { pitch: [-1, 1], gainDb: -4, durationMs: 240, fadeOutMs: 100 })],
      [m('body', 'body_punch_01', 4, { pitch: [-1, 1], gainDb: -5, highpassHz: 1200, durationMs: 140, fadeOutMs: 70 })]],
    // A short, sharp punch through a shirt.
    [[m('body', 'body_punch_01', 4, { pitch: [-1, 1], gainDb: 0, durationMs: 220, fadeOutMs: 100 })],
      [m('body', 'clothed_punch_06', 5, { pitch: [-2, 0], gainDb: -5, durationMs: 220, fadeOutMs: 90 }), m('body', 'clothed_punch_08', 5, { pitch: [-2, 0], gainDb: -5, durationMs: 220, fadeOutMs: 90 })],
      clothEdge],
    // A stock or stick swung into the side.
    [[m('flesh', 'lettuce_hit_01', 24, { pitch: [1, 3], gainDb: 0, highpassHz: 160, durationMs: 200, fadeOutMs: 90 })],
      [m('body', 'chest_punch_01', 7, { pitch: [-1, 1], gainDb: -4, durationMs: 240, fadeOutMs: 100 })],
      clothEdge],
  ] },
  'slap': { designs: [
    // An open palm across a cheek.
    [[m('slap', 'face_slap_06', 3, { pitch: [-1, 1], gainDb: 0, highpassHz: 90, durationMs: 220, fadeOutMs: 80 })],
      [m('slap', 'skin_slap_01', 5, { pitch: [-1, 1], gainDb: 1, durationMs: 240, fadeOutMs: 90 }), m('slap', 'skin_slap_04', 5, { pitch: [0, 2], gainDb: 0, durationMs: 240, fadeOutMs: 90 })]],
    // A full, flat hand on bare skin.
    [[m('slap', 'skin_slap_06', 4, { pitch: [-2, 0], gainDb: 0, durationMs: 260, fadeOutMs: 100 })],
      [m('slap', 'hand_smack_01', 5, { pitch: [-1, 1], gainDb: -6, durationMs: 160, fadeOutMs: 80 })]],
    // A quick, stinging slap.
    [[lib('body-blows/skin_smack_07', 7, { pitch: [0, 2], gainDb: 0, highpassHz: 90, durationMs: 260, fadeOutMs: 110 })],
      [m('slap', 'face_slap_03', 4, { pitch: [0, 2], gainDb: -2, highpassHz: 90, durationMs: 180, fadeOutMs: 80 }), m('slap', 'face_slap_10', 3, { pitch: [0, 2], gainDb: -2, highpassHz: 90, durationMs: 180, fadeOutMs: 80 })]],
    // A heavy slap with the whole palm.
    [[m('slap', 'skin_slap_03', 4, { pitch: [-3, -1], gainDb: 0, holdMs: 20, decayMs: 35, durationMs: 240, fadeOutMs: 100 })],
      [lib('body-blows/skin_smack_04', 9, { pitch: [-2, 0], gainDb: -3, durationMs: 200, fadeOutMs: 90 }), m('slap', 'face_slap_11', 4, { pitch: [-1, 1], gainDb: -2, highpassHz: 300, durationMs: 160, fadeOutMs: 70 })]],
  ] },
  'body-slam': { designs: [
    // A body is slammed on its back: a flat smack, and the boards under it boom.
    [[m('body', 'body_falls_on_tile_09', 5, { pitch: [-1, 1], gainDb: 0, durationMs: 560, fadeOutMs: 200 })],
      [lib('wood-floor-landings/plank_jump_02', 5, { atMs: 2, pitch: [-4, -2], gainDb: -2, durationMs: 420, fadeOutMs: 180 })],
      [lib('hands-on-wall/hand_slap_wall_05', 7, { atMs: 1, pitch: [-3, -1], gainDb: -5, highpassHz: 300, durationMs: 220, fadeOutMs: 100 })]],
    // One big, flat thud on a hard floor.
    [[m('body', 'body_falls_on_tile_05', 28, { pitch: [-2, 0], gainDb: 0, durationMs: 560, fadeOutMs: 200 })],
      [m('body', 'wet_towel_thump_01', 19, { pitch: [-3, -1], gainDb: -2, highpassHz: 120, holdMs: 40, decayMs: 80, durationMs: 420, fadeOutMs: 160 })],
      [m('body', 'body_falls_on_floor_03', 78, { pitch: [-1, 1], gainDb: -7, lowpassHz: 1800, durationMs: 340, fadeOutMs: 160 })]],
    // A throw: hip and shoulder first, the legs drop after.
    [[m('body', 'body_falls_on_tile_06', 10, { pitch: [-2, 0], gainDb: 0, durationMs: 600, fadeOutMs: 200 })],
      [lib('wood-floor-landings/loose_plank_jump_b_02', 5, { pitch: [-5, -3], gainDb: -3, durationMs: 420, fadeOutMs: 180 })],
      [m('slap', 'skin_slap_04', 5, { pitch: [-4, -2], gainDb: -7, highpassHz: 400, durationMs: 220, fadeOutMs: 100 })]],
    // A heavy man dropped flat.
    [[m('body', 'body_falls_on_tile_03', 24, { pitch: [-4, -2], gainDb: 0, durationMs: 600, fadeOutMs: 200 })],
      [m('body', 'chest_punch_02', 8, { pitch: [-4, -2], gainDb: -1, durationMs: 320, fadeOutMs: 140 })],
      [m('body', 'body_falls_on_floor_04', 20, { pitch: [-1, 1], gainDb: -8, lowpassHz: 1800, durationMs: 700, fadeOutMs: 300 })]],
  ] },

  // ---- blades in flesh, bone and blood ----
  'knife-stab': { designs: [
    // A knife goes in to the hilt: a quick puncture and a firm stop.
    [[m('flesh', 'knife_stab_body_02', 5, { pitch: [0, 2], gainDb: 0, highpassHz: 70, fadeOutMs: 60 }), m('flesh', 'knife_stab_body_05', 6, { pitch: [0, 2], gainDb: 0, highpassHz: 70, fadeOutMs: 60 })],
      [m('flesh', 'blade_into_flesh_03', 2, { pitch: [-1, 1], gainDb: -2, highpassHz: 800, fadeOutMs: 80 })],
      wetEdge],
    // A stab through cloth into the body.
    [[m('flesh', 'blade_into_flesh_01', 5, { pitch: [-1, 1], gainDb: 0, highpassHz: 110, durationMs: 220, fadeOutMs: 80 })],
      [m('flesh', 'knife_stab_body_07', 1, { pitch: [-1, 1], gainDb: -4, fadeOutMs: 60 }), m('flesh', 'knife_stab_body_08', 5, { pitch: [-1, 1], gainDb: -4, fadeOutMs: 60 })],
      clothEdge],
    // A wet stab with a small crunch.
    [[m('flesh', 'knife_stab_body_06', 5, { pitch: [1, 3], gainDb: -1, highpassHz: 70, fadeOutMs: 60 })],
      [m('flesh', 'grapefruit_squash_02', 6, { pitch: [-2, 0], gainDb: -1, durationMs: 260, fadeOutMs: 110 })],
      [m('bone', 'celery_break_01', 4, { pitch: [-5, -3], gainDb: -7, fadeOutMs: 30 }), m('bone', 'frozen_vegetable_crack_04', 5, { pitch: [-4, -2], gainDb: -7, durationMs: 100, fadeOutMs: 40 })]],
  ] },
  'sword-hit-flesh': { designs: [
    // A sword chops deep: a hard cut, then the body gives.
    [[m('flesh', 'blade_into_flesh_01', 5, { pitch: [-3, -1], gainDb: 0, highpassHz: 100, durationMs: 250, fadeOutMs: 80 }), m('flesh', 'blade_into_flesh_04', 7, { pitch: [-3, -1], gainDb: 0, highpassHz: 100, durationMs: 250, fadeOutMs: 80 })],
      bodyWeight,
      [m('flesh', 'grapefruit_squash_02', 6, { pitch: [-4, -2], gainDb: -3, durationMs: 300, fadeOutMs: 130 })]],
    // A slash that opens the skin and splashes.
    [[m('flesh', 'meat_slap_02', 5, { pitch: [-1, 1], gainDb: 0, durationMs: 260, fadeOutMs: 120 })],
      [m('body', 'chest_punch_02', 8, { pitch: [-2, 0], gainDb: -4, durationMs: 220, fadeOutMs: 90 })],
      [m('flesh', 'flesh_tear_09', 393, { pitch: [-2, 0], gainDb: -7, durationMs: 200, fadeOutMs: 100 }), m('flesh', 'flesh_tear_10', 102, { pitch: [-3, -1], gainDb: -6, holdMs: 10, decayMs: 40, durationMs: 200, fadeOutMs: 90 })]],
    // A hack that reaches the bone.
    [[m('flesh', 'knife_stab_body_04', 4, { pitch: [-2, 0], gainDb: 0, highpassHz: 80, fadeOutMs: 60 })],
      [m('bone', 'chicken_bone_break_01', 4, { pitch: [-3, -1], gainDb: 0, durationMs: 200, fadeOutMs: 90 }), m('bone', 'frozen_vegetable_crack_04', 5, { pitch: [-5, -3], gainDb: 0, holdMs: 40, decayMs: 30, fadeOutMs: 50 })],
      wetEdge],
  ] },
  'bone-crack': { designs: [
    // A joint gives way with one sharp crack.
    [[m('bone', 'chicken_bone_break_01', 4, { pitch: [-2, 0], gainDb: 0, durationMs: 240, fadeOutMs: 110 })],
      [m('bone', 'celery_snap_09', 4, { pitch: [-5, -3], gainDb: -4, durationMs: 200, fadeOutMs: 90 }), m('bone', 'celery_break_01', 4, { pitch: [-5, -3], gainDb: -4, fadeOutMs: 30 })]],
    // One dry crack of a pork bone.
    [[m('bone', 'pig_bone_crack_01', 176, { pitch: [-2, 0], gainDb: 0, durationMs: 160, fadeOutMs: 60 })],
      [m('bone', 'carrot_snap_01', 6, { atMs: 3, pitch: [-5, -3], gainDb: -2, durationMs: 150, fadeOutMs: 80 })]],
    // A short, brittle snap with a splinter in it.
    [[m('bone', 'frozen_vegetable_crack_04', 5, { pitch: [-4, -2], gainDb: 0, durationMs: 112, fadeOutMs: 40 })],
      [m('body', 'chest_punch_06', 5, { pitch: [-1, 1], gainDb: -5, durationMs: 200, fadeOutMs: 90 })],
      [m('bone', 'celery_snap_03', 6, { pitch: [-5, -3], gainDb: -2, durationMs: 200, fadeOutMs: 80 }), m('bone', 'celery_break_04', 4, { pitch: [-5, -3], gainDb: -2, durationMs: 60, fadeOutMs: 25 })]],
  ] },
  'bone-break': { designs: [
    // A limb is broken: the bone cracks, splinters and grinds.
    [[m('bone', 'frozen_vegetable_crack_02', 98, { pitch: [-6, -4], gainDb: 0, durationMs: 330, fadeOutMs: 120 })],
      [m('bone', 'chicken_bone_break_01', 4, { pitch: [-5, -3], gainDb: -1, durationMs: 300, fadeOutMs: 120 })],
      bodyWeight],
    // A heavy snap with a wet crunch around it.
    [[m('bone', 'carrot_snap_01', 6, { pitch: [-7, -5], gainDb: 0, durationMs: 260, fadeOutMs: 120 })],
      [m('bone', 'celery_break_02', 5, { pitch: [-7, -5], gainDb: -2, durationMs: 200, fadeOutMs: 70 })],
      [m('flesh', 'grapefruit_squash_02', 6, { pitch: [-5, -3], gainDb: -5, durationMs: 300, fadeOutMs: 130 })],
      bodyWeight],
    // Crushed: several cracks run together.
    [[m('bone', 'chicken_bone_break_03', 63, { pitch: [-5, -3], gainDb: 0, durationMs: 190, fadeOutMs: 80 })],
      [m('bone', 'frozen_vegetable_crack_06', 26, { pitch: [-6, -4], gainDb: 0, durationMs: 240, fadeOutMs: 90 })],
      bodyWeight],
  ] },
  'flesh-tear': { designs: [
    // Flesh is ripped open in one pull: fibres snap, then it gives with a wet burst.
    [[m('flesh', 'flesh_tear_01', 40, { pitch: [-4, -2], gainDb: 0, durationMs: 640, fadeOutMs: 140 })],
      [m('flesh', 'wet_squeeze_01', 60, { pitch: [-2, 0], gainDb: -3, durationMs: 660, fadeInMs: 20, fadeOutMs: 160 })],
      [m('flesh', 'pepper_crunch_and_rip_01', 480, { pitch: [-3, -1], gainDb: -5, durationMs: 560, fadeOutMs: 200 })]],
    // A short, wet rip with two or three fibres snapping.
    [[m('flesh', 'flesh_tear_09', 150, { pitch: [-5, -3], gainDb: 0, durationMs: 560, fadeOutMs: 160 })],
      [m('flesh', 'lettuce_crushed_01', 60, { pitch: [-4, -2], gainDb: -7, durationMs: 420, fadeOutMs: 180 })],
      [m('flesh', 'wet_squeeze_02', 2, { pitch: [-3, -1], gainDb: -6, fadeOutMs: 100 })]],
    // A slow tear that crackles all the way and ends in a snap.
    [[m('flesh', 'flesh_tear_08', 16, { pitch: [-3, -1], gainDb: 0, durationMs: 640, fadeOutMs: 180 })],
      [m('flesh', 'flesh_tear_07', 50, { pitch: [-5, -3], gainDb: -3, durationMs: 600, fadeOutMs: 160 })],
      [m('flesh', 'grapefruit_squash_01', 30, { atMs: 430, pitch: [-4, -2], gainDb: 0, fadeInMs: 10, fadeOutMs: 120 })]],
  ] },
  'blood-splat': { designs: [
    // A handful of blood hits a wall.
    [[m('flesh', 'meat_slap_02', 5, { pitch: [-2, 0], gainDb: 0, durationMs: 420, fadeOutMs: 200 })],
      [m('flesh', 'tomato_squish_01', 47, { pitch: [-2, 0], gainDb: -4, durationMs: 260, fadeOutMs: 120 })]],
    // Something soft bursts wet on the floor.
    [[m('flesh', 'grapefruit_squash_01', 58, { pitch: [-3, -1], gainDb: 0, fadeOutMs: 120 })],
      [m('flesh', 'wet_rag_slap_03', 6, { pitch: [-3, -1], gainDb: -2, durationMs: 220, fadeOutMs: 90 }), m('flesh', 'wet_rag_slap_08', 6, { pitch: [-3, -1], gainDb: -2, durationMs: 220, fadeOutMs: 90 })],
      [m('flesh', 'tomato_squish_01', 20, { atMs: 30, pitch: [-4, -2], gainDb: -8, durationMs: 330, fadeInMs: 6, fadeOutMs: 140 })]],
    // A slab of meat slapped down, wet and flat.
    [[m('flesh', 'meat_slap_01', 8, { pitch: [1, 3], gainDb: 0, highpassHz: 120, holdMs: 25, decayMs: 60, durationMs: 400, fadeOutMs: 160 })],
      [m('flesh', 'wet_rag_slap_06', 5, { pitch: [-3, -1], gainDb: -2, durationMs: 300, fadeOutMs: 120 }), m('flesh', 'wet_rag_slap_04', 6, { pitch: [-3, -1], gainDb: -2, durationMs: 300, fadeOutMs: 120 })]],
  ] },

  // ---- steel, stone and timber ----
  'metal-impact-heavy': { designs: [
    // A hammer lands on a solid iron rim. The rim rings on.
    [[m('steel', 'hammer_on_solid_iron_01', 5, { pitch: [-3, -2], gainDb: 0, durationMs: 1300, fadeOutMs: 400 }), m('steel', 'hammer_on_solid_iron_03', 6, { pitch: [-5, -4], gainDb: 0, durationMs: 1300, fadeOutMs: 400 })],
      [lib('steel-strikes/steel_on_steel_04', 8, { pitch: [-4, -2], gainDb: -3, durationMs: 440, fadeOutMs: 200 }), lib('steel-strikes/steel_on_steel_10', 7, { pitch: [-5, -3], gainDb: -3, durationMs: 460, fadeOutMs: 200 })],
      steelBody],
    // A thick steel plate takes the full blow: a hard crack, then the plate sings.
    [[lib('guns2-steel-plate/steel_plate_16mm_hit_01', 0, { atMs: 2, pitch: -4, gainDb: 0, durationMs: 118, fadeOutMs: 90 })],
      [lib('guns2-steel-plate/steel_plate_16mm_ring_01', 0, { atMs: 2, pitch: -4, gainDb: -4, durationMs: 1300, fadeOutMs: 500 })],
      [m('steel', 'hammer_on_steel_bar_02', 6, { atMs: 1, pitch: [-4, -2], gainDb: -4, durationMs: 420, fadeOutMs: 200 }), m('steel', 'hammer_on_steel_bar_04', 5, { atMs: 1, pitch: [-5, -3], gainDb: -4, durationMs: 420, fadeOutMs: 200 })],
      steelBody],
    // An iron pipe swung hard into a hanging steel tool: a crack, then a low, clear ring.
    [[m('steel', 'heavy_wrench_hit_02', 0, { atMs: 2, pitch: [-6, -5], gainDb: 0, fadeOutMs: 120 })],
      [m('steel', 'iron_pipe_hit_02', 8, { pitch: [-3, -1], gainDb: -1, durationMs: 500, fadeOutMs: 200 }), m('steel', 'iron_pipe_hit_06', 7, { pitch: [-2, 0], gainDb: -1, durationMs: 500, fadeOutMs: 200 })],
      steelBody],
    // Two sledge heads meet.
    [[m('steel', 'hammer_on_hammer_03', 0, { atMs: 2, pitch: [-8, -7], gainDb: 0, holdMs: 60, decayMs: 110, fadeOutMs: 120 })],
      [m('steel', 'iron_pipe_hit_04', 7, { pitch: [-3, -1], gainDb: -2, durationMs: 480, fadeOutMs: 200 })],
      steelBody],
    // A mace head cracks against a heavy iron beam.
    [[m('mace', 'mace_head_strike_04', 0, { atMs: 2, pitch: [-7, -5], gainDb: 0, fadeOutMs: 100 })],
      [m('steel', 'hammer_on_solid_iron_02', 5, { pitch: [-5, -4], gainDb: -3, durationMs: 900, fadeOutMs: 350 })],
      [lib('ruin-scrap/heavy_metal_clatter_01', 8, { pitch: [-2, 0], gainDb: -6, durationMs: 100, fadeOutMs: 50 })]],
  ] },
  'hammer-smash': { designs: [
    // A sledgehammer breaks a rock and the pieces jump.
    [[m('hammer', 'mallet_hits_concrete_01', 6, { pitch: [-2, 0], gainDb: 0, durationMs: 500, fadeOutMs: 200 })],
      [lib('ruin-concrete/stone_burst_a_01', 8, { pitch: [-3, -1], gainDb: -2, durationMs: 370, fadeOutMs: 200 }), lib('ruin-concrete/stone_burst_b_01', 8, { pitch: [-3, -1], gainDb: -2, durationMs: 420, fadeOutMs: 200 })],
      [lib('stone-strikes/washer_ricochet_off_rock_01', 8, { pitch: [-5, -3], gainDb: -4, durationMs: 150, fadeOutMs: 80 })]],
    // A hammer comes down on concrete, which cracks and crumbles.
    [[lib('stone-strikes/stone_impact_rubble_01', 0, { pitch: [-3, -1], gainDb: 0, durationMs: 900, fadeOutMs: 350 })],
      [m('hammer', 'mallet_hits_concrete_03', 4, { pitch: [-3, -1], gainDb: -2, durationMs: 420, fadeOutMs: 200 }), m('hammer', 'mallet_hits_concrete_06', 5, { pitch: [-2, 0], gainDb: -3, durationMs: 420, fadeOutMs: 200 })],
      [m('sword', 'metal_blade_hits_rock_03', 18, { pitch: [-6, -4], gainDb: -8, holdMs: 10, decayMs: 25, durationMs: 160, fadeOutMs: 80 })]],
    // A cinder block shatters under the hammer.
    [[lib('ruin-concrete/concrete_block_hammer_a_01', 8, { pitch: [-4, -2], gainDb: 0, durationMs: 700, fadeOutMs: 300 }), lib('ruin-concrete/concrete_block_hammer_b_01', 8, { pitch: [-4, -2], gainDb: 0, durationMs: 700, fadeOutMs: 300 })],
      [m('hammer', 'mallet_hits_concrete_05', 6, { pitch: [-3, -1], gainDb: -1, durationMs: 420, fadeOutMs: 200 })],
      [lib('ruin-large-rocks/large_rock_drop_05', 7, { pitch: [-3, -1], gainDb: -4, durationMs: 300, fadeOutMs: 140 })]],
    // A square blow on stone: the head rings, chips fall.
    [[m('hammer', 'mallet_hits_concrete_04', 5, { pitch: [-1, 1], gainDb: 0, durationMs: 420, fadeOutMs: 180 })],
      [lib('stone/rock_throw_on_rock_pile_07', 3, { pitch: [-2, 0], gainDb: -2, holdMs: 150, decayMs: 160, durationMs: 290, fadeOutMs: 130 })],
      [m('steel', 'heavy_wrench_hit_01', 0, { atMs: 2, pitch: [-3, -1], gainDb: -8, durationMs: 120, fadeOutMs: 60 })]],
  ] },
  'wood-impact-heavy': { designs: [
    // A maul splits a log: the crack runs through and splinters give.
    [[m('timber', 'maul_splits_log_01', 6, { pitch: [-1, 1], gainDb: 0, durationMs: 300, fadeOutMs: 120 })],
      [lib('ruin-planks/plank_break_a_01', 8, { pitch: [-3, -1], gainDb: -2, durationMs: 420, fadeOutMs: 160 })],
      logBody],
    // A hard blow breaks a thick plank in two.
    [[lib('ruin-planks/plank_break_b_01', 50, { pitch: [-2, 0], gainDb: 0, durationMs: 232, fadeOutMs: 70 })],
      [m('timber', 'axe_thrown_into_tree_05', 5, { pitch: [-2, 0], gainDb: -1, durationMs: 220, fadeOutMs: 100 }), m('timber', 'axe_thrown_into_tree_03', 5, { pitch: [-3, -1], gainDb: -1, durationMs: 220, fadeOutMs: 100 })],
      logBody],
    // An axe goes through firewood in one stroke, and the halves fly.
    [[lib('axe-chop/axe_chop_firewood_04', 12, { pitch: [-3, -1], gainDb: 0, holdMs: 25, decayMs: 45, durationMs: 420, fadeOutMs: 160 })],
      [lib('axe-chop/axe_chop_split_log_07', 11, { pitch: [-2, 0], gainDb: -2, durationMs: 320, fadeOutMs: 140 })],
      logBody],
    // A ram hits a hollow wooden hull, and the boards split.
    [[m('timber', 'axe_into_hollow_boat_01', 6, { pitch: [0, 2], gainDb: 0, highpassHz: 130, durationMs: 420, fadeOutMs: 180 })],
      [lib('ruin-planks/plywood_snap_01', 8, { pitch: [-3, -1], gainDb: 0, durationMs: 260, fadeOutMs: 110 })],
      [lib('ruin-planks/plank_break_c_01', 32, { atMs: 4, pitch: [-2, 0], gainDb: -4, durationMs: 380, fadeOutMs: 160 })]],
    // A beam cracks along the grain under the strike.
    [[lib('ruin-planks/panel_crack_03', 27, { pitch: [-3, -1], gainDb: 0, durationMs: 360, fadeOutMs: 150 })],
      [m('timber', 'log_impact_01', 13, { pitch: [-2, 0], gainDb: -2, durationMs: 300, fadeOutMs: 120 })],
      [m('timber', 'maul_splits_log_01', 6, { pitch: [-5, -3], gainDb: -6, durationMs: 280, fadeOutMs: 120 })]],
  ] },
  'mace-hit': { designs: [
    // A flanged mace head crushes armour and the body behind it.
    [[m('mace', 'mace_head_strike_02', 0, { atMs: 2, pitch: [-6, -4], gainDb: 0, holdMs: 15, decayMs: 40, fadeOutMs: 60 }), m('mace', 'mace_head_strike_05', 0, { atMs: 1, pitch: [-6, -4], gainDb: 0, holdMs: 15, decayMs: 40, fadeOutMs: 60 })],
      [lib('sword-and-shield/sword_hits_armour_01', 4, { pitch: [-6, -4], gainDb: -2, holdMs: 40, decayMs: 60, durationMs: 300, fadeOutMs: 120 })],
      [m('body', 'chest_punch_02', 8, { pitch: [-3, -1], gainDb: -3, durationMs: 260, fadeOutMs: 110 })]],
    // The mace lands on bone: steel, a crack and the weight of the swing.
    [[m('mace', 'mace_haft_strike_02', 0, { atMs: 2, pitch: [-5, -3], gainDb: 0, fadeOutMs: 50 }), m('mace', 'warhammer_head_strike_03', 0, { atMs: 2, pitch: [-6, -4], gainDb: 0, fadeOutMs: 50 })],
      [m('bone', 'frozen_vegetable_crack_02', 99, { pitch: [-5, -3], gainDb: -1, durationMs: 230, fadeOutMs: 100 })],
      bodyWeight],
    // A glancing hit that makes the head ring.
    [[m('mace', 'mace_head_strike_06', 0, { atMs: 2, pitch: [-7, -5], gainDb: -2, holdMs: 25, decayMs: 60, fadeOutMs: 80 })],
      [m('body', 'body_punch_02', 5, { pitch: [-4, -2], gainDb: 0, durationMs: 240, fadeOutMs: 100 }), m('body', 'chest_punch_06', 5, { pitch: [-3, -1], gainDb: 0, durationMs: 240, fadeOutMs: 100 })],
      bodyWeight],
  ] },
  'sword-hit-wood': { designs: [
    // A sword bites into a post and the blade hums.
    [[m('sword', 'sword_hits_wood_01', 3, { pitch: [-1, 1], gainDb: 0, holdMs: 40, decayMs: 30, durationMs: 260, fadeOutMs: 100 })],
      [m('timber', 'axe_thrown_into_tree_02', 5, { pitch: [-1, 1], gainDb: -3, durationMs: 220, fadeOutMs: 100 }), m('timber', 'axe_thrown_into_tree_04', 5, { pitch: [-1, 1], gainDb: -3, durationMs: 220, fadeOutMs: 100 })],
      [m('sword', 'machete_hits_wood_04', 5, { pitch: [0, 2], gainDb: -5, highpassHz: 1500, durationMs: 120, fadeOutMs: 60 })]],
    // A broad blade lands flat and hard in a table.
    [[m('sword', 'machete_hits_wood_01', 3, { pitch: [-2, 0], gainDb: 0, durationMs: 420, fadeOutMs: 160 }), m('sword', 'machete_hits_wood_02', 3, { pitch: [-2, 0], gainDb: 0, durationMs: 420, fadeOutMs: 160 })],
      [m('sword', 'blade_chop_on_board_03', 4, { pitch: [-3, -1], gainDb: -3, fadeOutMs: 40 })],
      logBody],
    // A deep chop that splits the grain and sticks.
    [[m('sword', 'sword_hits_wood_block_01', 5, { pitch: [-1, 1], gainDb: 0, holdMs: 40, decayMs: 40, durationMs: 300, fadeOutMs: 120 })],
      [lib('axe-chop/axe_chop_split_log_04', 11, { pitch: [-2, 0], gainDb: -2, durationMs: 300, fadeOutMs: 130 }), lib('axe-chop/axe_chop_split_log_11', 11, { pitch: [-2, 0], gainDb: -2, durationMs: 300, fadeOutMs: 130 })],
      [m('sword', 'machete_hits_wood_07', 3, { pitch: [-1, 1], gainDb: -4, durationMs: 320, fadeOutMs: 140 })]],
  ] },
  'sword-hit-stone': { designs: [
    // A sword strikes a rock and rings off it.
    [[m('sword', 'sword_hits_stone_01', 4, { pitch: [-2, 0], gainDb: 0, fadeOutMs: 80 })],
      [m('sword', 'metal_blade_hits_rock_02', 15, { pitch: [-1, 1], gainDb: -3, durationMs: 700, fadeOutMs: 300 }), m('sword', 'metal_blade_hits_rock_03', 18, { pitch: [-2, 0], gainDb: -3, durationMs: 600, fadeOutMs: 260 })],
      [lib('stone/stone_sphere_hit_01', 3, { pitch: [-1, 1], gainDb: -6, durationMs: 160, fadeOutMs: 80 })]],
    // The edge bites a corner of the block: a hard clack and a thin ring.
    [[m('sword', 'blade_hits_rock_hard_01', 7, { pitch: [-2, 0], gainDb: 0, durationMs: 260, fadeOutMs: 100 })],
      [m('sword', 'sword_hits_stone_edge_01', 3, { pitch: [-5, -3], gainDb: -3, durationMs: 340, fadeOutMs: 140 })],
      [lib('stone-strikes/washer_ricochet_off_rock_04', 5, { pitch: [-2, 0], gainDb: -5, durationMs: 200, fadeOutMs: 100 }), lib('stone-strikes/washer_ricochet_off_rock_01', 8, { pitch: [-2, 0], gainDb: -5, durationMs: 200, fadeOutMs: 100 })]],
    // A heavy blade slams into solid rock.
    [[m('sword', 'hatchet_hits_rock_01', 8, { pitch: [-1, 1], gainDb: 0, durationMs: 300, fadeOutMs: 120 })],
      [m('sword', 'sword_hits_stone_edge_01', 3, { pitch: [-1, 1], gainDb: -4, durationMs: 360, fadeOutMs: 140 })],
      [m('sword', 'metal_blade_hits_rock_01', 12, { pitch: [-3, -1], gainDb: -7, durationMs: 420, fadeOutMs: 200 })]],
  ] },
  'nunchaku': { designs: [
    // The stick cracks home, the chain rattles after it.
    [[m('nunchaku', 'nunchaku_strike_03', 5, { pitch: [-1, 1], gainDb: 0, durationMs: 260, fadeOutMs: 100 }), m('nunchaku', 'nunchaku_strike_04', 5, { pitch: [-1, 1], gainDb: 0, durationMs: 260, fadeOutMs: 100 })],
      [m('nunchaku', 'nunchaku_chain_04', 78, { atMs: 6, pitch: [-1, 1], gainDb: -6, durationMs: 330, fadeOutMs: 120 }), m('nunchaku', 'nunchaku_chain_01', 130, { atMs: 20, pitch: [-1, 1], gainDb: -8, durationMs: 250, fadeOutMs: 110 })]],
    // Stick on stick, with the chain pulled tight.
    [[m('stick', 'wooden_sticks_hit_01', 5, { pitch: [-3, -1], gainDb: 0, durationMs: 140, fadeOutMs: 70 }), m('stick', 'wooden_sticks_hit_03', 5, { pitch: [-2, 0], gainDb: 0, durationMs: 140, fadeOutMs: 70 })],
      [m('nunchaku', 'nunchaku_strike_07', 5, { pitch: [-2, 0], gainDb: -4, holdMs: 40, decayMs: 20, durationMs: 160, fadeOutMs: 70 })],
      [m('nunchaku', 'nunchaku_chain_07', 50, { atMs: 6, pitch: [-2, 0], gainDb: -7, durationMs: 240, fadeOutMs: 90 })]],
    // A whirl of the free stick, then the strike.
    [[m('nunchaku', 'nunchaku_strike_06', 4, { atMs: 130, pitch: [-2, 0], gainDb: 0, durationMs: 260, fadeOutMs: 100 }), m('nunchaku', 'nunchaku_strike_05', 5, { atMs: 130, pitch: [-2, 0], gainDb: 0, durationMs: 260, fadeOutMs: 100 })],
      [m('whoosh', 'fast_whoosh_01', 10, { atMs: 60, pitch: [-1, 1], gainDb: -5, highpassHz: 450, durationMs: 130, fadeInMs: 10, fadeOutMs: 50 })],
      [m('nunchaku', 'nunchaku_chain_03', 270, { atMs: 25, pitch: [-1, 1], gainDb: -9, durationMs: 330, fadeInMs: 15, fadeOutMs: 120 })]],
  ] },
  'shield-bash': { designs: [
    // A steel-faced shield is rammed into a body.
    [[lib('ruin-scrap/sheet_metal_dropped_01', 6, { pitch: [-4, -2], gainDb: 0, holdMs: 50, decayMs: 70, durationMs: 420, fadeOutMs: 150 })],
      [m('body', 'chest_punch_02', 8, { pitch: [-3, -1], gainDb: -3, durationMs: 260, fadeOutMs: 110 }), m('body', 'chest_punch_06', 5, { pitch: [-3, -1], gainDb: -3, durationMs: 260, fadeOutMs: 110 })],
      [m('shield', 'sword_hits_shield_hard_06', 4, { pitch: [-9, -7], gainDb: -5, holdMs: 10, decayMs: 50, durationMs: 200, fadeOutMs: 90 })]],
    // The shield's rim catches armour, and the plates jump.
    [[m('shield', 'sword_hits_shield_hard_02', 5, { pitch: [-10, -8], gainDb: 0, holdMs: 20, decayMs: 80, durationMs: 420, fadeOutMs: 160 }), m('shield', 'sword_hits_shield_hard_04', 5, { pitch: [-10, -8], gainDb: 0, holdMs: 20, decayMs: 80, durationMs: 420, fadeOutMs: 160 })],
      [m('body', 'chest_punch_05', 7, { pitch: [-2, 0], gainDb: -3, durationMs: 240, fadeOutMs: 100 })],
      [m('armor', 'armor_move_01', 141, { pitch: [-3, -1], gainDb: -9, durationMs: 300, fadeOutMs: 140 })]],
    // A wooden shield with an iron boss, straight on.
    [[m('timber', 'log_impact_01', 14, { pitch: [-2, 0], gainDb: -3, durationMs: 320, fadeOutMs: 140 }), m('timber', 'log_impact_03', 11, { pitch: [-1, 1], gainDb: -3, durationMs: 320, fadeOutMs: 140 })],
      [lib('sword-and-shield/sword_hits_armour_01', 4, { pitch: [-5, -3], gainDb: 0, holdMs: 14, decayMs: 55, durationMs: 280, fadeOutMs: 120 })],
      [m('body', 'chest_punch_02', 8), m('body', 'chest_punch_05', 7), m('body', 'chest_punch_06', 5)].map(take => ({ ...take, pitch: [-2, 0], gainDb: -2, durationMs: 220, fadeOutMs: 90 }))],
  ] },
  'shield-drop': { designs: [
    // A round steel shield lands on its rim, falls flat and spins to a stop.
    [[lib('ruin-steel-disk/steel_disk_drop_02', 8, { pitch: [-5, -3], gainDb: 0, durationMs: 900, fadeOutMs: 300 }), lib('ruin-steel-disk/steel_disk_drop_08', 8, { pitch: [-5, -3], gainDb: 0, durationMs: 900, fadeOutMs: 300 })],
      [lib('ruin-scrap/sheet_metal_dropped_03', 50, { pitch: [-5, -3], gainDb: -4, durationMs: 1500, fadeOutMs: 500 })]],
    // A small round shield falls on its edge and tips over: two contacts.
    [[lib('ruin-trashcan/trash_can_lid_01', 9, { pitch: [-3, -1], gainDb: 0, durationMs: 1400, fadeOutMs: 450 })],
      [m('steel', 'iron_pipe_hit_01', 5, { pitch: [-6, -4], gainDb: -3, durationMs: 300, fadeOutMs: 140 }), m('steel', 'iron_pipe_hit_06', 7, { pitch: [-7, -5], gainDb: -3, durationMs: 300, fadeOutMs: 140 })]],
    // A heavy shield is thrown down and stays down.
    [[lib('ruin-scrap/street_sign_dropped_01', 8, { pitch: [-6, -4], gainDb: 0, holdMs: 200, decayMs: 260, durationMs: 1100, fadeOutMs: 400 })],
      [m('timber', 'log_impact_03', 13, { pitch: [-2, 0], gainDb: -5, durationMs: 300, fadeOutMs: 140 })],
      [m('armor', 'sword_hits_armor_02', 0, { atMs: 2, pitch: [-5, -3], gainDb: -3, holdMs: 40, decayMs: 80, durationMs: 400, fadeOutMs: 160 })]],
  ] },
  'armor-hit': { designs: [
    // A blade is turned by a breastplate. The plates rattle on the body.
    [[m('armor', 'sword_hits_armor_01', 0, { atMs: 2, pitch: [-3, -1], gainDb: 0, holdMs: 10, decayMs: 26, fadeOutMs: 100 })],
      steelBody,
      [m('armor', 'armor_move_02', 191, { pitch: [-2, 0], gainDb: -10, durationMs: 300, fadeOutMs: 140 }), m('armor', 'armor_move_01', 141, { pitch: [-2, 0], gainDb: -10, durationMs: 300, fadeOutMs: 140 })]],
    // Steel on a helmet: a high clang that rings on.
    [[m('steel', 'iron_pipe_hit_04', 5, { pitch: [-2, 0], gainDb: 0, durationMs: 420, fadeOutMs: 180 }), m('steel', 'iron_pipe_hit_03', 5, { pitch: [-3, -1], gainDb: 0, durationMs: 420, fadeOutMs: 180 })],
      steelBody,
      [m('armor', 'helmet_drop_02', 8, { pitch: [-2, 0], gainDb: -4, durationMs: 150, fadeOutMs: 80 })]],
    // A dull, deep hit on plate, with the body behind it.
    [[m('armor', 'sword_hits_armor_02', 0, { atMs: 2, pitch: [-4, -2], gainDb: 0, holdMs: 50, decayMs: 70, fadeOutMs: 120 }), m('shield', 'sword_hits_shield_hard_01', 3, { pitch: [-6, -4], gainDb: 0, holdMs: 30, decayMs: 80, durationMs: 420, fadeOutMs: 160 })],
      bodyWeight,
      [m('armor', 'armor_move_03', 189, { pitch: [-3, -1], gainDb: -9, durationMs: 300, fadeOutMs: 140 })]],
  ] },
  'axe-hit-armor': { designs: [
    // An axe crushes plate: a hard bite, the steel caves, the plates shake.
    [[m('shield', 'sword_hits_shield_hard_05', 4, { pitch: [-7, -5], gainDb: 0, holdMs: 40, decayMs: 90, durationMs: 480, fadeOutMs: 180 }), m('shield', 'sword_hits_shield_hard_07', 5, { pitch: [-7, -5], gainDb: 0, holdMs: 40, decayMs: 90, durationMs: 480, fadeOutMs: 180 })],
      [lib('ruin-metal-bend/steel_plate_pop_02', 7, { pitch: [-3, -1], gainDb: -3, durationMs: 260, fadeOutMs: 110 })],
      [m('body', 'chest_punch_05', 7, { pitch: [-2, 0], gainDb: -6, durationMs: 240, fadeOutMs: 100 })],
      [m('armor', 'armor_move_01', 141, { pitch: [-4, -2], gainDb: -10, durationMs: 330, fadeOutMs: 150 })]],
    // The axe head rings off a shoulder plate.
    [[m('mace', 'warhammer_head_strike_01', 0, { atMs: 3, pitch: [-6, -4], gainDb: 0, fadeOutMs: 50 }), m('mace', 'warhammer_head_strike_04', 0, { atMs: 2, pitch: [-6, -4], gainDb: 0, fadeOutMs: 50 })],
      [m('steel', 'iron_pipe_hit_02', 8, { pitch: [-5, -3], gainDb: 0, durationMs: 450, fadeOutMs: 200 })],
      steelBody],
    // A heavy chop that splits the plate and stops in the body.
    [[m('armor', 'sword_hits_armor_01', 0, { atMs: 2, pitch: [-7, -5], gainDb: 0, fadeOutMs: 120 })],
      [m('steel', 'axe_hits_rusty_steel_01', 9, { pitch: [-4, -2], gainDb: -2, durationMs: 420, fadeOutMs: 180 })],
      [m('body', 'chest_punch_02', 8, { pitch: [-4, -2], gainDb: -3, durationMs: 260, fadeOutMs: 110 })]],
  ] },
  'armor-move': { designs: [
    // One shift of plate armour: plates slide, clack and settle.
    [[m('armor', 'armor_move_01', 60, { pitch: [-3, -1], gainDb: 0, durationMs: 520, fadeOutMs: 160 })],
      [lib('jacket-movement/leather_jacket_move_02', 5, { pitch: [-2, 0], gainDb: -9, durationMs: 450, fadeOutMs: 160 })]],
    // A knight turns: heavier plates and a strap.
    [[m('armor', 'knight_steps_04', 40, { pitch: [-2, 0], gainDb: 0, highpassHz: 250, durationMs: 420, fadeOutMs: 140 })],
      [lib('chainmail/chainmail_handle_02', 5, { pitch: [-3, -1], gainDb: -6, durationMs: 420, fadeOutMs: 140 })]],
    // An arm is raised, mail runs over the plate.
    [[m('armor', 'armor_move_03', 85, { pitch: [-5, -3], gainDb: 0, durationMs: 500, fadeOutMs: 180 })],
      [lib('chainmail/chainmail_handle_08', 5, { pitch: [-2, 0], gainDb: -5, durationMs: 400, fadeOutMs: 140 })]],
  ] },
  'armor-fall': { designs: [
    // A knight goes down on hard ground: the body lands, the plates crash after it.
    [[m('body', 'body_falls_on_tile_07', 8, { pitch: [-3, -1], gainDb: 0, durationMs: 640, fadeOutMs: 200 })],
      [m('armor', 'armor_move_02', 174, { pitch: [-4, -2], gainDb: -2, durationMs: 520, fadeOutMs: 180 })],
      [lib('ruin-scrap/sheet_metal_dropped_01', 6, { pitch: [-3, -1], gainDb: -5, holdMs: 60, decayMs: 120, durationMs: 600, fadeOutMs: 250 })]],
    // Knees first, then the breastplate slams down.
    [[m('armor', 'sword_hits_armor_02', 0, { atMs: 172, pitch: [-7, -5], gainDb: 0, durationMs: 420, fadeOutMs: 160 })],
      [lib('steps2-armour/knight_step_hard_06', 9, { pitch: [-3, -1], gainDb: -3, durationMs: 200, fadeOutMs: 80 }), lib('steps2-armour/knight_step_hard_03', 9, { pitch: [-3, -1], gainDb: -3, durationMs: 200, fadeOutMs: 80 })],
      [m('body', 'body_falls_on_tile_08', 6, { atMs: 170, pitch: [-2, 0], gainDb: -2, durationMs: 460, fadeOutMs: 180 })],
      [m('armor', 'armor_move_01', 141, { atMs: 176, pitch: [-4, -2], gainDb: -6, durationMs: 460, fadeOutMs: 180 })]],
    // Flat on the back, all the plates at once, then one last clink.
    [[lib('ruin-scrap/scrap_metal_dropped_06', 3, { pitch: [-3, -1], gainDb: 0, holdMs: 90, decayMs: 120, durationMs: 800, fadeOutMs: 250 })],
      [m('body', 'body_falls_on_tile_05', 28, { pitch: [-3, -1], gainDb: 0, durationMs: 560, fadeOutMs: 200 })],
      [m('armor', 'knight_steps_08', 70, { pitch: [-3, -1], gainDb: -4, durationMs: 420, fadeOutMs: 160 })]],
  ] },
  'armor-equip': { designs: [
    // A breastplate is settled on the shoulders and buckled.
    [[m('armor', 'armor_move_01', 139, { pitch: [-3, -1], gainDb: 0, durationMs: 460, fadeOutMs: 140 })],
      [lib('jacket-movement/leather_jacket_move_02', 130, { atMs: [200, 250], pitch: [-2, 0], gainDb: -8, durationMs: 340, fadeInMs: 15, fadeOutMs: 160 })],
      [lib('climbing-harness/buckles_02', 5, { atMs: [430, 500], pitch: [-3, -1], gainDb: -4, durationMs: 480, fadeOutMs: 140 }), lib('climbing-harness/buckles_06', 5, { atMs: [430, 500], pitch: [-3, -1], gainDb: -4, durationMs: 480, fadeOutMs: 140 })]],
    // A helmet is lowered on, and its strap is drawn through the buckle.
    [[m('armor', 'helmet_drop_02', 8, { pitch: [-4, -2], gainDb: 0, durationMs: 260, fadeOutMs: 120 })],
      [m('armor', 'knight_steps_03', 105, { atMs: 70, pitch: [-3, -1], gainDb: -3, durationMs: 300, fadeOutMs: 140 })],
      [lib('jacket-movement/leather_jacket_move_04', 60, { atMs: [240, 280], pitch: [-2, 0], gainDb: -7, durationMs: 380, fadeInMs: 25, fadeOutMs: 160 })],
      [lib('climbing-harness/buckles_08', 60, { atMs: [560, 620], pitch: [-3, -1], gainDb: -5, durationMs: 220, fadeOutMs: 90 })]],
    // A mail shirt slides on, and the shoulder plates drop over it.
    [[lib('chainmail/chainmail_handle_02', 7, { pitch: [-3, -1], gainDb: -2, durationMs: 420, fadeOutMs: 140 }), lib('chainmail/chainmail_handle_04', 5, { pitch: [-4, -2], gainDb: -2, durationMs: 420, fadeOutMs: 140 })],
      [m('armor', 'knight_steps_04', 125, { atMs: [330, 390], pitch: [-3, -1], gainDb: 0, durationMs: 330, fadeOutMs: 140 })],
      [lib('jacket-movement/leather_jacket_move_01', 55, { pitch: [-3, -1], gainDb: -9, durationMs: 380, fadeOutMs: 140 })],
      [lib('climbing-harness/buckles_07', 105, { atMs: [640, 700], pitch: [-3, -1], gainDb: -6, durationMs: 180, fadeOutMs: 90 })]],
  ] },
  'chain-rattle': { designs: [
    // A heavy chain is jerked once and the links knock together.
    [[m('chain', 'small_chain_move_04', 143, { pitch: [-6, -4], gainDb: 0, durationMs: 600, fadeOutMs: 180 })],
      [lib('doors-door-chain/heavy_chain_rattle_c_01', 76, { pitch: [-3, -1], gainDb: -3, durationMs: 760, fadeOutMs: 260 })]],
    // A handful of links is lifted and let go.
    [[m('chain', 'small_chain_move_02', 245, { pitch: [-5, -3], gainDb: 0, lowpassHz: 9000, durationMs: 420, fadeOutMs: 160 }), m('chain', 'small_chain_move_01', 185, { pitch: [-5, -3], gainDb: 0, lowpassHz: 9000, durationMs: 260, fadeOutMs: 100 })],
      [lib('clockwork-hoist/chain_pulley_pull_02', 183, { atMs: 60, pitch: [-2, 0], gainDb: -2, durationMs: 520, fadeOutMs: 260 })],
      [m('nunchaku', 'nunchaku_chain_05', 55, { atMs: 120, pitch: [-5, -3], gainDb: -5, durationMs: 420, fadeOutMs: 160 })]],
    // A shackle chain shaken: several quick, loose knocks.
    [[m('chain', 'small_chain_move_06', 52, { pitch: [-5, -3], gainDb: 0, durationMs: 380, fadeOutMs: 140 })],
      [m('nunchaku', 'nunchaku_chain_06', 50, { atMs: 70, pitch: [-6, -4], gainDb: -2, durationMs: 560, fadeOutMs: 180 })],
      [lib('doors-door-chain/heavy_chain_rattle_c_01', 254, { atMs: 160, pitch: [-1, 1], gainDb: -4, durationMs: 560, fadeOutMs: 220 })]],
  ] },
  'chain-swing': { designs: [
    // A chain whips past: the links hiss and clink with the air.
    [[m('chain', 'chain_swipe_01', 8, { pitch: [-4, -2], gainDb: 0, lowpassHz: 5000, durationMs: 520, fadeOutMs: 260 })],
      [m('whoosh', 'bamboo_staff_whoosh_02', 28, { pitch: [-3, -1], gainDb: -1, highpassHz: 220, fadeOutMs: 120 })]],
    // A heavy chain comes round slowly, rattling as it speeds up.
    [[lib('doors-door-chain/heavy_chain_rattle_c_01', 70, { pitch: [-2, 0], gainDb: 0, durationMs: 560, fadeInMs: 20, fadeOutMs: 260 })],
      [m('chain', 'iron_chain_move_03', 200, { pitch: [-5, -3], gainDb: -5, lowpassHz: 5000, durationMs: 500, fadeInMs: 30, fadeOutMs: 240 })],
      [m('whoosh', 'heavy_whoosh_03', 95, { atMs: 20, pitch: [-1, 1], gainDb: 0, highpassHz: 220, durationMs: 440, fadeInMs: 25, fadeOutMs: 200 })]],
    // A short chain is flicked and goes taut.
    [[m('chain', 'small_chain_move_03', 95, { pitch: [-5, -3], gainDb: 0, durationMs: 480, fadeInMs: 10, fadeOutMs: 200 })],
      [m('whoosh', 'weapon_whoosh_05', 150, { pitch: [-2, 0], gainDb: -2, highpassHz: 250, durationMs: 260, fadeInMs: 12, fadeOutMs: 140 })]],
  ] },
  'whip-crack': { designs: [
    // The lash comes round and cracks. The crack carries across a yard.
    [[m('whip', 'belt_snap_01', 4, { atMs: 60, pitch: [-1, 1], gainDb: 0, holdMs: 40, decayMs: 60, durationMs: 340, fadeOutMs: 160 }), m('whip', 'belt_snap_02', 3, { atMs: 60, pitch: [-1, 1], gainDb: 0, holdMs: 40, decayMs: 60, durationMs: 340, fadeOutMs: 160 })],
      [m('whip', 'whip_crack_02', 3, { atMs: 60, pitch: [0, 2], gainDb: -2, highpassHz: 160, durationMs: 520, fadeOutMs: 250 })],
      [m('whip', 'whip_lash_02', 210, { pitch: [1, 3], gainDb: -10, highpassHz: 400, durationMs: 150, fadeInMs: 20, fadeOutMs: 90 })]],
    // A short leather whip lands with a hard snap.
    [[m('whip', 'leather_lash_04', 14, { pitch: [1, 3], gainDb: 0, durationMs: 460, fadeOutMs: 220 }), m('whip', 'leather_lash_03', 16, { pitch: [1, 3], gainDb: 0, durationMs: 460, fadeOutMs: 220 })],
      [m('whip', 'belt_snap_03', 2, { pitch: [0, 2], gainDb: -2, holdMs: 40, decayMs: 50, durationMs: 320, fadeOutMs: 140 })],
      [m('whip', 'whip_crack_04', 3, { pitch: [2, 4], gainDb: -5, highpassHz: 250, holdMs: 30, decayMs: 70, durationMs: 360, fadeOutMs: 180 })]],
    // A dry crack: the whip whistles in, then breaks the air.
    [[m('whip', 'whip_crack_06', 2, { atMs: 95, pitch: [2, 4], gainDb: 0, highpassHz: 200, holdMs: 30, decayMs: 70, durationMs: 420, fadeOutMs: 200 })],
      [m('whip', 'belt_snap_05', 2, { atMs: 95, pitch: [2, 4], gainDb: 0, holdMs: 25, decayMs: 45, durationMs: 260, fadeOutMs: 120 })],
      [m('whoosh', 'cable_whoosh_01', 110, { pitch: [1, 3], gainDb: -12, highpassHz: 500, durationMs: 130, fadeInMs: 20, fadeOutMs: 50 })]],
  ] },
  'staff-hit': { designs: [
    // A staff cracks against wood.
    [[m('stick', 'stick_hits_tree_01', 5, { pitch: [-2, 0], gainDb: 0, durationMs: 300, fadeOutMs: 140 }), m('stick', 'stick_hits_tree_02', 6, { pitch: [-2, 0], gainDb: 0, durationMs: 300, fadeOutMs: 140 })],
      [m('stick', 'wooden_sticks_hit_02', 5, { pitch: [-9, -7], gainDb: -5, durationMs: 220, fadeOutMs: 100 }), m('stick', 'wooden_sticks_hit_03', 5, { pitch: [-9, -7], gainDb: -5, durationMs: 220, fadeOutMs: 100 })]],
    // Two bamboo staffs meet: hollow and hard.
    [[m('stick', 'bamboo_pole_hit_01', 0, { atMs: 2, pitch: [-4, -2], gainDb: 0, fadeOutMs: 25 })],
      [m('stick', 'stick_hits_stick_01', 4, { pitch: [-5, -3], gainDb: -2, holdMs: 40, decayMs: 25, durationMs: 220, fadeOutMs: 90 })],
      [m('stick', 'stick_hits_tree_03', 4, { pitch: [-1, 1], gainDb: -5, highpassHz: 150, durationMs: 200, fadeOutMs: 90 })]],
    // A staff strikes a clothed body: wood on top, the blow under it.
    [[m('stick', 'staff_into_hand_03', 5, { pitch: [-2, 0], gainDb: 0, fadeOutMs: 60 })],
      [m('body', 'chest_punch_06', 5, { pitch: [-2, 0], gainDb: -3, durationMs: 220, fadeOutMs: 100 }), m('body', 'chest_punch_02', 8, { pitch: [-1, 1], gainDb: -3, durationMs: 220, fadeOutMs: 100 })],
      [m('stick', 'wooden_sticks_hit_05', 5, { pitch: [-7, -5], gainDb: -7, holdMs: 25, decayMs: 20, durationMs: 150, fadeOutMs: 60 })]],
  ] },
  'whoosh-heavy': { designs: [
    // A big weapon comes round: the air piles up, then tears past.
    [[m('whoosh', 'heavy_whoosh_03', 95, { pitch: [-2, 0], gainDb: 0, highpassHz: 210, durationMs: 440, fadeInMs: 25, fadeOutMs: 200 })],
      [m('whip', 'whip_lash_01', 175, { atMs: 5, pitch: [-7, -5], gainDb: -4, highpassHz: 250, durationMs: 300, fadeInMs: 25, fadeOutMs: 150 }), m('whip', 'whip_lash_05', 175, { atMs: 5, pitch: [-7, -5], gainDb: -4, highpassHz: 250, durationMs: 300, fadeInMs: 25, fadeOutMs: 150 })]],
    // A heavy pole swung hard, close by.
    [[m('whoosh', 'bamboo_staff_whoosh_02', 30, { pitch: [-5, -3], gainDb: 0, highpassHz: 200, durationMs: 330, fadeInMs: 12, fadeOutMs: 150 })],
      [m('whoosh', 'cable_whoosh_01', 85, { pitch: [-6, -4], gainDb: -3, durationMs: 360, fadeInMs: 20, fadeOutMs: 180 })]],
    // A short, hard swing of a hammer.
    [[m('whoosh', 'heavy_whoosh_05', 25, { pitch: [-2, 0], gainDb: 0, highpassHz: 220, durationMs: 400, fadeInMs: 15, fadeOutMs: 180 })],
      [m('whoosh', 'fast_whoosh_07', 16, { atMs: 6, pitch: [-7, -5], gainDb: -2, highpassHz: 300, durationMs: 340, fadeInMs: 20, fadeOutMs: 170 }), m('whoosh', 'fast_whoosh_08', 12, { atMs: 4, pitch: [-7, -5], gainDb: -2, highpassHz: 300, durationMs: 340, fadeInMs: 20, fadeOutMs: 170 })]],
    // A two-handed swing right past the ear.
    [[m('whoosh', 'heavy_whoosh_01', 50, { pitch: [-3, -1], gainDb: 0, highpassHz: 220, durationMs: 440, fadeInMs: 20, fadeOutMs: 200 })],
      [m('whoosh', 'swing_02', 5, { atMs: 45, pitch: [-5, -3], gainDb: -2, highpassHz: 250, durationMs: 330, fadeInMs: 20, fadeOutMs: 180 })]],
  ] },
  'whoosh-fast': { designs: [
    // A light blade flicks past.
    [[m('whoosh', 'fast_whoosh_02', 8, { pitch: [0, 2], gainDb: 0, highpassHz: 450, durationMs: 200, fadeInMs: 8, fadeOutMs: 110 }), m('whoosh', 'fast_whoosh_04', 5, { pitch: [0, 2], gainDb: 0, highpassHz: 450, durationMs: 200, fadeInMs: 8, fadeOutMs: 110 })],
      [m('whoosh', 'cable_whoosh_01', 125, { pitch: [2, 4], gainDb: -3, highpassHz: 500, durationMs: 160, fadeInMs: 12, fadeOutMs: 100 })]],
    // A thin, quick cut through the air.
    [[m('whoosh', 'swing_01', 12, { pitch: [0, 2], gainDb: 0, highpassHz: 450, durationMs: 210, fadeInMs: 8, fadeOutMs: 110 })],
      [m('whoosh', 'fast_whoosh_08', 14, { pitch: [1, 3], gainDb: -2, highpassHz: 450, durationMs: 220, fadeInMs: 10, fadeOutMs: 120 }), m('whoosh', 'fast_whoosh_09', 5, { atMs: 8, pitch: [0, 2], gainDb: -2, highpassHz: 450, durationMs: 220, fadeInMs: 10, fadeOutMs: 120 })]],
    // A rope-thin whip of air, bright and gone.
    [[m('whip', 'whip_lash_03', 215, { pitch: [1, 3], gainDb: 0, highpassHz: 500, durationMs: 200, fadeInMs: 15, fadeOutMs: 110 }), m('whip', 'whip_lash_04', 168, { pitch: [0, 2], gainDb: 0, highpassHz: 500, durationMs: 200, fadeInMs: 15, fadeOutMs: 110 })],
      [m('whoosh', 'fast_whoosh_06', 5, { atMs: 12, pitch: [0, 2], gainDb: -3, highpassHz: 450, durationMs: 200, fadeInMs: 8, fadeOutMs: 110 })]],
  ] },
  'sword-sheath': { designs: [
    // The blade runs down into the scabbard and the hilt knocks home.
    [[m('sheath', 'sword_into_sheath_03', 45, { pitch: [-1, 1], gainDb: 0, durationMs: 760, fadeInMs: 6, fadeOutMs: 160 })],
      [m('sheath', 'sword_slides_in_case_02', 200, { pitch: [-1, 1], gainDb: -10, durationMs: 480, fadeInMs: 30, fadeOutMs: 80 })]],
    // Steel into leather: a soft slide, a creak and a firm stop.
    [[m('sheath', 'blade_into_leather_sheath_01', 100, { gainDb: -6, highpassHz: 260, durationMs: 526, fadeInMs: 20, fadeOutMs: 8 })],
      [m('sheath', 'blade_into_leather_sheath_01', 622, { atMs: 522, gainDb: -2, highpassHz: 120, durationMs: 200, fadeInMs: 4, fadeOutMs: 110 })],
      [m('sheath', 'sword_into_sheath_01', 60, { atMs: 60, pitch: [-2, 0], gainDb: -2, durationMs: 460, fadeInMs: 20, fadeOutMs: 120 })]],
    // A quick sheathe in one stroke.
    [[m('sheath', 'sword_into_sheath_02', 40, { pitch: [1, 3], gainDb: 0, durationMs: 520, fadeInMs: 6, fadeOutMs: 160 })],
      [m('sheath', 'sword_seats_in_case_01', 6, { atMs: 318, pitch: [-2, 0], gainDb: -2, durationMs: 220, fadeOutMs: 100 })]],
  ] },
  'knife-throw': { designs: [
    // A knife leaves the hand and cuts the air.
    [[m('whoosh', 'fast_whoosh_09', 5, { pitch: [1, 3], gainDb: 0, highpassHz: 350, durationMs: 230, fadeInMs: 8, fadeOutMs: 130 })],
      [m('whoosh', 'cable_whoosh_01', 110, { atMs: 6, pitch: [4, 6], gainDb: -4, highpassHz: 700, durationMs: 200, fadeInMs: 12, fadeOutMs: 130 })]],
    // The knife turns over in the air: three quick, fading beats.
    [[m('whoosh', 'fast_whoosh_03', 12, { pitch: [4, 6], gainDb: 0, highpassHz: 350, durationMs: 120, fadeInMs: 6, fadeOutMs: 60 })],
      [m('whoosh', 'fast_whoosh_05', 14, { atMs: 95, pitch: [5, 7], gainDb: -5, highpassHz: 400, durationMs: 110, fadeInMs: 8, fadeOutMs: 60 })],
      [m('whoosh', 'fast_whoosh_04', 12, { atMs: 185, pitch: [6, 8], gainDb: -10, highpassHz: 450, durationMs: 110, fadeInMs: 8, fadeOutMs: 70 })]],
    // A sharp flick, very short.
    [[m('whoosh', 'knife_swing_01', 34, { pitch: [3, 5], gainDb: 0, highpassHz: 300, durationMs: 170, fadeInMs: 3, fadeOutMs: 100 })],
      [m('whoosh', 'swing_01', 14, { pitch: [2, 4], gainDb: -2, highpassHz: 500, durationMs: 170, fadeInMs: 6, fadeOutMs: 100 })]],
  ] },
  'knife-stick-wood': { designs: [
    // A thrown knife thunks into a board and quivers.
    [[lib('wood-strikes/knife_throw_wood_01', 90, { pitch: [0, 2], gainDb: 0, durationMs: 220, fadeOutMs: 100 })],
      [m('timber', 'axe_thrown_into_tree_05', 5, { pitch: [2, 4], gainDb: -1, durationMs: 200, fadeOutMs: 90 }), m('timber', 'axe_thrown_into_tree_13', 4, { pitch: [2, 4], gainDb: -1, durationMs: 200, fadeOutMs: 90 })],
      [lib('metal/knife_metal_ring_02', 5, { pitch: [0, 3], gainDb: -14, highpassHz: 2500, durationMs: 300, fadeOutMs: 180 })]],
    // A hard, short hit: the point bites into dry wood.
    [[m('sword', 'blade_chop_on_board_04', 3, { pitch: [-2, 0], gainDb: 0, fadeOutMs: 40 }), m('sword', 'blade_chop_on_board_02', 4, { pitch: [-2, 0], gainDb: 0, fadeOutMs: 40 })],
      [m('timber', 'axe_thrown_into_tree_03', 6, { pitch: [0, 2], gainDb: -1, durationMs: 200, fadeOutMs: 90 })],
      [lib('axe-chop/axe_chop_split_log_05', 11, { pitch: [1, 3], gainDb: -5, holdMs: 20, decayMs: 14, durationMs: 160, fadeOutMs: 60 })]],
    // The blade goes deep into a thick plank.
    [[lib('wood-strikes/knife_throw_wood_02', 82, { pitch: [1, 3], gainDb: 0, durationMs: 200, fadeOutMs: 90 })],
      [m('sword', 'blade_chop_on_board_01', 4, { pitch: [-1, 1], gainDb: -3, fadeOutMs: 40 }), m('sword', 'blade_chop_on_board_06', 3, { pitch: [-1, 1], gainDb: -3, fadeOutMs: 40 })],
      [m('timber', 'axe_thrown_into_tree_07', 4, { pitch: [1, 3], gainDb: -2, durationMs: 200, fadeOutMs: 90 })]],
  ] },
  'whoosh-stick': { designs: [
    // A wooden staff is swung hard past the listener.
    [[m('whoosh', 'bamboo_staff_whoosh_01', 28, { pitch: [-2, 0], gainDb: 0, highpassHz: 350, fadeInMs: 6, fadeOutMs: 110 }), m('whoosh', 'bamboo_staff_whoosh_03', 34, { pitch: [-1, 1], gainDb: 0, highpassHz: 350, fadeInMs: 6, fadeOutMs: 110 })],
      [m('whoosh', 'fast_whoosh_07', 22, { atMs: 4, pitch: [-2, 0], gainDb: -4, highpassHz: 400, durationMs: 260, fadeInMs: 10, fadeOutMs: 140 })]],
    // A short stick flicked with the wrist.
    [[m('whoosh', 'wooden_stick_swing_02', 32, { pitch: [1, 3], gainDb: 0, highpassHz: 400, durationMs: 200, fadeInMs: 4, fadeOutMs: 110 })],
      [m('whoosh', 'swing_02', 18, { pitch: [1, 3], gainDb: -1, highpassHz: 400, durationMs: 200, fadeInMs: 8, fadeOutMs: 110 })]],
    // A long pole sweeps round, wide and slow.
    [[m('whoosh', 'staff_whoosh_low_01', 28, { pitch: [-3, -1], gainDb: 0, highpassHz: 260, fadeInMs: 10, fadeOutMs: 140 })],
      [m('whoosh', 'net_pole_swish_01', 12, { atMs: 4, pitch: [-7, -5], gainDb: -5, highpassHz: 400, fadeInMs: 15, fadeOutMs: 140 })]],
  ] },
  'net-throw': { designs: [
    // The net leaves the hands, opens in the air and rustles away.
    [[m('net', 'rope_swing_02', 24, { pitch: [-2, 0], gainDb: 0, highpassHz: 140, durationMs: 420, fadeInMs: 6, fadeOutMs: 180 })],
      [m('whoosh', 'net_pole_swish_01', 15, { atMs: 70, pitch: [-4, -2], gainDb: -5, fadeInMs: 10, fadeOutMs: 120 })],
      [m('net', 'tarp_pull_01', 400, { atMs: 60, pitch: [-1, 1], gainDb: -9, highpassHz: 300, durationMs: 620, fadeInMs: 80, fadeOutMs: 360 })]],
    // One whirl overhead, then the throw.
    [[m('net', 'rope_swing_01', 30, { atMs: 150, pitch: [-2, 0], gainDb: 0, highpassHz: 140, durationMs: 400, fadeInMs: 6, fadeOutMs: 200 })],
      [m('net', 'rope_swing_04', 50, { pitch: [-3, -1], gainDb: -6, highpassHz: 140, durationMs: 180, fadeInMs: 10, fadeOutMs: 90 })],
      [m('whoosh', 'net_pole_whoosh_01', 5, { atMs: 190, pitch: [-4, -2], gainDb: -6, fadeInMs: 10, fadeOutMs: 120 })]],
    // A weighted net flies out and drops over its target.
    [[m('net', 'rope_swing_06', 38, { pitch: [-3, -1], gainDb: 0, highpassHz: 140, fadeInMs: 6, fadeOutMs: 90 })],
      [m('net', 'tarp_pull_01', 90, { atMs: 40, pitch: [1, 3], gainDb: -10, highpassHz: 400, durationMs: 360, fadeInMs: 50, fadeOutMs: 160 })],
      [lib('steps2-rope/rope_grab_01', 8, { atMs: [380, 420], pitch: [-3, -1], gainDb: -3, durationMs: 220, fadeOutMs: 100 })],
      [m('body', 'wet_towel_thump_01', 18, { atMs: [380, 420], pitch: [0, 2], gainDb: -6, holdMs: 20, decayMs: 60, durationMs: 300, fadeOutMs: 140 })]],
  ] },
  'spear-thrust': { designs: [
    // The shaft shoots through the front hand and stops hard.
    [[m('whoosh', 'bamboo_staff_whoosh_01', 40, { pitch: [2, 4], gainDb: 0, highpassHz: 400, durationMs: 190, fadeInMs: 8, fadeOutMs: 100 })],
      [m('stick', 'bamboo_pole_slide_02', 90, { pitch: [-4, -2], gainDb: -8, lowpassHz: 6500, durationMs: 170, fadeInMs: 25, fadeOutMs: 50 })],
      [m('stick', 'staff_into_hand_03', 5, { atMs: 150, pitch: [-3, -1], gainDb: -4, fadeOutMs: 60 }), m('stick', 'staff_into_hand_04', 6, { atMs: 150, pitch: [-3, -1], gainDb: -4, fadeOutMs: 60 })]],
    // A lunge: sleeve and shoulder move, the point cuts the air.
    [[m('whoosh', 'swing_01', 14, { atMs: 6, pitch: [-3, -1], gainDb: 0, highpassHz: 400, durationMs: 220, fadeInMs: 8, fadeOutMs: 120 })],
      [lib('jacket-movement/leather_jacket_move_03', 185, { pitch: [0, 2], gainDb: -3, highpassHz: 200, durationMs: 220, fadeInMs: 15, fadeOutMs: 120 })],
      [m('whoosh', 'fast_whoosh_06', 8, { atMs: 12, pitch: [-4, -2], gainDb: -1, highpassHz: 350, durationMs: 230, fadeInMs: 8, fadeOutMs: 120 })]],
    // A long, heavy spear is driven forward and checked at full reach.
    [[m('whoosh', 'staff_whoosh_low_02', 25, { pitch: [-2, 0], gainDb: 0, highpassHz: 240, durationMs: 280, fadeInMs: 10, fadeOutMs: 130 })],
      [m('whoosh', 'fast_whoosh_07', 18, { pitch: [-5, -3], gainDb: -2, highpassHz: 350, durationMs: 330, fadeInMs: 12, fadeOutMs: 170 })],
      [m('stick', 'bamboo_pole_slide_01', 340, { atMs: 30, pitch: [-5, -3], gainDb: -11, lowpassHz: 6500, durationMs: 190, fadeInMs: 40, fadeOutMs: 60 })],
      [m('stick', 'staff_into_hand_01', 9, { atMs: 210, pitch: [-4, -2], gainDb: -5, fadeOutMs: 60 }), m('stick', 'staff_into_hand_05', 5, { atMs: 210, pitch: [-4, -2], gainDb: -5, fadeOutMs: 60 })]],
  ] },
  'machete-chop': { designs: [
    // A machete bites through a branch, and the blade rings short.
    [[m('sword', 'machete_chops_branch_02', 5, { pitch: [-2, 0], gainDb: 0, durationMs: 460, fadeOutMs: 200 }), m('sword', 'machete_chops_branch_03', 5, { pitch: [-2, 0], gainDb: 0, durationMs: 380, fadeOutMs: 160 })],
      [m('timber', 'axe_thrown_into_tree_06', 5, { pitch: [-1, 1], gainDb: -3, durationMs: 220, fadeOutMs: 100 })]],
    // A clean cut through green wood.
    [[m('sword', 'machete_chops_branch_06', 4, { pitch: [-2, 0], gainDb: 0, durationMs: 340, fadeOutMs: 140 })],
      [lib('axe-chop/axe_chop_split_log_09', 11, { pitch: [0, 2], gainDb: -2, durationMs: 260, fadeOutMs: 110 }), lib('axe-chop/axe_chop_split_log_12', 11, { pitch: [0, 2], gainDb: -3, durationMs: 260, fadeOutMs: 110 })]],
    // A heavy chop that cracks the branch off.
    [[m('sword', 'machete_chops_branch_01', 5, { pitch: [-4, -2], gainDb: 0, durationMs: 400, fadeOutMs: 180 }), m('sword', 'machete_chops_branch_07', 4, { pitch: [-4, -2], gainDb: 0, durationMs: 220, fadeOutMs: 90 })],
      [lib('ruin-planks/plywood_snap_04', 8, { atMs: 1, pitch: [-2, 0], gainDb: -2, durationMs: 220, fadeOutMs: 100 })],
      [m('timber', 'log_impact_01', 13, { pitch: [0, 2], gainDb: -7, durationMs: 260, fadeOutMs: 110 })]],
  ] },
  'axe-stick-wood': { designs: [
    // A thrown axe bites into a tree and stays.
    [[m('timber', 'axe_thrown_into_tree_03', 5, { pitch: [-3, -1], gainDb: 0, durationMs: 300, fadeOutMs: 130 }), m('timber', 'axe_thrown_into_tree_14', 6, { pitch: [-3, -1], gainDb: 0, durationMs: 300, fadeOutMs: 130 })],
      [m('timber', 'log_impact_01', 13, { pitch: [-1, 1], gainDb: -4, durationMs: 300, fadeOutMs: 130 })]],
    // It lands in a hollow trunk with a loud knock.
    [[lib('axe-chop/axe_chop_tree_trunk_05', 11, { pitch: [-2, 0], gainDb: 0, highpassHz: 65, durationMs: 420, fadeOutMs: 180 }), lib('axe-chop/axe_chop_tree_trunk_04', 11, { pitch: [-2, 0], gainDb: 0, highpassHz: 65, durationMs: 420, fadeOutMs: 180 })],
      [m('timber', 'axe_thrown_into_tree_05', 5, { pitch: [-3, -1], gainDb: -2, durationMs: 260, fadeOutMs: 110 })]],
    // The head splits a plank, and the handle shakes.
    [[lib('ruin-planks/plywood_snap_01', 8, { pitch: [-4, -2], gainDb: 0, holdMs: 22, decayMs: 14, durationMs: 210, fadeOutMs: 100 })],
      [m('timber', 'axe_thrown_into_tree_07', 4, { pitch: [-3, -1], gainDb: 0, durationMs: 200, fadeOutMs: 100 }), m('timber', 'axe_thrown_into_tree_13', 5, { pitch: [-3, -1], gainDb: 0, durationMs: 200, fadeOutMs: 100 })],
      [m('mace', 'mace_haft_strike_01', 0, { atMs: 2, pitch: [-4, -2], gainDb: -12, fadeOutMs: 40 })]],
  ] },
  'staff-clash': { designs: [
    // Two wooden staffs crack together.
    [[m('stick', 'wooden_sticks_hit_01', 5, { pitch: [-5, -3], gainDb: 0, durationMs: 180, fadeOutMs: 100 }), m('stick', 'wooden_sticks_hit_03', 5, { pitch: [-5, -3], gainDb: 0, durationMs: 180, fadeOutMs: 100 })],
      [m('stick', 'stick_hits_tree_03', 4, { pitch: [-2, 0], gainDb: -5, durationMs: 240, fadeOutMs: 110 })]],
    // Bamboo on bamboo: hollow, hard and short.
    [[m('stick', 'bamboo_pole_hit_01', 0, { atMs: 2, pitch: [-7, -5], gainDb: 0, fadeOutMs: 30 })],
      [m('stick', 'wooden_sticks_hit_02', 5, { pitch: [-7, -5], gainDb: -3, durationMs: 260, fadeOutMs: 110 }), m('stick', 'stick_hits_tree_04', 4, { pitch: [-2, 0], gainDb: -3, highpassHz: 120, durationMs: 240, fadeOutMs: 110 })]],
    // Heavy quarterstaffs lock, and the shafts grate apart.
    [[m('stick', 'stick_hits_stick_01', 4, { pitch: [-7, -5], gainDb: 0, durationMs: 300, fadeOutMs: 130 })],
      [m('stick', 'stick_hits_tree_01', 5, { pitch: [-1, 1], gainDb: -3, durationMs: 260, fadeOutMs: 120 })],
      [m('stick', 'bamboo_pole_slide_02', 100, { atMs: 25, pitch: [-7, -5], gainDb: -17, lowpassHz: 7000, durationMs: 210, fadeInMs: 40, fadeOutMs: 140 })]],
  ] },
};
