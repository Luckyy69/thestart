# Sound for "Ears" (EarsShort), Bean Stories: 24.3 s (729 frames @ 30 fps), 48 kHz stereo, N = 1166400.
# Adapted from brainfuel-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy, no samples, no downloads, no voice
# cloning, no real voices, no real recordings, no human voice for any reaction, no OS / app / phone-UI sound, no real song, lullaby, ad
# jingle, cartoon or game-show cue, NO "Happy Birthday": the candle count-up is original rising "ting" notes). No sfx_gen voice functions.
# Cues keyed off /home/user/lookmatch/EARS_BRIEF.md (AUDIO) + src/videos/ears/story.ts (CUTS 216/388/704, PAUSE 176-226, BEAT, BLINKS,
# hookAt, photosAt (PHOTO_PINGS), candlesAt (CANDLES), lampAt, measureAt (MEASURES), tallyAt, loupeAt, sunAt, ageAt, earRulerAt, flapAt,
# gravityAt, appleAt, followAt, labelsAt, wipeAt (WIPES)) + ../voice/words.json.
# THE SCORE (ORIGINAL), 98.77 BPM, EXACTLY 40 beats per loop (beat b at b * 29160 samples), frame 0 = a downbeat:
#   shot 1: a bouncy PIZZICATO + CELESTA + SOFT TUBA tune in F major (pizz off-beats, tuba downbeats, celesta melody, a soft wood tick);
#   from the lamp click 226: a MYSTERIOUS "SCIENCE" MARIMBA GROOVE in D dorian (mallet ostinato, muted tuba pulse, off-beat shaker,
#   celesta "discovery" sparkles); shot 3: a NOSTALGIC WALTZ-FEEL in F major (3-beat groups over the grid: tuba oom + pizz pah-pah +
#   music-box celesta); 694-729 the shot-1 pizzicato tune returns and builds into frame 0's downbeat (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, pluck, celesta, musicbox, brass, fm_bell)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 729
DUR = TOTAL / FPS; N = 1166400
assert TOTAL * SR // FPS == N == 1166400 and abs(DUR - 729 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 40
assert N % NB == 0 and N // NB == 29160
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 729)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 216, 388, 704, 729]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry-ish, frame-0 hit + key impacts, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
assert sum(ns(F(CUTS[i + 1]) - F(CUTS[i])) for i in range(LAST + 1)) == N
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
def D(x, t, g=1.0, p=0.0, name=None, split=False): put("d", x, t, g, p, name, split=split)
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
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def blip_note(f0, f1, d, g=1.0):
    """a tiny soft square-ish blip gliding f0 -> f1"""
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 3000) * np.exp(-t / (d * 0.8)) * g, 0.003, 0.02)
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
    """a temple / wood block: a round hollow wooden knock"""
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def rustle(r, d=0.3): return fades(nrm(bp(r.standard_normal(ns(d)), 900, 4500, 1)) * np.sin(np.pi * tt(d) / d) ** 2, 0.01, 0.02)
def hum_on(r, d=0.6):
    """the lamp's warm soft 'hum-on' swell"""
    t = tt(d); ph = phase(np.full(len(t), 110.0))
    y = sum(np.sin(k * ph + k) / k ** 1.5 for k in range(1, 6)) + 0.2 * lp(r.standard_normal(len(t)), 600)
    return fades(lp(y, 900) * (np.clip(t / 0.12, 0, 1) ** 2) * np.exp(-np.maximum(t - 0.15, 0) / 0.2), 0.005, 0.05)
def shimmer(r, d, lo=5000, hi=9000):
    n = ns(d); t = np.arange(n) / SR
    z = bp(colored(n, r, 0.3), lo, hi, 1) * (0.6 + 0.4 * np.sin(TAU * 2.3 * t)) * np.sin(np.pi * t / d) ** 0.8
    return fades(add(nrm(z), 0.5 * nrm(twinkles(r, d * 0.8, max(3, int(d * 3)), 96, 106))[:n]), 0.05, 0.1)
def pat(r): return fades(lp(r.standard_normal(ns(0.06)), 1800) * np.exp(-tt(0.06) / 0.008), 0.0005, 0.01)
def pop_(r, f0=380, f1=1100): return add(nrm(G.bloop(f0, f1, 0.12, 1.0, 0.03, 0.15)), 0.25 * nrm(G.tick(r, 3000, 0.0015, 1.0)))
def ratchet(r, d, f0, f1, rate0, rate1, g1=1.0):
    y = np.zeros(ns(d + 0.06)); tm = 0.0
    while tm < d:
        u = tm / d; f = f0 * (f1 / f0) ** u
        c = modal(0.04, [(f, 1.0, 0.004), (f * 2.3, 0.4, 0.002)], r) + hp(r.standard_normal(ns(0.04)), 3000) * np.exp(-tt(0.04) / 0.0006) * 0.6
        G._place_mono(y, c * (0.5 + 0.5 * u * g1 if g1 >= 0 else 1 - 0.6 * u), tm); tm += 1 / (rate0 + (rate1 - rate0) * u)
    return fades(y, 0.0003, 0.02)
