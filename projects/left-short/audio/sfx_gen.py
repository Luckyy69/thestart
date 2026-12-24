# Procedural sound atoms for "Left" (own numpy synthesis): stone that grinds, slams and lands, springs, a clean musical pudding, stamps and drawers, small gears, gold. No animals, no voices, nothing wet.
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

def plate(r, k=1.0, d=.3):
    """a plate of iron is struck: short, inharmonic, a little rattle after it"""
    M = [(410, .7, .05), (873, 1, .06), (1390, .8, .05), (2210, .6, .035), (3170, .45, .022), (4400, .2, .012)]; y = modal(d, [(f * k * r.uniform(.97, 1.03), a, q) for f, a, q in M], r)
    for j in range(3): put(y, (.35 - .1 * j) * nrm(modal(.06, [(f * k * r.uniform(.9, 1.1), a, q * .3) for f, a, q in M[1:5]], r)), .035 + .03 * j + float(r.uniform(0, .012)))
    return fades(y + .3 * bp(r.standard_normal(len(y)), 900, 4200, 1) * np.exp(-tt(d) / .004), .0005, .04)

def spring(r, m=74, d=.16, up=7):
    """a tiny toy spring lets go"""
    t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m + up * u ** .6 + 1.2 * np.sin(TAU * 24 * t) * (1 - u) - 69) / 12)); return fades((np.sin(ph) + .25 * np.sin(3 * ph)) * np.exp(-t / (d * .4)) * (1 - np.exp(-t / .002)), .0008, .02)

# ============================ THE CHAIR ============================
def block(r, m=0.0, low=1.0):
    """a chunky wooden block lands on wood; m = semitones up"""
    k = 2 ** (m / 12); return add(nrm(modal(.18, [(349 * k, 1, .026), (612 * k, .6, .016), (1010 * k, .45, .010), (1730 * k, .25, .005)], r)), .6 * low * nrm(thump(r, 175 * min(k, 1.3), 78, .16, .035)), .30 * nrm(tick(r, 1900, .0018)))
def tok(r, m=0.0): k = 2 ** (m / 12); return fades(add(nrm(modal(.1, [(698 * k, 1, .016), (1560 * k, .5, .008), (2740 * k, .25, .004)], r)), .25 * nrm(tick(r, 2400, .0012))), .0003, .02)
def rattle(r, d, r0=30, m0=0, m1=-5):
    """loose blocks knock against each other, slower and slower"""
    y = np.zeros(ns(d + .1)); t0 = 0.0
    while t0 < d: u = t0 / d; put(y, nrm(tok(r, m0 + (m1 - m0) * u + float(r.uniform(-4, 4)))) * (1 - .7 * u) * float(r.uniform(.5, 1)), t0); t0 += float(r.uniform(.6, 1.4)) / r0 * (1 + 2 * u)
    return fades(y, .0005, .03)

# ============================ THE JUDGE ============================
def boardflap(r, k=1.0):
    """a square flap of the score board falls over: a tongue of thin wood, tack, and it lies still"""
    y = np.zeros(ns(.26)); w = nrm(modal(.09, [(520 * k, 1, .012), (1240 * k, .8, .008), (2210 * k, .4, .004)], r)); put(y, add(w, .5 * nrm(flap(r, .05, 900, 4200))), 0); put(y, .45 * w, .043); put(y, .20 * w, .072); return fades(y, .0004, .03)
def click1(r): return add(nrm(modal(.03, [(1650, 1, .0045), (3300, .5, .002), (820, .5, .005)], r)), .3 * nrm(tick(r, 3000, .0008)))      # THE KOALA blinks: one dry click

# ============================ PAPER ============================
def crease(r, d=.13, k=1.0):
    """one crisp fold: the sheet snaps over, a fingernail runs along the edge"""
    t = tt(d); z = bp(r.standard_normal(len(t)), 1700 * k, 6800 * k, 1) * np.interp(t / d, [0, .12, .3, .85, 1], [.2, .1, .5, .75, 0]) * (.55 + .45 * np.sign(np.sin(TAU * 95 * t))); return fades(add(1.1 * nrm(flap(r, .05, 1100 * k, 6200 * k)), .5 * nrm(z), .35 * nrm(crackle(r, d, 170, (2200, 6000)))), .0004, .02)
def flutter(r, d, rate=17, lo=700, hi=4200):
    """a sheet of paper sails through the air"""
    t = tt(d); g = np.abs(np.sin(np.pi * np.cumsum(rate * (1 + .25 * np.sin(TAU * 1.7 * t + r.uniform(0, 6)))) / SR)) ** 2.5; return fades(bp(colored(len(t), r, .5), lo, hi, 1) * (.12 + g), .004, .04)
