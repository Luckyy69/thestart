# Procedural sound atoms for "Petvoice" (own numpy synthesis): thunder, iron boots, armour, a visor, a stamp press, tiny bells, paws and toy springs, cloth, wood, switches, small dry things. No animals, no voices.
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
def click(r):
    y = np.zeros(ns(.12))
    for t0, f, a in ((0.0, 2600, 1.0), (0.012, 1700, 0.6)): put(y, nrm(modal(.05, [(f, 1.0, 0.004), (f * 2.2, 0.5, 0.002)], r) + hp(r.standard_normal(ns(.05)), 2000) * np.exp(-tt(.05) / 0.0006)) * a, t0)
    return fades(y, 0.0002, 0.02)
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t) - 69) / 12)); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def puff(r, d=.2, f=1500, tau=.05): t = tt(d); return fades(lp(colored(len(t), r, .5), f) * np.exp(-t / tau) * (1 - np.exp(-t / .003)), .001, .03)

def clack(r, k=1.0):
    """a big old stage switch: iron tongue, wooden box, a short spring"""
    return add(nrm(modal(.16, [(1180 * k, 1, .010), (1930 * k, .8, .007), (3150 * k, .5, .004)], r)), .7 * nrm(tock(r, 330 * k)), .5 * at(nrm(modal(.1, [(1420 * k, 1, .008), (2600 * k, .6, .004)], r)), .022), .5 * nrm(thump(r, 210, 90, .12, .025)))
def creak(r, d=.22, f0=300, f1=420, rate=70):
    """a dry wooden hinge: stick, slip, stick, slip"""
    y = np.zeros(ns(d + .05)); t0 = 0.0
    while t0 < d: u = t0 / d; f = f0 + (f1 - f0) * u; put(y, nrm(modal(.03, [(f * 2.1, 1, .005), (f * 4.7, .7, .003), (f * 8.2, .3, .0015)], r)) * (.4 + .6 * np.sin(np.pi * min(1, u + .05))), t0); t0 += (1 / rate) * r.uniform(.8, 1.25) * (1.3 - .6 * u)
    return fades(y, .0005, .01)
def squeak(m0=88, m1=93, d=.09): return slide(m0, m1, d, .5, .7, .3)
def patter(r, d, r0=26):
    y = np.zeros(ns(d)); t0 = 0.0
    while t0 < max(d - .04, .02): put(y, nrm(modal(.04, [(r.uniform(260, 520), 1, .010), (r.uniform(1100, 1800), .35, .004)], r)) * r.uniform(.5, 1), t0); t0 += r.uniform(.6, 1.4) / r0
    return y

# ============================ THE CASTLE ============================
def thunder(seed, d=2.0, crack=.5, dark=1.0):
    """thunder: one crack that breaks into rolls; every roll is lower and further away"""
    r = rng(seed); n = ns(d); t = np.arange(n) / SR; y = np.zeros(n); T = 0.0; k = 0
    while T < d * .75:
        m = n - ns(T); u = np.arange(m) / SR; x = lp(colored(m, r, 1.4), 900 * np.exp(-T / (.5 * d)) / dark + 90, 2); q = float(r.uniform(.10, .28)); y[ns(T):] += x / (x.std() + 1e-9) * (1 - np.exp(-u / (.004 if k == 0 else .05))) * np.exp(-u / q) * float(r.uniform(.45, 1)) * np.exp(-T / (.55 * d)) * (1.6 if k == 0 else 1); T += float(r.uniform(.07, .22)); k += 1
    if crack:
        for j in range(int(14 * crack)): t0 = float(r.exponential(.05)); L = min(n - ns(t0), ns(.12)); u = np.arange(max(L, 0)) / SR; y[ns(t0):ns(t0) + len(u)] += crack * 2.2 * np.exp(-t0 / .06) * bp(r.standard_normal(len(u)), 300, 2600, 1) * np.exp(-u / .018) * (1 - np.exp(-u / .0008))
    return fades(np.tanh(.8 * y / (np.percentile(np.abs(y), 99) + 1e-9)), .0008, min(.5, d * .4))

