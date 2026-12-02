# Sound for "Morning Giant" (TallShort, why you're taller in the morning), Bean Stories #28: 37.0 s (1110 frames @ 30 fps),
# 48 kHz stereo. Adapted from blush-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice
# cloning, no real voices: every "voice-like" sound is formant-filtered synthesized tones). All melodies are original.
# Cues keyed off /home/user/lookmatch/TALL_BRIEF.md (AUDIO), BEAT in src/videos/tall/story.ts and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, cello, celesta, musicbox, whistle,
                         fm_bell, sub_bass, timpani)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, ubass, vox, vowel_track, squeak, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1110
DUR = TOTAL / FPS; N = 1776000
assert N == ns(DUR) and SR == 48000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261201 + 28)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
mus, sfx, hit, amb = (bus() for _ in range(4))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def ev(t, n): EV.append((t, n))
def cut_window(b, t0, t1, ramp=0.004):
    i0, i1 = ns(t0), ns(t1); b[:, i0 - ns(ramp):i0] *= np.linspace(1, 0, ns(ramp))[None, :]; b[:, i0:i1] = 0.0
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def mono(x): return x if np.ndim(x) == 1 else x[0]
def sweep_pan(x, p0, p1):
    x = mono(x); n = len(x); p = np.linspace(p0, p1, n); th = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def nz_burst(r, d, lo, hi, att, tau):
    t = tt(d); return bp(r.standard_normal(len(t)), lo, hi, 1) * np.clip(t / att, 0, 1) * np.exp(-np.maximum(t - att, 0) / tau)
def soft_whoosh(a, b, g=0.1, p=0.0, name=None, lo=300, hi=1800):
    S(G.whoosh(F(b) - F(a), r_(), (F(b) - F(a)) * 0.55, lo, hi, 0.8, 0.15, 0.1), F(a), g, p, name)

# ---------------- the morning-giant sound kit (own synthesis)
def choir(midis, dur, r, vowel="a", att=0.5, rel=0.6):
    """soft synthetic rising 'aah' chord: formant-filtered harmonic tones (no recorded voices)"""
    n = ns(dur); t = np.arange(n) / SR; y = np.zeros(n)
    va = np.interp(t, [0, att, dur - rel, dur], [0, 1, 0.85, 0])
    for m in midis:
        f0 = m2f(m) * 2 ** (np.interp(t, [0, dur], [0, 2]) / 12) * (1 + 0.006 * np.sin(TAU * 5.1 * t + m))
        y += nrm(vox(f0, vowel_track(n, [(0, "o"), (att, vowel), (dur, vowel)]), va, r, 1.0 + (m - 60) / 60, tilt=1.4, breath=0.2, fmax=5000))
    return fades(lp(y, 4500), 0.01, 0.05)
def xylo(f, vel=0.8, r=None, dur=0.45):
    """xylophone bar: 1 : 3.93 : 9.4, short hard-mallet decay"""
    r = r or rng(0); t = tt(dur); y = modal(dur, [(f, 1.0, 0.16), (f * 3.93, 0.35 * vel, 0.04), (f * 9.4, 0.1 * vel, 0.012)], r)
    y += hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.001) * 0.08
    return fades(y * vel, 0.001, 0.03)
def reed_chord(midis, d, r, bend=None, trem=7.0, air=0.18, att=0.015):
    """accordion-ish free reeds: two detuned bright reeds per note (musette), bellows tremolo, optional bend (semitones vs u)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d; y = np.zeros(n)
    b = np.zeros(n) if bend is None else np.interp(u, [p[0] for p in bend], [p[1] for p in bend])
    for m in midis:
        for det in (-9, 9):
            f = m2f(m) * 2 ** ((b + det / 100) / 12) * (1 + 0.002 * smooth_noise(n, r, 6)); ph = phase(f)
            K = int(min(30, 6500 / m2f(m)))
            y += sum(np.sin(k * ph + 0.7 * k) * (k ** -1.0) * (1.3 if k % 2 else 0.8) for k in range(1, K + 1))
    y = peq(peq(y, 1300, 6, 1.2), 2800, 3, 1.5)
    y = nrm(y) + air * bp(r.standard_normal(n), 700, 4500, 1)
    bell = np.interp(t, [0, att, d], [0, 1, 1]) * (1 + 0.28 * np.sin(TAU * trem * t))
    return fades(np.tanh(1.6 * y * bell), 0.004, 0.06)
def accordion_squish(r, d=0.8):
    """THE ACCORDION SQUISH: a wheezy squeezebox chord bending DOWN like bellows collapsing, the wheeze getting airier"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    y = reed_chord([57, 61, 64, 67, 69, 73], d, r, bend=[(0, 0.6), (0.08, 0), (0.25, -1), (1, -9)], trem=9.0, air=0.25)
    e = np.interp(u, [0, 0.02, 0.35, 0.8, 1], [0, 1, 0.9, 0.45, 0]) * (1 + 0.35 * np.sin(TAU * np.interp(u, [0, 1], [12, 5]) * t))
    wz = bp(r.standard_normal(n), 900, 3500, 1) * np.interp(u, [0, 0.4, 1], [0.1, 0.3, 0.6])
    return fades((y + wz) * e, 0.003, 0.05)
def bellows_breath(r, d=0.45):
    """a wheezy bellows breath: in-out air with a faint low reed chord"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    air = bp(r.standard_normal(n), 500, 3000, 1) * np.interp(u, [0, 0.45, 0.55, 1], [0, 1, 0.9, 0])
    rd = 0.35 * reed_chord([45, 52, 57], d, r, bend=[(0, -0.5), (1, -2.5)], trem=5, air=0.1, att=0.15)
    return fades(air + rd * np.interp(u, [0, 0.3, 1], [0, 1, 0]), 0.01, 0.06)
def squeaky_toy(r):
    """squeaky-toy 'EEEK': two pinched rubber squeals"""
    return fades(np.concatenate([squeak(r, 1500, 2600, 0.16, 1.0, 44), np.zeros(ns(0.03)), squeak(r, 2500, 2000, 0.2, 0.9, 50)]), 0.002, 0.02)
def jelly_squeak(r, f0=500, f1=900, d=0.22):
    """squishy jelly-cushion squeak: a wet squelch + a rubbery squeak"""
    sq = squeak(r, f0 * 1.6, f1 * 1.6, d, 1.0, 38)
    n = ns(d); t = np.arange(n) / SR
    sl = lp(r.standard_normal(n), 900) * np.exp(-t / 0.04) * 0.6 + bloop(f0 * 0.5, f1 * 0.5, d, 0.6, 0.06, 0.1)[:n]
    return fades(add(nrm(sq) * 0.7, nrm(sl) * 0.7), 0.003, 0.03)
def deflate(r, d=0.8, f0=900, f1=260):
    """a deflating balloon 'pfffff': raspy rubber flutter falling in pitch + air"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** u * (1 + 0.15 * np.sin(TAU * 31 * t)); ph = phase(f)
    y = np.tanh(3 * np.sin(ph)) * 0.5 + bp(r.standard_normal(n), 1500, 6000, 1) * 0.4
    return fades(bp(y, 200, 6000, 1) * np.interp(u, [0, 0.05, 0.7, 1], [0, 1, 0.7, 0]), 0.004, 0.05)
