# Sound for "Earworm" (EarwormShort), Bean Stories: 24.7667 s (743 frames @ 30 fps), 48 kHz stereo, N = 1188800.
# Adapted from glow-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions (vox / sigh / hm / hehe / eek ...) are used. Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/EARWORM_BRIEF.md (AUDIO) + src/videos/earworm/story.ts (BEAT, CUTS, EAR_P = 743 / 6, chewAt,
# jukeAt, POP_F) + ../voice/words.json.
# THE JINGLE ("the earworm"): an original 2-bar toy-pop hook in C (116.3 BPM, one pass = 8 beats = EAR_P = 123.83 frames, 6 passes per
#   loop; beat b onset at round(b * N / 48) samples, rendered into a CIRCULAR buffer so 742 -> 0 is sample-continuous). Square/glock lead,
#   chip-triangle oom-pah bass, pulse 'pah' stabs, a hand-clap on 2 + 4; the last note (B, the leading tone over G) never resolves.
#   Kitchen (full) -> jukebox (thin + boxy + crackle, record skips, THE BIG SKIP 266, the stuck stutter 283-330) -> kitchen (keeps going
#   through the pause, muffles from the CHOMP 407) -> backstage (the singer's kazoo-vowel version, muffled hard 474-490, wobble) -> 490 DIES
#   (tape-stop + pitch sag) -> silence -> creeps back 712-736 (filtered -> open) -> frame 0 downbeat + THE HIT (THE LOOP).
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, limiter, reson)
from instruments import (m2f, glock, pluck, pad, brass, celesta, kazoo, chip, chip_tri)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 743
DUR = TOTAL / FPS; N = 1188800
assert TOTAL * SR // FPS == N == 1188800 and abs(DUR - 743 / 30) < 1e-6 and abs(DUR - 24.7667) < 1e-4 and SR == 48000 and ns(DUR) == N
LOOP_N = 6; EAR_P = TOTAL / LOOP_N; BEAT_P = EAR_P / 8; BPM = 60 * FPS / BEAT_P
NB = 48
def bs(b): return int(round(b * N / NB))       # beat -> sample (sample-exact loop grid)
def bf(b): return b * TOTAL / NB               # beat -> frame
def fr2b(fr): return fr * NB / TOTAL
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261213 + 743)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 103, 330, 444, 593, 743]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "u", "s", "d", "h", "a", "k")  # music (score), THE JINGLE, sfx (room), sfx dry, hits, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, sec_t=None):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t if sec_t is None else sec_t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t if sec_t is None else sec_t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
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

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    """a soft filtered-noise air puff; not a voice"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def fwip(r, d=0.12, up=True):
    return fades(nrm(G.whoosh(d, r, d * 0.45, 500 if up else 3000, 3000 if up else 500, 0.8, 0.03, 0.4)), 0.002, 0.01)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0, inst=None):
    inst = inst or (lambda f, r: glock(f, 0.5, r, 0.6))
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms):
        x = inst(m2f(m), r_()); x = x[:sh.shape[1] - ns(gap * i)]
        place(sh, pan(x, p0 + dp * i), gap * i, g0 * (1 - 0.08 * i))
    return fades(sh, 0.0005, 0.05)
def rubber_creak(r, d=0.35, r0=40, r1=90, scale=1.0):
    x = G.creak(d, r, r0, r1, G.RUBBER, [(0, 0), (0.3, 1), (0.8, 0.7), (1, 0)], rough=0.2, noise=0.02, scale=scale)
    return fades(nrm(x), 0.008, 0.04)
def wood_creak(r, d=0.25, r0=60, r1=110, scale=1.0):
    return fades(nrm(G.creak(d, r, r0, r1, G.WOOD, [(0, 0), (0.3, 1), (1, 0.3)], rough=0.2, noise=0.03, scale=scale)), 0.006, 0.03)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def tink(r, f=4400):
    return fades(G.clink(r, f, 0.15), 0.0003, 0.02)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(300, 4000, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def warm_buzz(r, d=0.9):
    n = ns(d); t = np.arange(n) / SR; ph = phase(np.full(n, 100.0))
    y = lp(sum(np.sin(k * ph + k) / k ** 1.1 for k in range(1, 16)), 2500) * (0.85 + 0.15 * np.sin(TAU * 7 * t))
    return fades(y * np.interp(t, [0, 0.06, 0.4, d], [0, 1, 0.6, 0]), 0.01, 0.05)

# ============================ EARWORM KIT (own synthesis) ============================
def clap(r, vel=1.0):
    """a synth hand-clap: three quick band-noise bursts + a short body tail"""
    n = ns(0.16); t = np.arange(n) / SR; nz = bp(r.standard_normal(n), 900, 5000, 2)
    env = sum(np.exp(-np.maximum(t - d, 0) / 0.003) * (t >= d) for d in (0.0, 0.009, 0.018)) + 0.6 * np.exp(-np.maximum(t - 0.024, 0) / 0.05) * (t >= 0.024)
    return fades(peq(nz * env, 1300, 4, 1.2) * vel, 0.0003, 0.02)
def hit0(r):
    """THE FRAME-0 HIT: a tight kick + a bright 'boing-stab' (springy pluck + glock C chord) + a tiny riser tail (peak < 40 ms)"""
    y = np.zeros((2, ns(0.6)))
    place(y, pan(nrm(thump(r, 175, 48, 1.0, 0.33, 0.07)), 0), 0.0, 1.0)
    cl = np.zeros(ns(0.6))
    for m in (72, 76, 79, 84):
        G._place_mono(cl, add(glock(m2f(m + 12), 0.8, r, 0.55), 0.6 * pluck(m2f(m), 0.9, r, 0.5, 0.7, 0.12)), 0.0)
    cl += 0.5 * fit(nrm(G.boing(r, 330, 0.5)), len(cl))
    cl += 0.5 * hp(r.standard_normal(len(cl)), 5000) * np.exp(-tt(0.6) / 0.004)
    place(y, pan(nrm(cl), -0.05), 0.0, 0.62)
    place(y, pan(nrm(fwip(r, 0.24, True)), 0.0), 0.02, 0.14)
    return fades(y / np.abs(y).max(), 0.0003, 0.1)
def chew_squish(r, pitch=1.0, big=1.0):
    """a juicy cartoon chew 'squish-smack': wet resonant squelch + a lip smack (pitched per chew)"""
    d = 0.26; n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    env = np.interp(t, [0, 0.015, 0.08, d], [0, 1, 0.35, 0])
    imp = G.stick_slip(d, np.linspace(55, 95, 32) * pitch, r, 0.2, env)
    sq = G.resbank(imp, [(600 * pitch, 5, 1.0), (1300 * pitch, 6, 0.6), (2400 * pitch, 7, 0.25)])
    wet = reson(lp(nz, 2600), 900 * pitch, 4) * env
    y = fit(nrm(sq), n) + 0.6 * nrm(wet)
    G._place_mono(y, 0.5 * G.bloop(380 * pitch, 240 * pitch, 0.09, 1.0, 0.025, 0.2), 0.0)
    G._place_mono(y, 0.7 * hp(r.standard_normal(ns(0.012)), 1800) * np.exp(-tt(0.012) / 0.0012), 0.16)
    if big > 1: y = np.tanh(big * nrm(y))
    return fades(nrm(y), 0.001, 0.03)
def stage_thump(r, big=1.0):
    """the stage floor bouncing with the chew: a wooden boom + plank creak"""
    y = fit(nrm(thump(r, 120 + 30 * big, 55, 1.0, 0.3, 0.06 + 0.03 * big)), ns(0.45))
    y += 0.25 * big * fit(wood_creak(r, 0.3, 50, 90, 0.9), ns(0.45))
    y += 0.3 * fit(nrm(G.woodblock(r, 520, 1.0, 0.08)), ns(0.45))
    return fades(nrm(y), 0.0005, 0.06)
def crinkle(r, d=0.45, dens=420):
    """a crinkly foil gum-wrapper unwrap: dense irregular crackle bursts, bright"""
    n = ns(d); t = np.arange(n) / SR
    env = np.clip(smooth_noise(n, r, 14) * 0.6 + 0.6, 0, 1.3) * np.interp(t, [0, 0.03, d * 0.7, d], [0, 1, 0.8, 0])
    c = fit(G.crackle(r, d, dens, (2000, 9000), None, 1.0), n) * env
    c += 0.25 * bp(r.standard_normal(n), 3000, 10000, 1) * env * (0.5 + 0.5 * smooth_noise(n, r, 25))
    return fades(nrm(c), 0.002, 0.02)
def door_creak(r, d=0.4):
    return fades(nrm(add(nrm(G.creak(d, r, 45, 110, G.WOOD, [(0, 0), (0.15, 1), (0.7, 0.8), (1, 0)], rough=0.25, noise=0.03, scale=0.8)),
                         0.4 * nrm(G.rattle(0.12, r, 70)))), 0.004, 0.04)
def choir_pad(ms, d, r):
    """a heavenly 'aah' pad: detuned saws through fixed 'ah' formant peaks (synthesized vowel colour, no voice)"""
    x = pad([m2f(m) for m in ms], d, 0.7, r, att=0.15, rel=0.8, warm=3000, detune=11)
    return np.stack([peq(peq(peq(c, 730, 9, 2.0), 1090, 7, 2.5), 2440, 3, 3) for c in x])
def mmf(r, m=55, d=0.22, cut=600):
    """a squashed muffled 'mmf' (a kazoo hum through gum: heavily low-passed; no voice)"""
    x = kazoo([(0, m - 0.6), (0.05, m), (d, m - 1.2)], d, 0.8, r)
    return fades(lp(lp(x, cut), cut * 1.4), 0.006, 0.04)
def bwomp(r, m=43):
    a = G.mute_tpt(m2f(m + 3), 0.18, 0.8, r, fall=-0.4); b = G.mute_tpt(m2f(m), 0.36, 0.8, r, fall=-1.6)
    return fades(add(a, at(b, 0.19)), 0.003, 0.05)
def groan_synth(r, d=1.0):
    """'hnnng' strain: a buzzy low saw, pitch tensing up, through a narrow nasal band (synth; not a voice)"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, d * 0.8, d], [92, 112, 104]) * (1 + 0.02 * np.sin(TAU * 9 * t) * (t / d))
    ph = phase(f); y = sum(np.sin(k * ph) / k for k in range(1, 30))
    y = peq(bp(y, 200, 2500, 1), 650, 8, 2.5)
    return fades(np.tanh(1.3 * nrm(y)) * np.interp(t, [0, 0.1, d - 0.15, d], [0, 1, 1, 0]), 0.01, 0.04)
