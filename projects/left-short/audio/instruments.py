# Synthesized instruments for "Left" (own additive / modal synthesis): big low drums, logs, marimba, pan flute, horns and brass (a bit too heroic), a tired office waltz (tuba, clarinet, pizzicato), a music box, small gears.
# All mono unless noted, m = midi note, d in seconds. No voices, no formants.
import numpy as np
from scipy import ndimage
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, ramp, fades, phase, modal

def m2f(m): return 440.0 * 2 ** ((m - 69) / 12.0)
def nrm(y): return y / (np.abs(y).max() + 1e-12)
def env(t, d, a, r, sus=.85): return np.minimum(t / a, 1) * np.interp(t, [0, a, d * .6, max(d - r, d * .61), d], [1, 1, sus, sus * .95, 0])

def pluck(f, vel=0.7, r=None, dur=0.9, bright=0.5, pos=0.17):
    """plucked string by additive partials with frequency-dependent decay"""
    r = r or rng(0); t = tt(dur); K = max(1, int(min(28, 7000 / f))); tau0 = 0.55 * (110 / f) ** 0.35; y = np.zeros_like(t)
    for k in range(1, K + 1):
        ak = abs(np.sin(np.pi * k * pos)) / k ** (1.3 - 0.6 * bright); tau = tau0 / (1 + 0.45 * (k - 1) * (f / 150) ** 0.4); fk = k * f * np.sqrt(1 + 2e-5 * k * k)
        y += ak * np.exp(-t / tau) * np.sin(TAU * fk * t + r.uniform(0, TAU))
    y += lp(r.standard_normal(len(t)), 700) * np.exp(-t / 0.008) * 0.15
    return fades(y * vel * (1 - np.exp(-t / 0.0015)), 0.0005, 0.06)

def fiddle(m, r, d, a=.035, vib=.16, m0=None, br=1.0):
    """a rather too refined violin: bowed saw through a small wooden body, vibrato that blooms; m0 = slides in from there"""
    t = tt(d + .04); f = m2f(m + (0 if m0 is None else (m0 - m) * np.exp(-t / .03)) + vib * np.sin(TAU * 6.1 * t + r.uniform(0, 6)) * np.clip((t - .09) / .15, 0, 1)); ph = phase(f * np.ones_like(t)); fm = m2f(m)
    body = lambda q: 1 + 1.1 * np.exp(-((q - 480) / 130) ** 2) + .9 * np.exp(-((q - 1050) / 260) ** 2) + 1.0 * np.exp(-((q - 2700) / 700) ** 2)
    y = sum(np.sin(k * ph + r.uniform(0, 6)) / k * body(k * fm) * np.exp(-k * fm / (4200 * br)) for k in range(1, int(min(26, 9000 / fm)) + 1)); y = y + .05 * nrm(bp(r.standard_normal(len(t)), 2000, 6000, 1))
    return fades(y * env(t, d + .04, a, .05, .8), .002, .02)

def recorder(m, r, d, m1=None, vib=.10):
    """a small wooden flute: nearly a triangle wave, a chiff, a breath"""
    t = tt(d); g = m + ((m1 if m1 is not None else m) - m) * (t / d) ** 1.4 + vib * np.sin(TAU * 5.3 * t) * np.clip((t - .1) / .15, 0, 1); ph = phase(m2f(g)); n = nrm(bp(r.standard_normal(len(t)), 1800, 5200, 1))
    return fades((np.sin(ph) + .10 * np.sin(2 * ph) + .13 * np.sin(3 * ph) + .03 * np.sin(5 * ph)) * np.minimum(t / .018, 1) * np.interp(t / d, [0, .75, 1], [1, .85, 0]) + n * (.22 * np.exp(-t / .012) + .03) * np.interp(t / d, [0, .8, 1], [1, .8, 0]), .002, .012)

