# Procedural sound atoms for "Two people are fighting over one cake" (own numpy synthesis; kit grown over the last films, new here: the CAKE at the end). No voices, nothing wet, no animal calls; nothing low that is rough.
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

# ---- boxes, springs and air (from the last film)
def hopper(r, m=66, up=15, d=.5):
    """PHONE HOPS: a clean rubber band lets go: the note leaps up and nods, quicker than a big spring; one round tone, no noise, nothing wet"""
    t = tt(d); u = t / d; nod = 2.6 * np.sin(TAU * np.cumsum(17 - 8 * u) / SR) * np.exp(-t / (d * .34)) * (1 - np.exp(-t / .03)); ph = phase(440 * 2 ** ((m + up * (1 - np.exp(-t / .045)) + nod - 69) / 12))
    return fades((np.sin(ph) + .34 * np.sin(2 * ph + .4) + .22 * np.sin(3 * ph) + .05 * np.sin(5 * ph)) * np.exp(-t / (d * .30)) * (1 - np.exp(-t / .002)), .0008, .05)
def lid(r, k=1.0):
    """THE BOX LID: a flat square wooden lid falls shut on its box: clack, and one tiny second clack"""
    one = lambda q: nrm(add(nrm(modal(.2, [(286 * k * q, 1, .030), (471 * k * q, .8, .022), (803 * k * q, .55, .013), (1390 * k * q, .28, .006)], r)), .75 * nrm(thump(r, 170, 72, .18, .04)), .20 * nrm(tick(r, 1700, .0018)))); return fades(add(one(1), .22 * at(one(1.06), .075)), .0006, .03)
def stamp(r):
    """NO: ONE DRY WOODEN STAMP: a square block of hard wood on a wooden desk; short, close, no room, nothing after it"""
    return fades(add(1.35 * nrm(thump(r, 172, 64, .16, .036)), nrm(modal(.15, [(214, 1, .024), (392, .8, .017), (655, .5, .011), (1130, .24, .006)], r)), .16 * nrm(tick(r, 1500, .0018))), .0007, .03)
def whumm(r, d=1.25):
    """TRASH: something huge and soft lands far down in a big bin of cushions: a deep clean skin that nods, comic, never a crash"""
    t = tt(d); w = 1 + .10 * np.sin(TAU * 6.2 * t) * np.exp(-t / .22); ph = phase(41 * (1 + 1.6 * np.exp(-t / .05)) * w); y = np.sin(ph) * np.exp(-t / .30) + .95 * np.sin(2 * ph + .3) * np.exp(-t / .20) + .70 * np.sin(3 * ph + .6) * np.exp(-t / .13) + .36 * np.sin(4 * ph) * np.exp(-t / .11) + .16 * np.sin(6 * ph) * np.exp(-t / .07)
    return fades(add(nrm(y * (1 - np.exp(-t / .003))), .22 * nrm(lp(r.standard_normal(len(t)), 240, 2)) * np.exp(-t / .07)), .0008, .25)
def dust(r, d=.6): t = tt(d); return fades(bp(colored(len(t), r, .5), 700, 3600, 2) * (1 - np.exp(-t / .03)) * np.exp(-t / (d * .32)) * (.8 + .2 * np.sin(TAU * 9 * t)), .01, .1)      # a wide soft cloud of dust, dry
def deskbell(r, d=.8):
    """a small square desk bell, struck ONCE: a hard little button, one high dry ring; no second note"""
    return fades(add(nrm(modal(d, [(2217, 1, .20), (2224, .4, .18), (4660, .30, .07), (7100, .10, .03)], r)), .35 * nrm(modal(.05, [(1240, 1, .006), (640, .8, .009)], r))), .0005, .08)
def hatch(r, k=1.0):
    """a wide flat hatch falls shut in a wooden desk: clack, with a dull tin edge"""
    one = lambda q: nrm(add(nrm(modal(.24, [(232 * k * q, 1, .032), (377 * k * q, .85, .026), (618 * k * q, .6, .018), (955 * k * q, .34, .012), (1540 * k * q, .15, .008)], r)), 1.0 * nrm(thump(r, 160, 58, .22, .05)), .16 * nrm(tick(r, 1500, .002)))); return fades(add(one(1), .26 * at(one(1.05), .08), .10 * at(one(1.08), .13)), .0007, .04)