def bubble_pop(r, small=False):
    if small:
        return fades(add(nrm(G.bloop(500, 1500, 0.07, 1.0, 0.02, 0.1)), 0.6 * fit(hp(r.standard_normal(ns(0.01)), 2500) * np.exp(-tt(0.01) / 0.001), ns(0.07))), 0.0005, 0.03)
    return fades(add(nrm(G.big_pop(r)) * 0.9, 0.5 * nrm(G.splat(r))), 0.0003, 0.08)
def scratch_from(src, r, d=0.45):
    return fades(nrm(G.record_scratch(r, nrm(src), d)), 0.002, 0.02)

# ============================ THE JINGLE (ORIGINAL; C major; 2 bars = 8 beats) ============================
# (beat offset, midi, length in beats) -- bar 1: E G C' B G | A A G E F ; bar 2: D E F G C' | B A G  B (unresolved leading tone)
MEL = [(0.0, 76, 0.5), (0.5, 79, 0.5), (1.0, 84, 0.25), (1.25, 83, 0.25), (1.5, 79, 0.5),
       (2.0, 81, 0.5), (2.5, 81, 0.25), (2.75, 79, 0.25), (3.0, 76, 0.5), (3.5, 77, 0.5),
       (4.0, 74, 0.5), (4.5, 76, 0.25), (4.75, 77, 0.25), (5.0, 79, 0.5), (5.5, 84, 0.5),
       (6.0, 83, 0.25), (6.25, 81, 0.25), (6.5, 79, 0.5), (7.0, 83, 0.9)]
