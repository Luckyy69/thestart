# Procedural sound atoms for "Eleven" (own numpy synthesis): warm waves, clock boxes, time tiles, a glass case, a ship's horn, a bus, tiny bells, cloth, wood, switches, small dry things. No animals, no voices.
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

# ============================ THE SEA ============================
def wave(seed, d, peak, lo=260, hi=3400, foam=.35):
    """one warm wave: it swells up to peak (s), breaks softly and draws back over the sand; foam = how much fine bright foam is left"""
    r = rng(seed); n = ns(d); t = np.arange(n) / SR; e = np.where(t < peak, (t / max(peak, 1e-3)) ** 1.8, np.exp(-(t - peak) / (.30 * max(d - peak, .05)))); fc = lo * (hi / lo) ** (e ** .8)
    x = shape(colored(n, r, 1.0), lambda T, Fq: 1 / (1 + (Fq[:, None] / np.interp(T, t, fc)[None, :]) ** 2.6), 1024, 256); y = nrm(x) * e
    fo = hp(colored(n, r, .3), 2600) * np.where(t < peak, e ** 3, np.exp(-(t - peak) / (.45 * max(d - peak, .05)))) * (.6 + .4 * np.abs(np.interp(t * 40, np.arange(int(d * 40) + 3), r.uniform(0, 1, int(d * 40) + 3)))); return fades(y + foam * .5 * lp(nrm(fo), 8000, 1), .006, min(.2, d * .3))
def splash(r, d=.4, k=1.0):
    """something lands in or leaves clear water: a bright spray that falls back in drops"""
    t = tt(d); y = .8 * nrm(bp(colored(len(t), r, .4), 700 * k, 5200, 1)) * np.exp(-t / (d * .22)) * (1 - np.exp(-t / .004)); t0 = .05
    while t0 < d * .8: f = float(r.uniform(1300, 3000)); put(y, .20 * float(r.uniform(.3, 1)) * modal(.05, [(f, 1, .010), (f * 1.7, .3, .005)], r), t0); t0 += float(r.exponential(.022))
    return fades(y, .001, .05)

def plate(r, k=1.0, d=.3):
    """a plate of iron is struck: short, inharmonic, a little rattle after it"""
    M = [(410, .7, .05), (873, 1, .06), (1390, .8, .05), (2210, .6, .035), (3170, .45, .022), (4400, .2, .012)]; y = modal(d, [(f * k * r.uniform(.97, 1.03), a, q) for f, a, q in M], r)
    for j in range(3): put(y, (.35 - .1 * j) * nrm(modal(.06, [(f * k * r.uniform(.9, 1.1), a, q * .3) for f, a, q in M[1:5]], r)), .035 + .03 * j + float(r.uniform(0, .012)))
    return fades(y + .3 * bp(r.standard_normal(len(y)), 900, 4200, 1) * np.exp(-tt(d) / .004), .0005, .04)

def spring(r, m=74, d=.16, up=7):
    """a tiny toy spring lets go"""
    t = tt(d); u = t / d; ph = phase(440 * 2 ** ((m + up * u ** .6 + 1.2 * np.sin(TAU * 24 * t) * (1 - u) - 69) / 12)); return fades((np.sin(ph) + .25 * np.sin(3 * ph)) * np.exp(-t / (d * .4)) * (1 - np.exp(-t / .002)), .0008, .02)


# ============================ CLOCKS, TILES, GLASS ============================
def box(r, k=1.0):
    """a square clock box on a rock: wood, a hollow body, a little clockwork that jumps"""
    return add(nrm(lp(tock(r, 205 * k, .16), 2600)), .85 * nrm(thump(r, 165 * k, 62 * k, .28, .055)), .40 * nrm(modal(.12, [(640 * k, 1, .022), (1010 * k, .7, .014), (1730 * k, .4, .008)], r)), .16 * at(nrm(modal(.2, [(2350, 1, .05), (3120, .6, .035)], r)), .012))
