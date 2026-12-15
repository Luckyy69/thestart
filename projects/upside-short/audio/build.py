# Sound for "Upside Down" (UpsideShort), Bean Stories: 22.633 s (679 frames @ 30 fps), 48 kHz stereo, N = 1086400.
# Adapted from stomach-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app sound, no real song, jingle, cartoon or music-hall standard). No sfx_gen voice functions are used.
# Cues keyed off /home/user/lookmatch/UPSIDE_BRIEF.md (AUDIO) + src/videos/upside/story.ts (CUTS 80/249/586, PAUSE 206-249, THE ROLL 341-372,
# DAY_FLIPS 404..416, roomAt.pendulum, meme 547-586, roll back 648-676) + ../voice/words.json.
# THE SCORE: an ORIGINAL bouncy PIZZICATO cue in G major at 84.83 BPM, EXACTLY 32 beats per loop (beat b at b * 33950 samples); the
# "topsy-turvy" motif's second half is the first half's diatonic INVERSION. THE STUDY (249-586) turns into an ORIGINAL music-hall waltz.
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, brass, celesta, sub_bass, fm_bell, bassoon, cymbal, organ, cello)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 679
DUR = TOTAL / FPS; N = 1086400
assert TOTAL * SR // FPS == N == 1086400 and abs(DUR - 679 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 33950
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 679)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 80, 249, 586, 679]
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
    if split:   # a sound that runs across a hard cut (the whoosh at 18): placed in every section it touches
        for i in range(LAST + 1): place(B[(i, kind)], x, t - F(CUTS[i]), g)
    else:
        i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def S(x, t, g=1.0, p=0.0, name=None, split=False): put("s", x, t, g, p, name, split=split)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("STING: " + name) if name else None)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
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
def zing_up(r, d=0.22, f0=1800, f1=7200, g=1.0, trem=0.0):
    """a fast RISING glassy chirp + an optional tremolo shimmer tail"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = ndimage.uniform_filter1d(f0 * (f1 / f0) ** (u ** 0.8), ns(0.002))
    ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2.76 * ph + 0.4) + 0.18 * np.sin(5.4 * ph + 1.0)
    y += 0.25 * hp(r.standard_normal(n), 6000) * u
    env = np.clip(t / 0.006, 0, 1) * np.interp(u, [0, 0.7, 1], [0.6, 1.0, 0.0]) ** 1.2
    tl = 0.35 + 0.5 * (trem > 0)
    tail = modal(tl, [(min(f1, 9000), 0.3, 0.08 + 0.15 * (trem > 0)), (min(f1 * 1.5, 14000), 0.15, 0.05 + 0.1 * (trem > 0))], r)
    if trem: tail = tail * (0.45 + 0.55 * np.abs(np.sin(TAU * trem * tt(tl))))[:len(tail)]
    return fades(add(y * env, at(tail, d * 0.9)) * g, 0.001, 0.04)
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
    """a springy 'boing-oing' synth wobble (optional upward bend = a question)"""
    t = tt(d); f = f0 * (1 + up * np.clip(t / d, 0, 1)) * (1 + 0.28 * np.exp(-t / (d * 0.4)) * np.sin(TAU * wob * t)); ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2 * ph + 0.5) + 0.12 * np.sin(3.01 * ph)
    return fades(y * np.exp(-t / (d * 0.35)) * np.clip(t / 0.004, 0, 1), 0.001, 0.04)
def shaker(r, g=1.0):
    t = tt(0.07); return fades(bp(r.standard_normal(len(t)), 4000, 11000, 2) * np.interp(t, [0, 0.015, 0.07], [0.3, 1, 0]) * g, 0.002, 0.01)
def wblock(r, f=1250, g=1.0): return fades(lp(G.woodblock(r, f, 1.0, 0.07), 5000) * g, 0.0003, 0.01)
def fwip(r): return add(nrm(G.whoosh(0.18, r, 0.05, 1200, 4000, 0.7, 0.06, 0.3)), 0.5 * nrm(G.bloop(900, 400, 0.12, 1.0, 0.04, 0.1)))
def soft_whoosh(r, d=0.6): return G.whoosh(d, r, d * 0.5, 250, 1400, 0.9, 0.15, 0.15)
def ceramic(r, f=None, d=0.25):
    """a small ceramic tile tone (stiff, inharmonic, short)"""
    f = f or float(r.uniform(2300, 3400))
    y = modal(d, [(f, 1.0, 0.05), (f * 2.32, 0.6, 0.025), (f * 3.9, 0.35, 0.012), (f * 0.61, 0.25, 0.03)], r)
    t = tt(d); y += hp(r.standard_normal(len(t)), 4000) * np.exp(-t / 0.0007) * 0.5
    return fades(y, 0.0003, 0.03)
def crunch(r, d=0.12, g=1.0):
    return fades(G.crackle(r, d, 500, (1500, 8000), [(0, 1), (0.3, 0.6), (1, 0)], 1.0) * g, 0.0005, 0.02)
def nibble(r):
    """a crisp little cartoon chomp: a tiny synth 'nom' + a ceramic crunch"""
    y = np.zeros(ns(0.4))
    G._place_mono(y, nrm(G.bloop(320, 210, 0.11, 1.0, 0.04, 0.3)) * 0.6, 0.0)
    G._place_mono(y, nrm(crunch(r, 0.1)) * 0.9, 0.012)
    G._place_mono(y, nrm(ceramic(r, None, 0.2)) * 0.45, 0.018)
    return fades(y, 0.0005, 0.04)
def ratchet(r, d=0.3, rate0=30, rate1=30, f=2400):
    y = np.zeros(ns(d + 0.06)); tm = 0.0
    while tm < d:
        u = tm / d; G._place_mono(y, tik(r, f * float(r.uniform(0.9, 1.1)), 0.6 + 0.4 * r.uniform()) + 0.4 * fit(G.woodblock(r, 900, 1.0, 0.03), ns(0.05)), tm)
        tm += 1.0 / (rate0 + (rate1 - rate0) * u)
    return fades(y, 0.001, 0.03)
def cal_flip(r):
    """a papery 'fwip-tear': a page flap + a short tear crackle"""
    y = np.zeros(ns(0.3))
    G._place_mono(y, nrm(G.page(r, 1.0)), 0.0)
    G._place_mono(y, 0.6 * nrm(breath(r, 0.12, 2500, 7000, True, 0.01)), 0.01)
    G._place_mono(y, 0.45 * nrm(G.crackle(r, 0.09, 700, (2500, 9000), [(0, 0.3), (0.3, 1), (1, 0)], 1.0)), 0.06)
    return fades(y, 0.001, 0.03)
def slime_swish(r, d=0.24):
    """a wet glossy 'shlup-swish' roller stroke"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d * 0.4, d], [700, 2600, 1100]), 0.55, 0.5) * np.sin(np.pi * t / d) ** 1.2
    w = G.bubbles(d, r, 120, 500, 2200, (0.004, 0.012), np.sin(np.pi * t / d), rise=(8, 20))
    y = nrm(z) + 0.45 * nrm(w)
    G._place_mono(y, 0.5 * nrm(G.bloop(260, 520, 0.09, 1.0, 0.03, 0.2)), 0.0)
    return fades(y, 0.004, 0.03)

