# Sound for "Laugh" (LaughShort), Bean Stories: 26.8333 s (805 frames @ 30 fps), 48 kHz stereo, N = 1288000.
# Adapted from mosquito-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy: no samples, no downloads, no voice
# cloning, no real recordings, NO HUMAN VOICE (real or synthesized) for any laugh or reaction: every "ha" is a bouncy synth blip, a
# rubber-toy squeak, a boing or a short kazoo-like buzz hit; no formant / vowel synthesis; no real song, jingle, laugh track or show cue).
# Cues keyed off /home/user/lookmatch/LAUGH_BRIEF.md (AUDIO) + src/videos/laugh/story.ts (CUTS 300/502/708, BEAT, BLINKS, phoneAt, laughAt,
# laughBounce, haAt, stampAt, cloudAt, jokesAt, spyAt, clipboardAt, bubbleK / bubblesAt, memeAt, heartsAt, followAt, labelsAt)
# + ../voice/words.json.
# THE SCORE (ORIGINAL), 102.86 BPM, EXACTLY 46 beats per loop (beat b at b * 28000 samples), frame 0 = a downbeat, D major:
#   the warm park groove: PLUCKY UPRIGHT BASS (walking), GLOCKENSPIEL comping, synth FINGER SNAPS on 2 + 4, a WHISTLE-LIKE SINE LEAD
#   (the hook motif D F# A B A F# E F#, original) on frame 0 + "thirty" 69 + after "I like you" 700;
#   "Now" 191: THE SPY VARIATION (low-passed pizzicato tiptoe line, muted bass, sparse snaps, the motif sneaky in B minor colour, still in D);
#   the counter 402-502 brightens (glock counting the bubbles); THE MEME keeps the spy groove, drops dead on "NOT FUNNY" 576;
#   672 "I like you": THE WARM SWELL (pad + the full groove back); THE LOOP 774-805 walks up A B C# into frame 0's D downbeat + whistle.
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, pluck, pad, sub_bass, glock, celesta, whistle, kazoo)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 805
DUR = TOTAL / FPS; N = 1288000                  # 26.8333 s
assert TOTAL * SR // FPS == N == 1288000 and abs(DUR - 805 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 46
assert N % NB == 0 and N // NB == 28000
BEAT_SAMPLES = N // NB
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat (frame f = sample f * 1600)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261217 + 805)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections: CUTS per the brief (all hard)
CUTS = [0, 300, 502, 708, 805]
HARD = CUTS
LAST = len(HARD) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "l", "h", "a", "k")  # music, sfx (room), sfx dry, laughs, frame-0 hit + key impacts, ambience, sparkles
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
    if t < 0: t += DUR   # wraps into the loop tail
    i = sec_of(t); place(B[(i, kind)], x, t - F(HARD[i]), g)
    if name: EV.append((t, name))
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def L_(x, t, g=1.0, p=0.0, name=None): put("l", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("SPARKLE: " + name) if name else None)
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
    th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

# ============================ story.ts ports (frame-keyed) ============================
def smooth(x): u = min(1.0, max(0.0, x)); return u * u * (3 - 2 * u)
def k1(f, K_):
    if f <= K_[0][0]: return K_[0][1]
    for (a, va), (b, vb) in zip(K_[:-1], K_[1:]):
        if f < b: return va + (vb - va) * smooth((f - a) / (b - a))
    return K_[-1][1]
def wob(f, f0, a=1.0, d=5.0): return 0.0 if f < f0 else a * np.exp(-(f - f0) / d)
def bub_pop(f): return 0.0 if (f < 300 or f >= 502) else max(wob(f, 407 + 3 * i, 0.8, 5) for i in range(5))
def laughAt(f, who):
    if who == "bean":
        if f < 300: return 0.25 * k1(f, [[110, 0], [114, 1], [124, 1], [130, 0]])
        if f < 502: return 0.7 + 0.25 * bub_pop(f)
        if f < 708: return 0.15 * k1(f, [[506, 0], [512, 1], [534, 1], [540, 0]]) if f < 560 else k1(f, [[578, 0], [584, 1], [604, 1], [616, 0.8]])
        return 0.0
    if f < 300: return k1(f, [[0, 1], [40, 1], [50, 0.7], [60, 0.7], [66, 1], [132, 1], [146, 0.7], [240, 0.7], [250, 0.9]])
    if f < 502: return 0.75 + 0.25 * bub_pop(f)
    if f < 708:
        wave = k1(f, [[534, 0], [540, 1], [562, 1], [565, 0]]) if who == "pip" else 0
        return max(0.0, k1(f, [[502, 0.15], [534, 0.15], [540, 0], [563, 0], [566, 1], [600, 1], [616, 0.85], [650, 0.85], [662, 0.75]]) - wave)
    return 1.0
BOUNCE_PH = {"pal": 0.0, "pip": 0.31, "bean": 0.62}     # laughBounce: |sin(pi (cyc(f, 4) + ph))|, cyc(f, 4) period = 8.75 frames

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (beat b = sample b * 28000, NOT rounded to frames)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def steps(b0, b1, s):
    k0 = int(np.ceil(b0 / s - 1e-9)); k1_ = int(np.ceil(b1 / s - 1e-9))
    return [k * s for k in range(k0, k1_)]

