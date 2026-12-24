# Synthesized instruments for "Bass" (own additive / modal synthesis): THE BASS (deep, round, with harmonics that a phone can play), a steel pan, marimba, logs, congas, a soft big kick, wooden claps, an off-beat pluck, glowing glass.
# All mono, m = midi note, d in seconds. No samples, no voices, no formants. The bass is a clean harmonic tone that only fades: no noise, no flutter, no slides inside a note.
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, phase, modal

def m2f(m): return 440.0 * 2 ** ((m - 69) / 12.0)
def nrm(y): return y / (np.abs(y).max() + 1e-12)

def pluck(f, vel=0.7, r=None, dur=0.9, bright=0.5, pos=0.17):
    """plucked string by additive partials with frequency-dependent decay"""
    r = r or rng(0); t = tt(dur); K = max(1, int(min(28, 7000 / f))); tau0 = 0.55 * (110 / f) ** 0.35; y = np.zeros_like(t)
    for k in range(1, K + 1):
        ak = abs(np.sin(np.pi * k * pos)) / k ** (1.3 - 0.6 * bright); tau = tau0 / (1 + 0.45 * (k - 1) * (f / 150) ** 0.4); fk = k * f * np.sqrt(1 + 2e-5 * k * k)
        y += ak * np.exp(-t / tau) * np.sin(TAU * fk * t + r.uniform(0, TAU))
    y += lp(r.standard_normal(len(t)), 700) * np.exp(-t / 0.008) * 0.15
    return fades(y * vel * (1 - np.exp(-t / 0.0015)), 0.0005, 0.06)
def pizz(m, r, d=.45): return nrm(pluck(m2f(m), .8, r, d, .22, .23))
def triangle(r, d=.9): return fades(modal(d, [(2620, .5, .5), (4310, 1, .55), (5870, .7, .35), (7420, .4, .2)], r), .0006, .1)
def glass(m, r, d, a=.18):
    """wet finger on a glass rim: a slow sine with a beating twin"""
    t = tt(d + .3); f = m2f(m); e = np.interp(t, [0, a, d, d + .3], [0, 1, .85, 0]) ** 1.3; return fades((np.sin(TAU * f * t + r.uniform(0, 6)) + .7 * np.sin(TAU * f * 1.0032 * t + r.uniform(0, 6)) + .12 * np.sin(TAU * f * 2.76 * t)) * e * (1 + .12 * np.sin(TAU * 4.4 * t)), .003, .03)
def glock(m, r, d=1.0): f = m2f(m); return fades(modal(d, [(f, 1, .5), (f * 2.756, .3, .14), (f * 5.4, .1, .05)], r), .0006, .06)
def cymbal(r, d=2.0):
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for f in np.exp(r.uniform(np.log(380), np.log(11500), 130)): y += r.uniform(.3, 1) * np.exp(-t / (1.6 * (900 / f) ** .45)) * np.sin(TAU * f * t + r.uniform(0, TAU)) / 11
    return fades((y + hp(r.standard_normal(n), 5200) * np.exp(-t / .6) * .5) * (1 - np.exp(-t / .002)), .0005, .2)
def marimba(m, r, d=.6):
    """a rosewood bar struck with a soft yarn mallet: 1 : 3.93 : 9.2"""
    f = m2f(m); k = (262 / f) ** .5; return fades(modal(d, [(f, 1, .20 * k), (f * 3.93, .22, .05 * k), (f * 9.2, .05, .012)], r) + .16 * nrm(lp(r.standard_normal(ns(d)), 900)) * np.exp(-tt(d) / .005), .0008, .05)
def conga(r, k="o"):
    """hand drums: o = open tone, l = low tone, s = the fingertips"""
    f, q, g = dict(o=(212, .085, .06), l=(118, .10, .10), s=(330, .018, .02))[k]; d = .3 if k != "s" else .08; y = modal(d, [(f, 1, q), (f * 1.58, .35, q * .5), (f * 2.24, .18, q * .3)], None, g, .02)
    return fades(y + (.30 if k != "s" else .8) * nrm(lp(r.standard_normal(ns(d)), 1500 if k != "s" else 3200)) * np.exp(-tt(d) / (.004 if k != "s" else .009)), .0008, .03)
def shaker(r, d=.07): t = tt(d); return fades(bp(r.standard_normal(len(t)), 3800, 8800, 1) * np.sin(np.pi * np.clip(t / d, 0, 1) ** .7) ** 2, .002, .01)
def taiko(r, m=40, d=.9, hard=1.0):
    """a big low drum: a skin that is hit hard and sinks a little; enough middle for a small loudspeaker"""
    f = m2f(m); y = modal(d, [(f, 1, .26), (f * 1.59, .6, .15), (f * 2.14, .5, .11), (f * 2.65, .3, .08), (f * 3.5, .2, .05), (f * 4.6, .12, .035)], None, .14, .035); t = tt(d); return fades(y + .5 * hard * nrm(lp(r.standard_normal(len(t)), 900)) * np.exp(-t / .010) + .16 * hard * nrm(bp(r.standard_normal(len(t)), 1100, 3400, 1)) * np.exp(-t / .004), .0008, .08)
def woodblock(m, r, d=.12): f = m2f(m); return fades(modal(d, [(f, 1, .020), (f * 1.52, .5, .012), (f * 2.61, .3, .006)], r) + .3 * nrm(bp(r.standard_normal(ns(d)), 1200, 5000, 1)) * np.exp(-tt(d) / .0015), .0004, .02)
def logdrum(m, r, d=.35):
    """a hollow log: a slit tongue over a warm box"""
    f = m2f(m); return fades(modal(d, [(f, 1, .10), (f * 1.98, .30, .04), (f * 3.1, .18, .02), (f * 5.2, .08, .008)], r, .03, .012) + .25 * nrm(lp(r.standard_normal(ns(d)), 1400)) * np.exp(-tt(d) / .005), .0008, .04)