def swipe(r, d=0.13, lo=1200, hi=5000):
    n = ns(d); z = band(n, r, lambda T: np.geomspace(lo, hi, len(T)), 0.6, 0.3)
    return fades(nrm(z) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.8, 0.003, 0.02)
def bwip(r, f0=420, f1=900): return add(nrm(blip_note(f0, f1, 0.12)), 0.3 * nrm(swipe(r, 0.1, 800, 2500)))
def yellow_whoomf(r):
    """THE TICK WIPE's soft 'whoomf' at full cover (low airy puff + a soft sub drop)"""
    wn = ns(0.5); wt = np.arange(wn) / SR
    y = lp(colored(wn, r, 1.2), 900) * np.sin(np.pi * wt / wt[-1]) ** 1.5 + 0.5 * np.sin(phase(np.geomspace(120, 70, wn))) * np.sin(np.pi * wt / wt[-1])
    return fades(y, 0.01, 0.05)
def slide_wood(r, d=0.25, lo=600, hi=1800):
    """a light wooden slide: a soft band of noise gliding + faint grain ticks"""
    n = ns(d); z = band(n, r, lambda T: np.geomspace(lo, hi, len(T)), 0.5, 0.6) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.8
    return fades(add(nrm(z), 0.15 * nrm(G.crackle(r, d, 120, (1500, 4000), None, 1.0))), 0.01, 0.03)

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (global grid, frame 0 = beat 0; beat b = sample b * 29160, NOT rounded to frames)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def steps(b0, b1, s):
    k0 = int(np.ceil(b0 / s - 1e-9)); k1 = int(np.ceil(b1 / s - 1e-9))
    return [k * s for k in range(k0, k1)]

# ============================ EARS KIT: THE BAND (own synthesis) ============================
@lru_cache(maxsize=None)
def pz(m, vel=0.7, dur=0.45):
    """a plucky PIZZICATO string"""
    return fades(lp(pluck(m2f(m), vel, rng(m * 7 + 1), dur, 0.6, 0.2), 5000), 0.0005, 0.04)
@lru_cache(maxsize=None)
def tub(m, dur=0.3, vel=0.7, fall=0.0):
    """a SOFT ROUND TUBA note (brass additive, low-passed round)"""
    y = brass(m2f(m), dur, vel, rng(m * 3 + 2), "tuba", -14.0, 0.09, fall)
    return fades(lp(y, 1100, 2), 0.003, 0.04)
@lru_cache(maxsize=None)
def cel(m, vel=0.6, dur=1.1): return celesta(m2f(m), vel, rng(m * 5 + 3), dur)
@lru_cache(maxsize=None)
def mbx(m, vel=0.6, dur=1.4): return musicbox(m2f(m), vel, rng(m * 11 + 4), dur)
@lru_cache(maxsize=None)
def mar(m, vel=0.7, dur=0.7):
    """a soft MARIMBA bar (tuned 1 : 3.93 : 9.2, a felt-mallet thock)"""
    f = m2f(m); t = tt(dur); k = (440 / f) ** 0.5
    y = modal(dur, [(f, 1.0, 0.28 * k), (f * 3.93, 0.22 * vel, 0.035), (f * 9.2, 0.05 * vel, 0.01)], rng(m))
    y += lp(rng(m + 99).standard_normal(len(t)), 1500) * np.exp(-t / 0.002) * 0.25
    y += np.sin(TAU * f * t) * np.exp(-t / 0.05) * 0.2
    return fades(y * vel, 0.0008, 0.05)
@lru_cache(maxsize=None)
def shk(seed=1, vel=0.5):
    """a gentle SHAKER grain burst"""
    d = 0.09; t = tt(d); x = rng(seed).standard_normal(len(t))
    y = bp(x, 4500, 13000, 2) * np.clip(t / 0.012, 0, 1) ** 1.5 * np.exp(-np.maximum(t - 0.012, 0) / 0.02)
    return fades(y * vel, 0.001, 0.01)
@lru_cache(maxsize=None)
def wtick(seed=1, vel=0.5):
    """a soft wood tick (no brush)"""
    return lp(G.woodblock(rng(seed), 1900, vel, 0.1), 5000)

PZ, TU, CE, WK, MA, SH, MB, ST = (np.zeros((2, N)) for _ in range(8))
# ---- SHOT 1 (beats 0-12): F major, bar 0 F | bar 1 Bb C | bar 2 F (+ THE BREATH); the tail 38-40 = the C7 pickup into frame 0
for b, m in ((0, 41), (2, 36), (4, 34), (6, 36), (8, 41), (10, 36), (11, 41)):
    C(TU, tub(m, 0.32, 0.75), b, 1.0, -0.05)
