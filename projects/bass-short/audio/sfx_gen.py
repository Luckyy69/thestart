# Procedural sound atoms for "Bass" (own numpy synthesis): small pretty water (tuned drops, ripples, blooms), big square buttons, switches, springs, wood, a power switch that runs down, the colossal speaker. No animals, no voices.
# WATER IS MUSIC HERE: every drop is a clean little tone that slides UP to a note of the scale, high and short: no gurgle, no splashing noise, nothing low.
import numpy as np
from scipy import signal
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
def flap(r, d=0.12, lo=700, hi=5000): t = tt(d); return fades(bp(r.standard_normal(len(t)), lo, hi, 1) * np.exp(-t / 0.02) * (1 - np.exp(-t / 0.002)) + lp(r.standard_normal(len(t)), 500) * np.exp(-t / 0.01) * 0.5, 0.0005, 0.02)
def bloop(f0=200, f1=700, d=0.22, tau=0.09, harm=0.12): t = tt(d); ph = phase(f0 * (f1 / f0) ** (np.clip(t / (d * 0.55), 0, 1) ** 0.55)); return fades((np.sin(ph) + harm * np.sin(2 * ph + 0.4)) * (1 - np.exp(-t / 0.004)) * np.exp(-np.maximum(t - 0.03, 0) / tau), 0.002, 0.03)
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t) - 69) / 12)); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def spring(r, m=74, d=.16, up=7):
    """a tiny toy spring lets go"""
    t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m + up * u ** .6 + 1.2 * np.sin(TAU * 24 * t) * (1 - u) - 69) / 12)); return fades((np.sin(ph) + .25 * np.sin(3 * ph)) * np.exp(-t / (d * .4)) * (1 - np.exp(-t / .002)), .0008, .02)
def block(r, m=0.0, low=1.0):
    """a chunky wooden block lands on wood; m = semitones up"""
    k = 2 ** (m / 12); return add(nrm(modal(.18, [(349 * k, 1, .026), (612 * k, .6, .016), (1010 * k, .45, .010), (1730 * k, .25, .005)], r)), .6 * low * nrm(thump(r, 175 * min(k, 1.3), 78, .16, .035)), .30 * nrm(tick(r, 1900, .0018)))
def tok(r, m=0.0): k = 2 ** (m / 12); return fades(add(nrm(modal(.1, [(698 * k, 1, .016), (1560 * k, .5, .008), (2740 * k, .25, .004)], r)), .25 * nrm(tick(r, 2400, .0012))), .0003, .02)
def crystals(seed, d, move, rate=46):
    """a cloud of tiny bells; move = how many (0..1, sampled evenly over d)"""
    r = rng(seed); y = np.zeros(ns(d + .5)); t0 = 0.0
    put(y, .35 * modal(.45, [(2640, 1, .10), (4010, .5, .07)], None), 0)      # (the first one is on time)
    while t0 < d:
        m = float(np.interp(t0 / d, np.linspace(0, 1, len(move)), move)); f = float(np.exp(r.uniform(np.log(1900), np.log(5600))))
        if r.random() < m: put(y, m ** .7 * float(r.uniform(.25, 1)) * modal(.45, [(f, 1, .10), (f * 1.52, .5, .07), (f * 2.41, .35, .035)], r), t0)
        t0 += r.exponential(1 / rate)
    return fades(lp(y, 9500, 1), .0006, .1)
def boing(r, d=.7, m=62, up=9):
    """a big steel spring lets go: it leaps up and nods, slower and slower"""
    t = tt(d); u = t / d; nod = np.sin(TAU * np.cumsum(15 - 7 * u) / SR) * 3.4 * np.exp(-t / (d * .38)); ph = phase(440 * 2 ** ((m + up * (1 - np.exp(-t / .05)) + nod - 69) / 12)); return fades((np.sin(ph) + .38 * np.sin(2 * ph + .4) + .30 * np.sin(3 * ph) + .10 * np.sin(5 * ph)) * np.exp(-t / (d * .36)) * (1 - np.exp(-t / .002)) + .35 * nrm(modal(d, [(1210, 1, .03), (1730, .6, .02)], r)), .0008, .05)