def valve(r, d=.42):
    """PHONE SIGHS = AN AIR VALVE: a tiny tin click and a flat even hiss of pressed air that runs out; one fixed wide band: it never opens, closes or bends, there is no tone and no low end in it: nothing that breathes or speaks"""
    t = tt(d); x = hp(bp(r.standard_normal(len(t)), 2100, 7600, 2), 1700, 4); x = x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(.012)), 0)) + 1e-9) * .3
    return fades(add(nrm(x * np.interp(t, [0, .008, .10, d], [0, 1, .72, 0])), .35 * nrm(modal(.03, [(2450, 1, .004), (1310, .5, .005)], r))), .0008, .06)
def knock(r, k=1.0): return fades(add(nrm(modal(.09, [(243 * k, 1, .011), (437 * k, .6, .008), (790 * k, .30, .004)], r)), .5 * nrm(thump(r, 150, 88, .07, .016)), .10 * nrm(tick(r, 1300, .0015))), .0006, .02)      # a mallet that hits the bare wooden frame: no bar, no note
def carpetroll(r, d):
    """a rolled carpet runs out over boards: soft heavy flops, quicker and quicker, thick cloth over them"""
    y = np.zeros(ns(d + .12)); t0 = 0.0
    while t0 < d: u = t0 / d; put(y, (.55 + .45 * u) * nrm(add(nrm(thump(r, 150, 80, .10, .022)), .5 * nrm(flap(r, .08, 420, 1900)))), t0); t0 += .085 - .045 * u
    return fades(add(y, .5 * nrm(rub(r, d, 380, 1700))), .002, .05)

# ---- the rooftops
def clicks(r, n=24, spread=.030, m=6.0):
    """A WHOLE SQUARE MOVES AT ONCE: many small dry wooden clicks, each its own size, crowded round one moment"""
    y = np.zeros(ns(.16)); t0 = np.sort(np.abs(r.normal(0, spread, n))); t0 = t0 - t0[0]
    for q in t0: put(y, r.uniform(.35, 1) * nrm(tok(r, m + r.uniform(-7, 9))), min(q, .11))
    return fades(y, .0004, .02)
def fwip(r, d=.13, lo=520, hi=2300):
    """THE COMMON HEAD-TURN WHIP: soft cloth air that swells and stops; no crack at its end"""
    t = tt(d); u = t / d; e = np.interp(u, [0, .10, .72, .90, 1], [.12, .4, 1, .35, 0]); x = shape(colored(len(t), r, .6), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (lo * (hi / lo) ** np.clip(T / d, 0, 1))[None, :]) / .55) ** 2), 512, 128)
    return fades(nrm(x[:len(t)]) * e, .0015, .012)
def slap(r):
    """THE POSTER HITS THE WALL: a flat sheet of heavy paper on plaster: a broad soft-edged smack, then it settles with two loose flaps"""
    one = lambda k: nrm(add(1.25 * nrm(thump(r, 185 * k, 64, .26, .060)), nrm(modal(.2, [(204 * k, 1, .032), (341 * k, .8, .024), (562 * k, .6, .015), (940 * k, .35, .008)], r)), .45 * nrm(lp(flap(r, .10, 420, 1900), 2100, 2))))
    return fades(add(one(1), .24 * at(nrm(flap(r, .09, 380, 1700)), .105), .12 * at(nrm(flap(r, .09, 420, 1900)), .175)), .0007, .04)
def leaf(r, k=1.0):
    """one square calendar leaf flips up: a dry flick of card and its tiny edge"""
    return fades(add(nrm(flap(r, .055, 900 * k, 3600 * k)), .55 * nrm(papertick(r)), .35 * nrm(tok(r, 5 + 12 * np.log2(k)))), .0004, .012)
def latch(r, k=1.0): return add(nrm(modal(.05, [(1080 * k, 1, .008), (1950 * k, .5, .004), (470 * k, .8, .012)], r)), .7 * at(nrm(modal(.04, [(1500 * k, 1, .005), (640 * k, .7, .010)], r)), .034))      # a small square suitcase: click-clack
def felthat(r, k=1.0): return fades(add(nrm(thump(r, 195 * k, 92, .13, .028)), .55 * nrm(lp(puff(r, .8 * k, .14), 1500)), .35 * nrm(tok(r, -9 + 12 * np.log2(k)))), .0008, .03)      # a small felt hat drops into its place
def door(r, d):
    """A GRAND SLOW DOOR: wide old wood that slides up in stone: slow tuned creaks that climb, and a wide dull rolling under them"""
    n = ns(d); u = np.arange(n) / n; y = np.zeros(ns(d + .25)); t0, i = 0.0, 0
    while t0 < d - .04: q = t0 / d; f = 392 * 2 ** (7 * q / 12) * r.uniform(.985, 1.015); put(y, (.5 + .5 * q) * nrm(modal(.10, [(f, 1, .022), (f * 1.5, .5, .014), (f * 2.83, .4, .008), (f * 4.6, .2, .004)], r)), t0); t0 += 1 / (13 + 9 * q)
    roll = bp(colored(n, r, .8), 190, 760, 2) * np.interp(u, [0, .12, .9, 1], [.3, 1, .8, 0]) * (.75 + .25 * np.sin(TAU * 11 * u * d)); return fades(add(y, .55 * nrm(roll)), .002, .06)
