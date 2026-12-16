# Sound for "Planefood" (PlanefoodShort), Bean Stories: 27.4667 s (824 frames @ 30 fps), 48 kHz stereo, N = 1318400.
# Adapted from brainwash-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy, no samples, no downloads, no voice
# cloning, no real voices, no real recordings, no human voice for any reaction: the "wah", the "eep", the "ahh" are synth tones only; no OS /
# app / real airline sound (the seatbelt "ding" is an ORIGINAL rising two-tone synth bell), no real song, jingle, cartoon or game-show cue).
# Cues keyed off /home/user/lookmatch/PLANEFOOD_BRIEF.md (AUDIO) + src/videos/planefood/story.ts (CUTS 102/232/446/584, BEAT, biteAt, youAt,
# flavourAt, meterAt, stampAt, dryAt, numbAt, shadeAt, engineAt, ringsAt, cartAt, juiceAt, toastAt, earsAt, followAt, wipeAt) + ../voice/words.json.
# THE SCORE (ORIGINAL), 87.38 BPM, EXACTLY 40 beats per loop (beat b at b * 32960 samples), frame 0 = a downbeat, D major:
#   0-333: a breezy BOSSA-LOUNGE "in-flight" score (nylon-pluck lazy two-bar melody, soft Rhodes maj7 / 6/9 comping, brushed kit with a
#   bossa rim-click, round upright bass): Dmaj9 Bm9 | Em9 A13; bouncier 119-150; MUFFLED + detuned 151-376 (the numb colour); THE BREATH
#   333-376 a single held Rhodes chord; THE TURN 376: the engine hum takes over + pulsing bass on the rings 410-446; shot 4 a wobbly low pulse;
#   511+: the TUBA-AND-CLAPS "SAVORY" groove (oompah tuba, claps on 2 + 4, the motif proud + brassy); THE MEME a light lounge version, a SILENCE
#   BEAT 650-660, the nod 662 one soft tuba "bmp" + clap; 673+ the bossa returns brighter and builds into frame 0's downbeat (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, pluck, celesta, musicbox, brass, fm_bell, pad, sub_bass)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 824
DUR = TOTAL / FPS; N = 1318400                  # 27.4667 s
assert TOTAL * SR // FPS == N == 1318400 and abs(DUR - 824 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 40
assert N % NB == 0 and N // NB == 32960
BEAT_SAMPLES = N // NB
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261216 + 824)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections: CUTS per the brief; 102 sits under THE CLOUD WIPE, so the buses are gated only at the HARD cuts 232 / 446 / 584
CUTS = [0, 102, 232, 446, 584, 824]
HARD = [0, 232, 446, 584, 824]
LAST = len(HARD) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry-ish, frame-0 hit + key impacts, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(HARD[i + 1]) - F(HARD[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
assert sum(ns(F(HARD[i + 1]) - F(HARD[i])) for i in range(LAST + 1)) == N
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if HARD[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, split=False):
    x = np.asarray(x, float)
    if norm: x = x / (np.abs(x).max() + 1e-12)
    x = pan(x, p) if x.ndim == 1 else x
    if t < 0: t += DUR   # wraps into the loop tail
    if split:
        for i in range(LAST + 1): place(B[(i, kind)], x, t - F(HARD[i]), g)
    else:
        i = sec_of(t); place(B[(i, kind)], x, t - F(HARD[i]), g)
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

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (global grid, frame 0 = beat 0; beat b = sample b * 32960, NOT rounded to frames)"""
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

# ============================ BRAINWASH KIT (own synthesis) ============================
@lru_cache(maxsize=None)
def swsh(seed=1, vel=0.5, d=0.16):
    """a BRUSH swish (soft wire-brush sweep: band noise with a slow-ish attack)"""
    t = tt(d); x = rng(seed + 300).standard_normal(len(t))
    y = bp(x, 2500, 9000, 2) * np.clip(t / 0.03, 0, 1) ** 1.3 * np.exp(-np.maximum(t - 0.03, 0) / 0.05)
    return fades(y * vel, 0.002, 0.02)
@lru_cache(maxsize=None)
def btap(seed=1, vel=0.3):
    t = tt(0.06); return fades(bp(rng(seed + 400).standard_normal(len(t)), 2000, 7000, 1) * np.exp(-t / 0.01) * vel, 0.0005, 0.01)
@lru_cache(maxsize=None)
def kik(vel=0.7, dusty=False):
    y = lp(thump(rng(17), 120, 46, 1.0, 0.3, 0.07), 900 if dusty else 2000)
    return fades(y * vel, 0.0005, 0.03)
@lru_cache(maxsize=None)
def rim(seed=1, vel=0.5):
    """a dusty lo-fi rimshot: a woody knock + click, rolled off"""
    r = rng(seed + 500); y = modal(0.12, [(1750, 1.0, 0.012), (3900, 0.4, 0.005), (520, 0.3, 0.02)], r)
    y += hp(r.standard_normal(len(y)), 2500) * np.exp(-tt(0.12) / 0.002) * 0.5
    return fades(lp(y, 5500) * vel, 0.0003, 0.02)
@lru_cache(maxsize=None)
def ep(m, vel=0.5, dur=1.6):
    """a warm ELECTRIC-PIANO-ish tone (2-op FM, soft bell attack, slow decay)"""
    f = m2f(m); t = tt(dur + 0.3); ph = phase(np.full(len(t), f))
    idx = 1.3 * np.exp(-t / 0.25) * vel + 0.15
    y = np.sin(ph + idx * np.sin(ph)) + 0.18 * np.sin(14 * ph) * np.exp(-t / 0.02)
    env = np.exp(-t / 1.2) * np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.08))
    return fades(lp(y * env * vel, 3500), 0.002, 0.05)
@lru_cache(maxsize=None)
def wpl(m, vel=0.5):
    """THE WATER ARPEGGIO pluck: a filtered plucky synth with a gentle chorus ripple"""
    f = m2f(m); d = 0.5; t = tt(d)
    y = np.zeros(len(t))
    for dc, dl in ((0.0, 0), (6.0, ns(0.007)), (-6.0, ns(0.011))):
        ph = phase(f * 2 ** ((dc + 4 * np.sin(TAU * 0.9 * t)) / 1200))
        v = sum(np.sin(k * ph) / k ** 1.3 for k in range(1, 7)) * np.exp(-t / 0.13)
        y[dl:] += v[:len(t) - dl]
    cut = 900 + 2600 * np.exp(-t / 0.05)
    y = shape(y, lambda T, Fq: 1 / (1 + (Fq[:, None] / np.interp(T, t, cut)[None, :]) ** 4), 512, 128)[:len(t)]
    return fades(y * vel, 0.001, 0.04)
@lru_cache(maxsize=None)
def spl(m, vel=0.5):
    """the PLUCKY SYNTH counter-line (soft saw blip, quick filter close)"""
    f = m2f(m); t = tt(0.4); ph = phase(np.full(len(t), f))
    y = sum(np.sin(k * ph) / k for k in range(1, 9)) * np.exp(-t / 0.1)
    return fades(lp(y * vel, 3200), 0.001, 0.03)
@lru_cache(maxsize=None)
def bas(m, beats=0.5, vel=0.7):
    """a WARM ROUND BASS note (sub sine + a soft thumb pluck for small speakers)"""
    d = beats * BEAT_SEC
    y = sub_bass(m2f(m), d, vel, 0.05)
    pl = lp(pluck(m2f(m), vel, rng(m * 13), d + 0.1, 0.3, 0.2), 900)
    y = add(y, 0.35 * pl[:len(y) + ns(0.1)])
    return fades(y, 0.001, 0.03)
def blip_note(f0, f1, d, g=1.0):
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 3000) * np.exp(-t / (d * 0.8)) * g, 0.003, 0.02)

# ============================ PLANEFOOD KIT (own synthesis) ============================
@lru_cache(maxsize=None)
def ny(m, vel=0.6, dur=0.9):
    """THE NYLON PLUCK: a soft round plucked string (low brightness, mid pluck point) + a small wooden body bump"""
    f = m2f(m); y = pluck(f, vel, rng(int(m * 100) + 7), dur, 0.3, 0.21)
    t = tt(dur); y = y + 0.12 * vel * np.sin(TAU * 205 * t) * np.exp(-t / 0.03)
    return fades(lp(y, 3600), 0.0005, 0.05)
@lru_cache(maxsize=None)
def ub(m, beats=0.5, vel=0.7):
    """THE UPRIGHT BASS: round plucked string (thumb pluck) + a sub sine body"""
    d = beats * BEAT_SEC; f = m2f(m)
    y = 0.8 * sub_bass(f, d, vel, 0.06)
    pl = G.ubass(f, vel, rng(int(m * 100) + 13), d + 0.12)
    y = add(y, 0.7 * nrm(pl) * vel)
    return fades(lp(y, 1800), 0.001, 0.04)
@lru_cache(maxsize=None)
def clap(seed=1, vel=0.6):
    """a soft HAND-CLAP synth (3 quick noise flams + a short room tail)"""
    r = rng(seed + 900); d = 0.22; t = tt(d); y = np.zeros(len(t))
    for j, dt in enumerate((0.0, 0.009, 0.017)):
        k = ns(dt); n = len(t) - k; tl = np.arange(n) / SR
        y[k:] += bp(r.standard_normal(n), 900, 3200, 2) * np.exp(-tl / (0.004 if j < 2 else 0.045)) * (0.7 if j < 2 else 1.0)
    return fades(lp(y, 6500) * vel, 0.0003, 0.03)
def wub(f0=72, d=0.42, g=1.0, f1=None):
    """a soft round low sine WUB (a ring pulse): sine glide down + a 2nd harmonic for small speakers, smooth swell"""
    t = tt(d); f1 = f1 or f0 * 0.78
    ph = phase(f0 * (f1 / f0) ** (t / d)); env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.2 * (1 - np.exp(-t / 0.02))
    y = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    return fades(y * env * g, 0.004, 0.03)

# ============================ THE SCORE ============================
CH = {"D": (38, (64, 66, 69, 73)), "Bm": (47, (61, 64, 66, 69)), "Em": (40, (62, 66, 67, 71)), "A": (45, (67, 71, 73, 78))}
ORDER = ("D", "Bm", "Em", "A")                    # per 2-beat unit: Dmaj9 Bm9 | Em9 A13
COMP = {0.0: (1.2, 0.5), 1.5: (0.45, 0.36), 3.0: (0.9, 0.42), 4.0: (1.2, 0.48), 5.5: (0.45, 0.36), 7.0: (0.9, 0.42)}
CLAVE = (0.0, 1.5, 3.0, 5.0, 6.5)
MUF0, MUF1 = fb(151), fb(377)
def det(b): return -0.13 if MUF0 <= b < MUF1 else 0.0   # the numb colour: slightly flat
RH, NY, UB, BRU, RIMB, KI, SHK, PULSE, WOB, TUBA, CLP, HRN, CEL, HOLD = (np.zeros((2, N)) for _ in range(14))
def bossa(b0, b1, rh=True, bass=True, brush=True, rim_=True, kick=True, rv=1.0):
    """THE BOSSA-LOUNGE on the loop grid between beats b0 and b1"""
    for b in steps(b0, b1, 0.25):
        cyc = round(b % 8, 4); u = int(b // 2) % 4; root, voic = CH[ORDER[u]]; ub_ = round(b % 2, 4); dt = det(b)
        if rh and cyc in COMP:
            dd, vv = COMP[cyc]
            for j, m in enumerate(voic): C(RH, ep(m + dt, vv, min(dd, b1 - b + 0.3) * BEAT_SEC), b + 0.012 * j, 1.0, (-0.35, -0.12, 0.12, 0.35)[j])
        if bass:
            if ub_ == 0.0: C(UB, ub(root + dt, 1.3, 0.8), b, 1.0, -0.05)
            elif ub_ == 1.5: C(UB, ub(root - 5 + dt, 0.45, 0.65), b, 1.0, -0.05)
        if brush:
            if b % 1 == 0: C(BRU, swsh(int(b * 4), 0.5, 0.22), b - 0.05, 1.0, 0.2)
            elif b % 0.5 == 0: C(BRU, btap(int(b * 4), 0.22), b, 1.0, -0.2)
            else: C(BRU, btap(int(b * 4) + 1, 0.1), b, 1.0, -0.1)
        if rim_ and cyc in CLAVE: C(RIMB, rim(int(b * 4), 0.45 * rv), b, 1.0, 0.25)
        if kick and round(b % 4, 4) in (0.0, 1.5, 2.0, 3.5): C(KI, kik(0.6 if b % 2 == 0 else 0.4, True), b, 1.0, 0.0)
MEL_A = [(0.5, 73, 0.5), (1.0, 76, 1.0), (2.0, 78, 1.5), (3.5, 76, 0.5), (4.5, 74, 0.5), (5.0, 71, 1.0), (6.0, 73, 0.5), (6.5, 69, 1.5)]
MEL_B = [(0.5, 73, 0.5), (1.0, 76, 0.5), (1.5, 78, 0.5), (2.0, 81, 1.5), (3.5, 78, 0.5), (4.5, 76, 0.5), (5.0, 74, 0.5), (5.5, 71, 0.5), (6.0, 73, 2.0)]
def melody(cyc0, mel, lo=-1e9, hi=1e9, vel=0.62, cel_=0.0):
    for o, m, d in mel:
        b = cyc0 + o
        if not (lo <= b < hi): continue
        C(NY, ny(m + det(b), vel, max(0.5, d * BEAT_SEC + 0.35)), b, 1.0, 0.3)
        if cel_: C(CEL, cel(m + 12, cel_, 0.9), b, 1.0, 0.35)
# ---- 0-232: the bossa, full; the lazy two-bar nylon motif
bossa(0, fb(232))
melody(0, MEL_A); melody(8, MEL_B, hi=fb(232))
# bouncier while the blobs party 119-150: shaker 16ths + bass octave hops + staccato nylon off-beats
for b in steps(fb(117), fb(151), 0.25):
    C(SHK, shk(int(b * 4) + 3, 0.35 if b % 0.5 == 0 else 0.22), b + (0.03 if b % 0.5 else 0.0), 1.0, 0.35)
    u = int(b // 2) % 4; root, voic = CH[ORDER[u]]
    if round(b % 2, 4) == 1.0: C(UB, ub(root + 12, 0.25, 0.5), b, 1.0, -0.05)
    if round(b % 1, 4) == 0.5: C(NY, ny(voic[(int(b * 2)) % 4] + 12, 0.32, 0.25), b, 1.0, -0.3)
ev(0, f"MUSIC: THE SCORE (ORIGINAL, D major, {BPM:.2f} BPM, 40 beats / loop, frame 0 = a downbeat): THE BOSSA-LOUNGE 'in-flight' score: "
      "nylon-pluck lazy two-bar motif + soft Rhodes (Dmaj9 Bm9 | Em9 A13) + brushed kit with a bossa rim-click + round upright bass")
ev(F(117), "MUSIC: the flavour club 119-150: the bossa a touch bouncier (shaker 16ths, bass octave hops, staccato nylon off-beats)")
ev(F(151), "MUSIC: 'thirty percent weaker' 151-206: THE MUFFLE: a low-pass sweep down (16 kHz -> 650 Hz) + the band slightly flat (numb)")
# ---- shot 3 232-333: still muffled + thinner: Rhodes + bass + soft brushes
bossa(fb(232), 16.0, rim_=False, kick=False)
ev(F(232), "MUSIC: shot 3 232-333: still muffled + thinner (Rhodes + bass + soft brushes)")
# ---- THE BREATH 333-376: a single held Rhodes chord (Dmaj9 6/9) until "Now"
hd_ = (F(376) - 16.0 * BEAT_SEC)
for j, m in enumerate((50, 57, 64, 66, 71, 73)):
    C(HOLD, ep(m + det(16.0), 0.42, hd_), 16.0 + 0.02 * j, 1.0, (-0.4, -0.25, -0.1, 0.1, 0.25, 0.4)[j])
ev(F(330), "MUSIC: THE BREATH 333-376: thins to a single held (muffled) Rhodes D6/9 chord + the cabin hum")
# ---- THE TURN 376: the score drops to the hum; a pulsing bass on the ring pulses 410-446
for b in steps(20.0, fb(446), 0.5): C(PULSE, ub(38, 0.3, 0.55 + 0.1 * (b % 1 == 0)), b, 1.0, 0.0)
ev(F(376), "MUSIC: 'Now' 376 THE TURN: the score drops to the engine hum (amb); a pulsing D bass on the ring pulses 412-446")
# ---- shot 4 446-511: the flavour club under the noise: a wobbly low detuned pad + soft bass pulses on the beat
wd_ = F(515 - 446) + 0.3
wp = pad([m2f(m) for m in (38, 45, 50, 57)], wd_, 0.6, rng(446), 0.25, 0.4, 650, 22.0)
wt = np.arange(wp.shape[1]) / SR; wp = wp * (0.75 + 0.25 * np.sin(TAU * 2.2 * wt))[None, :]
WOB[:, 446 * 1600:446 * 1600 + wp.shape[1]] += wp
for b in steps(fb(447), 24.75, 1.0): C(PULSE, ub(38, 0.35, 0.5), b, 1.0, 0.0)
ev(F(446), "MUSIC: shot 4 446-511: a wobbly detuned low pad (the noise) + soft bass pulses")
# ---- 511+: THE TUBA-AND-CLAPS "SAVORY" GROOVE (oompah tuba, claps on 2 + 4, Rhodes 'pah' stabs, the motif proud + brassy)
TCH = {"D": (38, (66, 69, 71, 74)), "G": (43, (66, 71, 74, 76)), "Em": (40, (67, 71, 74, 78)), "A": (45, (67, 71, 73, 76))}
def tch(b): return "D" if b < 26 else "G" if b < 28 else "Em" if b < 30 else "A"
def groove(b0, b1, lounge=False):
    for b in steps(b0, b1, 0.5):
        root, voic = TCH[tch(b)]; ub_ = round(b % 2, 4)
        tv = 0.55 if lounge else 0.75
        if ub_ == 0.0: C(TUBA, tub(root, 0.42 * BEAT_SEC, tv), b, 1.0, -0.05)
        elif ub_ == 1.5: C(TUBA, tub(root - 5, 0.3 * BEAT_SEC, tv * 0.8), b, 1.0, -0.05)
        if ub_ == 1.0:
            C(CLP, clap(int(b * 2), 0.45 if lounge else 0.7), b, 1.0, 0.15)
            for j, m in enumerate(voic): C(RH, ep(m, 0.32 if lounge else 0.4, (0.6 if lounge else 0.3) * BEAT_SEC), b + 0.01 * j, 1.0, (-0.3, -0.1, 0.1, 0.3)[j])
        if lounge and ub_ == 0.0:
            for j, m in enumerate(voic): C(RH, ep(m, 0.28, 0.9 * BEAT_SEC), b + 0.012 * j, 1.0, (-0.3, -0.1, 0.1, 0.3)[j])
        if not lounge: C(SHK, shk(int(b * 2) + 40, 0.3 if b % 1 == 0 else 0.22), b, 1.0, 0.3)
C(TUBA, tub(33, 0.3 * BEAT_SEC, 0.6), 24.5, 1.0, -0.05)                    # the pickup into the groove
groove(25.0, fb(584))
for b, m, d in ((25.0, 78, 0.5), (25.5, 81, 0.5), (26.0, 83, 1.0), (27.0, 81, 0.5), (27.5, 78, 0.5), (28.0, 79, 1.0)):
    C(NY, ny(m, 0.7, d * BEAT_SEC + 0.3), b, 1.0, 0.25)
    C(HRN, brass(m2f(m - 12), d * BEAT_SEC * 0.9, 0.55, rng(m), "horn", -20.0, 0.08), b, 1.0, 0.2)
ev(F(515), "MUSIC: after the twist 511+: THE TUBA-AND-CLAPS 'SAVORY' GROOVE (oompah tuba D | G, claps on 2 + 4, Rhodes 'pah' stabs, "
           "shaker, the nylon motif in a proud brassy variation doubled by a soft horn)")
# ---- THE MEME 584-650: the light, cheeky lounge version (tuba + clap + Rhodes); the savory dance tuba bumps; THE SILENCE BEAT 650-660
groove(fb(584), 31.55, lounge=True)
NOD = np.zeros((2, N))
place(NOD, pan(add(nrm(tub(38, 0.22, 0.6)), 0.35 * nrm(clap(77, 1.0))), 0.0), F(662), 1.0)
ev(F(584), "MUSIC: THE MEME 584-650: the savory groove as a light cheeky lounge version (tuba + clap + Rhodes Em9 | A9)")
ev(F(646), "MUSIC: THE SILENCE BEAT 650-660 (music to near-zero over 4 frames, voice untouched); the deadpan NOD 662: one soft tuba 'bmp' + clap")
# ---- 673+: the bossa returns, slightly brighter (celesta doubling the motif); FOLLOW 731 -> THE LOOP builds into frame 0's downbeat
C(UB, ub(45, 0.45, 0.6), 32.5, 1.0, -0.05)
bossa(33.0, 40.0)
melody(32, MEL_A, lo=33.0, hi=38.5, vel=0.66, cel_=0.18)
for b, m in ((38.5, 33), (39.0, 35), (39.5, 37)): C(UB, ub(m, 0.45, 0.75), b, 1.0, -0.05)            # walk-up A B C# -> D (frame 0)
for j, m in enumerate((69, 71, 73, 74, 76, 78)): C(NY, ny(m, 0.42 + 0.05 * j, 0.5), 38.5 + 0.25 * j, 1.0, -0.25 + 0.1 * j)
for b in steps(38.5, 40.0, 0.125): C(BRU, swsh(int(b * 8) + 77, 0.15 + 0.4 * (b - 38.5) / 1.5, 0.1), b, 1.0, 0.1)
ev(F(673), "MUSIC: 'your ears' 673+: the bossa returns slightly brighter (celesta doubling the nylon motif)")
ev(F(731), "MUSIC: FOLLOW 731 -> 824: the bossa builds into frame 0's downbeat (bass walk-up A B C# -> D, nylon run up, swelling brushes)")

def env_fr(pts):
    """frame-keyed gain automation over the whole loop"""
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
FR = np.arange(N) / SR * FPS
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
BOS = (to_lufs(RH, -23) + to_lufs(NY, -22) + to_lufs(UB, -22) + to_lufs(BRU, -31) + to_lufs(RIMB, -30) + to_lufs(KI, -30)
       + to_lufs(SHK, -33) + to_lufs(HOLD, -25) + to_lufs(CEL, -32))
# THE MUFFLE (numb): a low-pass sweep 151-191 down to 650 Hz, held through shot 3 + THE BREATH, open again on "Now" 376
MF = [0, 151, 191, 232, 330, 374, 377, 824]; MC = np.log([16000, 16000, 650, 800, 900, 1300, 16000, 16000])
for c in range(2):
    BOS[c] = shape(BOS[c], lambda T, Fq: 1 / (1 + (Fq[:, None] / np.exp(np.interp(T * FPS, MF, MC))[None, :]) ** 4), 2048, 256)[:N]
gSil = env_fr([(0, 1), (646, 1), (650, 0.03), (660, 0.03), (662, 1), (824, 1)])        # THE SILENCE BEAT
gWob = env_fr([(0, 0), (446, 0), (450, 1), (505, 1), (516, 0), (824, 0)])
MUS = (BOS + to_lufs(PULSE, -24) + to_lufs(WOB, -27) * gWob + to_lufs(TUBA, -21) + to_lufs(CLP, -28) + to_lufs(HRN, -27))
MUS = MUS * gSil[None, :] + to_lufs(NOD, -24)
del RH, NY, UB, BRU, RIMB, KI, SHK, PULSE, WOB, TUBA, CLP, HRN, CEL, HOLD, BOS, NOD

def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.6, 0.08, 5, 0.7)

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(824)
def drone(n, f, ch):
    t = np.arange(n) / SR; ph = phase(np.full(n, f * (1 + (0.0025 if ch else -0.0025))))
    return sum(np.sin(k * ph + 0.7 * k + ch) / k ** 1.3 for k in range(1, 6)) * (0.85 + 0.15 * np.sin(TAU * 0.13 * t + ch))
cab = np.zeros((2, nB)); eng = np.zeros((2, nB)); tray = np.zeros((2, N))
for c in range(2):
    cab[c] = (lp(colored(nB, ra, 1.2), 480, 2) * (0.85 + 0.15 * smooth_noise(nB, ra, 0.2)) + 0.12 * bp(colored(nB, ra, 0.8), 1200, 4500, 1)
              + 0.010 * drone(nB, 61.0, c))
    eng[c] = bp(colored(nB, ra, 1.0), 110, 650, 2) * (0.8 + 0.2 * smooth_noise(nB, ra, 0.5)) + 0.03 * drone(nB, 92.0, c)
    tray[c] = bp(colored(N, ra, 0.8), 500, 4000, 1) * (0.8 + 0.2 * smooth_noise(N, ra, 0.25)) + 0.35 * lp(colored(N, ra, 1.4), 220)
cab = circ(norm2(cab), XL); eng = circ(norm2(eng), XL); tray = norm2(tray)
# shot 4: the low 'wub' pulses of the rings on every beat (soft, under the sfx hits)
wubs = np.zeros((2, N))
for b in steps(fb(447), fb(584), 1.0): C(wubs, wub(64, 0.5, 1.0), b, 1.0, 0.0)
def lev(x, db): return to_lufs(x, -30 + db)
cab, eng, tray, wubs = lev(cab, 0), lev(eng, 1.0), lev(tray, -2.0), lev(wubs, -1.0)
wCab = env_fr([(0, 1), (98, 1), (106, 0), (231.99, 0), (232, 1), (445.99, 1), (446, 0), (583.99, 0), (584, 1), (824, 1)])
wTray = 1 - wCab
gEng = env_fr([(0, 0), (378, 0), (398, 1), (446, 1), (584, 1), (792, 1), (806, 0), (824, 0)])   # engineAt.hum: the swell, calm over THE LOOP
gTW = env_fr([(0, 0), (446, 0), (447, 1), (583, 1), (584, 0), (824, 0)])
AMB = (cab * np.sqrt(wCab) * (1 + 0.6 * gEng)[None, :] + eng * (gEng * np.sqrt(wCab))[None, :]
       + tray * np.sqrt(wTray) + 0.45 * eng * (gTW * 0.6)[None, :] + wubs * gTW[None, :])
AMB = AMB * (0.4 + 0.6 * gSil)[None, :]
del cab, eng, tray, wubs
ev(0, "AMB: THE CABIN (CIRCULAR 823 -> 0): a soft cabin hum (filtered pink noise + a low steady drone, gentle)")
ev(F(102), "AMB: THE FLAVOUR CLUB 102-232: a softer airy hum (as heard from inside the tray world)")
ev(F(378), "AMB: THE ENGINE SWELL 378-398: the cabin hum louder + warmer (engine band + drone), held through shot 5, calm again 792-806")
ev(F(446), "AMB: THE FLAVOUR CLUB under the noise 446-584: the airy hum + the engine glow + soft low ring 'wub' pulses on every beat")
for i in range(LAST + 1):
    a_, b_ = ns(F(HARD[i])), ns(F(HARD[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX (all synthesized) ============================
def popb(r, f0=None, g=1.0):
    """one small round POP (a rising bloop + a tiny click)"""
    f0 = f0 or float(r.uniform(350, 700))
    return add(nrm(G.bloop(f0, f0 * 2.6, 0.1, 1.0, 0.025, 0.1)), 0.2 * nrm(G.tick(r, 3500, 0.001, 1.0))) * g
def bell(f, dur=1.4, bright=1.0, r=None):
    """a soft bright synth BELL (modal: fundamental + gentle inharmonic partials, quick FM shimmer)"""
    t = tt(dur); y = modal(dur, [(f, 1.0, 0.7), (f * 2.0, 0.28 * bright, 0.3), (f * 2.76, 0.12 * bright, 0.12), (f * 4.07, 0.05 * bright, 0.05)], r)
    y += 0.25 * np.sin(phase(np.full(len(t), f)) + 1.2 * np.exp(-t / 0.05) * np.sin(phase(np.full(len(t), f * 3.0)))) * np.exp(-t / 0.25)
    return fades(y * (1 - np.exp(-t / 0.0015)), 0.0003, 0.1)
def hit0(r):
    """THE FRAME-0 SEATBELT DING: an ORIGINAL rising two-tone synth bell (D6 then A6, a fifth UP) + a soft low thump; peak < 40 ms"""
    y = np.zeros((2, ns(1.8)))
    place(y, pan(nrm(add(bell(m2f(86), 1.4, 1.0, r), 0.3 * bell(m2f(98), 0.5, 0.5, r))), -0.08), 0.0, 1.0)
    place(y, pan(nrm(bell(m2f(93), 1.3, 0.8, r)), 0.08), 0.17, 0.55)
    place(y, pan(nrm(lp(thump(r, 130, 50, 1.0, 0.3, 0.06), 600)), 0.0), 0.0, 0.7)
    return fades(y / np.abs(y).max(), 0.0002, 0.15)
def gloop(r, f0=520, f1=160, d=0.22):
    return fades(add(nrm(lp(G.bloop(f0, f1, d, 1.0, 0.07, 0.25), 2500)), 0.3 * nrm(G.bubbles_small(r, d, 30))), 0.001, 0.03)
def tblock(r, f=520, g=1.0):
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def breath_(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def poof(r): return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath_(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def twinkles(r, d=0.6, k=6, lo=88, hi=100):
    y = np.zeros(ns(d + 0.7))
    for j in range(k): G._place_mono(y, celesta(m2f(int(r.integers(lo, hi))), float(r.uniform(0.3, 0.7)), r, 0.6), float(r.uniform(0, d)))
    return y
def swipe(r, d=0.13, lo=1200, hi=5000):
    n = ns(d); z = band(n, r, lambda T: np.geomspace(lo, hi, len(T)), 0.6, 0.3)
    return fades(nrm(z) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.8, 0.003, 0.02)
def ratchet(r, d, f0, f1, rate0, rate1):
    y = np.zeros(ns(d + 0.06)); tm = 0.0
    while tm < d:
        u = tm / d; f = f0 * (f1 / f0) ** u
        c = modal(0.04, [(f, 1.0, 0.004), (f * 2.3, 0.4, 0.002)], r) + hp(r.standard_normal(ns(0.04)), 3000) * np.exp(-tt(0.04) / 0.0006) * 0.6
        G._place_mono(y, c * (0.6 + 0.4 * np.sin(np.pi * u)), tm); tm += 1 / (rate0 + (rate1 - rate0) * u)
    return fades(y, 0.0003, 0.02)
def sine_glide(f0, f1, d, vib=0.0, h2=0.15, curve=1.0, vr=6.5):
    t = tt(d); u = (t / d) ** curve; f = f0 * (f1 / f0) ** u * (1 + vib * np.sin(TAU * vr * t)); ph = phase(f)
    return fades((np.sin(ph) + h2 * np.sin(2 * ph)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.4, 0.01, 0.05)
def blip_note(f0, f1, d, g=1.0):
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 3000) * np.exp(-t / (d * 0.8)) * g, 0.003, 0.02)
def glass(r, f=2900, g=1.0, d=0.35):
    """a small bright GLASS tick (thin modal ring, inharmonic) + a tiny click"""
    y = modal(d, [(f, 1.0, 0.09), (f * 2.32, 0.5, 0.05), (f * 3.9, 0.25, 0.025), (f * 5.6, 0.1, 0.012)], r)
    y += hp(r.standard_normal(ns(d)), 4000) * np.exp(-tt(d) / 0.0007) * 0.4
    return fades(y * g, 0.0002, 0.04)
def slide(r, d=F(8), up=False):
    """THE SHADE SLIDE: a smooth soft plastic slide (a narrow friction band gliding + a faint rolling ripple)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = band(n, r, lambda T: np.interp(T, [0, d], [2400, 900] if not up else [900, 2400]), 0.45, 0.3)
    rip = 0.85 + 0.15 * np.sin(TAU * 38 * t)
    return fades(nrm(z) * rip * np.sin(np.pi * np.clip(u, 0, 1)) ** 0.7, 0.01, 0.02)
def soft_click(r, g=1.0):
    return add(nrm(tblock(r, 1500, 1.0)) * 0.6, 0.5 * nrm(G.tick(r, 4200, 0.0012, 1.0)), 0.3 * nrm(lp(thump(r, 220, 120, 1.0, 0.06, 0.012), 900))) * g
def crystal_ting(r):
    """SALTY's crystalline 'ting' + a salt-shaker-ish shimmer of tiny ticks"""
    y = np.zeros(ns(1.0)); G._place_mono(y, bell(2640, 0.9, 1.2, r), 0.0); G._place_mono(y, 0.5 * bell(3960, 0.5, 0.8, r), 0.01)
    for j in range(14): G._place_mono(y, G.tick(r, float(r.uniform(5000, 9000)), 0.0012, float(r.uniform(0.1, 0.25))), 0.02 + 0.018 * j + float(r.uniform(0, 0.01)))
    return y
def candy_blip(r):
    """SWEET's bright bubbly pitched candy blip"""
    return add(nrm(blip_note(620, 1500, 0.16)), 0.6 * at(nrm(G.bloop(700, 1800, 0.12, 1.0, 0.03, 0.1)), 0.05), 0.3 * at(nrm(G.bloop(900, 2200, 0.1, 1.0, 0.025, 0.1)), 0.1))
def stamp_thud(r):
    """the rubber-stamp THUNK: a short punchy low thump + a dull rubbery knock"""
    return add(nrm(thump(r, 170, 48, 1.0, 0.3, 0.05)), 0.55 * nrm(tblock(r, 210, 1.0)), 0.25 * nrm(lp(r.standard_normal(ns(0.05)), 2500) * np.exp(-tt(0.05) / 0.004)))
def sad_wah(r):
    """THE SAD-TROMBONE SYNTH 'WAH': two descending muted-brass synth notes, the second sagging with a wah close (quiet, comedic)"""
    y = np.zeros(ns(1.0))
    a = G.mute_tpt(m2f(62), 0.17, 0.6, r); G._place_mono(y, a, 0.0)
    b_ = G.mute_tpt(m2f(59), 0.42, 0.55, r, fall=-1.2); G._place_mono(y, b_, 0.2)
    t = np.arange(len(y)) / SR; cut = np.interp(t, [0, 0.2, 0.3, 0.55, 0.7], [2500, 900, 2600, 1200, 500])
    y = shape(y, lambda T, Fq: 1 / (1 + (Fq[:, None] / np.interp(T, t, cut)[None, :]) ** 2), 512, 128)[:len(y)]
    return fades(y, 0.002, 0.08)
def cart_rattle(r, d, out=False):
    """THE CART: a light metallic rattle + soft wheel rolls (no real recording)"""
    n = ns(d); t = np.arange(n) / SR
    env = np.interp(t, [0, 0.12, d - 0.15, d], [0, 1, 1, 0]) if not out else np.interp(t, [0, 0.1, d], [1, 0.8, 0])
    roll = lp(colored(n, r, 1.2), 300) * (0.8 + 0.2 * np.sin(TAU * 7 * t)) * 0.8
    rat = G.rattle(d, r, 22.0) * 0.35
    return fades(nrm(nrm(roll) + nrm(rat) * 0.6) * env, 0.01, 0.05)
def frost_fwump(r):
    """the NUMB PUFF: a soft frosty 'fwump' (muffled poof + a short airy pad swell)"""
    p_ = pad([m2f(m) for m in (79, 83, 86)], 0.5, 0.6, r, 0.08, 0.35, 1400, 12.0).mean(0)
    return add(nrm(lp(poof(r), 1500)), 0.35 * nrm(p_))
def engine_rise(r, d):
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = lp(colored(n, r, 1.2), 500) * u ** 1.5
    return fades(nrm(z + 0.4 * np.sin(phase(np.geomspace(55, 92, n))) * u ** 1.2 * np.std(z) * 4), 0.05, 0.3)

# 1 THE CABIN (0-102)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 SEATBELT DING under the hook: an ORIGINAL rising two-tone synth bell (D6 -> A6) + a soft low thump (also the loop landing)")
for j, fr_ in enumerate((3, 9, 14)):
    D(lp(add(nrm(G.bloop(260, 180, 0.12, 1.0, 0.04, 0.2)), 0.5 * nrm(lp(r_().standard_normal(ns(0.08)), 900) * np.exp(-tt(0.08) / 0.02))), 1200), F(fr_), 0.016, -0.1, "the chew 2-16: muffled synth squishes" if j == 0 else None)
D(add(nrm(G.clink(r_(), 3900, 0.1, 1.0)), 0.5 * nrm(tblock(r_(), 900, 1.0))), F(8), 0.05, -0.1, "the FORK CLINK 8 (a tiny bright metallic tick on a plastic box)")
D(sad_wah(r_()), F(16), 0.05, 0.0, "the SAD-TROMBONE SYNTH 'WAH' ON 16 (two descending muted-brass synth notes, quiet)")
D(popb(r_(), 480), F(25), 0.03, 0.0, "BAD pulse 25: a soft pop")
D(popb(r_(), 560), F(49), 0.035, 0.3, "'YOU' pop 49 (settled 51)")
for j, (fr_, m) in enumerate(((53, 74), (58, 79))):
    D(ny(m, 0.7, 0.5), F(fr_), 0.035, 0.3, "'who, me?' 52-60: a tiny questioning two-note pluck (up a fourth)" if j == 0 else None)
pn = ns(F(26)); pu = np.linspace(0, 1, pn)
S(fades(band(pn, r_(), lambda T: np.geomspace(300, 2600, len(T)), 0.8, 0.3) * pu ** 1.8, 0.02, 0.01), F(72), 0.04, 0, "THE PUSH 72-98: a soft rising whoosh")
sh_n = ns(F(8)); sh = band(sh_n, r_(), lambda T: np.geomspace(2000, 8000, len(T)), 0.6, 0.3) * np.linspace(0, 1, sh_n) ** 1.5
S(add(nrm(sh), 0.5 * nrm(twinkles(r_(), F(7), 6, 96, 106))[:sh_n]), F(92), 0.04, 0.0, "THE CLOUD WIPE 92-100: an airy upward shimmer ...")
S(add(nrm(lp(G.whoosh(0.5, r_(), 0.06, 200, 900, 1.0, 0.18, 0.1), 1400)), 0.6 * nrm(lp(thump(r_(), 110, 50, 1.0, 0.35, 0.09), 400))), F(99), 0.09, 0.0,
  "... into a soft cushiony 'FWOOMP' at full cover 99 (cut 102 under it)")
rv = (nrm(sh) + 0.3 * nrm(band(sh_n, r_(), lambda T: np.geomspace(1500, 5000, len(T)), 0.6, 0.3)))[::-1].copy()
S(fades(rv[:ns(F(6))], 0.004, 0.06), F(106), 0.03, 0.0, "the clouds part 106-112: a reverse airy shimmer")
# 2 THE FLAVOUR CLUB (102-232)
D(crystal_ting(r_()), F(119), 0.06, -0.3, "SALTY hop 119: a crisp crystalline 'ting' + a salt-shaker shimmer of tiny ticks")
D(popb(r_(), 520), F(121), 0.025, -0.35, "'SALTY' label pop")
D(candy_blip(r_()), F(140), 0.06, 0.3, "SWEET hop 140: a bright bubbly pitched candy blip")
D(popb(r_(), 640), F(142), 0.025, 0.35, "'SWEET' label pop")
dfl = sine_glide(720, 170, F(40), 0.02, 0.25, 0.8, 5.0)
S(add(nrm(dfl), 0.25 * nrm(breath_(r_(), F(40), 2200, 500, True, 0.1))), F(151), 0.03, 0.0, "the droop + shrink 151-191: a deflating synth slide down (+ the score muffles)")
D(ratchet(r_(), F(29), 2300, 1100, 18, 9), F(161), 0.025, -0.4, "the meter needle drop 161-190: a soft descending ratchet tick")
H(stamp_thud(r_()), F(169), 0.7, 0.05, "'thirty' 170: THE STAMP THUD on the '-30%' settle 169 (punches through the muffle)")
S(breath_(r_(), 0.95, 1800, 350, True, 0.25), F(208), 0.025, 0.0, "the sag 206-232: a small synth sigh (filtered noise exhale, no voice)")
# 3 THE CABIN (232-446)
hn = ns(F(26)); htt = np.arange(hn) / SR
S(fades(nrm(bp(colored(hn, r_(), 0.3), 3500, 10000, 2)) * np.interp(htt, [0, 0.15, htt[-1] * 0.6, htt[-1]], [0, 1, 0.8, 0]), 0.01, 0.05), F(232) + 0.005, 0.03, 0.3,
  "'dry air' 232-258: a soft DRY AIR HISS")
D(G.crackle(r_(), F(28), 26, (3500, 9000), [(0, 0.3), (0.3, 1), (1, 0)], 1.0), F(238), 0.02, 0.25, "+ tiny crackle ticks for the dry sparkles 238-266")
D(popb(r_(), 520), F(243), 0.03, 0.0, "the gauge 'DRY AIR' pop 243")
D(popb(r_(), 600), F(264), 0.03, 0.0, "the gauge 'LOW PRESSURE' pop 264")
D(ratchet(r_(), F(11), 2000, 1200, 16, 10), F(257), 0.018, 0.1, "the gauge needle drop 257-268")
D(add(nrm(lp(G.bloop(320, 120, 0.16, 1.0, 0.05, 0.15), 900)), 0.18 * at(nrm(np.sin(TAU * 1850 * tt(0.3)) * np.exp(-tt(0.3) / 0.07)), 0.03)), F(266), 0.06, -0.15,
  "THE PRESSURE POP 266: a soft round low muted plop in his ear + a tiny ring")
D(frost_fwump(r_()), F(280), 0.05, 0.0, "'numb' 278-290: a soft frosty 'fwump' as the puff lands")
for j, fr_ in enumerate((300, 301.5, 303, 304.5, 306)):
    D(celesta(m2f((93, 96, 98, 100, 103)[j]), 0.55, r_(), 0.4), F(fr_), 0.014, -0.25 + 0.12 * j, "the taste-bud sparkles 300-306: 5 tiny twinkles" if j == 0 else None)
for j, fr_ in enumerate((311, 313.5, 316, 318.5, 321)):
    D(celesta(m2f((98, 95, 93, 90, 86)[j]), 0.5 - 0.06 * j, r_(), 0.5), F(fr_), 0.016 - 0.002 * j, 0.25 - 0.12 * j, "'buds' 311-320: the sparkles DIM: a descending sad twinkle run" if j == 0 else None)
S(riser(r_(), F(9), 500, 2200), F(359), 0.018, -0.2, "the reach 360-368: a little anticipating rise")
S(slide(r_(), F(8)), F(368), 0.045, 0.3, "THE SHADE SLIDE 368-376 (a smooth soft plastic slide) ...")
H(soft_click(r_()), F(376), 0.22, 0.3, "... ending in a soft click ON 'Now' 376")
bk = lp(G.whoosh(F(18), r_(), F(8), 150, 700, 1.0, F(6), 0.05), 900); bn = len(bk); pb = np.linspace(0.4, -0.4, bn)
S(np.stack([bk * np.cos((pb + 1) * np.pi / 4), bk * np.sin((pb + 1) * np.pi / 4)]), F(376), 0.06, 0, "the bank 376-392: a gentle low whoosh tilt")
S(engine_rise(r_(), F(22)), F(377), 0.05, 0.3, "THE ENGINE SWELL 378-398: a warm low rise (+ the amb hum swells)")
for j, (fr_, big) in enumerate(((412, 0), (420, 0), (428, 1), (437, 1))):
    D(wub(78 if big else 66, 0.5 if big else 0.38, 1.0), F(fr_), 0.10 if big else 0.06, 0.35 - 0.1 * j,
      "the rings 410-446: round low sine 'WUB' pulses; 'engine' 428 + 'noise' 437 two bigger bursts" if j == 0 else None)
# 4 THE FLAVOUR CLUB under the noise (446-584)
for j, fr_ in enumerate((453, 463, 473, 482)):
    D(wub(72, 0.4, 1.0), F(fr_), 0.08, 0.3, "the ring hits 453 / 463 / 473 / 482 (wubs)" if j == 0 else None)
wn = ns(F(47)); wtt = np.arange(wn) / SR
wf = 520 * (1 + 0.25 * np.sin(TAU * 3.0 * wtt) * np.clip(wtt / 0.3, 0, 1)) * np.geomspace(1.0, 0.75, wn)
wh = (np.sin(phase(wf)) + 0.2 * np.sin(2 * phase(wf))) * np.sin(np.pi * wtt / wtt[-1]) ** 0.6
pw = 0.5 * np.sin(TAU * 1.5 * wtt)
S(fades(np.stack([wh * np.cos((pw + 1) * np.pi / 4), wh * np.sin((pw + 1) * np.pi / 4)]), 0.02, 0.05), F(453), 0.02, 0, "SWEET's DIZZY WHIRL 453-500 (a wobbly pitch-bending synth whirl, panning)")
D(sine_glide(1500, 2300, 0.11, 0.0, 0.1), F(470), 0.018, 0.3, "the tiny synth 'eep' on SWEET's shrink 470 (a sine chirp, no voice)")
for j, (fr_, m) in enumerate(((492, 62), (498, 60))):
    D(ny(m, 0.5, 0.4), F(fr_), 0.03, -0.3, "SALTY's shrug 492: a tiny two-note 'meh' pluck" if j == 0 else None)
D(add(nrm(G.bloop(170, 520, 0.26, 1.0, 0.08, 0.2)), 0.25 * nrm(G.bubbles_small(r_(), 0.25, 30))), F(512), 0.06, 0.0, "SAVORY's pop-up 511-518: a juicy round 'plop'")
pun = ns(F(24)); put_ = np.arange(pun) / SR; pf = np.geomspace(180, 1500, pun)
pw_ = sum(np.sin(k * phase(pf)) / k for k in range(1, 7)) * (put_ / put_[-1]) ** 1.5
S(fades(add(nrm(lp(pw_, 4000)), 0.4 * nrm(riser(r_(), F(24), 600, 6000))), 0.01, 0.01), F(524), 0.035, 0.0, "THE POWER-UP 524-548: a rising bright synth sweep")
stab = np.zeros(ns(0.7))
for m in (38, 50, 54, 57): G._place_mono(stab, brass(m2f(m), 0.22, 0.85, rng(m), "stab" if m > 40 else "tuba", -18.0, 0.08), 0.0)
H(add(nrm(stab), 0.45 * nrm(clap(55, 1.0))), F(548), 0.7, 0.0, "'stronger' 548: THE FLEX HIT (a brassy tuba stab + clap)")
D(popb(r_(), 600), F(549), 0.025, 0.1, "'SAVORY +' pop 549")
# 5 THE CABIN: THE MEME + FOLLOW (584-824)
S(cart_rattle(r_(), F(20)), F(584) + 0.004, 0.05, 0.55, "THE CART RATTLE 584-604 (a light metallic rattle + soft wheel rolls) ...")
D(lp(thump(r_(), 140, 70, 1.0, 0.15, 0.03), 1200), F(604), 0.04, 0.45, "... stopping with a soft bump 604")
D(glass(r_(), 2900), F(626), 0.1, 0.25, "THE GLASS CLINK ON 626 (a bright small glass tick)")
D(lp(G.bloop(480, 240, 0.16, 1.0, 0.05, 0.2), 2000), F(641), 0.03, -0.05, "THE SIP 638-648: a tiny soft synth 'gulp' bloop (no slurp, no straw)")
D(sine_glide(300, 520, 0.55, 0.008, 0.2, 0.6, 5.0), F(648), 0.035, 0.0, "the tiny synth 'AHH' ON 648 (a warm satisfied sine glide up, no voice)")
K(twinkles(r_(), 0.3, 6, 96, 108), F(647), 0.2, -0.15, "the delight sparkles 646-660 (a twinkle burst)")
for j, fr_ in enumerate((640, 645)):
    D(tub(50, 0.12, 0.6), F(fr_), 0.035, -0.3, "the savory victory dance 640-672: little tuba bumps" if j == 0 else None)
rpd = pad([m2f(m) for m in (62, 66, 69, 74)], F(14), 0.4, r_(), F(10), 0.15, 1800, 6.0)
S(rpd, F(654), 0.03, 0, "THE RAISE 652-668: a slow rising soft pad")
S(cart_rattle(r_(), F(20), out=True), F(652), 0.03, 0.75, "the cart rolls out 652-672 (the rattle fading right)")
ev(F(662), "the deadpan NOD 662: one soft tuba 'bmp' + clap (music bus, after the SILENCE BEAT)")
D(glass(r_(), 1700, 1.0, 0.2), F(676), 0.03, -0.15, "the glass set down 676 (a soft glass-on-tray tap)")
S(lp(breath_(r_(), 0.35, 300, 1200, True, 0.05), 1500), F(678), 0.03, 0.0, "the ear cup 678-686: a soft muffled 'fff' as the world muffles")
for j, fr_ in enumerate((682, 692, 702, 712)):
    D(wub(70, 0.35, 1.0), F(fr_), 0.045, 0.8 - 0.25 * j, "the rings flowing into his ears 679-712 (soft wubs panning in from the window side)" if j == 0 else None)
D(popb(r_(), 560), F(688), 0.025, 0.0, "'EARS -> FOOD' pop 688")
for j, fr_ in enumerate((690, 694, 698)):
    D(blip_note(1700 + 120 * j, 1800 + 120 * j, 0.04), F(fr_), 0.012, -0.2 + 0.2 * j, "the ear arrow 690-698: a little dotted 'pip-pip-pip'" if j == 0 else None)
K(twinkles(r_(), 0.3, 6, 96, 108), F(728), 0.25, -0.2, "'Follow' 731: the sign sparkle 728 (a bright twinkle)")
D(ny(81, 0.6, 0.4), F(744), 0.025, 0.2, "the grin + nod 736-752: a tiny pluck")
for j, (fr_, p) in enumerate(((786, -0.3), (790, 0.2), (794, -0.1))):
    D(poof(r_()), F(fr_), 0.045, p, "THE POOFS 786-796 (soft puffs: sign, glass, savory)" if j == 0 else None)
S(slide(r_(), F(12), up=True), F(793), 0.035, 0.3, "the shade rolls up 792-806 (the slide reversed) ...")
D(soft_click(r_()), F(806), 0.025, 0.3, "... + a soft click 806")
fl = sine_glide(330, 990, F(20), 0.0, 0.25, 1.4)
S(fl, F(802), 0.012, -0.15, "the fork lift 800-824: a tiny rising pluck glide into frame 0's ding (THE LOOP)")
ev(F(824) - 0.001, "THE LOOP 823 -> 0: no fade; cabin hum + music circular, the walk-up + nylon run land on frame 0's seatbelt ding + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "s": (make_ir(0.5, 47, pre=0.006, hf=0.6), 0.07),
      "d": (make_ir(0.35, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.45, 17, pre=0.01, hf=0.85), 0.04),
      "k": (make_ir(0.8, 71, pre=0.01, hf=0.8), 0.07)}
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.0035)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(HARD[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
del B
for fr_ in HARD[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (3.5 ms ramp)")
ev(F(102), "CUT 102 under THE CLOUD WIPE (covered by the 'fwoomp', no gate)")
SILG = env_fr([(0, 1), (646, 1), (650, 0.3), (660, 0.3), (662, 1), (824, 1)])
for k in ("s", "d", "k"): BUS[k] = BUS[k] * SILG[None, :]

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -24.0))
HIT_REL = float(os.environ.get("HIT_REL", 0.0)); AMB_T = float(os.environ.get("AMB_T", -32.0))
STING_REL = float(os.environ.get("STING_REL", -6.0)); CEIL = float(os.environ.get("CEIL", -2.0))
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
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-7.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-6.0 * duck) / 20), 4.0)
mk = carve(sting_ * 10 ** ((-6.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
del BUS, hit, sting_
s = s + mk   # stem_sfx = room/dry sfx + stingers
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), CEIL, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N) and mix.shape[1] == 1318400
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 72, "HOOK"), (72, 112, "PUSH+WIPE"), (112, 151, "CLUB"), (151, 232, "WEAKER"), (232, 333, "DRY+NUMB"), (333, 376, "BREATH"),
                     (376, 446, "TURN+RINGS"), (446, 511, "NOISE"), (511, 584, "SAVORY"), (584, 673, "MEME"), (673, 726, "EARS"), (726, 786, "FOLLOW"), (786, 824, "LOOP")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("DING 0", 0, 6), ("STAMP 169", 169, 175), ("CLICK 376", 376, 382), ("BURST 428", 428, 440), ("FLEX 548", 548, 554),
                     ("CLINK 626", 626, 632), ("FOLLOW 728", 728, 734)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
