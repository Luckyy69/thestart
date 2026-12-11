# Sound for "Spare Part" (SpareShort), Bean Stories: 32.8 s (984 frames @ 30 fps), 48 kHz stereo, N = 1574400.
# Adapted from saccade-short/audio/build.py (the Mirror Eyes mix); all own synthesis (numpy/scipy, no samples, no downloads, no voice
# cloning, no real voices). No sfx_gen voice functions (vox / yawn / hm / hup / eek ...) are used: the ape's "hoo" is an ocarina-like synth
# hoot, the cord's yawn a saw tone through a sweeping band-pass, the "eep" a rubber squeak, the "hm?" a bassoon. Melodies are original (G major).
# Cues keyed off /home/user/lookmatch/SPARE_BRIEF.md (AUDIO) + src/videos/spare/story.ts (BEAT, ROW_POPS, swingAt, CUTS) + ../voice/words.json.
# THE CONCEPT: "A CARTOON PIT-STOP / SPARE-PARTS SHOP".
#   (1) THE TENDON BOING: a plucked, pitch-bent guitar-string twang on a cartoon spring (222, 2nd bounce 231); the row's pop wave = the same
#       boing at 6 rising pitches (a G-major arpeggio); the friend's dud = a muted, falling string "pfft-thunk".
#   (2) An own bouncy theme in G major (eighth = 6 frames, bar = 48, 8 bars = 384): plucked bass, uke strum, brush backbeat, a synth whistle
#       lead. Variants: concentrating pizzicato (the test), marimba + hand drum (the jungle), the pit-crew groove (clav, hats), the guilty
#       off-key whistle (the meme), the warm reprise (FOLLOW, origin 984 - 384 so the pickup bar lands on 984 == frame 0: THE LOOP).
# Hard cuts = per-section buffers with 4 ms ramps. THE PAUSE (542-584) = jungle chewing + air, then the dark garage hum + tiptoes.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, limiter)
from instruments import (m2f, glock, pluck, pad, celesta, bassoon, brass, sub_bass, timpani, brush, vibes, cello, whistle,
                         snare, cymbal, synth_lead)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 984
DUR = TOTAL / FPS; N = 1574400
assert N == ns(DUR) and SR == 48000 and abs(DUR - 32.8) < 1e-9 and TOTAL * SR // FPS == N == 1574400
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261211 + 11)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 357, 471, 556, 797, 889, 984]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry, hits, ambience, meme (ka-ching + sting)
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, sec_t=None):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t if sec_t is None else sec_t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t if sec_t is None else sec_t, name))
def M(x, t, g=1.0, p=0.0, name=None, sec_t=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False, sec_t=sec_t)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None, norm=False): put("k", x, t, g, p, ("MEME: " + name) if name else None, norm=norm)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def norm2(x): return x / (np.abs(x).max() + 1e-9)

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    """a soft filtered-noise air puff; not a voice"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)[:n]
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def fwip(r, d=0.12, up=True):
    return fades(nrm(G.whoosh(d, r, d * 0.45, 500 if up else 3000, 3000 if up else 500, 0.8, 0.03, 0.4)), 0.002, 0.01)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0, inst=None):
    inst = inst or (lambda f, r: glock(f, 0.5, r, 0.6))
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms):
        x = inst(m2f(m), r_()); x = x[:sh.shape[1] - ns(gap * i)]
        place(sh, pan(x, p0 + dp * i), gap * i, g0 * (1 - 0.08 * i))
    return fades(sh, 0.0005, 0.05)
def rubber_creak(r, d=0.35, r0=40, r1=90, scale=1.0):
    x = G.creak(d, r, r0, r1, G.RUBBER, [(0, 0), (0.3, 1), (0.8, 0.7), (1, 0)], rough=0.2, noise=0.02, scale=scale)
    return fades(nrm(x), 0.008, 0.04)
def thup(r):
    d = 0.3; t = tt(d)
    y = np.sin(phase(np.geomspace(180, 70, len(t)))) * np.exp(-t / 0.05) * (1 - np.exp(-t / 0.003))
    y += 0.4 * lp(r.standard_normal(len(t)), 400) * np.exp(-t / 0.02)
    return fades(lp(y, 900), 0.001, 0.05)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def tink(r, f=4400):
    return fades(G.clink(r, f, 0.15), 0.0003, 0.02)
def huh(r, m0=46, m1=53, d=0.45):
    """a bassoon 'hm?' question: a rising scoop (no voice)"""
    x = bassoon(m2f(m0), d, 0.8, r); y = bassoon(m2f(m1), d * 0.5, 0.8, r)
    return fades(add(x[:ns(d * 0.55)] * np.linspace(1, 0.6, ns(d * 0.55)), at(y, d * 0.45)), 0.004, 0.05)
def footsteps(r, frames, g0=1.0):
    y = np.zeros(ns(F(frames[-1] - frames[0]) + 0.4))
    for j, fr_ in enumerate(frames): G._place_mono(y, nrm(G.stroll_step(r, 0.4)) * g0 * (0.85 + 0.15 * (j % 2)), F(fr_ - frames[0]))
    return fades(y, 0.002, 0.05)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def glass_shimmer(r, ms=(83, 86, 91, 95, 98), d=0.6):
    y = np.zeros(ns(d + 1.2))
    for j, m in enumerate(ms): G._place_mono(y, glock(m2f(m), 0.5, r, 1.0) + 0.5 * fit(celesta(m2f(m - 12), 0.4, r, 1.0), ns(1.0)), d * j / len(ms))
    return fades(y, 0.002, 0.2)
def whoomph(r, d=1.1):
    """the sun flooding in: a soft low 'whoomph' + a warm rising air swell"""
    n = ns(d); t = np.arange(n) / SR
    z = shape(colored(n, r, 1.0), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, [0, d], [150, 1100])[None, :]) / 1.0) ** 2), 512, 128)[:n]
    y = nrm(z) * np.interp(t, [0, 0.12, 0.4, d], [0, 1, 0.6, 0]) + 0.5 * np.sin(phase(np.geomspace(55, 110, n))) * np.interp(t, [0, 0.1, d], [0, 1, 0])
    return fades(y, 0.004, 0.1)
def shaker(r, acc=1.0):
    t = tt(0.05); return fades(bp(r.standard_normal(len(t)), 4000, 11000, 1) * np.exp(-t / 0.012) * acc, 0.001, 0.01)
def chord(fn, ms, n):
    return sum(fit(fn(m), n) for m in ms)
def gate(x):
    k = ns(0.003); x = x.copy(); x[:, :k] *= np.linspace(0, 1, k)[None, :]; x[:, -k:] *= np.linspace(1, 0, k)[None, :]; return x

# ---- THE TENDON BOING (the signature)
def tendon_boing(r, f0=196.0, d=1.0, big=1.0):
    """a bright springy BOING with a guitar-string twang: a plucked string that snaps up sharp and wobbles back (pitch-bent), on a spring"""
    n = ns(d); t = np.arange(n) / SR
    bend = (1 + 0.45 * big * np.exp(-t / 0.03)) * (1 + 0.10 * big * np.exp(-t / 0.22) * np.sin(TAU * 10.5 * t))
    ph = phase(f0 * bend)
    y = np.zeros(n)
    for k in range(1, 14):
        if k * f0 > 9000: break
        tau = 0.7 / (1 + 0.4 * (k - 1))
        y += abs(np.sin(np.pi * k * 0.13)) / k ** 0.9 * np.exp(-t / tau) * np.sin(k * ph + 0.7 * k)
    y = nrm(y) + 0.45 * nrm(fit(G.boing(r, f0 * 0.5, d), n))
    y += 0.35 * hp(r.standard_normal(n), 2500) * np.exp(-t / 0.002)          # the pick
    y += 0.25 * nrm(fit(fwip(r, 0.1), n))
    y *= (1 - np.exp(-t / 0.0008))
    return fades(np.tanh(1.3 * nrm(y)), 0.0005, 0.12)
def dud(r):
    """THE FRIEND'S DUD: a muted string 'thunk' falling flat + a deflated 'pfft'"""
    d = 0.55; n = ns(d); t = np.arange(n) / SR
    ph = phase(np.geomspace(150, 70, n))
    s = sum(np.exp(-t / (0.06 / k)) * np.sin(k * ph) / k for k in range(1, 6))
    y = nrm(s) + 0.8 * nrm(fit(thump(r, 160, 60, 1.0, 0.3, 0.06), n))
    y += 0.55 * nrm(fit(breath(r, 0.4, 2200, 350, False, 0.01), n)) * np.interp(t, [0, 0.04, 0.4, d], [0, 1, 0.3, 0])
    return fades(np.tanh(1.2 * nrm(y)), 0.0005, 0.06)
