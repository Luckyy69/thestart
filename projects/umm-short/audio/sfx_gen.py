# Procedural sound atoms for "Umm" (own numpy synthesis): wooden word blocks, a strict stamp, a rattling village, sliding plates, cushions, small machines. No voices, no whistling, nothing wet; nothing low that is rough; wood is hit softly (never a bang without a note).
import numpy as np
from scipy import signal
from scipy import ndimage
from dsp import shelf, SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, shape, phase, modal

def nrm(y): return y / (np.abs(y).max() + 1e-12)
def add(*xs):
    y = np.zeros(max(len(x) for x in xs))
    for x in xs: y[:len(x)] += x
    return y
def at(x, d): return np.concatenate([np.zeros(ns(d)), x])
def put(buf, x, t):
    i = ns(t); b = min(len(buf), i + len(x))
    if 0 <= i < b: buf[i:b] += x[: b - i]

def tick(r, f=3000, tau=0.004, g=0.4): t = tt(0.03); return fades(bp(r.standard_normal(len(t)), f, min(f * 3, 20000), 1) * np.exp(-t / tau) * g, 0.0005, 0.005)
def tock(r, f=900, d=.1): t = tt(d); return fades(modal(d, [(f, 1.0, 0.025), (f * 2.7, 0.35, 0.012), (f * 4.1, 0.15, 0.006)], r) + bp(r.standard_normal(len(t)), 1500, 6000, 1) * np.exp(-t / 0.0015) * 0.4, 0.0003, 0.02)
def thump(r, f0=140, f1=50, d=0.4, tau=0.1): t = tt(d); return fades(lp(r.standard_normal(len(t)), 350) * np.exp(-t / 0.035) + np.sin(phase(np.geomspace(f0, f1, len(t)))) * np.exp(-t / tau), 0.001, 0.05)
def flap(r, d=0.12, lo=700, hi=5000): t = tt(d); return fades(bp(r.standard_normal(len(t)), lo, hi, 1) * np.exp(-t / 0.02) * (1 - np.exp(-t / 0.002)) + lp(r.standard_normal(len(t)), 500) * np.exp(-t / 0.01) * 0.5, 0.0005, 0.02)
def bloop(f0=200, f1=700, d=0.22, tau=0.09, harm=0.12): t = tt(d); ph = phase(f0 * (f1 / f0) ** (np.clip(t / (d * 0.55), 0, 1) ** 0.55)); return fades((np.sin(ph) + harm * np.sin(2 * ph + 0.4)) * (1 - np.exp(-t / 0.004)) * np.exp(-np.maximum(t - 0.03, 0) / tau), 0.002, 0.03)
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t) - 69) / 12)); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def creak(r, d=.3, k=1.0, rate=(17, 30), iron=0):
    """dry wood that sticks and slips: single ticks, no buzz; NOTHING under 350 Hz"""
    y = np.zeros(ns(d + .25)); t0, i = 0.0, 0
    while t0 < d:
        u = t0 / d; f = k * (640 + 330 * np.sin(np.pi * u)) * r.uniform(.97, 1.03); put(y, (.45 + .55 * np.sin(np.pi * min(1, u + .12))) * nrm(modal(.07, [(f, 1, .013), (f * 1.58, .8, .009), (f * 2.63, .6, .006), (f * 4.3, .35, .003)], r)), t0)
        if iron and i % 5 == 2: put(y, iron * r.uniform(.5, .8) * nrm(modal(.2, [(1930 * k, 1, .05), (3110 * k, .6, .03), (4870 * k, .3, .015)], r)), t0)
        t0 += r.uniform(.8, 1.25) / (rate[0] + (rate[1] - rate[0]) * np.sin(np.pi * u)); i += 1
    return fades(hp(y, 560, 6), .0005, .03)