def wing(r, k=1.0, d=.17): t = tt(d); return fades(bp(colored(len(t), r, .7), 300 * k, 1250 * k, 2) * np.sin(np.pi * np.clip(t / d, 0, 1) ** .55) ** 2, .003, .03)      # one soft broad stroke of a wing: only air
def landing(r, d=1.5):
    """THE MOTHER LANDS: something enormous, elegant and soft sets down: a deep clean skin that sinks and nods once, a cushion of air, never a crash"""
    t = tt(d); w = 1 + .06 * np.sin(TAU * 4.6 * t) * np.exp(-t / .25); ph = phase(43.6 * (1 + 1.7 * np.exp(-t / .055)) * w); y = np.sin(ph) * np.exp(-t / .34) + .95 * np.sin(2 * ph + .3) * np.exp(-t / .22) + .75 * np.sin(3 * ph + .6) * np.exp(-t / .15) + .42 * np.sin(4 * ph) * np.exp(-t / .12) + .20 * np.sin(6 * ph) * np.exp(-t / .08)
    return fades(add(nrm(y * (1 - np.exp(-t / .0035))), .20 * nrm(lp(r.standard_normal(len(t)), 300, 2)) * np.exp(-t / .09), .07 * nrm(wing(r, .9, .34))), .0008, .3)
def tuft(r, m=69, d=.42):
    """THE TUFT SPRINGS UP: one clean round rubber note, up and nodding"""
    return hopper(r, m, 10, d)

# ---- the fridge and the show
def bonk(r, k=1.0):
    """NOTHING: ONE DRY FLAT WOODEN BONK: a hollow box with a wrong, closed note (between the keys), short, close, no room, nothing after it"""
    f = 152.0 * k; return fades(add(nrm(modal(.20, [(f, 1, .034), (f * 1.98, .9, .028), (f * 2.83, .55, .016), (f * 4.7, .25, .008)], r)), .8 * nrm(stamp(r)), .10 * nrm(tick(r, 1500, .0015))), .0007, .03)
def fdoor(r):
    """THE FRIDGE DOOR SHUTS: one wide heavy leaf on a soft rubber seal: a dull padded clonk, a small latch in it"""
    return fades(add(nrm(modal(.3, [(98, 1, .050), (196, .9, .040), (311, .55, .024), (523, .3, .012)], r)), 1.0 * nrm(thump(r, 150, 52, .32, .07)), .35 * at(nrm(switch(r, .8)), .012), .25 * nrm(lp(puff(r, .8, .16), 1600))), .0008, .05)
def fopen(r, d=.32):
    """THE FRIDGE DOOR OPENS: the seal lets go (a dry tock), then only air that swings past"""
    return add(nrm(add(nrm(tok(r, -10)), .7 * nrm(thump(r, 170, 90, .10, .022)))), .55 * at(nrm(fwip(r, d, 380, 1700)), .008))
def lampclack(r, k=1.0): return fades(add(nrm(modal(.16, [(520 * k, 1, .022), (1040 * k, .6, .014), (1610 * k, .4, .008)], r)), .6 * nrm(thump(r, 170, 80, .12, .028)), .3 * nrm(switch(r, 1.0))), .0006, .02)      # a very big square lamp switches on

# ---- the station and the driver's cab
def enamel(r, d=1.0):
    """RULE: A BIG ENAMEL BOARD drops into its hooks: a round clang of thick coated tin (steady tones, soft edge) over a wooden wall that takes the blow"""
    return fades(add(1.0 * nrm(modal(d, [(294, 1, .30), (438, .8, .24), (701, .75, .20), (1066, .55, .14), (1523, .34, .09), (2104, .16, .05)], r)), 1.1 * nrm(thump(r, 170, 60, .3, .06)), .5 * nrm(crate(r, 1.0)), .12 * nrm(tick(r, 1500, .002))), .0008, .15)
