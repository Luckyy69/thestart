# Sound for "Pitbull" (PitbullShort): "EXILED TO ALASKA?!", 54.8667 s (1646 frames @ 30 fps), 48 kHz stereo, N = 2633600.
# Adapted from lemon-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy: no samples, no downloads, no voice
# cloning, no real recordings, NO HUMAN VOICE (real or synthesized) besides the narration: THE CROWD CHEER = shaped band-passed noise
# swells + synthesized claps, never voice-like; no formant / vowel synthesis; no real song, hook, chant, riff, jingle, film / TV / game cue).
# Cues keyed off /home/user/lookmatch/PITBULL_BRIEF.md (AUDIO + cue table), src/videos/pitbull/story.ts + ../voice/words.json.
# CUTS 0 / 186 / 487 / 607 / 814 / 983 / 1140 / 1214 / 1298 / 1425 / 1499 / 1646 (all hard, 3.5 ms gates).
# THE SCORE (ORIGINAL): an upbeat Latin-pop / reggaeton-flavoured PARTY GROOVE, 109.36 BPM, EXACTLY 100 beats per loop (beat b at
#   b * 26336 samples), frame 0 = a downbeat, C major, I-IV-vi-V per bar (C - F - Am - G), bar 24 = G7 -> frame 0's C (THE LOOP).
#   DEMBOW drums (round punchy kick on every beat, snappy synth clap on the 3-3-2 "a" + "and", shaker 16ths, rim tick), a deep round sub
#   bass bouncing with the dembow, bright SUPERSAW STABS (an original 2-bar riff), synth BRASS HITS, a steel-pan-like pluck melody
#   (original 4-bar phrase), icy FM-bell chimes + airy pads for the Alaska parts.
#   THE WORLDWIDE MOTIF: an original 4-note rising brass-stab figure (G-C-D-G, 16ths, the last held) + a whoosh.
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, pad, celesta, fm_bell, brass, sub_bass, cymbal)
from sfx_gen import mute_tpt
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1646
DUR = TOTAL / FPS; N = 2633600                 # 54.8667 s
assert TOTAL * SR // FPS == N == 2633600 and abs(DUR - 1646 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 100
assert N % NB == 0 and N // NB == 26336
BEAT_SAMPLES = N // NB
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
assert abs(BEAT_P - 16.46) < 1e-9 and abs(BPM - 109.36) < 0.01
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat (frame f = sample f * 1600)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261219 + 1646)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

def smooth(u): u = np.clip(u, 0, 1); return u * u * (3 - 2 * u)

# ---------------- sections: CUTS per the brief (all hard)
CUTS = [0, 186, 487, 607, 814, 983, 1140, 1214, 1298, 1425, 1499, 1646]
HARD = CUTS
LAST = len(HARD) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry, frame-0 hit, ambience, stings / motif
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
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("STING: " + name) if name else None)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def norm2(x): return x / (np.abs(x).max() + 1e-9)
def lpst(x, f, o=2): return np.stack([lp(x[c], f, o) for c in range(2)])

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (beat b = sample b * 26336, NOT rounded to frames)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]

# ============================ THE BAND (own synthesis) ============================
@lru_cache(maxsize=None)
def kick(v=1.0):
    """round punchy kick: sine with a fast pitch drop + a soft click, gently saturated"""
    r = rng(11); t = tt(0.5)
    f = 46 + 120 * np.exp(-t / 0.03) + 30 * np.exp(-t / 0.006)
    y = np.sin(phase(f)) * np.exp(-t / 0.2) * (1 - np.exp(-t / 0.0008))
    y += hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.0015) * 0.25
    return fades(np.tanh(1.6 * y) * v, 0.0002, 0.05)
@lru_cache(maxsize=None)
def clap(seed=0, v=1.0):
    """the snappy dembow synth snare / clap: 3 quick noise bursts + a tail + a little tonal body"""
    r = rng(300 + seed); n = ns(0.3); t = np.arange(n) / SR; y = np.zeros(n)
    for j, o in enumerate((0.0, 0.009, 0.019)):
        k = ns(o); L_ = ns(0.03); tl = np.arange(L_) / SR
        y[k:k + L_] += bp(r.standard_normal(L_), 1000, 6000, 2) * np.exp(-tl / 0.0035) * (0.8 + 0.1 * j)
    k = ns(0.02); tl = t[: n - k]
    y[k:] += bp(r.standard_normal(n - k), 1200, 7000, 1) * np.exp(-tl / 0.055) * 0.55
    y += np.sin(phase(205 * (1 + 0.15 * np.exp(-t / 0.01)))) * np.exp(-t / 0.035) * 0.45
    return fades(y * v, 0.0002, 0.03)
def shaker(r, g=1.0):
    t = tt(0.06); e = np.clip(t / 0.006, 0, 1) * np.exp(-np.maximum(t - 0.006, 0) / 0.014)
    return fades(bp(r.standard_normal(len(t)), 5000, 12000, 2) * e * g, 0.001, 0.01)
def rim(r, g=1.0):
    y = modal(0.08, [(1750, 1.0, 0.012), (2950, 0.45, 0.006), (520, 0.3, 0.01)], r)
    y += hp(r.standard_normal(len(y)), 3000) * np.exp(-tt(0.08) / 0.0012) * 0.6
    return fades(y * g, 0.0002, 0.02)
def hat(r, g=1.0, d=0.05): t = tt(d); return fades(hp(r.standard_normal(len(t)), 8000) * np.exp(-t / 0.01) * g, 0.0003, 0.01)
@lru_cache(maxsize=None)
def sub(m, d):
    return fades(sub_bass(m2f(m), d, 0.9, 0.05, 0.08), 0.001, 0.01)
@lru_cache(maxsize=None)
def ssaw(m, dur, vel=0.7, cut=4200.0, det=(-13, -5, 4, 12)):
    """a bright SUPERSAW-ish pluck (4 detuned band-limited saws, fast pluck envelope, stereo spread)"""
    f = m2f(m); r = rng(int(m * 13 + dur * 1000)); n = ns(dur + 0.08); t = np.arange(n) / SR
    out = np.zeros((2, n)); K_ = max(1, int(min(40, 7000 / f)))
    for j, dc in enumerate(det):
        ph = phase(f * 2 ** (dc / 1200) * np.ones(n)) + r.uniform(0, TAU)
        y = np.zeros(n)
        for k in range(1, K_ + 1): y += np.sin(k * ph) / k
        th = (np.linspace(-0.7, 0.7, len(det))[j] + 1) * np.pi / 4
        out[0] += y * np.cos(th); out[1] += y * np.sin(th)
    env = (1 - np.exp(-t / 0.002)) * (0.35 + 0.65 * np.exp(-t / 0.08)); d = ns(dur)
    env[d:] *= np.exp(-(t[d:] - dur) / 0.03)
    out = np.stack([peq(lp(out[c] * env, cut, 2), 2500, 2.5, 0.9) for c in range(2)])
    return fades(out * vel / (np.abs(out).max() + 1e-9), 0.0005, 0.02)
@lru_cache(maxsize=None)
def stab(chord, dur, vel=0.7):
    y = sum(ssaw(m, dur, 1.0) for m in chord); return y * vel / (np.abs(y).max() + 1e-9)
@lru_cache(maxsize=None)
def panpl(m, vel=0.6, dur=1.2):
    """a STEEL-PAN-like pluck: near-harmonic partials 1 / 2 / 3, a soft mallet tick, a tiny attack bend"""
    f = m2f(m); t = tt(dur); r = rng(int(m) * 7 + 3)
    bend = 1 + 0.008 * np.exp(-t / 0.02); ph = phase(f * bend)
    y = (np.sin(ph) * np.exp(-t / 0.55) + 0.55 * np.sin(2.0 * ph + 0.5) * np.exp(-t / 0.28)
         + 0.28 * np.sin(3.0 * ph + 1.0) * np.exp(-t / 0.12) + 0.12 * np.sin(4.02 * ph) * np.exp(-t / 0.05))
    y += bp(r.standard_normal(len(t)), 1500, 5000, 1) * np.exp(-t / 0.002) * 0.15
    y *= (1 - np.exp(-t / 0.0012)) * (1 + 0.15 * np.sin(TAU * 5.5 * t) * np.clip(t / 0.2, 0, 1))
    return fades(y * vel, 0.0003, 0.06)
