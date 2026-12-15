# Sound for "Stomach Eats Itself" (StomachShort), Bean Stories: 22.9 s (687 frames @ 30 fps), 48 kHz stereo, N = 1099200.
# Adapted from rightear-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app sound, no real song, jingle or cartoon score). No sfx_gen voice functions are used (no vox / oof / eek /
# sigh / hehe ...): the gasp, eep, giggle and sigh are plain synth tones. Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/STOMACH_BRIEF.md (AUDIO cue list) + src/videos/stomach/story.ts (CUTS 18/187/491/595, PAUSE 288-332,
# lamp 332, meme 576-594) + ../voice/words.json.
# THE SCORE: a bouncy, cheeky "cartoon factory" original cue in F major at 83.84 BPM, EXACTLY 32 beats per loop (beat b at b * 34350 samples):
#   PICNIC (shots 1, 5): plucky bass + pizz oompah + marimba + warm pad, the sing-song "busy factory" motif.
#   FACTORY (18-332): tuba oompah + pizz + marimba motif + bassoon double + woodblock machinery ticks; a cheeky rising run into the burger drop;
#   THE PAUSE 288-332 thins to a machinery tick on a C pedal. WARNING (332-491): D minor, low tuba + muted brass pulse + a nervous pizz
#   ostinato. REBUILD (491-576): double-time pizz + tuba bounce + xylophone runs 512-542, F major resolve on "lining" 538, stops DEAD on 576.
#   Shot 5: the picnic motif fuller, a run + riser building into frame 0's HIT (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, brass, celesta, sub_bass, fm_bell, bassoon, cymbal)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 687
DUR = TOTAL / FPS; N = 1099200
assert TOTAL * SR // FPS == N == 1099200 and abs(DUR - 687 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 34350
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 687)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 18, 187, 491, 595, 687]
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
    if split:   # a sound that runs across a hard cut (the whoosh at 18): placed in every section it touches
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

# ============================ THE SCORE (ORIGINAL) ============================
@lru_cache(maxsize=None)
def mar(m, vel=0.6, dur=0.9):
    """a marimba bar: fundamental + the tuned 4th / 10th partials + a soft mallet knock"""
    f = m2f(m); r = rng(int(m * 31 + vel * 100)); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.45 * (330 / f) ** 0.5), (f * 3.93, 0.35 * vel, 0.06), (f * 9.2, 0.1 * vel, 0.015)], r)
    y += lp(r.standard_normal(len(t)), 1800) * np.exp(-t / 0.003) * 0.25
    return fades(y * vel * (1 - np.exp(-t / 0.0008)), 0.0005, 0.06)
@lru_cache(maxsize=None)
def xylo(m, vel=0.6):
    f = m2f(m); r = rng(int(m * 37)); d = 0.45; t = tt(d)
    y = modal(d, [(f, 1.0, 0.12), (f * 3.0, 0.45, 0.04), (f * 6.1, 0.15, 0.012)], r)
    y += hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.0008) * 0.3
    return fades(y * vel, 0.0003, 0.04)
@lru_cache(maxsize=None)
def pz(m, vel=0.6, dur=0.5, bright=0.45):
    return pluck(m2f(m), vel, rng(int(m * 997 + vel * 100 + dur * 10)), dur, bright, 0.18)
@lru_cache(maxsize=None)
def tuba(m, d=0.28, vel=0.75):
    return fades(lp(brass(m2f(m), d, vel, rng(int(m * 13 + d * 100)), "tuba", scoop=-25, rel=0.06), 2200), 0.002, 0.02)
@lru_cache(maxsize=None)
def bsn(m, d=0.3, vel=0.6):
    return bassoon(m2f(m), d, vel, rng(int(m * 17)), 0.05)
@lru_cache(maxsize=None)
def pbass(m, dur=0.3, vel=0.8):
    """plucky bass: round sub + a short filtered pluck on top"""
    y = add(sub_bass(m2f(m), dur, vel, 0.05, 0.15), 0.4 * lp(pluck(m2f(m), vel, rng(m), dur + 0.1, 0.6, 0.12), 1400))
    return fades(y, 0.001, 0.02)
@lru_cache(maxsize=None)
def mpulse(m, vel=0.5):
    """a muted-brass pulse note"""
    y = brass(m2f(m), 0.11, vel, rng(m * 5), "soft", scoop=-20, rel=0.05)
    return fades(lp(peq(hp(y, 200), 1100, 6, 1.4), 3000), 0.002, 0.02)
def chord_stab(r, ms, d=0.35):
    t = tt(d + 0.2); y = np.zeros(len(t))
    for m in ms:
        for dt in (-8, 8):
            ph = phase(np.full(len(t), m2f(m) * 2 ** (dt / 1200)))
            y += sum(np.sin(k * ph) / k for k in range(1, 16)) * np.exp(-t / (d * 0.5)) * np.clip(t / 0.01, 0, 1)
    return fades(lp(y, 3500), 0.002, 0.08)

CHD = {"F": (41, (65, 69, 72)), "Dm": (38, (62, 65, 69)), "Bb": (34, (62, 65, 70)), "C": (36, (64, 67, 72)), "C7": (36, (64, 67, 70)),
       "Gm": (43, (62, 67, 70)), "A7": (45, (61, 64, 67))}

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

# THE ORIGINAL "busy factory" motif (8 beats, F major: F | Dm | Bb | C)
MOTIF = [(0, .5, 72), (.5, .25, 69), (.75, .25, 70), (1, .5, 72), (1.5, .5, 77), (2, .25, 76), (2.25, .25, 74), (2.5, .5, 72), (3, .5, 69), (3.5, .5, 65),
         (4, .5, 70), (4.5, .25, 69), (4.75, .25, 67), (5, .5, 70), (5.5, .5, 74), (6, .25, 72), (6.25, .25, 70), (6.5, .5, 69), (7, 1, 72)]

