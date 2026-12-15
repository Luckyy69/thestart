# Sound for "Dreams" (DreamsShort), Bean Stories: 22.6333 s (679 frames @ 30 fps), 48 kHz stereo, N = 1086400.
# Adapted from past-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app sound, no real song, lullaby, jingle, ident, cartoon score or game-show cue). No sfx_gen voice functions.
# Cues keyed off /home/user/lookmatch/DREAMS_BRIEF.md (AUDIO) + src/videos/dreams/story.ts (CUTS 245/526, PAUSE 209-252, BUBBLE_IN,
# projectorAt, recAt, saveSwitchAt, savedBoxAt, alarmAt, wakeAt, insertAt, endAt, loop 640-679) + ../voice/words.json.
# THE SCORE: an ORIGINAL dreamy music-box lullaby in G major at 74.23 BPM, EXACTLY 28 beats per loop (beat b at b * 38800 samples):
# music box / celesta motif over warm pads + a slow sub pulse + harp sparkle; THE DREAM CINEMA (245-526) turns into a COSY CINEMA GROOVE
# (brushes, walking upright bass, muted e-piano comping, the motif on top; same key, same tempo).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, celesta, sub_bass, musicbox, brush, fm_bell, cymbal)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 679
DUR = TOTAL / FPS; N = 1086400
assert TOTAL * SR // FPS == N == 1086400 and abs(DUR - 679 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 28
assert N % NB == 0 and N // NB == 38800
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 679)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 245, 526, 679]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry-ish, frame-0 hit + key impacts, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, split=False):
    x = np.asarray(x, float)
    if norm: x = x / (np.abs(x).max() + 1e-12)
    x = pan(x, p) if x.ndim == 1 else x
    if split:   # a sound that runs across a hard cut: placed in every section it touches
        for i in range(LAST + 1): place(B[(i, kind)], x, t - F(CUTS[i]), g)
    else:
        i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def S(x, t, g=1.0, p=0.0, name=None, split=False): put("s", x, t, g, p, name, split=split)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None, split=False): put("k", x, t, g, p, ("STING: " + name) if name else None, split=split)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def norm2(x): return x / (np.abs(x).max() + 1e-9)
def band(n, r, fc, width=0.8, slope=0.4):
    """noise through a moving gaussian band (fc: T -> Hz)"""
    return shape(colored(n, r, slope), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / width) ** 2), 512, 128)[:n]

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def tri_synth(pts, d, cut=1200, vib=0.0, vib_rate=5.5, trem=0.0):
    """a soft filtered-triangle synth glide (NOT a voice). pts = [(t, Hz)]"""
    t = tt(d); f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + vib * np.sin(TAU * vib_rate * t)); ph = phase(f)
    y = sum(((-1) ** k) * np.sin((2 * k + 1) * ph) / (2 * k + 1) ** 2 for k in range(7))
    y = lp(y, cut)
    if trem: y = y * (0.55 + 0.45 * np.sin(TAU * trem * t))
    return fades(y * np.sin(np.pi * t / d) ** 0.6, 0.01, 0.05)
def blip_note(f0, f1, d, g=1.0):
    """a tiny soft square-ish blip gliding f0 -> f1"""
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 3000) * np.exp(-t / (d * 0.8)) * g, 0.003, 0.02)
def spring(r, f0=520, d=0.45, wob=14, up=0.0):
    """a springy 'boing-oing' synth wobble"""
    t = tt(d); f = f0 * (1 + up * np.clip(t / d, 0, 1)) * (1 + 0.28 * np.exp(-t / (d * 0.4)) * np.sin(TAU * wob * t)); ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2 * ph + 0.5) + 0.12 * np.sin(3.01 * ph)
    return fades(y * np.exp(-t / (d * 0.35)) * np.clip(t / 0.004, 0, 1), 0.001, 0.04)
