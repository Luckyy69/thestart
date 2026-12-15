# Sound for "Song Chills" (ChillsShort), Bean Stories: 27.133 s (814 frames @ 30 fps), 48 kHz stereo, N = 1302400.
# Adapted from stare-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real crowd / applause / casino recordings, the cheers are synthesized chord stabs, no OS / app notification sound, no real song,
# jingle, slot-machine tune, famous drop or ringtone). No sfx_gen voice functions are used. Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/CHILLS_BRIEF.md (AUDIO) + src/videos/chills/story.ts (BEAT, CUTS, chillAt, songAt, jackpotAt,
# brainyAt, scanAt, sciAt, partyAt, beforeAt, memeAt, endAt) + ../voice/words.json.
# THE SONG: an original emotional building anthem in D major at 70.76 BPM, EXACTLY 32 beats per loop (beat b at b * 40700 samples):
#   felt piano + a synth string section + a warm pad + sub; a light kit only at the drops. Harmonic rhythm 2 beats; chorus = Bm G D A
#   (vi-IV-I-V), build = G A, verse = D A Bm / Bm G A. Colours per place: ROOF (1 + 5, one circular buffer), HEAD (2: filtered + roomy,
#   its own grid with the drop ON "part" 242), LAB (3: headphone lo-fi), PARTY (4: double-time disco replay, filtered, no drop).
#   Shot 5: build (no drums) -> Brainy's EARLY party groove 692 over the undropped build -> cringe wah + scratch wobble -> THE REAL DROP
#   late ON beat 28 (frame 712.25) -> a clean outro (G -> A) + snare roll that loops into frame 0's Bm DROP + THE HIT (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, brass, chip, celesta, timpani, brush, cymbal, snare, snare_roll, sub_bass,
                         synth_lead, kazoo)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 814
DUR = TOTAL / FPS; N = 1302400
assert TOTAL * SR // FPS == N == 1302400 and abs(DUR - 814 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 40700
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame (global grid)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 814)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 154, 392, 509, 627, 814]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry-ish, frame-0 hit + key impacts, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    x = np.asarray(x, float)
    if norm: x = x / (np.abs(x).max() + 1e-12)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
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
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def norm2(x): return x / (np.abs(x).max() + 1e-9)
def band(n, r, fc, width=0.8, slope=0.4):
    """noise through a moving gaussian band (fc: T -> Hz)"""
    return shape(colored(n, r, slope), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / width) ** 2), 512, 128)[:n]
def pan_move(x, p):
    th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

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
def swhistle(r, pts, d, wob=0.0, wob_rate=5.0, breath_=0.08):
    """a SLIDE WHISTLE (sine piston whistle + breath hiss; not a voice). pts = [(t, Hz)]"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + wob * np.sin(TAU * wob_rate * t))
    ph = phase(f); y = np.sin(ph) + 0.07 * np.sin(2 * ph + 0.3) + 0.025 * np.sin(3 * ph)
    y += bp(r.standard_normal(n), 1500, 7000, 1) * breath_
    env = np.clip(t / 0.03, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
    return fades(y * env, 0.004, 0.03)
def kachunk(r, k=1.0):
    """a heavy mechanical 'ka-CHUNK'"""
    y = np.zeros(ns(0.6))
    G._place_mono(y, nrm(add(nrm(G.switch_click(r)), 0.6 * nrm(G.woodblock(r, 1100, 1.0, 0.04)))) * 0.45, 0.0)
    G._place_mono(y, nrm(add(nrm(G.clank(r, 300 * k)), 1.3 * nrm(thump(r, 150, 55, 1.0, 0.25, 0.05)), 0.4 * nrm(G.rattle(0.18, r, 70, None, True)))), 0.055)
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.05)
def brass_stab(r, ms, d=0.18, scoop=-12, kind="horn"):
    y = np.zeros(ns(d + 0.3))
    for m in ms: G._place_mono(y, brass(m2f(m), d, 0.85, r, kind, scoop=scoop), 0.0)
    return fades(nrm(y), 0.001, 0.05)
def mute(f, d, vel=0.7, r=None, fall=0.0, wah=0.0):
    """a muted-trumpet-ish synth (horn through a cup-mute formant); wah = 'wah' filter sweep depth"""
    y = G.mute_tpt(f, d, vel, r, fall)
    if wah:
        n = len(y); t = np.arange(n) / SR
        cur = 600 + 1700 * wah * np.clip(t / 0.12, 0, 1) * np.exp(-np.maximum(t - 0.12, 0) / (d * 0.6))
        y = shape(y, lambda T, Fq: 0.2 + np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, cur)[None, :]) / 0.5) ** 2), 1024, 256)[:n]
    return y
def zing_up(r, d=0.22, f0=1800, f1=7200, zig=0.0, g=1.0, trem=0.0):
    """SHIVER ZING: a fast RISING glassy chirp (sine + inharmonic glass partials) + an optional tremolo shimmer tail"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** (u ** 0.8)
    if zig: f = f * (1 + zig * np.sign(np.sin(TAU * 38 * t)) * (1 - u))
    f = ndimage.uniform_filter1d(f, ns(0.002))
    ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2.76 * ph + 0.4) + 0.18 * np.sin(5.4 * ph + 1.0)
    y += 0.25 * hp(r.standard_normal(n), 6000) * u
    env = np.clip(t / 0.006, 0, 1) * np.interp(u, [0, 0.7, 1], [0.6, 1.0, 0.0]) ** 1.2
    tl = 0.35 + 0.5 * (trem > 0)
    tail = modal(tl, [(min(f1, 9000), 0.3, 0.08 + 0.15 * (trem > 0)), (min(f1 * 1.5, 14000), 0.15, 0.05 + 0.1 * (trem > 0))], r)
    if trem: tail = tail * (0.45 + 0.55 * np.abs(np.sin(TAU * trem * tt(tl))))[:len(tail)]
    y = add(y * env, at(tail, d * 0.9))
    return fades(y * g, 0.001, 0.04)
def chord_stab(r, ms, d=0.35):
    t = tt(d + 0.2); y = np.zeros(len(t))
    for m in ms:
        for dt in (-8, 8):
            ph = phase(np.full(len(t), m2f(m) * 2 ** (dt / 1200)))
            y += sum(np.sin(k * ph) / k for k in range(1, 16)) * np.exp(-t / (d * 0.5)) * np.clip(t / 0.01, 0, 1)
    return fades(lp(y, 3500), 0.002, 0.08)
def hmm_synth(r, d=0.3, f0=210):
    """a tiny 'hm' SYNTH blip (filtered triangle glide; NOT a voice)"""
    t = tt(d); f = f0 * np.interp(t, [0, 0.1, d], [1.0, 1.06, 0.97]); ph = phase(f)
    y = sum(((-1) ** k) * np.sin((2 * k + 1) * ph) / (2 * k + 1) ** 2 for k in range(6))
    y = peq(lp(y, 1200), 350, 6, 1.5) * np.sin(np.pi * t / d) ** 0.6
    return fades(y, 0.01, 0.05)
def motor(fq, r, buzz=0.3):
    ph = phase(fq); y = sum(np.sin(k * ph + 0.5 * k) / k ** 0.9 for k in range(1, 16))
    return bp(y, 200, 6000, 1) * (1 - buzz + buzz * np.abs(np.sin(ph / 6)))