def oompah(buf, b0, b1, ch, tub=0.4, pzg=0.12, wb=0.0, sh=0.0, bass="tuba"):
    root, tri = CHD[ch]
    for b in steps(b0, b1, 0.5):
        on = near(b % 1, 0); rr = r_()
        if on:
            if bass == "tuba": C(buf, tuba(root if int(round(b)) % 2 == 0 else root + 7, 0.26, 0.75), b, tub, -0.05)
            else: C(buf, pbass(root + 12 if int(round(b)) % 2 == 0 else root + 19, 0.24, 0.8), b, tub, -0.05)
        else:
            for j, m in enumerate(tri): C(buf, pz(m, 0.55, 0.3, 0.5), b, pzg, 0.25 - 0.25 * j)
        if wb: C(buf, wblock(rr, 1250 if on else 1600), b, wb * (1.0 if not on else 0.6), 0.35)
        if sh: C(buf, shaker(rr), b + 0.25, sh, -0.3)

# ---- THE PICNIC (shots 1 + 5): one circular buffer
PIC = np.zeros((2, N))
for b0, b1, ch, full in ((27.5, 28, "C7", True), (28, 30, "F", True), (30, 31, "Dm", True), (31, 32, "C7", True), (0, 2, "F", False)):
    root, tri = CHD[ch]; d = (b1 - b0) * BEAT_SEC
    C(PIC, pad([m2f(x - 12) for x in tri], d, 0.2 if full else 0.15, r_(), att=0.15, rel=0.4, warm=1000), b0, 1.0)
    oompah(PIC, b0, b1, ch, 0.42, 0.11 if full else 0.08, 0.05 if full else 0.0, 0.035 if full else 0.0, bass="pluck")
for b, db, m in MOTIF:
    if b < 3:
        C(PIC, mar(m, 0.65, 0.7), 28 + b, 0.3, -0.12); C(PIC, pz(m + 12, 0.5, 0.4, 0.6), 28 + b, 0.08, 0.2)
    if b < 1:
        C(PIC, mar(m, 0.6, 0.7), b, 0.24, -0.12); C(PIC, pz(m + 12, 0.5, 0.4, 0.6), b, 0.07, 0.2)
for j, m in enumerate((60, 62, 64, 65, 67, 69, 70, 72, 74, 76)): C(PIC, mar(m, round(0.45 + 0.04 * j, 2), 0.4), 30.75 + j * 0.125, 0.24, 0.25 - 0.05 * j)
C(PIC, pan(riser(r_(), F(687 - 672), 300, 5000), 0) * 0.05, fb(672))
C(PIC, pad([m2f(x) for x in (48, 55, 60, 64, 70)], F(15), 0.2, r_(), att=0.4, rel=0.05, warm=1500), fb(672), 0.5)
ev(0, f"MUSIC: THE SCORE (original bouncy, cheeky 'cartoon factory' cue, F major, {BPM:.2f} BPM, 32 beats / loop): frame 0 = a downbeat; THE PICNIC: plucky bass + pizz oompah + marimba, the sing-song 'busy factory' motif begins")

# ---- THE FACTORY (18-332)
FAC = np.zeros((2, N))
pause_b = fb(288); now_b = fb(332)
seq = ["F", "Dm", "Bb", "C"]
for k in range(8):
    b0 = 2 * k; ch = seq[k % 4]; root, tri = CHD[ch]
    b1 = min(b0 + 2, pause_b)
    if b0 < pause_b:
        C(FAC, pad([m2f(x - 12) for x in tri], (b1 - b0) * BEAT_SEC, 0.14, r_(), att=0.1, rel=0.3, warm=900), b0, 1.0)
        oompah(FAC, b0, b1, ch, 0.45, 0.12, 0.07, 0.03)
for b in steps(pause_b, now_b + 0.05, 0.5):   # THE PAUSE: a light machinery tick on a C pedal
    rr = r_(); on = near(b % 1, 0)
    C(FAC, wblock(rr, 1250 if on else 1550), b, 0.06 if on else 0.04, 0.35)
    if on: C(FAC, mar(48, 0.4, 0.6), b, 0.12, -0.1)
C(FAC, pad([m2f(x) for x in (48, 55, 64)], (now_b - pause_b) * BEAT_SEC + 0.1, 0.12, r_(), att=0.3, rel=0.05, warm=700), pause_b, 1.0)
for j, m in enumerate((65, 67, 69, 70, 72, 74, 76, 77)):   # the cheeky rising run into the burger drop
    C(FAC, mar(m, round(0.5 + 0.04 * j, 2), 0.4), 1.75 + j * 0.125, 0.22, -0.3 + 0.08 * j); C(FAC, pz(m, 0.5, 0.25, 0.6), 1.75 + j * 0.125, 0.06, 0.3)
for b, db, m in MOTIF:   # the motif full (marimba + bassoon double), beats 4-12
    C(FAC, mar(m, 0.65, max(0.35, db * BEAT_SEC * 1.4)), 4 + b, 0.26, -0.15)
    C(FAC, bsn(m - 12, max(0.12, db * BEAT_SEC * 0.85), 0.55), 4 + b, 0.07, 0.15)
ev(F(18), "MUSIC: HARD CUT 18 THE FACTORY: tuba oompah + pizz + woodblock machinery ticks + shaker; a cheeky rising marimba run 37-59 into the burger drop; the motif full on marimba + bassoon 86-258; ducked under every word")
ev(F(288), "MUSIC: THE PAUSE 288-332: the groove thins to a light machinery tick on a soft C pedal")

