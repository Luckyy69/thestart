# Sound for "Fearsmell" (FearsmellShort), Bean Stories: 24.5333 s (736 frames @ 30 fps), 48 kHz stereo, N = 1177600.
# Adapted from laugh-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy: no samples, no downloads, no voice
# cloning, no real recordings, NO HUMAN VOICE (real or synthesized) for any sniff, gasp or reaction: every sniff = filtered noise, the
# ghost's "wooo" = a sine glide, every shock = a cartoon boing / pop; no formant / vowel synthesis; no real song, jingle, film / TV cue).
# Cues keyed off /home/user/lookmatch/FEARSMELL_BRIEF.md (AUDIO + shot table) + ../voice/words.json.
# CUTS 0 / 83 / 332 / 552 / 632 / 736 (all hard, 3.5 ms gates).
# THE SCORE (ORIGINAL), 112.5 BPM, EXACTLY 46 beats per loop (beat b at b * 25600 samples), frame 0 = a downbeat, A minor "spooky-cute":
#   0-283 WARM + LIGHT: pizzicato tiptoe pulse, music-box hook motif (original), bassoon-like staccato tiptoe, a sine "theremin-like"
#   lead as a sweet answer; 83-200 a soft movie shimmer. 283 "Now": SPOOKY MODE to 704 (low drone, celesta trills, darker low-passed
#   pizz, wider vibrato lead). 704-736: back to warm, the music box returns and climbs E -> frame 0's A downbeat (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, pluck, pad, sub_bass, celesta, musicbox, theremin, bassoon)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 736
DUR = TOTAL / FPS; N = 1177600                  # 24.5333 s
assert TOTAL * SR // FPS == N == 1177600 and abs(DUR - 736 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 46
assert N % NB == 0 and N // NB == 25600
BEAT_SAMPLES = N // NB
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
assert abs(BPM - 112.5) < 1e-9 and BEAT_P == 16
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat (frame f = sample f * 1600)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261218 + 736)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections: CUTS per the brief (all hard)
CUTS = [0, 83, 332, 552, 632, 736]
HARD = CUTS
LAST = len(HARD) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "l", "h", "a", "k")  # music, sfx (room), sfx dry, (unused), frame-0 hit, ambience, sparkles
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
def mono(y, d):
    out = np.zeros(ns(d)); y = y[:len(out)]; out[:len(y)] = y; return out

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (beat b = sample b * 25600, NOT rounded to frames)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def steps(b0, b1, s):
    k0 = int(np.ceil(b0 / s - 1e-9)); k1_ = int(np.ceil(b1 / s - 1e-9))
    return [k * s for k in range(k0, k1_)]

# ============================ THE BAND (own synthesis) ============================
@lru_cache(maxsize=None)
def pz(m, vel=0.6, dur=0.3, cut=3200):
    """a PIZZICATO plink (the tiptoe pulse)"""
    return fades(lp(pluck(m2f(m), vel, rng(int(m * 7) + 1), dur, 0.5, 0.2), cut), 0.0005, 0.04)
@lru_cache(maxsize=None)
def bn(m, vel=0.6, dur=0.11, cut=2600):
    """the TIPTOE BASSOON-LIKE SYNTH: a short staccato reedy blip"""
    return fades(lp(bassoon(m2f(m), dur, vel, rng(int(m) + 9), 0.04), cut), 0.001, 0.03)
@lru_cache(maxsize=None)
def mb(m, vel=0.6, dur=1.3):
    """the MUSIC BOX"""
    return fades(lp(musicbox(m2f(m), vel, rng(int(m) + 5), dur), 9000), 0.0005, 0.05)
@lru_cache(maxsize=None)
def ce(m, vel=0.5, dur=0.8):
    """the CELESTA"""
    return fades(lp(celesta(m2f(m), vel, rng(int(m) + 11), dur), 8000), 0.0005, 0.05)

