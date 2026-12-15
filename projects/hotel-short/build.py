# Sound for "Hotel" (HotelShort), Bean Stories: 22.5333 s (676 frames @ 30 fps), 48 kHz stereo, N = 1081600.
# Adapted from dreams-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app sound, no real song, lullaby, jingle, hotel / elevator tune, spy theme, game-show cue or alarm product).
# The snores are SOFT SYNTH snores (filtered noise + a soft tone), no voice. No sfx_gen voice functions.
# Cues keyed off /home/user/lookmatch/HOTEL_BRIEF.md (AUDIO) + src/videos/hotel/story.ts (CUTS 244/472, PAUSE 209-252, BEAT, oneEyeAt,
# clockAt, wipeAt, leftLampAt, watchAt, soundAt, buttonAt, plateAt, snoreAt (39-frame cycle from 244), jumpAt, saluteAt, endAt, the loop
# 638-676) + ../voice/words.json.
# THE SCORE: an ORIGINAL cosy late-night LOUNGE piece in F major at 69.23 BPM, EXACTLY 26 beats per loop (beat b at b * 41600 samples):
# warm Rhodes chords + a lazy rising-then-sighing Rhodes motif, brushed snare, a walking upright bass, a little vibes sparkle; THE BRAIN
# HOUSE (244-472) turns into a SNEAKY TIPTOE "NIGHT WATCH" PIZZICATO (same key, same tempo).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, celesta, sub_bass, musicbox, brush, fm_bell, cymbal, vibes)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 676
DUR = TOTAL / FPS; N = 1081600
assert TOTAL * SR // FPS == N == 1081600 and abs(DUR - 676 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 26
assert N % NB == 0 and N // NB == 41600
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 676)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
# ---------------- sections between the hard cuts
CUTS = [0, 244, 472, 676]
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

# ============================ SHARED KIT (from dreams, own synthesis) ============================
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


# ============================ HOTEL KIT (own synthesis) ============================
@lru_cache(maxsize=None)
def rh(m, vel=0.6, dur=1.4):
    """a warm RHODES-style e-piano: FM tine (bark decays), bell ping, gentle tremolo"""
    f = m2f(m); t = tt(dur)
    I = 0.25 + 1.5 * vel * np.exp(-t / 0.22)
    y = np.sin(TAU * f * t + I * np.sin(TAU * f * t)) * np.exp(-t / (1.5 * (262 / f) ** 0.4))
    y += 0.1 * vel * np.sin(TAU * f * min(14.0, 16000.0 / f) * t) * np.exp(-t / 0.006)
    y += 0.16 * np.sin(TAU * 2 * f * t) * np.exp(-t / 0.3)
    y *= np.clip(t / 0.002, 0, 1) * (1 - 0.16 * (0.5 + 0.5 * np.sin(TAU * 4.6 * t)))
    return fades(lp(y * vel, 4200), 0.001, 0.08)
def rh_chord(ms, vel=0.5, dur=1.2, spread=0.006):
    y = np.zeros(ns(dur + spread * len(ms)) + 10)
    for j, m in enumerate(ms):
        x = rh(m, vel, dur); i = ns(spread * j); y[i:i + len(x)] += x
    return y
def rh_bend(ms, d, semis=-2.0, vel=0.5):
    """THE DROOP: a Rhodes chord whose pitch SAGS down (a slow bend), soft tremolo"""
    t = tt(d); u = np.clip(t / d, 0, 1); y = np.zeros(len(t))
    for j, m in enumerate(ms):
        f = m2f(m) * 2 ** (semis * (u ** 1.4) / 12); ph = phase(f)
        I = 0.2 + 1.2 * vel * np.exp(-t / 0.25)
        y += np.sin(ph + I * np.sin(ph)) * np.exp(-t / 1.6) + 0.12 * np.sin(2 * ph) * np.exp(-t / 0.4)
    y *= (1 - 0.2 * (0.5 + 0.5 * np.sin(TAU * 4.0 * t)))
    return fades(lp(y, 3500), 0.003, 0.15)