def scribble(r, d=1.4, strokes=9):
    n = ns(d); t = np.arange(n) / SR
    env = np.abs(np.sin(np.pi * strokes * t / d)) ** 1.5 * (smooth_noise(n, r, 3) * 0.3 + 0.7)
    z = band(n, r, lambda T: 2600 + 900 * np.sin(TAU * strokes / d * T), 0.5, 0.1)
    return fades(nrm(z) * env, 0.01, 0.05)
def boop(f, d=0.14):
    """a soft round arcade-button 'boop' (sine with a tiny upward bend + a 2nd harmonic)"""
    t = tt(d); fq = f * (1 + 0.12 * np.exp(-t / 0.02)); ph = phase(fq)
    y = (np.sin(ph) + 0.25 * np.sin(2 * ph)) * np.exp(-t / 0.05) * np.clip(t / 0.003, 0, 1)
    return fades(y, 0.001, 0.03)
def coin_cascade(r, d=1.5, grains=70, f_lo=2400, f_hi=6200):
    """a shower of synthesized metallic coin clinks, thinning out"""
    y = np.zeros((2, ns(d + 0.3)))
    u = np.sort(1 - (1 - r.uniform(0, 1, grains)) ** (1 / 2.6))
    for uu in u:
        c = G.clink(r, float(r.uniform(f_lo, f_hi)), 0.12, 1.0)
        if r.uniform() < 0.3: c = add(c, 0.5 * at(G.clink(r, float(r.uniform(f_lo, f_hi)), 0.1, 0.8), r.uniform(0.01, 0.03)))
        place(y, pan(nrm(c), float(r.uniform(-0.7, 0.7))), uu * d, float(r.uniform(0.35, 1.0)) * (1 - 0.6 * uu))
    return fades(y / np.abs(y).max(), 0.001, 0.08)
def reel_spin(r, d, rate0=32, rate1=7):
    """reels spinning: a fast ratcheting synth tick that slows"""
    y = np.zeros(ns(d + 0.1)); tm = 0.0; j = 0
    while tm < d:
        u = tm / d; G._place_mono(y, tik(r, 2200 + 400 * (j % 3), 1.0) * (0.6 + 0.4 * (j % 2)) + 0.4 * fit(G.woodblock(r, 900, 1.0, 0.03), ns(0.05)), tm)
        tm += 1.0 / (rate0 + (rate1 - rate0) * u ** 1.4); j += 1
    return fades(y, 0.002, 0.03)
def reel_stops(r, base=84):
    y = np.zeros(ns(F(6) + 1.0))
    for j in range(3):
        G._place_mono(y, nrm(kachunk(r, 1.3)) * 0.55, F(1.5 * j))
        G._place_mono(y, nrm(G.ding(r, m2f(base + 4 * j), 1.0, 0.6)) * 0.45, F(1.5 * j) + 0.03)
    return fades(y, 0.0005, 0.05)
def jackpot_ding(r):
    """a bright arcade 'DING-DING-DING' + a quick rising chip fanfare (original)"""
    dd = np.zeros(ns(1.6))
    for k_ in range(3): G._place_mono(dd, nrm(G.ding(r, m2f(86 + 5 * (k_ == 2)), 1.0, 0.9)) * (0.8 + 0.1 * k_), 0.1 * k_)
    for k_, m in enumerate((74, 78, 81, 86, 90)): G._place_mono(dd, chip(m2f(m), 0.06 if k_ < 4 else 0.3, 0.5, 0.25, 0.002, 0.04) * 0.45, 0.34 + 0.055 * k_)
    return fades(dd, 0.0005, 0.1)
def sparkle_gliss(r, d=0.6, m0=86, steps=8, step=(0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24)):
    y = np.zeros(ns(d + 0.8))
    for j in range(steps): G._place_mono(y, celesta(m2f(m0 + step[j]), 0.4 + 0.05 * j, r, 0.6), d * j / steps)
    L = ns(d + 0.4); y[:L] += 0.3 * nrm(fit(G.sparkler(d + 0.4, r), L)) * np.sin(np.pi * np.arange(L) / L)
    return fades(nrm(y), 0.002, 0.1)
def scratch_wob(r, d=0.42):
    """a cringe 'record-scratch-ish' SYNTH wobble (a saw + noise band scrubbed back and forth; no samples)"""
    n = ns(d); t = np.arange(n) / SR
    c = np.interp(t, [0, 0.05, 0.1, 0.17, 0.24, 0.31, d], [1.0, -1.8, -2.3, 2.4, 1.3, -0.7, 0.0])
    c = ndimage.uniform_filter1d(c, ns(0.006)); a = np.abs(c)
    ph = phase(160 * a + 30); y = sum(np.sin(k * ph) / k for k in range(1, 14))
    nz = band(n, r, lambda T: 500 + 1400 * np.interp(T, t, a), 0.6, 0.2)
    y = lp(y, 2500) * 0.6 + nrm(nz) * 0.6
    return fades(y * (a / a.max()) ** 0.7, 0.002, 0.03)
def popper(r):
    """a party popper: a sharp 'POP!' crack + a low body + a paper-confetti flutter swish"""
    d = 1.0; n = ns(d); t = np.arange(n) / SR
    crack = hp(r.standard_normal(n), 1500, 2) * np.exp(-t / 0.0015) * 1.2 + bp(r.standard_normal(n), 600, 3500, 2) * np.exp(-t / 0.01) * 0.6
    body = np.sin(phase(np.geomspace(900, 180, n))) * np.exp(-t / 0.03) * 0.5
    fl = fit(G.crackle(r, 0.8, 140, (2500, 9000), [(0, 1), (0.3, 0.6), (1, 0)], 1.0), n)
    for j in range(7): G._place_mono(fl, nrm(G.flap(r, 0.08, 1.0, 900, 6000)) * 0.4 * (1 - j / 8), 0.05 + 0.07 * j)
    y = crack + body + 0.5 * np.roll(nrm(fl), ns(0.02))
    return fades(y, 0.0003, 0.08)

# ============================ THE SONG (ORIGINAL) ============================
@lru_cache(maxsize=None)
def piano(m, vel=0.7, hold=1.5, rel=0.25):
    """warm felt piano: inharmonic partials with a two-stage decay, 2-string beating, felt hammer thump, damper release"""
    r = rng(int(m * 1000 + vel * 100 + hold * 10))
    f = m2f(m); dur = hold + rel; t = tt(dur); n = len(t)
    Kp = int(max(1, min(16, 7000 / f))); Bi = 2.2e-4
    tau0 = float(np.clip(2.6 * (220 / f) ** 0.6, 0.35, 5.0))
    br = 0.45 + 0.5 * vel; y = np.zeros(n)
    for k in range(1, Kp + 1):
        fk = k * f * np.sqrt(1 + Bi * k * k)
        ak = abs(np.sin(np.pi * k / 7.3)) / k ** (1.9 - 0.9 * br)
        tk = tau0 / (1 + 0.55 * (k - 1))
        env = 0.65 * np.exp(-t / (tk * 0.25)) + 0.35 * np.exp(-t / tk)
        y += ak * env * np.sin(TAU * fk * t + r.uniform(0, TAU)) * (1 + 0.25 * np.cos(TAU * (0.4 + 0.15 * k) * t))
    y += lp(r.standard_normal(n), 1200) * np.exp(-t / 0.004) * 0.08 * vel
    y = lp(y, 1500 + 4000 * vel)
    dm = np.ones(n); h = ns(hold); dm[h:] = np.linspace(1, 0, n - h) ** 2
    return fades(y * dm * vel * (1 - np.exp(-t / 0.0012)), 0.0005, 0.02)
