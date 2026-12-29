# Synthesized instruments for "That CLOUD weighs as much as 300 cars" (own additive / modal synthesis; kit grown over the last films, new here: the village band at the end).
# All mono, m = midi note, d in seconds. No voices, no formants.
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

def pizz(m, r, d=.45): return nrm(pluck(m2f(m), .8, r, d, .22, .23))
def dbass(m, r, d=.4): t = tt(d); ph = phase(m2f(m) * (1 + .03 * np.exp(-t / .015))); return fades(nrm(pluck(m2f(m), .8, r, d, .2, .3)) + .7 * (np.sin(ph) + .35 * np.sin(2 * ph)) * np.exp(-t / .22) * (1 - np.exp(-t / .004)), .001, .05)
def triangle(r, d=.9): return fades(modal(d, [(2620, .5, .5), (4310, 1, .55), (5870, .7, .35), (7420, .4, .2)], r), .0006, .1)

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
def cymbal(r, d=2.0):
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for f in np.exp(r.uniform(np.log(380), np.log(11500), 130)): y += r.uniform(.3, 1) * np.exp(-t / (1.6 * (900 / f) ** .45)) * np.sin(TAU * f * t + r.uniform(0, TAU)) / 11
    return fades((y + hp(r.standard_normal(n), 5200) * np.exp(-t / .6) * .5) * (1 - np.exp(-t / .002)), .0005, .2)

# ---- more players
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
def lowbrass(m, r, d, br=1.0): x = brass(m, r, d, .75 * br); return add_(x, .5 * horn(m, r, d, .7))
def add_(a, b): n = max(len(a), len(b)); y = np.zeros(n); y[:len(a)] += a; y[:len(b)] += b; return y

# ---- wood and skin
def marimba(m, r, d=.6):
    """a rosewood bar struck with a soft yarn mallet: 1 : 3.93 : 9.2"""
    f = m2f(m); k = (262 / f) ** .5; return fades(modal(d, [(f, 1, .20 * k), (f * 3.93, .22, .05 * k), (f * 9.2, .05, .012)], r) + .16 * nrm(lp(r.standard_normal(ns(d)), 900)) * np.exp(-tt(d) / .005), .0008, .05)


# ---- more players
def march_snare(r, d=.13): return fades(.8 * nrm(modal(d, [(205, 1, .03), (340, .7, .02), (510, .3, .01)], r)) + nrm(bp(r.standard_normal(ns(d)), 1500, 6500, 1) * np.exp(-tt(d) / .034)), .0006, .02)
# ---- wood, skin, bamboo
def panflute(m, r, d, m0=None, vib=.14):
    """a row of bamboo tubes: nearly a sine, a wooden chiff, a little air that has the pitch of the tube; it slides up into the note"""
    t = tt(d); f = m2f(m); g = m - (.7 if m0 is None else m - m0) * np.exp(-t / .022) + vib * np.sin(TAU * 5.2 * t + r.uniform(0, 6)) * np.clip((t - .14) / .15, 0, 1); ph = phase(m2f(g)); n = r.standard_normal(len(t))
    chiff = nrm(bp(n, f * 1.6, min(f * 4.2, 9000), 1)) * np.exp(-t / .016); air = nrm(bp(n, f * .94, f * 1.06, 1))
    return fades((np.sin(ph) + .13 * np.sin(2 * ph + .5) + .15 * np.sin(3 * ph) + .02 * np.sin(5 * ph) + .07 * air) * np.minimum(t / .016, 1) * np.interp(t / d, [0, .12, .8, 1], [1, .9, .8, 0]) + .30 * chiff, .002, .015)
def taiko(r, m=40, d=.9, hard=1.0):
    """a big low drum: a skin that is hit hard and sinks a little; enough middle for a small loudspeaker"""
    f = m2f(m); y = modal(d, [(f, 1, .26), (f * 1.59, .6, .15), (f * 2.14, .5, .11), (f * 2.65, .3, .08), (f * 3.5, .2, .05), (f * 4.6, .12, .035)], None, .14, .035); t = tt(d); return fades(y + .5 * hard * nrm(lp(r.standard_normal(len(t)), 900)) * np.exp(-t / .010) + .16 * hard * nrm(bp(r.standard_normal(len(t)), 1100, 3400, 1)) * np.exp(-t / .004), .0008, .08)