# ============================ THE SCORE (ORIGINAL) ============================
@lru_cache(maxsize=None)
def mar(m, vel=0.6, dur=0.9):
    """a marimba bar: fundamental + the tuned 4th / 10th partials + a soft mallet knock"""
    f = m2f(m); r = rng(int(m * 31 + vel * 100)); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.45 * (330 / f) ** 0.5), (f * 3.93, 0.35 * vel, 0.06), (f * 9.2, 0.1 * vel, 0.015)], r)
    y += lp(r.standard_normal(len(t)), 1800) * np.exp(-t / 0.003) * 0.25
    return fades(y * vel * (1 - np.exp(-t / 0.0008)), 0.0005, 0.06)
@lru_cache(maxsize=None)
def xylo(m, vel=0.6):
    f = m2f(m); r = rng(int(m * 37)); d = 0.45; t = tt(d)
    y = modal(d, [(f, 1.0, 0.12), (f * 3.0, 0.45, 0.04), (f * 6.1, 0.15, 0.012)], r)
    y += hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.0008) * 0.3
    return fades(y * vel, 0.0003, 0.04)
@lru_cache(maxsize=None)
def pz(m, vel=0.6, dur=0.5, bright=0.45):
    return pluck(m2f(m), vel, rng(int(m * 997 + vel * 100 + dur * 10)), dur, bright, 0.18)
@lru_cache(maxsize=None)
def tuba(m, d=0.28, vel=0.75):
    return fades(lp(brass(m2f(m), d, vel, rng(int(m * 13 + d * 100)), "tuba", scoop=-25, rel=0.06), 2200), 0.002, 0.02)
@lru_cache(maxsize=None)
def bsn(m, d=0.3, vel=0.6):
    return bassoon(m2f(m), d, vel, rng(int(m * 17)), 0.05)
@lru_cache(maxsize=None)
def pbass(m, dur=0.3, vel=0.8):
    """plucky bass: round sub + a short filtered pluck on top"""
    y = add(sub_bass(m2f(m), dur, vel, 0.05, 0.15), 0.4 * lp(pluck(m2f(m), vel, rng(m), dur + 0.1, 0.6, 0.12), 1400))
    return fades(y, 0.001, 0.02)
@lru_cache(maxsize=None)
def mpulse(m, vel=0.5):
    """a muted-brass pulse note"""
    y = brass(m2f(m), 0.11, vel, rng(m * 5), "soft", scoop=-20, rel=0.05)
    return fades(lp(peq(hp(y, 200), 1100, 6, 1.4), 3000), 0.002, 0.02)
def chord_stab(r, ms, d=0.35):
    t = tt(d + 0.2); y = np.zeros(len(t))
    for m in ms:
        for dt in (-8, 8):
            ph = phase(np.full(len(t), m2f(m) * 2 ** (dt / 1200)))
            y += sum(np.sin(k * ph) / k for k in range(1, 16)) * np.exp(-t / (d * 0.5)) * np.clip(t / 0.01, 0, 1)
    return fades(lp(y, 3500), 0.002, 0.08)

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

# ============================ UPSIDE-DOWN KIT (own synthesis) ============================
@lru_cache(maxsize=None)
def piano(m, dur=0.6, vel=0.6):
    """a warm upright-piano note: slightly inharmonic decaying partials + a soft felt hammer knock (synth)"""
    f = m2f(m); r = rng(int(m * 53 + dur * 10 + vel * 100)); t = tt(dur + 0.3)
    modes = [(f * k * np.sqrt(1 + 0.0004 * k * k), 1.0 / k ** 1.1, 1.2 * (220 / f) ** 0.5 / (1 + 0.5 * (k - 1))) for k in range(1, 9) if f * k < 9000]
    y = modal(dur + 0.3, modes, r)
    y = y * np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.06))
    y += lp(r.standard_normal(len(t)), 1500) * np.exp(-t / 0.004) * 0.15
    return fades(lp(y, 4500) * vel, 0.001, 0.05)
@lru_cache(maxsize=None)
def clar(m, d=0.5, vel=0.6, vib=8.0):
    """a warm clarinet-like reed voice (odd harmonics, delayed vibrato), synth, NOT a sample"""
    f0 = m2f(m); r = rng(int(m * 71 + d * 100)); n = ns(d + 0.12); t = np.arange(n) / SR
    vb = (vib / 1200) * np.clip((t - 0.15) / 0.2, 0, 1) * np.sin(TAU * 5.2 * t)
    ph = phase(f0 * 2 ** vb)
    y = np.sin(ph) + 0.45 * np.sin(3 * ph + 0.3) + 0.25 * np.sin(5 * ph + 0.7) + 0.12 * np.sin(7 * ph + 1.1) + 0.06 * np.sin(2 * ph)
    y += 0.02 * lp(r.standard_normal(n), 3000)
    env = np.clip(t / 0.04, 0, 1) * np.where(t < d, 1.0, np.exp(-(t - d) / 0.04))
    return fades(lp(y * env * vel, 3200), 0.002, 0.03)
def wobble_tone(m, d, vel=0.5, depth=0.018, rate=4.2):
    """the WOBBLY held note: a soft triangle doubling with a seasick vibrato (the world is upside down)"""
    return tri_synth([(0, m2f(m)), (d, m2f(m))], d, 2200, depth, rate) * vel
def wow(x, a, b, cents):
    """variable-rate read of x[:, a:b] (pitch curve in cents, drift forced to zero at b: start + end stay on the grid)"""
    n = b - a; rr = 2 ** (np.asarray(cents) / 1200.0)
    p = np.concatenate([[0.0], np.cumsum(rr[:-1])])
    p -= (p[-1] - (n - 1)) * np.linspace(0, 1, n)
    idx = np.arange(n)
    x[:, a:b] = np.stack([np.interp(p, idx, x[c, a:b]) for c in range(2)])
