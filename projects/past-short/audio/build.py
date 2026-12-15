# Sound for "Past" (PastShort), Bean Stories: 22.9333 s (688 frames @ 30 fps), 48 kHz stereo, N = 1100800.
# Adapted from bones-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app sound, no real song, jingle, ident, cartoon score or game-show cue). No sfx_gen voice functions are used.
# Cues keyed off /home/user/lookmatch/PAST_BRIEF.md (AUDIO) + src/videos/past/story.ts (CUTS 199/301/538, PAUSE 261-301, PIECES, CANS,
# playAt, bufferAt, endAt, loop 660-688) + ../voice/words.json.
# THE SCORE: an ORIGINAL playful "TAPE-ECHO / DELAYED" cue in F major at 83.72 BPM, EXACTLY 32 beats per loop (beat b at b * 34400 samples):
# a soft e-piano / vibraphone lead answered by its own late dotted-eighth tape echo (wow + flutter + warm low-pass), warm muted bass, brushes,
# glock sparkle; THE CONTROL CORNER (301-538) turns into a busy TV-STUDIO GROOVE (same key, same tempo).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, celesta, sub_bass, vibes, brush, snare, cymbal)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 688
DUR = TOTAL / FPS; N = 1100800
assert TOTAL * SR // FPS == N == 1100800 and abs(DUR - 688 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 34400
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 688)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 199, 301, 538, 688]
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

# ============================ PAST KIT (own synthesis) ============================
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
def ep(m, vel=0.6, dur=1.0):
    """a soft electric piano (FM tine: 1:1 modulator with a decaying index + a short tine 'ping' + gentle tremolo)"""
    f = m2f(m); t = tt(dur)
    I = 0.25 + 1.5 * vel * np.exp(-t / 0.22)
    y = np.sin(TAU * f * t + I * np.sin(TAU * f * t)) * np.exp(-t / (1.1 * (262 / f) ** 0.35))
    y += 0.22 * vel * np.sin(TAU * f * 7.0 * t) * np.exp(-t / 0.012) + 0.12 * np.sin(TAU * 2 * f * t) * np.exp(-t / 0.25)
    y *= np.clip(t / 0.0015, 0, 1) * (1 - 0.1 * (0.5 + 0.5 * np.sin(TAU * 4.6 * t)))
    return fades(lp(y * vel, 5500), 0.001, 0.06)
@lru_cache(maxsize=None)
def vib(m, vel=0.6, dur=1.2):
    return vibes(m2f(m), vel, rng(int(m * 29 + vel * 100)), dur, None, 5.2, 0.22)
@lru_cache(maxsize=None)
def gl(m, vel=0.6, dur=0.9):
    return glock(m2f(m), vel, rng(int(m * 53 + vel * 100)), dur)
@lru_cache(maxsize=None)
def mbass(m, dur=0.35, vel=0.8):
    """a warm MUTED bass: round sub + a dark short pluck"""
    y = np.zeros(ns(dur + 0.2)); s_ = sub_bass(m2f(m), dur, vel, 0.06); y[:len(s_)] += s_
    p_ = 0.35 * lp(pluck(m2f(m), vel, rng(m), dur + 0.1, 0.35, 0.22), 800); y[:len(p_)] += p_[:len(y)]
    return fades(y, 0.001, 0.03)
@lru_cache(maxsize=None)
def clav(m, vel=0.6, d=0.17):
    """a clavinet-style synth stab: a bright string pluck, high-passed, with a nasal mid bump, short"""
    y = pluck(m2f(m), vel, rng(int(m * 7 + 3)), d + 0.05, 0.95, 0.07)[:ns(d)]
    y = peq(hp(y, 280), 1400, 7, 1.3) * np.exp(-tt(d) / 0.07)
    return fades(lp(y, 6000), 0.0005, 0.02)
@lru_cache(maxsize=None)
def kick(seed=1, g=1.0): return thump(rng(seed), 130, 48, g, 0.3, 0.06)
@lru_cache(maxsize=None)
def sn(seed=1, vel=0.5): return snare(vel, rng(seed), 0.22, 1.35, 0.55)
@lru_cache(maxsize=None)
def hh(seed=1, g=1.0): return G.hat(rng(seed), g, 0.05, 0.01)
@lru_cache(maxsize=None)
def br(seed=1, vel=0.5, swish=False): return brush(vel, rng(seed), 0.35 if not swish else 0.3, swish)
def ep_chord(ms, vel=0.5, dur=0.6, spread=0.0):
    y = np.zeros(ns(dur + spread * len(ms)) + 10)
    for j, m in enumerate(ms):
        x = ep(m, vel, dur); i = ns(spread * j); y[i:i + len(x)] += x
    return y
def stall_chord(ms, d, r):
    """THE MEME: a held chord on a 'slowing tape': saw-ish voices sagging ~40 cents with a warble, low-passed"""
    t = tt(d); u = t / d
    sag = 1 - 0.024 * u ** 1.6; wob = 1 + 0.005 * np.sin(TAU * 2.6 * t) + 0.002 * np.sin(TAU * 7.3 * t)
    y = np.zeros(len(t))
    for j, m in enumerate(ms):
        ph = phase(m2f(m) * sag * wob * (1 + 0.0015 * (j - 1)))
        y += sum(np.sin(k * ph + j) / k ** 1.3 for k in range(1, 8))
    y = lp(y, 1500) * np.clip(t / 0.08, 0, 1) * (1 - 0.12 * u)
    return fades(y, 0.01, 0.06)

def tape_echo(x, beats=0.75, fbk=0.35, reps=5, cut=2800, wet=0.55):
    """THE TAPE ECHO (music only): a dotted-eighth circular delay with wow (16 cycles / loop) + flutter (138 / loop), a warm low-pass
    darkening every repeat, ping-pong; loop-safe (periodic interpolation over N)"""
    idx = np.arange(N, dtype=float); D_ = beats * N / NB
    wob = 0.0011 * SR * np.sin(TAU * 16 * idx / N) + 0.00025 * SR * np.sin(TAU * 138 * idx / N)
    y = np.zeros_like(x); cur = x
    for k in range(1, reps + 1):
        src = idx - D_ - wob
        cur = np.stack([np.interp(src, idx, cur[c], period=N) for c in range(2)])
        cur = lp(hp(cur, 180), cut)[::-1]
        y += (wet * fbk ** (k - 1)) * cur
    return y