@lru_cache(maxsize=None)
def bell(m, vel=0.5, dur=1.6):
    """the ICY CHIME: a glassy FM bell + a celesta body"""
    f = m2f(m)
    return fades(fm_bell(f, dur, vel, 3.5, 1.8, 0.08, 0.7) * 0.7 + celesta(f, vel, rng(int(m)), dur) * 0.5, 0.0005, 0.08)
@lru_cache(maxsize=None)
def pizz(m, vel=0.6):
    """a staccato pizzicato-like pluck (short decaying harmonic tone + a tiny pluck noise)"""
    f = m2f(m); t = tt(0.22); r = rng(int(m) + 900)
    y = sum(np.sin(k * TAU * f * t) * (0.8 ** k) * np.exp(-t * (14 + 10 * k)) for k in range(1, 7))
    y += bp(r.standard_normal(len(t)), 800, 4000, 1) * np.exp(-t / 0.003) * 0.2
    return fades(y * vel * (1 - np.exp(-t / 0.0015)), 0.0003, 0.04)
@lru_cache(maxsize=None)
def bstab(chord, dur=0.16, vel=0.85):
    """the bright synth BRASS HIT (additive brass 'stab' voices + a supersaw edge)"""
    y = np.zeros((2, ns(dur + 0.2)))
    for j, m in enumerate(chord):
        b = brass(m2f(m), dur, vel, rng(int(m) * 5 + j), "stab", scoop=-30, rel=0.07)
        place(y, pan(b, -0.4 + 0.8 * j / max(1, len(chord) - 1)), 0.0, 1.0)
    e = stab(tuple(chord), dur, 0.4); place(y, e, 0.0, 0.35)
    return y / (np.abs(y).max() + 1e-9) * vel

# ---------------- harmony: C - F - Am - G (1 bar each), bar 24 = G7 (into frame 0's C)
CH = {"C": (36, (60, 64, 67, 72)), "F": (41, (60, 65, 69, 72)), "Am": (33, (57, 60, 64, 69)), "G": (31, (59, 62, 67, 71)),
      "G7": (31, (59, 62, 65, 67))}
