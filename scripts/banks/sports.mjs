// Sports, games and party sounds. Every design is led by its own recording; times in ms point just before the contact.
const rec = (id, startMs, options) => ({ source: `cc0/sports-${id}.flac`, startMs, ...options });
const lib = (id, startMs, options) => ({ source: `cc0/${id}.flac`, startMs, ...options });
const casino = (id, startMs, options) => ({ source: `kenney/casino/Audio/${id}.ogg`, startMs, ...options });
const all = (takes, options) => takes.map(take => ({ ...options, ...take }));
// The player's breath behind a blown noisemaker.
const breath = (from, to) => [rec('balloon/blow_a1', 85, { pitch: [0, 2], highpassHz: 2000, gainDb: [from, to], durationMs: 620, fadeInMs: 4, fadeOutMs: 250 })];
// The ball running over the green between the tap and the cup.
const roll = () => [rec('golf/putt_hole_b1', 130, { atMs: 60, pitch: [-1, 1], gainDb: [-20, -17], durationMs: 690, fadeInMs: 60, fadeOutMs: 60 })];
// A loop of single jumps, each its own take, evenly spaced. The first one comes round again after the loop point.
const jumps = (id, starts, period, count, options) => Array.from({ length: count + 3 }, (_, i) => [0, 3].map(step => {
  const jump = i % count, start = starts[(jump * 5 + step) % starts.length];
  return rec(id, start, { atMs: i * period, gainDb: -((jump * 7) % 5) / 2, fadeInMs: 3, fadeOutMs: 45, ...options });
}));
// One long take that covers the whole swing loop.
const steady = { durationMs: 10700, fadeInMs: 20, fadeOutMs: 20 };