def ens(ms, dur, vel=0.5, r=None, att=0.4, rel=0.7, bright=2600, vib=7.0, swell=None):
    """a lush synth STRING SECTION: four detuned bowed-saw voices per note, slow attack, blooming vibrato, stereo spread"""
    n = ns(dur + rel); t = np.arange(n) / SR; out = np.zeros((2, n))
    env = np.clip(t / att, 0, 1) ** 1.6 * np.clip((dur + rel - t) / rel, 0, 1) ** 1.2
    if swell is not None: env = env * np.interp(t, swell[0], swell[1])
    for m in ms:
        f = m2f(m); Kq = int(max(1, min(18, 7000 / f)))
        for v, (dc, pn) in enumerate(((-11, -0.75), (-4, -0.25), (4, 0.25), (11, 0.75))):
            cents = dc + vib * np.clip((t - 0.2) / 0.5, 0, 1) * np.sin(TAU * (4.8 + 0.35 * v) * t + r.uniform(0, TAU))
            ph = phase(f * 2 ** (cents / 1200)); y = np.zeros(n)
            for k in range(1, Kq + 1):
                y += (1 / k) / (1 + (k * f / bright) ** 2) * np.sin(k * ph + r.uniform(0, TAU))
            th = (pn + 1) * np.pi / 4; out[0] += y * np.cos(th); out[1] += y * np.sin(th)
    return fades(out * env[None, :] * vel / np.sqrt(len(ms) * 4), 0.002, 0.01)
def kick(r, g=1.0): return thump(r, 125, 44, g, 0.4, 0.09)
def shaker(r, g=1.0):
    t = tt(0.07); return fades(bp(r.standard_normal(len(t)), 5000, 12000, 2) * np.sin(np.pi * t / 0.07) ** 2 * g, 0.001, 0.01)
def clap(r, g=1.0):
    y = np.zeros(ns(0.25))
    for j, dt in enumerate((0, 0.009, 0.019, 0.03)):
        t = tt(0.2 if j == 3 else 0.012); G._place_mono(y, bp(r.standard_normal(len(t)), 900, 3800, 2) * np.exp(-t / (0.06 if j == 3 else 0.004)), dt)
    return fades(y * g, 0.0005, 0.03)
def mguitar(m, r, vel=0.6):
    """a funky muted-guitar synth chop"""
    return fades(bp(pluck(m2f(m), vel, r, 0.13, 0.8, 0.12), 400, 3200, 1), 0.0005, 0.02)
def sbass(m, d, r, vel=0.7):
    """a funky synth bass (saw through an envelope low-pass)"""
    t = tt(d + 0.05); f = m2f(m); ph = phase(np.full(len(t), f))
    y = sum(np.sin(k * ph) / k / (1 + (k * f / (300 + 1500 * np.exp(-t / 0.05))) ** 2) for k in range(1, 20))
    return fades(y * np.clip((d - t) / 0.02 + 1, 0, 1) * vel, 0.001, 0.02)

CHD = {"Bm": (35, (66, 71, 74)), "G": (31, (67, 71, 74)), "D": (38, (66, 69, 74)), "A": (33, (64, 69, 73)),
       "F#m": (30, (66, 69, 73)), "Em": (40, (64, 67, 71))}
CHORUS = [(0, 1, 78), (1, 0.5, 76), (1.5, 0.5, 74), (2, 0.5, 74), (2.5, 0.5, 71), (3, 1, 79), (4, 1, 78), (5, 0.5, 81), (5.5, 0.5, 78),
          (6, 1.5, 76), (7.5, 0.5, 73)]   # ORIGINAL chorus hook over Bm G D A

def render_color(plan, mel, origin, mel_inst="piano", drum_lvl=1.0):
    """plan: [(b0, b1, chord, mode, gain)] on a grid whose beat 0 is frame `origin`; mel: [(beat, dur_beats, midi, vel)]. Circular."""
    o0 = origin * N / TOTAL
    smp = lambda b: int(round(o0 + b * N / NB))
    mus = np.zeros((2, N)); drm = np.zeros((2, N))
    def C(buf, x, b, g=1.0, p=0.0):
        x = pan(x, p) if np.ndim(x) == 1 else x
        i0 = smp(b) % N; n = x.shape[1]; e = min(N, i0 + n)
        buf[:, i0:e] += g * x[:, :e - i0]
        if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
    for b0, b1, ch, mode, gain in plan:
        root, tri = CHD[ch]; d = (b1 - b0) * BEAT_SEC; r = r_()
        pv = {"drop": 0.5, "groove": 0.42, "build": 0.4, "verse": 0.38, "lofi": 0.42, "party": 0.3, "outro": 0.42}[mode]
        C(mus, pad([m2f(x - 12) for x in tri], d, pv, r, att=0.05 if mode == "drop" else 0.4, rel=0.9, warm=1100 if mode == "drop" else 800), b0, gain)
        if mode == "drop":
            C(mus, ens(list(tri) + [tri[-1] + 12, root + 24], d, 0.55, r, att=0.08, rel=0.8, bright=3200), b0, gain)
        elif mode == "build":
            C(mus, ens(list(tri) + [tri[0] + 12], d, 0.5, r, att=0.3, rel=0.5, bright=2600, swell=([0, d], [0.45, 1.0])), b0, gain)
        elif mode in ("groove", "outro", "lofi"):
            C(mus, ens(list(tri), d, 0.36, r, att=0.5, rel=0.8, bright=2200), b0, gain)
        if mode in ("drop", "groove", "build", "outro"):
            C(mus, sub_bass(m2f(root), d * 0.97, 0.55 if mode != "outro" else 0.4, 0.1), b0, gain)
        for o in np.arange(0, b1 - b0, 0.5):   # piano accompaniment
            b = b0 + o; on_beat = o % 1 == 0
            if mode == "drop" and on_beat:
                for x in (root + 24, root + 36) + tuple(tri): C(mus, piano(x, 0.78 if o % 2 == 0 else 0.66, 0.75), b, gain * 0.32, 0.1)
            elif mode in ("groove", "outro"):
                seq = (root + 24, tri[0], tri[1], tri[2]); x = seq[int(o * 2) % 4]
                C(mus, piano(x, 0.55, 0.9), b, gain * 0.36, -0.15)
            elif mode in ("verse", "lofi") and on_beat:
                x = (root + 24, tri[1], tri[2], tri[1])[int(o) % 4]; C(mus, piano(x, 0.5, 1.0), b, gain * 0.36, -0.15)
            elif mode == "build":
                seq = (root + 24, tri[0], tri[1], tri[2], tri[0] + 12, tri[1] + 12); x = seq[int(o * 2) % 6]
                C(mus, piano(x, round(min(0.9, 0.5 + 0.1 * o), 2), 0.5), b, gain * 0.34, -0.15)
        for o in np.arange(0, b1 - b0, 0.25):   # drums
            b = b0 + o; ab = b % 2; rr = r_()
            if mode == "drop":
                if abs(ab) < 1e-6 or abs(ab - 1.5) < 1e-6: C(drm, kick(rr), b, gain * drum_lvl * 0.5)
                if abs(ab - 1) < 1e-6: C(drm, snare(0.7, rr, 0.3, 1.0, 0.8), b, gain * drum_lvl * 0.2, 0.1)
                if o % 0.5 == 0: C(drm, G.hat(rr, 1.0, 0.06, 0.012 if o % 1 else 0.02), b, gain * drum_lvl * 0.06, 0.35)
            elif mode == "groove":
                if abs(ab) < 1e-6: C(drm, kick(rr), b, gain * drum_lvl * 0.3)
                if abs(ab - 1) < 1e-6: C(drm, brush(0.8, rr, 0.3, True), b, gain * drum_lvl * 0.12, 0.15)
                if o % 0.5 == 0: C(drm, shaker(rr), b, gain * drum_lvl * (0.06 if o % 1 else 0.04), 0.4)
            elif mode == "party":   # double-time disco (141.5 BPM feel): four-on-the-floor on the half beats
                if o % 0.5 == 0: C(drm, kick(rr), b, gain * drum_lvl * 0.42)
                if o % 0.5 == 0.25: C(drm, G.hat(rr, 1.0, 0.09, 0.03), b, gain * drum_lvl * 0.09, 0.3)
                if o % 1 == 0.5: C(drm, clap(rr), b, gain * drum_lvl * 0.16, -0.1)
                bm = root + 12 + (12 if int(o * 4) % 2 else 0); C(drm, lp(sbass(bm, 0.11, rr, 0.8), 1400), b, gain * drum_lvl * 0.2)
                if o % 0.5 == 0.25: C(mus, mguitar(tri[int(o * 4) % 3] - 12 + 12 * (int(o * 2) % 2), rr), b, gain * 0.2, 0.4)
    for b, db, m, v in mel:
        r = r_(); hold = round(max(0.3, db * BEAT_SEC * 0.95), 3)
        if mel_inst == "piano":
            C(mus, piano(m, v, hold), b, 0.5, -0.05)
        elif mel_inst == "piano8":   # drop: melody in octaves + a string doubling
            C(mus, piano(m, v, hold), b, 0.55, -0.05); C(mus, piano(m - 12, round(v * 0.8, 2), hold), b, 0.35, 0.05)
            C(mus, ens([m], db * BEAT_SEC, 0.6, r, att=0.06, rel=0.35, bright=3500, vib=9), b, 0.5)
        elif mel_inst == "lead":
            C(mus, lp(synth_lead(m2f(m), db * BEAT_SEC * 0.9, v, r, 1800, 0.01, 0.15), 2400), b, 0.35, -0.1)
    return mus, drm