PZCH = {0: (69, 72), 1: (65, 69), 2: (69, 72), 3: (65, 72), 4: (70, 74), 5: (65, 70), 6: (64, 70), 7: (67, 72), 8: (69, 72), 9: (65, 69)}
for i in range(10):
    a, b_ = PZCH[i]; C(PZ, pz(a, 0.6), i + 0.5, 1.0, -0.25); C(PZ, pz(b_, 0.55), i + 0.5 + 0.004, 1.0, 0.25)
for b in (1, 3, 5, 7, 9): C(WK, wtick(b, 0.5), b, 1.0, 0.2)
for b in (3.75, 7.75): C(WK, wtick(int(b * 4), 0.3), b, 1.0, 0.25)
MEL1 = [(0, 81), (0.5, 84), (1, 81), (1.5, 77), (2, 79), (2.5, 81), (3, 82), (3.5, 79),
        (4, 86), (4.5, 84), (5, 82), (5.5, 79), (6, 84), (6.5, 82), (7, 81), (7.5, 79),
        (8, 77), (8.5, 81), (9, 84), (10, 81), (11, 79), (11.5, 77)]
for b, m in MEL1: C(CE, cel(m, 0.6), b, 1.0, 0.1)
ev(0, f"MUSIC: THE SCORE (ORIGINAL, F major, {BPM:.2f} BPM, 40 beats / loop, frame 0 = a downbeat): pizzicato off-beats + soft tuba downbeats "
      "+ celesta melody + soft wood tick; F | Bb C | F")
# ---- the tail (beats 38-40, frames 692.6-729): the pizzicato tune returns, C7 pickup building into frame 0's downbeat
for b, m, v in ((38, 48, 0.6), (38.5, 52, 0.65), (39, 55, 0.7), (39.25, 58, 0.72), (39.5, 60, 0.78), (39.75, 64, 0.85)):
    C(PZ, pz(m, v), b, 0.4, -0.15)
for b, ms in ((38.5, (64, 70)), (39.5, (67, 70))):
    for m in ms: C(PZ, pz(m, 0.5), b + 0.003, 0.4, 0.25)
C(TU, tub(36, 0.3, 0.7), 38, 0.4); C(TU, tub(31, 0.3, 0.75), 39, 0.4); C(TU, tub(36, 0.2, 0.8), 39.5, 0.4)
for b, m in ((38.5, 79), (39, 82), (39.5, 84), (39.75, 86)): C(CE, cel(m, 0.55), b, 0.4, 0.1)
for b in steps(38, 40, 0.25): C(WK, wtick(int(b * 4) + 50, 0.2 + 0.35 * (b - 38) / 2), b, 0.4, 0.2)
ev(F(694), "MUSIC: 694-729 the shot-1 pizzicato tune returns (C7 pickup: pizz walk-up + tuba + celesta + wood-tick build) into frame 0's downbeat")

# ---- SHOT 2 (from THE LAMP CLICK 226, beat 12.4): THE SCIENCE MARIMBA GROOVE, D dorian: Dm | Dm | Bb | Gm(6) | A -> Dm resolve
OST = {"Dm": (38, [62, 69, 65, 69, 72, 69, 65, 69]), "Bb": (34, [58, 65, 62, 65, 69, 65, 62, 65]),
       "Gm": (31, [55, 62, 58, 62, 64, 62, 58, 62]), "A": (33, [57, 64, 61, 64, 67, 64, 61, 64])}
def mchord(b):
    return "Dm" if b < 16 else "Bb" if b < 18 else "Gm" if b < 20 else "A"
for b in steps(fb(227), 21.0, 0.5):
    ch = mchord(b); root, ost = OST[ch]; k = int(round((b % 4) * 2)) % 8
    acc = 0.75 if k % 2 == 0 else 0.55
    C(MA, mar(ost[k], acc), b, 1.0, (-0.2, 0.2)[k % 2])
    if abs(b % 1) < 1e-6: C(TU, tub(root, 0.16, 0.55), b, 0.8, -0.05)                 # the muted tuba pulse
    else: C(SH, shk(int(b * 2), 0.55), b, 1.0, 0.35)                                       # the off-beat shaker
for b in steps(fb(227), 21.0, 0.25):
    if abs((b * 2) % 1) > 1e-6: C(SH, shk(int(b * 4) + 7, 0.2), b, 1.0, 0.3)