# ============================ THE BAND (own synthesis) ============================
@lru_cache(maxsize=None)
def ub(m, vel=0.7, dur=0.5, mute=False):
    """the PLUCKY UPRIGHT BASS: a round woody pluck + a little sub body + a finger 'thup'"""
    r = rng(int(m * 13) + 2); t = tt(dur)
    y = add(nrm(pluck(m2f(m), 1.0, r, dur, 0.35 if mute else 0.55, 0.2)), 0.4 * nrm(sub_bass(m2f(m), dur * 0.6, 1.0, 0.08)))
    y[:len(t)] += 0.12 * lp(r.standard_normal(len(t)), 600) * np.exp(-t / 0.006)
    y = y * np.exp(-np.arange(len(y)) / SR / (0.12 if mute else 0.4))
    return fades(lp(y, 900 if mute else 2400) * vel, 0.0008, 0.04)
@lru_cache(maxsize=None)
def pz(m, vel=0.6, dur=0.3, cut=1800):
    """a low-passed PIZZICATO plink (the spy tiptoe)"""
    return fades(lp(pluck(m2f(m), vel, rng(int(m * 7) + 1), dur, 0.5, 0.2), cut), 0.0005, 0.04)
@lru_cache(maxsize=None)
def gl(m, vel=0.4, dur=1.2):
    """the GLOCKENSPIEL"""
    return fades(lp(glock(m2f(m), vel, rng(int(m) + 5), dur), 9000), 0.0005, 0.05)
@lru_cache(maxsize=None)
def snap(seed=1, vel=0.5):
    """a synth FINGER SNAP: a bright band-noise crack + a tiny tonal click"""
    r = rng(seed + 300); d = 0.1; t = tt(d)
    y = bp(r.standard_normal(len(t)), 1800, 6500, 2) * np.exp(-t / 0.011) * (1 - np.exp(-t / 0.0004))
    y += 0.35 * np.sin(TAU * 2300 * t) * np.exp(-t / 0.004)
    return fades(y * vel, 0.0002, 0.02)
def wh(notes, vel=1.0, seed=1, cut=6000):
    """the WHISTLE-LIKE SINE LEAD: notes [(beat, midi, beats)] -> (start offset s, mono)"""
    t0, y = whistle([(b * BEAT_SEC, d * BEAT_SEC, m, 0.8) for b, m, d in notes], rng(seed), breath=0.02, bright=0.04, vib_depth=12.0, scoop=-40.0)
    return t0, lp(y, cut) * vel

CH = {"D": (38, (62, 66, 69)), "Bm": (35, (62, 66, 71)), "G": (43, (62, 67, 71)), "A": (45, (61, 64, 69)),
      "Em": (40, (64, 67, 71)), "F#m": (42, (61, 66, 69))}