def pizz(m, r, d=.45): return nrm(pluck(m2f(m), .8, r, d, .22, .23))
def dbass(m, r, d=.4): t = tt(d); ph = phase(m2f(m) * (1 + .03 * np.exp(-t / .015))); return fades(nrm(pluck(m2f(m), .8, r, d, .2, .3)) + .7 * (np.sin(ph) + .35 * np.sin(2 * ph)) * np.exp(-t / .22) * (1 - np.exp(-t / .004)), .001, .05)
def triangle(r, d=.9): return fades(modal(d, [(2620, .5, .5), (4310, 1, .55), (5870, .7, .35), (7420, .4, .2)], r), .0006, .1)
def tamb(r, d=.09, back=0.0): t = tt(d); return fades((sum(np.sin(TAU * f * t + r.uniform(0, 6)) for f in (5200, 6350, 7110, 8240)) * .15 + hp(r.standard_normal(len(t)), 5200) * .5) * np.minimum(t / .003, 1) * np.exp(-t / .020), .001, .015)

def glass(m, r, d, a=.18):
    """wet finger on a glass rim: a slow sine with a beating twin"""
    t = tt(d + .3); f = m2f(m); e = np.interp(t, [0, a, d, d + .3], [0, 1, .85, 0]) ** 1.3; return fades((np.sin(TAU * f * t + r.uniform(0, 6)) + .7 * np.sin(TAU * f * 1.0032 * t + r.uniform(0, 6)) + .12 * np.sin(TAU * f * 2.76 * t)) * e * (1 + .12 * np.sin(TAU * 4.4 * t)), .003, .03)

def brass(m, r, d, br=1.0):
    t = tt(d); ph = phase(m2f(m - .8 * np.exp(-t / .02) + .10 * np.sin(TAU * 5.6 * t) * np.clip((t - .12) / .1, 0, 1))); e = np.minimum(t / .012, 1) * np.interp(t / d, [0, .15, .7, 1], [1, .78, .66, 0]); return fades(sum(np.sin(k * ph + r.uniform(0, 6)) / k * np.exp(-((k - 1) / (7 * br * (.4 + .6 * e))) ** 2) for k in range(1, 16) if k * m2f(m) < 7000) * e, .002, .03)

def clarinet(m, r, d, m1=None):
    t = tt(d); ph = phase(m2f(m + ((m1 if m1 is not None else m) - m) * np.clip((t / d - .5) * 2, 0, 1))); return fades(sum(a * np.sin(k * ph) for k, a in ((1, 1), (2, .06), (3, .5), (5, .24), (7, .12), (9, .06))) * np.minimum(t / .014, 1) * np.interp(t / d, [0, .7, 1], [1, .85, 0]), .003, .015)

def xylo(m, r, d=.35): f = m2f(m); return fades(modal(d, [(f, 1, .10), (f * 3.0, .45, .03), (f * 6.1, .15, .010)], r) + .3 * nrm(lp(r.standard_normal(ns(d)), 2400)) * np.exp(-tt(d) / .003), .0005, .04)
def glock(m, r, d=1.0): f = m2f(m); return fades(modal(d, [(f, 1, .5), (f * 2.756, .3, .14), (f * 5.4, .1, .05)], r), .0006, .06)
def timp(m, r, d=.7): f = m2f(m); return fades(modal(d, [(f, 1, .28), (f * 1.5, .6, .18), (f * 1.99, .4, .12), (f * 2.44, .2, .08)], None, .06, .03) + .35 * lp(r.standard_normal(ns(d)), 600) * np.exp(-tt(d) / .012), .0008, .06)
def snare(r, d=.1): return fades(nrm(modal(d, [(330, 1, .02), (540, .5, .012)], r)) + .8 * nrm(bp(r.standard_normal(ns(d)), 1700, 6000, 1) * np.exp(-tt(d) / .026)), .0006, .015)

def cymbal(r, d=2.0):
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for f in np.exp(r.uniform(np.log(380), np.log(11500), 130)): y += r.uniform(.3, 1) * np.exp(-t / (1.6 * (900 / f) ** .45)) * np.sin(TAU * f * t + r.uniform(0, TAU)) / 11
    return fades((y + hp(r.standard_normal(n), 5200) * np.exp(-t / .6) * .5) * (1 - np.exp(-t / .002)), .0005, .2)

