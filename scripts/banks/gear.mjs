// Gear: what a player carries, wears, opens and uses. Built only from CC0 recordings of the named object.
const take = pack => (name, startMs, options) => ({ source: `cc0/${pack}/${name}.flac`, startMs, ...options });
const all = (pool, settings) => pool.map(layer => ({ ...settings, ...layer }));

const pack = take('gear-backpack');
const velcro = take('gear-velcro');
const rope = take('gear-rope');
const prop = take('foley-props');
const strap = take('climbing-harness');
const leather = take('gear-leather');
const oldLeather = take('creaking');
const scroll = take('gear-scroll');
const map = take('gear-map');
const light = take('gear-flashlight');
const lighter = take('gear-lighter');
const fishing = take('gear-fishing');
const pen = take('gear-pen');
const pencil = take('gear-pencil');
const book = take('gear-book');
const cardboard = take('gear-cardboard');
const sheet = take('gear-paper-slide');
const envelope = take('gear-envelope');
const tape = take('gear-tape');
const spray = take('gear-spray'), paint = take('spray-jet');
const umbrella = take('gear-umbrella');
const bandage = take('gear-bandage');
const candle = take('gear-candle');
const torch = take('gear-torch');
const flag = take('gear-flag');
const cape = take('gear-cape');
const pills = take('gear-pills');
const potion = take('gear-potion');
const bag = take('gear-plastic-bag');
const glove = take('gear-gloves');
const boot = take('gear-boots');
const lantern = take('gear-lantern');
const sail = take('water-sail');
const fire = take('campfire');

// Side-release buckles, each start sits just before the click.
const buckles = [pack('snap_buckle_01', 9), pack('snap_buckle_02', 9), pack('snap_buckle_03', 11), pack('snap_buckle_04', 14)];