def sheet(r, k=1.0): return add(nrm(flap(r, .14, 500 * k, 4200)), .7 * nrm(thump(r, 190 * k, 90, .14, .03)), .4 * nrm(crackle(r, .1, 90, (2000, 5200))))      # a big sheet lands flat
def fwup(r, k=1.0):
    """something folded springs open"""
    d = .2; t = tt(d); z = bp(colored(len(t), r, .4), 600 * k, 5200, 1) * np.exp(-t / .035) * (1 + .8 * np.sin(TAU * 38 * t)); return fades(add(nrm(z), .5 * nrm(crease(r, .1, k)), .5 * nrm(bloop(180 * k, 420 * k, .14, .04))), .0006, .03)
def crumple(r, d=.35): return fades(add(nrm(crackle(r, d, 130, (1300, 5200), [(0, 1), (.4, .7), (1, .1)])), .35 * nrm(bp(colored(ns(d), r, .5), 900, 4200, 1) * np.exp(-tt(d) / (d * .35)))), .0005, .04)

# ============================ MONEY, CLAPS, THE GALA ============================
def coin(r, k=1.0, d=.5): return fades(add(modal(d, [(3130 * k, 1, .11), (4790 * k, .6, .08), (6900 * k, .25, .04), (1850 * k, .2, .03)], r), .15 * nrm(tick(r, 2600, .001))), .0004, .06)
def coins(seed, d, dens):
    """a real little coin shower; dens = coins per second, sampled evenly over d"""
    r = rng(seed); y = np.zeros(ns(d + .3)); put(y, coin(r, .9, .3), 0); t0 = .02
    while t0 < d: q = float(np.interp(t0 / d, np.linspace(0, 1, len(dens)), dens)); put(y, coin(r, float(r.uniform(.62, 1.25)), .3) * float(r.uniform(.25, 1)), t0); t0 += float(r.exponential(1 / max(q, 1)))
    return fades(y, .0005, .1)
def claps(seed, d, rate, env):
    """applause made of noise bursts (hands of felt and paper); env = how many (0..1), sampled evenly over d"""
    r = rng(seed); y = np.zeros(ns(d + .05)); t0 = .012; put(y, bp(r.standard_normal(ns(.03)), 1200, 2300, 1) * np.exp(-tt(.03) / .0055), 0)
    while t0 < d:
        e = float(np.interp(t0 / d, np.linspace(0, 1, len(env)), env))
        if r.random() < e: f = float(r.uniform(850, 2100)); n = ns(.03); put(y, bp(r.standard_normal(n), f, f * 1.9, 1) * np.exp(-tt(.03)[:n] / .0055) * float(r.uniform(.3, 1)), t0)
        t0 += float(r.exponential(1 / rate))
    return fades(y, .001, .05)
