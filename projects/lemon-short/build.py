# Sound for "Lemon" (LemonShort), Bean Stories: 21.9667 s (659 frames @ 30 fps), 48 kHz stereo, N = 1054400.
# Adapted from eyetwitch-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy: no samples, no downloads, no voice
# cloning, no real recordings, NO HUMAN VOICE (real or synthesized): the market street = band-passed filtered noise with slow swells + crate
# knocks; every reaction = a cartoon pop / bloop / pluck / boing; no formant / vowel synthesis; no real song, jingle, film / TV / game cue).
# Cues keyed off /home/user/lookmatch/LEMON_BRIEF.md (AUDIO + cue table), src/videos/lemon/story.ts + ../voice/words.json.
# CUTS 0 / 138 / 219 / 395 / 553 / 659 (all hard, 3.5 ms gates).
# THE SCORE (ORIGINAL): a sunny MARKET GROOVE, 109.26 BPM, EXACTLY 40 beats per loop (beat b at b * 26360 samples), frame 0 = a downbeat,
#   G major bossa-ish: G6/9 - Em7 - Am7 - D9 - G6/9 - Em7 - Cmaj7 - D9 - Am7 - D9 (1 bar each), D9 -> frame 0's G (THE LOOP).
#   Karplus-Strong nylon / ukulele-like plucks (syncopated bossa comp), a round woody MARIMBA hook (original 2-bar phrases), soft swung 16th
#   SHAKER + light rim click (bossa clave), a round upright-like plucked bass (root-fifth bounce).
#   THE SOUR SQUEEZE MOTIF: a quick marimba pickup into a held note that BENDS DOWN with a fast shiver vibrato (a cartoon pucker).
#   0-316 GOLDEN; 316-359 THE BREATH (bass + shaker + sparse pluck); 359 "Now" DUSKY (low-passed marimba + plucks, warm pad, softer shaker);
#   395-553 THE PHANTOM LEMON (bass + soft marimba + dreamy bell pad; 432-456 bass only; hologram shimmer 476-549); 553-634 dusky question
#   groove; 634-659 golden again + a marimba run into frame 0's hit (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, pluck, pad, celesta, fm_bell)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 659
DUR = TOTAL / FPS; N = 1054400                  # 21.9667 s
assert TOTAL * SR // FPS == N == 1054400 and abs(DUR - 659 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 40
assert N % NB == 0 and N // NB == 26360
BEAT_SAMPLES = N // NB
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
assert abs(BEAT_P - 16.475) < 1e-9 and abs(BPM - 109.26) < 0.01
SHIV = N / 120                                  # THE SHIVER: cycSin(f, 6) = 120 cycles per loop (8786.67 samples)
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat (frame f = sample f * 1600)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261219 + 659)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

def smooth(u): u = np.clip(u, 0, 1); return u * u * (3 - 2 * u)
def k1(f, K):
    f = np.atleast_1d(np.asarray(f, float)); out = np.full(f.shape, float(K[0][1]))
    for (a, va), (b, vb) in zip(K[:-1], K[1:]):
        m = (f >= a) & (f < b); out[m] = va + (vb - va) * smooth((f[m] - a) / (b - a))
    out[f >= K[-1][0]] = K[-1][1]
    return out