# ROOF (shots 1 + 5, ONE circular buffer on the global grid; frame 0 = beat 0 = THE DROP)
roof_plan = [(24, 26, "G", "build", 0.9), (26, 28, "A", "build", 1.0),                       # 610-712: the build (no drums)
             (28, 30, "Bm", "drop", 1.0),                                                    # 712.25 THE REAL DROP (late)
             (30, 31, "G", "outro", 0.85), (31, 32, "A", "outro", 0.9),                     # 763-814 the clean outro -> frame 0
             (0, 2, "Bm", "drop", 1.0), (2, 4, "G", "drop", 0.9), (4, 6, "D", "groove", 0.85), (6, 8, "A", "groove", 0.85)]
roof_mel = [(24, 1, 74, 0.5), (25, 1, 79, 0.55), (26, 1, 76, 0.6), (27, 0.5, 81, 0.65), (27.5, 0.5, 85, 0.7),
            (30, 1, 74, 0.6), (31, 0.5, 73, 0.6), (31.5, 0.5, 76, 0.65)]
roof_drop = [(28 + b, d, m, 0.8) for b, d, m in CHORUS[:3]] + [(b, d, m, 0.85) for b, d, m in CHORUS]
mA, dA = render_color(roof_plan, roof_mel, 0, "piano")
mA2, _ = render_color([], roof_drop, 0, "piano8")
ROOF = mA + mA2 + dA
# HEAD (shot 2: its own grid, beat 0 = "part" 242 = THE DROP)
head_plan = [(-5, -4, "Em", "verse", 0.8), (-4, -2, "G", "build", 0.85), (-2, 0, "A", "build", 1.0),
             (0, 2, "Bm", "drop", 1.0), (2, 3, "G", "drop", 0.95), (3, 4, "G", "groove", 0.85), (4, 6, "D", "groove", 0.85), (6, 8, "A", "groove", 0.85)]
head_mel = [(-4, 1, 74, 0.5), (-3, 1, 79, 0.55), (-2, 1, 76, 0.6), (-1, 0.5, 81, 0.65), (-0.5, 0.5, 85, 0.7)]
mB, dB = render_color(head_plan, head_mel, 242, "piano")
mB2, _ = render_color([], [(b, d, m, 0.85) for b, d, m in CHORUS[:6]], 242, "piano8")
mB3, _ = render_color([], [(b, d, m, 0.7) for b, d, m in CHORUS[6:]], 242, "piano")
HEADB = mB + mB2 + mB3 + dB
# LAB (shot 3: the song through the scanner's headphones, global grid; keeps building through THE PAUSE, no drop)
lab_plan = [(14, 16, "Bm", "lofi", 0.9), (16, 18, "G", "lofi", 0.95), (18, 20, "A", "build", 0.9)]
lab_mel = [(14, 1, 71, 0.5), (15, 0.5, 74, 0.5), (15.5, 0.5, 78, 0.5), (16, 1, 79, 0.55), (17, 0.5, 78, 0.5), (17.5, 0.5, 74, 0.5),
           (18, 1, 76, 0.55), (19, 0.5, 73, 0.6), (19.5, 0.5, 76, 0.65)]
mC, dC = render_color(lab_plan, lab_mel, 0, "piano")
# PARTY (shot 4: the REPLAY from earlier in the song, party-disco colour, filtered; NO drop)
party_plan = [(19, 20, "A", "party", 0.6), (20, 22, "D", "party", 1.0), (22, 24, "A", "party", 1.0), (24, 26, "Bm", "party", 1.0)]
party_mel = [(20, 0.5, 69, 0.5), (20.5, 0.5, 74, 0.5), (21, 1, 78, 0.55), (22, 0.5, 76, 0.5), (22.5, 0.5, 73, 0.5), (23, 1, 69, 0.5),
             (24, 0.5, 71, 0.5), (24.5, 0.5, 74, 0.5), (25, 1, 78, 0.55)]
mD, dD = render_color(party_plan, party_mel, 0, "lead", drum_lvl=1.0)

# THE DANCE GROOVE (shot 5, 692-711): Brainy's goofy EARLY party riff (funky synth bass + clap stabs) over the build that has NOT dropped
DANCE = np.zeros((2, N)); g0 = ns(F(692)); HB = BEAT_SEC / 2
def dput(x, t):
    i0 = g0 + ns(t); DANCE[:, i0:i0 + x.shape[1]] += x
for j in range(3):   # three half-beat-pair bars of an ORIGINAL comic 2-step riff on A
    for o, m, d in ((0.0, 45, 0.36), (0.5, 45, 0.18), (0.75, 57, 0.18), (1.0, 55, 0.28), (1.5, 52, 0.24)):
        dput(pan(lp(sbass(m, d * HB, r_(), 0.9), 1800), -0.1) * 0.3, (2 * j + o) * HB)
    for o in (0.5, 1.5): dput(pan(clap(r_()), 0.2) * 0.2, (2 * j + o) * HB)
    for o in (0.0, 1.0): dput(pan(kick(r_()), 0) * 0.3, (2 * j + o) * HB)
c_ = ns(F(711.4)); DANCE[:, c_:c_ + ns(0.008)] *= np.linspace(1, 0, ns(0.008))[None, :]; DANCE[:, c_ + ns(0.008):] = 0
ROOF = ROOF + DANCE