def pad(ms, dur, r, att=0.4, rel=0.4, warm=900.0, detune=7.0):
    """soft strings: three detuned saw voices per note through a gentle roll-off; stereo"""
    n = ns(dur + rel); t = np.arange(n) / SR; e = np.ones(n); a = ns(att); e[:a] = ramp(a); d = ns(dur); e[d:] *= ramp(n - d)[::-1]; out = np.zeros((2, n))
    for m in ms:
        f = m2f(m)
        for dc, pn in ((-detune, -.6), (0., 0.), (detune, .6)):
            ph = phase(f * 2 ** ((dc + 3 * np.sin(TAU * r.uniform(.15, .4) * t + r.uniform(0, TAU))) / 1200)); y = sum((1 / k) / (1 + (k * f / warm) ** 2) * np.sin(k * ph + r.uniform(0, TAU)) for k in range(1, max(1, int(min(26, 4200 / f))) + 1)); th = (pn + 1) * np.pi / 4; out += np.stack([y * np.cos(th), y * np.sin(th)])
    return out * e / np.sqrt(len(ms) * 3)

# ---- new for this film
def oboe(m, r, d, m1=None):
    """a small dignified reed: strong 2nd to 4th partial, a slow vibrato"""
    t = tt(d); g = m + ((m1 if m1 is not None else m) - m) * np.clip((t / d - .3) / .7, 0, 1) + .12 * np.sin(TAU * 5.4 * t) * np.clip((t - .1) / .15, 0, 1); ph = phase(m2f(g)); f0 = m2f(m)
    return fades(sum(a * np.sin(k * ph + .7 * k) for k, a in ((1, .55), (2, .9), (3, 1), (4, .55), (5, .3), (6, .18), (7, .1), (8, .05)) if k * f0 < 6000) * np.minimum(t / .02, 1) * np.interp(t / d, [0, .75, 1], [1, .85, 0]), .003, .02)

def horn(m, r, d, br=.5):
    """a round horn: slower to speak than a trumpet, few partials"""
    t = tt(d); ph = phase(m2f(m - .5 * np.exp(-t / .03) + .06 * np.sin(TAU * 5 * t) * np.clip((t - .15) / .15, 0, 1))); e = np.minimum(t / .028, 1) * np.interp(t / d, [0, .2, .75, 1], [1, .85, .75, 0])
    return fades(sum(np.sin(k * ph + r.uniform(0, 6)) / k ** .8 * np.exp(-((k - 1) / (6 * br * (.5 + .5 * e))) ** 2) for k in range(1, 12) if k * m2f(m) < 5000) * e, .003, .04)

def harp(m, r, d=1.3): return fades(pluck(m2f(m), .8, r, d, .34, .31) + .25 * np.sin(TAU * m2f(m) * tt(d)) * np.exp(-tt(d) / .4) * (1 - np.exp(-tt(d) / .002)), .0006, .1)
def celesta(m, r, d=1.0): f = m2f(m); return fades(modal(d, [(f, 1, .42), (f * 2.0, .12, .2), (f * 4.0, .16, .10), (f * 7.1, .03, .03)], r), .0006, .06)

def section(m, r, d, a=.03, vib=.14, br=1.0, n=3):
    """a desk of violins (or violas, cellos): n players who nearly agree"""
    y = np.zeros(ns(d + .04))
    for i in range(n): x = fiddle(m + (i - (n - 1) / 2) * .07 + r.uniform(-.02, .02), r, d, a * r.uniform(.8, 1.4), vib * r.uniform(.7, 1.2), None, br); y[:len(x)] += x[:len(y)]
    return y

def trem(m, r, d, rate=13.0, br=.8): x = section(m, r, d, .02, .02, br, 2); t = np.arange(len(x)) / SR; return x * (.32 + .68 * np.abs(np.sin(np.pi * rate * t + r.uniform(0, 3))))