def fwip(r): return add(nrm(G.whoosh(0.18, r, 0.05, 1200, 4000, 0.7, 0.06, 0.3)), 0.5 * nrm(G.bloop(900, 400, 0.12, 1.0, 0.04, 0.1)))
def soft_whoosh(r, d=0.6): return G.whoosh(d, r, d * 0.5, 250, 1400, 0.9, 0.15, 0.15)
def whp(r, d, g=1.0): return fades(nrm(soft_whoosh(r, d)), 0.01, 0.05) * g
def glassy(r, d=0.5, f0=700, f1=2600):
    """a glassy 'shwoom': a rising band of noise + soft inharmonic partials"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.5, 0.3)
    f = f0 * (f1 / f0) ** u; ph = phase(f)
    tone = np.sin(ph) + 0.4 * np.sin(2.76 * ph) + 0.2 * np.sin(5.4 * ph)
    return fades((nrm(z) + 0.35 * tone) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.2, 0.01, 0.04)
def twinkles(r, d=0.6, k=6, lo=88, hi=100):
    y = np.zeros(ns(d + 0.7))
    for j in range(k): G._place_mono(y, celesta(m2f(int(r.integers(lo, hi))), float(r.uniform(0.3, 0.7)), r, 0.6), float(r.uniform(0, d)))
    return y
def tblock(r, f=520, g=1.0):
    """a temple block: a round hollow wooden knock"""
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def clunk(r, big=1.0):
    """a chunky heavy mechanical 'KA-CHUNK' (two transients + a low body)"""
    y = add(nrm(G.switch_click(r)) * 0.5, at(nrm(modal(0.3, [(140, 1.0, 0.05), (380, 0.6, 0.03), (900, 0.3, 0.012)], r)), 0.03),
            at(0.9 * big * nrm(thump(r, 120, 45, 1.0, 0.4, 0.08)), 0.03), at(0.4 * nrm(G.switch_click(r)), 0.045))
    return fades(y, 0.0003, 0.05)
def scale_run(ms, d, inst, vel=0.5, dur=0.8):
    y = np.zeros(ns(d + dur + 0.1))
    for j, m in enumerate(ms): G._place_mono(y, inst(m, vel, dur), d * j / max(1, len(ms)))
    return y

# ============================ DREAMS KIT (own synthesis) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (global grid, frame 0 = beat 0)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def steps(b0, b1, s):
    k0 = int(np.ceil(b0 / s - 1e-9)); k1 = int(np.ceil(b1 / s - 1e-9))
    return [k * s for k in range(k0, k1)]
def near(x, y): return abs(x - y) < 1e-6

@lru_cache(maxsize=None)
def mb(m, vel=0.6, dur=1.6):
    return musicbox(m2f(m), vel, rng(int(m * 31 + vel * 100)), dur)
@lru_cache(maxsize=None)
def cel(m, vel=0.6, dur=1.4):
    return celesta(m2f(m), vel, rng(int(m * 37 + vel * 100)), dur)
@lru_cache(maxsize=None)
def hrp(m, vel=0.6, dur=1.6):
    return G.harp(m2f(m), vel, rng(int(m * 41 + vel * 100)), dur)
@lru_cache(maxsize=None)
def gl(m, vel=0.6, dur=0.9):
    return glock(m2f(m), vel, rng(int(m * 53 + vel * 100)), dur)
@lru_cache(maxsize=None)
def ep(m, vel=0.6, dur=1.0):
    """a soft muted electric piano (FM tine, gentle tremolo, darker)"""
    f = m2f(m); t = tt(dur)
    I = 0.2 + 1.1 * vel * np.exp(-t / 0.18)
    y = np.sin(TAU * f * t + I * np.sin(TAU * f * t)) * np.exp(-t / (0.9 * (262 / f) ** 0.35))
    y += 0.15 * vel * np.sin(TAU * f * 7.0 * t) * np.exp(-t / 0.01) + 0.1 * np.sin(TAU * 2 * f * t) * np.exp(-t / 0.2)
    y *= np.clip(t / 0.002, 0, 1) * (1 - 0.1 * (0.5 + 0.5 * np.sin(TAU * 4.2 * t)))
    return fades(lp(y * vel, 3200), 0.001, 0.06)
@lru_cache(maxsize=None)
def ub(m, vel=0.8, dur=0.7):
    """the UPRIGHT BASS: a plucked string, warm + woody"""
    y = G.ubass(m2f(m), vel, rng(int(m * 13 + 5)), dur)
    return fades(lp(y, 1600), 0.001, 0.04)
@lru_cache(maxsize=None)
def sbass(m, dur=1.0, vel=0.6):
    return sub_bass(m2f(m), dur, vel, 0.25)
@lru_cache(maxsize=None)
def pizz(m, vel=0.6):
    """a cheeky pizzicato-ish pluck"""
    y = pluck(m2f(m), vel, rng(int(m * 3 + 1)), 0.35, 0.6, 0.12)
    return fades(lp(y, 4500) * np.exp(-np.arange(len(y)) / SR / 0.08), 0.0005, 0.03)
@lru_cache(maxsize=None)
def br(seed=1, vel=0.5, swish=False): return brush(vel, rng(seed), 0.35 if not swish else 0.3, swish)
@lru_cache(maxsize=None)
def tom(f=180, seed=1): return fades(add(nrm(thump(rng(seed), f * 1.4, f, 1.0, 0.25, 0.07)), 0.2 * lp(rng(seed + 1).standard_normal(ns(0.25)), 2500) * np.exp(-tt(0.25) / 0.01)), 0.0005, 0.03)
def ep_chord(ms, vel=0.5, dur=0.6, spread=0.0):
    y = np.zeros(ns(dur + spread * len(ms)) + 10)
    for j, m in enumerate(ms):
        x = ep(m, vel, dur); i = ns(spread * j); y[i:i + len(x)] += x
    return y
def stall_chord(ms, d, r):
    """THE MEME: a held 'dazed' chord, soft saw-ish voices with a slow seasick wobble, low-passed"""
    t = tt(d); u = t / d
    wob = 1 + 0.006 * np.sin(TAU * 1.7 * t) + 0.002 * np.sin(TAU * 5.3 * t)
    y = np.zeros(len(t))
    for j, m in enumerate(ms):
        ph = phase(m2f(m) * wob * (1 + 0.002 * (j - 1)))
        y += sum(np.sin(k * ph + j) / k ** 1.6 for k in range(1, 7))
    y = lp(y, 1300) * np.clip(t / 0.05, 0, 1) * (1 - 0.15 * u)
    return fades(y, 0.01, 0.08)
def P(buf, ms, b0, b1, vel=0.12, att=0.6, rel=0.8, warm=1000, g=0.6):
    d = max(0.1, (b1 - b0) * BEAT_SEC)
    C(buf, pad([m2f(x) for x in ms], d, vel, r_(), att=min(att, 0.8 * d), rel=rel, warm=warm), b0, g)
def lead(buf, notes, b0, inst=mb, g=0.3, p=-0.1, frm=None, until=None, oct_=0, dbl=0.0):
    for b, d, m in notes:
        if until is not None and b0 + b >= until - 1e-6: continue
        if frm is not None and b0 + b < frm - 1e-6: continue
        C(buf, inst(m + oct_, 0.6, max(0.9, d * BEAT_SEC * 1.6)), b0 + b, g, p)
        if dbl: C(buf, cel(m + oct_ + 12, 0.4, 0.9), b0 + b, g * dbl, 0.25)

# THE MOTIF (ORIGINAL, 8 beats, G major): a rising-and-floating 'drifting off' line (call lands on A, answer floats down home to G).
# Written for this short.
MOT_A = [(0, 1, 71), (1, .5, 74), (1.5, .5, 79), (2, 1.5, 78), (3.5, .5, 76), (4, 1, 74), (5, .5, 76), (5.5, .5, 79), (6, 2, 81)]
MOT_B = [(0, 1, 83), (1, .5, 81), (1.5, .5, 79), (2, 1.5, 76), (3.5, .5, 78), (4, 1, 74), (5, .5, 72), (5.5, .5, 71), (6, 2, 67)]
GADD9 = (55, 62, 67, 69, 71); EM9 = (52, 59, 66, 67, 71); CMAJ7 = (48, 55, 64, 67, 71); DSUS = (50, 57, 62, 67, 69); D6 = (50, 57, 62, 66, 71)

# ---- THE BEDROOM (shots 1 + 3): one circular buffer
NIGHT = np.zeros((2, N))
ser_b = fb(112); cnt_b = fb(130); brb = fb(209)
P(NIGHT, GADD9, 0, 2, 0.12, att=0.25); P(NIGHT, EM9, 2, 4, 0.12); P(NIGHT, CMAJ7, 4, ser_b - 0.05, 0.12, rel=0.12)
for b in (0, 1, 2, 3, 4): C(NIGHT, sbass((43, 43, 40, 40, 36)[b], 0.9, 0.6), b, 0.35, 0)
lead(NIGHT, MOT_A, 0, mb, 0.3, until=ser_b)
for b in steps(0, ser_b - 0.3, 0.5):                                                   # the harp-like arpeggio sparkle (soft)
    ch = (GADD9, GADD9, EM9, EM9, CMAJ7)[int(b)]; C(NIGHT, hrp(ch[1 + int(round(b * 2)) % 4] + 12, 0.35, 1.0), b + 0.25, 0.05, 0.35)
for j, m in enumerate((88, 91)): C(NIGHT, cel(m, 0.55, 0.8), fb(66 + 6 * j), 0.12, 0.3)       # smug 64-100: a cheeky two-note figure
for j, (fr_, m) in enumerate(((79, 74), (81, 69), (86, 74), (88, 69), (91, 67))):            # the NOPE shake 79-93: pizzicato 'no-no-nope'
    C(NIGHT, pizz(m, 0.7), fb(fr_), 0.22, -0.2 + 0.1 * j)
C(NIGHT, ub(43, 0.9, 0.4), ser_b, 0.4, 0); C(NIGHT, pizz(55, 0.7), ser_b, 0.2, 0)            # 'Seriously' 112: DEADPAN STOP-BEAT (band out)
# THE COUNT 130-209: pads + slow sub pulse + harp sparkle (the chimes are the melody: sfx)
P(NIGHT, GADD9, cnt_b, 8.0, 0.11, att=0.5)
for b in steps(cnt_b, 8.0, 1): C(NIGHT, sbass(43, 0.9, 0.5), b, 0.3, 0)
for b in steps(6.0, 8.0, 0.5): C(NIGHT, hrp((67, 71, 74, 79)[int(round(b * 2)) % 4], 0.3, 1.0), b, 0.045, -0.3)
# THE BREATH 209-252: Cmaj7 -> D sus on pads, the music box drifting (MOT_B head)
P(NIGHT, CMAJ7, 8.0, 9.5, 0.12, att=0.6); P(NIGHT, DSUS, 9.5, 10.5, 0.1, att=0.3, rel=0.3)
C(NIGHT, sbass(36, 1.4, 0.5), 8.0, 0.3, 0); C(NIGHT, sbass(38, 0.8, 0.5), 9.5, 0.25, 0)
lead(NIGHT, MOT_B, 8.25, mb, 0.3, until=10.0)
ev(0, f"MUSIC: THE SCORE (ORIGINAL dreamy music-box lullaby, G major, {BPM:.2f} BPM, 28 beats / loop, frame 0 = a downbeat): the motif (B D G F# E D E G A) on music box over warm pads + slow sub pulse + harp sparkle")
ev(F(64), "MUSIC: smug 64-100: a cheeky two-note celesta figure; THE NOPE 79-93: a pizzicato 'no-no-nope' figure")
ev(F(112), "MUSIC: 'Seriously' 112: DEADPAN STOP-BEAT (pads cut, one dry upright-bass + pizz note)")
ev(F(130), "MUSIC: THE COUNT 130-209: G add9 pad + slow sub pulse + harp sparkle (the rising celesta chimes are the melody)")
ev(F(209), "MUSIC: THE BREATH 209-252: Cmaj7 -> Dsus pads, the music box drifting (motif answer)")

# shot 3 (526-679): dawn: the motif on a bright celesta; THE MEME hang; the swell; FOLLOW; the drift back to night; the riser into frame 0
d0 = fb(526); mm0, mm1 = fb(543), fb(566)
P(NIGHT, (55, 62, 67, 71, 74), d0, mm0, 0.13, att=0.02, rel=0.08, warm=1600)
for j, (b, m) in enumerate(((21.75, 83), (22.0, 86), (22.25, 91))): C(NIGHT, cel(m, 0.6, 0.9), b, 0.2, -0.1); C(NIGHT, gl(m + 12, 0.4, 0.6), b, 0.04, 0.3)
C(NIGHT, sbass(43, 0.6, 0.5), 22.0, 0.3, 0)
C(NIGHT, pan(stall_chord((55, 62, 66, 69, 71), (mm1 - mm0) * BEAT_SEC + 0.1, r_()), 0), mm0 + 0.04, 0.06)     # THE MEME: the held dazed chord
C(NIGHT, sbass(43, (mm1 - mm0) * BEAT_SEC, 0.35), mm0 + 0.04, 0.25, 0)
P(NIGHT, (55, 62, 67, 71, 74, 79), mm1, fb(590), 0.15, att=0.4, rel=0.5, warm=2200)                         # the realise 566-580: warm swell
for j, m in enumerate((79, 83, 86, 91, 95)): C(NIGHT, cel(m, 0.45, 1.0), mm1 + 0.15 + 0.12 * j, 0.1, -0.3 + 0.15 * j)
P(NIGHT, GADD9, 24.5, 26.0, 0.12, att=0.3); P(NIGHT, CMAJ7, 26.0, 27.0, 0.12, att=0.4); P(NIGHT, D6, 27.0, 28.0, 0.11, att=0.4, rel=0.25)
for b, m in ((24.5, 43), (25, 43), (26, 36), (27, 38)): C(NIGHT, sbass(m, 0.9, 0.5), b, 0.3, 0)
lead(NIGHT, MOT_A, 24, cel, 0.26, frm=24.45, until=27.3, dbl=0.25)
for b in steps(24.5, 27.0, 0.5): C(NIGHT, hrp((67, 71, 74, 79)[int(round(b * 2)) % 4] + 12, 0.3, 1.0), b + 0.25, 0.04, 0.35)
for j, m in enumerate((74, 76, 78, 81, 83)): C(NIGHT, mb(m, 0.45 + 0.08 * j, 1.0), 27.375 + 0.125 * j, 0.22, -0.3 + 0.12 * j)   # the riser into 0
ev(F(526), "MUSIC: HARD CUT 526: dawn: the motif on a bright celesta (+ glock) over a bright G pad")
ev(F(543), "MUSIC: THE MEME 543-566: the music HANGS on a held wobbly 'dazed' G6/9 chord")
ev(F(566), "MUSIC: the realise 566-580: a warm sparkly swell (pad + rising celesta)")
ev(F(605), "MUSIC: the motif in full (celesta + music box doubles), then drifts back to night (Cmaj7 -> D6) 640-679; a music-box riser 664-679 lands ON frame 0's downbeat")

# ---- THE DREAM CINEMA (245-526): a COSY CINEMA GROOVE (G major, same BPM), entering ON 'Now' 252
CIN = np.zeros((2, N))
nowb = fb(252); savb = fb(377); plb = fb(430); nob = fb(474); endb = fb(526)
BARS = [(43, (59, 62, 66, 69)), (40, (59, 62, 64, 67)), (45, (60, 64, 67, 69)), (38, (60, 62, 66, 69))]   # Gmaj7 | Em7 | Am7 | D7 (bars at 4k)
WALK = {43: [43, 47, 50, 39], 40: [40, 43, 47, 44], 45: [45, 48, 52, 37], 38: [38, 42, 45, 42]}
def bar_of(b): return BARS[int(np.floor(b / 4 + 1e-9)) % 4]
def groove(b0, b1, bg=0.42, cg=0.07, brg=0.045, motif=None):
    for b in steps(b0, b1, 1):
        root, tri = bar_of(b); q = int(round(b)) % 4
        C(CIN, ub(WALK[root][q], 0.85, 0.7), b, bg, -0.05)                                   # walking upright bass
        C(CIN, br(int(b) * 3 + 1, 0.55, True), b - 0.1, brg * 0.7, -0.3)                     # brush swish
        if q in (1, 3): C(CIN, br(int(b) % 7 + 1, 0.6), b, brg, 0.3)                          # 2 & 4 taps
        C(CIN, br(int(b) % 5 + 9, 0.3), b + 2 / 3, brg * 0.7, 0.35)                           # swung 8th taps
        if cg and q == 0: C(CIN, ep_chord(tri, 0.4, 0.5, 0.004), b, cg, 0.2)                  # Charleston comping (1, &-of-2)
        if cg and q == 1: C(CIN, ep_chord(tri, 0.35, 0.35, 0.004), b + 2 / 3, cg * 0.9, 0.2)
C(CIN, ub(43, 1.0, 1.0), nowb, 0.5, 0); C(CIN, ep_chord((59, 62, 66, 69, 74), 0.55, 1.0, 0.006), nowb, 0.1, 0.1)   # 'Now' 252: the entry hit
C(CIN, br(77, 0.7, True), nowb, 0.06, 0); C(CIN, pan(cymbal(0.3, r_(), 1.2, 0.6), 0.25), nowb, 0.025)
groove(11.0, savb - 0.05)
for b in steps(10.5, 11.0, 2 / 3): C(CIN, br(int(b * 7), 0.4), b, 0.03, 0.3)
lead(CIN, MOT_A, 12, mb, 0.22, until=savb, oct_=0, dbl=0.2)
# 'save' 377: the groove DROPS OUT for one beat, then resumes thinner (no comping, no motif: the REC lamp is dead)
groove(fb(377) + 1.0, nob - 0.02, 0.34, 0.0, 0.03)
for j, m in enumerate((74, 71, 67)): C(CIN, ep(m, 0.4, 0.6), 17.0 + 0.25 * j, 0.05, 0.2)
# 'plays' 430: a happy swung fill (toms + brush) + a little celesta lift
for j, b in enumerate(np.arange(plb, plb + 1.0, 1 / 6)):
    C(CIN, tom((220, 200, 180, 165, 150, 135)[j % 6], j + 3), b, 0.12, -0.3 + 0.12 * j)
C(CIN, pan(cymbal(0.35, r_(), 1.4, 0.7), 0.3), plb + 1.0, 0.03)
for j, m in enumerate((79, 83, 86)): C(CIN, cel(m, 0.5, 0.8), plb + 1.0 + 0.17 * j, 0.08, 0.2)
# 'nothing gets saved' 474-526: the groove stops to a hollow beat (bass alone, deflated)
for b, m, d in ((nob, 36, 1.4), (20.5, 35, 1.0), (21.25, 33, 0.8)): C(CIN, ub(m, 0.8, d), b, 0.42, 0)
ev(F(252), "MUSIC: 'Now' 252: THE COSY CINEMA GROOVE enters (entry hit: upright bass + e-piano Gmaj9 + brush + soft cymbal): walking upright bass, brushes (swung), muted e-piano Charleston comping, the music-box motif on top")
ev(F(377), "MUSIC: 'save' 377: the groove DROPS OUT for one beat, then resumes thinner (bass + brushes)")
ev(F(430), "MUSIC: 'plays' 430: a happy swung tom fill + celesta lift")
ev(F(474), "MUSIC: 'nothing gets saved' 474-526: the groove stops: hollow upright bass alone (C -> B -> A)")

def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x); L = ir.shape[1]
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
NIGHT = room_circ(NIGHT, 1.8, 0.22, 5, 0.7); CIN = room_circ(CIN, 0.5, 0.07, 7)
tN = np.arange(N) / SR; FR = tN * FPS
MUS = np.zeros((2, N))
def seg(a, b): return slice(ns(F(a)), ns(F(b)))
MUS[:, seg(0, 245)] = NIGHT[:, seg(0, 245)]
MUS[:, seg(245, 526)] = CIN[:, seg(245, 526)]
MUS[:, seg(526, 679)] = NIGHT[:, seg(526, 679)]
del NIGHT, CIN

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(679)
# THE BEDROOM AT NIGHT: soft crickets (synth chirp trains) + a faint room tone (circular 678 -> 0)
crk = np.stack([lp(hp(G.crickets(nB / SR, ra, 3), 3000), 7000) for _ in range(2)])
night = circ(0.2 * norm2(crk) + 0.5 * norm2(G.room_tone(nB / SR, ra, 0.8)), XL)
# DAWN: a soft tone-based bird + a little breeze
brd = np.stack([lp(G.bird_chirps(nB / SR, ra, 0.45, "sparrow") + 0.6 * G.bird_chirps(nB / SR, ra, 0.25, "blackbird"), 7000) for _ in range(2)])
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 700))
dawn = circ(0.16 * norm2(brd) + 0.35 * brz + 0.3 * norm2(G.room_tone(nB / SR, ra, 0.8)), XL)
del crk, brd, brz
wN = np.where(FR < 526, np.interp(FR, [0, 48, 60, 124, 138, 245], [1, 1, 0, 0, 1, 1]), np.interp(FR, [526, 648, 664, 679], [0, 0, 1, 1]))
wN = np.sin(wN * np.pi / 2); wD = np.sqrt(np.clip(1 - wN ** 2, 0, 1))
bed = night * wN[None, :] + dawn * wD[None, :]
del night, dawn
# THE DREAM CINEMA: a cosy room tone + the projector WHIRR from 252 (soft mechanical purr, spinning up 252-264) + reel ticks on the 8ths
cr_ = 0.45 * norm2(G.room_tone(N / SR, ra, 0.7))
spin = np.clip((FR - 252) / 12, 0, 1); fw = 22 + 26 * spin ** 1.3
wph = phase(fw)
purr = sum(np.sin(k * wph + 0.7 * k) / k ** 1.1 for k in range(1, 14))
purr = bp(purr, 60, 1400, 1) * (0.75 + 0.25 * np.abs(np.sin(wph / 2)))
purr = norm2(purr + 0.25 * norm2(bp(colored(N, ra, 0.6), 400, 2500, 1))) * np.interp(FR, [0, 252, 264, 679], [0, 0, 1, 1])
rt_ = np.zeros(N)
for b in steps(fb(252), fb(526), 0.5):
    G._place_mono(rt_, tik(ra, float(ra.uniform(1700, 2100)), 1.0 if near(b % 1, 0) else 0.6), b * BEAT_SEC)
cin = cr_ + st(0.09 * purr + 0.035 * rt_ * np.interp(FR, [0, 252, 264, 679], [0, 0, 1, 1]))
del cr_, purr, rt_, wph
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where(sec_ == 1, cin, bed)
del cin, bed
ev(0, "AMB: THE BEDROOM AT NIGHT (CIRCULAR 678 -> 0): soft synth crickets + faint room tone; DAWN 60-124 / 526-648: a soft tone-based bird + breeze; cross-swept 48-60 / 124-138 / 648-664")
ev(F(245), "AMB: THE DREAM CINEMA 245-526: cosy room tone + the projector WHIRR (spins up 252-264) + a faint reel tick on the 8ths")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a warm low thump + a bright music-box / celesta G stab + a little sparkle tail; peak < 40 ms"""
    y = np.zeros((2, ns(1.8)))
    place(y, pan(nrm(thump(r, 150, 48, 1.0, 0.4, 0.09)), 0), 0.0, 1.0)
    s = np.zeros(ns(1.6))
    for m in (67, 71, 74, 79): G._place_mono(s, mb(m, 0.9, 1.5), 0.0)
    G._place_mono(s, 0.8 * nrm(cel(91, 0.9, 1.4)) * np.abs(s).max(), 0.0)
    place(y, pan(nrm(s), 0.05), 0.0, 0.55)
    place(y, pan(nrm(twinkles(r, 0.5, 6, 96, 108)), 0.3), 0.06, 0.16)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