CH = [(0, 48, (64, 67, 72)), (2, 45, (64, 69, 72)), (4, 41, (65, 69, 72)), (6, 43, (62, 67, 71))]  # C | Am | F | G
BEAT_SEC = N / NB / SR
def chord_at(o): return [c for c in CH if c[0] <= o][-1]
def events(o0, o1):
    """the jingle's events with pass-beat offset in [o0, o1): (offset, layer, midi or chord, len_beats)"""
    E = [(o, "lead", m, L) for o, m, L in MEL if o0 <= o < o1]
    for b in range(8):
        _, root, ch = chord_at(b)
        if b % 2 == 0:
            if o0 <= b < o1: E.append((b, "bass", root, 0.8))
            if o0 <= b + 0.5 < o1: E.append((b + 0.5, "pah2", ch, 0.2))
        elif o0 <= b < o1:
            E.append((b, "pah", ch, 0.35)); E.append((b, "clap", None, 0))
    return E
def voice(layer, x, L, var, r, wob=0.0):
    d = L * BEAT_SEC
    if layer == "lead":
        f = m2f(x)
        if var == "singer":
            if wob > 0:
                tw = np.linspace(0, d * 1.05, 24); pts = [(float(a), x + wob * np.sin(TAU * 5.5 * a + 1) - (0.5 if a < 0.04 else 0)) for a in tw]
            else:
                pts = [(0, x - 0.5), (0.04, x), (d * 1.05, x)]
            y = 0.8 * nrm(kazoo(pts, d * 1.05, 0.8, r, 5.0))
            return add(y, 0.25 * nrm(celesta(f, 0.7, r, d + 0.3)))
        sq = chip(f, d * 0.92, 0.6, 0.25, 0.002, 0.03, vib=8.0, decay=0.18, sus=0.55)
        gl = glock(f * 2 if var == "juke" else f, 0.7, r, 0.7)
        return add(0.55 * nrm(sq), 0.6 * nrm(gl), 0.25 * nrm(celesta(f, 0.6, r, 0.5)))
    if layer == "bass":
        y = nrm(chip_tri(m2f(x), d * 0.7, 0.8))
        if var == "singer": y = add(nrm(pluck(m2f(x), 0.9, r, 0.6, 0.3, 0.2)), 0.6 * y)
        return nrm(y)
    if layer in ("pah", "pah2"):
        y = sum(fit(chip(m2f(c), d, 0.5, 0.5, 0.002, 0.02, decay=0.05, sus=0.3), ns(d + 0.05)) for c in x)
        return nrm(y) * (1.0 if layer == "pah" else 0.55)
    return nrm(clap(r))
LAYER_G = {"kitchen": {"lead": 0.50, "bass": 0.42, "pah": 0.16, "pah2": 0.16, "clap": 0.20},
           "juke": {"lead": 0.55, "bass": 0.0, "pah": 0.12, "pah2": 0.0, "clap": 0.16},
           "singer": {"lead": 0.55, "bass": 0.38, "pah": 0.10, "pah2": 0.08, "clap": 0.10}}
LAYER_P = {"lead": 0.08, "bass": 0.0, "pah": -0.3, "pah2": 0.3, "clap": -0.15}
def cadd(buf, x, i0):
    """circular add of (2, n) x into (2, N) buf at sample i0"""
    n = x.shape[1]; i0 %= N; e = min(N, i0 + n)
    buf[:, i0:e] += x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += x[:, e - i0:]
def render(var, b0, b1, wob_fn=None, shift=0, buf=None):
    """render jingle events whose absolute beat (8p + offset) is in [b0, b1) with timbre `var` into a circular (2, N) buffer"""
    buf = np.zeros((2, N)) if buf is None else buf
    for p in range(int(np.floor(b0 / 8)) - 1, int(np.ceil(b1 / 8)) + 1):
        for o, layer, x, L in events(0, 8):
            Bb = 8 * p + o
            if not (b0 <= Bb < b1): continue
            g = LAYER_G[var][layer]
            if g <= 0: continue
            y = voice(layer, x, L, var, r_(), wob_fn(bf(Bb)) if wob_fn else 0.0)
            cadd(buf, pan(y, LAYER_P[layer]) * g, bs(Bb) + shift)
    return buf
def tv_lp(x, fc_of_t, slope=4.0):
    """time-varying low-pass via STFT: fc_of_t(T seconds) -> Hz"""
    g = lambda T, Fq: 1.0 / np.sqrt(1 + (np.maximum(Fq[:, None], 1) / fc_of_t(T)[None, :]) ** slope)
    return np.stack([shape(c, g, 2048, 256) for c in x])