# ---- THE WARNING (332-491)
WRN = np.zeros((2, N))
C(WRN, tuba(38, 0.5, 0.85), now_b, 0.5, -0.05); C(WRN, mpulse(57, 0.6), now_b, 0.12, 0.2)
for b0, ch in ((16, "Dm"), (18, "Gm"), (20, "A7"), (22, "Dm")):
    root, tri = CHD[ch]
    C(WRN, pad([m2f(x - 12) for x in tri], 2 * BEAT_SEC, 0.13, r_(), att=0.2, rel=0.3, warm=700), b0, 1.0)
    osti = (tri[0], tri[2], tri[1], tri[2])
    for b in steps(b0, b0 + 2, 0.25):
        o = int(round((b - b0) * 4)); rr = r_()
        if o % 2 == 0: C(WRN, tuba(root - 12 if root > 40 else root, 0.18, 0.7), b, 0.4 if o % 4 == 0 else 0.25, -0.05)
        C(WRN, pz(osti[o % 4], 0.5, 0.2, 0.55), b, 0.09, 0.35 if o % 2 else -0.15)   # the nervous pizz ostinato
        if o % 2 == 1: C(WRN, mpulse(tri[0] - 12 if tri[0] > 60 else tri[0], 0.5), b, 0.08, 0.2)   # the muted brass pulse
        if o % 4 == 2: C(WRN, wblock(rr, 1000), b, 0.035, 0.3)
ev(F(332), "MUSIC: 'Now' 332 THE TURN: the warning version (D minor: a low tuba hit + muted brass pulse + a nervous pizz ostinato)")

# ---- THE REBUILD (491-576): a fast, bright time-lapse version, stops DEAD on 576
REB = np.zeros((2, N))
lin_b = 25.0; stop_b = fb(576)
for b0, b1, ch in ((22.875, 24, "Bb"), (24, 25, "C7"), (25, 26, "F"), (26, stop_b, "F")):
    root, tri = CHD[ch]
    C(REB, pad([m2f(x - 12) for x in tri], (b1 - b0) * BEAT_SEC, 0.13 if ch != "F" else 0.2, r_(), att=0.05, rel=0.2, warm=1400), b0, 1.0)
    arp = (tri[0], tri[1], tri[2], tri[0] + 12, tri[2], tri[1])
    for b in steps(b0, b1, 0.125):
        o = int(round((b - b0) * 8)); rr = r_()
        C(REB, pz(arp[o % 6], 0.55, 0.18, 0.6), b, 0.1, 0.3 if o % 2 else -0.3)   # double-time pizz
        if o % 2 == 0: C(REB, tuba(root + (7 if o % 4 == 2 else 0) + (12 if root < 36 else 0), 0.12, 0.75), b, 0.32, -0.05)   # tuba bounce
        if o % 2 == 1: C(REB, shaker(rr), b, 0.03, -0.3)
        if o % 4 == 2: C(REB, wblock(rr, 1500), b, 0.05, 0.35)
