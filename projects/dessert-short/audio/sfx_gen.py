# Procedural sound atoms for "Dessert" (own numpy synthesis): porcelain, wooden crates, creaking wood and iron, rails, springs, cloth, a big soft button, tiny wheels. No animals, no voices, nothing wet; nothing low that is rough (creaks have no bass at all).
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
def crackle(r, d=0.8, rate=60, f=(2500, 9000), env=None):
    n = ns(d); y = np.zeros(n + ns(0.03)); tm = 0.0
    while tm < d:
        e = 1.0 if env is None else float(np.interp(tm / d, [p[0] for p in env], [p[1] for p in env])); put(y, tick(r, float(r.uniform(*f)), float(r.uniform(0.0006, 0.0025)), float(r.uniform(0.4, 1.0)) * e), tm); tm += r.exponential(1 / (rate * max(e, 0.15)))
    return fades(y[:n], 0.001, 0.02)
def flap(r, d=0.12, lo=700, hi=5000): t = tt(d); return fades(bp(r.standard_normal(len(t)), lo, hi, 1) * np.exp(-t / 0.02) * (1 - np.exp(-t / 0.002)) + lp(r.standard_normal(len(t)), 500) * np.exp(-t / 0.01) * 0.5, 0.0005, 0.02)
def bloop(f0=200, f1=700, d=0.22, tau=0.09, harm=0.12): t = tt(d); ph = phase(f0 * (f1 / f0) ** (np.clip(t / (d * 0.55), 0, 1) ** 0.55)); return fades((np.sin(ph) + harm * np.sin(2 * ph + 0.4)) * (1 - np.exp(-t / 0.004)) * np.exp(-np.maximum(t - 0.03, 0) / tau), 0.002, 0.03)
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t) - 69) / 12)); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def creak(r, d=.3, k=1.0, rate=(17, 30), iron=.5):
    """an old railway carriage leans over: dry oak that sticks and slips (single ticks, no buzz), and now and then an iron joint; NOTHING under 350 Hz"""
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
# ============================ GOLD AND THE BIG GONG ============================
def gong(d=1.6):
    """a huge plate of gold: warm, no hiss"""
    return fades(modal(d, [(98, 1, .5), (147, .7, .45), (221, .6, .5), (331, .5, .42), (497, .5, .35), (742, .4, .28), (1117, .3, .2), (1670, .22, .14), (2490, .14, .08)], None, .02, .05), .0008, .3)

def crystals(seed, d, move, rate=46):
    """a cloud of tiny bells; move = how many (0..1, sampled evenly over d)"""
    r = rng(seed); y = np.zeros(ns(d + .5)); t0 = 0.0
    put(y, .35 * modal(.45, [(2640, 1, .10), (4010, .5, .07)], None), 0)      # (the first one is on time)
    while t0 < d:
        m = float(np.interp(t0 / d, np.linspace(0, 1, len(move)), move)); f = float(np.exp(r.uniform(np.log(1900), np.log(5600))))
        if r.random() < m: put(y, m ** .7 * float(r.uniform(.25, 1)) * modal(.45, [(f, 1, .10), (f * 1.52, .5, .07), (f * 2.41, .35, .035)], r), t0)
        t0 += r.exponential(1 / rate)
    return fades(lp(y, 9500, 1), .0006, .1)

# ============================ SPRINGS
def boing(r, d=.7, m=62, up=9):
    """a big steel spring lets go: it leaps up and nods, slower and slower"""
    t = tt(d); u = t / d; nod = np.sin(TAU * np.cumsum(15 - 7 * u) / SR) * 3.4 * np.exp(-t / (d * .38)); ph = phase(440 * 2 ** ((m + up * (1 - np.exp(-t / .05)) + nod - 69) / 12)); return fades((np.sin(ph) + .38 * np.sin(2 * ph + .4) + .30 * np.sin(3 * ph) + .10 * np.sin(5 * ph)) * np.exp(-t / (d * .36)) * (1 - np.exp(-t / .002)) + .35 * nrm(modal(d, [(1210, 1, .03), (1730, .6, .02)], r)), .0008, .05)