def tv_hp(x, fc_of_t, slope=4.0):
    g = lambda T, Fq: 1.0 / np.sqrt(1 + (fc_of_t(T)[None, :] / np.maximum(Fq[:, None], 1)) ** slope)
    return np.stack([shape(c, g, 2048, 256) for c in x])

tN = np.arange(N) / SR; FR = tN * FPS
# --- kitchen version (shot 1, shot 3, the creep-back): grid notes, circular
JK = render("kitchen", fr2b(-2), fr2b(103))
render("kitchen", fr2b(318), fr2b(444), buf=JK)
render("kitchen", fr2b(696), fr2b(743), buf=JK)
for o, m_, L in MEL:  # 'head?' 32: an octave glock doubling for one bar (beats 2-6 of pass 0)
    if 2 <= o < 6: cadd(JK, pan(nrm(glock(m2f(m_ + 12), 0.7, r_(), 0.6)), -0.25) * 0.22, bs(o))
# muffled by the gum from the CHOMP 407 (2.4 kHz by 437); the creep back 712-736 filtered 350 Hz -> open
fcK = lambda T: np.interp(T * FPS, [0, 405, 437, 600, 712, 726, 738, 743], [20000, 20000, 2400, 2400, 350, 2500, 20000, 20000])
JK = tv_lp(JK, fcK)
gJK = np.interp(FR, [0, 30, 33, 56, 64, 103, 330, 335, 352, 360, 405, 437, 444, 700, 712, 736, 743],
                [1, 1, 1.35, 1.25, 1, 1, 1.25, 1.25, 1.25, 1.0, 1.0, 0.8, 0.8, 0.0, 0.0, 1.0, 1.0])
JK = JK * gJK[None, :]
ev(0, "MUSIC: THE JINGLE (original, C major, 116.3 BPM, 2 bars = EAR_P; square+glock lead, chip oom-pah bass, pulse 'pah', clap on 2 + 4) "
      "ON its downbeat at frame 0, already looping")
ev(F(32), "MUSIC: 'head?' 32: the jingle swells one bar (+ an octave glock doubling)")

# --- jukebox version (shot 2): thin, boxy, crackly; record skips; THE BIG SKIP 266; the stutter 283-330
JJ = render("juke", fr2b(96), fr2b(266))
seg = 2 * BEAT_P; jumps = [266 - 4 * seg + n * seg for n in range(0, 4)]  # 142.2, 173.1, 204.1, 235.0 (story jukeAt.jump)
h = bs(0.5); xf = ns(0.004)
for fj in jumps:  # a tiny record skip: the last half-beat repeats (crossfaded 4 ms)
    s0 = ns(F(fj)); src = JJ[:, s0 - h:s0].copy()
    w = np.ones(h); w[:xf] = np.linspace(0, 1, xf); w[-xf:] = np.linspace(1, 0, xf)
    JJ[:, s0:s0 + h] = JJ[:, s0:s0 + h] * (1 - w)[None, :] + src * w[None, :]
s266 = ns(F(266)); keep = JJ[:, s266 - ns(0.6):s266].copy()
JJ[:, s266:s266 + xf] *= np.linspace(1, 0, xf)[None, :]; JJ[:, s266 + xf:] = 0
# after the scratch-back the phrase 'restarts' on its last bar so the unresolved B lands ON 'finish' 283 ...
tail = render("juke", 6, 7, shift=ns(F(283)) - bs(7))
s283 = ns(F(283)); tail[:, :ns(F(267))] = 0
tail[:, s283 - xf:s283] *= np.linspace(1, 0, xf)[None, :]; tail[:, s283:] = 0
JJ += tail
# ... and STUTTERS on it: a stuck-record 4-repeat on the 2 Hz flash rhythm (283 / 298 / 313 / 328)
bnote = render("juke", 7, 8, shift=-bs(7))[:, :ns(0.40)]
for k, fr_ in enumerate((283, 298, 313, 328)):
    L_ = ns(0.40) if k < 3 else ns(F(330 - 328)) - ns(0.002)
    place(JJ, fades(bnote[:, :L_], 0.002, 0.008), F(fr_), 1.0 - 0.06 * k)
JJ = np.stack([peq(peq(bp(c, 380, 4500, 2), 1200, 6, 1.0), 2500, -4, 1.0) for c in JJ])
JJ = tv_hp(JJ, lambda T: np.interp(T * FPS, [0, 125, 128, 141, 145, 743], [20, 20, 1100, 1100, 20, 20]))  # 'tiny piece' thins the rest
i0, i1 = ns(F(100)), ns(F(332))
crk = fit(G.crackle(r_(), F(232), 38, (1500, 7000), None, 1.0), i1 - i0)
JJ[:, i0:i1] += 0.012 * pan(nrm(crk), 0.1) + 0.002 * np.stack([lp(colored(i1 - i0, r_(), 0.5), 6000)] * 2)
JJ *= 1.15 * np.interp(FR, [0, 266, 283, 743], [1.0, 1.0, 1.15, 1.15])[None, :]
ev(F(103), "MUSIC: HARD CUT 103: the jingle out of the jukebox speaker (thinner: no bass, boxy band-pass EQ + vinyl crackle)")
ev(F(127), "MUSIC: 'tiny piece' 127-143: the rest of the music thins (high-pass) for a beat")
ev(F(142), "MUSIC: the needle jump-backs 142 / 173 / 204 / 235: tiny record skips (click + the last half-beat repeats)")
ev(F(266), "MUSIC: 'loop' 266: THE BIG RECORD SKIP (needle skip / scratch-back; the phrase restarts on its last bar)")
ev(F(283), "MUSIC: 'can't finish' 283: the jingle STUTTERS on its unresolved last note (B), 4 repeats at 2 Hz (283/298/313/328)")
ev(F(330), "MUSIC: HARD CUT 330 (in the pause): the kitchen jingle keeps going on the grid as if nothing happened, LOUDER in the gap")
ev(F(407), "MUSIC: 'gum' 407: the jingle starts to LOW-PASS (muffled by the gum; 2.4 kHz by 437)")