def woodblock(m, r, d=.12): f = m2f(m); return fades(modal(d, [(f, 1, .020), (f * 1.52, .5, .012), (f * 2.61, .3, .006)], r) + .3 * nrm(bp(r.standard_normal(ns(d)), 1200, 5000, 1)) * np.exp(-tt(d) / .0015), .0004, .02)
def musicbox(m, r, d=.7): f = m2f(m); return fades(modal(d, [(f, 1, .26), (f * 2.0, .30, .12), (f * 5.9, .12, .03)], r) + .12 * nrm(bp(r.standard_normal(ns(d)), 1500, 5000, 1)) * np.exp(-tt(d) / .002), .0005, .06)
# ---- the salon band
def vibes(m, r, d=1.2, soft=0.0, rate=5.6):
    """a vibraphone bar, soft mallet: 1 : 4 : 10, long, with the slow motor of its fans; soft (0 .. 1) = how dull the mallet is"""
    f = m2f(m); k = (350 / f) ** .4; t = tt(d); b = 1 - soft; return fades(modal(d, [(f, 1, .55 * k), (f * 4.0, .26 * b, .16 * k), (f * 9.9, .08 * b, .03)], r) * (1 - .30 * (.5 - .5 * np.cos(TAU * rate * t))) + .10 * b * nrm(lp(r.standard_normal(len(t)), 1500)) * np.exp(-t / .004), .0008, min(.12, d * .3))
def ubass(m, r, d=.5):
    """a plucked upright bass: a fat string that starts a shade sharp, a finger on wood; enough overtones for a small loudspeaker"""
    t = tt(d); f = m2f(m); ph = phase(f * (1 + .022 * np.exp(-t / .02))); k_ = ((1, 1, .34), (2, .62, .24), (3, .40, .17), (4, .24, .12), (5, .14, .08), (6, .08, .05), (8, .04, .03))
    return fades(sum(a * np.exp(-t / q) * np.sin(k * ph + r.uniform(0, 6)) for k, a, q in k_) * (1 - np.exp(-t / .004)) + .16 * nrm(bp(r.standard_normal(len(t)), 300, 1600, 1)) * np.exp(-t / .006), .001, min(.08, d * .3))
def swish(r, d=.22, acc=.35):
    """a wire brush that is drawn over a snare skin: a round stroke"""
    t = tt(d); u = t / d; return fades(bp(r.standard_normal(len(t)), 1700, 7200, 1) * np.interp(u, [0, acc, 1], [.15, 1, 0]) ** 1.4 * (.8 + .2 * np.sin(TAU * 46 * t)), .006, .03)
def brush(r, d=.12): t = tt(d); return fades(bp(r.standard_normal(len(t)), 1300, 7000, 1) * np.exp(-t / .024) + .35 * nrm(modal(d, [(196, 1, .035), (330, .5, .02)], r)), .0012, .03)
def mutebrass(m, r, d, br=1.0, m0=None):
    """a trumpet with a tin mute in its bell: thin, dry, close; the mute is one fixed ring of tin (it never opens or closes: nothing that speaks)"""
    t = tt(d); f = m2f(m); ph = phase(m2f(m + ((-.6 if m0 is None else m0 - m) * np.exp(-t / .022)) + .10 * np.sin(TAU * 5.4 * t) * np.clip((t - .14) / .12, 0, 1))); e = np.minimum(t / .010, 1) * np.interp(t / d, [0, .12, .75, 1], [1, .78, .66, 0])
    tin = lambda q: .25 + 1.0 * np.exp(-((np.log2(q / 1750)) / .55) ** 2) + .35 * np.exp(-((np.log2(q / 4200)) / .35) ** 2)
    return fades(sum(np.sin(k * ph + r.uniform(0, 6)) / k ** .55 * tin(k * f) * np.exp(-((k - 1) / (9 * br * (.5 + .5 * e))) ** 2) for k in range(1, 18) if k * f < 6500) * e, .002, min(.03, d * .3))
