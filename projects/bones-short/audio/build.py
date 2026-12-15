# Sound for "Bones" (BonesShort), Bean Stories: 22.1 s (663 frames @ 30 fps), 48 kHz stereo, N = 1060800.
# Adapted from upside-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app sound, no real song, jingle, cartoon score or "skeleton dance" tune). No sfx_gen voice functions are used.
# Cues keyed off /home/user/lookmatch/BONES_BRIEF.md (AUDIO) + src/videos/bones/story.ts (CUTS 150/367/492, PAUSE 317-367, MUNCH_BITES,
# BUILD_LAYS, PLAN_BLOCKS, yearsAt 450-465, meme 546-576, loop 626-663) + ../voice/words.json.
# THE SCORE: an ORIGINAL bouncy XYLOPHONE / MARIMBA "bone-rattle" cue in C major at 86.88 BPM, EXACTLY 32 beats per loop (beat b at
# b * 33150 samples); THE PLAN CORNER (367-492) turns into a wooden CONSTRUCTION-PERCUSSION groove (same key, same tempo).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, brass, celesta, sub_bass, fm_bell, bassoon, cymbal, organ, cello, vibes)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 663
DUR = TOTAL / FPS; N = 1060800
assert TOTAL * SR // FPS == N == 1060800 and abs(DUR - 663 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 33150
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 663)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 150, 367, 492, 663]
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


# ============================ BONES KIT (own synthesis) ============================
def glassy(r, d=0.5, f0=700, f1=2600):
    """a glassy 'shwoom': a rising band of noise + soft inharmonic partials"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.5, 0.3)
    f = f0 * (f1 / f0) ** u; ph = phase(f)
    tone = np.sin(ph) + 0.4 * np.sin(2.76 * ph) + 0.2 * np.sin(5.4 * ph)
    return fades((nrm(z) + 0.35 * tone) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.2, 0.01, 0.04)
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
def tblock(r, f=520, g=1.0):
    """a temple block: a rounder, lower hollow wooden knock"""
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def xgliss(ms, d, vel=0.5):
    """a quick xylophone glissando over the midi notes ms in d seconds (the 'bone-rattle')"""
    y = np.zeros(ns(d + 0.5))
    for j, m in enumerate(ms): G._place_mono(y, xylo(m, vel), d * j / max(1, len(ms)))
    return y
def wood_rattle(r, d=0.16, rate=55):
    """a dry wooden rattle flourish: a burst of tiny woodblock clicks"""
    y = np.zeros(ns(d + 0.1)); tm = 0.0
    while tm < d:
        u = tm / d; G._place_mono(y, G.woodblock(r, float(r.uniform(1400, 2600)), 1.0 - 0.6 * u, 0.04), tm); tm += 1.0 / rate * float(r.uniform(0.7, 1.3))
    return fades(y, 0.0005, 0.03)
def hammer(r, f=380, g=1.0):
    """a pitched wooden 'hammer' knock (metal-free)"""
    y = modal(0.22, [(f, 1.0, 0.045), (f * 2.45, 0.4, 0.018), (f * 4.1, 0.2, 0.008), (f * 0.5, 0.3, 0.03)], r)
    t = tt(0.22); y += bp(r.standard_normal(len(t)), 800, 5000, 1) * np.exp(-t / 0.0012) * 0.6
    return fades(y * g, 0.0003, 0.02)
def drill(m, d=0.2):
    """a short MUSICAL 'drill' buzz: a pitched saw with a fast 38 Hz motor flutter, low-passed (never harsh)"""
    t = tt(d); f0 = m2f(m); ph = phase(f0 * (1 + 0.03 * np.clip(t / 0.03, 0, 1)))
    y = sum(np.sin(k * ph) / k for k in range(1, 12)) * (0.6 + 0.4 * np.sin(TAU * 38 * t) ** 2)
    return fades(lp(y, 1600) * np.clip(t / 0.01, 0, 1), 0.004, 0.03)
def stone_thunk(r):
    """a heavy STONE THUNK: a low dull knock + a short gravelly noise tail"""
    y = np.zeros(ns(0.7))
    G._place_mono(y, nrm(thump(r, 110, 45, 1.0, 0.45, 0.09)), 0.0)
    G._place_mono(y, 0.7 * nrm(modal(0.25, [(160, 1.0, 0.04), (390, 0.5, 0.02), (720, 0.25, 0.01)], r)), 0.0)
    G._place_mono(y, 0.35 * nrm(lp(G.crackle(r, 0.3, 240, (300, 2500), [(0, 1), (0.4, 0.5), (1, 0)], 1.0), 2500)), 0.02)
    return fades(y, 0.0003, 0.05)
def marker(r, d=0.1, f0=1800, f1=3200):
    """a squeaky marker stroke: filtered noise with a pitch sweep + a faint squeak tone"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.35, 0.3)
    tone = np.sin(phase(np.geomspace(f0 * 0.6, f1 * 0.6, n) * (1 + 0.03 * np.sin(TAU * 40 * t))))
    return fades((nrm(z) + 0.25 * tone) * np.sin(np.pi * t / d) ** 0.5, 0.004, 0.02)
def crunch(r, d=0.1):
    return fades(G.crackle(r, d, 500, (1500, 8000), [(0, 1), (0.3, 0.6), (1, 0)], 1.0), 0.0005, 0.02)
def nibble(r):
    """a cute crisp 'crnch': filtered noise bursts + a tiny pitched wooden tick (never gross)"""
    y = np.zeros(ns(0.3))
    G._place_mono(y, 0.9 * nrm(crunch(r, 0.07)), 0.0)
    G._place_mono(y, 0.6 * nrm(crunch(r, 0.05)), 0.045)
    G._place_mono(y, 0.5 * nrm(G.woodblock(r, 1900, 1.0, 0.05)), 0.002)
    return fades(y, 0.0005, 0.03)