def sproing(r):
    """the label stand SPRINGS up: a tight metal spring 'sproing' + a dirt 'pff'"""
    y = np.zeros(ns(1.0))
    G._place_mono(y, nrm(G.boing(r, 330, 0.7)), 0.0)
    G._place_mono(y, 0.35 * nrm(modal(0.5, [(2300, 1, 0.08), (3720, 0.6, 0.05), (5100, 0.3, 0.03)], r) * (0.6 + 0.4 * np.sin(TAU * 32 * tt(0.5)))), 0.0)
    G._place_mono(y, 0.4 * nrm(fwip(r, 0.12)), 0.0)
    pf = nrm(lp(r.standard_normal(ns(0.25)), 1400) * np.exp(-tt(0.25) / 0.05)) + 0.6 * nrm(fit(thump(r, 120, 60, 1.0, 0.2, 0.04), ns(0.25)))
    G._place_mono(y, 0.5 * nrm(pf), 0.0)
    return fades(y, 0.0005, 0.1)
def bwoo_bwee(r):
    """the shrug: a comic two-note muted-horn 'bwoo-bwee'"""
    a = G.mute_tpt(m2f(55), 0.2, 0.8, r, fall=-1.5); b = G.mute_tpt(m2f(62), 0.28, 0.8, r)
    return fades(add(a, at(b, 0.2)), 0.003, 0.05)
def lid_pop(r):
    """the jar lid POP: a cork pop + a spinning-lid whirr (a metal lid wobbling faster and faster, Euler-disc style)"""
    d = 1.1; n = ns(d); t = np.arange(n) / SR
    y = nrm(fit(G.big_pop(r), n))
    rate = 7 + 35 * (t / d) ** 1.5
    ring = modal(d, [(1900, 1, 0.5), (3050, 0.5, 0.3), (4700, 0.25, 0.2)], r)
    spin = ring * (0.5 + 0.5 * np.sin(phase(rate))) ** 3 * np.interp(t, [0, 0.12, 0.25, 0.9 * d, d], [0, 0, 1, 0.6, 0])
    return fades(y + 0.35 * nrm(spin), 0.0003, 0.08)
def crunch(r, g=1.0):
    return fades(nrm(G.crackle(r, 0.14, 500, (1200, 7000), [(0, 1), (0.5, 0.6), (1, 0)], 1.0)) * g, 0.0005, 0.02)
def vine_whoosh(r, d=0.9):
    """the vine swing: a big airy whoosh through the bottom + a soft creak of the vine"""
    y = nrm(G.whoosh(d, r, d * 0.5, 220, 1500, 0.9, 0.2, 0.3))
    c = fit(nrm(G.creak(d * 0.6, r, 25, 45, G.WOOD, scale=0.6)), len(y))
    return fades(y + 0.15 * np.roll(c, ns(d * 0.25)), 0.01, 0.06)
