// Places. Every loop is one or two real recordings of that place, heard for ten seconds at their natural pitch.
// Each layer plays 11 s and its end folds over the start.

// How far the loudest moment of each take stands over its usual level, less 20 dB.
// Adding it back brings every place to the same loudness and keeps left and right even.
const LIFT = {
  'airport/airport_terminal': [-3.2, -1.6], 'airport/gate_lounge': [-1.2, -3.6], 'airport/waiting_lounge': [-5.1, -4.9], 'arena/indoor_roar': [-6.4],
  'arena/lucha_crowd': [-5.4, -0.6], 'arena/wrestling_gym': [-3.3], 'basement/boiler_room': [-5.8, -4.9], 'basement/cellar_rumble': [-8.3, -7.9],
  'basement/cycling_hum': [-9.2], 'blacksmith/coal_forge': [12.5, 13.2], 'blacksmith/hammer_steady': [25.6], 'blacksmith/hammer_threes': [26.1, 24.3],
  'cafe/coffee_shop': [-5.4, -4.8], 'cafe/cups_and_talk': [-4.9, -4.2], 'cafe/portuguese_cafe': [-1.9, -3], 'castle/castle_steps': [-3.4, -4.2],
  'castle/great_stone_hall': [-6.8, -4.7], 'cave/cave_river': [2.3], 'cave/great_cavern': [2.4, 3.2], 'cave/wet_cave': [-3.6, -1.8],
  'church/cathedral_visitors': [-5, 1.7], 'church/speyer_cathedral': [-3, -3.4], 'church/worms_cathedral': [-5.4, -2],
  'city-night/far_traffic': [-5.1, -1.5], 'city-night/townhouse_window': [-5.9, -4.7], 'city-night/urban_balcony': [-7, -7],
  'construction/demolition': [-1.1, -2.6], 'construction/knocking_walls': [-5.9, -7.6], 'construction/trucks': [-6.8, -5.6],
  'dungeon/leaking_vault': [1.7, 4.3], 'dungeon/vault_drops': [39.9], 'factory/heavy_machines': [-6.7], 'factory/steam_presses': [-4.4, -3.9],
  'factory/workshop_hum': [-3.8, -6.7], 'graveyard/cemetery_wind': [-4.4, -3.9], 'graveyard/crows_in_wind': [-2.6, -0.2],
  'graveyard/far_crows': [6.2], 'harbor/fishing_harbor': [-6, -4.4], 'harbor/harbor_gulls': [-4.6, -5.1], 'harbor/marina_rigging': [-2.1, -5.6],
  'highway/autobahn': [-4.8, -3.9], 'highway/motorway': [-5.8, -5.1], 'highway/overpass': [-2.1, -2.8], 'hospital/hospital_hall': [-1.4],
  'hospital/hospital_ward': [-5.3, -6.2], 'hospital/night_corridor': [-5.2, -7.5], 'library/pencil_writing': [4.1],
  'library/reading_hall': [-8.2, -8], 'library/study_room': [-8.3], 'library/university_library': [-4.8, -3.4], 'market/covered_market': [-5, -3.5],
  'market/meat_market': [-4, -5.1], 'market/street_market': [-3.2, -2.5], 'mine/drips_and_fan': [5.3, 7.2], 'mine/main_fan': [-7.5],
  'mine/tunnel_fan': [-6.7, -6.5], 'office/open_office': [-4.9, -5.7], 'office/reception_desk': [-7.9, -4.3], 'office/typing_room': [-5.3, -2],
  'old-house/attic_wind': [-7, -5.6], 'old-house/creaky_cabin': [-5, -4.6], 'parking/cars_below': [-2.2, -4.4], 'parking/dripping_garage': [1.3, 0.2],
  'parking/garage_fans': [-6.8], 'playground/courtyard_shouts': [-2], 'playground/nursery_garden': [-3.3, 4.6],
  'playground/school_break': [-1.3, 3.7], 'pool/leisure_pool': [-6.6, -5.6], 'pool/pool_splashes': [-0.4], 'pool/summer_pool': [-4.4, -0.7],
  'restaurant/bistro_families': [-4.7, -3.1], 'restaurant/dining_room': [-4, -4.1], 'restaurant/quiet_dinner': [-3, -3.8],
  'rooftop/city_haze': [-6.4, -5], 'rooftop/skyline_birds': [-5.2, -4.4], 'rooftop/sunset_roofs': [-7.5, -5.2], 'room/apartment_room': [-8.8],
  'room/heated_room': [-8.1], 'room/hotel_morning': [4.2], 'room/trailer_room': [-7.8], 'school/busy_hallway': [-4.5, -2.2],
  'school/gym_hallway': [-3.2, -1.7], 'school/school_lockers': [-1.3, -3.8], 'sewer/drain_trickle': [-0.5, -0.5], 'sewer/storm_drain_deep': [-7.8],
  'sewer/storm_drain_thaw': [-3.4, -2.9], 'ship-cabin/engine_cabin': [-7.6, -8.1], 'ship-cabin/hull_slosh': [2.6, 2.8],
  'ship-cabin/tight_passage': [-3.8, -3.5], 'stadium/big_arena': [-4, -5.8], 'stadium/match_crowd': [-3.6], 'stadium/soccer_stand': [-3.8, -3.2],
  'station/amtrak_hall': [-6.3, -2.1], 'station/station_hall': [1.5, -3.9], 'station/vienna_station': [-5.3, -5.6],
  'street/german_street': [-6.3, -5.6], 'street/havana_street': [-5.4, -5.3], 'street/shopping_street': [-6.2, -6], 'tavern/czech_pub': [-3.7, -1.9],
  'tavern/pub_night': [-3.4, -4.2], 'tavern/tavern_laughter': [-2.4, -1], 'traffic/boulevard_mopeds': [-3.2, -5.7],
  'traffic/paris_ring': [-4.5, -4.4], 'traffic/trucks_boulevard': [-6.7, -6.3],
};
const part = (id, take, db, options) => ({
  source: `cc0/places-${id}_0${take}.flac`, startMs: 0, durationMs: 11050, fadeInMs: 20, fadeOutMs: 20, highpassHz: 60,
  gainDb: +(LIFT[id][take - 1] + db).toFixed(1), ...options,
});
// The place from both sides: two moments of the same recording, left and right.
const wide = (id, db = 0, options) => [[part(id, 1, db, { pan: -0.7, ...options })], [part(id, 2, db, { pan: 0.7, ...options })]];
// A small room or a single machine, in the middle.
const one = (id, db = 0, options) => [[part(id, 1, db, options)]];