def flapcard(r, k=1.0):
    """one flap of a departure board turns: three dry card flicks and a small stop"""
    y = np.zeros(ns(.2))
    for i, q in enumerate((0, .026, .052, .078)): put(y, (1, .55, .65, .8)[i] * leaf(r, k * (1 + .04 * i)), q)
    return fades(y, .0004, .02)
def clock(r): return fades(add(nrm(modal(.16, [(742, 1, .024), (1490, .5, .014), (2310, .2, .006)], r)), .5 * nrm(thump(r, 180, 95, .1, .022))), .0006, .03)      # ONE tick of the station clock
def popper(r):
    """THE HAT LID POPS: a cork without a bottle: one clean round note that jumps up, a small wooden lid"""
    return fades(add(nrm(bloop(260, 780, .16, .05)), .7 * nrm(tok(r, 0)), .5 * nrm(thump(r, 190, 90, .12, .028))), .0006, .03)
def bubblet(r, m=84, up=3): return fades(add(nrm(slide(m, m + up, .10, .12)), .25 * nrm(tok(r, 9))), .001, .03)      # the spirit level: a tiny blip

# ---- the carpet house, the door, the charges
def zapchirp(r, d=.50, m0=100, m1=47):
    """ZAP: a bright round toy note that dives five octaves and bounces at the bottom: a clean musical tone, no noise, no crackle, no buzz"""
    t = tt(d); u = t / d; m = m1 + (m0 - m1) * np.exp(-u * 3.6) + 4 * np.sin(TAU * 13 * t) * np.clip((u - .35) / .2, 0, 1) * np.exp(-u * 2.2); ph = phase(440 * 2 ** ((m - 69) / 12))
    return fades((np.sin(ph) + .34 * np.sin(2 * ph + .4) + .20 * np.sin(3 * ph)) * (1 - np.exp(-t / .002)) * np.interp(u, [0, .5, 1], [1, .8, 0]), .001, .04)
def poff(r, k=.5):
    """THE CAT GETS FLUFFIER, deadpan: poff: a cushion fills up at one stroke; k 0 .. 1 = how big; dry cloth air over a soft round pat, nothing wet"""
    d = .20 + .40 * k; t = tt(d); f0 = 230 * 2 ** (-1.4 * k); air = lp(hp(colored(len(t), r, .5), 420 - 180 * k, 2), 2600 - 900 * k, 2); air = air / np.sqrt(np.mean(air[:ns(.1)] ** 2))
    return fades(1.0 * np.sin(phase(f0 * (1 + .45 * np.exp(-t / .02)))) * (1 - np.exp(-t / .002)) * np.exp(-t / (.022 + .115 * k)) + .16 * air * (1 - np.exp(-t / .004)) * np.exp(-t / (.026 + .06 * k)), .001, .04)
def counter(steps, tot):
    """a square counter board races: one dry click with a small note for every step, the note climbs with the number; steps = [(s, 0..1)]"""
    y = np.zeros(ns(tot + .1)); q = rng(77)
    for s, u in steps: m = 74 + 24 * u; f = 440 * 2 ** ((m - 69) / 12); put(y, (.6 + .4 * u) * nrm(modal(.07, [(f, 1, .014), (f * 1.5, .4, .008), (690, .5, .008)], q)), s)
    return fades(y, .0004, .03)
def squeak(r):
    """a small rubber mat rubs on a polished floor: two tiny clean toy notes, dry"""
    return fades(add(nrm(slide(88, 92, .07, .1)), .9 * at(nrm(slide(91, 87, .08, .1)), .085), .3 * nrm(tok(r, 6))), .002, .02)
def rolling(d, m=41):
    """soft round thunder from kettledrums: single strokes that grow together"""
    y = np.zeros(ns(d + .5)); q = rng(78); t0 = 0.0; i = 0
    while t0 < d: put(y, (.3 + .7 * (1 - t0 / d)) * nrm(I.timp(m if i % 2 else m - 5, q, .5)), t0); t0 += .060; i += 1
    return fades(lp(y, 900, 2), .002, .15)