def ratchet(r, d, f0=1800, f1=4200, rate0=12, rate1=40):
    """measuring-tape 'zzzip': accelerating ratchet ticks climbing in pitch"""
    n = ns(d); y = np.zeros(n); tm = 0.0
    while tm < d - 0.03:
        u = tm / d; tk = G.tick(r, f0 * (f1 / f0) ** u, 0.004, 1.0); i = ns(tm)
        y[i:i + len(tk)] += tk[:n - i]; tm += 1.0 / (rate0 + (rate1 - rate0) * u)
    y += bp(r.standard_normal(n), 2500, 8000, 1) * 0.08 * np.linspace(0.3, 1, n)
    return fades(y, 0.003, 0.03)
def pencil(r, strokes=5, d=0.35):
    """pencil scribble on a door casing: graphite rasp bursts"""
    n = ns(d); y = np.zeros(n); t = np.arange(n) / SR
    for k in range(strokes):
        a = k * d / strokes + float(r.uniform(0, 0.02)); L = float(r.uniform(0.05, 0.09))
        e = np.interp(t, [a, a + 0.008, a + L * 0.7, a + L], [0, 1, 0.6, 0], left=0, right=0)
        y += bp(r.standard_normal(n), 1800, 7000, 1) * (0.7 + 0.3 * np.sin(TAU * float(r.uniform(70, 130)) * t)) * e
    return fades(y, 0.002, 0.02)
def dog_woof(r):
    """a far little dog 'wuf' (formant-synth, lowpassed)"""
    n = ns(0.17); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.04, 0.17], [420, 520, 330])
    y = vox(f0, vowel_track(n, [(0, "o"), (0.06, "a"), (0.17, "u")]), np.interp(t, [0, 0.02, 0.1, 0.17], [0, 1, 0.6, 0]), r, 1.4, tilt=1.1, breath=0.4)
    return fades(lp(y, 1800), 0.003, 0.03)
def milk_float(dur, r):
    """a distant electric milk-float hum: a soft whine sliding by + tyre hiss"""
    n = ns(dur); t = np.arange(n) / SR; u = t / dur
    f = 310 * (1 + 0.04 * (1 - 2 * u)); ph = phase(f)
    y = (np.sin(ph) + 0.3 * np.sin(2 * ph)) * 0.5 + lp(colored(n, r, 1.0), 600) * 0.3
    return fades(lp(y, 1500) * np.sin(np.pi * u) ** 2, 0.1, 0.1)
def sprinkler(dur, r):
    """a sprinkler-ish hiss: soft spray sweeps + a tick-tick"""
    n = ns(dur); t = np.arange(n) / SR
    y = bp(r.standard_normal(n), 3000, 9000, 1) * (0.5 + 0.5 * np.sin(TAU * 0.35 * t) ** 2) * 0.6
    y += 0.5 * hp(r.standard_normal(n), 3000) * ((t * 6) % 1 < 0.06) * np.sin(np.pi * np.clip((t * 6) % 1 / 0.06, 0, 1))
    return fades(y, 0.2, 0.2)
def beeps(dur, r, every=1.4):
    n = ns(dur); y = np.zeros(n); tm = float(r.uniform(0.2, 0.8))
    while tm < dur - 0.3:
        f = float(r.choice([1320, 1760, 1568, 2093])); b = blip(f, f, 0.07, 1.0, 0, 0.2)
        i = ns(tm); y[i:i + len(b)] += b[:n - i]
        if r.uniform() < 0.4:
            b2 = blip(f * 1.25, f * 1.25, 0.06, 0.8, 0, 0.2); i2 = i + ns(0.1); y[i2:i2 + len(b2)] += b2[:max(0, n - i2)]
        tm += every * float(r.uniform(0.6, 1.4))
    return lp(y, 4000)