BARS = tuple(["C", "F", "Am", "G"][b % 4] for b in range(24)) + ("G7",)
def chord_at(b): return BARS[int(b // 4) % 25]

# ---------------- the sections (music modes)
MODES = [(0, "ice"), (133, "kick_in"), (186, "full"), (464, "thin"), (488, "full"), (575, "thin"), (607, "sneaky"), (814, "storm"),
         (957, "fanfare"), (983, "half"), (1060, "full"), (1214, "icy"), (1298, "party"), (1385, "break"), (1425, "key"), (1499, "hush"),
         (1546, "party"), (1612, "tail")]
LAYERS = ("kick", "clap", "shak", "rim", "bass", "stab", "pan", "bell", "pad", "half", "pizz", "storm", "brass")
TAB = {  # kick clap shak rim bass stab pan bell pad half pizz storm brass
    "ice":     (0.75, 0, 0.3, 0, 0.8, 0, 0, 1.0, 0.7, 0, 0, 1, 0),
    "kick_in": (1.0, 0.85, 0.8, 0.6, 1.0, 0.6, 0, 0.45, 0.35, 0, 0, 1, 0),
    "full":    (1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0, 0, 0, 0, 1, 0),
    "thin":    (1.0, 0.9, 0.6, 0.5, 1.0, 0, 0, 0, 0, 0, 0, 1, 0),
    "sneaky":  (0.85, 0.55, 0.7, 0.9, 0.85, 0, 0, 0, 0, 0, 1.0, 1, 0),
    "storm":   (1.0, 1.0, 1.1, 1.0, 1.0, 0.9, 0.7, 0, 0, 0, 0, 1, 0.3),
    "fanfare": (1.1, 1.0, 1.0, 1.0, 1.1, 1.0, 1.0, 0, 0, 0, 0, 1, 1.0),
    "half":    (0, 0, 0.35, 0, 0.9, 0.45, 0, 0, 0.55, 1.0, 0, 1, 0),
    "icy":     (0.4, 0, 0.25, 0, 0.45, 0, 0, 1.0, 1.0, 0, 0, 1, 0),
    "party":   (1.1, 1.1, 1.15, 1.0, 1.1, 1.1, 1.0, 0, 0, 0, 0, 1, 1.0),
    "break":   (0.6, 0.35, 0.8, 1.0, 0.8, 0.3, 0.45, 0, 0, 0, 0.6, 1, 0),
    "key":     (0.45, 0.25, 0.5, 0.4, 0.6, 0, 0, 0.9, 0.6, 0, 0, 1, 0),
    "hush":    (0, 0, 0, 0, 0, 0, 0, 0.22, 0.4, 0, 0, 1, 0),
    "tail":    (0.35, 0, 0.25, 0, 0.35, 0, 0, 1.0, 0.8, 0, 0, 1, 0),
}
SMW = ns(0.025)
def layer_env(name):
    j = LAYERS.index(name); g = np.zeros(N)
    edges = [a for a, _ in MODES] + [TOTAL]
    for (a, m), b in zip(MODES, edges[1:]): g[int(a * 1600):int(b * 1600)] = TAB[m][j]
    return ndimage.uniform_filter1d(g, SMW, mode="wrap")
L = {k: np.zeros((2, N)) for k in LAYERS}
r_kit = rng(77)
CLAPS = [clap(s) for s in range(4)]
for b in range(NB):
    name = chord_at(b); root, voic = CH[name]; u = b % 4; bar = b // 4
    # ---- DEMBOW: kick on every beat; clap on the 'a' of the pair's first beat (0.75) and the 'and' of its second (1.5) = 3-3-2
    C(L["kick"], kick(1.0 if u == 0 else 0.92), b, 1.0, 0.0)
    o = 0.75 if u % 2 == 0 else 0.5
    C(L["clap"], CLAPS[(b * 3 + int(o * 4)) % 4], b + o, 0.85, 0.08)
    for k in range(4):
        C(L["shak"], shaker(r_kit, (0.55 if k in (1, 3) else 0.3) * (1.2 if k == 2 else 1.0)), b + 0.25 * k + (0.02 if k % 2 else 0), 1.0, -0.45)
    if u in (1, 3): C(L["rim"], rim(r_kit, 0.5), b + 0.25, 1.0, 0.35)
    if u == 2: C(L["rim"], rim(r_kit, 0.35), b + 0.75, 1.0, 0.35)
    # ---- the SUB BASS: bounces with the dembow (root on the beat, root on the 'a', fifth / octave on the pair's 'and')
    if u % 2 == 0:
        for o, mm, d in ((0.0, root, 0.6), (0.75, root, 0.55), (1.5, root + (7 if u == 0 else 12), 0.4)):
            if bar == 24 and u == 2 and o == 1.5: mm = root + 11                 # the last bar walks up into frame 0's C
            C(L["bass"], sub(mm, round(d * BEAT_SEC, 4)), b + o, 1.0, 0.0)
    # ---- the HALF-TIME breakdown kit (kick on 1 + the 'and' of 2, clap on 3)
    if u == 0: C(L["half"], kick(0.95), b, 1.0); C(L["half"], kick(0.6), b + 1.5, 0.7)
    if u == 2: C(L["half"], CLAPS[2], b, 0.9, 0.05)
    # ---- the ICY CHIMES (glassy 8th-note bell arps over the chord, high)
    for k, o in enumerate((0.0, 0.5)):
        mm = voic[(b * 2 + k * 3 + bar) % 4] + 24 - (12 if (b * 2 + k) % 5 == 0 else 0)
        C(L["bell"], pan(bell(mm, 0.45 if k == 0 else 0.32, 1.4), 0.55 * np.sin(1.7 * b + k)), b + o, 1.0)
    # ---- the SNEAKY TIPTOE pizzicato (staccato 8ths, low chord tones, an original 1-bar walk)
    for o, idx, oc in ((0.0, 0, -12), (0.5, 2, -12), (1.5, 1, -12), (2.0, 3, -12), (3.0, 2, -12), (3.5, 0, 0)):
        if int(o) == u: C(L["pizz"], pizz(voic[idx] + oc, 0.6), bar * 4 + o, 1.0, -0.25 + 0.15 * idx)
# ---- the STABS: an original 2-bar supersaw riff
RIFF = [(0.0, 0.2), (0.75, 0.2), (1.5, 0.25), (2.5, 0.2), (3.25, 0.4), (4.5, 0.2), (5.5, 0.2), (6.0, 0.25), (6.75, 0.2), (7.5, 0.4)]
for bar in range(25):
    root, voic = CH[BARS[bar]]
    for o, d in RIFF:
        if (bar % 2) * 4 <= o < (bar % 2) * 4 + 4:
            C(L["stab"], stab(voic, round(d * BEAT_SEC, 3)), bar * 4 + o - (bar % 2) * 4, 0.9)
# ---- the PAN MELODY: an original 4-bar phrase (over C F Am G), repeated
PH = [(0.5, 76), (1.0, 79), (1.75, 79), (2.5, 81), (3.0, 79), (3.5, 76), (4.5, 77), (5.0, 81), (5.75, 84), (6.5, 81), (7.0, 77),
      (8.5, 76), (9.0, 72), (9.75, 76), (10.5, 81), (11.0, 79), (11.5, 76), (12.5, 74), (13.0, 79), (13.75, 83), (14.5, 79), (15.25, 74)]
for p0 in range(0, 96, 16):
    for o, mm in PH: C(L["pan"], panpl(mm, 0.6, 1.0), p0 + o, 1.0, 0.25)
# ---- the BRASS HITS in the party (bar accents: 1, the 'a' of 3, the 'and' of 4)
for bar in range(25):
    root, voic = CH[BARS[bar]]
    for o, d, v in ((0.0, 0.18, 0.9), (2.75, 0.12, 0.7), (3.5, 0.14, 0.75)):
        C(L["brass"], bstab(tuple(m + 12 for m in voic[:3]), d, v), bar * 4 + o, 1.0)
# ---- the AIRY PAD (per bar; icy, high)
for bar in range(25):
    root, voic = CH[BARS[bar]]
    C(L["pad"], pad([m2f(m + 12) for m in voic[1:]], 4 * BEAT_SEC, 0.6, rng(bar + 11), 0.3, 0.6, 2600, 9.0), bar * 4, 1.0)
# ---- THE VOTE STORM layer 814-957: ticking hats doubling (16ths -> 32nds), octave-up stabs, a clap roll into the fanfare
b0, b1 = fb(814), fb(957)
k = int(np.ceil(b0 * 4))
while k / 4 < b1:
    u_ = (k / 4 - b0) / (b1 - b0); C(L["storm"], hat(r_kit, 0.35 + 0.5 * u_), k / 4, 1.0, 0.5 * np.sin(k))
    if u_ > 0.45: C(L["storm"], hat(r_kit, 0.25 + 0.5 * u_), k / 4 + 0.125, 1.0, -0.5 * np.sin(k))
    k += 1
for bb in np.arange(np.ceil(fb(880) * 2) / 2, b1 - 0.25, 0.5):
    root, voic = CH[chord_at(bb)]; C(L["storm"], stab(tuple(m + 12 for m in voic), round(0.15 * BEAT_SEC, 3), 0.5), bb, 0.8)
for bb in np.arange(np.ceil(fb(925) * 4) / 4, fb(955), 0.25):
    u_ = (bb - fb(925)) / (fb(955) - fb(925)); C(L["storm"], CLAPS[int(bb * 4) % 4], bb, 0.3 + 0.6 * u_, 0.1)
    if u_ > 0.5: C(L["storm"], CLAPS[(int(bb * 4) + 1) % 4], bb + 0.125, 0.3 + 0.6 * u_, -0.1)
ev(0, f"MUSIC: THE PARTY GROOVE (ORIGINAL, C major C-F-Am-G per bar, bar 24 = G7 into frame 0's C, {BPM:.2f} BPM, 100 beats / loop, "
      "frame 0 = a downbeat): dembow kick + 3-3-2 synth clap + shaker 16ths + rim, sub bass bounce, supersaw stab riff, steel-pan melody, "
      "brass hits; icy FM-bell chimes + airy pads for Alaska")
for a, m in MODES: ev(F(a), f"MUSIC MODE {m}")
ev(F(814), "MUSIC: THE VOTE STORM 814-957: hats doubling 16ths -> 32nds, octave-up stabs from 880, a clap roll 925-955 into the fanfare")
# ---- the DRUM FILL into 'went' 158 (141-158): claps + toms rising
for j, bb in enumerate(np.arange(np.ceil(fb(141) * 4) / 4, fb(157.5), 0.25)):
    C(L["storm"], CLAPS[j % 4], bb, 0.35 + 0.05 * j, 0.3 * np.sin(j))
    tom = fades(np.sin(phase(np.geomspace(140 + 25 * j, 90 + 18 * j, ns(0.18)))) * np.exp(-tt(0.18) / 0.06), 0.0005, 0.02)
    C(L["storm"], pan(tom, -0.5 + 0.12 * j), bb, 0.4)
ev(F(141), "MUSIC: the DRUM FILL 141-158 (claps + rising toms) into 'went' 158")

# ============================ ENVELOPES + MUSIC BUS ============================
def env_fr(pts):
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
tN = np.arange(N) / SR
LEV = {"kick": -22.5, "clap": -27.5, "shak": -32.0, "rim": -33.0, "bass": -23.5, "stab": -27.5, "pan": -27.0, "bell": -27.5, "pad": -31.0,
       "half": -24.0, "pizz": -27.0, "storm": -24.0, "brass": -27.5}
GROOVE = np.zeros((2, N)); ICE = np.zeros((2, N))
for k_ in LAYERS:
    x = to_lufs(L[k_], LEV[k_]) * layer_env(k_)[None, :]
    if k_ in ("bell", "pad"): ICE += x
    else: GROOVE += x
    L[k_] = None
del L
# the crane-out filter sweep 60-96 (the low-passed groove opens up); the tail 1612-1646 cools (low-passed groove) into frame 0
wLP = ndimage.uniform_filter1d(env_fr([(0, 1), (60, 1), (96, 0), (1612, 0), (1636, 0.85), (1646, 1)]), SMW, mode="wrap")
GL = lpst(GROOVE, 700)
GROOVE = GROOVE * (1 - wLP)[None, :] + GL * wLP[None, :]
del GL
ev(F(60), "MUSIC: the CRANE-OUT filter sweep 60-96 (the low-passed groove opens up)")
MUS = GROOVE + ICE
del GROOVE, ICE
def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.012, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.7, 0.1, 5, 0.75)

# ============================ AMBIENCE (per place, cut with the shots) ============================
ra = rng(1646)
XL = ns(1.0); nB = N + XL
def circ(x, L_):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L_)
    y[..., :L_] = x[..., :L_] * np.sqrt(w_) + x[..., N:N + L_] * np.sqrt(1 - w_); return y