def spring(r, m=74, d=.16, up=7):
    """a tiny toy spring lets go"""
    t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m + up * u ** .6 + 1.2 * np.sin(TAU * 24 * t) * (1 - u) - 69) / 12)); return fades((np.sin(ph) + .25 * np.sin(3 * ph)) * np.exp(-t / (d * .4)) * (1 - np.exp(-t / .002)), .0008, .02)

# ============================ WOOD ============================
def block(r, m=0.0, low=1.0):
    """a chunky wooden block lands on wood; m = semitones up"""
    k = 2 ** (m / 12); return add(nrm(modal(.18, [(349 * k, 1, .026), (612 * k, .6, .016), (1010 * k, .45, .010), (1730 * k, .25, .005)], r)), .6 * low * nrm(thump(r, 175 * min(k, 1.3), 78, .16, .035)), .30 * nrm(tick(r, 1900, .0018)))
def tok(r, m=0.0): k = 2 ** (m / 12); return fades(add(nrm(modal(.1, [(698 * k, 1, .016), (1560 * k, .5, .008), (2740 * k, .25, .004)], r)), .25 * nrm(tick(r, 2400, .0012))), .0003, .02)
# ============================ SPRINGS
def boing(r, d=.7, m=62, up=9):
    """a big steel spring lets go: it leaps up and nods, slower and slower"""
    t = tt(d); u = t / d; nod = np.sin(TAU * np.cumsum(15 - 7 * u) / SR) * 3.4 * np.exp(-t / (d * .38)); ph = phase(440 * 2 ** ((m + up * (1 - np.exp(-t / .05)) + nod - 69) / 12)); return fades((np.sin(ph) + .38 * np.sin(2 * ph + .4) + .30 * np.sin(3 * ph) + .10 * np.sin(5 * ph)) * np.exp(-t / (d * .36)) * (1 - np.exp(-t / .002)) + .35 * nrm(modal(d, [(1210, 1, .03), (1730, .6, .02)], r)), .0008, .05)
# ============================ MACHINES
def gear(r, k=1.0): return add(nrm(modal(.05, [(1480 * k, 1, .006), (2670 * k, .5, .003), (690 * k, .5, .006)], r)), .4 * at(nrm(modal(.03, [(2010 * k, 1, .003)], r)), .012))
def crate(r, k=1.0): return fades(add(nrm(modal(.4, [(118 * k, 1, .055), (187 * k, .9, .042), (301 * k, .7, .030), (467 * k, .4, .018), (790 * k, .22, .009)], r)), .9 * nrm(thump(r, 135 * k, 52, .4, .08)), .12 * nrm(tick(r, 1500, .002))), .0008, .05)      # a big full wooden crate on a warehouse floor: dull
def puff(r, k=1.0, d=.2):
    """a flat soft puff of air (a cushion that is patted), nothing wet"""
    t = tt(d); return fades(hp(bp(colored(len(t), r, .4), 480 * k, 2300 * k, 2), 260, 2) * (1 - np.exp(-t / .004)) * np.exp(-t / .040), .001, .04)
# ============================ THE TOY LAND
import instruments as I
def tunedcreak(r, m, d, rate=(13, 24)):
    """a box rubs on a box: a dry creak that has a note (single wooden ticks, slower than a tone)"""
    y = np.zeros(ns(d + .2)); t0 = 0.0; f = 440 * 2 ** ((m - 69) / 12)
    while t0 < d: u = t0 / d; g = f * (1 + .05 * np.sin(np.pi * u)) * r.uniform(.99, 1.01); put(y, (.5 + .5 * np.sin(np.pi * min(1, u + .15))) * nrm(modal(.09, [(g, 1, .018), (g * 2.0, .6, .011), (g * 2.83, .5, .008), (g * 5.1, .3, .004)], r)), t0); t0 += r.uniform(.85, 1.2) / (rate[0] + (rate[1] - rate[0]) * np.sin(np.pi * u))
    return fades(hp(y, 420, 4), .0005, .03)