# ---- the little circus band
def oom(m, r, d=.25):
    """the bottom of the band: a big round brass-like tone. On purpose NOT a real tuba: one steady pitch, a soft start, no buzz, no breath, no slide; only whole overtones that fall off fast"""
    t = tt(d); f = m2f(m); e = np.minimum(t / .016, 1) ** 1.5 * np.interp(t / d, [0, .12, .6, 1], [1, .80, .55, 0]); y = sum(a * np.sin(TAU * k * f * t + .6 * k) * np.exp(-t * q) for k, a, q in ((1, 1, 0), (2, .80, .5), (3, .55, 1.5), (4, .30, 3), (5, .15, 5), (6, .07, 7)))
    return fades(y * e, .002, min(.05, d * .35))
def toypiano(m, r, d=.7):
    """a toy piano: small steel rods and a plastic hammer; a little out of tune with itself"""
    f = m2f(m); k = (500 / f) ** .35; return fades(modal(d, [(f, 1, .22 * k), (f * 1.004, .35, .20 * k), (f * 2.92, .34, .09 * k), (f * 5.55, .16, .035), (f * 8.3, .06, .015)], r) + .22 * nrm(bp(r.standard_normal(ns(d)), 900, 4200, 1)) * np.exp(-tt(d) / .0022), .0005, min(.06, d * .3))
def woodbox(m, r, d=.45):
    """a big gift box = one tuned wooden block: a hollow box with a note (1 : 2.0 : 2.83 : 5.1) and a soft body under it"""
    f = m2f(m); k = (400 / f) ** .4; t = tt(d); return fades(modal(d, [(f, 1, .085 * k), (f * 2.0, .30, .040 * k), (f * 2.83, .26, .022), (f * 5.1, .10, .008)], r) + .22 * nrm(lp(r.standard_normal(len(t)), 1600)) * np.exp(-t / .004), .0006, .05)
# ---- the lullaby machine
def mbox(m, r, d=.9, drop=0.0, tau=.12):
    """the comb of a music box: a steel tooth, a tiny pin that lets go; drop (semitones) = how far the note sinks while it rings (the spring runs down)"""
    t = tt(d); f = m2f(m); k = (700 / f) ** .3; b = 2 ** (-drop * (1 - np.exp(-t / tau)) / 12) if drop else np.ones_like(t); ph = phase(f * b); p = r.uniform(0, TAU, 4)
    y = sum(a * np.exp(-t / (q * k)) * np.sin(x * ph + p[i]) for i, (x, a, q) in enumerate(((1, 1, .34), (2.0, .28, .16), (3.01, .10, .09), (5.92, .13, .035))) if x * f < 16000)
    return fades(y * (1 - np.exp(-t / .0009)) + .10 * nrm(bp(r.standard_normal(len(t)), 1800, 5200, 1)) * np.exp(-t / .0018), .0005, min(.08, d * .3))
def felt(m, r, d=1.0):
    """a piano string struck through a thick pillow of felt: no attack noise, few overtones"""
    t = tt(d); f = m2f(m); return fades(sum(a * np.exp(-t * (1.6 + .9 * k)) * np.sin(TAU * k * f * np.sqrt(1 + 4e-4 * k * k) * t + r.uniform(0, 6)) for k, a in ((1, 1), (2, .5), (3, .22), (4, .10), (5, .04))) * (1 - np.exp(-t / .012)), .004, min(.2, d * .3))
def warmbass(m, r, d):
    """the bottom of the night: a round, steady tone with just enough overtones for a small loudspeaker; no buzz, no slide"""
    t = tt(d); f = m2f(m); return fades(sum(a * np.sin(TAU * k * f * t + .5 * k) for k, a in ((1, 1), (2, .55), (3, .26), (4, .10), (5, .04))) * np.interp(t / d, [0, .10, .6, 1], [0, 1, .75, 0]) ** 1.2, .006, .04)