def lev(x, db): return to_lufs(x, -30 + db)
def noise_st(lo, hi, slope=0.8, mod=0.15, depth=0.3):
    y = np.zeros((2, nB))
    for c in range(2): y[c] = bp(colored(nB, ra, slope), lo, hi, 1) * (1 - depth + depth * smooth_noise(nB, ra, mod))
    return circ(norm2(y), XL)
tB = np.arange(nB) / SR
wind = circ(norm2(G.breeze(nB / SR + 0.1, ra, 1.0, 0.2, 700)[:, :nB]), XL)
hush = noise_st(3000, 9000, 0.4, 0.2, 0.3)
lapping = np.zeros((2, nB))
for c in range(2):
    sw = (np.sin(TAU * tB / 3.7 + c) * 0.5 + 0.5) ** 2
    lapping[c] = lp(colored(nB, ra, 1.0), 900, 2) * (0.25 + 0.75 * sw)
lapping = circ(norm2(lapping), XL)
warm = noise_st(200, 1400, 1.0, 0.1, 0.25)
room = noise_st(60, 500, 1.5, 0.05, 0.15)
waves = np.zeros((2, nB))
for c in range(2):
    sw = np.sin(np.pi * ((tB / 6.2 + 0.3 * c) % 1)) ** 3
    waves[c] = lp(colored(nB, ra, 0.8), 1600, 2) * (0.15 + 0.85 * sw)
waves = circ(norm2(waves), XL)
big = noise_st(60, 700, 1.2, 0.08, 0.2)
crowd = np.zeros((2, nB))
for c in range(2):
    crowd[c] = sum(bp(colored(nB, ra, 0.7), lo_, hi_, 1) * (0.55 + 0.45 * smooth_noise(nB, ra, 0.35)) * g_
                   for lo_, hi_, g_ in ((500, 1300, 1.0), (1100, 2800, 0.8), (2500, 6000, 0.45)))
crowd = circ(norm2(crowd), XL)
PLACE = {"isle": (0, 186), "map": (186, 487), "den": (487, 607), "map2": (607, 983), "miami": (983, 1140), "den2": (1140, 1214),
         "kodiak": (1214, 1298), "hangar": (1298, 1425), "town": (1425, 1499), "isle2": (1499, 1646)}
def mask(*names):
    g = np.zeros(N)
    for nm in names: a, b = PLACE[nm]; g[int(a * 1600):int(b * 1600)] = 1
    return g[None, :]
AMB = (lev(wind, -1) * mask("isle", "isle2", "kodiak") + lev(lapping, -4) * mask("isle", "isle2") + lev(hush, -10) * mask("isle", "isle2", "town")
       + lev(warm, -4) * mask("map", "map2") + lev(wind, -11) * mask("map", "map2")
       + lev(room, -3) * mask("den", "den2") + lev(lpst(wind, 600), -10) * mask("den", "den2")
       + lev(waves, -2) * mask("miami") + lev(lpst(wind, 900), -8) * mask("miami")
       + lev(big, -2) * mask("hangar") + lev(crowd, -8) * mask("hangar")
       + lev(wind, -4) * mask("town"))
del wind, hush, lapping, warm, room, waves, big, crowd
ev(0, "AMB: THE ISLE = cold wind + soft sea lapping + snow hush (CIRCULAR 1646 -> 0); MAP = warm air bed; DEN = cosy room tone + soft breeze; "
      "MIAMI = soft ocean waves + warm breeze; KODIAK = wind; HANGAR = big room tone + the crowd's shaped-noise cheer bed (never voices); "
      "TOWN = soft snowy wind (all cut with the shots)")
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
def label(r, f=600): return add(nrm(popb(r, f)), 0.3 * nrm(tik(r, 2600)))
def rpop(r, f=600): y = nrm(popb(r, f))[::-1].copy(); return fades(y, 0.02, 0.004)
def swell(r, d, f0=300, f1=2000): return G.whoosh(d, r, d * 0.88, f0, f1, 0.8, 0.05, 0.15)
def woosh(r, d, peak=None, f0=400, f1=3000, tail=0.15, air=0.3): return G.whoosh(d, r, d * 0.6 if peak is None else peak, f0, f1, 0.8, tail, air)
def bwoip(f0=220, f1=520, d=0.18):
    t = tt(d); f = np.geomspace(f0, f1, len(t)) * (1 + 0.1 * np.exp(-t / 0.06) * np.sin(TAU * 26 * t)); ph = phase(f)
    return fades((np.sin(ph) + 0.4 * np.sin(2 * ph)) * np.clip(t / 0.008, 0, 1) * np.exp(-t / 0.09), 0.002, 0.03)
def zwip(f0, f1, d, g=1.0):
    t = tt(d); f = np.geomspace(f0, f1, len(t)); ph = phase(f)
    return fades((np.sin(ph) + 0.25 * np.sin(2 * ph)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.8 * g, 0.003, 0.02)
def hop_blip(f=880, d=0.12):
    t = tt(d); f_ = f * (1 + 0.35 * np.sin(np.pi * t / d)); ph = phase(f_)
    return fades((np.sin(ph) + 0.15 * np.sin(2 * ph)) * np.sin(np.pi * t / d) ** 0.7, 0.003, 0.02)
def heart_blip(f=1500): return hop_blip(f, 0.07)
def sparkle(r, n=7, f0=3000, f1=7000, d=0.5, up=True):
    y = np.zeros(ns(d + 0.5))
    for j in range(n):
        u = j / max(1, n - 1); f = f0 * (f1 / f0) ** (u if up else 1 - u)
        G._place_mono(y, ting(r, f, 0.4) * (0.6 + 0.4 * r.uniform()), u * d)
    return fades(y, 0.001, 0.05)
def bblip(m, d=0.14, v=0.8):
    """a bright BRASS BLIP: a short stacked brass stab (root + fifth + octave)"""
    return bstab((m, m + 7, m + 12), d, v)
def wworld(size=1.0):
    """THE WORLDWIDE MOTIF: an original rising 4-note brass-stab figure G-C-D-G (16ths, the last held)"""
    s16 = BEAT_SEC / 4; y = np.zeros((2, ns(1.6)))
    for j, m in enumerate((67, 72, 74, 79)):
        d = 0.09 if j < 3 else (0.55 if size >= 1 else 0.3)
        ch = (m, m + 4, m + 7) if j == 3 else (m, m + 12)
        if size >= 1: ch = tuple(sorted(set(ch + (m - 12,))))
        place(y, bstab(ch, d, 0.75 + 0.07 * j), j * s16, 1.0)
        if size >= 1: place(y, stab((m, m + 12), d, 0.5), j * s16, 0.3)
    return y / np.abs(y).max()
def crash(r, d=1.6): return cymbal(0.9, r, d, 1.1)
def confetti(r, n=14, d=0.6):
    y = np.zeros(ns(d + 0.2))
    for j in range(n): G._place_mono(y, popb(r, float(r.uniform(900, 2200))) * float(r.uniform(0.3, 0.8)), float(r.uniform(0, d)) ** 1.2)
    cr = G.crackle(r, d, 90, (3000, 9000), [(0, 1), (0.5, 0.6), (1, 0)], 0.25); y[:len(cr)] += cr
    return fades(y, 0.0005, 0.05)
def cheer(r, d=2.2, peak=0.35, people=30, g_claps=0.7):
    """the CROWD CHEER: shaped band-passed noise swells (never voices) + synthesized claps"""
    n = ns(d); t = np.arange(n) / SR; out = np.zeros((2, n))
    env = np.where(t < peak, (t / peak) ** 1.5, np.exp(-(t - peak) / (d * 0.4)))
    for c in range(2):
        z = sum(bp(colored(n, r, 0.6), lo_, hi_, 1) * (0.7 + 0.3 * smooth_noise(n, r, 2.0)) * g_
                for lo_, hi_, g_ in ((600, 1500, 1.0), (1300, 3200, 0.7), (3000, 7000, 0.35)))
        out[c] = nrm(z) * env
    cl = G.applause(d, r, people); cl = cl / (np.abs(cl).max() + 1e-9)
    return fades(out + g_claps * cl * np.minimum(1, env * 1.5)[None, :], 0.01, 0.1)
def kick_hit(r): return add(nrm(kick(1.0)), 0.5 * nrm(lp(thump(r, 120, 45, 1.0, 0.4, 0.1), 300)))
def buzz(d=0.3):
    t = tt(d); ph = phase(150 * (1 + 0.01 * np.sin(TAU * 31 * t)))
    y = np.tanh(3 * np.sin(ph)) * (0.6 + 0.4 * np.abs(np.sin(TAU * 18 * t)))
    y = bp(y, 120, 3000, 1)
    return fades(y * np.clip(t / 0.01, 0, 1) * np.clip((d - t) / 0.03, 0, 1), 0.002, 0.02)
def wah_pluck(m=55, d=0.5):
    t = tt(d); f = m2f(m); ph = TAU * f * t
    y = sum(np.sin(k * ph) / k for k in range(1, 30)) * np.exp(-t / 0.25) * (1 - np.exp(-t / 0.002))
    fc = 400 + 1800 * np.sin(np.pi * np.clip(t / 0.3, 0, 1))
    z = shape(y, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc)[None, :]) / 0.4) ** 2), 1024, 128)
    return fades(z[:len(t)], 0.001, 0.05)