for j, m in enumerate((62, 65, 69, 74)): C(MA, mar(m, 0.7, 1.0), 21.0 + 0.04 * j, 1.0, -0.2 + 0.13 * j)  # resolves toward 386
C(TU, tub(38, 0.6, 0.55), 21.0, 0.8)
for fr_, ms in ((272, (86, 89, 93)), (293, (89, 93, 98)), (339, (93, 98, 101)), (350, (98, 101, 105))):
    for j, m in enumerate(ms): C(ST, cel(m, 0.5, 0.8), fb(fr_) + 0.12 * j, 0.5, 0.3)
ev(F(226), "MUSIC: 'Now' 226 THE LAMP CLICK: the switch to the MYSTERIOUS SCIENCE MARIMBA GROOVE (D dorian mallet ostinato, muted tuba pulse, "
           "off-beat shaker); celesta 'discovery' sparkles on 'doctor' 272 / 'hundreds' 293 / 'fifth' 339 / 'millimeter' 350; resolves to Dm at 383")

# ---- SHOT 3 (HARD CUT 388): THE NOSTALGIC WALTZ, F major, 3-beat groups over the grid (22, 25, 28, 31, 34, 37)
WCH = {"F": (41, (65, 69, 72)), "Bb": (34, (62, 65, 70)), "Gm": (31, (62, 67, 70)), "C7": (36, (64, 67, 70))}
def oompah(g0, ch, v=1.0, oom=True, pahs=(1, 2)):
    root, cv = WCH[ch]
    if oom: C(TU, tub(root, 0.4, 0.7 * v), g0, 1.0, -0.05)
    for o in pahs:
        for j, m in enumerate(cv): C(PZ, pz(m, 0.45 * v), g0 + o + 0.003 * j, 1.0, (-0.3, 0.0, 0.3)[j])
# the waltz's first downbeat ON the cut 388 (off the grid, sample-exact on the cut)
i388 = 388 * 1600
for buf, x, g in ((TU, tub(41, 0.5, 0.8), 1.0), (MB, mbx(77, 0.6), 0.8)):
    xs = pan(x, 0.0); buf[:, i388:i388 + xs.shape[1]] += g * xs
for j, m in enumerate((65, 69, 72)): xs = pan(pz(m, 0.45), (-0.3, 0, 0.3)[j]); PZ[:, i388 + 30 * j:i388 + 30 * j + xs.shape[1]] += xs
oompah(22, "F", 0.9); oompah(25, "Bb", 1.0)
for b, m, v in ((24, 77, 0.55), (24.5, 79, 0.5), (25, 82, 0.6), (26.5, 86, 0.55), (27, 84, 0.6)): C(MB, mbx(m, v), b, 1.0, 0.15)
# THE MEME 505-570: hushed music-box line only (+ the breeze), then near silence: one held soft tuba note 546-570
for b, m, v in ((28, 77, 0.35), (28.5, 81, 0.3), (29, 84, 0.3), (29.5, 81, 0.22)): C(MB, mbx(m, v, 1.0), b, 1.0, 0.2)
C(ST, tub(29, 0.8, 0.45), fb(546), 0.6, 0.0)
# 565-634 GRAVITY + the apple: a soft sparse waltz under the sfx
oompah(31, "Gm", 0.45); oompah(34, "C7", 0.4, True, ())
# FOLLOW 639 (beat 35.06): the waltz returns, cheeky
oompah(35, "F", 1.0, True, (1, 2)); oompah(37, "C7", 0.9, True, ())
for b, m, v in ((35, 84, 0.6), (35.5, 86, 0.55), (36, 84, 0.6), (36.5, 81, 0.55), (37, 79, 0.55), (37.5, 82, 0.5)): C(MB, mbx(m, v), b, 1.0, 0.15)
for b, m in ((35, 84), (36, 81), (37, 79)): C(CE, cel(m, 0.45), b + 0.01, 0.6, -0.15)
# THE YEARS FLY BY 398-424: a rising-falling celesta glissando (F major) ; 'old' 421 a warm tuba note
SC = [77, 79, 81, 82, 84, 86, 88, 89, 91, 93, 94, 96, 98, 100, 101]
gl = SC + SC[-2::-1]
for j, m in enumerate(gl):
    u = j / (len(gl) - 1); C(ST, cel(m, 0.45 + 0.2 * np.sin(np.pi * u), 0.6), fb(399 + 23 * u), 0.55, -0.4 + 0.8 * u)
C(ST, tub(41, 0.7, 0.7), fb(421), 0.9, 0.0)
# 'Seriously' 106-108: the raised-brow sting (a single cheeky pizz 'plunk' + a tiny tuba 'bwomp'), the band drops out for the word
C(ST, pz(48, 0.9, 0.5), fb(106), 0.9, 0.15); C(ST, tub(29, 0.22, 0.8, -1.0), fb(108), 0.9, 0.0)
# the sad little two-note tuba 'wah-wah' 600-632 (original)
C(ST, tub(46, 0.4, 0.6, 0.0), fb(604), 0.8, 0.0); C(ST, tub(45, 0.75, 0.55, -0.6), fb(617), 0.8, 0.0)
ev(F(388), "MUSIC: HARD CUT 388: THE NOSTALGIC WALTZ-FEEL (3-beat groups on the grid: tuba oom + pizz pah-pah + music-box celesta), first "
           "downbeat ON the cut")
