# Procedural sound atoms for "Cringe" (own numpy synthesis): cake, china, jelly, tape, switches, small dry things.
import numpy as np
from scipy import ndimage
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, shape, phase, modal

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
def china(r, k=1.0, d=.4): return modal(d, [(1310 * k, 1, .09), (2290 * k, .8, .06), (3640 * k, .5, .035), (5210 * k, .25, .018)], r)
def plop(r, k=1.0, d=.22):
    """a soft lump of cake and icing lands"""
    t = tt(d); return fades(add(nrm(thump(r, 190 * k, 70 * k, d, .04)), 1.0 * nrm(shape(colored(len(t), r, .4), lambda T, F: 1 / (1 + (F[:, None] / (450 + 3600 * k * np.exp(-T[None, :] / .03))) ** 4), 512, 128) * np.exp(-t / .045)), .5 * at(nrm(bloop(240 * k, 460 * k, .09, .025)), .018)), .0006, .03)

def splat(r, k=1.0, d=1.25, grains=60):
    """THE CAKE: a huge soft body blow, a wet wide splash that closes, a hundred little smacks of icing"""
    t = tt(d); q = nrm(thump(r, 128 * k, 31 * k, d, .15)); am = 1 + .6 * ndimage.gaussian_filter1d(r.standard_normal(len(t)), ns(.006)) * np.sqrt(ns(.006) * 3.5)
    w = shape(colored(len(t), r, .55), lambda T, F: 1 / (1 + (F[:, None] / (320 + 5200 * k * np.exp(-T[None, :] / .085))) ** 4), 512, 128) * am * (np.exp(-t / .075) + .04 * np.exp(-t / .3)); y = add(q, 1.0 * nrm(w))
    for _ in range(grains):
        t0 = min(float(r.exponential(.085)), d - .12); f = float(r.uniform(170, 620)) * k; g = float(r.uniform(.12, .42)) * np.exp(-t0 / .16); put(y, g * nrm(bloop(f, f * r.uniform(1.4, 2.4), .07, .018)), t0); put(y, .8 * g * nrm(flap(r, .05, 400, 3000)), t0)
    return fades(np.tanh(1.2 * y), .0006, .12)

def jelly(d, f0=118, f1=205, rate=9.5):
    """the tall cake trembles: wub, wub, wub, faster and higher"""
    t = tt(d); u = t / d; lfo = np.sin(TAU * np.cumsum(rate * (1 + .7 * u)) / SR); ph = phase(f0 * (f1 / f0) ** u * (1 + .22 * (.4 + .6 * u) * lfo)); return fades(sum(np.sin(k * ph) / k ** 1.1 for k in range(1, 7)) * (.55 + .45 * lfo) * (.35 + .65 * u), .01, .012)

def rolling(r, d, f=1.0):
    """one last plate goes round and round on its rim, faster and flatter ... and lies still (the last knock ends at d)"""
    iv = .150 * .905 ** np.arange(34); iv = np.maximum(iv, .016); T = np.concatenate([[0], np.cumsum(iv)]); T = T[: max(4, int(np.searchsorted(T, d * 1.35)))]; T = T / T[-1] * d; y = np.zeros(ns(d + .3)); t = tt(d)
    for i, t0 in enumerate(T[:-1]): u = i / len(T); k = f * (1 + .05 * np.sin(i * 2.4)); put(y, nrm(modal(.12, [(980 * k, 1, .030), (1720 * k, .8, .022), (2840 * k, .45, .012), (4100 * k, .2, .006)], r)) * (1 - .62 * u) * (1 if i % 2 else .7), t0)
    y[:len(t)] += .10 * bp(colored(len(t), r, .3), 700, 2400, 1) * np.interp(t / d, [0, .1, .85, 1], [0, 1, .7, 0]) * (1 + .6 * np.sin(TAU * np.cumsum(np.interp(t, T[:-1], 1 / np.maximum(np.diff(T), .01))) / SR)); put(y, .9 * nrm(china(r, .62, .28)) + .6 * nrm(np.pad(tock(r, 420), (0, ns(.28) - ns(.1)))), d)
    return fades(y, .0006, .04)

def scratch(r, d, speed):
    """a needle dragged backwards: noise and a throaty ridge whose pitch follows the speed (speed: 0..1 per sample)"""
    n = ns(d); s = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(speed)), speed); f = 260 + 2300 * s; t = np.arange(n) / SR
    y = shape(colored(n, r, .3), lambda T, F: np.exp(-.5 * (np.log2(np.maximum(F[:, None], 20) / np.interp(T, t, f)[None, :]) / .32) ** 2), 512, 128); ph = phase(f * .5); y = nrm(y) + .35 * sum(np.sin(k * ph) / k for k in range(1, 6)); return fades(y * np.sqrt(s + .02) * (1 + .5 * np.sin(TAU * 27 * t)), .003, .006)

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