# ---- the western band
def twang(m, r, d=.7, bright=1.0, trem=.35, m0=None):
    """a twangy steel string, plucked close to its bridge: starts a shade sharp, a slow tremolo from the amplifier, a small tin spring in its tail"""
    t = tt(d); f = m2f(m); b = 1 + .020 * np.exp(-t / .025); b = b if m0 is None else b * 2 ** ((m0 - m) * np.exp(-t / .035) / 12); ph = phase(f * b); K = max(2, int(min(26, 7500 / f))); y = np.zeros_like(t); q0 = .75 * (150 / f) ** .3
    for k in range(1, K + 1): y += abs(np.sin(np.pi * k * .09)) / k ** (1.25 - .55 * bright) * np.exp(-t / (q0 / (1 + .16 * (k - 1)))) * np.sin(k * ph * np.sqrt(1 + 3e-5 * k * k) + r.uniform(0, TAU))
    y = nrm(y) * (1 - trem * (.5 - .5 * np.cos(TAU * 7.2 * t))) + .10 * nrm(bp(r.standard_normal(len(t)), 1400, 5200, 1)) * np.exp(-t / .003); s = ns(.043); z = y.copy(); z[s:] += .22 * bp(y, 500, 3200, 1)[:-s] if len(y) > s else 0; return fades(z * (1 - np.exp(-t / .0008)), .0004, min(.08, d * .3))
def wideb(m, r, d, br=.6, a=.05):
    """a wide low pad like many soft horns: only whole overtones that fall off fast, a slow start, steady pitch: no buzz, no slide"""
    t = tt(d); f = m2f(m); y = sum(q * np.sin(TAU * k * f * (1 + dt) * t + r.uniform(0, 6)) for k, q in ((1, 1), (2, .8 * br + .2), (3, .75 * br), (4, .5 * br), (5, .32 * br), (6, .18 * br), (7, .10 * br)) for dt in (-.0011, .0013)); return fades(y * np.interp(t, [0, min(a, d * .4), d * .7, d], [0, 1, .85, 0]), .004, min(.06, d * .3))
def hoof(m, r, d=.10): f = m2f(m); return fades(modal(d, [(f, 1, .014), (f * 1.83, .55, .009), (f * 2.9, .25, .005)], r) + .22 * nrm(lp(r.standard_normal(ns(d)), 2600)) * np.exp(-tt(d) / .002), .0004, .02)      # two halves of a wooden toy box: the gallop
def gbell(m, r, d=1.2): f = m2f(m); t = tt(d); return fades(np.exp(-t / .45) * np.sin(TAU * f * t) + .5 * np.exp(-t / .42) * np.sin(TAU * 1.003 * f * t) + modal(d, [(f * 2.32, .30, .20), (f * 4.25, .14, .09), (f * 6.6, .05, .04)], r), .0008, min(.2, d * .3))      # a glass bell
def sagpluck(m, r, d, fall=12.0, wob=1.2):
    """a string that goes limp while it still rings: the pitch hangs, then folds down in a soft curve"""
    t = tt(d); u = t / d; ph = phase(m2f(m - fall * u ** 1.6 + wob * np.sin(TAU * 6 * t) * u)); return fades(sum(q * np.exp(-t / (d * w)) * np.sin(k * ph + .8 * k) for k, q, w in ((1, 1, .9), (2, .5, .55), (3, .32, .4), (4, .16, .3), (5, .08, .2))) * (1 - np.exp(-t / .003)), .001, min(.06, d * .3))