# THE MOTIF (ORIGINAL, 8 beats, F major): a curious little 'call' (asks, lands on E) + its answer (lands home on F); every phrase is
# echoed a dotted eighth LATE by the tape echo. Written for this short.
MOT_A = [(0, .5, 77), (.5, .25, 76), (.75, .25, 77), (1, .5, 81), (1.5, .5, 79), (2, .75, 77), (2.75, .25, 74), (3, 1, 76)]
MOT_B = [(4, .5, 77), (4.5, .25, 76), (4.75, .25, 77), (5, .5, 84), (5.5, .5, 81), (6, .5, 79), (6.5, .5, 76), (7, 1, 77)]
CHD = {"F": (41, (65, 69, 72)), "Bb": (46, (65, 70, 74)), "C": (48, (64, 67, 72)), "Dm": (50, (65, 69, 74)), "C7": (48, (64, 70, 72)),
       "Gm": (43, (65, 70, 74)), "Fmaj7": (41, (64, 69, 72))}
PROG8 = ["F", "F", "Dm", "C", "Bb", "Bb", "C", "F"]
def chord_at(b): return PROG8[int(np.floor(b + 1e-9)) % 8]
def band_bar(buf, b0, b1, bg=0.36, cg=0.08, brg=0.04, over=None):
    """the light band: muted bass on the beat (root / fifth), soft e-piano chord on the off-beat, brushes (swish on 2 & 4, taps on 8ths)"""
    for b in steps(b0, b1, 0.5):
        ch = (over or {}).get(int(np.floor(b + 1e-9)), chord_at(b)); root, tri = CHD[ch]
        on = near(b % 1, 0); rr = int(R.integers(1 << 20))
        if on: C(buf, mbass(root if int(round(b)) % 2 == 0 else root + 7, 0.3, 0.8), b, bg, -0.05)
        else: C(buf, ep_chord(tri, 0.4, 0.4, 0.004), b, cg, 0.2)
        if brg:
            if on and int(round(b)) % 2 == 1: C(buf, br(rr, 0.6, True), b - 0.12, brg * 0.8, -0.3)
            C(buf, br(rr % 7, 0.5 if on else 0.35), b, brg, 0.35)
def lead(buf, snd, notes, b0, g=0.3, gl_=0.0, p=-0.1, frm=None, until=None):
    for b, d, m in notes:
        if until is not None and b0 + b >= until - 1e-6: continue
        if frm is not None and b0 + b < frm - 1e-6: continue
        C(snd, ep(m, 0.65, max(0.5, d * BEAT_SEC * 1.4)), b0 + b, g, p)
        C(snd, vib(m + 12, 0.4, 0.8), b0 + b, g * 0.25, 0.2)
        if gl_: C(snd, gl(m + 12, 0.5, 0.6), b0 + b, gl_, 0.25)

# ---- THE PARK (shots 1 + 4): one circular buffer (+ its echo send)
PIC = np.zeros((2, N)); PS = np.zeros((2, N))
ser_b = fb(52)
band_bar(PIC, 0, ser_b, 0.34, 0.08, 0.035)
lead(PIC, PS, MOT_A, 0, 0.3, gl_=0.03, until=ser_b)
C(PIC, mbass(41, 0.22, 0.8), ser_b, 0.4, 0)                                         # STOP-TIME on 'Seriously' 52: one dry bass, band out
C(PIC, ep_chord((65, 69, 72), 0.45, 0.25), ser_b, 0.08, 0.1)
for j, fr_ in enumerate((54, 58)): C(PS, vib((79, 84)[j], 0.5, 0.9), fb(fr_), 0.2, 0.3)   # the '?' two-note question figure (echoed)
for b in steps(fb(64), 4, 0.5):                                                       # tiptoe back in: bass + brush taps
    if near(b % 1, 0): C(PIC, mbass(48, 0.2, 0.6), b, 0.28, 0)
    C(PIC, br(int(b * 10), 0.3), b, 0.03, 0.35)
band_bar(PIC, 4, fb(112), 0.36, 0.09, 0.04)
lead(PIC, PS, MOT_B, 0, 0.3, gl_=0.03, until=fb(112))
rs = ep_chord((65, 69, 72, 77), 0.6, 0.5)[::-1].copy(); rs *= np.linspace(0, 1, len(rs)) ** 2
C(PIC, fades(rs, 0.05, 0.003), fb(112) - len(rs) / SR / BEAT_SEC, 0.12, 0)            # a reversed e-piano swell INTO the rewind
band_bar(PIC, 5.5, fb(140), 0.36, 0.09, 0.04)
lead(PIC, PS, MOT_B, 0, 0.3, gl_=0.03, frm=5.5, until=fb(140))                         # ... resumes on the replay (118)
# THE LIGHT TRAIL 140-176: a shimmering rise (vibes + glock arpeggio climbing F maj9, a pad swell, bass pedal)
tb0, tb1 = fb(140), fb(176)
arp = [65, 69, 72, 76, 79, 81, 84, 88, 91, 93, 96]
for j, b in enumerate(steps(tb0, tb1, 0.25)):
    u = (b - tb0) / (tb1 - tb0); m = arp[min(len(arp) - 1, int(u * len(arp)))] + (0, 0, 12, 0)[j % 4] * (u < 0.6)
    C(PS, vib(min(m, 96), 0.3 + 0.25 * u, 0.7), b, 0.12, -0.4 + 0.8 * (j % 4) / 3)
    if j % 2: C(PIC, gl(min(m + 12, 103), 0.3 + 0.3 * u, 0.5), b, 0.035, 0.3)