def brick_tok(r, f=1350):
    """a hollow ceramic brick 'tok'"""
    y = modal(0.25, [(f, 1.0, 0.035), (f * 2.2, 0.45, 0.015), (f * 3.7, 0.2, 0.007), (f * 0.52, 0.5, 0.03)], r)
    t = tt(0.25); y += bp(r.standard_normal(len(t)), 900, 6000, 1) * np.exp(-t / 0.001) * 0.5
    return fades(y, 0.0003, 0.03)
def trowel(r, d=0.16):
    n = ns(d); t = np.arange(n) / SR
    return fades(nrm(band(n, r, lambda T: np.interp(T, [0, d], [2600, 4200]), 0.4, 0.2)) * np.sin(np.pi * t / d) ** 0.8, 0.005, 0.02)
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def soft_whoosh(r, d=0.6): return G.whoosh(d, r, d * 0.5, 250, 1400, 0.9, 0.15, 0.15)
def party_horn(r, d=0.42):
    """a synthesized party 'blowout' honk: a bright pitched sawtooth with a little pitch bend (NOT a recording, no kazoo)"""
    t = tt(d); f = 560 * (1 + 0.06 * np.clip(t / 0.06, 0, 1)) * (1 - 0.05 * np.clip((t - d * 0.7) / (d * 0.3), 0, 1))
    ph = phase(f * (1 + 0.006 * np.sin(TAU * 7 * t)))
    y = sum(np.sin(k * ph) / k for k in range(1, 16)) + 0.15 * bp(r.standard_normal(len(t)), 2000, 6000, 1)
    y = peq(lp(y, 4500), 1400, 5, 1.2)
    env = np.clip(t / 0.02, 0, 1) * np.where(t < d * 0.8, 1.0, np.clip((d - t) / (d * 0.2), 0, 1))
    return fades(y * env, 0.002, 0.03)
def heart_pad(r):
    """a soft low 'thump' pad (heartbeat-free): one warm low swell"""
    t = tt(0.9); y = np.sin(phase(np.geomspace(95, 70, len(t)))) * np.sin(np.pi * np.clip(t / 0.9, 0, 1)) ** 2
    return fades(lp(y + 0.3 * lp(r.standard_normal(len(t)), 200) * np.exp(-t / 0.05), 400), 0.01, 0.1)

# ============================ THE SCORE (ORIGINAL) ============================
# THE "BONE-RATTLE" MOTIF (8 beats, C major): a bouncy up-down mallet figure: the first half asks (lands on D), the second answers
# (lands on C), the turnaround is a little xylophone glissando "rattle". Written for this short.
MOT_A = [(0, .5, 72), (.5, .25, 76), (.75, .25, 79), (1, .5, 84), (1.5, .5, 79), (2, .25, 81), (2.25, .25, 79), (2.5, .5, 76), (3, 1, 74)]
MOT_B = [(4, .5, 72), (4.5, .25, 76), (4.75, .25, 79), (5, .5, 81), (5.5, .5, 77), (6, .25, 76), (6.25, .25, 74), (6.5, .5, 71), (7, 1, 72)]
RATTLE = [72, 74, 76, 77, 79, 81, 83, 84]
CHD = {"C": (36, (60, 64, 67)), "G": (43, (59, 62, 67)), "F": (41, (60, 65, 69)), "Am": (45, (60, 64, 69)), "G7": (43, (59, 62, 65)),
       "Dm": (38, (62, 65, 69))}
def band_bar(buf, b0, b1, ch, bg=0.4, mg=0.1, wb=0.0, sh=0.0, tb=0.0):
    """the bouncy band: plucky bass on the beat (root / fifth), marimba chord on the off-beat, woodblock + shaker + temple-block clicks"""
    root, tri = CHD[ch]
    for b in steps(b0, b1, 0.5):
        on = near(b % 1, 0); rr = r_()
        if on: C(buf, pbass(root + 12 if int(round(b)) % 2 == 0 else root + 19, 0.26, 0.8), b, bg, -0.05)
        else:
            for j, m in enumerate(tri): C(buf, mar(m, 0.5, 0.5), b, mg, 0.25 - 0.25 * j)
        if wb and not on: C(buf, wblock(rr, 1500), b, wb, 0.35)
        if tb and on and int(round(b)) % 2 == 1: C(buf, tblock(rr, 560), b, tb, -0.35)
        if sh:
            for q in (0, 0.25): C(buf, shaker(rr, 1.0 if q == 0 else 0.6), b + q, sh, 0.4)
def lead(buf, notes, b0, g=0.3, gl=0.0, mb=0.0, p=-0.1, until=None):
    for b, d, m in notes:
        if until is not None and b0 + b >= until - 1e-6: continue
        C(buf, xylo(m, 0.65), b0 + b, g, p)
        if gl: C(buf, glock(m2f(m + 12), 0.5, r_(), 0.6), b0 + b, gl, 0.25)
        if mb: C(buf, mar(m - 12, 0.6, max(0.3, d * BEAT_SEC * 1.2)), b0 + b, mb, 0.1)
def rattle_turn(buf, b, g=0.12, p=0.2):
    C(buf, xgliss(RATTLE, BEAT_SEC * 0.45, 0.5), b, g, p)

# ---- THE PARK (shots 1 + 4): one circular buffer
PIC = np.zeros((2, N))
for b0, b1, ch in ((0, 1, "C"), (1, 2, "F"), (2, 3, "G")):   # shot 1: light, cheeky
    band_bar(PIC, b0, b1, ch, 0.36, 0.08, 0.035, 0.0, 0.05)