CH = {"Am": (45, (69, 72, 76)), "F": (41, (69, 72, 77)), "Dm": (38, (69, 74, 77)), "E": (40, (68, 71, 76)), "Bb": (46, (70, 74, 77))}
WARM = ("Am", "F", "Dm", "E"); SPOOK = ("Am", "Bb", "Dm", "E")
def chord(b, spooky=False):
    if 44 <= b % NB < 46: return "E"
    return (SPOOK if spooky else WARM)[int(b // 2) % 4]
PZ, BN, MB, TH, CE, DR, SH = (np.zeros((2, N)) for _ in range(7))
def groove(b0, b1, mode="warm", v=1.0):
    spooky = mode in ("spooky", "tight", "dry")
    for b in steps(b0, b1, 0.5):
        name = chord(b, spooky); root, voic = CH[name]; u2 = round(b % 2, 4); u1 = round(b % 1, 4)
        if mode == "warm":
            C(PZ, pz((root + 24, root + 31, root + 36, root + 31)[int(u2 * 2)], (0.55 if u1 == 0 else 0.38) * v), b, 1.0, 0.25 - 0.15 * (u1 == 0.5))
            if u1 == 0: C(BN, bn(root + 12 + (7 if u2 == 1.0 else 0), 0.7 * v), b, 1.0, -0.15)
            if u2 == 1.5: C(MB, mb(voic[2] + 12, 0.22 * v, 0.9), b, 1.0, 0.3)
        elif mode == "thin":
            if u1 == 0: C(PZ, pz(root + 24 + (7 if u2 == 1.0 else 0), 0.4 * v), b, 1.0, 0.2)
            if u2 == 0: C(BN, bn(root + 12, 0.5 * v), b, 1.0, -0.15)
        elif mode in ("spooky", "tight"):
            tv = 1.15 if mode == "tight" else 1.0
            C(PZ, pz((root + 12, root + 19, root + 24, root + 19)[int(u2 * 2)], (0.5 if u1 == 0 else 0.34) * v * tv, 0.28, 1400), b, 1.0, 0.2 - 0.1 * (u1 == 0.5))
            if u1 == 0: C(BN, bn(root + (12 if u2 == 0 else 19), 0.65 * v, 0.09, 1800), b, 1.0, -0.15)
            if u2 == 1.0 and mode == "spooky":                 # the CELESTA TRILLS (top note <-> a semitone above)
                for j in range(6): C(CE, ce(voic[2] + 12 + (1 if j % 2 else 0), 0.35 - 0.03 * j, 0.4), b + j * 0.0625, 1.0, 0.35 - 0.1 * (j % 2))
        elif mode == "dry":
            if u1 == 0: C(BN, bn(root + 12, 0.55 * v, 0.07, 1500), b, 1.0, -0.1)
MOTIF = [(0.0, 69, .5), (0.5, 72, .5), (1.0, 76, .5), (1.5, 75, .25), (1.75, 76, .25), (2.0, 81, .5), (2.5, 79, .25), (2.75, 77, .25),
         (3.0, 76, .5), (3.5, 71, .5)]    # ORIGINAL creepy-cute figure (A minor, a cheeky chromatic D# -> E turn)
def motif(b, notes=MOTIF, vel=1.0, transpose=0, skip_first=False):
    for o, m, d in notes[1 if skip_first else 0:]: C(MB, mb(m + transpose, 0.6 * vel, 1.1), b + o, 1.0, 0.1)
def lead(b, pts, beats, vel=0.6, vib=5.2, vib_c=22.0, seed=1):
    """the THEREMIN-LIKE SINE LEAD (original answers): pts [(beat offset, midi)]"""
    y = theremin([(o * BEAT_SEC, m) for o, m in pts], beats * BEAT_SEC, vel, rng(seed), vib, vib_c, 0.12, 0.35)
    C(TH, lp(y, 4000), b, 1.0, -0.1)

# ---- 0-240 WARM + LIGHT (beat 0 = THE FRAME-0 HIT on stem_hit: the motif's first note is in it)
groove(0, 15, "warm")
motif(0, skip_first=True)
motif(4, vel=0.85)                                   # 64-83 "Literally." -> "Scientists" pause
lead(8.5, [(0, 76), (0.5, 77), (1.0, 76), (1.5, 72)], 2.0, 0.45, seed=2)     # a sweet little answer
motif(12, vel=0.75, transpose=0)                     # 192-256 (the glide + "Then")
ev(0, f"MUSIC: THE SCORE (ORIGINAL, A minor spooky-cute, {BPM:.1f} BPM, 46 beats / loop, frame 0 = a downbeat): pizzicato tiptoe "
      "pulse + bassoon-like staccato tiptoe + the music-box hook motif (frame 0, 64, 192) + a sweet sine-lead answer 136")
# the cinema 83-200: a soft "movie" shimmer (a high detuned pad, slow tremolo)
shim = pad([m2f(m) for m in (81, 84, 88)], F(117), 0.5, r_(), F(10), F(12), 5000, 9.0, trem=lambda t: 0.75 + 0.25 * np.sin(TAU * 4.5 * t))
C(SH, shim, fb(83), 1.0); ev(F(83), "MUSIC: THE MINI CINEMA 83-200: a soft 'movie' shimmer (high pad, slow tremolo)")
# ---- THE BREATH 240-283: the groove thins; the sine lead answers softly
groove(15, fb(283), "thin")
lead(15.5, [(0, 72), (0.75, 71), (1.25, 69)], 1.6, 0.4, seed=3)
ev(F(240), "MUSIC: THE BREATH 240-283: the groove thins (pizz on the beat + bassoon roots), a soft sine-lead answer")
# ---- "Now" 283 -> 704: SPOOKY MODE (552-632 tight under the pops, deadpan 594+ dry)
groove(fb(283), fb(552), "spooky")
groove(fb(552), fb(594), "tight")
groove(fb(594), fb(632), "dry")
groove(fb(632), 44, "spooky")
dr_ = pad([m2f(m) for m in (33, 40, 45)], F(704 - 283), 0.6, r_(), F(14), F(10), 380, 5.0, trem=lambda t: 0.85 + 0.15 * np.sin(TAU * 0.4 * t))
C(DR, dr_, fb(283), 1.0)
for b, pts, beats in ((fb(310) + 0.1, [(0, 76), (0.4, 77), (0.9, 76), (1.2, 74)], 1.3),          # part. -> Just
                      (fb(427) + 0.1, [(0, 81), (0.5, 80), (0.8, 81)], 1.1),                     # too. -> Their
                      (fb(536) + 0.1, [(0, 74), (0.5, 76), (0.7, 77)], 0.9),                     # why. -> Fear
                      (fb(622) + 0.1, [(0, 76), (0.5, 72), (1.0, 71)], 1.3)):                    # nose. -> Follow
    lead(b, pts, beats, 0.5, 5.6, 42.0, seed=int(b * 10))
ev(F(283), "MUSIC: 'Now' 283: SPOOKY MODE to 704: a low A drone pad, celesta trills, darker low-passed pizz (lower octave), "
           "the sine lead with a wider vibrato in the pauses 310 / 427 / 536 / 622")
ev(F(552), "MUSIC: THE NOSE DOMINO 552-594 keeps the groove tight (no trills); deadpan 594-632 drops to a dry bassoon tiptoe")
# ---- 704-736 back to warm: the music box returns and climbs into frame 0's A downbeat
groove(44, 46, "warm", 0.9)
for j, (o, m) in enumerate(((0.0, 64), (0.5, 68), (1.0, 71), (1.25, 74), (1.5, 76), (1.75, 80))):
    C(MB, mb(m + 12 if j > 1 else m + 12, 0.45 + 0.05 * j, 1.0), 44 + o, 1.0, -0.2 + 0.08 * j)
ev(F(704), "MUSIC: 704-736 back to warm: the drone fades, the music box returns and climbs E G# B D E G# into frame 0's A (THE LOOP)")

def env_fr(pts):
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
gDr = env_fr([(0, 0), (283, 0), (290, 1), (700, 1), (716, 0), (736, 0)])
MUS = (to_lufs(PZ, -24) + to_lufs(BN, -26) + to_lufs(MB, -26) + to_lufs(TH, -30) + to_lufs(CE, -32) + to_lufs(DR, -31) * gDr[None, :]
       + to_lufs(SH, -34))
gSec = env_fr([(0, 1), (226, 1), (230, 0.42), (242, 0.42), (248, 0.78), (281, 0.78), (285, 0.95), (704, 0.95), (720, 1.0), (736, 1)])
MUS = MUS * gSec[None, :]
del PZ, BN, MB, TH, CE, DR, SH
def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.8, 0.12, 5, 0.7)

# ============================ AMBIENCE (the cosy lab) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(736)
room = np.zeros((2, nB))
for c in range(2):
    room[c] = lp(colored(nB, ra, 1.3), 1100, 2) * (0.85 + 0.15 * smooth_noise(nB, ra, 0.15)) + 0.04 * bp(colored(nB, ra, 0.7), 1500, 5000, 1)
room = circ(norm2(room), XL)
dark = np.stack([lp(room[c], 420, 2) for c in range(2)])
tN = np.arange(N) / SR
fH = round(110 * DUR) / DUR; fA = 12 / DUR      # whole cycles per loop
hum = (np.sin(TAU * fH * tN) + 0.35 * np.sin(TAU * 2 * fH * tN + 0.4) + 0.12 * np.sin(TAU * 3 * fH * tN + 1.1)) * (0.9 + 0.1 * np.sin(TAU * fA * tN))
hum = np.stack([hum, np.roll(hum, 37)])     # ~110 Hz, an integer number of cycles per loop: loop-safe
assert abs(fH * DUR - round(fH * DUR)) < 1e-6
ticks = np.zeros((2, N)); bub = np.zeros((2, N))
for b in range(NB): C(ticks, G.clock_tick(ra, b % 2 == 1, 1.0), b, 1.0, 0.55)
for t_ in (2.1, 7.3, 11.8, 16.4, 21.2):
    x = G.bubbles(0.6, ra, 12, 350, 1600, (0.006, 0.02)); C(bub, x, fb(t_ * FPS), 1.0, -0.6)
def lev(x, db): return to_lufs(x, -30 + db)
room, dark, hum, ticks, bub = lev(room, 0), lev(dark, -2.0), lev(hum, -6.0), lev(ticks, -9.0), lev(bub, -10.0)
wDark = env_fr([(0, 0), (283, 0), (290, 1), (704, 1), (724, 0), (736, 0)])
gHum = env_fr([(0, 0), (283, 0), (287, 0.6), (295, 1), (702, 1), (706, 0), (736, 0)])
gIt = env_fr([(0, 1), (226, 1), (230, 0.55), (242, 0.55), (248, 1), (736, 1)])   # "it." (233) is a soft word: the room steps back
AMB = (room * np.sqrt(1 - wDark)[None, :] + dark * np.sqrt(wDark)[None, :] + hum * gHum[None, :] + ticks + bub) * gIt[None, :]
del room, dark, hum, ticks, bub
ev(0, "AMB: THE COSY LAB (CIRCULAR 735 -> 0): soft room tone (filtered noise) + a soft clock tick on the beat grid + faint synth flask bubbles")
ev(F(283), "AMB: 283-704 the LAMP HUM (110 Hz sine, loop-safe) under a darker room filter; warm again 704-724")
for i in range(LAST + 1):
    a_, b_ = ns(F(HARD[i])), ns(F(HARD[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX (all synthesized, no voice) ============================
def popb(r, f0=None, g=1.0):
    """one small round POP (a rising bloop + a tiny click)"""
    f0 = f0 or float(r.uniform(350, 700))
    return add(nrm(G.bloop(f0, f0 * 2.6, 0.1, 1.0, 0.025, 0.1)), 0.2 * nrm(G.tick(r, 3500, 0.001, 1.0))) * g
def tik(r, f=3400):
    """a tiny soft glassy 'tik'"""
    t = tt(0.08); y = np.sin(TAU * f * t) * np.exp(-t / 0.012) + 0.4 * np.sin(TAU * f * 1.51 * t) * np.exp(-t / 0.006)
    return add(fades(y, 0.0003, 0.01), 0.3 * nrm(G.tick(r, 5000, 0.0008, 1.0)))
def puff_soft(r, d=0.35, f=700):
    n = ns(d); t = np.arange(n) / SR
    z = lp(colored(n, r, 1.0), f * 2, 2) * np.clip(t / 0.03, 0, 1) * np.exp(-t / (d * 0.35))
    s = np.sin(phase(np.geomspace(f * 0.5, f * 0.35, n))) * np.exp(-t / 0.06) * 0.4
    return fades(nrm(z) + s, 0.003, 0.05)
def sine_glide(f0, f1, d, vib=0.0, h2=0.15, curve=1.0, vr=6.5):
    t = tt(d); u = (t / d) ** curve; f = f0 * (f1 / f0) ** u * (1 + vib * np.sin(TAU * vr * t)); ph = phase(f)
    return fades((np.sin(ph) + h2 * np.sin(2 * ph)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.4, 0.01, 0.05)
def chime(r, notes, gap=0.05, dur=0.9):
    y = np.zeros(ns(dur + gap * len(notes)))
    for j, m in enumerate(notes): G._place_mono(y, celesta(m2f(m), 0.6, r, dur), gap * j)
    return y
def sniffw(r, d=0.2, lo=1400, hi=5200, two=True):
    """a SNIFF WHOOSH: one or two short inhales of filtered NOISE (a band sweeping up); no voice, no vowel"""
    y = np.zeros(ns(d * 2 + 0.1))
    for j in range(2 if two else 1):
        dd = d * (0.55 if (two and j == 0) else 1.0); n = ns(dd); t = np.arange(n) / SR
        z = band(n, r, lambda T: np.geomspace(lo, hi, len(T)), 0.6, 0.2)
        G._place_mono(y, nrm(z) * np.sin(np.pi * np.clip(t / dd, 0, 1)) ** 1.4 * (0.75 if j == 0 and two else 1.0), j * d * 0.7)
    return fades(hp(y, 900), 0.003, 0.03)
def fizz(r, d=0.6):
    """the puff's soft airy fizz"""
    n = ns(d); t = np.arange(n) / SR
    z = bp(r.standard_normal(n), 3000, 9000, 1) * (0.6 + 0.4 * smooth_noise(n, r, 25)) * np.clip(t / 0.05, 0, 1) * np.exp(-t / (d * 0.4))
    return fades(add(nrm(z), 0.25 * nrm(G.crackle(r, d, 45, (3000, 8000), g=1.0))), 0.005, 0.08)
def eboing(r, f=330, d=0.42):
    """a big cute EYE BOING (a springy cartoon boing, high + round)"""
    return add(nrm(G.boing(r, f, d)), 0.3 * nrm(sine_glide(f * 2, f * 3.2, 0.12)))
def epop(r, f=900, star=True):
    """an eye 'pop' + a tiny pop-star sparkle"""
    y = nrm(popb(r, f))
    if star: y = add(y, 0.35 * at(nrm(chime(r, (96, 100), 0.03, 0.4)), 0.03))
    return y
def wooo(f0, f1, d, vib=0.03, vr=5.5):
    """the ghost 'wooo' = a pure sine glide with a cute vibrato (no voice, no vowel)"""
    return lp(sine_glide(f0, f1, d, vib, 0.08, 0.8, vr), 3000)
def crunch(r):
    """a soft synth popcorn crunch: 3-5 tiny filtered noise grains"""
    y = np.zeros(ns(0.12))
    for j in range(int(r.integers(3, 6))):
        n = ns(0.012); t = np.arange(n) / SR
        G._place_mono(y, bp(r.standard_normal(n), 1500, 5500, 2) * np.exp(-t / 0.003) * float(r.uniform(0.5, 1)), float(r.uniform(0, 0.08)))
    return fades(y, 0.0005, 0.01)
def plink(r, m=96, d=0.5):
    return add(nrm(celesta(m2f(m), 0.7, r, d)), 0.4 * nrm(tik(r, m2f(m) * 2)))
def cork(r):
    """a small cork-like 'pop' + a tiny glassy rattle"""
    n = ns(0.18); t = np.arange(n) / SR
    y = np.sin(phase(np.geomspace(1100, 380, n))) * np.exp(-t / 0.03) * (1 - np.exp(-t / 0.0005))
    y += hp(r.standard_normal(n), 2000) * np.exp(-t / 0.0012) * 0.8 + lp(r.standard_normal(n), 900) * np.exp(-t / 0.01) * 0.3
    y = mono(y, 0.45)
    for j in range(4): G._place_mono(y, 0.25 * (1 - 0.2 * j) * nrm(G.clink(r, 2600 + 300 * j, 0.06)), 0.07 + 0.045 * j)
    return fades(y, 0.0003, 0.03)
def clunk(r, big=1.0):
    """a chunky soft-plastic BUTTON CLUNK"""
    t = tt(0.25)
    y = add(nrm(thump(r, 200, 70, 1.0, 0.2, 0.035)), 0.5 * nrm(modal(0.25, [(480, 1.0, 0.03), (1150, 0.4, 0.015)], r)),
            0.3 * lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.004))
    return fades(lp(y, 2500 + 1000 * big), 0.0003, 0.04)
def vmmm(d=0.6, up=True):
    """the lamp's warm electric 'vmmm' rising (or winding down) into / out of the hum"""
    t = tt(d); u = t / d if up else 1 - t / d
    f = 60 + 50 * u; ph = phase(f)
    y = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph) + 0.15 * np.sin(5 * ph)) * (u ** 0.7 if up else u ** 1.5)
    return fades(y, 0.01, 0.06)
def roll(r, d=0.66, rev=False):
    """a soft fabric BLINDS ROLL (filtered noise + a soft ratchet)"""
    n = ns(d); t = np.arange(n) / SR
    z = lp(bp(colored(n, r, 0.6), 400, 3500, 1), 3000) * (0.7 + 0.3 * np.sign(np.sin(TAU * 18 * t)) * 0.5)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.6 * (np.linspace(1, 0.6, n) if not rev else np.linspace(0.6, 1, n))
    y = nrm(z) * env
    return fades(y[::-1] if rev else y, 0.01, 0.05)
def sproing(r, f0=260, f1=820, d=0.2):
    """a rising cartoon 'sproing'"""
    t = tt(d); f = np.geomspace(f0, f1, len(t)) * (1 + 0.08 * np.sin(TAU * 22 * t)); ph = phase(f)
    return fades((np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * np.clip(t / 0.01, 0, 1), 0.003, 0.03)
def boooing(r, d=0.55):
    """the stretchy rising 'boooing' (the eye pop wind-up)"""
    t = tt(d); u = t / d
    f = 180 * (700 / 180) ** (u ** 1.6) * (1 + 0.1 * u * np.sin(TAU * (9 + 9 * u) * t)); ph = phase(f)
    y = (np.sin(ph) + 0.5 * np.sin(2 * ph + 0.3) + 0.25 * np.sin(3 * ph)) * (0.3 + 0.7 * u)
    return fades(peq(y, 900, 4, 1.2), 0.01, 0.02)
def ring_burst(r, d=0.6):
    """THE RING BURST: a bright celesta / glass shimmer spreading out to the sides"""
    y = np.zeros((2, ns(d + 1.0)))
    for j, m in enumerate((88, 93, 96, 100, 103, 105, 108, 100, 105)):
        p = (-1) ** j * min(0.95, 0.15 + 0.1 * j)
        place(y, pan(celesta(m2f(m), 0.6 - 0.03 * j, r, 0.9), p), j * d / 10, 1.0)
    n = y.shape[1]; t = np.arange(n) / SR
    air = hp(r.standard_normal((2, n)), 6000) * np.exp(-t / 0.15)[None, :] * 0.08
    return y + air
def zipswish(r, d=0.4):
    """a soft fabric zip-swish rising (the collar)"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(700, 3800, len(T)), 0.5, 0.3) * (0.6 + 0.4 * np.abs(np.sin(TAU * 45 * t)))
    return fades(nrm(z) * (t / d) ** 1.2, 0.005, 0.03)
def pff(r):
    """a soft muffled 'pff' (the puff bumps the collar)"""
    n = ns(0.25); t = np.arange(n) / SR
    return fades(lp(r.standard_normal(n), 600) * np.exp(-t / 0.04) + 0.4 * np.sin(phase(np.geomspace(150, 70, n))) * np.exp(-t / 0.05), 0.002, 0.04)
def poof(r):
    """one soft round cushiony POOF"""
    return add(nrm(lp(G.powder_puff(r), 3500)), 0.4 * nrm(lp(thump(r, 110, 55, 1.0, 0.3, 0.07), 400)))
def hit0(r):
    """THE FRAME-0 HIT: the music-box motif's first note (A) + a bright pizz/celesta A minor downbeat chord + a big cute EYE BOING +
    a soft sniff whoosh tail + a soft low thump"""
    y = np.zeros((2, ns(1.4)))
    place(y, pan(mb(81, 0.9, 1.2), 0.1), 0.0, 0.55)
    for j, m in enumerate((69, 72, 76, 81)): place(y, pan(ce(m + 12, 0.8, 1.0), (-0.25, -0.05, 0.1, 0.25)[j]), 0.003 * j, 0.32)
    for j, m in enumerate((45, 57, 64)): place(y, pan(pz(m, 0.9, 0.5, 3500), 0.0), 0.0, 0.4)
    place(y, pan(nrm(lp(thump(r, 120, 50, 1.0, 0.3, 0.06), 500)), 0.0), 0.0, 0.6)
    place(y, pan(nrm(eboing(r, 360, 0.5)), -0.15), 0.004, 0.5)
    place(y, pan(nrm(sniffw(r, 0.16, 1800, 5600, False)), -0.2), 0.03, 0.18)
    return fades(y / np.abs(y).max(), 0.0002, 0.15)
def label(r, f=600): return add(nrm(popb(r, f)), 0.3 * nrm(tik(r, 2600)))

# ---- THE FRAME-0 HIT + the hook (0-83)
H(hit0(r_()), 0.0, 1.0, 0.0, "THE FRAME-0 HIT: music-box A + pizz/celesta Am chord + big cute EYE BOING + sniff tail + low thump (peak < 40 ms)")
D(epop(r_(), 1100), F(17), 0.55, -0.1, "the FEAR punch 17: a second smaller eye 'pop'")
K(chime(r_(), (88, 93), 0.04, 0.7), F(17.5), 0.35, 0.15, "FEAR 17: a soft celesta sting")
for j, fr_ in enumerate((56, 62)): D(plink(r_(), (93, 91)[j], 0.35), F(fr_), 0.28, -0.25, "the worried blink plinks 56-70" if j == 0 else None)
D(label(r_(), 620), F(46), 0.55, 0.0, "'LITERALLY' pop 46 (a round label pop)")
# ---- THE MINI CINEMA (83-332)
S(wooo(420, 640, F(20), 0.025), F(90), 0.32, 0.55, "the ghost floats in 90-110: a gentle rising SINE 'wooo' glide (no voice)")
rc = r_()
for j, fr_ in enumerate(range(86, 150, 9)):
    S(crunch(rc), F(fr_ + (j % 2) * 2), 0.18, 0.45 if j % 2 else 0.75, "POPCORN CRUNCH 86-150 (soft synth crunch ticks, PAL / PIP, panned)" if j == 0 else None)
for j in range(4):
    D(puff_soft(r_(), 0.16, 600 + 120 * j), F(114 + 3 * j), 0.32 + 0.04 * j, 0.6 - 0.05 * j, "THE PAD HOPS 114-123: four soft rising plops" if j == 0 else None)
D(add(nrm(puff_soft(r_(), 0.22, 420)), 0.35 * nrm(tik(r_(), 1800))), F(125), 0.5, 0.65, "the pads LAND on the tray ON 'sweat' 125 (a cushiony tap)")
S(wooo(380, 820, F(14), 0.06, 6.5), F(153), 0.3, 0.7, "THE GHOST'S BOO 153-167: a bigger sine 'wooo' glide up + a cute vibrato wobble")
for j, fr_ in enumerate((155, 158)): D(eboing(r_(), (420, 470)[j], 0.32), F(fr_), 0.4, (0.5, 0.75)[j], "PAL + PIP scared: two quick eye BOINGS 155 / 158" if j == 0 else None)
for j in range(4): D(popb(r_(), 900 + 180 * j), F(157 + 1.2 * j), 0.18, 0.4 + 0.12 * j, "the popcorn hops 157 (4 tiny poppy blips)" if j == 0 else None)
S(G.swish(r_(), F(10), 1.0), F(156), 0.18, 0.85, "the tray tips 156-166 (a soft tilt swish)")
for j in range(4): D(plink(r_(), (98, 100, 103, 105)[j], 0.4), F(160 + 4 * j), 0.18, 0.8, "the pads drop into the FEAR jar 160-172 (four glassy plinks)" if j == 0 else None)
S(G.swish(r_(), F(18), 1.0), F(182), 0.25, 0.0, "the glide 182-200 (a soft swish)")
D(pz(74, 0.7, 0.35, 3000), F(206), 0.35, -0.3, "the curious 'hmm?' 206 (a questioning pizz pluck, rising)")
D(pz(79, 0.6, 0.35, 3000), F(209), 0.25, -0.3)
D(label(r_(), 700), F(208), 0.5, 0.1, "'STRANGERS' pop 208")
D(cork(r_()), F(212), 0.7, -0.05, "JAR LID POP 212 (cork-like pop + tiny glassy rattle)")
S(sniffw(r_(), 0.2), F(215), 0.6, -0.3, "THE SNIFF 214-244: two filtered-NOISE sniff whooshes (BEAN 215, SCI A 221 ~'sniffed' 223)")
S(sniffw(r_(), 0.18, 1600, 5800), F(221), 0.5, 0.25)
S(fizz(r_(), 0.8), F(226), 0.25, 0.0, "the puffs rise (soft airy fizz)")
for j, fr_ in enumerate((258, 265)): D(bn(52 + 3 * j, 0.7, 0.08), F(fr_), 0.3, 0.3 + 0.1 * j, "SCI A's sideways hop 258-272 (two tiptoe bassoon blips)" if j == 0 else None)
D(clunk(r_()), F(283), 1.0, 0.3, "'Now' 283: THE BUTTON CLUNK")
S(vmmm(0.6, True), F(283.5), 0.35, 0.0, "THE LAMP clicks on 283-287: a warm electric 'vmmm' rising into the hum")
D(G.switch_click(r_()), F(284), 0.3, 0.0)
S(roll(r_(), F(20)), F(285), 0.28, -0.45, "THE BLINDS ROLL 285-305 (soft fabric roll, two windows, panned)")
S(roll(r_(), F(19)), F(286.5), 0.24, 0.35)
K(chime(r_(), (88, 91, 95, 100), 0.04, 0.8), F(289), 0.45, 0.1, "'SPOOKY MODE' pop 289: a celesta sparkle")
D(label(r_(), 520), F(289), 0.35, 0.0)
D(pz(71, 0.6, 0.3, 2400), F(288), 0.22, -0.35, "BEAN looks up 288 (a tiny questioning pluck)")
# ---- BEAN's close-up (332-552)
S(sniffw(r_(), 0.22, 1300, 5000), F(337), 0.7, -0.1, "a SNIFF whoosh ON 'smelling' 339 + the puff 336-352")
S(fizz(r_(), 0.6), F(336), 0.2, 0.15)
S(sproing(r_(), 260, 820, F(6)), F(392), 0.45, 0.0, "THE MORPH 392-397: a rising cartoon 'sproing' ...")
D(eboing(r_(), 380, 0.45), F(397.5), 0.9, 0.0, "... into ONE EYE BOING settled ON 'scared' 398")
D(label(r_(), 560), F(398), 0.35, 0.15, "'SCARED FACE' pop 398")
for j in range(2): D(plink(r_(), (91, 95)[j], 0.4), F(406 + 2.5 * j), 0.35, (-0.4, 0.4)[j], "THE TWIN CARD pop 407: two quick card plinks + a soft '=' ding" if j == 0 else None)
K(G.ding(r_(), m2f(88), 1.0, 1.0), F(411), 0.25, 0.0)
S(G.whoosh(F(12), r_(), F(11), 300, 2200, 0.8, 0.05, 0.2), F(440), 0.3, 0.0, "the push-in 440-452 (a short rising swell)")
S(boooing(r_(), F(16)), F(452), 0.55, 0.0, "THE EYE POP: a stretchy rising 'boooing' 452-468 ...")
D(add(nrm(popb(r_(), 1000)), 0.6 * nrm(G.boing(r_(), 520, 0.3))), F(469), 1.0, 0.0, "... a big cute POP ON 'wide' 469")
K(ring_burst(r_(), F(12)), F(469.5), 0.7, 0.0, "THE RING BURST 469-481 (bright celesta / glass shimmer spreading out, stereo widening)")
for j, (fr_, m) in enumerate(((499, 74), (504, 69))): D(pz(m, 0.7, 0.35, 2800), F(fr_), 0.3, 0.0, "the shrug 498-506 (two-note pluck, up then down)" if j == 0 else None)
D(label(r_(), 640), F(510), 0.45, -0.1, "'NO IDEA WHY' pop 510")
D(add(nrm(plink(r_(), 98, 0.5)), 0.4 * at(nrm(plink(r_(), 103, 0.4)), 0.05)), F(515), 0.5, 0.15, "the '?' PLINK ON 515 (bright, questioning: up a fourth)")
# ---- THE NOSE DOMINO (552-632)
for j, (s0, pop_f, p) in enumerate(((552, 558, -0.6), (560, 566, -0.2), (570, 576, 0.25))):
    S(sniffw(r_(), 0.15, 1500 + 150 * j, 5500), F(s0 + 1), 0.45, p, "THE NOSE DOMINO: a sniff whoosh + puff fizz per sniffer (SCI B 553, PIP 561, PAL 571)" if j == 0 else None)
    S(fizz(r_(), 0.35), F(s0 + 2), 0.15, p)
    D(epop(r_(), 820 * 2 ** (2 * j / 12)), F(pop_f), 0.7 + 0.1 * j, p, "RISING CHAIN OF EYE POPS 558 / 566 ('contagious' 565) / 576 (+2 semitones each, pop-star sparkle)" if j == 0 else None)
S(wooo(520, 470, F(30), 0.04, 3.0), F(582), 0.18, 0.3, "the slow drift 582-612 (a soft wavering sine glide toward BEAN)")
D(pz(62, 0.6, 0.18, 1500), F(584), 0.3, -0.2, "BEAN sees it 584 (a tiny dry pluck)")
S(zipswish(r_(), F(12)), F(600), 0.4, -0.15, "THE COLLAR ZIP / SWISH 600-612 (soft fabric zip-swish rising)")
D(pff(r_()), F(612), 0.55, -0.15, "the puff BUMPS the collar ON 612 (a soft muffled 'pff') + fizzles 612-622")
S(fizz(r_(), F(10)), F(613), 0.15, -0.15)
# ---- FOLLOW + THE LOOP (632-736)
K(chime(r_(), (84, 88, 91, 93, 96, 100), 0.045, 0.7), F(633), 0.45, -0.1, "FOLLOW rises 633-641 (a bright rising celesta sweep)")
K(chime(r_(), (100, 105), 0.03, 0.5), F(640), 0.3, 0.2, "sparkle 640")
D(pz(76, 0.6, 0.3, 3000), F(650), 0.25, 0.0, "the grin + nod 648-664 (a tiny pluck)")
D(clunk(r_(), 0.6), F(699), 0.6, 0.3, "SCI A presses the button again 698-702 (a smaller clunk)")
S(vmmm(0.3, False), F(702), 0.3, 0.0, "the lamp hum winds down 702-706")
D(poof(r_()), F(703), 0.8, 0.0, "THE POOF ON 703-704 (one soft round cushiony puff)")
S(roll(r_(), F(18), True), F(704), 0.24, -0.4, "the blinds roll up 704-722 (a soft reversed roll)")
S(roll(r_(), F(17), True), F(705), 0.2, 0.4)
S(fizz(r_(), 0.5), F(714), 0.18, -0.15, "the loop puff 714+")
S(sniffw(r_(), 0.2, 1500, 5400), F(716), 0.55, -0.15, "the sniff 714-726 (a sniff whoosh)")
D(sproing(r_(), 330, 900, F(4)), F(730), 0.35, -0.1, "the scared SNAP 730-734 -> straight into frame 0's hit (THE LOOP)")
ev(F(736) - 0.001, "THE LOOP 735 -> 0: no fade; lab air + music circular, the music-box climb + sniff + snap land on frame 0's hit")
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
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -22.0))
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
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))   # music -8 dB under every word (+ a 2.2 kHz carve)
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
assert mix.shape == (2, N) and mix.shape[1] == 1177600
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
for a_, b_, lab_ in [(0, 83, "HOOK"), (83, 240, "CINEMA"), (240, 332, "BREATH+NOW"), (332, 552, "CLOSEUP"), (552, 632, "DOMINO"),
                     (632, 704, "FOLLOW"), (704, 736, "LOOP")]:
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
    print("  ", w__, f__, *[f"{nm} {round(20 * np.log10(np.sqrt(np.mean((x[:, i0:i1] * g_) ** 2)) + 1e-12), 1)}" for nm, x in stems + [("sparkles", mk)]])
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
