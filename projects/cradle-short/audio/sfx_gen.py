# Procedural sound atoms for "Cradle" (own numpy synthesis): wooden toys, soft cushions, springs, dry creaking wood, a square counter, a purring toy motor. No animals, no voices, nothing wet; nothing low that is rough (creaks have no bass at all).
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
def counter(r):
    """THE COUNTER of the sheep: a square paper flap falls on a wooden stop; always exactly the same: t-klack"""
    return fades(add(.5 * nrm(tock(r, 1900, .04)), at(nrm(I.woodblock(79, r, .09)), .018), at(.8 * nrm(tock(r, 1240, .07)), .018), at(.35 * nrm(flap(r, .05, 900, 3000)), .010)), .0004, .02)
def seam(r, k=1.0):
    """a road seam under soft toy tyres: a round drum, no edge"""
    return fades(add(nrm(thump(r, 132 * k, 56, .26, .065)), .35 * nrm(I.marimba(43 + 5 * (k > 1), r, .3)), .22 * nrm(tock(r, 330 * k, .08))), .001, .04)
def cushion(r, k=1.0):
    """something soft lands on something soft: felt on felt, a dull round push and a breath of cloth"""
    return fades(add(nrm(thump(r, 118 * k, 54, .34, .08)), .45 * nrm(puff(r, .75, .22)), .3 * nrm(lp(flap(r, .12, 400, 1500), 1400))), .002, .06)
def cradlecreak(r, d, m=50, k=.62):
    """THE GIANT CRADLE: a slow old wooden creak with a note: few, separate ticks of a very big board (slower than any tone), and the hollow box under them"""
    y = np.zeros(ns(d + .5)); t0 = 0.0
    while t0 < d:
        u = t0 / d; g = I.m2f(m + 12) * (1 + .10 * np.sin(np.pi * u)) * r.uniform(.99, 1.01); a = .88 + .12 * np.sin(np.pi * min(1, u + .1))
        put(y, a * nrm(modal(.22, [(g, 1, .034), (g * 2.0, .6, .020), (g * 2.83, .55, .013), (g * 5.1, .3, .006)], r)), t0); put(y, .55 * a * nrm(modal(.10, [(960 * k, 1, .012), (1610 * k, .6, .007), (2750 * k, .35, .004)], r)), t0 + .004)
        t0 += r.uniform(.85, 1.18) / (13 + 5 * np.sin(np.pi * u))
    return fades(hp(y, 300, 6), .0005, .1)
def motor(speed, spf, m=43):
    """a purring toy motor: a clean low tone on the tonic (it is part of the chord) that follows the car's own speed, a soft wind-up purr, tiny tin gears. speed = 1 at normal drive, per sample; starts from rest"""
    f = I.m2f(m) * (.45 + .55 * np.clip(speed, 0, 1.6) ** .5); ph = phase(f); e = np.clip(speed, 0, 1) ** .6; r = rng(71)
    y = sum(a * np.sin(k * ph + .7 * k) for k, a in ((1, .8), (2, 1), (3, .6), (4, .42), (6, .20), (8, .10))) * (.70 + .30 * np.sin(ph / 4)) * e; g = np.zeros(len(f)); n = np.nonzero(np.diff(np.floor(ph / (TAU * 5.5))) > 0)[0]
    kinds = [nrm(tock(r, 1500 * q, .04)) for q in (1, 1.12, .94, 1.2)]
    for i, q in enumerate(n):
        x = kinds[i % 4]; b = min(len(g), q + len(x)); g[q:b] += (.8 if i % 2 else 1) * e[q] * x[:b - q]
    return y / 2.2 + .55 * g