# --- the singer's version (shot 4): kazoo-vowel crooner lead + stage reverb; muffled hard 474-490 + pitch wobble; DIES at 490
wobf = lambda fr_: float(np.interp(fr_, [440, 474, 489], [0.05, 0.05, 0.7]))
JS = render("singer", fr2b(436), fr2b(490), wob_fn=wobf)
JS = tv_lp(JS, lambda T: np.interp(T * FPS, [0, 444, 474, 490, 743], [2600, 2600, 2400, 380, 380]))
JS = JS + 0.22 * convolve_st(JS, make_ir(1.2, 91, pre=0.02, hf=0.7))
# 490 'blocks': tape-stop (rate 1 -> 0 over 0.3 s: the pitch sags), then nothing
s490 = ns(F(490)); Ld = ns(0.34)
rate = np.clip(1 - (np.arange(Ld) / ns(0.30)), 0, 1) ** 1.3
pos = np.minimum(s490 + np.cumsum(rate), N - 2); ii = pos.astype(int); frc = pos - ii
ts = np.stack([c[ii] * (1 - frc) + c[ii + 1] * frc for c in JS]) * np.interp(np.arange(Ld), [0, Ld * 0.6, Ld], [1, 0.6, 0])[None, :]
JS[:, s490:] = 0; JS[:, s490:s490 + Ld] = lp(ts, 1200)
JS *= 2.2 * np.interp(FR, [0, 444, 474, 489, 743], [1.0, 1.0, 1.0, 0.9, 0.9])[None, :]
ev(F(444), "MUSIC: HARD CUT 444 BACKSTAGE: the singer's version (kazoo-vowel crooner lead + stage reverb; on the grid)")
ev(F(474), "MUSIC: 'chewing' 474-490: the jingle muffled HARD (low-pass sweep 2.4k -> 380 Hz + a growing pitch wobble)")
ev(F(490), "MUSIC: 'blocks' 490: THE JINGLE DIES: a tape-stop wow + pitch sag over 0.3 s; then NO jingle")
JALL = {0: JK, 1: JJ, 2: JK, 3: JS, 4: JK}
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "u")], JALL[i][:, a_:b_], 0.0, 1.0)
ev(F(712), "MUSIC: THE JINGLE CREEPS BACK 712-736 (filtered 350 Hz -> open, level 0 -> 1, on the grid) -> full, ON its downbeat, at frame 0 (THE LOOP)")

# ---- the other music cues (score; NOT the jingle)
M(choir_pad((60, 64, 67, 72, 76), 1.3, r_()), F(352), 0.05, 0, "'Now' 352: THE TURN: a warm swell: heavenly 'aah' vowel-pad (synth, no voice) + C maj7 pad")
M(pad([m2f(m) for m in (48, 55, 64, 67, 71)], 1.2, 0.6, r_(), att=0.08, rel=0.9, warm=1600, detune=7), F(352), 0.04, 0)
for j, (o, m, dl) in enumerate(((0, 79, 0.16), (0.18, 84, 0.16), (0.36, 88, 0.5))):
    K(pan(add(nrm(brass(m2f(m - 12), dl, 0.8, r_(), "horn", scoop=-15)), 0.5 * nrm(glock(m2f(m), 0.7, r_(), 0.8))), 0.1), F(653) + o, 0.45, 0,
      "'follow' 653: a bright proud 'ta-da-DAA' sting (brass + glock; NOT the jingle)" if j == 0 else None)
M(pad([m2f(m) for m in (60, 64, 67, 72)], 1.1, 0.5, r_(), att=0.05, rel=0.6, warm=1800, detune=8), F(653.5), 0.035, 0)

# ============================ BEDS (ambience) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(743)
rt = norm2(G.room_tone(nB / SR, ra))
birds = fit(G.bird_chirps(nB / SR, ra, 0.10, "blackbird"), nB)
fridge = fit(G.fridge_hum(nB / SR, ra), nB)
kitchen = circ(0.6 * rt + 0.045 * pan(lp(nrm(birds), 4000), -0.6) + 0.10 * pan(nrm(fridge), 0.4), XL)
juke_room = 0.5 * np.stack([lp(c, 500) for c in rt[:, :N]]) + 0.05 * pan(nrm(lp(np.sin(TAU * 120 * tN) + 0.3 * np.sin(TAU * 240 * tN), 600)), 0.3)
stage_bed = 0.55 * np.stack([lp(c, 900) for c in rt[:, :N]])
gk = np.interp(FR, [0, 102.9, 103, 329.9, 330, 443.9, 444, 592.9, 593, 743], [1, 1, 0, 0, 1, 1, 0, 0, 0.75, 1])
gj = np.interp(FR, [0, 102.9, 103, 329.9, 330, 743], [0, 0, 1, 1, 0, 0])
gs_ = np.interp(FR, [0, 443.9, 444, 490, 500, 592.9, 593, 743], [0, 0, 1, 1, 0.6, 0.6, 0, 0])
amb = kitchen * gk[None, :] + juke_room * gj[None, :] + stage_bed * gs_[None, :]
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the kitchen bed: soft room tone, a far bird, a fridge hum (CIRCULAR 742 -> 0)")
ev(F(103), "AMB: the jukebox room: low room tone + a faint neon hum (+ the record crackle in the music)")
ev(F(444), "AMB: backstage: a soft stage room tone (near-quiet after the splat)")

