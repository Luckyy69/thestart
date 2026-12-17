# Sound for "Mosquito" (MosquitoShort), Bean Stories: 28.4667 s (854 frames @ 30 fps), 48 kHz stereo, N = 1366400.
# Adapted from planefood-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy, no samples, no downloads, no voice
# cloning, no real voices, no real recordings, no human voice for any reaction: the sniffs, the claps, the "cheer" are synth tones only;
# no real song, jingle, cartoon or game-show cue; the coronation fanfare is ORIGINAL).
# Cues keyed off /home/user/lookmatch/MOSQUITO_BRIEF.md (AUDIO) + src/videos/mosquito/story.ts (CUTS 108/361/664, BEAT, swarmAt, youAt, labAt,
# choiceAt, socksAt, sleevesAt, scoreboardAt, stampAt, smellAt, cheeseAt, lanternAt, scoreAt, calendarAt, bubblesAt, crownAt, cheerAt,
# followAt, wipeAt) + ../voice/words.json.
# THE SCORE (ORIGINAL), 105.39 BPM, EXACTLY 50 beats per loop (beat b at b * 27328 samples), frame 0 = a downbeat, G major:
#   a playful summer-evening groove (PIZZICATO bass + lines, MARIMBA melody, UKULELE-LIKE PLUCK comping, soft SHAKER): G Em | C D;
#   THE HOOK MOTIF = a cheeky high FILTERED-SAW "BZZZ" (pitch-bent, panning with the orbit) on frame 0, 147, 264, 372, 664;
#   the lab: marimba comping + lead; the smell: a lazy sniffy pizz + marimba; THE BREATH 474-506: a held marimba roll; "Now" 506: the dusky
#   groove (uke + shaker); THE MEME 664-746: a MOCK-MAJESTIC FANFARE (soft synth brass + timpani, the bzzz motif on brass over tiny claps);
#   FOLLOW: the groove returns and builds (walk-up D E F# -> G) into frame 0's downbeat (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, pluck, celesta, brass, pad, sub_bass, timpani)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 854
DUR = TOTAL / FPS; N = 1366400                  # 28.4667 s
assert TOTAL * SR // FPS == N == 1366400 and abs(DUR - 854 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 50
assert N % NB == 0 and N // NB == 27328
BEAT_SAMPLES = N // NB
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261217 + 854)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections: CUTS per the brief; 361 sits under THE SMELL-PUFF WIPE, so the buses are gated only at the HARD cuts 108 / 664
CUTS = [0, 108, 361, 664, 854]
HARD = [0, 108, 664, 854]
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
def panpath(x, p):
    """mono x with a per-sample pan curve p (-1..1) -> stereo (constant power)"""
    th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (global grid, frame 0 = beat 0; beat b = sample b * 27328, NOT rounded to frames)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def steps(b0, b1, s):
    k0 = int(np.ceil(b0 / s - 1e-9)); k1 = int(np.ceil(b1 / s - 1e-9))
    return [k * s for k in range(k0, k1)]

# ============================ THE BAND (own synthesis) ============================
@lru_cache(maxsize=None)
def pz(m, vel=0.7, dur=0.45):
    """a plucky PIZZICATO string"""
    return fades(lp(pluck(m2f(m), vel, rng(int(m * 7) + 1), dur, 0.6, 0.2), 5000), 0.0005, 0.04)
@lru_cache(maxsize=None)
def pzb(m, vel=0.7, dur=0.5):
    """the PIZZICATO BASS: a round low pizz + a little sub body"""
    y = add(nrm(pluck(m2f(m), 1.0, rng(int(m * 13) + 2), dur, 0.45, 0.22)), 0.35 * nrm(sub_bass(m2f(m), dur * 0.5, 1.0, 0.08)))
    return fades(lp(y, 2600) * vel, 0.0008, 0.04)
@lru_cache(maxsize=None)
def mar(m, vel=0.7, dur=0.7):
    """a soft MARIMBA bar (tuned 1 : 3.93 : 9.2, a felt-mallet thock)"""
    f = m2f(m); t = tt(dur); k = (440 / f) ** 0.5
    y = modal(dur, [(f, 1.0, 0.28 * k), (f * 3.93, 0.22 * vel, 0.035), (f * 9.2, 0.05 * vel, 0.01)], rng(int(m)))
    y += lp(rng(int(m) + 99).standard_normal(len(t)), 1500) * np.exp(-t / 0.002) * 0.25
    y += np.sin(TAU * f * t) * np.exp(-t / 0.05) * 0.2
    return fades(y * vel, 0.0008, 0.05)
@lru_cache(maxsize=None)
def uke(m, vel=0.5, dur=0.55):
    """the UKULELE-LIKE PLUCK synth: a bright nylon-ish pluck near the bridge, short body, quick decay"""
    f = m2f(m); y = pluck(f, 1.0, rng(int(m * 17) + 5), dur, 0.8, 0.12); t = tt(dur)
    y = y * np.exp(-t / 0.22) + 0.1 * np.sin(TAU * 260 * t) * np.exp(-t / 0.02)
    return fades(lp(y, 5200) * vel, 0.0005, 0.04)
def strum(voic, vel=0.45, dur=0.4, up=False):
    y = np.zeros(ns(dur + 0.1)); vs = voic[::-1] if up else voic
    for j, m in enumerate(vs): G._place_mono(y, uke(m, vel * (1 - 0.08 * j), dur), 0.011 * j)
    return y
@lru_cache(maxsize=None)
def shk(seed=1, vel=0.5):
    """a gentle SHAKER grain burst"""
    d = 0.09; t = tt(d); x = rng(seed).standard_normal(len(t))
    y = bp(x, 4500, 13000, 2) * np.clip(t / 0.012, 0, 1) ** 1.5 * np.exp(-np.maximum(t - 0.012, 0) / 0.02)
    return fades(y * vel, 0.001, 0.01)