def murmur(r, d, lo=900, hi=3800):
    """ten thousand sleeves and paper fans move at once: a grainy rustle, no breath and no voice in it"""
    n = ns(d); t = tt(d); return fades(add(.8 * nrm(crackle(r, d, 260, (lo, hi), [(0, 1), (.25, .8), (1, .1)])), .5 * nrm(bp(colored(n, r, .3), lo, hi, 1) * np.interp(np.arange(n), np.arange(0, n + 400, 400), r.uniform(0, 1, n // 400 + 2)[:len(np.arange(0, n + 400, 400))]) * np.exp(-t / (d * .4)))), .001, .06)
def wheels(r, d):
    """a rolling platform: small square knocks that slow down, a dry axle"""
    y = .35 * nrm(bp(colored(ns(d), r, .8), 160, 900, 1)) * np.linspace(1, .4, ns(d)); t0 = 0.0
    while t0 < d - .05: u = t0 / d; put(y, .8 * nrm(tok(r, -9 + float(r.uniform(-1, 1)))) * (1 - .4 * u), t0); t0 += .055 + .06 * u
    return fades(add(y, .22 * nrm(at(creak(r, d * .6, 620, 760, 55), d * .1))), .004, .02)
def gong(d=1.6):
    """THE GOLDEN FRAME lands: a huge gilded plate, warm, no hiss"""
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

def cloth(r, d=.4, lo=250, hi=1700, flaps=5):
    """heavy velvet moves"""
    t = tt(d); m = .35 + .65 * np.abs(np.sin(np.pi * flaps * (t / d) ** .8)); return fades(bp(colored(len(t), r, .6), lo, hi, 1) * m * np.sin(np.pi * np.clip(t / d, 0, 1) ** .6) ** 1.2, .004, .05)

# ============================ THE TEMPLE: STONE ============================
def grind(r, d, env, k=1.0):
    """a giant slab slides over stone: a low rumble that catches and lets go, dull grains; env = how strong (0..1), sampled evenly over d"""
    n = ns(d); t = tt(d); e = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(env)), env); low = nrm(bp(colored(n, r, .8), 70 * k, 420 * k, 1)); rough = .55 + .45 * np.abs(np.interp(t, np.arange(0, d + .05, .028), r.uniform(-1, 1, len(np.arange(0, d + .05, .028))))); g = np.zeros(n + ns(.05)); t0 = 0.0
    while t0 < d: f = float(np.exp(r.uniform(np.log(260), np.log(1300)))) * k; put(g, float(r.uniform(.3, 1)) * nrm(modal(.045, [(f, 1, .008), (f * 1.71, .6, .005)], r)), t0); t0 += float(r.exponential(1 / 75))
    return fades((low * rough + .55 * g[:n]) * e, .003, .03)
def stone(r, k=1.0, d=.5):
    """a big square block of stone lands: a dull knock, weight, a little grit"""
    M = [(172, 1, .040), (291, .9, .032), (463, .65, .024), (742, .45, .015), (1190, .25, .009), (1920, .12, .005)]; return fades(add(nrm(modal(d, [(f * k * r.uniform(.98, 1.02), a, q) for f, a, q in M], r)), .9 * nrm(thump(r, 135 * min(k, 1.4), 46, d, .09)), at(.16 * nrm(crackle(r, d * .5, 70, (700, 2600), [(0, 1), (1, .1)])), .02)), .0006, .06)
# ============================ SPRINGS AND THE PUDDING ============================
def boing(r, d=.7, m=62, up=9):
    """a big steel spring lets go: it leaps up and nods, slower and slower"""
    t = tt(d); u = t / d; nod = np.sin(TAU * np.cumsum(15 - 7 * u) / SR) * 3.4 * np.exp(-t / (d * .38)); ph = phase(440 * 2 ** ((m + up * (1 - np.exp(-t / .05)) + nod - 69) / 12)); return fades((np.sin(ph) + .38 * np.sin(2 * ph + .4) + .30 * np.sin(3 * ph) + .10 * np.sin(5 * ph)) * np.exp(-t / (d * .36)) * (1 - np.exp(-t / .002)) + .35 * nrm(modal(d, [(1210, 1, .03), (1730, .6, .02)], r)), .0008, .05)
def wobble(d, m=60, depth=3.0, r0=8.5, r1=4.5, tau=.45, chord=(0, 7, 12)):
    """THE PUDDING: a clean springy chord whose pitch nods up and down, slower and smaller; pure tones, no noise in it at all"""
    t = tt(d); u = t / d; nod = np.cos(TAU * np.cumsum(r0 + (r1 - r0) * u) / SR); y = np.zeros(len(t))
    for j, c in enumerate(chord): ph = phase(440 * 2 ** ((m + c + depth * nod * np.exp(-t / tau) - 69) / 12)); y += (1, .55, .4, .3)[j] * (np.sin(ph) + .10 * np.sin(2 * ph))
    return fades(y * (.70 + .30 * nod) * np.exp(-t / (tau * 1.3)) * (1 - np.exp(-t / .006)), .003, .06)
# ============================ THE OFFICE AND THE GEARS ============================
def gear(r, k=1.0): return add(nrm(modal(.05, [(1480 * k, 1, .006), (2670 * k, .5, .003), (690 * k, .5, .006)], r)), .4 * at(nrm(modal(.03, [(2010 * k, 1, .003)], r)), .012))
def stamp(r, k=1.0): return add(nrm(thump(r, 165 * k, 64, .28, .055)), .8 * nrm(block(r, -4 + 12 * np.log2(k))), .35 * nrm(flap(r, .05, 700, 3000)))
def drawer(r, d=.12, k=1.0):
    """a wooden drawer runs out and knocks"""
    y = .35 * nrm(bp(colored(ns(d), r, .5), 260 * k, 1500 * k, 1)) * np.linspace(.6, 1, ns(d)); t0 = 0.0
    while t0 < d - .02: put(y, .5 * nrm(tok(r, -8 + float(r.uniform(-2, 2)))), t0); t0 += .022
    return fades(add(nrm(tok(r, 12 * np.log2(k) - 3)), y, at(.9 * nrm(block(r, 12 * np.log2(k), .5)), d)), .0005, .03)