def tile(r, k=1.0):
    """a square time tile: hard, flat, dry"""
    return fades(modal(.14, [(1180 * k, 1, .016), (1910 * k, .8, .012), (3040 * k, .45, .007), (560 * k, .6, .020)], r) + .35 * bp(r.standard_normal(ns(.14)), 1800, 6500, 1) * np.exp(-tt(.14) / .0025), .0004, .02)
def clatter(seed, d, dens, k0=1.25, k1=.75):
    """THE WATERFALL OF TILES: hundreds of them; dens = tiles per second (sampled evenly over d)"""
    r = rng(seed); y = np.zeros(ns(d + .2)); t0 = 0.0
    while t0 < d: u = t0 / d; q = float(np.interp(u, np.linspace(0, 1, len(dens)), dens)); put(y, float(r.uniform(.25, 1)) * nrm(tile(r, (k0 + (k1 - k0) * u) * float(r.uniform(.75, 1.35)))), t0); t0 += float(r.exponential(1 / max(q, 1)))
    return fades(np.tanh(.7 * y / (np.percentile(np.abs(y), 99.5) + 1e-9)), .0005, .08)
def flip(r, k=1.0): return add(nrm(tick(r, 2600 * k, .002)), .8 * nrm(tock(r, 1450 * k, .04)))      # one digit turns over
def click1(r): return add(nrm(modal(.03, [(1650, 1, .0045), (3300, .5, .002), (820, .5, .005)], r)), .3 * nrm(tick(r, 3000, .0008)))      # THE CRAB: one dry click
def lid(r, d=.75):
    """a glass case closes on velvet: a round glass tone, a soft cushion of air, then nothing"""
    return add(nrm(modal(d, [(1318, 1, .20), (1980, .5, .14), (2637, .35, .10), (4180, .15, .04)], r)), 1.2 * nrm(thump(r, 150, 74, .45, .10)), .55 * nrm(modal(.4, [(220, 1, .10), (294, .6, .08)], r)), .35 * nrm(lp(tock(r, 420, .08), 1500)))
def hatch(r): return add(nrm(tock(r, 300, .14)), .7 * nrm(thump(r, 150, 70, .2, .05)), .4 * nrm(plate(r, 1.2, .2)))

# ============================ MACHINES ============================
def horn(d, ms=(45, 52, 57, 61), seed=5):
    """THE SHIP: a big brass horn on steam, one steady chord; the pitch never moves; it stops as hard as it starts"""
    r = rng(seed); t = tt(d); y = np.zeros(len(t))
    for i, m in enumerate(ms):
        f = 440 * 2 ** ((m - 69) / 12)
        for dt in (.9985, 1.0015): y += (1 if i < 3 else .55) * sum(np.sin(TAU * k * f * dt * t + r.uniform(0, 6)) * k ** -.75 * np.exp(-k * f / 2100) for k in range(1, 26) if k * f < 5200)
    return fades(np.tanh(.9 * y / (y.std() * 1.8)) + .05 * bp(r.standard_normal(len(t)), 500, 2500, 1), .018, .022)
def motor(r, d, f0=46, f1=30):
    """a friendly square bus rolls in: a soft low hum with a gentle knock"""
    t = tt(d); f = f0 + (f1 - f0) * (t / d) ** 1.5; ph = phase(f); return fades(lp(sum(np.sin(k * ph + .6 * k * k) / k ** .8 for k in range(1, 14)) * (1 + .3 * np.sin(ph / 2)) + .3 * lp(colored(len(t), r, 1), 500), 900), .03, .04)
def doors(r, d=.24): t = tt(d); return add(.7 * nrm(bp(colored(len(t), r, .5), 500, 2600, 1) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .8), .35 * nrm(slide(55, 60, d, .3)), at(.5 * nrm(tock(r, 420, .06)), d * .92))

# ============================ SMALL THINGS ============================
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

