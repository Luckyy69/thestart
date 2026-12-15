# Sound for "Baby Memory" (BabyMemShort), Bean Stories: 23.93 s (718 frames @ 30 fps), 48 kHz stereo, N = 1148800.
# Adapted from stomach-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no baby cries / baby voices, no real recordings, no OS / app / camera-brand sound, no real song, lullaby, nursery rhyme, jingle or score).
# No sfx_gen voice functions are used (no vox / oof / yawn / hehe ...): the yawn, yip and giggles are plain synth tones. Every melody ORIGINAL.
# Cues keyed off /home/user/lookmatch/BABYMEM_BRIEF.md (AUDIO cue list) + src/videos/babymem/story.ts (CUTS 151/242/360/598, PAUSE 316-371,
# lamps 371, CELL_BIRTHS, WIPE_ROWS, meme 598-631) + ../voice/words.json.
# THE SCORE: a warm music-box / celesta ORIGINAL lullaby-ish cue in F major at 80.22 BPM, EXACTLY 32 beats per loop (beat b at b * 35900):
#   the ORIGINAL 3-note "remember?" motif A-C-F (rising) then a questioning unresolved step (E over C).
#   GARDEN (shots 1, 5): music box + felt-ish pad + soft bass; detune wobble on "can't" 77; pizz shrug 104-121.
#   LANE (151-242): celesta + pad behind a fog low-pass that opens 168-177; warm F resolve on "three" 210.
#   NURSERY (242-360): bouncy music box + glock + pizz; accent ON 272; sparkly glock run 297; THE PAUSE: a sleepy wind-down.
#   LIBRARY: 360-371 hushed pad + one music-box note; from 371 the BUSY CONSTRUCTION PIZZICATO (bass pluck, staccato pizz motif, woodblock,
#   glock, shaker), double-time 469-507, a cheeky slide 518-528, a bright chord 545; a tape-stop "record stop" 598 and silence to 631.
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, celesta, sub_bass, musicbox)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 718
DUR = TOTAL / FPS; N = 1148800
assert TOTAL * SR // FPS == N == 1148800 and abs(DUR - 718 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 35900
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 718)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 151, 242, 360, 598, 718]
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

def wood(r, f=700, g=1.0, d=0.18, muff=None):
    """a wooden 'tok' (sign post / block)"""
    y = modal(d, [(f, 1.0, 0.03), (f * 2.3, 0.5, 0.015), (f * 3.7, 0.25, 0.008), (f * 0.55, 0.3, 0.04)], r)
    t = tt(d); y += bp(r.standard_normal(len(t)), 1200, 6000, 1) * np.exp(-t / 0.0012) * 0.4
    if muff: y = lp(y, muff)
    return fades(y * g, 0.0003, 0.02)
def party_horn(r):
    """a synth party-horn 'toot-toooo': buzzy reed saw through a nasal band + a papery unfurl rustle (synthesized)"""
    out = np.zeros(ns(0.8))
    for o, d, f0, f1 in ((0.0, 0.09, 600, 620), (0.13, 0.5, 560, 640)):
        t = tt(d); f = np.interp(t, [0, 0.03, d], [f0 * 0.94, f0, f1]) * (1 + 0.006 * np.sin(TAU * 23 * t)); ph = phase(f)
        y = sum(np.sin(k * ph) / k for k in range(1, 22)) + 0.08 * r.standard_normal(len(t))
        y = peq(peq(bp(y, 350, 6000, 1), 1500, 8, 1.2), 3000, 5, 2)
        G._place_mono(out, fades(y * np.clip(t / 0.01, 0, 1), 0.004, 0.03), o)
    G._place_mono(out, 0.25 * nrm(G.crackle(r, 0.4, 120, (2500, 8000), [(0, 0.6), (0.3, 1), (1, 0)], 1.0)), 0.13)
    return out
def click_whir(r, whir=0.32, g=1.0):
    """a synthesized instant-camera shutter click + a short motor whir as the print slides out"""
    y = np.zeros(ns(whir + 0.2))
    G._place_mono(y, nrm(G.switch_click(r)) * 0.9, 0.0)
    G._place_mono(y, nrm(tik(r, 3400)) * 0.6, 0.004)
    G._place_mono(y, nrm(thump(r, 300, 160, 1.0, 0.06, 0.012)) * 0.25, 0.0)
    if whir:
        w = nrm(bp(G.whirr(whir, r, 330, 380), 300, 5000, 1)) * np.sin(np.pi * np.clip(tt(whir) / whir, 0, 1)) ** 0.4
        G._place_mono(y, w * 0.45, 0.05)
    return fades(y * g, 0.0005, 0.03)
def squeegee(r, d=0.3, f0=900, f1=1400):
    """a squeaky rubber blade 'SWEEE-ish' + a glassy wipe"""
    t = tt(d); u = t / d
    f = np.interp(u, [0, 0.3, 1], [f0, f1, f1 * 0.85]) * (1 + 0.05 * np.sin(TAU * 38 * t)); ph = phase(f)
    sq = bp(sum(np.sin(k * ph + k) / k ** 0.9 for k in range(1, 8)), 700, 7000, 1) * (0.7 + 0.3 * np.sin(TAU * 61 * t))
    sq *= np.interp(u, [0, 0.08, 0.6, 1], [0, 1, 0.8, 0])
    sw = band(len(t), r, lambda T: np.interp(T, [0, d], [2500, 6000]), 0.7, 0.3) * np.sin(np.pi * u) ** 1.3
    return fades(0.6 * nrm(sq) + nrm(sw), 0.003, 0.04)
def shelf_slide(r, d=0.16):
    """a wooden 'shhk' slide"""
    t = tt(d); u = t / d
    z = band(len(t), r, lambda T: np.interp(T, [0, d], [900, 2200]), 0.8, 0.5) * np.interp(u, [0, 0.15, 0.8, 1], [0, 1, 0.7, 0])
    cr = G.creak(d, r, 140, 220, rough=0.15)
    return fades(nrm(z) + 0.35 * nrm(fit(cr, len(z))), 0.003, 0.03)
def tape_stop(src, d=0.22):
    """vinyl / tape slow-down 'wrrrp': read src at a rate falling 1 -> 0"""
    n = ns(d); t = np.arange(n) / SR
    rate = np.clip(1 - t / d, 0, 1) ** 1.4
    pos = np.cumsum(rate); i = pos.astype(int); fr_ = pos - i
    y = src[:, i] * (1 - fr_) + src[:, i + 1] * fr_
    return y * np.interp(t, [0, d * 0.7, d], [1, 0.8, 0])[None, :]
