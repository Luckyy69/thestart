# Procedural sound atoms for "Crunch" (own numpy synthesis): THE CRUNCH (brittle fracture, event by event), a chandelier, claps, cloth, wood, switches, small dry things.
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

# ============================ THE CRUNCH ============================
# A chip breaks in hundreds of separate brittle cracks. Every crack is an impulse that rings for 0.3 to 3 ms in a small stiff piece: the bigger the crack, the lower and longer.
# The cracks come in bites (bursts): the first snap, the teeth going through, the pieces breaking; then loose crumbs. All dry: no filter sweeps, no slow noise, nothing soft.
def _grains(r, n, lo, hi, tmax):
    L = ns(.012); t = np.arange(L) / SR; out = []
    for _ in range(n):
        f = float(np.exp(r.uniform(np.log(lo), np.log(hi)))); tau = tmax * r.uniform(.35, 1) * (2500 / f) ** .5
        g = sum(a * np.exp(-t / (tau * b)) * np.sin(TAU * min(f * m, 15500) * t + r.uniform(0, TAU)) for m, a, b in ((1, 1, 1), (r.uniform(1.4, 1.9), .7, .7), (r.uniform(2.2, 3.1), .4, .5))) + .55 * r.standard_normal(L) * np.exp(-t / .00022)
        g *= 1 - np.exp(-t / .00003); g[-ns(.002):] *= np.linspace(1, 0, ns(.002)); out.append(g / np.sqrt(np.sum(g * g)))
    return out

BITE = ((0, 1.0, .016), (.046, .62, .020), (.094, .72, .024), (.150, .34, .040))      # (start s, strength, length s) of the bursts
def crunch(seed, k=1.0, d=.42, bursts=BITE, rate=3400, body=.5, crumbs=16, drive=1.1, crisp=5.5):
    """one bite into a crisp chip; k = pitch of everything (under 1 = a bigger, thicker chip)"""
    r = rng(seed); n = ns(d + .05); y = np.zeros(n); B = [_grains(r, 26, 750 * k, 2600 * k, .0030), _grains(r, 34, 2000 * k, 6200 * k, .0019), _grains(r, 34, 4800 * k, 12500 * k, .0013)]
    for t0, s, tau in bursts:
        m = int(rate * tau * 1.0); T = t0 + np.minimum(r.exponential(tau, m), d - t0 - .02); A = s * np.exp(-(T - t0) / (2.2 * tau)) * np.minimum(r.pareto(1.5, m) + .25, 7) * .20
        for q, a in zip(T, A): j = 0 if a > .55 * s else 1 if a > .13 * s or r.random() < .35 else 2; g = B[j][r.integers(len(B[j]))]; put(y, a * (1.35 if j == 0 else 1.0 if j == 1 else .9) * r.choice((-1, 1)) * g, q)
        for dt, a in ((0, 1.0), (r.uniform(.0045, .008), .75), (r.uniform(.012, .019), .5)):      # the snap itself: the whole slab lets go
            x = modal(.03, [(f * k * r.uniform(.92, 1.08), g, u) for f, g, u in ((540, .5, .0045), (1180, .9, .0036), (2150, 1, .0026), (3500, .9, .0016), (5400, .8, .0011), (8300, .6, .0007))], r) + 1.6 * hp(r.standard_normal(ns(.03)), 1500 * k) * np.exp(-tt(.03) / .00045); put(y, 1.55 * s * a * x / np.sqrt(np.sum(x * x)), t0 + dt)
    for _ in range(crumbs): t0 = float(r.uniform(.12, d - .02)); put(y, .20 * float(r.uniform(.3, 1)) * (1 - .6 * t0 / d) * B[2][r.integers(len(B[2]))], t0)
    e = np.sqrt(np.maximum(ndimage.uniform_filter1d(y * y, ns(.0035)), 0)); b = bp(r.standard_normal(n), 190 * k, 900 * k, 1); y = y + body * e * b / b.std() * .8      # the bite in the jaw of the thing: gravel, not air
    y = y / (np.percentile(np.abs(y), 99.6) + 1e-12); y = np.tanh(drive * y) / np.tanh(drive); return fades(shelf(hp(y, 110 * k), 3800, crisp, 'high'), .0002, .03)

def slower(x, q): return signal.resample(x, int(len(x) * q))      # the same thing, q times as big

def giant(seed, p=1.0, d=1.1, dense=0.0):
    """ONE BITE THAT SHAKES AN OPERA HOUSE: the dry crunch in front, the same bite twice as big behind it, a slab that splits, a floor that jumps; p = power"""
    r = rng(seed + 1); x = crunch(seed, 1.0, .46 + .1 * p, tuple((a * (1 + .12 * p), b, c * (1 + .35 * p)) for a, b, c in BITE), 3900, .5, 30, 1.2, 7.0)
    y = nrm(slower(crunch(seed + 7, .95, .42, BITE, 3000, .8, 8, 1.2, 2.0), 1.7 + .3 * p))
    for t0, f, a in ((0, 310, 1), (.021, 235, .8), (.066, 270, .6), (.120, 190, .5)): put(y, (.24 + .06 * p) * a * nrm(modal(.12, [(f * m * r.uniform(.96, 1.04), g, u) for m, g, u in ((1, 1, .022), (1.63, .8, .016), (2.41, .7, .011), (3.9, .5, .006), (6.2, .3, .004))], r)), t0)
    y = add(np.zeros(ns(d)), .80 * np.tanh(1.3 * y), (.38 + .12 * p) * nrm(thump(r, 150, 36, min(d, .9), .035 + .035 * p)))
    for _ in range(int(26 * p)): t0 = float(min(.10 + r.exponential(.16), d - .06)); put(y, .30 * float(r.uniform(.25, 1)) * np.exp(-t0 / .5) * nrm(crunch(int(r.integers(1 << 30)), float(r.uniform(.8, 1.3)), .06, ((0, 1, .006),), 2200, .4, 0, 1.1)), t0)      # pieces of it land
    y = nrm(add(y, 1.25 * nrm(x))); y = nrm(shelf(y, 3500, 5.0, 'high')) if dense else y; y = np.tanh(dense * y) / np.tanh(dense) if dense else y; return fades(y, .0002, .08)      # dense: as loud as a loudspeaker can crunch