# ============================ SFX ============================
# 1 THE HOOK (0-102)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: tight kick + boing-stab (springy pluck + glock C chord) + tiny riser tail (peak < 40 ms), ON the jingle downbeat")
tw = [b for b in range(NB) if b % 2 == 0 and (bf(b) < 56 or 330 <= bf(b) < 352 or bf(b) >= 712)]
for j, b in enumerate(tw):
    D(tik(r_(), 3000, 1.0), F(bf(b)) + 0.004, 0.035, 0.25, "the eye-twitch 'tik' on every 2nd beat (0-55, 330-351, 712-742)" if j == 0 else None)
D(G.boing(r_(), 210, 0.7), F(32), 0.16, 0.0, "'head?' 32: a comic 'sproing' ...")
S(G.rattle(0.18, r_(), 60, np.exp(-np.linspace(0, 4, ns(0.18)))), F(32.5), 0.06, 0.1, "... + the head-judder rattle")
D(G.ding(r_(), m2f(91), 1.0, 1.2), F(58), 0.11, 0.2, "'Try this' 58: a bright idea 'ding!' on the point")
S(riser(r_(), F(18)), F(85), 0.07, 0, "the push into his head 85-103: a rising whoosh ...")
S(G.rev_cymbal(r_(), F(14)), F(89), 0.05, 0, "... + a reverse cymbal into the cut")
# 2 THE JUKEBOX (103-329)
nd = add(nrm(thump(r_(), 300, 120, 1.0, 0.06, 0.01)), 0.6 * nrm(G.crackle(r_(), 0.25, 160, (1500, 6000), [(0, 1), (1, 0)], 1.0)))
D(nd, F(103) + 0.004, 0.10, 0.15, "HARD CUT 103: the record's needle drop (thunk + crackle)")
S(sparkle([96, 100, 103, 108, 112], 0.035, -0.2, 0.1, 0.6), F(127), 0.07, 0.1, "'tiny piece' 127: a bright glint shimmer as THE SLICE lights")
for j, fj in enumerate(jumps):
    D(add(nrm(tik(r_(), 1800)), 0.6 * nrm(G.crackle(r_(), 0.05, 400, (1500, 6000), None, 1.0))), F(fj), 0.07, 0.15,
      "the tonearm's tiny record-skip clicks (142 / 173 / 204 / 235)" if j == 0 else None)
S(G.whoosh(F(26), r_(), F(14), 250, 1300, 0.9, 0.25, 0.2), F(150), 0.035, 0, "the glide: a soft whoosh (150-176)")
clunk = np.zeros(ns(0.7))
G._place_mono(clunk, nrm(G.switch_click(r_())), 0.0)
G._place_mono(clunk, nrm(add(nrm(G.clank(r_(), 480)), 0.9 * nrm(thump(r_(), 170, 60, 1.0, 0.25, 0.05)))), 0.03)
H(np.tanh(1.4 * nrm(clunk)), F(178.5), 0.75, 0.2, "'repeat' 179: THE NEEDLE-SKIP 'CLUNK' as the REPEAT cap sinks + sticks ...")
D(G.bzzzt(r_(), 0.35), F(180), 0.06, 0.25, "... + a neon 'bzzt' as it lights")
D(add(nrm(tik(r_(), 1500)), 0.7 * nrm(G.crackle(r_(), 0.06, 500, (1500, 6000), None, 1.0))), F(179), 0.08, 0.1, "... + a needle-skip click on 'repeat'")
for j, fr_ in enumerate((216, 227, 238)):
    S(rubber_creak(r_(), 0.3, 35, 80), F(fr_), 0.09, -0.2, "the WORKER's heave 215-247: strained rubbery creaks ..." if j == 0 else None)
    S(G.rattle(0.12, r_(), 90), F(fr_ + 4), 0.04, -0.15, "... + the cap rattling" if j == 0 else None)
S(groan_synth(r_(), 1.0), F(217), 0.06, -0.2, "... + a 'hnnng' synth groan (buzzy saw, no voice)")
D(add(nrm(G.bloop(180, 90, 0.2, 1.0, 0.06, 0.3)), 0.7 * nrm(thump(r_(), 150, 70, 1.0, 0.2, 0.05))), F(247), 0.14, -0.2, "his tumble 247: a bonk ...")
for j, o in enumerate((0.10, 0.28, 0.46, 0.64)):
    S(G.slide_whistle(r_(), [(0, 2600), (0.05, 3300), (0.09, 2900)], 0.1), F(249) + o, 0.03, -0.3 + 0.2 * (j % 2), "... + dizzy 'tweet-tweets'" if j == 0 else None)
H(scratch_from(keep.mean(0), r_(), 0.36), F(265.6), 0.55, 0.1, "'loop' 266: THE BIG RECORD SKIP: a scratch-back of the jingle itself")
for j, fr_ in enumerate((283, 313)):
    S(bwomp(r_(), 43), F(fr_), 0.09, 0.2, "'finish' 283: a sad 'bwomp' alarm on the red flash (283, 313)" if j == 0 else None)
S(add(nrm(G.slide_whistle(r_(), [(0, 900), (0.05, 940), (0.5, 260)], 0.52)), 0.5 * nrm(fit(breath(r_(), 0.5, 2500, 600, False, 0.02), ns(0.52)))),
  F(290), 0.06, -0.25, "the worker flops 290: a deflating 'pfff'")
# 3 THE TURN + THE GUM (330-443)
S(add(nrm(G.mute_tpt(m2f(46), 0.12, 0.7, r_())), at(0.8 * nrm(G.mute_tpt(m2f(41), 0.22, 0.7, r_(), fall=-1.0)), 0.13)), F(337), 0.05, -0.1,
  "the pause 337: an annoyed 'hmph' (two-note muted horn, no voice)")
