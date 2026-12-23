# Make a sound in code

Use this for a sound no recording covers, or when the user asks for a synthetic sound such as 8-bit or retro.

Search for the parts first. The library may lack a steam whistle but have air hiss, valve clicks and a metal body. Make only the missing parts here and layer them with the recordings in `sfx_render`. Tell the user which sounds were made in code, so a recording can replace them later.

## Method

1. **Write the event as a timeline in ms.** What touches what? What is each thing made of, how big is it, how hard does it hit? What rings, breaks, rattles or moves air afterwards? Each line becomes one call.
2. **Fix the objects.** Give every thing one `obj()` with its own key, size and material. Reuse it wherever that thing is touched.
3. **Write the takes.** One function returns a buffer per take. Vary which contacts happen, their timing, force and order. A new pitch alone is not a new take.
4. **Run it, listen, compare, fix.** Expect several rounds.

## What makes it sound real

- **A sound is a force acting on a thing.** Never use a bare oscillator with an envelope, or steady noise with a fade.
- **An object keeps its pitches.** Hitting it again changes how strongly each one rings, not which ones. Only fragments (`bit`, `pieces`) are new things each time.
- **Contact time sets the brightness.** Steel on steel 0.1-0.3 ms, hard on wood 0.5-1, a boot 1-3, a body or padding 3-12. Heavier and softer means longer and duller.
- **A hit is ringing, a bare clack and a dense haze.** `hit()` makes all three. A clean stack of ringing lines alone sounds like a synth.
- **Highs die first.** Wood, stone and parts held in a hand or bolted down are gone in 50-150 ms. Only glass, brass and freely hanging iron ring on.
- **Machine parts chatter.** Use `click()` for latches, hammers, bolts and switches, never one clean hit.
- **Weight is shaped noise.** Use `low()`. A falling sine "boom" sounds fake.
- **Contacts that belong to one hit start within 3 ms.** Steps of a mechanism are spaced the way the hand or the part moves.
- **A blast is a pressure wave, a push and burning gas** that closes from bright to dark. It needs a sharp crack and falls about 20 dB within 200 ms.
- **A break is a crack, then crackle, then pieces.** Most pieces land early and small, a few late, and bounces come sooner and softer.
- **Friction grabs and slips.** The number of grabs a second is the pitch you hear: 40-700 for creaks. It follows the speed of the movement. A slide also needs audible grit, so add `crackle` and an uneven level. Smooth hiss sounds synthetic.
- **Nothing natural is steady.** Put `drift()` on the level and colour of every hiss. Use `events()` for random moments. Only machines repeat evenly, and even they wander by a few ms.
- **The end is the decay of what was hit.** Do not add an echo that starts later. Render dry unless the game has no space of its own.

## The kit

```js
import { buf, hit, obj, save, LOSS, BAR } from '{kit}';
```

Times are seconds, contact times ms, frequencies Hz. `o` is the buffer to add to. A filter is `['lp'|'hp'|'bp'|'pk', Hz, q]`, and its Hz may be a function of time.

| Call | What it is |
|---|---|
| `buf(d)` | Empty buffer of d seconds |
| `obj(key, ratios, hz, loss, tilt?)` | A thing with fixed pitches. Ratios: `plate(aspect, n)` for panels, doors and floors, `BAR` for rods and rungs, `SHELL` for barrels and boilers, `BELL`, or your own list for small parts |
| `LOSS` | `sheet bolted iron brass small tin wood plank glass china stone tube`. `small` is a machined part in a hand, `bolted` a clamped one, `tube` cardboard or plastic |
| `bit(lo, hi, loss, n?)` | A loose fragment between lo and hi Hz |
| `hit(o, t, body, contactMs, amp, clack?, rough?)` | Strike a body |
| `click(o, t, body, amp, contactMs?)` | A machined contact with its chatter |
| `low(o, t, amp, hz, contactMs, ring)` | Weight. A step is about 0.3-1 at 70-100 Hz, a heavy body 2-4 at 40-60 |
| `bounces(o, t, () => body, contactMs, amp, gap, n)` | One thing dropped |
| `pieces(o, t, n, spread, lo, hi, loss, amp, contactMs?)` | Debris landing |
| `burst(o, t, attack, decay, amp, ...filters)` | Short noise |
| `hiss(o, t, d, env, amp, ...filters)` | Noise under a free envelope |
| `cloth(o, t, d, amp, hz)`, `whoosh(o, t, d, hz0, hz1, amp, q, peakAt)`, `steam(o, t, d, amp, hz0, hz1, attack)` | Common kinds of air |
| `crackle(d, rate, heavy)` with `crunch(o, t, x, amp, [[hz, q, gain], …])` | Tiny breaks heard through a material: snow, gravel, splintering, grit |
| `rub(o, t, d, hz, env, body, amp, loose)` | Stick-slip: creaks, squeals, ratchets |
| `drive(o, t, x, body, amp)` | Any force signal into a body, such as noise scraping a shovel |
| `events(t, d, rate, fn)` | Random moments |
| `wave(o, t, ms, amp)`, `shot({…})` | Blast wave, whole gunshot |
| `tone(o, t, d, hz, level, [harmonics])` | Whistles, horns, throats. Always with breath from `hiss` |
| `spring(x, {delay, fb})` | Turns a short burst into a coil spring |
| `mix`, `mul(x, f)`, `soft(x, k)`, `bq(x, type, hz, q)`, `sweep(x, type, f, q)` | Mix, shape, saturate, filter |
| `drift(d, rate)`, `hump(t, centre, width)`, `ss(t, a, b)` | Wandering value from 0 to 1, bump, smooth step |
| `R() rr(a,b) jit(v,k) pick(list) logr(a,b)` | Chance. Never use `Math.random()` |
| `stereo(ch => buffer)` | Two sides that share the event and differ in the noise |