@lru_cache(maxsize=None)
def clap(seed=1, vel=0.6):
    """a TINY synth clap (3 quick bright noise flams + a short tail)"""
    r = rng(seed + 900); d = 0.16; t = tt(d); y = np.zeros(len(t))
    for j, dt in enumerate((0.0, 0.007, 0.013)):
        k = ns(dt); n = len(t) - k; tl = np.arange(n) / SR
        y[k:] += bp(r.standard_normal(n), 1400, 5000, 2) * np.exp(-tl / (0.003 if j < 2 else 0.03)) * (0.7 if j < 2 else 1.0)
    return fades(lp(y, 8000) * vel, 0.0003, 0.03)
@lru_cache(maxsize=None)
def tmp(m, vel=0.7, dur=1.6): return fades(lp(timpani(m2f(m), vel, rng(int(m) + 40), dur), 3000), 0.001, 0.08)
def sbr(m, dur, vel=0.6, kind="horn", seed=0):
    """soft SYNTH BRASS: additive brass, rounded off"""
    return fades(lp(brass(m2f(m), dur, vel, rng(int(m) * 31 + seed), kind, -18.0, 0.12), 3000, 2), 0.004, 0.06)

# ---- THE BZZZ: a cheeky high filtered-saw bug voice (pitch-bent, wing flutter, panning with the orbit)
def midi_curve(notes, n, glide=0.035, swoop=-5.0):
    m = np.full(n, notes[0][1] + swoop)
    for t_, mm in notes: m[max(0, ns(t_)):] = mm
    w = max(1, ns(glide))
    return ndimage.uniform_filter1d(ndimage.uniform_filter1d(m, w, mode="nearest"), w, mode="nearest")
def bz(mid, vel=1.0, seed=1, pan_rate=0.8, pan_depth=0.55, pan_ph=0.0, bright=3600, att=0.02, rel=0.08):
    """mid: per-sample MIDI pitch curve -> stereo buzzing filtered saw"""
    n = len(mid); t = np.arange(n) / SR; r = rng(seed)
    f = m2f(mid) * (1 + 0.007 * np.sin(TAU * 8.5 * t + seed) + 0.004 * smooth_noise(n, r, 4.0))
    ph = phase(f); Kh = int(max(3, min(12, 7000 / f.max())))
    y = sum(np.sin(k * ph) / k for k in range(1, Kh + 1))
    y *= 1 - 0.32 * (0.5 + 0.5 * np.sin(TAU * 41 * t + seed))   # wing flutter
    y = peq(bp(y, 550, bright, 2), 1900, 5.0, 1.3)
    env = np.clip(t / att, 0, 1) * np.clip((t[-1] - t) / rel, 0, 1)
    p = pan_depth * np.sin(TAU * pan_rate * t + pan_ph)
    return panpath(nrm(y) * env * vel, p)
MOTIF = [(0.0, 74), (0.25, 79), (0.5, 83), (0.75, 81), (1.0, 79), (1.25, 83), (1.5, 86), (1.75, 83)]   # ORIGINAL (beats, MIDI)
def motif_bz(vel=1.0, seed=1, transpose=0, beats=2.1, pan_ph=0.0):
    n = ns(beats * BEAT_SEC); notes = [(b * BEAT_SEC, m + transpose) for b, m in MOTIF]
    return bz(midi_curve(notes, n, 0.03), vel, seed, 0.9, 0.6, pan_ph)
def swirl(dur, seed=1, base=82, bugs=3, depth=0.7, rate=0.85):
    """ambient BUZZ SWIRL of a few bugs orbiting (wandering pitch, orbit pan)"""
    n = ns(dur); r = rng(seed); y = np.zeros((2, n)); t = np.arange(n) / SR
    for j in range(bugs):
        mid = base + j * 2.2 + 1.6 * smooth_noise(n, r, 1.3)
        e = 0.55 + 0.45 * smooth_noise(n, r, 0.8)
        y += bz(mid, 1.0, seed * 10 + j, rate * (1 + 0.15 * j), depth, TAU * j / bugs, 3000) * e[None, :]
    return fades(y * np.clip(t / 0.25, 0, 1)[None, :] * np.clip((t[-1] - t) / 0.3, 0, 1)[None, :], 0.01, 0.02)