# ============================ MACHINES
def gear(r, k=1.0): return add(nrm(modal(.05, [(1480 * k, 1, .006), (2670 * k, .5, .003), (690 * k, .5, .006)], r)), .4 * at(nrm(modal(.03, [(2010 * k, 1, .003)], r)), .012))
def stamp(r, k=1.0): return add(nrm(thump(r, 165 * k, 64, .28, .055)), .8 * nrm(block(r, -4 + 12 * np.log2(k))), .35 * nrm(flap(r, .05, 700, 3000)))
# ============================ THE TRAIN
def clack(r, k=1.0, body=1.0):
    """one wheel over one rail joint: a dull iron knock with a wooden floor over it"""
    return fades(add(nrm(modal(.14, [(212 * k, 1, .020), (371 * k, .8, .015), (823 * k, .75, .011), (1490 * k, .55, .007), (2660 * k, .30, .004)], r)), .7 * body * nrm(thump(r, 120 * k, 62, .12, .028)), .14 * nrm(tick(r, 2200, .002))), .0006, .02)
def porcelain(r, k=1.0, d=.35, dry=.0):
    """a plate knocks against a plate: bright, short, a little out of tune with itself"""
    f = 1240 * k; q = 1 - .6 * dry; return fades(add(nrm(modal(d, [(f, 1, .050 * q), (f * 1.83, .8, .036 * q), (f * 2.71, .55, .022 * q), (f * 3.94, .3, .012 * q)], r)), .25 * nrm(tick(r, 3000, .0012))), .0004, .05)
def clinks(seed, d, dens, rate=26, lo=.75, hi=1.7):
    """many plates that tremble; dens = how many (0..1), sampled evenly over d"""
    r = rng(seed); y = np.zeros(ns(d + .3)); put(y, .5 * nrm(porcelain(r, 1.1)), 0); t0 = r.exponential(1 / rate)
    while t0 < d:
        m = float(np.interp(t0 / d, np.linspace(0, 1, len(dens)), dens))
        if r.random() < m: put(y, m ** .6 * float(r.uniform(.3, 1)) * nrm(porcelain(r, float(r.uniform(lo, hi)), .3, .3)), t0)
        t0 += r.exponential(1 / rate)
    return fades(lp(y, 9500, 1), .0005, .06)
def crate(r, k=1.0): return fades(add(nrm(modal(.4, [(118 * k, 1, .055), (187 * k, .9, .042), (301 * k, .7, .030), (467 * k, .4, .018), (790 * k, .22, .009)], r)), .9 * nrm(thump(r, 135 * k, 52, .4, .08)), .12 * nrm(tick(r, 1500, .002))), .0008, .05)      # a big full wooden crate on a warehouse floor: dull
def puff(r, k=1.0, d=.2):
    """a flat soft puff of air (a cushion that is patted), nothing wet"""
    t = tt(d); return fades(hp(bp(colored(len(t), r, .4), 480 * k, 2300 * k, 2), 260, 2) * (1 - np.exp(-t / .004)) * np.exp(-t / .040), .001, .04)
def softbutton(r):
    """a button as big as a mattress: a deep round drum under felt, one click of a spring in its middle"""
    d = .9; t = tt(d); return fades(add(1.0 * nrm(lp(thump(r, 118, 38, d, .20), 420)), .55 * nrm(modal(d, [(76, 1, .22), (121, .6, .14), (183, .4, .09)], None, .10, .04)), .30 * nrm(lp(r.standard_normal(len(t)), 700) * np.exp(-t / .030)), at(.30 * nrm(tock(r, 520, .09)), .012)), .0015, .2)
def cloth(r, d, lo=350, hi=3200):
    """a huge tablecloth that is thrown over a long table: a wave of air with folds in it; it cracks softly at its end"""
    n = ns(d); t = tt(d); u = t / d; e = np.interp(u, [0, .12, .7, 1], [.6, .9, 1, .1]); x = shape(colored(n, r, .6), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (lo * (hi / lo) ** np.clip(T / d, 0, 1))[None, :]) / .9) ** 2), 1024, 256); return fades(nrm(x * e * (.72 + .28 * np.sin(TAU * 21 * t) * np.sin(np.pi * u))), .003, .02)
def squeak(r, m=100, d=.055): t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m + 2.2 * np.sin(np.pi * u) - 69) / 12)); return fades((np.sin(ph) + .18 * np.sin(2 * ph)) * np.sin(np.pi * u) ** .7, .003, .008)      # one turn of a tiny, squeaky-clean wheel
