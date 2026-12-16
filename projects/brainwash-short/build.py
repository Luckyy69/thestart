# Sound for "Brainwash" (BrainwashShort), Bean Stories: 26.9 s (807 frames @ 30 fps), 48 kHz stereo, N = 1291200.
# Adapted from ears-short/audio/build.py (the .py pipeline only); all own synthesis (numpy/scipy, no samples, no downloads, no voice
# cloning, no real voices, no real recordings, no human voice for any reaction: snores / "wheee" are synth tones + noise only, no OS / app
# sound, no real song, lullaby, ad jingle, cartoon or game-show cue). No sfx_gen voice functions.
# Cues keyed off /home/user/lookmatch/BRAINWASH_BRIEF.md (AUDIO) + src/videos/brainwash/story.ts (CUTS 115/291/515/598, BEAT, BLINKS, doorAt,
# splashAt, washAt, junkAt, lampAt, mouseAt, gapAt, throughAt, awakeAt, trashAt (BAG_LANDS 554/560/566/572), fogAt, rinseAt, followAt,
# wipeAt) + ../voice/words.json.
# THE SCORE (ORIGINAL), 89.22 BPM, EXACTLY 40 beats per loop (beat b at b * 32280 samples), frame 0 = a downbeat:
#   0-244: a cosy BUBBLY LULLABY-FUNK in Bb major (rocking marimba "rub-a-dub" motif, plucky synth counter-line, brushes on 2 + 4, a soft
#   kick, a warm round bass); from THE LAMP CLICK 244: a cool NIGHT-WASH LO-FI GROOVE (Gm9 | Ebmaj9 | Cm9 | F: dusty kick / rim / shaker,
#   e-piano chords, deep bass, filtered water arpeggios); 515-598 tense sparse; THE MEME 598-685 a foggy low hum + a SILENCE BEAT 628-640;
#   "rinse" 685 the bright shimmer + the marimba; FOLLOW 714 -> 807 the lullaby-funk returns and builds into frame 0's downbeat (THE LOOP).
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
FPS, TOTAL = 30, 807
DUR = TOTAL / FPS; N = 1291200
assert TOTAL * SR // FPS == N == 1291200 and abs(DUR - 807 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 40
assert N % NB == 0 and N // NB == 32280
BEAT_SAMPLES = N // NB
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261216 + 807)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections: CUTS per the brief; 115 + 598 sit under wipes, so the buses are gated only at the HARD cuts 291 / 515
CUTS = [0, 115, 291, 515, 598, 807]
HARD = [0, 291, 515, 807]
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
    """circular add at beat b (global grid, frame 0 = beat 0; beat b = sample b * 32280, NOT rounded to frames)"""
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