# ============================ THE SCORE ============================
CH = {"G": (43, (62, 67, 71)), "Em": (40, (64, 67, 71)), "C": (36, (64, 67, 72)), "D": (38, (62, 66, 69))}
ORDER = ("G", "Em", "C", "D")                    # per 2-beat unit: G Em | C D
def chord(b): return "D" if 48 <= b % NB < 50 else ORDER[int(b // 2) % 4]
PZ, MAR, UKE, SHK, BZ, BRS, TMP, CLP, HOLD = (np.zeros((2, N)) for _ in range(9))
def groove(b0, b1, comp="uke", bass=True, shaker=0.32, lazy=False, cv=1.0, bv=1.0, sniffy=False):
    for b in steps(b0, b1, 0.25):
        root, voic = CH[chord(b)]; u2 = round(b % 2, 4); u1 = round(b % 1, 4)
        if bass:
            if u2 == 0.0: C(PZ, pzb(root, 0.8 * bv, 0.55), b, 1.0, -0.05)
            elif u2 == 1.0 and not lazy: C(PZ, pzb(root + 7, 0.6 * bv, 0.4), b, 1.0, -0.05)
            elif u2 == 1.5 and not lazy: C(PZ, pzb(root + 12, 0.38 * bv, 0.25), b, 1.0, -0.05)
            elif u2 == 1.0 and lazy: C(PZ, pzb(root + 7, 0.45 * bv, 0.5), b, 1.0, -0.05)
        if u1 == 0.5:
            if comp == "uke": C(UKE, strum(voic, 0.42 * cv, 0.35, up=(u2 == 1.5)), b, 1.0, 0.25)
            elif comp == "mar":
                for j, m in enumerate(voic[1:]): C(MAR, mar(m, 0.32 * cv, 0.5), b + 0.01 * j, 1.0, (-0.25, 0.25)[j])
        if shaker and (u1 in (0.25, 0.5, 0.75) or not lazy):
            C(SHK, shk(int(b * 4) + 3, shaker * (1.0 if u1 == 0.5 else 0.6)), b, 1.0, 0.35)
        if sniffy and u2 == 1.5:
            C(PZ, pz(voic[2] + 11, 0.28, 0.15), b - 0.09, 1.0, 0.35); C(PZ, pz(voic[2] + 12, 0.4, 0.2), b, 1.0, 0.35)
MEL_A = [(0, 74, .5), (0.5, 71, .5), (1, 74, .5), (1.5, 76, .5), (2, 79, 1), (3, 76, .5), (3.5, 74, .5), (4, 72, .5), (4.5, 76, .5),
         (5, 79, .5), (5.5, 81, .5), (6, 78, 1), (7, 74, .5), (7.5, 69, .5)]
MEL_B = [(0, 71, .5), (0.5, 74, .5), (1, 79, 1), (2, 79, .5), (2.5, 76, .5), (3, 71, 1), (4, 72, .5), (4.5, 76, .5), (5, 79, .5),
         (5.5, 84, .5), (6, 81, .5), (6.5, 78, .5), (7, 74, 1)]
MEL_C = [(0, 71, 1.5), (1.5, 69, .5), (2, 67, 2), (4, 72, 1), (5, 76, 1), (6, 74, 2)]           # the lazy smell line
def melody(cyc0, mel, lo=-1e9, hi=1e9, vel=0.55, inst="mar"):
    for o, m, d in mel:
        b = cyc0 + o
        if not (lo <= b < hi): continue
        if inst == "mar": C(MAR, mar(m, vel, 0.6 + 0.25 * d), b, 1.0, 0.15)
        else: C(PZ, pz(m, vel, 0.35), b, 1.0, 0.2)
def motif_at(frame, vel=1.0, seed=1, transpose=0):
    C(BZ, motif_bz(vel, seed, transpose, pan_ph=seed), fb(frame), 1.0)

# ---- shot 1 (0-108): the summer groove: pizz bass + uke + shaker + the marimba tune
groove(0, fb(108))
melody(0, MEL_A, lo=0.5, vel=0.55)     # beat 0 is THE FRAME-0 HIT (stem_hit)
ev(0, f"MUSIC: THE SCORE (ORIGINAL, G major, {BPM:.2f} BPM, 50 beats / loop, frame 0 = a downbeat): the summer-evening groove: "
      "pizz bass + uke-like pluck comping + soft shaker + the marimba tune (G Em | C D)")
# ---- shot 2 (108-361): the lab: marimba comping + marimba lead
groove(fb(108), fb(361), comp="mar", shaker=0.22)
melody(8, MEL_B, lo=fb(108), hi=16.0, vel=0.5)
motif_at(147, 0.8, 2)
motif_at(264, 0.7, 3); motif_at(270, 0.45, 4, 5)   # the mountain: stacked bzzz
for j, fr_ in enumerate(np.linspace(190, 200, 8)): C(PZ, pz((79, 76, 74, 71, 67, 64, 62, 59)[j], 0.5 - 0.03 * j, 0.25), fb(fr_), 1.0, 0.3 - 0.08 * j)
for j, fr_ in enumerate((220, 222, 224, 226)): C(MAR, mar((67, 71, 74, 79)[j], 0.5, 0.4), fb(fr_), 1.0, -0.2 + 0.13 * j)
for j, fr_ in enumerate(np.linspace(265, 286, 11)): C(PZ, pz((55, 57, 59, 60, 62, 64, 66, 67, 69, 71, 74)[j], 0.35 + 0.03 * j, 0.25), fb(fr_), 1.0, -0.3 + 0.06 * j)
for m in (43, 55, 62, 67, 71): C(PZ, pz(m, 0.6, 0.6), fb(289), 1.0, 0.0)
ev(F(108), "MUSIC: the lab 108-361: the same groove in lab colour (marimba comping + marimba lead), the bzzz motif on the release 147")
ev(F(190), "MUSIC: the socks gag 190-200: a comic pizz slide-down; 'sorry, sleeves' 220-226: a quick marimba reset flourish")
ev(F(264), "MUSIC: the mountain 264-289: stacked bzzz + a rising pizz run into the X100 stamp 289 (a pizz G chord)")
# ---- shot 3 (361-474): the smell: lazy, sniffy pizz + marimba
groove(fb(361), fb(474), comp="mar", shaker=0.16, lazy=True, cv=0.8, sniffy=True)
melody(16, MEL_C, lo=fb(366), hi=fb(474), vel=0.45); melody(24, MEL_C, hi=fb(474), vel=0.45)
motif_at(372, 0.6, 5, -2)
ev(F(361), "MUSIC: the smell 361-474: a lazy sniffy pizz (grace-note pairs) + a slow marimba line; the bzzz motif on the sniff 372")
# ---- THE BREATH 474-506: a held marimba roll (G6/9) + a gentle descending pad (the sun dips)
for b in steps(fb(474), fb(507), 1 / 12):
    u = (b - fb(474)) / (fb(507) - fb(474)); g_ = np.sin(np.pi * min(1, u * 1.6)) ** 0.5 * (1 - 0.6 * u)
    for j, m in enumerate((55, 62, 67, 71, 76)):
        if int(b * 12 + j) % 2 == 0: C(HOLD, mar(m, 0.25 * g_ * float(R.uniform(0.8, 1.1)), 0.35), b + 0.01 * j, 1.0, (-0.4, -0.2, 0, 0.2, 0.4)[j])
dp = pad([m2f(m) for m in (55, 62, 71)], F(30), 0.5, r_(), F(10), 0.4, 900, 8.0)
dn = dp.shape[1]; dt_ = np.arange(dn) / SR
dp = np.stack([shape(dp[c], lambda T, Fq: 1 / (1 + (Fq[:, None] / np.interp(T, [0, dt_[-1]], [2200, 500])[None, :]) ** 3), 1024, 256)[:dn] for c in range(2)])
C(HOLD, dp, fb(476), 0.8)
ev(F(474), "MUSIC: THE BREATH 474-506: thins to a held marimba roll (G6/9) + a gentle darkening pad as the sun dips")
# ---- "Now" 506 -> 664: the groove resumes softer + dusky (uke pluck + shaker), deadpan two-note pizz on the score card
C(PZ, pzb(38, 0.6, 0.4), 29.5, 1.0, -0.05)
groove(30.0, fb(664), comp="uke", shaker=0.25, cv=0.8, bv=0.85)
melody(32, MEL_A, lo=32.0, hi=fb(660), vel=0.36)
C(PZ, pz(62, 0.6, 0.3), fb(549), 1.0, 0.25); C(PZ, pz(55, 0.6, 0.4), fb(554), 1.0, 0.25)
ev(F(506), "MUSIC: 'Now' 506: the groove resumes softer + dusky (uke-like pluck + shaker + pizz); 'score' 549: a deadpan two-note pizz")
# ---- THE MEME 664-746: THE MOCK-MAJESTIC FANFARE (soft synth brass + timpani, ORIGINAL)
motif_at(664, 0.75, 6)
sw = np.zeros(ns(F(24) + 0.2))
for m in (43, 55, 59, 62, 67):
    y = brass(m2f(m), F(22), 0.55, rng(m), "soft" if m < 50 else "horn", -10.0, 0.15)
    G._place_mono(sw, lp(y, 2500) * np.clip(np.arange(len(y)) / ns(F(20)), 0, 1) ** 1.6, 0.0)
C(BRS, pan(fades(sw, 0.05, 0.08), 0.0), fb(664), 1.0)
for j, fr_ in enumerate(np.arange(674, 685.5, 1.0)): C(TMP, tmp(43, 0.25 + 0.5 * j / 11, 0.4), fb(fr_), 1.0, -0.1)
C(TMP, tmp(43, 0.9, 2.0), fb(696), 1.0, 0.0)                      # the nod: one timpani "bom"
for b in (41.0, 42.0, 43.0): C(CLP, clap(int(b * 4), 0.6), b, 1.0, 0.3)
for b in (41.5, 42.5, 43.5): C(CLP, clap(int(b * 4) + 1, 0.35), b, 1.0, 0.3)
for b, m in MOTIF:
    C(BRS, sbr(m - 12, 0.24 * BEAT_SEC if b < 1.75 else 0.6 * BEAT_SEC, 0.7, "horn"), 41.0 + b, 1.0, 0.15)
for m in (43, 50, 55): C(BRS, sbr(m, 1.9 * BEAT_SEC, 0.45, "soft"), 41.0, 1.0, -0.15)
for m in (36, 48, 55, 64): C(BRS, sbr(m, 1.4 * BEAT_SEC, 0.45, "soft"), 43.0, 1.0, -0.1)
C(TMP, tmp(43, 0.55, 1.2), 41.0, 1.0, 0.0); C(TMP, tmp(36, 0.5, 1.2), 43.0, 1.0, 0.0)
ev(F(664), "MUSIC: THE MEME 664-746: THE MOCK-MAJESTIC FANFARE (ORIGINAL): brass swell under the carry 664-676, timpani roll 674-686, "
           "the nod 696 one timpani 'bom', the bzzz motif proudly on soft synth brass 700-735 over tiny synth claps (one per beat)")
# ---- FOLLOW 763 -> 854: the summer groove returns; THE LOOP builds into frame 0's downbeat + bzzz
C(PZ, pzb(43, 0.55, 0.3), 44.5, 1.0, -0.05)
groove(45.0, 48.0, comp="uke", shaker=0.3)
melody(40, MEL_B, lo=45.0, hi=48.0, vel=0.5)
groove(48.0, 50.0, comp="uke", bass=False, shaker=0.0)
for b, m in ((48.0, 38), (48.5, 40), (49.0, 42), (49.5, 45)): C(PZ, pzb(m, 0.7, 0.45), b, 1.0, -0.05)   # walk-up D E F# A -> G (frame 0)
for j, m in enumerate((62, 64, 66, 67, 69, 71)): C(MAR, mar(m, 0.35 + 0.05 * j, 0.4), 48.5 + 0.25 * j, 1.0, -0.25 + 0.1 * j)
for b in steps(48.0, 50.0, 0.125): C(SHK, shk(int(b * 8) + 77, 0.12 + 0.3 * (b - 48.0) / 2.0), b, 1.0, 0.3)
ev(F(746), "MUSIC: FOLLOW 763: the summer groove returns (pizz pickup 760); THE LOOP 820-854 builds (walk-up D E F# A, marimba run, "
           "shaker swell) into frame 0's downbeat + bzzz")

def env_fr(pts):
    """frame-keyed gain automation over the whole loop"""
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
MUS = (to_lufs(PZ, -22) + to_lufs(MAR, -23) + to_lufs(UKE, -25) + to_lufs(SHK, -33) + to_lufs(BZ, -27) + to_lufs(BRS, -22)
       + to_lufs(TMP, -25) + to_lufs(CLP, -30) + to_lufs(HOLD, -25))
gSec = env_fr([(0, 1), (107.9, 1), (108, 0.85), (360, 0.85), (362, 0.8), (473, 0.8), (474, 1), (506, 1), (510, 0.82), (663.9, 0.82),
               (664, 1), (746, 1), (812, 1), (824, 0.62), (854, 1)])
MUS = MUS * gSec[None, :]
del PZ, MAR, UKE, SHK, BZ, BRS, TMP, CLP, HOLD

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
ra = rng(854)
air = np.zeros((2, nB)); lab = np.zeros((2, nB)); birds = np.zeros((2, nB)); crk = np.zeros((2, nB)); hum = np.zeros((2, nB))
bz_ = G.breeze(F(TOTAL) + 1.0, ra, 1.0, 0.15, 700)[:, :nB]
tn = np.arange(nB) / SR
for c in range(2):
    air[c] = lp(colored(nB, ra, 1.3), 650, 2) * (0.8 + 0.2 * smooth_noise(nB, ra, 0.2)) + 0.08 * bp(colored(nB, ra, 0.7), 1500, 5000, 1)
    lab[c] = lp(colored(nB, ra, 1.4), 500, 2) * 0.8 + 0.05 * bp(colored(nB, ra, 0.6), 1500, 5000, 1) \
        + 0.04 * sum(np.sin(TAU * k * 120 * (1 + 0.001 * c) * tn + k) / k ** 1.5 for k in range(1, 6))
    birds[c] = G.bird_chirps(F(TOTAL) + 1.0, ra, 0.45, "sparrow" if c == 0 else "blackbird")[:nB]
    crk[c] = G.crickets(F(TOTAL) + 1.0, ra, 3)[:nB]
    hum[c] = sum(np.sin(TAU * f * (1 + 0.002 * c) * tn + c) * a for f, a in ((98.0, 1.0), (196.0, 0.5), (294.0, 0.25), (392.0, 0.12))) \
        * (0.9 + 0.1 * np.sin(TAU * 0.2 * tn + c))
air = circ(norm2(air + 0.5 * norm2(bz_)), XL); lab = circ(norm2(lab), XL); birds = circ(norm2(birds), XL)
crk = circ(norm2(crk), XL); hum = circ(norm2(hum), XL)
def lev(x, db): return to_lufs(x, -30 + db)
air, lab, birds, crk, hum = lev(air, 0), lev(lab, -1.0), lev(birds, -4.0), lev(crk, -5.0), lev(hum, -6.0)
wYard = env_fr([(0, 1), (107.99, 1), (108, 0), (352, 0), (370, 1), (854, 1)])
wLab = 1 - wYard
gBird = env_fr([(0, 1), (474, 1), (506, 0.15), (818, 0.15), (850, 1), (854, 1)])
gCrk = env_fr([(0, 0), (474, 0), (506, 1), (818, 1), (848, 0), (854, 0)])
gHum = env_fr([(0, 0), (506, 0), (512, 1), (818, 1), (848, 0), (854, 0)])
AMB = (air * np.sqrt(wYard)[None, :] + lab * np.sqrt(wLab)[None, :] + birds * (gBird * wYard)[None, :] + crk * gCrk[None, :]
       + hum * gHum[None, :])
del air, lab, birds, crk, hum, bz_
ev(0, "AMB: THE YARD (CIRCULAR 853 -> 0): soft summer-evening air (filtered noise + a faint breeze) + a few SYNTH bird chirps")
ev(F(108), "AMB: THE LAB 108-361: a quiet room tone + a tiny equipment hum (crossfades back to the yard under THE WIPE 352-370)")
ev(F(474), "AMB: THE BREATH 474-506: the birds fade, SYNTH CRICKETS fade in; 'Now' 506 the warm lantern hum; all fade 818-848 (854 == 0)")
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
    t = tt(dur); y = modal(dur, [(f, 1.0, 0.7), (f * 2.0, 0.28 * bright, 0.3), (f * 2.76, 0.12 * bright, 0.12), (f * 4.07, 0.05 * bright, 0.05)], r)
    y += 0.25 * np.sin(phase(np.full(len(t), f)) + 1.2 * np.exp(-t / 0.05) * np.sin(phase(np.full(len(t), f * 3.0)))) * np.exp(-t / 0.25)
    return fades(y * (1 - np.exp(-t / 0.0015)), 0.0003, 0.1)
def tblock(r, f=520, g=1.0):
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def breath_(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def poof(r, small=False):
    y = add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath_(r, 0.3, 800, 3000, True, 0.01)))
    return fades(lp(y, 2500 if small else 4000), 0.002, 0.08)
def puff_soft(r, d=0.35, f=700):
    """a soft round cushiony PUFF (low airy noise bloom + a faint round sine)"""
    n = ns(d); t = np.arange(n) / SR
    z = lp(colored(n, r, 1.0), f * 2, 2) * np.clip(t / 0.03, 0, 1) * np.exp(-t / (d * 0.35))
    s = np.sin(phase(np.geomspace(f * 0.5, f * 0.35, n))) * np.exp(-t / 0.06) * 0.4
    return fades(nrm(z) + s, 0.003, 0.05)
def twinkles(r, d=0.6, k=6, lo=88, hi=100):
    y = np.zeros(ns(d + 0.7))
    for j in range(k): G._place_mono(y, celesta(m2f(int(r.integers(lo, hi))), float(r.uniform(0.3, 0.7)), r, 0.6), float(r.uniform(0, d)))
    return y
def heart_tw(r, notes=(91, 95, 98), gap=0.05):
    y = np.zeros(ns(0.6 + gap * len(notes)))
    for j, m in enumerate(notes): G._place_mono(y, celesta(m2f(m), 0.6, r, 0.6), gap * j)
    return y
def sine_glide(f0, f1, d, vib=0.0, h2=0.15, curve=1.0, vr=6.5):
    t = tt(d); u = (t / d) ** curve; f = f0 * (f1 / f0) ** u * (1 + vib * np.sin(TAU * vr * t)); ph = phase(f)
    return fades((np.sin(ph) + h2 * np.sin(2 * ph)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.4, 0.01, 0.05)
def blip_note(f0, f1, d, g=1.0):
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 3000) * np.exp(-t / (d * 0.8)) * g, 0.003, 0.02)
def pip(r, f=1900):
    """a tiny soft 'pip' landing"""
    return add(nrm(blip_note(f, f * 1.25, 0.05)), 0.15 * nrm(G.tick(r, 4000, 0.001, 1.0)))
