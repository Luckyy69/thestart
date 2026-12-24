# Procedural sound atoms for "Button" (own numpy synthesis): THE CLACK of the big square button, the dry tick of the traffic light, wood, paper, springs, small machines, one clean drop of water. No animals, no voices, no cars; creaks and puffs have no bass at all.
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
# ============================ THE CROSSING
import instruments as I
def tunedcreak(r, m, d, rate=(13, 24)):
    """a box rubs on a box: a dry creak that has a note (single wooden ticks, slower than a tone)"""
    y = np.zeros(ns(d + .2)); t0 = 0.0; f = 440 * 2 ** ((m - 69) / 12)
    while t0 < d: u = t0 / d; g = f * (1 + .05 * np.sin(np.pi * u)) * r.uniform(.99, 1.01); put(y, (.5 + .5 * np.sin(np.pi * min(1, u + .15))) * nrm(modal(.09, [(g, 1, .018), (g * 2.0, .6, .011), (g * 2.83, .5, .008), (g * 5.1, .3, .004)], r)), t0); t0 += r.uniform(.85, 1.2) / (rate[0] + (rate[1] - rate[0]) * np.sin(np.pi * u))
    return fades(hp(y, 420, 4), .0005, .03)
# ============================ THE BUTTON
def clack(r, size=1.0, m=41, back=.10, rattle=1.0):
    """THE CLACK: a wide square plate goes in (a tiny flam: the edge, then the whole plate), the hollow boxy cabinet answers on a note (m = the tonic), then the plate jumps out again: cl-ACK ... tk. size 1 .. 2 = how hard: bigger = deeper, longer, more loose parts"""
    d = .34 + .16 * size; f = I.m2f(m); q = size ** .5; y = np.zeros(ns(d + .1))
    put(y, .75 * nrm(modal(.05, [(1240, 1, .006), (2330, .7, .004), (3650, .4, .0025)], r)), 0)
    put(y, 1.55 * nrm(modal(.16, [(466, .7, .020 * q), (742, 1, .017 * q), (1180, .8, .012), (1870, .55, .008), (2960, .3, .004)], r)) + .75 * nrm(bp(r.standard_normal(ns(.16)), 900, 4600, 1) * np.exp(-tt(.16) / .006)), .011)
    body = modal(d, [(f, 1.0, .085 * q), (f * 1.5, .75, .065 * q), (f * 2, .6, .05 * q), (f * 3, .4, .030), (f * 4.02, .22, .020)], None, .10, .02); put(y, (.75 + .35 * size) * nrm(body), .011); put(y, (.35 + .55 * size) * nrm(thump(r, 150, 47 + 5 / size, min(d, .42), .075 * q)), .010)
    put(y, .66 * nrm(modal(.10, [(690, 1, .012), (1330, .8, .008), (2140, .5, .005), (330, .5, .02)], r)), back)
    for i, t0 in enumerate((.165, .235, .315)[:1 + int(size > 1.15) + int(size > 1.6)]): put(y, rattle * .15 * .7 ** i * size * nrm(modal(.05, [(1510 * (1 + .1 * i), 1, .006), (2480, .6, .004)], r)), t0)
    return fades(y, .0004, .05)
def lighttick(r):
    """THE LIGHT's whole opinion: a relay behind glass; always exactly the same: tk"""
    return fades(add(nrm(modal(.06, [(2750, 1, .0055), (4420, .7, .004), (6100, .3, .002)], r)), .35 * at(nrm(modal(.04, [(3300, 1, .003)], r)), .016)), .0003, .01)
def drip(r):
    """one drop falls from the beam into a puddle on stone: a clean small glass note that jumps up, twice reflected by the houses"""
    t = tt(.16); ph = phase(1150 + 820 * (1 - np.exp(-t / .012))); x = np.sin(ph) * np.exp(-t / .034) * (1 - np.exp(-t / .0012)) + .25 * np.sin(2.31 * ph) * np.exp(-t / .012); y = np.zeros(ns(.62)); [put(y, g * x, a) for a, g in ((0, 1), (.115, .26), (.232, .12))]; return fades(y, .0004, .05)
def duckstep(r):
    """THE DUCK walks: a small flat woodblock, dry, no ring, always the same note"""
    return fades(add(nrm(I.woodblock(67, r, .07)), .35 * nrm(tock(r, 520, .05)), .25 * nrm(tick(r, 1700, .0015))), .0004, .015)
def rustle(r, d=.3, k=1.0):
    """a newspaper that is lowered: a handful of dry paper cracks, no bass"""
    n = ns(d); y = np.zeros(n + ns(.05)); t0 = 0.0
    while t0 < d: put(y, r.uniform(.35, 1) * np.sin(np.pi * min(1, t0 / d + .22)) * nrm(bp(r.standard_normal(ns(.03)), 1300 * k, 5200 * k, 1) * np.exp(-tt(.03) / r.uniform(.002, .007))), t0); t0 += r.uniform(.006, .026)
    return fades(hp(y, 700, 3), .001, .03)
def clocktick(r):
    """THE ENORMOUS CLOCK of the waiting room: one gigantic slow wheel tooth: always exactly the same"""
    return fades(add(nrm(modal(.6, [(98, 1, .12), (147, .7, .10), (233, .6, .07), (392, .5, .045), (655, .5, .028), (1110, .4, .015), (1930, .3, .008)], None)), .55 * nrm(tick(r, 1500, .003)), .5 * nrm(thump(r, 110, 48, .4, .09))), .0005, .08)
def inside(x, k=1.0):
    """heard from inside the little wooden room behind the button: no highs, a short box around it"""
    y = np.concatenate([x, np.zeros(ns(.12))]); z = lp(y, 540 * k, 3); box = np.zeros(ns(.09)); [box.__setitem__(ns(a), g) for a, g in ((.0043, .55), (.0071, -.42), (.0113, .36), (.0172, -.27), (.0265, .20), (.039, -.13), (.058, .08))]; return fades(nrm(z + signal.fftconvolve(z, box)[:len(z)]), .0004, .05)