export default {
  'backpack-open': { designs: [
    // The front buckle pops and the zip is pulled open in one stroke.
    [
      all(buckles, { durationMs: 200, fadeOutMs: 60, gainDb: 0 }),
      all([pack('heavy_zip_02', 40), pack('studio_zip_01', 40), pack('heavy_zip_01', 110)], { atMs: [70, 95], durationMs: 560, gainDb: -4, fadeInMs: 8, fadeOutMs: 90 }),
      all([prop('backpack_zipper_01', 28), prop('backpack_zipper_02', 10)], { atMs: [80, 110], durationMs: 420, gainDb: -8, fadeInMs: 6, fadeOutMs: 80 }),
    ],
    // One fast pull of a coarse zip, then the pullers rattle against the bag.
    [
      all([pack('deep_zip_pull_01', 3)], { durationMs: 400, gainDb: 0, pitch: [-1, 1.5], fadeOutMs: 60 }),
      all([pack('large_zip_02', 80), pack('large_zip_02', 292)], { atMs: [225, 270], durationMs: 420, gainDb: -7, fadeOutMs: 120 }),
      all([pack('heavy_zip_01', 560), pack('heavy_zip_04', 640)], { atMs: 0, durationMs: 240, gainDb: -8, fadeInMs: 3, fadeOutMs: 50 }),
    ],
    // The puller clicks loose and the zip runs all the way round the bag.
    [
      all([pack('daypack_zip_04', 9)], { durationMs: 900, gainDb: 0, pitch: [-0.8, 0.8], fadeOutMs: 120 }),
      all([pack('studio_zip_05', 30), pack('daypack_zip_02', 38), pack('heavy_zip_04', 30)], { atMs: [40, 70], durationMs: 760, gainDb: -2, fadeInMs: 10, fadeOutMs: 160 }),
    ],
    // A long zip speeds up, stops dead with a click and the flap drops open.
    [
      all([pack('large_zip_01', 790)], { durationMs: 604, gainDb: 0, fadeInMs: 4, fadeOutMs: 8 }),
      all([pack('large_zip_01', 1394)], { atMs: 603, durationMs: 140, gainDb: -2, fadeOutMs: 60 }),
      all([strap('webbing_pull_06', 160), strap('strap_handling_01', 88), strap('strap_handling_03', 28)], { atMs: [640, 670], durationMs: 300, gainDb: -7, fadeOutMs: 120 }),
    ],
  ] },
  'backpack-close': { designs: [
    // The zip is pulled shut, faster towards the end, and the front buckle clicks in.
    [
      all([pack('studio_zip_06', 1080)], { durationMs: 800, gainDb: -2, pitch: [-0.6, 0.6], fadeInMs: 4, fadeOutMs: 40 }),
      all([pack('daypack_zip_01', 204), pack('heavy_zip_01', 90)], { durationMs: 500, gainDb: -4, fadeInMs: 4, fadeOutMs: 80 }),
      all(buckles, { atMs: [752, 775], durationMs: 200, gainDb: 0, fadeOutMs: 60 }),
    ],
    // Two short strokes of a heavy zip, then the pullers fall against the fabric.
    [
      all([pack('heavy_zip_03', 62)], { durationMs: 1000, gainDb: 0, pitch: [0, 1.4], fadeInMs: 3, fadeOutMs: 30 }),
      all([pack('large_zip_02', 80), pack('large_zip_02', 292)], { atMs: [955, 985], durationMs: 300, gainDb: -5, fadeOutMs: 120 }),
    ],
    // Both side buckles click in, then the small front pocket is zipped.
    [
      all(buckles.slice(0, 2), { durationMs: 220, gainDb: -1, fadeOutMs: 60 }),
      all(buckles.slice(2), { atMs: [175, 215], durationMs: 220, gainDb: -1, pitch: [-1, -0.4], fadeOutMs: 60 }),
      all([strap('strap_handling_02', 46), strap('strap_handling_03', 28)], { atMs: 0, durationMs: 290, gainDb: -5, fadeOutMs: 100 }),
      all([pack('heavy_zip_01', 90), pack('studio_zip_04', 5), pack('studio_zip_01', 40)], { atMs: [235, 260], durationMs: 420, gainDb: 0, fadeInMs: 6, fadeOutMs: 100 }),
    ],
    // One quick yank closes the bag and a buckle follows at once.
    [
      all([prop('backpack_zipper_03', 30), prop('backpack_zipper_04', 9)], { durationMs: 640, gainDb: -5, fadeOutMs: 60 }),
      all([pack('heavy_zip_04', 560)], { durationMs: 430, gainDb: -7, fadeInMs: 3, fadeOutMs: 60 }),
      all(buckles, { atMs: [500, 530], durationMs: 200, gainDb: 0, fadeOutMs: 60 }),
    ],
  ] },
  'rope-tighten': { designs: [
    // Hemp fibres creak quicker and quicker as the rope is pulled tight, then it stops against the knot.
    [
      all([rope('hemp_creak_04', 150), rope('hemp_creak_06', 215), rope('hemp_creak_02', 330)], { durationMs: 700, gainDb: 0, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 60 }),
      all([rope('rope_tug_01', 4), rope('rope_tug_03', 4)], { atMs: 0, durationMs: 200, gainDb: -3, fadeOutMs: 80 }),
      all([rope('rope_tug_05', 4), rope('rope_tug_04', 14), rope('rope_tug_02', 4)], { atMs: [655, 690], durationMs: 220, gainDb: -2, fadeOutMs: 80 }),
    ],
    // A heavy mooring line takes the strain, crackling hard.
    [
      all([rope('mooring_strain_01', 662), rope('mooring_strain_02', 330)], { durationMs: 1150, gainDb: 0, pitch: [-1.5, 0], fadeInMs: 2, fadeOutMs: 160 }),
      all([rope('hemp_creak_08', 740), rope('hemp_creak_10', 354)], { atMs: [40, 90], durationMs: 520, gainDb: -8, pitch: -2, fadeOutMs: 120 }),
    ],
    // Two short tugs, hand over hand, each with a dry creak.
    [
      all([rope('rope_tug_01', 10), rope('rope_tug_03', 4)], { durationMs: 220, gainDb: 0, pitch: [-0.5, 1.5], highpassHz: 150, fadeOutMs: 90 }),
      all([rope('hemp_creak_03', 104), rope('hemp_creak_05', 170)], { atMs: 0, durationMs: 460, gainDb: -1, pitch: [0, 1.5], fadeOutMs: 60 }),
      all([rope('hemp_creak_01', 390), rope('hemp_creak_09', 132), rope('hemp_creak_07', 400)], { atMs: [430, 470], durationMs: 420, gainDb: -1, fadeInMs: 2, fadeOutMs: 80 }),
      all([rope('rope_tug_05', 4), rope('rope_tug_04', 14)], { atMs: [435, 470], durationMs: 200, gainDb: -2, fadeOutMs: 80 }),
    ],
  ] },
  'velcro-open': { designs: [
    // A wide strap is torn off in one long rip.
    [
      all([velcro('strap_rip_01', 316), velcro('strap_rip_02', 44)], { durationMs: 760, gainDb: 0, pitch: [-0.8, 0.8], fadeOutMs: 60 }),
      all([velcro('wide_velcro_pull_03', 455), velcro('wide_velcro_pull_02', 388)], { atMs: [60, 120], durationMs: 300, gainDb: -7, fadeOutMs: 80 }),
    ],
    // A pocket flap: one short, hard rip that ends in a snap.
    [
      all([velcro('wide_velcro_pull_06', 144), velcro('wide_velcro_pull_05', 73)], { durationMs: 380, gainDb: 0, pitch: [-0.7, 0.7], fadeOutMs: 90 }),
      all([velcro('strap_rip_04', 117), velcro('strap_rip_03', 424)], { atMs: 0, durationMs: 260, gainDb: -6, fadeOutMs: 60 }),
    ],
    // The strap lets go in two pulls, the second one all the way.
    [
      all([velcro('clean_velcro_pull_01', 4), velcro('sparking_velcro_04', 3), velcro('sparking_velcro_01', 780)], { durationMs: 600, gainDb: 0, pitch: [-0.5, 1], fadeOutMs: 100 }),
      all([velcro('short_velcro_rip_02', 32), velcro('short_velcro_rip_05', 58), velcro('short_velcro_rip_01', 5)], { atMs: 0, durationMs: 180, gainDb: -5, fadeOutMs: 60 }),
    ],
  ] },
  'leather-creak': { designs: [
    // A strap bends slowly, the creak speeds up and lets go.
    [
      all([leather('leather_stretch_01', 74), leather('leather_stretch_11', 38), leather('leather_stretch_05', 565)], { durationMs: 850, gainDb: 0, pitch: [-1, 1], highpassHz: 80, fadeInMs: 2, fadeOutMs: 100 }),
      all([leather('belt_twist_01', 432), leather('belt_twist_03', 141)], { atMs: [40, 110], durationMs: 560, gainDb: -8, fadeOutMs: 120 }),
    ],
    // A stiff belt is twisted: separate dry ticks, close by.
    [
      all([leather('belt_twist_04', 68), leather('belt_twist_02', 240), leather('belt_twist_03', 505)], { durationMs: 720, gainDb: 0, pitch: [-1.2, 0.8], fadeOutMs: 90 }),
      all([leather('leather_stretch_03', 41), leather('leather_stretch_08', 361)], { atMs: 0, durationMs: 480, gainDb: -6, highpassHz: 80, fadeOutMs: 120 }),
    ],
    // Thick old leather gives under weight, lower and longer.
    [
      all([oldLeather('leather_stress_creak_02', 124), oldLeather('leather_stress_creak_06', 464), oldLeather('leather_stress_creak_05', 404)], { durationMs: 1000, gainDb: 0, pitch: [-2.5, -1], fadeOutMs: 140 }),
      all([leather('leather_stretch_12', 25), leather('leather_stretch_04', 320)], { atMs: 0, durationMs: 620, gainDb: -5, highpassHz: 80, fadeOutMs: 140 }),
    ],
  ] },
  'scroll-open': { designs: [
    // A thick roll is pulled open, crackles and springs flat.
    [
      all([scroll('thick_map_unroll_06', 14), scroll('thick_map_unroll_04', 22)], { durationMs: 860, gainDb: 0, pitch: [-0.8, 0.8], fadeOutMs: 160 }),
      all([scroll('drafting_roll_unfurl_01', 50), scroll('drafting_roll_unfurl_03', 41)], { atMs: 0, durationMs: 640, gainDb: -6, fadeOutMs: 160 }),
    ],
    // Dry drafting paper unrolls in one quick stroke with light crackle.
    [
      all([scroll('drafting_roll_unfurl_03', 560), scroll('drafting_roll_unfurl_01', 50)], { durationMs: 580, gainDb: 0, pitch: [0, 1.5], fadeOutMs: 120 }),
      all([scroll('thick_map_unroll_02', 83), scroll('thick_map_unroll_03', 140)], { atMs: 0, durationMs: 300, gainDb: -5, fadeOutMs: 140 }),
      all([scroll('drafting_roll_unfurl_02', 1250), scroll('drafting_roll_unfurl_02', 520)], { atMs: [90, 140], durationMs: 560, gainDb: -9, fadeInMs: 20, fadeOutMs: 200 }),
    ],
    // Stiff old parchment cracks open fold by fold.
    [
      all([scroll('old_parchment_01', 3), scroll('old_parchment_04', 71), scroll('old_parchment_02', 45)], { durationMs: 600, gainDb: 0, fadeOutMs: 120 }),
      all([scroll('thick_map_unroll_05', 183), scroll('thick_map_unroll_01', 352)], { atMs: [30, 80], durationMs: 760, gainDb: -7, fadeInMs: 10, fadeOutMs: 220 }),
    ],
  ] },
  'flashlight-click': { designs: [
    // The rubber end button of a small torch clicks through.
    [
      all([light('headlamp_click_01', 3), light('headlamp_click_02', 3)], { durationMs: 110, gainDb: 0, pitch: [-1.5, 0.5], fadeOutMs: 50 }),
      all([light('small_flashlight_click_01', 3)], { atMs: 0, durationMs: 66, gainDb: -6, fadeOutMs: 30 }),
    ],
    // The switch in the side of a heavy metal torch.
    [
      all([light('mag_light_switch_04', 4), light('mag_light_switch_06', 4), light('mag_light_switch_02', 16)], { durationMs: 170, gainDb: 0, highpassHz: 120, fadeOutMs: 80 }),
      all([light('torch_click_02', 69)], { atMs: 0, durationMs: 130, gainDb: -9, pitch: [-3, -2], fadeOutMs: 60 }),
    ],
    // A round, firm click with the little ring of the reflector.
    [
      all([light('torch_click_01', 4), light('torch_click_02', 69)], { durationMs: 145, gainDb: 0, pitch: [-0.5, 1], fadeOutMs: 70 }),
      all([light('mag_light_switch_05', 4), light('mag_light_switch_03', 20)], { atMs: 0, durationMs: 150, gainDb: -7, highpassHz: 120, fadeOutMs: 80 }),
    ],
    // A slide switch: the push, then the catch 25 ms later.
    [
      all([light('small_flashlight_click_01', 3)], { durationMs: 66, gainDb: 0, pitch: [-2.5, -1], fadeOutMs: 25 }),
      all([light('headlamp_click_02', 3), light('mag_light_switch_01', 27)], { atMs: [22, 34], durationMs: 110, gainDb: -3, pitch: [0, 1], highpassHz: 120, fadeOutMs: 50 }),
    ],
  ] },
  'pills-rattle': { designs: [
    // One short shake of a plastic pill bottle.
    [
      all([pills('pill_bottle_shake_03', 3), pills('pill_bottle_shake_04', 7)], { highpassHz: 170, durationMs: 420, gainDb: 0, pitch: [-0.8, 0.8], fadeOutMs: 90 }),
      all([pills('pill_box_rattle_04', 15), pills('pill_box_rattle_05', 15)], { highpassHz: 170, atMs: 0, durationMs: 330, gainDb: -8, fadeOutMs: 90 }),
    ],
    // Tablets tumble against the neck as a few are shaken out.
    [
      all([pills('pills_poured_out_01', 263), pills('pills_poured_out_02', 335), pills('pills_poured_out_03', 73)], { highpassHz: 170, durationMs: 460, gainDb: 0, fadeOutMs: 100 }),
      all([pills('pill_bottle_shake_01', 412), pills('pill_bottle_shake_02', 31)], { highpassHz: 170, atMs: 0, durationMs: 300, gainDb: -7, fadeOutMs: 100 }),
    ],
    // A bottle of big vitamins, two quick shakes.
    [
      all([pills('vitamin_bottle_shake_02', 4), pills('vitamin_bottle_shake_01', 30)], { highpassHz: 170, durationMs: 340, gainDb: 0, fadeOutMs: 80 }),
      all([pills('vitamin_bottle_shake_01', 570), pills('vitamin_bottle_shake_02', 520)], { highpassHz: 170, atMs: [230, 260], durationMs: 300, gainDb: -2, fadeOutMs: 100 }),
      all([pills('pill_box_rattle_05', 200), pills('pill_bottle_shake_04', 7)], { highpassHz: 170, atMs: 0, durationMs: 260, gainDb: -8, fadeOutMs: 90 }),
    ],
    // Light tablets in a small flat box.
    [
      all([pills('pill_box_rattle_02', 4), pills('pill_box_rattle_01', 230), pills('pill_box_rattle_03', 690)], { highpassHz: 170, durationMs: 300, gainDb: 0, pitch: [-0.5, 1], fadeOutMs: 90 }),
      all([pills('pill_bottle_shake_02', 31), pills('pills_poured_out_01', 3)], { highpassHz: 170, atMs: 0, durationMs: 210, gainDb: -6, fadeOutMs: 80 }),
    ],
  ] },
  'map-unfold': { designs: [
    // A big street map snaps open and the folds pop out one by one.
    [
      all([map('street_map_unfold_02', 68), map('street_map_unfold_07', 128)], { durationMs: 900, gainDb: 0, pitch: [-0.6, 0.8], fadeOutMs: 200 }),
      all([map('creased_map_04', 32), map('creased_map_01', 10)], { atMs: 0, durationMs: 380, gainDb: -7, fadeOutMs: 160 }),
    ],
    // An old creased map is pulled open in two moves.
    [
      all([map('creased_map_03', 4), map('creased_map_02', 254)], { durationMs: 640, gainDb: 0, fadeOutMs: 160 }),
      all([map('street_map_unfold_04', 41), map('street_map_unfold_08', 23), map('street_map_unfold_12', 31)], { atMs: 0, durationMs: 660, gainDb: -5, fadeOutMs: 200 }),
    ],
    // Crisp new paper: three sharp folds crack in quick succession.
    [
      all([map('map_unfold_01', 150)], { durationMs: 640, gainDb: 0, pitch: [-1, 1], highpassHz: 70, fadeOutMs: 160 }),
      all([map('street_map_unfold_09', 57), map('street_map_unfold_03', 45), map('street_map_unfold_10', 288)], { atMs: 0, durationMs: 760, gainDb: -6, fadeOutMs: 240 }),
    ],
  ] },
  'cardboard-box-drop': { designs: [
    // An empty box lands flat on concrete.
    [
      all([cardboard('box_drop_concrete_01', 5)], { durationMs: 420, gainDb: 0, pitch: [-1.5, 0.5], fadeOutMs: 160 }),
      all([cardboard('single_box_drop_02', 4), cardboard('single_box_drop_04', 5)], { atMs: 0, durationMs: 260, gainDb: -7, fadeOutMs: 120 }),
    ],
    // A light box lands on an edge and settles.
    [
      all([cardboard('single_box_drop_01', 4), cardboard('single_box_drop_04', 5), cardboard('single_box_drop_03', 4)], { durationMs: 380, gainDb: 0, fadeOutMs: 120 }),
      all([cardboard('carton_drop_02', 30), cardboard('carton_drop_01', 36)], { atMs: 0, durationMs: 420, gainDb: -6, highpassHz: 70, fadeOutMs: 160 }),
    ],
    // A big heavy box thumps down, the flaps flutter.
    [
      all([cardboard('large_box_fall_02', 5), cardboard('large_box_fall_01', 5)], { durationMs: 400, gainDb: 0, pitch: [-0.5, 0.5], highpassHz: 130, fadeOutMs: 140 }),
      all([cardboard('single_box_drop_03', 4), cardboard('box_drop_concrete_01', 5)], { atMs: 0, durationMs: 340, gainDb: -4, pitch: [-1, 0], highpassHz: 90, fadeOutMs: 160 }),
      all([cardboard('small_carton_open_04', 18), cardboard('small_carton_open_01', 12)], { atMs: [45, 70], durationMs: 240, gainDb: -9, fadeOutMs: 120 }),
    ],
    // A packed carton drops on a wooden floor.
    [
      all([cardboard('carton_drop_01', 36), cardboard('carton_drop_02', 30)], { durationMs: 480, gainDb: 0, highpassHz: 50, fadeOutMs: 160 }),
      all([cardboard('large_box_fall_02', 5), cardboard('large_box_fall_01', 5)], { atMs: 0, durationMs: 300, gainDb: -4, pitch: [1, 2], fadeOutMs: 120 }),
    ],
  ] },
  'backpack-drop': { designs: [
    // A loaded pack lands on a hard floor, buckles and zips slap after it.
    [
      all([pack('bag_drop_hard_01', 147)], { durationMs: 460, gainDb: 0, pitch: [-1, 0.8], highpassHz: 60, fadeOutMs: 160 }),
      all([book('heavy_book_drop_02', 40), book('heavy_book_drop_03', 56)], { atMs: [14, 22], durationMs: 200, gainDb: -8, highpassHz: 90, fadeOutMs: 120 }),
    ],
    // A half-empty bag slumps down with loose straps.
    [
      all([pack('bag_drop_hard_b_01', 28)], { durationMs: 520, gainDb: 0, pitch: [-0.6, 1], highpassHz: 60, fadeOutMs: 180 }),
      all([strap('harness_shake_03', 0), strap('harness_shake_05', 0), strap('strap_handling_03', 28)], { atMs: [70, 100], durationMs: 300, gainDb: -12, fadeOutMs: 160 }),
    ],
    // Dropped on soft ground: a round thump, fabric and buckles.
    [
      all([pack('bag_drop_soft_01', 128)], { durationMs: 520, gainDb: 0, pitch: [0, 1.5], highpassHz: 90, fadeInMs: 2, fadeOutMs: 200 }),
      all([book('heavy_book_drop_04', 86), book('heavy_book_drop_01', 5)], { atMs: 0, durationMs: 220, gainDb: -5, highpassHz: 90, fadeOutMs: 140 }),
      all([pack('snap_buckle_02', 9), pack('snap_buckle_04', 14)], { atMs: [40, 70], durationMs: 140, gainDb: -13, fadeOutMs: 60 }),
    ],
  ] },
  'cape-flap': { designs: [
    // Heavy cloth cracks once in the air.
    [
      all([cape('shirt_snap_04', 57), cape('shirt_snap_02', 25), cape('shirt_snap_01', 60)], { durationMs: 330, gainDb: 0, pitch: [-1, 1], highpassHz: 90, fadeOutMs: 140 }),
      all([cape('towel_flap_04', 14), cape('towel_flap_02', 40)], { atMs: 0, durationMs: 380, gainDb: -6, highpassHz: 120, fadeOutMs: 180 }),
    ],
    // A thick cape swings out and falls back.
    [
      all([cape('towel_flap_01', 122), cape('towel_flap_04', 14), cape('towel_flap_02', 26)], { durationMs: 480, gainDb: 0, pitch: [-1, 1], highpassHz: 210, fadeOutMs: 200 }),
      all([cape('cotton_flap_01', 52), cape('fabric_flap_04', 200)], { atMs: [60, 110], durationMs: 340, gainDb: -6, highpassHz: 120, fadeOutMs: 160 }),
    ],
    // A light cape whips past with a dry snap at the hem.
    [
      all([cape('fabric_flap_03', 72), cape('fabric_flap_06', 92), cape('fabric_flap_02', 88)], { durationMs: 320, gainDb: 0, highpassHz: 120, fadeOutMs: 150 }),
      all([cape('shirt_snap_05', 21), cape('shirt_snap_03', 90)], { atMs: 0, durationMs: 280, gainDb: -5, pitch: [1, 2], highpassHz: 160, fadeOutMs: 150 }),
      all([cape('towel_flap_03', 60)], { atMs: 0, durationMs: 360, gainDb: -8, highpassHz: 160, fadeInMs: 4, fadeOutMs: 180 }),
    ],
  ] },
  'spray-can': { designs: [
    // One clean burst of paint.
    [
      all([spray('short_spray_02', 99), spray('short_spray_05', 81), spray('short_spray_04', 3)], { durationMs: 300, gainDb: 0, highpassHz: 120, fadeOutMs: 100 }),
      all([spray('paint_can_spray_03', 60), spray('paint_can_spray_06', 60), spray('paint_can_spray_04', 60)], { atMs: [0, 6], durationMs: 340, gainDb: [-7, -5], fadeInMs: 6, fadeOutMs: 130 }),
    ],
    // A longer stroke of the nozzle.
    [
      all([spray('paint_can_spray_01', 50), spray('paint_can_spray_03', 15), spray('paint_can_spray_06', 8)], { durationMs: 780, gainDb: 0, pitch: [-1, 1], fadeInMs: 3, fadeOutMs: 70 }),
      all([spray('short_spray_06', 38), spray('short_spray_03', 8)], { durationMs: 90, gainDb: -3, highpassHz: 120, fadeOutMs: 50 }),
    ],
    // A fuller, rounder jet from another can.
    [
      all([paint('spray_jet_01', 5), paint('spray_jet_02', 38), paint('spray_jet_03', 118)], { durationMs: 620, gainDb: 0, pitch: [-0.6, 0.6], fadeInMs: 2, fadeOutMs: 110 }),
      all([spray('short_spray_01', 5), spray('short_spray_06', 38)], { durationMs: 80, gainDb: -6, highpassHz: 120, fadeOutMs: 50 }),
    ],
  ] },
  'spray-can-shake': { designs: [
    // The ball rattles in a full paint can.
    [all([spray('paint_can_rattle_10', 3), spray('paint_can_rattle_07', 11), spray('paint_can_rattle_04', 3)], { durationMs: 620, gainDb: 0, fadeOutMs: 160 }),
      all([spray('paint_can_rattle_05', 5), spray('paint_can_rattle_09', 5), spray('paint_can_rattle_02', 5)], { atMs: [430, 470], durationMs: 620, gainDb: [-3, -1], fadeOutMs: 180 })],
    // A lighter can, shaken quickly.
    [all([spray('full_can_rattle_04', 3), spray('full_can_rattle_02', 3), spray('full_can_rattle_01', 3)], { durationMs: 900, gainDb: 0, pitch: [-0.5, 0.8], fadeOutMs: 200 }),
      all([spray('full_can_rattle_03', 3), spray('full_can_rattle_01', 3), spray('full_can_rattle_02', 3)], { atMs: [480, 520], durationMs: 700, gainDb: [-3, -1], pitch: [-0.5, 0.8], fadeOutMs: 200 })],
    // Shaken hard, the ball knocking against the tin.
    [all([paint('spray_can_shake_02', 290), paint('spray_can_shake_03', 80), paint('spray_can_shake_04', 5), paint('spray_can_shake_01', 60)], { durationMs: 1500, gainDb: 0, highpassHz: 110, fadeOutMs: 300 })],
    // Nearly empty: a dull, dry rattle.
    [all([spray('rattle_can_shake_01', 3)], { durationMs: 1100, gainDb: 0, pitch: [-1, 1], fadeOutMs: 250 }),
      all([spray('paint_can_rattle_03', 5), spray('paint_can_rattle_08', 5)], { atMs: [260, 330], durationMs: 420, gainDb: [-8, -6], pitch: [-3, -2], fadeOutMs: 140 })],
  ] },
  'torch-ignite': { designs: [
    // The rag catches with a soft whoomp and starts to crackle.
    [
      all([torch('torch_lit_01', 35)], { durationMs: 1300, gainDb: 0, pitch: [-0.5, 1.5], highpassHz: 330, fadeInMs: 3, fadeOutMs: 500 }),
      all([torch('fire_burst_01', 3), torch('fire_burst_05', 4)], { atMs: 0, durationMs: 300, gainDb: 0, pitch: [0, 1.5], highpassHz: 260, fadeOutMs: 160 }),
      all([torch('small_fire_crackle_01', [300, 5000]), torch('small_fire_crackle_02', [300, 5000])], { atMs: 60, durationMs: 1150, gainDb: -5, highpassHz: 900, fadeInMs: 60, fadeOutMs: 450 }),
    ],
    // Oil flares up at once, then settles into a small crackling flame.
    [
      all([torch('gas_fire_lit_02', 100)], { durationMs: 1200, gainDb: 0, pitch: [-1, 1], highpassHz: 80, fadeInMs: 3, fadeOutMs: 500 }),
      all([torch('gas_fire_lit_01', 6)], { atMs: 0, durationMs: 310, gainDb: -5, fadeOutMs: 140 }),
      all([torch('torch_lit_01', 640), torch('torch_lit_01', 900)], { atMs: [180, 240], durationMs: 850, gainDb: -8, highpassHz: 250, fadeInMs: 80, fadeOutMs: 500 }),
    ],
    // One hard burst of fire as the fuel goes up, crackling after it.
    [
      all([torch('fire_burst_02', 7), torch('fire_burst_03', 8), torch('fire_burst_04', 4)], { durationMs: 430, gainDb: 0, pitch: [-1.5, 0.5], highpassHz: 70, fadeOutMs: 200 }),
      all([torch('torch_lit_01', 560), torch('torch_lit_01', 820)], { atMs: [110, 150], durationMs: 1000, gainDb: -6, highpassHz: 140, fadeInMs: 40, fadeOutMs: 500 }),
    ],
  ] },
  'rope-snap': { designs: [
    // The rope parts with a crack and the loose end whips away.
    [
      all([rope('leash_snap_taut_01', 8), rope('leash_snap_taut_02', 4), rope('leash_snap_taut_03', 12)], { durationMs: 220, gainDb: 0, pitch: [-1, 1], fadeOutMs: 120 }),
      all([bandage('cloth_rip_01', 4), bandage('cloth_rip_03', 12)], { atMs: 0, durationMs: 130, gainDb: -9, fadeOutMs: 70 }),
      all([rope('rope_whoosh_01', 40)], { atMs: [35, 60], durationMs: 270, gainDb: -8, pitch: [1, 4], highpassHz: 450, fadeInMs: 15, fadeOutMs: 160 }),
    ],
    // Strands pop one after another before the last ones let go.
    [
      all([rope('cut_rope_01', 17)], { durationMs: 420, gainDb: -5, pitch: [-1.5, 0.5], fadeOutMs: 100 }),
      all([rope('rope_snap_tight_05', 6), rope('rope_snap_tight_04', 9), rope('rope_snap_tight_03', 12)], { atMs: [300, 340], durationMs: 200, gainDb: 0, highpassHz: 90, fadeOutMs: 110 }),
      all([rope('string_whip_02', 8), rope('string_whip_03', 11)], { atMs: [300, 340], durationMs: 200, gainDb: -8, highpassHz: 200, fadeOutMs: 100 }),
    ],
    // A taut line cracks, and the slack drops to the floor.
    [
      all([rope('string_whip_03', 11)], { durationMs: 160, gainDb: 0, pitch: [-1, 1.5], highpassHz: 90, fadeOutMs: 90 }),
      all([rope('rope_snap_tight_01', 44), rope('rope_snap_tight_02', 52)], { atMs: 0, durationMs: 140, gainDb: -8, highpassHz: 120, fadeOutMs: 80 }),
      all([rope('rope_whoosh_01', 40)], { atMs: [25, 45], durationMs: 260, gainDb: -11, pitch: [0, 3], highpassHz: 450, fadeInMs: 15, fadeOutMs: 110 }),
      all([rope('rope_lands_05', 3), rope('rope_lands_09', 3), rope('rope_lands_02', 3)], { atMs: [200, 250], durationMs: 330, gainDb: -5, fadeOutMs: 160 }),
    ],
  ] },
  'rope-throw': { designs: [
    // The coil swings through the air and slaps down in one heap.
    [
      all([rope('rope_whoosh_01', 13)], { durationMs: 310, gainDb: -4, pitch: [-2, 1], highpassHz: 380, fadeInMs: 6, fadeOutMs: 90 }),
      all([rope('rope_lands_06', 3), rope('rope_lands_06', 150)], { atMs: [225, 265], durationMs: 420, gainDb: 0, fadeOutMs: 180 }),
      all([rope('rope_handling_01', 3), rope('rope_tug_01', 10), rope('rope_tug_03', 5)], { atMs: 0, durationMs: 160, gainDb: -8, fadeOutMs: 80 }),
    ],
    // A quick toss: the free end leaves the hand and lands in two loops.
    [
      all([rope('rope_tug_05', 5), rope('rope_tug_04', 18)], { durationMs: 180, gainDb: -7, fadeOutMs: 90 }),
      all([rope('rope_whoosh_01', 30)], { atMs: [20, 40], durationMs: 240, gainDb: -7, pitch: [3, 5], highpassHz: 500, fadeInMs: 12, fadeOutMs: 90 }),
      all([rope('rope_lands_01', 3)], { atMs: [205, 240], durationMs: 520, gainDb: 0, pitch: [-1, 1], fadeOutMs: 200 }),
      all([rope('rope_lands_04', 4), rope('rope_lands_09', 3)], { atMs: [350, 420], durationMs: 300, gainDb: -8, fadeOutMs: 150 }),
    ],
    // A long throw that uncoils on the way and tumbles down.
    [
      all([rope('rope_handling_03', 22), rope('rope_handling_02', 24)], { durationMs: 420, gainDb: -8, fadeInMs: 3, fadeOutMs: 180 }),
      all([rope('rope_whoosh_01', 13)], { atMs: [60, 90], durationMs: 340, gainDb: -7, pitch: [-3, -1], highpassHz: 420, fadeInMs: 20, fadeOutMs: 160 }),
      all([rope('rope_lands_03', 3), rope('rope_lands_07', 3)], { atMs: [370, 420], durationMs: 260, gainDb: 0, fadeOutMs: 140 }),
      all([rope('rope_lands_10', 5), rope('rope_lands_02', 3)], { atMs: [440, 500], durationMs: 460, gainDb: -6, fadeOutMs: 200 }),
    ],
  ] },
  'umbrella-open': { designs: [
    // The runner slides up the shaft and the cloth snaps tight.
    [
      all([umbrella('umbrella_quick_open_01', 200), umbrella('umbrella_quick_open_01', 285)], { durationMs: 620, gainDb: 0, pitch: [-0.7, 0.7], fadeOutMs: 180 }),
      all([umbrella('umbrella_open_studio_02', 4), umbrella('umbrella_open_studio_02', 159)], { atMs: 0, durationMs: 70, gainDb: -6, fadeOutMs: 40 }),
    ],
    // The button clicks and the canopy bursts open.
    [
      all([umbrella('umbrella_pop_open_01', 248)], { durationMs: 480, gainDb: 0, pitch: [-1, 1], highpassHz: 70, fadeInMs: 2, fadeOutMs: 180 }),
      all([umbrella('umbrella_open_studio_03', 442), umbrella('umbrella_open_studio_03', 826), umbrella('umbrella_open_studio_02', 597)], { atMs: 0, durationMs: 80, gainDb: -5, fadeOutMs: 45 }),
      all([umbrella('umbrella_open_studio_02', 1046), umbrella('umbrella_open_studio_03', 1326)], { atMs: [330, 370], durationMs: 200, gainDb: -7, fadeOutMs: 100 }),
    ],
    // A slow old umbrella pushed up until the catch locks.
    [
      all([umbrella('umbrella_open_studio_02', 159)], { durationMs: 1080, gainDb: -2, pitch: [-1, 1], fadeOutMs: 150 }),
      all([umbrella('umbrella_open_plain_01', 366)], { atMs: [420, 455], durationMs: 180, gainDb: 0, highpassHz: 230, fadeInMs: 2, fadeOutMs: 100 }),
    ],
    // One quick push and a soft thump of cloth.
    [
      all([umbrella('umbrella_open_plain_01', 180), umbrella('umbrella_open_plain_01', 235)], { durationMs: 420, gainDb: 0, pitch: [-1, 1], highpassHz: 230, fadeInMs: 2, fadeOutMs: 170 }),
      all([umbrella('umbrella_open_studio_01', 74), umbrella('umbrella_open_studio_01', 104)], { atMs: 0, durationMs: 150, gainDb: -6, fadeOutMs: 60 }),
      all([umbrella('umbrella_open_studio_03', 1326)], { atMs: [310, 350], durationMs: 200, gainDb: -8, pitch: [-1, 1], fadeOutMs: 110 }),
    ],
  ] },
  'gloves-on': { designs: [
    // A thin glove is tugged on and its cuff snaps against the wrist.
    [
      all([glove('latex_glove_on_03', 36), glove('latex_glove_on_02', 44)], { durationMs: 490, gainDb: -3, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 90 }),
      all([glove('latex_snap_01', 3)], { atMs: [455, 510], durationMs: 170, gainDb: 0, pitch: [-1.5, 1], fadeOutMs: 100 }),
    ],
    // Fingers squeak their way in, then two quick pulls at the cuff.
    [
      all([glove('glove_donning_03', 204), glove('glove_donning_03', 390)], { durationMs: 720, gainDb: -2, pitch: [-0.7, 0.7], fadeInMs: 2, fadeOutMs: 100 }),
      all([glove('medical_glove_04', 76), glove('medical_glove_04', 108)], { atMs: [640, 700], durationMs: 170, gainDb: 0, pitch: [-1, 1], highpassHz: 90, fadeOutMs: 80 }),
    ],
    // One long stretch over the hand and a hard snap.
    [
      all([glove('glove_donning_02', 282), glove('glove_donning_02', 580)], { durationMs: 620, gainDb: -3, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 110 }),
      all([glove('medical_glove_03', 59)], { atMs: [560, 610], durationMs: 120, gainDb: 0, pitch: [-1, 1.5], highpassHz: 90, fadeOutMs: 70 }),
      all([glove('latex_snap_01', 3)], { atMs: [585, 640], durationMs: 150, gainDb: -7, pitch: [1, 3], fadeOutMs: 90 }),
    ],
  ] },
  'lantern-swing': { designs: [
    // The lantern swings out, its glass and wire clatter, and it swings back.
    [
      all([lantern('oil_lantern_rattle_01', 7)], { durationMs: 960, gainDb: 0, pitch: [-0.5, 0.5], fadeOutMs: 200 }),
      all([lantern('oil_lantern_rattle_08', 23), lantern('oil_lantern_rattle_03', 5)], { atMs: [60, 110], durationMs: 400, gainDb: -7, fadeInMs: 3, fadeOutMs: 160 }),
    ],
    // Loose parts tick in quick groups with each sway.
    [
      all([lantern('oil_lantern_rattle_07', 100)], { durationMs: 1000, gainDb: 0, pitch: [-0.5, 0.5], fadeOutMs: 200 }),
      all([lantern('oil_lantern_rattle_04', 98), lantern('oil_lantern_rattle_06', 10)], { atMs: [240, 300], durationMs: 500, gainDb: -8, fadeInMs: 3, fadeOutMs: 180 }),
    ],
    // A short tilt of the hand: two sharp clinks and a rattle.
    [
      all([lantern('oil_lantern_rattle_09', 358)], { durationMs: 620, gainDb: 0, pitch: [-0.5, 0.5], fadeOutMs: 200 }),
      all([lantern('oil_lantern_rattle_02', 5), lantern('oil_lantern_rattle_05', 390)], { atMs: [170, 220], durationMs: 560, gainDb: -4, fadeInMs: 3, fadeOutMs: 200 }),
    ],
  ] },
  'tape-rip': { designs: [
    // Strong tape is ripped off the roll in one short pull.
    [
      all([tape('duct_tape_unroll_01', 5)], { durationMs: 300, gainDb: 0, pitch: [-1.5, 1], fadeOutMs: 110 }),
      all([tape('duct_tape_pull_01', 4), tape('duct_tape_pull_01', 474), tape('duct_tape_pull_01', 742)], { atMs: 0, durationMs: 210, gainDb: -7, pitch: [-1, 1], fadeOutMs: 70 }),
    ],
    // The end is picked loose, then a long strip comes away and tears.
    [
      all([tape('duct_tape_pull_02', 162)], { durationMs: 460, gainDb: -3, pitch: [-1, 1], fadeOutMs: 110 }),
      all([tape('sellotape_pull_01', 2)], { atMs: 0, durationMs: 130, gainDb: -5, pitch: [-2, 0], fadeOutMs: 50 }),
      all([bandage('cloth_rip_01', 4), bandage('cloth_rip_03', 12)], { atMs: [330, 370], durationMs: 150, gainDb: -1, pitch: [-1, 1], fadeOutMs: 80 }),
    ],
    // Paper tape hisses off faster and faster until it stops dead.
    [
      all([tape('masking_tape_pull_01', 860), tape('masking_tape_pull_01', 940)], { durationMs: 400, gainDb: -3, pitch: [-2, 0], fadeInMs: 6, fadeOutMs: 60 }),
      all([tape('duct_tape_pull_03', 4), tape('duct_tape_pull_01', 4)], { atMs: 0, durationMs: 330, gainDb: 0, pitch: [0, 2], fadeOutMs: 90 }),
      all([tape('sellotape_pull_01', 2)], { atMs: [320, 350], durationMs: 130, gainDb: 0, pitch: [-1, 2], fadeOutMs: 60 }),
    ],
  ] },
  'envelope-open': { designs: [
    // A finger runs under the flap and the letter slides out.
    [
      all([envelope('envelope_long_tear_03', 2), envelope('envelope_long_tear_03', 118)], { durationMs: 560, gainDb: 0, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 90 }),
      all([envelope('envelope_rustle_01', 288), envelope('envelope_handled_02', 380)], { atMs: [500, 560], durationMs: 330, gainDb: -3, fadeInMs: 4, fadeOutMs: 140 }),
    ],
    // One quick rip along the edge.
    [
      all([envelope('envelope_rip_01', 20)], { durationMs: 400, gainDb: 0, pitch: [-1, 1], fadeInMs: 1, fadeOutMs: 130 }),
      all([envelope('envelope_handled_03', 16)], { atMs: 0, durationMs: 160, gainDb: -3, pitch: [-1, 1], fadeOutMs: 80 }),
      all([envelope('envelope_handled_06', 320), envelope('envelope_handled_04', 746)], { atMs: [330, 390], durationMs: 420, gainDb: -7, fadeInMs: 3, fadeOutMs: 160 }),
    ],
    // The glued flap is peeled up in small jerks, with stiff paper crackling.
    [
      all([envelope('envelope_handled_04', 754), envelope('envelope_handled_04', 4), envelope('envelope_handled_05', 1790)], { durationMs: 230, gainDb: 0, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 90 }),
      all([envelope('envelope_long_tear_02', 250), envelope('envelope_long_tear_01', 68)], { atMs: [150, 200], durationMs: 300, gainDb: -4, fadeInMs: 6, fadeOutMs: 80 }),
      all([envelope('envelope_on_desk_01', 80)], { atMs: [380, 430], durationMs: 340, gainDb: -5, pitch: [-1, 1], fadeInMs: 12, fadeOutMs: 140 }),
    ],
  ] },
  'lighter-flick': { designs: [
    // The brass lid flips open, the wheel strikes and the flame catches.
    [
      all([lighter('zippo_open_01', 4)], { durationMs: 230, gainDb: 0, pitch: [-0.6, 0.6], fadeOutMs: 90 }),
      all([lighter('zippo_strike_01', 150)], { atMs: [120, 165], durationMs: 370, gainDb: -2, pitch: [-0.8, 0.8], fadeInMs: 2, fadeOutMs: 160 }),
      all([lighter('pocket_zippo_01', 8), lighter('brass_zippo_01', 4), lighter('brass_zippo_09', 4)], { atMs: 0, durationMs: 210, gainDb: -7, fadeOutMs: 100 }),
    ],
    // A plastic lighter: the thumb drags the wheel and the gas button clicks.
    [
      all([lighter('plastic_lighter_02', 4), lighter('plastic_lighter_05', 20), lighter('plastic_lighter_08', 9), lighter('plastic_lighter_01', 63)], { durationMs: 250, gainDb: 0, pitch: [-0.8, 0.8], fadeInMs: 1, fadeOutMs: 110 }),
      all([lighter('cheap_lighter_02', 38), lighter('cheap_lighter_04', 48), lighter('cheap_lighter_06', 14)], { atMs: [0, 12], durationMs: 180, gainDb: -5, pitch: [-1, 1], fadeInMs: 1, fadeOutMs: 80 }),
      all([lighter('cheap_lighter_06', 232), lighter('cheap_lighter_04', 190), lighter('cheap_lighter_01', 138)], { atMs: [130, 180], durationMs: 110, gainDb: -13, fadeInMs: 2, fadeOutMs: 60 }),
    ],
    // A heavy old lighter: the hinge clacks over, then a slower turn of the wheel.
    [
      all([lighter('brass_zippo_08', 5), lighter('brass_zippo_05', 34)], { durationMs: 240, gainDb: 0, fadeOutMs: 110 }),
      all([lighter('brass_zippo_04', 74)], { atMs: [165, 205], durationMs: 200, gainDb: -3, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 80 }),
      all([lighter('pocket_zippo_03', 40), lighter('pocket_zippo_04', 14)], { atMs: [175, 215], durationMs: 200, gainDb: -7, fadeInMs: 2, fadeOutMs: 100 }),
    ],
    // A light lid ticks open and the flint gives one sharp rasp.
    [
      all([lighter('small_zippo_open_01', 0), lighter('pocket_zippo_05', 4)], { durationMs: 145, gainDb: 0, pitch: [-1, 0.8], fadeOutMs: 50 }),
      all([lighter('small_zippo_strike_01', 8)], { atMs: [105, 145], durationMs: 190, gainDb: 0, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 70 }),
      all([lighter('studio_zippo_strike_01', 74), lighter('pocket_zippo_02', 10)], { atMs: [105, 145], durationMs: 200, gainDb: -7, fadeInMs: 3, fadeOutMs: 100 }),
    ],
    // First try fails, the second turn of the wheel lights.
    [
      all([lighter('cheap_lighter_03', 48), lighter('cheap_lighter_05', 26), lighter('cheap_lighter_08', 26)], { durationMs: 130, gainDb: 0, pitch: [-1, 1], fadeInMs: 1, fadeOutMs: 60 }),
      all([lighter('plastic_lighter_06', 21), lighter('plastic_lighter_03', 4)], { atMs: [0, 3], durationMs: 200, gainDb: -7, fadeInMs: 1, fadeOutMs: 90 }),
      all([lighter('plastic_lighter_04', 55), lighter('plastic_lighter_07', 105)], { atMs: [165, 195], durationMs: 300, gainDb: 0, pitch: [-0.8, 0.8], fadeInMs: 1, fadeOutMs: 120 }),
    ],
  ] },
  'potion-shake': { designs: [
    // A small glass flask: thin liquid splashes and ticks against the glass.
    [
      all([potion('glass_flask_slosh_13', 168), potion('glass_flask_slosh_08', 4), potion('glass_flask_slosh_01', 3)], { durationMs: 620, gainDb: 0, pitch: [0, 2], fadeInMs: 2, fadeOutMs: 200 }),
      all([potion('flask_swirl_01', 52), potion('flask_swirl_03', 52), potion('flask_swirl_05', 33)], { atMs: [60, 130], durationMs: 500, gainDb: -5, pitch: [-1, 1], fadeInMs: 3, fadeOutMs: 200 }),
    ],
    // One firm shake of a fuller bottle, and the liquid slaps the glass.
    [
      all([potion('big_bottle_slosh_01', 4), potion('big_bottle_slosh_04', 22)], { durationMs: 480, gainDb: 0, pitch: [1, 3], highpassHz: 240, fadeOutMs: 340 }),
      all([potion('glass_flask_slosh_12', 4), potion('glass_flask_slosh_07', 7), potion('glass_flask_slosh_14', 4)], { atMs: [0, 3], durationMs: 480, gainDb: -2, fadeOutMs: 180 }),
    ],
    // Two quick turns of the wrist: round glugs with drops ticking after them.
    [
      all([potion('jug_slosh_02', 216), potion('jug_slosh_01', 4)], { durationMs: 560, gainDb: 0, pitch: [1.5, 3.5], fadeInMs: 2, fadeOutMs: 180 }),
      all([potion('glass_flask_slosh_06', 4), potion('glass_flask_slosh_11', 4), potion('glass_flask_slosh_02', 4)], { atMs: [40, 100], durationMs: 620, gainDb: -4, pitch: [-1, 1], fadeInMs: 3, fadeOutMs: 220 }),
    ],
    // Held up and swirled: only the liquid moving in the bottle.
    [
      all([potion('flask_swirl_07', 0), potion('flask_swirl_02', 37), potion('flask_swirl_06', 0)], { durationMs: 480, gainDb: 0, pitch: [-1, 1], fadeInMs: 1, fadeOutMs: 160 }),
      all([potion('flask_swirl_09', 0), potion('flask_swirl_04', 24), potion('flask_swirl_08', 2)], { atMs: [250, 320], durationMs: 440, gainDb: -2, pitch: [0, 2], fadeInMs: 4, fadeOutMs: 180 }),
      all([potion('glass_flask_slosh_10', 36), potion('glass_flask_slosh_03', 41)], { atMs: [30, 80], durationMs: 480, gainDb: -8, fadeInMs: 3, fadeOutMs: 200 }),
    ],
  ] },
  'boots-on': { designs: [
    // The foot slides in and the heel stamps down.
    [
      all([boot('trekking_boot_05', 160), boot('trekking_boot_05', 230)], { durationMs: 330, gainDb: -5, fadeInMs: 2, fadeOutMs: 100 }),
      all([boot('trekking_boot_02', 305)], { atMs: [285, 330], durationMs: 220, gainDb: 0, pitch: [-1, 1], fadeOutMs: 130 }),
      all([boot('boot_on_concrete_04', 66), boot('boot_on_concrete_09', 4)], { atMs: [285, 330], durationMs: 210, gainDb: -8, highpassHz: 110, fadeOutMs: 120 }),
    ],
    // A heavy boot: the heel goes down and the buckles are cranked tight.
    [
      all([boot('buckled_boot_03', 4), boot('buckled_boot_04', 48), boot('buckled_boot_05', 4)], { atMs: [170, 210], durationMs: 560, gainDb: 0, pitch: [-1, 1], fadeOutMs: 170 }),
      all([boot('boot_on_concrete_08', 4), boot('trekking_boot_02', 305)], { atMs: 0, durationMs: 230, gainDb: 0, highpassHz: 90, fadeOutMs: 110 }),
      all([boot('trekking_boot_04', 190), boot('trekking_boot_09', 70)], { atMs: [30, 60], durationMs: 240, gainDb: -7, highpassHz: 120, fadeInMs: 4, fadeOutMs: 90 }),
    ],
    // Two stamps to settle the heel, with the laces rattling.
    [
      all([boot('trekking_boot_10', 75)], { durationMs: 300, gainDb: 0, pitch: [-0.5, 1.5], highpassHz: 90, fadeInMs: 2, fadeOutMs: 150 }),
      all([boot('trekking_boot_07', 200), boot('trekking_boot_06', 45)], { atMs: [150, 200], durationMs: 480, gainDb: -7, fadeInMs: 6, fadeOutMs: 150 }),
      all([boot('boot_on_concrete_08', 4), boot('trekking_boot_03', 88)], { atMs: [470, 530], durationMs: 200, gainDb: -2, highpassHz: 90, fadeOutMs: 120 }),
    ],
    // A stiff boot knocks on the floor as the foot goes in, then the laces are pulled tight.
    [
      all([boot('boot_on_concrete_01', 4)], { durationMs: 330, gainDb: 0, pitch: [-1, 1], highpassHz: 80, fadeOutMs: 150 }),
      all([boot('trekking_boot_05', 420), boot('trekking_boot_08', 4)], { atMs: [220, 280], durationMs: 600, gainDb: -4, fadeInMs: 4, fadeOutMs: 160 }),
    ],
  ] },
  'fishing-cast': { designs: [
    // The rod whips forward and the line flies off the reel.
    [
      all([fishing('rod_swish_04', 36), fishing('rod_swish_06', 135)], { durationMs: 260, gainDb: 0, pitch: [-1, 1], fadeInMs: 1, fadeOutMs: 110 }),
      all([fishing('rod_whip_01', 300), fishing('rod_whip_01', 240)], { atMs: [70, 100], durationMs: 420, gainDb: -10, pitch: [2, 5], highpassHz: 900, fadeInMs: 30, fadeOutMs: 260 }),
    ],
    // A longer rod: one deep swing and the line sings out after it.
    [
      all([fishing('rod_whip_01', 28)], { durationMs: 560, gainDb: -4, pitch: [-1, 2], highpassHz: 120, fadeInMs: 6, fadeOutMs: 240 }),
      all([fishing('rod_swish_01', 21), fishing('rod_swish_02', 11)], { atMs: [40, 80], durationMs: 200, gainDb: 0, pitch: [-2, 0], fadeInMs: 2, fadeOutMs: 100 }),
    ],
    // Back, then forward: a small flick and the real cast.
    [
      all([fishing('rod_swish_03', 4), fishing('rod_swish_02', 11)], { durationMs: 230, gainDb: -5, pitch: [-2, 0], fadeInMs: 1, fadeOutMs: 100 }),
      all([fishing('rod_swish_05', 150), fishing('rod_swish_06', 128)], { atMs: [185, 215], durationMs: 300, gainDb: 0, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 130 }),
      all([fishing('rod_whip_01', 260)], { atMs: [290, 330], durationMs: 420, gainDb: -11, pitch: [3, 5], highpassHz: 900, fadeInMs: 30, fadeOutMs: 250 }),
    ],
  ] },
  'torch-burn': { loopMs: 8000, designs: [
    // An oily rag on a stick: a small fluttering flame with a light crackle.
    [
      [torch('fuel_fire_01', [100, 800]), torch('fuel_fire_02', [50, 800])].map(layer => ({ ...layer, durationMs: 9050, gainDb: 0, highpassHz: 110, fadeInMs: 20, fadeOutMs: 20 })),
      [torch('small_fire_crackle_02', [200, 1000]), torch('small_fire_crackle_01', [100, 600])].map(layer => ({ ...layer, durationMs: 9050, gainDb: -7, highpassHz: 400, fadeInMs: 20, fadeOutMs: 20 })),
    ],
    // Resin wood: fine, quick crackling over a low flame.
    [
      [torch('small_fire_crackle_02', [200, 1000]), torch('small_fire_crackle_01', [100, 600])].map(layer => ({ ...layer, durationMs: 9050, gainDb: 0, highpassHz: 60, fadeInMs: 20, fadeOutMs: 20 })),
      [fire('roaring_log_fire_01', [900, 3500])].map(layer => ({ ...layer, durationMs: 9050, gainDb: -9, highpassHz: 90, lowpassHz: 1400, fadeInMs: 20, fadeOutMs: 20 })),
    ],
    // Dry twigs bound together, burning fast in the open.
    [
      [torch('brushwood_fire_01', [190, 400]), torch('brushwood_fire_02', [300, 700])].map(layer => ({ ...layer, durationMs: 9050, gainDb: 0, highpassHz: 80, fadeInMs: 20, fadeOutMs: 20 })),
      [fire('pine_log_fire_01', [0, 2000]), fire('pine_log_fire_01', [3500, 5500])].map(layer => ({ ...layer, durationMs: 9050, gainDb: -2, highpassHz: 160, fadeInMs: 20, fadeOutMs: 20 })),
    ],
  ] },
  'fishing-reel': { designs: [
    // A few clicks, then the handle spins up and winds.
    [
      all([fishing('rod_reel_wind_01', 23)], { durationMs: 45, gainDb: 0, fadeOutMs: 20 }),
      all([fishing('rod_reel_wind_01', 23), fishing('rod_reel_wind_02', 2)], { durationMs: 1060, gainDb: -8, pitch: [-1, 0.5], fadeOutMs: 160 }),
      all([fishing('spinning_reel_01', 440), fishing('spinning_reel_01', 1320)], { atMs: [180, 230], durationMs: 800, gainDb: -6, fadeInMs: 30, fadeOutMs: 200 }),
    ],
    // The clicker is on: the pawl ticks over the gear, faster and then slower.
    [
      all([fishing('clicking_reel_04', 4), fishing('clicking_reel_03', 0), fishing('clicking_reel_02', 120)], { durationMs: 1000, gainDb: 0, pitch: [-1, 0.5], highpassHz: 160, fadeOutMs: 70 }),
      all([fishing('spinning_reel_01', 5), fishing('spinning_reel_01', 880)], { atMs: [0, 20], durationMs: 980, gainDb: -4, fadeInMs: 4, fadeOutMs: 160 }),
    ],
    // A fly reel ratchets in line, turn after turn.
    [
      all([fishing('fly_reel_slow_01', 3), fishing('fly_reel_slow_02', 1)], { durationMs: 1150, gainDb: 0, pitch: [-1.5, 0.5], fadeOutMs: 90 }),
      all([fishing('spinning_reel_01', 880), fishing('spinning_reel_01', 5)], { atMs: [0, 20], durationMs: 1100, gainDb: -7, fadeOutMs: 120 }),
    ],
  ] },
  'plastic-bag-rustle': { designs: [
    // A hand grabs a grocery bag and lifts it.
    [
      all([bag('grocery_bag_rustle_02', 3), bag('grocery_bag_rustle_05', 3), bag('grocery_bag_rustle_04', 42)], { durationMs: 480, gainDb: 0, pitch: [-0.8, 0.8], fadeOutMs: 140 }),
      all([bag('grocery_bag_rustle_07', 3), bag('grocery_bag_rustle_08', 3)], { atMs: [180, 260], durationMs: 330, gainDb: -4, fadeInMs: 4, fadeOutMs: 150 }),
    ],
    // One quick, sharp snatch at a thin bag.
    [
      all([bag('bread_bag_grab_06', 3), bag('bread_bag_grab_03', 32), bag('bread_bag_grab_05', 84)], { durationMs: 270, gainDb: 0, pitch: [0, 1.5], fadeOutMs: 110 }),
      all([bag('grocery_bag_rustle_06', 3), bag('grocery_bag_rustle_01', 3)], { atMs: 0, durationMs: 200, gainDb: -9, pitch: [1, 2], fadeOutMs: 100 }),
    ],
    // A stiff bag is slowly crumpled: single loud crackles.
    [
      all([bag('bag_rustle_01', 139), bag('bag_rustle_02', 820), bag('bag_rustle_02', 20)], { durationMs: 950, gainDb: 0, pitch: [-2, 0], fadeOutMs: 220 }),
      all([bag('bread_bag_grab_04', 190), bag('bread_bag_grab_02', 90)], { atMs: [420, 500], durationMs: 420, gainDb: -4, fadeInMs: 4, fadeOutMs: 180 }),
    ],
  ] },
  'cardboard-box-open': { designs: [
    // The tuck flap of a small carton pops free.
    [
      all([cardboard('small_carton_open_01', 4), cardboard('small_carton_open_04', 18)], { durationMs: 480, gainDb: 0, pitch: [-1, 1], fadeOutMs: 150 }),
      all([cardboard('small_carton_open_05', 180), cardboard('small_carton_open_02', 330), cardboard('small_carton_open_03', 380)], { atMs: [240, 300], durationMs: 400, gainDb: -2, fadeInMs: 4, fadeOutMs: 160 }),
    ],
    // One rough pull on the lid of a taped delivery box.
    [
      all([cardboard('delivery_box_open_02', 20), cardboard('delivery_box_open_01', 676), cardboard('delivery_box_open_04', 88)], { durationMs: 460, gainDb: 0, pitch: [-0.5, 1], highpassHz: 170, fadeInMs: 2, fadeOutMs: 130 }),
      all([cardboard('small_box_open_03', 104), cardboard('small_carton_open_05', 142)], { atMs: [20, 60], durationMs: 480, gainDb: -3, fadeInMs: 2, fadeOutMs: 160 }),
    ],
    // Interlocked flaps are bent apart and spring back.
    [
      all([cardboard('small_box_open_02', 130), cardboard('small_box_open_01', 520), cardboard('small_box_open_03', 445)], { durationMs: 420, gainDb: -3, pitch: [-1.5, 1], highpassHz: 90, fadeInMs: 2, fadeOutMs: 120 }),
      all([cardboard('delivery_box_open_03', 10), cardboard('small_carton_open_03', 380), cardboard('small_carton_open_02', 330)], { atMs: [170, 230], durationMs: 330, gainDb: 0, fadeInMs: 3, fadeOutMs: 130 }),
    ],
  ] },
  'book-open': { designs: [
    // The cover of a thick hardcover swings over and the spine creaks.
    [
      all([book('thick_hardcover_open_01', 203), book('thick_hardcover_open_01', 928)], { durationMs: 700, gainDb: 0, pitch: [-0.7, 0.7], highpassHz: 80, fadeInMs: 2, fadeOutMs: 200 }),
      all([book('big_bible_open_02', 88), book('big_bible_open_01', 204), book('big_bible_open_06', 54)], { atMs: [90, 150], durationMs: 480, gainDb: -6, highpassHz: 120, fadeInMs: 4, fadeOutMs: 180 }),
    ],
    // A small old book: a dry flick of the cover and a soft run of pages.
    [
      all([book('small_old_book_open_01', 145), book('small_old_book_open_01', 40)], { durationMs: 560, gainDb: 0, pitch: [-1, 1], highpassHz: 110, fadeInMs: 2, fadeOutMs: 160 }),
      all([book('book_open_studio_03', 19), book('book_open_studio_02', 36)], { atMs: 0, durationMs: 220, gainDb: -7, highpassHz: 120, fadeOutMs: 110 }),
    ],
    // A huge volume falls open and its heavy pages settle.
    [
      all([book('huge_book_open_01', 553)], { durationMs: 820, gainDb: 0, pitch: [-1, 0.5], highpassHz: 70, fadeInMs: 2, fadeOutMs: 220 }),
      all([book('hardcover_open_03', 212), book('hardcover_open_05', 270), book('hardcover_open_01', 29)], { atMs: [60, 130], durationMs: 560, gainDb: -7, highpassHz: 110, fadeInMs: 4, fadeOutMs: 200 }),
    ],
    // An old stiff binding cracks as it is opened.
    [
      all([book('old_binding_open_01', 842), book('old_binding_open_01', 1090)], { durationMs: 760, gainDb: 0, pitch: [-0.7, 0.7], highpassHz: 80, fadeInMs: 2, fadeOutMs: 200 }),
      all([book('big_bible_open_05', 140), book('big_bible_open_02', 88)], { atMs: [0, 10], durationMs: 520, gainDb: 0, highpassHz: 120, fadeInMs: 3, fadeOutMs: 200 }),
    ],
  ] },
  'paper-slide': { designs: [
    // A sheet is flicked across the desk.
    [
      all([sheet('paper_on_desk_01', 34), sheet('paper_on_desk_08', 162)], { durationMs: 260, gainDb: 0, pitch: [-1, 1], highpassHz: 120, fadeInMs: 1, fadeOutMs: 120 }),
      all([sheet('small_card_slide_01', 120), sheet('sheet_across_table_01', 200)], { atMs: [20, 50], durationMs: 280, gainDb: -12, fadeInMs: 20, fadeOutMs: 160 }),
    ],
    // An envelope is pushed over to someone and stops with a tap.
    [
      all([envelope('envelope_on_desk_01', 84)], { durationMs: 400, gainDb: 0, pitch: [-1.5, 1], fadeInMs: 3, fadeOutMs: 90 }),
      all([sheet('paper_on_desk_08', 354), sheet('paper_on_desk_09', 570), sheet('paper_on_desk_02', 758)], { atMs: [225, 275], durationMs: 90, gainDb: -2, highpassHz: 120, fadeInMs: 1, fadeOutMs: 50 }),
    ],
    // Stiff paper is dragged back in two short pulls.
    [
      all([sheet('paper_on_desk_07', 138), sheet('paper_on_desk_06', 52), sheet('paper_on_desk_02', 4)], { durationMs: 450, gainDb: 0, pitch: [-1, 1], highpassHz: 120, fadeInMs: 2, fadeOutMs: 100 }),
      all([sheet('sheet_across_table_01', 320)], { atMs: [100, 150], durationMs: 300, gainDb: -13, fadeInMs: 20, fadeOutMs: 60 }),
    ],
  ] },
  'book-drop': { designs: [
    // A hardcover slaps flat on the floor.
    [
      all([book('book_drop_c_01', 37)], { durationMs: 250, gainDb: 0, pitch: [-1.5, 0.5], fadeInMs: 1, fadeOutMs: 130 }),
      all([book('heavy_book_drop_01', 5), book('heavy_book_drop_02', 8), book('heavy_book_drop_05', 97)], { atMs: 0, durationMs: 240, gainDb: -8, highpassHz: 70, fadeOutMs: 130 }),
      all([book('big_bible_open_03', 98), book('book_open_studio_02', 38), book('book_open_studio_03', 20)], { atMs: [70, 120], durationMs: 160, gainDb: -13, fadeOutMs: 90 }),
    ],
    // It lands on its spine and falls over onto the cover.
    [
      all([book('book_drop_a_01', 21)], { durationMs: 220, gainDb: 0, pitch: [-1, 1], highpassHz: 60, fadeInMs: 1, fadeOutMs: 120 }),
      all([book('book_drop_c_01', 42), book('heavy_book_drop_03', 56)], { atMs: [115, 150], durationMs: 200, gainDb: -7, fadeInMs: 1, fadeOutMs: 110 }),
      all([book('book_open_studio_02', 38), book('book_open_studio_03', 20)], { atMs: [125, 170], durationMs: 200, gainDb: -10, fadeOutMs: 110 }),
    ],
    // A thick old volume drops hard and its pages settle.
    [
      all([book('heavy_book_fall_01', 5)], { durationMs: 330, gainDb: 0, pitch: [-0.5, 1.5], highpassHz: 60, fadeOutMs: 180 }),
      all([book('book_drop_a_01', 28), book('book_drop_c_01', 42)], { atMs: 0, durationMs: 170, gainDb: -7, fadeInMs: 1, fadeOutMs: 100 }),
      all([book('small_old_book_open_01', 300), book('huge_book_open_01', 700)], { atMs: [80, 120], durationMs: 240, gainDb: -11, highpassHz: 200, fadeInMs: 6, fadeOutMs: 130 }),
    ],
  ] },
  'pen-write': { designs: [
    // A few quick words on a pad.
    [
      all([pen('writing_pen_b_01', 4), pen('writing_pen_b_03', 8), pen('writing_pen_b_05', 14), pen('writing_pen_b_02', 24)], { durationMs: 580, gainDb: 0, pitch: [-0.7, 0.7], highpassHz: 80, fadeInMs: 2, fadeOutMs: 80 }),
      all([pen('writing_pen_a_02', 40), pen('writing_pen_b_06', 100), pen('writing_pen_b_04', 5)], { atMs: [470, 520], durationMs: 430, gainDb: -1, highpassHz: 80, fadeInMs: 3, fadeOutMs: 130 }),
    ],
    // One tick and a long confident stroke: a check mark or a signature.
    [
      all([pen('ballpen_check_03', 146), pen('ballpen_check_04', 147), pen('ballpen_check_02', 44), pen('ballpen_check_01', 50)], { durationMs: 440, gainDb: -3, pitch: [-1, 1.5], highpassHz: 260, fadeInMs: 1, fadeOutMs: 110 }),
      all([pen('ink_pen_hard_desk_05', 7), pen('ink_pen_hard_desk_05', 477)], { atMs: 0, durationMs: 130, gainDb: 0, highpassHz: 200, fadeOutMs: 70 }),
    ],
    // A quill scratches across parchment.
    [
      all([pen('quill_on_parchment_01', 60), pen('quill_on_parchment_04', 46), pen('quill_on_parchment_02', 32)], { durationMs: 700, gainDb: 0, highpassHz: 260, fadeInMs: 2, fadeOutMs: 160 }),
      all([pen('quill_on_parchment_07', 380), pen('quill_on_parchment_01', 520)], { atMs: [440, 510], durationMs: 480, gainDb: 0, highpassHz: 260, fadeInMs: 20, fadeOutMs: 180 }),
      all([pen('writing_pen_a_01', 14), pen('writing_pen_a_03', 36)], { atMs: 0, durationMs: 60, gainDb: -4, highpassHz: 300, fadeOutMs: 40 }),
    ],
    // Fast notes with a hard nib that taps the desk.
    [
      all([pen('ink_pen_hard_desk_01', 28), pen('ink_pen_hard_desk_01', 300), pen('ink_pen_hard_desk_02', 40)], { durationMs: 900, gainDb: 0, highpassHz: 140, fadeInMs: 2, fadeOutMs: 140 }),
      all([pen('writing_pen_a_01', 14), pen('writing_pen_a_04', 10)], { atMs: [0, 30], durationMs: 420, gainDb: -6, highpassHz: 160, fadeInMs: 2, fadeOutMs: 160 }),
    ],
  ] },
  'candle-blow-out': { designs: [
    // One sharp puff and the flame is gone.
    [
      all([candle('match_puff_01', 4)], { durationMs: 185, gainDb: 0, pitch: [-1.5, 1], highpassHz: 160, lowpassHz: 13000, fadeInMs: 1, fadeOutMs: 70 }),
      all([candle('candle_out_flutter_03', 8), candle('candle_out_flutter_02', 118)], { atMs: [0, 20], durationMs: 340, gainDb: -7, highpassHz: 110, fadeInMs: 4, fadeOutMs: 190 }),
    ],
    // A soft breath, and the flame flutters before it dies.
    [
      all([candle('candle_puff_01', 22), candle('candle_puff_quick_01', 8), candle('blow_out_soft_01', 28)], { durationMs: 280, gainDb: 0, pitch: [-0.5, 1.5], highpassHz: 240, fadeInMs: 4, fadeOutMs: 110 }),
      all([candle('candle_out_flutter_01', 150), candle('candle_out_flutter_04', 18)], { atMs: [40, 90], durationMs: 420, gainDb: -6, highpassHz: 110, fadeInMs: 8, fadeOutMs: 200 }),
    ],
    // A longer breath that crackles in the wick and trails off.
    [
      all([candle('blow_out_01', 141)], { durationMs: 540, gainDb: 0, pitch: [-1, 1], highpassHz: 130, fadeInMs: 2, fadeOutMs: 220 }),
      all([candle('candle_out_flutter_02', 118), candle('candle_out_flutter_03', 8)], { atMs: [0, 15], durationMs: 420, gainDb: -8, highpassHz: 110, fadeInMs: 4, fadeOutMs: 200 }),
    ],
  ] },
  'pencil-write': { designs: [
    // A few letters on paper, close by.
    [
      all([pencil('writing_pencil_a_03', 4), pencil('writing_pencil_a_05', 10), pencil('writing_pencil_a_01', 34)], { durationMs: 660, gainDb: 0, pitch: [-0.7, 0.7], highpassHz: 80, fadeInMs: 2, fadeOutMs: 110 }),
      all([pencil('writing_pencil_a_02', 4), pencil('writing_pencil_a_04', 8)], { atMs: [590, 640], durationMs: 380, gainDb: -1, highpassHz: 80, fadeInMs: 3, fadeOutMs: 130 }),
    ],
    // Fast scribbling back and forth to shade something in.
    [
      all([pencil('sharp_pencil_scribble_01', 42)], { durationMs: 460, gainDb: 0, pitch: [-1, 1], highpassHz: 90, fadeInMs: 1, fadeOutMs: 90 }),
      all([pencil('pencil_on_card_04', 4), pencil('pencil_on_card_03', 690)], { atMs: [380, 430], durationMs: 400, gainDb: -3, highpassHz: 100, fadeInMs: 12, fadeOutMs: 140 }),
    ],
    // One word in light, quick strokes.
    [
      all([pencil('writing_pencil_b_02', 14), pencil('writing_pencil_b_01', 60), pencil('writing_pencil_b_03', 6)], { durationMs: 340, gainDb: 0, pitch: [-1, 1], highpassHz: 80, fadeInMs: 2, fadeOutMs: 90 }),
      all([pencil('writing_pencil_b_04', 240), pencil('writing_pencil_b_04', 8)], { atMs: [290, 340], durationMs: 300, gainDb: -2, highpassHz: 80, fadeInMs: 6, fadeOutMs: 110 }),
    ],
    // A soft, blunt pencil marks a piece of card.
    [
      all([pencil('pencil_on_card_01', 412), pencil('pencil_on_card_01', 12), pencil('pencil_on_card_02', 6)], { durationMs: 460, gainDb: 0, pitch: [-1.5, 0.5], highpassHz: 90, fadeInMs: 2, fadeOutMs: 110 }),
      all([pencil('light_pencil_02', 196), pencil('light_pencil_02', 486)], { atMs: [30, 70], durationMs: 400, gainDb: -9, highpassHz: 400, fadeInMs: 3, fadeOutMs: 140 }),
    ],
  ] },
  'flag-flap': { loopMs: 8000, designs: [
    // A nylon flag in a hard wind, rippling and snapping.
    [
      [flag('wind_flap_01', [0, 300])].map(layer => ({ ...layer, durationMs: 9050, gainDb: 0, highpassHz: 160, pan: -0.25, fadeInMs: 20, fadeOutMs: 20 })),
      [flag('wind_flap_03', [0, 350])].map(layer => ({ ...layer, durationMs: 9050, gainDb: 0, highpassHz: 160, pitch: 1, pan: 0.25, fadeInMs: 20, fadeOutMs: 20 })),
    ],
    // A flag on a metal mast: the rope knocks against the pole with every gust.
    [
      [flag('flag_on_mast_01', [0, 900]), flag('flag_on_mast_02', [0, 900])].map(layer => ({ ...layer, durationMs: 9050, gainDb: 0, highpassHz: 150, fadeInMs: 20, fadeOutMs: 20 })),
    ],
    // A big heavy flag beats slowly.
    [
      [flag('flag_in_gusts_01', 0)].map(layer => ({ ...layer, durationMs: 9100, pitch: -1, gainDb: 0, highpassHz: 90, fadeInMs: 20, fadeOutMs: 20 })),
      [flag('wind_flap_01', [350, 450])].map(layer => ({ ...layer, durationMs: 9050, gainDb: -9, pitch: -2.5, highpassHz: 110, fadeInMs: 20, fadeOutMs: 20 })),
    ],
  ] },
  'bandage-wrap': { designs: [
    // A strip of cloth is torn off and wound around twice.
    [
      all([bandage('cloth_rip_02', 100), bandage('cloth_rip_05', 126), bandage('cloth_rip_03', 12)], { durationMs: 270, gainDb: 0, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 90 }),
      all([cape('fabric_flap_02', 9), cape('fabric_flap_03', 24), cape('fabric_flap_05', 40)], { atMs: [225, 255], durationMs: 230, gainDb: -6, highpassHz: 160, fadeInMs: 3, fadeOutMs: 100 }),
      all([cape('fabric_flap_01', 98), cape('fabric_flap_04', 80), cape('fabric_flap_06', 90)], { atMs: [440, 500], durationMs: 260, gainDb: -8, highpassHz: 160, fadeInMs: 3, fadeOutMs: 130 }),
    ],
    // The wrapper crackles open and the dressing is pressed on.
    [
      all([bandage('plaster_unwrap_03', 134), bandage('plaster_unwrap_03', 345)], { durationMs: 640, gainDb: 0, pitch: [-1, 1], fadeInMs: 2, fadeOutMs: 180 }),
      all([cape('fabric_flap_03', 24), cape('fabric_flap_01', 98)], { atMs: [560, 620], durationMs: 260, gainDb: -4, highpassHz: 160, fadeInMs: 3, fadeOutMs: 130 }),
      all([bandage('plaster_peel_06', 48), bandage('plaster_peel_05', 5)], { atMs: 0, durationMs: 240, gainDb: -5, fadeInMs: 1, fadeOutMs: 100 }),
    ],
    // One quick rip, a tug, and the end is tucked in.
    [
      all([bandage('cloth_rip_fast_01', 1)], { durationMs: 250, gainDb: 0, pitch: [-1.5, 1], highpassHz: 90, fadeInMs: 1, fadeOutMs: 120 }),
      all([cape('fabric_flap_04', 80), cape('fabric_flap_01', 98), cape('fabric_flap_05', 40)], { atMs: [170, 210], durationMs: 240, gainDb: -8, highpassHz: 160, fadeInMs: 3, fadeOutMs: 110 }),
      all([cape('fabric_flap_02', 9), cape('fabric_flap_06', 90), cape('fabric_flap_03', 24)], { atMs: [380, 440], durationMs: 240, gainDb: -10, highpassHz: 160, fadeInMs: 3, fadeOutMs: 130 }),
    ],
    // The sticky backing is peeled off and the bandage pulled tight.
    [
      all([bandage('plaster_peel_01', 9)], { durationMs: 420, gainDb: 0, pitch: [-1, 1], fadeInMs: 1, fadeOutMs: 160 }),
      all([bandage('plaster_peel_03', 262), bandage('plaster_peel_02', 216)], { atMs: [170, 220], durationMs: 300, gainDb: 0, fadeInMs: 10, fadeOutMs: 120 }),
      all([cape('fabric_flap_04', 80), cape('fabric_flap_02', 9)], { atMs: [440, 490], durationMs: 240, gainDb: -9, highpassHz: 160, fadeInMs: 3, fadeOutMs: 130 }),
    ],
  ] },
};