# ---- the snow, the noise blocks, the shutters
def divelp(x, pts):
    """a treble that dives (or opens): a low-pass whose corner follows pts = [(s, Hz)], blended from fixed filters an octave apart"""
    pos = np.interp(np.arange(len(x)) / SR, [q[0] for q in pts], [np.log2(q[1]) for q in pts]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); return sum(lp(x, min(2 ** q, 20000), 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
def fwump(r, k=.5):
    """THE SNOW SWALLOWS: a thick soft layer of snow closes over something: one low round pad of a tone that only sinks a hair, and a dull cushion of air over it; ONE hump, never a glide upwards, nothing wet; k 0 .. 1 = how big"""
    d = .26 + .62 * k; t = tt(d); f0 = 112 * 2 ** (-1.15 * k); ph = phase(f0 * (1 + .22 * np.exp(-t / (.03 + .04 * k)))); tau = .055 + .13 * k; a = .007 + .005 * k
    y = (np.sin(ph) + .55 * np.sin(2 * ph + .3) + .30 * np.sin(3 * ph + .6) + .13 * np.sin(4 * ph)) * (1 - np.exp(-t / a)) * np.exp(-t / tau); air = lp(hp(colored(len(t), r, .6), 170, 1), 900 - 250 * k, 3); air = air / (np.sqrt(np.mean(air ** 2)) + 1e-9)
    return fades(add(nrm(y), .10 * air * (1 - np.exp(-t / (a * 1.4))) * np.exp(-t / (tau * 1.1))), .003, .06)
def noise(kind, r, m, hold=0.0, dive=.24, stab=.24, lev=.34):
    """A NOISE BLOCK: its own instrument; after the stab the note flies on more quietly for `hold` seconds, and then the snow takes it: level and treble dive together within `dive` seconds (0 = nobody swallows it)"""
    d = (hold + dive + .02) if dive else stab
    x = {"hey": I.toot, "honk": I.honk, "ding": I.bong}[kind](m, r, d if kind != "ding" else max(d, .5)); x = nrm(x); t = np.arange(len(x)) / SR
    if not dive: return x
    e = np.interp(t, [0, stab * .7, stab * 1.2, hold, hold + dive * .5, hold + dive], [1, .9, lev, lev, lev * .12, 0]) if hold > stab * 1.25 else np.interp(t, [0, hold, hold + dive * .5, hold + dive], [1, .8, .10, 0])
    return fades(divelp(x * e, [(0, 7500), (max(hold, .001), 7000), (hold + dive * .45, 420), (hold + dive, 130)])[:ns(hold + dive)], .0008, .03)
def pillow(x, fc=520): return lp(x, fc, 3)      # heard through a pillow
def panel(r, m=0.0, last=False):
    """ONE SQUARE SHUTTER of the crystal hotel slams: tight, dry, wood and glass WITH A NOTE, over in a tenth of a second"""
    k = 2 ** (m / 12); return fades(lp(add(nrm(modal(.13, [(392 * k, 1, .020), (784 * k, .6 / k ** .8, .013), (1240 * k, .42 / k ** .8, .008), (2090 * k, .24 / k ** .8, .010)], r)), .75 * nrm(thump(r, 175 * min(k, 1.4), 80, .12, .026)), .22 * nrm(tick(r, 1900, .0016))), 4200), .0006, .02)
def gate(r):
    """THE LAST PANEL: a wall as big as a house shuts: a giant dry skin, a hall of wood, one hard ring of ice over it"""
    return fades(add(1.5 * nrm(boom(r, 1.0, 43.6)), 1.0 * nrm(crate(r, .9)), .8 * nrm(shutter(r, -5)), .8 * nrm(I.timp(36, r, .7)), .42 * nrm(modal(.8, [(523, 1, .16), (784, .8, .13), (1319, .5, .10), (2093, .22, .06)], r)), .5 * nrm(lampclack(r, .8))), .0008, .15)
def clink(r, m=84, d=.4):
    """a noise hits the hard ice: a bright dry clink with a note, stone behind it"""
    f = 440 * 2 ** ((m - 69) / 12); return fades(add(nrm(modal(d, [(f, 1, .070), (f * 1.51, .5, .045), (f * 2.76, .30, .024)], r)), .6 * nrm(tok(r, 3)), .4 * nrm(thump(r, 220, 120, .08, .016))), .0005, .04)
def frostrise(r, d):
    """THE FREEZE RUNS ACROSS: small ice crystals set one after the other, quicker, higher, brighter; every one is a clean tiny note"""
    y = np.zeros(ns(d + .35)); sc = (72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96, 98, 100, 103, 105, 108); n = 26
    for i in range(n): u = i / (n - 1); m = sc[int(round(u * (len(sc) - 1)))]; put(y, (.35 + .65 * u) * nrm(I.cglass(m, r, .28)) + 0, d * u ** .8)
    return add(y, .16 * nrm(at(bp(r.standard_normal(ns(d)), 3000, 7500, 1) * np.linspace(0, 1, ns(d)) ** 2, 0)))
def slip(r, d):
    """a wide flat body slides over polished ice: an even dry hiss of wood on ice that dies, no squeal"""
    t = tt(d); return fades(bp(colored(len(t), r, .4), 900, 3600, 2) * np.interp(t / d, [0, .12, 1], [.3, 1, .12]) * (.85 + .15 * np.sin(TAU * 17 * t)), .008, .04)
def cover(r, d):
    """a thick fresh cover of snow is drawn over the pile: wide, soft, dull"""
    t = tt(d); return fades(bp(colored(len(t), r, .7), 220, 1300, 2) * np.sin(np.pi * np.clip(t / d, 0, 1) ** .8) ** 1.3, .02, .05)
def toot_up(r): return nrm(add(nrm(I.toybrass(67, r, .09, 1.0)), .4 * nrm(I.mutebrass(67, r, .09, .8, 67))))      # the little note before the big one: pa-

# ---- the meadow after rain
def flatup(r, k=1.0):
    """A NEW RAINBOW IS PUT UP like a scenery flat: a short swing of canvas, then a wide light board stands: clack"""
    return add(.45 * nrm(fwip(r, .09, 500, 2100)), at(nrm(add(nrm(lid(r, 1.1 * k)), .5 * nrm(thump(r, 160, 70, .16, .035)))), .012))
def board(r):
    """NOPE: ONE FLAT DRY BOARD slaps up out of the grass: hard wood, close, no room, nothing after it"""
    return fades(add(1.5 * nrm(thump(r, 165, 58, .20, .045)), 1.1 * nrm(stamp(r)), .9 * nrm(modal(.18, [(147, 1, .030), (294, .8, .022), (415, .6, .016), (740, .3, .008)], r))), .0008, .04)
def grass(r, d=.09): t = tt(d); return fades(bp(colored(len(t), r, .5), 600, 3200, 2) * np.interp(t, [0, .010, d], [0, 1, 0]) ** 1.5, .002, .02)      # one step in wet grass: a short dry brush of blades
def drop(r, m=76):
    """a square drop is hit by light: a round glass key with a small wooden heart"""
    f = 440 * 2 ** ((m - 69) / 12); return fades(add(nrm(modal(.4, [(f, 1, .12), (f * 2.76, .30, .035), (f * 5.4, .08, .010)], r)), .45 * nrm(tok(r, 2))), .0006, .06)

# ---- the sugar cube, the crowd, the doors, the arena
def sugar(r, m=77):
    """THE SUGAR CUBE touches the table: a dry crisp little block WITH A NOTE, a few grains after it"""
    y = add(nrm(tile(r, m)), .7 * nrm(block(r, 4)), .30 * nrm(modal(.09, [(3100, 1, .006), (4300, .6, .004)], r)))
    for q, g in ((.045, .10), (.066, .07), (.095, .05)): y = add(y, g * at(nrm(papertick(r)), q))
    return fades(y, .0006, .04)
def crowd(r, d=.35, n=90, lo=0, hi=1, up=1):
    """A CROWD MOVES (no voices): hundreds of square hats and shoes: small wooden notes from a chord, crowded and wide; up = the wave climbs"""
    y = np.zeros(ns(d + .15)); sc = (65, 69, 72, 77, 81, 84, 89)
    for q in np.sort(r.random(n)): k = int(np.clip((q if up > 0 else 1 - q) * 7 + r.normal(0, 1.2), 0, 6)); put(y, r.uniform(.3, 1) * np.sin(np.pi * min(1, q + .12)) ** .7 * nrm(add(nrm(I.woodblock(sc[k], r, .07)), .5 * nrm(tok(r, -6 + 2 * k)))), q * d)
    return fades(y, .001, .04)
def panes(r, d=.3, n=22):
    """MANY TINY WINDOWS rattle for joy: small dry glass notes from one chord"""
    y = np.zeros(ns(d + .2))
    for q in np.sort(r.random(n)) ** 1.2: put(y, r.uniform(.4, 1) * (1 - .6 * q) * nrm(add(nrm(I.cglass(int(r.choice((77, 81, 84, 89, 93))), r, .14)), .6 * nrm(tok(r, 9)))), q * d)
    return fades(y, .0008, .05)
def swirl(r, d):
    """EVERYBODY GOES IN: one long arc of air that narrows and climbs, turning round quicker and quicker; only air, no whistle"""
    t = tt(d); u = t / d; x = shape(colored(len(t), r, .6), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (360 * 7.0 ** np.clip(T / d, 0, 1) ** 1.3)[None, :]) / .6) ** 2), 1024, 256)[:len(t)]; e = np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(.05)), 0)) + 1e-9
    return fades(x / e * .3 * (.62 + .38 * np.sin(phase(6 + 12 * u))) * np.interp(u, [0, .15, .85, 1], [.35, .7, 1, .1]), .006, .02)