# ---------------- sections: CUTS per the brief (all hard)
CUTS = [0, 138, 219, 395, 553, 659]
HARD = CUTS
LAST = len(HARD) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry, frame-0 hit, ambience, sparkles
B = {(i, k): np.zeros((2, ns(F(HARD[i + 1]) - F(HARD[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
assert sum(ns(F(HARD[i + 1]) - F(HARD[i])) for i in range(LAST + 1)) == N
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if HARD[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    x = np.asarray(x, float)
    if norm: x = x / (np.abs(x).max() + 1e-12)
    x = pan(x, p) if x.ndim == 1 else x
    if t < 0: t += DUR
    i = sec_of(t); place(B[(i, kind)], x, t - F(HARD[i]), g)
    if name: EV.append((t, name))
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("SPARKLE: " + name) if name else None)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def norm2(x): return x / (np.abs(x).max() + 1e-9)

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (beat b = sample b * 26360, NOT rounded to frames)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def CS(buf, x, s, g=1.0, p=0.0): C(buf, x, s * NB / N, g, p)

# ============================ THE BAND (own synthesis) ============================
@lru_cache(maxsize=None)
def ks(m, dur=0.6, vel=0.6, bright=0.6, seed=0):
    """KARPLUS-STRONG nylon / ukulele-like pluck (block-vectorised loop, pitch-corrected by resampling)"""
    f = m2f(m); r = rng(int(m * 7 + seed * 131 + 5))
    L = int(np.floor(SR / f - 0.5)); fks = SR / (L + 0.5); ratio = f / fks
    rel = 0.12; n = ns(dur + rel); M = int(n * ratio) + 4
    T60 = 1.6 * (220 / f) ** 0.35; a = 10 ** (-3 / (fks * T60))
    exc = r.uniform(-1, 1, L)
    exc = lp(exc, 1800 + 6000 * bright, 1) if L > 12 else exc
    pk = max(1, int(0.18 * L)); exc = exc - np.roll(exc, pk) * 0.7          # pluck position comb
    y = np.zeros(M + 1); y[1:L + 1] = exc
    for s0 in range(L + 1, M + 1, L):
        e = min(s0 + L, M + 1)
        y[s0:e] = a * 0.5 * (y[s0 - L:e - L] + y[s0 - L - 1:e - L - 1])
    y = y[1:]
    out = np.interp(np.arange(n) * ratio, np.arange(M), y)
    t = np.arange(n) / SR; d = ns(dur)
    env = np.ones(n); env[d:] = np.linspace(1, 0, n - d) ** 2
    out = hp(peq(out * env, 260, 3, 1.0), 90) * (1 - np.exp(-t / 0.0006))
    return fades(out * vel / (np.abs(out).max() + 1e-9), 0.0003, 0.03)
@lru_cache(maxsize=None)
def mar(m, vel=0.6, dur=1.0, seed=0):
    """the round woody MARIMBA: modal bar (1 : 3.93 : 9.2) + soft mallet knock"""
    f = m2f(m); r = rng(int(m * 3 + seed))
    tau = min(0.9, 0.45 * (440 / f) ** 0.6)
    y = modal(dur, [(f, 1.0, tau), (f * 3.93, 0.32 * (0.5 + vel), tau * 0.13), (f * 9.2, 0.09 * vel, tau * 0.04),
                    (f * 2.0, 0.05, tau * 0.5)], r)
    t = tt(dur)
    y += 0.12 * vel * lp(r.standard_normal(len(t)), 1200 + 2000 * vel) * np.exp(-t / 0.002)
    y *= (1 - np.exp(-t / (0.0012 + 0.002 * (1 - vel))))
    return fades(y * vel, 0.0003, 0.05)
@lru_cache(maxsize=None)
def ub(m, vel=0.7, dur=0.6):
    """the UPRIGHT-BASS-LIKE round pluck"""
    return fades(lp(G.ubass(m2f(m), vel, rng(int(m) * 3 + 1), dur), 1300), 0.0008, 0.06)
def shaker(r, g=1.0):
    t = tt(0.06); e = np.clip(t / 0.008, 0, 1) * np.exp(-np.maximum(t - 0.008, 0) / 0.016)
    return fades(bp(r.standard_normal(len(t)), 4500, 11000, 2) * e * g, 0.001, 0.01)
def rim(r, g=1.0):
    y = modal(0.08, [(1750, 1.0, 0.012), (2950, 0.45, 0.006), (520, 0.3, 0.01)], r)
    y += hp(r.standard_normal(len(y)), 3000) * np.exp(-tt(0.08) / 0.0012) * 0.6
    return fades(y * g, 0.0002, 0.02)

# chords (bass root, pluck voicing); 1 bar each
CH = {"G": (43, (55, 59, 64, 69)), "Em": (40, (52, 55, 59, 62)), "Am": (45, (57, 60, 64, 67)), "D9": (38, (54, 60, 64, 69)),
      "C": (36, (52, 55, 59, 64))}
BARS = ("G", "Em", "Am", "D9", "G", "Em", "C", "D9", "Am", "D9")
def chord_at(b): return BARS[int(b // 4) % 10]
def mode_at(f):
    f = f % TOTAL
    if f < 316: return "gold"
    if f < 359: return "breath"
    if f < 395: return "dusk"
    if f < 553: return "deadpan" if 432 <= f < 456 else "phantom"
    if f < 634: return "dusk"
    return "gold"
PB, PBD, MB, MBD, BS, KT, PD, FG = (np.zeros((2, N)) for _ in range(8))
r_kit = rng(77)
SW16 = 0.035                                   # a touch of 16th swing (beats)
for b in range(NB):
    name = chord_at(b); root, voic = CH[name]; u = b % 4; bar = b // 4
    # ---- the BASS: root-fifth bounce (root on 1 + fifth on 2&; fifth on 3 + octave on 4&)
    if u in (0, 2):
        for o, d, v in ((0.0, 1.4, 0.8), (1.5, 0.45, 0.55)):
            mm = (root if o == 0 else root + 7) if u == 0 else (root + 7 if o == 0 else root + 12)
            if u == 2 and bar == 9 and o > 0: mm = root + 9                # the last bar walks up (B) into frame 0's G
            fr = bf(b + o); md = mode_at(fr)
            if md in ("phantom", "deadpan") and o > 0: continue
            vv = v * {"gold": 1.0, "breath": 0.85, "dusk": 0.9, "phantom": 0.85, "deadpan": 0.9}[md]
            C(BS, ub(mm, vv, d * BEAT_SEC), b + o, 1.0, 0.05)
    # ---- the SHAKER (swung 16ths) + the RIM (bossa clave: bar A 8ths 0, 3, 6; bar B 8ths 2, 4)
    for k in range(4):
        o = 0.25 * k + (SW16 if k % 2 else 0.0); md = mode_at(bf(b + o))
        kv = {"gold": 1.0, "breath": 0.75, "dusk": 0.6, "phantom": 0.0, "deadpan": 0.0}[md]
        if kv > 0: C(KT, shaker(r_kit, (0.55 if k in (1, 3) else 0.3) * (1.15 if k == 2 else 1.0) * kv), b + o, 1.0, -0.4)
    clave = (0, 3, 6) if bar % 2 == 0 else (2, 4)
    for e8 in clave:
        if e8 // 2 != u: continue
        o = (e8 % 2) * 0.5; md = mode_at(bf(b + o))
        kv = {"gold": 1.0, "breath": 0.0, "dusk": 0.6, "phantom": 0.0, "deadpan": 0.0}[md]
        if kv > 0: C(KT, rim(r_kit, 0.5 * kv), b + o, 1.0, 0.3)
    # ---- the PLUCK COMP (syncopated: 8ths 0, 3, 5 of the bar + a ghost on 7)
    for e8, v in ((0, 0.55), (3, 0.75), (5, 0.65), (7, 0.35)):
        if e8 // 2 != u: continue
        o = (e8 % 2) * 0.5; md = mode_at(bf(b + o))
        if md in ("phantom", "deadpan"): continue
        if md == "breath" and e8 != 0: continue
        bus = PBD if md == "dusk" else PB
        vv = v * (0.8 if md == "breath" else 1.0); d = (0.9 if e8 in (0, 5) else 0.4) * BEAT_SEC
        for j, mm in enumerate(voic): C(bus, ks(mm, d, vv, 0.65, j), b + o + 0.018 * j, 1.0, -0.35 + 0.22 * j)
ev(0, f"MUSIC: THE SUNNY MARKET GROOVE (ORIGINAL, G major bossa-ish G6/9-Em7-Am7-D9-G6/9-Em7-Cmaj7-D9-Am7-D9, {BPM:.2f} BPM, 40 beats / loop, "
      "frame 0 = a downbeat): Karplus-Strong nylon/ukulele plucks (syncopated comp), marimba hook, swung 16th shaker + rim clave, "
      "upright-like root-fifth bass")
# ---- THE MARIMBA HOOK (original 2-bar phrases)
HOOK_A = [(0.5, 79, 0.5), (1.0, 83, 0.5), (1.5, 86, 0.5), (2.0, 88, 1.0), (3.5, 86, 0.5),
          (4.0, 83, 0.5), (4.5, 81, 0.5), (5.0, 79, 0.5), (6.0, 76, 1.0), (7.5, 79, 0.5)]
HOOK_B = [(0.5, 84, 0.5), (1.0, 83, 0.5), (1.5, 81, 0.5), (2.5, 79, 0.5), (3.0, 81, 1.0),
          (4.5, 78, 0.5), (5.0, 81, 0.5), (5.5, 84, 0.5), (6.0, 83, 1.5)]
def hook(b0, notes, v=0.55, f_lo=0, f_hi=TOTAL):
    for o, mm, d in notes:
        fr = bf(b0 + o)
        if not (f_lo <= fr < f_hi): continue
        md = mode_at(fr); bb = MBD if md == "dusk" else MB
        C(bb, mar(mm, v, 0.4 + d * BEAT_SEC), b0 + o, 1.0, 0.2)
        if d >= 1.0 and md == "gold": C(bb, mar(mm - 12, v * 0.5, 0.4 + d * BEAT_SEC), b0 + o + 0.01, 1.0, 0.1)
hook(0, HOOK_A, 0.55); hook(8, HOOK_B, 0.52); hook(16, HOOK_A, 0.5, 0, 316)
hook(20, HOOK_B, 0.42, 359, 395)                                   # dusky (low-passed) fragment after "Now"
hook(32, HOOK_B, 0.36, 562, 634)                                   # the question groove
# 634-659: the marimba RUN up into frame 0's hit (THE LOOP)
for j, (o, mm) in enumerate(((38.5, 74), (38.75, 78), (39.0, 81), (39.25, 84), (39.5, 86), (39.75, 90))):
    C(MB, mar(mm, 0.42 + 0.05 * j, 0.5), o, 1.0, -0.2 + 0.08 * j)
ev(F(634), "MUSIC: 634-659 golden again: full groove + a marimba run (D-F#-A-C-D-F#) climbing into frame 0's G (THE LOOP)")
# ---- the PHANTOM LEMON 395-553: soft marimba (one or two notes per bar) + dreamy bell pad; 432-456 bass only
for b, mm in ((24, 83), (25.5, 86), (28, 79), (30.5, 88), (32, 81)):
    if mode_at(bf(b)) == "phantom": C(MBD, mar(mm, 0.38, 1.2), b, 1.0, 0.25)
def padseg(f0, f1, v, warm, oct_up=0, bus=None):
    b0 = fb(f0); b1 = fb(f1)
    for bar in range(10):
        a = max(b0, bar * 4.0); e = min(b1, bar * 4.0 + 4)
        if e - a < 0.25: continue
        root, voic = CH[BARS[bar]]
        C(PD if bus is None else bus, pad([m2f(mm + oct_up) for mm in voic[1:]], (e - a) * BEAT_SEC, v, rng(bar + 11), 0.35, 0.5, warm, 6.0), a, 1.0)
padseg(359, 395, 0.5, 800); padseg(553, 634, 0.5, 800)
padseg(395, 432, 0.4, 1400, 12); padseg(456, 553, 0.4, 1400, 12)
for b in np.arange(24.0, 33.5, 1.0):
    if mode_at(bf(b + 0.5)) != "phantom" or b in (29.0, 32.0): continue      # keep "made it" 484 + "believed it" 541 clear
    root, voic = CH[chord_at(b)]
    C(PD, pan(fm_bell(m2f(voic[int(b) % 4] + 24), 1.4, 0.25, 3.5, 1.6, 0.1, 0.5), 0.4 * np.sin(b)), b + 0.5, 1.0)
ev(F(316), "MUSIC: THE BREATH 316-359: bass + shaker + one sparse pluck chord per bar")
ev(F(359), "MUSIC: 'Now' 359 -> 634 DUSKY: low-passed marimba + plucks, a warm pad, softer shaker")
ev(F(395), "MUSIC: THE PHANTOM LEMON 395-553: bass + soft marimba + dreamy bell pad (FM bells); 432-456 bass only = the deadpan")
# ---- THE HOLOGRAM SHIMMER bed 476-549 (rising 476-488, full on 'real' 488)
gH = k1(np.arange(N) / 1600.0, [[474, 0], [488, 1], [500, 0.5], [528, 0.4], [538, 0.22], [549, 0]])
rs = rng(488); sh = np.zeros((2, N))
for k in range(int(fb(474) * 4), int(fb(549) * 4)):
    b = k / 4; mm = int(rs.choice([86, 88, 91, 93, 95, 98, 100]))
    C(sh, pan(fm_bell(m2f(mm), 0.6, 0.3, 3.0, 2.0, 0.03, 0.18), float(rs.uniform(-0.8, 0.8))), b + float(rs.uniform(0, 0.08)), float(rs.uniform(0.5, 1)))
padseg(474, 549, 0.5, 2500, 24, sh)
FG += sh * gH[None, :]
ev(F(476), "MUSIC: THE HOLOGRAM SHIMMER 476-549 (FM bell sparkles on 16ths + a high pad, rising 476-488, full ON 'real' 488)")

# ---- THE SOUR SQUEEZE MOTIF
def sour_motif(r, size=1.0):
    """a quick marimba pickup into a held note that BENDS DOWN (~3.5 semitones) with a fast shiver vibrato + a squeezed nasal double"""
    y = np.zeros((2, ns(1.0)))
    if size >= 1.0:
        for j, mm in enumerate((88, 91)): place(y, pan(mar(mm, 0.55, 0.25), -0.2 + 0.2 * j), 0.055 * j, 0.6)
        t0 = 0.11
    else:
        t0 = 0.0
    d = 0.55 if size >= 1.0 else 0.32
    t = tt(d); u = t / d
    f = m2f(93 if size >= 1.0 else 96) * 2 ** (-(3.5 if size >= 1.0 else 2.5) * smooth(np.clip((u - 0.12) / 0.6, 0, 1)) / 12)
    f = f * (1 + (0.035 * np.clip((t - 0.06) / 0.1, 0, 1)) * np.sin(TAU * 11 * t))
    ph = phase(f)
    env = (1 - np.exp(-t / 0.002)) * np.exp(-t / (0.35 if size >= 1.0 else 0.2)) * (0.8 + 0.2 * np.sin(TAU * 11 * t + 1))
    tone = np.sin(ph) + 0.28 * np.sin(3.93 * ph) * np.exp(-t / 0.05) + 0.08 * np.sin(9.2 * ph) * np.exp(-t / 0.015)
    saw = sum(np.sin(k * ph * 0.5) / k for k in range(1, 12))
    sq = bp(saw, 600, 3200, 1) * env * 0.35                       # the squeezed, nasal octave-down double
    x = fades(tone * env + sq, 0.001, 0.05)
    place(y, np.stack([x, np.roll(x, 30)]), t0, 0.9)
    return y / np.abs(y).max()

# ============================ ENVELOPES + MUSIC BUS ============================
def env_fr(pts):
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
tN = np.arange(N) / SR
def lpst(x, f, o=2): return np.stack([lp(x[c], f, o) for c in range(2)])
MBD = lpst(MBD, 1600); PBD = lpst(PBD, 1800)
MUS = (to_lufs(PB, -24.5) + to_lufs(PBD, -27) + to_lufs(MB, -23.5) + to_lufs(MBD, -26) + to_lufs(BS, -24.5) + to_lufs(KT, -29)
       + to_lufs(PD, -31) + to_lufs(FG, -29))
gSec = env_fr([(0, 1), (316, 1), (322, 0.85), (359, 0.85), (362, 0.95), (634, 0.95), (640, 1.0), (659, 1.0)])
MUS = MUS * gSec[None, :]
del PB, PBD, MB, MBD, BS, KT, PD, FG
def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.012, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.6, 0.09, 5, 0.75)

# ============================ AMBIENCE (the sunny market street) ============================
ra = rng(659)
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
street = np.zeros((2, nB))
for c in range(2):
    street[c] = (bp(colored(nB, ra, 0.9), 300, 2400, 1) * (0.7 + 0.3 * smooth_noise(nB, ra, 0.12))
                 + 0.12 * bp(colored(nB, ra, 0.6), 3000, 8000, 1) * (0.6 + 0.4 * smooth_noise(nB, ra, 0.3)))
street = circ(norm2(street), XL)
br = G.breeze(nB / SR + 0.1, ra, 1.0, 0.15, 800)[:, :nB]; br = circ(norm2(br), XL)
dark = lpst(street, 500)
fH = round(100 * DUR) / DUR
hum = (np.sin(TAU * fH * tN) + 0.45 * np.sin(TAU * 2 * fH * tN + 0.4) + 0.15 * np.sin(TAU * 3 * fH * tN + 1.1)) * (0.88 + 0.12 * np.sin(TAU * tN / DUR))
hum = lp(hum, 600); hum = np.stack([hum, np.roll(hum, 41)])
knocks = np.zeros((2, N))
for t_, kind, p_ in ((1.3, 0, 0.6), (3.7, 1, -0.6), (6.9, 0, -0.5), (9.6, 1, 0.55), (12.6, 0, 0.7), (15.4, 1, -0.4), (18.3, 0, 0.5), (20.6, 1, -0.65)):
    if kind == 0:
        x = add(nrm(G.woodblock(ra, float(ra.uniform(380, 520)), 1.0, 0.2)), 0.6 * at(nrm(G.woodblock(ra, float(ra.uniform(400, 560)), 1.0, 0.2)), 0.11))
    else:
        x = nrm(lp(thump(ra, 230, 110, 1.0, 0.18, 0.03), 1200))
    C(knocks, lp(x, 3000), fb(t_ * FPS), 1.0, p_)
def lev(x, db): return to_lufs(x, -30 + db)
street, dark, br, hum, knocks = lev(street, 0), lev(dark, -2.0), lev(br, -5.0), lev(hum, -11.0), lev(knocks, -14.0)
wDark = env_fr([(0, 0), (361, 0), (381, 1), (634, 1), (652, 0), (659, 0)])
gHum = env_fr([(0, 0), (359, 0), (362, 0.6), (366, 1), (632, 1), (638, 0), (659, 0)])
AMB = street * np.sqrt(1 - wDark)[None, :] + dark * np.sqrt(wDark)[None, :] + br + hum * gHum[None, :] + knocks
del street, dark, br, hum, knocks
ev(0, "AMB: THE SUNNY MARKET STREET (CIRCULAR 658 -> 0): airy band-passed noise bed with slow swells (never voice-like) + breeze + sparse crate knocks / fruit thumps")
ev(F(359), "AMB: 359-638 the STRING LIGHTS' warm HUM (loop-safe); the dusk filter sweep 361-381, opens again 634-652")
for i in range(LAST + 1):
    a_, b_ = ns(F(HARD[i])), ns(F(HARD[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX (all synthesized, no voice) ============================
def popb(r, f0=None, g=1.0):
    f0 = f0 or float(r.uniform(350, 700))
    return add(nrm(G.bloop(f0, f0 * 2.6, 0.1, 1.0, 0.025, 0.1)), 0.2 * nrm(G.tick(r, 3500, 0.001, 1.0))) * g
def tik(r, f=3400):
    t = tt(0.08); y = np.sin(TAU * f * t) * np.exp(-t / 0.012) + 0.4 * np.sin(TAU * f * 1.51 * t) * np.exp(-t / 0.006)
    return add(fades(y, 0.0003, 0.01), 0.3 * nrm(G.tick(r, 5000, 0.0008, 1.0)))
def ting(r, f=3520, d=1.2):
    return fades(modal(d, [(f, 1.0, 0.5), (f * 2.76, 0.4, 0.2), (f * 5.4, 0.2, 0.08), (f * 0.5, 0.1, 0.4)], r) +
                 hp(r.standard_normal(ns(d)), 5000) * np.exp(-tt(d) / 0.002) * 0.3, 0.0003, 0.1)
def plink(r, f=1400):
    """a single round water-drop 'plink'"""
    return add(nrm(G.bloop(f, f * 2.3, 0.09, 1.0, 0.025, 0.05)), 0.25 * at(nrm(G.bloop(f * 0.8, f * 1.4, 0.1, 1.0, 0.03, 0.0)), 0.07))
def lemon_pop(r):
    """the bright bubbly LEMON POP"""
    return add(nrm(G.bloop(520, 1500, 0.14, 1.0, 0.04, 0.15)), 0.35 * nrm(G.tick(r, 4200, 0.0012, 1.0)),
               0.25 * at(nrm(G.bubbles_small(r, 0.18, 70)), 0.03))
def swell(r, d, f0=300, f1=2000, g=1.0): return G.whoosh(d, r, d * 0.88, f0, f1, 0.8, 0.05, 0.15) * g
def puff_soft(r, d=0.35, f=700):
    n = ns(d); t = np.arange(n) / SR
    z = lp(colored(n, r, 1.0), f * 2, 2) * np.clip(t / 0.03, 0, 1) * np.exp(-t / (d * 0.35))
    s = np.sin(phase(np.geomspace(f * 0.5, f * 0.35, n))) * np.exp(-t / 0.06) * 0.4
    return fades(nrm(z) + s, 0.003, 0.05)
def chime(r, notes, gap=0.05, dur=0.9):
    y = np.zeros(ns(dur + gap * len(notes)))
    for j, m in enumerate(notes): G._place_mono(y, celesta(m2f(m), 0.6, r, dur), gap * j)
    return y
def splish(r):
    """THE JUICY SPLASH: a bright wet burst + a spray of round droplet plinks"""
    y = np.zeros(ns(0.6)); t = tt(0.12)
    G._place_mono(y, bp(r.standard_normal(len(t)), 1500, 7000, 1) * np.exp(-t / 0.025) * 0.7, 0.0)
    for j in range(9): G._place_mono(y, nrm(plink(r, float(r.uniform(1100, 2600)))) * float(r.uniform(0.3, 0.7)), 0.008 + float(r.uniform(0, 0.3)) ** 1.3)
    return fades(y, 0.0005, 0.06)
def crunch(r):
    """THE BITE: a crisp juicy crunch-squish of filtered noise bursts"""
    y = np.zeros(ns(0.35))
    for j in range(5):
        t = tt(0.03)
        G._place_mono(y, bp(r.standard_normal(len(t)), 1800, 7500, 2) * np.exp(-t / 0.006) * (1 - 0.12 * j), 0.012 * j + float(r.uniform(0, 0.004)))
    t = tt(0.25)
    G._place_mono(y, lp(r.standard_normal(len(t)), 1600) * np.exp(-t / 0.06) * 0.5 * np.clip(t / 0.02, 0, 1), 0.04)
    return fades(add(y, 0.3 * at(nrm(splish(r)), 0.03)), 0.0003, 0.04)
def squish(r, f=900):
    t = tt(0.16); z = bp(r.standard_normal(len(t)), f * 0.6, f * 1.8, 1) * np.sin(np.pi * t / 0.16) ** 1.5
    return fades(lp(add(z, 0.4 * nrm(G.bloop(f * 0.35, f * 0.25, 0.14, 1.0, 0.05))), 2000), 0.003, 0.03)
def whump(r): return lp(thump(r, 90, 40, 1.0, 0.45, 0.12), 300)
def bwoip(r, f0=220, f1=520, d=0.18):
    t = tt(d); f = np.geomspace(f0, f1, len(t)) * (1 + 0.1 * np.exp(-t / 0.06) * np.sin(TAU * 26 * t)); ph = phase(f)
    return fades((np.sin(ph) + 0.4 * np.sin(2 * ph)) * np.clip(t / 0.008, 0, 1) * np.exp(-t / 0.09), 0.002, 0.03)
def label(r, f=600): return add(nrm(popb(r, f)), 0.3 * nrm(tik(r, 2600)))
def rpop(r, f=600): y = nrm(popb(r, f))[::-1].copy(); return fades(y, 0.02, 0.004)
def blub(r, f=260):
    """one soft wet pump BLUB"""
    return lp(add(nrm(G.bloop(f, f * 1.9, 0.12, 1.0, 0.04, 0.2)), 0.3 * nrm(squish(r, 700))), 2500)
def tink(r, f=2800):
    t = tt(0.1); return fades(np.sin(TAU * f * t) * np.exp(-t / 0.02) + 0.3 * np.sin(TAU * f * 2.7 * t) * np.exp(-t / 0.006), 0.0003, 0.02)
def vmmm(d=0.5, up=True):
    t = tt(d); u = t / d if up else 1 - t / d
    f = 60 + 40 * u; ph = phase(f)
    y = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph)) * (u ** 0.7 if up else u ** 1.5)
    return fades(y, 0.01, 0.06)
def blipglitch(r, n=4, gap=0.035):
    """the glitchy dotted 'blip-blip' shimmer"""
    y = np.zeros(ns(gap * n + 0.12))
    for j in range(n):
        f = float(r.choice([1800, 2400, 2100, 2900])); t = tt(0.03)
        G._place_mono(y, np.sign(np.sin(TAU * f * t)) * np.exp(-t / 0.01) * 0.5 + np.sin(TAU * f * 2 * t) * np.exp(-t / 0.006) * 0.3, gap * j)
    return fades(bp(y, 800, 8000, 1), 0.0005, 0.02)
def gulp_bloop(r):
    """the cartoon GULP: a short round low pitch-dropping bloop (pure synth, no throat)"""
    return lp(add(nrm(G.bloop(420, 120, 0.28, 1.0, 0.08, 0.25)), 0.5 * at(nrm(G.bloop(260, 140, 0.14, 1.0, 0.04, 0.1)), 0.16)), 2500)
def hop_blip(f=880):
    t = tt(0.16); f_ = f * (1 + 0.35 * np.sin(np.pi * t / 0.16)); ph = phase(f_)
    return fades((np.sin(ph) + 0.15 * np.sin(2 * ph)) * np.sin(np.pi * t / 0.16) ** 0.7, 0.003, 0.02)
def boop_q(f=480):
    t = tt(0.18); f_ = f * (1 + 0.5 * (t / 0.18) ** 1.5); ph = phase(f_)
    return fades((np.sin(ph) + 0.25 * np.sin(2 * ph)) * np.sin(np.pi * np.clip(t / 0.18, 0, 1)) ** 0.5, 0.003, 0.02)
def womp(r):
    """a deflating 'womp' (descending soft square-ish tone)"""
    t = tt(0.45); f = np.geomspace(330, 150, len(t)) * (1 + 0.04 * np.sin(TAU * 7 * t)); ph = phase(f)
    y = sum(np.sin(k * ph) / k for k in (1, 3, 5, 7)) * np.sin(np.pi * np.clip(t / 0.45, 0, 1)) ** 0.5
    return fades(lp(y, 1800), 0.005, 0.06)
def airpat(r):
    t = tt(0.12); return fades(lp(r.standard_normal(len(t)), 500) * np.exp(-t / 0.02) + 0.6 * np.sin(phase(np.geomspace(140, 80, len(t)))) * np.exp(-t / 0.03), 0.001, 0.02)
def hit0(r):
    """THE FRAME-0 HIT: marimba + pluck G6/9 downbeat chord + the lemon POP + a sparkly TING + a soft low thump"""
    y = np.zeros((2, ns(1.6)))
    for j, m in enumerate((67, 71, 74, 79, 83)): place(y, pan(mar(m, 0.85, 1.2), (-0.35, -0.15, 0.0, 0.15, 0.35)[j]), 0.0, 0.32)
    for j, m in enumerate((55, 59, 64, 69)): place(y, pan(ks(m, 1.0, 0.9, 0.8, j), -0.3 + 0.2 * j), 0.004 * j, 0.32)
    place(y, pan(ub(43, 0.9, 0.7), 0.0), 0.0, 0.45)
    place(y, pan(nrm(lp(thump(r, 120, 50, 1.0, 0.3, 0.06), 500)), 0.0), 0.0, 0.5)
    place(y, pan(nrm(lemon_pop(r)), 0.05), 0.0, 0.45)
    place(y, pan(nrm(ting(r, 4186, 0.9)), 0.25), 0.003, 0.22)
    return fades(y / np.abs(y).max(), 0.0002, 0.2)

# ---- THE FRAME-0 HIT + the hook (0-138)
H(hit0(r_()), 0.0, 1.0, 0.0, "THE FRAME-0 HIT: marimba + pluck G6/9 downbeat + lemon POP + shine TING + low thump (peak < 40 ms)")
y = np.zeros((2, ns(1.0)))
for j, m in enumerate((67, 71, 74, 79, 83, 86)): place(y, pan(ks(m, 0.25, 0.5 + 0.05 * j, 0.8, j), -0.3 + 0.12 * j), j * F(3.6), 1.0)
D(y, F(2), 0.3, 0.0, "the lemon rising 0-22: a soft rising pluck arpeggio")
K(add(*[at(nrm(mar(m, 0.8, 0.6)), 0.012 * j) for j, m in enumerate((86, 91))]), F(28), 0.4, 0.1, "WATER punch 28: a small bright marimba sting ...")
D(plink(r_(), 1300), F(28), 0.4, -0.1, "... + a single round water-drop plink")
S(swell(r_(), F(16)), F(44), 0.25, 0.0, "the glide 44-60 (a short soft swell)")
K(add(nrm(ting(r_(), 3950, 0.9)), 0.5 * at(nrm(ting(r_(), 5270, 0.6)), 0.06)), F(58), 0.3, 0.2, "the shine sweep 58-70 (a glassy shimmer ting)")
D(label(r_(), 640), F(65), 0.55, 0.0, "'LEMON' label pop 65")
D(ks(76, 0.3, 0.6, 0.8, 3), F(72), 0.3, -0.2, "BEAN delighted (a happy little pluck)")
D(ks(79, 0.3, 0.5, 0.8, 4), F(75.5), 0.25, -0.2)
S(G.whoosh(F(7), r_(), F(5), 900, 3600, 0.6, 0.04, 0.35), F(88.5), 0.4, 0.0, "THE CUT SWOOSH 89-95 (an airy filtered swish arc, no blade)")
D(label(r_(), 600), F(90), 0.5, 0.1, "'CUT' pop 90")
D(splish(r_()), F(96), 0.65, 0.0, "the halves part 95-101 + JUICY SPLASH ON 96 (bright wet splish of droplet plinks)")
for j, m in enumerate((79, 83, 86)): D(ks(m, 0.25, 0.5, 0.8, j), F(101 + 3 * j), 0.22, 0.2, "BEAN delighted 99-118 (little plucks)" if j == 0 else None)
ytr = np.zeros(ns(F(16) + 0.2))
for j in range(int(F(16) / 0.06)):
    G._place_mono(ytr, ks(74 + (j % 2) * 5 + j // 6, 0.08, 0.3 + 0.04 * j, 0.7, j % 3), 0.06 * j)
D(ytr, F(122), 0.3, 0.15, "'Now take a...' 122-138: a rising pluck tremolo building suspense")
# ---- THE BITE + THE SOUR FACE (138-219)
D(crunch(r_()), F(138), 0.85, 0.0, "THE BITE ON THE CUT 138: a crisp juicy crunch-squish (filtered noise bursts)")
for j in range(2): D(squish(r_(), 700 + 150 * j), F(141 + 3.5 * j), 0.35, (-0.1, 0.1)[j], "the chew 138-146 (two soft muffled squishes)" if j == 0 else None)
K(sour_motif(r_(), 1.0), F(149) - 0.11, 0.65, 0.0, "'SOUR!' ON 149 = THE SOUR SQUEEZE MOTIF (full: pickup into a bending-down shivering note)")
D(whump(r_()), F(149), 0.6, 0.0, "... + camera-kick whump")
ysh = np.zeros((2, ns(F(32) + 0.2))); s149 = 149 * 1600
for k in range(int(np.ceil(s149 / (SHIV / 2))), int(180 * 1600 / (SHIV / 2))):
    s_ = k * SHIV / 2; u = (s_ / 1600 - 149) / 31
    place(ysh, pan(ks(98 + (k % 2) * 2, 0.05, 1.0, 0.9, k % 3), 0.5 if k % 2 else -0.5), (s_ - s149) / SR, (1 - u) ** 1.2)
D(ysh, F(149), 0.28, 0.0, "the SOUR SHIVER 149-180: a fast trembling high pluck tremolo locked to cycSin(f, 6) (2 per shiver cycle)")
rsp = r_(); ysp = np.zeros((2, ns(1.1)))
for j in range(9): place(ysp, pan(tink(rsp, float(rsp.uniform(3000, 5200))), float(rsp.uniform(-0.7, 0.7))), F(1 + 3 * j) + float(rsp.uniform(0, 0.03)), 1 - 0.07 * j)
K(ysp, F(149), 0.3, 0.0, "the sour sparks 149-176 (tiny fizzy pings)")
D(bwoip(r_()), F(168), 0.4, 0.0, "the head pop 168-172 (a springy bwoip)")
for j, m in enumerate((79, 84)): K(mar(m, 0.55, 0.5), F(186 + 4 * j), 0.3, 0.15, "'Feel that?' the knowing look (a sly two-note marimba wink)" if j == 0 else None)
K(ting(r_(), 4700, 0.7), F(197), 0.25, 0.25, "the drool-drop glint ON 197 (tiny bright ting) ...")
D(plink(r_(), 1600), F(197), 0.3, 0.25, "... + a soft round plip")
K(sour_motif(r_(), 0.5), F(200), 0.3, 0.1, "... + the small sour motif echo")
# ---- THE INSIDE BUBBLE (219-395)
D(G.bloop(240, 820, 0.26, 1.0, 0.09, 0.2), F(219.5), 0.6, -0.35, "THE INSIDE BUBBLE pops open 219-225 (a soft bubbly bloop)")
for j, p_ in enumerate((-0.45, -0.25)): D(boop_q(440 + 90 * j), F(226 + 2.5 * j), 0.35, p_, "THE SALIVA PUMPS wake 226-230 (two cute rising 'boop?'s)" if j == 0 else None)
D(label(r_(), 600), F(233), 0.5, -0.3, "'SPIT GLANDS: ON' pop 233")
PUMP_RATE = [[226, 0], [233, 2], [250, 2.6], [259, 4], [274, 4]]
fg = np.arange(226, 274, 0.01); php = np.cumsum(k1(fg + 0.005, PUMP_RATE)) * 0.01 / FPS
lands = [float(np.interp(k_, php, fg)) for k_ in range(1, int(php[-1]) + 1)]
rb = r_()
for i_, fl in enumerate(lands):
    rr = float(k1(fl, PUMP_RATE)[0])
    S(blub(rb, 230 * (1 + 0.15 * (rr - 2) / 2)), F(fl), 0.4, -0.35 + 0.15 * (i_ % 2),
      f"PUMPING locked to pumpAt.ph: {len(lands)} wet BLUBs at frames {[round(x, 1) for x in lands]} (2 Hz -> 4 Hz, pitch rising) + droplet plinks" if i_ == 0 else None)
    D(plink(rb, float(rb.uniform(1500, 2400))), F(fl) + 0.05, 0.15, -0.3 + float(rb.uniform(-0.2, 0.2)))
D(add(nrm(G.switch_click(r_())), 0.6 * at(nrm(ting(r_(), 2637, 0.8)), 0.012)), F(259), 0.6, -0.3, "the 'ON' pill lights ON 259 (a bright switch click-ding) ...")
D(splish(r_()), F(259.5), 0.35, -0.35, "... + the pumps' burst")
D(G.bloop(820, 240, 0.22, 1.0, 0.07, 0.2)[::-1].copy(), F(268), 0.4, -0.35, "the bubble closes 268-274 (a soft reverse bloop)")
S(swell(r_(), F(18)), F(270), 0.22, 0.0, "the glide 270-288 (a soft swell)")
for j, fr_ in enumerate((292, 303)): D(blipglitch(r_(), 4), F(fr_), 0.35, 0.1, "the FLICKER 292-318: glitchy dotted blip-blip shimmer (+ a soft pop-in back)" if j == 0 else None)
for fr_ in (300, 316): D(popb(r_(), 760), F(fr_), 0.25, 0.1)
D(blipglitch(r_(), 2), F(336), 0.22, 0.1, "a tiny flicker 336-340")
ev(F(316), "THE BREATH 316-359: the groove thins, everything holds")
# ---- "Now": THE POOF + THE STRING LIGHTS (359-395)
D(add(nrm(puff_soft(r_(), 0.6, 500)), 0.5 * nrm(whump(r_()))), F(359), 0.8, 0.0, "'Now' 359: THE POOF (a big soft round filtered-noise poof) + camera kick whump ...")
ytl = np.zeros((2, ns(1.4))); rtl = r_()
for j in range(14):
    place(ytl, pan(ting(rtl, 2093 * 2 ** ((j % 7) / 12 * 2), 0.6), -0.8 + 0.12 * j), j * F(6) / 13, 0.6 + 0.03 * j)
K(ytl, F(359), 0.4, 0.0, "... + THE STRING LIGHTS pop on 359-365 (a quick rising ripple of tiny warm tinks) ...")
S(vmmm(0.5, True), F(360), 0.35, 0.0, "... into the warm electric HUM")
ysp2 = np.zeros((2, ns(0.8))); rsp2 = r_()
for j in range(8): place(ysp2, pan(tink(rsp2, float(rsp2.uniform(3200, 6000))), float(rsp2.uniform(-0.8, 0.8))), j * 0.07, 1 - 0.1 * j)
K(ysp2, F(362), 0.25, 0.0, "the poof's sparkly tail 362-378")
D(G.blip(900, 1300, 0.07, 1.0), F(361), 0.3, -0.2, "BEAN startled (a tiny 'bip!')")
for j, m in enumerate((74, 79)): D(ks(m, 0.3, 0.55, 0.7, j), F(370 + 5 * j), 0.28, -0.25, "looking up 368-386 (a questioning two-note pluck)" if j == 0 else None)
# ---- THE PHANTOM LEMON (395-553)
D(lp(G.boing(r_(), 260, 0.5), 2200), F(406), 0.3, 0.0, "'NO LEMON' 406: a cartoon BOING ...")
D(womp(r_()), F(410), 0.24, 0.0, "... + a deflating 'womp' (the empty palms)")
for j in range(int((421 - 411) / (BEAT_P / 2)) + 1):
    D(airpat(r_()), F(411 + j * BEAT_P / 2), 0.35, (-0.1, 0.1)[j % 2], "the pat 411-421 (soft hollow air-pats on the beat)" if j == 0 else None)
D(G.creak(0.3, r_(), 90, 150), F(417), 0.3, -0.45, "the peek under THE CRATE 417-433 (a wooden creak + a tiny 'hmm?' pluck, no voice)")
D(add(nrm(ks(67, 0.25, 0.6, 0.6, 1)), 0.8 * at(nrm(ks(71, 0.3, 0.6, 0.6, 2)), 0.12)), F(425), 0.3, -0.4)
D(popb(r_(), 520), F(431), 0.5, 0.3, "THE THOUGHT BUBBLE pops 431-437 (a soft round thought POP) ...")
K(chime(r_(), (88, 95, 100), 0.06, 1.0), F(432), 0.3, 0.3, "... + a dreamy bell chime")
for j, fr_ in enumerate((436, 447)): D(G.woodblock(r_(), 640 - 80 * j, 1.0, 0.18), F(fr_), 0.25, 0.0, "PAL's slow head-shake 432-456 (two slow dry wooden ticks; groove = bass only)" if j == 0 else None)
D(label(r_(), 560), F(439), 0.55, 0.3, "'JUST A WORD' pop 439 ...")
D(plink(r_(), 1700), F(439.5), 0.25, 0.1, "... + the drool glint plip")
D(add(nrm(G.bloop(200, 700, 0.22, 1.0, 0.07, 0.2)), 0.4 * at(nrm(G.bloop(500, 900, 0.1, 1.0, 0.03)), 0.08)), F(461), 0.55, 0.2, "THE BRAIN pops in 461-468 (a bouncy bloop)")
K(ting(r_(), 4400, 0.7), F(470), 0.3, 0.25, "glasses glint 470 (a bright ting)")
S(G.whoosh(F(12), r_(), F(11.5), 400, 4500, 0.7, 0.05, 0.4), F(476), 0.3, 0.0, "THE HOLOGRAM 476-488: a rising sci-fi shimmer swell (+ the music shimmer bed)")
ymb = np.zeros((2, ns(1.4))); rmb = r_()
for j in range(7): place(ymb, pan(puff_soft(rmb, 0.4, float(rmb.uniform(500, 900))), (-0.8, 0.8, -0.5, 0.5, -0.2, 0.2, 0.0)[j]), j * 0.025, 1 - 0.06 * j)
for j in range(8): place(ymb, pan(tink(rmb, 5200 * 2 ** (-j / 8)), 0.6 * np.sin(j)), 0.12 + 0.06 * j, 0.25)
D(ymb, F(489), 0.75, 0.0, "MIND-BLOWN 489-514: a big soft stereo burst of round poofs + a descending sparkle")
D(whump(r_()), F(493), 0.55, 0.0, "the camera kick 493")
K(ting(r_(), 4700, 0.6), F(522), 0.22, 0.2, "the drool glint ON 522 (a ting) ...")
K(sour_motif(r_(), 0.5), F(525), 0.28, 0.1, "... + the small sour motif echo")
t_e = tt(0.9); fe = m2f(76) * (1 + 0.05 * np.sin(TAU * 5 * t_e)) * np.geomspace(1, 0.94, len(t_e))
D(fades(np.sin(phase(fe)) * np.exp(-t_e / 0.4) + 0.3 * np.sin(2 * phase(fe)) * np.exp(-t_e / 0.15), 0.003, 0.08), F(528), 0.22, -0.2,
  "embarrassed 520-545 (a wobbly bendy pluck)")
D(G.whoosh(F(8), r_(), F(7.5), 1500, 6000, 0.7, 0.05, 0.5), F(541), 0.25, 0.0, "the hologram + the bubble out 541-549 (soft reverse shimmer + pop)")
D(rpop(r_(), 620), F(545), 0.3, 0.3)
# ---- THE ASK (553-634)
K(add(*[at(nrm(ks(m, 0.9, 0.6, 0.6, j)), 0.025 * j) for j, m in enumerate((55, 59, 62, 67, 71))]), F(554), 0.3, 0.0, "BEAN turns to the lens 553-562 (a warm pluck chord)")
D(add(nrm(popb(r_(), 560)), 0.3 * nrm(G.bloop(300, 900, 0.12, 1.0, 0.03))), F(567), 0.6, 0.0, "THE COMMENT BUBBLE pops 567-573 (a round pop) ...")
K(chime(r_(), (96, 100), 0.04, 0.6), F(573), 0.35, 0.1, "... + a tiny bright chime ON 'work' 573")
D(label(r_(), 680), F(600), 0.5, 0.0, "'TELL ME' + the chevron ON 601 (a pop)")
for j, fr_ in enumerate((603, 616.6)): D(hop_blip(880 + 60 * j), F(fr_), 0.25, 0.1, "the CHEVRON BLIPS from 603 (on each hop, ~2.2 Hz)" if j == 0 else None)
D(gulp_bloop(r_()), F(613), 0.55, 0.0, "THE GULP 613-626 (a cartoon round low pitch-dropping bloop, pure synth) ...")
D(popb(r_(), 640), F(616), 0.3, 0.1, "... + the gulp ring pop 616")
for j in range(2): D(rpop(r_(), 600 + 100 * j), F(628 + 3 * j), 0.28, (0.0, 0.15)[j], "bubble + chevron out 628-633 (two soft reverse pops)" if j == 0 else None)
# ---- THE LOOP (632-659)
ytk = np.zeros((2, ns(0.4))); rtk = r_()
for j in range(10): place(ytk, pan(tink(rtk, 3400 * 2 ** (-j / 14)), 0.8 - 0.16 * j), j * F(6) / 9, 0.7)
D(ytk, F(632), 0.25, 0.0, "the string lights switch off 632-638 (a descending ripple of tiny tiks) ...")
S(vmmm(0.3, False), F(632), 0.3, 0.0, "... the hum winds down")
D(add(nrm(lemon_pop(r_())), 0.4 * nrm(bwoip(r_(), 300, 900, 0.14))), F(636), 0.6, 0.0, "the lemon pops back 636-642 (a bright springy pop + sparkle)")
K(ting(r_(), 4186, 0.6), F(638), 0.22, 0.2)
S(swell(r_(), F(20), 300, 2600), F(639), 0.25, 0.0, "the glide / rise 634-659 (a soft swell into frame 0)")
K(sour_motif(r_(), 0.5), F(647), 0.18, -0.15, "the tiny sour tag before the loop 647")
ev(F(659) - 0.001, "THE LOOP 658 -> 0: no fade; market air + music circular, the marimba run lands on frame 0's hit")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "a": None, "s": (make_ir(0.5, 47, pre=0.006, hf=0.7), 0.06),
      "d": (make_ir(0.35, 47, pre=0.005, hf=0.7), 0.03), "h": (make_ir(0.45, 17, pre=0.01, hf=0.85), 0.04),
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

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.5)); SFX_T = float(os.environ.get("SFX_T", -22.5))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -32.0))
STING_REL = float(os.environ.get("STING_REL", -8.0)); CEIL = float(os.environ.get("CEIL", -2.0))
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
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-9.0 * duck) / 20))   # music -9 dB under every word (+ a 2.2 kHz carve)
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-7.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-8.0 * duck) / 20), 4.0)
mk = carve(sting_ * 10 ** ((-6.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
del BUS, hit, sting_
s = s + mk   # stem_sfx = room/dry sfx + sparkles
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), CEIL, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N) and mix.shape[1] == 1054400
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
if os.environ.get("STEMS", "1") == "1":
    for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("sparkles", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 138, "HOOK+CUT"), (138, 219, "SOUR"), (219, 316, "INSIDE"), (316, 359, "BREATH"), (359, 395, "POOF"),
                     (395, 553, "PHANTOM"), (553, 634, "ASK"), (634, 659, "LOOP")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:10s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
oth = np.stack([hp((m + s + hm + a)[c] * g_, 150) for c in range(2)]); vg = np.stack([hp(v[c] * g_, 150) for c in range(2)]); worst = []
for w_ in words:
    i0 = ns(w_["s"]); i1 = max(ns(w_["e"]), i0 + ns(0.05))
    rv = np.sqrt(np.mean(vg[:, i0:i1] ** 2)); ro = np.sqrt(np.mean(oth[:, i0:i1] ** 2))
    worst.append((20 * np.log10(rv / (ro + 1e-12)), w_["w"], round(w_["s"] * FPS)))
worst.sort(); print("voice-over-rest dB (worst 6):", [(round(d, 1), w, f) for d, w, f in worst[:6]])
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