xr = [(65, 67, 69, 72), (74, 72, 69, 67), (67, 69, 72, 74), (76, 74, 72, 70), (70, 72, 74, 77), (79, 77, 76, 74), (72, 74, 76, 79), (81, 79, 77, 76), (77, 79, 81, 84)]
for j in range(36):   # 32nd-note xylophone runs, alternating up / down, 23.875 -> 25.0 (frames 512-537)
    b = 23.875 + j * 0.03125; grp = xr[(j // 4) % len(xr)]
    C(REB, xylo(grp[j % 4], round(0.55 + 0.01 * j, 2)), b, 0.12, 0.35 - 0.7 * ((j // 4) % 2))
C(REB, chord_stab(r_(), [53, 60, 65, 69, 72, 77], 0.9) * np.ones((2, 1)), lin_b, 0.16)
for m in (65, 69, 72, 77): C(REB, mar(m, 0.6, 1.0), lin_b, 0.12, 0.0)
ev(F(491), "MUSIC: HARD CUT 491 THE REBUILD: a fast, bright time-lapse version (double-time pizz + tuba bounce + shaker/woodblock: the sped-up jaunty loop); xylophone runs 512-537")
ev(F(537), "MUSIC: 'lining' 538: a RESOLVING F major chord (stab + marimba)")
ev(F(576), "MUSIC: THE MEME 576: the music STOPS DEAD (8 ms ramp under the chomp) for the tuba womp; silent until the 595 cut")
ev(F(595), "MUSIC: HARD CUT 595 THE PICNIC back fuller (plucky bass + pizz oompah + woodblock + shaker + marimba motif 601-665)")
ev(F(659), "MUSIC: 659-686: a marimba run up the F scale + pad swell + riser INTO frame 0's downbeat + HIT (THE LOOP)")

def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
FAC = room(FAC, 0.6, 0.1, 5); WRN = room(WRN, 0.8, 0.14, 7); REB = room(REB, 0.5, 0.08, 9)
tN = np.arange(N) / SR; FR = tN * FPS
MUS = np.zeros((2, N))
def seg(a, b): return slice(ns(F(a)), ns(F(b)))
xf = ns(0.03); i332 = ns(F(332))
MUS[:, seg(0, 18)] = PIC[:, seg(0, 18)]
w = np.clip((np.arange(N) - i332 + xf // 2) / xf, 0, 1)
MUS[:, seg(18, 491)] = (FAC * (1 - w) + WRN * w)[:, seg(18, 491)]
stop = 1 - np.clip((np.arange(N) - ns(F(576))) / ns(0.008), 0, 1)
MUS[:, seg(491, 595)] = (REB * stop)[:, seg(491, 595)]
MUS[:, seg(595, 687)] = PIC[:, seg(595, 687)] * 1.08
del PIC, FAC, WRN, REB

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(687)
# THE PICNIC: golden-hour park, a soft breeze, leaves rustling, far tone-based bird chirps (circular 686 -> 0)
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800))
leaves = np.stack([bp(colored(nB, ra, 0.4), 1800, 7000, 1) * np.clip(0.4 + 0.6 * smooth_noise(nB, ra, 0.5), 0, None) ** 2 for _ in range(2)])
birds = np.stack([lp(add(G.bird_chirps(nB / SR, ra, 0.55, "sparrow"), 0.7 * G.bird_chirps(nB / SR, ra, 0.25, "blackbird")), 7000) for _ in range(2)])
picnic = circ(0.45 * brz + 0.12 * norm2(leaves) + 0.16 * norm2(birds), XL)
# THE STOMACH: a warm small-factory room tone, a gentle ACID BUBBLING bed (soft round blups), a faint machinery hum, + the lamp hum
roomt = norm2(G.room_tone(N / SR, ra, 1.1))
churn = np.interp(FR, [0, 18, 30, 40, 60, 595, 687], [10, 10, 26, 22, 16, 16, 16])
bub = norm2(lp(G.bubbles(N / SR, ra, churn, 180, 900, (0.012, 0.04), None, rise=(3, 8)), 2500))
fizz = norm2(bp(colored(N, ra, 0.2), 2500, 9000, 1)) * np.interp(FR, [18, 24, 40, 60, 687], [0.3, 1.0, 0.5, 0.3, 0.3])
ph = phase(np.full(N, 92.0) * (1 + 0.003 * np.sin(TAU * 0.3 * tN)))
mach = lp(np.sin(ph) + 0.4 * np.sin(2 * ph + 0.4) + 0.2 * np.sin(3 * ph + 1), 600) * (0.8 + 0.2 * np.sin(TAU * BPM / 60 * tN) ** 2)
ph2 = phase(np.full(N, 100.0) * (1 + 0.002 * np.sin(TAU * 0.5 * tN)))
lamp = lp(np.sin(ph2) + 0.6 * np.sin(2 * ph2 + 0.4) + 0.4 * np.sin(3 * ph2 + 1) + 0.25 * np.sin(5 * ph2), 2200) + 0.06 * bp(colored(N, ra, 0.3), 2500, 7000, 1)
lamp_lv = np.interp(FR, [0, 332, 333, 334.5, 335, 336, 337, 340, 540, 548, 576, 577, 578, 579, 580, 581, 583, 595, 687],
                    [0, 0, 0.9, 0.8, 0.2, 0.7, 0.6, 1.0, 1.0, 0.45, 0.45, 1.0, 0.35, 0.9, 0.3, 0.9, 0.7, 0.7, 0.7])
lamp_lv = ndimage.uniform_filter1d(lamp_lv, ns(0.004))
stom = 0.4 * roomt + 0.35 * st(bub) + 0.07 * st(fizz) + 0.12 * st(norm2(mach)) + 0.22 * st(norm2(lamp) * lamp_lv)
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where((sec_ == 0) | (sec_ == 4), picnic, stom)
del brz, leaves, birds, picnic, roomt, bub, fizz, mach, lamp, stom
ev(0, "AMB: THE PICNIC (shots 1/5, CIRCULAR 686 -> 0): golden-hour breeze, leaves rustling, far tone-based bird chirps (synth)")
ev(F(18), "AMB: THE STOMACH 18-595: warm small-factory room tone + a gentle ACID BUBBLING bed (soft round blups, swelling with the churn 18-40) + fizz + a faint machinery hum")
ev(F(332), "AMB: THE WARNING-LAMP HUM ON 332 (amber buzz, ONE dip at 335, settling 340); quieter 'white' from 548; amber flicker again 577-583")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight low thump + a cartoon 'GULP-shock' sting (quick descending slide-whistle glide + a bright pizz stab); peak < 40 ms"""
    y = np.zeros((2, ns(1.2)))
    place(y, pan(nrm(thump(r, 150, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    pc = np.zeros(ns(1.2))
    for m in (65, 72, 77, 81): G._place_mono(pc, fit(pz(m, 0.85, 0.8, 0.7), ns(1.2)), 0.0)
    place(y, pan(nrm(pc), 0.1), 0.0, 0.5)
    place(y, pan(nrm(G.slide_whistle(r, [(0, 2100), (0.06, 1900), (0.3, 520)], 0.3)), -0.15), 0.004, 0.35)
    place(y, pan(nrm(G.bloop(420, 120, 0.2, 1.0, 0.06, 0.3)), 0), 0.02, 0.35)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
# 1 THE PICNIC (0-17)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: tight low thump + 'GULP-shock' sting (descending slide-whistle glide + glunk + bright F pizz stab) (peak < 40 ms)")
wn = ns(F(9)); wt = np.arange(wn) / SR
wh = band(wn, r_(), lambda T: np.geomspace(300, 3200, len(T)), 0.8, 0.3) * (wt / wt[-1]) ** 1.6
tailn = ns(0.5); tl_ = np.arange(tailn) / SR
whtail = band(tailn, r_(), lambda T: np.geomspace(3200, 700, len(T)), 0.9, 0.3) * np.exp(-tl_ / 0.15)
whoosh_big = add(nrm(wh), at(nrm(whtail) * 0.8, F(9)), at(0.55 * nrm(add(thump(r_(), 120, 50, 1.0, 0.3, 0.06), 0.6 * G.powder_puff(r_()))), F(7)))
S(fades(whoosh_big, 0.01, 0.1), F(9), 0.35, 0, "THE WHOOSH into the stomach 9-16 (a big airy rising whoosh + a soft 'poomf' as the cloud covers 16; the tail runs across the cut 18)", split=True)
# 2 INTO THE STOMACH (18-186)
for j, fr_ in enumerate((20, 23, 26)): S(poof(r_()), F(fr_), 0.09, (-0.3, 0.3, 0.0)[j], "the cloud bursts open 20-27: 'pff-pff-pff'" if j == 0 else None)
S(zing_up(r_(), F(6), 600, 2400), F(22), 0.07, 0.3, "'acid' 30: the gauge needle swing 22-28 (a quick rising 'zwip') ...")
for fr_ in (26.5, 28): D(tik(r_(), 3000), F(fr_), 0.12, 0.3, "... + a needle 'tick-tick' ON 28" if fr_ == 28 else None)
fz = G.chem_fizz(r_(), F(16)) * np.sin(np.pi * np.clip(tt(F(16)) / F(16), 0, 1)) ** 0.8
S(fz, F(24), 0.08, -0.2, "a bright acid FIZZ swell 24-40")
S(add(nrm(G.creak(F(4), r_(), 90, 140, [(300, 10, 1.0), (760, 14, 0.6), (1500, 16, 0.3)])) * 0.5, at(nrm(G.clank(r_(), 330)), F(4))), F(56), 0.12, 0.2,
  "the hatch 56-60: a metal 'clunk-creak' (clank ON 60)")
S(G.slide_whistle(r_(), [(0, 1700), (F(8), 520)], F(8)), F(60), 0.07, 0.1, "the burger falls 60-68: a descending whistle")
spl = add(nrm(G.splort(r_(), 0.45)), 0.8 * nrm(G.bloop(320, 110, 0.25, 1.0, 0.08, 0.3)))
for j in range(4): spl = add(spl, at(0.35 * nrm(G.drip(r_(), float(1100 + 300 * j))), 0.12 + 0.07 * j))
H(lp(spl, 5500), F(68), 0.4, 0.1, "SPLASH ON 68: a juicy round 'sploosh' + droplet plinks")
dn = ns(F(12)); du = np.arange(dn) / (dn - 1)
diss = add(nrm(G.fuse_fizz(F(12), r_())) * 0.6, nrm(G.crackle(r_(), F(12), 220, (1500, 9000), [(0, 1), (0.7, 0.8), (1, 0.2)], 1.0)) * 0.6,
           nrm(G.bubbles(F(12), r_(), 30 + 80 * du, 500, 3000, (0.004, 0.015), None, rise=(10, 30))) * 0.7)
diss = fades(hp(diss, 300) * fit(np.interp(du, [0, 0.15, 1], [0.3, 1.0, 0.45]), len(diss)), 0.01, 0.03)
S(diss, F(72), 0.2, 0.0, "'digest' 72-84: THE BURGER FIZZ-DISSOLVE (crackling sizzle + rising bubble pops, shrinking)")
gone = add(nrm(G.bloop(300, 1200, 0.12, 1.0, 0.04, 0.2)), at(0.6 * nrm(G.ding(r_(), m2f(96), 1.0, 1.0)), 0.03), at(0.3 * nrm(zing_up(r_(), 0.15, 3000, 9000, trem=12)), 0.04))
D(gone, F(84), 0.16, -0.1, "'GONE' ON 84: a little 'pop' + sparkle ding")
tt_ = add(brass(m2f(76), 0.12, 0.7, r_(), "horn", scoop=-30, rel=0.04), at(brass(m2f(81), 0.3, 0.75, r_(), "horn", scoop=-30, rel=0.08), 0.16))
K(lp(peq(hp(tt_, 500), 1600, 8, 1.5), 5000), F(86), 0.11, -0.3, "Tummy's cheer 86-104: a happy two-note toy-trumpet (synth)")
S(soft_whoosh(r_(), F(18)), F(96), 0.035, 0, "the glide 96-114: a soft whoosh")
crt = lp(np.sin(TAU * 60 * tt(F(27))) + 0.3 * np.sin(TAU * 120 * tt(F(27))), 400) + 0.08 * hp(r_().standard_normal(ns(F(27))), 9000)
S(fades(crt, 0.15, 0.2), F(114), 0.02, 0.3, "the monitor 114-141: a faint CRT hum ...")
for fr_ in (116, 122, 128, 134): D(lp(G.chomp(r_()), 3500), F(fr_), 0.05, 0.35, "... + monitor-BEAN's munching: soft synth 'nom' crunches 116-136" if fr_ == 116 else None)
uo = add(nrm(tuba(51, 0.16, 0.85)), at(nrm(brass(m2f(48), 0.42, 0.8, r_(), "tuba", scoop=-30, rel=0.12, fall=-0.6)), 0.21))
uo = add(nrm(uo), 0.45 * nrm(add(G.mute_tpt(m2f(75), 0.14, 0.7, r_()), at(G.mute_tpt(m2f(72), 0.4, 0.7, r_(), -0.5), 0.21))))
K(fades(uo, 0.002, 0.06), F(143), 0.3, -0.1, "'meat you're made of' 142-157: THE 'UH-OH' STING (two-note descending tuba + muted brass, Eb -> C, ORIGINAL)")
D(G.squeak(r_(), 650, 1600, 0.14, 1.0, 37), F(142), 0.05, 0.3, "monitor-BEAN's gasp 142 (a tiny rising synth squeak, NOT a voice)")
S(fwip(r_()), F(150), 0.07, -0.2, "the arm hide 150: a quick 'fwip'")
D(G.drip(r_(), 1500), F(155), 0.07, -0.25, "the sweat drop 155: a tiny 'plink'")
S(riser(r_(), F(11), 400, 4500), F(176), 0.05, 0, "176-186: a short riser into the cut")
# 3 THE LINING WALL (187-490)
D(add(nrm(spring(r_(), 420, 0.5, 12, up=0.5)), at(0.5 * nrm(pz(81, 0.6, 0.4, 0.5)), F(10))), F(198), 0.1, 0.2, "the shrug + '?' 198-213: a 'boing?' question pluck rising, settled ON 208")
for j, b in enumerate(steps(fb(230), fb(248), 0.25)):
    D(add(nrm(lp(G.stroll_step(r_(), 0.2), 2500)), 0.4 * nrm(tik(r_(), 1800))), F(bf(b)), 0.05, -0.4 + 0.1 * j, "the crew march in 230-248: cartoon footstep ticks on the beat grid" if j == 0 else None)
for j, fr_ in enumerate((250, 255, 260, 265)): S(slime_swish(r_()), F(fr_), 0.14, (-0.45, 0.45)[j % 2], "SLIME-ROLLER SWISHES 250-270: wet glossy 'shlup-swish' strokes, panned with the rollers" if j == 0 else None)
D(add(nrm(G.ding(r_(), m2f(93), 1.0, 1.2)), 0.4 * nrm(G.bloop(400, 1200, 0.08, 1.0, 0.03, 0.1))), F(273), 0.14, 0.0, "'slime' 273: the plate pop (a bright 'ding') ...")
ff = np.zeros(ns(1.3))
for o, d, m in ((0, 0.09, 72), (0.11, 0.09, 77), (0.22, 0.5, 81)):
    G._place_mono(ff, add(nrm(brass(m2f(m), d, 0.8, r_(), "horn", scoop=-15)), 0.4 * nrm(glock(m2f(m + 12), 0.6, r_(), 0.7))), o)
K(ff, F(274), 0.2, -0.15, "... + the proud little fanfare (brass + glock 'ta-ta-TAA', C-F-A, ORIGINAL)")
S(zing_up(r_(), 0.3, 2000, 8000, trem=13), F(270), 0.05, 0.3, "the gleam shimmer 270-284 (a glassy upward twinkle)")
S(G.bloop(220, 900, 0.3, 1.0, 0.12, 0.3), F(288), 0.1, -0.2, "THE PAUSE: the splash arc 288-296 (a rising 'blup')")
H(G.boing(r_(), 140, 1.1), F(296), 0.4, 0.15, "THE BOING ON 296: a big springy 'BOI-OI-OING' as the blob bounces off the coat")
for j, fr_ in enumerate((303, 307, 310)): D(G.drip(r_(), float(1300 - 150 * j)), F(fr_), 0.05, 0.3 - 0.2 * j, "... + droplets back into the pool (plinks) 303-310" if j == 0 else None)
for j, b in enumerate(steps(fb(300), fb(325), 0.25)):
    D(add(nrm(lp(G.stroll_step(r_(), 0.2), 2500)), 0.4 * nrm(tik(r_(), 1800))), F(bf(b)), 0.04 * (1 - 0.08 * j), 0.1 + 0.12 * j, "the crew walk off 300-325: footsteps" if j == 0 else None)
bz = add(nrm(G.bzzzt(r_(), 0.3)), 0.6 * nrm(G.crackle(r_(), 0.3, 160, (2000, 9000), [(0, 1), (0.4, 0.3), (1, 0)], 1.0)))
bz = bz * fit(ndimage.uniform_filter1d(np.interp(tt(0.3), [0, F(1.5), F(2.5), F(3), F(4), F(5), 0.3], [1, 0.9, 0.85, 0.15, 0.7, 0.5, 0]), ns(0.006)), len(bz))
H(fades(bz, 0.0005, 0.03), F(332) + 0.004, 0.8, -0.25, "'Now' 332: THE WARNING-LAMP FLICKER (an electrical 'bzzt-bzt' with ONE dip at 335; the amber hum settles 340 on amb)")
gs = add(nrm(G.whirr(F(14), r_(), 260, 820)) * 0.6, nrm(ratchet(r_(), F(14), 40, 14, 2600)) * 0.8)
gs = add(gs * np.interp(np.arange(len(gs)) / len(gs), [0, 0.1, 0.8, 1], [0.5, 1, 0.9, 0.3]), at(nrm(G.clank(r_(), 520)), F(14)))
S(gs, F(332), 0.13, 0.35, "... + the '!' GAUGE SPIN (a fast ratchety whirr 332-346 + a 'clank' as it stops ON 346)")
D(blip_note(900, 1600, 0.08), F(334), 0.05, -0.2, "Tummy startled 334: a tiny 'eep' synth blip (NOT a voice)")
S(soft_whoosh(r_(), F(22)), F(350), 0.035, 0, "the glide 350-372: a soft whoosh")
for j, fr_ in enumerate((384, 391, 395)): H(nibble(r_()), F(fr_), 0.6, (0.25, -0.2, 0.3)[j], "'does eat itself' 384-395: NIBBLE CRUNCHES ON 384, 391, 395 (a tiny synth 'nom' + a ceramic crunch each)" if j == 0 else None)
for fr_ in (387, 398):
    gg = np.zeros(ns(0.3))
    for k_ in range(4): G._place_mono(gg, blip_note(m2f(84 + (k_ % 2) * 3), m2f(84 + (k_ % 2) * 3) * 1.05, 0.05, 0.8 - 0.1 * k_), k_ * 0.055)
    D(gg, F(fr_), 0.04, 0.4, "... + chomper giggle-blips 387 / 398 (synth, NOT a voice)" if fr_ == 387 else None)
for j, fr_ in enumerate((434, 440, 446, 452)):
    rr = r_()
    D(add(nrm(crunch(rr, 0.06)), 0.6 * nrm(ceramic(rr, 1900, 0.12))), F(fr_ - 5), 0.12, 0.3 - 0.15 * j, "'a little every day' 434-452: TILE CRACKS (~5 f before each) ..." if j == 0 else None)
    S(G.rubble(rr, 0.35), F(fr_ - 3), 0.06, 0.2 - 0.15 * j, None)
    H(ceramic(rr, float(3000 + 180 * j), 0.3), F(fr_), 0.45, 0.2 - 0.15 * j, "... + a ceramic tumble + a bright 'CLINK' ON 434, 440, 446, 452" if j == 0 else None)
for fr_ in (446, 454): S(cal_flip(r_()), F(fr_), 0.1, -0.35, "CALENDAR FLIPS ON 446 + 454 (a papery 'fwip-tear')" if fr_ == 446 else None)
S(tri_synth([(0, 520), (F(20), 300)], F(20), 900, 0.008, 4.0), F(460), 0.05, -0.3, "Tummy's sad sigh 460-480 (a soft descending synth, NOT a voice)")
# 4 THE REBUILD + THE MEME (491-594)
for fr_ in (494, 500, 506):
    D(hp(G.hammer_hit(r_(), 0.6), 1200), F(fr_), 0.035, 0.4, "the crew warms up 494-506: light hammer ticks" if fr_ == 494 else None)
tl = np.zeros((2, ns(F(31) + 0.8)))
rT = r_()
for k_ in range(15):   # hammering ticks every 2 f
    hh = nrm(hp(G.hammer_hit(rT, 0.5), 1500))[:ns(0.12)] * np.exp(-tt(0.12) / 0.03)[:ns(0.12)]
    place(tl, pan(fades(hh, 0.0003, 0.02), float(rT.uniform(-0.6, 0.6))), F(2 * k_), 0.55)
for k_ in range(8):    # rapid tile 'tik-tik' clinks along the diagonal ripple
    place(tl, pan(ceramic(rT, float(2600 + 120 * k_), 0.15), -0.7 + 0.2 * k_), F(1 + 3.6 * k_), 0.35)
for o in (4, 17): place(tl, pan(G.scrape(rT, 0.22), -0.3), F(o), 0.3)        # trowel scrapes
for o in (9, 22): place(tl, pan(ratchet(rT, 0.18, 45, 45, 2200), 0.4), F(o), 0.4)   # ratchet whirs
for o in (6, 14, 25): place(tl, pan(nrm(G.zing(rT, 0.18, 2200, 4200)), 0.5 - 0.3 * (o > 10)), F(o), 0.18)   # zips for the crew
for o in range(0, 30, 4): place(tl, pan(cal_flip(rT), -0.4), F(o + 2), 0.3)   # calendar flips every 4 f
S(fades(tl / np.abs(tl).max(), 0.002, 0.1), F(512), 0.3, 0, "'rebuilds' 512: THE CONSTRUCTION TIME-LAPSE 512-542 (sped-up hammer ticks every 2 f, trowel scrapes, ratchet whirs, rapid tile 'tik-tik' clinks along the ripple, crew zips, calendar flips every 4 f)")
S(zing_up(r_(), 0.3, 2200, 8800, trem=12), F(536), 0.06, 0.2, "'lining' 538: the gleam (a bright glassy shimmer 536-546) ...")
S(tri_synth([(0, 200), (F(8), 300)], F(8), 1500), F(540), 0.04, -0.3, "... + the lamp back to white 540-548 (a warm rising hum)")
S(G.whoosh(F(7), r_(), F(4), 300, 1500, 0.8, 0.05, 0.2), F(541), 0.06, 0.1, "the plate flip 541-548: a 'whup' ...")
D(G.ding(r_(), m2f(91), 1.0, 1.2), F(549), 0.1, 0.1, "... + a ding settled ON 549")
for fr_ in (549, 556, 562): S(cal_flip(r_()), F(fr_), 0.12, -0.35, "'every few days' 549-564: CALENDAR FLIPS ON 549, 556, 562" if fr_ == 549 else None)
D(G.plip(r_()), F(550), 0.1, 0.25, "the last tile 550: a pop")
D(G.switch_click(r_()), F(562), 0.08, 0.25, "the last tile pressed in ON 562 (a satisfying click) ...")
H(add(nrm(ceramic(r_(), 3100, 0.3)), 0.5 * nrm(G.mug_clink(r_()))), F(566), 0.18, 0.25, "... + CLINK 566")
tada = np.zeros(ns(1.2))
for o, d, m in ((0, 0.08, 72), (0.1, 0.45, 77)):
    G._place_mono(tada, add(nrm(brass(m2f(m), d, 0.8, r_(), "horn", scoop=-15)), 0.5 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), o)
K(tada, F(562), 0.13, -0.1, "a bright 'ta-DA' on the last tile 562 (brass + glock, ORIGINAL)")
sp = np.zeros(ns(0.9))
for j, m in enumerate((84, 88, 91, 96)): G._place_mono(sp, celesta(m2f(m), 0.6, r_(), 0.6), j * 0.05)
D(sp, F(566), 0.07, -0.2, "the grin 566: a happy toy-piano sparkle")
H(add(nrm(G.chomp(r_())), 0.6 * nrm(thump(r_(), 140, 55, 1.0, 0.2, 0.05)), 0.5 * nrm(crunch(r_(), 0.2))), F(576), 0.6, 0.1, "THE CHOMP ON 576: a loud crunchy nibble")
wd = 0.47
womp = brass(m2f(43), wd, 0.9, r_(), "tuba", scoop=-45, rel=0.12, fall=-6.0)
wt_ = np.arange(len(womp)) / SR
wah = lambda T: np.interp(T, [0, 0.06, 0.2, 0.5, 0.6], [250, 900, 1100, 300, 200])
womp = shape(womp, lambda T, Fq: 1 / (1 + (np.maximum(Fq[:, None], 1) / wah(T)[None, :]) ** 3), 1024, 128)[:len(womp)]
womp = add(nrm(womp), 0.35 * nrm(lp(sub_bass(m2f(31), wd, 0.8, 0.12, 0.0), 300)))
K(fades(womp, 0.004, 0.1), F(578), 0.32, 0, "THE MEME 578-592: a deflated TUBA 'WOMMMP' (low, slow descending G -> C# with a plunger-mute wah, ORIGINAL)")
bz2 = nrm(G.bzzzt(r_(), F(6)))
bz2 = bz2 * fit(ndimage.uniform_filter1d(np.interp(tt(F(6)), [0, F(1), F(1.5), F(3), F(3.5), F(6)], [0.8, 0.8, 0.2, 0.9, 0.3, 0]), ns(0.006)), len(bz2))
S(fades(bz2, 0.002, 0.02), F(577), 0.03, -0.3, "the lamp's amber flicker 577-583 (bzzt, quiet under the womp)")
D(G.clink(r_(), 4300, 0.1), F(588), 0.04, 0.15, "the eye twitch 588: a tiny 'tink'")
S(G.creak(0.3, r_(), 60, 45, shape_pts=[(0, 0), (0.3, 1), (0.8, 0.7), (1, 0)]), F(584), 0.035, 0.3, "the hat slide 584-593: a soft slow creak")
# 5 THE PICNIC + FOLLOW + THE LOOP (595-686)
S(G.bloop(220, 900, 0.16, 1.0, 0.05, 0.2), F(596), 0.12, 0.2, "the bubble pops 595-600: a round 'pop' ...")
D(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(597), 0.08, -0.35, "... 'follow' 595: the FOLLOW sign 'bloop' ...")
fo = np.zeros(ns(1.3))
for o, d, m in ((0, 0.09, 69), (0.11, 0.09, 72), (0.22, 0.45, 77)):
    G._place_mono(fo, add(nrm(brass(m2f(m), d, 0.8, r_(), "horn", scoop=-15)), 0.5 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), o)
K(fo, F(595) + 0.004, 0.16, -0.2, "... + a bright proud sting (brass + glock 'ta-ta-DAA', A-C-F, ORIGINAL)")
D(G.gulp(r_()), F(600), 0.1, 0.1, "the gulp 600: a cartoon 'glunk'")
for j, fr_ in enumerate((622, 632)): D(wblock(r_(), 900 + 120 * j), F(fr_), 0.06, -0.3, "grin + nod 620-636: two woodblock taps" if j == 0 else None)
for j, fr_ in enumerate((650, 654)): S(poof(r_()), F(fr_), 0.07, -0.4, "THE POOF 650-658: two soft 'pff' puffs" if j == 0 else None)
S(soft_whoosh(r_(), F(22)), F(650), 0.035, 0, "the glide back 650-672: a soft whoosh")
H(add(nrm(G.chomp(r_())), 0.5 * nrm(crunch(r_(), 0.2))), F(666), 0.4, 0.1, "THE BITE ON 666: a crunchy burger chomp ...")
for fr_ in (671, 676, 681): D(lp(add(nrm(crunch(r_(), 0.08)), 0.5 * nrm(G.bloop(260, 200, 0.08, 1.0, 0.03, 0.2))), 4500), F(fr_), 0.04, 0.1, "... + chewing 671-681" if fr_ == 671 else None)
S(tri_synth([(0, 500), (F(8), 900)], F(8), 2500, 0.0, 5.0, trem=16), F(676), 0.04, -0.2, "horror 676-684: a tiny rising tremolo")
D(G.bloop(250, 800, 0.2, 1.0, 0.07, 0.2), F(678), 0.07, 0.25, "the bubble returns 676-684: a soft 'bloop'")
ev(F(672), "THE BUILD INTO THE LOOP 672-686: riser + pad swell + marimba run, landing ON frame 0's HIT + downbeat")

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
ev(F(TOTAL) - 0.001, "THE LOOP 686 -> 0: no fade; the picnic theme + ambience (circular), the run + riser land on frame 0's HIT + downbeat")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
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
for a_, b_, lab_ in [(0, 18, "PICNIC"), (18, 187, "STOMACH"), (187, 288, "WALL"), (288, 332, "PAUSE"), (332, 491, "WARNING"), (491, 576, "REBUILD"), (576, 595, "MEME"), (595, 687, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("SPLASH 68", 68, 74), ("FIZZ 72", 72, 84), ("UH-OH 142", 142, 157), ("BOING 296", 296, 304), ("LAMP 332", 332, 346),
                     ("NIBBLES 384", 384, 398), ("TILES 434", 429, 456), ("TIMELAPSE 512", 512, 542), ("CHOMP 576", 576, 580), ("WOMP 578", 578, 592), ("BITE 666", 666, 670)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