def soft_click(r, g=1.0):
    return add(nrm(tblock(r, 1500, 1.0)) * 0.6, 0.5 * nrm(G.tick(r, 4200, 0.0012, 1.0)), 0.3 * nrm(lp(thump(r, 220, 120, 1.0, 0.06, 0.012), 900))) * g
def boop(r, f=660):
    """THE LAB BOOP: a round synth bleep + a soft button click"""
    t = tt(0.22); y = (np.sin(TAU * f * t) + 0.25 * np.sin(TAU * 2 * f * t)) * np.clip(t / 0.006, 0, 1) * np.exp(-t / 0.09)
    return add(nrm(y), 0.4 * nrm(soft_click(r)))
def cork(r):
    """a cork-ish synth lid POP (a hollow glide-down pop + a click + a tiny air puff)"""
    d = 0.3; n = ns(d); t = np.arange(n) / SR
    y = np.sin(phase(np.geomspace(1100, 380, n))) * np.exp(-t / 0.035) * (1 - np.exp(-t / 0.0006))
    y += hp(r.standard_normal(n), 2500) * np.exp(-t / 0.0008) * 0.6 + 0.3 * lp(r.standard_normal(n), 2000) * np.exp(-t / 0.03)
    return fades(y, 0.0002, 0.04)