# ---- the synth-pop band
def lead(m, r, d, br=1.0, m0=None):
    """a bright, friendly synth lead: a hollow pulse whose filter shuts quickly after the attack, two oscillators a hair apart"""
    t = tt(d); f = m2f(m); gl = 0 if m0 is None else (m0 - m) * np.exp(-t / .012); e = np.exp(-t / .11); y = np.zeros_like(t); K = int(min(22, 8500 / f))
    for dt in (-.0016, .0019):
        ph = phase(f * (1 + dt) * 2 ** (gl / 12) * np.ones_like(t))
        for k in range(1, K + 1): y += abs(np.sin(np.pi * k * .36)) / k * np.exp(-(k * f / ((1500 + 3600 * e) * br)) ** 1.6) * np.sin(k * ph + r.uniform(0, 6))
    return fades(y * np.minimum(t / .003, 1) * np.interp(t / d, [0, .12, .7, 1], [1, .75, .55, 0]), .0008, min(.03, d * .3))
def stab(m, r, d, br=1.0):
    """one voice of a wide synth chord that is struck: three soft saws, the filter falls shut"""
    t = tt(d); f = m2f(m); e = np.exp(-t / .09); y = np.zeros_like(t)
    for dt in (-.0042, .0004, .0047):
        for k in range(1, int(min(20, 7500 / f)) + 1): y += np.exp(-(k * f / ((700 + 3300 * e) * br)) ** 1.5) / k * np.sin(TAU * k * f * (1 + dt) * t + r.uniform(0, 6))
    return fades(y * np.minimum(t / .003, 1) * np.interp(t / d, [0, .1, .75, 1], [1, .7, .5, 0]), .0008, min(.04, d * .3))
def sbass(m, r, d=.16):
    """a round, rubbery synth bass: whole overtones, the filter closes fast; steady pitch, no buzz"""
    t = tt(d); f = m2f(m); e = np.exp(-t / .05); y = sum(q * np.exp(-(k * f / (260 + 900 * e)) ** 2) * np.sin(TAU * k * f * t + .7 * k) for k, q in ((1, 1), (2, .75), (3, .6), (4, .42), (5, .32), (6, .24), (8, .14), (10, .08)))
    return fades(y * np.minimum(t / .003, 1) * np.interp(t / d, [0, .2, .8, 1], [1, .8, .6, 0]), .001, min(.03, d * .3))
def kick(r, d=.26): t = tt(d); return fades(np.sin(phase(50 + 105 * np.exp(-t / .024))) * np.exp(-t / .085) + .14 * nrm(lp(r.standard_normal(len(t)), 1800)) * np.exp(-t / .004), .0008, .05)
def esnare(r, d=.15): t = tt(d); return fades(.8 * nrm(modal(d, [(196, 1, .04), (331, .6, .025)], r)) + .8 * nrm(bp(r.standard_normal(len(t)), 1100, 5600, 1)) * np.exp(-t / .040), .0008, .03)
def ehat(r, d=.05): t = tt(d); return fades(bp(r.standard_normal(len(t)), 4200, 8800, 1) * np.exp(-t / .011), .0008, .012)
def plate(m, r, d=.16):
    """one glowing plate of the track goes by under the raft: a short glass key"""
    f = m2f(m); return fades(modal(d, [(f, 1, .050), (f * 2.76, .28, .016), (f * 5.4, .08, .006)], r), .0006, .03)
def warmpad(m, r, d, br=.6, a=.1):
    """a warm wide chord voice: slow, steady, whole overtones only"""
    t = tt(d); f = m2f(m); y = sum(q * np.exp(-k * f / (2600 * br + 300)) * np.sin(TAU * k * f * (1 + dt) * t + r.uniform(0, 6)) for k, q in ((1, 1), (2, .5), (3, .34), (4, .2), (5, .13), (6, .08)) for dt in (-.0019, .0002, .0022)); return fades(y * np.interp(t, [0, min(a, d * .45), d * .75, d], [0, 1, .85, 0]), .004, min(.08, d * .3))