ev(F(398), "MUSIC: THE YEARS FLY BY 398-424: a rising-falling celesta glissando; 'old' 421 a warm tuba note")
ev(F(505), "MUSIC: THE MEME 505-546: a hushed music-box line; the deadpan 546-570: near silence, one held soft tuba note")
ev(F(604), "MUSIC: the mock-betrayed beat: a sad little two-note tuba 'wah-wah' 604 / 617 (original)")
ev(F(639), "MUSIC: FOLLOW 639: the waltz returns, cheeky (oom-pah-pah + music-box melody)")
ev(F(106), "MUSIC: 'Seriously' 106-108: a cheeky pizz 'plunk' + a tiny tuba 'bwomp'; the band drops out for the word 108-127")
ev(F(176), "MUSIC: THE BREATH 176-226: the band thins to celesta + tuba (pizz + tick out)")

def env_fr(pts):
    """frame-keyed gain automation over the whole loop"""
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
FR = np.arange(N) / SR * FPS
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
gA = env_fr([(0, 1), (106, 1), (108.5, 0), (126, 0), (131, 1), (176, 1), (184, 0), (215.9, 0), (216, 1), (729, 1)])   # pizz + tick
gB = env_fr([(0, 1), (106, 1), (108.5, 0), (126, 0), (131, 1), (143, 0.7), (196, 0.7), (200, 1), (729, 1)])          # celesta + tuba
MUS = (to_lufs(PZ, -22) * gA + to_lufs(WK, -32) * gA + to_lufs(CE, -24) * gB + to_lufs(TU, -21) * gB + to_lufs(MA, -21) + to_lufs(SH, -33)
       + to_lufs(MB, -24) + to_lufs(ST, -23))
del PZ, TU, CE, WK, MA, SH, MB, ST

def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.7, 0.1, 5, 0.7)

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(729)
def air(cut_lo, cut_hi):
    out = np.zeros((2, nB))
    for c in range(2): out[c] = bp(colored(nB, ra, 1.0), cut_lo, cut_hi, 1) * (0.75 + 0.25 * smooth_noise(nB, ra, 0.18))
    return norm2(out)
bath = circ(0.65 * norm2(G.room_tone(nB / SR, ra, 1.1)) + 0.35 * air(250, 2000), XL)          # warm small-room tone + far evening air (no birds)
lt = tt(N / SR); lh = sum(np.sin(TAU * 110 * k * lt + k) / k ** 1.4 for k in range(1, 6))
clinic = 0.8 * norm2(G.room_tone(N / SR, ra, 0.8)) + 0.12 * air(300, 1200)[:, :N]
clinic = clinic + st(0.05 * lp(lh, 600)) * np.clip((FR - 226) / 4, 0, 1)[None, :]           # the lamp's faint warm hum after 226
del lt, lh
porch = norm2(G.breeze(N / SR, ra, 1.0, 0.2, 700))
leaf = np.stack([bp(colored(N, ra, 0.3), 2500, 7000, 1) for _ in range(2)]) * ((0.5 + 0.5 * np.clip(smooth_noise(N, ra, 0.6), 0, 1)) ** 2)[None, :]
porch = porch + 0.08 * norm2(leaf)
del leaf
bz = env_fr([(0, 1), (508, 1), (520, 2.6), (556, 2.6), (566, 1), (729, 1)])                   # THE MEME's breeze swell 508-566
porch = porch * bz[None, :]
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where(sec_ == 1, clinic, np.where(sec_ == 2, porch * 1.1, bath))
del bath, clinic, porch
ev(0, "AMB: THE BATHROOM golden (CIRCULAR 728 -> 0): soft warm small-room tone + faint far outdoor evening air (filtered noise, no birds)")
ev(F(216), "AMB: THE CLINIC 216-388: a quiet cosy room tone; after 226 the lamp's faint warm hum")
ev(F(388), "AMB: THE PORCH 388-704: a gentle outdoor bed (soft filtered wind + distant leaf rustle, no birds); the breeze swells 508-566")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX (all synthesized) ============================
def boing0(r):
    """THE FRAME-0 SURPRISE BOING: a springy pitch-bent sine with a wobble + a soft low thump + a bright pizz-celesta stab; peak < 40 ms"""
    y = np.zeros((2, ns(1.0)))
    place(y, pan(nrm(G.boing(r, 175, 0.9)), 0.0), 0.0, 0.85)
    place(y, pan(nrm(thump(r, 150, 48, 1.0, 0.35, 0.07)), 0), 0.0, 0.9)
    stab = np.zeros(ns(1.0))
    for j, m in enumerate((53, 65, 69, 72, 77)): G._place_mono(stab, pz(m, 0.9, 0.5), 0.002 * j)
    for m in (81, 84, 89): G._place_mono(stab, cel(m, 0.7, 0.9), 0.0)
    place(y, pan(nrm(stab), 0.1), 0.0, 0.5)
    return fades(y / np.abs(y).max(), 0.0002, 0.1)