`hz`, `level` and `env` are functions of seconds since the start of that call. In `bounces`, `rub` and `tone` the amplitude of an object's first hit is normally 0.5-1.5.

## Worked examples

```js
import { buf, hit, click, low, rub, hiss, burst, crackle, crunch, pieces, shot, tone, obj, bit, plate, stereo,
  drift, ss, hump, rr, jit, R, save, LOSS, BAR, SHELL } from '{kit}';

// Things that appear in more than one sound.
const floor = () => obj('floor', plate(2.1, 34), 118, LOSS.wood, -0.15);
const door = () => obj('door', plate(1.9, 28), 88, LOSS.plank);
const latch = () => obj('latch', plate(1.5, 24), 760, LOSS.small, -0.2);
const hinge = () => obj('hinge', [1, 1.6, 2.3, 3.1, 4.4], 640, LOSS.bolted);
const cylinder = () => obj('cylinder', [...SHELL, 1.27, 3.2, 9.6], 1380, LOSS.small, -0.2);
const pane = () => obj('pane', plate(1.3, 30), 620, LOSS.glass, -0.2);
const coupling = () => obj('coupling', [...BAR, 1.7, 3.9, 6.6, 10.4], 265, [2.6, 1.5, 0.09], -0.2);

save('made', {
  // Heel, then the ball of the foot, the weight, and sometimes a board that gives.
  'step-wood': { takes: 6, make: () => {
    const o = buf(0.5);
    hit(o, 0.002, floor(), jit(1.05, 0.3), 1.2, 0.4);
    hit(o, 0.002 + rr(0.065, 0.1), floor(), 1.7, 0.5, 0.3);
    low(o, 0.002, 0.32, 104, 7, 0.09);
    if (R() < 0.3) rub(o, 0.05, 0.14, u => 95 + 260 * u, u => Math.sin(Math.PI * u / 0.14), door(), 0.5);
    return o;
  } },

  // Latch in, latch out, the hinge creaks as fast as the door swings, the door meets its stop.
  'door-open': { make: () => {
    const o = buf(0.95);
    click(o, 0.004, latch(), 0.8, 0.22);
    click(o, 0.05, latch(), 0.5);
    rub(o, 0.1, 0.42, u => 130 + 190 * Math.sin(Math.PI * u / 0.42) + 60 * Math.sin(u * 23),
      u => Math.sin(Math.PI * u / 0.42) ** 2, hinge(), 0.34, 0.2);
    hit(o, 0.55, door(), 3, 0.7, 0.12);
    click(o, 0.56, latch(), 0.2);
    return o;
  } },

  // The pane cracks, the crack runs, and pieces rain down.
  'window-shatter': { loudDb: -13, make: () => {
    const o = buf(2.1);
    for (const [t, a] of [[0.001, 1], [rr(0.03, 0.06), 0.5]]) {
      burst(o, t, 0.0002, 0.02, 1.5 * a, ['hp', 1800]);
      hit(o, t, pane(), 0.15, 1.1 * a, 0.4);
      crunch(o, t, crackle(0.2, u => 2600 * Math.exp(-u / 0.05), 4), 0.55 * a, [[3300, 1.5, 1], [5900, 1.6, 0.9], [9400, 1.4, 0.6]]);
    }
    low(o, 0.001, 0.8, 95, 6, 0.1);
    pieces(o, 0, 80, 0.75, 2100, 8800, LOSS.glass, 1.5);
    pieces(o, 0.45, 26, 1.1, 2600, 9500, LOSS.glass, 0.7);
    return o;
  } },

  // ms = length of the pressure wave, gasD = how long the gas burns, low* = the push. Bigger guns: longer and lower.
  'revolver-shot': { loudDb: -9.5, make: () => shot({
    d: 0.75, ms: 0.62, gas: 1.7, gasD: 0.16, lowF: 68, lowD: 0.2, lowA: 2.6, crack: 1.4,
    mech: o => click(o, 0.06, cylinder(), 0.16),
  }) },

  // Four pipes speak a little flat, rise as pressure arrives and sag when the valve shuts, all under breath.
  'steam-whistle': { takes: 3, loudDb: -12, make: () => {
    const d = rr(1.4, 2.6), L = d + 0.32, o = buf(L + 0.1), wobble = drift(L, 9), swell = drift(L, 3.2);
    const open = u => ss(u, 0, 0.11) * (1 - ss(u, d, L));
    const pitch = u => (1 - 0.085 * Math.exp(-u / 0.07) - 0.07 * ss(u, d - 0.02, L)) * (1 + 0.006 * (wobble(u) - 0.5));
    [311, 370, 466, 554].forEach((f, i) => {
      const g = [1, 0.85, 0.75, 0.55][i] / 4;
      tone(o, 0, L, u => f * pitch(u), u => g * open(Math.max(0, u - i * 0.018)) * (0.86 + 0.28 * swell(u + i * 0.13)), [1, 0.62, 0.42, 0.17, 0.12, 0.05, 0.03]);
      hiss(o, 0, L, u => open(u) * (0.7 + 0.5 * wobble(u)), g * 0.25, ['bp', f * 2, 3]);
    });
    hiss(o, 0, L, u => open(u) * (0.6 + 0.6 * wobble(u)) + 0.8 * hump(u, 0.03, 0.03), 0.075, ['hp', 1300], ['lp', 5200]);
    return o;
  } },

  // A bed runs 1 s past the loop. 8 beats a second with a pattern of four, so loopMs 4000 holds whole patterns.
  'engine-chuff': { takes: 1, make: () => stereo(() => {
    const o = buf(5.2);
    for (let i = 0; i < 40; i++) {
      const t = i / 8 + rr(0, 0.003), a = [1, 0.7, 0.88, 0.66][i % 4] * rr(0.88, 1.08);
      burst(o, t, 0.007, 0.15, 1.1 * a, ['bp', 210, 0.7]);
      burst(o, t, 0.006, 0.12, 0.8 * a, ['bp', 640, 0.6]);
      burst(o, t, 0.004, 0.09, 0.3 * a, ['bp', 2400, 0.5]);
      low(o, t, 0.9 * a, 61, 9, 0.09);
      if (i % 2 === 0) hit(o, t + 0.07, coupling(), 1, 0.13, 0.2);
    }
    return o;
  }) },
});
```