def huh_bend(r, m0, m1, bend=1.0, d=0.6):
    """a bright glock / music-box note with an upward bend (a questioning figure)"""
    t = tt(d); f = m2f(m0) * 2 ** (np.clip((t - 0.03) / 0.16, 0, 1) * bend / 12); ph = phase(f)
    y = (np.sin(ph) + 0.12 * np.sin(6.27 * ph) * np.exp(-t / 0.06) + 0.06 * np.sin(2 * ph)) * np.exp(-t / 0.3)
    y += hp(r.standard_normal(len(t)), 4000) * np.exp(-t / 0.0006) * 0.12
    return fades(y * (1 - np.exp(-t / 0.0007)), 0.0005, 0.06)
def vdelay(x, d):
    n = x.shape[1]; pos = np.clip(np.arange(n) - d, 0, n - 2); i = pos.astype(int); fr_ = pos - i
    return x[:, i] * (1 - fr_) + x[:, i + 1] * fr_

# ============================ THE SCORE (ORIGINAL) ============================
@lru_cache(maxsize=None)
def mb(m, vel=0.6, dur=1.4): return musicbox(m2f(m), vel, rng(int(m * 41 + vel * 100)), dur)
@lru_cache(maxsize=None)
def cel(m, vel=0.6, dur=1.6): return celesta(m2f(m), vel, rng(int(m * 43 + vel * 100)), dur)
@lru_cache(maxsize=None)
def gl(m, vel=0.6, dur=1.2): return glock(m2f(m), vel, rng(int(m * 47 + vel * 100)), dur)
@lru_cache(maxsize=None)
def pz(m, vel=0.6, dur=0.5, bright=0.45):
    return pluck(m2f(m), vel, rng(int(m * 997 + vel * 100 + dur * 10)), dur, bright, 0.18)
@lru_cache(maxsize=None)
def pbass(m, dur=0.3, vel=0.8):
    """soft upright-bass pluck: round sub + a short filtered pluck on top"""
    y = add(sub_bass(m2f(m), dur, vel, 0.06, 0.0), 0.5 * lp(pluck(m2f(m), vel, rng(m), dur + 0.15, 0.4, 0.12), 1200))
    return fades(y, 0.002, 0.03)
@lru_cache(maxsize=None)
def felt(m, vel=0.5, dur=1.5):
    """a soft felt-piano-ish note: harmonic partials, warm low-passed, slow decay"""
    f = m2f(m); r = rng(int(m * 53)); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.9), (f * 2.001, 0.35, 0.5), (f * 3.003, 0.12, 0.3), (f * 4.01, 0.05, 0.2)], r)
    y += lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.004) * 0.1
    return fades(lp(y, 2500) * vel * np.clip(t / 0.006, 0, 1), 0.001, 0.08)
def wblock(r, f=1250, g=1.0): return fades(lp(G.woodblock(r, f, 1.0, 0.07), 5000) * g, 0.0003, 0.01)
def brushy(r, g=1.0):
    t = tt(0.12); return fades(bp(r.standard_normal(len(t)), 2500, 9000, 1) * np.interp(t, [0, 0.03, 0.12], [0.2, 1, 0]) * g, 0.003, 0.02)

CHD = {"F": (41, (65, 69, 72)), "Dm": (38, (62, 65, 69)), "Bb": (34, (62, 65, 70)), "C": (36, (64, 67, 72)), "C7": (36, (64, 67, 70)),
       "Gm": (43, (62, 67, 70))}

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
def arp(buf, b0, b1, ch, inst, g, up=12, s=0.5, p0=-0.3):
    root, tri = CHD[ch]; pat = (tri[0], tri[2], tri[1], tri[2])
    for b in steps(b0, b1, s):
        o = int(round(b / s)); C(buf, inst(pat[o % 4] + up), b, g, p0 + 0.2 * (o % 4))

# THE ORIGINAL motif: "remember?" A-C-F rising, then down and a questioning unresolved E over C
PH_A = [(0, 1, 69), (1, 1, 72), (2, 1.5, 77), (3.5, .5, 76), (4, 1, 74), (5, 1, 72), (6, 1, 74), (7, 1, 76)]

# ---- THE GARDEN (shots 1 + 5): one circular buffer
GAR = np.zeros((2, N))
for b0, b1, ch in ((0, 2, "F"), (2, 4, "Dm"), (4, 6, "Bb"), (6, 7, "C")):
    root, tri = CHD[ch]
    C(GAR, pad([m2f(x - 12) for x in tri], (b1 - b0) * BEAT_SEC, 0.13, r_(), att=0.3, rel=0.5, warm=800), b0, 1.0)
    for b in steps(b0, b1, 1): C(GAR, pbass(root + 12 if near(b % 2, 0) else root + 19, 0.5, 0.6), b, 0.32, -0.05)
    arp(GAR, b0, b1, ch, lambda m: mb(m, 0.45, 1.0), 0.12, 12)
for b, db, m in PH_A:
    if b < 6.7: C(GAR, mb(m + 12, 0.7, 1.6), b, 0.3, 0.1); C(GAR, felt(m, 0.5, 1.2), b, 0.12, -0.1)
for b, m in ((fb(104), 72), (fb(109), 67), (fb(115), 70), (fb(121), 72)):   # the pizz "shrug" figure 104-121
    C(GAR, pz(m, 0.7, 0.35, 0.55), b, 0.2, 0.25); C(GAR, pz(m - 12, 0.6, 0.3, 0.5), b, 0.1, -0.2)
# outro (632-717): the motif back fuller (music box + celesta + pad + soft pizz), building into frame 0
for b0, b1, ch in ((28, 30, "F"), (30, 31, "Bb"), (31, 32, "C")):
    root, tri = CHD[ch]
    C(GAR, pad([m2f(x - 12) for x in tri] + [m2f(tri[1])], (b1 - b0) * BEAT_SEC + (0.1 if b1 == 32 else 0), 0.16, r_(), att=0.25, rel=0.5, warm=1100), max(b0, fb(632)), 1.0)
    for b in steps(max(b0, 28.5), b1, 1): C(GAR, pbass(root + 12, 0.45, 0.65), b, 0.3, -0.05)
    for b in steps(max(b0, 28.5), b1, 1): C(GAR, pz(tri[1], 0.5, 0.3, 0.5), b + 0.5, 0.07, 0.3); C(GAR, pz(tri[2], 0.5, 0.3, 0.5), b + 0.5, 0.06, -0.3)
