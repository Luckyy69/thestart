# Procedural sound atoms for "Waffle" (own numpy synthesis): giant crisp waffles that land, a sticker that peels, pings, dry clicks, wobbling blocks of rubber and wood. No voices, no whistling, nothing wet; nothing low that is rough.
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
# ---- the laboratory
def jelly(r, m=57, d=.6, wob=2.6, rate=7.5):
    """a block of rubbery jelly nods: one clean round tone whose pitch wobbles, slower and slower; a toy ruler, no noise in it, nothing wet"""
    t = tt(d); u = t / d; w = np.sin(TAU * np.cumsum(rate * (1 - .25 * u)) / SR) * wob * np.exp(-t / (d * .45)); ph = phase(440 * 2 ** ((m + 3 * np.exp(-t / .02) + w - 69) / 12)); return fades((np.sin(ph) + .42 * np.sin(2 * ph + .4) + .20 * np.sin(3 * ph) + .06 * np.sin(4 * ph)) * (.65 + .35 * np.cos(TAU * np.cumsum(rate * (1 - .25 * u)) / SR)) * np.exp(-t / (d * .38)) * (1 - np.exp(-t / .003)), .001, .06)
# ---- square tiles
def tile(r, m=74, body=1.0):
    """a big square tile clicks into its place: a glazed block WITH A NOTE (m), a dry edge, a little wood behind it"""
    f = 440 * 2 ** ((m - 69) / 12); return fades(add(nrm(modal(.34, [(f, 1, .070), (f * 2.0, .28, .035), (f * 2.76, .30, .020), (f * 5.4, .10, .007)], r)), .55 * body * nrm(thump(r, 190, 86, .16, .03)), .22 * nrm(tick(r, 1700, .0018)), .35 * nrm(modal(.12, [(612, 1, .012), (1010, .5, .008)], r))), .0005, .05)
def clonk(r, m=74):
    """THE LAST TILE: a colossal picture is complete: a huge hollow box, the home note in three octaves, a deep floor"""
    f = 440 * 2 ** ((m - 69) / 12); d = .9; t = tt(d); ph = phase(f / 8 * (1 + .10 * np.exp(-t / .012)))
    low = (np.sin(ph) + .9 * np.sin(2 * ph + .3)) * np.exp(-t / .16) + .3 * np.sin(3 * ph) * np.exp(-t / .07)
    return fades(add(2.3 * nrm(low * (1 - np.exp(-t / .002))), .34 * nrm(modal(d, [(f, 1, .19), (f / 2, .5, .10), (f * 2, .28, .08), (f * 2.76, .16, .03)], r)), .12 * nrm(crate(r, 1.0)), .20 * nrm(tick(r, 1600, .002))), .0006, .15)
def brake(r, d, m0=81, m1=60):
    """soft square brakes: a clean note sinks, with the felt of the pads over it (one steady falling tone, no squeal, no buzz)"""
    t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m0 + (m1 - m0) * u ** .8 - 69) / 12)); return fades(add((np.sin(ph) + .22 * np.sin(2 * ph) + .10 * np.sin(3 * ph)) * np.interp(u, [0, .1, .8, 1], [0, 1, .7, 0]), .22 * nrm(bp(r.standard_normal(len(t)), 900, 3200, 1)) * np.interp(u, [0, .3, 1], [.3, 1, .1])), .003, .03)
def roller(r, d, r0=36, r1=70, k=1.0):
    """a blind rolls down over a small ratchet: single dry clicks, quicker and quicker, each a little lower"""
    y = np.zeros(ns(d + .06)); t0 = 0.0
    while t0 < d: u = t0 / d; put(y, (.6 + .4 * u) * nrm(modal(.05, [(1500 * k * (1 - .35 * u), 1, .006), (2650 * k * (1 - .35 * u), .4, .003), (640 * k, .5, .007)], r)), t0); t0 += 1 / (r0 + (r1 - r0) * u)
    return fades(y, .0005, .02)
def rubber(r, m=43, d=.7):
    """THE BLIND STOPS: a wide rubber edge on the floor: one deep round tone that nods a few times, clean, and a dull board"""
    return fades(add(1.0 * nrm(jelly(r, m, d, 2.4, 7.0)), 1.5 * nrm(thump(r, 150, 47, .45, .10)), .5 * nrm(crate(r, .95)), .35 * nrm(jelly(r, m + 12, d * .6, 2.4, 7.0))), .0008, .08)
def switch(r, k=1.0): return add(nrm(modal(.05, [(1240 * k, 1, .007), (2230 * k, .5, .004), (560 * k, .7, .010)], r)), .6 * at(nrm(modal(.04, [(1720 * k, 1, .004), (760 * k, .6, .008)], r)), .022))      # a big square lamp switch
def tock2(r, hi=True): return fades(add(nrm(modal(.12, [((880 if hi else 660), 1, .018), ((1760 if hi else 1320), .4, .010), (2640, .2, .005)], r)), .3 * nrm(thump(r, 190, 100, .08, .02))), .0005, .02)      # one square tick of the big clock