H(door_creak(r_(), 0.42), F(351.5), 0.55, 0.35, "'Now' 352: THE TURN: THE PANTRY DOOR CREAK (yanked: woody creak + rattle) ...")
S(warm_buzz(r_(), 1.4), F(353), 0.07, 0.35, "... + the warm bulb hum as the golden flood pours out")
S(sparkle([93, 96, 100, 105, 108], 0.06, 0.4, -0.08, 0.6), F(358), 0.06, 0.35, "the gum pack's treasure 'twinkle' (358-366)")
S(crinkle(r_(), 0.35, 180), F(363), 0.05, 0.3, "the grab 362-376: a crinkly pack rustle")
for j, fr_ in enumerate((384, 386, 388)):
    D(G.rattle(0.05, r_(), 160), F(fr_), 0.08, 0.25, "THE SHAKE 384-390: pellet rattle 'chk-chk-chk'" if j == 0 else None)
D(bubble_pop(r_(), True), F(390), 0.08, 0.25, "the pellet 'pop' out 390 ...")
S(G.boing(r_(), 520, 0.35), F(391), 0.04, 0.1, "... + a little 'boing' arc")
D(crinkle(r_(), 0.3, 520), F(395), 0.10, 0.15, "THE GUM UNWRAP CRINKLE (395-404, on 'chew' 399) ...")
D(add(nrm(G.gulp(r_(), 0.7)) * 0.7, fit(nrm(bubble_pop(r_(), True)), ns(0.5))), F(399), 0.10, 0, "... + the catch 'gulp-pop' 399")
H(G.chomp(r_()), F(406.8), 0.8, 0, "'gum' 407: THE CHOMP (big crunchy bite) ...")
S(G.boing(r_(), 700, 0.6), F(408), 0.05, -0.2, "... + the notes' flinch 'wobble-boing'")
# chews: one per beat where chewAt.jaw peaks (beat + 0.5); shot 3 after the CHOMP, shot 4 all through (BIG from 474), shot 5 one per 2 beats
chews3 = [bf(b + 0.5) for b in range(NB) if 412 < bf(b + 0.5) < 444]
chews4 = [bf(b + 0.5) for b in range(NB) if 444 <= bf(b + 0.5) < 593]
chews5 = [bf(2 * k + 1) for k in range(24) if 593 <= bf(2 * k + 1) < 743]
def on5(fr_):
    blow = np.clip((fr_ - 598) / 4, 0, 1) * (1 - np.clip((fr_ - 620) / 5, 0, 1)); stop = np.clip((fr_ - 708) / 14, 0, 1)
    return (1 - blow) * (1 - stop)
for j, fr_ in enumerate(chews3):
    D(chew_squish(r_(), 1.0 + 0.06 * (j % 3)), F(fr_ - 1.5), 0.10, 0.0, ("chewing squishes ON every chew (chewAt jaw peaks): shot 3 " + ", ".join(f"{c:.0f}" for c in chews3)) if j == 0 else None)
for j, fr_ in enumerate(chews4):
    big = 0.35 + 0.65 * float(np.clip((fr_ - 472) / 4, 0, 1))
    D(chew_squish(r_(), 0.9 + 0.07 * (j % 3), 1.0 + big), F(fr_ - 1.5), 0.08 + 0.06 * big, 0.0,
      ("shot 4 chews (squish + the stage 'thump' + creak; BIG from 474): " + ", ".join(f"{c:.0f}" for c in chews4)) if j == 0 else None)
    S(stage_thump(r_(), big), F(fr_ - 0.5), 0.06 + 0.12 * big, 0.0)
c5 = [c for c in chews5 if on5(c) >= 0.3]
for j, fr_ in enumerate(c5):
    D(chew_squish(r_(), 0.8 + 0.05 * (j % 2), 1.0), F(fr_ - 2), 0.13 * on5(fr_), 0.1 * (-1) ** j,
      ("shot 5 slow SMUG chew squishes (one per 2 beats; paused 598-620 for the bubble, stopped 708-722): " + ", ".join(f"{c:.0f}" for c in c5)) if j == 0 else None)
# 4 BACKSTAGE (444-592)
S(G.slide_whistle(r_(), [(0, 2100), (0.17, 600)], 0.18), F(481), 0.06, -0.2, "the gum blob falling 481: a descending 'fwee' ...")
for j, fr_ in enumerate((486, 488.5)):
    D(G.bloop(220, 420, 0.12, 1.0, 0.04, 0.2), F(fr_), 0.09, -0.1, "... + its hops 486 'bloop bloop'" if j == 0 else None)
H(add(nrm(G.splat(r_())), 0.7 * fit(nrm(G.splort(r_(), 0.45)), ns(0.9))), F(489.8), 0.9, 0.0, "'blocks' 490: THE GUM SPLAT on the mic ('GLOOP') ...")
D(mmf(r_(), 55, 0.24, 500), F(490.5), 0.12, 0, "... + a squashed muffled 'mmf' (with the jingle's tape-stop)")
for j, fr_ in enumerate((492, 495, 498, 501, 504)):
    S(lp(bubble_pop(r_(), True), 2500), F(fr_), 0.035 * (1 - 0.12 * j), 0.2 * (-1) ** j, "the last notes fizzle 490-505 (tiny wet pops)" if j == 0 else None)
for j, fr_ in enumerate((500, 507, 516, 523)):
    D(mmf(r_(), 57 - (j % 2) * 2, 0.15, 450), F(fr_), 0.08, 0, "the singer's muffled tug 'mmf-mmf' (495-526) ..." if j == 0 else None)
    S(rubber_creak(r_(), 0.28, 30, 70, 1.1), F(fr_ - 1), 0.07, 0.1, "... + rubbery stretch creaks" if j == 0 else None)