# ---- paper
def papertick(r):
    """THE TINY TICK of one sheet of paper that lands on its edge: a corner of card on a table"""
    t = tt(.03); return fades(add(nrm(modal(.03, [(2350, 1, .0035), (3900, .6, .0022), (6100, .25, .0012)], r)), .5 * nrm(bp(r.standard_normal(len(t)), 2200, 9000, 1)) * np.exp(-t / .0022)), .0003, .006)
def flutter(r, d=.4, rate=16, lo=1300, hi=6500):
    """one sheet flutters: separate soft flaps of thin dry paper"""
    y = np.zeros(ns(d + .06)); t0 = 0.0
    while t0 < d: u = t0 / d; put(y, (.35 + .65 * np.sin(np.pi * min(1, u + .08))) * r.uniform(.6, 1) * nrm(fades(bp(r.standard_normal(ns(.05)), lo * r.uniform(.8, 1.2), hi, 1) * np.exp(-tt(.05) / .011), .003, .02)), t0); t0 += r.uniform(.75, 1.3) / rate
    return y
def rustle(r, d=.5, dens=170, rise=.5):
    """MANY sheets at the same time: hundreds of tiny dry crackles, thick and wide, each with its own size"""
    n = ns(d); y = np.zeros(n + ns(.05)); bank = [nrm(fades(bp(r.standard_normal(ns(.03)), f, f * 2.6, 1) * np.exp(-tt(.03) / q), .0008, .01)) for f, q in zip(np.geomspace(900, 4800, 14), np.geomspace(.010, .003, 14))]
    for _ in range(int(dens * d)): u = r.random(); put(y, r.uniform(.35, 1) ** 1.3 * np.interp(u, [0, rise, .85, 1], [.25, 1, .8, 0]) * bank[int(r.integers(14))], u * d)
    return y
def slidein(r, d): t = tt(d); u = t / d; return fades(bp(r.standard_normal(len(t)), 4200, 8200, 1) * np.interp(u, [0, .75, .97, 1], [.25, .8, 1, 0]) * (.85 + .15 * np.sin(TAU * 31 * t)), .02, .02)      # sss: a thin sheet slides
def rub(r, d, lo=520, hi=2400): t = tt(d); u = t / d; return fades(bp(colored(len(t), r, .5), lo, hi, 2) * np.interp(u, [0, .25, .9, 1], [.5, 1, .55, 0]) * (.8 + .2 * np.sin(TAU * 23 * t)), .006, .02)      # thick dry card slides over a table
# ---- the town
def boom(r, d=1.1, f1=37.0, k=1.0):
    """A GIANT SETS HIS FOOT DOWN: a clean low skin that sinks, with enough whole overtones for a small loudspeaker"""
    t = tt(d); ph = phase(f1 * (1 + 1.5 * np.exp(-t / .045))); y = np.sin(ph) * np.exp(-t / .26) + .85 * np.sin(2 * ph + .3) * np.exp(-t / .14) + .65 * np.sin(3 * ph + .6) * np.exp(-t / .10) + .34 * np.sin(4 * ph) * np.exp(-t / .11) + .18 * np.sin(6 * ph) * np.exp(-t / .07)
    return fades(add(k * nrm(y * (1 - np.exp(-t / .0025))), .20 * nrm(lp(r.standard_normal(len(t)), 260, 2)) * np.exp(-t / .05)), .0008, .2)
def shutter(r, m=0.0):
    """a big wooden shutter falls shut on its frame: a hollow board WITH A NOTE, soft edge, and it bounces twice"""
    k = 2 ** (m / 12); b = lambda q: nrm(add(nrm(modal(.24, [(196 * k * q, 1, .045), (392 * k * q, .75, .032), (556 * k * q, .6, .022), (1010 * k * q, .3, .010)], r)), .7 * nrm(thump(r, 150 * min(k, 1.3), 62, .22, .05)), .14 * nrm(lp(tick(r, 1100, .003), 2600))))
    return fades(add(b(1), .28 * at(b(1.03), .085), .12 * at(b(1.05), .145)), .0008, .05)