export default {
  'basketball-bounce': {
    designs: [
      // One bounce on a hard court, close: slap of the skin, then the hollow ball.
      [
        all([rec('basketball/bounce_c3', 9), rec('basketball/bounce_c6', 9), rec('basketball/bounce_c5', 11)], { pitch: [-1, 1], durationMs: 340, fadeOutMs: 150 }),
        all([rec('basketball/bounce_d2', 10), rec('basketball/bounce_e3', 12), rec('basketball/bounce_d3', 9)], { pitch: [-1, 1], highpassHz: 900, gainDb: [-7, -4], durationMs: 180, fadeOutMs: 90 }),
      ],
      // In an empty sports hall, the floor boards and the room answering.
      [
        all([rec('basketball/bounce_e1', 12), rec('basketball/bounce_e2', 11), rec('basketball/bounce_e3', 12)], { pitch: [-1, 1], durationMs: 540, fadeOutMs: 200 }),
        all([rec('basketball/bounce_c4', 11), rec('basketball/bounce_c5', 11)], { pitch: [-1, 1], gainDb: [-8, -5], durationMs: 260, fadeOutMs: 120 }),
      ],
      // A full, hard ball driven down, deep and round.
      [
        all([rec('basketball/bounce_b1', 2), rec('basketball/bounce_b3', 0)], { pitch: [0, 1.5], fadeOutMs: 100 }),
        all([rec('basketball/bounce_d2', 10), rec('basketball/bounce_d3', 9)], { pitch: [-1, 1], highpassHz: 700, gainDb: [-3, -1], durationMs: 160, fadeOutMs: 80 }),
      ],
      // A quick dribble: short, low and snappy.
      [
        [rec('basketball/bounce_a1', 38, { pitch: [0, 2], fadeOutMs: 80 })],
        all([rec('basketball/bounce_e3', 12), rec('basketball/bounce_e2', 11)], { pitch: [-1, 1], highpassHz: 900, gainDb: [-3, 0], durationMs: 200, fadeOutMs: 110 }),
      ],
    ],
  },
  'basketball-net': {
    designs: [
      // Nothing but net: the ball drops through and the cords snap up behind it.
      [
        all([rec('basketball/net_a7', 39), rec('basketball/net_a3', 17), rec('basketball/net_a6', 32)], { pitch: [-1, 1], fadeOutMs: 100 }),
        [rec('net/netball_a1', 4, { atMs: [5, 20], pitch: [0, 2], highpassHz: 1200, gainDb: [-9, -6], fadeOutMs: 60 })],
      ],
      // An outdoor hoop, the ball shaking the whole net on its way through.
      [
        [rec('basketball/rim_c1', 14, { pitch: [-1, 1], durationMs: 620, fadeOutMs: 350 })],
        all([rec('basketball/net_a5', 88), rec('basketball/net_a1', 44)], { pitch: [-1, 1], gainDb: [-7, -4], fadeInMs: 3, fadeOutMs: 100 }),
      ],
      // A short, tight swish on a small net.
      [
        [rec('net/netball_a1', 4, { pitch: [-1, 1], highpassHz: 150, fadeOutMs: 40 })],
        all([rec('basketball/net_a2', 45), rec('basketball/net_a4', 70)], { atMs: [0, 12], pitch: [0, 1.5], gainDb: [-5, -2], highpassHz: 300, fadeOutMs: 100 }),
      ],
    ],
  },
  'basketball-rim': {
    designs: [
      // The ball bangs off the iron and the rim and board shudder.
      [
        all([rec('basketball/rim_b1', 12), rec('basketball/rim_b3', 11), rec('basketball/rim_b2', 14)], { pitch: [-1, 1], durationMs: 900, fadeOutMs: 450 }),
        all([rec('basketball/bounce_c4', 11), rec('basketball/bounce_c3', 9)], { pitch: [0, 2], gainDb: [-9, -6], durationMs: 200, fadeOutMs: 100 }),
      ],
      // A hard clank off the front of the hoop, the steel ringing on.
      [
        [rec('basketball/hoop_post_g1', 0, { pitch: [-1, 1], durationMs: 950, fadeOutMs: 500 })],
        all([rec('basketball/bounce_c5', 11), rec('basketball/bounce_c6', 9)], { pitch: [-1, 1], gainDb: [-6, -3], durationMs: 240, fadeOutMs: 120 }),
        all([rec('basketball/rim_b2', 102), rec('basketball/rim_b4', 13)], { atMs: 0, pitch: [-1, 1], highpassHz: 600, gainDb: [-10, -7], durationMs: 700, fadeInMs: 3, fadeOutMs: 400 }),
      ],
      // Off the backboard, a wooden rattle through the whole frame.
      [
        [rec('basketball/backboard_a1', 24, { pitch: [-1, 1], durationMs: 480, fadeOutMs: 200 })],
        [rec('basketball/hoop_post_g1', 0, { atMs: [22, 30], pitch: [-2, 0], highpassHz: 500, gainDb: [-9, -6], durationMs: 600, fadeOutMs: 350 })],
        all([rec('basketball/bounce_c7', 11), rec('basketball/bounce_c4', 11)], { atMs: [25, 30], pitch: [-1, 1], gainDb: [-6, -4], durationMs: 200, fadeOutMs: 100 }),
      ],
    ],
  },
  'football-kick': {
    designs: [
      // A firm instep kick in a sports hall: boot leather, then the ball's hollow thump.
      [
        [rec('football/hall_kick_e1', 13, { pitch: [-1, 1], durationMs: 300, fadeOutMs: 150 })],
        all([rec('football/drop_f2', 11), rec('football/drop_f6', 10)], { pitch: [-1, 1], gainDb: [-8, -5], durationMs: 180, fadeOutMs: 90 }),
      ],
      // A long shot struck with full power out on the pitch.
      [
        all([rec('football/kick_b10', 13), rec('football/kick_b4', 15), rec('football/kick_b6', 32)], { pitch: [-1, 1], durationMs: 155, fadeOutMs: 90 }),
        all([rec('football/drop_f5', 10), rec('football/drop_f1', 11)], { pitch: [-1, 1], highpassHz: 300, gainDb: [-7, -4], durationMs: 200, fadeOutMs: 100 }),
      ],
      // A short, sharp pass off the side of the boot.
      [
        [rec('football/kick_c1', 9, { pitch: [-1, 1], highpassHz: 60, durationMs: 180, fadeOutMs: 100 })],
        all([rec('football/drop_f3', 10), rec('football/drop_f4', 11)], { pitch: [0, 1.5], gainDb: [-6, -3], durationMs: 180, fadeOutMs: 90 }),
      ],
      // Juggling: the ball met on the foot with a soft slap.
      [
        [rec('football/kick_a2', 21, { pitch: [-1, 1], durationMs: 200, fadeOutMs: 110 })],
        [rec('football/kick_d1', 17, { pitch: [-1, 1], highpassHz: 300, gainDb: [-9, -6], durationMs: 180, fadeOutMs: 100 })],
      ],
    ],
  },
  'football-net': {
    designs: [
      // The ball thuds into the back of the goal and the net ripples and drops.
      [
        [rec('football/net_b5', 47, { pitch: [-1, 1], highpassHz: 80, durationMs: 560, fadeOutMs: 280 })],
        [rec('net/netball_a1', 4, { atMs: [4, 14], pitch: [-2, 0], highpassHz: 500, gainDb: [-7, -4], fadeOutMs: 60 })],
      ],
      // Hard into the side netting, the frame humming.
      [
        all([rec('net/goal_b2', 11), rec('net/goal_b1', 11), rec('net/goal_b3', 11)], { pitch: [-1, 0], fadeOutMs: 150 }),
        [rec('football/net_b2', 90, { atMs: [10, 25], pitch: [-1, 1], highpassHz: 500, gainDb: [-7, -4], durationMs: 420, fadeInMs: 6, fadeOutMs: 220 })],
      ],
      // A high shot caught by the roof of the net, a loose swishing tangle.
      [
        [rec('football/net_b9', 172, { pitch: [-1, 1], highpassHz: 80, fadeOutMs: 200 })],
        all([rec('basketball/net_a4', 70), rec('basketball/net_a3', 17)], { atMs: [10, 25], pitch: [-3, -2], gainDb: [-7, -4], fadeInMs: 3, fadeOutMs: 120 }),
      ],
    ],
  },
  'volleyball-hit': {
    designs: [
      // An open hand slaps the ball, close and dry.
      [
        [rec('volleyball/outdoor_d1', 12, { pitch: [-1, 1], gainDb: -3, durationMs: 300, fadeOutMs: 200 })],
        [rec('volleyball/outdoor_d2', 12, { pitch: [-1, 1], gainDb: [-3, -1], durationMs: 200, fadeOutMs: 120 })],
        all([rec('volleyball/court_b3', 14), rec('volleyball/court_b1', 17)], { pitch: [-1, 1], gainDb: [-2, 0], durationMs: 280, fadeOutMs: 170 }),
      ],
      // A spike in a sports hall, the smack ringing off the walls.
      [
        [rec('volleyball/court_b1', 17, { pitch: [-1, 1], durationMs: 330, fadeOutMs: 200 })],
        [rec('volleyball/gym_a2', 34, { pitch: [-1, 1], gainDb: [-9, -7], durationMs: 620, fadeOutMs: 560 })],
        [rec('volleyball/outdoor_d1', 12, { pitch: [0, 2], gainDb: [-5, -3], durationMs: 160, fadeOutMs: 100 })],
      ],
      // A firm bump off the forearms, rounder and lower.
      [
        [rec('volleyball/outdoor_d2', 12, { pitch: [-1, 1], durationMs: 300, fadeOutMs: 200 })],
        [rec('volleyball/court_b1', 17, { pitch: [-2, 0], gainDb: [-7, -4], durationMs: 240, fadeOutMs: 150 })],
      ],
      // A hard serve on an indoor court.
      [
        [rec('volleyball/court_b3', 14, { pitch: [-1, 1], durationMs: 330, fadeOutMs: 200 })],
        all([lib('body-blows/skin_smack_06', 7), lib('body-blows/skin_smack_04', 8)], { pitch: [-2, 0], highpassHz: 900, gainDb: [-11, -8], durationMs: 110, fadeOutMs: 60 }),
        [rec('volleyball/outdoor_d2', 12, { pitch: [-1, 1], gainDb: [-4, -2], durationMs: 200, fadeOutMs: 120 })],
      ],
    ],
  },
  'tennis-hit': {
    designs: [
      // A clean groundstroke on an outdoor court: the ball off the strings, then the court's air.
      [
        [rec('tennis/hit_a1', 48, { pitch: [-1, 1], durationMs: 420, fadeOutMs: 220 })],
        all([rec('tennis/clean_c6', 30), rec('tennis/clean_c5', 30)], { pitch: [-1, 1], highpassHz: 500, gainDb: [-8, -5], durationMs: 200, fadeOutMs: 100 }),
      ],
      // Close up and dry, the ball flattening with a firm pock.
      [
        all([rec('tennis/clean_c6', 30), rec('tennis/clean_c4', 21), rec('tennis/clean_c2', 24), rec('tennis/clean_c3', 25)], { pitch: [-1, 1], durationMs: 300, fadeOutMs: 150 }),
        [rec('tennis/hit_a3', 72, { pitch: [0, 1.5], highpassHz: 700, gainDb: [-8, -5], durationMs: 240, fadeOutMs: 140 })],
      ],
      // A smash, hit flat and as hard as it goes.
      [
        [rec('tennis/smash_b1', 0, { pitch: [-1, 1], durationMs: 260, fadeOutMs: 120 })],
        [rec('tennis/hit_a2', 52, { pitch: [-1, 1], gainDb: [-7, -4], durationMs: 420, fadeOutMs: 220 })],
      ],
      // A rally in a sports hall, the pock bouncing off the walls.
      [
        [rec('tennis/hit_e1', 12, { pitch: [-1, 1], durationMs: 440, fadeOutMs: 260 })],
        all([rec('tennis/racket_f2', 12), rec('tennis/racket_f1', 12)], { pitch: [-1, 1], gainDb: [-6, -3], durationMs: 200, fadeOutMs: 120 }),
      ],
    ],
  },
  'table-tennis-hit': {
    designs: [
      // The ball off a rubber faced paddle: a hollow tock.
      [
        all([rec('table-tennis/thick_b1', 11), rec('table-tennis/thick_b3', 13), rec('table-tennis/thick_b4', 15)], { pitch: [-1, 1], durationMs: 170, fadeOutMs: 90 }),
        all([rec('table-tennis/table_c3', 12), rec('table-tennis/table_c4', 13), rec('table-tennis/table_c6', 12)], { pitch: [-1, 1], highpassHz: 1200, gainDb: [-10, -7], durationMs: 90, fadeOutMs: 50 }),
      ],
      // The ball ticking off the table.
      [
        all([rec('table-tennis/table_c5', 15), rec('table-tennis/table_c8', 14), rec('table-tennis/table_c2', 14), rec('table-tennis/table_e1', 12), rec('table-tennis/table_e2', 12)], { pitch: [-1, 1], durationMs: 180, fadeOutMs: 90 }),
        all([rec('table-tennis/thick_b2', 12), rec('table-tennis/thick_b5', 13)], { pitch: [-1, 1], gainDb: [-12, -9], durationMs: 90, fadeOutMs: 50 }),
      ],
      // A hard smash off a bare wooden paddle.
      [
        [rec('table-tennis/hit_d1', 12, { pitch: [-1, 1], durationMs: 200, fadeOutMs: 100 })],
        all([rec('table-tennis/table_c7', 12), rec('table-tennis/table_c1', 13)], { pitch: [-2, 0], highpassHz: 900, gainDb: [-9, -6], durationMs: 110, fadeOutMs: 60 }),
      ],
      // A light block, close up.
      [
        [rec('table-tennis/hit_a1', 13, { pitch: [-1, 1], durationMs: 160, fadeOutMs: 80 })],
        all([rec('table-tennis/thick_b6', 12), rec('table-tennis/thick_b1', 11)], { pitch: [-1, 1], gainDb: [-8, -5], durationMs: 120, fadeOutMs: 70 }),
      ],
      // Kept up on a wooden paddle, a bright little knock.
      [
        all([rec('table-tennis/paddle_d2', 12), rec('table-tennis/paddle_d1', 12), rec('table-tennis/paddle_d4', 12), rec('table-tennis/paddle_d5', 12)], { pitch: [-1, 1], highpassHz: 180, durationMs: 190, fadeOutMs: 170 }),
        [rec('table-tennis/hit_d1', 12, { pitch: [-1, 1], gainDb: [-7, -4], durationMs: 150, fadeOutMs: 90 })],
      ],
    ],
  },
  'golf-swing': {
    designs: [
      // A driver: the shaft swishes down, the ball cracks off the face, the club follows through.
      [
        [lib('melee-whoosh/net_pole_swish_01', 14, { pitch: [-2, 0], gainDb: [-15, -13], fadeInMs: 6, fadeOutMs: 90 })],
        [rec('golf/drive_a1', 139, { atMs: [74, 80], pitch: [-1, 1], durationMs: 380, fadeOutMs: 200 })],
        [rec('golf/club_d4', 12, { atMs: 76, gainDb: [-8, -6], durationMs: 160, fadeOutMs: 90 })],
      ],
      // A full drive with a ringing metal head.
      [
        [lib('melee-whoosh/cable_whoosh_01', 100, { pitch: [-1, 1], highpassHz: 400, gainDb: [-16, -14], fadeInMs: 8, durationMs: 300, fadeOutMs: 140 })],
        all([rec('golf/drive_f1', 116), rec('golf/drive_f2', 87)], { atMs: [82, 88], pitch: [-1, 1], durationMs: 390, fadeOutMs: 220 }),
      ],
      // An iron: a quick swing and a click with a little turf under it.
      [
        [lib('melee-whoosh/net_pole_whoosh_01', 10, { pitch: [-3, -1], gainDb: [-15, -13], fadeInMs: 6, fadeOutMs: 90 })],
        all([rec('golf/club_d1', 19), rec('golf/club_d3', 19)], { atMs: [70, 76], pitch: [-1, 1], durationMs: 240, fadeOutMs: 130 }),
        [rec('golf/iron_c2', 13, { atMs: 73, pitch: [-1, 1], gainDb: [-6, -4], durationMs: 110, fadeOutMs: 60 })],
      ],
    ],
  },
  'golf-putt': {
    designs: [
      // The putter taps and the ball runs away over the green.
      [
        [rec('golf/putt_hole_b1', 13, { pitch: [-1, 1], durationMs: 790, fadeOutMs: 420 })],
        [rec('golf/putt_a1', 16, { pitch: [-1, 1], highpassHz: 400, gainDb: [-8, -5], durationMs: 180, fadeOutMs: 100 })],
      ],
      // A gentle click off the putter face and a short roll.
      [
        [rec('golf/putt_a1', 16, { pitch: [-1, 1], durationMs: 620, fadeOutMs: 300 })],
        roll(),
      ],
      // A firmer putt.
      [
        [rec('golf/club_d2', 15, { pitch: [0, 1.5], gainDb: [-3, -1], durationMs: 220, fadeOutMs: 120 })],
        roll(),
      ],
    ],
  },
  'golf-ball-in-hole': {
    designs: [
      // The ball drops in and rattles down to rest.
      [[rec('golf/putt_hole_b1', 852, { pitch: [-1, 1], durationMs: 1450, fadeInMs: 1, fadeOutMs: 250 })], [rec('golf/cup_e3', 12, { gainDb: [-9, -7], pitch: [-1, 1], durationMs: 300, fadeOutMs: 160 })]],
      // Dead centre: one hollow plop.
      [all([rec('golf/cup_e1', 11), rec('golf/cup_e2', 11)], { pitch: [-1, 1], fadeOutMs: 200 })],
      // It catches the back of the cup and rattles round.
      [[rec('golf/cup_e4', 12, { pitch: [-1, 1], fadeOutMs: 150 })], [rec('golf/cup_e2', 11, { gainDb: [-8, -6], pitch: [-2, 0], durationMs: 260, fadeOutMs: 150 })]],
    ],
  },
  'baseball-hit': {
    designs: [
      // The crack of a solid hit, ball square on the wood.
      [
        [rec('baseball/hit_a1', 12, { pitch: [-1, 1], durationMs: 260, fadeOutMs: 230 })],
        [rec('baseball/hit_c1', 13, { pitch: [-1, 1], highpassHz: 500, gainDb: [-8, -5], durationMs: 160, fadeOutMs: 80 })],
      ],
      // Outdoors, the crack carrying off over the field.
      [
        [rec('baseball/hit_d1', 12, { pitch: [-1, 1], durationMs: 260, fadeOutMs: 240 })],
        [rec('baseball/hit_b1', 12, { pitch: [-1, 1], gainDb: [-7, -5], durationMs: 150, fadeOutMs: 80 })],
      ],
      // A lower, fuller knock off the thick of the bat.
      [
        [rec('baseball/hit_b1', 12, { pitch: [-1, 1], durationMs: 260, fadeOutMs: 230 })],
        [rec('baseball/hit_a1', 12, { pitch: [-2, -1], highpassHz: 700, gainDb: [-9, -6], durationMs: 160, fadeOutMs: 80 })],
      ],
      // A sharp line drive.
      [
        [rec('baseball/hit_c1', 13, { pitch: [-1, 1], durationMs: 230, fadeOutMs: 210 })],
        [rec('baseball/hit_d1', 12, { pitch: [0, 2], highpassHz: 900, gainDb: [-9, -6], durationMs: 200, fadeOutMs: 180 })],
      ],
      // Bat on ball from the dugout, a woody clonk.
      [
        [rec('baseball/hit_e1', 12, { pitch: [-1, 1], highpassHz: 110, durationMs: 240, fadeOutMs: 220 })],
        [rec('baseball/hit_f1', 12, { pitch: [-1, 1], gainDb: [-7, -4], durationMs: 180, fadeOutMs: 150 })],
      ],
    ],
  },
  'baseball-catch': {
    designs: [
      // A fast ball smacking into a leather mitt, close and dry.
      [
        all([rec('baseball/mitt_e3', 12), rec('baseball/mitt_e2', 12)], { pitch: [-1, 1], durationMs: 220, fadeOutMs: 120 }),
        all([rec('baseball/mitt_d1', 12), rec('baseball/mitt_d2', 12)], { pitch: [-1, 1], gainDb: [-4, -2], durationMs: 200, fadeOutMs: 110 }),
      ],
      // Deep in the pocket of a big old mitt.
      [
        all([rec('baseball/mitt_d2', 12), rec('baseball/mitt_d4', 12), rec('baseball/mitt_d1', 12)], { pitch: [-1, 1], durationMs: 300, fadeOutMs: 160 }),
        [rec('baseball/catch_b1', 15, { pitch: [-1, 1], highpassHz: 900, gainDb: [-9, -6], durationMs: 120, fadeOutMs: 70 })],
      ],
      // A short, tight catch.
      [
        [rec('baseball/catch_c1', 17, { pitch: [-1, 1], highpassHz: 90, durationMs: 145, fadeOutMs: 70 })],
        [rec('baseball/mitt_e1', 12, { pitch: [1, 2], highpassHz: 700, gainDb: [-8, -5], durationMs: 160, fadeOutMs: 90 })],
      ],
      // Softer leather, the glove closing on the ball.
      [
        [rec('baseball/catch_b1', 15, { pitch: [-1, 1], highpassHz: 90, durationMs: 170, fadeOutMs: 80 })],
        all([rec('baseball/mitt_d1', 12), rec('baseball/mitt_d4', 12)], { pitch: [0, 2], gainDb: [-7, -4], durationMs: 200, fadeOutMs: 120 }),
      ],
      // A hard throw stinging the palm.
      [
        [rec('baseball/catch_a1', 15, { pitch: [-1, 1], highpassHz: 90, durationMs: 172, fadeOutMs: 80 })],
        [rec('baseball/catch_c1', 17, { pitch: [-1, 1], highpassHz: 900, gainDb: [-9, -6], durationMs: 120, fadeOutMs: 70 })],
      ],
    ],
  },
  'bowling-roll': {
    designs: [
      // The ball set down at the foul line and rumbling away down the lane.
      [
        [rec('bowling/roll_e1', 0, { pitch: [-1, 1], durationMs: 1340, fadeOutMs: 700 })],
        [rec('bowling/alley_roll_f1', 60, { atMs: 200, pitch: [0, 2], gainDb: [-7, -5], durationMs: 2100, fadeInMs: 700, fadeOutMs: 1000 })],
      ],
      // Dropped a little hard on the boards, then a long heavy roll.
      [
        [rec('bowling/drop_roll_c1', 16, { pitch: [-1, 1], durationMs: 2900, fadeOutMs: 1200 })],
        [rec('bowling/alley_roll_f1', [100, 500], { atMs: 60, pitch: [-2, -1], gainDb: [-12, -9], durationMs: 2300, fadeInMs: 60, fadeOutMs: 1200 })],
      ],
      // An old wooden lane, the boards knocking under the ball.
      [
        [rec('bowling/alley_drop_f1', 26, { pitch: [-1, 1], durationMs: 900, fadeOutMs: 500 })],
        [rec('bowling/alley_roll_f1', 60, { atMs: 250, pitch: [-1, 1], gainDb: [-7, -5], durationMs: 2300, fadeInMs: 250, fadeOutMs: 1100 })],
      ],
    ],
  },
  'bowling-strike': {
    designs: [
      // A full strike down the lane: ten pins knocked flying, the last ones rolling about.
      [
        [rec('bowling/strike_h2', 11, { pitch: [-1, 1], durationMs: 1900, fadeOutMs: 900 })],
        all([rec('bowling/pin_g1', 12), rec('bowling/pin_g4', 12)], { pitch: [-1, 1], gainDb: [-8, -6], durationMs: 300, fadeOutMs: 180 }),
        [rec('bowling/pin_g2', 12, { atMs: [70, 100], pitch: [-1, 1], gainDb: [-11, -8], durationMs: 300, fadeOutMs: 180 })],
      ],
      // An old wooden alley: everything goes down at once and keeps clattering in the pit.
      [
        [rec('bowling/alley_crash_f1', 24, { pitch: [-1, 1], durationMs: 1700, fadeOutMs: 600 })],
        [rec('bowling/pin_g3', 12, { pitch: [-1, 1], gainDb: [-6, -4], durationMs: 400, fadeOutMs: 250 })],
      ],
      // One heavy slam, the pins flying against each other and the sideboards.
      [
        [rec('bowling/alley_slam_f1', 12, { pitch: [-1, 1], durationMs: 600, fadeOutMs: 350 })],
        [rec('bowling/pins_d1', 19, { atMs: [25, 45], pitch: [1, 2], highpassHz: 150, gainDb: [-7, -5], durationMs: 1000, fadeOutMs: 500 })],
        [rec('bowling/pin_g4', 12, { atMs: [60, 85], pitch: [-1, 1], gainDb: [-9, -6], durationMs: 300, fadeOutMs: 180 })],
        [rec('bowling/pin_g1', 12, { atMs: [150, 190], pitch: [1, 2], gainDb: [-11, -8], durationMs: 320, fadeOutMs: 200 })],
      ],
      // A harder ball, the pins all going in the first instant.
      [
        [rec('bowling/strike_h1', 12, { pitch: [-1, 1], durationMs: 1400, fadeOutMs: 700 })],
        [rec('bowling/ball_pins_d1', 1508, { pitch: [-1, 1], gainDb: [-5, -3], durationMs: 1000, fadeOutMs: 450 })],
      ],
    ],
  },
  'pool-ball-hit': {
    designs: [
      // Two balls clack together, hard and close.
      [
        [rec('pool/hit_a1', 0, { pitch: [-1, 1], durationMs: 200, fadeOutMs: 110 })],
        [rec('pool/click_d2', 12, { pitch: [-1, 1], gainDb: [-8, -5], durationMs: 180, fadeOutMs: 110 })],
      ],
      // A clean click across the table.
      [
        [rec('pool/click_d2', 12, { pitch: [-1, 1], durationMs: 200, fadeOutMs: 130 })],
        [rec('pool/hit_a1', 0, { pitch: [0, 2], highpassHz: 1200, gainDb: [-9, -6], durationMs: 100, fadeOutMs: 60 })],
      ],
      // A gentler kiss between two balls.
      [
        all([rec('pool/click_d3', 42), rec('pool/click_d1', 12)], { pitch: [-1, 1], durationMs: 230, fadeOutMs: 140 }),
        [rec('pool/clack_c1', 134, { pitch: [-1, 1], gainDb: [-6, -3], durationMs: 200, fadeOutMs: 120 })],
      ],
    ],
  },
  'pool-break': {
    designs: [
      // The cue ball smashes the pack and balls click apart across the table.
      [
        [rec('pool/break_d1', 296, { pitch: [-1, 1], durationMs: 2100, fadeOutMs: 900 })],
        [rec('pool/hit_a1', 0, { pitch: [-2, 0], gainDb: [-7, -4], durationMs: 200, fadeOutMs: 110 })],
        [rec('pool/click_d3', 42, { atMs: [34, 48], pitch: [-1, 2], gainDb: [-9, -6], durationMs: 200, fadeOutMs: 120 })],
      ],
      // The tip of the cue, then the crack of the break and a few balls finding each other.
      [
        [rec('pool/break_e1', 12, { pitch: [-1, 1], durationMs: 1500, fadeOutMs: 500 })],
        [rec('pool/click_d2', 12, { atMs: [250, 290], pitch: [-1, 1], gainDb: [-13, -10], durationMs: 190, fadeOutMs: 120 })],
        [rec('pool/cushion_c1', 17, { atMs: [560, 640], pitch: [-1, 1], gainDb: [-15, -12], durationMs: 500, fadeOutMs: 250 })],
      ],
      // Close over the table: a hard clack, the pack bursting open in quick clicks.
      [
        [rec('pool/hit_a1', 0, { pitch: [-1, 1], durationMs: 230, fadeOutMs: 130 })],
        [rec('pool/break_e1', 196, { pitch: [1, 2], gainDb: [-5, -3], durationMs: 1200, fadeOutMs: 500 })],
        [rec('pool/click_d3', 42, { atMs: [38, 52], pitch: [-1, 1], gainDb: [-7, -5], durationMs: 220, fadeOutMs: 130 })],
        [rec('pool/click_d2', 12, { atMs: [95, 120], pitch: [-2, 0], gainDb: [-9, -6], durationMs: 190, fadeOutMs: 120 })],
      ],
    ],
  },
  'hockey-slap': {
    designs: [
      // A slap shot: the blade cracks into it and the rink answers.
      [
        [rec('hockey/stick_d1', 12, { pitch: [-1, 1], durationMs: 190, fadeOutMs: 100 })],
        [rec('hockey/hit_a1', 2, { pitch: [-1, 1], gainDb: [-5, -3], durationMs: 45, fadeOutMs: 20 })],
        [rec('hockey/rink_hit_c2', 24, { pitch: [-1, 1], highpassHz: 300, gainDb: [-21, -18], durationMs: 420, fadeInMs: 4, fadeOutMs: 380 })],
      ],
      // A hard ball knocked off the wooden stick, short and solid.
      [
        [rec('hockey/hit_a1', 2, { pitch: [-2, 0], durationMs: 46, fadeOutMs: 20 })],
        all([rec('hockey/stick_d3', 12), rec('hockey/stick_d2', 12)], { pitch: [-1, 1], gainDb: [-7, -5], durationMs: 180, fadeOutMs: 110 }),
      ],
      // A quick snap shot with a light plastic blade.
      [
        [rec('hockey/florball_b1', 13, { pitch: [-1, 1], durationMs: 150, fadeOutMs: 90 })],
        all([rec('hockey/stick_d4', 12), rec('hockey/stick_d5', 12)], { pitch: [0, 2], gainDb: [-4, -2], durationMs: 170, fadeOutMs: 100 }),
      ],
    ],
  },
  'ice-skate': {
    designs: [
      // A hard push: the blade bites and carves away.
      [
        [rec('ice-skate/glide_a2', 806, { pitch: [-1, 1], durationMs: 690, fadeInMs: 3, fadeOutMs: 350 })],
        [rec('ice-skate/glide_a4', 285, { pitch: [1, 2], highpassHz: 1500, gainDb: [-9, -6], durationMs: 600, fadeInMs: 5, fadeOutMs: 350 })],
      ],
      // A skid to a stop, ice shaving off sideways.
      [
        [rec('ice-skate/rink_b2', 288, { pitch: [-1, 1], durationMs: 640, fadeInMs: 3, fadeOutMs: 480 })],
        [rec('ice-skate/glide_a2', 806, { pitch: [-2, -1], gainDb: [-3, -1], durationMs: 700, fadeInMs: 3, fadeOutMs: 400 })],
      ],
      // Two easy strokes, left and right.
      [
        [rec('ice-skate/glide_a4', 285, { pitch: [-1, 1], durationMs: 620, fadeInMs: 4, fadeOutMs: 260 })],
        [rec('ice-skate/glide_a5', 210, { atMs: [470, 520], pitch: [-1, 1], durationMs: 480, fadeInMs: 25, fadeOutMs: 260 })],
      ],
    ],
  },
  'boxing-bell': {
    designs: [
      // Ding ding ding: the round is over. The hammer's bright strike on each one.
      [
        [rec('boxing/bell_a3', 20, { pitch: [-1, 1], durationMs: 3400, fadeOutMs: 1500 })],
        ...[2, 245, 479].map(atMs => [rec('boxing/fight_bell_e1', 17, { atMs, highpassHz: 3500, gainDb: [-12, -10], durationMs: 150, fadeOutMs: 110 })]),
      ],
      // A single stroke on an old ring bell to start the fight.
      [
        [rec('boxing/fight_bell_e1', 17, { pitch: [-1, 1], highpassHz: 300, durationMs: 2100, fadeOutMs: 1300 })],
        [rec('boxing/bell_a1', 21, { pitch: [-1, 1], highpassHz: 2500, gainDb: [-14, -11], durationMs: 120, fadeOutMs: 90 })],
      ],
      // Two quick strokes, ding ding.
      [
        [rec('boxing/bell_a2', 18, { pitch: [-1, 1], durationMs: 3000, fadeOutMs: 1400 })],
        ...[2, 247].map(atMs => [rec('boxing/fight_bell_e1', 17, { atMs, highpassHz: 3500, gainDb: [-12, -10], durationMs: 150, fadeOutMs: 110 })]),
      ],
    ],
  },
  'punching-bag': {
    designs: [
      // A gloved fist buried in a heavy bag, the hanging chain jingling after it.
      [
        all([rec('punching-bag/glove_c2', 12), rec('punching-bag/glove_c1', 10), rec('punching-bag/glove_c9', 12), rec('punching-bag/glove_c4', 15)], { pitch: [-1, 1], fadeOutMs: 200 }),
        all([rec('punching-bag/chain_a2', 480), rec('punching-bag/chain_a3', 300)], { atMs: [15, 40], pitch: [-1, 1], highpassHz: 1800, gainDb: [-19, -16], durationMs: 320, fadeInMs: 30, fadeOutMs: 200 }),
      ],
      // A full swing into an old gym bag: the smack, the thud and the chain taking the weight.
      [
        all([rec('punching-bag/chain_a3', 19), rec('punching-bag/chain_a2', 9)], { pitch: [-1, 1], highpassHz: 70, durationMs: 420, fadeOutMs: 220 }),
        all([rec('punching-bag/glove_c8', 14), rec('punching-bag/glove_c7', 14)], { pitch: [-1, 1], highpassHz: 200, gainDb: [-5, -3], fadeOutMs: 120 }),
      ],
      // A quick one-two.
      [
        [rec('punching-bag/glove_c7', 14, { pitch: [0, 1.5], gainDb: [-5, -3], fadeOutMs: 60 })],
        all([rec('punching-bag/glove_c2', 12), rec('punching-bag/glove_c9', 12), rec('punching-bag/glove_c10', 13)], { atMs: [190, 220], pitch: [-1, 0], durationMs: 420, fadeOutMs: 200 }),
        [rec('punching-bag/heavy_b6', 9, { atMs: [190, 220], pitch: [-1, 1], highpassHz: 250, gainDb: [-9, -6], durationMs: 250, fadeOutMs: 150 })],
      ],
      // A deep body shot into a big sandbag, the whole frame shaking.
      [
        [rec('punching-bag/bag_d1', 23, { pitch: [-1, 1], highpassHz: 60, durationMs: 390, fadeOutMs: 220 })],
        all([rec('punching-bag/glove_c4', 15), rec('punching-bag/glove_c1', 10)], { pitch: [-1, 1], highpassHz: 300, gainDb: [-7, -5], durationMs: 200, fadeOutMs: 120 }),
      ],
      // A straight right into a coach's pad, tight and slapping.
      [
        all([rec('punching-bag/mitt_e1', 12), rec('punching-bag/mitt_e3', 12), rec('punching-bag/mitt_e2', 12), rec('punching-bag/mitt_e4', 12)], { pitch: [-1, 1], durationMs: 320, fadeOutMs: 180 }),
        [rec('punching-bag/bag_d1', 23, { pitch: [-1, 1], highpassHz: 60, gainDb: [-9, -7], durationMs: 300, fadeOutMs: 180 })],
      ],
    ],
  },
  'referee-whistle': {
    designs: [
      // A steel pea whistle blown hard, close by.
      [
        all([rec('whistle/metal_b1', 12), rec('whistle/metal_b4', 21), rec('whistle/metal_b5', 23)], { pitch: [-1, 1], fadeOutMs: 60 }),
        breath(-20, -17),
      ],
      // One long blast ringing round a sports hall.
      [
        [rec('whistle/gym_a1', 40, { pitch: [-1, 1], durationMs: 1700, fadeOutMs: 700 })],
        breath(-21, -18),
      ],
      // A quick chirp to stop play, the pea rattling as it dies.
      [
        [rec('whistle/pea_c1', 14, { pitch: [-1, 1], fadeOutMs: 120 })],
        breath(-22, -19),
      ],
      // Two blows, short and long: a foul.
      [
        all([rec('whistle/metal_b2', 17), rec('whistle/metal_b7', 15)], { pitch: [-1, 1], fadeOutMs: 60 }),
        breath(-20, -17),
      ],
    ],
  },
  'air-horn': {
    designs: [
      // One long blast from a gas can horn, held right in front of you, the gas hissing behind it.
      [
        [rec('air-horn/can_a4', 24, { pitch: [-1, 1], durationMs: 1240, fadeInMs: 3, fadeOutMs: 40 })],
        breath(-26, -23),
      ],
      // A deep stadium horn that rolls off round the stands.
      [
        [rec('air-horn/horn_d1', 250, { pitch: [-1, 1], durationMs: 3300, fadeInMs: 8, fadeOutMs: 900 })],
        breath(-26, -23),
      ],
      // Two toots, short and long.
      [
        [rec('air-horn/can_a2', 24, { pitch: [-1, 1], durationMs: 260, fadeInMs: 3, fadeOutMs: 35 })],
        [rec('air-horn/can_a3', 28, { atMs: [330, 360], pitch: [-1, 1], durationMs: 980, fadeInMs: 3, fadeOutMs: 40 })],
      ],
      // Three quick ones in a row.
      [
        [rec('air-horn/can_a3', 28, { pitch: [-1, 1], durationMs: 200, fadeInMs: 3, fadeOutMs: 35 })],
        [rec('air-horn/can_a1', 38, { atMs: [250, 270], pitch: [-1, 1], durationMs: 200, fadeInMs: 3, fadeOutMs: 35 })],
        [rec('air-horn/can_a4', 24, { atMs: [510, 540], pitch: [-1, 1], durationMs: 480, fadeInMs: 3, fadeOutMs: 40 })],
      ],
    ],
  },
  'weights-drop': {
    designs: [
      // A loaded bar let go: one heavy slam, the plates rattling as it settles.
      [
        [rec('weights/drop_d1', 20, { pitch: [-1, 1], durationMs: 780, fadeOutMs: 350 })],
        [rec('weights/drop_b1', 60, { pitch: [-1, 1], gainDb: [-6, -4], durationMs: 700, fadeOutMs: 400 })],
      ],
      // A big barbell bounces on the platform, lower every time.
      [
        [rec('weights/drop_b1', 60, { pitch: [-1, 0], durationMs: 1700, fadeOutMs: 700 })],
        [rec('weights/dumbbell_c1', 60, { pitch: [-2, 0], gainDb: [-7, -5], durationMs: 400, fadeOutMs: 250 })],
      ],
      // A dumbbell thumps down on the rubber floor, one end after the other.
      [
        all([rec('weights/dumbbell_c1', 15), rec('weights/dumbbell_c2', 16)], { pitch: [-1, 1], durationMs: 520, fadeOutMs: 300 }),
        [rec('weights/drop_d1', 20, { pitch: [-1, 1], highpassHz: 1200, gainDb: [-11, -8], durationMs: 130, fadeOutMs: 80 })],
      ],
      // Iron plates set down hard on each other.
      [
        [rec('weights/plates_e1', 17, { pitch: [-2, 0], durationMs: 550, fadeOutMs: 250 })],
        all([rec('weights/dumbbell_c2', 63), rec('weights/dumbbell_c1', 60)], { pitch: [-2, 0], gainDb: [-3, -1], durationMs: 300, fadeOutMs: 180 }),
      ],
    ],
  },
  'jump-rope': {
    // 25 steady jumps, 24 in trainers or 18 slow ones: each fills the loop exactly.
    loopMs: 10782,
    designs: [
      // Steady skipping close by, the rope humming round and ticking off the ground: 16 jumps, then 9 from later on.
      [
        [rec('jump-rope/long_c1', 2580, { pitch: -.027, highpassHz: 60, durationMs: 6951, fadeInMs: 5, fadeOutMs: 30 })],
        [rec('jump-rope/long_c2', 6125, { atMs: 6921, pitch: -.027, highpassHz: 60, durationMs: 4900, fadeInMs: 30, fadeOutMs: 20 })],
      ],
      // Quicker skipping in trainers, both feet slapping down and the rope clicking in between.
      jumps('jump-rope/floor_b1', [20, 486, 950, 1383, 1838, 2278, 2727, 3188, 3618, 4045, 4474, 4901, 5350], 449.25, 24, { durationMs: 500, highpassHz: 50 }),
      // A speed rope on a gym floor: a hard tick, then light feet landing.
      jumps('jump-rope/gym_a1', [736, 1312, 1940, 2510, 3096, 100], 599, 18, { durationMs: 560, fadeOutMs: 260, highpassHz: 90 }),
    ],
  },
  'dice-roll': {
    designs: [
      // Dice thrown down hard on a wooden table, bouncing and settling.
      [
        all([rec('dice/roll_b2', 16), rec('dice/roll_b1', 15)], { pitch: [-1, 1], fadeOutMs: 80 }),
        all([rec('dice/roll_a3', 14), rec('dice/roll_a4', 17)], { pitch: [-1, 1], highpassHz: 700, gainDb: [-9, -6], fadeOutMs: 60 }),
      ],
      // A handful of dice slammed onto felt.
      [
        all([rec('dice/felt_g1', 96), rec('dice/felt_g4', 112), rec('dice/felt_g2', 62), rec('dice/felt_g3', 78), rec('dice/felt_g5', 95)], { pitch: [-1, 1], fadeOutMs: 100 }),
        all([casino('dice-throw-2', 14), casino('dice-throw-1', 31)], { pitch: [0, 1.5], highpassHz: 1200, gainDb: [-9, -6], durationMs: 300, fadeOutMs: 80 }),
      ],
      // Two dice chattering across a bare table, close up.
      [
        [rec('dice/roll_c1', 14, { pitch: [-1, 1], fadeOutMs: 120 })],
        all([rec('dice/roll_f2', 15), rec('dice/roll_f3', 18)], { pitch: [-1, 1], gainDb: [-8, -5], fadeOutMs: 80 }),
      ],
      // One heavy die that lands flat and rolls out.
      [
        all([rec('dice/roll_e2', 15), rec('dice/roll_e3', 14), rec('dice/roll_e5', 13)], { pitch: [-1, 1], fadeOutMs: 100 }),
        [rec('dice/roll_c1', 14, { pitch: [0, 1.5], highpassHz: 1500, gainDb: [-12, -9], durationMs: 420, fadeOutMs: 200 })],
      ],
      // A single die skittering over a wooden board.
      [
        all([rec('dice/roll_f1', 18), rec('dice/roll_f2', 15), rec('dice/roll_f3', 18)], { pitch: [-1, 1], fadeOutMs: 100 }),
        all([casino('die-throw-3', 73), casino('die-throw-1', 155)], { pitch: [-1, 1], gainDb: [-10, -7], fadeOutMs: 80 }),
      ],
      // Small polyhedral dice, light and quick.
      [
        all([rec('dice/roll_a1', 18), rec('dice/roll_a3', 14), rec('dice/roll_a4', 17)], { pitch: [-1, 1], fadeOutMs: 60 }),
        all([rec('dice/roll_e7', 15), rec('dice/roll_e6', 11)], { pitch: [0, 1.5], gainDb: [-8, -5], fadeOutMs: 80 }),
      ],
    ],
  },
  'dice-shake': {
    designs: [
      // Dice shaken in a cup: hollow knocks at the shaking rhythm.
      [
        all([rec('dice/shake_cup_a1', 100), rec('dice/shake_cup_a3', 40), rec('dice/shake_cup_a4', 105), rec('dice/shake_cup_a2', 157)], { pitch: [-1, 1], fadeOutMs: 60 }),
        [rec('dice/shake_hand_d1', 58, { pitch: [-1.5, 0], gainDb: [-12, -9], fadeOutMs: 120 })],
      ],
      // Two dice rattled fast between cupped hands.
      [
        all([rec('dice/shake_tight_c1', 160, { durationMs: 1250 }), rec('dice/shake_tight_c2', 52, { durationMs: 1200 }), rec('dice/shake_tight_c3', 138, { durationMs: 1300 })], { pitch: [-1, 1], fadeOutMs: 60 }),
        all([rec('dice/shake_hand_a1', 263), rec('dice/shake_hand_a4', 229)], { pitch: [-1, 1], gainDb: [-9, -6], fadeOutMs: 60 }),
      ],
      // Six dice clacking together in a closed hand, slow and open.
      [
        all([rec('dice/shake_hand_a4', 229), rec('dice/shake_hand_a1', 263), rec('dice/shake_hand_a2', 143)], { pitch: [-1, 1], fadeOutMs: 60 }),
        all([rec('dice/shake_loose_b1', 250), rec('dice/shake_loose_b1', 1016)], { pitch: [-1, 1], gainDb: [-6, -3], durationMs: 900, fadeOutMs: 150 }),
        all([casino('dice-grab-1', 270), casino('dice-grab-2', 494)], { pitch: [-1, 1], atMs: [90, 140], gainDb: [-9, -6], fadeOutMs: 60 }),
      ],
      // A leather cup with plastic dice.
      [
        all([casino('dice-shake-1', 312), casino('dice-shake-2', 262), casino('dice-shake-3', 225)], { pitch: [-1, 1], fadeOutMs: 60 }),
        [rec('dice/shake_loose_b1', 810, { pitch: [-1, 1], highpassHz: 900, gainDb: [-11, -8], durationMs: 800, fadeOutMs: 150 })],
      ],
      // A short, tight shake right by the ear.
      [
        [rec('dice/shake_hand_d1', 24, { pitch: [-1, 1], fadeOutMs: 60 })],
        all([rec('dice/shake_cup_a1', 349, { durationMs: 900 }), rec('dice/shake_cup_a2', 602, { durationMs: 900 })], { pitch: [-1, 1], gainDb: [-10, -7], fadeOutMs: 120 }),
      ],
    ],
  },
  'chess-move': {
    designs: [
      // A weighted wooden piece set down firmly on the board.
      [
        all([rec('chess/place_d6', 12), rec('chess/place_d4', 13), rec('chess/place_d2', 12)], { pitch: [-1, 1], durationMs: 320, fadeOutMs: 120 }),
        all([rec('chess/place_b9', 15), rec('chess/place_b4', 14)], { pitch: [-1, 1], gainDb: [-9, -6], durationMs: 220, fadeOutMs: 80 }),
      ],
      // Slid across one square on its felt, then a knock as it stops.
      [
        [rec('chess/slide_a1', 6, { pitch: [-1, 1], gainDb: [-16, -13], fadeInMs: 4, fadeOutMs: 40 })],
        all([rec('chess/place_e1', 13), rec('chess/place_e1', 13, { pitch: [1, 2] })], { atMs: [290, 320], pitch: [-1, 0], fadeOutMs: 100 }),
        [rec('chess/place_a1', 4, { atMs: [290, 320], pitch: [-1, 1], highpassHz: 900, gainDb: [-10, -7], fadeOutMs: 30 })],
      ],
      // A hard, bright tap of a piece on a polished square.
      [
        all([rec('chess/place_c6', 14), rec('chess/place_c2', 13), rec('chess/place_c4', 13)], { pitch: [-1, 1], durationMs: 130, fadeOutMs: 70 }),
        all([rec('chess/place_d5', 10), rec('chess/place_d3', 14)], { pitch: [-1, 1], gainDb: [-8, -5], durationMs: 260, fadeOutMs: 100 }),
      ],
      // A heavy king put down with a dull knock and a woody ring.
      [
        all([rec('chess/place_b9', 15), rec('chess/place_b8', 14), rec('chess/place_b7', 11)], { pitch: [0, 1.5], fadeOutMs: 100 }),
        all([rec('chess/place_c1', 14), rec('chess/place_c5', 15)], { pitch: [-1, 1], highpassHz: 700, gainDb: [-9, -6], durationMs: 160, fadeOutMs: 60 }),
      ],
    ],
  },
  'domino-fall': {
    designs: [
      // A row of tiles tipped over one after another, each its own click, the last one slapping down flat.
      [
        ...Array.from({ length: 15 }, (_, i) => all([1 + i % 14, 1 + (i + 5) % 14].map(n => rec(`domino/clack_b${n}`, [0, 7, 7, 6, 7, 5, 9, 6, 4, 5, 7, 5, 6, 7, 5][n])),
          { atMs: [i * 62 - i * i * .9 - 3, i * 62 - i * i * .9 + 3], pitch: [-1, 1.5], gainDb: [-2.5, -.5], fadeOutMs: 40 })),
        all([rec('domino/place_a3', 127), rec('domino/place_a1', 146)], { atMs: 765, pitch: [-1, 0], gainDb: [-2, 0], fadeOutMs: 150 }),
      ],
      // A long line collapsing in a rush.
      [
        [rec('domino/fall_c1', 99, { pitch: [-1.5, 0], fadeOutMs: 60 })],
        [rec('domino/fall_e1', 50, { pitch: [1, 2], gainDb: [-6, -4], fadeOutMs: 80 })],
        all([rec('domino/place_a2', 10), rec('domino/place_a4', 14)], { atMs: [810, 830], pitch: [-1, 1], gainDb: [-12, -9], fadeOutMs: 150 }),
        all([rec('domino/clack_b3', 6), rec('domino/clack_b9', 5)], { atMs: 0, pitch: [-1, 1], gainDb: [-5, -3], fadeOutMs: 40 }),
      ],
      // Heavy tiles clattering down on a wooden table.
      [
        [rec('domino/fall_e2', 38, { pitch: [-1, 1], fadeOutMs: 100 })],
        [rec('domino/fall_c1', 99, { pitch: [-1, 0], highpassHz: 1500, gainDb: [-11, -8], fadeOutMs: 200 })],
      ],
      // A dense pile of tiles going over.
      [
        [rec('domino/fall_d1', 24, { pitch: [-1, 1], durationMs: 1150, fadeOutMs: 120 })],
        all([rec('domino/clack_b2', 7), rec('domino/clack_b11', 5)], { atMs: 0, pitch: [-1, 1], gainDb: [-4, -2], fadeOutMs: 40 }),
      ],
      // A short stack knocked flat.
      [
        [rec('domino/fall_e1', 50, { pitch: [-1, 1], fadeOutMs: 80 })],
        all([rec('domino/place_a1', 146), rec('domino/place_a3', 127)], { pitch: [-1, 1], gainDb: [-8, -5], fadeOutMs: 150 }),
      ],
    ],
  },
  'marble-roll': {
    designs: [
      // A heavy glass marble rolls past over a wooden board and slows down.
      [
        [rec('marble/roll_c2', 2100, { pitch: [-1, 1], durationMs: 3400, fadeInMs: 60, fadeOutMs: 1800 })],
        [rec('marble/spin_wood_e1', 260, { gainDb: [-13, -10], pitch: [2, 4], highpassHz: 200, durationMs: 900, fadeInMs: 80, fadeOutMs: 500 })],
      ],
      // Rolling along a wooden track, getting faster.
      [
        [rec('marble/roll_c1', 4, { pitch: [-1, 1], fadeInMs: 20, fadeOutMs: 350 })],
        all([rec('marble/bounce_a1', 10), rec('marble/bounce_a3', 1110)], { pitch: [-1, 1], gainDb: [-10, -7], durationMs: 90, fadeOutMs: 50 }),
      ],
      // Set spinning round the inside of a china bowl.
      [
        all([rec('marble/bowl_b2', 36), rec('marble/bowl_b1', 1856, { durationMs: 3200 })], { pitch: [-1, 1], durationMs: 3000, fadeInMs: 4, fadeOutMs: 900 }),
        [rec('marble/bounce_a6', 12, { pitch: [-1, 1], gainDb: [-10, -7], durationMs: 100, fadeOutMs: 60 })],
      ],
    ],
  },
  'marble-drop': {
    designs: [
      // A glass marble dropped on a hard table: the bounces close up into a purr.
      [all([rec('marble/bounce_a4', 12), rec('marble/bounce_a2', 11)], { pitch: [-1, 1], durationMs: 2250, fadeOutMs: 160 })],
      // Let fall from higher up, and it stops after ten.
      [[rec('marble/bounce_a6', 12, { pitch: [-1, 1], durationMs: 2100, fadeOutMs: 200 })]],
      // Another marble on another table.
      [[rec('marble/bounce_a5', 240, { pitch: [-1, 1], durationMs: 2250, fadeOutMs: 160 })]],
      // Dropped from a hand's height: short and quick.
      [[rec('marble/bounce_a1', 10, { pitch: [-1, 1], fadeOutMs: 80 })]],
    ],
  },
  'game-piece-place': {
    designs: [
      // A wooden piece tapped down on a folding board.
      [
        all([rec('game-piece/piece_b10', 10), rec('game-piece/piece_b7', 11), rec('game-piece/piece_b4', 9)], { pitch: [-1, 1], fadeOutMs: 100 }),
        all([rec('game-piece/counter_a1', 12), rec('game-piece/counter_a3', 7)], { pitch: [-1, 1], gainDb: [-9, -6], fadeOutMs: 100 }),
      ],
      // A light plastic counter clicking onto the square.
      [
        [rec('chess/place_a1', 4, { pitch: [-1, 1], fadeOutMs: 30 })],
        all([rec('game-piece/piece_b6', 13), rec('game-piece/piece_b9', 15)], { pitch: [-1, 1], lowpassHz: 2500, gainDb: [-8, -5], durationMs: 180, fadeOutMs: 80 }),
      ],
      // A small metal token set down.
      [
        all([rec('game-piece/token_c1', 14), rec('game-piece/token_c2', 14)], { pitch: [-1, 1], fadeOutMs: 60 }),
        all([rec('game-piece/piece_b8', 13), rec('game-piece/piece_b5', 11)], { pitch: [-1, 1], gainDb: [-10, -7], durationMs: 200, fadeOutMs: 80 }),
      ],
      // A round counter dropped the last centimetre.
      [
        all([rec('game-piece/counter_a1', 12), rec('game-piece/counter_a2', 9)], { pitch: [-1, 1], durationMs: 200, fadeOutMs: 100 }),
        all([rec('game-piece/piece_b3', 11), rec('game-piece/piece_b2', 12)], { pitch: [0, 1.5], gainDb: [-10, -7], durationMs: 180, fadeOutMs: 80 }),
      ],
    ],
  },
  'roulette-wheel': {
    designs: [
      // The wheel is spun, the ball races round the rim, clatters over the frets and settles in a pocket.
      [
        [rec('roulette/spin_a1', 180, { pitch: [-1, 1], durationMs: 3300, fadeInMs: 4, fadeOutMs: 900 })],
        all([rec('roulette/ball_drop_a1', 40), rec('roulette/ball_drop_a1', 494), rec('roulette/ball_drop_a1', 277)], { atMs: [2300, 2500], pitch: [-1, 1], gainDb: [-2, 0], durationMs: 1750, fadeOutMs: 200 }),
      ],
      // The ball slowing on the wooden track, then dropping onto the wheel.
      [
        [rec('marble/roll_c1', 4, { pitch: [-1, 0], durationMs: 1700, gainDb: [-4, -2], fadeInMs: 4, fadeOutMs: 350 })],
        all([rec('roulette/ball_drop_a1', 494), rec('roulette/ball_drop_a1', 636), rec('roulette/ball_drop_a1', 164)], { atMs: [1420, 1520], pitch: [1, 2], durationMs: 1450, fadeOutMs: 200 }),
        [rec('roulette/spin_a2', [2000, 5000], { gainDb: [-16, -13], durationMs: 2900, fadeInMs: 100, fadeOutMs: 500 })],
      ],
      // Only the end of the spin: the ball skipping from fret to fret.
      [
        all([rec('roulette/ball_drop_a1', 494), rec('roulette/ball_drop_a1', 40), rec('roulette/ball_drop_a1', 901)], { pitch: [-2, -1], durationMs: 1800, fadeOutMs: 200 }),
        [rec('roulette/spin_a2', [500, 9000], { pitch: [-1, 1], gainDb: [-10, -7], durationMs: 2400, fadeInMs: 4, fadeOutMs: 900 })],
      ],
    ],
  },
  'poker-chips': {
    designs: [
      // A stack let run through the fingers, chip after chip landing on the last.
      [
        all([rec('poker-chips/stack_a1', 12), rec('poker-chips/stack_a5', 14), rec('poker-chips/stack_a4', 7)], { pitch: [-1, 1], fadeOutMs: 100 }),
        all([rec('poker-chips/drop_b3', 9), rec('poker-chips/drop_b6', 7), rec('poker-chips/drop_b4', 9)], { atMs: 0, pitch: [-1, 1], gainDb: [-9, -6], durationMs: 200, fadeOutMs: 80 }),
      ],
      // Four or five chips tossed onto the table.
      [
        all([rec('poker-chips/drop_b1', 12), rec('poker-chips/drop_b2', 10), rec('poker-chips/drop_b5', 12)], { pitch: [-1, 1], durationMs: 700, fadeOutMs: 200 }),
        all([casino('chips-collide-2', 29), casino('chips-stack-3', 20)], { atMs: [60, 90], pitch: [-1, 1], gainDb: [-9, -6], fadeOutMs: 60 }),
      ],
      // A handful splashed into the pot.
      [
        [rec('poker-chips/splash_d1', 22, { pitch: [-1, 1], durationMs: 480, fadeOutMs: 120 })],
        all([casino('chips-handle-4', 58), casino('chips-handle-3', 27)], { atMs: [20, 60], pitch: [-1, 1], gainDb: [-8, -5], fadeOutMs: 60 }),
        all([rec('poker-chips/clack_f1', 15), rec('poker-chips/clack_f3', 16)], { atMs: [230, 270], pitch: [-1, 1], gainDb: [-9, -6], fadeOutMs: 80 }),
      ],
      // A bet put down: three chips clicked onto each other one at a time.
      [
        all([casino('chip-lay-1', 45), casino('chip-lay-2', 77)], { pitch: [-1, 1], gainDb: [-3, -1], fadeOutMs: 50 }),
        all([casino('chips-stack-5', 35), casino('chips-stack-2', 11), casino('chips-collide-4', 45)], { atMs: [115, 145], pitch: [-1, 1], gainDb: [-4, -1], fadeOutMs: 50 }),
        all([casino('chips-stack-3', 20), casino('chips-collide-1', 80), casino('chips-stack-1', 81)], { atMs: [250, 300], pitch: [-1, 1], gainDb: [-3, 0], fadeOutMs: 60 }),
        all([rec('poker-chips/clack_f3', 16), rec('poker-chips/clack_f1', 15), rec('poker-chips/clack_f2', 16)], { pitch: [-1, 1], gainDb: [-4, -2], fadeOutMs: 100 }),
      ],
      // The whole stack pushed forward, clattering as it topples.
      [
        [rec('poker-chips/push_c1', 18, { pitch: [-1, 1], highpassHz: 300, fadeOutMs: 120 })],
        all([rec('poker-chips/stack_a2', 272, { durationMs: 650 }), rec('poker-chips/stack_a3', 456, { durationMs: 700 })], { atMs: [180, 220], pitch: [-1, 1], gainDb: [-7, -4], fadeOutMs: 100 }),
      ],
    ],
  },
  'coin-flip': {
    designs: [
      // Thumb flicks the coin, it rings through the air, and the hand closes on it.
      [
        [rec('coin-flip/flick_catch_d1', 13, { pitch: [-1, 1], fadeOutMs: 60 })],
        all([rec('coin-flip/flick_catch_c2', 450), rec('coin-flip/flick_catch_c5', 451)], { atMs: 497, pitch: [-1, 1], highpassHz: 400, gainDb: [-10, -7], durationMs: 150, fadeOutMs: 80 }),
      ],
      // A heavier coin with a lower ring, snatched out of the air.
      [
        all([rec('coin-flip/flick_catch_c4', 16), rec('coin-flip/flick_catch_c6', 14), rec('coin-flip/flick_catch_c2', 15), rec('coin-flip/flick_catch_c5', 19)], { pitch: [-1, 1], highpassHz: 400, durationMs: 680, fadeOutMs: 120 }),
        [rec('coin-flip/ping_b1', 12, { pitch: [-1, 1], gainDb: [-13, -10], durationMs: 60, fadeOutMs: 40 })],
      ],
      // A long clear ping that is let go, then the catch.
      [
        [rec('coin-flip/ping_b1', 13, { pitch: [-1.5, 0], fadeOutMs: 60 })],
        all([rec('coin-flip/flick_catch_c6', 426), rec('coin-flip/flick_catch_c1', 403)], { atMs: [400, 425], pitch: [-1, 1], highpassHz: 300, gainDb: [-8, -5], durationMs: 180, fadeOutMs: 90 }),
      ],
      // A quick, hard flick that comes straight back down into the palm.
      [
        [rec('coin-flip/flick_catch_d2', 14, { pitch: [-1, 1], durationMs: 720, fadeOutMs: 120 })],
        all([rec('coin-flip/flick_catch_c1', 403), rec('coin-flip/flick_catch_c3', 402)], { atMs: 505, pitch: [-1, 1], highpassHz: 400, gainDb: [-10, -7], durationMs: 160, fadeOutMs: 90 }),
      ],
    ],
  },
  'dart-hit': {
    designs: [
      // A steel tip punching into a bristle board, the board knocking on the wall.
      [
        all([rec('dart/hit_a1', 12), rec('dart/hit_a2', 11)], { pitch: [-1, 1], durationMs: 340, fadeOutMs: 160 }),
        all([lib('wood-strikes/blow_dart_plywood_04', 8), lib('wood-strikes/blow_dart_plywood_05', 8)], { pitch: [-1, 1], gainDb: [-9, -6], fadeOutMs: 60 }),
      ],
      // Close up: the tip bites with a short dry tock.
      [
        [lib('wood-strikes/dart_hit_board_01', 9, { pitch: [-1, 1], durationMs: 260, fadeOutMs: 130 })],
        all([rec('dart/hit_a2', 11), rec('dart/hit_a1', 12)], { pitch: [-1, 1], gainDb: [-10, -7], durationMs: 200, fadeOutMs: 100 }),
      ],
      // A hard throw across the room, the flight still quivering.
      [
        all([lib('wood-strikes/blow_dart_plywood_03', 8), lib('wood-strikes/blow_dart_plywood_06', 8)], { pitch: [-2, -1], durationMs: 300, fadeOutMs: 150 }),
        all([rec('dart/hit_b2', 12), rec('dart/hit_b1', 12)], { pitch: [-1, 1], highpassHz: 70, gainDb: [-3, -1], durationMs: 130, fadeOutMs: 80 }),
      ],
    ],
  },
  'balloon-pop': {
    designs: [
      // A tight balloon bursting right beside you: the crack, then the scraps of rubber.
      [
        [rec('balloon/pop_a1', 0, { pitch: [-1, 1], durationMs: 620, fadeOutMs: 250 })],
        all([rec('balloon/pop_c1', 12), rec('balloon/pop_c2', 14)], { pitch: [0, 1.5], highpassHz: 400, gainDb: [-8, -5], fadeOutMs: 120 }),
      ],
      // A big balloon in a living room, with the slap coming back off the walls.
      [
        [rec('balloon/pop_e1', 15, { pitch: [-1, 1], fadeOutMs: 200 })],
        [rec('balloon/pop_b1', 0, { pitch: [-1, 1], highpassHz: 500, gainDb: [-9, -6], fadeOutMs: 100 })],
      ],
      // A small one, a dry snap.
      [
        [rec('balloon/pop_d2', 2, { pitch: [0, 1.5], durationMs: 300, fadeOutMs: 180 })],
        all([rec('balloon/pop_c2', 14), rec('balloon/pop_c1', 12)], { pitch: [-1, 1], highpassHz: 400, gainDb: [-7, -4], fadeOutMs: 100 }),
      ],
      // Blown up until it gives, bright and splashy.
      [
        [rec('balloon/pop_g1', 14, { pitch: [-1, 0], durationMs: 520, fadeOutMs: 250 })],
        [rec('balloon/pop_b1', 0, { pitch: [-1, 1], highpassHz: 200, gainDb: [-7, -4], fadeOutMs: 100 })],
      ],
      // A long balloon tearing open with a deep clap.
      [
        [rec('balloon/pop_d1', 12, { pitch: [-1, 1], durationMs: 560, fadeOutMs: 250 })],
        all([rec('balloon/pop_c2', 14), rec('balloon/pop_c1', 12)], { pitch: [0, 1.5], highpassHz: 900, gainDb: [-5, -2], fadeOutMs: 100 }),
      ],
    ],
  },
  'balloon-inflate': {
    designs: [
      // Three strong puffs, each one tighter than the last.
      [
        [rec('balloon/blow_g1', 25, { pitch: [-1, 0], durationMs: 880, fadeInMs: 4, fadeOutMs: 100 })],
        [rec('balloon/blow_g3', 330, { atMs: [1080, 1160], pitch: [0, 1], gainDb: [-1, 0], durationMs: 660, fadeInMs: 30, fadeOutMs: 100 })],
        [rec('balloon/blow_g2', 250, { atMs: [1990, 2070], pitch: [1, 2], gainDb: [-1, 0], durationMs: 740, fadeInMs: 30, fadeOutMs: 100 })],
        [rec('balloon/blow_a1', 80, { pitch: [-1, 1], highpassHz: 1200, gainDb: [-11, -8], fadeInMs: 4, fadeOutMs: 100 })],
      ],
      // Two quick puffs.
      [
        [rec('balloon/blow_a1', 80, { pitch: [-1, 0], fadeInMs: 4, fadeOutMs: 60 })],
        [rec('balloon/blow_a1', 80, { atMs: [930, 1010], pitch: [.5, 1.5], fadeInMs: 4, fadeOutMs: 60 })],
        [rec('balloon/blow_g3', 330, { atMs: [910, 990], pitch: [-1, 1], gainDb: [-8, -5], durationMs: 640, fadeInMs: 20, fadeOutMs: 120 })],
      ],
      // One big breath that swells and runs out, then a tighter one through the narrow neck.
      [
        [rec('balloon/blow_c1', 1080, { pitch: [-1, 1], durationMs: 1450, fadeInMs: 6, fadeOutMs: 500 })],
        [rec('balloon/blow_b1', 60, { pitch: [-1, 1], atMs: [1560, 1660], gainDb: [-3, -1], durationMs: 780, fadeInMs: 25, fadeOutMs: 260 })],
      ],
    ],
  },
  'party-horn': {
    designs: [
      // A paper party blower: one long, buzzy toot with the breath behind it.
      [
        all([rec('party-horn/toot_b2', 18), rec('party-horn/toot_b1', 18), rec('party-horn/toot_b6', 14)], { pitch: [-1, 1], fadeOutMs: 60 }),
        breath(-17, -14),
      ],
      // The blower unrolling with a crackle of paper as it snaps back.
      [
        all([rec('party-horn/crinkle_f1', 28), rec('party-horn/crinkle_f2', 23), rec('party-horn/crinkle_f3', 25)], { pitch: [-1, 1], fadeOutMs: 100 }),
        breath(-18, -15),
      ],
      // A loud plastic horn, bright and rude.
      [
        [rec('party-horn/toot_c1', 13, { pitch: [-1, 1], fadeOutMs: 200 })],
        breath(-19, -16),
      ],
      // A small noisemaker, thin and cheeky.
      [
        all([rec('party-horn/toot_d1', 15), rec('party-horn/toot_d6', 15), rec('party-horn/toot_d3', 15), rec('party-horn/toot_d4', 17)], { pitch: [-1, 1], fadeOutMs: 100 }),
        breath(-18, -15),
      ],
      // Two toots, a short one and a long one.
      [
        all([rec('party-horn/toot_a3', 27), rec('party-horn/toot_a2', 30, { durationMs: 330 })], { pitch: [-1, 1], fadeOutMs: 60 }),
        all([rec('party-horn/toot_a4', 30), rec('party-horn/toot_a5', 28, { durationMs: 850 })], { atMs: [370, 410], pitch: [-1, 1], fadeOutMs: 80 }),
        breath(-17, -14),
      ],
    ],
  },
  'firework-launch': {
    designs: [
      // The mortar thumps and the shell hisses away upwards.
      [
        [rec('firework/launch_a1', 8, { pitch: [-1, 1], fadeOutMs: 300 })],
        [rec('firework/launch_f2', 250, { atMs: [30, 50], pitch: [-1, 1], highpassHz: 900, gainDb: [-12, -9], durationMs: 1500, fadeInMs: 60, fadeOutMs: 700 })],
      ],
      // A whistling rocket screaming off and falling in pitch as it climbs.
      [
        [rec('firework/whistle_launch_e1', 18, { pitch: [-1, 1], fadeOutMs: 200 })],
        [rec('firework/whoosh_g1', 170, { pitch: [-1, 1], highpassHz: 700, gainDb: [-9, -6], durationMs: 460, fadeInMs: 4, fadeOutMs: 250 })],
      ],
      // A stick rocket: the motor catches, crackles and tears away.
      [
        [rec('firework/launch_f1', 0, { pitch: [-1, 1], fadeInMs: 3, fadeOutMs: 300 })],
        [rec('firework/launch_l1', 11, { pitch: [-1, 1], highpassHz: 250, gainDb: [-7, -4], durationMs: 500, fadeOutMs: 300 })],
      ],
      // A bottle rocket whipping past and gone.
      [
        [rec('firework/whoosh_g1', 100, { pitch: [-1, 1], fadeInMs: 15, fadeOutMs: 200 })],
        [rec('firework/launch_f2', 300, { pitch: [0, 2], highpassHz: 600, gainDb: [-9, -6], atMs: [60, 90], durationMs: 1300, fadeInMs: 40, fadeOutMs: 700 })],
      ],
      // A sharp crack of the lift charge, close by, and the shell gone with a rush.
      [
        [rec('firework/launch_l1', 11, { pitch: [-1, 1], fadeOutMs: 300 })],
        [rec('firework/whoosh_d1', 380, { atMs: [15, 30], pitch: [-1, 1], highpassHz: 700, gainDb: [-10, -7], durationMs: 760, fadeInMs: 20, fadeOutMs: 400 })],
      ],
    ],
  },
  'firework-burst': {
    designs: [
      // A shell bursting right overhead: one sharp full-band crack of a boom that rolls away.
      [
        [rec('firework/burst_j1', 0, { pitch: [-1, 0], fadeOutMs: 200 })],
        [rec('firework/burst_i1', 11, { pitch: [-1, 1], highpassHz: 220, gainDb: [-8, -5], durationMs: 2600, fadeOutMs: 1200 })],
      ],
      // A big salute, a clean boom with a long open tail across the field.
      [
        [rec('firework/burst_m1', 0, { pitch: [-1, 0], fadeOutMs: 900 })],
        [rec('firework/burst_c1', 96, { pitch: [-1, 1], highpassHz: 180, gainDb: [-5, -3], durationMs: 1800, fadeOutMs: 900 })],
      ],
      // A heavy shell close by: the slam in the chest, then the bang rolling round the streets.
      [
        all([rec('firework/burst_p2', 9), rec('firework/burst_p3', 13)], { pitch: [-1, 1], fadeOutMs: 1000 }),
        [rec('firework/burst_i1', 11, { pitch: [-1, 1], highpassHz: 220, gainDb: [-7, -4], durationMs: 2400, fadeOutMs: 1100 })],
      ],
      // One hard report that cracks and echoes off the houses.
      [
        [rec('firecrackers/single_f1', 18, { pitch: [-1, 0], durationMs: 2000, fadeOutMs: 900 })],
        [rec('firework/burst_n1', 14, { pitch: [-1, 1], highpassHz: 60, gainDb: [-8, -5], fadeOutMs: 400 })],
      ],
      // A cake shot close by, fast and bright, with the sky answering.
      [
        [rec('firework/burst_l1', 7, { pitch: [-1, 1], durationMs: 2400, fadeOutMs: 1200 })],
        [rec('firework/burst_k1', 0, { pitch: [-1, 1], highpassHz: 250, gainDb: [-8, -5], fadeOutMs: 700 })],
        [rec('firework/pop_h1', 15, { pitch: [-1, 1], highpassHz: 600, gainDb: [-5, -3], durationMs: 700, fadeOutMs: 400 })],
      ],
    ],
  },
  'firecrackers': {
    designs: [
      // A string of crackers rattling off in the street, faster and faster, with a last one to finish.
      [
        [rec('firecrackers/string_a1', 372, { pitch: [-1, 1], durationMs: 2300, fadeOutMs: 200 })],
        all([rec('firecrackers/single_a1', 14), rec('firecrackers/single_a2', 11)], { atMs: [2330, 2420], pitch: [-1, 1], fadeOutMs: 200 }),
        [rec('firecrackers/string_c1', 146, { atMs: [60, 130], pitch: [-1, 1], highpassHz: 300, gainDb: [-9, -6], durationMs: 2700, fadeOutMs: 300 })],
      ],
      // A short fast string, each bang ringing off the buildings.
      [
        all([rec('firecrackers/string_d3', 13), rec('firecrackers/string_d2', 13), rec('firecrackers/string_d1', 14)], { pitch: [-1, 1], durationMs: 1900, fadeOutMs: 800 }),
        [rec('firecrackers/string_a1', 14, { atMs: [30, 60], pitch: [-1, 1], highpassHz: 400, gainDb: [-9, -6], durationMs: 1000, fadeOutMs: 200 })],
      ],
      // A Chinese string going off at full tilt, a bright crackling wall that thins out to the last few.
      [
        [rec('firecrackers/string_e2', 2550, { pitch: [-1, 1], fadeInMs: 3, fadeOutMs: 300 })],
        [rec('firecrackers/single_a1', 14, { atMs: 0, pitch: [-1, 1], gainDb: [-3, 0], fadeOutMs: 100 })],
      ],
      // Loose bangers thrown one after another, uneven and heavy.
      [
        [rec('firecrackers/string_c1', 146, { pitch: [-1, 1], durationMs: 2700, fadeOutMs: 400 })],
        [rec('firecrackers/string_d4', 14, { atMs: [420, 520], pitch: [-1, 1], highpassHz: 250, gainDb: [-7, -4], durationMs: 2200, fadeOutMs: 700 })],
      ],
    ],
  },
  'trampoline': {
    designs: [
      // Both feet land on a mini trampoline: the mat gives, the springs rattle and throw you back up.
      [
        all([rec('trampoline/jump_b1', 9), rec('trampoline/jump_b2', 9), rec('trampoline/jump_b4', 20)], { pitch: [-1, 1], fadeOutMs: 150 }),
        all([rec('trampoline/land_c1', 10), rec('trampoline/land_c2', 10)], { pitch: [-1, 1], gainDb: [-7, -4], fadeOutMs: 150 }),
      ],
      // A heavy landing on a small one indoors, deep, with a squeak on the way up.
      [
        all([rec('trampoline/land_c1', 10), rec('trampoline/land_c2', 10), rec('trampoline/land_c4', 10)], { pitch: [-1, 1], fadeOutMs: 150 }),
        [rec('trampoline/boing_e1', 20, { pitch: [-1, 1], highpassHz: 700, gainDb: [-12, -9], fadeInMs: 6, durationMs: 420, fadeOutMs: 250 })],
        all([rec('trampoline/jump_b1', 9), rec('trampoline/jump_b4', 20)], { pitch: [-1, 1], highpassHz: 900, gainDb: [-6, -4], durationMs: 420, fadeOutMs: 220 }),
      ],
      // A big garden trampoline.
      [
        all([rec('trampoline/garden_d2', 14), rec('trampoline/garden_d3', 12), rec('trampoline/garden_d1', 12)], { pitch: [-1, 1], highpassHz: 50, fadeOutMs: 220 }),
        all([rec('trampoline/jump_b5', 90), rec('trampoline/jump_b2', 64)], { pitch: [-1, 1], highpassHz: 1200, gainDb: [-9, -6], durationMs: 380, fadeInMs: 3, fadeOutMs: 200 }),
      ],
    ],
  },
  'swing-creak': {
    // Four swings there and back. The tunings make a whole number of swings fill the loop.
    loopMs: 9606,
    designs: [
      // A dry steel hinge squeaking and chattering at the top of every swing.
      [
        [rec('swing/squeak_a1', 1950, { ...steady })],
        [rec('swing/outdoor_b1', 1760, { ...steady, pitch: .6, gainDb: [-18, -15], highpassHz: 200 })],
      ],
      // Chains and a loose seat: groans, squeals and knocks, never twice the same.
      [
        all([rec('swing/chains_c1', 3120, { pitch: -.7 }), rec('swing/chains_c1', 12400, { pitch: -.7 }), rec('swing/chains_c1', 2200, { pitch: -.55 })], { ...steady, highpassHz: 60 }),
      ],
      // An old playground swing groaning wide and slow, out in the open.
      [
        all([rec('swing/outdoor_b1', 1760, { pitch: .6 }), rec('swing/outdoor_b1', 9360, { pitch: .65 }), rec('swing/outdoor_b1', 4280, { pitch: .6 })], { ...steady }),
      ],
      // A steel frame swing with a tired, two-note squeak.
      [
        all([rec('swing/metal_g1', 2400, { pitch: -.1 }), rec('swing/metal_g1', 14600, { pitch: -.2 }), rec('swing/metal_g1', 4960, { pitch: .05 })], { ...steady, highpassHz: 60 }),
      ],
      // Swinging lazily, a small clean chirp each way.
      [
        all([rec('swing/lazy_f1', 16200, { pitch: -.7 }), rec('swing/lazy_f1', 1480, { pitch: -.6 })], { ...steady, highpassHz: 60 }),
        [rec('swing/outdoor_b1', 4280, { ...steady, pitch: .6, gainDb: [-20, -17], highpassHz: 200 })],
      ],
    ],
  },
  'slide-whistle': {
    designs: [
      // Blown once while the slide pulls out: a comic fall.
      [
        [rec('slide-whistle/down_c1', 6, { pitch: [-1, 1], durationMs: 880, fadeInMs: 3, fadeOutMs: 90 })],
        breath(-32, -29),
      ],
      // Wobbling its way up to the top.
      [
        [rec('slide-whistle/up_a1', 2, { pitch: [-1, 1], durationMs: 1500, fadeInMs: 4, fadeOutMs: 60 })],
        breath(-32, -29),
      ],
      // A quick chirp up.
      [
        [rec('slide-whistle/chirp_c1', 4, { pitch: [-1, 1], durationMs: 290, fadeInMs: 3, fadeOutMs: 50 })],
        [rec('balloon/blow_a1', 85, { pitch: [0, 2], highpassHz: 2000, gainDb: [-30, -27], durationMs: 280, fadeInMs: 4, fadeOutMs: 120 })],
      ],
      // Swooping up and down, higher every time.
      [
        [rec('slide-whistle/up_b1', 0, { pitch: [-1, 1], durationMs: 1880, fadeInMs: 25, fadeOutMs: 60 })],
        breath(-32, -29),
      ],
    ],
  },
};