# rolls, risers, swells (music bus)
def roll_into(f_end, d, v0=0.2, v1=0.95, rate=24.0):
    n = ns(d + 0.3); y = np.zeros(n)
    for tr_, v_ in snare_roll(0.0, d - 0.02, v0, v1, r_(), rate): G._place_mono(y, snare(v_, r_(), 0.12, 1.05, 0.9, buzz=True), max(0.0, tr_))
    y = fades(y * np.interp(tt(d + 0.3), [0, d, d + 0.3], [0.4, 1, 1])[:n], 0.01, 0.02)
    return pan(y, 0.1), F(f_end) - d
def cadd(buf, x, t):
    i0 = ns(t) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += x[:, e - i0:]
for buf, f_end, d, g in ((HEADB, 242, F(22), 0.22), (ROOF, bf(28), F(14), 0.16), (ROOF, 814, F(20), 0.2)):
    x, t0 = roll_into(f_end, d); cadd(buf, x * g, t0)
    cadd(buf, pan(G.rev_cymbal(r_(), d + 0.35), 0.0) * 0.12, F(f_end) - d - 0.35)
for buf, f0, g in ((HEADB, 242, 0.2), (ROOF, bf(28), 0.2), (ROOF, 0, 0.16)):
    cadd(buf, pan(cymbal(0.8, r_(), 2.6, 1.0), 0.25) * g, F(f0))
    cadd(buf, pan(nrm(G.whoosh(1.4, r_(), 0.05, 2500, 9000, 0.7, 0.9, 0.5)), -0.2) * 0.05
         + pan(nrm(fit(G.sparkler(1.4, r_()), ns(1.4))) * np.exp(-tt(1.4) / 0.5), 0.3) * 0.05, F(f0))
cadd(HEADB, pan(riser(r_(), F(30), 300, 5000), 0) * 0.07, F(212))
cadd(ROOF, pan(riser(r_(), F(34), 300, 4500), 0) * 0.05, F(678))
cadd(ROOF, pan(riser(r_(), F(26), 300, 5500), 0) * 0.07, F(788))
cadd(ROOF, ens([66, 71, 74, 78], F(30), 0.5, r_(), att=0.8, rel=0.05, bright=3000, swell=([0, F(30)], [0.2, 1.0])) * 0.35, F(784))
cadd(mC, pan(riser(r_(), F(30), 300, 3500), 0) * 0.05, F(478))

# colour processing per place
def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
HEADP = room(np.stack([lp(HEADB[c], 5200) for c in range(2)]), 1.3, 0.28, 11)
lab_pk = np.abs(mC + dC).max() + 1e-9
LABP = np.stack([np.tanh(1.8 * lp(hp(mC[c] + dC[c], 380, 2), 3200, 2) / lab_pk) for c in range(2)]) * lab_pk * 0.55
PARTYP = np.stack([lp(mD[c], 2600) for c in range(2)]) + np.stack([lp(dD[c], 6000) for c in range(2)])
del mA, mA2, dA, mB, mB2, mB3, dB, mC, dC, mD, dD, DANCE, HEADB
tN = np.arange(N) / SR; FR = tN * FPS
gM = np.interp(FR, [0, 40, 56, 154, 200, 238, 242, 300, 318, 392, 466, 508, 509, 560, 627, 680, 711, 712.25, 728, 762, 790, 814],
               [1.0, 1.0, 0.8, 0.75, 0.7, 0.85, 1.05, 1.0, 0.8, 0.85, 0.9, 1.0, 0.8, 0.85, 0.7, 0.8, 0.95, 1.05, 0.95, 0.8, 0.85, 1.0])
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    src, cg = {0: (ROOF, 1.1), 1: (HEADP, 1.0), 2: (LABP, 2.1), 3: (PARTYP, 2.6), 4: (ROOF, 1.3)}[i]
    place(B[(i, "m")], src[:, a_:b_] * gM[None, a_:b_], 0.0, cg)
del ROOF, HEADP, LABP, PARTYP
ev(0, f"MUSIC: THE SONG (original emotional anthem, D major, {BPM:.2f} BPM, 32 beats / loop; felt piano + synth strings + warm pad + sub; kit only at drops): frame 0 = THE DROP (Bm, chorus hook in piano octaves + strings + cymbal + shimmer), settling to the post-drop groove under the voice by ~56")
ev(F(154), "MUSIC: HARD CUT 154: the song 'from inside his head' (low-passed + roomier), its own grid: Em -> G A BUILD (piano arps, strings swelling) + riser 212-242 + snare roll + reverse cymbal 220-242")
ev(F(242), "MUSIC: 'part' 242: THE DROP (Bm G: strings + piano octaves + pad bloom + sub + kit + cymbal + whoosh-shimmer), big but ducked under 'of a song'; 318-392 warm post-drop groove (D A)")
ev(F(392), "MUSIC: HARD CUT 392: the song through the scanner headphones (hi-passed, lo-fi saturated, soft): Bm G verse -> A build through THE PAUSE (riser 478-509), no drop")
ev(F(509), "MUSIC: HARD CUT 509 THE TURN: a groove kicks in: the song REPLAYS its verse (D A Bm) as a filtered party-disco: double-time four-on-the-floor, offbeat hats, claps, octave synth bass, muted-guitar chops, synth-lead melody; NO drop")
ev(F(627), "MUSIC: HARD CUT 627: the rooftop song mid-build (G -> A, piano arps + swelling strings, no drums) under the voice; riser 678-712")
ev(F(692), "MUSIC: 'early' 692-711: Brainy's goofy EARLY party groove (funky synth bass riff + clap stabs + kick) over the build that has NOT dropped")
ev(F(bf(28)), "MUSIC: 712.25 (beat 28) THE REAL DROP, LATE: Bm chorus (piano octaves + strings + kit + cymbal + shimmer) after the early party; snare roll 698-712")
ev(F(763), "MUSIC: 763-814 the clean outro (G -> A, piano + pad + strings) + rising string swell 784-814 + riser + snare roll 794-814 + reverse cymbal INTO frame 0's Bm DROP (THE LOOP)")

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(814)
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 850))
city = np.stack([lp(colored(nB, ra, 1.6), 260) * (0.8 + 0.2 * smooth_noise(nB, ra, 0.3)) for _ in range(2)])
def swift(r):
    d = r.uniform(0.18, 0.32); t = tt(d); f = np.interp(t, [0, d * 0.3, d], [r.uniform(5200, 6400), r.uniform(6400, 7600), r.uniform(4200, 5200)])
    y = np.sin(phase(f * (1 + 0.04 * np.sin(TAU * 70 * t)))) * np.sin(np.pi * t / d) ** 1.5
    return fades(y, 0.003, 0.02)
swifts = np.zeros((2, nB)); tm = 0.9
while tm < nB / SR - 1.0:
    k_ = int(ra.integers(2, 5)); pn = float(ra.uniform(-0.9, 0.9))
    for j in range(k_): place(swifts, pan(swift(ra), pn), tm + 0.12 * j + ra.uniform(0, 0.04), float(ra.uniform(0.3, 0.8)))
    tm += float(ra.uniform(1.6, 3.6))
tinks = np.zeros((2, nB)); tm = 0.6
while tm < nB / SR - 0.8:
    place(tinks, pan(nrm(G.clink(ra, float(ra.uniform(3800, 6400)), 0.2, 0.6)), float(ra.uniform(-0.8, 0.8))), tm, float(ra.uniform(0.2, 0.5)))
    tm += float(ra.uniform(0.9, 2.4))