def boxdoor(r, k=1.0): return fades(add(nrm(latch(r, .9 * k)), .55 * at(nrm(tunedcreak(r, 67 + 12 * np.log2(k), .05, (40, 60))), .015), .8 * at(nrm(knock(r, k)), .070)), .0006, .03)      # a small square door: click, and it swings against its frame
def tier(r, k=1.0): return fades(add(1.2 * nrm(crate(r, k)), 1.0 * nrm(boom(r, .7, 55 * k)), .5 * nrm(shutter(r, 12 * np.log2(k) - 3)), .3 * nrm(clicks(r, 16, .03, 0))), .0008, .1)      # a whole ring of stands locks into its place
def pyramid(r, m): return fades(add(1.0 * nrm(crate(r, 2 ** ((m - 65) / 24))), .8 * nrm(tile(r, m)), .7 * nrm(thump(r, 160, 60, .2, .045)), .3 * nrm(clicks(r, 10, .02, 2))), .0008, .05)      # ten flat pyramids in one row: stone on stone, with a note

# ---- THE CARDS: crisp, dry, thin card stock; every flick is its own small sound
def cardflick(r, k=1.0):
    """ONE CARD snaps: a very short crisp edge, the thin body of the card behind it, a hint of wood"""
    t = tt(.05); return fades(add(1.0 * nrm(lp(bp(r.standard_normal(len(t)), 1700 * k, 6500, 1), 7000, 3) * np.exp(-t / .0042)), .55 * nrm(bp(r.standard_normal(len(t)), 700 * k, 1900 * k, 1) * np.exp(-t / .009)), .40 * nrm(modal(.05, [(1180 * k, 1, .007), (2650 * k, .6, .004)], r))), .0004, .012)