# ---- the bossa band
def nylon(m, r, d=.5, soft=.35):
    """a soft plucked nylon string: a fingertip, a round body, few highs"""
    t = tt(d); f = m2f(m); q0 = .62 * (180 / f) ** .3; y = sum(abs(np.sin(np.pi * k * .29)) / k ** 1.45 * np.exp(-t * (1 + .55 * (k - 1)) / q0) * np.sin(TAU * k * f * np.sqrt(1 + 1.2e-5 * k * k) * t + r.uniform(0, 6)) for k in range(1, int(min(16, 5200 / f)) + 1))
    return fades(nrm(y) * (1 - np.exp(-t / .002)) + .10 * nrm(modal(d, [(104, 1, .04), (212, .6, .03)], r)) + .08 * nrm(lp(r.standard_normal(len(t)), 1400)) * np.exp(-t / .004), .0008, min(.06, d * .35))
def shaker(r, d=.07): t = tt(d); return fades(bp(r.standard_normal(len(t)), 3600, 8600, 1) * np.interp(t, [0, .014, d], [0, 1, 0]) ** 1.6, .002, .015)
def rim(r, d=.08): return fades(modal(d, [(1130, 1, .008), (1720, .6, .006), (520, .5, .011)], r) + .12 * nrm(bp(r.standard_normal(ns(d)), 1500, 5000, 1)) * np.exp(-tt(d) / .002), .0004, .02)
def toybrass(m, r, d, br=1.0):
    """a noble trumpet for a very small king: soft synth brass, three players a hair apart, a round attack"""
    t = tt(d); f = m2f(m); e = np.minimum(t / .016, 1) * np.interp(t / d, [0, .12, .75, 1], [1, .84, .74, 0]); y = np.zeros_like(t)
    for dt in (-.0021, .0003, .0024):
        ph = phase(f * (1 + dt) * 2 ** (-.35 * np.exp(-t / .018) / 12)); y += sum(np.sin(k * ph + r.uniform(0, 6)) / k ** .85 * np.exp(-((k - 1) / (6.5 * br * (.45 + .55 * e))) ** 2) for k in range(1, 15) if k * f < 6500)
    return fades(y * e, .002, min(.04, d * .3))

# ---- the rooftops
def bowed(m, r, d, a=.09):
    """ONE LOW BOWED NOTE: a big string bass, steady pitch, a slow bow that swells and dies; warm, no scrape"""
    n = ns(d); x = section(m, r, d, a, .05, .55, 3)[:n]; y = 1.0 * nrm(lp(x, 1500)) + .55 * nrm(warmbass(m, r, d))[:n]; return fades(y * np.interp(np.arange(n) / n, [0, .35, .75, 1], [.45, 1, .8, 0]), .01, .08)

# ---- the campsite
def mute(m, r, d=.18):
    """a muted plucked string: the side of the hand lies on it: short, round, warm"""
    t = tt(d); return fades(nrm(lp(pluck(m2f(m), .8, r, d, .30, .25), 3200)) * np.exp(-t / (.055 * (220 / m2f(m)) ** .3)) + .12 * nrm(lp(r.standard_normal(len(t)), 900)) * np.exp(-t / .006), .0008, min(.04, d * .3))
def hand(r, m=52, d=.16):
    """a flat hand on a small skin drum: a dry round pop"""
    f = m2f(m); return fades(modal(d, [(f, 1, .045), (f * 1.59, .5, .026), (f * 2.3, .28, .015)], None, .08, .015) + .28 * nrm(bp(r.standard_normal(ns(d)), 500, 2600, 1)) * np.exp(-tt(d) / .006), .0008, .03)
def mellow(m, r, d):
    """THE QUESTION: one warm low instrument, a wooden bar that is struck and goes on like a soft reed: steady pitch, whole overtones, nothing that speaks"""
    t = tt(d); f = m2f(m); y = sum(a * np.sin(TAU * k * f * t + .7 * k) * np.exp(-t * q) for k, a, q in ((1, 1, .6), (2, .55, 1.0), (3, .42, 1.8), (4, .20, 3), (5, .13, 5), (6, .06, 7))); return fades(y * np.minimum(t / .010, 1) * np.interp(t / d, [0, .15, .8, 1], [1, .85, .7, 0]) + .45 * nrm(marimba(m, r, max(d, .1)))[:len(t)], .001, min(.04, d * .3))