for b, m in ((28.5, 69), (29.0, 72), (29.5, 77), (30.25, 76), (30.5, 74), (31, 72), (31.5, 74)):
    C(GAR, mb(m + 12, 0.7, 1.4), b, 0.28, 0.1); C(GAR, cel(m, 0.6, 1.2), b, 0.14, -0.15)
for j, b in enumerate(steps(fb(700), 32, 0.25)):   # the gentle music-box riser 700-717 into frame 0
    C(GAR, mb((69, 72, 77, 79, 81, 84)[j % 6] + 12 * (j >= 6), round(0.35 + 0.05 * j, 2), 0.7), b, 0.13, -0.4 + 0.12 * j)
C(GAR, pan(riser(r_(), F(718 - 690), 400, 5000), 0) * 0.035, fb(690))
# "can't" 77: the motif DETUNES / wobbles (variable delay 70-104)
fr_all = np.arange(N) / SR * FPS
wenv = np.interp(fr_all, [70, 77, 90, 104], [0, 1, 0.8, 0])
dl = wenv * (18 * np.sin(TAU * 6.0 * np.arange(N) / SR)) + 140 * np.interp(fr_all, [70, 82, 104], [0, 1, 0]) ** 2
GAR = vdelay(GAR, dl)
ev(0, f"MUSIC: THE SCORE (ORIGINAL warm music-box lullaby-ish cue, F major, {BPM:.2f} BPM, 32 beats / loop): frame 0 = a downbeat; GARDEN: music-box arpeggios + the 'remember?' motif A-C-F + felt piano + soft bass pluck + pad")
ev(F(72), "MUSIC: 'can't' 77: the motif DETUNES + wobbles (pitch sag + 6 Hz warble 72-100)")
ev(F(104), "MUSIC: the pizz 'shrug' figure 104 / 109 / 115 / 121")

# ---- MEMORY LANE (151-242): celesta + pad behind the fog
LAN = np.zeros((2, N))
for b0, b1, ch in ((6, 8, "C7"), (8, fb(210), "Dm"), (fb(210), 11, "F")):
    root, tri = CHD[ch]
    C(LAN, pad([m2f(x - 12) for x in tri] + ([m2f(tri[0])] if ch == "F" else []), (b1 - b0) * BEAT_SEC + 0.1, 0.16 if ch == "F" else 0.13, r_(), att=0.08 if ch == "F" else 0.4, rel=0.4, warm=1200), b0, 1.0)
    for b in steps(max(b0, 6.5), b1, 1): C(LAN, pbass(root + 12, 0.5, 0.5), b, 0.22, -0.05)
    arp(LAN, max(b0, 6.5), b1, ch, lambda m: cel(m, 0.4, 1.0), 0.08, 12, 0.5, 0.3)
for b, m in ((fb(168), 69), (8.0, 72), (8.5, 77), (9.0, 76)): C(LAN, cel(m + 12, 0.7, 1.8), b, 0.26, -0.1)
for m in (65, 69, 72, 77, 81): C(LAN, cel(m + 12 if m < 77 else m, 0.6, 2.0), fb(210), 0.12, 0.0); C(LAN, gl(m + 12, 0.4, 1.4), fb(210), 0.04, 0.2)
C(LAN, felt(53, 0.6, 2.0), fb(210), 0.2)
fc_l = lambda T: np.interp(T * FPS, [0, 166, 177, 242], [1100, 1100, 7000, 7000])
LAN = np.stack([shape(LAN[c], lambda T, Fq: 1 / np.sqrt(1 + (Fq[:, None] / fc_l(T)[None, :]) ** 4), 2048, 256)[:N] for c in range(2)])
ev(F(151), "MUSIC: HARD CUT 151 MEMORY LANE: the motif on celesta + pad, hazy behind a fog low-pass (1.1 kHz) that OPENS 166-177 with 'first memory'")
ev(F(210), "MUSIC: 'three' 210: a warm F major resolve (celesta + glock + felt piano + pad) under the party-horn")

# ---- THE NURSERY (242-360): bouncy, then THE PAUSE wind-down
NUR = np.zeros((2, N))
slam_b = fb(272); cas_b = fb(297)
for b0, b1, ch in ((10.5, 12, "F"), (12, 13, "Bb"), (13, 14, "C7")):
    root, tri = CHD[ch]
    C(NUR, pad([m2f(x - 12) for x in tri], (b1 - b0) * BEAT_SEC, 0.1, r_(), att=0.05, rel=0.25, warm=1200), b0, 1.0)
    for b in steps(b0, b1, 0.5):
        if slam_b < b < slam_b + 0.6: continue   # a little break after the slam accent
        if near(b % 1, 0): C(NUR, pbass(root + 12 if near(b % 2, 0) else root + 19, 0.25, 0.75), b, 0.32, -0.05)
        else:
            for j, m in enumerate(tri): C(NUR, pz(m, 0.55, 0.25, 0.55), b, 0.08, 0.3 - 0.3 * j)
        C(NUR, brushy(r_()), b + 0.25, 0.03, 0.4)