lead(PIC, MOT_A, 0, 0.28, gl=0.03, until=3.0)
C(PIC, xylo(74, 0.6), 2.5, 0.2, -0.1)                              # the phrase stops on 'Seriously' (beat 3 = frame 62)
C(PIC, pbass(43, 0.2, 0.8), 3.0, 0.35, 0)                          # STOP-TIME: one dry bass + band out
for j, fr_ in enumerate((64, 68)): C(PIC, xylo((86, 91)[j], 0.45), fb(fr_), 0.12, 0.3)   # the '?' tick-tick question figure
for b in steps(fb(86), fb(100), 0.5): C(PIC, tblock(r_(), 600 if near(b % 1, 0) else 760), b, 0.05, -0.3)   # soft tiptoe back in
# THE EXHIBIT 100-136: a soft 'museum' hush: a rolled F-maj9 marimba tremolo, very soft
hb0, hb1 = fb(100), fb(136)
for j, b in enumerate(steps(hb0, hb1, 0.125)):
    u = (b - hb0) / (hb1 - hb0); vel = 0.25 + 0.2 * np.sin(np.pi * u)
    C(PIC, mar((53, 57, 60, 64, 67)[j % 5], vel, 0.4), b, 0.09, -0.3 + 0.15 * (j % 5))
C(PIC, pad([m2f(x) for x in (41, 53, 60, 64, 69)], (hb1 - hb0) * BEAT_SEC, 0.12, r_(), att=0.3, rel=0.3, warm=800), hb0, 0.6)
# THE DIVE 136-150: a rising wooden glissando (marimba + xylo, accelerating), sucked into the wipe
gm = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84, 86, 88, 89, 91, 93, 95, 96]
for j, m in enumerate(gm):
    u = j / len(gm); fr_ = 136 + 14 * (1 - (1 - u) ** 1.6)
    C(PIC, xylo(m, 0.4 + 0.3 * u) if m > 70 else mar(m, 0.5, 0.3), fb(fr_), 0.13, -0.5 + 0.045 * j)
# shot 4 (492-663): the motif back fuller + celebratory
for b0, b1, ch in ((23.75, 24, "C"), (24, 25, "C"), (25, 26, "F"), (26, 26.35, "G")):
    band_bar(PIC, b0, b1, ch, 0.42, 0.1, 0.045, 0.03, 0.06)
lead(PIC, MOT_A, 24, 0.3, gl=0.05, mb=0.06, until=26.35)
# THE MEME 546-576: the band drops to a warm sustained marimba tremolo + glock chord swell ('aww')
mb0, mb1 = fb(546), fb(577)
for j, b in enumerate(steps(mb0, mb1, 0.125)):
    u = (b - mb0) / (mb1 - mb0); vel = 0.25 + 0.3 * np.sin(np.pi * min(1, u * 1.2)) ** 1.5
    C(PIC, mar((48, 55, 64, 67, 72, 76)[j % 6], vel, 0.45), b, 0.1, -0.3 + 0.12 * (j % 6))
C(PIC, pad([m2f(x) for x in (48, 55, 64, 71, 76)], (mb1 - mb0) * BEAT_SEC, 0.2, r_(), att=0.5, rel=0.25, warm=1200), mb0, 0.7)
for j, m in enumerate((88, 91, 95)): C(PIC, glock(m2f(m), 0.45, r_(), 1.6), mb0 + 0.5 + 0.5 * j, 0.06, 0.2 - 0.2 * j)
# FOLLOW 577: the motif kicks back in (the answering half), the band full; 640-662 builds into frame 0's downbeat
for b0, b1, ch in ((28, 29, "C"), (29, 30, "F"), (30, 31, "G"), (31, 32, "G7")):
    band_bar(PIC, b0, b1, ch, 0.42, 0.11, 0.045, 0.035, 0.06)
lead(PIC, MOT_B, 24, 0.31, gl=0.05, mb=0.06)
rattle_turn(PIC, 31.5, 0.14, 0.2)
for j, m in enumerate((67, 69, 71, 72, 74, 76, 77, 79)):   # a wooden marimba run up INTO frame 0
    C(PIC, mar(m, 0.45 + 0.04 * j, 0.3), 31.0 + j * 0.0625 + 0.5, 0.07, -0.3 + 0.08 * j)
C(PIC, pan(riser(r_(), F(663 - 640), 300, 4200), 0) * 0.05, fb(640))
ev(0, f"MUSIC: THE SCORE (ORIGINAL bouncy XYLOPHONE / MARIMBA 'bone-rattle' cue, C major, {BPM:.2f} BPM, 32 beats / loop, frame 0 = a downbeat): THE PARK: the motif (C E G C' G A G E D) on xylophone over plucky bass + marimba off-beats + woodblock / temple block")
ev(F(62.2), "MUSIC: 'Seriously' 63: STOP-TIME (one dry bass, band out); the '?' tick-tick 64/68; temple-block tiptoe back in 86-100")
ev(F(100), "MUSIC: THE EXHIBIT 100-136: a soft 'museum' hush (rolled F-maj9 marimba tremolo + warm pad)")
ev(F(136), "MUSIC: THE DIVE 136-150: an accelerating rising wooden glissando (marimba -> xylophone) into the wipe")