def riffle(r, d=.4, r0=26, r1=58, k0=.85, k1=1.2, bridge=.7):
    """THE SHUFFLE: the corners of a deck run off a thumbless edge: single crisp flicks, quicker and quicker, a little brighter; at the end the deck falls together with a soft flat fwop"""
    y = np.zeros(ns(d + .16)); t0 = 0.0
    while t0 < d: u = t0 / d; put(y, (.55 + .45 * np.sin(np.pi * min(1, u + .2))) * r.uniform(.75, 1) * cardflick(r, (k0 + (k1 - k0) * u) * r.uniform(.96, 1.04)), t0); t0 += r.uniform(.93, 1.07) / (r0 + (r1 - r0) * u)
    if bridge: put(y, bridge * nrm(add(nrm(hp(flap(r, .10, 500, 2400), 250)), .8 * cardflick(r, .7))), d)
    return fades(y, .0004, .03)
def cardland(r, m=70):
    """one card lands on the pile: pt, with a small note in the wood of the table"""
    f = 440 * 2 ** ((m - 69) / 12); return fades(add(1.0 * nrm(cardflick(r, .95)), .55 * nrm(modal(.12, [(f, 1, .022), (f * 2.7, .3, .008)], r)), .55 * nrm(thump(r, 200, 100, .10, .022))), .0004, .02)
def cascade(r, d=.4, rate=34, ms=(70, 74, 77, 82, 86), k=1.0):
    """A WAVE OF CARDS: flicks that carry the notes of a chord up (or down) with them"""
    y = np.zeros(ns(d + .14)); t0 = 0.0
    while t0 < d: u = t0 / d; f = 440 * 2 ** ((ms[min(len(ms) - 1, int(u * len(ms)))] - 69) / 12); put(y, (.5 + .5 * np.sin(np.pi * min(1, u + .15))) * add(cardflick(r, k * r.uniform(.9, 1.15)), .45 * nrm(modal(.10, [(f, 1, .020), (f * 2.76, .3, .007)], r))), t0); t0 += r.uniform(.85, 1.15) / rate
    return fades(y, .0004, .03)