for b, m in ((11, 72), (11.5, 74), (11.75, 76)): C(NUR, mb(m + 12, 0.7, 1.0), b, 0.26, 0.1); C(NUR, gl(m + 12, 0.4, 0.8), b, 0.05, -0.2)
for m in (62, 65, 70, 74): C(NUR, pz(m, 0.8, 0.5, 0.6), slam_b, 0.13, 0.0)   # the accent ON 272
C(NUR, pbass(34 + 12, 0.5, 0.9), slam_b, 0.4); C(NUR, gl(86, 0.6, 1.2), slam_b, 0.1, 0.2)
for b, m in ((12.75, 77), (13.0, 76)): C(NUR, mb(m + 12, 0.7, 1.0), b, 0.24, 0.1)
for j in range(16):   # THE OVERFLOW: a sparkly glock run 297-318
    m = (65, 67, 69, 70, 72, 74, 76, 77)[j % 8] + 12 * (j // 8)
    C(NUR, gl(m + 12, round(0.4 + 0.02 * j, 2), 0.9), cas_b + j * 0.0625, 0.09, -0.5 + 0.065 * j)
# THE PAUSE (316-360): a slow sleepy music-box wind-down (wider and wider steps ON the grid) over a soft F pad
C(NUR, pad([m2f(x) for x in (53, 60, 65, 69)], (16.1 - 14) * BEAT_SEC, 0.11, r_(), att=0.4, rel=0.3, warm=700), 14.0, 1.0)
for b, m in ((14.0, 77), (14.5, 76), (15.0, 72), (15.75, 69)): C(NUR, mb(m + 12, 0.55, 1.8), b, 0.24, 0.1); C(NUR, felt(m - 12, 0.4, 1.5), b, 0.08, -0.1)
ev(F(242), "MUSIC: HARD CUT 242 THE NURSERY: bouncy music box + glock + pizz oompah + brushed ticks")
ev(F(272), "MUSIC: an accent chord ON 272 under the drawer slam (a little break after)")
ev(F(297), "MUSIC: 'Lots' 297: a sparkly glock run up the F scale 297-318")
ev(F(314), "MUSIC: THE PAUSE 314-360: a slow sleepy music-box wind-down F-E-C-A over a soft pad")

# ---- THE LIBRARY (360-598): the hushed dim pad, then THE BUSY CONSTRUCTION PIZZICATO from 371
LIB = np.zeros((2, N))
now_b = fb(371)
C(LIB, pad([m2f(x) for x in (53, 60, 69)], (now_b - fb(360)) * BEAT_SEC + 0.15, 0.1, r_(), att=0.08, rel=0.1, warm=600), fb(360), 1.0)
C(LIB, mb(81, 0.5, 2.0), fb(362), 0.22, 0.15)
C(LIB, pbass(41, 0.6, 0.95), now_b, 0.42); C(LIB, gl(84, 0.7, 1.2), now_b, 0.1, 0.2)
for m in (65, 69, 72, 77): C(LIB, pz(m, 0.85, 0.4, 0.65), now_b, 0.11, 0.0)
prog = [(17, 18, "F"), (18, 20, "Dm"), (20, 22, "Bb"), (22, 24, "C7"), (24, 26, "F"), (26, 28, "Dm")]
fast0, fast1 = fb(469), fb(507); slide0, slide1 = fb(518), fb(528)
mot = (69, 72, 77, 76)   # the motif, staccato
for b0, b1, ch in prog:
    root, tri = CHD[ch]
    C(LIB, pad([m2f(x - 12) for x in tri], (b1 - b0) * BEAT_SEC, 0.07, r_(), att=0.05, rel=0.2, warm=1000), b0, 1.0)
    for b in steps(b0, b1, 0.25):
        rr = r_(); o = int(round(b * 4)) % 4; fast = fast0 <= b < fast1
        if slide0 <= b < slide1: continue
        if o == 0: C(LIB, pbass(root + 12 if int(round(b)) % 2 == 0 else root + 19, 0.22, 0.85), b, 0.36, -0.05)
        if o == 2: C(LIB, pz(tri[0] - 12, 0.55, 0.15, 0.5), b, 0.08, -0.25)
        if o % 2 == 0 or fast:   # staccato pizz: the motif in 8ths (16ths when frantic)
            k = int(round(b * (4 if fast else 2)))
            m = mot[k % 4] if ch in ("F", "Dm") else (tri[k % 3] + 12 if tri[k % 3] < 65 else tri[k % 3])
            C(LIB, pz(m, 0.6, 0.13 if fast else 0.18, 0.6), b, 0.11 if not fast else 0.085, 0.35 if k % 2 else -0.35)
        if o == 2: C(LIB, wblock(rr, 1250), b, 0.05, 0.4)
        if o in (1, 3) and b >= fb(417): C(LIB, shaker(rr), b, 0.025 + 0.015 * fast, -0.35)
        if o == 0 and b >= fb(417) and int(round(b)) % 2 == 1: C(LIB, gl(mot[int(round(b)) % 4] + 12, 0.45, 0.6), b, 0.05, 0.2)
for j in range(14):   # the cheeky slide on "rewired" 518-528: a rising chromatic pizz run
    C(LIB, pz(60 + j, 0.6, 0.15, 0.6), slide0 + j * (slide1 - slide0) / 14, 0.1, -0.5 + 0.075 * j)
C(LIB, pbass(36, 0.4, 0.9), slide1, 0.4); C(LIB, pz(72, 0.8, 0.3, 0.6), slide1, 0.12)
for m in (65, 69, 72, 77, 81): C(LIB, pz(m, 0.8, 0.5, 0.65), fb(545), 0.1, 0.0); C(LIB, gl(m + 12, 0.5, 1.2), fb(545), 0.05, 0.1)
C(LIB, pad([m2f(x) for x in (53, 60, 65, 69, 72)], 1.6, 0.14, r_(), att=0.02, rel=0.5, warm=1600), fb(545), 1.0)
ev(F(360), "MUSIC: 360-371 the dim library: a hushed pad + ONE music-box note (A6, 362)")
ev(F(371), "MUSIC: 'Now' 371 THE TURN: the BUSY CONSTRUCTION PIZZICATO starts ON 371 (bass pluck on the beat, the motif as staccato pizz 8ths, woodblock; shaker + glock from 417)")
ev(F(469), "MUSIC: 469-507 FRANTIC double-time pizz 16ths with the cell pops")
ev(F(518), "MUSIC: 'rewired' 518-528: a cheeky rising chromatic pizz slide, landing ON 528")
ev(F(545), "MUSIC: 'memory center' 545: a BRIGHT F major chord (pizz + glock + pad)")

def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
GAR = room(GAR, 1.2, 0.14, 3); LAN = room(LAN, 1.6, 0.2, 4); NUR = room(NUR, 0.7, 0.1, 5); LIB = room(LIB, 0.6, 0.08, 9)
MUS = np.zeros((2, N))
def seg(a, b): return slice(ns(F(a)), ns(F(b)))
MUS[:, seg(0, 151)] = GAR[:, seg(0, 151)]
MUS[:, seg(151, 242)] = LAN[:, seg(151, 242)]
MUS[:, seg(242, 360)] = NUR[:, seg(242, 360)]
MUS[:, seg(360, 598)] = LIB[:, seg(360, 598)]
i598 = ns(F(598))
rs = tape_stop(LIB[:, i598 - 10: i598 + ns(0.6)], F(6))
MUS[:, i598:i598 + rs.shape[1]] += rs * 1.3
C(MUS, pbass(29, 0.9, 0.9), fb(614), 0.55, 0.0)
MUS[:, seg(632, 718)] += GAR[:, seg(632, 718)]
ev(F(598), "MUSIC: THE MEME 598: a 'RECORD STOP' (the construction groove itself slowed to zero, a vinyl 'wrrrp' 598-604) and the music STOPS DEAD")
ev(F(614), "MUSIC: ... ONE deadpan upright-bass note (low F) on the chin tuck 614; silence to 631")
ev(F(632), "MUSIC: 'Follow' 632: the warm music-box motif back, fuller (music box + celesta + pad + soft pizz)")
ev(F(700), "MUSIC: 700-717: a gentle music-box riser + air riser INTO frame 0's downbeat + HIT (THE LOOP)")
del GAR, LAN, NUR, LIB

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(718); tN = np.arange(N) / SR; FR = tN * FPS
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800))
leaves = np.stack([bp(colored(nB, ra, 0.4), 1800, 7000, 1) * np.clip(0.4 + 0.6 * smooth_noise(nB, ra, 0.5), 0, None) ** 2 for _ in range(2)])
birds = np.stack([lp(add(G.bird_chirps(nB / SR, ra, 0.6, "sparrow"), 0.7 * G.bird_chirps(nB / SR, ra, 0.3, "blackbird")), 7000) for _ in range(2)])
garden = circ(0.45 * brz + 0.12 * norm2(leaves) + 0.2 * norm2(birds), XL)
fog = norm2(np.stack([lp(bp(colored(N, ra, 0.3), 1500, 9000, 1), 6000) * (0.7 + 0.3 * smooth_noise(N, ra, 0.3)) for _ in range(2)]))
lane = 0.3 * brz[:, :N] + 0.08 * fog + 0.08 * norm2(birds[:, :N])
roomt = norm2(G.room_tone(N / SR, ra, 1.0))
mob = np.zeros(N); rm = rng(77)
for tm in np.arange(F(244), F(360), 0.43): G._place_mono(mob, mb(int(rm.choice([77, 81, 84, 86, 89])) + 12, 0.3, 1.2), tm + float(rm.uniform(0, 0.08)))
nursery = 0.4 * roomt + 0.05 * pan(norm2(mob), 0.4)
ph2 = phase(np.full(N, 100.0) * (1 + 0.002 * np.sin(TAU * 0.5 * tN)))
lamp = lp(np.sin(ph2) + 0.6 * np.sin(2 * ph2 + 0.4) + 0.4 * np.sin(3 * ph2 + 1) + 0.25 * np.sin(5 * ph2), 2200) + 0.05 * bp(colored(N, ra, 0.3), 2500, 7000, 1)
lamp_lv = ndimage.uniform_filter1d(np.interp(FR, [0, 371, 372, 372.6, 373.2, 374, 380, 718], [0, 0, 0.6, 0.15, 0.8, 0.7, 1.0, 1.0]), ns(0.004))
night = lp(np.sin(phase(np.full(N, 120.0))) + 0.3 * np.sin(phase(np.full(N, 240.0))), 500)
night_lv = np.interp(FR, [0, 360, 371, 376, 718], [1, 1, 1, 0.3, 0.3])
tickb = np.zeros(N); rt_ = rng(371)
for b in steps(fb(380), fb(598), 0.5): G._place_mono(tickb, G.tick(rt_, 3200, 0.002, 0.5), b * BEAT_SEC)
library = 0.35 * roomt + 0.05 * st(norm2(night) * night_lv) + 0.16 * st(norm2(lamp) * lamp_lv) + 0.04 * pan(norm2(tickb), -0.3)
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where(sec_[None, :] == 0, garden, 0) + np.where(sec_[None, :] == 4, garden, 0) + np.where(sec_[None, :] == 1, lane, 0) \
    + np.where(sec_[None, :] == 2, nursery, 0) + np.where(sec_[None, :] == 3, library, 0)