C(PIC, pad([m2f(x) for x in (53, 60, 64, 67, 69)], (tb1 - tb0) * BEAT_SEC, 0.13, r_(), att=1.0, rel=0.4, warm=900), tb0, 0.6)
for b in steps(tb0, tb1, 1): C(PIC, mbass(41, 0.6, 0.6), b, 0.22, 0)
# 'hits' 176: a bright F add9 e-piano chord + glock; then the push 189-199 is sucked into the whoosh (sfx)
C(PIC, ep_chord((65, 69, 72, 79, 81), 0.6, 1.4, 0.01), fb(176), 0.14, 0.1)
C(PIC, mbass(41, 1.0, 0.7), fb(176), 0.3, 0)
for j, m in enumerate((89, 93, 96)): C(PS, gl(m, 0.5, 0.8), fb(176) + 0.25 * j, 0.05, 0.3 - 0.3 * j)
# shot 4 (538-688): back to the park motif; THE MEME stall; the late clap releases it; FOLLOW; the build into frame 0
band_bar(PIC, 25.0, fb(544), 0.36, 0.09, 0.04)
mb0, mb1 = fb(544), fb(583)
C(PIC, pan(stall_chord((65, 69, 72, 76), (mb1 - mb0) * BEAT_SEC + 0.05, r_()), 0), mb0, 0.07)
C(PIC, mbass(41, (mb1 - mb0) * BEAT_SEC, 0.5), mb0, 0.2, 0)
for j, b in enumerate(steps(mb0 + 0.5, mb1 - 0.2, 1.0)):                                # a stuck e-piano note 'skipping' on the stalled tape
    C(PS, ep(72, 0.35 - 0.03 * j, 0.25), b, 0.07, 0.2)
C(PIC, ep_chord((65, 69, 72, 77, 81), 0.7, 0.9, 0.006), fb(583), 0.16, 0)             # RELEASED ON the late clap 583
C(PIC, kick(3), fb(583), 0.3, 0)
for j, m in enumerate((72, 74, 76)): C(PS, ep(m, 0.55, 0.4), 27.5 + j * 0.16, 0.2, -0.1)   # pickup into the motif
band_bar(PIC, 27.5, 32, 0.4, 0.1, 0.05, over={31: "C7"})
for b in steps(27.5, 32, 1): C(PIC, kick(int(b)), b, 0.16, 0)
lead(PIC, PS, MOT_B, 24, 0.32, gl_=0.05)
for j, m in enumerate((72, 74, 76, 77, 79, 81, 84, 86)):                              # a vibes run up INTO frame 0
    C(PS, vib(m, 0.35 + 0.04 * j, 0.5), 31.5 + j * 0.0625, 0.1, -0.3 + 0.08 * j)
ev(0, f"MUSIC: THE SCORE (ORIGINAL playful TAPE-ECHO cue, F major, {BPM:.2f} BPM, 32 beats / loop, frame 0 = a downbeat): THE PARK: the motif (F E F A G F D E) on e-piano + vibes, answered by its own late dotted-eighth tape echo; muted bass + e-piano off-beats + brushes")
ev(F(52), "MUSIC: 'Seriously' 52: STOP-TIME (one dry bass + chord, band out); the '?' two-note question figure 54/58; brush tiptoe back in 64-86")
ev(F(100), "MUSIC: a reversed e-piano swell into THE REWIND 112-118 (the music itself REVERSES at tape speed with a warble), resumes 118")
ev(F(140), "MUSIC: THE LIGHT TRAIL 140-176: a shimmering rising vibes/glock arpeggio + pad swell; 'hits' 176 a bright F add9 chord")
ev(F(544), "MUSIC: THE MEME 544-583: the band STALLS (a held chord sagging on a slowing tape + a skipping e-piano note); released ON the clap 583")

# ---- THE PICTURE BAY (199-301): the motif fuller, a cheerful busy-hands pulse; 'picture' 245 a bright resolving chord; THE BREATH
BAY = np.zeros((2, N)); BS = np.zeros((2, N))
brb = fb(261); nowb = 14.0
for b in steps(9.5, fb(245), 0.25): C(BAY, ep((72, 77, 74, 77)[int(round(b * 4)) % 4], 0.3, 0.2), b, 0.05, 0.35)    # busy-hands pulse
for b in steps(9.5, fb(245), 0.5): C(BAY, br(int(b * 8), 0.4 if near(b % 1, 0) else 0.3), b, 0.04, -0.35)
band_bar(BAY, 10, fb(245), 0.4, 0.1, 0.045)
lead(BAY, BS, MOT_A, 10, 0.3, gl_=0.04, until=fb(244))
C(BAY, ep_chord((65, 69, 72, 76, 81), 0.7, 1.6, 0.008), fb(245), 0.17, 0)               # 'picture' 245: the bright resolving chord
C(BAY, mbass(41, 1.0, 0.8), fb(245), 0.4, 0)
C(BAY, pad([m2f(x) for x in (53, 60, 64, 69)], (brb - fb(245)) * BEAT_SEC, 0.12, r_(), att=0.05, rel=0.5, warm=1400), fb(245), 0.5)
for j, m in enumerate((84, 88, 91, 96)): C(BS, gl(m, 0.55, 0.8), fb(245) + 0.125 * j, 0.06, 0.3 - 0.2 * j)
# THE BREATH 261-301: thinned to e-piano + soft brushes, a cosy lull (Bbmaj7 -> F/A -> Gm7 -> C)
for j, (b, ms) in enumerate(((12.5, (46, 62, 65, 69)), (13.0, (45, 60, 65, 69)), (13.5, (43, 62, 65, 70)), (13.75, (48, 64, 67, 70)))):
    C(BAY, mbass(ms[0], 0.5, 0.6), b, 0.25, 0)
    C(BAY, ep_chord(ms[1:], 0.38, 0.9, 0.012), b, 0.1, 0.1)
for b in steps(brb, nowb, 0.5): C(BAY, br(int(b * 9), 0.4 if near(b % 1, 0) else 0.25, near(b % 2, 1)), b, 0.03, 0.3)
for j, (b, m) in enumerate(((12.25, 81), (12.75, 79), (13.25, 77), (13.6, 76))): C(BS, ep(m, 0.4, 0.8), b, 0.14, -0.1)
ev(F(199), "MUSIC: THE PICTURE BAY 199-261: the motif fuller (e-piano lead + vibes + glock, tape echo) over a busy-hands 16th e-piano pulse + brushes")
ev(F(245), "MUSIC: 'picture' 245: a bright resolving F maj9 chord + glock")
ev(F(261), "MUSIC: THE BREATH 261-301: e-piano + soft brushes, a cosy lull")