# ---- waffles
def crumbs(r, d=.14, dens=420, lo=1100, hi=4200, tau=.045):
    """a crisp crust gives way: many tiny DRY grains, most of them at once (no hiss, no slap)"""
    y = np.zeros(ns(d + .04)); bank = [nrm(fades(modal(.03, [(f, 1, .0030), (f * 1.71, .5, .0018)], r) + .3 * bp(r.standard_normal(ns(.03)), f * .8, f * 1.9, 1) * np.exp(-tt(.03) / .002), .0006, .01)) for f in np.geomspace(lo, hi, 12)]
    for _ in range(int(dens * d)): u = min(r.exponential(tau), d); put(y, r.uniform(.3, 1) * np.exp(-u / (2 * tau)) * bank[int(r.integers(12))], u)
    return fades(y, .0005, .03)
def whump(r, k=1.0, f1=41.0):
    """A GIANT WAFFLE LANDS: heavy (a clean deep skin), soft (a cushion of air goes out under it), crisp (its crust); k = how giant"""
    return fades(add(2.2 * nrm(boom(r, .8 + .4 * k, f1)), .55 * nrm(crate(r, .95 / k ** .3)), .40 * nrm(crumbs(r, .14 + .06 * k)), .22 * at(nrm(puff(r, .62, .28)), .006), .10 * at(nrm(crumbs(r, .16, 160, 1500, 4600, .07)), .07)), .0008, .18)
def rush(r, d, f0=1500, f1=420):
    """something huge and flat comes down: wide soft air that sinks and grows (a broad band: no whistle)"""
    n = ns(d); u = np.linspace(0, 1, n); fc = lambda T: f0 * (f1 / f0) ** np.clip(T / d, 0, 1); x = shape(colored(n, r, .7), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / .75) ** 2), 1024, 256)
    return fades(x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(.05)), 0)) + 1e-9) * (.30 + .70 * u ** 1.6), .004, .012)
def peel(r, d):
    """a big flat sticker comes off a dry board: separate little rips of dry paper, slow at first, then quicker and higher; NOTHING low, nothing tacky"""
    y = np.zeros(ns(d + .06)); t0 = 0.0
    while t0 < d: u = t0 / d; f = 1300 * 2 ** (1.1 * u) * r.uniform(.9, 1.1); put(y, (.45 + .55 * u) * r.uniform(.6, 1) * nrm(fades(bp(r.standard_normal(ns(.03)), f, f * 2.4, 1) * np.exp(-tt(.03) / .006), .0010, .012)), t0); t0 += r.uniform(.6, 1.4) / (26 + 62 * u ** 1.5)
    return fades(hp(y, 800, 4), .001, .03)
def ping(m, r, br=1.0, d=.7, sag=0.0):
    """THE CELL LIGHTS UP: a bright little bell with a square toy in it; br = how fresh it still is; sag = how many semitones the note hangs through while it rings"""
    t = tt(d); q = m - sag * (1 - np.exp(-t / .12)); f = 440 * 2 ** ((q - 69) / 12); ph = phase(f); y = np.sin(ph) * np.exp(-t / (.20 + .10 * br)) + br * (.45 * np.sin(2 * ph) * np.exp(-t / .16) + .22 * np.sin(3 * ph) * np.exp(-t / .07) + .20 * np.sin(2.76 * ph) * np.exp(-t / .05) + .10 * np.sin(5.4 * ph) * np.exp(-t / .02))
    return fades(y * (1 - np.exp(-t / (.0012 + .010 * (1 - br)))), .0006, .08)
def wobblock(r, m=69, d=.26, wood=1.0):
    """a letter hops off as a block of rubber and wood: a dry knock WITH A NOTE, and the note nods three times. High and clean: no bass, no noise, no buzz"""
    t = tt(d); w = 1.9 * np.exp(-t / (d * .5)) * np.sin(TAU * 13 * t); ph = phase(440 * 2 ** ((m + w - 69) / 12)); return fades(hp(add(.8 * nrm((np.sin(ph) + .30 * np.sin(2 * ph) + .12 * np.sin(3 * ph)) * np.exp(-t / (d * .32)) * (1 - np.exp(-t / .002))), .8 * wood * nrm(I.xylo(m, r, .2)), .55 * wood * nrm(tok(r, m - 77))), 260, 4), .0006, .04)
def signclack(r):
    """CLOSED: a small flat wooden sign stands up on its little foot: clack, and once more, softer"""
    b = lambda k: nrm(add(nrm(modal(.12, [(587 * k, 1, .020), (1190 * k, .6, .012), (2050 * k, .3, .006)], r)), .45 * nrm(thump(r, 200, 96, .10, .02)))); return fades(add(b(1), .30 * at(b(1.08), .058)), .0005, .03)
def crack(r):
    """something small and flat breaks, very dry: three tiny splinters within 30 ms"""
    y = np.zeros(ns(.10)); [put(y, g * nrm(modal(.04, [(f, 1, .0040), (f * 1.63, .7, .0028), (f * .52, .5, .006)], r)), t0) for t0, f, g in ((0, 1850, 1), (.011, 2500, .6), (.028, 1420, .45))]; return fades(y, .0004, .02)
def plop(r): return fades(hp(add(nrm(bloop(520, 1050, .10, .030, .08)), .5 * nrm(I.xylo(84, r, .12))), 350), .001, .03)      # tiny, dry and far down: a pebble of light goes into the cloud