def flutter(r, d, rate=28, lo=900, hi=5000):
    t = tt(d); am = 0.5 + 0.4 * np.sign(np.sin(TAU * rate * t))
    return fades(bp(r.standard_normal(len(t)), lo, hi, 1) * am * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.7, 0.005, 0.03)
def jingle(r, d=0.25, n=9):
    y = np.zeros(ns(d + 0.5))
    for j in range(n):
        f = float(r.choice([2637, 3136, 3520, 2960])) * float(r.uniform(0.98, 1.02))
        b_ = modal(0.4, [(f, 1.0, 0.12), (f * 2.41, 0.5, 0.05), (f * 3.9, 0.25, 0.02)], r)
        G._place_mono(y, b_ * float(r.uniform(0.4, 1.0)), float(r.uniform(0, d)))
    return fades(y, 0.0005, 0.05)
def stamp(r):
    """the rubber-stamp THWACK: a heavy low slap + sub + a papery snap"""
    t = tt(0.6)
    y = np.sin(phase(np.geomspace(130, 42, len(t)))) * np.exp(-t / 0.12) * 1.0
    y += bp(r.standard_normal(len(t)), 300, 3500, 2) * np.exp(-t / 0.012) * 0.9
    y += hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.002) * 0.5
    return fades(np.tanh(1.5 * y), 0.0002, 0.08)
def snow_crunch(r):
    y = np.zeros(ns(0.3))
    for j in range(6):
        tq = tt(0.03); G._place_mono(y, bp(r.standard_normal(len(tq)), 1500, 6000, 2) * np.exp(-tq / 0.006) * (1 - 0.1 * j), 0.015 * j + float(r.uniform(0, 0.005)))
    return fades(y, 0.0003, 0.03)
def splash(r):
    y = np.zeros(ns(0.7)); t = tt(0.25)
    G._place_mono(y, bp(r.standard_normal(len(t)), 600, 6000, 1) * np.exp(-t / 0.06) * 0.8, 0.0)
    for j in range(8): G._place_mono(y, hop_blip(float(r.uniform(1100, 2400)), 0.06) * float(r.uniform(0.2, 0.5)), 0.02 + float(r.uniform(0, 0.35)))
    return fades(y, 0.002, 0.06)
def riser(r, d, f0=200, f1=3000):
    """a suspense RISER: a rising noise sweep + a rising sine glide"""
    t = tt(d); u = t / d
    z = G.whoosh(d, r, d * 0.97, f0, f1, 0.6, 0.03, 0.3)
    s_ = np.sin(phase(f0 * 1.5 * (f1 / f0 / 2) ** u)) * u ** 2 * 0.3
    n = min(len(z), len(s_))
    return fades(nrm(z[:n]) * 0.8 + s_[:n], 0.01, 0.01)
def thud_big(r):
    t = tt(0.8)
    y = np.sin(phase(np.geomspace(90, 32, len(t)))) * np.exp(-t / 0.18) + lp(r.standard_normal(len(t)), 400) * np.exp(-t / 0.04) * 0.8
    return fades(np.tanh(1.4 * y), 0.0003, 0.1)
def engine2(d, r):
    """the two-prop PLANE drone: a buzzy engine with blade AM, doppler down, then winding down after touchdown"""
    n = ns(d); t = np.arange(n) / SR; fr_ = 1214 + t * FPS
    pitch = np.interp(fr_, [1214, 1249, 1260, 1290, 1298], [1.06, 1.0, 0.95, 0.62, 0.6])
    lvl = np.interp(fr_, [1214, 1230, 1249, 1262, 1290, 1298], [0.35, 0.7, 1.0, 0.8, 0.25, 0.2])
    out = np.zeros((2, n))
    for c, dt in ((0, -0.004), (1, 0.004)):
        ph = phase(82 * pitch * (1 + dt)); y = sum(np.sin(k * ph + k) / k ** 1.2 for k in range(1, 14))
        am = 0.7 + 0.3 * np.sin(phase(27 * pitch * (1 + 2 * dt)))
        y = lp(y * am, 1800) + 0.2 * bp(colored(n, r, 1.0), 300, 2000, 1)
        out[c] = y * lvl
    pp = np.interp(fr_, [1214, 1249], [0.8, 0.0])
    th = (pp + 1) * np.pi / 4
    mono = out.mean(0); return fades(np.stack([mono * np.cos(th), mono * np.sin(th)]) * np.sqrt(2), 0.05, 0.05)
def clunk_hiss(r):
    y = add(nrm(G.woodblock(r, 260, 1.0, 0.2)) * 0.8, 0.6 * at(nrm(hp(r.standard_normal(ns(0.35)), 2500) * np.exp(-tt(0.35) / 0.12)), 0.05))
    return fades(lp(y, 6000), 0.0005, 0.05)
def huh_horn(r):
    a = mute_tpt(m2f(62), 0.12, 0.7, r); b = mute_tpt(m2f(67), 0.22, 0.75, r, fall=-0.5)
    return add(nrm(a), at(nrm(b), 0.17))
def hit0(r):
    """THE FRAME-0 HIT: brass stab + kick + sub + CURSOR CLICK + landing 'drop' thump + a sparkly icy chime"""
    y = np.zeros((2, ns(1.6)))
    place(y, bstab((60, 64, 67, 72), 0.22, 1.0), 0.0, 0.55)
    place(y, pan(nrm(kick(1.0)), 0.0), 0.0, 0.6)
    place(y, pan(nrm(sub(36, 0.5)), 0.0), 0.0, 0.45)
    place(y, pan(nrm(G.switch_click(r)), 0.1), 0.0, 0.35)
    place(y, pan(nrm(lp(thump(r, 150, 48, 1.0, 0.35, 0.07), 500)), 0.0), 0.004, 0.5)
    place(y, pan(nrm(add(nrm(bell(96, 0.6, 1.0)), 0.6 * at(nrm(bell(103, 0.5, 0.9)), 0.03))), 0.25), 0.002, 0.25)
    return fades(y / np.abs(y).max(), 0.0002, 0.2)