# ---- THE CONTROL CORNER (301-538): a BUSY TV-STUDIO GROOVE (F major, same BPM); the ON AIR clunk is its downbeat
STU = np.zeros((2, N)); SS = np.zeros((2, N))
cb0, cb1 = fb(404), fb(452); pb = fb(479); tdb = fb(509); end_b = fb(538)
SCH = {0: (41, (65, 69, 72, 75)), 1: (41, (65, 69, 72, 75)), 2: (46, (65, 70, 74, 77)), 3: (48, (64, 67, 70, 72))}   # F7-ish / Bb / C7 (major-key funk)
BL = [(0, 0), (0.75, 12), (1.5, 7), (1.75, 12)]                                         # round bass figure per 2 beats (offsets in beats, semis)
CLV = [0.25, 0.75, 1.25, 1.5]                                                            # clav stab 16th positions per 2 beats
def groove(b0, b1, kg=0.32, sg=0.16, hg=0.05, cg=0.06, bg=0.4, echo=True):
    for b2 in steps(b0 - 2, b1, 2):
        root, tri = SCH[int(round(b2 / 2)) % 4]
        for o, s_ in BL:
            if b0 - 1e-6 <= b2 + o < b1: C(STU, mbass(root + s_, 0.22, 0.85), b2 + o, bg, -0.05)
        for o in CLV:
            if b0 - 1e-6 <= b2 + o < b1:
                for j, m in enumerate(tri[:3]): C(SS if echo else STU, clav(m + 12, 0.6), b2 + o, cg, 0.3 - 0.15 * j)
    for b in steps(b0, b1, 0.25):
        q = round((b % 2) * 4)
        if q in (0, 3) and kg: C(STU, kick(q + 1), b, kg, 0)
        if q == 4 and sg: C(STU, sn(int(b * 4) % 5 + 1, 0.55), b, sg, 0.1)
        if hg: C(STU, hh(int(b * 4) % 9 + 1, 1.0 if q % 2 == 0 else 0.55), b, hg, 0.4)
C(STU, mbass(41, 0.5, 0.95), 14, 0.45, 0); C(STU, ep_chord((65, 69, 72, 77), 0.7, 0.8), 14, 0.13, 0)
groove(14, cb0)
sk = [84, 83, 81, 80, 79, 77, 76, 72]                                                   # 'hides' 359: a sneaky little descending figure
for j, m in enumerate(sk): C(SS, vib(m, 0.5, 0.4), fb(359) + 0.25 * j + 0.08, 0.14, -0.2)
# the cans 404-452: the groove thins to bass + quiet kick while we wait, building (a slow pad rise)
for b in steps(cb0, cb1, 0.5):
    C(STU, mbass(48 if near(b % 1, 0) else 60, 0.18, 0.7), b, 0.3 + 0.1 * (b - cb0) / (cb1 - cb0), 0)
    if near(b % 1, 0): C(STU, kick(7), b, 0.12, 0)
C(STU, pad([m2f(x) for x in (48, 55, 60, 65, 67)], (pb - cb0) * BEAT_SEC, 0.1, r_(), att=2.5, rel=0.05, warm=700), cb0, 0.6)
groove(21.0, pb - 0.02, 0.28, 0.13, 0.05, 0.05)                                         # EYES arrives 452: the groove builds back
for b in steps(pb - 1.0, pb - 0.05, 0.125): C(STU, sn(int(b * 8) % 5 + 1, 0.25 + 0.35 * (b - pb + 1)), b, 0.09, 0.0)   # snare build
# PLAY 479 -> a short stop -> the groove + movie 483.75 -> 'synced' 509: THE TA-DA CHORD (all echoes landing together, dry)
groove(22.5, tdb - 0.05, 0.3, 0.15, 0.05, 0.05)
for k, o in enumerate((0.75, 0.375, 0.1875)):                                           # the late echoes catching up ...
    C(STU, ep_chord((65, 69, 72), 0.35 + 0.1 * k, 0.25), tdb - o, 0.05 + 0.02 * k, (-0.5, 0.5, 0)[k])
TD = (29, 41, 53, 65, 69, 72, 76, 79, 84)
C(STU, mbass(29, 1.8, 1.0), tdb, 0.45, 0); C(STU, mbass(41, 1.8, 0.8), tdb, 0.3, 0)
C(STU, ep_chord(TD[3:], 0.8, 2.0), tdb, 0.18, 0)
for m in (84, 88, 91): C(STU, vib(m, 0.6, 1.8), tdb, 0.08, 0.2); C(STU, gl(m + 12, 0.6, 1.2), tdb, 0.03, -0.2)
C(STU, pad([m2f(x) for x in (53, 60, 65, 69, 72, 76)], 0.9, 0.16, r_(), att=0.01, rel=0.6, warm=2000), tdb, 0.7)
C(STU, kick(9, 1.0), tdb, 0.4, 0); C(STU, pan(cymbal(0.5, r_(), 1.6, 0.8), 0.2), tdb, 0.05)
run_ = [72, 74, 76, 77, 79, 81, 84, 86, 88, 89, 91, 96]                                 # the editor's proud flourish 512-532
for j, m in enumerate(run_): C(STU, vib(m, 0.55, 0.6), fb(513) + j * 0.125, 0.12, -0.3 + 0.05 * j)
C(STU, ep_chord((65, 69, 72, 77), 0.6, 1.0), fb(513) + 1.6, 0.11, 0)
ev(F(301), "MUSIC: HARD CUT 301: THE TV-STUDIO GROOVE (ON AIR clunk = downbeat): clavinet-style stabs (rhythmic tape echo) + round bass + hi-hat + kick + snare (no handclaps)")
ev(F(359), "MUSIC: 'hides' 359: a sneaky descending vibes figure")
ev(F(404), "MUSIC: the cans 404-452: groove thins to bass + quiet kick + a slow pad rise (building); 452-479 groove back + snare build")
ev(F(479), "MUSIC: PLAY 479: a short stop -> groove 484 -> 'synced' 509: THE TA-DA CHORD (big bright F maj9, dry: all the echoes land together) + the editor's vibes flourish 513")