def bend(ms, r, kind="str"):
    """one line whose pitch follows ms (midi per sample): strings or a hollow clarinet; for everything that sags"""
    t = np.arange(len(ms)) / SR; ph = phase(m2f(np.asarray(ms))); f = m2f(np.asarray(ms)).mean()
    ks = ((1, 1), (2, .07), (3, .5), (5, .22), (7, .1)) if kind == "clar" else tuple((k, 1 / k * np.exp(-k * f / 3400)) for k in range(1, 14)); return fades(sum(a * np.sin(k * ph + (0 if kind == "clar" else 1.9 * k * k)) for k, a in ks), .004, .03)

# ---- mallets and small things
def toypiano(m, r, d=.5):
    """little steel rods hit by plastic hammers"""
    f = m2f(m); return fades(modal(d, [(f, 1, .20), (f * 2.02, .35, .10), (f * 2.92, .30, .06), (f * 5.1, .10, .02)], r) + .22 * nrm(bp(r.standard_normal(ns(d)), 900, 3500, 1)) * np.exp(-tt(d) / .003), .0005, .05)

def lowbrass(m, r, d, br=1.0): x = brass(m, r, d, .75 * br); return add_(x, .5 * horn(m, r, d, .7))
def add_(a, b): n = max(len(a), len(b)); y = np.zeros(n); y[:len(a)] += a; y[:len(b)] += b; return y

# ---- wood and skin
def marimba(m, r, d=.6):
    """a rosewood bar struck with a soft yarn mallet: 1 : 3.93 : 9.2"""
    f = m2f(m); k = (262 / f) ** .5; return fades(modal(d, [(f, 1, .20 * k), (f * 3.93, .22, .05 * k), (f * 9.2, .05, .012)], r) + .16 * nrm(lp(r.standard_normal(ns(d)), 900)) * np.exp(-tt(d) / .005), .0008, .05)

def conga(r, k="o"):
    """hand drums: o = open tone, l = low tone, s = the fingertips"""
    f, q, g = dict(o=(212, .085, .06), l=(118, .10, .10), s=(330, .018, .02))[k]; d = .3 if k != "s" else .08; y = modal(d, [(f, 1, q), (f * 1.58, .35, q * .5), (f * 2.24, .18, q * .3)], None, g, .02)
    return fades(y + (.30 if k != "s" else .8) * nrm(lp(r.standard_normal(ns(d)), 1500 if k != "s" else 3200)) * np.exp(-tt(d) / (.004 if k != "s" else .009)), .0008, .03)
def shaker(r, d=.07): t = tt(d); return fades(bp(r.standard_normal(len(t)), 3800, 8800, 1) * np.sin(np.pi * np.clip(t / d, 0, 1) ** .7) ** 2, .002, .01)

# ---- new for this film
def chairbar(m, r, d=.55, off=None):
    """THE CHAIR'S OWN INSTRUMENT: home-made wooden bars, no two of them quite in tune (the same bar is always wrong by the same amount), each one wobbles a little on its string"""
    c = (.17, -.13, .08, -.21, .24, -.09, .15, -.18, .06, .21, -.15, .10)[int(m) % 12] if off is None else off; f = m2f(m + c); t = tt(d); k = (300 / f) ** .4; ph = phase(f * (1 + .007 * np.sin(TAU * 6.5 * t + r.uniform(0, 6)) * np.minimum(t / .05, 1)))
    y = np.exp(-t / (.17 * k)) * np.sin(ph) + .28 * np.exp(-t / (.07 * k)) * np.sin(2.76 * ph) + .16 * np.exp(-t / .02) * np.sin(5.4 * ph); return fades(y + .30 * nrm(bp(r.standard_normal(len(t)), 500, 2400, 1)) * np.exp(-t / .004), .0006, .05)