# ============================ THE SCORE ============================
LCH = {"Bb": (34, (70, 74, 77, 82)), "Eb": (39, (70, 75, 79, 82)), "F": (41, (72, 77, 81, 84)), "Gm": (43, (70, 74, 79, 82))}
LUNIT = {0: "Bb", 1: "Bb", 2: "Eb", 3: "F", 4: "Gm", 5: "F", 16: "Eb", 17: "F", 18: "Bb", 19: "F"}   # per 2-beat unit
MA, PL, KI, BR, BS = (np.zeros((2, N)) for _ in range(5))
EPB, ARP, LK, RIM, SHK, NBS, HUM, SPK, SWL = (np.zeros((2, N)) for _ in range(9))
ROCK = ([1, 0, 2, 0], [3, 2, 1, 2])        # the sleepy rocking "rub-a-dub" figure (two halves of a bar)
def funk(b0, b1, mar_on=True, kit_on=True):
    """THE LULLABY-FUNK on the loop grid between beats b0 and b1"""
    for b in steps(b0, b1, 0.5):
        u = int(b // 2); ch = LUNIT[u]; root, tones = LCH[ch]; k = int(round((b % 2) * 2))
        if mar_on:
            idx = ROCK[u % 2][k]; acc = (0.75, 0.5, 0.65, 0.5)[k]
            C(MA, mar(tones[idx], acc), b, 1.0, (-0.25, 0.2)[k % 2])
            if k == 3 and u % 2 == 1: C(MA, mar(tones[1], 0.4), b + 0.25, 1.0, 0.25)     # the 'rub-a' pickup
        if kit_on:
            bb = b % 4
            if bb in (1.0, 3.0): C(BR, swsh(int(b * 2), 0.6), b - 0.06, 1.0, 0.15)         # brushes on 2 + 4
            else: C(BR, btap(int(b * 2), 0.25), b, 1.0, -0.15)
            if bb in (0.0, 2.5): C(KI, kik(0.75), b, 1.0, 0.0)
        if k == 0: C(BS, bas(root, 0.55, 0.75), b, 1.0, -0.05)
        elif k == 1: C(BS, bas(root + 12, 0.2, 0.45), b + 0.25, 1.0, -0.05)
        elif k == 3: C(BS, bas(root + 7, 0.4, 0.6), b, 1.0, -0.05)
funk(0, 12.0)
CNT = [(1.5, 86), (3.5, 84), (3.75, 82), (5.5, 87), (7.5, 89), (7.75, 87), (9.5, 86), (11.5, 84)]
for b, m in CNT: C(PL, spl(m, 0.55), b, 1.0, 0.35)
ev(0, f"MUSIC: THE SCORE (ORIGINAL, Bb major, {BPM:.2f} BPM, 40 beats / loop, frame 0 = a downbeat): THE LULLABY-FUNK: rocking marimba "
      "'rub-a-dub' motif + plucky synth counter-line + brushes on 2 + 4 + soft kick + warm round bass; Bb | Eb F | Gm F")
ev(F(201), "MUSIC: THE BREATH 201-244: thins to bass + brushes (marimba / pluck / kick out); the reach 230-236 a small rise")
# ---- THE NIGHT-WASH LO-FI GROOVE (from THE LAMP CLICK 244 = beat 12.09)
NCH = {"Gm9": (43, (58, 62, 65, 69), (67, 70, 74, 77, 81)), "Eb9": (39, (55, 58, 62, 65), (63, 67, 70, 74, 77)),
       "Cm9": (36, (58, 62, 63, 67), (60, 63, 67, 70, 74)), "F": (41, (57, 60, 63, 65), (65, 69, 72, 75, 77))}
def nch(b): return "Gm9" if b < 16 else "Eb9" if b < 20 else "Cm9" if b < 24 else "F"
i244 = 244 * 1600
for j, m in enumerate(NCH["Gm9"][1]):
    xs = pan(ep(m, 0.6, 2.2 * BEAT_SEC), (-0.3, -0.1, 0.1, 0.3)[j]); EPB[:, i244 + 40 * j:i244 + 40 * j + xs.shape[1]] += xs
xs = pan(bas(43, 1.5, 0.8), 0.0); NBS[:, i244:i244 + xs.shape[1]] += xs
B_END = fb(515)
for b in steps(13.0, B_END, 0.25):
    ch = nch(b); root, voic, tones = NCH[ch]; bb = b % 4; q = int(round(bb * 4))
    if q == 0:
        for j, m in enumerate(voic): C(EPB, ep(m, 0.5, min(3.4, B_END - b) * BEAT_SEC), b + 0.01 * j, 1.0, (-0.3, -0.1, 0.1, 0.3)[j])
    if q == 10:
        for j, m in enumerate(voic[1:]): C(EPB, ep(m, 0.35, 0.8 * BEAT_SEC), b + 0.01 * j, 1.0, (-0.2, 0.0, 0.2)[j])
    if q in (0, 10): C(LK, kik(0.8, True), b, 1.0, 0.0)
    if q in (4, 12): C(RIM, rim(int(b * 4), 0.55), b, 1.0, 0.1)
    sw = 0.04 if q % 2 == 1 else 0.0
    C(SHK, shk(int(b * 4) + 9, 0.35 if q % 2 == 0 else 0.22), b + sw, 1.0, 0.3)
    if q == 0: C(NBS, bas(root, 1.4, 0.8), b, 1.0, 0.0)
    if q == 10: C(NBS, bas(root, 0.9, 0.6), b, 1.0, 0.0)
    if q == 14: C(NBS, bas(root + (7 if ch != "F" else 5), 0.4, 0.5), b, 1.0, 0.0)
    # the water arpeggios: 16ths up + down the chord tones, rising + falling like flowing water
    pat = (0, 1, 2, 3, 4, 3, 2, 1)[q % 8] ; oct_ = 12 if (int(b) // 2) % 2 == 1 and q % 8 in (3, 4, 5) else 0
    fr_ = bf(b); pp = 0.45 * np.sin(TAU * b / 8)
    if 460 <= fr_ <= 502: pp = -0.9 + 1.8 * (fr_ - 460) / 42                                 # 'flow right through': L -> R with the float
    av = 0.45 + 0.15 * np.sin(TAU * b / 2) + (0.15 if 448 <= fr_ <= 500 else 0.0)
    C(ARP, wpl(tones[pat] + oct_, av), b, 1.0, pp)
# the marimba motif returns softly as a memory
for b, m in ((14.5, 74), (15, 70), (15.5, 77), (18.5, 74), (19, 70), (19.5, 79), (22.5, 75), (23, 72), (23.5, 79)):
    C(MA, mar(m, 0.3), b, 0.5, 0.3)
ev(F(244), "MUSIC: 'Now' 244 THE LAMP CLICK: the switch to the NIGHT-WASH LO-FI GROOVE (Gm9 | Ebmaj9 | Cm9 | F: dusty kick / rim / swung shaker, "
           "e-piano chords, deep round bass, filtered chorus WATER ARPEGGIOS rising + falling; the marimba motif returns softly as a memory)")
ev(F(460), "MUSIC: 'flow right through' 460-502: the water arpeggios run across the stereo field L -> R with the duck float")
# the gaps grow 364-392: a slow upward filter swell (Ebmaj9 pad, low-pass opening 300 -> 4500 Hz)
sw_d = F(392 - 362) + 0.6
sp_ = pad([m2f(m) for m in (51, 58, 62, 65, 70)], sw_d, 0.7, rng(364), 0.5, 0.5, 2500, 9.0)
ts_ = np.arange(sp_.shape[1]) / SR; cut_ = np.interp(ts_, [0, F(30), sw_d + 0.5], [300, 4500, 1500])
for c in range(2):
    y = shape(sp_[c], lambda T, Fq: 1 / (1 + (Fq[:, None] / np.interp(T, ts_, cut_)[None, :]) ** 4), 1024, 256)[:sp_.shape[1]]
    SWL[c, 362 * 1600:362 * 1600 + len(y)] += y * np.clip(ts_ / F(28), 0, 1) ** 1.5
ev(F(362), "MUSIC: THE GAPS GROW 364-392: a slow upward filter swell (Ebmaj9 pad opening 300 -> 4500 Hz)")
# ---- SHOT 4 (HARD CUT 515): tense + sparse: bass pulse + ticking hats (the clock is in the sfx)
i515 = 515 * 1600
xs = pan(bas(43, 0.3, 0.75), 0.0); NBS[:, i515:i515 + xs.shape[1]] += xs
for b in steps(26.0, fb(596), 0.5):
    if b % 1 == 0: C(NBS, bas(43 if b < 28 else 45, 0.3, 0.7), b, 1.0, 0.0)
    else: C(SHK, G.hat(rng(int(b * 2)), 0.5, 0.05, 0.008), b, 1.0, 0.35)
    if b % 4 == 0: C(LK, kik(0.6, True), b, 1.0, 0.0)
ev(F(515), "MUSIC: HARD CUT 515 'Skip sleep': the groove drops to a tense sparse version (Gm bass pulse + ticking hats)")
# ---- THE MEME 598-690: THE FOGGY LOW HUM (a soft detuned low pad, muffled, the beat gone)
hd = F(690 - 594)
hum = pad([m2f(m) for m in (31, 43, 50, 55, 58)], hd, 0.8, rng(598), 0.35, 0.6, 320, 16.0)
hum = np.stack([lp(hum[c], 520) for c in range(2)]) * (1 + 0.12 * np.sin(TAU * 0.7 * np.arange(hum.shape[1]) / SR))[None, :]
HUM[:, 594 * 1600:594 * 1600 + hum.shape[1]] += hum
ev(F(598), "MUSIC: THE MEME 598-685: THE FOGGY LOW HUM (detuned low Gm pad, muffled, no beat); THE SILENCE BEAT 628-640 (music near zero, voice untouched)")
# ---- 'rinse' 685: the groove returns bright: a cymbal-free shimmer + the marimba motif; FOLLOW 714: the lullaby-funk
spk = pad([m2f(m) for m in (74, 77, 81, 86)], F(26), 0.5, rng(685), 0.08, 0.6, 6000, 6.0)
spk = np.stack([hp(spk[c], 1200) for c in range(2)]) * (0.75 + 0.25 * np.sin(TAU * 6.0 * np.arange(spk.shape[1]) / SR))[None, :]
SPK[:, 685 * 1600:685 * 1600 + spk.shape[1]] += spk
funk(34.0, 35.5, True, False)
funk(35.5, 40.0, True, True)
for b, m in ((35.5, 86), (37.5, 84), (37.75, 82), (39.0, 86), (39.5, 89), (39.75, 91)): C(PL, spl(m, 0.55), b, 1.0, 0.35)
# THE LOOP build 38-40: bass walk-up F G A -> Bb (frame 0), marimba run, a brush roll swelling into frame 0's downbeat
for b, m in ((38.0, 41), (38.5, 41), (39.0, 43), (39.5, 45)): C(BS, bas(m - 12, 0.4, 0.75), b, 1.0, -0.05)
for j, m in enumerate((72, 74, 77, 79)): C(MA, mar(m, 0.45 + 0.08 * j), 39.0 + 0.25 * j, 0.8, -0.2 + 0.13 * j)
for b in steps(38.5, 40.0, 0.125): C(BR, swsh(int(b * 8) + 77, 0.2 + 0.45 * (b - 38.5) / 1.5, 0.1), b, 1.0, 0.1)
ev(F(685), "MUSIC: 'rinse' 685: the groove returns bright (a cymbal-free high shimmer + the marimba motif + bass)")
ev(F(714), "MUSIC: FOLLOW 714 -> 807: the lullaby-funk is back (kit + bass + marimba + pluck) and builds into frame 0's downbeat "
           "(bass walk-up F G A -> Bb, marimba run, swelling brush roll)")

def env_fr(pts):
    """frame-keyed gain automation over the whole loop"""
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
FR = np.arange(N) / SR * FPS
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
gThin = env_fr([(0, 1), (200, 1), (214, 0.1), (244, 0.1), (244.5, 1), (807, 1)])          # marimba + pluck + kick thin in THE BREATH
gArp = env_fr([(0, 0), (244, 0), (262, 1), (807, 1)])                                     # the arpeggios fade in after the click
gHum = env_fr([(0, 0), (594, 0), (602, 1), (684, 1), (700, 0), (807, 0)])                 # the hum lifts away 686-700
gSil = env_fr([(0, 1), (624, 1), (628, 0.03), (640, 0.03), (645, 1), (807, 1)])           # THE SILENCE BEAT
MUS = (to_lufs(MA, -21) * gThin + to_lufs(PL, -25) * gThin + to_lufs(KI, -27) * gThin + to_lufs(BR, -30) + to_lufs(BS, -21)
       + to_lufs(EPB, -23) + to_lufs(ARP, -25) * gArp + to_lufs(LK, -26) + to_lufs(RIM, -30) + to_lufs(SHK, -33) + to_lufs(NBS, -21)
       + to_lufs(HUM, -22) * gHum + to_lufs(SPK, -28) + to_lufs(SWL, -24))
MUS = MUS * gSil[None, :]
del MA, PL, KI, BR, BS, EPB, ARP, LK, RIM, SHK, NBS, HUM, SPK, SWL

def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.7, 0.1, 5, 0.7) * gSil[None, :]

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(807)
def air(cut_lo, cut_hi, n=N):
    out = np.zeros((2, n))
    for c in range(2): out[c] = bp(colored(n, ra, 1.0), cut_lo, cut_hi, 1) * (0.75 + 0.25 * smooth_noise(n, ra, 0.18))
    return norm2(out)
dusk = circ(0.65 * norm2(G.room_tone(nB / SR, ra, 1.1)) + 0.3 * air(250, 1800, nB), XL)          # warm room tone + far quiet evening air
bathA = 0.6 * norm2(G.room_tone(N / SR, ra, 1.3)) + 0.4 * norm2(np.stack([lp(c_, 3500) for c_ in G.water_bed(N / SR, ra, 0.35, 0.5)]))
flow = np.stack([bp(colored(N, ra, 0.7), 200, 1800, 1) * (0.6 + 0.4 * smooth_noise(N, ra, 0.4)) for _ in range(2)])
bathA = bathA + 0.35 * norm2(flow) * np.clip((FR - 244) / 16, 0, 1)[None, :]                     # the night wash adds a flowing-water bed
cells = np.stack([lp(colored(N, ra, 1.3), 450) * (0.7 + 0.3 * smooth_noise(N, ra, 0.25)) for _ in range(2)])
cells = norm2(cells) + 0.5 * norm2(np.stack([lp(G.bubbles(N / SR, ra, 5.0, 250, 1100, (0.01, 0.04), rise=(3, 8)), 1600) for _ in range(2)]))
night = 0.75 * norm2(G.room_tone(N / SR, ra, 0.7)) + 0.15 * air(300, 1200)
morn = 0.7 * norm2(G.room_tone(N / SR, ra, 1.0)) + 0.25 * air(1200, 6000)
del flow
def lev(x, db): return to_lufs(x, -30 + db)
dusk, bathA, cells, night, morn = lev(dusk, 0), lev(bathA, 1.5), lev(cells, 1.0), lev(night, -2.0), lev(morn, 0)
wD = env_fr([(0, 1), (110, 1), (116, 0), (770, 0), (800, 1), (807, 1)])
wB = env_fr([(0, 0), (110, 0), (116, 1), (290.99, 1), (291, 0), (807, 0)])
wC = env_fr([(0, 0), (290.99, 0), (291, 1), (514.99, 1), (515, 0), (807, 0)])
wN = env_fr([(0, 0), (514.99, 0), (515, 1), (594, 1), (600, 0), (807, 0)])
wM = env_fr([(0, 0), (594, 0), (600, 1), (770, 1), (800, 0), (807, 0)])
AMB = (dusk * np.sqrt(wD) + bathA * np.sqrt(wB) + cells * np.sqrt(wC) + night * np.sqrt(wN) + morn * np.sqrt(wM))
AMB = AMB * (0.4 + 0.6 * gSil)[None, :]
del dusk, bathA, cells, night, morn
ev(0, "AMB: THE BEDROOM at dusk (CIRCULAR 806 -> 0): soft warm room tone + far quiet evening air (filtered noise; no birds, no traffic)")
ev(F(115), "AMB: THE BATH 115-291: a soft wet warm room tone, faint drips + a gentle water lap; from 244 a soft flowing-water bed")
ev(F(291), "AMB: THE CELLS 291-515: a muffled underwater-ish bed + slow bubble trickles")
ev(F(515), "AMB: THE BEDROOM at night 515-598: a quiet night tone (+ the clock in the sfx)")
ev(F(598), "AMB: THE MORNING 598-770: a bright soft room tone; 770-800 back to dusk (loop-safe)")
for i in range(LAST + 1):
    a_, b_ = ns(F(HARD[i])), ns(F(HARD[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX (all synthesized) ============================
def popb(r, f0=None, g=1.0):
    """one small round BUBBLE POP (a rising bloop + a tiny wet click)"""
    f0 = f0 or float(r.uniform(350, 700))
    return add(nrm(G.bloop(f0, f0 * 2.6, 0.1, 1.0, 0.025, 0.1)), 0.2 * nrm(G.tick(r, 3500, 0.001, 1.0))) * g
def hit0(r):
    """THE FRAME-0 BUBBLE-POP HIT: a cluster of 4 bubble pops + a warm low thump + a marimba stab; peak < 40 ms"""
    y = np.zeros((2, ns(1.0)))
    for j, (dt, f0, p) in enumerate(((0.0, 520, -0.3), (0.007, 760, 0.3), (0.016, 430, -0.1), (0.026, 980, 0.2))):
        place(y, pan(nrm(popb(r, f0)), p), dt, 0.7 - 0.08 * j)
    place(y, pan(nrm(thump(r, 150, 48, 1.0, 0.35, 0.07)), 0), 0.0, 0.85)
    stab = np.zeros(ns(1.0))
    for j, m in enumerate((58, 70, 74, 77, 82)): G._place_mono(stab, mar(m, 0.85, 0.8), 0.002 * j)
    place(y, pan(nrm(stab), 0.1), 0.0, 0.6)
    return fades(y / np.abs(y).max(), 0.0002, 0.1)
def splash(r, big=1.0):
    """a bright watery splash: a filtered-noise burst + a bubbly cloud of pitched plinks"""
    d = 0.9; n = ns(d); t = np.arange(n) / SR
    burst = bp(colored(n, r, 0.4), 700, 7000, 2) * (1 - np.exp(-t / 0.003)) * np.exp(-t / (0.09 * big))
    body = lp(r.standard_normal(n), 900) * np.exp(-t / 0.05) * 0.5
    pl = G.bubbles(d, r, 90, 600, 3200, (0.004, 0.02), np.exp(-t / 0.2), rise=(6, 18))
    return fades(nrm(burst) + body + 0.7 * nrm(pl), 0.0005, 0.08)
def gloop(r, f0=520, f1=160, d=0.22):
    """a quick 'gloop' down (a falling bloop, a few bubbles)"""
    return fades(add(nrm(lp(G.bloop(f0, f1, d, 1.0, 0.07, 0.25), 2500)), 0.3 * nrm(G.bubbles_small(r, d, 30))), 0.001, 0.03)
def plink(r, f=2400): return fades(np.sin(phase(f * (1 + 0.25 * (1 - np.exp(-tt(0.08) / 0.01))))) * np.exp(-tt(0.08) / 0.018), 0.0005, 0.01)
def tblock(r, f=520, g=1.0):
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def snore(r, d=1.4, f0=72, bright=900, hi=False):
    """a SYNTH snore: filtered noise breathing + a low sine purr (no voice)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    env = np.sin(np.pi * np.clip(u, 0, 1)) ** 1.5
    nz = bp(colored(n, r, 0.6), bright * 0.35, bright, 1) * (0.6 + 0.4 * np.sin(TAU * 28 * t))
    purr = np.sin(phase(np.full(n, f0) * (1 + 0.05 * np.sin(TAU * 0.8 * t)))) * (0.5 + 0.5 * np.sin(TAU * 26 * t))
    y = (0.6 * nrm(nz) + nrm(purr)) if not hi else (0.25 * nrm(nz) + nrm(np.sin(phase(np.geomspace(1700, 2500, n) * (1 + 0.01 * np.sin(TAU * 7 * t))))))
    return fades(y * env, 0.02, 0.05)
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
def bub_shimmer(r, d, up=True):
    """a rising bubbly shimmer (bubble plinks gliding up in density + pitch + an airy band)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    pl = G.bubbles(d, r, np.interp(t, [0, d], [20, 160]), 500, 3800, (0.004, 0.015), (u if up else 1 - u) ** 1.5, rise=(8, 25))
    z = band(n, r, lambda T: np.geomspace(1500, 7000, len(T)), 0.6, 0.3) * u ** 2
    y = nrm(pl) + 0.35 * nrm(z)
    return fades(y if up else y, 0.01, 0.01)
def rustle(r, d=0.3): return fades(nrm(bp(r.standard_normal(ns(d)), 900, 4500, 1)) * np.sin(np.pi * tt(d) / d) ** 2, 0.01, 0.02)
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
def water_whoosh(r, d=0.7, peak=0.3, lo=220, hi=1600, bub=60):
    """a rolling flowing-water whoosh: a wave-swell band of noise + a bubbly cloud"""
    n = ns(d); t = np.arange(n) / SR
    w = G.whoosh(d, r, peak, lo, hi, 1.0, d * 0.35, 0.1)
    env = np.where(t < peak, (t / peak) ** 1.5, np.exp(-(t - peak) / (d * 0.35)))
    b_ = G.bubbles(d, r, bub, 350, 2200, (0.006, 0.025), env, rise=(4, 12))
    return fades(nrm(w) + 0.45 * nrm(b_), 0.01, 0.06)
def sine_glide(f0, f1, d, vib=0.0, h2=0.15, curve=1.0):
    t = tt(d); u = (t / d) ** curve; f = f0 * (f1 / f0) ** u * (1 + vib * np.sin(TAU * 6.5 * t)); ph = phase(f)
    return fades((np.sin(ph) + h2 * np.sin(2 * ph)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.4, 0.01, 0.05)
def ceramic(r): return fades(modal(0.25, [(1900, 1.0, 0.03), (4650, 0.45, 0.012), (7300, 0.2, 0.006)], r) + lp(r.standard_normal(ns(0.25)), 2000) * np.exp(-tt(0.25) / 0.002) * 0.4, 0.0003, 0.03)
def bagthud(r, k=1.0):
    """a soft heavy trash-bag THUMP + a papery / plasticky rustle"""
    return add(nrm(thump(r, 110 - 10 * k, 45, 1.0, 0.35, 0.06 + 0.02 * k)), (0.35 + 0.1 * k) * nrm(G.crackle(r, 0.25, 260, (1200, 6000), [(0, 1), (0.3, 0.5), (1, 0)], 1.0)))

# 1 THE BEDROOM, dusk (0-115)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 BUBBLE-POP HIT under the hook: 4 synthesized bubble pops + a warm low thump + a marimba Bb stab (also the loop landing)")
for j, fr_ in enumerate((3, 10, 18, 27, 789, 796, 802)):
    D(popb(r_()), F(fr_), 0.022, 0.25 + 0.05 * (j % 3), "door bubbles leaving the door: soft bubble pops (loop-safe 3-27 + 789-802)" if j == 0 else None)
for j, fr_ in enumerate((5, 12, 19, 26)):
    D(G.squeak(r_(), (1100, 1250)[j % 2], (1500, 1700)[j % 2], 0.12, 1.0, 40), F(fr_), 0.035, 0.25, "SPONGE SQUEAKS on the scrub 4-32 (short pitched synth squeaks)" if j == 0 else None)
D(gloop(r_()), F(33), 0.05, 0.2, "the dunk 33-39: a quick 'gloop' down")
H(splash(r_()), F(39) - 0.005, 0.55, 0.15, "'bath' 39: THE SPLASH (bright filtered-noise burst + bubbly pitched plinks)")
for j, fr_ in enumerate((45, 52, 61, 71)):
    D(plink(r_(), (2600, 2200, 2900, 2400)[j]), F(fr_), 0.03, 0.2 + 0.1 * (j % 2), "drips 44-74 (tiny plinks)" if j == 0 else None)
S(snore(r_(), 1.5), F(52), 0.022, -0.35, "a soft SYNTH SNORE from BEAN 52-97 (filtered noise + low sine purr, no voice)")
D(add(nrm(tblock(r_(), 330, 1.0)), 0.5 * nrm(blip_note(392, 370, 0.18))), F(89), 0.05, 0.2, "'Seriously' 68: a tiny deadpan 'bonk' on Brainy's nod (just after the word, 89)")
D(G.squeak(r_(), 900, 1400, 0.14, 1.0, 35), F(94), 0.03, 0.25, "the wave 92-100: a little squeak")
pn = ns(F(26)); pu = np.linspace(0, 1, pn)
S(fades(band(pn, r_(), lambda T: np.geomspace(300, 2600, len(T)), 0.8, 0.3) * pu ** 1.8, 0.02, 0.01), F(88), 0.05, 0, "THE PUSH 88-114: a soft rising whoosh")
S(bub_shimmer(r_(), F(10)), F(100), 0.05, 0.0, "THE BUBBLE WIPE 100-110: a rising bubbly shimmer ...")
S(add(nrm(G.bloop(160, 480, 0.35, 1.0, 0.14, 0.15)), 0.4 * nrm(lp(thump(r_(), 120, 60, 1.0, 0.3, 0.08), 500))), F(110), 0.09, 0.0, "... into a soft 'bloop' at full cover 110 (cut 115 under it)")
rv = bub_shimmer(r_(), F(6))[::-1].copy()
S(rv, F(116), 0.03, 0.0, "the iris opens 116-121: a reverse bubble shimmer")
# 2 THE BATH (115-290)
S(water_whoosh(r_(), F(16), F(8)), F(133), 0.09, -0.3, "THE WASH 134-148: a rolling FLOWING-WATER WHOOSH (wave swell)")
jn = ns(F(42)); jt = np.arange(jn) / SR
jw = band(jn, r_(), lambda T: 500 + 700 * np.sin(TAU * 1.6 * T) ** 2, 0.7, 0.4) * np.sin(np.pi * jt / jt[-1]) ** 0.8
p_ = np.linspace(-0.4, 0.7, jn); jp = np.stack([jw * np.cos((p_ + 1) * np.pi / 4), jw * np.sin((p_ + 1) * np.pi / 4)])
S(nrm(jp), F(148), 0.05, 0, "the JUNK SWOOSH 148-190: a long swirling swoosh panning toward the arch (R) ...")
for j, fr_ in enumerate((151, 157, 168, 179, 186)):
    D(lp(tblock(r_(), (260, 340, 300, 380, 280)[j], 1.0), 2500), F(fr_), 0.03, -0.2 + 0.2 * j, "... + little tumbling plonks" if j == 0 else None)
D(add(nrm(popb(r_(), 450)), 0.3 * nrm(G.tick(r_(), 3200, 0.0015, 1.0))), F(160), 0.045, 0.3, "'JUNK' label pop 159-165")
for j, fr_ in enumerate((176, 182, 188, 194)):
    D(popb(r_(), 600 + 90 * j), F(fr_), 0.025, -0.3 + 0.2 * j, "THE DAY REEL 174-198: four tiny pops, one per icon" if j == 0 else None)
S(riser(r_(), F(14), 500, 3000), F(229), 0.03, 0.3, "the reach 230-236: a little anticipating rise")
H(add(nrm(G.switch_click(r_())), 0.5 * nrm(thump(r_(), 150, 55, 1.0, 0.15, 0.04))), F(244), 0.6, 0.3, "'Now' 244: THE LAMP CLICK (crisp chunky switch click + a small kick) ...")
sh_n = ns(1.0); sh_t = np.arange(sh_n) / SR
shm = band(sh_n, r_(), lambda T: np.geomspace(1500, 6500, len(T)), 0.6, 0.3) * np.clip(sh_t / 0.15, 0, 1) * np.exp(-np.maximum(sh_t - 0.15, 0) / 0.35)
S(add(nrm(shm), 0.6 * nrm(twinkles(r_(), 0.35, 5, 90, 102))[:sh_n]), F(244) + 0.02, 0.04, 0.0, "... + a cool SHIMMER swell (the switch to the night-wash groove)")
# 3 THE CELLS (291-514)
D(add(nrm(G.page(r_(), 1.0)), 0.6 * nrm(popb(r_(), 380))), F(291) + 0.01, 0.04, 0.35, "THE MOUSE CARD pop 290-296 (a soft paper pop)")
for j, fr_ in enumerate((298, 310)):
    D(snore(r_(), 0.45, hi=True), F(fr_), 0.012, 0.35, "the MOUSE SNORE: a tiny high synth snore-whistle on 298 + 310 (no voice)" if j == 0 else None)
for j, (fr_, m) in enumerate(zip((330, 338, 348, 356), (70, 72, 74, 75))):
    D(blip_note(m2f(m) * 0.94, m2f(m), 0.2), F(fr_), 0.035, (-0.3, -0.1, 0.1, 0.3)[j], "the CELLS 'BOOP' on 330 / 338 / 348 / 356 (round soft pitched boops, rising a step each)" if j == 0 else None)
S(G.balloon_stretch(F(28), r_()), F(364), 0.012, 0.0, "the gaps grow 364-392: a soft stretchy creak (+ the music's filter swell)")
ta = np.zeros(ns(1.0))
for m, dt, dd in ((77, 0.0, 0.11), (82, 0.12, 0.5)):
    for x_ in (spl(m, 0.8), 0.7 * cel(m + 12, 0.7, dd + 0.4), 0.5 * fm_bell(m2f(m), dd + 0.3, 0.7, 2.0, 1.5, 0.05, 0.25, rng(m))):
        G._place_mono(ta, x_[:ns(1.0) - ns(dt)], dt)
K(fades(ta, 0.001, 0.1), F(375), 0.85, 0.2, "'sixty' 376: THE +60% STING (bright two-note 'ta-daa' synth sting on the label settle 375)")
S(water_whoosh(r_(), F(20), F(9), 250, 2000, 80), F(449), 0.08, -0.4, "the wash pours in 450-468 (a flowing-water whoosh)")
wh = sine_glide(480, 1350, F(36), 0.012, 0.2, 0.7)
wn_ = len(wh); pw = np.linspace(-0.8, 0.8, wn_)
S(np.stack([wh * np.cos((pw + 1) * np.pi / 4), wh * np.sin((pw + 1) * np.pi / 4)]), F(463), 0.02, 0, "Brainy's ride 462-500: a synth 'wheee' (a sine glide up, no voice), L -> R")
H(splash(r_(), 0.8), F(484) - 0.005, 0.35, 0.3, "'through' 484: the SPLASH")
# 4 THE BEDROOM at night (515-597)
D(add(nrm(sine_glide(180, 2200, 0.18, 0, 0.3, 1.6)), 0.4 * nrm(swipe(r_(), 0.16, 800, 6000))), F(515) + 0.002, 0.05, -0.1, "THE JOLT 515: a quick springy synth zip up (no boing)")
for j, b in enumerate(steps(fb(516), fb(597), 0.5)):
    tk = (b % 1 == 0)
    D(tblock(r_(), 2400 if tk else 1800, 1.0), b * BEAT_SEC, 0.03 if tk else 0.022, -0.45, "THE CLOCK TICKS: a crisp tick-tock on every beat 516-597" if j == 0 else None)
D(ratchet(r_(), F(24), 1400, 2600, 40, 70), F(520), 0.03, -0.45, "the hands whizzing 520-544 (a fast ratchet whirr)")
D(add(nrm(G.bloop(260, 900, 0.14, 1.0, 0.04, 0.2)), 0.4 * nrm(G.tick(r_(), 2500, 0.001, 1.0)), 0.4 * nrm(lp(thump(r_(), 200, 90, 1.0, 0.1, 0.02), 800))), F(540), 0.04, 0.25, "the door pop 540 (a cork-ish synth pop)")
for j, fr_ in enumerate((554, 560, 566, 572)):
    S(swipe(r_(), 0.2, 500, 2500), F(fr_ - 7), 0.02, 0.2, "a whoosh on each throw 547-565" if j == 0 else None)
    H(bagthud(r_(), 1 + 0.3 * j), F(fr_), 0.22 + 0.04 * j, 0.25, "TRASH-BAG THUDS on 554 / 560 / 566 / 572 (soft heavy thumps + a papery rustle, bigger each time)" if j == 0 else None)
D(add(nrm(thump(r_(), 170, 50, 1.0, 0.22, 0.04)), 0.5 * nrm(tblock(r_(), 240, 1.0))), F(563), 0.07, -0.05, "'piles' 563: the STAMP slam (a short punchy low thunk)")
fw = G.whoosh(F(16), r_(), F(8), 150, 700, 1.0, F(4), 0.05)
S(lp(fw, 1100), F(590), 0.08, 0.0, "THE FOG WIPE 590-606: a soft muffled fog WHOOSH (low filtered noise swell; cut 598 under it)")
# 5 THE MORNING (598-806)
D(lp(poof(r_()), 1800), F(610), 0.04, 0.0, "'foggy' 610: a soft 'fwump' puff")
ev(F(626), "THE SILENCE BEAT 628-640: music + sfx near zero, the voice untouched")
D(blip_note(900, 700, 0.1), F(641), 0.015, 0.0, "the slow blink 641 (a tiny soft blip)")
D(G.clink(r_(), 2600, 0.15, 0.8), F(662), 0.025, 0.3, "the bucket lift 660-668 (a light clink)")
S(water_whoosh(r_(), F(14), F(4), 400, 2600, 120), F(682), 0.06, 0.25, "'rinse' 685: THE RINSE: a bright bubbly pour 682-694 ...")
run = np.zeros(ns(1.4))
for j, m in enumerate((82, 86, 89, 94, 98, 101, 106)): G._place_mono(run, celesta(m2f(m), 0.6, r_(), 0.7), 0.045 * j)
K(add(run, 0.4 * nrm(twinkles(r_(), 0.3, 5, 98, 108))[:len(run)]), F(690), 0.35, 0.15, "... + the RINSE SPARKLE 690 (a glittery chime run up)")
D(ceramic(r_()), F(701), 0.03, -0.1, "the mug set down 698-704 (a soft ceramic tap)")
K(twinkles(r_(), 0.3, 6, 96, 108), F(706), 0.3, -0.2, "'Follow' 714: the sign sparkle 706 (a bright twinkle)")
for j, fr_ in enumerate((722, 738)):
    D(blip_note(500 + 80 * j, 900 + 120 * j, 0.12), F(fr_), 0.015, 0.3, "Brainy's cheer 716-752: two tiny happy synth 'bwip's" if j == 0 else None)
D(poof(r_()), F(760), 0.05, -0.2, "THE POOF 760-768: a soft puff ...")
D(poof(r_()), F(764), 0.035, 0.1, "... + the table poof 762-770")
S(rustle(r_(), 0.7), F(770), 0.025, -0.1, "the lie-down 768-790: a soft quilt rustle")
D(gloop(r_(), 600, 180, 0.25), F(778), 0.035, 0.25, "Brainy ducks in 776-786: a 'gloop'")
D(add(nrm(blip_note(420, 900, 0.12)), 0.4 * nrm(G.bubbles_small(r_(), 0.3, 40))), F(791), 0.03, 0.25, "... and pops up 790-800: a bubbly 'blip' + bubbles")
S(bub_shimmer(r_(), F(16)), F(791), 0.03, 0.15, "790-806 builds into frame 0's bubble-pop hit (THE LOOP): a rising bubbly shimmer + the brush roll")
ev(F(807) - 0.001, "THE LOOP 806 -> 0: no fade; room tone + music circular, the walk-up + brush roll land on frame 0's bubble-pop hit + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "s": (make_ir(0.6, 47, pre=0.006, hf=0.6), 0.08),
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
    i0 = ns(F(HARD[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
del B
for fr_ in HARD[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(115), "CUT 115 under THE BUBBLE WIPE (covered by the bloop, no gate)"); ev(F(598), "CUT 598 under THE FOG WIPE (covered by the fog whoosh, no gate)")
SILG = env_fr([(0, 1), (624, 1), (628, 0.08), (640, 0.08), (645, 1), (807, 1)])
for k in ("s", "d", "k"): BUS[k] = BUS[k] * SILG[None, :]

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -24.0))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -32.0))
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
assert mix.shape == (2, N) and mix.shape[1] == 1291200
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 60, "HOOK"), (60, 115, "SERIOUSLY"), (115, 201, "WASH+JUNK"), (201, 244, "BREATH"), (244, 291, "LAMP"), (291, 364, "MOUSE+BOOP"),
                     (364, 444, "GAPS+60"), (444, 515, "FLOW"), (515, 598, "NIGHT"), (598, 685, "MEME"), (685, 714, "RINSE"), (714, 770, "FOLLOW"), (770, 807, "LOOP")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("SPLASH 39", 39, 45), ("CLICK 244", 244, 250), ("STING 375", 375, 381), ("SPLASH 484", 484, 490),
                     ("THUDS 554", 554, 575), ("RINSE 685", 685, 694), ("FOLLOW 706", 706, 714)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