def shards(seed, d=.7, rate=90, k=1.0):
    """golden crumbs burst past the ears and come down"""
    r = rng(seed); B = _grains(r, 40, 2600 * k, 11000 * k, .0024); y = np.zeros(ns(d + .02)); t0 = 0.0
    while t0 < d: put(y, float(r.uniform(.2, 1)) * np.exp(-t0 / (d * .4)) * B[r.integers(40)], t0); t0 += r.exponential(1 / (rate * (.25 + np.exp(-t0 / (d * .25)) * 4)))
    return fades(y, .0002, .03)

# ============================ THE HOUSE ============================
def crystals(seed, d, move, rate=46):
    """a chandelier of square crystals: they touch when it swings; move = how fast it goes (0..1, sampled evenly over d)"""
    r = rng(seed); y = np.zeros(ns(d + .5)); t0 = 0.0
    while t0 < d:
        m = float(np.interp(t0 / d, np.linspace(0, 1, len(move)), move)); f = float(np.exp(r.uniform(np.log(1900), np.log(5600))))
        if r.random() < m: put(y, m ** .7 * float(r.uniform(.25, 1)) * modal(.45, [(f, 1, .10), (f * 1.52, .5, .07), (f * 2.41, .35, .035)], r), t0)
        t0 += r.exponential(1 / rate)
    return fades(lp(y, 9500, 1), .0006, .1)

def claps(seed, d, env, people=90, hall=None):
    """applause made of single claps: everybody has his own hands (one short knock of noise, 5 to 9 ms), his own tempo and his own distance; env = [(share of d, how many clap 0..1)]"""
    r = rng(seed); y = np.zeros(ns(d + .1)); L = ns(.045); t = np.arange(L) / SR; bank = []
    for _ in range(48): f = float(np.exp(r.uniform(np.log(750), np.log(2300)))); tau = float(r.uniform(.0045, .0085)); x = bp(r.standard_normal(L), f * .72, f * 1.5, 1) + .22 * bp(r.standard_normal(L), 2500, 6000, 1) * np.exp(-t / .002); x *= np.exp(-t / tau) * (1 - np.exp(-t / .0003)); bank.append(x / np.sqrt(np.sum(x * x)))
    for i in range(people):
        per = float(r.uniform(.185, .30)); t0 = float(r.uniform(0, per)) if i else 0.0; g = float(r.lognormal(-.5, .55)) if i else 1.5; w = float(r.uniform(0, 1)) if i else 0.0
        while t0 < d:
            if w < float(np.interp(t0 / d, [q[0] for q in env], [q[1] for q in env])): put(y, g * r.uniform(.7, 1.1) * bank[(i * 7 + int(r.integers(2))) % 48], t0)
            t0 += per * float(r.uniform(.9, 1.1))
    if hall is not None: y = y + .5 * signal.fftconvolve(y, hall)[:len(y)]
    return fades(lp(y, 6500, 2), .0003, .04)

def quills(r, d=.3, rate=95):
    """many short blunt spines rattle against each other: small dry wooden ticks"""
    y = np.zeros(ns(d + .03)); t0 = 0.0
    while t0 < d: put(y, nrm(modal(.02, [(r.uniform(1300, 2900), 1, .0035), (r.uniform(3300, 5200), .5, .0018)], r)) * r.uniform(.35, 1) * np.interp(t0 / d, [0, .15, 1], [.6, 1, .25]), t0); t0 += r.exponential(1 / rate) + .002
    return fades(y, .0003, .01)

def cloth(r, d=.4, lo=250, hi=1700, flaps=5):
    """heavy velvet moves"""
    t = tt(d); m = .35 + .65 * np.abs(np.sin(np.pi * flaps * (t / d) ** .8)); return fades(bp(colored(len(t), r, .6), lo, hi, 1) * m * np.sin(np.pi * np.clip(t / d, 0, 1) ** .6) ** 1.2, .004, .05)

def paper(r, d=.22, rate=140):
    """a paper bag: a few sharp folds in a soft rustle"""
    t = tt(d); y = .3 * nrm(bp(r.standard_normal(len(t)), 1800, 6500, 1) * (.3 + .7 * np.abs(ndimage.gaussian_filter1d(r.standard_normal(len(t)), ns(.004))) * 30) * np.sin(np.pi * t / d)); return add(y, .8 * nrm(crackle(r, d - .03, rate, (1800, 5200), [(0, .6), (.4, 1), (1, .2)])))