roof = circ(0.55 * brz + 0.35 * norm2(city) + 0.07 * norm2(swifts) + 0.06 * tinks, XL)
# the SHIVER shimmer: a high icy glassy fizz, level = chillAt.level (shots 1 / 5)
lv = np.interp(FR, [0, 10, 14, 40, 60, 63, 110, 134, 627, 629, 720, 726, 790, 812, 814],
               [0.9, 0.9, 1, 0.85, 0.85, 1, 1, 0.9, 0.9, 0.15, 0.15, 0.1, 0.1, 0.9, 0.9])
shim = np.clip(lv * 1.1, 0, 1) * (0.85 + 0.15 * np.sin(TAU * (FR * 8 / TOTAL)))
tn = np.arange(nB) / SR
gl = sum(np.sin(TAU * f * tn + k) * (0.5 + 0.5 * np.sin(TAU * (6 + 2.5 * k) * tn + k)) for k, f in enumerate((4980, 6720, 8410, 10050)))
fizz = norm2(gl) * 0.5 + 0.6 * norm2(fit(G.crackle(ra, nB / SR, 90, (4500, 11000), None, 1.0), nB))
fizz = circ(np.stack([fizz, np.roll(fizz, ns(0.011))]), XL)
# THE REWARD ROOM: warm small-room hum + the machine's electric idle hum + a faint marquee bulb-chase tick (on the 1/4-beat grid)
ph60 = phase(np.full(N, 100.0))
idle = (np.sin(ph60) + 0.5 * np.sin(2 * ph60 + 0.4) + 0.2 * np.sin(3 * ph60 + 1)) * (0.85 + 0.15 * np.sin(TAU * 0.7 * tN))
rr_room = norm2(circ(G.room_tone(nB / SR, ra, 1.2), XL)) * 0.6 + 0.25 * st(norm2(lp(idle, 600)))
chase = np.zeros((2, N))
for j in range(128): place(chase, pan(tik(ra, 3400 + 300 * (j % 4), 1.0), -0.4 + 0.27 * (j % 4)), j * BEAT_SEC / 4, 1.0)
party_rt = norm2(circ(G.room_tone(nB / SR, ra, 0.8), XL)) * 0.6 + 0.2 * st(norm2(lp(colored(N, ra, 1.8), 120)))
# THE LAB: a clean airy room tone + the scanner's soft HUM (a low smooth sine chord with a slow wobble; louder from 408)
lab = circ(norm2(G.room_tone(nB / SR, ra, 1.5)) * 0.55 + 0.06 * np.stack([norm2(hp(colored(nB, ra, 0.2), 3000)) for _ in range(2)]), XL)
wobl = 1 + 0.004 * np.sin(TAU * 0.6 * tN)
hum = sum(a * np.sin(phase(f * wobl)) for f, a in ((110, 1.0), (165, 0.55), (220, 0.4), (277.2, 0.18))) * (0.8 + 0.2 * np.sin(TAU * 0.45 * tN))
hum_lv = np.interp(FR, [392, 402, 404, 414, 509], [0.3, 0.3, 0.35, 1.0, 1.0])
g1 = ((FR < 154) | (FR >= 627)).astype(float); g2 = ((FR >= 154) & (FR < 392)).astype(float)
g3 = ((FR >= 392) & (FR < 509)).astype(float); g4 = ((FR >= 509) & (FR < 627)).astype(float)
amb = (roof * g1 + (rr_room + 0.08 * chase) * g2 + (lab + 0.35 * st(norm2(hum)) * hum_lv[None, :]) * g3
       + (party_rt * 0.8 + 0.04 * chase) * g4 + 0.12 * fizz * (shim * g1)[None, :])
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
del amb, roof, fizz, lab, rr_room, party_rt, city, brz
ev(0, "AMB: the rooftop at golden hour (shots 1/5, CIRCULAR 813 -> 0): soft breeze, faint city traffic wash (filtered noise), distant swifts (synth chirps), tiny glassy string-light tinks")
ev(0, "AMB: + the icy SHIVER shimmer (glassy fizz), level = chillAt.level (0.9 -> 1 on 14 / 63-110; calm 0.15 from 629; creeps back 790-814)")
ev(F(154), "AMB: THE REWARD ROOM 154-392: warm small-room hum + the machine's electric idle hum + a faint marquee bulb-chase tick (1/4-beat grid)")
ev(F(392), "AMB: THE LAB 392-509: clean airy room tone + the scanner HUM (low sine chord, slow wobble; fades up 404-414 on scanAt.on)")
ev(F(509), "AMB: THE TURN 509-627: a soft party room tone + a faint bulb chase")

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight low kick + a big string + piano octave stab (Bm, THE DROP's downbeat) + a glassy SHIVER ZING; peak < 40 ms"""
    y = np.zeros((2, ns(1.4)))
    place(y, pan(nrm(thump(r, 150, 42, 1.0, 0.4, 0.09)), 0), 0.0, 1.0)
    pn = np.zeros(ns(1.4))
    for m in (35, 47, 59, 66, 71, 74, 83):
        G._place_mono(pn, fit(piano(m, 0.95, 1.0), ns(1.4)), 0.0)
    place(y, pan(nrm(pn), -0.05), 0.0, 0.55)
    stb = ens([47, 59, 66, 71, 74, 78], 0.35, 0.8, r, att=0.004, rel=0.5, bright=4000)
    place(y, stb / np.abs(stb).max(), 0.0, 0.45)
    place(y, pan(nrm(zing_up(r, 0.2, 2000, 8400, trem=14)), -0.3), 0.0, 0.3)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
# 1 THE ROOFTOP (0-153)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: tight kick + a Bm string + piano octave stab (THE DROP's downbeat) + a glassy SHIVER ZING with tremolo shimmer (peak < 40 ms)")
S(zing_up(r_(), 0.22, 1900, 8000, trem=13), F(14), 0.2, -0.35, "'chills' 14: a SHIVER ZING (fast rising glassy chirp + tremolo shimmer burst) ...")
S(G.rattle(0.18, r_(), 60, None, False), F(14) + 0.03, 0.05, 0.2, "... + a tiny judder rattle")
S(G.whoosh(F(18), r_(), F(12), 250, 1400, 0.9, 0.1, 0.15), F(44), 0.035, 0, "the push-in 44-62: a soft rising whoosh")
gp = np.zeros(ns(0.9))
for j in range(10):
    G._place_mono(gp, nrm(G.bloop(500 + 120 * j, 900 + 200 * j, 0.06, 1.0, 0.015, 0.05)) * (0.6 + 0.04 * j), 0.045 * j + R.uniform(0, 0.01))
H(fades(gp, 0.0005, 0.03), F(63), 0.4, 0.3, "'Goosebumps' 63: GOOSEBUMP POPS (a cascade of 10 tiny bubbly 'plip' pops rising in pitch)")
br = np.zeros(ns(1.0)); tb_ = tt(1.0)
for m in (86, 90, 93): br[:len(tb_)] += np.sin(TAU * m2f(m) * tb_ + m) * np.exp(-tb_ / 0.35)
br[:len(tb_)] *= 0.35 + 0.65 * np.abs(np.sin(TAU * 11 * tb_)) * np.exp(-tb_ / 0.5)
S(fades(br, 0.002, 0.05), F(87), 0.14, 0.25, "'shivers' 87: the full-body WOBBLE: a 'brrr' tremolo-wobbled glassy chord ...")
S(zing_up(r_(), 0.18, 2200, 7600), F(87), 0.12, -0.3, "... + a shiver zing ...")
S(G.boing(r_(), 170, 0.7), F(87) + 0.02, 0.08, 0.1, "... + a springy two-way boing")
S(G.flump(r_()), F(117), 0.22, 0, "'the whole thing' 118: the HAIR POOF: a soft 'fwump' ...")
S(G.boing(r_(), 240, 0.6), F(118), 0.13, 0.15, "... + a hair-poof boing ...")
S(sparkle_gliss(r_(), 0.45, 86), F(118), 0.14, -0.25, "... + a sparkly upward glissando")
S(riser(r_(), F(14), 500, 5500), F(140), 0.06, 0, "140-153: a short riser into the cut")
# 2 THE REWARD ROOM (154-391)
for j, (fr_, f_) in enumerate(((160, 784), (167, 988), (174, 1175))):
    D(boop(f_), F(fr_), 0.12, 0.35, "THE BUTTON PRESSES 160 / 167 / 174: three soft arcade 'boop' buttons (gold / mint / pink pitches)" if j == 0 else None)
md = np.zeros(ns(1.6))
G._place_mono(md, nrm(add(glock(m2f(98), 0.9, r_(), 1.0), modal(1.0, [(m2f(98) * 2.76, 0.4, 0.2), (m2f(98) * 5.4, 0.2, 0.08)], r_()))), 0.0)
for k_, m in enumerate((81, 86, 90)):
    G._place_mono(md, nrm(add(brass(m2f(m - 12), 0.1 if k_ < 2 else 0.4, 0.7, r_(), "horn", scoop=-12), 0.5 * glock(m2f(m + 12), 0.6, r_(), 0.6))) * 0.6, 0.12 + 0.1 * k_)
K(fades(md, 0.0005, 0.1), F(193), 0.24, -0.3, "'reward' 193: the MEDAL: a bright metallic 'ting' + a tiny 3-note fanfare")
S(G.whoosh(F(18), r_(), F(9), 300, 1500, 0.9, 0.2, 0.15), F(212), 0.03, 0, "the glide 212-230: a soft whoosh")
sh = add(nrm(G.shing(r_())), 0.6 * nrm(sparkle_gliss(r_(), 0.35, 86)))
K(fades(sh, 0.001, 0.1), F(242), 0.26, 0.3, "'part' 242: the song-bar hits BEST PART: a gold sparkle 'shing' chime ON THE DROP")
S(reel_spin(r_(), F(17)), F(262), 0.10, 0.35, "262-279: the REELS SPIN (a fast ratcheting synth tick that slows)")
D(reel_stops(r_()), F(279), 0.20, 0.35, "279 / 280.5 / 282: three reel 'clunk-clunk-clunk' stops, each with a ding")
K(jackpot_ding(r_()), F(284), 0.36, 0.3, "'dopamine' 284: THE SLOT-MACHINE JACKPOT: a bright arcade 'DING-DING-DING' + a rising chip fanfare ...")
S(coin_cascade(r_(), F(46), 72), F(284) + 0.03, 0.28, 0.25, "... + a COIN CASCADE (72 synthesized metallic coin clinks, 284-330, thinning out) ...")
H(thump(r_(), 110, 36, 1.0, 0.7, 0.18), F(284), 0.45, 0, "... + a low boom (KICK) ON 284")
for j, fr_ in enumerate((287, 297)):
    K(chord_stab(r_(), [74, 78, 81, 86], 0.35), F(fr_), 0.16, -0.25, "Brainy's CHEER 287 / 297: bright synth 'yay' chord stabs (NOT voices)" if j == 0 else None)
S(G.whoosh(F(18), r_(), F(9), 300, 1500, 0.9, 0.2, 0.15), F(300), 0.03, 0, "the glide 300-318: a soft whoosh")
for j, (o, m) in enumerate(((0, 74), (0.06, 78), (0.12, 81), (0.2, 86))):
    D(pluck(m2f(m), 0.7, r_(), 0.5, 0.7, 0.14), F(319) + o, 0.08, -0.2, "'same' 319: the burger + note lift: a cartoon 'ta-da' pluck run" if j == 0 else None)
t_ = tt(1.0); gw = np.sin(phase(np.geomspace(700, 1800, len(t_)))) * np.sin(np.pi * t_ / 1.0) ** 1.5
S(fades(add(0.5 * gw, 0.6 * nrm(fit(G.sparkler(1.0, r_()), len(t_)))), 0.05, 0.1), F(352), 0.08, 0, "'food' 360: the warm GOLD GLOW: a rising shimmer 352-385 ...")
for j, (o, m, pn_) in enumerate(((0.0, 86, -0.35), (0.07, 90, 0.35))):
    K(G.ding(r_(), m2f(m), 1.0, 1.4), F(360) + o, 0.18, pn_, "... + a glow chime: two harmonised 'ding's, one per item (burger L / note R)" if j == 0 else None)
S(riser(r_(), F(16), 400, 5000), F(375), 0.05, 0, "375-391: a riser into the cut")
# 3 THE LAB (392-508)
t_ = tt(F(11))
S(fades(lp(motor(np.full(len(t_), 95.0), r_(), 0.15), 900) * np.sin(np.pi * t_ / t_[-1]) ** 0.7, 0.01, 0.05), F(392), 0.06, 0.2,
  "the bed slides 392-402: a soft motorised glide hum")
S(add(nrm(G.xray_vwoom(r_(), 0.9)) * 0.7, 0.6 * nrm(G.whoosh(0.7, r_(), 0.15, 200, 1200, 0.9, 0.4, 0.1))), F(406), 0.13, 0,
  "'scanned' 408: the SCANNER SWITCH-ON (a soft 'fwoom' + the scanner HUM fading up on amb) ...")
n_ = ns(F(509 - 410)); t_ = np.arange(n_) / SR; ph_ = 0.5 + 0.5 * np.sin(TAU * (F(410 - 402) + t_) / 1.0)
swp = band(n_, r_(), lambda T: 500 + 1500 * np.interp(T, t_, ph_), 0.5, 0.3) * (0.4 + 0.6 * ph_)
S(pan_move(fades(nrm(swp), 0.2, 0.01), 0.5 * np.sin(TAU * (F(8) + t_) / 1.0)), F(410), 0.035, 0, "... + the gentle scan sweep 410-509 (a slow filtered whoosh back and forth, on scanAt.sweep)")
for j, fr_ in enumerate((410, 435.4, 460.9, 486.3)):
    D(G.blip(1180 + 90 * j, 1500 + 110 * j, 0.09, 1.0, 0, 0.2), F(fr_), 0.05, -0.4, "the lab scanner / monitor beeps 410 / 435 / 461 / 486: gentle rising 'bip's on the beat" if j == 0 else None)
for j, fr_ in enumerate((468, 490)):
    D(hmm_synth(r_(), 0.22, 300), F(fr_), 0.05, 0.4, "the scientist's nods 468 / 490: tiny 'hm' synth blips (NOT voices)" if j == 0 else None)
S(scribble(r_(), F(34), 10), F(471), 0.05, 0.4, "the pen scribble 471-505 (soft filtered noise strokes)")
S(riser(r_(), F(22), 400, 5500), F(487), 0.06, 0, "487-508: a riser into THE TURN")
# 4 THE TURN (509-626)
t_ = tt(F(7)); fw = np.geomspace(520, 120, len(t_))
S(fades(motor(fw, r_(), 0.25) * np.interp(t_, [0, F(1), F(6), F(7)], [0.5, 1, 0.8, 0]), 0.003, 0.03), F(509) + 0.004, 0.10, 0,
  "'Now' 509: THE TURN: the disco ball drops (a descending mechanical whirr 509-515) ...")
H(kachunk(r_(), 0.9), F(511), 0.42, 0, "... + the disco-ball SWITCH-ON: a big 'ka-chunk' clunk ON 511 ...")
S(sparkle_gliss(r_(), F(7), 81, 10), F(511), 0.14, 0.1, "... + a sparkly disco shimmer swell 511-517 ...")
for j, fr_ in enumerate((513, 514.5, 516, 517.5)):
    D(lp(G.woodblock(r_(), 520 + 40 * j, 1.0, 0.06), 2500), F(fr_), 0.06, (-0.7, -0.25, 0.25, 0.7)[j], "... + the four spots clicking on (soft 'tok's)" if j == 0 else None)
S(reel_spin(r_(), F(17)), F(546), 0.10, 0.35, "546-563: the REELS SPIN again")
D(reel_stops(r_()), F(563), 0.20, 0.35, "563 / 564.5 / 566: the reel stops")
K(jackpot_ding(r_()), F(568), 0.36, 0.3, "'starts' 568: THE EARLY JACKPOT (same DING-DING-DING) WHILE the song is still building ...")
S(coin_cascade(r_(), F(46), 70), F(568) + 0.03, 0.28, 0.25, "... + the COIN CASCADE 568-614 ...")
H(thump(r_(), 110, 36, 1.0, 0.7, 0.18), F(568), 0.4, 0, "... + a low boom ON 568")
S(G.boing(r_(), 210, 0.6), F(571), 0.09, -0.4, "the 'BEFORE!' sign springs up 571-577: a 'boing' ...")
bst = add(nrm(chord_stab(r_(), [62, 68, 74, 80], 0.3)), 0.8 * nrm(brass_stab(r_(), [50, 56, 62], 0.2, -8, "horn")), 0.6 * nrm(timpani(m2f(38), 0.9, r_(), 0.8)))
K(fades(bst, 0.0005, 0.12), F(577), 0.32, -0.3, "'before' 577: a sharp 'BEFORE!' STING (tense diminished brass + synth stab + timpani)")
def woo(r, d=0.38):
    t = tt(d); f = np.interp(t, [0, d * 0.35, d], [520, 1050, 820]); ph = phase(f * (1 + 0.01 * np.sin(TAU * 6 * t)))
    y = lp(np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.1 * np.sin(3 * ph), 2500) * np.sin(np.pi * t / d) ** 0.8
    return fades(y, 0.005, 0.03)
for j, b in enumerate((23.0, 23.5)):
    D(woo(r_()), F(bf(b) + BEAT_P / 4), 0.06, (-0.5, 0.5)[j], "party whoops 592 / 604: synth 'woo' swoops on the off-beats (NOT voices)" if j == 0 else None)
S(riser(r_(), F(16), 400, 5000), F(611), 0.06, 0, "611-626: a riser into the cut")
# 5 THE MEME + FOLLOW + THE LOOP (627-813)
for j, fr_ in enumerate((638, 646, 654, 662)):
    D(G.boing(r_(), 300 + 30 * j, 0.35), F(fr_), 0.06, -0.45, "Brainy's BOUNCES 638-662: little springy 'boing's, pitched up" if j == 0 else None)
S(G.squeak(r_(), 900, 1600, F(12), 1.0, 18), F(666), 0.04, -0.45, "the popper raise 666-678: a tiny rising tension squeak")
H(popper(r_()), F(681), 1.2, -0.4, "'excited' 681: THE SYNTHESIZED PARTY POPPER: a sharp 'POP!' crack + confetti flutter swish ...")
H(thump(r_(), 120, 40, 1.0, 0.4, 0.1), F(681), 0.3, 0, "... + KICK ...")
S(kazoo([(0, 70), (0.06, 74), (0.3, 73)], 0.36, 0.7, r_()), F(683), 0.08, -0.4, "... + a tiny kazoo-ish party-horn blat (synth)")
wah = np.zeros(ns(1.2))
G._place_mono(wah, nrm(mute(m2f(62), 0.22, 0.8, r_(), fall=-0.4, wah=0.9)) * 0.9, 0.0)
G._place_mono(wah, nrm(mute(m2f(61), 0.6, 0.75, r_(), fall=-3.0, wah=1.0)), 0.25)
K(fades(wah, 0.002, 0.1), F(696), 0.20, 0.25, "THE CRINGE 696: a deflating 'wah-wah' muted-trumpet-ish synth slide (falling) ...")
D(G.blip(420, 300, 0.12, 1.0, 0, 0.3), F(704), 0.05, 0.2, "... + an awkward little 'boop' 704 ...")
S(scratch_wob(r_(), 0.4), F(705), 0.14, 0, "... + a cringe 'record-scratch-ish' synth wobble 705-711 (no samples) scrubbing the early party off, right before THE REAL DROP 712")
for j, (o, m) in enumerate(((0, 74), (0.12, 78), (0.24, 81))):
    K(pan(add(nrm(brass(m2f(m - 12), 0.1 if j < 2 else 0.5, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), 0.1), F(726) + o, 0.22, 0,
      "'follow' 726: a bright proud 'ta-ta-DAA' sting (brass + glock, D major) ..." if j == 0 else None)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(727), 0.06, 0.4, "... + the FOLLOW sign 'bloop'")
S(swhistle(r_(), [(0, 1400), (F(20), 520)], F(20), wob=0.02, wob_rate=7, breath_=0.05), F(741), 0.04, -0.45, "Brainy's flop 741-761: a deflating whistle")
S(swhistle(r_(), [(0, 900), (F(14), 300)], F(14), breath_=0.05), F(763), 0.04, -0.45, "the hop down 763-777: a falling slide ...")
D(thump(r_(), 180, 70, 1.0, 0.2, 0.04), F(778), 0.06, -0.45, "... + a soft thud 778")
for j, fr_ in enumerate((768, 772)):
    S(poof(r_()), F(fr_), 0.06, 0.4, "THE POOF 768-776: two soft 'pff' puffs" if j == 0 else None)
S(G.whoosh(F(30), r_(), F(15), 250, 1400, 0.9, 0.25, 0.15), F(760), 0.03, 0, "the glide back 760-790: a soft whoosh")
ev(F(784), "THE BUILD INTO THE LOOP 784-813: rising string swell + riser + snare roll + reverse cymbal + the shiver shimmer fading up (chillAt), landing ON frame 0's HIT + Bm DROP")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.8, 31, pre=0.012, hf=0.6), 0.10), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.08),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06),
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
ev(F(TOTAL) - 0.001, "THE LOOP 813 -> 0: no fade; the roof song (circular, A -> Bm on the grid), roof amb + shimmer (circular), the snare roll + string swell land on frame 0's HIT + DROP")
# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 1.0)); AMB_T = float(os.environ.get("AMB_T", -30.0))
STING_REL = float(os.environ.get("STING_REL", 0.0))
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
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-3.5 * duck) / 20), 4.0)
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
for a_, b_, lab_ in [(0, 154, "ROOF"), (154, 392, "REWARD"), (392, 466, "LAB"), (466, 509, "PAUSE"), (509, 627, "TURN"), (627, 712, "MEME"), (712, 814, "DROP+OUT")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("ZING 14", 14, 20), ("POPS 63", 63, 70), ("POOF 118", 117, 124), ("MEDAL 193", 193, 199), ("JACKPOT 284", 284, 290),
                     ("TURN 509", 509, 517), ("JACKPOT 568", 568, 574), ("BEFORE 577", 577, 583), ("POPPER 681", 681, 687), ("FOLLOW 726", 726, 732)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