# ---- the travelling band
def accordion(m, r, d, br=1.0, a=.012):
    """a warm squeeze box from a synth: three reeds a hair apart (they beat slowly), whole overtones that fall off, steady pitch, soft start; nothing that speaks"""
    t = tt(d); f = m2f(m); y = np.zeros_like(t)
    for dt, q in ((-.0031, .8), (0, 1), (.0036, .8)):
        for k in range(1, int(min(16, 6500 / f)) + 1): y += q * (1 if k % 2 else .62) / k ** .85 * np.exp(-k * f / (2600 * br)) * np.sin(TAU * k * f * (1 + dt) * t + r.uniform(0, 6))
    return fades(y * np.minimum(t / a, 1) * np.interp(t / d, [0, .15, .75, 1], [1, .85, .7, 0]), .002, min(.04, d * .3))
def rail(r, hi=0, d=.09):
    """one soft click of a rail joint: a small felted hammer on wood and a bit of tin"""
    k = 2 ** (hi / 12); return fades(modal(d, [(430 * k, 1, .016), (905 * k, .55, .010), (1640 * k, .25, .005)], r) + .30 * nrm(lp(r.standard_normal(ns(d)), 2600)) * np.exp(-tt(d) / .004), .0006, .02)
def uke(m, r, d=.35): return nylon(m, r, d, .2)      # a small guitar for the beach

# ---- the cocky stroll
def organ(m, r, d, br=.6, a=.010):
    """a warm electric organ from a synth: a few steady whole overtones (like drawbars), a slow soft chorus, a round key click; no buzz, nothing that speaks"""
    t = tt(d); f = m2f(m); y = 0
    for k, q in ((1, 1.0), (2, .62), (3, .38 * br), (4, .30 * br), (6, .12 * br), (8, .07 * br)):
        if k * f < 7000: y = y + q * (np.sin(TAU * k * f * t + .6 * k) + .5 * np.sin(TAU * k * f * 1.0022 * t + 1.7 * k) * (1 + .15 * np.sin(TAU * 5.6 * t)))
    return fades(y * env(t, d, a, min(.05, d * .35), .82), .002, .02)
def carpet(r, d=.16):
    """one step on a very thick carpet: a soft low pat and a short brushed stroke of wool"""
    t = tt(d); return fades(.9 * nrm(np.sin(phase(62 + 70 * np.exp(-t / .018))) * np.exp(-t / .040)) + .55 * nrm(bp(r.standard_normal(len(t)), 700, 4200, 1) * np.interp(t, [0, .012, .035, d], [0, 1, .45, 0]) ** 1.5), .0015, .03)
def majestic(m, r, d, br=1.0):
    """the thundercloud's brass: a wide synth brass section: three octaves of round, steady, whole overtones"""
    y = nrm(toybrass(m, r, d, br)); y = add_(y, .7 * nrm(horn(m - 12, r, d, .7))); return add_(y, .35 * nrm(organ(m, r, d, .8, .02)))

# ---- the village band in the snow
def tuba(m, r, d=.2, br=1.0):
    """OOM: the bottom of a small brass band, from a synth: whole overtones, a round start, steady pitch, short; no buzz"""
    t = tt(d); f = m2f(m); e = np.minimum(t / .010, 1) * np.interp(t / d, [0, .15, .65, 1], [1, .75, .45, 0]); y = sum(a * np.sin(TAU * k * f * t + .5 * k) * np.exp(-t * q) for k, a, q in ((1, 1, 0), (2, .85, 1), (3, .62, 3), (4, .38, 6), (5, .20, 9), (6, .10, 12)))
    return fades(y * e, .002, min(.05, d * .35))