def ting(r, m):
    """a bright little glassy candle 'ting' + a tiny '+1' sparkle"""
    y = add(nrm(fm_bell(m2f(m), 0.7, 0.8, 3.5, 1.2, 0.03, 0.22, r)), 0.5 * nrm(celesta(m2f(m), 0.6, r, 0.5)))
    return add(y, at(0.18 * nrm(G.tick(r, 9000, 0.002, 1.0)), 0.03))
def wclick(r, f=1500): return add(nrm(tblock(r, f, 1.0)), 0.3 * nrm(G.tick(r, 3500, 0.0012, 1.0)))
def clack(r): return add(nrm(tblock(r, 700, 1.0)), 0.6 * nrm(G.switch_click(r)), at(0.5 * nrm(tblock(r, 1100, 1.0)), 0.012))
def flapp(r):
    """a gentle papery 'fwup' wing-flap"""
    return fades(add(nrm(G.flap(r, 0.14, 1.0, 500, 3000)), 0.6 * nrm(swipe(r, 0.12, 400, 1500))), 0.003, 0.03)

# 1 THE BATHROOM, golden (0-215)
H(boing0(r_()), 0.0, 1.0, 0, "THE FRAME-0 SURPRISE BOING under the hook: springy pitch-bent sine + wobble, soft low thump, bright pizz-celesta stab")
S(glassy(r_(), F(8), 2000, 6000), F(6), 0.035, 0.25, "THE MIRROR SHIMMER 6-14 (soft glassy) ...")
D(G.boing(r_(), 300, 0.45), F(8), 0.05, 0.2, "... + the reflection's smaller second boing ON 'ears' 8")
D(add(nrm(ratchet(r_(), 0.12, 1800, 3200, 45, 70)), 0.6 * nrm(swipe(r_(), 0.14, 1500, 6000))), F(24), 0.06, 0.25, "THE LONGER TAPE pops 24-30: a quick tape-measure 'zzip' ...")
D(G.tick(r_(), 3000, 0.003, 1.0), F(30), 0.05, 0.25, "... + a soft tick on 30")
D(blip_note(500, 760, 0.2), F(26), 0.035, 0.2, "a tiny 'boop' as his ears grow 26-34")
S(rustle(r_(), 0.5), F(28), 0.025, 0.2, "the ear check 28-50: a soft cloth rustle")
for j, (fr_, m) in enumerate(zip((62, 66, 70, 74, 78), (77, 81, 84, 89, 93))):
    D(add(nrm(wclick(r_(), 1700)), 0.7 * nrm(cel(m, 0.6, 0.8))), F(fr_), 0.05, -0.35 + 0.1 * j,
      "THE PHOTO PINGS 62 / 66 / 70 / 74 / 78: wooden frame clicks + celesta notes climbing an F major arpeggio" if j == 0 else None)
D(pop_(r_(), 350, 1000), F(134), 0.05, -0.3, "the cake pops in 134-140: a soft pop")
CANDLES = [143, 149, 155, 159, 163, 166, 169, 172, 175, 178, 181, 184, 187, 190, 193, 196]
SCT = [77, 79, 81, 82, 84, 86, 88, 89, 91, 93, 94, 96, 98, 100, 101, 103]
for j, fr_ in enumerate(CANDLES):
    D(ting(r_(), SCT[j]), F(fr_), 0.016 + 0.006 * j / 15, -0.35 + 0.02 * j,
      "THE CANDLE 'TING' COUNT-UP on every CANDLES frame 143 ... 196 (16 rising original glassy tings, each with a tiny '+1' sparkle)" if j == 0 else None)