del brz, leaves, birds, garden, fog, lane, roomt, nursery, lamp, night, library
ev(0, "AMB: THE GARDEN (shots 1/5, CIRCULAR 717 -> 0): golden-hour breeze, leaves rustling, synthesized tone-based bird chirps")
ev(F(151), "AMB: MEMORY LANE 151-241: a soft airy fog-hiss bed + breeze + sparser birds")
ev(F(242), "AMB: THE NURSERY 242-359: warm quiet room tone + a faint wind-up mobile tinkle (music box)")
ev(F(360), "AMB: THE LIBRARY 360-597: hushed room tone + faint night-light hum; from 371 the work-lamp hum (flicker 372) + faint busy ticking")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a soft low thump + a bright music-box / glock 'huh?' (up, then a half-step bend) + a tiny 'boop'; peak < 40 ms"""
    y = np.zeros((2, ns(1.2)))
    place(y, pan(nrm(thump(r, 150, 50, 1.0, 0.35, 0.08)), 0), 0.0, 1.0)
    place(y, pan(nrm(huh_bend(r, 81, 81, 0.0, 0.5)), 0.15), 0.0, 0.45)
    place(y, pan(nrm(huh_bend(r, 86, 86, 1.0, 0.8)), -0.1), 0.085, 0.5)
    place(y, pan(nrm(G.bloop(380, 700, 0.14, 1.0, 0.05, 0.2)), 0), 0.005, 0.3)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
# 1 THE GARDEN (0-150)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: soft low thump + music-box/glock 'huh?' (A6 then D7 bending up a half-step) + the '?' puff 'boop' (peak < 40 ms)")
S(fwip(r_()), F(25), 0.06, 0.3, "the polaroid turn 24-34: a soft paper 'fwip'")
sn = ns(F(28)); stt = np.arange(sn) / SR
stat = nrm(G.tv_static(F(28), r_()).mean(0)) * np.interp(stt * FPS, [0, 5, 6, 16, 28], [0.05, 1, 0.8, 0.45, 0])
swl = band(sn, r_(), lambda T: np.interp(T * FPS, [0, 5, 28], [400, 3000, 1500]), 0.9, 0.3) * np.interp(stt * FPS, [0, 5, 10, 28], [0.1, 1, 0.5, 0])
S(fades(add(0.7 * lp(stat, 7000), nrm(swl)), 0.01, 0.1), F(72), 0.3, 0, "'can't' 77: THE STATIC / FOG WHOOSH (TV static + an airy band whoosh swelling 72-77, settled ON 77, fading by 100)")
D(tik(r_(), 2800), F(80), 0.06, 0.1, "BEAN's blank: a tiny 'blink' tick 80")
S(G.whoosh(F(20), r_(), F(10), 250, 1400, 0.9, 0.15, 0.15), F(84), 0.04, 0, "the glide out 84-104: a soft whoosh")
for j, fr_ in enumerate((98, 102)): S(poof(r_()), F(fr_), 0.08, -0.4 + 0.1 * j, "the bubble pops away 98-104: two soft 'pff' puffs" if j == 0 else None)
bo = np.zeros((2, ns(1.2)))
for j, (fm, p_) in enumerate(((150, -0.6), (155, -0.2), (146, 0.2), (160, 0.6))): place(bo, pan(nrm(G.boing(r_(), fm, 1.0)), p_), 0.004 * j, 0.5)
H(bo, F(109) - 0.03, 0.55, 0, "'Nobody' 109: THE SHRUG BOINGS (four slightly detuned springy 'boing's, synced ON 109)")
D(G.boing(r_(), 210, 0.6), F(121) - 0.02, 0.2, 0.1, "the bounce ON 121: a second smaller 'boing'")
S(riser(r_(), F(11), 400, 4500), F(140), 0.05, 0, "140-150: a short soft riser into the cut")
# 2 MEMORY LANE (151-241)
for j, fr_ in enumerate((151, 158, 165)): D(wood(r_(), 620 + 40 * j, 1.0, 0.18, 1500), F(fr_) + 0.003, 0.14, -0.35 + 0.1 * j, "SIGNPOST POPS 151 / 158 / 165: soft wooden 'tok's muffled by the fog" if j == 0 else None)
fp = band(ns(F(14)), r_(), lambda T: np.interp(T, [0, F(14)], [500, 3500]), 0.9, 0.3) * np.sin(np.pi * tt(F(14)) / F(14))
spk = np.zeros(ns(1.2))
for j, m in enumerate((89, 93, 96, 101)): G._place_mono(spk, cel(m, 0.5, 0.8), j * 0.07)
S(add(nrm(fp), 0.5 * nrm(spk)), F(166), 0.1, 0.2, "'first memory' 168-177: the fog PARTS (a warm airy swell + a celesta shimmer)")
S(soft_whoosh(r_(), F(20)), F(180), 0.035, 0, "the glide 180-200: a soft whoosh")
D(add(nrm(wood(r_(), 820, 1.0, 0.2)), 0.5 * nrm(G.bloop(300, 900, 0.1, 1.0, 0.04, 0.2))), F(200), 0.16, -0.3, "the AGE 3 sign: a clear wooden 'pop' ON 200")
H(add(nrm(G.big_pop(r_()))[:ns(0.4)] * 0.5, nrm(party_horn(r_()))[:ns(0.4)]), F(210) - 0.01, 0.4, 0.1, "'three' 210: THE BIRTHDAY BUBBLE POP + a synth PARTY-HORN TOOT 'toot-toooo' ON 210 (+ the warm chord in the score)")
cf = np.zeros((2, ns(0.8))); rc = r_()
for k_ in range(14): place(cf, pan(tik(rc, float(rc.uniform(4000, 7500)), 0.5 + 0.5 * rc.uniform()), float(rc.uniform(-0.7, 0.7))), float(rc.uniform(0, 0.53)), 1.0)
S(cf, F(211), 0.06, 0, "confetti 210-226: tiny sparkly ticks")
# 3 THE NURSERY (242-359)
for j, fr_ in enumerate((246, 248.5, 251)): D(wood(r_(), 1350 + 120 * j, 1.0, 0.12), F(fr_) + 0.003, 0.14, 0.3 - 0.05 * j, "the block tower 246-254: wooden BLOCK CLACKS 'clok-clok-clok' ..." if j == 0 else None)
D(spring(r_(), 600, 0.4, 13), F(253), 0.07, 0.25, "... + a spring 253")
for j, fr_ in enumerate((252, 258, 264)): S(click_whir(r_()), F(fr_), 0.14, (-0.2, 0.15, 0.35)[j], "POLAROID CAMERA CLICK + WHIR ON 252 / 258 / 264 (synth shutter click + a short motor whir)" if j == 0 else None)
H(G.duck_squeak(r_()), F(258) - 0.01, 0.3, 0.15, "the duck ON 258: a SQUEAKY-DUCK synth toot (a rubbery two-tone squeak)")
S(G.bloop(250, 700, 0.15, 1.0, 0.05, 0.2), F(262), 0.06, 0.35, "the puppy hop 262-270: a soft 'bwip' ...")
yip = add(blip_note(1100, 1700, 0.07), at(blip_note(1300, 1900, 0.08), 0.1))
D(yip, F(266), 0.06, 0.35, "... + a happy synth yip-blip 266 (NOT a bark)")
for j, fr_ in enumerate((249, 251.5, 268)):
    D(lp(G.crackle(r_(), 0.03, 300, (500, 3000), None, 1.0), 3000), F(fr_), 0.05, -0.1, "baby claps: soft pat ticks" if j == 0 else None)
for fr_ in (255, 269):
    gg = np.zeros(ns(0.3))
    for k_ in range(4): G._place_mono(gg, blip_note(m2f(86 + (k_ % 2) * 3), m2f(86 + (k_ % 2) * 3) * 1.04, 0.05, 0.8 - 0.1 * k_), k_ * 0.05)
    D(gg, F(fr_), 0.035, -0.15, "giggle blips 255 / 269 (synth, NOT a voice)" if fr_ == 255 else None)
ds = np.zeros(ns(0.7)); rD = r_()
G._place_mono(ds, nrm(thump(rD, 130, 48, 1.0, 0.4, 0.07)), 0.0)
G._place_mono(ds, 0.8 * nrm(wood(rD, 330, 1.0, 0.3)), 0.0)
G._place_mono(ds, 0.4 * nrm(wood(rD, 900, 1.0, 0.1)), 0.0)
G._place_mono(ds, 0.25 * nrm(G.rattle(0.25, rD, 40)), 0.02)
G._place_mono(ds, 0.35 * nrm(wood(rD, 500, 1.0, 0.1)), F(-2) + 0.067)
H(fades(ds, 0.0005, 0.05), F(272) - 0.004, 0.7, 0.3, "'memories' 272: THE DRAWER SLAM (a solid wooden 'clunk-SLAM' ON 272)")
D(spring(r_(), 380, 0.45, 10), F(272), 0.05, 0.4, "... + the board bounce (a little spring)")
for k_ in range(8):
    D(click_whir(r_(), 0.0), F(274 + 2 * k_), 0.06 + 0.005 * k_, -0.5 + 0.1 * k_, "the quick flights 274-296: rapid soft clicks + 'fwip's into the drawer" if k_ == 0 else None)
    S(fwip(r_()), F(282 + 2 * k_ - 3), 0.05, 0.3, None)
for j, fr_ in enumerate((297, 299, 301)): H(add(nrm(wood(r_(), 700 - 60 * j, 1.0, 0.15)), 0.5 * nrm(G.bloop(260, 520, 0.08, 1.0, 0.03, 0.2))), F(fr_) - 0.002, 0.35, 0.3, "'Lots' 297: THE OVERFLOW CASCADE: drawers pop 'pok-pok-pok' ..." if j == 0 else None)
cas = np.zeros((2, ns(F(22)) + ns(0.3))); rC = r_()
for k_ in range(40):
    u = (k_ / 40) ** 1.3; place(cas, pan(G.page(rC, 1.0), float(rC.uniform(-0.8, 0.8))), u * F(21), 0.4 + 0.6 * (1 - u) * rC.uniform())
S(cas, F(298), 0.18, 0, "... + a fluttering papery cascade of polaroids 298-318 (+ the glock run in the score)")
S(G.creak(0.4, r_(), 50, 70, shape_pts=[(0, 0), (0.2, 1), (0.6, 0.5), (1, 0)]), F(302), 0.06, 0.35, "the cabinet wobble 302-314 (a wooden creak-rock)")
S(tri_synth([(0, 480), (0.25, 560), (0.55, 360), (0.8, 300)], 0.8, 1000, 0.006, 4.5), F(318), 0.04, -0.2, "THE PAUSE: the baby's yawn 318-330 (a soft descending synth 'hmmm', NOT a voice)")
D(G.bloop(250, 700, 0.25, 1.0, 0.1, 0.2), F(322), 0.06, 0.35, "the dream bubble floats up 322-332: a soft 'bloop' ...")
D(mb(93, 0.6, 1.6), F(330), 0.05, 0.35, "... + a music-box chime 330")
cw = G.whoosh(F(14), r_(), F(8), 200, 1800, 0.9, 0.3, 0.3)
poomf = add(nrm(thump(r_(), 110, 45, 1.0, 0.4, 0.09)), 0.6 * nrm(G.powder_puff(r_())))
S(add(nrm(cw), at(0.8 * nrm(poomf), F(8))), F(348), 0.25, 0, "THE CLOUD WIPE 348-369: a big soft airy WHOOSH swelling 348-356 + a muffled 'poomf' at full cover 356 (it covers the cut 360)", split=True)
# 4 THE LIBRARY (360-597)
for j, fr_ in enumerate((362, 365, 368)): S(poof(r_()), F(fr_), 0.08, (-0.3, 0.3, 0.0)[j], "the cloud bursts open 362-369: 'pff-pff-pff'" if j == 0 else None)
def lamp_clunk(r):
    y = np.zeros(ns(0.6))
    G._place_mono(y, nrm(thump(r, 120, 50, 1.0, 0.35, 0.06)), 0.0)
    G._place_mono(y, 0.7 * nrm(G.clank(r, 260)), 0.0)
    G._place_mono(y, 0.5 * nrm(G.switch_click(r)), 0.0)
    return fades(lp(y, 6000), 0.0005, 0.05)
H(lamp_clunk(r_()), F(371) + 0.003, 0.75, -0.35, "'Now' 371: CONSTRUCTION LAMP 1 CLUNKS ON (heavy switch 'CLUNK' + metal clank) ...")
D(fades(nrm(G.crackle(r_(), 0.06, 300, (2500, 9000), None, 1.0)) * 0.8, 0.001, 0.01), F(372), 0.06, -0.2, "... + a tiny electric flicker crackle 372 ...")
H(lamp_clunk(r_()), F(373), 0.55, 0.35, "... + LAMP 2 CLUNK ON 373; the warm work-lamp hum rises (amb)")
for k_, b in enumerate(steps(fb(375), fb(416), 0.25)): D(tik(r_(), 2400 + 300 * (k_ % 4), 0.7), b * BEAT_SEC, 0.025, -0.5 + 0.33 * (k_ % 4), "the UC sign's bulbs chase from 375: soft rhythmic ticks (16ths on the grid)" if k_ == 0 else None)
for j, b in enumerate(steps(fb(417), fb(446), 0.5)):
    D(add(nrm(lp(G.stroll_step(r_(), 0.2), 2500)), 0.4 * nrm(tik(r_(), 1800))), b * BEAT_SEC, 0.035, (-0.5, 0.5)[j % 2], "the workers march in 417-445: tiny soft footstep ticks on the beat grid" if j == 0 else None)
D(blip_note(1400, 2400, 0.09), F(418), 0.04, -0.4, "a little 'hup' whistle-blip 418 (synth)")
for j, fr_ in enumerate((449, 456)): D(add(blip_note(1600 + 300 * j, 2300 + 300 * j, 0.07), at(blip_note(2300 + 300 * j, 1900 + 300 * j, 0.06), 0.08)), F(fr_), 0.035, (-0.4, 0.4)[j], "they look around: two curious synth chirps 449 / 456" if j == 0 else None)
CELL_N = 64
CELL_BIRTHS = [469 + i * 2.8 if i < 6 else 484 + 21 * ((i - 6) / (CELL_N - 7)) ** 0.62 for i in range(CELL_N)]
scale = [65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86, 88, 89, 91]
cp = np.zeros((2, ns(F(42)))); rP = r_()
for i, fr_ in enumerate(CELL_BIRTHS):
    m = scale[i % len(scale)] if i < 6 else scale[(6 + (i - 6) // 2) % len(scale)]
    f0 = m2f(m - 12); pop = add(nrm(G.bloop(f0 * 0.6, f0 * 1.6, 0.07, 1.0, 0.025, 0.15)), 0.3 * nrm(tik(rP, 5000)))
    place(cp, pan(fades(pop, 0.0005, 0.01), float(rP.uniform(-0.75, 0.75))), F(fr_ - 469), (1.0 if i < 6 else 0.55 + 0.25 * rP.uniform()))
S(cp, F(469), 0.3, 0, "'new brain cells' 469-505: RAPID POP-POP-POP (64 bright round bubble-pops, one per CELL_BIRTHS, pitched up the F scale; one by one 469-483, then FASTER AND FASTER, a frantic burst on 'so fast' 491-497)")
for j, fr_ in enumerate((488, 494, 500, 505)): S(G.whoosh(0.18, r_(), 0.05, 1500, 5000, 0.7, 0.06, 0.4), F(fr_), 0.04, (-0.5, 0.5)[j % 2], "worker zips 488-507 (short whooshes)" if j == 0 else None)
S(lp(G.rattle(F(16), r_(), 25), 5000), F(490), 0.04, 0.2, "the shelf jiggle 490-506 (a soft wooden rattle)")
S(soft_whoosh(r_(), F(18)), F(500), 0.03, 0, "the glide 500-518: a soft whoosh")
for j, fr_ in enumerate((518, 521, 524)): S(shelf_slide(r_()), F(fr_), 0.14, (-0.5, 0.5)[j % 2], "'rewired' 518-528: SHELF SLIDES (wooden 'shhk-shhk', alternate rows panned L / R) ..." if j == 0 else None)
H(add(nrm(wood(r_(), 520, 1.0, 0.2)), 0.6 * nrm(wood(r_(), 1100, 1.0, 0.1))), F(528) - 0.003, 0.45, 0.0, "... + a satisfying CLACK ON 528 as the rows lock")
vw = tri_synth([(0, 110), (F(6), 330)], F(7), 2500, 0.0)
D(add(nrm(vw), at(0.7 * nrm(G.ding(r_(), m2f(93), 1.0, 1.2)), F(6))), F(539), 0.12, 0.0, "'memory center' 545: the plate lights up (a warm rising 'vwoom' 539 + a bright glock ding settled ON 545) ...")
S(zing_up(r_(), 0.3, 2200, 8800, trem=12), F(546), 0.04, 0.2, "... + a sparkle shimmer")
hv = lp(np.sin(TAU * 180 * tt(F(8))) + 0.4 * np.sin(TAU * 361 * tt(F(8))), 1500) * (0.8 + 0.2 * np.sin(TAU * 7 * tt(F(8))))
S(fades(hv, 0.06, 0.08), F(573), 0.03, 0.4, "the bot hovers in 573-581 (a gentle hover hum) ...")
D(add(blip_note(1500, 1500, 0.07), at(blip_note(2000, 2000, 0.09), 0.09)), F(577), 0.05, 0.4, "... + a cheerful two-note beep 577")
for j, (a_, b_) in enumerate(((581, 585), (585, 589), (589, 593), (593, 597))):
    p_ = 0.5 if j % 2 == 0 else -0.5
    H(squeegee(r_(), F(4.3), 900 + 60 * j, 1400 + 60 * j), F(a_) - 0.005, 0.4, p_ * 0.4, "'wiped' 581: a SQUEEGEE SWISH per row ON 581 / 585 / 589 / 593 (squeaky rubber 'SWEEE-ish' + glassy wipe) ..." if j == 0 else None)
    for k_ in range(3): D(breath(r_(), 0.06, 3000, 7000, True, 0.01), F(a_ + 1 + k_), 0.02, p_ * (1 - k_ * 0.6), "... every blanked polaroid a soft 'fff'" if j == 0 and k_ == 0 else None)
D(add(blip_note(1700, 1700, 0.06), at(blip_note(2300, 2600, 0.12), 0.07)), F(596), 0.05, -0.4, "the bot's proud beep 596")
# 5 THE MEME + FOLLOW + THE LOOP (598-717)
ev(F(598), "THE MEME 598-631: RECORD STOP (on the music bus) -> garden birds + breeze only")
sp = np.zeros((2, ns(0.4))); rS = r_()
for k_ in range(5): place(sp, pan(tik(rS, float(rS.uniform(5000, 8000)), 0.6), float(rS.uniform(-0.3, 0.5))), k_ * 0.03, 1.0)
D(sp, F(600), 0.025, 0, "the photo-baby's wave 600-604: tiny sparkly ticks")
for fr_ in (606, 610): D(tik(r_(), 2200), F(fr_), 0.04, 0.0, "the double take: two soft 'tik' eye-darts 606 / 610" if fr_ == 606 else None)
D(G.ding(r_(), m2f(100), 1.0, 0.4), F(618), 0.012, 0.3, "the brow up: a tiny 'ting' 618 (the chin tuck 614 = the deadpan bass note)")
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(632), 0.1, -0.35, "'Follow' 632: the FOLLOW sign 'bloop' ...")
fo = np.zeros(ns(1.6))
for o, m in ((0, 77), (0.09, 81), (0.18, 84), (0.27, 89)): G._place_mono(fo, add(nrm(mb(m + 12, 0.8, 1.2)), 0.4 * nrm(gl(m + 12, 0.6, 1.0))), o)
K(fo, F(632) + 0.004, 0.13, -0.2, "... + a bright proud music-box sting (F-A-C-F up, ORIGINAL)")
for j, fr_ in enumerate((646, 653)): D(wblock(r_(), 900 + 120 * j), F(fr_), 0.05, -0.3, "the nod 646-660: two woodblock taps" if j == 0 else None)
for j, fr_ in enumerate((682, 686)): S(poof(r_()), F(fr_), 0.07, -0.4, "THE POOF 682-690: two soft 'pff' puffs" if j == 0 else None)
S(soft_whoosh(r_(), F(24)), F(680), 0.035, 0, "the glide back 680-704: a soft whoosh")
D(add(nrm(pz(69, 0.6, 0.4, 0.5)), at(0.6 * nrm(pz(74, 0.5, 0.4, 0.5)), 0.08)), F(694), 0.05, 0.3, "the 'HUH?' palm: a tiny questioning pluck 694")
D(G.bloop(300, 750, 0.16, 1.0, 0.05, 0.2), F(706), 0.06, -0.3, "the '?' puff pops back 704-712: a soft 'boop'")
ev(F(700), "THE BUILD INTO THE LOOP 700-717: music-box riser + air riser, landing ON frame 0's HIT + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.7, 31, pre=0.012, hf=0.6), 0.04), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.08),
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
ev(F(TOTAL) - 0.001, "THE LOOP 717 -> 0: no fade; the garden motif + ambience (circular), the riser lands on frame 0's HIT + downbeat")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -29.0))
STING_REL = float(os.environ.get("STING_REL", -3.0))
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
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))   # music -8 dB under every word (+ a 2.2 kHz carve)
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-4.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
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
for a_, b_, lab_ in [(0, 151, "GARDEN"), (151, 242, "LANE"), (242, 316, "NURSERY"), (316, 371, "PAUSE"), (371, 598, "LIBRARY"), (598, 632, "MEME"), (632, 718, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
d2 = np.abs(np.diff(mix, axis=1)).max(0); print("max sample step", round(float(d2.max()), 4), "at frame", round(int(np.argmax(d2)) / SR * FPS, 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