# ---- THE BONE SITE (150-367): the motif fuller, a cheerful working rhythm; THE BREATH thins to marimba + shaker
SITE = np.zeros((2, N))
br_b = fb(317); now_b = fb(367)
for k, b in enumerate(steps(7.25, 8, 0.25)): C(SITE, mar(72 + (0, 4, 7)[k % 3], 0.4, 0.3), b, 0.06, 0.2)   # the pick-up as the iris opens
PROG = [(8, "C"), (9, "C"), (10, "F"), (11, "G"), (12, "C"), (13, "Am"), (14, "F"), (15, "G")]
for b0, ch in PROG: band_bar(SITE, b0, min(b0 + 1, br_b), ch, 0.42, 0.11, 0.045, 0.03, 0.06)
lead(SITE, MOT_A, 8, 0.28, gl=0.0, mb=0.07)
lead(SITE, MOT_B, 8, 0.28, gl=0.0, mb=0.07, until=br_b)
rattle_turn(SITE, 11.5, 0.1, 0.2)
for j, m in enumerate((84, 88, 91, 96, 91, 88, 91, 96)):          # 'All day' 263: a bright sunny glock figure
    C(SITE, glock(m2f(m), 0.6, r_(), 0.9), fb(263) + j * 0.25, 0.07, 0.3 - 0.08 * j)
# THE BREATH 317-367: thinned to marimba + soft shaker, a sleepy little descending figure into night
for b in steps(br_b, now_b, 0.5):
    on = near(b % 1, 0)
    C(SITE, mar(36 + 12 if on else 55, 0.45, 0.6), b, 0.13 if on else 0.07, -0.1)
    C(SITE, shaker(r_(), 0.7 if on else 0.45), b, 0.03, 0.4)
C(SITE, mar(64, 0.4, 0.8), br_b, 0.07, 0.0)
for j, m in enumerate((79, 76, 74, 72, 71, 67, 64, 60)):
    C(SITE, mar(m, 0.42 - 0.02 * j, 0.9), fb(322) + j * 0.5, 0.11, 0.3 - 0.07 * j)
C(SITE, pad([m2f(x) for x in (48, 55, 64, 67)], (now_b - br_b) * BEAT_SEC, 0.1, r_(), att=0.6, rel=0.3, warm=700), br_b, 0.6)
ev(F(150), "MUSIC: THE BONE SITE 150-317: the motif fuller (xylophone + marimba doubling + plucky bass + woodblock + temple block + shaker), C-F-G / C-Am-F-G, rattle gliss turnaround")
ev(F(263), "MUSIC: 'All day' 263: a bright sunny glock figure")
ev(F(317), "MUSIC: THE BREATH 317-367: thinned to marimba + soft shaker, a sleepy descending marimba figure into night")