// Beds from other packs: the same length and edges as every place.
const BED = { startMs: 0, durationMs: 11050, fadeInMs: 20, fadeOutMs: 20, highpassHz: 60 };

export default {
  'tavern': { loopMs: 10000, designs: [
    // A tavern full of people laughing, glasses set down.
    [...wide('tavern/tavern_laughter')],
    // A Czech pub: cutlery and glasses over the talk.
    [...wide('tavern/czech_pub')],
    // A packed evening pub, one thick murmur.
    [...wide('tavern/pub_night')],
  ] },
  'cafe': { loopMs: 10000, designs: [
    // Cups and saucers on the counter, quick talk.
    [...wide('cafe/portuguese_cafe')],
    // A half-full coffee shop, talk at the next tables.
    [...wide('cafe/coffee_shop')],
    // A quiet cafe, a spoon now and then.
    [...wide('cafe/cups_and_talk')],
  ] },
  'restaurant': { loopMs: 10000, designs: [
    // A busy dining room at dinner time.
    [...wide('restaurant/dining_room')],
    // Families eating, plates and forks.
    [...wide('restaurant/bistro_families')],
    // A calmer room with a few tables talking.
    [...wide('restaurant/quiet_dinner')],
  ] },
  'market': { loopMs: 10000, designs: [
    // Stalls in the open, bags and boxes handled.
    [...wide('market/street_market')],
    // A covered market hall with people passing.
    [...wide('market/covered_market')],
    // A meat market, sellers calling through the hall.
    [...wide('market/meat_market')],
  ] },
  'traffic': { loopMs: 10000, designs: [
    // A wide street with mopeds and cars close by.
    [...wide('traffic/boulevard_mopeds')],
    // Trucks and buses rolling past.
    [...wide('traffic/trucks_boulevard')],
    // A Paris ring road junction, a brake squeals far off.
    [...wide('traffic/paris_ring')],
  ] },
  'highway': { loopMs: 10000, designs: [
    // Cars rushing by at speed.
    [...wide('highway/autobahn')],
    // A motorway heard from the verge.
    [...wide('highway/motorway')],
    // Under an overpass, one car after another.
    [...wide('highway/overpass')],
  ] },
  'train-station': { loopMs: 10000, designs: [
    // Heels and suitcases crossing a big echoing hall.
    [...wide('station/station_hall')],
    // A grand waiting hall, voices far under the roof.
    [...wide('station/amtrak_hall')],
    // Steps and bags on the concourse.
    [...wide('station/vienna_station')],
  ] },
  'airport': { loopMs: 10000, designs: [
    // A busy terminal, people and bags moving.
    [...wide('airport/airport_terminal')],
    // A full waiting lounge before boarding.
    [...wide('airport/waiting_lounge')],
    // The seats at a quiet gate, low talk.
    [...wide('airport/gate_lounge')],
  ] },
  'school-hallway': { loopMs: 10000, designs: [
    // Lockers and steps, students talking down the hall.
    [...wide('school/school_lockers')],
    // Break time, the hallway full of voices.
    [...wide('school/busy_hallway')],
    // A hallway by the gym, voices echoing.
    [...wide('school/gym_hallway')],
  ] },
  'hospital': { loopMs: 10000, designs: [
    // Steps and low voices on the ward.
    [...wide('hospital/hospital_ward')],
    // A hall with strong ventilation, people walking by.
    [...one('hospital/hospital_hall')],
    // The corridor at night: air, a door far off, and the ward awake behind its doors.
    [...wide('hospital/night_corridor', 0, { lowpassHz: 4500 }), [part('hospital/hospital_ward', 1, -7, { lowpassHz: 1600, pan: 0.3 })]],
  ] },
  'factory': { loopMs: 10000, designs: [
    // Presses working, steam let off.
    [...wide('factory/steam_presses')],
    // A machine hall humming, metal moved about.
    [...wide('factory/workshop_hum')],
    // Heavy machines close by, an air hose.
    [...one('factory/heavy_machines')],
  ] },
  'sewer': { loopMs: 10000, designs: [
    // Water dribbling and dripping down a storm drain.
    [...wide('sewer/storm_drain_thaw')],
    // A thin stream running in a pipe.
    [...wide('sewer/drain_trickle')],
    // The low boom of the tunnel, the stream further off.
    [...one('sewer/storm_drain_deep'), [part('sewer/drain_trickle', 1, -9)]],
  ] },
  'harbor': { loopMs: 10000, designs: [
    // Gulls over the boats, water at the quay.
    [...wide('harbor/harbor_gulls')],
    // Ropes ticking on the masts of a marina.
    [...wide('harbor/marina_rigging')],
    // A small fishing harbour in the wind.
    [...wide('harbor/fishing_harbor')],
  ] },
  'ship-cabin': { loopMs: 10000, designs: [
    // Below deck: water slaps the hull and the wood works.
    [...wide('ship-cabin/hull_slosh')],
    // A narrow passage, the sea right behind the planks.
    [...wide('ship-cabin/tight_passage')],
    // The big cabin with the engine running.
    [...wide('ship-cabin/engine_cabin')],
  ] },
  'cave': { loopMs: 10000, designs: [
    // A huge cavern, drops landing far apart.
    [...wide('cave/great_cavern')],
    // Water running somewhere behind the drops.
    [...wide('cave/wet_cave')],
    // A little river echoing off the cave walls.
    [...one('cave/cave_river')],
  ] },
  'rooftop': { loopMs: 10000, designs: [
    // The whole city as one low haze.
    [...wide('rooftop/city_haze')],
    // Traffic below, birds and far voices.
    [...wide('rooftop/skyline_birds')],
    // Sunset over the roofs, neighbours and far cars.
    [...wide('rooftop/sunset_roofs')],
  ] },
  'city-street': { loopMs: 10000, designs: [
    // A shopping street full of people, steps and bicycles.
    [...wide('street/shopping_street')],
    // An old narrow street in Havana, neighbours and carts, voices off the walls.
    [...wide('street/havana_street')],
    // A German town centre in the afternoon, cups on a terrace.
    [...wide('street/german_street')],
  ] },
  'city-night': { loopMs: 10000, designs: [
    // A car goes by a few streets away, crickets in the yards.
    [...wide('city-night/far_traffic'),
      [{ ...BED, source: 'cc0/wild-bed-night/backyard_crickets_01.flac', gainDb: -19, pan: 0.3 }]],
    // Late at an open window: a car drives off, small noises in the street.
    [...wide('city-night/townhouse_window')],
    // A balcony over a big city on a warm night.
    [...wide('city-night/urban_balcony'),
      [{ ...BED, source: 'cc0/wild-bed-night/backyard_crickets_02.flac', gainDb: -22, pan: -0.4 }]],
  ] },
  'church': { loopMs: 10000, designs: [
    // Visitors walk and whisper under a high vault.
    [...wide('church/cathedral_visitors')],
    // Steps and a pew far down the nave.
    [...wide('church/speyer_cathedral')],
    // A nearly empty cathedral, a door booms somewhere.
    [...wide('church/worms_cathedral')],
  ] },
  'office': { loopMs: 10000, designs: [
    // Someone types without a break.
    [...wide('office/typing_room')],
    // An open office, colleagues talking across the desks.
    [...wide('office/open_office')],
    // The front desk, low talk under the air conditioning.
    [...wide('office/reception_desk')],
  ] },
  'stadium': { loopMs: 10000, designs: [
    // In the stand during a football match.
    [...wide('stadium/soccer_stand')],
    // Sixty thousand people in a big arena.
    [...wide('stadium/big_arena')],
    // The crowd before something happens, whistles far off.
    [...one('stadium/match_crowd')],
  ] },
  'arena-crowd': { loopMs: 10000, designs: [
    // A wrestling hall: shouting, whistling, stamping.
    [...wide('arena/lucha_crowd')],
    // A small gym screaming two fighters on.
    [...one('arena/wrestling_gym')],
    // A hall full of people roaring at once.
    [...one('arena/indoor_roar')],
  ] },
  'playground': { loopMs: 10000, designs: [
    // Break time, children running and calling.
    [...wide('playground/school_break')],
    // Small children in a garden, a bit further away.
    [...wide('playground/nursery_garden')],
    // A school courtyard, shrieks bouncing off the walls.
    [...one('playground/courtyard_shouts')],
  ] },
  'blacksmith-shop': { loopMs: 10000, designs: [
    // The smith strikes in threes and turns the iron, coals glowing.
    [[part('blacksmith/hammer_threes', 1, -LIFT['blacksmith/hammer_threes'][0]), part('blacksmith/hammer_threes', 2, -LIFT['blacksmith/hammer_threes'][1])],
      ...wide('blacksmith/coal_forge', -14)],
    // Quick steady blows on a small piece.
    [[part('blacksmith/hammer_steady', 1, -LIFT['blacksmith/hammer_steady'][0])], ...wide('blacksmith/coal_forge', -20)],
    // Beside the forge: coals snap, somebody taps at the anvil.
    [...wide('blacksmith/coal_forge'), ...[700, 1290, 1900, 4300, 4880, 5500, 6090, 8500].map((atMs, i) => [
      { source: `cc0/workshop-anvil/light_hammer_anvil_0${1 + i % 7}.flac`, startMs: 0, durationMs: 690, fadeOutMs: 300, atMs: [atMs - 40, atMs + 40], gainDb: [9, 12], pan: 0.35, highpassHz: 200 }])],
  ] },
  'graveyard': { loopMs: 10000, designs: [
    // Wind moves through the trees of an old cemetery.
    [...wide('graveyard/cemetery_wind')],
    // Crows and small birds behind the wind.
    [...wide('graveyard/crows_in_wind')],
    // Dry leaves blow over the paths, crows calling far off.
    [[{ ...BED, source: 'cc0/weather-wind-trees/wind_dry_leaves_01.flac', gainDb: -6.3, pan: -0.7 }],
      [{ ...BED, source: 'cc0/weather-wind-trees/wind_dry_leaves_02.flac', gainDb: -6.7, pan: 0.7 }], [part('graveyard/far_crows', 1, -14)]],
  ] },
  'construction-site': { loopMs: 10000, designs: [
    // Diggers pull a building down, rubble and glass.
    [...wide('construction/demolition')],
    // Trucks manoeuvre in the yard.
    [...wide('construction/trucks')],
    // Workers knock out walls a few floors away.
    [...wide('construction/knocking_walls')],
  ] },
  'old-house': { loopMs: 10000, designs: [
    // Old boards and beams creak in the wind.
    [...wide('old-house/creaky_cabin')],
    // A pendulum clock in the hall, wind around the attic.
    [[{ source: 'cc0/clockwork-clock-ticking/pendulum_wall_clock_ticking_01.flac', startMs: 96, durationMs: 11050, fadeInMs: 20, fadeOutMs: 20, pitch: 0.696, highpassHz: 140, gainDb: -2 }],
      ...wide('old-house/attic_wind', -12)],
    // Up in the attic: the wind leans on the roof.
    [...wide('old-house/attic_wind')],
  ] },
  'library': { loopMs: 10000, designs: [
    // A big reading hall: pages, a chair, steps between the shelves.
    [...wide('library/university_library')],
    // Whispers and a trolley across the hall.
    [...wide('library/reading_hall')],
    // A quiet study room, somebody writing with a pencil.
    [...one('library/study_room'), [part('library/pencil_writing', 1, -2, { pan: 0.3 })]],
  ] },
  'basement': { loopMs: 10000, designs: [
    // A boiler room with a leaking pipe.
    [...wide('basement/boiler_room', 0, { lowpassHz: 3200 })],
    // Machinery turning over behind the wall.
    [...one('basement/cycling_hum')],
    // A low cellar, pipes and an old lamp buzzing.
    [...wide('basement/cellar_rumble')],
  ] },
  'parking-garage': { loopMs: 10000, designs: [
    // Water drips from the ceiling of an underground garage.
    [...wide('parking/dripping_garage')],
    // Cars move on the level below.
    [...wide('parking/cars_below')],
    // Big fans pull the air out.
    [...one('parking/garage_fans'), [part('parking/dripping_garage', 1, -9, { pan: 0.4 })]],
  ] },
  'dungeon': { loopMs: 10000, designs: [
    // A wet stone vault, drops falling near and far.
    [...wide('dungeon/leaking_vault')],
    // A cold draught moans down the stairs, single drops echo.
    [[{ ...BED, source: 'cc0/weather-wind-hollow/wind_stairwell_low_01.flac', gainDb: -5.3, pan: -0.6 }],
      [{ ...BED, source: 'cc0/weather-wind-hollow/wind_stairwell_low_02.flac', gainDb: -6.1, pan: 0.6 }],
      [{ ...part('dungeon/vault_drops', 1, 0), gainDb: -9 }]],
    // A torch on the wall, a chain shifting in the dark.
    [[{ ...BED, source: 'cc0/weather-wind-hollow/wind_chimney_boom_01.flac', gainDb: -4.2 }],
      [{ ...BED, source: 'cc0/campfire/pine_log_fire_01.flac', gainDb: 1, pan: -0.4 }],
      ...[[1, 1700, -13], [4, 5200, -15], [3, 8100, -14]].map(([n, atMs, gainDb]) => [
        { source: `cc0/melee-chain/iron_chain_move_0${n}.flac`, startMs: 0, atMs: [atMs - 300, atMs + 300], durationMs: 800, fadeOutMs: 200, gainDb, pan: 0.5, highpassHz: 200, lowpassHz: 7000 }])],
  ] },
  'mine': { loopMs: 10000, designs: [
    // Drops fall fast around a droning fan.
    [...wide('mine/drips_and_fan', -3), [part('mine/tunnel_fan', 2, -8)]],
    // The main fan, and picks at the rock face far down the tunnel.
    [...one('mine/main_fan'), ...[900, 2050, 3240, 4390, 5530, 7600, 8790].map((atMs, i) => [
      { source: `cc0/pickaxe/pickaxe_strike_rock_wall_0${1 + i % 5}.flac`, startMs: 0, durationMs: 400, fadeOutMs: 200, atMs: [atMs - 60, atMs + 60], gainDb: [0, 3], pan: -0.4, highpassHz: 250, lowpassHz: 4500, echoTailDb: -14, echoTailMs: 900 }])],
    // A side tunnel: air moving, water dripping close by, one pick working somewhere below.
    [...wide('mine/tunnel_fan', -13), [{ ...part('dungeon/vault_drops', 1, 0, { pan: 0.35 }), gainDb: -15 }],
      ...[1500, 2900, 4350, 6700, 8150].map((atMs, i) => [
        { source: `cc0/pickaxe/pickaxe_strike_rock_wall_0${5 - i}.flac`, startMs: 0, durationMs: 400, fadeOutMs: 200, atMs: [atMs - 80, atMs + 80], gainDb: [-7, -4], pitch: -1.5, pan: 0.5, highpassHz: 250, lowpassHz: 2600, echoTailDb: -12, echoTailMs: 1100 }])],
  ] },
  'empty-room': { loopMs: 10000, designs: [
    // A quiet flat, the city far outside.
    [...one('room/apartment_room')],
    // A small thin-walled room near a road.
    [...one('room/trailer_room')],
    // A hotel room in the morning, birds behind closed windows.
    [...one('room/hotel_morning')],
    // The heating hums in the wall.
    [...one('room/heated_room')],
  ] },
  'castle-hall': { loopMs: 10000, designs: [
    // A vast stone hall, voices under the vault, a fire in the hearth.
    [...wide('castle/great_stone_hall'), [{ ...BED, source: 'cc0/campfire/dry_wood_fire_01.flac', gainDb: 4 }]],
    // An empty hall: the wind draws in the tall chimney over a big fire.
    [[{ ...BED, source: 'cc0/weather-wind-hollow/wind_chimney_hearth_01.flac', gainDb: -3.3, pan: -0.5 }],
      [{ ...BED, source: 'cc0/weather-wind-hollow/wind_chimney_hearth_01.flac', startMs: 3400, gainDb: -2.1, pan: 0.5 }],
      [{ ...BED, source: 'cc0/campfire/roaring_log_fire_01.flac', gainDb: 9 }]],
    // Steps over the flagstones of a real castle, low voices.
    [...wide('castle/castle_steps')],
  ] },
  'swimming-pool': { loopMs: 10000, designs: [
    // An indoor pool: water, shouts and the hall ringing.
    [...wide('pool/leisure_pool')],
    // Children splash about at the shallow end.
    [...one('pool/pool_splashes')],
    // A public pool outdoors on a summer afternoon.
    [...wide('pool/summer_pool')],
  ] },
};