# ---------------- music generator (from the blush kit)
def tune(t0, t1, bpm, prog, mel, lead="cel", vol=1.0, mshift=0, swing=0.14, comp="pizz", kit="brush", lead_v=1.0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    sw = lambda b: b + (swing if (b % 1) else 0)
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        for b_, off in ((0, 0), (2, 7)):
            if comp == "pizz": M(pluck(m2f(bm + off), 0.8, r_(), 0.6, 0.35), tb + b_ * bt, 0.35 * vol, 0, g)
            else:
                for q, o2 in ((0, 0), (1, 2)): M(ubass(m2f(bm + off + o2), 0.75, r_(), 0.5), tb + (b_ + q) * bt, 0.32 * vol, 0, g)
        for b_ in ((1, 3) if comp == "pizz" else (0, 2.5)):
            for i, m in enumerate(ch):
                tc = tb + sw(b_) * bt + 0.011 * i
                if comp == "walk": M(fm_bell(m2f(m), 1.0, 0.5, 1.0, 1.4, 0.15, 0.8), tc, 0.06 * vol, -0.3 + 0.3 * i, g)
                else: M(pluck(m2f(m), 0.6, r_(), 0.35, 0.6), tc, 0.07 * vol, -0.3 + 0.3 * i, g)
        for e in range(8):
            b_ = sw(e * 0.5)
            if kit == "brush": M(brush(0.5 if e % 2 == 0 else 0.3, r_(), 0.4 if e in (2, 6) else 0.2, e in (2, 6)), tb + b_ * bt, 0.07 * vol, 0.3, g)
        k += 1
    nb = len(prog); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + sw(b_) * bt; f = m2f(m + mshift); dd = max(0.15, d * bt * 0.92)
            if tm > t1 - 0.05: continue
            if lead == "cel":
                M(celesta(f, 0.6, r_(), max(0.9, dd * 1.4)), tm, 0.12 * vol * lead_v, 0.15, g); M(glock(f * 2, 0.3, r_(), 0.5), tm, 0.04 * vol, -0.3, g)
            elif lead == "vibes":
                M(vibes(f, 0.6, r_(), max(1.0, dd * 1.6)), tm, 0.12 * vol * lead_v, 0.2, g)
        rep += 1
    return g
def whistled(t0, bpm, mel, vol, mshift=0, swing=0.14, until=1e9, buf=None):
    bt = 60 / bpm; sw = lambda b: b + (swing if (b % 1) else 0); notes = []
    for rep in range(4):
        for b_, m, d in mel:
            tq = (rep * 16 + sw(b_)) * bt
            if t0 + tq < until - 0.3: notes.append((tq, d * bt * 0.9, m + mshift, 0.8))
    s0, y = whistle(notes, r_(), vib_depth=12, breath=0.04)
    M(lp(y, 6000), t0 + s0, vol, -0.15, buf)

# ============================ MUSIC ============================
# The original MORNING theme (D major, 120 bpm): a leaping, bouncy tune; 4 bars
TMEL = [(0, 69, 0.5), (0.5, 74, 0.5), (1, 78, 1), (2, 76, 0.5), (2.5, 78, 0.5), (3, 81, 1),
        (4, 79, 0.5), (4.5, 76, 0.5), (5, 74, 1), (6, 71, 0.5), (6.5, 74, 1.5),
        (8, 73, 0.5), (8.5, 76, 0.5), (9, 81, 1), (10, 79, 0.5), (10.5, 78, 0.5), (11, 76, 1),
        (12, 74, 0.5), (12.5, 78, 0.5), (13, 76, 0.5), (13.5, 73, 0.5), (14, 74, 2)]
TPROG = [(38, [62, 66, 69]), (43, [62, 67, 71]), (45, [61, 64, 67]), (38, [62, 66, 69])]
# A HOOK (0-150): pizzicato + celesta/glock lead + a whistled melody + brushes
gA = bus(); gA += tune(F(3), F(200), 120, TPROG, TMEL, "cel", 1.0, comp="pizz", kit="brush")
whistled(F(3), 120, TMEL, 0.05, 0, until=F(200), buf=gA)
mus += gA * envf([(0, 0), (3, 0.8), (124, 0.8), (127, 0), (1110, 0)])[None, :]
ev(F(3), "MUSIC A: bright bouncy MORNING theme (pizz + celesta/glock + whistle + brushes), D major 120 bpm (3-126)")
# the TIMELAPSE: a fast-forward tape-whizz of the tune (126-150): read gA accelerating 1x -> 3.2x
L = ns(F(150) - F(126)); i0 = ns(F(126)); rate = np.linspace(1.0, 3.2, L); pos = i0 + np.cumsum(rate)
wz = np.stack([np.interp(pos, np.arange(N), gA[c]) for c in range(2)]) * np.interp(np.arange(L), [0, ns(0.05), L - ns(0.15), L - 1], [0, 0.8, 0.7, 0])[None, :]
M(wz, F(126), 1.0, 0, None, "TIMELAPSE: fast-forward tape-whizz of the tune, 1x -> 3.2x (126-150)")
for i, m in enumerate([81, 86]): M(pluck(m2f(m), 0.8, r_(), 0.8, 0.7), F(48) + 0.1 * i, 0.16, 0.2, None, "'ta-da' pluck on the high mark (48)" if i == 0 else None)
M(glock(m2f(98), 0.6, r_(), 1.0), F(48.5), 0.05, 0.3)
M(brass(m2f(50), 0.22, 0.6, r_(), "soft", scoop=-60, rel=0.08), F(90), 0.18, -0.1, None, "smug trombone 'wah-WAH' UP on 'taller' (90-100)")
M(brass(m2f(57), 0.45, 0.75, r_(), "soft", scoop=-120, rel=0.15), F(90) + 0.26, 0.2, -0.1)
M(G.slide_whistle(r_(), [(0, 1500), (0.15, 1450), (0.7, 330)], 0.75), F(143), 0.12, 0.2, None, "sad sagging slide-whistle DOWN on 'gone' (143-166)")
M(pad([m2f(m) for m in (50, 57, 62, 66, 69)], F(184) - F(152), 0.5, r_(), 0.6, 0.3, 2200, 9), F(152), 0.1, 0, None, "x-ray glow swell into portal 1 (152-184)")

# B SPINE (184-444): a squishy, playful tuba + marimba bounce (F major, 104 bpm) -> grumpy F minor after GRAVITY (317)
bt = 60 / 104; t0 = F(184)
BPROG = [(41, [65, 69, 72]), (36, [64, 67, 70]), (38, [65, 69, 74]), (36, [64, 67, 72])]
BMIN = [(41, [65, 68, 72]), (36, [64, 67, 70]), (37, [65, 68, 73]), (36, [64, 67, 70])]
BMEL = [(0, 72, 0.5), (0.5, 77, 0.5), (1.5, 76, 0.5), (2, 72, 1), (3, 69, 0.5), (3.5, 70, 0.5), (4, 72, 1), (5.5, 74, 0.5), (6, 72, 0.5), (6.5, 69, 1.5)]
k = 0
while t0 + k * 4 * bt < F(398):
    tb = t0 + k * 4 * bt
    for b_, off in ((0, 0), (2, 7)):
        tq = tb + b_ * bt; bm = (BMIN if tq >= F(317) else BPROG)[k % 4][0]
        if tq < F(400): M(brass(m2f(bm - 12 + off), 0.28, 0.65, r_(), "tuba", scoop=-40, rel=0.08), tq, 0.2, 0, None,
                          "B SPINE: squishy tuba + marimba bounce, F major 104 bpm -> grumpy F minor after GRAVITY (184-400)" if k == 0 and b_ == 0 else None)
    for b_ in (1, 1.5, 3, 3.5):
        tq = tb + b_ * bt; ch = (BMIN if tq >= F(317) else BPROG)[k % 4][1]
        if tq < F(400):
            for i, m in enumerate(ch): M(vibes(m2f(m), 0.6, r_(), 0.4, damp=0.22, trem_depth=0.0), tq + 0.008 * i, 0.06, -0.3 + 0.3 * i)
    if k % 2 == 0:
        for b_, m, d in BMEL:
            if tb + b_ * bt < F(312): M(xylo(m2f(m + 12), 0.8, r_(), 0.45), tb + b_ * bt, 0.08, 0.25)
    k += 1
for j in range(23):  # the cushions say hello: 23 rising xylophone notes bottom-to-top (222-252)
    deg = [0, 2, 4, 5, 7, 9, 11][j % 7] + 12 * (j // 7)
    M(xylo(m2f(53 + deg), 0.85, r_(), 0.4), F(222) + j * (F(252) - F(222)) / 23, 0.09, -0.5 + j / 22, None, "the cushions' 'hello': 23-note rising xylophone run (222-252)" if j == 0 else None)
for i, (m, d) in enumerate([(41, 0.3), (40, 0.3), (39, 0.3), (34, 0.7)]):  # GRAVITY's grumpy motif
    M(brass(m2f(m - 12), d, 0.8, r_(), "tuba", scoop=-50, rel=0.1, fall=-0.5 if i == 3 else 0), F(322) + 0.32 * i, 0.3, 0, None, "GRAVITY's grumpy tuba motif (322-338)" if i == 0 else None)
M(brass(m2f(58), 1.42, 0.65, r_(), "horn", scoop=-40, rel=0.1, fall=-11), F(400), 0.15, 0.1, None, "the SINK: a descending trombone glissando into the cut (400-444)")
M(brass(m2f(46), 1.42, 0.6, r_(), "tuba", scoop=-40, rel=0.08, fall=-7), F(400), 0.12, -0.1)

# D NIGHT (486-651): a soft lullaby: celesta + muted strings (G major, 3/4, 80 bpm)
bt = 60 / 80; t0 = F(486)
LPROG = [(43, [55, 59, 62, 67]), (40, [55, 59, 64]), (36, [55, 60, 64]), (38, [54, 57, 62])]
LMEL = [(0, 79, 1), (1, 76, 1), (2, 74, 1), (3, 76, 2), (5, 71, 1), (6, 72, 1), (7, 74, 1), (8, 79, 1), (9, 78, 2), (11, 74, 1)]
for k in range(5):
    tb = t0 + k * 3 * bt
    if tb > F(640): break
    bm, ch = LPROG[k % 4]; dd = min(3 * bt + 0.4, F(650) - tb)
    for j, m in enumerate([bm] + ch):
        M(lp(cello(m2f(m), dd, 0.35, r_(), att=0.5, rel=0.3, vib=6), 1800), tb, 0.05, -0.4 + 0.2 * j, None, "D NIGHT: soft lullaby, celesta + muted strings, G major 3/4 (486-651)" if k == 0 and j == 0 else None)
for b_, m, d in LMEL:
    tm = t0 + b_ * bt
    if tm < F(632): M(celesta(m2f(m), 0.5, r_(), 1.6), tm, 0.11, 0.2)
for b_, m, d in LMEL[:6]:
    tm = t0 + (b_ + 12) * bt
    if tm < F(632): M(celesta(m2f(m + 12), 0.4, r_(), 1.4), tm, 0.06, 0.25)
M(pad([m2f(m) for m in (62, 67, 71, 74, 79)], F(651) - F(626), 0.5, r_(), 0.7, 0.05, 3500, 10), F(626), 0.09, 0, None, "PORTAL 2: shimmering rising swell into the moon (626-651)")
for j in range(14): M(glock(m2f(79 + [0, 2, 4, 7, 9][j % 5] + 12 * (j // 5)), 0.35, r_(), 0.8), F(628) + j * (F(648) - F(628)) / 14, 0.025, -0.5 + j / 13)
mus[:, ns(F(651)):] *= 0.0  # everything before the turn stops at 651 (tails cut with a short fade below)
mus[:, ns(F(651)) - ns(0.08):ns(F(651))] *= np.linspace(1, 0, ns(0.08))[None, :]

# E SPACE (651-866): the morning theme reborn cold + floaty: soft synth pads, a music-box celesta, a slow weightless pulse
bt = 60 / 72; t0 = F(651)
SPROG = [(38, [62, 69, 73, 76]), (43, [62, 66, 69, 73]), (40, [64, 67, 71, 74]), (45, [64, 69, 73, 76])]
for k in range(4):
    tb = t0 + k * 2 * bt
    bm, ch = SPROG[k % 4]; dd = min(2 * bt + 1.0, F(868) - tb)
    M(pad([m2f(m) for m in ch], dd, 0.5, r_(), 0.5 if k else 0.06, 0.8, 1500, 12), tb, 0.12, 0, None,
      "E THE TURN (651): the theme reborn cold + floaty: synth pads, music-box celesta, slow weightless pulse (651-866)" if k == 0 else None)
    for b_ in (0, 1):
        M(sub_bass(m2f(bm), bt * 0.8, 0.5, 0.3), tb + b_ * bt, 0.12, 0)
for b_, m, d in TMEL:  # same contour, half speed, lydian (G -> G#)
    mm = m + (1 if m % 12 == 7 else 0); tm = t0 + 0.05 + (b_ / 2) * bt
    if tm < F(858): M(musicbox(m2f(mm + 12), 0.55, r_(), 2.0), tm, 0.09, 0.25); M(celesta(m2f(mm), 0.4, r_(), 1.6), tm + 0.012, 0.05, -0.25)
M(choir([62, 66, 69], F(822) - F(800), r_(), "a", 0.25, 0.35), F(800), 0.05, 0, None, "the STRETCH: a long happy 'ahh' swell, synthetic formant tones rising (800-822)")
for i, m in enumerate([86, 93]): M(G.ding(r_(), m2f(m), 1.0, 1.4), F([823, 840][i]), 0.09, 0.2, None, "bright 'DING' on 'five' (823) / '+5 cm' (840)" if i == 0 else None)

# F HOME + BUTTON (884-1110): the morning theme returns warmer (vibes + whistle + walking bass + strings)
gF = tune(F(884), F(1080), 120, TPROG, TMEL, "vibes", 0.95, comp="walk", kit="brush", lead_v=0.9)
whistled(F(884), 120, TMEL, 0.045, 0, until=F(1076), buf=gF)
for k in range(4):
    bm, ch = TPROG[k]; tb = F(884) + k * 2.0
    for j, m in enumerate(ch): M(cello(m2f(m - 12), 2.0, 0.4, r_(), att=0.4, rel=0.5, vib=8), tb, 0.035, -0.4 + 0.3 * j, gF)
mus += gF * envf([(0, 0), (884, 0), (890, 0.85), (1074, 0.85), (1082, 0), (1110, 0)])[None, :]
ev(F(884), "MUSIC F: the morning theme returns warmer (vibes + whistle + walking bass + strings), D major (884-1080)")
for i, m in enumerate([74, 78, 81, 86]): M(pluck(m2f(m), 0.8, r_(), 1.0, 0.7), F(1050) + 0.07 * i, 0.13, 0.2, None, "'ta-da' sting (1050)" if i == 0 else None)
M(cymbal(0.4, r_(), 1.2, 1.2), F(1050), 0.03, 0.3)
for i, m in enumerate([50, 57, 62, 66, 69, 73, 76, 81]):
    x = fm_bell(m2f(m), F(1108) - F(1080) - 0.02 * i, 0.5, 1.0, 1.2, 0.25, 1.4)
    x = x * np.interp(np.arange(len(x)), [0, len(x) - ns(0.4), len(x)], [1, 1, 0])
    M(x, F(1080) + 0.02 * i, 0.09, -0.45 + 0.13 * i, None, "the last warm Dmaj9 chord, out by 1108" if i == 0 else None)
for j, m in enumerate([50, 57, 66, 69]):
    M(cello(m2f(m), F(1106) - F(1080), 0.45, r_(), att=0.3, rel=0.5, vib=8), F(1080), 0.04, -0.3 + 0.2 * j)

# ============================ SFX 0-444 ============================
S(add(G.boink(r_(), 420), at(0.6 * glock(m2f(96), 0.7, r_(), 0.6), 0.06)), F(5), 0.1, 0, "the eyes POP: comic 'boing-ping' (5-9)")
S(G.boing(r_(), 200, 0.9), F(12), 0.2, 0, "the SPRING out of bed: springy 'BOIOING' (12-30)")
S(G.whoosh(0.5, r_(), 0.15, 400, 2500, 0.9, 0.12, 0.3), F(12), 0.1, -0.3, "duvet whoosh (12)")
S(add(thump(r_(), 150, 70, 1.0, 0.25, 0.05), at(0.3 * G.creak(0.25, r_(), 80, 120), 0.02)), F(30), 0.13, 0.2, "landing thump against the casing (30)")
S(pencil(r_(), 4, F(48) - F(40)), F(40), 0.08, 0.3, "pencil scribble on the casing (40-48)")
S(G.whoosh(0.5, r_(), 0.4, 600, 4000, 0.7, 0.08, 0.3), F(72), 0.09, 0, "magnifier 'zoom-in' swish (72)")
S(G.ding(r_(), m2f(91), 1.0, 0.9), F(80), 0.05, 0.3, "tiny 'ding' on '1 cm' (80)")
nt = 0; tm = F(126)
while tm < F(150):
    S(G.clock_tick(r_(), nt % 2 == 1, 1.0), tm, 0.05, -0.4, "TIMELAPSE: clock ticks rattling (126-150)" if nt == 0 else None); nt += 1; tm += 0.16 - 0.1 * (tm - F(126)) / (F(150) - F(126))
S(nz_burst(r_(), 0.25, 500, 3000, 0.01, 0.06), F(142), 0.05, 0, "tiny 'poof' as '1 cm' vanishes (142)")
S(deflate(r_(), 0.7), F(144), 0.09, -0.1, "deflating balloon 'pfffff' as BEAN sags on 'gone' (144-165)")
S(G.switch_click(r_()), F(148), 0.06, 0.5, "lamp click (148)")
S(G.xray_vwoom(r_(), 0.6), F(150), 0.1, 0, "PORTAL 1: x-ray 'vwooom' hum (150-168)")
S(G.whoosh(F(182) - F(158), r_(), F(178) - F(158), 150, 1100, 1.0, 0.1, 0.2), F(158), 0.14, 0, "warm whoosh INTO the x-ray disc (158-182)")
S(add(bloop(260, 700, 0.2, 1.0, 0.07, 0.2), at(0.5 * jelly_squeak(r_(), 400, 700, 0.18), 0.03)), F(182), 0.1, 0, "jelly 'bloop' at the dissolve (182)")
for i, tq in enumerate([196, 212]): S(jelly_squeak(r_(), 380 + 60 * i, 640 + 60 * i, 0.2), F(tq), 0.04, -0.3 + 0.6 * i, "cushions jiggling: squishy jelly squeaks (196-256)" if i == 0 else None)
S(add(G.boing(r_(), 110, 0.7), 0.7 * jelly_squeak(r_(), 450, 300, 0.3)), F(238), 0.12, 0, "jelly 'boing-oing' wobble on 'squishy' (238)")
for i, tq in enumerate([243, 248, 254]): S(jelly_squeak(r_(), 500 + 90 * i, 800 + 90 * i, 0.16), F(tq), 0.05, [-0.4, 0.4, 0][i])
soft_whoosh(268, 290, 0.08, 0, "glide up the tower: soft rising whoosh (268-290)", 200, 1400)
S(G.slide_whistle(r_(), [(0, 2400), (0.25, 2300), (F(317) - F(304) - 0.02, 420)], F(317) - F(304)), F(304), 0.08, 0, "GRAVITY: falling whistle (304-317)")
S(add(G.giant_squish(r_()), 0.8 * thump(r_(), 90, 32, 1.0, 0.8, 0.2)), F(317), 0.3, 0, "GRAVITY's heavy PLOP: huge cartoon THUD + jelly squish (317)")
S(G.creak(0.6, r_(), 40, 70, scale=1.3), F(319), 0.08, 0.2, "tower creak (319)")
S(lp(G.hm(r_(), 120, 0.4), 1500), F(326), 0.04, 0.2, "GRAVITY's grumpy 'hmph', formant-synth (326)")
S(add(G.balloon_stretch(F(352) - F(328), r_()), 0.7 * G.hose_squish(r_(), 0.6)), F(328), 0.09, 0, "the SQUEEZE: creaking + groaning jelly, squeaky strain (328-352)")
for i, tq in enumerate([333, 341, 348]): S(jelly_squeak(r_(), 700 - 80 * i, 500 - 80 * i, 0.25), F(tq), 0.04, -0.4 + 0.4 * i)
for i, tq in enumerate([378, 384, 392]): S(G.splort(r_(), 0.35), F(tq), 0.05, [-0.5, 0.5, -0.2][i], "the LEAK: little squirts (378-392)" if i == 0 else None)
for j, m in enumerate([84, 81, 79, 76, 74, 72, 69, 67, 72, 76, 79]):  # drippy plip-plop notes (pentatonic, wandering down)
    tq = F(386) + j * 0.115 + 0.02 * (j % 3)
    S(add(bloop(m2f(m) * 0.7, m2f(m) * 1.2, 0.1, 1.0, 0.025, 0.05), at(0.3 * G.plip(r_()), 0.01)), tq, 0.05, -0.6 + 0.12 * j, "drippy 'plip-plop' notes (386-426)" if j == 0 else None)
for i, tq in enumerate([405, 418]): S(G.splat(r_()), F(tq), 0.03, [0.4, -0.4][i], "little splats (405, 418)" if i == 0 else None)
S(G.creak(1.3, r_(), 70, 30, scale=1.2), F(402), 0.06, 0.2, "the tower creaking down (402-442)")

# ============================ AMBIENCE ============================
dawn = bus(); nd = ns(F(190)); x = G.room_tone(nd / SR + 0.1, r_(), 1.0)[:, :nd]; x = x / (np.std(x) * 6 + 1e-9)
b1 = nrm(G.bird_chirps(nd / SR, r_(), 0.6, "sparrow"))[:nd]; b2 = nrm(G.lark(nd / SR, r_(), 0.3))[:nd]
tl = np.arange(nd) / SR; be = np.interp(tl, [0, F(130), F(146), 99], [1, 1, 0, 0]); ce = np.interp(tl, [0, F(134), F(150), 99], [0, 0, 1, 1])
x[1] += 0.12 * b1 * be; x[0] += 0.04 * b1 * be; x[0] += 0.07 * b2 * be; x[1] += 0.03 * b2 * be
x += 0.05 * (nrm(milk_float(nd / SR, r_()))[:nd] * be)[None, :]
cr = nrm(G.crickets(nd / SR, r_(), 3))[:nd]; x[0] += 0.05 * cr * ce; x[1] += 0.035 * np.roll(cr, 3000) * ce
place(dawn, fades(x, 0.05, 0.3), 0)
amb += dawn * envf([(0, 0.7), (6, 1), (172, 1), (188, 0), (1110, 0)])[None, :]
ev(0, "AMB: dawn bedroom: birdsong outside (sparrows + a lark), soft room tone, a distant milk-float hum (0-130)")
ev(F(134), "AMB: timelapse: birdsong -> evening crickets (130-150)")
spine = bus(); nc = ns(F(446) - F(176)); cb = np.zeros((2, nc))
wet = lp(colored(nc, r_(), 1.6), 450); cb += np.stack([wet, np.roll(wet, 4000)]) / (np.std(wet) * 6 + 1e-9)
cb += lp(G.heartbeat(nc / SR, r_(), 58), 250)[None, :nc] * 0.2
for k in range(14):
    d_ = nrm(G.drip(r_(), float(R.uniform(500, 1100)))); i = ns(float(R.uniform(0.2, nc / SR - 0.8))); pc = int(k % 2)
    cb[pc, i:i + len(d_)] += 0.05 * d_[:nc - i]; cb[1 - pc, i:i + len(d_)] += 0.02 * d_[:nc - i]
place(spine, fades(cb, 0.2, 0.01), F(176))
amb += spine * envf([(0, 0), (176, 0), (190, 1), (1110, 1)])[None, :]
ev(F(182), "AMB: the SPINE cavern: warm wet room tone, far heartbeat thump, soft drips (182-445)")
night = bus(); nn = ns(F(662) - F(481)); x = G.breeze(nn / SR, r_(), 0.6, 0.15, 700)[:, :nn]; x = x / (np.std(x) * 6 + 1e-9)
cr = nrm(G.crickets(nn / SR, r_(), 4))[:nn]; x[0] += 0.07 * cr; x[1] += 0.05 * np.roll(cr, 2400)
place(x, pan(nrm(lp(G.owl(r_(), 360), 1400)) * 0.04, -0.6), 2.2)
place(night, fades(x, 0.02, 0.1), F(481))
amb += night * envf([(0, 0), (481, 0), (492, 1), (644, 1), (652, 0.3), (660, 0), (1110, 0)])[None, :]
ev(F(481), "AMB: NIGHT: crickets + a soft breeze in the curtains + a far owl (481-652)")
space = bus(); n_s = ns(F(880) - F(644)); x = G.server_hum(n_s / SR, r_())[:, :n_s]; x = x / (np.std(x) * 7 + 1e-9)
x[1] += 0.05 * nrm(beeps(n_s / SR, r_(), 1.6))[:n_s]; x[0] += 0.03 * nrm(beeps(n_s / SR, r_(), 2.3))[:n_s]
th_ = np.arange(n_s) / SR; x += (0.03 * (np.sin(TAU * 55 * th_) + 0.5 * np.sin(TAU * 110 * th_)))[None, :]
place(space, fades(x, 0.2, 0.05), F(644))
amb += space * envf([(0, 0), (644, 0), (654, 1), (862, 1), (876, 0), (1110, 0)])[None, :]
ev(F(646), "AMB: SPACE: low station hum, fans, soft beeps + relay ticks (646-876)")
gar = bus(); ng = ns(F(1110) - F(878)); x = G.breeze(ng / SR, r_(), 0.5, 0.2, 1200)[:, :ng]; x = x / (np.std(x) * 7 + 1e-9)
b1 = nrm(G.bird_chirps(ng / SR, r_(), 0.7, "sparrow"))[:ng]; b2 = nrm(G.bird_chirps(ng / SR, r_(), 0.3, "blackbird"))[:ng]
x[0] += 0.11 * b1; x[1] += 0.05 * b1; x[1] += 0.08 * b2; x[1] += 0.03 * nrm(sprinkler(ng / SR, r_()))[:ng]
for tq in (2.2, 2.45, 5.9): place(x, pan(0.035 * nrm(dog_woof(r_())), 0.7), tq)
place(gar, fades(x, 0.05, 0.2), F(878))
amb += gar * envf([(0, 0), (878, 0), (884, 1), (1110, 1)])[None, :]
ev(F(880), "AMB: the dawn GARDEN: birds, a sprinkler-ish hiss, a far dog (880-1110)")

# ============================ THE HARD CUT 445 + THE PEAK ============================
for b_ in (mus, amb, sfx): cut_window(b_, F(445), F(482))
ev(F(445), "HARD CUT 445: music, ambience and sfx cut dead")
dP = 1.3; nP = ns(dP); tP = np.arange(nP) / SR; bw = np.zeros(nP)
for m in (34, 41, 46, 50, 53, 58, 62, 65):
    b = brass(m2f(m), 0.75, 0.95, r_(), "tuba" if m < 45 else "horn", scoop=-90, rel=0.25, fall=-1.5)[:nP]
    bw[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
orch = add(thump(r_(), 110, 38, 1.0, 1.2, 0.25), 0.7 * timpani(m2f(34), 0.9, r_(), 1.2), 0.6 * cymbal(0.9, r_(), 1.6, 1.1))
for m in (58, 65, 70, 74): orch = add(orch, 0.25 * nrm(cello(m2f(m), 0.35, 0.9, r_(), att=0.01, rel=0.2, accent=1.0)))
bw += nrm(orch)[:nP] * 0.8
bw = np.tanh(1.5 * nrm(bw)) * np.interp(tP, [0, 0.4, 0.9, dP], [1, 0.7, 0.2, 0])
H(widen(bw, r_(), 13, 0.9), F(445), 0.55, 0, "THE PEAK STING: huge pop-art brass 'BWAAMP!' + orchestra hit + cymbal crash (445)")
H(widen(accordion_squish(r_(), F(462) - F(445) + 0.1), r_(), 9, 0.6), F(445.5), 0.85, 0, "ACCORDION SQUISH: wheezy squeezebox chord bending DOWN, bellows collapsing (445-462)")
H(squeaky_toy(r_()), F(447), 0.3, 0.25, "squeaky-toy 'EEEK' (447-460)")
H(brass(m2f(29), 0.6, 0.95, r_(), "tuba", scoop=-70, rel=0.2, fall=-3), F(452), 0.5, 0, "low tuba 'bwomp' as GRAVITY settles (452)")
H(widen(accordion_squish(r_(), 0.55), r_(), 9, 0.6), F(460), 0.5, -0.1, "the BLOOM after 'shrink': a second wheezier squish (460-474)")
H(cymbal(0.7, r_(), 1.2, 1.0), F(460), 0.12, 0.3)
H(bellows_breath(r_(), F(473) - F(462)), F(462), 0.45, 0, "wheezy bellows breath (462-472)")
S(G.switch_click(r_()), F(474), 0.12, 0.2, "LIGHT SWITCH 'CLICK' (474)")
S(G.power_down(r_(), 0.12, 120, 40), F(474), 0.025, 0, "the room hum dies (474-478)")
S(lp(G.yawn(r_(), 0.6, 0.85, 1.4), 2400), F(490), 0.03, -0.3, "a big sleepy yawn, formant-synth (490-504)")

# ============================ SFX 481-1110 ============================
S(add(G.flump(r_()), at(0.4 * nz_burst(r_(), 0.3, 300, 2000, 0.02, 0.08), 0.02)), F(506), 0.13, 0, "the FLOP: cosy 'flump' onto the bed (506)")
S(G.creak(0.35, r_(), 60, 90, scale=0.9), F(513), 0.05, 0.3, "bedspring creak (513)")
S(blip(1400, 1900, 0.08, 1.0, 0, 0.2), F(535), 0.04, 0.4, "x-ray inset pops up: a soft 'blip' (535)")
for i, tq in enumerate([558, 565, 572]):
    S(G.slurp(r_(), 0.3), F(tq), 0.09, 0.3 - 0.2 * i, "the SLURP: three comic straw SLURPS + gulps (558-580)" if i == 0 else None)
    S(G.gulp(r_(), 1.2), F(tq) + 0.2, 0.04, 0.3 - 0.2 * i)
for j in range(9): S(bloop(260 * 2 ** (j / 7), 700 * 2 ** (j / 7), 0.1, 1.0, 0.03, 0.15), F(580) + j * 0.07, 0.04, -0.4 + 0.1 * j, "the PLUMP: rising bubbly bloops (580-600)" if j == 0 else None)
S(G.boing(r_(), 130, 1.0), F(617), 0.22, 0, "'BOING': big spring BOING (617)")
S(G.boing(r_(), 420, 0.5), F(618), 0.06, 0.4, "bedsprings (618)")
S(pluck(m2f(86), 0.9, r_(), 0.5, 0.8), F(620), 0.08, 0.5, "toe-wiggle pluck (620)")
S(G.whoosh(F(648) - F(626), r_(), F(646) - F(626), 200, 3000, 1.0, 0.08, 0.3), F(626), 0.08, 0, "rising whoosh into the moon (626-646)")
S(lp(thump(r_(), 90, 50, 1.0, 0.6, 0.15), 600), F(646), 0.08, 0, "soft 'whum' at the dissolve (646)")
S(sweep_pan(G.whoosh(F(730) - F(696), r_(), 0.5, 250, 1400, 0.9, 0.4, 0.1), -0.6, 0.6), F(696), 0.06, 0, "the somersault: a slow looping whoosh (696-730)")
S(sweep_pan(G.whoosh(0.6, r_(), 0.3, 300, 1500, 0.9, 0.2, 0.1), 0.6, -0.4), F(716), 0.04, 0)
for i, tq in enumerate([732, 748, 763]): S(G.woodblock(r_(), [520, 470, 560][i], 1.0, 0.2), F(tq), 0.05, 0.3 - 0.2 * i, "OUT OF OFFICE sign: gentle wooden 'tonk' tumbling (732-763)" if i == 0 else None)
for i, m in enumerate([81, 77]): S(fm_bell(m2f(m), 0.9, 0.6, 3.0, 1.3, 0.15, 0.6), F(740) + 0.28 * i, 0.07, 0.2, "cheeky two-note doorbell (740)" if i == 0 else None)
soft_whoosh(772, 792, 0.06, 0.2, "glide: soft whoosh (772-792)")
S(G.creak(0.55, r_(), 50, 140, scale=0.8), F(801), 0.05, -0.2, "creaky 'stretch' squeak (801-818)")
S(squeak(r_(), 700, 1500, 0.35, 1.0, 20), F(812), 0.03, -0.2)
S(G.boing(r_(), 300, 0.45), F(807), 0.05, 0.2, "little spine 'boing' (807)")
S(ratchet(r_(), F(840) - F(816)), F(816), 0.06, 0.4, "the TAPE: ratcheting 'zzzip' climbing (816-840)")
S(G.whoosh(F(878) - F(862), r_(), F(876) - F(862), 200, 3500, 1.1, 0.05, 0.4), F(862), 0.15, 0, "the CLOUD WIPE: big rising airy whoosh (862-878)")
S(G.rumble(F(894) - F(878), r_(), False), F(878.5), 0.07, 0, "soft re-entry rumble (878-894)")
S(G.flag_flutter(F(906) - F(880), r_()), F(880), 0.05, 0.2, "PARACHUTE: canvas flutter (880-906)")
S(G.creak(0.5, r_(), 40, 70, scale=0.7), F(888), 0.03, -0.3, "creaking lines (888)")
S(G.slide_whistle(r_(), [(0, 1700), (0.7, 900)], F(906) - F(882)), F(882), 0.06, 0.3, "descending 'wheee' whistle (882-906)")
S(G.splash_big(r_()), F(906), 0.2, 0.1, "the SPLASH: a big cartoon splash (906)")
S(G.water_bed(F(932) - F(908), r_(), 0.6, 1.4), F(908), 0.05, 0.1, "the pool sloshing (908-932)")
S(add(G.clank(r_(), 420, 1.0), at(bloop(300, 900, 0.15, 1.0, 0.04), 0.12)), F(912), 0.08, 0.2, "hatch 'clunk-pop' (912)")
for i in range(5): S(add(lp(nz_burst(r_(), 0.12, 200, 1800, 0.01, 0.03), 2000), 0.6 * bloop(180, 320, 0.1, 1.0, 0.03, 0.1)), F(918) + i * 0.3, 0.03, 0.2 - 0.1 * i, "squelchy wet footsteps (918-934)" if i == 0 else None)
S(G.slide_whistle(r_(), [(0, 2200), (F(940) - F(934) - 0.02, 700)], F(940) - F(934)), F(934), 0.06, 0, "the BOOP: falling whistle (934-940)")
S(add(G.boink(r_(), 160, 1.0), 0.8 * thump(r_(), 160, 70, 1.0, 0.2, 0.05)), F(940), 0.14, 0, "a rubbery 'BOOP' (940)")
S(deflate(r_(), F(956) - F(944), 1300, 380), F(944), 0.06, 0.1, "a deflating squeak (944-956)")
soft_whoosh(962, 986, 0.06, -0.2, "the glide: a soft whoosh (962-986)")
for i, m in enumerate([74, 79, 83]): S(pluck(m2f(m), 0.7, r_(), 0.6, 0.6), F(999) + 0.09 * i, 0.06, 0.2, "'tall?': a hopeful rising pluck (999)" if i == 0 else None)
S(G.creak(0.3, r_(), 90, 140, scale=0.6), F(1002), 0.025, -0.3, "a tiptoe creak (1002)")
S(pencil(r_(), 5, F(1050) - F(1040)), F(1040), 0.08, 0.3, "the pencil scribble (1040-1050)")
S(add(G.chomp(r_()), 0.6 * G.crackle(r_(), 0.3, 500, (1500, 8000))), F(1062), 0.12, 0, "the toast CRUNCH (1062)")
S(glock(m2f(100), 0.6, r_(), 0.7), F(1090), 0.05, 0.3, "the wink 'ting' (1090)")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.35, 13, hf=1.6); IR_CAVE = make_ir(1.3, 29, hf=0.8); IR_SPACE = make_ir(2.0, 7, hf=1.1)
cavew = envf([(0, 0), (176, 0), (190, 1), (444.9, 1), (445, 0), (1110, 0)])[None, :]
spw = envf([(0, 0), (646, 0), (651, 1), (862, 1), (878, 0), (1110, 0)])[None, :]
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N] + 0.2 * convolve_st(mus * spw, IR_SPACE)[:, :N]
sfx = sfx + 0.08 * convolve_st(sfx, IR_ROOM)[:, :N] + 0.18 * convolve_st(sfx * cavew, IR_CAVE)[:, :N]
hit = hit + 0.08 * convolve_st(hit, IR_MUS)[:, :N]
amb = amb + 0.12 * convolve_st(amb * cavew, IR_CAVE)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb = trim(mus), trim(sfx), trim(hit), trim(amb)
for b_ in (mus, amb, sfx): b_[:, ns(F(445)):ns(F(473.8))] = 0.0                # no tails across the 445 hard cut
for b_ in (mus, amb): b_[:, ns(F(445)):ns(F(481))] = 0.0
hit[:, :ns(F(445))] = 0.0
for b_ in (mus, sfx, amb, hit):                                              # the lights-out: near silence 478-481
    i0, i1 = ns(F(478)), ns(F(481)); b_[:, i0 - ns(0.06):i0] *= np.linspace(1, 0, ns(0.06))[None, :]; b_[:, i0:i1] = 0.0
    b_[:, i1:i1 + ns(0.05)] *= np.linspace(0, 1, ns(0.05))[None, :]
hit[:, ns(F(481)):] = 0.0
for b_ in (mus, sfx, amb):                                                    # the cloud cut 878: a breath of silence
    i0, i1 = ns(F(877.5)), ns(F(878.5)); b_[:, i0 - ns(0.04):i0] *= np.linspace(1, 0, ns(0.04))[None, :]; b_[:, i0:i1] = 0.0
    b_[:, i1:i1 + ns(0.04)] *= np.linspace(0, 1, ns(0.04))[None, :]
for b_ in (mus, sfx, amb, hit): b_[:, -ns(0.15):] *= np.linspace(1, 0, ns(0.15))[None, :] ** 2
ev(F(478), "near-silence 478-481 (lights out), the night fades up 481-492")
ev(F(877.5), "breath of silence at the cloud cut (878)")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.5)); SFX_T = float(os.environ.get("SFX_T", -22.5))
HIT_T = float(os.environ.get("HIT_T", -6.0)); AMB_T = float(os.environ.get("AMB_T", -29.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-7.0 * duck) / 20), 4.0)
raw = v + hp(m + s + hm + a, 25)
def limit(x): return limiter(x, -1.4, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
tail_n = ns(0.06); mix[:, -tail_n:] *= np.linspace(1, 0, tail_n)[None, :] ** 2
mix = fades(mix, 0.002, 0.01)
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.01), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at", round(int(np.argmax(mm)) * 0.1, 2), "s")
for a_, b_ in ((445, 460), (460, 474)):
    pk = slice(ns(F(a_)), ns(F(b_))); gg = 10 ** (gain / 20)
    print(f"PEAK {a_}-{b_}: voice {integrated(v[:, pk] * gg):.1f}  hit {integrated(hm[:, pk] * gg):.1f} LUFS")
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