def pah(m, r, d=.09): return nrm(toybrass(m, r, d, .8)) + .25 * nrm(pizz(m, r, d))[:ns(d)]      # PAH: one voice of the off-beat chord: brass with a plucked edge
def toot(m, r, d=.3, grace=True):
    """HEY! = the town crier's little horn: a tiny note a fourth below, then the round brassy toot; steady notes, nothing that speaks"""
    a = add_(nrm(toybrass(m, r, d, 1.15)), .55 * nrm(mutebrass(m, r, d, .8, m))); a = nrm(add_(a, .35 * nrm(horn(m - 12, r, d, .8))))
    if not grace: return a
    g = .75 * nrm(toybrass(m - 5, r, .05, 1.1)); return add_(g, np.concatenate([np.zeros(ns(.048)), a]))
def honk(m, r, d=.32):
    """HONK! = a two-tone rubber horn: a hollow reed, high then low (a third apart), two steady notes; a toy, never an alarm"""
    k = min(.10, d * .4); one = lambda q, l: nrm(add_(nrm(clarinet(q, r, l)), add_(.6 * nrm(accordion(q, r, l, .9)), .45 * nrm(clarinet(q + 7, r, l)))))
    return add_(one(m, k), np.concatenate([np.zeros(ns(k * .92)), one(m - 4, max(d - k * .92, .06))]))
def bong(m, r, d=.9):
    """BONG! = a big warm bell: hum, prime, third, fifth, octave, struck with felt"""
    f = m2f(m); return fades(modal(d, [(f * .5, .30, .60), (f, 1, .50), (f * 1.2, .38, .32), (f * 1.5, .30, .24), (f * 2.0, .60, .32), (f * 2.76, .30, .20), (f * 4.07, .10, .06)], r) + .18 * nrm(lp(r.standard_normal(ns(d)), 1800)) * np.exp(-tt(d) / .004), .0010, min(.12, d * .3))
def cglass(m, r, d=.9):
    """a crystal wall that is touched: a small round glass note with a slow soft shimmer"""
    t = tt(d); f = m2f(m); return fades((np.exp(-t / (d * .42)) * (np.sin(TAU * f * t) + .5 * np.sin(TAU * 1.0035 * f * t + 1)) + .14 * np.exp(-t / .10) * np.sin(TAU * 2.76 * f * t)) * (1 - np.exp(-t / .003)), .001, min(.2, d * .3))

# ---- the harbour and the three hundred toy cars
def carhorn(m, r, d=.3, kind=0):
    """ONE TOY CAR: a two-tone horn, a short low tone and then the note: ba-DUP. Steady whole tones, soft edges: a toy, never an alarm; kind 0 rubber reed, 1 tin toot, 2 wide and round, 3 tiny"""
    def one(q, l):
        if kind == 0: return nrm(add_(nrm(clarinet(q, r, l)), .65 * nrm(accordion(q, r, l, .9))))
        if kind == 1: return nrm(add_(nrm(toybrass(q, r, l, 1.1)), .5 * nrm(mutebrass(q, r, l, .8, q))))
        if kind == 2: return nrm(add_(nrm(horn(q, r, l, .9)), .6 * nrm(organ(q, r, l, .8))))
        return nrm(add_(nrm(clarinet(q, r, l)), .30 * nrm(toybrass(q, r, l, .7))))
    g = min(.050, d * .32); return nrm(add_(.70 * one(m - 5, g * 1.05), np.concatenate([np.zeros(ns(g * .96)), one(m, max(d - g, .05))])))
def warden(r, ms, step=.115):
    """THE WARDEN: two dry low notes without any interest in anybody: a hollow reed and a plucked string"""
    y = np.zeros(ns(step * len(ms) + .22))
    for k, m in enumerate(ms): x = add_(nrm(clarinet(m, r, (.085, .17)[min(k, 1)])), .6 * nrm(pizz(m, r, .2))); i = ns(k * step); y[i:i + len(x)] += (1, .92)[min(k, 1)] * nrm(x)
    return nrm(y)
def gmal(m, r, d=.35):
    """a tiny drop of glass on a mallet: marimba start, crystal tail"""
    return nrm(add_(nrm(cglass(m, r, d)), .55 * nrm(marimba(m, r, min(d, .25)))))