PIC = PIC + tape_echo(PS) + PS; BAY = BAY + tape_echo(BS) + BS; STU = STU + tape_echo(SS, 0.75, 0.3, 4, 3400, 0.5) + SS
del PS, BS, SS
def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
BAY = room(BAY, 0.5, 0.08, 5); STU = room(STU, 0.45, 0.06, 7)
# THE REWIND 112-118: the music itself reverses at tape speed (the last 0.6 s reversed, squeezed into 0.2 s, pitch falling-then-rising)
a0, a1 = ns(F(112)), ns(F(118)); src = PIC[:, ns(F(94)):a0][:, ::-1]; L = src.shape[1]; n_ = a1 - a0
u_ = np.linspace(0, 1, n_); wp = np.clip(u_ + 0.07 * np.sin(TAU * u_), 0, 1) * (L - 1)
rev = np.stack([np.interp(wp, np.arange(L), src[c]) for c in range(2)]) * 0.9
xf = ns(0.006); w_ = np.ones(n_); w_[:xf] = np.linspace(0, 1, xf); w_[-xf:] = np.linspace(1, 0, xf)
PIC[:, a0:a1] = PIC[:, a0:a1] * (1 - w_) + rev * w_
tN = np.arange(N) / SR; FR = tN * FPS
MUS = np.zeros((2, N))
def seg(a, b): return slice(ns(F(a)), ns(F(b)))
MUS[:, seg(0, 199)] = PIC[:, seg(0, 199)]
MUS[:, seg(199, 301)] = BAY[:, seg(199, 301)]
MUS[:, seg(301, 538)] = STU[:, seg(301, 538)]
MUS[:, seg(538, 688)] = PIC[:, seg(538, 688)]
del PIC, BAY, STU

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
def norm2(x): return x / (np.abs(x).max() + 1e-9)
ra = rng(688)
# THE PARK: golden-hour breeze, leaves rustling, synth tone-based bird chirps (circular 687 -> 0)
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800))
leaves = np.stack([bp(colored(nB, ra, 0.4), 1800, 7000, 1) * np.clip(0.4 + 0.6 * smooth_noise(nB, ra, 0.5), 0, None) ** 2 for _ in range(2)])
birds = np.stack([lp(add(G.bird_chirps(nB / SR, ra, 0.6, "sparrow"), 0.7 * G.bird_chirps(nB / SR, ra, 0.3, "blackbird")), 7000) for _ in range(2)])
park = circ(0.45 * brz + 0.12 * norm2(leaves) + 0.17 * norm2(birds), XL)
del brz, leaves, birds
# THE PICTURE BAY: a cosy small-room tone + a soft monitor hum
roomt = norm2(G.room_tone(N / SR, ra, 1.0))
mh = lp(np.sin(TAU * 100 * tN) + 0.4 * np.sin(TAU * 200 * tN + 0.5) + 0.12 * np.sin(TAU * 300 * tN), 700) + 0.02 * np.sin(TAU * 1250 * tN)
bay = 0.4 * roomt + st(0.03 * norm2(mh))
# THE CONTROL CORNER: standby room tone + the ON AIR lamp's soft electrical hum from 301 + faint equipment hum
fh = lp(np.sin(TAU * 120 * tN) + 0.5 * np.sin(TAU * 240 * tN + 0.3) + 0.2 * np.sin(TAU * 360 * tN), 900)
fh = norm2(fh) * np.interp(FR, [0, 301, 302, 309, 688], [0, 0, 1.4, 1, 1])
eq_ = norm2(bp(colored(N, ra, 0.3), 2000, 7000, 1)) * (0.8 + 0.2 * np.sin(TAU * 0.4 * tN))
ctl = 0.35 * norm2(G.room_tone(N / SR, ra, 0.8)) + st(0.05 * fh + 0.02 * eq_)
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where((sec_ == 0) | (sec_ == 3), park, np.where(sec_ == 1, bay, ctl))
del roomt, mh, bay, fh, eq_, ctl, park
ev(0, "AMB: THE PARK (shots 1/4, CIRCULAR 687 -> 0): golden-hour breeze, leaves rustling, synth tone-based bird chirps")
ev(F(199), "AMB: THE PICTURE BAY 199-301: cosy small-room tone + soft monitor hum")
ev(F(301), "AMB: THE CONTROL CORNER 301-538: room tone + the ON AIR lamp's soft electrical hum + faint equipment hiss")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def stab0():
    """a bright e-piano + glock stab (F)"""
    y = np.zeros(ns(1.2))
    for m in (65, 69, 72, 77): x = ep(m, 0.9, 1.0); y[:len(x)] += x
    g_ = gl(89, 0.8, 1.0); y[:len(g_)] += 0.6 * nrm(g_) * np.abs(y).max()
    return y