S(shimmer(r_(), F(36), 3000, 8000), F(180), 0.035, 0.1, "THE BREATH 176-216: a soft rising shimmer into the wipe")
S(rustle(r_(), 0.5), F(196), 0.025, -0.1, "the lean 196: a soft rustle")
pn = ns(F(20)); pu = np.linspace(0, 1, pn)
S(fades(band(pn, r_(), lambda T: np.geomspace(300, 3000, len(T)), 0.8, 0.3) * pu ** 1.8, 0.02, 0.01), F(196), 0.06, 0, "THE PUSH 196-216: a soft rising whoosh", split=True)
def tick_wipe(f0, tag):
    D(ratchet(r_(), F(6), 1400, 2600, 14, 32), F(f0), 0.08, 0.0, f"THE TICK WIPE {tag}: a ruler 'tick-tick-tick' ratchet swell ...", split=True)
    S(yellow_whoomf(r_()), F(f0 + 6) - 0.1, 0.11, 0, f"... + a soft yellow 'whoomf' at full cover {f0 + 6} (HARD CUT {f0 + 10} under it) ...", split=True)
    S(twinkles(r_(), 0.25, 5, 94, 106), F(f0 + 7), 0.04, 0.25, None, split=True)
    rv = twinkles(r_(), 0.12, 5, 91, 103)[::-1].copy(); rv = rv[-ns(0.17):]
    S(fades(rv * np.linspace(0, 1, len(rv)) ** 1.5, 0.01, 0.005), F(f0 + 19) - 0.17, 0.035, -0.2, f"... + a reverse shimmer as it opens {f0 + 14}-{f0 + 19}")
tick_wipe(206, "206-225")
# 2 THE CLINIC (216-387)
D(pat(r_()), F(220), 0.03, -0.3, "the doctor's mitten on the puck 218-224: a soft pat")
H(add(nrm(G.switch_click(r_())), 0.45 * nrm(thump(r_(), 140, 55, 1.0, 0.15, 0.04))), F(226), 0.7, -0.3, "'Now' 226: THE LAMP CLICK (crisp switch click + a small kick) ...")
S(hum_on(r_()), F(226) + 0.02, 0.08, -0.3, "... + the warm soft 'hum-on' swell (the switch to the marimba groove)")
D(slide_wood(r_(), F(8), 500, 1400), F(258), 0.04, -0.1, "the ruler raise 258-266: a light wooden slide")
bip = lambda f: fades(np.sin(TAU * f * tt(0.06)) * np.exp(-tt(0.06) / 0.02), 0.001, 0.01)
for j, fr_ in enumerate((272, 282, 293, 304, 314)):
    D(bip(2637.0), F(fr_), 0.04, -0.1, "RULER TICK BLIPS ON 272 / 282 / 293 / 304 / 314 (short clean high blips)" if j == 0 else None)
for j, fr_ in enumerate((272, 282)): D(clack(r_()), F(fr_) + 0.01, 0.055, 0.3, "TALLY CLICKS 272 / 282 (a chunky counter clack)" if j == 0 else None)
D(ratchet(r_(), F(7), 1800, 2400, 40, 55), F(284), 0.05, 0.3, "the TALLY ROLL 284-291 (a fast clicky reel) ...")
D(add(nrm(clack(r_())), at(0.7 * nrm(fm_bell(2093.0, 0.8, 0.7, 2.0, 1.2, 0.05, 0.3, r_())), 0.015)), F(291), 0.06, 0.3, "... settling with a 'ding-clack' on 291")
for j, fr_ in enumerate((277, 287, 298, 309)):
    D(bwip(r_(), 420 + 30 * j, 900 + 40 * j), F(fr_), 0.03, 0.4, "the patients' happy hops off after each measure (soft synth 'bwip's, no voices)" if j == 0 else None)
D(add(nrm(glassy(r_(), 0.3, 1500, 4500)), 0.6 * nrm(G.bloop(700, 1700, 0.12, 1.0, 0.03, 0.1))), F(332), 0.05, 0.2, "THE LOUPE pops 332-338: a glassy 'pwing' ...")
D(pop_(r_(), 450, 1200), F(334), 0.04, -0.2, "... + the '0.2 mm' label pop")
D(twinkles(r_(), 0.15, 4, 98, 108), F(339), 0.035, 0.2, "a tiny bright sparkle as the gap highlights 338-344")
# 3 THE PORCH (388-703)
for j, fr_ in enumerate((401, 427, 505, 531)):
    D(lp(thump(r_(), 110, 60, 1.0, 0.25, 0.05), 400), F(fr_), 0.03 if fr_ < 450 else 0.02, -0.1, "the rocker's gentle wooden rock: soft low thuds" if j == 0 else None)
S(G.whoosh(F(26), r_(), F(13), 300, 2600, 0.9, 0.25, 0.3), F(398), 0.07, 0.0, "THE YEARS FLY BY 398-424: a long airy TIME-LAPSE WHOOSH (+ the celesta glissando)")
D(slide_wood(r_(), F(8), 700, 1600), F(442), 0.035, 0.3, "THE EAR RULER slides in 442-450: a soft slide")
D(pop_(r_(), 400, 1100), F(452), 0.04, 0.3, "'+1 cm' pops 452-458: a soft pop ...")
D(blip_note(330, 520, F(14)), F(452), 0.03, 0.25, "... + a gentle 'boop' as his ears grow 452-466")
for k, fr_ in enumerate(range(512, 563, 10)):       # flapAt.ph = (f - 512) / 10 * 2 pi: 3 flaps a second
    a = float(np.interp(fr_ + 5, [512, 520, 528, 548, 556, 562], [0, 0.6, 1, 1, 0.3, 0]))
    if a > 0.05: D(flapp(r_()), F(fr_ + 5), 0.04 * a, (-0.3, 0.3)[k % 2], "THE MEME: SOFT WING-FLAPS 512-562 (papery 'fwup' synced to the ear flaps, ~3 / s)" if k == 0 else None)