def gear(r, k=1.0): return add(nrm(modal(.05, [(1480 * k, 1, .006), (2670 * k, .5, .003), (690 * k, .5, .006)], r)), .4 * at(nrm(modal(.03, [(2010 * k, 1, .003)], r)), .012))
# ============================ WATER ============================
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def drop(m, d=.16):
    """one drop: a tiny clean tone that jumps up to its note, with a second smaller one inside it"""
    t = tt(d); u = np.clip(t / .035, 0, 1) ** .6; ph = phase(hz(m) * (.62 + .38 * u)); return fades((np.sin(ph) + .16 * np.sin(2 * ph + .4)) * (1 - np.exp(-t / .0025)) * np.exp(-np.maximum(t - .012, 0) / .034), .0012, .02)
def ripple(ms, step=.05, d=.18, fall=.88):
    """a ring runs over the water: drops one after the other, each softer"""
    y = np.zeros(ns(step * len(ms) + d + .02)); [put(y, fall ** i * drop(m, d), i * step) for i, m in enumerate(ms)]; return y
def bloom(m, d=1.0, chord=(0, 7, 12, 16), a=.02):
    """a soft square wave of light under water: clear bells that open one after the other"""
    t = tt(d); y = np.zeros(len(t))
    for i, c in enumerate(chord): t0 = np.maximum(t - .03 * i, 0); y += (1, .7, .6, .4, .3)[i] * (np.sin(TAU * hz(m + c) * t0) + .5 * np.sin(TAU * hz(m + c) * 1.004 * t0) + .12 * np.sin(TAU * 2 * hz(m + c) * t0)) * (1 - np.exp(-t0 / a)) * np.exp(-t0 / (d * .33))
    return fades(y, .002, .08)
def lap(r, d, lo=700, hi=2600):
    """a small wave leans on a raft: soft air of water, high and short, with drops in it"""
    t = tt(d); y = .5 * nrm(bp(colored(len(t), r, .7), lo, hi, 1)) * np.sin(np.pi * (t / d) ** .45) ** 2
    for k in range(5): put(y, float(r.uniform(.3, .8)) * drop(float(r.choice([77, 79, 81, 84, 86, 89])), .12), float(r.uniform(.03, d * .6)))
    return fades(y, .004, .05)
def pressure(d, m=45, peak=.45):
    """THE SOUND NOBODY HEARS: only a slow push of air, a hollow fifth that swells and is gone; clean sines, one single arch"""
    t = tt(d); e = np.interp(t / d, [0, peak, 1], [0, 1, 0]); e = e * e * (3 - 2 * e); return fades(sum(a * np.sin(TAU * hz(m + c) * t + c) for c, a in ((-12, .7), (0, 1), (7, .55), (12, .35), (19, .10))) * (.06 + .94 * e), .004, .05)
# ============================ SWITCHES ============================
def clunk(r, k=1.0):
    """a big square button goes down: plastic, a spring, weight"""
    return fades(add(nrm(modal(.16, [(262 * k, 1, .030), (438 * k, .8, .020), (905 * k, .5, .011), (1660 * k, .3, .005)], r)), .8 * nrm(thump(r, 150 * k, 58, .22, .05)), at(.45 * nrm(modal(.05, [(1180 * k, 1, .008), (2310 * k, .5, .004)], r)), .028)), .0005, .03)
def relay(r, k=1.0): return fades(add(nrm(modal(.07, [(620 * k, 1, .012), (1490 * k, .8, .006), (2700 * k, .4, .003)], r)), at(.7 * nrm(modal(.05, [(810 * k, 1, .009), (1920 * k, .6, .004)], r)), .022)), .0004, .015)
def rundown(ms, d, floor=-19, curve=1.5):
    """the power goes: a chord that runs down like a record under a flat hand, slower and slower: clean, a joke"""
    t = tt(d); u = t / d; y = np.zeros(len(t))
    for i, m in enumerate(ms): ph = phase(hz(m + floor * u ** curve)); y += (np.sin(ph) + .45 * np.sin(2 * ph + .3) + .25 * np.sin(3 * ph) + .12 * np.sin(4 * ph))
    return fades(y * np.interp(u, [0, .7, 1], [1, .7, 0]), .0015, .03)
def colossus(r, d=1.5, m=37):
    """a speaker as big as a stadium moves once: weight, and the whole row of harmonics over it"""
    t = tt(d); f = hz(m); y = sum((1 / k ** .6) * np.sin(TAU * k * f * t + 1.7 * k * k) * np.exp(-t * (1.6 + .45 * k)) for k in range(1, 9)); return fades(add(nrm(y) * (1 - np.exp(-t / .004)), .9 * nrm(thump(r, 130, 36, min(d, .8), .2))), .001, .2)