# ---- THE FRAME-0 HIT + the hook (0-186)
H(hit0(r_()), 0.0, 1.0, 0.0, "THE FRAME-0 HIT: brass stab + kick + sub + CURSOR CLICK + landing drop thump + icy chime (peak < 40 ms)")
D(zwip(500, 1500, F(28), 1.0), F(2), 0.2, 0.15, "the cursor rising away 0-30 (a soft rising 'zwip')")
K(bblip(79, 0.12, 0.9), F(29), 0.55, 0.0, "ALASKA?! punch 29 (a bright brass blip)")
S(swell(r_(), F(36), 250, 3000), F(58), 0.35, 0.0, "the CRANE out 60-96 (a big airy whoosh)")
D(add(nrm(bwoip(300, 520, 0.16)), 0.9 * at(nrm(bwoip(260, 440, 0.18)), 0.2)), F(76), 0.32, -0.15, "the SHRUG 74-106 (a playful 'bwoop-bwoop')")
D(add(nrm(G.boing(r_(), 220, 0.5)) * 0.5, nrm(zwip(300, 900, 0.3))), F(128), 0.3, 0.0, "he stands 128-146 (a springy rise)")
D(label(r_(), 640), F(158), 0.55, 0.0, "'HE WENT.' pop 158")
K(wworld(0.5), F(158), 0.6, 0.0, "the WORLDWIDE motif (small) ON 'went' 158")
K(sparkle(r_(), 6, 3500, 7500, 0.35), F(160), 0.3, 0.25, "ta-da sparkle")
# ---- THE CONTEST (186-487)
S(woosh(r_(), F(22), F(12), 2400, 600), F(186), 0.4, 0.0, "the descent over the map 186-206 (a whoosh)")
K(bblip(72, 0.14, 0.85), F(209), 0.45, 0.0, "'SUMMER 2012' pop 209 (a sunny brass blip)")
D(label(r_(), 620), F(209), 0.4, 0.0)
for i in range(16):
    D(popb(r_(), 520 * 2 ** (i / 16)), F(261 + 2.5 * i), 0.28, -0.7 + 1.4 * ((i * 7) % 16) / 15, "STORE PINS pop 261-300 (16 bubbly pops rising in pitch)" if i == 0 else None)
for i in range(16):
    D(tik(r_(), 2600 + 90 * ((i * 5) % 16)), F(318 + 0.5 * i), 0.18, -0.7 + 1.4 * ((i * 7) % 16) / 15, "the COUNTERS pop ON 'contest' 318-326 (a cascade of dings)" if i == 0 else None)
rt = r_(); tf = 356.0; j = 0
while tf < 436:
    u = (tf - 356) / 80
    D(tik(rt, 3000 + 600 * u), F(tf), 0.1 + 0.06 * u, float(rt.uniform(-0.6, 0.6)), "digits ROLL 356-436 (counter ticks accelerating + heart blips)" if j == 0 else None)
    if j % 3 == 1: D(heart_blip(1300 + 500 * u), F(tf + 1), 0.08, float(rt.uniform(-0.6, 0.6)))
    tf += 3.0 - 2.0 * u; j += 1
D(label(r_(), 600), F(413), 0.5, 0.0, "'MOST LIKES WINS' pop 413")
S(add(nrm(woosh(r_(), F(8), F(5), 800, 4000)), 0.4 * nrm(G.flap(r_(), 0.1, 1.0))), F(434), 0.4, 0.0, "THE PRIZE CARD spin-in 434-441 (a whoosh-flip)")
K(add(nrm(ting(r_(), 3136, 1.0)), 0.6 * at(nrm(ting(r_(), 4186, 0.8)), 0.07)), F(446), 0.3, 0.1, "a shiny 'ta-ding' ON 'Pitbull.' 446 ...")
K(bblip(72, 0.16, 0.9), F(446), 0.45, 0.0, "... + a brass hit")
# ---- THE SNEAKY IDEA (487-607)
S(swell(r_(), F(18), 200, 1200), F(487), 0.18, 0.0, "the push-in 487-505 (soft swell)")
y = np.zeros(ns(1.2))
for j, m in enumerate((43, 45, 47, 48)): G._place_mono(y, pizz(m, 0.8), j * BEAT_SEC / 2)
D(y, F(537), 0.35, -0.1, "the sneaky grin 537-552 (a sneaky low pizzicato walk)")
D(popb(r_(), 700), F(541), 0.4, 0.0, "THE LIGHTBULB pops 541 ...")
K(add(nrm(G.ding(r_(), 1568, 1.0, 1.4)), 0.4 * nrm(fades(np.sin(TAU * 120 * tt(0.9)) * np.exp(-tt(0.9) / 0.4), 0.02, 0.1))), F(544), 0.45, 0.1,
  "... + 'DING!' ON 544 (a bright bell ding + a warm hum)")
D(label(r_(), 580), F(556), 0.5, 0.0, "'SNEAKY IDEA' pop 556")
D(G.boing(r_(), 330, 0.3), F(577), 0.2, -0.2, "brow wiggle 575-600 (two tiny 'boing' plucks)")
D(G.boing(r_(), 390, 0.3), F(589), 0.2, 0.2)
# ---- THE FARTHEST STORE (607-814)
y = add(nrm(G.whoosh(F(40), r_(), F(30), 300, 3800, 0.7, 0.2, 0.4)), 0.3 * nrm(zwip(900, 450, F(40))))
S(y, F(650), 0.45, 0.0, "THE ZOOM OUT 650-690 (a long rising 'whoooosh' + doppler + filter sweep: 'waaay out')")
for i in range(12):
    D(hop_blip(1100 + 40 * i, 0.06), F(668 + 3 * i), 0.15, -0.5 + i / 11, "THE DOTTED PATH 668-704 (a hopping run of tiny pips over the sea)" if i == 0 else None)
H(add(nrm(thud_big(r_())), 0.5 * nrm(snow_crunch(r_()))), F(714), 0.75, 0.0, "THE KODIAK PIN SLAM ON 714 (a heavy island THUD + snowy crunch)")
K(bblip(67, 0.16, 0.95), F(714), 0.45, 0.0, "... + brass hit; 'KODIAK, ALASKA' pop")
D(label(r_(), 560), F(716), 0.35, 0.1)
S(swell(r_(), F(16), 300, 1800), F(768), 0.22, 0.0, "the push 768-784 (soft whoosh)")
K(add(nrm(bblip(72, 0.1, 0.8)[0]), at(nrm(bblip(79, 0.2, 0.9)[0]), 0.12)), F(786), 0.45, 0.0, "'AN ISLAND!' pop 786 (a bright 'ta-da' brass) ...")
D(splash(r_()), F(786), 0.3, 0.15, "... + a sea splash (no seagulls)")
D(label(r_(), 620), F(786), 0.35, 0.0)
# ---- THE VOTE STORM (814-983)
rb = r_(); y = np.zeros((2, ns(F(134))))
place(y, G.breeze(F(134), rb, 1.0, 0.8, 2500)[:, :y.shape[1]] * np.interp(tt(F(134)), [0, F(12), F(120), F(134)], [0, 1, 1, 0])[None, :y.shape[1]], 0.0, 1.0)
y = y / np.abs(y).max() * 0.6
tf = 814.0
while tf < 946:
    rate = np.interp(tf, [814, 903, 934], [6, 24, 24]) / 6.0
    kk_ = np.interp(tf, [814, 826, 934, 948], [0, 1, 1, 0])
    place(y, pan(heart_blip(float(rb.uniform(1200, 2600))), float(rb.uniform(-0.8, 0.8))), F(tf - 814), 0.25 * kk_)
    tf += 1.6 / rate * float(rb.uniform(0.6, 1.4))
S(y, F(814), 0.45, 0.0, "THE HEART BLIZZARD 814-948 (a swirling airy whoosh bed full of tiny heart blips, density following blizzardAt.rate)")
D(label(r_(), 640), F(830), 0.5, 0.0, "'TENS OF THOUSANDS' pop 830")
tf = 816.0; j = 0
while tf < 903:
    u = (tf - 816) / 87
    D(tik(rb, 2800 + 1400 * u), F(tf), 0.08 + 0.08 * u, float(rb.uniform(-0.5, 0.5)), "COUNTER TICKS rising to a FRENZY 816-903" if j == 0 else None)
    tf += 3.2 - 2.4 * u; j += 1