S(G.whoosh(0.35, r_(), 0.12, 400, 3800, 0.8, 0.12, 0.4), F(537), 0.12, 0.5, "'secretly' 538: the curtain WHIPS open (fabric swoosh ...")
S(G.rattle(0.22, r_(), 140, np.exp(-np.linspace(0, 3, ns(0.22)))), F(539), 0.05, 0.5, "... + rail rattle)")
for j, (o, m, dl) in enumerate(((0.0, 62, 0.14), (0.16, 67, 0.4))):
    K(add(nrm(brass(m2f(m - 12), dl, 0.9, r_(), "horn", scoop=-10)), 0.5 * nrm(brass(m2f(m - 5), dl, 0.8, r_(), "horn", scoop=-10))),
      F(540) + o, 0.6, 0, "... + a 'caught!' sting (two-note brass 'da-DUM')" if j == 0 else None)
D(mmf(r_(), 60, 0.2, 700), F(552), 0.10, 0, "'sings' 552: one muffled note into the gummed mic ...")
D(G.squeak(r_(), 600, 1500, F(6), 1.0, 30), F(552.5), 0.07, 0, "... -> a rubbery bubble-inflate squeak ...")
D(bubble_pop(r_(), False), F(558), 0.11, 0, "... -> POP 558")
S(bwomp(r_(), 46), F(566), 0.06, 0, "the shrug: a little 'womp-womp'")
# 5 THE MEME (593-652) + FOLLOW + THE LOOP (653-742)
scr_src = np.zeros(ns(1.2))
for m in (60, 64, 67, 72, 76): G._place_mono(scr_src, pluck(m2f(m), 0.8, r_(), 1.0, 0.6, 0.15), 0.0)
scr_src += 0.5 * fit(JK[:, ns(F(330)):ns(F(330)) + ns(1.2)].mean(0), ns(1.2)) / (np.abs(JK).max() + 1e-9)
H(scratch_from(scr_src, r_(), 0.45), F(593) + 0.002, 0.95, 0, "HARD CUT on 'No' 593: THE RECORD SCRATCH (a big vinyl scratch-stop); then SILENCE apart from smug chewing + the bubble")
for j, fr_ in enumerate((596, 599, 602, 605, 608, 611, 615)):
    D(G.plip(r_()) if j % 2 else bubble_pop(r_(), True), F(fr_), 0.035, 0.35 * (-1) ** j, "the soap-bubble note 'plip' pops on POP_F 596-615" if j == 0 else None)
D(G.balloon_stretch(F(18), r_()), F(600), 0.06, 0.05, "THE BUBBLE INFLATES 600-618 (rubbery stretch squeak) ...")
H(bubble_pop(r_(), False), F(618.8), 0.7, 0, "... + THE BUBBLE POP on 'song' 619 (a loud wet POP)")
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(658), 0.06, 0.3, "the FOLLOW sign 'bloop' (658) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(660), 0.035, 0.3, "... + sparkle (658-666)")
D(tink(r_(), 4800), F(693), 0.07, -0.2, "the wink 'tink' (693)")
for j, fr_ in enumerate((700, 703.5)):
    S(poof(r_()), F(fr_), 0.06, (0.35, 0.15)[j], "THE POOF: two soft 'pff' puffs (700, 703.5)" if j == 0 else None)
S(G.creak(0.4, r_(), 30, 55, G.WOOD, [(0, 0), (0.2, 1), (1, 0.4)], rough=0.2, noise=0.02, scale=0.8), F(700), 0.05, 0.4, "the pantry door swings shut: a slow creak ...")
D(add(nrm(thump(r_(), 160, 80, 1.0, 0.15, 0.03)), 0.4 * fit(nrm(G.woodblock(r_(), 700, 1.0, 0.05)), ns(0.15))), F(712), 0.10, 0.4, "... + a soft 'thup' (712)")
S(riser(r_(), F(31)), F(712), 0.06, 0, "the loop build 712-742: a rising whoosh landing ON frame 0's HIT + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.04), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.07), "k": (make_ir(0.8, 71, pre=0.01, hf=0.8), 0.10)}
STAGE_IR = (make_ir(1.0, 13, pre=0.015, hf=0.6), 0.16); JUKE_IR = (make_ir(0.35, 23, pre=0.004, hf=0.5), 0.10)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = (STAGE_IR if CUTS[i] == 444 else JUKE_IR if CUTS[i] == 103 else IR.get(k)) if k in "sdm" else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 742 -> 0: no fade; the jingle (circular, on the grid), kitchen bed and riser land on frame 0's HIT + downbeat")
BUS["m"] = BUS["m"] + BUS["u"]
# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -17.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 2.5)); AMB_T = float(os.environ.get("AMB_T", -35.0))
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
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(momentary(BUS["h"], 0.1).max())) / 20)
sting = BUS["k"] * 10 ** ((float(mv0.max()) + STING_REL - float(momentary(BUS["k"], 0.1).max())) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-9.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-3.0 * duck) / 20), 4.0)
m, s, a, hm, mk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"])
hm = hm + mk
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
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 103, "HOOK"), (103, 330, "JUKEBOX"), (297, 352, "PAUSE"), (330, 444, "TURN"), (444, 593, "BACKSTAGE"), (593, 653, "MEME"), (653, 743, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:10s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("CLUNK 179", 178, 186), ("SKIP 266", 265, 272), ("DOOR 352", 351, 360), ("CHOMP 407", 406, 414), ("SPLAT 490", 489, 496), ("SCRATCH 593", 593, 600), ("POP 619", 618, 624)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "hit/sting momentary", round(float(mh[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