def deadpan(cents=-25, m=57, d=.42):
    """THE JUDGE'S NOTE: hollow, flat, no vibrato, no feelings"""
    t = tt(d); ph = phase(m2f(m + cents / 100) * np.ones(len(t))); return fades(sum(a * np.sin(k * ph) for k, a in ((1, 1), (2, .05), (3, .42), (5, .20), (7, .08))) * np.interp(t, [0, .012, d - .05, d], [0, 1, .9, 0]), .001, .02)
def march_snare(r, d=.13): return fades(.8 * nrm(modal(d, [(205, 1, .03), (340, .7, .02), (510, .3, .01)], r)) + nrm(bp(r.standard_normal(ns(d)), 1500, 6500, 1) * np.exp(-tt(d) / .034)), .0006, .02)
def tuba(m, r, d): return add_(lowbrass(m, r, d, .7), .5 * dbass(m, r, d))
def muted(m, r, d):
    """a show trumpet with a tin mute"""
    return peq(hp(brass(m, r, d, 1.3), 700, 1), 1900, 6, 1.2)
def brush(r, d=.12): t = tt(d); return fades(bp(r.standard_normal(len(t)), 1800, 7000, 1) * np.sin(np.pi * np.clip(t / d, 0, 1) ** .5) ** 1.5, .003, .02)

# ---- new for "Left": the jungle temple
def panflute(m, r, d, m0=None, vib=.14):
    """a row of bamboo tubes: nearly a sine, a wooden chiff, a little air that has the pitch of the tube; it slides up into the note"""
    t = tt(d); f = m2f(m); g = m - (.7 if m0 is None else m - m0) * np.exp(-t / .022) + vib * np.sin(TAU * 5.2 * t + r.uniform(0, 6)) * np.clip((t - .14) / .15, 0, 1); ph = phase(m2f(g)); n = r.standard_normal(len(t))
    chiff = nrm(bp(n, f * 1.6, min(f * 4.2, 9000), 1)) * np.exp(-t / .016); air = nrm(bp(n, f * .94, f * 1.06, 1))
    return fades((np.sin(ph) + .13 * np.sin(2 * ph + .5) + .15 * np.sin(3 * ph) + .02 * np.sin(5 * ph) + .07 * air) * np.minimum(t / .016, 1) * np.interp(t / d, [0, .12, .8, 1], [1, .9, .8, 0]) + .30 * chiff, .002, .015)
def taiko(r, m=40, d=.9, hard=1.0):
    """a big low drum: a skin that is hit hard and sinks a little; enough middle for a small loudspeaker"""
    f = m2f(m); y = modal(d, [(f, 1, .26), (f * 1.59, .6, .15), (f * 2.14, .5, .11), (f * 2.65, .3, .08), (f * 3.5, .2, .05), (f * 4.6, .12, .035)], None, .14, .035); t = tt(d); return fades(y + .5 * hard * nrm(lp(r.standard_normal(len(t)), 900)) * np.exp(-t / .010) + .16 * hard * nrm(bp(r.standard_normal(len(t)), 1100, 3400, 1)) * np.exp(-t / .004), .0008, .08)
def woodblock(m, r, d=.12): f = m2f(m); return fades(modal(d, [(f, 1, .020), (f * 1.52, .5, .012), (f * 2.61, .3, .006)], r) + .3 * nrm(bp(r.standard_normal(ns(d)), 1200, 5000, 1)) * np.exp(-tt(d) / .0015), .0004, .02)
def logdrum(m, r, d=.35):
    """a hollow log: a slit tongue over a warm box"""
    f = m2f(m); return fades(modal(d, [(f, 1, .10), (f * 1.98, .30, .04), (f * 3.1, .18, .02), (f * 5.2, .08, .008)], r, .03, .012) + .25 * nrm(lp(r.standard_normal(ns(d)), 1400)) * np.exp(-tt(d) / .005), .0008, .04)
def musicbox(m, r, d=.7): f = m2f(m); return fades(modal(d, [(f, 1, .26), (f * 2.0, .30, .12), (f * 5.9, .12, .03)], r) + .12 * nrm(bp(r.standard_normal(ns(d)), 1500, 5000, 1)) * np.exp(-tt(d) / .002), .0005, .06)
