# Synthesized instruments for "Eleven" (own additive / modal synthesis): the island band (marimba, steel pan, a small plucked guitar, hand drums, shaker, bass), the museum's salon (harpsichord, strings, celesta, glass, harp),
# the city's little machine band (clarinet, xylophone, pizzicato), the rescue brass, and THE MOTIF BELL. All mono unless noted, m = midi note, d in seconds. No voices, no formants.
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

def harpsi(m, r, d=.5):
    """harpsichord: a quill close to the bridge, 8' + 4' choir, a dry jack as the key comes up"""
    f = m2f(m); t = tt(d + .05); y = np.zeros_like(t)
    for mul, g, dt in ((1, 1, 1.0), (2, .45, 1.0012)):
        for k in range(1, int(min(24, 8200 / (f * mul))) + 1): y += g * abs(np.sin(np.pi * k * .11)) / k ** .55 * np.exp(-t * (1.6 + .55 * k ** .8) * (f / 330) ** .3) * np.sin(TAU * k * f * mul * dt * t + r.uniform(0, 6))
    y *= np.interp(t, [0, d, d + .03, d + .05], [1, 1, .1, 0]); return fades(y + .12 * np.abs(y).max() * nrm(bp(r.standard_normal(len(t)), 2200, 6000, 1)) * np.exp(-t / .002), .0004, .01)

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

def musicbox(m, r, d=1.3, wow=0.0):
    """a tired little music box: tines 1 : 6.27, one tiny pluck; wow = the spring drags (semitones)"""
    f = m2f(m + wow); y = modal(d, [(f, 1, .55), (f * 1.004, .35, .5), (f * 2, .05, .3), (f * 6.27, .12, .06)], r); y += hp(r.standard_normal(len(y)), 3500) * np.exp(-tt(d) / .0007) * .08; return fades(y, .0005, .05)

def glass(m, r, d, a=.18):
    """wet finger on a glass rim: a slow sine with a beating twin"""
    t = tt(d + .3); f = m2f(m); e = np.interp(t, [0, a, d, d + .3], [0, 1, .85, 0]) ** 1.3; return fades((np.sin(TAU * f * t + r.uniform(0, 6)) + .7 * np.sin(TAU * f * 1.0032 * t + r.uniform(0, 6)) + .12 * np.sin(TAU * f * 2.76 * t)) * e * (1 + .12 * np.sin(TAU * 4.4 * t)), .003, .03)

def organ(m, r, d, lesl=6.7):
    """a cheesy show organ with a spinning loudspeaker"""
    t = tt(d); ph = phase(m2f(m + .12 * np.sin(TAU * lesl * t))); y = sum(a * np.sin(k * ph) for k, a in ((.5, .4), (1, 1), (1.5, .35), (2, .8), (3, .4), (4, .35), (6, .15))); return fades(np.tanh(.8 * y) * (1 + .3 * np.sin(TAU * lesl * t + 1)), .004, .03)

def brass(m, r, d, br=1.0):
    t = tt(d); ph = phase(m2f(m - .8 * np.exp(-t / .02) + .10 * np.sin(TAU * 5.6 * t) * np.clip((t - .12) / .1, 0, 1))); e = np.minimum(t / .012, 1) * np.interp(t / d, [0, .15, .7, 1], [1, .78, .66, 0]); return fades(sum(np.sin(k * ph + r.uniform(0, 6)) / k * np.exp(-((k - 1) / (7 * br * (.4 + .6 * e))) ** 2) for k in range(1, 16) if k * m2f(m) < 7000) * e, .002, .03)

def clarinet(m, r, d, m1=None):
    t = tt(d); ph = phase(m2f(m + ((m1 if m1 is not None else m) - m) * np.clip((t / d - .5) * 2, 0, 1))); return fades(sum(a * np.sin(k * ph) for k, a in ((1, 1), (2, .06), (3, .5), (5, .24), (7, .12), (9, .06))) * np.minimum(t / .014, 1) * np.interp(t / d, [0, .7, 1], [1, .85, 0]), .003, .015)

def bassoon(m, r, d, m1=None):
    t = tt(d); f0 = m2f(m); ph = phase(m2f(m + ((m1 if m1 is not None else m) - m) * (t / d) ** 1.5 - .6 * np.exp(-t / .012))); F_ = lambda q: .25 + 1.3 * np.exp(-((q - 460) / 170) ** 2) + .6 * np.exp(-((q - 1200) / 260) ** 2)
    return fades(sum(np.sin(k * ph + .9 * k) * F_(k * f0) / k ** .5 for k in range(1, 22) if k * f0 < 3200) * np.minimum(t / .010, 1) * np.interp(t / d, [0, .2, .7, 1], [1, .8, .7, 0]), .002, .015)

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

# ---- the island band of this film
def marimba(m, r, d=.6):
    """a rosewood bar struck with a soft yarn mallet: 1 : 3.93 : 9.2"""
    f = m2f(m); k = (262 / f) ** .5; return fades(modal(d, [(f, 1, .20 * k), (f * 3.93, .22, .05 * k), (f * 9.2, .05, .012)], r) + .16 * nrm(lp(r.standard_normal(ns(d)), 900)) * np.exp(-tt(d) / .005), .0008, .05)

def steelpan(m, r, d=.6):
    """a tuned dent in a steel drum: the octave and the twelfth bloom a moment after the stroke"""
    t = tt(d); f = m2f(m); ph = phase(f * (1 + .006 * np.exp(-t / .03))); y = sum(a * np.exp(-t / q) * (1 - np.exp(-t / b)) * np.sin(k * ph + r.uniform(0, 6)) for k, a, q, b in ((1, 1, .20, .001), (2, .55, .15, .010), (3.01, .28, .09, .014), (4.1, .16, .05, .004), (5.9, .06, .02, .001)) if k * f < 9000)
    return fades(y + .12 * nrm(bp(r.standard_normal(len(t)), 700, 2600, 1)) * np.exp(-t / .004), .0006, .05)

def uke(m, r, d=.35, br=.42): return nrm(pluck(m2f(m), .8, r, d, br, .28))      # a small nylon string
def conga(r, k="o"):
    """hand drums: o = open tone, l = low tone, s = the fingertips"""
    f, q, g = dict(o=(212, .085, .06), l=(118, .10, .10), s=(330, .018, .02))[k]; d = .3 if k != "s" else .08; y = modal(d, [(f, 1, q), (f * 1.58, .35, q * .5), (f * 2.24, .18, q * .3)], None, g, .02)
    return fades(y + (.30 if k != "s" else .8) * nrm(lp(r.standard_normal(ns(d)), 1500 if k != "s" else 3200)) * np.exp(-tt(d) / (.004 if k != "s" else .009)), .0008, .03)
def shaker(r, d=.07): t = tt(d); return fades(bp(r.standard_normal(len(t)), 3800, 8800, 1) * np.sin(np.pi * np.clip(t / d, 0, 1) ** .7) ** 2, .002, .01)

def eleven(m, r, d=.8, top=1.0):
    """THE MOTIF BELL: always the same small bright clock bell on the same note, whatever it is dressed up in"""
    f = m2f(m); t = tt(d); y = modal(d, [(f, 1, min(.40, d * .55)), (f * 2, .42, min(.26, d * .4)), (f * 3, .20 * top, min(.12, d * .3)), (f * 5.02, .10 * top, .05)], None); return fades(y + .16 * top * nrm(bp(r.standard_normal(len(t)), 1800, 5200, 1)) * np.exp(-t / .0022), .0008, .04)