S(riser(r_(), F(87), 250, 2600), F(816), 0.16, 0.0, "... + a rising riser 816-903")
for i in range(3): D(popb(r_(), 600 + 120 * i), F(860 + 3 * i), 0.3, -0.3 + 0.3 * i, "THE RACE pops 860-866" if i == 0 else None)
S(add(nrm(woosh(r_(), F(10), F(7), 600, 4500, 0.08, 0.5)), 0.5 * at(nrm(G.switch_click(r_())), F(7))), F(896), 0.45, 0.4,
  "Kodiak overtakes ON 903 (a 'zoom-past' whoosh + a swap click)")
K(sparkle(r_(), 8, 1500, 6000, F(7)), F(943), 0.3, 0.0, "THE TROPHY pops 943-950 (a rising sparkle)")
K(wworld(1.0), F(957), 1.0, 0.0, "THE TROPHY FANFARE ON 'won.' 957: the WORLDWIDE motif FULL + brass")
S(woosh(r_(), F(8), F(7.5), 500, 3500), F(950), 0.3, 0.0, "... the motif's whoosh in")
D(crash(r_()), F(957), 0.4, 0.15, "... + a cymbal-like noise crash")
D(confetti(r_()), F(957), 0.3, 0.0, "... + confetti pops")
H(kick_hit(r_()), F(957), 0.45, 0.0, "camera kick 957")
# ---- THE TWIST (983-1140)
D(buzz(0.28), F(984), 0.45, 0.2, "PHONE BUZZ ON 984 + 996 (a synthesized vibrating buzz, two pulses)")
D(buzz(0.28), F(996), 0.45, 0.2)
S(woosh(r_(), F(8), F(2), 4500, 900, 0.1, 0.6), F(1003), 0.35, 0.0, "THE SHADES SLIDE 1003-1010 (a cool descending 'shhwip') ...")
K(wah_pluck(55, 0.55), F(1010), 0.4, -0.1, "... + a wah-pluck ON 'mad.' 1010")
y = np.zeros((2, ns(1.2)))
for j, m in enumerate((60, 64, 67)): place(y, pan(brass(m2f(m), 0.7, 0.5, rng(j + 1), "soft", scoop=-10, rel=0.3), -0.3 + 0.3 * j), 0.0, 1.0)
S(y, F(1024), 0.25, 0.0, "the grin (a warm brass swell)")
y = np.zeros((2, ns(0.8)))
for j, m in enumerate((55, 60, 64, 67, 72)): place(y, bstab((m, m + 12), 0.08, 0.6 + 0.08 * j), j * F(12) / 5, 1.0)
K(y, F(1048), 0.45, 0.0, "'bring it on' palms 1048-1060 (a brass rise ...)")
K(bstab((60, 64, 67, 72), 0.2, 1.0), F(1060), 0.55, 0.0, "... into the full groove ON 'anywhere' 1060")
D(label(r_(), 620), F(1060), 0.45, 0.0, "'ANYWHERE FOR MY FANS' pop 1060")
D(add(nrm(G.page(r_(), 1.0)), 0.4 * nrm(popb(r_(), 900))), F(1121), 0.3, 0.15, "the ticket pops into his mitten 1120-1126 (a paper 'flick')")
S(add(nrm(woosh(r_(), F(9), F(3), 1200, 5000, 0.08, 0.6)), 0.4 * nrm(flutter(r_(), F(9)))), F(1130), 0.4, 0.75, "the TOSS 1130-1137 (a paper-plane 'fwip' off screen-right)")
# ---- THE INVITATION (1140-1214)
y = flutter(r_(), F(28), 32, 1000, 5500); tq = tt(F(28))[:len(y)]; th = (np.interp(tq, [0, F(28)], [-0.85, 0.0]) + 1) * np.pi / 4
dop = np.interp(tq, [0, F(10), F(18), F(28)], [0.6, 1.0, 0.7, 0.4])
S(np.stack([y * dop * np.cos(th), y * dop * np.sin(th)]) * np.sqrt(2), F(1140), 0.4, 0.0, "the PAPER PLANE swoops in 1140-1168 (paper flutter panned left -> centre, the loop-de-loop arc)")
S(woosh(r_(), F(12), F(6), 700, 3000), F(1150), 0.2, -0.2)
D(G.boing(r_(), 260, 0.5), F(1150), 0.3, 0.1, "the writer SURPRISED 1150 (a 'boing!')")
D(add(nrm(G.flap(r_(), 0.08, 1.0, 400, 2500)), 0.5 * nrm(lp(thump(r_(), 300, 160, 1.0, 0.08, 0.02), 1500))), F(1166), 0.3, 0.0, "the catch 1166 (a soft paper 'tuk')")
K(add(nrm(bblip(72, 0.1, 0.8)[0]), at(nrm(bblip(76, 0.18, 0.85)[0]), 0.1)), F(1175), 0.4, 0.0, "'COME ALONG!' pop 1175 (a happy brass blip)")
D(label(r_(), 600), F(1175), 0.35, 0.0)
# ---- THE LANDING (1214-1298)
S(engine2(F(84), r_()), F(1214), 0.55, 0.0, "the PLANE's two-prop engine drone approaching from the right (doppler), winding down 1249-1290")
D(label(r_(), 620), F(1221), 0.45, 0.0, "'JULY 30, 2012' pop 1221")
D(add(nrm(zwip(2600, 1800, 0.12)) * 0.6, nrm(G.flap(r_(), 0.1, 1.0, 1500, 6000)) * 0.4), F(1249), 0.35, 0.2, "TOUCHDOWN ON 'landed' 1249 (a tyre chirp ...)")
S(add(nrm(lp(thump(r_(), 110, 45, 1.0, 0.4, 0.1), 400)), 0.6 * nrm(lp(colored(ns(0.5), r_(), 0.8), 2500) * np.exp(-tt(0.5) / 0.12))), F(1250), 0.45, 0.1, "... + a soft snow-puff whump")
D(clunk_hiss(r_()), F(1276), 0.35, 0.1, "the door opens 1276-1284 (a soft 'clunk-hiss')")
K(bblip(67, 0.14, 0.75), F(1284), 0.35, 0.0, "Pitbull's greeting 1284 (a warm brass blip)")
# ---- THE SHOW + THE CARE PACKAGE (1298-1425)
H(kick_hit(r_()), F(1298), 0.4, 0.0, "THE FULL PARTY explodes ON the cut 1298 (a downbeat kick)")
K(bstab((60, 64, 67, 72), 0.25, 1.0), F(1298), 0.5, 0.0, "... + a brass hit")
S(cheer(r_(), 4.0, 0.3, 36, 0.7), F(1298), 0.32, 0.0, "the CROWD CHEER (shaped noise swells + synthesized claps; NEVER voices)")
S(cheer(r_(), 2.6, 0.3, 30, 0.8), F(1322), 0.28, 0.0, "a cheer swell ON 'Coast' 1322")
D(label(r_(), 640), F(1322), 0.45, 0.0, "'COAST GUARD SHOW' pop 1322 ...")
D(confetti(r_(), 16, 0.7), F(1322), 0.3, 0.0, "... + a confetti burst")
S(woosh(r_(), F(18), F(12), 300, 2000), F(1352), 0.25, 0.0, "the glide to the table 1352-1370 (a whoosh)")
D(add(nrm(G.flap(r_(), 0.12, 1.0, 300, 3000)), 0.7 * nrm(popb(r_(), 380))), F(1372), 0.45, 0.0, "the PACKAGE pops open ON 1372 (a cardboard 'pop!' ...)")
D(G.flap(r_(), 0.1, 1.0, 1500, 7000), F(1374), 0.2, 0.2, "... + a ribbon flip")
D(G.bloop(420, 900, 0.16, 1.0, 0.05, 0.2), F(1376), 0.35, -0.15, "the BEAR pops up 1374-1380 (a cute 'boop!')")
D(zwip(400, 1300, F(7)), F(1384), 0.25, 0.1, "the CAN rises 1384-1390 (a rising 'zwoop')")
D(label(r_(), 660), F(1390), 0.5, 0.0, "'BEAR REPELLENT!' pop 1390")
for j, f_ in enumerate((1392, 1399, 1406, 1413, 1419)):
    D(jingle(r_(), 0.2, 8 - j), F(f_), 0.35 * (1 - 0.12 * j), 0.15 * (-1) ** j, "the BELLS JINGLE ON 1392 + re-jingles to 1420 (little round synthesized bells)" if j == 0 else None)