def hit0(r):
    """THE FRAME-0 HIT: a tight low thump + a bright e-piano / glock stab WITH its own late tape-echo repeat (the echo is the joke); peak < 40 ms"""
    y = np.zeros((2, ns(1.9)))
    place(y, pan(nrm(thump(r, 150, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    s0 = nrm(stab0()); place(y, pan(s0, 0.05), 0.0, 0.5)
    e1 = lp(hp(s0, 200), 2600); e2 = lp(e1, 2000)
    place(y, pan(nrm(e1), 0.45), BEAT_SEC * 0.75 + 0.004, 0.26)          # the LATE echo (a dotted eighth, darker, wobbly)
    place(y, pan(nrm(e2), -0.45), BEAT_SEC * 1.5 + 0.009, 0.1)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
def whp(r, d, g=1.0): return fades(nrm(soft_whoosh(r, d)), 0.01, 0.05) * g
def clicksnap(r, f):
    """a crisp satisfying 'click-snap' (a tight tuned tick + a short snap body), pitched to f"""
    y = np.zeros(ns(0.25))
    G._place_mono(y, nrm(modal(0.12, [(f, 1.0, 0.03), (f * 2.01, 0.4, 0.012), (f * 3.4, 0.2, 0.006)], r)), 0.0)
    G._place_mono(y, 0.7 * nrm(tik(r, 3200, 1.0)), 0.0)
    G._place_mono(y, 0.5 * nrm(tik(r, 2400, 1.0)), 0.012)
    return fades(y, 0.0003, 0.03)
def bell(r, m, wob=0.0, d=1.4):
    t = tt(d); f = m2f(m) * (1 + wob * np.sin(TAU * 5.5 * t) * np.exp(-t / 0.6))
    ph = phase(f); y = (np.sin(ph) + 0.45 * np.sin(2.76 * ph + 0.3) + 0.25 * np.sin(5.4 * ph + 1) * np.exp(-t / 0.15)) * np.exp(-t / (d * 0.35))
    return fades(y * np.clip(t / 0.002, 0, 1), 0.0005, 0.08)
def clunk(r, big=1.0):
    """a chunky heavy switch 'KA-CHUNK' (two mechanical transients + a low body)"""
    y = add(nrm(G.switch_click(r)) * 0.5, at(nrm(modal(0.3, [(140, 1.0, 0.05), (380, 0.6, 0.03), (900, 0.3, 0.012)], r)), 0.03),
            at(0.9 * big * nrm(thump(r, 120, 45, 1.0, 0.4, 0.08)), 0.03), at(0.4 * nrm(G.switch_click(r)), 0.045))
    return fades(y, 0.0003, 0.05)
# 1 THE PARK (0-198)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: tight low thump + bright e-piano/glock F stab + its own LATE tape-echo repeat (peak < 40 ms)")
for k in range(2):                                                                        # the LIVE board's dot pulse (cyc 86): faint ticks
    D(tik(r_(), 1900, 0.6), F(43 + 86 * k), 0.012, -0.45, "the 'LIVE' board's dot pulse: a faint soft tick per cycle" if k == 0 else None)
for k in range(6, 8): D(tik(r_(), 1900, 0.6), F(43 + 86 * k), 0.012, -0.45)
K(add(nrm(stab0()), 0.4 * nrm(thump(r_(), 140, 60, 1.0, 0.15, 0.04))), F(17), 0.2, 0.0, "'past' 17: an e-piano stab with the hook pulse")
D(G.knock(r_()), F(56), 0.09, -0.1, "'Seriously.' 52: deadpan stop-time + one dry tap on the nod (56)")
D(blip_note(1200, 1700, 0.06), F(53), 0.06, 0.3, "the '?' puff pops 53-59: a soft 'pip'")
S(whp(r_(), F(20)), F(76), 0.05, -0.2, "the glide 76-96: a soft airy whoosh")
bt = tt(F(18)); bfl = bp(r_().standard_normal(len(bt)), 1200, 5000, 1) * (0.5 + 0.5 * np.sin(TAU * 24 * bt)) ** 2 * np.sin(np.pi * bt / bt[-1]) ** 0.7
S(fades(bfl, 0.01, 0.03), F(86), 0.035, 0.3, "THE BUTTERFLY 86-104: a light fluttery tremolo (filtered noise, fast amplitude flutter) ...")
D(gl(101, 0.5, 0.6), F(104), 0.05, 0.3, "... lands ON 'see' 104: a tiny soft 'tink'")
D(blip_note(2600, 2600, 0.05), F(111), 0.035, -0.3, "the viewfinder corners 111: a tiny camera-ready 'bip'")
rn_ = ns(F(6)); ru = np.linspace(0, 1, rn_)
rw = band(rn_, r_(), lambda T: np.interp(T, [0, F(3), F(6)], [3500, 900, 2600]), 0.6, 0.3) * (0.4 + 0.6 * np.sin(np.pi * ru) ** 0.6)
ch_ = np.zeros(rn_ + ns(0.05)); tm_ = 0.0
while tm_ < F(6): G._place_mono(ch_, tik(r_(), float(R.uniform(2800, 4200)), 0.5), tm_); tm_ += 0.011
S(fades(add(nrm(rw), 0.35 * nrm(ch_)), 0.004, 0.01), F(112), 0.14, -0.1, "'already happened': THE TAPE-REWIND WHOOSH 112-118 (reversed swoosh, falling-then-rising warble + chattering tape-chirp)")
S(fades(nrm(soft_whoosh(r_(), F(4))) , 0.003, 0.02), F(118), 0.06, 0.1, "the replay 118-122: a soft forward 'flup'")
H(G.stamp(r_()), F(123) - 0.005, 0.6, 0.1, "THE STAMP ON 'happened' 123: a solid rubber-stamp THUNK")
D(add(nrm(spring(r_(), 420, 0.3, 12, 0.0)), at(nrm(spring(r_(), 640, 0.35, 12, 0.15)), 0.12)), F(127), 0.07, 0.25, "BEAN's late 'oh!' 126-136: a delayed two-note 'boing-ish' wobble (synth, NOT a voice)")
sh_ = add(nrm(glassy(r_(), F(36), 900, 4200)), 0.7 * nrm(twinkles(r_(), F(34), 14, 93, 106)))
S(fades(sh_, 0.02, 0.06), F(140), 0.05, 0.2, "THE LIGHT TRAIL 140-176: a LIGHT-BEAM SHIMMER (glassy sparkle cluster riding a rising airy sweep)")
K(add(nrm(gl(100, 0.9, 1.0)), 0.6 * nrm(zing_up(r_(), 0.12, 3000, 8000))), F(176), 0.12, 0.25, "'hits' 176: a bright glint 'ting' ...")
D(twinkles(r_(), F(8), 5, 96, 106), F(177), 0.03, 0.2, "... + the eye flare 176-184: a soft shimmer tail")
wn = ns(F(10)); wt = np.arange(wn) / SR
wh = band(wn, r_(), lambda T: np.geomspace(250, 3500, len(T)), 0.8, 0.3) * (wt / wt[-1]) ** 2.2
S(fades(add(nrm(wh), at(0.5 * nrm(band(ns(0.4), r_(), lambda T: np.geomspace(3500, 800, len(T)), 0.9, 0.3) * np.exp(-tt(0.4) / 0.12)), F(10))), 0.01, 0.08),
  F(189), 0.24, 0, "the push 189-199: an accelerating airy whoosh (tail across the cut)", split=True)
sw = add(nrm(glassy(r_(), F(8), 220, 1100)), 0.7 * nrm(lp(tri_synth([(0, 80), (F(8), 160)], F(8), 500), 500)))
S(sw, F(191), 0.17, 0.0, "THE REEL WIPE 191-207: a warm REEL WHOOMP swell 191-197 ...", split=True)
rc = np.zeros(ns(F(14)) + ns(0.05)); tm_ = 0.0
while tm_ < F(14): G._place_mono(rc, tik(r_(), float(R.uniform(1500, 2300)), 0.6), tm_); tm_ += 1 / 28
S(fades(rc * np.interp(np.arange(len(rc)) / SR, [0, F(4), F(12), F(14)], [0.2, 1, 0.8, 0]), 0.002, 0.03), F(192), 0.05, 0.3,
  "... + film-reel clatter (fast soft clicks) ...", split=True)
D(add(nrm(G.bloop(500, 260, 0.12, 1.0, 0.04, 0.2)), 0.6 * nrm(tblock(r_(), 480))), F(198.2), 0.1, 0.0, "... + a soft woody 'pop' at full cover (HARD CUT 199 under it)")
# 2 THE PICTURE BAY (199-300)
rv = twinkles(r_(), F(6), 6, 88, 100)[::-1].copy()
S(fades(rv[-ns(F(7)):] if len(rv) > ns(F(7)) else rv, 0.02, 0.01), F(200), 0.04, -0.2, "the holes open 201-207: a reverse shimmer")
for j, fr_ in enumerate((202, 205, 208, 211)):
    D(G.bloop(380 + 70 * j, 900 + 140 * j, 0.12, 1.0, 0.04, 0.2), F(fr_), 0.07, -0.4 + 0.27 * j, "the crew pop 201-212: springy blips" if j == 0 else None)
PIECES = [217, 220, 223, 226, 229, 232, 235, 238, 241]
SC = [65, 67, 69, 70, 72, 74, 76, 77, 79]
for j, fr_ in enumerate(PIECES):
    D(fwip(r_()), F(fr_ - 6), 0.025, 0.3 - 0.07 * j, "the tosses: a tiny 'fwip' ~6 frames before each piece" if j == 0 else None)
    D(clicksnap(r_(), m2f(SC[j] + 12)), F(fr_), 0.12, -0.3 + 0.07 * j, "JIGSAW CLICKS 217 ... 241: one crisp 'click-snap' per piece, each a step higher up the F major scale" if j == 0 else None)
K(chime3(r_(), (84, 89, 93), 0.08), F(245), 0.13, 0.2, "'picture' 245: a bright completion chime ...")
stt = G.tv_static(F(6), r_()) * np.linspace(1, 0.1, ns(F(6)))[None, :]
S(stt, F(244), 0.025, 0, "... + the wall monitor flicks on 244-250 (soft static crackle -> clean tone)")
D(fades(np.sin(TAU * 1046.5 * tt(0.6)) * np.exp(-tt(0.6) / 0.25), 0.02, 0.1), F(249), 0.02, -0.3)
for j, b in enumerate(steps(fb(266), fb(300), 1.0)):
    D(G.mug_clink(r_()), F(bf(b)), 0.035, 0.4 - 0.2 * (j % 2), "mugs clink 266-300: tiny china 'tink's on the beat" if j == 0 else None)
# 3 THE CONTROL CORNER (301-537)
H(clunk(r_()), F(301) + 0.003, 0.8, -0.2, "HARD CUT 'Now' 301: THE ON AIR CLUNK (a chunky heavy switch 'KA-CHUNK') ...")
S(add(nrm(breath(r_(), 0.35, 400, 2400, True, 0.02)), 0.5 * nrm(glassy(r_(), 0.3, 900, 3000))), F(302), 0.08, 0.0, "... + a bright electric 'fwump' + its soft hum (amb) + a small camera kick (thump)")
for j in range(3): D(fades(np.sin(phase(np.geomspace(300 + 150 * j, 600 + 300 * j, ns(F(8))))) * np.sin(np.pi * np.linspace(0, 1, ns(F(8)))), 0.01, 0.02), F(301 + 2 * j), 0.015, -0.4 + 0.4 * j,
                    "monitors warm up 301-309: rising soft tones" if j == 0 else None)
D(G.squeak(r_(), 1500, 1900, 0.18, 1.0), F(304), 0.025, 0.25, "the editor's swivel 303-312: a little chair squeak (synth)")
cs = band(ns(F(7)), r_(), lambda T: np.interp(T, [0, F(3.5), F(7)], [700, 2600, 1200]), 0.6, 0.4) * np.sin(np.pi * np.linspace(0, 1, ns(F(7)))) ** 1.2
S(fades(nrm(cs), 0.005, 0.02), F(359), 0.08, -0.3, "'hides': a CURTAIN SWISH 359-366 (soft band-passed cloth swoosh) ...")
D(G.switch_click(r_()), F(367), 0.04, -0.3, "... + a tiny 'click' as it seats 367")
K(add(nrm(vib(79, 0.6, 0.6)), at(nrm(vib(84, 0.7, 0.9)), 0.13)), F(373), 0.09, 0.2, "the innocent ta-da 372-386: a light two-note sting")
S(whp(r_(), F(18)), F(386), 0.04, 0.0, "the glide 386-404: a soft whoosh")
D(G.flap(r_(), 0.12, 1.0, 500, 3500), F(404), 0.06, -0.4, "THE HATCH FLAP 404 (a soft 'flap') ...")
rat = np.zeros(ns(F(48)) + ns(0.1))
for b in steps(0, (fb(452) - fb(404)), 0.25): G._place_mono(rat, nrm(tblock(r_(), float(R.uniform(700, 900)), 1.0)) * (0.5 + 0.5 * near((b * 4) % 2, 0)), b * BEAT_SEC)
S(fades(rat, 0.01, 0.05), F(404), 0.035, -0.35, "... + THE CONVEYOR RATTLE 404-452 (a soft rhythmic box-belt rattle on the 16ths)")
D(bell(r_(), 91, 0.0, 1.2), F(418), 0.1, -0.3, "THREE ARRIVAL DINGS: EARS 418 (a high bell) ...")
D(bell(r_(), 84, 0.0, 1.3), F(426), 0.1, -0.1, "... TOUCH 426 (a middle bell) ...")
D(bell(r_(), 72, 0.03, 1.6), F(452), 0.13, 0.1, "... EYES 452 (a low, slightly wobbly, comically late bell)")
for b in steps(fb(404), fb(452), 0.5):
    D(G.clock_tick(r_(), False, 1.0), F(bf(b)), 0.035, 0.35, "STOPWATCH TICKS 404-452 (crisp ticks on every beat-eighth) ..." if near(b, steps(fb(404), fb(452), 0.5)[0]) else None)
for j, fr_ in enumerate(range(408, 450, 11)):
    D(G.knock(r_()), F(bf(np.ceil(fb(fr_)))), 0.035, -0.2, "... + the impatient foot tap (soft knocks on the beat)" if j == 0 else None)
D(G.switch_click(r_()), F(452) + 0.02, 0.06, 0.35, "the stopwatch click ON 452 ...")
D(G.slide_whistle(r_(), [(0, 700), (0.35, 420)], 0.4), F(454), 0.03, 0.3, "... + a relieved downward synth slide (NOT a voice)")
S(whp(r_(), F(18)), F(458), 0.04, 0.0, "the glide 458-476: a soft whoosh")
H(add(nrm(clunk(r_(), 1.3)), at(0.4 * nrm(spring(r_(), 260, 0.4, 10, 0)), 0.05)), F(479) - 0.003, 0.75, 0.0, "THE PLAY BUTTON 479: a BIG CLUNK (deep dome press + spring) -> a short stop")
H(add(G.stamp(r_()), 0.5 * nrm(thump(r_(), 110, 45, 1.0, 0.4, 0.08))), F(509) - 0.005, 0.7, 0.0, "'synced' 509: THE SYNCED STAMP THUNK (+ THE TA-DA CHORD in the music)")
# 4 THE PARK + THE MEME + FOLLOW + THE LOOP (538-687)
D(add(nrm(vib(77, 0.5, 0.5)), at(nrm(vib(84, 0.6, 0.6)), 0.1)), F(539), 0.06, 0.3, "PAL's offer 538-544: a cheery two-note 'up' figure")
spn = np.zeros(ns(F(578 - 547)) + ns(0.1)); PAT = [88, 91, 93, 96, 93, 91, 88, 84]
for k in range(int((578 - 547) / 1.5)):
    G._place_mono(spn, blip_note(m2f(PAT[k % 8]), m2f(PAT[k % 8]) * 1.02, 0.035, 0.6 + 0.4 * (k % 8 == 0)), F(1.5 * k))
S(fades(spn, 0.03, 0.03), F(547), 0.03, 0.15, "THE MEME 544-578: a SPINNER 'BUFFERING' LOOP (a soft cyclic 8-step blip loop, one per spinner dot, 12-frame turn)")
D(add(nrm(tblock(r_(), 900)), 0.5 * nrm(G.bloop(600, 1000, 0.08, 1.0, 0.03, 0.1))), F(548), 0.07, -0.3, "the '-0.1 s' badge ON 548: a little 'tock' pop")
D(G.slide_whistle(r_(), [(0, 420), (0.4, 560)], 0.45), F(561), 0.02, 0.35, "PAL's brows 560-575: a tiny rising 'hm?' synth slide (NOT a voice)")
D(add(nrm(gl(98, 0.8, 0.8)), 0.4 * nrm(zing_up(r_(), 0.1, 3000, 7000))), F(578), 0.07, 0.1, "the spinner pings away 578: a bright 'ping'")
clp = add(nrm(bp(r_().standard_normal(ns(0.08)), 900, 7000, 2) * np.exp(-tt(0.08) / 0.012)), 0.7 * nrm(thump(r_(), 180, 90, 1.0, 0.1, 0.02)))
H(fades(clp, 0.0002, 0.02), F(583), 0.6, 0.05, "THE LATE HIGH-FIVE CLAP ON 583 (a crisp synthesized clap: noise burst + tight body thump) ...")
D(twinkles(r_(), F(8), 6, 96, 106), F(583.5), 0.05, 0.2, "... + a star sparkle + the motif kicks back in")
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(600), 0.1, -0.35, "'follow' 600: the FOLLOW sign 'bloop' ...")
fo = np.zeros(ns(1.4))
for o, m in ((0, 77), (0.11, 81), (0.22, 84), (0.33, 89)):
    G._place_mono(fo, add(nrm(ep(m, 0.8, 0.8)), 0.5 * nrm(gl(m + 12, 0.7, 0.8))), o)
K(fo, F(600) + 0.02, 0.15, -0.2, "... + a bright sting (e-piano + glock F-A-C-F, ORIGINAL)")
for j, fr_ in enumerate((615, 627)): D(G.knock(r_()), F(fr_), 0.05, -0.3, "grin + nod 615-631: two soft taps" if j == 0 else None)
D(add(nrm(vib(81, 0.5, 0.5)), at(nrm(vib(77, 0.5, 0.6)), 0.15)), F(641), 0.05, 0.35, "PAL's wave 640-656: a light two-note figure")
for j, fr_ in enumerate((652, 656)): S(poof(r_()), F(fr_), 0.06, (-0.4, 0.3)[j], "THE POOF 652-660: two soft 'pff' puffs" if j == 0 else None)
S(whp(r_(), F(20)), F(660), 0.035, 0, "the glide back 660-680: a soft whoosh")
D(G.bloop(250, 800, 0.2, 1.0, 0.07, 0.2), F(672), 0.06, 0.25, "the '?' puff returns 672-680: a soft 'bloop'")
rz = riser(r_(), F(24), 400, 4200); rze = np.zeros(len(rz) + ns(BEAT_SEC * 1.6))
rze[:len(rz)] += nrm(rz); e_ = lp(hp(nrm(rz), 300), 2500)
rze[ns(BEAT_SEC * 0.75):ns(BEAT_SEC * 0.75) + len(e_)] += 0.35 * e_ * np.linspace(1, 0.3, len(e_))
S(fades(rze, 0.01, 0.05), F(664), 0.05, 0.1, "BUILD INTO frame 0's HIT 664-687: a short riser with a tape-echo tail that lands ON frame 0 = THE LOOP")
ev(F(688) - 0.001, "THE LOOP 687 -> 0: no fade; park theme + ambience (circular), the vibes run + riser land on frame 0's HIT + downbeat")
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
for a_, b_, lab_ in [(0, 112, "PARK"), (112, 199, "REWIND+TRAIL"), (199, 261, "BAY"), (261, 301, "BREATH"), (301, 404, "STUDIO"), (404, 479, "CANS"),
                     (479, 538, "PLAY+SYNC"), (538, 583, "PARK4+MEME"), (583, 688, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("STAMP 123", 123, 129), ("CLUNK 301", 301, 307), ("PLAY 479", 479, 485), ("SYNCED 509", 509, 515), ("CLAP 583", 583, 589), ("FOLLOW 600", 600, 606)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