def hoo(r, m0=60, m1=67, d=0.26):
    """a goofy synth ape 'hoo': an ocarina-like hollow tone scooping up (no voice)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = m2f(m0) * 2 ** ((m1 - m0) / 12 * np.clip(u * 2.2, 0, 1) ** 0.7) * (1 - 0.06 * np.clip((u - 0.7) / 0.3, 0, 1))
    ph = phase(f * (1 + 0.01 * np.sin(TAU * 6 * t)))
    y = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph) + 0.05 * lp(r.standard_normal(n), 1500)
    return fades(y * np.interp(u, [0, 0.15, 0.7, 1], [0, 1, 0.8, 0]), 0.004, 0.03)
def hoohoo(r, k=2, m0=60):
    y = np.zeros(ns(0.28 * k + 0.3))
    for j in range(k): G._place_mono(y, hoo(r, m0 + 2 * j, m0 + 7 + 2 * j), 0.27 * j)
    return y
def pok(r):
    return fades(add(nrm(G.woodblock(r, 650, 1.0, 0.1)), 0.5 * nrm(tik(r, 1800)), 0.3 * nrm(G.flap(r, 0.08, 1.0, 600, 4000))), 0.0005, 0.03)
def chew(r):
    """a juicy chew: a small squelch + a crunchy fleck"""
    y = add(nrm(G.bloop(320, 180, 0.12, 1.0, 0.04, 0.2)), 0.6 * nrm(fit(G.crackle(r, 0.1, 300, (1500, 6000), None, 1.0), ns(0.12))),
            0.5 * nrm(lp(r.standard_normal(ns(0.12)), 900) * np.exp(-tt(0.12) / 0.03)))
    return fades(y, 0.002, 0.03)
def hover_tone(r, d=0.25):
    """the held-breath hover: a thin, beating, very soft tension tone"""
    n = ns(d); t = np.arange(n) / SR
    y = np.sin(TAU * 1760 * t) + np.sin(TAU * 1767 * t) + 0.3 * np.sin(TAU * 2640 * t)
    return fades(y * np.interp(t, [0, d * 0.8, d], [0, 1, 0]), 0.01, 0.01)
def bonk(r):
    """THE TURN: the big mushroom button SLAP: a huge rubbery 'BONK'"""
    y = np.zeros(ns(0.9))
    G._place_mono(y, nrm(thump(r, 170, 48, 1.0, 0.6, 0.12)), 0.0)
    G._place_mono(y, 0.8 * nrm(G.boink(r, 150)), 0.0)
    G._place_mono(y, 0.6 * nrm(hp(r.standard_normal(ns(0.03)), 900) * np.exp(-tt(0.03) / 0.004)), 0.0)  # the palm slap
    G._place_mono(y, 0.35 * nrm(G.clank(r, 240)), 0.005)
    return fades(np.tanh(1.5 * nrm(y)), 0.0004, 0.1)
def door_rollup(r, d=0.62):
    """the roller door rattling UP: metal slats clattering faster + a chain ratchet + a rising band, a clank at the top"""
    n = ns(d + 0.6); y = np.zeros(n); tm = 0.0
    while tm < d:
        u = tm / d
        f = r.uniform(900, 2200)
        sl = modal(0.08, [(f, 1, 0.02), (f * 2.3, 0.5, 0.012), (f * 0.52, 0.6, 0.03)], r) + 0.5 * hp(r.standard_normal(ns(0.08)), 2000) * np.exp(-tt(0.08) / 0.004)
        G._place_mono(y, sl * (0.35 + 0.65 * u) * r.uniform(0.7, 1.0), tm); tm += 1 / (14 + 26 * u) * r.uniform(0.8, 1.2)
    t = np.arange(n) / SR
    band = shape(colored(n, r, 0.5), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, [0, d], [400, 2500])[None, :]) / 0.7) ** 2), 512, 128)[:n]
    y += 0.4 * nrm(band) * np.interp(t, [0, d * 0.9, d + 0.05, d + 0.2], [0.1, 1, 0.3, 0])
    y += 0.35 * nrm(fit(G.rattle(d, r, 60, heavy=True), n)) * np.interp(t, [0, d, d + 0.05], [0.5, 1, 0])
    G._place_mono(y, 1.2 * nrm(add(nrm(G.clank(r, 420)), 0.8 * nrm(thump(r, 130, 60, 1.0, 0.3, 0.06)))), d)
    return fades(y, 0.003, 0.1)
def yawn_synth(r, d=0.5):
    """the cord's tiny lazy YAWN: a saw tone bending up then down through a sweeping band-pass 'formant' (synth, no voice)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 0.25, 0.55, 1], [420, 600, 560, 330])
    ph = phase(f); src = sum(np.sin(k * ph) / k for k in range(1, 18))
    fc = lambda T: np.interp(T / d, [0, 0.3, 0.6, 1], [700, 1300, 1000, 450])
    y = shape(src + 0.3 * colored(n, r, 0.3), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.45) ** 2), 1024, 128)[:n]
    return fades(nrm(y) * np.interp(u, [0, 0.15, 0.7, 1], [0, 1, 0.8, 0]), 0.01, 0.04)
def hammock_creak(r, d=0.5):
    return fades(nrm(G.creak(d, r, 16, 26, G.WOOD, [(0, 0), (0.4, 1), (1, 0)], rough=0.25, noise=0.03, scale=0.8)), 0.01, 0.05)