# ---- THE PLAN CORNER (367-492): a BUSY CONSTRUCTION-PERCUSSION GROOVE (C major, same BPM), the floodlight clunk is its downbeat
PLN = np.zeros((2, N))
ten_b = fb(467); end_b = fb(492)
C(PLN, pbass(36, 0.5, 0.9), now_b, 0.5, 0.0)
for m in (48, 60, 64, 67): C(PLN, mar(m, 0.6, 0.9), now_b, 0.1, 0.0)
OST = [60, 67, 64, 67, 62, 67, 65, 67]
for j, b in enumerate(steps(18, ten_b, 0.5)):
    on = near(b % 1, 0); beat = int(np.floor(b + 1e-9)); rr = r_()
    C(PLN, mar(OST[j % 8], 0.5, 0.35), b, 0.1, 0.25)                                   # marimba ostinato
    if on: C(PLN, pbass((36, 43, 41, 43)[(beat // 1) % 4], 0.26, 0.85), b, 0.44, -0.05)
    C(PLN, hammer(rr, 330 if on else 470), b, 0.11 if on else 0.07, -0.25 if on else 0.3)   # wooden 'hammer' taps
    C(PLN, tik(rr, 3000, 0.6), b + 0.25, 0.035, 0.45)                                   # ratchet clicks
    C(PLN, shaker(rr, 0.8), b + 0.25, 0.025, -0.4)
for b in (19.5, 21.5): C(PLN, drill(55, 0.16), b, 0.05, 0.4)                          # the short musical drill buzz (G)
for b in steps(18, ten_b, 2): C(PLN, tblock(r_(), 520), b + 1.75, 0.06, -0.35)
C(PLN, xgliss([60, 64, 67, 72, 76, 79], 0.18, 0.55), fb(405), 0.13, 0.15)               # the chiefs' proud flourish 405
# the stop-hit ON 467, then the chiefs' cheer 466-491: a happy xylophone run + the bell tail; hard stop 492
C(PLN, pbass(36, 0.5, 0.95), ten_b, 0.5, 0.0)
for m in (48, 60, 64, 67, 72): C(PLN, mar(m, 0.7, 1.0), ten_b, 0.12, 0.0)
run = [72, 74, 76, 79, 81, 84, 81, 79, 84, 88, 86, 84]
for j, m in enumerate(run): C(PLN, xylo(m, 0.55), fb(470) + j * 0.125, 0.18, -0.3 + 0.05 * j)
C(PLN, xylo(84, 0.6), fb(470) + 1.5, 0.2, 0.0); C(PLN, mar(60, 0.5, 0.6), fb(470) + 1.5, 0.12, 0.0)
ev(F(367), "MUSIC: HARD CUT 367: THE CONSTRUCTION-PERCUSSION GROOVE (floodlight clunk = downbeat): marimba ostinato + plucky bass + wooden hammer taps + ratchet clicks + shaker + short musical drill buzz")
ev(F(405), "MUSIC: the chiefs' proud marimba/xylo flourish 405")
ev(F(467), "MUSIC: stop-hit ON 'ten years' 467 (band out), then the chiefs' happy xylophone run 470-490")

def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
SITE = room(SITE, 0.6, 0.1, 5); PLN = room(PLN, 0.6, 0.1, 7)
tN = np.arange(N) / SR; FR = tN * FPS
MUS = np.zeros((2, N))
def seg(a, b): return slice(ns(F(a)), ns(F(b)))
MUS[:, seg(0, 150)] = PIC[:, seg(0, 150)]
MUS[:, seg(150, 367)] = SITE[:, seg(150, 367)]
MUS[:, seg(367, 492)] = PLN[:, seg(367, 492)]
MUS[:, seg(492, 663)] = PIC[:, seg(492, 663)] * 1.05
del PIC, SITE, PLN

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(663)
# THE PARK: golden-hour breeze, leaves rustling, synth tone-based bird chirps (circular 662 -> 0)
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800))
leaves = np.stack([bp(colored(nB, ra, 0.4), 1800, 7000, 1) * np.clip(0.4 + 0.6 * smooth_noise(nB, ra, 0.5), 0, None) ** 2 for _ in range(2)])
birds = np.stack([lp(add(G.bird_chirps(nB / SR, ra, 0.6, "sparrow"), 0.7 * G.bird_chirps(nB / SR, ra, 0.3, "blackbird")), 7000) for _ in range(2)])
park = circ(0.45 * brz + 0.12 * norm2(leaves) + 0.17 * norm2(birds), XL)
del brz, leaves, birds
# THE BONE SITE: cosy small-room tone + soft far construction 'tock's on the off-beats + a faint warm lamp hum; crickets from ~330
roomt = norm2(G.room_tone(N / SR, ra, 1.0))
hum = lp(np.sin(TAU * 100 * tN) + 0.4 * np.sin(TAU * 200 * tN + 0.5) + 0.15 * np.sin(TAU * 300 * tN), 600)
tocks = np.zeros(N)
for b in steps(fb(150), fb(367), 1.0): G._place_mono(tocks, lp(hammer(ra, float(ra.uniform(260, 340)), 1.0), 1500), F(bf(b + 0.5)))
crk = norm2(G.crickets(N / SR, ra, 3)) * np.interp(FR, [0, 328, 345, 663], [0, 0, 1, 1])
site = 0.4 * roomt + st(0.025 * norm2(hum) + 0.09 * norm2(tocks) + 0.12 * crk)
# THE PLAN CORNER: a quiet night room tone + the floodlight's soft electrical hum (from 367)
fh = lp(np.sin(TAU * 120 * tN) + 0.5 * np.sin(TAU * 240 * tN + 0.3) + 0.2 * np.sin(TAU * 360 * tN), 900)
fh = norm2(fh) * np.interp(FR, [0, 367, 369, 376, 663], [0, 0, 1.4, 1, 1])
plan = 0.35 * norm2(G.room_tone(N / SR, ra, 0.7)) + st(0.05 * fh + 0.03 * norm2(bp(colored(N, ra, 0.2), 3000, 9000, 1)) * fh)
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where((sec_ == 0) | (sec_ == 3), park, np.where(sec_ == 1, site, plan))
del roomt, hum, tocks, crk, site, fh, plan, park
ev(0, "AMB: THE PARK (shots 1/4, CIRCULAR 662 -> 0): golden-hour breeze, leaves rustling, synth tone-based bird chirps")
ev(F(150), "AMB: THE BONE SITE 150-367: cosy room tone + far wooden construction 'tock's on the off-beats + faint warm lamp hum; synth crickets from ~330")
ev(F(367), "AMB: THE PLAN CORNER 367-492: quiet night room tone + the floodlight's soft electrical hum")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight low thump + a cartoon 'bone-rattle' sting (a quick xylophone stab + a dry wooden rattle flourish); peak < 40 ms"""
    y = np.zeros((2, ns(1.0)))
    place(y, pan(nrm(thump(r, 150, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    pc = np.zeros(ns(1.0))
    for m in (60, 72, 76, 79, 84): G._place_mono(pc, fit(xylo(m, 0.9), ns(1.0)), 0.0)
    place(y, pan(nrm(pc), 0.1), 0.0, 0.55)
    place(y, pan(nrm(wood_rattle(r, 0.16, 60)), -0.2), 0.035, 0.3)
    place(y, pan(nrm(xgliss([84, 86, 88, 89, 91, 93, 96], 0.1, 0.6)), 0.25), 0.06, 0.2)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
def whp(r, d, lo=300, hi=2000, g=1.0): return fades(nrm(soft_whoosh(r, d)), 0.01, 0.05) * g
# 1 THE PARK + THE EXHIBIT (0-149)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: tight low thump + xylophone C-major stab + a dry wooden rattle flourish (peak < 40 ms)")
for j, fr_ in enumerate((2, 14)): D(add(nrm(xylo((79, 84)[j], 0.6)), 0.4 * nrm(tblock(r_(), 700))), F(fr_), 0.1, 0.35, "the buddy's wave: a cheeky two-note mallet 'hi-hi' on 2 and 14" if j == 0 else None)
D(add(nrm(G.woodblock(r_(), 620, 1.0, 0.12)), 0.6 * nrm(spring(r_(), 600, 0.35, 16, 0.2)), 0.4 * nrm(xgliss([76, 79, 83], 0.06, 0.5))), F(25), 0.12, 0.35, "'younger' 25: the buddy's hop (a springy wooden 'boing': pitched woodblock + tiny xylo gliss)")
D(add(nrm(xylo(72, 0.9)), nrm(xylo(84, 0.9)), 0.5 * nrm(thump(r_(), 120, 60, 1.0, 0.15, 0.04))), F(39), 0.22, 0.0, "'you' 39: a mallet punch with the hook pulse")
D(wblock(r_(), 1100), F(66), 0.15, -0.2, "'Seriously.' 63: deadpan stop-time + one dry woodblock tap on the nod (66)")
D(blip_note(1200, 1700, 0.06), F(65), 0.06, 0.3, "the '?' puff pops 64-70: a soft 'pip'")
S(whp(r_(), F(22)), F(78), 0.05, -0.2, "the glide 78-100: a soft airy whoosh")
for j, fr_ in enumerate((113, 116)): D(marker(r_(), F(3), (1700, 2000)[j], (3000, 3400)[j]), F(fr_), 0.09, -0.3, "the red marker X 113-119: two squeaky marker strokes (filtered noise + pitch sweep, synth) at 113, 116" if j == 0 else None)
H(stone_thunk(r_()), F(121), 0.7, -0.25, "'dead rock' 121: a heavy STONE THUNK (low dull knock + short gravelly tail)")
D(G.bloop(220, 640, 0.3, 1.0, 0.12, 0.2), F(128), 0.11, 0.3, "'rock' 128: the brick wakes up: a warm rising 'bloop' ...")
K(chime3(r_(), (84, 88, 91), 0.12), F(130), 0.12, 0.3, "... + a 3-note glock sparkle 130-140 (C-E-G)")
wn = ns(F(14)); wt = np.arange(wn) / SR
wh = band(wn, r_(), lambda T: np.geomspace(250, 3500, len(T)), 0.8, 0.3) * (wt / wt[-1]) ** 2.2
S(fades(add(nrm(wh), at(0.5 * nrm(band(ns(0.4), r_(), lambda T: np.geomspace(3500, 800, len(T)), 0.9, 0.3) * np.exp(-tt(0.4) / 0.12)), F(14))), 0.01, 0.08),
  F(136), 0.28, 0, "the push 136-150: an accelerating airy whoosh (tail across the cut)", split=True)
sw = add(nrm(glassy(r_(), F(10), 300, 1400)), 0.6 * nrm(lp(tri_synth([(0, 90), (F(10), 180)], F(10), 600), 600)))
S(sw, F(141), 0.15, 0.0, "THE DIVE WIPE 141-151: a warm honeycomb 'whoomp' swell ...", split=True)
D(add(nrm(G.bloop(500, 260, 0.12, 1.0, 0.04, 0.2)), 0.6 * nrm(tblock(r_(), 480))), F(149.3), 0.1, 0.0, "... + a soft woody 'pop' at full cover")
# 2 THE BONE SITE (150-366)
rc = np.zeros(ns(F(8)) + ns(0.2))
for j in range(8): G._place_mono(rc, G.woodblock(r_(), 2600 - 150 * j, 0.3 + 0.1 * j, 0.04), F(8) * (j / 8) ** 0.7)
S(fades(rc, 0.002, 0.05), F(151), 0.06, 0.2, "the cells open 151-158: a reverse shimmer of little wooden clicks")
for j, fr_ in enumerate((151, 154, 157, 160)):
    D(G.bloop(380 + 60 * j, 900 + 120 * j, 0.12, 1.0, 0.04, 0.2), F(fr_), 0.08, -0.4 + 0.27 * j, "'Tiny cells' 151-160: four springy 'pop' blips as the crew pop up" if j == 0 else None)
D(twinkles(r_(), 0.4, 6, 84, 96), F(156), 0.06, 0.3, "... + a cheery xylophone 'hello' twinkle 156-170")
D(xgliss([84, 88, 91, 88, 91, 96], 0.35, 0.5), F(158), 0.08, -0.2)
BITES = [177, 183, 189, 195, 201, 270, 290, 310, 330, 350]
for j, fr_ in enumerate(BITES):
    g = 0.15 if fr_ < 260 else (0.1 if fr_ < 317 else 0.07)
    D(nibble(r_()), F(fr_), g, -0.3, "TINY NIBBLE CRUNCHES on every bite (177 ... 201, 270 / 290 / 310, quieter 330 / 350): a crisp 'crnch' + a tiny wooden tick" if j == 0 else None)
    D(twinkles(r_(), 0.15, 3, 93, 101), F(fr_ + 3), g * 0.25, -0.35, "... + a soft crumb sparkle tinkle after each" if j == 0 else None)
S(whp(r_(), F(18)), F(197), 0.04, 0.2, "the glide 197-215: a soft whoosh")
LAYS = [219, 226, 233, 240, 280, 300, 320, 340, 360]
for j, fr_ in enumerate(LAYS):
    g = 0.15 if fr_ < 260 else (0.1 if fr_ < 317 else 0.07)
    D(brick_tok(r_(), 1250 + 40 * (j % 4)), F(fr_), g, 0.3, "BRICK LAYS (219, 226, 233, 240, 280, 300, quieter 320 / 340 / 360): a hollow ceramic 'tok' ..." if j == 0 else None)
    S(trowel(r_()), F(fr_ + 1.5), g * 0.45, 0.35, "... + a short trowel scrape (band-passed noise swipe) ..." if j == 0 else None)
    D(glock(m2f(100 + (j % 3)), 0.5, r_(), 0.5), F(fr_ + 4), g * 0.22, 0.4, "... + a gleam tinkle" if j == 0 else None)
S(whp(r_(), F(18)), F(245), 0.04, -0.2, "the glide 245-263: a soft whoosh")
for k, (a, b) in enumerate(((296, 305), (305, 314))):
    d = F(b - a); n = ns(d); u = np.linspace(0, 1, n)
    swp = band(n, r_(), lambda T: np.interp(T, [0, d / 2, d], [600, 3000, 700]), 0.6, 0.3) * np.sin(np.pi * u) ** 1.2
    S(fades(nrm(swp), 0.005, 0.03), F(a), 0.09, (-0.5, 0.5)[k], "'Every day' 296-314: two DAY / NIGHT SWOOSHES (rising + falling) ..." if k == 0 else None)
    D(G.ding(r_(), m2f(96), 1.0, 0.6), F(a + 1), 0.05, -0.3, "... a tiny high 'ting' per sun ..." if k == 0 else None)
    D(lp(tri_synth([(0, 330), (F(5), 300)], F(5), 900), 1200), F(a + 5), 0.06, 0.3, "... + a soft low 'hoo' tone per moon" if k == 0 else None)
for j, fr_ in enumerate((291, 299)): D(G.mug_clink(r_()), F(fr_), 0.04, 0.4, "mugs clink 290-300: a tiny china 'tink'" if j == 0 else None)
S(G.slide_whistle(r_(), [(0, 420), (0.3, 520), (0.45, 480), (0.55, 640)], 0.55), F(330), 0.035, -0.2, "the crew's stretch 330-346: a little rising 'mm-hm' slide-whistle-style synth (NOT a voice)")
# 3 THE PLAN CORNER (367-491)
fw = add(nrm(G.switch_click(r_())) * 0.6, at(nrm(modal(0.3, [(140, 1.0, 0.05), (380, 0.6, 0.03), (900, 0.3, 0.012)], r_())), 0.03),
         at(0.9 * nrm(thump(r_(), 120, 45, 1.0, 0.4, 0.08)), 0.03))
H(fades(fw, 0.0003, 0.05), F(367) + 0.003, 0.8, -0.2, "HARD CUT 'Now' 367: THE FLOODLIGHT CLUNK ON (a chunky heavy switch 'KA-CHUNK') ...")
bz = lp(sum(np.sin(TAU * 120 * k * tt(0.5)) / k for k in range(1, 9)), 2000) * np.interp(tt(0.5), [0, 0.08, 0.2, 0.5], [0, 1, 0.35, 0])
S(fades(bz, 0.01, 0.05), F(368), 0.07, -0.2, "... + an electrical buzz swell ...")
S(add(nrm(breath(r_(), 0.35, 400, 2400, True, 0.02)), 0.5 * nrm(glassy(r_(), 0.3, 900, 3000))), F(369), 0.08, 0.0, "... + a bright 'fwump' of light")
for j, fr_ in enumerate((367.5, 370)): D(G.switch_click(r_()), F(fr_), 0.04, 0.4, "the counter's backlight blinks on 367-371: two soft relay clicks" if j == 0 else None)
D(G.squeak(r_(), 1600, 2100, 0.1, 1.0), F(378), 0.025, 0.2, "the chiefs squint: a tiny squeak")
ms = [72, 74, 76, 77, 79, 81, 83, 84]
for j, fr_ in enumerate([409, 412, 415, 418, 421, 424, 427]):
    D(add(nrm(xylo(ms[j], 0.8)), 0.6 * nrm(G.woodblock(r_(), m2f(ms[j]) * 2, 1.0, 0.05))), F(fr_), 0.11, -0.3 + 0.08 * j,
      "THE BLOCK FILL 409-433: a rising wooden TICK per block (C D E F G A B), 8 steps up the major scale ..." if j == 0 else None)
dd = add(nrm(G.ding(r_(), m2f(84), 1.0, 1.2)), at(nrm(G.ding(r_(), m2f(79), 1.0, 1.4)), 0.12))
K(dd, F(430), 0.16, 0.1, "... the last (430-433) lands on a satisfying 'ding-dong' chime (C-G)")
D(twinkles(r_(), F(12), 7, 91, 103), F(434), 0.05, 0.3, "the plan's glow 434-446: a soft shimmer")
S(whp(r_(), F(20)), F(440), 0.04, 0.0, "the glide 440-460: a soft whoosh")
def ease_inv(u): return 0.5 - np.sin(np.arcsin(1 - 2 * u) / 3)
cr = np.zeros(ns(F(15)) + ns(0.1))
for k in range(11): G._place_mono(cr, add(tik(r_(), 2600 + 60 * k, 1.0), 0.6 * fit(G.timer_tick(r_(), 1.0), ns(0.05))), F(15) * float(ease_inv(k / 10)))
S(fades(cr, 0.001, 0.02), F(450), 0.12, 0.3, "THE COUNTER ROLL 450-465: a mechanical flip-digit ratchet (accelerating then easing, one click per digit) ...")
S(riser(r_(), F(16), 400, 3500), F(450), 0.06, 0.0, "... + a rising sweep")
H(add(nrm(G.ding(r_(), m2f(91), 1.0, 1.4)), 0.6 * nrm(G.ding(r_(), m2f(84), 1.0, 1.2)), 0.5 * nrm(thump(r_(), 130, 55, 1.0, 0.25, 0.05))), F(466.5), 0.55, 0.1,
  "'ten years' 467: a BRIGHT BELL + a stop-hit (counter settled 465)")
for j, fr_ in enumerate((471, 481)): D(wblock(r_(), 1200 + 150 * j), F(fr_), 0.08, -0.3, "the chiefs' cheer 466-491: two woodblock taps on the hop" if j == 0 else None)
# 4 THE PARK + THE MEME + FOLLOW + THE LOOP (492-662)
H(add(nrm(party_horn(r_())), 0.35 * nrm(thump(r_(), 140, 70, 1.0, 0.2, 0.04))), F(505), 0.45, 0.25, "'thirty' 505: a synthesized PARTY HORN 'blowout' honk (pitched saw + bend) ...")
cf = add(nrm(G.powder_puff(r_())) * 0.7, 0.4 * nrm(G.crackle(r_(), 0.5, 60, (3000, 9000), [(0, 1), (1, 0)], 1.0)))
S(fades(cf, 0.002, 0.05), F(505.5), 0.07, -0.3, "... + a confetti pop (soft 'pff' + tiny paper flutter)")
for j, b in enumerate(steps(fb(506), fb(520), 0.5)):
    D(add(nrm(tblock(r_(), 900)), 0.5 * nrm(hp(G.woodblock(r_(), 1800, 1.0, 0.03), 1200))), F(bf(b)), 0.05, -0.35, "the buddy's claps 506-520: soft mallet claps on the beat" if j == 0 else None)
D(add(nrm(xylo(76, 0.6)), at(nrm(xylo(81, 0.6)), 0.14)), F(529), 0.08, 0.3, "the glance 529: a curious two-note figure")
K(add(nrm(glock(m2f(88), 0.8, r_(), 1.0)), at(nrm(glock(m2f(96), 0.9, r_(), 1.2)), 0.1), 0.5 * nrm(G.bloop(500, 1200, 0.1, 1.0, 0.04, 0.2))), F(544) - 0.1, 0.14, -0.2,
  "the '10' badge 538-544: a bright 'ta-da' glock pop settled ON 544")
S(heart_pad(r_()), F(547), 0.12, 0.0, "THE MEME 546-576: the hand on heart 547 (a soft low 'thump' pad, no heartbeat) ...")
D(glock(m2f(103), 0.5, r_(), 0.8), F(552), 0.05, 0.1, "... the tear wells 552: a single tiny high glassy 'plink' ...")
tg = np.zeros(ns(1.2))
for j, m in enumerate((100, 98, 96, 93, 91)): G._place_mono(tg, glock(m2f(m), 0.45 - 0.05 * j, r_(), 0.6), j * 0.08)
D(tg, F(557), 0.04, 0.1, "... + a soft descending glock glint as it rolls 556-568 ...")
D(wblock(r_(), 900), F(568), 0.06, 0.0, "... + the proud nod: one soft woodblock")
K(add(nrm(xgliss(RATTLE, 0.14, 0.6)), 0.5 * nrm(wood_rattle(r_(), 0.12, 55))), F(574), 0.11, 0.2, "576: a cute STING into FOLLOW (a quick xylophone 'bone-rattle' flourish)")
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(577), 0.1, -0.35, "'follow' 577: the FOLLOW sign 'bloop' ...")
fo = np.zeros(ns(1.3))
for o, m in ((0, 79), (0.11, 84), (0.22, 88)):
    G._place_mono(fo, add(nrm(xylo(m, 0.8)), 0.5 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8)), 0.4 * nrm(mar(m - 12, 0.7, 0.6))), o)
K(fo, F(577) + 0.02, 0.15, -0.2, "... + a bright proud sting (xylo + glock + marimba 'ta-ta-DAA', G-C-E, ORIGINAL)")
for j, fr_ in enumerate((594, 604)): D(wblock(r_(), 900 + 120 * j), F(fr_), 0.06, -0.3, "grin + nod 592-608: two woodblock taps" if j == 0 else None)
D(wood_rattle(r_(), 0.3, 35), F(592), 0.035, 0.35, "the buddy's badge wiggle 590-612: a tiny rattle")
for j, fr_ in enumerate((626, 629, 632)): S(poof(r_()), F(fr_), 0.06, (-0.4, -0.1, 0.35)[j], "THE POOF 626-634: three soft 'pff' puffs (sign, hat, badge)" if j == 0 else None)
S(whp(r_(), F(22)), F(632), 0.035, 0, "the glide back 632-654: a soft whoosh")
D(G.bloop(250, 800, 0.2, 1.0, 0.07, 0.2), F(648), 0.06, 0.25, "the '?' puff returns 648-656: a soft 'bloop'")
for j, fr_ in enumerate((640, 650)): D(add(nrm(xylo((79, 84)[j], 0.6)), 0.4 * nrm(tblock(r_(), 700))), F(fr_), 0.08, 0.35, "the buddy's wave resumes 640-650: the 'hi-hi' mallet figure" if j == 0 else None)
rn = ns(F(22)); rt_ = np.zeros(rn + ns(0.1))
for k in range(14): G._place_mono(rt_, G.woodblock(r_(), 700 * 2 ** (k / 10), 0.3 + 0.05 * k, 0.04), F(22) * (1 - (1 - k / 14) ** 0.6))
S(fades(rt_, 0.002, 0.004), F(641), 0.06, 0.1, "BUILD INTO frame 0's HIT 640-662: a short wooden riser (accelerating rising woodblock clicks + sweep) = THE LOOP")
ev(F(663) - 0.001, "THE LOOP 662 -> 0: no fade; the park theme + ambience (circular), the marimba run + wooden riser land on frame 0's HIT + downbeat")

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

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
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
for a_, b_, lab_ in [(0, 100, "PARK"), (100, 150, "EXHIBIT"), (150, 317, "SITE"), (317, 367, "BREATH"), (367, 492, "PLAN"), (492, 546, "PARK4"), (546, 577, "MEME"), (577, 663, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("YOU 39", 39, 45), ("THUNK 121", 121, 127), ("WIPE 141", 141, 151), ("BITES 177", 177, 205), ("CLUNK 367", 367, 373),
                     ("FILL 409", 409, 434), ("BELL 467", 466, 472), ("THIRTY 505", 505, 511), ("TADA 544", 543, 548), ("FOLLOW 577", 577, 583)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