def musicbox(m, r, d=.7): f = m2f(m); return fades(modal(d, [(f, 1, .26), (f * 2.0, .30, .12), (f * 5.9, .12, .03)], r) + .12 * nrm(bp(r.standard_normal(ns(d)), 1500, 5000, 1)) * np.exp(-tt(d) / .002), .0005, .06)

# ============================ THE STAR ============================
def rbass(m, r, d, br=1.0):
    """THE BASS: a round rubbery string: strong fundamental, and a warm belly of harmonics between 120 and 400 Hz, so that a loudspeaker as small as a stamp still plays the line"""
    t = tt(d); f = m2f(m); ph = phase(f * (1 + .025 * np.exp(-t / .010))); e = np.exp(-t / .16); y = np.zeros(len(t))
    for k in range(1, 26):
        q = k * f
        if q > 1900: break
        a = (1 / k ** .75) * (1 + 1.9 * np.exp(-((q - 235) / 120) ** 2)) * (.75 if q < 60 else 1); y += a * np.sin(k * ph + 1.7 * k * k) * np.exp(-(q / (330 * br * (1 + 1.7 * e))) ** 1.6)
    return fades(y * (1 - np.exp(-t / .004)) * (.55 + .45 * np.exp(-t / .22)) * np.interp(t, [0, max(d - .05, d * .6), d], [1, .9, 0]), .001, .012)
def steel(m, r, d=.7):
    """a steel pan: a soft stick on a tuned field of metal: the octave blooms a moment later, the twelfth shimmers"""
    f = m2f(m); t = tt(d); k = (523 / f) ** .35; bl = 1 - np.exp(-t / .018)
    y = np.sin(TAU * f * t) * np.exp(-t / (.30 * k)) + .62 * bl * np.sin(TAU * f * 2.003 * t + .5) * np.exp(-t / (.20 * k)) + .26 * bl * np.sin(TAU * f * 3.01 * t + 1) * np.exp(-t / (.11 * k)) + .13 * np.sin(TAU * f * 4.02 * t + 2) * np.exp(-t / (.07 * k)) + .05 * np.sin(TAU * f * 5.4 * t) * np.exp(-t / .03)
    return fades(y * (1 - np.exp(-t / .0012)) * (1 + .10 * np.sin(TAU * 5.5 * t)) + .10 * nrm(lp(r.standard_normal(len(t)), 1800)) * np.exp(-t / .004), .0006, .04)
def kick(r, d=.32, m=1.0):
    """a big soft drum on the beat: weight below, a round knock in the middle for small loudspeakers"""
    t = tt(d); ph = phase(47 * m + 125 * m * np.exp(-t / .022)); return fades(np.sin(ph) * np.exp(-t / .085) + .42 * np.sin(phase(150 * m + 160 * m * np.exp(-t / .012))) * np.exp(-t / .028) + .10 * nrm(lp(r.standard_normal(len(t)), 2200)) * np.exp(-t / .003), .0008, .04)
def clack(r, d=.14):
    """two flat boards and a tight little drum: the back beat"""
    t = tt(d); z = r.standard_normal(len(t)); return fades(.9 * nrm(modal(d, [(228, 1, .030), (412, .7, .018), (905, .55, .012), (1490, .35, .008)], r)) + .55 * nrm(bp(z, 1100, 4300, 1)) * (np.exp(-t / .022) + .5 * (t > .011) * np.exp(-np.maximum(t - .011, 0) / .025)), .0006, .03)
def skank(ms, r, d=.13, br=1.0):
    """the off-beat: a short bright chord, muted at once"""
    t = tt(d); y = np.zeros(len(t))
    for i, m in enumerate(ms):
        f = m2f(m); t0 = np.maximum(t - .003 * i, 0); y += sum(np.sin(TAU * k * f * t0 + k) / k ** .9 * np.exp(-t0 / (.075 / (1 + .25 * k))) for k in (1, 2, 3, 4, 6) if k * f < 3800 * br) * (t0 > 0)
    return fades(hp(y, 260), .0012, .03)
def glow(ms, r, d, a=.25, br=1.0):
    """light under the water: soft sines with slow beating twins and a breath of the octave"""
    t = tt(d); y = np.zeros(len(t))
    for m in ms: f = m2f(m); q = r.uniform(0, 6); y += np.sin(TAU * f * t + q) + .8 * np.sin(TAU * f * 1.0042 * t + q * 2) + .30 * br * np.sin(TAU * 2 * f * t + q) * (.5 + .5 * np.sin(TAU * .9 * t + q)) + .10 * br * np.sin(TAU * 3 * f * t)
    return fades(y * np.interp(t, [0, min(a, d * .45), max(d - .2, d * .6), d], [0, 1, .9, 0]), .003, .05)
def horns(ms, r, d, br=1.0):
    """a toy brass stab: three round reeds on one chord"""
    t = tt(d); y = np.zeros(len(t))
    for m in ms: ph = phase(m2f(m - .5 * np.exp(-t / .015))); e = np.interp(t / d, [0, .15, .7, 1], [1, .7, .55, 0]); y += sum(np.sin(k * ph + 2.1 * k * k) / k * np.exp(-((k - 1) / (5 * br * (.4 + .6 * e))) ** 2) for k in range(1, 11) if k * m2f(m) < 5000) * e
    return fades(y * np.minimum(t / .008, 1), .002, .03)