def bass_slide(m0, m1, d, vel=0.8):
    """a sad upright-bass slide (a plucked note gliding down)"""
    t = tt(d); f = m2f(m0) * 2 ** ((m1 - m0) * np.clip((t - 0.08) / (d * 0.7), 0, 1) / 12); ph = phase(f)
    y = (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * np.exp(-t / (d * 0.6)) * np.clip(t / 0.004, 0, 1)
    y += 0.2 * lp(rng(9).standard_normal(len(t)), 1200) * np.exp(-t / 0.01)
    return fades(lp(y * vel, 1500), 0.001, 0.08)
@lru_cache(maxsize=None)
def vb(m, vel=0.5, dur=1.4):
    return vibes(m2f(m), vel, rng(int(m * 29 + 3)), dur)
@lru_cache(maxsize=None)
def pz(m, vel=0.6):
    """the tiptoe PIZZICATO: a short plucked string (staccato)"""
    y = pluck(m2f(m), vel, rng(int(m * 7 + 2)), 0.3, 0.45, 0.14)
    return fades(lp(y, 4000) * np.exp(-np.arange(len(y)) / SR / 0.11), 0.0005, 0.03)
def car_pass(r, d=2.4, f0=900, f1=420):
    """a FAR CAR SWOOSH: soft filtered-noise doppler pass, panned left -> right (stereo)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = band(n, r, lambda T: f0 * (f1 / f0) ** np.clip(T / d, 0, 1), 0.9, 0.8)
    z = nrm(z + 0.6 * nrm(lp(colored(n, r, 1.6), 160))) * np.exp(-((u - 0.5) / 0.22) ** 2)
    p = np.interp(u, [0, 1], [-0.75, 0.75]); a = (p + 1) * np.pi / 4
    return fades(np.stack([z * np.cos(a), z * np.sin(a)]), 0.05, 0.1)
def bwoop(r, cyc=0.15, k=2):
    """THE ALARM 'BWOOP-BWOOP': a soft rounded synth siren-ish rise-fall, two cycles (NOT a real alarm product)"""
    d = cyc * k; t = tt(d); u = (t / cyc) % 1
    f = 520 + 520 * np.sin(np.pi * u) ** 1.3; ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)
    y *= 0.6 + 0.4 * np.sin(np.pi * u)
    return fades(lp(y, 2600), 0.003, 0.04)
def hum_on(r, d=0.6):
    """the lamp's warm soft 'hum-on' swell"""
    t = tt(d); ph = phase(np.full(len(t), 110.0))
    y = sum(np.sin(k * ph + k) / k ** 1.5 for k in range(1, 6)) + 0.2 * lp(r.standard_normal(len(t)), 600)
    return fades(lp(y, 900) * (np.clip(t / 0.12, 0, 1) ** 2) * np.exp(-np.maximum(t - 0.15, 0) / 0.2), 0.005, 0.05)
def rustle(r, d=0.3): return fades(nrm(bp(r.standard_normal(ns(d)), 900, 4500, 1)) * np.sin(np.pi * tt(d) / d) ** 2, 0.01, 0.02)
def warm_tone(f0=330, f1=392, d=0.35):
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    return fades((np.sin(ph) + 0.15 * np.sin(2 * ph)) * np.sin(np.pi * t / d) ** 1.5, 0.01, 0.03)

# chords (F major): bars of 4 beats from beat 0; beats 24-26 = the C13 turnaround into frame 0
BARS = [(41, (57, 60, 64, 67)), (38, (53, 57, 60, 64)), (43, (58, 62, 65, 69)), (36, (58, 62, 64, 69))]   # Fmaj9 | Dm9 | Gm9 | C13
TURN = (36, (58, 64, 67, 69))
WALK = {41: [41, 45, 48, 40], 38: [38, 41, 45, 42], 43: [43, 46, 50, 47], 36: [36, 40, 43, 40]}
def bar_of(b): return TURN if b >= 24 - 1e-9 else BARS[int(np.floor(b / 4 + 1e-9)) % 4]
# THE MOTIF (ORIGINAL, written for this short): a lazy RISING-then-SIGHING phrase (C D F A ... G F E D C A), answered (C D F C' ... Bb A G F E F)
MOT_A = [(0, .5, 72), (.5, .5, 74), (1, .5, 77), (1.5, 1.5, 81), (3, .5, 79), (3.5, .5, 77), (4, 1, 76), (5, .5, 74), (5.5, .5, 72), (6, 2, 69)]
MOT_B = [(0, .5, 72), (.5, .5, 74), (1, .5, 77), (1.5, 1.5, 84), (3, .5, 82), (3.5, .5, 81), (4, 1, 79), (5, .5, 77), (5.5, .5, 76), (6, 2, 77)]
def rlead(buf, notes, b0, g=0.2, p=-0.1, frm=None, until=None, scale=1.0, oct_=0, vbd=0.0):
    for b, d, m in notes:
        bb = b0 + b * scale
        if until is not None and bb >= until - 1e-6: continue
        if frm is not None and bb < frm - 1e-6: continue
        C(buf, rh(m + oct_, 0.6, max(0.8, d * scale * BEAT_SEC * 1.5)), bb, g, p)
        if vbd: C(buf, vb(m + oct_ + 12, 0.4, 1.0), bb, g * vbd, 0.3)

# ---- THE LOUNGE (THE HOTEL ROOM, shots 1 + 3): one circular buffer
LNG = np.zeros((2, N))
def lounge(b0, b1, bg=0.4, cg=0.08, brg=0.045, bright=0):
    for b in steps(b0, b1, 1):
        root, tri = bar_of(b); q = int(round(b)) % 4
        C(LNG, ub(WALK[root][q], 0.8, 0.75), b, bg, -0.05)                                   # walking upright bass
        C(LNG, br(int(b) * 3 + 1, 0.5, True), b - 0.1, brg * 0.7, -0.3)                      # brush swish
        if q in (1, 3): C(LNG, br(int(b) % 7 + 1, 0.55), b, brg, 0.3)                        # 2 & 4 taps
        C(LNG, br(int(b) % 5 + 9, 0.3), b + 2 / 3, brg * 0.6, 0.35)                          # swung 8th taps
        tri_ = tuple(x + 12 * bright for x in tri)
        if cg and q == 0: C(LNG, rh_chord(tri_, 0.42, 1.0), b, cg, 0.15)                     # lazy Rhodes comping (1, &-of-2)
        if cg and q == 1: C(LNG, rh_chord(tri_, 0.36, 0.6), b + 2 / 3, cg * 0.85, 0.15)
lounge(0, 4.65)
rlead(LNG, MOT_A, 0, 0.2, until=4.6, vbd=0.15)
run = scale_run([65, 69, 72, 76, 79, 81, 84, 88, 84, 81, 77, 72, 69, 65], F(22), lambda m, v, d: rh(m, v, d), 0.5, 0.6)
C(LNG, run, fb(99), 0.09, 0.2)                                                              # the time-lapse 98-122: a quick Rhodes run up + down
srb = fb(126)
C(LNG, ub(41, 0.8, 0.35), srb, 0.3, 0)                                                      # 'Seriously.' 126: the band stops (bass + a dry tap: sfx)
lounge(6.0, fb(169), 0.34, 0.06, 0.04)                                                      # the clock close-up: back in, thinner
C(LNG, rh_bend((57, 60, 64, 67), F(40), -2.0, 0.5), fb(169), 0.09, 0.1)                     # THE DROOP 169-209: a sagging Rhodes bend ...
C(LNG, bass_slide(45, 38, 1.6), fb(169), 0.35, 0)                                           # ... + a sad bass slide
for b in steps(fb(170), 8.0, 1): C(LNG, br(int(b) * 5 + 2, 0.4, True), b - 0.1, 0.03, -0.3)
for j, m in enumerate((69, 67, 65, 64)): C(LNG, pz(m, 0.5), fb(181) + 0.5 * j, 0.1, 0.2)    # a descending sad pluck slide
C(LNG, rh_chord((58, 62, 65, 69), 0.4, 2.0), 8.0, 0.08, 0.1); C(LNG, ub(43, 0.7, 1.4), 8.0, 0.3, 0)   # THE BREATH 209-222: Gm9 on Rhodes ...
for b in steps(8.0, 9.4, 0.5): C(LNG, br(int(b * 4) + 3, 0.35, near(b % 1, 0)), b, 0.03, 0.3)    # ... + brushes
for j, m in enumerate((60, 64, 67, 70, 72, 76, 79, 84)): C(LNG, rh(m, 0.35 + 0.04 * j, 1.0), fb(222) + 0.12 * j, 0.06, -0.2 + 0.06 * j)  # the push rises
ev(0, f"MUSIC: THE SCORE (ORIGINAL cosy late-night LOUNGE, F major, {BPM:.2f} BPM, 26 beats / loop, frame 0 = a downbeat): Rhodes comping + the lazy rising-then-sighing motif (C D F A G F E D C A), brushes, walking upright bass, vibes sparkle")
ev(F(98), "MUSIC: the time-lapse 98-122: a quick Rhodes run up + down")
ev(F(126), "MUSIC: 'Seriously.' 126: DEADPAN STOP-BEAT (band out: one bass note + a dry brush tap); back in thinner from 156")
ev(F(169), "MUSIC: THE DROOP 169-209: a sagging Rhodes bend down + a sad bass slide + a descending pluck slide")
ev(F(209), "MUSIC: THE BREATH 209-222: Gm9 on Rhodes + brushes; the push 222-244: a rising Rhodes arpeggio")
# shot 3 (472-676): the jolt restarts the groove brighter; FASTER gliss; THE MEME hush; FOLLOW; the motif; the time-lapse; the riser into 0
jb = fb(474); mb0 = fb(525); flb = fb(586)
C(LNG, rh_chord((65, 69, 72, 76, 79), 0.6, 1.2), jb, 0.1, 0.1); C(LNG, ub(41, 1.0, 0.9), jb, 0.45, 0)
C(LNG, pan(cymbal(0.3, r_(), 1.2, 0.7), 0.25), jb, 0.02)
lounge(19.0, mb0 - 0.05, 0.4, 0.075, 0.05, bright=1)
for b in steps(jb + 0.33, 19.0, 1 / 3): C(LNG, br(int(b * 9), 0.4), b, 0.03, 0.3)
gls = scale_run([65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89], F(7), lambda m, v, d: rh(m, v, d), 0.5, 0.7)
C(LNG, gls, fb(484), 0.08, -0.1)                                                             # FASTER 491: a quick upward Rhodes glissando
C(LNG, rh_chord((53, 57, 60, 64, 67), 0.3, F(60) / 1.0), mb0, 0.07, 0.0)                       # THE MEME 525-585: a hushed held Rhodes chord ...
C(LNG, rh_chord((53, 57, 60, 64, 67), 0.22, 2.0), fb(556), 0.05, 0.0)
C(LNG, sbass(29, F(60), 0.35), mb0, 0.25, 0)
for b in steps(mb0, flb - 0.1, 1): C(LNG, br(int(b) * 11 + 4, 0.35, True), b - 0.1, 0.03, -0.3)   # ... + soft brushes
for j, m in enumerate((72, 76, 79)): C(LNG, rh(m, 0.55, 1.0), fb(552) + 0.25 * j, 0.1, 0.15)   # the proud sting (3 rising Rhodes notes)
C(LNG, ub(36, 0.7, 0.5), fb(574), 0.4, 0); C(LNG, ub(41, 0.7, 0.5), fb(580), 0.35, 0)            # the NOD: two deadpan bass 'dum's
C(LNG, rh_chord((65, 69, 72, 76), 0.55, 1.0), flb, 0.08, 0.1); C(LNG, ub(41, 0.9, 0.7), flb, 0.4, 0)
lounge(23.0, 26.0, 0.38, 0.07, 0.045, bright=1)
rlead(LNG, MOT_B, fb(590), 0.19, until=25.45, scale=0.5, vbd=0.2)                             # the motif in full (double time)
run2 = scale_run([88, 84, 81, 77, 72, 69, 65, 69, 72, 77], F(16), lambda m, v, d: rh(m, v, d), 0.45, 0.6)
C(LNG, run2, fb(646), 0.07, -0.2)                                                             # the time-lapse back to dusk
for j, m in enumerate((60, 64, 67, 70, 72, 76)): C(LNG, rh(m, 0.4 + 0.07 * j, 0.9), 25.45 + 0.09 * j, 0.09, -0.25 + 0.1 * j)  # the riser into 0
ev(F(474), "MUSIC: HARD CUT 472 + the jolt 474: the lounge groove restarts a notch brighter (Rhodes hit + bass + soft cymbal); FASTER 484-491: an upward Rhodes glissando")
ev(F(525), "MUSIC: THE MEME 525-585: hushed held Fmaj9 Rhodes + soft brushes; the salute 551: a proud sting (C E G Rhodes); the nod 574 / 580: two bass 'dum's")
ev(F(586), "MUSIC: FOLLOW 586: the groove back + the motif in full (answer, Rhodes + vibes); time-lapse 646-662 a Rhodes run; a Rhodes riser 662-675 lands ON frame 0")

# ---- THE NIGHT WATCH (THE BRAIN HOUSE 244-472): a SNEAKY TIPTOE PIZZICATO (F major, same BPM), entering ON 'Now' 252
WCH = np.zeros((2, N))
nwb = fb(252); lfb = fb(330); sp0, sp1 = fb(398), fb(422); wsb = fb(447); slb = fb(463)
C(WCH, vb(77, 0.35, 1.6), fb(246), 0.05, 0.2)                                                  # the dark house: one soft vibe note
C(WCH, ub(41, 0.95, 0.5), nwb, 0.45, 0); C(WCH, pz(65, 0.8), nwb, 0.2, -0.2); C(WCH, pz(72, 0.8), nwb, 0.16, 0.2)  # 'Now' 252: the entry
PZ = {41: (65, 72, 69, 72), 38: (62, 69, 65, 69), 43: (67, 74, 70, 74), 36: (64, 70, 67, 72)}
def tiptoe(b0, b1, pg=0.15, bg=0.38, brg=0.035):
    for b in steps(b0, b1, 0.5):
        root, _ = bar_of(b); k = int(round(b * 2)) % 4
        C(WCH, pz(PZ[root][k], 0.65 if k % 2 == 0 else 0.5), b, pg, (-0.25, 0.25)[k % 2])       # staccato tiptoe eighths
        if near(b % 1, 0):
            q = int(round(b)) % 4
            C(WCH, ub(WALK[root][q], 0.7, 0.3), b, bg, -0.05)                                   # the upright bass, short + light
            if q in (1, 3): C(WCH, br(int(b) % 7 + 1, 0.5), b, brg, 0.3)
def tiptoe_cut(b0, b1, gaps):
    a = b0
    for g0, g1 in gaps: tiptoe(a, g0); a = g1
    tiptoe(a, b1)
tiptoe_cut(10.0, wsb - 0.02, [(sp0, sp1)])
for b in steps(sp0, sp1, 1): C(WCH, ub(WALK[bar_of(b)[0]][int(round(b)) % 4], 0.7, 0.3), b, 0.38, -0.05)   # the sip: bass alone
for j, m in enumerate((72, 77)): C(WCH, pz(m, 0.8), lfb + 0.2 * j, 0.22, 0.1); C(WCH, vb(m + 12, 0.4, 0.9), lfb + 0.2 * j, 0.05, 0.3)  # 'left': the proud lift
k_ = 0
for b in steps(wsb, slb - 0.05, 1 / 8):                                                      # 'weird sound' 447: FREEZE: a held tremolo pizz note
    C(WCH, pz(76, 0.35 + 0.15 * (k_ % 2)), b, 0.08, 0.1); k_ += 1
C(WCH, ub(36, 1.0, 0.7), slb, 0.5, 0); C(WCH, pz(60, 0.9), slb, 0.2, -0.2); C(WCH, pz(70, 0.9), slb, 0.18, 0.2)  # the slam 463 hits
ev(F(252), "MUSIC: 'Now' 252: THE TIPTOE 'NIGHT WATCH' PIZZICATO enters (staccato pizz eighths + light upright bass + soft brushes)")
ev(F(330), "MUSIC: 'left half' 330: a proud two-note lift; the sip 398-422: bass alone")
ev(F(447), "MUSIC: 'weird sound' 447: the groove FREEZES on a tremolo pizz note; the slam 463: a bass + pizz hit")

def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
LNG = room_circ(LNG, 1.1, 0.12, 5, 0.7); WCH = room_circ(WCH, 0.6, 0.08, 7)
tN = np.arange(N) / SR; FR = tN * FPS
MUS = np.zeros((2, N))
def seg(a, b): return slice(ns(F(a)), ns(F(b)))
MUS[:, seg(0, 244)] = LNG[:, seg(0, 244)]
MUS[:, seg(244, 472)] = WCH[:, seg(244, 472)]
MUS[:, seg(472, 676)] = LNG[:, seg(472, 676)]
del LNG, WCH

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(676)
# THE HOTEL ROOM: a DISTANT CITY HUM (low filtered noise + a faint traffic rumble) + the air-con room tone (circular 675 -> 0)
def city(cut):
    out = np.zeros((2, nB))
    for c in range(2):
        out[c] = lp(colored(nB, ra, 1.0), cut, 2) * (0.85 + 0.15 * smooth_noise(nB, ra, 0.2)) + 0.8 * lp(colored(nB, ra, 2.0), 90, 2) * (0.7 + 0.3 * smooth_noise(nB, ra, 0.15))
    return norm2(out)
ac = G.room_tone(nB / SR, ra, 0.8); ac = norm2(ac + 0.05 * np.stack([norm2(bp(colored(nB, ra, 0.4), 1500, 6000, 1)) for _ in range(2)]))
dusk = circ(0.55 * city(520) + 0.45 * ac, XL); night = circ(0.55 * city(260) + 0.45 * ac, XL)
del ac
wD = np.interp(FR, [0, 98, 122, 646, 662, 676], [1, 1, 0, 0, 1, 1]); wD = np.sin(wD * np.pi / 2); wNt = np.sqrt(np.clip(1 - wD ** 2, 0, 1))
room = dusk * wD[None, :] + night * wNt[None, :]
del dusk, night
for fr_, p_, seed in ((40, -0.2, 1), (150, 0.1, 2), (600, 0.2, 3)):                  # FAR CAR SWOOSHES ~40 / ~150 / ~600
    cp = car_pass(rng(seed + 50), 2.4); C(room, cp, fb(fr_) - fb(36), 0.22)
ck = np.zeros(N)                                                                     # THE WALL CLOCK: a soft wooden tick on every beat
for b in range(NB):
    f_ = bf(b)
    if 244 <= f_ < 472 or 98 <= f_ < 123 or 646 <= f_ < 663: continue
    g_ = 1.0 if 156 <= f_ < 222 else 0.5
    G._place_mono(ck, G.clock_tick(ra, b % 2 == 1, g_), F(f_))
room = room + st(0.22 * ck)
del ck
# THE BRAIN HOUSE: a cosy night room tone + faint crickets outside the knoll + Righty's SOFT SYNTH SNORES (snoreAt: a 39-frame cycle from 244)
crk = np.stack([lp(hp(G.crickets(N / SR, ra, 3), 3000), 7000) for _ in range(2)])
house = 0.13 * norm2(crk) + 0.55 * norm2(G.room_tone(N / SR, ra, 0.9))
del crk
def snore_in(r, d=0.75):
    """SOFT SYNTH SNORE 'in': slow band-passed noise, no voice, no formants"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [420, 700]), 0.7, 0.9)
    return fades(lp(nrm(z), 1400) * np.sin(np.pi * t / d) ** 1.5, 0.02, 0.05)
def snore_out(r, d=0.6, f0=115, f1=82):
    """SOFT SYNTH SNORE 'out': a soft low falling tone + a little dark air"""
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = (np.sin(ph) + 0.2 * np.sin(2 * ph)) + 0.25 * lp(r.standard_normal(len(t)), 400)
    return fades(y * np.sin(np.pi * t / d) ** 1.2, 0.02, 0.05)
sn = np.zeros(N)
for k in range(6):
    f_ = 244 + 39 * k
    G._place_mono(sn, 0.6 * nrm(snore_in(ra, 0.6)), F(f_ + 1)); G._place_mono(sn, 0.7 * nrm(snore_out(ra, 0.55, 140, 100)), F(f_ + 20))
G._place_mono(sn, 0.7 * nrm(blip_note(330, 520, 0.12)), F(464))                     # the snore 'hiccup' on the stir 464
house = house + pan(0.35 * sn, 0.35)
del sn
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where(sec_ == 1, house, room)
del house, room
ev(0, "AMB: THE HOTEL ROOM (CIRCULAR 675 -> 0): distant city hum (darker at night: 98-122 / 646-662 sweeps) + traffic rumble + air-con tone; far car swooshes ~40 / ~150 / ~600; the wall clock ticks every beat (louder 156-222)")
ev(F(244), "AMB: THE BRAIN HOUSE 244-472: cosy night room tone + faint crickets + Righty's SOFT SYNTH SNORES (39-frame cycle; a hiccup on 464)")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a warm low thump + a bright Rhodes / vibe F stab + a short sparkle tail; peak < 40 ms"""
    y = np.zeros((2, ns(1.8)))
    place(y, pan(nrm(thump(r, 150, 46, 1.0, 0.4, 0.09)), 0), 0.0, 1.0)
    s = np.zeros(ns(1.6))
    for m in (65, 69, 72, 76, 77): G._place_mono(s, rh(m, 0.9, 1.4), 0.0)
    G._place_mono(s, 0.8 * nrm(vb(89, 0.9, 1.4)) * np.abs(s).max(), 0.0)
    place(y, pan(nrm(s), 0.05), 0.0, 0.55)
    place(y, pan(nrm(twinkles(r, 0.4, 5, 96, 106)), 0.3), 0.05, 0.12)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
def sweep(r, d, up=True):
    """THE TIME-LAPSE: a fast airy sweep + RAPID soft clock ticks (the hands spinning)"""
    n = ns(d); u = np.linspace(0, 1, n)
    z = band(n, r, lambda T: np.interp(T, [0, d], [500, 4200] if up else [4200, 500]), 0.7, 0.4) * np.sin(np.pi * u) ** 0.8
    tk = np.zeros(n + ns(0.1)); tm = 0.02; j = 0
    while tm < d - 0.03: G._place_mono(tk, G.clock_tick(r, j % 2 == 1, 1.0) * float(r.uniform(0.6, 1.0)), tm); tm += 0.045; j += 1
    tk = tk[:n] * np.sin(np.pi * u) ** 0.5
    return fades(add(nrm(z), 0.5 * nrm(tk)), 0.01, 0.03)
def shimmer(r, d, lo=5000, hi=9000):
    n = ns(d); t = np.arange(n) / SR
    z = bp(colored(n, r, 0.3), lo, hi, 1) * (0.6 + 0.4 * np.sin(TAU * 2.3 * t)) * np.sin(np.pi * t / d) ** 0.8
    return fades(add(nrm(z), 0.5 * nrm(twinkles(r, d * 0.8, max(3, int(d * 3)), 96, 106))[:n]), 0.05, 0.1)
def pmf(r): return add(nrm(G.flump(r)), 0.3 * nrm(breath(r, 0.25, 300, 900, False, 0.01)))
def pat(r): return fades(lp(r.standard_normal(ns(0.06)), 1800) * np.exp(-tt(0.06) / 0.008), 0.0005, 0.01)
def plip(r): return add(nrm(G.bloop(650, 1500, 0.08, 1.0, 0.025, 0.05)), 0.3 * nrm(G.tick(r, 4000, 0.001, 1.0)))
def warm_chime(m, r): return add(nrm(vb(m, 0.7, 1.4)), 0.5 * nrm(cel(m + 12, 0.5, 1.0)))

# 1 THE HOTEL ROOM (0-243)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: warm low thump + bright Rhodes / vibe F stab + sparkle tail (peak < 40 ms)")
for j, (ti, to) in enumerate(((656, 671), (20, 37))):
    S(snore_in(r_()), F(ti), 0.06, -0.15, "SOFT SYNTH SNORES (filtered-noise 'in' + soft low tone 'out', NO voice): 656 -> 671, 20 -> 37 (BEAN's sleeping half)" if j == 0 else None)
    S(snore_out(r_()), F(to), 0.05, -0.15)
for j, fr_ in enumerate((29, 44)): D(tik(r_(), 2400 + 300 * j, 1.0), F(fr_), 0.035, (-0.3, 0.3)[j], "the eye darts 26-50: two tiny 'tik' glances" if j == 0 else None)
D(plip(r_()), F(56), 0.09, -0.2, "'half' 56: THE EYE POP (a small bright 'plip') with the hook pulse")
for j, fr_ in enumerate((82, 96, 110)): S(rustle(r_(), 0.3), F(fr_), 0.05, (-0.3, 0.3, -0.2)[j], "the toss 80-118: soft pillow rustles" if j == 0 else None)
S(sweep(r_(), F(24), True), F(98), 0.11, 0.1, "THE TIME-LAPSE 98-122: fast airy sweep + RAPID clock ticks (+ Rhodes run; the city hum darkens)")
D(br(5, 0.7), F(126), 0.08, 0.1, "'Seriously.' 126: one dry brush tap (+ the stop-beat in the music)")
D(add(nrm(G.clock_tick(r_(), True, 1.0)), at(0.35 * nrm(spring(r_(), 1400, 0.18, 22, 0.0)), 0.01)), F(182), 0.1, -0.1,
  "182: THE MINUTE HAND TICK 3:00 -> 3:01 (a crisp 'tock' + a tiny spring)")
pn = ns(F(22)); pu = np.linspace(0, 1, pn)
S(fades(band(pn, r_(), lambda T: np.geomspace(300, 3000, len(T)), 0.8, 0.3) * pu ** 1.8, 0.02, 0.01), F(222), 0.1, 0, "THE PUSH 222-244: a rising airy whoosh", split=True)
wn = ns(0.5); wt = np.arange(wn) / SR
whf = lp(colored(wn, r_(), 1.2), 900) * np.sin(np.pi * wt / wt[-1]) ** 1.5 + 0.5 * np.sin(phase(np.geomspace(90, 60, wn))) * np.sin(np.pi * wt / wt[-1])
S(fades(whf, 0.01, 0.05), F(234), 0.12, 0, "THE HEAD WIPE 234-251: a soft night 'whoomf' ...", split=True)
S(shimmer(r_(), F(8), 4000, 9000), F(239), 0.05, 0.2, "... + a starry shimmer at full cover 240-247 (HARD CUT 244 under it)", split=True)
# 2 THE BRAIN HOUSE (244-471)
rv = twinkles(r_(), 0.12, 5, 91, 103)[::-1].copy(); rv = rv[-ns(0.15):]
S(fades(rv * np.linspace(0, 1, len(rv)) ** 1.5, 0.01, 0.005), F(251) - 0.15, 0.04, -0.2, "the iris opens 247-251: a reverse shimmer")
H(add(nrm(G.switch_click(r_())), 0.5 * nrm(thump(r_(), 140, 60, 1.0, 0.15, 0.04))), F(252), 0.8, -0.3, "'Now' 252: THE LAMP CLICK ON (crisp switch click) + a small camera kick ...")
S(hum_on(r_()), F(252) + 0.02, 0.07, -0.3, "... + the lamp's warm soft 'hum-on' swell")
D(G.switch_click(r_()), F(254), 0.04, -0.15, "254: the headlamp's tiny second click")
for j, (fr_, f_) in enumerate(((259, 660), (265, 990))):
    D(blip_note(f_, f_ * 1.02, 0.1), F(fr_), 0.04, -0.3, "Lefty's duty sit-up 256-270: a little two-note blip" if j == 0 else None)
K(warm_chime(84, r_()), F(330), 0.1, -0.3, "'left' 330: the LEFT plate glow: a warm bright chime")
for j, fr_ in enumerate((337, 344)): D(pz(88 + 3 * j, 0.6), F(fr_), 0.06, -0.35, "Lefty's wave 334-346: two tiny pluck blips" if j == 0 else None)
for j, (fr_, p_) in enumerate(((372, -0.45), (398, 0.4), (424, -0.3))):
    S(tri_synth([(0, 150), (0.3, 175), (0.6, 150)], 0.6, 600), F(fr_), 0.015, p_, "the headlamp sweep 370-440: a faint soft 'vwmm' L / R (very quiet)" if j == 0 else None)
D(G.slurp(r_(), 0.5), F(400), 0.04, -0.3, "THE COCOA SIP 398-422: a cute synth sip blip (rising filtered noise, NO voice) ...")
D(warm_tone(330, 392, 0.4), F(414), 0.04, -0.3, "... + a tiny contented warm tone")
D(add(nrm(tblock(r_(), 1300)), 0.3 * nrm(G.mug_clink(r_()))), F(442), 0.05, -0.3, "the mug set down 440-446: a soft ceramic 'tok'")
D(blip_note(2300, 2300, 0.06), F(446), 0.04, -0.2, "Lefty's alert 446: a tiny 'dink'")
D(G.drip(r_(), 1100), F(447), 0.1, -0.4, "'weird sound' 447: THE DRIPPING-TAP PLINK (synth water-drop + ripple) ...")
D(spring(r_(), 640, 0.45, 15, 0.3), F(447) + 0.03, 0.07, -0.1, "... + THE METER BOING (the needle jumps 447-450)")
S(G.creak(0.6, r_(), 70, 150, scale=1.6), F(452), 0.06, -0.45, "452: a CUTE door CREAK (slow pitched noise)")
H(clunk(r_(), 1.3), F(463) - 0.03, 0.85, -0.2, "THE SLAM 463: a BIG CHUNKY padded BUTTON 'THUNK' + spring + camera kick ...")
S(bwoop(r_(), 0.15, 2), F(463) + 0.02, 0.09, -0.1, "... + THE ALARM 'BWOOP-BWOOP' 463-472 (soft synth rise-fall, 2 cycles; NOT a real alarm)")
# 3 THE HOTEL ROOM at night (472-675)
D(add(nrm(G.flump(r_())), 0.7 * nrm(spring(r_(), 320, 0.4, 13, 0.35))), F(474), 0.11, 0.0, "ON 474 THE JOLT: a springy quilt 'flump' + quick 'boing-ish' ...")
H(thump(r_(), 120, 55, 1.0, 0.25, 0.05), F(474), 0.4, 0.0, "... + a small camera kick")
S(G.whoosh(0.5, r_(), 0.08, 600, 3500, 0.8, 0.15, 0.3), F(475), 0.05, 0.2, "the speed lines 474-492: a short whoosh")
S(G.whoosh(F(7) + 0.05, r_(), F(7), 400, 3000, 0.8, 0.03, 0.25), F(484), 0.07, -0.1, "FASTER: a WHOOSH 484-491 as the stamp slams in ...")
H(G.stamp(r_()), F(489), 0.6, 0.1, "... + 'faster' 489-491: THE FASTER STAMP 'thwack'")
D(plip(r_()), F(527), 0.06, 0.3, "the guard insert puffs in 526-532: a soft round 'plip'")
K(G.ding(r_(), 2093.0), F(551), 0.2, 0.3, "THE SALUTE 545-551: the tiny bright bell 'DING' ON 551 (+ the proud Rhodes sting in the music)")
an = ns(F(14)); au = np.linspace(0, 1, an)
S(fades(band(an, r_(), lambda T: np.geomspace(700, 1600, len(T)), 0.4, 0.3) * np.sin(np.pi * au), 0.05, 0.03), F(552), 0.02, -0.1, "the turn 552-566: a faint slow air tone")
for j, fr_ in enumerate((581, 585)): S(poof(r_()), F(fr_), 0.04, 0.3, "the insert pops 580-586: two soft 'pff's" if j == 0 else None)
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(586), 0.09, -0.3, "'follow' 586: the FOLLOW sign 'bloop' ...")
fo = np.zeros(ns(1.4))
for o, m in ((0, 77), (0.09, 81), (0.18, 84), (0.27, 89)): G._place_mono(fo, add(nrm(rh(m, 0.8, 1.0)), 0.5 * nrm(vb(m + 12, 0.6, 0.9))), o)
K(fo, F(586) + 0.02, 0.12, -0.2, "... + a bright Rhodes sting (F A C F, ORIGINAL)")
for j, fr_ in enumerate((602, 612)): D(pat(r_()), F(fr_), 0.04, -0.3, "grin + nod 600-616: two soft taps" if j == 0 else None)
for j, fr_ in enumerate((638, 642)): S(poof(r_()), F(fr_), 0.05, (-0.4, 0.3)[j], "THE POOF 638-646: two soft 'pff' puffs" if j == 0 else None)
D(pmf(r_()), F(646), 0.07, 0.0, "the flop 642-654: a soft pillow 'pmf'")
S(sweep(r_(), F(16), False), F(646), 0.09, -0.1, "THE TIME-LAPSE back to dusk 646-662: sweep + rapid ticks (night -> dusk city hum)")
S(riser(r_(), F(14), 500, 4500), F(662), 0.05, 0.1, "BUILD INTO frame 0's HIT 662-675: a gentle airy riser (+ the Rhodes riser) that lands ON frame 0 = THE LOOP")
ev(F(676) - 0.001, "THE LOOP 675 -> 0: no fade; city hum + clock + lounge (circular), the riser lands on frame 0's HIT + downbeat")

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
for a_, b_, lab_ in [(0, 56, "HOOK"), (56, 126, "HALF+TOSS"), (126, 209, "CLOCK+DROOP"), (209, 244, "BREATH"), (244, 330, "HOUSE"), (330, 447, "WATCH"),
                     (447, 472, "SOUND+SLAM"), (472, 525, "JOLT"), (525, 586, "MEME"), (586, 676, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("CLICK 252", 252, 258), ("PLINK 447", 447, 453), ("SLAM 463", 463, 469), ("JOLT 474", 474, 480), ("STAMP 489", 489, 495), ("DING 551", 551, 557), ("FOLLOW 586", 586, 592)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