WARM = ("D", "Bm", "G", "A"); SPY = ("Bm", "G", "Em", "F#m")
def chord(b, spy=False):
    if 44 <= b % NB < 46: return "A"
    return (SPY if spy else WARM)[int(b // 2) % 4]
BS, GL, SN, WH, PZ, PD = (np.zeros((2, N)) for _ in range(6))
def groove(b0, b1, mode="warm", glv=1.0, snv=1.0, bv=1.0):
    spy = mode in ("spy", "spybright")
    for b in steps(b0, b1, 0.5):
        name = chord(b, spy); root, voic = CH[name]; u2 = round(b % 2, 4); u1 = round(b % 1, 4)
        nroot = CH[chord(b + 2 - u2, spy)][0]
        if mode in ("warm", "thin"):
            if u2 == 0.0: C(BS, ub(root, 0.85 * bv, 0.5), b, 1.0, -0.05)
            elif u2 == 1.0 and mode == "warm": C(BS, ub(root + 7 if nroot == root else nroot - 1, 0.65 * bv, 0.45), b, 1.0, -0.05)
            elif u2 == 1.5 and mode == "warm": C(BS, ub(root + 12, 0.3 * bv, 0.18), b, 1.0, -0.05)       # the bouncy ghost skip
        else:
            if u2 == 0.0: C(BS, ub(root, 0.6 * bv, 0.25, True), b, 1.0, -0.05)                            # muted bass
            if u2 == 1.0: C(BS, ub(root + 7, 0.4 * bv, 0.2, True), b, 1.0, -0.05)
            C(PZ, pz((root + 24, root + 31, root + 36, root + 31)[int(u2 * 2)], 0.45 if u1 == 0 else 0.3), b, 1.0, 0.2 - 0.1 * (u1 == 0.5))
        if mode == "warm":
            if u2 == 0.5: C(GL, gl(voic[2] + 12, 0.32 * glv), b, 1.0, 0.25)
            if u2 == 1.5:
                for j, m in enumerate(voic[:2]): C(GL, gl(m + 12, 0.26 * glv), b + 0.02 * j, 1.0, 0.3)
            if u1 == 0 and int(b) % 2 == 1: C(SN, snap(int(b), 0.55 * snv), b, 1.0, 0.15)
        elif mode == "thin":
            if u2 == 0.0:
                for j, m in enumerate(voic): C(GL, gl(m + 12, 0.18 * glv, 1.6), b + 0.04 * j, 1.0, -0.2 + 0.2 * j)
        else:
            if u1 == 0 and int(b) % 4 == 3: C(SN, snap(int(b) + 50, 0.4 * snv), b, 1.0, 0.15)
            if mode == "spybright":
                if u1 == 0 and int(b) % 2 == 1: C(SN, snap(int(b) + 70, 0.35 * snv), b, 1.0, 0.15)
                if u2 == 1.5: C(GL, gl(voic[2] + 12, 0.2 * glv), b, 1.0, 0.25)
MOTIF = [(0.0, 74, .5), (0.5, 78, .5), (1.0, 81, .75), (1.75, 83, .25), (2.0, 81, .5), (2.5, 78, .5), (3.0, 76, .5), (3.5, 78, 1.0)]   # ORIGINAL
SNEAK = [(0.0, 71, .25), (0.5, 74, .25), (1.0, 78, .25), (1.5, 79, .25), (2.0, 78, .25), (2.5, 74, .25), (3.0, 73, .5), (3.5, 74, .25)]  # spy colour
def motif(b, notes=MOTIF, vel=1.0, seed=1, transpose=0, skip_first=False, cut=6000):
    nt = [(o, m + transpose, d) for o, m, d in notes][1 if skip_first else 0:]
    t0, y = wh(nt, vel, seed, cut); C(WH, y, b + t0 / BEAT_SEC, 1.0, 0.1)

# ---- 0-137: the warm park groove (beat 0 = THE FRAME-0 HIT on stem_hit: the motif's first note is in it)
groove(0, 8, "warm")
motif(0, skip_first=True, seed=2)
motif(4, vel=0.85, seed=3)                 # "thirty" 69 (beat 4 = frame 70)
ev(0, f"MUSIC: THE SCORE (ORIGINAL, D major, {BPM:.2f} BPM, 46 beats / loop, frame 0 = a downbeat): the warm park groove: plucky upright "
      "bass (walking) + glock comping + synth finger snaps on 2 + 4 + the whistle-like sine motif (frame 0, 'thirty' 70)")
# ---- THE BREATH 137-191: the groove thins (bass roots + held glock chords)
groove(8, 11, "thin")
ev(F(140), "MUSIC: THE BREATH 140-191: the groove thins (bass roots + soft held glock chords, no snaps)")
# ---- "Now" 191 -> 402: THE SPY VARIATION
groove(11, 23, "spy")
motif(12.5, SNEAK, 0.7, 4, cut=2500)       # PAUSE2 220-231
motif(16.25, SNEAK[:4], 0.6, 5, cut=2500)  # PAUSE3 284-300
motif(20.5, SNEAK, 0.55, 6, cut=2200)      # the bush
ev(F(192.5), "MUSIC: 'Now' 191: THE SPY VARIATION (low-passed pizz tiptoe line, muted bass, sparse snaps, the motif sneaky in B minor colour)")
# ---- the joke counter 402-502: brightens a little; the glock counts the bubbles
groove(23, fb(502), "spybright")
for i in range(5): C(GL, gl((74, 76, 78, 79, 81)[i], 0.45, 0.9), fb(407 + 3 * i), 1.0, -0.3 + 0.15 * i)
ev(F(402), "MUSIC: the counter 402-502 brightens (more snaps + glock), the glock counts the bubbles 407-419 (D E F# G A)")
# ---- 502-529 "The rest?": calm; 529-664 THE MEME keeps the spy groove (drops dead 576-584 by the gain curve)
groove(fb(502), 30, "thin", glv=0.8)
groove(30, 38, "spy")
C(BS, ub(38, 0.8, 0.9), fb(588), 1.0, 0.0)                     # the deadpan: one dry low pluck
ev(F(529), "MUSIC: THE MEME 529-600 rides the spy groove; 576 drops dead for ~6 frames; 588 one dry low pluck; the groove back 590")
# ---- 672 "I like you": THE WARM SWELL -> warm to the end
groove(38, 44, "warm")
sw_ = pad([m2f(m) for m in (50, 57, 62, 66, 69)], F(30), 0.6, r_(), F(14), 1.6, 1100, 6.0)
C(PD, sw_, fb(660), 1.0)
for j, m in enumerate((81, 86, 90, 93)): C(GL, gl(m, 0.3, 0.7), fb(672) + 0.08 * j, 1.0, -0.3 + 0.2 * j)
motif(40, vel=0.85, seed=7)                # PAUSE6 695-717 (beat 40 = frame 700)
ev(F(660), "MUSIC: 672 'I': THE WARM SWELL (a warm D major pad 660-700 + the full groove back + a glock sparkle); the motif again 700")
# ---- THE LOOP 774-805: walk-up A B C# -> frame 0's D + whistle pickup
groove(44, 46, "warm", snv=0.8)
for b, m in ((44.5, 45), (45.0, 47), (45.5, 49)): C(BS, ub(m, 0.75, 0.4), b, 1.0, -0.05)
for j, m in enumerate((69, 71, 73, 74, 76, 78, 79, 81)): C(GL, gl(m + 12, 0.18 + 0.03 * j, 0.6), 44.5 + 0.1875 * j, 1.0, -0.3 + 0.08 * j)
for b in steps(45.0, 46.0, 0.25): C(SN, snap(int(b * 4) + 90, 0.2 + 0.25 * (b - 45.0)), b, 1.0, 0.15)
motif(45.0, [(0.0, 69, .5), (0.5, 73, .5)], 0.7, 8)
ev(F(774), "MUSIC: THE LOOP 774-805: walk-up A B C#, a glock run + a snap roll + a whistle pickup into frame 0's D downbeat + motif")

def env_fr(pts):
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
MUS = (to_lufs(BS, -21) + to_lufs(GL, -26) + to_lufs(SN, -31) + to_lufs(WH, -29) + to_lufs(PZ, -27) + to_lufs(PD, -34))
gSec = env_fr([(0, 1), (137, 1), (150, 0.8), (191, 0.85), (402, 0.85), (406, 0.92), (502, 0.8), (529, 0.9), (575.5, 0.9), (576.5, 0.02),
               (583, 0.02), (586, 0.3), (592, 0.9), (664, 0.9), (672, 1.0), (678, 0.85), (684, 0.65), (695, 0.65), (699, 1.0), (774, 0.92), (800, 1.0), (805, 1)])
MUS = MUS * gSec[None, :]
del BS, GL, SN, WH, PZ, PD
def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.7, 0.1, 5, 0.7)

# ============================ AMBIENCE (the park) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(805)
air = np.zeros((2, nB)); birds = np.zeros((2, nB))
bz_ = G.breeze(F(TOTAL) + 1.0, ra, 1.0, 0.15, 800)[:, :nB]
for c in range(2):
    air[c] = lp(colored(nB, ra, 1.2), 900, 2) * (0.8 + 0.2 * smooth_noise(nB, ra, 0.2)) + 0.08 * bp(colored(nB, ra, 0.7), 1500, 6000, 1)
    birds[c] = G.bird_chirps(F(TOTAL) + 1.0, ra, 0.5, "sparrow" if c == 0 else "blackbird")[:nB]
air = circ(norm2(air + 0.5 * norm2(bz_)), XL); birds = circ(norm2(birds), XL)
shade_air = np.stack([lp(air[c], 450, 2) for c in range(2)])
def lev(x, db): return to_lufs(x, -30 + db)
air, shade_air, birds = lev(air, 0), lev(shade_air, -2.5), lev(birds, -5.0)
wShade = env_fr([(0, 0), (178, 0), (196, 1), (664, 1), (680, 0), (805, 0)])
gBird = env_fr([(0, 1), (178, 1), (196, 0.3), (664, 0.3), (680, 1), (805, 1)])
AMB = air * np.sqrt(1 - wShade)[None, :] + shade_air * np.sqrt(wShade)[None, :] + birds * gBird[None, :]
del air, shade_air, birds, bz_
ev(0, "AMB: THE PARK (CIRCULAR 804 -> 0): soft open air (filtered noise) + a faint breeze + a few SYNTH bird chirps")
ev(F(178), "AMB: the shade 178-664: a darker, quieter air, fewer birds; warm again 664-680")
for i in range(LAST + 1):
    a_, b_ = ns(F(HARD[i])), ns(F(HARD[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX (all synthesized, no voice) ============================
def popb(r, f0=None, g=1.0):
    """one small round POP (a rising bloop + a tiny click)"""
    f0 = f0 or float(r.uniform(350, 700))
    return add(nrm(G.bloop(f0, f0 * 2.6, 0.1, 1.0, 0.025, 0.1)), 0.2 * nrm(G.tick(r, 3500, 0.001, 1.0))) * g
def tblock(r, f=520, g=1.0):
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def tik(r, f=3400):
    """the PHONE TAP: a tiny soft glassy 'tik'"""
    t = tt(0.08); y = np.sin(TAU * f * t) * np.exp(-t / 0.012) + 0.4 * np.sin(TAU * f * 1.51 * t) * np.exp(-t / 0.006)
    return add(fades(y, 0.0003, 0.01), 0.3 * nrm(G.tick(r, 5000, 0.0008, 1.0)))
def puff_soft(r, d=0.35, f=700):
    n = ns(d); t = np.arange(n) / SR
    z = lp(colored(n, r, 1.0), f * 2, 2) * np.clip(t / 0.03, 0, 1) * np.exp(-t / (d * 0.35))
    s = np.sin(phase(np.geomspace(f * 0.5, f * 0.35, n))) * np.exp(-t / 0.06) * 0.4
    return fades(nrm(z) + s, 0.003, 0.05)
def stamp_thud(r):
    """the rubber-stamp THUNK"""
    return add(nrm(thump(r, 170, 48, 1.0, 0.3, 0.05)), 0.55 * nrm(tblock(r, 210, 1.0)), 0.25 * nrm(lp(r.standard_normal(ns(0.05)), 2500) * np.exp(-tt(0.05) / 0.004)))
def hablip(f, r, d=0.075):
    """one bouncy 'ha' BLIP: a pitched sine 'bip' that springs up then settles (no formants, no vowel)"""
    t = tt(d); fc = f * (1 + 0.3 * np.exp(-t / 0.01)) * (1 - 0.08 * t / d); ph = phase(fc)
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    return fades(y * (1 - np.exp(-t / 0.002)) * np.exp(-t / (d * 0.45)), 0.0005, 0.015)
def toy(r, f=1000, d=0.09):
    """a rubber-toy squeak"""
    return G.squeak(r, f, f * float(r.uniform(1.2, 1.45)), d, 1.0, float(r.uniform(35, 50)))
def bng(r, f=300, d=0.4): return G.boing(r, f, d)
def kz(r, m, d=0.14, bend=-1.5):
    """a kazoo-like BUZZ synth hit"""
    return kazoo([(0, m), (d, m + bend)], d, 1.0, r)
def cluster(r, base, L, sad=False):
    """one laugh bounce = a little rhythmic run of bouncy blips (+ a toy squeak now and then)"""
    k = 1 + int(L * 2.2 + r.uniform(0, 0.9)); y = np.zeros(ns(0.5)); gap = float(r.uniform(0.055, 0.07))
    for j in range(min(k, 3)):
        f = base * (1 - (0.07 if not sad else 0.12) * j) * float(r.uniform(0.95, 1.06))
        G._place_mono(y, nrm(hablip(f, r)) * (1 - 0.15 * j), gap * j)
    if r.uniform() < 0.22 * L: G._place_mono(y, 0.5 * nrm(toy(r, base * 1.3, 0.07)), gap * k)
    return y
def sine_glide(f0, f1, d, vib=0.0, h2=0.15, curve=1.0, vr=6.5):
    t = tt(d); u = (t / d) ** curve; f = f0 * (f1 / f0) ** u * (1 + vib * np.sin(TAU * vr * t)); ph = phase(f)
    return fades((np.sin(ph) + h2 * np.sin(2 * ph)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.4, 0.01, 0.05)
def twinkles(r, d=0.6, k=6, lo=88, hi=100):
    y = np.zeros(ns(d + 0.7))
    for j in range(k): G._place_mono(y, celesta(m2f(int(r.integers(lo, hi))), float(r.uniform(0.3, 0.7)), r, 0.6), float(r.uniform(0, d)))
    return y
def chime(r, notes, gap=0.05, dur=0.9):
    y = np.zeros(ns(dur + gap * len(notes)))
    for j, m in enumerate(notes): G._place_mono(y, celesta(m2f(m), 0.6, r, dur), gap * j)
    return y
def scribble(r, d):
    """light crayon-scratch synth: rapid filtered-noise strokes"""
    y = np.zeros(ns(d + 0.1)); tm = 0.0
    while tm < d:
        L = float(r.uniform(0.04, 0.09)); n = ns(L); tl = np.arange(n) / SR
        fc = float(r.uniform(2200, 3800))
        s = bp(r.standard_normal(n), fc * 0.7, fc * 1.4, 2) * np.sin(np.pi * tl / L) ** 1.2 * (0.6 + 0.4 * np.sin(TAU * 90 * tl))
        G._place_mono(y, s * float(r.uniform(0.5, 1.0)), tm); tm += L + float(r.uniform(0.01, 0.05))
    return fades(y, 0.002, 0.02)
def fmp(r):
    """the headphone press: a soft muffled 'fmp'"""
    return add(nrm(lp(thump(r, 160, 90, 1.0, 0.12, 0.025), 500)), 0.4 * nrm(lp(r.standard_normal(ns(0.06)) * np.exp(-tt(0.06) / 0.01), 700)))
def fwip(r, d=0.14):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(900, 4200, len(T)), 0.5, 0.3)
    return fades(nrm(z) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.8, 0.003, 0.02)
def scratch_stop(r, d=0.22):
    """THE STOP: a pitched-down synth 'zip' (record-scratch style): a buzzy saw diving + a gritty noise grain"""
    n = ns(d); t = np.arange(n) / SR
    f = np.geomspace(900, 90, n) * (1 + 0.25 * np.sin(TAU * 34 * t))
    ph = phase(f); y = sum(np.sin(k * ph) / k for k in range(1, 9))
    y = bp(y, 120, 4000, 1) + 0.5 * bp(r.standard_normal(n), 1500, 5000, 1) * (0.5 + 0.5 * np.sign(np.sin(TAU * 34 * t)))
    return fades(np.tanh(1.5 * nrm(y)) * np.exp(-t / 0.12), 0.001, 0.03)
def hit0(r):
    """THE FRAME-0 HIT: the whistle motif's first note + a bright glock/bass D downbeat chord + a cluster of bouncy 'ha' blips + a soft low thump"""
    y = np.zeros((2, ns(1.4)))
    for j, m in enumerate((74, 78, 81, 86)): place(y, pan(gl(m, 0.8, 1.1), (-0.2, -0.05, 0.1, 0.25)[j]), 0.003 * j, 0.45)
    place(y, pan(ub(38, 1.0, 0.6), 0.0), 0.0, 0.7); place(y, pan(ub(50, 0.8, 0.4), 0.0), 0.0, 0.35)
    place(y, pan(nrm(lp(thump(r, 120, 50, 1.0, 0.3, 0.06), 500)), 0.0), 0.0, 0.7)
    for j in range(5):
        place(y, pan(nrm(hablip((700, 980, 640, 900, 760)[j], r)), (0.35, 0.6, 0.35, 0.6, 0.45)[j]), 0.004 + 0.06 * j, 0.33 * (1 - 0.12 * j))
    t0, w = wh([(0, 74, 0.5)], 1.0, 2); w = w[max(0, ns(-t0)):]
    place(y, pan(nrm(w), 0.1), 0.0, 0.25)
    return fades(y / np.abs(y).max(), 0.0002, 0.15)

# ---- THE LAUGHS (laughAt rate x laughBounce rhythm, panned to the sitters)
PANS = {0: {"pal": 0.35, "pip": 0.6, "bean": -0.45}, 1: {"pal": -0.25, "pip": 0.0, "bean": -0.5},
        2: {"pal": 0.0, "pip": 0.35, "bean": -0.35}, 3: {"pal": 0.35, "pip": 0.6, "bean": -0.45}}
BASE = {"pal": 620.0, "pip": 900.0, "bean": 760.0}
rl = rng(4242)
for who in ("pal", "pip", "bean"):
    for kk in range(0, 93):
        f = (8.75 * (kk + 0.5 - BOUNCE_PH[who])) % TOTAL
        Lv = laughAt(f, who)
        if Lv < 0.12: continue
        if who != "bean" and 576 <= f < 586: continue        # THE STOP: the laughs drop dead
        if who == "bean" and f < 300: continue                 # his lone "ha" is its own cue
        sec = sec_of(F(f)); g = 0.55 * Lv ** 1.3
        x = cluster(rl, BASE[who] * (0.97 if sec == 1 else 1.0), Lv)
        if 300 <= f < 404: x = lp(x, 1400); g *= 0.55          # the listened-to laughter: distant, filtered
        if who == "bean" and 300 <= f < 502: g *= 0.6
        L_(x, F(f) - 0.01, g, PANS[sec][who])
ev(0.15, "THE LAUGHS: each laugher = little rhythmic clusters of bouncy synth blips (+ rubber-toy squeaks), rate = laughAt, rhythm = "
         "laughBounce (2 per beat), PAL + PIP panned right in shots 1 + 4; distant + filtered 300-404; ducked -9 dB under the voice")

# 1 THE PARK (0-300)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: whistle first note + glock/bass D chord + 'ha' blip cluster + soft thump (= the loop landing)")
for j, fr_ in enumerate((10, 60, 112)): D(tik(r_()), F(fr_), 0.03, -0.4, "PHONE TAP BLIPS ON 10 / 60 / 112 / 790 (a tiny glassy 'tik')" if j == 0 else None)
D(popb(r_(), 480), F(31), 0.03, 0.0, "ALONE pulse 31: a soft pop")
for j, fr_ in enumerate(np.linspace(62, 102, 30)):
    u = j / 29; x = nrm(hablip(700 * 2 ** (u * 1.1) * float(R.uniform(0.95, 1.05)), r_(), 0.06))
    if j % 6 == 5: x = add(x, 0.6 * nrm(bng(r_(), 380 + 200 * u, 0.25)))
    S(x, F(fr_), 0.016 + 0.012 * u, 0.3 + 0.3 * float(R.uniform(-1, 1)), "THE HA PILE 62-102: 30 rising stacked blips + a boing every 6th" if j == 0 else None)
H(stamp_thud(r_()), F(68), 0.7, 0.35, "'thirty' 69: THE x30 STAMP THUNK on the settle 68")
D(puff_soft(r_(), 0.4, 600), F(69), 0.025, 0.35, "+ the stamp dust puff 69")
D(add(nrm(hablip(820, r_(), 0.09)), 0.4 * nrm(toy(r_(), 900, 0.06))), F(112), 0.03, -0.45, "BEAN's ONE tiny 'ha' 112 (a small squeak-blip)")
D(sine_glide(760, 380, F(12), 0.05, 0.25, 1.4, 9.0), F(124), 0.022, -0.45, "the droop 124-136: a tiny sad descending boing")
for j, fr_ in enumerate(np.linspace(132, 146, 8)):
    S(bng(r_(), 520 - 40 * j, 0.3), F(fr_), 0.03 - 0.002 * j, 0.45 + 0.2 * float(R.uniform(-1, 1)), "the pile tumbles 132-146: a cascade of boings" if j == 0 else None)
cw = G.whoosh(F(22), r_(), F(17), 300, 1400, 0.9, 0.12, 0.25)
S(panpath(nrm(lp(cw, 2500)), np.linspace(0.35, -0.35, len(cw))), F(170), 0.06, 0, "THE CLOUD WHOOSH 170-191: a soft airy filtered whoosh drifting left")
shh = pad([m2f(m) for m in (59, 66, 71)], 1.4, 0.5, r_(), 0.15, 1.0, 600, 9.0)
shh = shh + 0.25 * np.stack([nrm(lp(hp(colored(shh.shape[1], r_(), 0.5), 2500), 7000))] * 2) * np.exp(-np.arange(shh.shape[1]) / SR / 0.5)[None, :]
S(shh, F(190), 0.035, 0, "ON 'Now' 191: a gentle cool 'shhh' pad (B minor colour) as the light goes cool")
D(add(nrm(pz(69, 0.7, 0.4, 3000)), 0.5 * at(nrm(pz(74, 0.6, 0.4, 3000)), 0.09)), F(192), 0.03, -0.45, "BEAN looks up 192: a tiny questioning two-note pluck")
D(popb(r_(), 520), F(265), 0.035, 0.0, "'JOKES?' pop 265 ...")
D(sine_glide(380, 900, 0.32, 0.06, 0.3, 1.6, 11.0), F(266), 0.03, 0.1, "... + a cheeky rising '?' boing glide")
for j, fr_ in enumerate((270, 282)): D(pz((67, 71)[j], 0.6, 0.3, 2500), F(fr_), 0.025, (0.35, 0.6)[j], "the friends' shrug 268-292: two soft plucks" if j == 0 else None)
# 2 THE BUSH (300-502)
for j, fr_ in enumerate((302, 305.5, 309, 312.5, 316, 319)):
    D(pz((74, 76, 78, 79, 81, 83)[j], 0.6, 0.2, 2600), F(fr_), 0.022, (0.25, 0.55)[j % 2], "TIPTOE PLINKS 302-320 (pizz, one per bob, rising)" if j == 0 else None)
for j, fr_ in enumerate((327, 330)): D(fmp(r_()), F(fr_), 0.035, (0.25, 0.55)[j], "the headphone press 326-332: soft muffled 'fmp's" if j == 0 else None)
S(scribble(r_(), F(45)), F(346), 0.02, 0.5, "CLIPBOARD SCRIBBLES 346-391 + 440-480 (crayon-scratch synth: filtered-noise strokes)")
S(scribble(r_(), F(40)), F(440), 0.017, 0.55)
popf = (560, 640, 0, 760, 860)
for i in range(5):
    fr_ = 407 + 3 * i
    if i == 2: K(chime(r_(), (86, 90, 93, 98), 0.035), F(fr_), 0.25, -0.05 + 0.1 * i, "the 3rd bubble 413 = the JOKE STAR: ONE SPARKLE CHIME")
    else: D(popb(r_(), popf[i]), F(fr_), 0.035, -0.4 + 0.18 * i, "BUBBLE POPS 407 / 410 / 413 / 416 / 419 (a rising run)" if i == 0 else None)
    S(add(nrm(hablip(700 + 60 * i, r_(), 0.05)), 0.8 * at(nrm(hablip(900 + 60 * i, r_(), 0.05)), 0.055)), F(fr_ + 1), 0.015, -0.2 + 0.1 * i,
      "+ a tiny laugh burst per pop" if i == 0 else None)
D(popb(r_(), 600), F(421), 0.035, 0.2, "'1 IN 5' pop 421")
gs = np.zeros(ns(F(18) + 1.0))
for j, fr_ in enumerate(np.arange(462, 478, 1.5)): G._place_mono(gs, glock(m2f((86, 90, 93)[j % 3]), 0.4, r_(), 0.9), F(fr_ - 462))
gs *= np.interp(np.arange(len(gs)) / SR, [0, F(4), F(14), len(gs) / SR], [0.4, 1, 1, 0.6])
K(gs, F(462), 0.16, 0.0, "the star glow 462-478: a sustained glock shimmer")
D(sine_glide(900, 520, 0.3, 0.0, 0.2, 0.8), F(461), 0.012, -0.2, "the dim 460-466: a soft down-slide")
for i in range(5): D(popb(r_(), 900 - 60 * i), F(490 + i * 1.8), 0.02, -0.4 + 0.18 * i, "the bubbles pop away 490-500 (five quick soft pops)" if i == 0 else None)
# 3 THE BLANKET (502-708)
D(add(nrm(pz(69, 0.6, 0.4, 3000)), 0.6 * at(nrm(pz(73, 0.5, 0.4, 3000)), 0.1)), F(507), 0.025, 0.0, "'The rest?' 507: a soft question pluck")
t0w, ww = whistle([(0, 0.16, 81, 0.7), (0.2, 0.3, 76, 0.7)], r_(), breath=0.02, bright=0.04, scoop=-40.0)
D(lp(ww, 6000), F(541) + t0w, 0.022, 0.35, "PIP's wave 538-566: a little friendly two-note whistle")
D(popb(r_(), 640), F(549), 0.035, 0.2, "'SEE YOU LATER!' bubble pop 549")
bur = np.zeros((2, ns(0.9))); rb = r_()
for j in range(7): place(bur, pan(nrm(bng(rb, float(rb.uniform(220, 520)), 0.45)), float(rb.uniform(-0.6, 0.6))), float(rb.uniform(0, 0.2)), 0.35)
for j in range(16): place(bur, pan(nrm(hablip(float(rb.uniform(600, 1200)), rb, 0.06)), float(rb.uniform(-0.6, 0.6))), float(rb.uniform(0, 0.35)), 0.25)
for j in range(4): place(bur, pan(nrm(G.squeak(rb, 1000, 1400, 0.08, 1.0, 45)), float(rb.uniform(-0.5, 0.5))), 0.06 + 0.07 * j, 0.15)
for j, m in enumerate((62, 66, 69)): place(bur, pan(nrm(kz(rb, m, 0.16)), (-0.3, 0.0, 0.3)[j]), 0.01 * j, 0.14)
for j in range(5):
    t_ = tt(0.12); cl = bp(rb.standard_normal(len(t_)), 1200, 5000, 2) * np.exp(-t_ / 0.02)
    place(bur, pan(nrm(cl), float(rb.uniform(-0.5, 0.5))), 0.04 + 0.11 * j, 0.25)
H(bur, F(564), 0.55, 0, "THE LAUGH BURST 564-566: rubber-toy boings + bouncy blips + toy squeaks + kazoo-like buzz hits + synth claps")
D(fwip(r_()), F(568), 0.035, 0.4, "THE FLIP 568-576: a quick clipboard 'fwip' ...")
D(G.page(r_(), 1.0), F(572), 0.03, 0.4, "... + a paper-like synth flap")
H(scratch_stop(r_()), F(576), 0.45, 0.0, "'NOT FUNNY' 576: THE STOP (a pitched-down synth zip; music + laughs drop ~6 frames)")
bl = np.zeros(ns(0.8)); rb = r_()
for j in range(4): G._place_mono(bl, nrm(hablip(760 * (1 - 0.06 * j), rb, 0.07)), 0.065 * j)
G._place_mono(bl, 0.7 * nrm(bng(rb, 340, 0.45)), F(2))
D(bl, F(578), 0.03, -0.35, "BEAN joins late 578-584: his own blip cluster + a boing 580")
n_ = ns(F(18)); sh_ = np.zeros(n_ + ns(0.5))
for j, fr_ in enumerate(np.linspace(0, 16, 9)): G._place_mono(sh_, celesta(m2f(84 + 2 * j), 0.3 + 0.04 * j, r_(), 0.6), F(fr_))
K(sh_, F(598), 0.1, 0.0, "the lone joke-star bubble drifts in 598-616 (a soft rising shimmer) ...")
K(add(nrm(popb(r_(), 700)), 0.7 * nrm(chime(r_(), (93, 98), 0.03, 0.7))), F(616), 0.2, 0.0, "... and POPS ON 616 (a sparkle pop)")
for j, fr_ in enumerate((641, 648, 656, 663)): K(chime(r_(), ((88, 93), (90, 95), (86, 91), (91, 96))[j], 0.06, 0.8), F(fr_), 0.09, (-0.3, 0.3, -0.1, 0.2)[j], "HEART TWINKLES 640+ (soft glock/celesta twinkles)" if j == 0 else None)
run = np.zeros(ns(1.6)); rr = r_()
for j, m in enumerate((81, 83, 85, 86, 88, 90, 93, 95)): G._place_mono(run, celesta(m2f(m), 0.35, rr, 0.6), F(4 * j))
K(run, F(666), 0.12, 0.0, "the heart link 666-698: a little rising celesta run")
D(popb(r_(), 620), F(671), 0.035, 0.0, "'I LIKE YOU' pop 671")
K(chime(r_(), (86, 90, 93, 98, 102), 0.04, 1.2), F(672), 0.3, 0.0, "672 'I': the heart-burst chime (with THE WARM SWELL on the music bus)")
# 4 THE BENCH + THE LOOP (708-805)
sw = np.zeros(ns(F(6) + 1.0)); rr = r_()
for j, m in enumerate((81, 85, 88, 90, 93, 97)): G._place_mono(sw, glock(m2f(m), 0.5, rr, 0.8), F(j))
K(sw, F(709), 0.16, -0.4, "FOLLOW rises 709-714: a bright rising glock sweep ...")
K(twinkles(r_(), 0.25, 6, 96, 108), F(714), 0.2, -0.4, "... + the sparkle 714")
D(pz(74, 0.6, 0.35, 3000), F(724), 0.022, -0.45, "the grin + nod 720-736: a tiny pluck")
D(puff_soft(r_(), 0.45, 520), F(774), 0.05, -0.4, "THE POOF ON 774 (one soft round cushiony puff)")
D(tik(r_()), F(790), 0.03, -0.4)
ev(F(805) - 0.001, "THE LOOP 804 -> 0: no fade; park air + music circular, the walk-up + glock run + whistle pickup land on frame 0's hit")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "a": None, "s": (make_ir(0.5, 47, pre=0.006, hf=0.6), 0.07), "l": (make_ir(0.4, 31, pre=0.006, hf=0.6), 0.05),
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

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -25.0))
LAUGH_T = float(os.environ.get("LAUGH_T", -27.0)); HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -33.0))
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
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-10.0 * duck) / 20))   # music -10 dB under every word (+ a 2.2 kHz carve)
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-7.0 * duck) / 20))
lg = carve(to_lufs(BUS["l"], LAUGH_T) * 10 ** ((-9.0 * duck) / 20), 6.0)   # the laughs -9 dB under every word
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-8.0 * duck) / 20), 4.0)
mk = carve(sting_ * 10 ** ((-6.0 * duck) / 20), 4.0)
m, s, lg, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(lg, BUS["l"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
del BUS, hit, sting_
s = s + mk + lg   # stem_sfx = room/dry sfx + sparkles + the laughs
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), CEIL, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N) and mix.shape[1] == 1288000
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
if os.environ.get("STEMS", "1") == "1":
    for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("laughs", lg), ("sparkles", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 137, "HOOK+x30"), (137, 300, "TURN+JOKES"), (300, 402, "SPIES"), (402, 502, "COUNTER"), (502, 600, "MEME"),
                     (600, 708, "I LIKE YOU"), (708, 774, "FOLLOW"), (774, 805, "LOOP")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
# voice-on-top check: per word, voice RMS vs everything else
oth = np.stack([hp((m + s + hm + a)[c] * g_, 150) for c in range(2)]); vg = np.stack([hp(v[c] * g_, 150) for c in range(2)]); worst = []   # >150 Hz (masking band)
for w_ in words:
    i0 = ns(w_["s"]); i1 = max(ns(w_["e"]), i0 + ns(0.05))
    rv = np.sqrt(np.mean(vg[:, i0:i1] ** 2)); ro = np.sqrt(np.mean(oth[:, i0:i1] ** 2))
    worst.append((20 * np.log10(rv / (ro + 1e-12)), w_["w"], round(w_["s"] * FPS)))
worst.sort(); print("voice-over-rest dB (worst 6):", [(round(d, 1), w, f) for d, w, f in worst[:6]])
for d_, w__, f__ in worst[:3]:
    i0 = ns(F(f__)); i1 = i0 + ns(0.25)
    print("  ", w__, f__, *[f"{nm} {round(20 * np.log10(np.sqrt(np.mean((x[:, i0:i1] * g_) ** 2)) + 1e-12), 1)}" for nm, x in stems + [("laughs", lg), ("sparkles", mk)]])
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