D(add(nrm(G.bloop(220, 900, 0.3, 1.0, 0.12, 0.2)), 0.3 * nrm(G.bubbles_small(r_(), 0.25, 30))), F(530), 0.05, 0.0, "THE LIFT 'BLOOP' ON 530-532 (soft rising bubbly bloop)")
D(lp(G.bloop(260, 110, 0.3, 1.0, 0.12, 0.3), 900), F(552), 0.05, 0.0, "a soft settle 'bwomp' 552")
D(add(nrm(np.sin(phase(np.geomspace(110, 55, ns(0.6)))) * np.exp(-tt(0.6) / 0.22)), 0.4 * nrm(thump(r_(), 90, 40, 1.0, 0.4, 0.1))),
  F(563), 0.05, 0.0, "'GRAVITY' pops 563-569: a low soft 'dwoom'")
ad = np.zeros(ns(F(15) + 0.8))
for j, m in enumerate([96, 94, 93, 91, 89, 88, 86, 84, 82, 81, 79, 77]):
    u = (j / 11) ** 0.5; G._place_mono(ad, cel(m, 0.6, 0.5), F(14) * u)
D(ad, F(584), 0.045, 0.3, "THE APPLE DROP 584-598: a descending celesta glissando (no slide whistle)")
D(lp(add(nrm(thump(r_(), 120, 55, 1.0, 0.25, 0.04)), 0.4 * nrm(pat(r_()))), 700), F(598), 0.06, 0.25, "a SOFT APPLE CATCH THUD ON 598 (muffled, no bonk)")
D(G.blip(330, 480, 0.35, 1.0, 0.03, 0.15), F(602), 0.025, 0.2, "'stretching' 600-613: a tiny stretchy 'boop'")
K(twinkles(r_(), 0.3, 6, 96, 108), F(634), 0.06, -0.2, "'Follow' 639: the apple -> sign sparkle (a bright little twinkle 634-640)")
for j, fr_ in enumerate((652, 660)): D(pz(67 + 5 * j, 0.7), F(fr_), 0.03, -0.2, "the nod 650-666: two soft pizz plucks" if j == 0 else None)
D(poof(r_()), F(686), 0.05, -0.2, "THE POOF 686-694: a soft puff")
tick_wipe(694, "694-713")
# 4 THE BATHROOM tail (704-728) -> frame 0
S(rustle(r_(), 0.45), F(707), 0.025, -0.1, "young BEAN's lean 706-716: a soft rustle")
S(riser(r_(), F(13), 500, 5000), F(716), 0.05, 0.0, "the startle 716-724 builds into frame 0's boing (THE LOOP): an airy riser + the wood-tick build")
ev(F(729) - 0.001, "THE LOOP 728 -> 0: no fade; room tone + music circular, the pizz pickup lands on frame 0's BOING + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "s": (make_ir(0.5, 47, pre=0.006, hf=0.6), 0.07),
      "d": (make_ir(0.4, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.5, 17, pre=0.01, hf=0.85), 0.04),
      "k": (make_ir(0.9, 71, pre=0.01, hf=0.8), 0.08)}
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
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -24.0))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -32.0))
STING_REL = float(os.environ.get("STING_REL", -6.0))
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
hit = rel(BUS["h"], HIT_REL); sting_ = rel(BUS["k"], STING_REL)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))   # music -8 dB under every word (+ a 2.2 kHz carve)
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting_ * 10 ** ((-6.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
del BUS, hit, sting_
s = s + mk   # stem_sfx = room/dry sfx + stingers
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N) and mix.shape[1] == 1166400
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 58, "HOOK"), (58, 140, "PHOTOS+SER"), (140, 216, "CANDLES+BR"), (216, 268, "LAMP"), (268, 330, "MEASURE"), (330, 388, "LOUPE"),
                     (388, 440, "YEARS"), (440, 505, "EAR RULER"), (505, 570, "MEME"), (570, 639, "GRAVITY"), (639, 704, "FOLLOW"), (704, 729, "LOOP")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("BOING 0", 0, 6), ("SERIOUSLY 106", 106, 112), ("CLICK 226", 226, 232), ("TALLY 291", 291, 297), ("LOUPE 332", 332, 338),
                     ("LIFT 530", 530, 536), ("CATCH 598", 598, 604), ("FOLLOW 634", 634, 640)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