K(huh_horn(r_()), F(1400), 0.3, -0.2, "mock-surprise (a comic 'huh?' two-note muted horn, never a voice)")
# ---- THE KEY (1425-1499)
y = np.zeros((2, ns(1.4)))
for j, m in enumerate((72, 76, 79, 84)): place(y, pan(brass(m2f(m), 0.9, 0.45, rng(40 + j), "soft", scoop=-6, rel=0.4), -0.3 + 0.2 * j), 0.0, 1.0)
S(y, F(1430), 0.25, 0.0, "the mayor presents the key (a golden swell)")
y = np.zeros((2, ns(1.6)))
for j, m in enumerate((84, 88, 91, 96, 100, 103)): place(y, pan(fm_bell(m2f(m), 1.0, 0.7, 2.0, 2.5, 0.08, 0.5), -0.5 + 0.2 * j), 0.025 * j, 1.0)
place(y, pan(nrm(woosh(r_(), 0.25, 0.08, 3000, 9000, 0.05, 0.6)), 0.0), 0.0, 0.5)
K(y, F(1456), 0.45, 0.15, "the KEY 'SHING' ON 'key' 1456 (a bright golden sweep of FM bells)")
K(wworld(0.5), F(1456), 0.4, -0.1, "... + the WORLDWIDE motif (small, golden)")
D(label(r_(), 620), F(1458), 0.35, 0.0, "'KEY TO THE CITY' pop")
cl = G.applause(F(36), r_(), 18); cl = cl * np.interp(tt(F(36))[:cl.shape[1]], [0, 0.15, F(30), F(36)], [0, 1, 0.8, 0])[None, :]
S(cl, F(1460), 0.35, 0.0, "the CLAPS 1460-1494 (synthesized claps)")
# ---- THE PAYOFF + THE LOOP (1499-1646)
D(label(r_(), 520), F(1505), 0.45, 0.0, "'EXILED?' pop 1505 ...")
S(riser(r_(), F(44), 150, 2400), F(1499), 0.35, 0.0, "... over a suspense riser 1499-1543 (near-silence + wind)")
H(stamp(r_()), F(1543), 0.55, 0.0, "THE 'NOPE.' STAMP ON 1543 (a heavy rubber-stamp THWACK + camera kick) ...")
H(kick_hit(r_()), F(1543), 0.4, 0.0)
K(bstab((60, 64, 67, 72), 0.22, 1.0), F(1543), 0.45, 0.0, "... dropping back into the FULL PARTY groove")
D(add(nrm(tik(r_(), 2400)), 0.8 * at(nrm(tik(r_(), 2800)), 0.11)), F(1545), 0.25, 0.1, "the cool head-shake 1541-1558 (a slick double 'tick')")
y = add(nrm(G.whoosh(F(23), r_(), F(21), 250, 3000, 0.8, 0.1, 0.3)), 0.4 * nrm(sparkle(r_(), 10, 2500, 6000, F(20))[:ns(F(23))]))
S(y, F(1556), 0.4, 0.0, "THE GLOBE rises 1556-1579 (a big rising whoosh + a spinning shimmer)")
K(wworld(1.0), F(1580), 1.0, 0.0, "'MR. WORLDWIDE' ON 1580: the WORLDWIDE motif FULL (the biggest moment) ...")
S(woosh(r_(), F(8), F(7.5), 500, 3500), F(1573), 0.3, 0.0)
D(crash(r_(), 2.0), F(1580), 0.4, -0.1, "... + crash")
D(confetti(r_(), 18, 0.8), F(1580), 0.35, 0.0, "... + confetti")
D(label(r_(), 660), F(1580), 0.4, 0.0, "... + 'MR. WORLDWIDE' pop")
S(cheer(r_(), 2.4, 0.25, 30, 0.5), F(1580), 0.25, 0.0)
for j in range(3): D(rpop(r_(), 600 - 60 * j), F(1610 + 2 * j), 0.25, -0.2 + 0.2 * j, "THE LOOP: labels out (soft reverse pops)" if j == 0 else None)
S(woosh(r_(), F(20), F(5), 2400, 400), F(1612), 0.3, 0.0, "the globe sinks 1612-1632 (a descending whoosh)")
K(sparkle(r_(), 7, 3000, 7000, F(6), up=False), F(1614), 0.25, 0.2, "the key sparkles away 1614-1620 (a sparkle sweep)")
D(zwip(1500, 500, F(20), 1.0), F(1620), 0.2, 0.15, "the CURSOR comes down 1620-1640 (a descending 'zwoop')")
D(G.switch_click(r_()), F(1642), 0.3, 0.1, "the CURSOR clicks 1642 -> straight into frame 0's hit (THE LOOP)")
S(swell(r_(), F(22), 300, 2600), F(1624), 0.2, 0.0, "a soft swell into frame 0")
ev(F(1646) - 0.001, "THE LOOP 1645 -> 0: no fade; ambience + music circular, the icy tail lands on frame 0's hit")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "a": None, "s": (make_ir(0.6, 47, pre=0.006, hf=0.7), 0.06),
      "d": (make_ir(0.35, 47, pre=0.005, hf=0.7), 0.03), "h": (make_ir(0.45, 17, pre=0.01, hf=0.85), 0.04),
      "k": (make_ir(0.9, 71, pre=0.01, hf=0.8), 0.08)}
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
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb, no stretch
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -22.5))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -32.0))
STING_REL = float(os.environ.get("STING_REL", -5.0)); CEIL = float(os.environ.get("CEIL", -2.0))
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
hm = carve(hit * 10 ** ((-7.0 * duck) / 20), 4.0)
mk = carve(sting_ * 10 ** ((-6.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
del BUS, hit, sting_
s = s + mk   # stem_sfx = room/dry sfx + stings
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), CEIL, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N) and mix.shape[1] == 2633600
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
for a_, b_, lab_ in [(0, 186, "HOOK"), (186, 487, "CONTEST"), (487, 607, "IDEA"), (607, 814, "FAR"), (814, 983, "STORM"), (983, 1140, "TWIST"),
                     (1140, 1214, "INVITE"), (1214, 1298, "LANDING"), (1298, 1425, "SHOW"), (1425, 1499, "KEY"), (1499, 1646, "PAYOFF")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:10s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
oth = np.stack([hp((m + s + hm + a)[c] * g_, 150) for c in range(2)]); vg = np.stack([hp(v[c] * g_, 150) for c in range(2)]); worst = []
for w_ in words:
    i0 = ns(w_["s"]); i1 = max(ns(w_["e"]), i0 + ns(0.05))
    rv = np.sqrt(np.mean(vg[:, i0:i1] ** 2)); ro = np.sqrt(np.mean(oth[:, i0:i1] ** 2))
    worst.append((20 * np.log10(rv / (ro + 1e-12)), w_["w"], round(w_["s"] * FPS)))
worst.sort(); print("voice-over-rest dB (worst 8):", [(round(d, 1), w, f) for d, w, f in worst[:8]])
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