def air_wrench(r, d=0.32):
    """a pit-crew air-wrench ZIP: a motor whine rising + rapid impact rattle"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 0.3, 1], [900, 2200, 1900])
    ph = phase(f); w = sum(np.sin(k * ph) / k ** 1.2 for k in range(1, 8))
    imp = (0.5 + 0.5 * np.sin(phase(np.full(n, 34.0)))) ** 6
    y = bp(w, 500, 8000, 1) * (0.5 + 0.5 * imp) + 0.4 * hp(r.standard_normal(n), 3000) * imp
    return fades(nrm(y) * np.interp(u, [0, 0.05, 0.8, 1], [0, 1, 0.9, 0]), 0.002, 0.03)
def wubwub(r, d=0.4):
    """the wobbly ankle: a rubbery low 'wub-wub'"""
    n = ns(d); t = np.arange(n) / SR
    f = 110 * (1 + 0.15 * np.sin(TAU * 6 * t)); ph = phase(f)
    y = lp(np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph), 800) * (0.55 + 0.45 * np.sin(TAU * 5 * t - np.pi / 2)) ** 1.5
    return fades(y, 0.01, 0.05)
def string_zip(r, d=0.12):
    """a shoelace pulled through: a quick rising friction 'zip'"""
    n = ns(d); t = np.arange(n) / SR
    z = shape(r.standard_normal(n), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, [0, d], [1500, 6000])[None, :]) / 0.5) ** 2), 256, 64)[:n]
    tone = np.sin(phase(np.geomspace(700, 1800, n))) * (0.5 + 0.5 * np.sin(TAU * 90 * t))
    return fades((nrm(z) + 0.3 * tone) * np.sin(np.pi * t / d) ** 0.7, 0.002, 0.02)
def ka_ching(r):
    """a cartoon cash-register 'ka-CHING': a mechanical key clunk + drawer ratchet, then a bright bell (synth, no real till)"""
    y = np.zeros(ns(1.6))
    G._place_mono(y, 0.8 * nrm(add(nrm(G.clank(r, 520)), nrm(thump(r, 200, 90, 1.0, 0.15, 0.03)))), 0.0)
    G._place_mono(y, 0.5 * nrm(G.rattle(0.09, r, 90)), 0.02)
    bell = modal(1.4, [(2637, 1.0, 0.55), (2637 * 2.76, 0.45, 0.25), (3951, 0.6, 0.4), (3951 * 2.4, 0.2, 0.15), (5274, 0.25, 0.2)], r)
    bell += 0.4 * hp(r.standard_normal(ns(1.4)), 4000) * np.exp(-tt(1.4) / 0.004)
    G._place_mono(y, 1.2 * nrm(bell), 0.11)
    G._place_mono(y, 0.35 * nrm(G.whoosh(0.18, r, 0.05, 600, 2400, 0.8, 0.05, 0.3)), 0.13)   # the drawer sliding out
    return fades(nrm(y), 0.0004, 0.1)
def leaf_rustle(r, d=0.35):
    return fades(nrm(G.crackle(r, d, 220, (1200, 6000), [(0, 0.3), (0.4, 1), (1, 0)], 1.0)) + 0.4 * nrm(bp(r.standard_normal(ns(d)), 800, 5000, 1)) * np.sin(np.pi * tt(d) / d), 0.005, 0.04)
def tape_zip(r, d=0.3):
    """a tape measure pulled: a fast ratchet 'zzzip'"""
    n = ns(d); y = np.zeros(n + ns(0.02)); tm = 0.0
    while tm < d: G._place_mono(y, G.tick(r, 3200, 0.0015, 1.0) * (1 - 0.4 * tm / d), tm); tm += 1 / (70 + 60 * tm / d)
    return fades(nrm(y[:n]) + 0.3 * nrm(G.whoosh(d, r, d * 0.4, 1500, 5000, 0.6, 0.05, 0.4))[:n], 0.002, 0.03)
def marimba(f, vel=0.7, r=None, dur=0.7):
    r = r or rng(0); k = (440 / f) ** 0.3
    y = modal(dur, [(f, 1.0, 0.32 * k), (f * 3.93, 0.3 * vel, 0.05), (f * 9.2, 0.08 * vel, 0.015)], r)
    y += hp(r.standard_normal(ns(dur)), 1500) * np.exp(-tt(dur) / 0.001) * 0.15
    return fades(y * vel * (1 - np.exp(-tt(dur) / 0.001)), 0.0005, 0.05)
def hand_drum(r, hi=False, g=1.0):
    f0 = 330 if hi else 180
    y = thump(r, f0 * 1.3, f0, 1.0, 0.3, 0.07 if hi else 0.1) + 0.4 * hp(r.standard_normal(ns(0.3)), 1500) * np.exp(-tt(0.3) / 0.004)
    return fades(y * g, 0.0005, 0.04)
def clav(f, vel=0.7, r=None):
    return fades(lp(pluck(f, vel, r, 0.22, 0.95, 0.06), 4500) * np.interp(tt(0.22), [0, 0.12, 0.22], [1, 0.6, 0]), 0.0005, 0.03)

# ============================ MUSIC (own; G major; eighth = 6 frames, bar = 48, 8 bars = 384) ============================
CHD = {"G": (43, [67, 71, 74]), "Em": (40, [67, 71, 76]), "C": (48, [67, 72, 76]), "D7": (38, [66, 72, 74]),
       "E7": (40, [68, 71, 74]), "Am": (45, [69, 72, 76])}
PROG = ["G", "Em", "C", "D7", "G", "E7", "Am", "D7"]
# the bouncy spare-part theme (own): (eighth offset, midi, length in eighths); 64 eighths = 384 frames; bar 7 = the pickup into bar 0
THEME = [(0, 74, 1), (1, 71, 1), (2, 67, 1), (3, 71, 1), (4, 74, 2), (6, 76, 1), (7, 74, 1),
         (8, 71, 2), (10, 67, 1), (11, 71, 1), (12, 79, 2), (14, 78, 1), (15, 76, 1),
         (16, 72, 1), (17, 76, 1), (18, 79, 1), (19, 76, 1), (20, 72, 2), (22, 74, 1), (23, 76, 1),
         (24, 78, 2), (26, 74, 1), (27, 72, 1), (28, 69, 2), (30, 72, 1), (31, 73, 1),
         (32, 74, 1), (34, 79, 1), (35, 78, 1), (36, 79, 1), (37, 83, 2), (39, 81, 1),
         (40, 80, 2), (42, 76, 1), (43, 74, 1), (44, 71, 2), (46, 74, 1), (47, 76, 1),
         (48, 76, 1), (49, 72, 1), (50, 69, 1), (51, 72, 1), (52, 76, 2), (54, 74, 1), (55, 72, 1),
         (56, 74, 2), (58, 72, 1), (59, 69, 1), (60, 66, 1), (61, 69, 1), (62, 72, 1), (63, 73, 1)]
EF, BAR, PHR = 6, 48, 384
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0, style="park", lead=True, bend=None):
    for j in range(int(np.floor((f0 - origin) / EF)) - 1, 10 ** 6):
        fr_ = origin + EF * j
        if fr_ >= f1: break
        if fr_ < f0: continue
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = int(j // 8); e = j % 8; bm, ch = CHD[PROG[bar % 8]]; t = F(fr_)
        if style in ("park", "bright", "follow"):
            if e in (0, 4, 7): M(pan(G.ubass(m2f(bm + (0 if e == 0 else 7 if e == 4 else 12)), 0.9 if e != 7 else 0.5, r_(), 0.5), -0.15), t, 0.15 * v)
            if e in (2, 6) or (style == "bright" and e in (3, 7)):
                for q, c in enumerate(ch): M(pan(pluck(m2f(c), 0.5, r_(), 0.25, 0.7, 0.2), 0.3), t + 0.007 * q, (0.035 if e in (2, 6) else 0.02) * v)
                M(pan(brush(0.8 if e in (2, 6) else 0.4, r_(), 0.2), -0.3), t, 0.05 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(20), 0.5), 0), t, 0.035 * v)
            M(pan(shaker(r_(), 1.0 if e % 2 == 0 else 0.5), 0.4), t, 0.015 * v)
            if style == "follow" and e == 0 and bar % 2 == 0: M(pad([m2f(c) for c in ch], F(2 * BAR - 4), 0.5, r_(), att=0.4, rel=0.4, warm=1100, detune=6), t, 0.02 * v)
        elif style == "test":
            if e == 0: M(pan(pluck(m2f(bm + 12), 0.8, r_(), 0.4, 0.3, 0.2), -0.2), t, 0.12 * v)
            if e == 4: M(pan(pluck(m2f(bm + 19), 0.6, r_(), 0.3, 0.3, 0.2), -0.2), t, 0.08 * v)
            if e in (2, 6): M(pan(pluck(m2f(ch[e // 2 % 3] + 12), 0.5, r_(), 0.2, 0.5, 0.2), 0.3), t, 0.03 * v)
        elif style == "jungle":
            if e in (0, 3, 4): M(pan(marimba(m2f(bm + 12 + (7 if e == 4 else 0)), 0.9, r_()), -0.2), t, 0.12 * v)
            if e in (2, 6): M(pan(chord(lambda m: marimba(m2f(m), 0.6, r_(), 0.4), ch, ns(0.4)), 0.25), t, 0.03 * v)
            M(pan(hand_drum(r_(), hi=e % 2 == 1, g=1.0 if e in (0, 4) else 0.6), -0.35 if e % 2 else 0.35), t, 0.05 * v)
            if e in (3, 7): M(pan(G.woodblock(r_(), 1400, 1.0, 0.08), 0.5), t, 0.02 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(20), 0.5), 0), t, 0.03 * v)
        elif style == "groove":
            if e in (0, 3, 4, 6): M(pan(G.ubass(m2f(bm + (0, 0, 0, 12, 7, 0, 10, 0)[e]), 0.9, r_(), 0.3), -0.1), t, 0.15 * v)
            if e in (1, 3, 5, 7):
                for q, c in enumerate(ch): M(pan(clav(m2f(c), 0.6, r_()), 0.35), t + 0.004 * q, 0.03 * v)
            if e in (0, 4): M(pan(G.bassdrum(r_(), 1.0), 0), t, 0.10 * v)
            if e in (2, 6): M(pan(snare(0.5, r_(), 0.2, 1.1, 0.7), -0.1), t, 0.04 * v)
            for h_ in range(2): M(pan(G.hat(r_(), 1.0, 0.05, 0.008 if h_ else 0.015), 0.45), t + F(EF / 2) * h_, (0.025 if h_ == 0 else 0.014) * v)
        elif style == "meme":
            if e in (0, 4): M(pan(pluck(m2f(bm + (12 if e == 0 else 19)), 0.7, r_(), 0.3, 0.3, 0.2), -0.2), t, 0.10 * v)
            if e in (2, 6): M(pan(brush(0.4, r_(), 0.15), -0.3), t, 0.03 * v)
    notes = []
    for c in range(int((f0 - origin) // PHR) - 1, int((f1 - origin) // PHR) + 2):
        for o, m, dl in THEME:
            fr_ = origin + PHR * c + EF * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                if style == "test":
                    if o % 4 == 0 or dl >= 2: M(pan(celesta(m2f(m + 12), 0.5, r_(), 0.9), 0.25), F(fr_), 0.035 * v)
                elif style == "jungle":
                    M(pan(marimba(m2f(m + 12), 0.9, r_(), 0.5), 0.15), F(fr_), 0.05 * v)
                    if dl >= 2: M(pan(marimba(m2f(m), 0.7, r_(), 0.5), 0.15), F(fr_), 0.03 * v)
                elif style == "groove":
                    if dl >= 2 or o % 4 == 0: M(pan(synth_lead(m2f(m), F(EF * dl) * 0.8, 0.6, r_(), 1800, vib=6), 0.15), F(fr_), 0.03 * v)
                else:
                    mm = m + 12 + (bend(o) if bend else 0.0)
                    notes.append((F(fr_), F(EF * dl) * (0.75 if dl == 1 else 0.9), mm, 0.9 * v))
                    if style in ("park", "bright", "follow") and dl >= 2: M(pan(celesta(m2f(m + 12), 0.5, r_(), 0.9), 0.3), F(fr_), 0.02 * v)
                    if style == "bright" and o % 2 == 0: M(pan(glock(m2f(m + 12), 0.5, r_(), 0.7), 0.3), F(fr_), 0.015 * v)
                    if style == "follow" and dl >= 2: M(pan(vibes(m2f(m), 0.6, r_(), 1.2), -0.2), F(fr_), 0.04 * v)
    if notes and lead:
        t0, y = whistle(notes, r_(), vib_depth=14, breath=0.06, falter=(notes[-1][0] + 0.05, -2.0) if style == "meme" else None)
        M(pan(y, 0.1), t0, 0.07 if style != "meme" else 0.09, sec_t=notes[0][0])

# 1 THE HOOK + THE TEST + THE NAME (0-356)
theme(0, 101, 1.0, origin=0, style="park")
ev(0, "MUSIC: the bouncy spare-part theme (own, G major: plucked bass, uke strum, brush backbeat, a synth whistle lead), bar 0 at frame 0 (the loop's landing)")
theme(101, 205, 1.3, origin=0, style="test")
ev(F(101), "MUSIC: THE TEST: the concentrating pizzicato (sparse pizz + celesta), 101-205")
for j, fr_ in enumerate(range(205, 221, 2)):
    M(pan(pluck(m2f(55 + j), 0.6 + 0.03 * j, r_(), 0.2, 0.5, 0.15), 0.1), F(fr_), 0.05 + 0.004 * j,
      name="a rising anticipation pizz + tremolo strings (205-221), a semitone a step" if j == 0 else None)
for j, m in enumerate((67, 74)):
    M(pan(cello(m2f(m), F(17), 0.6, r_(), att=0.4, rel=0.03, vib=4, trem=0.6), -0.3 + 0.6 * j), F(205), 0.05)
M(sparkle([86, 91, 95, 98, 103], 0.06, -0.2, 0.1, 0.6, inst=lambda f, r: celesta(f, 0.6, r, 1.0)), F(236), 0.05, 0, "BEAN's amazed 'ooh': a celesta sparkle (236, no voice)")
fan = [(277, 67, 3), (281, 71, 3), (285, 74, 3), (289, 79, 11)]
for fr_, m, dl in fan:
    M(pan(add(brass(m2f(m), F(dl), 0.85, r_(), "horn", scoop=-25), 0.6 * brass(m2f(m - 12), F(dl), 0.7, r_(), "horn", scoop=-25)), 0.05), F(fr_), 0.045)
M(pan(cymbal(0.4, r_(), 1.2), 0.3), F(289), 0.015)
ev(F(277), "MUSIC: a delighted little brass fanfare in the voice gap (277-300, G-B-D-G')")
theme(250, 357, 0.9, fade=([250, 300, 357], [0.4, 0.9, 0.9]), origin=252, style="park", lead=False)
ev(F(252), "MUSIC: the theme's strut returns under THE NAME (no lead: the voice owns it), 252-357")
M(pan(chord(lambda m: brass(m2f(m), 0.45, 0.9, r_(), "stab", scoop=-20), (55, 59, 62, 67), ns(0.9)), 0), F(316), 0.07, 0,
  "a proud brass 'TA-DA' stab under 'palmaris longus' (316, ducked)")
# 2 THE LINEUP (357-470)
theme(357, 471, 1.0, origin=357, style="bright")
ev(F(357), "MUSIC: THE LINEUP: the theme brighter (glock doubling, chirpy off-beat strums)")
# 3 THE JUNGLE (471-555)
theme(471, 542, 1.0, origin=471, style="jungle")
M(pan(chord(lambda m: marimba(m2f(m), 1.0, r_(), 0.6), (55, 67, 71, 74), ns(0.6)), 0.1), F(530), 0.06, 0, "the jungle variant's last chord on the BITE (530); music stops on 'more.' (541)")
ev(F(471), "MUSIC: THE JUNGLE: marimba theme + hand drums + woodblock (471-541)")
# 4 THE GARAGE (556-796): no music in THE PAUSE; THE TURN at 585
M(pad([m2f(m) for m in (43, 55, 62, 66, 69, 74)], F(640 - 586), 1.0, r_(), att=0.35, rel=1.0, warm=1400, detune=8), F(586), 0.08, 0,
  "THE TURN (586): the warm sun swell (Gmaj9 pad) ...")
M(sparkle([79, 83, 86, 91, 95], 0.05, -0.3, 0.15, 0.7, inst=lambda f, r: glock(f, 0.6, r, 1.2)), F(596), 0.05, 0, "... + a bright chord bloom (596)")
theme(606, 797, 0.9, fade=([606, 612, 740, 774, 797], [0.3, 0.9, 0.9, 0.6, 0.6]), origin=606, style="groove")
ev(F(606), "MUSIC: the funky pit-crew groove (clav off-beats, tight hats, kick + snare, plucked bass, soft synth lead), 606-796")
for j, m in enumerate((79, 81, 83, 86, 83, 86, 88, 91, 86, 91)):
    M(pan(cello(m2f(m - 12), F(2.2), 0.8, r_(), att=0.01, rel=0.05, vib=0, bright=1.2), 0.25), F(774 + 2.2 * j), 0.035,
      name="the jig: a happy fiddle-ish flourish (774-796)" if j == 0 else None)
# 5 THE MEME (797-888)
def meme_bend(o): return (-0.35, 0.0, 0.25, -0.5)[o % 4]
theme(797, 826, 1.0, origin=797, style="meme")
ev(F(797), "MUSIC: THE MEME: the theme WHISTLED, strolling (797-826); stops dead for the sting (828)")
theme(860, 889, 0.9, origin=860 - 2 * BAR, style="meme", bend=meme_bend)
ev(F(860), "MUSIC: the guilty, off-key fake-innocent WHISTLE (860-888: bent notes, a droop at the end)")
# 6 FOLLOW + THE LOOP (889-983)
theme(889, 984, 1.0, fade=([889, 893, 984], [0.6, 1.0, 1.0]), origin=TOTAL - PHR, style="follow")
ev(F(889), "MUSIC: FOLLOW: the warm proud reprise (bars 6-7, origin 600): the pickup bar 936-984 lands on 984 == frame 0 = bar 0 (THE LOOP)")

# ============================ BEDS (ambience) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
FRB = np.arange(nB) / SR * FPS; FR = FRB[:N]
ra = rng(984)
wind = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800)[:, :nB])
spar = fit(G.bird_chirps(nB / SR, ra, 0.3, "sparrow"), nB)
song = fit(G.bird_chirps(nB / SR, ra, 0.15, "blackbird"), nB)
park = circ(0.55 * wind + 0.09 * pan(lp(hp(nrm(spar), 2000), 7000), 0.55) + 0.07 * pan(lp(nrm(song), 5000), -0.45), XL)
tN = np.arange(N) / SR
leaves = norm2(G.breeze(DUR, ra, 1.0, 0.4, 1800)[:, :N])
ins = norm2(G.crickets(DUR, ra, 4)); jb = fit(G.bird_chirps(DUR, ra, 0.9, "blackbird"), N); lk = fit(G.lark(DUR, ra, 0.4), N)
whoop = np.zeros(N)
for tm, m0 in ((16.0, 64), (17.9, 62)):
    G._place_mono(whoop, lp(hoohoo(rng(int(tm * 10)), 3, m0), 1500), tm)
jungle = (0.4 * leaves + 0.05 * pan(ins, 0.4) + 0.08 * pan(nrm(jb), -0.5) + 0.04 * pan(nrm(lk), 0.6) + 0.06 * pan(nrm(whoop), -0.7))
hum = norm2(G.fridge_hum(DUR, ra)); hum = st(hum) * np.array([[0.9], [1.0]]); rt = norm2(G.room_tone(DUR, ra))
drips = np.zeros(N); tm = F(560)
while tm < F(796):
    G._place_mono(drips, nrm(G.drip(ra, ra.uniform(800, 1100))) * ra.uniform(0.6, 1.0), tm); tm += ra.uniform(1.4, 2.2)
garage = 0.5 * hum + 0.5 * rt + 0.25 * pan(lp(drips, 6000), 0.35)
inpark = np.interp(FR, [0, 470.9, 471, 796.9, 797], [1, 1, 0, 0, 1])
injng = np.interp(FR, [470.9, 471, 555.9, 556], [0, 1, 1, 0])
ingar = np.interp(FR, [555.9, 556, 796.9, 797], [0, 1, 1, 0])
jl = np.interp(FR, [471, 541, 545, 556], [1, 1, 0.55, 0.55])
gl = np.interp(FR, [556, 585, 600, 797], [1.0, 1.0, 0.45, 0.45])
outdoor = np.interp(FR, [556, 586, 606, 797], [0, 0, 0.75, 0.75])
amb = park * np.maximum(inpark, outdoor * ingar)[None, :] + jungle * (injng * jl)[None, :] + garage * (ingar * gl)[None, :]
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the park bed: evening birds (sparrow chips + a fluting songbird, synthesized), a soft breeze in the hedge (CIRCULAR 983 -> 0)")
ev(F(471), "AMB: THE JUNGLE: leaves in the wind, insects, jungle birds, a lark, a distant synth 'hoo' whoop; drops low for the pause (542-555)")
ev(F(556), "AMB: THE GARAGE: a cool room hum + a slow drip; outdoor air + birds pour in as the door opens (586-606)")

# ============================ SFX ============================
# 1 THE HOOK (0-100)
for j, fr_ in enumerate((10, 31)):
    S(G.squeak(r_(), 560 + 60 * j, 820 + 60 * j, 0.16, 1.0, 30), F(fr_), 0.03 - 0.01 * j, 0.15, "the flex PUMP squeaks (cyc-timed: 10, 31; 953 before the loop)" if j == 0 else None)
S(rubber_creak(r_(), 0.3, 45, 95), F(19), 0.06, 0.1, "'muscle' 19: the bicep FLEX creak ...")
S(sparkle([96, 103], 0.05, 0.2, 0.1, 0.8), F(21), 0.05, 0.25, "... + the tooth-gleam 'ting' (21) ...")
S(thup(r_()), F(27), 0.06, 0, "... + a tiny hop thump (27)")
S(huh(r_(), 45, 50, 0.4), F(37), 0.05, -0.15, "the grin-freeze 'hm?' (37: a short bassoon question, no voice)")
S(G.whoosh(F(16), r_(), F(9), 400, 1800, 0.8, 0.06, 0.3), F(44), 0.025, 0.2, "the arm lowering whoosh (44-60)")
S(rubber_creak(r_(), 0.25, 70, 140, 0.8), F(54), 0.04, 0.1, "the suspicious squint creak (54)")
S(tink(r_(), 4600), F(85), 0.05, 0.3, "'try it': the cheeky wink 'tink' (85)")
# THE TEST (101-221)
S(breath(r_(), F(20), 1500, 3500, True, 0.1), F(104), 0.03, 0.2, "the thumb sweep: a soft skin 'shff' (104-124)")
S(add(nrm(tik(r_(), 3200)), 0.5 * nrm(G.woodblock(r_(), 1900, 1.0, 0.05))), F(128), 0.06, 0.2, "the thumb-pinky TAP 'tik' (128)")
S(rubber_creak(r_(), F(22), 25, 60, 0.7), F(158), 0.035, 0.2, "the wrist flex: a tiny stretchy creak (158-180)")
S(G.rattle(F(10), r_(), 40), F(212), 0.01, 0.2, "the anticipation tremble rattle (212-221)")
# THE TENDON (222-249)
H(tendon_boing(r_(), m2f(55), 1.1, 1.0), F(222), 0.9, 0.1, "THE TENDON BOING (222, 'cord'): a guitar-string TWANG on a spring")
S(tendon_boing(r_(), m2f(62), 0.6, 0.6), F(231), 0.10, 0.1, "the 2nd bounce (231, 'pop'): a smaller boing")
S(glass_shimmer(r_(), (79, 83, 86, 91, 95), 0.5), F(249), 0.04, 0.1, "the glow shimmer (249, 'middle')")
# THE NAME (250-356)
S(sproing(r_()), F(307), 0.10, 0.35, "the label stand SPRING-up 'sproing' + a dirt 'pff' (307-315)")
S(G.clink(r_(), 2900, 0.25), F(315), 0.03, 0.35, "the brass stand settling 'tink' (315)")
# 2 THE LINEUP (357-470)
POPS = [364, 368, 372, 376, 380, 384]
for j, (fr_, m) in enumerate(zip(POPS, (55, 59, 62, 67, 71, 74))):
    S(tendon_boing(r_(), m2f(m), 0.6, 0.7), F(fr_), 0.09, -0.6 + 0.24 * j,
      "THE POP WAVE: six tendon boings rising G-B-D-G-B-D across the row, L -> R (364, 368, 372, 376, 380, 384)" if j == 0 else None)
S(dud(r_()), F(390), 0.15, 0.6, "the friend's DUD (390): a muted string 'thunk' falling flat + a deflated 'pfft'")
for j, fr_ in enumerate(range(398, 409, 2)):
    S(G.swish(r_(), 0.12), F(fr_), 0.02, -0.6 + 0.2 * j, "the heads-turn 'whip': 6 soft swishes (398-408)" if j == 0 else None)
S(G.bloop(500, 1000, 0.14, 1.0, 0.05, 0.2), F(427), 0.05, 0.4, "the '?' pop 'bloop' (427)")
S(bwoo_bwee(r_()), F(430), 0.06, 0.3, "the SHRUG: a comic two-note 'bwoo-bwee' (430-444, muted horn)")
S(G.flap(r_(), 0.1, 1.0, 400, 3000), F(444), 0.03, 0.3, "the jar grab (444)")
H(lid_pop(r_()), F(449), 0.85, 0.3, "the jar lid POP (449, 'fine'): a cork-pop + a spinning-lid whirr")
for j, fr_ in enumerate((454, 462, 469)):
    S(crunch(r_()), F(fr_), 0.04, 0.3, "cookie crunches (454, 462, 469; ducked)" if j == 0 else None)
# 3 THE JUNGLE (471-555): pendulum period 60, through the bottom at 496 + 526
for j, (fr_, d_) in enumerate(((471, 0.5), (482, 0.95), (512, 0.95))):
    S(vine_whoosh(r_(), d_), F(fr_), 0.08 - 0.012 * j, (-0.5, -0.4, 0.4)[j], "the vine swing WHOOSHES each pass (471, peaks 496, 526)" if j == 0 else None)
S(hoohoo(r_(), 2, 62), F(472), 0.05, -0.2, "the ape's happy synth 'hoo-hoo' (472, an ocarina hoot, no voice) ...")
S(hoohoo(r_(), 3, 65), F(541.5), 0.03, 0.2, "... + a contented 'hoo-hoo-hoo' after 'more.' (542)")
S(glass_shimmer(r_(), (86, 91, 95), 0.3), F(496), 0.025, 0, "the glow shimmer on his wrist (496)")
S(pok(r_()), F(511), 0.08, 0.5, "the mango pluck 'pok' (511)")
H(G.chomp(r_()), F(529.5), 0.7, 0.2, "the BITE (530, 'more'): a juicy 'chomp'")
for j, fr_ in enumerate(range(538, 556, 8)):
    S(chew(r_()), F(fr_), 0.035, 0.2, "juicy chews through the pause (538, 546, 554)" if j == 0 else None)
# 4 THE GARAGE (556-796)
for j, fr_ in enumerate((558, 564, 570, 576)):
    S(G.nyik(r_(), 1300 + 100 * (j % 2)), F(fr_), 0.02, -0.2 + 0.1 * j, "THE PAUSE: the chief's soft tiptoe squeaks (558-576)" if j == 0 else None)
S(hover_tone(r_(), F(7)), F(578), 0.01, 0, "the held-breath hover (578-584): a thin beating tension tone")
H(bonk(r_()), F(584.6), 1.0, 0.1, "THE TURN: the button SLAP, a big rubbery 'BONK' (585)")
S(door_rollup(r_(), F(601 - 586)), F(586), 0.16, 0, "the roller door's rattling ROLL-UP (586-604: slats clattering faster + chain, a clank at the top)")
S(whoomph(r_()), F(587), 0.10, 0, "the sun 'whoomph' (587-606)")
S(rubber_creak(r_(), 0.25, 60, 120, 0.7), F(592), 0.02, -0.2, "the chief's squint (592)")
S(G.switch_click(r_()), F(638), 0.05, 0.25, "the cord's sunglasses 'click' (638) + a glint 'tink'")
S(tink(r_(), 5200), F(640), 0.025, 0.3)
for j, fr_ in enumerate((628, 664, 682)):
    S(hammock_creak(r_(), 0.5), F(fr_), 0.03, 0.25, "the hammock creaks (628, 664, 682)" if j == 0 else None)
S(G.slurp(r_(), 0.3), F(646), 0.03, 0.25, "a tiny straw sip 'slurp' (646)")
S(yawn_synth(r_(), F(14)), F(660), 0.05, 0.25, "the cord's lazy tiny YAWN (660-674: a synth formant sweep, no voice)")
S(G.snore(r_(), 0.45, 40, 0.3, 1900), F(677), 0.015, 0.25, "a tiny snore whistle (677-690)")
for j, (fr_, p) in enumerate(((688, -0.8), (690, 0.8))):
    S(G.whoosh(0.35, r_(), 0.2, 500, 3500, 0.8, 0.06, 0.5), F(fr_), 0.06, p, "the crew ZIP-in: two whooshes from left + right (688-698)" if j == 0 else None)
for j, (fr_, p) in enumerate(((699, -0.4), (704, 0.4))):
    S(air_wrench(r_(), 0.22), F(fr_), 0.03, p, "pit-crew air-wrench ZIPS (699, 704)" if j == 0 else None)
S(G.squeak(r_(), 1500, 2300, 0.1, 1.0, 45), F(710), 0.04, 0.2, "the grab 'eep!' (710: a tiny rubber squeak, no voice)")
S(G.boing(r_(), 260, 0.6), F(714), 0.05, 0.2, "a rubber-band 'boing' as they lift (714-724)")
S(footsteps(r_(), [724, 729, 734, 739], 1.0), F(724), 0.04, 0, "quick crew footsteps (724-739)")
S(wubwub(r_(), F(10)), F(740), 0.04, -0.2, "the wobbly-ankle 'wub-wub' (740-750)")
for j, fr_ in enumerate((743, 749, 755, 761)):
    S(string_zip(r_(), 0.12), F(fr_), 0.12, -0.3 + 0.2 * j, "the lacing ZIPS: 4 quick shoelace zips (743-761)" if j == 0 else None)
S(fwip(r_(), F(6)), F(766), 0.05, 0, "the BOW pulled tight 'fwip' (766) ...")
S(G.ding(r_(), m2f(91), 1.0, 1.4), F(772), 0.05, 0.1, "... + a bow 'ding' (772)")
S(thup(r_()), F(776), 0.04, 0, "the hop off the stool (776) + jig taps")
for j, fr_ in enumerate((784, 790, 796)): S(G.woodblock(r_(), 1100, 1.0, 0.08), F(fr_), 0.02, -0.2 + 0.2 * j)
# 5 THE MEME (797-888)
S(footsteps(r_(), [800, 808, 816]), F(800), 0.03, 0, "BEAN strolling (800-816) + the tag swing 'tink's (802, 812)")
for fr_ in (802, 812): S(tink(r_(), 3600), F(fr_), 0.02, 0.3)
S(huh(r_(), 48, 53, 0.35), F(818), 0.04, 0.2, "the notice 'hm?' (818-826, bassoon)")
K(ka_ching(r_()), F(825.5), 1.0, 0.25, "'spare' 828: a cartoon cash-register 'KA-CHING' on the SPARE price tag (826)", norm=True)
sting = np.zeros((2, ns(1.6)))
place(sting, pan(chord(lambda m: brass(m2f(m), 0.4, 1.0, r_(), "stab", scoop=-15), (48, 54, 59, 61), ns(1.0)), 0), 0.0, 0.5)
place(sting, pan(timpani(m2f(36), 1.0, r_(), 1.4), 0), 0.0, 0.8)
for j, m in enumerate((84, 85, 91)):
    place(sting, pan(cello(m2f(m), 0.95, 0.8, r_(), att=0.02, rel=0.15, vib=12, trem=0.9, bright=1.3), -0.4 + 0.4 * j), 0.02, 0.18)
K(fades(sting / np.abs(sting).max(), 0.001, 0.15), F(829.5), 0.9, 0, "+ a comedic horrified STING (830: a dissonant brass stab + timpani + a high tremolo string)")
S(G.swish(r_(), 0.16), F(854), 0.06, -0.3, "the hide 'whip' (854-860)")
S(leaf_rustle(r_(), 0.35), F(864), 0.05, 0.5, "the crew rise behind the hedge: a leafy rustle (864) ...")
S(tape_zip(r_(), 0.28), F(868), 0.04, 0.55, "... + a tape-measure 'zzzip' (868)")
S(G.plip(r_()), F(870), 0.03, -0.1, "a nervous sweat 'plip' (870)")
S(G.boink(r_(), 520), F(874), 0.05, -0.2, "the side-eye 'doink' (874)")
# 6 FOLLOW + THE LOOP (889-983)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(890), 0.05, 0.3, "the FOLLOW sign 'bloop' (890) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(893), 0.025, 0.3, "... + sparkle (893-899)")
S(tink(r_(), 4800), F(925), 0.05, -0.2, "the wink 'tink' (925)")
for j, fr_ in enumerate((946, 950)):
    S(poof(r_()), F(fr_), 0.06, (0.35, -0.2)[j], "THE LOOP: the POOF: two soft 'pff' puffs (sign 946, tag 950)" if j == 0 else None)
S(rubber_creak(r_(), F(26), 20, 55, 0.8), F(950), 0.035, 0.1, "the flex rise creak building (950-976) ...")
S(G.squeak(r_(), 560, 820, 0.16, 1.0, 30), F(953), 0.025, 0.15, "... + a pump squeak (953) -> frame 0's pump (10) over the seam")
S(G.flap(r_(), 0.12, 1.0, 500, 3500), F(972), 0.02, 0, "the arms reach the flex (972-976): a sleeve 'fwup'")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.04), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.07),
      "k": (make_ir(1.0, 71, pre=0.012, hf=0.7), 0.10)}
GARAGE_IR = (make_ir(1.1, 13, pre=0.015, hf=0.6), 0.14)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = GARAGE_IR if (k in "sh" and CUTS[i] == 556) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 983 -> 0: no fade; the park bed is circular; the FOLLOW pickup + the flex creak / pump squeak wrap onto frame 0")
# the music's own stops: the jungle stops on 'more.' (541.3) for THE PAUSE (back at THE TURN 586); the meme stops dead for the sting (828-852)
gm = np.interp(FR, [0, 541.4, 542.2, 585.6, 586, 827.4, 827.9, 852, 858], [1, 1, 0, 0, 1, 1, 0, 0, 1])
BUS["m"] = BUS["m"] * gm[None, :]
ev(F(542), "THE PAUSE 542-584: NO music; jungle chewing + low air (542-555), then the dark garage: hum, drip, tiptoe squeaks, the hover (556-584)")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -23.0)); SFX_T = float(os.environ.get("SFX_T", -24.0))
HIT_REL = float(os.environ.get("HIT_REL", -3.0)); AMB_T = float(os.environ.get("AMB_T", -33.0))
MEME_REL = float(os.environ.get("MEME_REL", 0.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
PAD = ns(0.5)
def ext(x): return np.concatenate([x[..., -PAD:], x, x[..., :PAD]], axis=-1)
def crop(y): return y[..., PAD:PAD + N]
TIME_E = np.arange(N + 2 * PAD) / SR; duck_e = ext(duck)
def carve(x, depth_db=5.0):
    dk_ = lambda T: np.interp(T, TIME_E[::256], duck_e[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk_(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    xe = ext(x); return crop(np.stack([shape(xe[c], g, 2048, 256)[:xe.shape[1]] for c in range(2)]))
def regate(y, x):
    on = ndimage.maximum_filter1d((np.abs(x).max(0) > 1e-9).astype(float), ns(0.002), mode="wrap")
    return y * ndimage.uniform_filter1d(on, ns(0.001), mode="wrap")[None, :]
mv0 = momentary(v, 0.1)
mh0 = momentary(BUS["h"], 0.1)
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(mh0.max())) / 20)
mk0 = momentary(BUS["k"], 0.1)   # the meme ka-ching + sting: its peak = the voice's max momentary + MEME_REL dB
meme = BUS["k"] * 10 ** ((float(mv0.max()) + MEME_REL - float(mk0[int(F(797) / 0.1):int(F(889) / 0.1)].max())) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(meme * 10 ** ((-2.0 * duck) / 20), 3.0)
m, s, a, hm, mk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"])
hm = hm + mk
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 101, "HOOK"), (101, 250, "TEST"), (250, 357, "NAME"), (357, 471, "LINEUP"), (471, 542, "JUNGLE"), (542, 585, "PAUSE"),
                     (585, 797, "GARAGE"), (797, 889, "MEME"), (889, 984, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1); ms_ = momentary(s * g_, 0.1)
for lab_, a_, b_ in (("BOING 222", 222, 230), ("LID 449", 449, 456), ("CHOMP 530", 530, 536), ("BONK 585", 584, 590), ("KA-CHING 826", 826, 832), ("STING 830", 830, 845)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1))
    print(lab_, "hit momentary", round(float(mh[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for lab_, a_, b_ in (("POPS 364-388", 364, 388), ("DUD 390", 390, 396), ("ROLLUP 586", 586, 606), ("ZIPS 743", 743, 766)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1))
    print(lab_, "sfx momentary", round(float(ms_[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