def stamp_thud(r):
    """the rubber-stamp THUNK: a short punchy low thump + a dull rubbery knock"""
    return add(nrm(thump(r, 170, 48, 1.0, 0.3, 0.05)), 0.55 * nrm(tblock(r, 210, 1.0)), 0.25 * nrm(lp(r.standard_normal(ns(0.05)), 2500) * np.exp(-tt(0.05) / 0.004)))
def fwip(r, d=0.22):
    """THE STINK FWIP: a wobbly filtered 'fwip' (band noise with a wobbling centre + a bent sine)"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(700, 2600, len(T)) * (1 + 0.3 * np.sin(TAU * 13 * T)), 0.45, 0.3)
    s = np.sin(phase(np.geomspace(300, 900, n) * (1 + 0.12 * np.sin(TAU * 13 * t)))) * 0.5
    return fades((nrm(z) + s) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.7, 0.004, 0.03)
def sleeve_swish(r, d=F(9)):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [900, 3500]), 0.7, 0.4) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.8
    return fades(nrm(z), 0.005, 0.02)
def sniff_pip(r):
    """a tiny synth 'snf' pip (two high blips + a breath of hiss, no voice)"""
    y = add(nrm(blip_note(2100, 2600, 0.035)), 0.8 * at(nrm(blip_note(2300, 2900, 0.04)), 0.045))
    return add(y, 0.25 * nrm(fades(hp(r.standard_normal(ns(0.08)), 4000) * np.sin(np.pi * np.linspace(0, 1, ns(0.08))), 0.002, 0.01)))
def ding_dull(r, f=880):
    return fades(lp(bell(f, 0.5, 0.3, r), 2200) * np.exp(-tt(0.5) / 0.12), 0.0005, 0.05)
def clunk(r):
    return add(nrm(lp(thump(r, 160, 70, 1.0, 0.2, 0.04), 1500)), 0.6 * nrm(tblock(r, 380, 1.0)), 0.45 * nrm(ding_dull(r, 740)))
def slosh(r, d=0.55):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, 0.08, d], [400, 1400, 600]), 0.9, 0.8) * np.clip(t / 0.02, 0, 1) * np.exp(-t / 0.18)
    return fades(add(nrm(z), 0.4 * nrm(G.bubbles(d, r, 40, 300, 1500, (0.008, 0.03), np.exp(-t / 0.2)))), 0.002, 0.05)
def fwup(r):
    return add(nrm(fades(band(ns(0.09), r, lambda T: np.geomspace(1200, 4200, len(T)), 0.5, 0.3) * np.sin(np.pi * np.linspace(0, 1, ns(0.09))), 0.003, 0.01)),
               0.4 * at(nrm(G.bloop(500, 900, 0.06, 1.0, 0.02, 0.1)), 0.06))
def hit0(r):
    """THE FRAME-0 HIT: a bright marimba + pizz G downbeat chord + a soft low thump + the bzzz motif's first swoop; peak < 40 ms"""
    y = np.zeros((2, ns(1.6)))
    for j, m in enumerate((55, 62, 67, 71, 79)): place(y, pan(mar(m, 0.8, 1.2), (-0.3, -0.15, 0, 0.15, 0.3)[j]), 0.004 * j, 0.5)
    for m in (43, 55): place(y, pan(pz(m, 0.9, 0.8), 0.0), 0.0, 0.6)
    place(y, pan(nrm(lp(thump(r, 120, 48, 1.0, 0.3, 0.06), 500)), 0.0), 0.0, 0.8)
    n = ns(0.62); sw_ = bz(midi_curve([(0.0, 74), (0.25 * BEAT_SEC, 79), (0.5 * BEAT_SEC, 83)], n, 0.03), 1.0, 7, 0.9, 0.6, 0.0)
    place(y, sw_ * np.clip(np.linspace(1, 0, n) * 3, 0, 1)[None, :], 0.0, 0.32)
    return fades(y / np.abs(y).max(), 0.0002, 0.15)