def awning(r, d):
    """a wide striped cloth rolls aside: broad dry flaps, quicker and quicker"""
    y = np.zeros(ns(d + .12)); t0 = 0.0
    while t0 < d: u = t0 / d; put(y, (.6 + .4 * u) * nrm(hp(flap(r, .09, 480, 2300), 260)), t0); t0 += .062 - .026 * u
    return fades(add(y, .4 * nrm(rub(r, d, 500, 2100))), .002, .05)
def bigbang(r):
    """THE BIG BANG, warm and round: a giant clean skin, kettledrums that roll away, one wide bright cloud of glass; never an explosion"""
    y = add(1.7 * nrm(boom(r, 1.2, 58.3)), .8 * nrm(rolling(.45, 46)), 1.0 * nrm(I.taiko(r, 46, .7, .7)))
    for i, m in enumerate((82, 86, 89, 94, 98)): y = add(y, .16 * at(nrm(I.cglass(m, r, .9)), .018 * i))
    return fades(y, .0008, .2)

# ---- THE CAKE and its broad tray, the guests, the doors of the year
def trayslide(r, d=.2, to=1):
    """THE CAKE SLIDES: a broad wooden tray over a cloth: dry even cloth, a hollow wooden note that climbs to the right and sinks to the left"""
    d = max(d, .10); t = tt(d); u = t / d; e = np.interp(u, [0, .12, .75, 1], [.6, 1, .8, 0]); m = 62 + 5 * (u if to >= 0 else -u); ph = phase(440 * 2 ** ((m - 69) / 12))
    return fades(.60 * nrm(bp(colored(len(t), r, .5), 600, 2800, 2)) * e * (.85 + .15 * np.sin(TAU * 26 * t)) + .75 * (np.sin(ph) + .34 * np.sin(2 * ph) + .14 * np.sin(3 * ph)) * e, .004, .03)
def splitclack(r):
    """THE CAKE WAS TWO ALL ALONG: two glazed blocks let go of each other: clack, and a second clack a third higher"""
    return fades(add(nrm(tile(r, 72)), .9 * at(nrm(tile(r, 76)), .034), .5 * nrm(knock(r, 1.1))), .0005, .04)
def guests(r, d=.35, n=70, up=1, sc=(60, 64, 67, 72, 76, 79, 84)):
    """THE GUESTS MOVE (no voices): many square hats and shoes: small wooden notes from a chord; up = the wave climbs"""
    y = np.zeros(ns(d + .15))
    for q in np.sort(r.random(n)): k = int(np.clip((q if up > 0 else 1 - q) * 7 + r.normal(0, 1.1), 0, 6)); put(y, r.uniform(.3, 1) * np.sin(np.pi * min(1, q + .12)) ** .7 * nrm(add(nrm(I.woodblock(sc[k] + 12, r, .07)), .5 * nrm(tok(r, -6 + 2 * k)))), q * d)
    return fades(y, .001, .04)
def frame_(r, m=72): return fades(add(nrm(tile(r, m)), .7 * nrm(knock(r, 1.15)), .4 * nrm(thump(r, 165, 72, .15, .035))), .0005, .03)      # a square picture frame jumps onto its hook: tock, with a note
def wallfall(r, d):
    """THE PARTY WALL TIPS OVER: a slow wooden creak, then a broad flat sheet of air in front of a falling board"""
    t = tt(d); u = t / d; return fades(add(.9 * nrm(bp(colored(len(t), r, .7), 260, 1500, 2)) * u ** 1.6 * np.interp(u, [0, .94, 1], [1, 1, 0]), .7 * nrm(tunedcreak(r, 60, d * .55, (18, 34)))), .003, .02)
def percent(r):
    """99.9 PERCENT: the biggest hit of the film, warm and round: a giant clean skin, kettledrums, one wide bright chord of glass; never an explosion"""
    y = add(1.7 * nrm(boom(r, 1.2, 65.4)), .8 * nrm(rolling(.45, 48)), 1.0 * nrm(I.taiko(r, 48, .7, .7)))
    for i, m in enumerate((79, 84, 88, 91, 96)): y = add(y, .16 * at(nrm(I.cglass(m, r, .9)), .018 * i))
    return fades(y, .0008, .2)