def snore_in(r, d=0.75):
    """SOFT SYNTH SNORE 'in': slow band-passed noise, no voice, no formants"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [420, 700]), 0.7, 0.9)
    return fades(lp(nrm(z), 1400) * np.sin(np.pi * t / d) ** 1.5, 0.02, 0.05)
def snore_out(r, d=0.6):
    """SOFT SYNTH SNORE 'out': a soft low falling tone + a little dark air"""
    t = tt(d); ph = phase(np.geomspace(115, 82, len(t)))
    y = (np.sin(ph) + 0.2 * np.sin(2 * ph)) + 0.25 * lp(r.standard_normal(len(t)), 400)
    return fades(y * np.sin(np.pi * t / d) ** 1.2, 0.02, 0.05)
def sweep(r, d, up=True):
    """THE TIME-LAPSE: a fast airy 'whoosh-tick' sweep + the clock hands spinning (rapid soft ticks)"""
    n = ns(d); u = np.linspace(0, 1, n)
    z = band(n, r, lambda T: np.interp(T, [0, d], [500, 4200] if up else [4200, 500]), 0.7, 0.4) * np.sin(np.pi * u) ** 0.8
    tk = np.zeros(n + ns(0.06)); tm = 0.02
    while tm < d - 0.03: G._place_mono(tk, G.clock_tick(r, False, 1.0) * float(r.uniform(0.6, 1.0)), tm); tm += 0.034
    tk = tk[:n] * np.sin(np.pi * u) ** 0.5
    return fades(add(nrm(z), 0.45 * nrm(tk)), 0.01, 0.03)
def shimmer(r, d, lo=5000, hi=9000):
    """a faint airy shimmer (high band noise, slow flutter) + a few soft celesta twinkles"""
    n = ns(d); t = np.arange(n) / SR
    z = bp(colored(n, r, 0.3), lo, hi, 1) * (0.6 + 0.4 * np.sin(TAU * 2.3 * t)) * np.sin(np.pi * t / d) ** 0.8
    return fades(add(nrm(z), 0.5 * nrm(twinkles(r, d * 0.8, max(3, int(d * 3)), 96, 106))[:n]), 0.05, 0.1)
def alarm(r, d):
    """a SYNTH ALARM-CLOCK RING: a fast two-tone metallic bell trill (FM bells) + the hammer rattle (NOT a phone / app tone)"""
    y = np.zeros(ns(d + 0.4)); k = 0; tm = 0.0
    while tm < d:
        f = (2150.0, 2710.0)[k % 2]
        G._place_mono(y, fm_bell(f, 0.22, 0.6, 1.41, 3.0, 0.03, 0.08, r), tm)
        G._place_mono(y, 0.35 * G.tick(r, 3500, 0.002, 1.0), tm)
        tm += 1 / 19; k += 1
    t = np.arange(len(y)) / SR
    return fades(y * np.interp(t, [0, 0.02, d - 0.1, d + 0.15], [0, 1, 1, 0]), 0.001, 0.05)
def pmf(r): return add(nrm(G.flump(r)), 0.3 * nrm(breath(r, 0.25, 300, 900, False, 0.01)))
def pat(r): return fades(lp(r.standard_normal(ns(0.06)), 1800) * np.exp(-tt(0.06) / 0.008), 0.0005, 0.01)
def plip(r): return add(nrm(G.bloop(650, 1500, 0.08, 1.0, 0.025, 0.05)), 0.3 * nrm(G.tick(r, 4000, 0.001, 1.0)))
def chime(m, r): return add(nrm(cel(m, 0.7, 1.2)), 0.35 * nrm(gl(m + 12, 0.5, 0.8)))

# 1 THE BEDROOM (0-244)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: warm low thump + bright music-box / celesta G stab + sparkle tail (peak < 40 ms)")
K(add(nrm(cel(98, 0.8, 1.2)), 0.6 * nrm(twinkles(r_(), 0.3, 4, 98, 108))), F(37), 0.12, 0.2, "'night' 37: a celesta sparkle with the hook pulse")
SN = [(F(bf(27)), F(bf(28))), (F(bf(1)), None), (F(bf(5.5)), F(bf(6.5))), (F(bf(7.5)), F(bf(8.5)))]
for j, (ti, to) in enumerate(SN):
    S(snore_in(r_()), ti, 0.07, -0.1, "SOFT SYNTH SNORES (filtered-noise 'in' + soft low tone 'out', NO voice): 27->0, 1, 5.5, 7.5 (beats)" if j == 0 else None)
    if to is not None: S(snore_out(r_()), to, 0.06, -0.1)
S(sweep(r_(), F(12), True), F(48), 0.12, 0.1, "THE TIME-LAPSE 48-60: whoosh-tick sweep up + spinning-clock ticks (crickets -> dawn bird)")
D(add(nrm(G.bloop(320, 620, 0.16, 1.0, 0.06, 0.2)), at(0.6 * nrm(G.bloop(900, 1400, 0.05, 1.0, 0.02, 0.05)), 0.09)), F(52), 0.12, -0.15,
  "52: the eyes pop + the bubble POPS: a round soft 'bloop-pop' ...")
D(scale_run((98, 95, 91, 88, 86, 83), F(12), cel, 0.5, 0.7), F(54), 0.05, -0.25, "... + a falling celesta sparkle (forgotten)")
S(breath(r_(), F(10), 600, 1800, True, 0.05), F(54), 0.05, 0.2, "the sit-up 54-64: a soft quilt 'fff' (band-passed noise)")
for j, fr_ in enumerate((81, 86)):
    S(add(nrm(G.whoosh(0.14, r_(), 0.05, 300, 1300, 0.8, 0.05, 0.1)), 0.5 * nrm(tri_synth([(0, 160), (0.07, 240), (0.14, 150)], 0.14, 700))),
      F(fr_), 0.09, (-0.4, 0.4)[j], "THE NOPE SHAKE on 'don't' 81: two quick soft 'wub-wub' whips" if j == 0 else None)
D(G.knock(r_(), 1.0), F(112) + 0.01, 0.09, 0.1, "'Seriously.' 112: one dry tap (+ the stop-beat in the music)")
D(pmf(r_()), F(123), 0.08, -0.1, "the flop 118-130: a soft pillow 'pmf'")
S(sweep(r_(), F(14), False), F(124), 0.1, -0.1, "THE TIME-LAPSE back 124-138: reverse sweep (bird -> crickets) + clock ticks")
for j, (fr_, m) in enumerate(zip((130, 132, 134, 136, 153, 171), (79, 81, 83, 84, 86, 88))):
    D(plip(r_()), F(fr_), 0.06, -0.4 + 0.16 * j, "THE COUNT: each bubble pop-in = a soft 'plip' ..." if j == 0 else None)
    K(chime(m, r_()), F(fr_) + 0.01, 0.1 + 0.01 * j, -0.3 + 0.12 * j, "... + a RISING CELESTA CHIME up the G major scale (G A B C 130-136, D 153, E 171 the highest)" if j == 0 else None)
for j, fr_ in enumerate((141, 160, 178)):
    D(tblock(r_(), 640 + 60 * j), F(fr_), 0.09, 0.35, "the counter 4 / 5 / 6 (141 / 160 / 178): a soft wooden 'tock' on each settle" if j == 0 else None)
S(shimmer(r_(), 0.9, 2500, 7000), F(200), 0.04, 0.3, "the counter glow ON 'night' 200: a warm shimmer")
pn = ns(F(17)); pu = np.linspace(0, 1, pn)
S(fades(band(pn, r_(), lambda T: np.geomspace(300, 3000, len(T)), 0.8, 0.3) * pu ** 1.8, 0.02, 0.01), F(228), 0.12, 0, "THE PUSH 228-245: a rising airy whoosh", split=True)
gls = scale_run([55, 59, 62, 67, 69, 71, 74, 79, 81, 83, 86, 91, 93, 95, 98], F(14), hrp, 0.55, 1.4)
S(fades(gls, 0.002, 0.2), F(234), 0.1, -0.1, "THE DREAM WIPE 234-252: a dreamy HARP GLISSANDO (G major) ...", split=True)
wn = ns(0.45); wt = np.arange(wn) / SR
whf = lp(colored(wn, r_(), 1.2), 900) * np.sin(np.pi * wt / wt[-1]) ** 1.5 + 0.5 * np.sin(phase(np.geomspace(90, 60, wn))) * np.sin(np.pi * wt / wt[-1])
S(fades(whf, 0.01, 0.05), F(241), 0.13, 0, "... + a soft cloud 'whoomf' at full cover 242-248 (HARD CUT 245 under it)", split=True)
# 2 THE DREAM CINEMA (245-525)
rv = twinkles(r_(), 0.15, 5, 91, 103)[::-1].copy(); rv = rv[-ns(0.2):]
S(fades(rv * np.linspace(0, 1, len(rv)) ** 1.5, 0.01, 0.005), F(252) - 0.2, 0.04, -0.2, "the iris opens 248-252: a reverse shimmer")
H(clunk(r_()), F(252) + 0.003, 0.8, -0.2, "'Now' 252: THE PROJECTOR CLUNK ('ka-CHUNK' on the dome press) + a small camera kick (thump)")
S(fades(G.whirr(F(12), r_(), 30, 140), 0.01, 0.06), F(252), 0.06, -0.3, "the WHIRR spinning up 252-264 (then continuous in the amb)")
vt = tt(0.4); vw = np.sin(phase(np.geomspace(330, 150, len(vt)))) * np.sin(np.pi * vt / 0.4) ** 1.3
S(fades(lp(vw + 0.3 * lp(r_().standard_normal(len(vt)), 700), 900), 0.01, 0.05), F(253), 0.05, 0.3, "the house lights dim 252-262: a soft descending 'vwoom'")
S(glassy(r_(), 0.35, 1400, 3400), F(254), 0.03, 0.4, "the screen lights up: a soft glassy shimmer")
for j, (fr_, f_) in enumerate(((264, 784), (270, 1175))):
    D(blip_note(f_, f_ * 1.03, 0.12), F(fr_), 0.05, 0.35, "the projectionist's cheer 262-280: a happy two-note blip" if j == 0 else None)
for j, fr_ in enumerate((322, 346, 370)):
    D(blip_note(2350, 2350, 0.07), F(fr_), 0.022, 0.3, "the REC lamp's 'ready' pulse 310-372: a soft high 'beep' on each pulse peak (322 / 346 / 370)" if j == 0 else None)
klk = add(nrm(clunk(r_(), 0.8)), at(0.6 * nrm(modal(0.18, [(620, 1.0, 0.03), (1450, 0.5, 0.012), (2900, 0.3, 0.005)], r_())), 0.0),
          at(0.35 * nrm(spring(r_(), 380, 0.3, 18, 0.0)), 0.04))
H(klk, F(377) - 0.004, 0.85, 0.15, "'save' 377: THE BIG CHUNKY SWITCH CLACK ('KLACK' + short spring) + camera kick ...")
S(G.power_down(r_(), 0.6, 520, 55), F(377) + 0.03, 0.12, 0.2, "... + THE POWER-DOWN 'BWOOP' as the REC lamp dies 377-382 (+ the groove drops out one beat)")
for j, fr_ in enumerate((390, 396)): D(pat(r_()), F(fr_), 0.05, -0.2 + 0.4 * j, "the palm brush 388-400: two soft 'pat's" if j == 0 else None)
S(whp(r_(), F(18)), F(398), 0.04, 0.0, "the glide 398-416: a soft whoosh")
rc = np.zeros(ns(F(40)) + ns(0.1)); tm_ = 0.0
while tm_ < F(40): G._place_mono(rc, tik(r_(), float(R.uniform(1300, 2200)), 0.6), tm_); tm_ += 1 / (16 + 14 * tm_ / F(40))
S(fades(rc * np.interp(np.arange(len(rc)) / SR, [0, F(18), F(36), F(40)], [0.3, 1, 0.8, 0]), 0.01, 0.05), F(412), 0.05, 0.3,
  "THE REEL CLATTER 412-452: the reels' fast soft rattle swelling as the dream plays big")
S(tri_synth([(0, 420), (0.32, 1250), (0.42, 1300), (0.75, 420)], 0.75, 2200, 0.01, 6.0), F(428), 0.07, -0.1,
  "'plays' 430: the loop-the-loop: a happy 'wheee'-shaped synth slide up + down (triangle synth, NOT a voice) + swung fill (music)")
S(whp(r_(), F(18)), F(452), 0.04, 0.0, "the glide 452-470: a soft whoosh")
D(tblock(r_(), 430), F(470), 0.07, 0.25, "the lid LIFT 468-476: a soft wooden 'clok'")
hol = add(nrm(modal(0.6, [(98, 1.0, 0.16), (196, 0.5, 0.1), (262, 0.45, 0.07), (410, 0.25, 0.04), (690, 0.12, 0.02)], r_())),
          0.6 * nrm(thump(r_(), 110, 55, 1.0, 0.35, 0.07)), 0.2 * nrm(lp(r_().standard_normal(ns(0.05)), 1500) * np.exp(-tt(0.05) / 0.006)))
H(fades(hol, 0.0005, 0.1), F(474), 0.7, 0.1, "'nothing' 474: THE EMPTY-BOX HOLLOW THUNK (deep hollow wooden 'tunk' + boxy resonance)")
S(G.powder_puff(r_()), F(476), 0.05, 0.2, "the dust 'pfff' 476-486")
wnd = G.western_wind(1.6, r_()); wnd = hp(wnd, 400)
S(fades(wnd, 0.1, 0.12), F(477), 0.05, -0.35, "TUMBLEWEED-ISH WIND 476-524: a thin lonely filtered-noise whistle")
for j, fr_ in enumerate((484, 489, 494)):
    D(blip_note(1900 - 120 * j, 1700 - 120 * j, 0.03), F(fr_), 0.025, 0.4 - 0.15 * j, "the dust bunny's roll 482-498: tiny 'tip-tip-tip'" if j == 0 else None)
sh2 = add(nrm(pizz(62, 0.7)), at(nrm(pizz(55, 0.6)), 0.2))
K(sh2, F(490), 0.07, 0.1, "'saved' 490: the shrug: a deflating descending two-note pluck")
# 3 THE BEDROOM: dawn, THE ALARM, THE MEME, FOLLOW, THE LOOP (526-678)
S(alarm(r_(), F(22)), F(530), 0.1, -0.35, "THE ALARM 530-552: SYNTH ALARM-CLOCK RING (fast two-tone FM bell trill + hammer rattle) ...")
for j, fr_ in enumerate((533, 538, 543, 548)): D(G.knock(r_(), 1.0), F(fr_), 0.03, -0.4, "... + the clock's hops (tiny knocks)" if j == 0 else None)
D(add(nrm(spring(r_(), 300, 0.4, 13, 0.35)), 0.7 * nrm(G.flump(r_()))), F(539.5), 0.1, 0.0, "'wake' 539-540: THE JOLT: springy 'boing-ish' + quilt flump ...")
H(thump(r_(), 120, 55, 1.0, 0.25, 0.05), F(540), 0.35, 0.0, "... + a small camera kick")
D(add(nrm(G.bloop(400, 800, 0.12, 1.0, 0.04, 0.2)), 0.5 * nrm(plip(r_()))), F(541), 0.07, 0.3, "... + the bubble POP 540-546")
src_ = add(*[ep(m, 0.7, 1.2) for m in (55, 62, 67, 71)]) + 0.4 * lp(np.random.default_rng(3).standard_normal(ns(1.2)), 3000)
K(G.record_scratch(r_(), src_, 0.42), F(543) - 0.02, 0.3, 0.0, "THE MEME ON the stare 543: a RECORD-SCRATCH STING (synthesized pitched noise/tone sweep back-and-forth, NOT a sample)")
for j, b in enumerate(steps(fb(546), fb(566), 0.5)):
    D(G.clock_tick(r_(), j % 2 == 1, 1.0), F(bf(b)), 0.03, -0.45, "the dazed hang: a tiny clock tick on the eighths 546-566" if j == 0 else None)
an = ns(F(20)); au = np.linspace(0, 1, an)
S(fades(band(an, r_(), lambda T: np.geomspace(900, 2600, len(T)), 0.4, 0.3) * au ** 1.5, 0.05, 0.03), F(546), 0.03, 0.2, "the creep-in push 546-566: a faint rising air tone")
D(plip(r_()), F(566), 0.06, -0.3, "the insert 566-571: a soft bubble 'plip'")
D(add(nrm(blip_note(2600, 2600, 0.06)), at(0.7 * nrm(blip_note(500, 1500, 0.12)), 0.03)), F(572), 0.07, -0.3, "the REC lamp FLASHES ON 572: a bright 'bip' + a power-up 'bwip' (the inverse of 377)")
D(fwip(r_()), F(576), 0.04, -0.2, "the polaroid drop 576-584: a soft 'fwip' ...")
D(add(nrm(tblock(r_(), 1100)), at(0.6 * nrm(chime(96, r_())), 0.02)), F(584), 0.07, -0.25, "... + its LANDING 584 in the box: a tiny wooden 'tok' + a sparkle chime")
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(590), 0.09, -0.35, "'follow' 590: the FOLLOW sign 'bloop' ...")
fo = np.zeros(ns(1.4))
for o, m in ((0, 79), (0.1, 83), (0.2, 86), (0.3, 91)): G._place_mono(fo, add(nrm(cel(m, 0.8, 0.9)), 0.5 * nrm(gl(m + 12, 0.6, 0.8))), o)
K(fo, F(590) + 0.02, 0.13, -0.2, "... + a bright celesta sting (G-B-D-G, ORIGINAL)")
for j, fr_ in enumerate((606, 616)): D(pat(r_()), F(fr_), 0.04, -0.3, "grin + nod 604-620: two soft taps" if j == 0 else None)
for j, fr_ in enumerate((640, 644)): S(poof(r_()), F(fr_), 0.05, (-0.4, 0.3)[j], "THE POOF 640-648: two soft 'pff' puffs" if j == 0 else None)
D(pmf(r_()), F(650), 0.07, 0.0, "the flop 646-658: a soft pillow 'pmf'")
S(sweep(r_(), F(16), False), F(648), 0.09, -0.1, "THE TIME-LAPSE back to night 648-664 (bird -> crickets, clock ticks)")
D(G.bloop(250, 700, 0.2, 1.0, 0.07, 0.2), F(661), 0.05, 0.2, "the bubble returns 660-670: a soft 'bloop' ...")
S(shimmer(r_(), F(679 - 662 + 48)), F(662), 0.03, 0.25, "... + the bubble's airy float shimmer (runs across THE LOOP into 0-47)")
S(riser(r_(), F(15), 500, 4500), F(664), 0.05, 0.1, "BUILD INTO frame 0's HIT 664-678: a gentle airy riser (+ the music-box riser) that lands ON frame 0 = THE LOOP")
ev(F(679) - 0.001, "THE LOOP 678 -> 0: no fade; night crickets + pads + shimmer + snore (circular), the riser lands on frame 0's HIT + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "s": (make_ir(0.6, 47, pre=0.006, hf=0.6), 0.08),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.05),
      "k": (make_ir(1.0, 71, pre=0.01, hf=0.8), 0.1)}
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
del B
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.0)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_REL = float(os.environ.get("HIT_REL", -1.5)); AMB_T = float(os.environ.get("AMB_T", -30.0))
STING_REL = float(os.environ.get("STING_REL", -4.0))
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
def rel(x, db): return x * 10 ** ((float(mv0.max()) + db - float(momentary(x, 0.1).max())) / 20)
hit = rel(BUS["h"], HIT_REL); sting = rel(BUS["k"], STING_REL)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))   # music -6..-9 dB under every word (+ a 2.2 kHz carve)
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-6.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
del BUS, hit, sting
s = s + mk   # stem_sfx = room/dry sfx + stingers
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
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 52, "HOOK"), (52, 130, "AWAKE"), (130, 209, "COUNT"), (209, 245, "BREATH"), (245, 377, "CINEMA"), (377, 474, "SAVE+PLAYS"),
                     (474, 526, "NOTHING"), (526, 590, "ALARM+MEME"), (590, 679, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("CLUNK 252", 252, 258), ("KLACK 377", 377, 383), ("THUNK 474", 474, 480), ("SCRATCH 543", 543, 549), ("FOLLOW 590", 590, 596)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