# 1 THE YARD (0-108)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: marimba + pizz G downbeat chord + soft low thump + the bzzz motif's first swoop (also the loop landing)")
C_SW = swirl(F(62), 11, 82, 3, 0.75, 0.85)
S(C_SW, F(2), 0.022, 0, "BUZZ SWIRLS 2-64 round BEAN (soft filtered-saw bzzz, 3 bugs panning with the orbit, quiet under the voice)")
D(popb(r_(), 520), F(23), 0.03, 0.0, "FAVORITE pulse 23: a soft pop")
K(heart_tw(r_()), F(25), 0.12, 0.2, "the heart twinkle 25")
for j, fr_ in enumerate((28, 33)): D(pip(r_(), (1800, 2100)[j]), F(fr_), 0.022, (0.35, 0.45)[j], "two bugs land + hug 28-36: tiny soft 'pip' landings" if j == 0 else None)
D(popb(r_(), 580), F(77), 0.032, 0.0, "'YOU' pop 77")
for j, (fr_, m) in enumerate(((84, 67), (89, 72))): D(uke(m, 0.7, 0.5), F(fr_), 0.035, 0.3, "'who, me?' 84-92: a questioning two-note pluck (up a fourth)" if j == 0 else None)
# 2 THE LAB (108-361)
D(boop(r_(), 660), F(146), 0.045, -0.3, "THE LAB BOOP ON 146: a round synth bleep + soft click")
D(cork(r_()), F(148), 0.06, 0.0, "the jar lid pop 148: a cork-ish synth pop")
S(swirl(F(55), 21, 84, 4, 0.8, 1.1), F(148), 0.022, 0, "the bzzz swirl as the bugs fly out 148-203 (+ the motif on the music bus)")
D(G.boing(r_(), 260, 0.6), F(172), 0.04, 0.0, "THE SOCK BOING 172-178 (a springy boing as the socks pop on)")
D(fwip(r_()), F(180), 0.04, 0.15, "THE STINK FWIP 180-186 (a wobbly filtered fwip for the squiggles)")
K(twinkles(r_(), 0.9, 7, 90, 101), F(183), 0.1, 0.1, "the bugs swoon 183-214: a little heart twinkle run")
for j, (fr_, m) in enumerate(((200, 71), (204, 67), (208, 64))): D(pz(m, 0.6, 0.3), F(fr_), 0.025, -0.35, "DOC sheepish 200-208: a tiny descending pluck" if j == 0 else None)
D(boop(r_(), 740), F(219), 0.04, -0.3, "the second boop 219")
D(poof(r_(), True), F(219), 0.035, 0.0, "the socks POOF 219-223")
S(sleeve_swish(r_()), F(219), 0.04, 0.2, "THE SLEEVE SWISH 219-228 (a fabric-like filtered-noise swish) ...")
D(tblock(r_(), 1300, 1.0), F(228), 0.03, 0.2, "... ending in a soft peg click 228")
S(swirl(F(30), 31, 85, 4, 0.5, 1.4), F(264), 0.02, -0.2, "the mountain 264-292: stacked bzzz + happy pips")
for j, fr_ in enumerate((266, 272, 279, 284)): D(pip(r_(), 2000 + 150 * j), F(fr_), 0.015, -0.3, None)
for j, fr_ in enumerate(np.linspace(268, 296, 10)):
    D(G.tick(r_(), 2200 * 1.06 ** j, 0.003, 1.0), F(fr_), 0.012 + 0.002 * j, 0.35, "the tally lamps 268-296: 10 rising soft ticks" if j == 0 else None)