Save the script as `.mjs` anywhere and run it with `node`. It prints the WAV paths. `loudDb` sets the loudest 50 ms and rounds off the few peaks above it. Use it for shots, blasts, breaks and whistles, from about -8 for the biggest to -14. Leave it out for everything else.

## Finish

1. Send the WAVs to `sfx_batch`, one recipe per take, each with a layer `{"source": "<path>", "startMs": 0}` plus any recordings that belong to the sound. For a bed set `loopMs`, at least 1 s shorter than the buffer.
2. Find the closest recording with `sfx_search` and play it next to yours with `sfx_listen`. Compare the attack, brightness (`centroidHz`) and decay (`decay24Ms`), then move yours toward it.
3. Fix what you hear:

| You hear | Change |
|---|---|
| A bell or synth | More clack and haze, shorter loss, more partials with uneven spacing |
| A drum | Less `low()`, a shorter ring, more contact noise |
| Muffled or boomy | Shorter contact, less `low()` |
| Static or white noise | Break it up with `crackle`, `events` and `drift`, and narrow the band |
| A crunch in a slide | Finer, denser grit, fewer big pulses |
| Two sounds instead of one | Bring the contacts within 3 ms |
| Every take the same | Change what happens: another contact, order, strength or object |

If it still does not convince after a few rounds, say so and name the recording that is needed.