def plate(r, k=1.0, d=.3):
    """a plate of iron is struck: short, inharmonic, a little rattle after it"""
    M = [(410, .7, .05), (873, 1, .06), (1390, .8, .05), (2210, .6, .035), (3170, .45, .022), (4400, .2, .012)]; y = modal(d, [(f * k * r.uniform(.97, 1.03), a, q) for f, a, q in M], r)
    for j in range(3): put(y, (.35 - .1 * j) * nrm(modal(.06, [(f * k * r.uniform(.9, 1.1), a, q * .3) for f, a, q in M[1:5]], r)), .035 + .03 * j + float(r.uniform(0, .012)))
    return fades(y + .3 * bp(r.standard_normal(len(y)), 900, 4200, 1) * np.exp(-tt(d) / .004), .0005, .04)

def boot(r, p=1.0):
    """an iron boot on a stone floor; p = how heavy"""
    d = .35 + .25 * p; return add(1.0 * nrm(thump(r, 150, 44 - 8 * min(p, 1.5), d, .05 + .05 * p)), .55 * nrm(lp(tock(r, 190, .14), 1400)), .42 * nrm(plate(r, 1.15 - .3 * min(p, 1.6), .28)), .30 * nrm(lp(patter(r, .12, 40), 2500)) if p > .8 else np.zeros(1))

def slam(r):
    """THE PRESS: iron on wood, one stamp, everything in one blow"""
    return add(nrm(thump(r, 170, 36, .8, .16)), .8 * nrm(clack(r, .55)), .7 * nrm(plate(r, .62, .4)), .5 * nrm(lp(tock(r, 240, .15), 2500)))

def spring(r, m=74, d=.16, up=7):
    """a tiny toy spring lets go"""
    t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m + up * u ** .6 + 1.2 * np.sin(TAU * 24 * t) * (1 - u) - 69) / 12)); return fades((np.sin(ph) + .25 * np.sin(3 * ph)) * np.exp(-t / (d * .4)) * (1 - np.exp(-t / .002)), .0008, .02)

def paw(r, k=1.0):
    """a very small soft foot on a wooden bench"""
    return add(nrm(thump(r, 260 * k, 130 * k, .09, .022)), .35 * nrm(tock(r, 620 * k, .06)))

# ============================ SMALL THINGS ============================
def crystals(seed, d, move, rate=46):
    """a cloud of tiny bells; move = how many (0..1, sampled evenly over d)"""
    r = rng(seed); y = np.zeros(ns(d + .5)); t0 = 0.0
    while t0 < d:
        m = float(np.interp(t0 / d, np.linspace(0, 1, len(move)), move)); f = float(np.exp(r.uniform(np.log(1900), np.log(5600))))
        if r.random() < m: put(y, m ** .7 * float(r.uniform(.25, 1)) * modal(.45, [(f, 1, .10), (f * 1.52, .5, .07), (f * 2.41, .35, .035)], r), t0)
        t0 += r.exponential(1 / rate)
    return fades(lp(y, 9500, 1), .0006, .1)

def quills(r, d=.3, rate=95):
    """small plates of armour tremble against each other: small dry ticks"""
    y = np.zeros(ns(d + .03)); t0 = 0.0
    while t0 < d: put(y, nrm(modal(.02, [(r.uniform(1300, 2900), 1, .0035), (r.uniform(3300, 5200), .5, .0018)], r)) * r.uniform(.35, 1) * np.interp(t0 / d, [0, .15, 1], [.6, 1, .25]), t0); t0 += r.exponential(1 / rate) + .002
    return fades(y, .0003, .01)

def cloth(r, d=.4, lo=250, hi=1700, flaps=5):
    """heavy velvet moves"""
    t = tt(d); m = .35 + .65 * np.abs(np.sin(np.pi * flaps * (t / d) ** .8)); return fades(bp(colored(len(t), r, .6), lo, hi, 1) * m * np.sin(np.pi * np.clip(t / d, 0, 1) ** .6) ** 1.2, .004, .05)