H(stamp_thud(r_()), F(288), 0.75, 0.0, "'hundred' 289: THE X100 STAMP THUD (a short punchy rubber-stamp thunk on the settle 288)")
D(puff_soft(r_(), 0.4, 600), F(289), 0.02, 0.0, "+ the stamp dust 289")
D(G.boing(r_(), 520, 0.35), F(291), 0.018, -0.3, "DOC's goggles bounce 291: a tiny boing")
# THE SMELL-PUFF WIPE 352-371 (cut 361 under it)
for j, fr_ in enumerate((350, 353, 356)): S(puff_soft(r_(), 0.45, 500 + 80 * j), F(fr_), 0.035 + 0.01 * j, (-0.4, 0.4, 0.0)[j], "THE SMELL-PUFF WIPE 350-371: soft billowing puffs ..." if j == 0 else None)
S(add(nrm(lp(G.whoosh(0.5, r_(), 0.06, 200, 900, 1.0, 0.18, 0.1), 1400)), 0.6 * nrm(lp(thump(r_(), 110, 50, 1.0, 0.35, 0.09), 400))), F(358), 0.085, 0.0,
  "... into a cushiony 'FWOOMP' at full cover 358-361 (cut 361 under it)")
# 3 THE YARD: the smell (361-474)
for j, fr_ in enumerate((367, 392, 405)): S(puff_soft(r_(), 0.3, 800), F(fr_), 0.02, (0.2, -0.2, 0.3)[j], "SNIFF PUFFS: soft round puffs as the smell rises 367-405" if j == 0 else None)
for j, fr_ in enumerate((375, 384, 420, 455)): D(sniff_pip(r_()), F(fr_), 0.02, (0.4, -0.3, 0.35, -0.35)[j], "the bugs' sniffs ON 375 / 384 / 420 / 455 (tiny synth 'snf' pips, no voice)" if j == 0 else None)
for j, fr_ in enumerate((433, 438, 443)): S(puff_soft(r_(), 0.45, 600), F(fr_), 0.03, (-0.3, 0.3, 0.0)[j], "bigger puffs 433-445" if j == 0 else None)
for j, fr_ in enumerate((440, 443, 446)): D(popb(r_(), 600 + 90 * j), F(fr_), 0.022, (-0.3, 0.0, 0.3)[j], "the cheese wedges pop 440-446 (three small pops)" if j == 0 else None)
D(popb(r_(), 520), F(449), 0.032, 0.0, "'CHEESY ACID' pop 449")
# THE BREATH 474-506
S(sine_glide(1100, 520, F(28), 0.004, 0.1, 0.8, 4.0), F(478), 0.008, -0.3, "THE BREATH 474-506: the sun dip (a gentle descending soft glide) + the held marimba roll + crickets fade in")
# THE TURN 506
H(add(nrm(G.switch_click(r_())), 0.3 * nrm(lp(thump(r_(), 200, 110, 1.0, 0.06, 0.012), 900))), F(506), 0.2, 0.2, "'Now' 506: THE LANTERN CLICK")
for j, fr_ in enumerate(np.linspace(507, 516, 9)): D(soft_click(r_()), F(fr_), 0.012, -0.6 + 0.15 * j, "the bulbs ticking on 507-516 (9 soft clicks, panning along the festoon)" if j == 0 else None)
hs = pad([m2f(m) for m in (55, 62, 67)], 0.9, 0.5, r_(), 0.4, 0.5, 700, 5.0)
S(hs, F(506), 0.03, 0, "+ a WARM HUM swell 506-540 (then the lantern hum in the amb)")
K(heart_tw(r_(), (86, 91, 95, 98), 0.07), F(512), 0.12, 0.0, "both look up 512: a small wonder chime")
D(tblock(r_(), 700, 1.0), F(544), 0.025, -0.2, "the melon set down 544 (a soft tap)")
D(popb(r_(), 560), F(548), 0.03, 0.2, "the score card pop 548")
S(G.whirr(F(10), r_(), 260, 520), F(555), 0.02, 0.2, "the roll 555-565 = a STUCK SLOT-MACHINE whirr ...")
H(clunk(r_()), F(565), 0.3, 0.2, "... that CLUNKS back with a dull 'ding' ON 565")
D(popb(r_(), 500), F(584), 0.03, 0.25, "the calendar pop 584")
for j, fr_ in enumerate(np.linspace(590, 614, 12)): D(G.page(r_(), 1.0), F(fr_), 0.018, 0.25 + float(R.uniform(-0.2, 0.3)), "CALENDAR FLAPS 590-614 (12 quick paper-like synth flaps)" if j == 0 else None)
D(popb(r_(), 600), F(599), 0.032, 0.0, "'YEARS' pop 599")
D(ding_dull(r_(), 880), F(604), 0.02, 0.2, "the stuck tick 604 (a tiny dull 'ding')")
for j, fr_ in enumerate((614, 617, 620, 623)): D(pz((43, 47, 43, 47)[j], 0.6, 0.2), F(fr_), 0.022, -0.6 + 0.08 * j, "the helper waddle 614-624 (soft footstep plucks)" if j == 0 else None)
S(sine_glide(220, 420, F(8), 0.03, 0.3, 1.0, 9.0), F(622), 0.012, -0.4, "the lift 622-630 (a little effort rise)")
for j, fr_ in enumerate((626, 627.5)): D(fwup(r_()), F(fr_), 0.02, (0.35, 0.55)[j], "the umbrellas pop open 626-628 (tiny 'fwup's)" if j == 0 else None)
D(popb(r_(), 640), F(634), 0.03, 0.0, "'SHOWERS' pop 634")
H(slosh(r_()), F(635), 0.35, -0.1, "BUCKET SLOSH ON 635")
bb = G.bubbles(F(28), r_(), 26, 500, 2600, (0.006, 0.025), np.interp(tt(F(28)), [0, 0.2, F(28)], [1, 0.8, 0]), rise=(6, 16))
S(bb, F(635), 0.03, 0.0, "BUBBLES 635-662: a fizz of round bubbly pops")
for j, fr_ in enumerate((639, 646, 653, 658)): D(popb(r_(), 800 + 120 * j), F(fr_), 0.012, (-0.2, 0.2, -0.1, 0.15)[j], None)
D(ding_dull(r_(), 880), F(644), 0.018, 0.2, "the stuck tick 644")
for j, fr_ in enumerate((651, 654, 657, 660)): D(pz((47, 43, 47, 43)[j], 0.5, 0.2), F(fr_), 0.016, -0.4 - 0.1 * j, "the helper leaves 650-662" if j == 0 else None)
# 4 THE MEME (664-746)
S(swirl(F(12), 41, 83, 5, 0.3, 0.4), F(664) + 0.004, 0.02, 0, "the crown carry 664-676: the bzzz in formation (+ the motif on the music bus)")
D(popb(r_(), 560), F(685), 0.03, 0.0, "'MAGNET' pop 685")
td = np.zeros((2, ns(1.8)))
for j, m in enumerate((91, 95, 98, 103)): place(td, pan(bell(m2f(m), 1.3, 0.9, r_()), (-0.3, -0.1, 0.1, 0.3)[j]), 0.045 * j, 0.6)
for m in (55, 59, 62, 67): place(td, pan(sbr(m, 0.45, 0.8, "horn"), 0.0), 0.0, 0.35)
H(td, F(686), 0.6, 0, "the crown lands ON 686: THE CROWN TA-DA CHIME (rising bell arpeggio) + a brass G chord")
S(swirl(F(44), 51, 84, 4, 0.8, 1.2), F(700), 0.018, 0, "the halo 700-744: circling bzzz")
for j, fr_ in enumerate((704, 718)): K(heart_tw(r_(), (93, 96, 100)), F(fr_), 0.08, (0.3, -0.3)[j], "+ heart twinkles 704 / 718" if j == 0 else None)
K(twinkles(r_(), 0.3, 6, 96, 108), F(732), 0.2, 0.15, "the crown sparkle ON 732")
# 5 FOLLOW + THE LOOP (746-854)
K(twinkles(r_(), 0.3, 6, 96, 108), F(760), 0.22, -0.2, "'Follow' 763: the sign sparkle 760 (a bright twinkle)")
D(uke(76, 0.6, 0.4), F(772), 0.025, 0.2, "the grin + nod 766-782: a tiny pluck")
D(poof(r_()), F(813), 0.05, -0.2, "THE POOF ON 813 (one soft round puff)")
D(poof(r_(), True), F(817), 0.03, 0.15, "the crown poof 816-824 (a smaller puff)")
for j, fr_ in enumerate(np.linspace(818, 830, 9)):
    D(fades(soft_click(r_())[::-1].copy(), 0.002, 0.002), F(fr_), 0.01, 0.6 - 0.15 * j, "the bulbs click off 818-830 (soft reverse clicks)" if j == 0 else None)