def tape_stop(x, a, b):
    """a TAPE-STOP pitch dive over x[:, a:b] (read rate 1 -> 0.05)"""
    n = b - a; u = np.linspace(0, 1, n); rr = 1 - 0.95 * u ** 1.3
    p = np.cumsum(rr); idx = np.arange(n)
    y = np.stack([np.interp(p, idx, x[c, a:b]) for c in range(2)]) * np.clip((1 - u) / 0.15, 0, 1)
    x[:, a:b] = y
def scratch_src(r, d=0.8):
    """the scrubbed source for the synthetic record scratch: a pizz chord + band noise (no recording)"""
    y = np.zeros(ns(d))
    for m in (55, 62, 67, 71): G._place_mono(y, fit(pz(m, 0.7, d, 0.6), ns(d)), 0.0)
    return nrm(y) + 0.3 * nrm(bp(r.standard_normal(ns(d)), 800, 4000, 1))
def rec_scratch(r, d=0.4): return G.record_scratch(r, scratch_src(r), d)
def glassy(r, d=0.5, f0=700, f1=2600):
    """a glassy 'shwoom': a rising band of noise + soft inharmonic glass partials"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.5, 0.3)
    f = f0 * (f1 / f0) ** u; ph = phase(f)
    tone = np.sin(ph) + 0.4 * np.sin(2.76 * ph) + 0.2 * np.sin(5.4 * ph)
    return fades((nrm(z) + 0.35 * tone) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.2, 0.01, 0.04)
def bonk(r):
    """a hollow wooden comic 'bonk'"""
    y = modal(0.35, [(310, 1.0, 0.07), (720, 0.5, 0.03), (1180, 0.25, 0.015), (190, 0.4, 0.05)], r)
    t = tt(0.35); y += lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002) * 0.6
    return fades(y, 0.0003, 0.04)
def chunk(r):
    """a deep plastic 'KA-CHUNK' button click"""
    y = np.zeros(ns(0.5))
    G._place_mono(y, nrm(G.switch_click(r)) * 0.6, 0.0)
    G._place_mono(y, nrm(modal(0.2, [(420, 1.0, 0.03), (980, 0.5, 0.015), (1700, 0.25, 0.008)], r)) * 0.9, 0.035)
    G._place_mono(y, nrm(thump(r, 130, 50, 1.0, 0.25, 0.05)) * 0.9, 0.035)
    return fades(y, 0.0003, 0.05)
def pour(r, d=0.4):
    """a soft bubbly pour tone (no trickle, no glug)"""
    t = tt(d); w = G.bubbles(d, r, 90, 500, 1600, (0.006, 0.02), np.sin(np.pi * t / d), rise=(6, 14))
    tone = tri_synth([(0, 420), (d, 760)], d, 1500, 0.01, 7.0) * 0.4
    return fades(add(nrm(lp(w, 3000)), tone), 0.01, 0.05)
def chime3(r, ms, gap=0.07):
    """an ORIGINAL 3-note glock + celesta arpeggio"""
    y = np.zeros(ns(1.6))
    for j, m in enumerate(ms):
        G._place_mono(y, add(nrm(glock(m2f(m), 0.8, r, 1.2)), 0.6 * nrm(celesta(m2f(m + 12), 0.6, r, 1.0))), j * gap)
    return fades(y, 0.0005, 0.1)
def twinkles(r, d=0.6, k=6, lo=88, hi=100):
    y = np.zeros(ns(d + 0.7))
    for j in range(k): G._place_mono(y, celesta(m2f(int(r.integers(lo, hi))), float(r.uniform(0.3, 0.7)), r, 0.6), float(r.uniform(0, d)))
    return y

# ============================ THE SCORE (ORIGINAL) ============================
# THE TOPSY-TURVY MOTIF (8 beats, G major): the first half (G B D C E D B A) and its exact DIATONIC INVERSION about D
# (A F# D E C D F# G): the phrase literally turns upside down and lands on the tonic.
SCL = [67, 69, 71, 72, 74, 76, 78, 79, 81]
H1 = [(0, .5, 0), (.5, .25, 2), (.75, .25, 4), (1, .5, 3), (1.5, .5, 5), (2, .5, 4), (2.5, .5, 2), (3, 1, 1)]
MOT_A = [(b, d, SCL[g]) for b, d, g in H1]
MOT_B = [(b + 4, d, SCL[8 - g]) for b, d, g in H1]
CHD = {"G": (43, (59, 62, 67)), "C": (48, (60, 64, 67)), "D": (38, (62, 66, 69)), "D7": (38, (60, 62, 66)), "Em": (40, (59, 64, 67)),
       "Cw": (36, (60, 64, 67)), "G7w": (43, (59, 62, 65)), "Fw": (41, (60, 65, 69)), "Dm7w": (38, (60, 62, 65)), "Am": (45, (60, 64, 69))}
def oompah(buf, b0, b1, ch, bg=0.4, pzg=0.12, wb=0.0, br=0.0):
    root, tri = CHD[ch]
    for b in steps(b0, b1, 0.5):
        on = near(b % 1, 0); rr = r_()
        if on: C(buf, pbass(root + 12 if int(round(b)) % 2 == 0 else root + 19, 0.24, 0.8), b, bg, -0.05)
        else:
            for j, m in enumerate(tri): C(buf, pz(m, 0.55, 0.3, 0.5), b, pzg, 0.25 - 0.25 * j)
        if wb and not on: C(buf, wblock(rr, 1500), b, wb, 0.35)
        if br and not on: C(buf, G.hat(rr, 1.0, 0.09, 0.03), b, br, -0.3)   # a light brushed-snare tick
def lead(buf, notes, b0, g=0.3, cel=0.0, bs=0.0, wob=0.0, p=-0.1):
    for b, d, m in notes:
        C(buf, pz(m, 0.65, max(0.35, d * BEAT_SEC * 1.5), 0.55), b0 + b, g, p)
        if cel: C(buf, celesta(m2f(m + 12), 0.5, r_(), 0.8), b0 + b, cel, 0.25)
        if bs: C(buf, bsn(m - 12, max(0.14, d * BEAT_SEC * 0.85), 0.55), b0 + b, bs, 0.15)
        if wob and d >= 0.5: C(buf, wobble_tone(m, d * BEAT_SEC * 1.1, 1.0), b0 + b, wob, -0.2)

# ---- THE PARK (shots 1 + 4): one circular buffer
PIC = np.zeros((2, N))
for b0, b1, ch in ((0, 2, "G"), (2, 4, "D")):   # shot 1: light, curious
    oompah(PIC, b0, b1, ch, 0.36, 0.08, 0.0, 0.0)
    C(PIC, pad([m2f(x - 12) for x in CHD[ch][1]], (b1 - b0) * BEAT_SEC, 0.12, r_(), att=0.2, rel=0.4, warm=900), b0, 1.0)
lead(PIC, MOT_A, 0, 0.3, cel=0.05, wob=0.05)
for b0, b1, ch in ((27.5, 28, "G"), (28, 30, "D7"), (30, 31, "D"), (31, 32, "G")):   # shot 4: fuller
    oompah(PIC, b0, b1, ch, 0.42, 0.11, 0.045, 0.03)
    C(PIC, pad([m2f(x - 12) for x in CHD[ch][1]], (b1 - b0) * BEAT_SEC, 0.16, r_(), att=0.12, rel=0.4, warm=1100), b0, 1.0)
lead(PIC, MOT_B, 24, 0.32, cel=0.08, bs=0.06, wob=0.04)
for j, m in enumerate((67, 69, 71, 72, 74, 76, 78, 79)):   # a pizz + glock run up INTO frame 0
    C(PIC, pz(m + 12, 0.5, 0.25, 0.6), 31.0 + j * 0.125, 0.08, -0.3 + 0.08 * j); C(PIC, glock(m2f(m + 12), 0.4, r_(), 0.5), 31.0 + j * 0.125, 0.04, 0.2)
rsw = tri_synth([(0, 260), (F(679 - 664) * 0.85, 520), (F(679 - 664), 390)], F(679 - 664), 1800, 0.0) * np.linspace(0, 1, ns(F(15))) ** 2
C(PIC, rsw, fb(664), 0.25, 0.0)   # the reversed-sounding swell (flips pitch at the end) INTO the hit
C(PIC, pan(riser(r_(), F(679 - 662), 300, 5000), 0) * 0.06, fb(662))
C(PIC, pad([m2f(x) for x in (50, 57, 62, 66, 72)], F(16), 0.18, r_(), att=0.4, rel=0.05, warm=1500), fb(662), 0.5)
wow(PIC, ns(F(2)), ns(F(62)), 14 * np.sin(TAU * 0.9 * np.arange(ns(F(60))) / SR) * np.sin(np.pi * np.linspace(0, 1, ns(F(60)))))   # shot 1: seasick wobble
uR = np.linspace(0, 1, ns(F(28))); wow(PIC, ns(F(648)), ns(F(676)), 45 * np.sin(TAU * 2.2 * uR * F(28)) * np.sin(np.pi * uR) ** 1.5)   # THE ROLL BACK wobble
ev(0, f"MUSIC: THE SCORE (original bouncy PIZZICATO cue, G major, {BPM:.2f} BPM, 32 beats / loop, frame 0 = a downbeat): THE PARK: the topsy-turvy motif (first half G B D C E D B A) on pizz + celesta, wobbly-vibrato held notes")

# ---- THE EYE CINEMA (80-249)
EYE = np.zeros((2, N))
pause_b = fb(206); now_b = fb(249)
for b0, b1, ch in ((3.75, 5.0, "G"), (6.0, 7.73, "D7"), (9.14, pause_b, "G")):
    oompah(EYE, b0, b1, ch, 0.42, 0.12, 0.04, 0.025)
C(EYE, organ([m2f(x) for x in (55, 59, 62)], (pause_b - 3.8) * BEAT_SEC, 0.22, r_(), att=0.4, rel=0.6, leslie=4.5), 3.8, 0.5)   # the 'cinema organ' colour
lead(EYE, MOT_A[:4], 4, 0.3, cel=0.08, bs=0.05)                       # the motif fuller: pizz + celesta + bassoon
for j, m in enumerate((91, 88, 86, 83, 79, 76, 74, 71, 67, 64, 62, 59)):   # 'flips the picture' 110-120: a downward tumbling pizz run
    C(EYE, pz(m - 12, 0.6, 0.25, 0.6), fb(110) + j * fb(10) / 12, 0.18, 0.4 - 0.07 * j)
lead(EYE, [(b - 4, d, m) for b, d, m in MOT_B[:5]], 6, 0.3, cel=0.06, bs=0.07)   # the inversion answers
for j, b in enumerate(steps(fb(164), fb(180), 0.25)):                 # 'quietly' 164-180: a sneaky tiptoe staccato
    m = (50, 52, 54, 55, 57, 55, 54, 52)[j % 8]
    C(EYE, pz(m + 12, 0.45, 0.1, 0.35), b, 0.16, 0.3 if j % 2 else -0.3)
    if j % 2 == 0: C(EYE, pbass(m - 12, 0.1, 0.6), b, 0.2, -0.05)
for j, m in enumerate([55, 57, 59, 60, 62, 64, 66, 67, 69, 71, 72, 74, 76, 78, 79, 81, 83, 86]):   # 182-192: the 'spin' gliss up
    C(EYE, pz(m, 0.5 + 0.015 * j, 0.25, 0.6), fb(182) + j * fb(10.5) / 18, 0.13, -0.5 + 0.06 * j)
C(EYE, chord_stab(r_(), [55, 62, 67, 71, 74, 79], 0.6) * np.ones((2, 1)), fb(194), 0.13)   # into the ta-da
for b in steps(pause_b, now_b, 0.5):                                 # THE PAUSE: thinned to pizz
    on = near(b % 1, 0)
    C(EYE, pz(43 + 12 if on else 50 + 12, 0.45, 0.3, 0.4), b, 0.14 if on else 0.09, -0.1)
    if on and int(round(b)) % 2 == 0: C(EYE, celesta(m2f(83), 0.35, r_(), 0.8), b + 0.5, 0.04, 0.3)
C(EYE, bsn(43, 0.9, 0.5), fb(222), 0.12, 0.1)                       # Brainy's contented bassoon note 222
ev(F(80), "MUSIC: THE EYE CINEMA 80-249: the motif fuller (pizz + bassoon + celesta) over a 'cinema organ' pad; tumbling pizz run 110-120; tiptoe staccato 164-180; spin gliss 182-192 into the ta-da 194; THE PAUSE thins to pizz; contented bassoon 222")

# ---- THE STUDY: an ORIGINAL old-timey music-hall WALTZ (bar = 1.5 grid beats: oom-pah-pah), C major, from 249
WAL = np.zeros((2, N))
meme_b = fb(547)
C(WAL, tuba(36, 0.6, 0.85), fb(249), 0.4, -0.05)
C(WAL, pad([m2f(x) for x in (48, 55, 64)], 0.8, 0.15, r_(), att=0.05, rel=0.5, warm=800), fb(249), 1.0)
BARS = ["Cw", "Cw", "G7w", "G7w", "Dm7w", "Cw", "Fw", "Cw", "G7w", "Cw"]
for k, ch in enumerate(BARS):
    b0 = 12 + 1.5 * k; root, tri = CHD[ch]
    for j in range(3):
        b = b0 + 0.5 * j
        if b >= meme_b - 1e-6: break
        if j == 0: C(WAL, tuba(root if k % 2 == 0 else root + 7, 0.28, 0.75), b, 0.42, -0.05)
        else:
            for q, m in enumerate(tri): C(WAL, piano(m, 0.22, 0.55), b, 0.09, 0.2 - 0.15 * q)
            C(WAL, G.hat(r_(), 1.0, 0.1, 0.035), b, 0.025, -0.3)
MEL = [(12, 1.0, 76), (13, .5, 74), (13.5, .5, 72), (14, .5, 76), (14.5, .5, 79), (15, 1.0, 77), (16, .5, 76), (16.5, 1.5, 74),
       (18, .5, 71), (18.5, .5, 74), (19, .5, 77), (19.5, 1.0, 76), (20.5, .5, 79), (21, .5, 81), (21.5, .5, 79), (22, .5, 77),
       (22.5, 1.0, 76), (23.5, .5, 72), (24, .5, 74), (24.5, .5, 77), (25, .5, 71), (25.5, .25, 72)]
for b, d, m in MEL:
    C(WAL, clar(m - 12, d * BEAT_SEC * 0.95, 0.6), b, 0.16, -0.12)
    C(WAL, cello(m2f(m), d * BEAT_SEC * 0.9, 0.5, r_(), att=0.05, rel=0.12, vib=12), b, 0.06, 0.2)   # a warm violin double
for j, m in enumerate((67, 69, 71, 72, 74, 76, 79)):                 # 'scientist' 294: a proud little flourish
    C(WAL, clar(m, 0.08, 0.6), fb(289) + j * 0.09, 0.12, 0.1); C(WAL, glock(m2f(m + 12), 0.4, r_(), 0.5), fb(289) + j * 0.09, 0.03, 0.3)
C(WAL, chord_stab(r_(), [48, 60, 64, 67, 72, 76], 0.5) * np.ones((2, 1)), fb(417), 0.12)   # 'days' 417: a waltz chord hit
C(WAL, chord_stab(r_(), [48, 55, 64, 67], 0.3) * np.ones((2, 1)), fb(324), 0.06)
# THE MEME: one sustained warm piano chord
for m in (48, 55, 64, 67, 71, 76): C(WAL, piano(m, F(39), 0.55), meme_b, 0.12, 0.0)
# THE ROLL 341-380: the waltz bends down and back (+ flutter); the dizzy 381-470 leans slightly sharp (off-kilter rubato) and repays the drift
a_, m_, b_ = ns(F(341)), ns(F(381)), ns(F(470))
u1 = np.linspace(0, 1, m_ - a_); u2 = np.linspace(0, 1, b_ - m_)
c1 = -95 * np.sin(np.pi * u1) ** 2 + 12 * np.sin(TAU * 6.5 * u1 * F(40)) * np.sin(np.pi * u1)
c2s = np.sin(np.pi * u2) ** 2
k2 = -c1.sum() / c2s.sum()
c2 = k2 * c2s + 8 * np.sin(TAU * 1.3 * u2 * F(89)) * np.sin(np.pi * u2)
wow(WAL, a_, b_, np.concatenate([c1, c2]))
tape_stop(WAL, ns(F(580)), ns(F(586)))   # 585: THE RECORD STOP into the hard cut
ev(F(249), "MUSIC: HARD CUT 249 'Now': the gas-lamp whoomph -> an ORIGINAL warm old-timey music-hall WALTZ (oom-pah-pah tuba + upright-piano chords + clarinet melody with a violin double, C major)")
ev(F(294), "MUSIC: 'scientist' 294: a proud little clarinet + glock flourish 289-294")
ev(F(341), f"MUSIC: THE ROLL 341-380: the waltz WOBBLES (pitch bend down -95 cents and back + flutter); dizzy 381-470 off-kilter (+{k2:.0f} cents lean), then steady")
ev(F(417), "MUSIC: 'days' 417: a waltz chord hit")
ev(F(547), "MUSIC: THE MEME 547: everything drops to ONE sustained warm piano chord (Cmaj7-ish)")
ev(F(580), "MUSIC: 580-586: a TAPE-STOP pitch dive into the hard cut")
ev(F(586), "MUSIC: HARD CUT 586 THE PARK: the bouncy pizz motif back fuller (the INVERTED half, landing on G); 648-676 the wobble returns; pizz/glock run + reversed swell + riser INTO frame 0 (THE LOOP)")

def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
EYE = room(EYE, 0.8, 0.12, 5); WAL = room(WAL, 0.7, 0.1, 7)
tN = np.arange(N) / SR; FR = tN * FPS
MUS = np.zeros((2, N))
def seg(a, b): return slice(ns(F(a)), ns(F(b)))
suck = np.interp(FR[seg(0, 80)], [0, 66, 80], [1, 1, 0.3])
MUS[:, seg(0, 80)] = PIC[:, seg(0, 80)] * suck[None, :]
MUS[:, seg(80, 249)] = EYE[:, seg(80, 249)]
MUS[:, seg(249, 586)] = WAL[:, seg(249, 586)]
MUS[:, seg(586, 679)] = PIC[:, seg(586, 679)] * 1.05
del PIC, EYE, WAL

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(679)
# THE PARK: golden-hour breeze, leaves rustling, synth bird chirps (circular 678 -> 0)
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800))
leaves = np.stack([bp(colored(nB, ra, 0.4), 1800, 7000, 1) * np.clip(0.4 + 0.6 * smooth_noise(nB, ra, 0.5), 0, None) ** 2 for _ in range(2)])
birds = np.stack([lp(add(G.bird_chirps(nB / SR, ra, 0.6, "sparrow"), 0.7 * G.bird_chirps(nB / SR, ra, 0.3, "blackbird")), 7000) for _ in range(2)])
park = circ(0.45 * brz + 0.12 * norm2(leaves) + 0.17 * norm2(birds), XL)
# THE EYE CINEMA: warm small-room tone + a soft PROJECTOR WHIRR (motor purr + 24 fps shutter flutter + faint sprocket ticks) from 88
roomt = norm2(G.room_tone(N / SR, ra, 1.0))
ph = phase(np.full(N, 58.0) * (1 + 0.004 * np.sin(TAU * 0.4 * tN)))
purr = lp(np.sin(ph) + 0.5 * np.sin(2 * ph + 0.4) + 0.3 * np.sin(3 * ph + 1) + 0.15 * np.sin(5 * ph), 900) * (0.75 + 0.25 * np.sin(TAU * 24 * tN) ** 2)
purr = norm2(purr + 0.25 * norm2(bp(colored(N, ra, 0.3), 1500, 5000, 1)) * (0.6 + 0.4 * np.sin(TAU * 24 * tN) ** 2))
spk = np.zeros(N)
for k in range(int(N / SR * 12)):
    G._place_mono(spk, tik(ra, float(ra.uniform(3200, 4200)), float(ra.uniform(0.5, 1.0))), k / 12 + float(ra.uniform(0, 0.004)))
proj_lv = np.interp(FR, [80, 88, 96, 206, 214, 249], [0, 0, 1, 1, 1.35, 1.35])
eye_amb = 0.4 * roomt + st(0.3 * purr * proj_lv + 0.05 * norm2(spk) * proj_lv)
# THE STUDY: a quiet room tone, the clock (one tick per pendulum swing: pendulum = sin(PI f / 30) -> f = 270, 300, ... 570), the gas hiss
gas = norm2(bp(colored(N, ra, 0.2), 2500, 9000, 1)) * (0.85 + 0.15 * smooth_noise(N, ra, 3))
clk = np.zeros(N)
for j, f_ in enumerate(range(270, 586, 30)): G._place_mono(clk, G.clock_tick(ra, tock=bool(j % 2), g=1.0), F(f_))
study = 0.45 * norm2(G.room_tone(N / SR, ra, 0.9)) + st(0.07 * gas + 0.2 * clk)
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where((sec_ == 0) | (sec_ == 3), park, np.where(sec_ == 1, eye_amb, study))
del brz, leaves, birds, park, roomt, purr, spk, eye_amb, gas, clk, study
ev(0, "AMB: THE PARK (shots 1/4, CIRCULAR 678 -> 0): golden-hour breeze, leaves rustling, synth tone-based bird chirps")
ev(F(80), "AMB: THE EYE CINEMA 80-249: warm small-room tone; THE PROJECTOR WHIRR from 88 (motor purr + 24 fps flutter + sprocket ticks), reels louder in THE PAUSE")
ev(F(249), "AMB: THE STUDY 249-586: quiet room tone + gas-chandelier hiss + THE CLOCK (tick / tock every pendulum swing, 270 ... 570)")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight low thump + a cartoon 'upside-down' sting (a quick G pizz stab + a tiny pitch-flip blip); peak < 40 ms"""
    y = np.zeros((2, ns(1.2)))
    place(y, pan(nrm(thump(r, 150, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    pc = np.zeros(ns(1.2))
    for m in (55, 67, 71, 74, 79): G._place_mono(pc, fit(pz(m, 0.85, 0.8, 0.7), ns(1.2)), 0.0)
    place(y, pan(nrm(pc), 0.1), 0.0, 0.55)
    flip = tri_synth([(0, 700), (0.12, 1300), (0.16, 520), (0.24, 480)], 0.24, 3000)
    place(y, pan(nrm(flip), -0.15), 0.03, 0.22)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
# 1 THE UPSIDE-DOWN PARK (0-79)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: tight low thump + G pizz stab + a little pitch-flip blip (peak < 40 ms)")
S(rec_scratch(r_(), 0.38), 0.004, 0.2, -0.1, "... + a RECORD-SCRATCH / tape-wobble gesture ON 0 (synthetic scrub of a pizz chord + noise)")
D(add(nrm(pz(74, 0.6, 0.4, 0.5)), at(nrm(pz(79, 0.6, 0.5, 0.5)), 0.16)), F(24), 0.12, 0.3, "the glance up 22-44: a curious rising pizz 'hm?'")
D(add(nrm(pz(62, 0.9, 0.5, 0.7)), nrm(pz(74, 0.9, 0.5, 0.7)), 0.5 * nrm(thump(r_(), 120, 60, 1.0, 0.15, 0.04))), F(40), 0.25, 0.0, "'down' 40: a pizz punch with the hook pulse")
D(wblock(r_(), 1100), F(55), 0.16, -0.2, "'Seriously.' 55: a deadpan woodblock tap on the nod")
D(blip_note(1200, 1700, 0.06), F(57), 0.07, 0.3, "the '?' puff pops 56-62: a soft 'pip'")
wn = ns(F(16)); wt = np.arange(wn) / SR
wh = band(wn, r_(), lambda T: np.geomspace(250, 3500, len(T)) ** 1.0, 0.8, 0.3) * (wt / wt[-1]) ** 2.2
S(fades(add(nrm(wh), at(0.5 * nrm(band(ns(0.4), r_(), lambda T: np.geomspace(3500, 800, len(T)), 0.9, 0.3) * np.exp(-tt(0.4) / 0.12)), F(16))), 0.01, 0.08),
  F(64), 0.3, 0, "the push into the eye 64-80: an accelerating airy whoosh (tail across the cut)", split=True)
S(glassy(r_(), F(12), 600, 2800), F(70), 0.16, 0.1, "THE LENS WIPE 70-82: a glassy 'shwoom' swell ...", split=True)
D(add(nrm(G.clink(r_(), 4200, 0.2)), 0.5 * nrm(glock(m2f(100), 0.5, r_(), 0.6))), F(78.5), 0.1, 0.0, "... + a soft glass 'plink' at full cover")
# 2 THE EYE CINEMA (80-248)
S(glassy(r_(), F(6), 4200, 1200)[::-1].copy(), F(82), 0.07, -0.1, "the disc shrinks onto the lens window 82-88: a reverse glass shimmer")
D(add(nrm(G.ding(r_(), m2f(91), 1.0, 1.0)), 0.4 * nrm(brass(m2f(79), 0.1, 0.6, r_(), "horn", scoop=-10))), F(88), 0.12, -0.25, "'LENS' ON 88: a small brass 'ding'")
S(tri_synth([(0, 160), (F(12), 260)], F(12), 900), F(92), 0.05, 0.2, "the picture fades up 92-104: a warm rising hum")
S(soft_whoosh(r_(), F(20)), F(90), 0.05, -0.2, "the turn 90-110: a soft whoosh")
spin = tri_synth([(0, 900), (F(5), 700), (F(13), 220)], F(13), 2000, 0.03, 9.0)
S(add(nrm(rec_scratch(r_(), 0.36)), 0.7 * nrm(spin)), F(110), 0.2, 0.15, "'flips the picture' 110-123: a RECORD-SCRATCH + wobble 'spin' (pitch dives as the picture turns) ...")
bw = brass(m2f(38), 0.35, 0.85, r_(), "tuba", scoop=-40, rel=0.1, fall=-3.0)
K(fades(lp(bw, 1500), 0.003, 0.06), F(123), 0.25, 0.0, "... settled ON 123 with a comic low 'bwomp'")
for j, fr_ in enumerate((130, 137)): D(pz((74, 79)[j], 0.6, 0.4, 0.5), F(fr_), 0.1, 0.35, "Brainy watches 130-137: two proud pizz notes" if j == 0 else None)
D(twinkles(r_(), 0.35, 6, 88, 98), F(150), 0.1, 0.3, "'your brain' 147-162: Brainy's hello wave (a cheery celesta twinkle)")
for j, fr_ in enumerate((166, 171, 176)):
    D(G.creak(0.12, r_(), 140, 200, shape_pts=[(0, 0), (0.3, 1), (1, 0)]), F(fr_), 0.035, 0.3 - 0.2 * j, "'quietly' 164-180: tiny creaky-floor synth ticks (under the tiptoe pizz)" if j == 0 else None)
S(riser(r_(), F(5), 600, 3500), F(177), 0.06, 0, "the wind-up 177-181: a short riser")
H(chunk(r_()), F(182), 0.75, 0.15, "THE FLIP ON 182: a BIG CHUNKY BUTTON CLICK (deep plastic 'KA-CHUNK') ...")
sp_ = add(nrm(band(ns(F(11)), r_(), lambda T: np.geomspace(400, 3200, len(T)), 0.6, 0.3) * np.sin(np.pi * np.linspace(0, 1, ns(F(11)))) ** 0.8),
          0.6 * nrm(ratchet(r_(), F(10), 45, 25, 2600)), 0.4 * nrm(G.whirr(F(11), r_(), 200, 700)))
S(fades(sp_, 0.005, 0.04), F(182.5), 0.22, -0.2, "... + a SPIN-WHOOSH 182-192 (rising rotary whoosh + ratchet whirr) as the picture turns upright")
K(chime3(r_(), (79, 83, 86)), F(194), 0.22, 0.1, "'back' 194: a bright TA-DA CHIME (original 3-note glock + celesta arpeggio G-B-D)")
D(twinkles(r_(), 0.6, 8, 91, 103), F(196), 0.06, -0.3, "the ta-da 195-214: sparkle twinkles")
# 3 THE STUDY (249-585)
wh_ = add(nrm(breath(r_(), 0.5, 300, 1800, True, 0.02)), 0.8 * nrm(thump(r_(), 90, 40, 1.0, 0.5, 0.15)), 0.5 * nrm(G.powder_puff(r_())),
          0.4 * nrm(tri_synth([(0, 70), (0.9, 110)], 0.9, 400)))
H(fades(wh_, 0.002, 0.1), F(249) + 0.004, 0.6, 0.0, "HARD CUT 'Now' 249: THE GAS-LAMP WHOOMPH (warm airy 'fwoomph' + a low glow swell)")
S(add(nrm(breath(r_(), 0.2, 2000, 6000, True, 0.02)), at(0.6 * nrm(G.rattle(0.18, r_(), 40)), 0.06)), F(310), 0.08, 0.35, "the goggle grab 310-318: a soft cloth lift + brass rattle")
H(add(nrm(G.clank(r_(), 560)), at(0.6 * nrm(G.clink(r_(), 3600, 0.15)), 0.04)), F(324), 0.5, 0.25, "'glasses' 324: THE GOGGLES CLANK (chunky brass 'clonk-clink')")
rn = ns(F(40)); ru = np.linspace(0, 1, rn)
rw = band(rn, r_(), lambda T: np.interp(T, [0, F(15), F(17), F(40)], [220, 1600, 1100, 3200]), 0.6, 0.3) * np.interp(ru, [0, 0.35, 0.4, 0.8, 1], [0.2, 0.9, 1.0, 0.8, 0.0])
rot = tri_synth([(0, 110), (F(15), 330), (F(17), 280), (F(40), 520)], F(40), 1400, 0.0) * (0.6 + 0.4 * np.sin(TAU * np.geomspace(3, 9, rn) * ru * F(40)))
S(fades(add(nrm(rw), 0.4 * nrm(rot)), 0.02, 0.05), F(341), 0.22, 0.0, "THE ROLL 341-380: a LONG RISING 'UPSIDE-DOWN' WHOOSH (rotary swell, doppler-ish turn ~356) ...")
D(add(nrm(thump(r_(), 110, 50, 1.0, 0.3, 0.07)), 0.5 * nrm(G.powder_puff(r_()))), F(373), 0.22, 0.0, "... landing with a soft 'whump' ~373")
S(G.slide_whistle(r_(), [(0, 700), (0.25, 950), (0.5, 620), (0.75, 880), (1.0, 560), (1.25, 760)], 1.3), F(381), 0.05, -0.3, "dizzy 381-420: a woozy slide-whistle-style synth wobble")
H(add(nrm(bonk(r_())), at(0.55 * nrm(G.boing(r_(), 230, 0.8)), 0.03)), F(392), 0.55, -0.35, "THE BONK ON 392: a hollow wooden 'bonk' + a springy 'boing-oing' as the hat stand rocks ...")
D(twinkles(r_(), F(12), 9, 93, 105), F(393), 0.06, -0.3, "... + a twinkly star-ring tinkle 392-404")
for j, fr_ in enumerate(range(404, 417, 2)):
    S(cal_flip(r_()) if fr_ == 416 else fwip(r_()), F(fr_), 0.08 if fr_ < 416 else 0.11, -0.4, "CALENDAR FLIPS 404-416 (a papery 'fwip' each page, the last a crisp 'tear')" if j == 0 else None)
for j, fr_ in enumerate((418, 421)): D(ceramic(r_(), (3300, 3600)[j], 0.2), F(fr_), 0.09, 0.3, "THE TEA MISS: teacup clinks 418-422 ..." if j == 0 else None)
S(pour(r_(), F(12)), F(428), 0.08, 0.3, "... the pour 428-440 (a soft bubbly pour tone, no trickle) ...")
for j, fr_ in enumerate((433, 437, 441, 445)): D(G.drip(r_(), float(1250 - 70 * j)), F(fr_), 0.06, 0.15, "... + droplet 'plip-plip-plip' into the saucer 432-446" if j == 0 else None)
for j, b in enumerate(steps(fb(466), fb(494), 0.5)):
    D(add(nrm(lp(G.stroll_step(r_(), 0.2), 2500)), 0.3 * nrm(tik(r_(), 1800))), F(bf(b)), 0.04, -0.3 + 0.1 * j, "the stroll 466-494: light footstep ticks on the beat" if j == 0 else None)
D(twinkles(r_(), 0.3, 5, 86, 96), F(499), 0.07, 0.2, "the wave 499: a celesta twinkle")
S(add(nrm(G.page(r_(), 1.0)), at(0.6 * nrm(G.crackle(r_(), 0.15, 400, (2500, 9000), [(0, 1), (1, 0)], 1.0)), 0.05)), F(506), 0.08, 0.25, "the newspaper: a crisp paper rustle 506-512 ...")
S(G.page(r_(), 1.0), F(525), 0.07, 0.25, "... a page turn ~525 ...")
S(G.flap(r_(), 0.12, 1.0, 600, 4000), F(541), 0.06, 0.25, "... folded 540-544")
S(soft_whoosh(r_(), F(18)), F(528), 0.04, 0, "the push-in 528-546: a soft whoosh")
D(add(nrm(G.mug_clink(r_())), 0.5 * nrm(ceramic(r_(), 3400, 0.15))), F(550), 0.1, 0.05, "THE MEME 547-585: teacup CLINK as the cup lifts off the saucer 550 ...")
S(G.scrape(r_(), 0.4), F(557), 0.012, 0.6, "... the book slides far behind 556-572 (very soft) ...")
D(add(blip_note(560, 820, F(8), 1.0), 0.25 * nrm(lp(G.bubbles_small(r_(), F(8), 40), 2500))), F(558), 0.05, 0.0, "... a tiny polite 'sip' blip 558-566 (synth, NOT a voice, no slurp) ...")
S(lp(thump(r_(), 160, 80, 1.0, 0.2, 0.04), 900), F(571), 0.06, 0.6, "... + the book lands softly far behind (a muffled 'thup') ...")
D(add(nrm(G.mug_clink(r_())), 0.5 * nrm(ceramic(r_(), 3200, 0.15))), F(572), 0.09, 0.05, "... CLINK back on the saucer 572 ...")
D(wblock(r_(), 950, 1.0), F(578), 0.08, -0.1, "... the slow nod 572-584: one soft woodblock")
td = brass(m2f(55), 0.3, 0.8, r_(), "horn", scoop=-10, rel=0.05, fall=-14.0)
K(fades(lp(td, 3000), 0.003, 0.05), F(581), 0.14, 0.0, "585: THE RECORD STOP (tape-stop dive on the music + a diving brass sting) into the hard cut 586")
# 4 FOLLOW + THE LOOP (586-678)
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(586) + 0.004, 0.1, -0.35, "'follow' 586: the FOLLOW sign 'bloop' ...")
fo = np.zeros(ns(1.3))
for o, d, m in ((0, 0.09, 74), (0.11, 0.09, 79), (0.22, 0.45, 83)):
    G._place_mono(fo, add(nrm(pz(m, 0.8, 0.5, 0.6)), 0.5 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8)), 0.4 * nrm(brass(m2f(m - 12), d, 0.7, r_(), "horn", scoop=-15))), o)
K(fo, F(586) + 0.004, 0.16, -0.2, "... + a bright proud sting (pizz + glock + horn 'ta-ta-DAA', D-G-B, ORIGINAL)")
for j, fr_ in enumerate((606, 616)): D(wblock(r_(), 900 + 120 * j), F(fr_), 0.06, -0.3, "grin + nod 602-618: two woodblock taps" if j == 0 else None)
for j, fr_ in enumerate((636, 641)): S(poof(r_()), F(fr_), 0.07, -0.4, "THE POOF 636-644: two soft 'pff' puffs" if j == 0 else None)
S(soft_whoosh(r_(), F(22)), F(640), 0.035, 0, "the glide back 640-662: a soft whoosh")
bn = ns(F(28)); bu = np.linspace(0, 1, bn)
rb = band(bn, r_(), lambda T: np.geomspace(250, 2600, len(T)), 0.6, 0.3) * np.interp(bu, [0, 0.6, 0.9, 1], [0.2, 0.9, 1.0, 0])
S(fades(add(nrm(rb), 0.4 * nrm(tri_synth([(0, 140), (F(28), 480)], F(28), 1400, 0.03, 5.0))), 0.02, 0.04), F(648), 0.15, 0.0, "THE ROLL BACK 648-676: a shorter rising upside-down whoosh ...")
S(rec_scratch(r_(), 0.34), F(652), 0.1, 0.15, "... + a record-scratch wobble as the world turns over")
D(G.bloop(250, 800, 0.2, 1.0, 0.07, 0.2), F(666), 0.07, 0.25, "the '?' puff returns 664-672: a soft 'bloop'")
ev(F(662), "THE BUILD INTO THE LOOP 662-678: riser + reversed swell + pad + pizz/glock run, landing ON frame 0's HIT + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.7, 31, pre=0.012, hf=0.6), 0.06), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.08),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.05),
      "k": (make_ir(0.7, 71, pre=0.01, hf=0.8), 0.07)}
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
ev(F(TOTAL) - 0.001, "THE LOOP 678 -> 0: no fade; the park theme + ambience (circular), the run + swell + riser land on frame 0's HIT + downbeat")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", -1.0)); AMB_T = float(os.environ.get("AMB_T", -29.0))
STING_REL = float(os.environ.get("STING_REL", -2.0))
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
mk = carve(sting * 10 ** ((-4.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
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
for a_, b_, lab_ in [(0, 80, "PARK"), (80, 206, "EYE"), (206, 249, "PAUSE"), (249, 341, "STUDY"), (341, 450, "ROLL"), (450, 547, "ADAPT"), (547, 586, "MEME"), (586, 679, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("DOWN 40", 40, 46), ("BWOMP 123", 123, 130), ("FLIP 182", 182, 192), ("TADA 194", 194, 200), ("WHOOMPH 249", 249, 256),
                     ("CLANK 324", 324, 330), ("ROLL 341", 341, 380), ("BONK 392", 392, 398), ("MEME 547", 547, 586), ("FOLLOW 586", 586, 592)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