def rattle(r, d=.3, k=1.0):
    """a wooden house shakes: loose boards knock"""
    y = np.zeros(ns(d + .1)); t0 = 0.0
    while t0 < d: put(y, np.exp(-t0 / (d * .5)) * r.uniform(.5, 1) * tok(r, -9 + 12 * np.log2(k) + r.uniform(-4, 4)), t0); t0 += r.uniform(.022, .045)
    return y
def whirr(r, d=.25, r0=14, r1=30):
    """a hat spins: a felt brim fans the air, single soft strokes that get quicker"""
    t = tt(d); q = r0 + (r1 - r0) * t / d; return fades(bp(r.standard_normal(len(t)), 700, 2600, 1) * (.5 + .5 * np.sin(phase(q))) ** 3 * np.interp(t / d, [0, .2, .8, 1], [.4, 1, .8, 0]), .004, .03)
def wheels(r, d=.45, r0=20, r1=9):
    """a tall cabinet on small wooden wheels: single dry knocks over the boards of the porch"""
    y = np.zeros(ns(d + .1)); t0 = 0.0; i = 0
    while t0 < d: u = t0 / d; put(y, (.45 + .55 * u) * (1 if i % 2 else .7) * tok(r, (-10, -7)[i % 2] + r.uniform(-.4, .4)), t0); t0 += 1 / (r0 + (r1 - r0) * u); i += 1
    return y
# ---- the village square
def thunk(r):
    """THE STAMP: one big square block of wood on a wooden plate: strict and bone dry, a note and no ring"""
    d = .16; t = tt(d); return fades(add(1.0 * nrm(modal(d, [(131, 1, .030), (262, .8, .022), (415, .55, .014), (698, .32, .008)], r)), .9 * nrm(thump(r, 165, 74, d, .030)), .10 * nrm(lp(tick(r, 1300, .002), 2600))), .0008, .04)
def village(r, d=.55):
    """everything in the village that stands loosely answers: boards, flower pots, small panes, each with its own dry note"""
    y = np.zeros(ns(d + .15)); t0 = 0.0
    while t0 < d:
        k = int(r.integers(3)); a = np.exp(-t0 / (d * .45)) * r.uniform(.5, 1); x = tok(r, r.uniform(-12, 0)) if k == 0 else nrm(modal(.09, [(r.uniform(900, 1500), 1, .016), (r.uniform(1900, 2600), .4, .008)], r)) if k == 1 else .6 * nrm(modal(.10, [(r.uniform(2100, 3100), 1, .014)], r)); put(y, a * x, t0); t0 += r.uniform(.014, .034)
    return fades(y, .0005, .04)
def cloth(r, d=.22):
    """a big dry cloth lands on a cushion: a broad soft pat, no flutter in it"""
    t = tt(d); return fades(hp(bp(colored(len(t), r, .8), 280, 1900, 1), 230, 3) * (1 - np.exp(-t / .006)) * np.exp(-t / .045), .001, .05)
def plate(r, d):
    """a broad flat plate slides in its wooden rail: dry even ticks that get quicker, with a note that climbs"""
    y = np.zeros(ns(d + .06)); t0 = 0.0
    while t0 < d: u = t0 / d; f = 330 * 2 ** (u * .75); put(y, (.4 + .6 * u) * nrm(modal(.05, [(f, 1, .012), (f * 2, .6, .008), (f * 3.4, .35, .004)], r)), t0); t0 += 1 / (34 + 26 * u)
    return fades(y, .001, .03)
def hoist(r, d):
    """far away something enormous is being raised: slow wooden cogs"""
    y = np.zeros(ns(d + .1)); t0 = 0.0
    while t0 < d: u = t0 / d; put(y, (.4 + .6 * u) * nrm(add(nrm(modal(.09, [(196, 1, .022), (392, .7, .014), (640, .4, .008)], r)), .4 * nrm(thump(r, 130, 70, .09, .025)))), t0); t0 += 1 / 11
    return fades(y, .001, .04)