S(G.slide_whistle(r_(), [(0, 700), (F(26), 1500)], F(26)), F(820), 0.01, 0.3, "the sun bobs up 820-846 (a cheeky rising slide-whistle-like synth)")
for j, (fr_, m) in enumerate(((828, 74), (836, 79))): D(uke(m, 0.5, 0.35), F(fr_), 0.018, -0.2, "the melon pick-up 826-846: a tiny pluck" if j == 0 else None)
ev(F(854) - 0.001, "THE LOOP 853 -> 0: no fade; yard air + music circular, the walk-up + marimba run land on frame 0's hit + bzzz")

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
ev(F(361), "CUT 361 under THE SMELL-PUFF WIPE (covered by the 'fwoomp', no gate)")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -24.0))
HIT_REL = float(os.environ.get("HIT_REL", 0.0)); AMB_T = float(os.environ.get("AMB_T", -32.0))
STING_REL = float(os.environ.get("STING_REL", -7.0)); CEIL = float(os.environ.get("CEIL", -2.0))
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
assert mix.shape == (2, N) and mix.shape[1] == 1366400
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
if os.environ.get("STEMS", "1") == "1":
    for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 108, "HOOK"), (108, 230, "LAB"), (230, 352, "MOUNTAIN"), (352, 474, "SMELL"), (474, 506, "BREATH"),
                     (506, 584, "TURN+SCORE"), (584, 664, "YEARS+SHOWERS"), (664, 746, "MEME"), (746, 812, "FOLLOW"), (812, 854, "LOOP")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:14s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("STAMP 288", 288, 294), ("CLICK 506", 506, 512), ("CLUNK 565", 565, 571), ("SLOSH 635", 635, 641),
                     ("CROWN 686", 686, 692), ("FOLLOW 760", 760, 766)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
