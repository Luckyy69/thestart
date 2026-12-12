# Sound for "Foot Six" (SixShort), Bean Stories: 25.1 s (753 frames @ 30 fps), 48 kHz stereo, N = 1204800.
# Adapted from smell-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions (vox / hehe / hm / oof ...) are used: the puppeteer's "heh" is a two-note bassoon synth. Melodies are original
# (G major theme, a G major music-box waltz in the brain).
# Cues keyed off /home/user/lookmatch/SIX_BRIEF.md (AUDIO) + src/videos/six/story.ts (BEAT, CUTS, RING_P = 753 / 17) + ../voice/words.json.
# THE CONCEPT: "A CHEEKY PARTY TRICK + A CREAKY PUPPET THEATRE IN YOUR HEAD".
#   (1) THE CIRCLE MOTIF: a continuous cyc-locked "whirr-swish" bed (one swish per foot circle = RING_P 44.29 frames, autopanned round the
#       circle): CW = a rising swish, after the switch REVERSED (falling); the six = a glassy sine "tinkle-glide" + a "plink".
#   (2) An own bouncy theme in G (bar = one foot circle = RING_P, eighth = RING_P / 8, 8 bars): pizzicato bass, brushed groove, marimba lead,
#       offbeat pluck chords, a woodblock tick on every circle downbeat. It wobbles seasick as the foot struggles; a music-box puppet waltz in
#       the brain; a golden bloom after the turn; a light smug reprise; the warm FOLLOW reprise (origin 9 * RING_P: bar 7, the pickup, lands
#       on 753 == frame 0 = bar 0: THE LOOP).
# Hard cuts = per-section buffers with 4 ms ramps.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, limiter)
from instruments import (m2f, glock, pluck, pad, bassoon, brass, sub_bass, timpani, brush, vibes, cello, fm_bell, organ, musicbox, celesta)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 753
DUR = TOTAL / FPS; N = 1204800
assert N == ns(DUR) and SR == 48000 and abs(DUR - 25.1) < 1e-3 and TOTAL * SR // FPS == N == 1204800
LOOP_N = 17; RING_P = TOTAL / LOOP_N
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261211 + 753)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 346, 448, 662, 753]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "u", "s", "d", "h", "a", "k")  # music (gated), music (ungated), sfx (room), sfx dry, hits, ambience, stingers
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
def M(x, t, g=1.0, p=0.0, name=None, sec_t=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False, sec_t=sec_t)
def U(x, t, g=1.0, p=0.0, name=None): put("u", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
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
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def tink(r, f=4400):
    return fades(G.clink(r, f, 0.15), 0.0003, 0.02)
def footsteps(r, frames, g0=1.0):
    y = np.zeros(ns(F(frames[-1] - frames[0]) + 0.4))
    for j, fr_ in enumerate(frames): G._place_mono(y, nrm(G.stroll_step(r, 0.4)) * g0 * (0.85 + 0.15 * (j % 2)), F(fr_ - frames[0]))
    return fades(y, 0.002, 0.05)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def whoomph(r, d=1.1):
    """the sun flooding in: a soft low 'whoomph' + a warm rising air swell"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [150, 1100]), 1.0, 1.0)
    y = nrm(z) * np.interp(t, [0, 0.12, 0.4, d], [0, 1, 0.6, 0]) + 0.5 * np.sin(phase(np.geomspace(55, 110, n))) * np.interp(t, [0, 0.1, d], [0, 1, 0])
    return fades(y, 0.004, 0.1)
def chord(fn, ms, n):
    return sum(fit(fn(m), n) for m in ms)
def bwoo_bwee(r):
    """the shrug: a comic two-note muted-horn 'bwoo-bwee'"""
    a = G.mute_tpt(m2f(55), 0.2, 0.8, r, fall=-1.5); b = G.mute_tpt(m2f(62), 0.28, 0.8, r)
    return fades(add(a, at(b, 0.2)), 0.003, 0.05)
def hover_tone(r, d=0.25):
    n = ns(d); t = np.arange(n) / SR
    y = np.sin(TAU * 1760 * t) + np.sin(TAU * 1767 * t) + 0.3 * np.sin(TAU * 2640 * t)
    return fades(y * np.interp(t, [0, d * 0.8, d], [0, 1, 0]), 0.01, 0.01)
def autopan(x, rate=1.2, depth=0.8, ph0=0.0):
    t = np.arange(len(x)) / SR; th = (depth * np.sin(TAU * rate * t + ph0) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

def hit0(r):
    """THE FRAME-0 HIT: a tight kick + a clap/stab transient + a tiny riser tail (peak in the first 40 ms)"""
    y = np.zeros((2, ns(0.6)))
    place(y, pan(nrm(thump(r, 170, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    clap = np.zeros(ns(0.15))
    for j, d_ in enumerate((0.0, 0.007, 0.014)):
        cl = bp(r.standard_normal(ns(0.12)), 900, 5000, 2) * np.exp(-tt(0.12) / (0.006 if j < 2 else 0.03))
        G._place_mono(clap, cl * (0.7 if j < 2 else 1.0), d_)
    place(y, pan(nrm(clap), 0.1), 0.0, 0.55)
    stab = chord(lambda m: brass(m2f(m), 0.12, 1.0, r, "stab", scoop=-8, rel=0.06), (67, 71, 74, 79), ns(0.25))
    stab = fades(stab * np.exp(-tt(0.25) / 0.06), 0.0005, 0.03)
    place(y, pan(nrm(stab), -0.1), 0.0, 0.45)
    place(y, pan(nrm(sparkle([89, 93, 96], 0.03, -0.2, 0.2, 0.7)[0]), 0.2), 0.004, 0.18)
    place(y, pan(nrm(fwip(r, 0.24, True)), 0.0), 0.02, 0.18)
    return fades(y / np.abs(y).max(), 0.0003, 0.1)
def riser(r, d=0.8):
    """the swing back into the host: a rising whoosh, peaking at the seam"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(300, 4000, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def marimba(f, vel=0.7, r=None, dur=0.7):
    """a woody marimba bar: fundamental + the 3.9x / 9.2x bar partials, a soft mallet knock"""
    r = r or rng(0); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.32 * (440 / f) ** 0.3), (f * 3.93, 0.28, 0.05), (f * 9.2, 0.08, 0.015)], r)
    y += lp(r.standard_normal(len(t)), 1800) * np.exp(-t / 0.003) * 0.15
    return fades(y * vel * (1 - np.exp(-t / 0.0015)), 0.0005, 0.05)
def reed(freqs, d, vel=0.6, r=None):
    """a toy accordion-ish reed chord: detuned pulse-ish saws, a bellows tremolo, nasal band"""
    r = r or rng(0); n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for f in freqs:
        for det in (-7, 6):
            ph = phase(np.full(n, f * 2 ** (det / 1200)))
            y += sum(np.sin(k * ph + 0.2 * k) * (0.9 if k % 2 else 0.45) / k for k in range(1, 18) if k * f < 8000)
    y = peq(bp(y, 250, 5000, 1), 1400, 6, 1.5) * (0.85 + 0.15 * np.sin(TAU * 5.5 * t))
    return fades(y * np.interp(t, [0, 0.03, d - 0.05, d], [0, 1, 0.8, 0]) * vel / len(freqs), 0.003, 0.02)
def glide_tink(r, pts, d, g=1.0, bright=1.0):
    """THE SIX: a glassy pitched sine glide along the stroke (pts = [(t, midi)]) with a shimmer of tiny glass ticks"""
    n = ns(d); t = np.arange(n) / SR
    m = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]); f = m2f(m)
    y = np.sin(phase(f)) + 0.35 * np.sin(phase(f * 2.0)) * bright + 0.15 * np.sin(phase(f * 3.01)) * bright
    y = y * (0.8 + 0.2 * np.sin(TAU * 9 * t))
    tk = np.zeros(n); k = 0.0
    while k < d - 0.05:
        G._place_mono(tk, G.clink(r, float(f[min(ns(k), n - 1)] * 2), 0.06, 0.6) * r.uniform(0.3, 0.7), k); k += r.uniform(0.04, 0.08)
    y = 0.8 * nrm(y) + 0.35 * nrm(tk)
    return fades(y * np.interp(t, [0, 0.04, d - 0.12, d], [0, 1, 0.9, 0]) * g, 0.004, 0.03)
def plink(r, m=88):
    return fades(add(nrm(celesta(m2f(m), 0.9, r, 0.8)), 0.4 * nrm(G.clink(r, m2f(m) * 2, 0.1))), 0.0005, 0.05)
def harp_gliss(r, ms, gap=0.035, dur=1.2):
    y = np.zeros(ns(dur + gap * len(ms)))
    for j, m in enumerate(ms): G._place_mono(y, G.harp(m2f(m), 0.6, r, dur) * (0.6 + 0.4 * j / len(ms)), gap * j)
    return fades(y, 0.0005, 0.08)
def scribble(r, d=0.25):
    """the foot's wobbly trail: a quick scratchy 'scribble'"""
    y = G.creak(d, r, 300, 500, [(2100, 10, 1.0), (3400, 12, 0.5)], [(0, 0), (0.2, 1), (0.6, 0.5), (0.8, 1), (1, 0)], rough=0.4, noise=0.3)
    return fades(nrm(y), 0.004, 0.03)
def scratch(r):
    """THE SWITCH: a comic record scratch (an own pluck chord scrubbed back and forth + needle hiss)"""
    src = np.zeros(ns(1.2))
    for m in (55, 62, 67, 71, 74): G._place_mono(src, pluck(m2f(m), 0.8, r, 1.0, 0.6, 0.15), 0.0)
    src += 0.3 * np.sin(phase(np.geomspace(300, 600, len(src))))
    return fades(nrm(G.record_scratch(r, nrm(src), 0.42)), 0.002, 0.02)
def rev_whirr(r, d=0.45):
    """the whirr kicking back REVERSED: a falling geared whirr + a falling swish"""
    return fades(add(nrm(G.whirr(d, r, 520, 110)), 0.7 * nrm(fit(G.whoosh(d, r, d * 0.3, 3000, 500, 0.8, 0.1, 0.3), ns(d)))), 0.003, 0.03)
def dun(r, ms, d, vel=1.0, timp=None):
    """a soap-opera-style (own) dramatic organ + low brass + timpani chord hit"""
    n = ns(d + 0.9)
    o = organ([m2f(m) for m in ms], d, 0.9, r, 0.012, 0.5).mean(0)
    b = chord(lambda m: brass(m2f(m), d, 0.9, r, "horn", scoop=-20, rel=0.3), [m for m in ms if m < 62], n)
    y = fit(nrm(o), n) + 0.6 * fit(nrm(b), n)
    if timp: y += 0.8 * fit(nrm(timpani(m2f(timp), 1.0, r, d + 0.8)), n)
    return fades(np.tanh(1.3 * nrm(y)) * vel, 0.002, 0.15)
def strings_trem(f0, f1, d, r, rate=13.0):
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for det in (-6, 0, 7):
        ph = phase(np.geomspace(f0, f1, n) * 2 ** (det / 1200))
        y += sum(np.sin(k * ph + 0.4 * k) / k for k in range(1, 14))
    y = peq(bp(y, 180, 5000, 1), 900, 5, 1.0) * (0.55 + 0.45 * np.sin(TAU * rate * t) ** 2)
    return fades(y * np.interp(t, [0, d * 0.7, d - 0.05, d], [0, 1, 1, 0]), 0.01, 0.02)
def padlock(r):
    """THE PADLOCK: a big metallic 'CLA-CHUNK' (shackle clack + the bolt chunk + a low metal ring)"""
    y = np.zeros(ns(1.0))
    G._place_mono(y, nrm(add(nrm(G.clank(r, 1250)), 0.8 * nrm(G.switch_click(r)))), 0.0)
    G._place_mono(y, 1.0 * nrm(add(nrm(G.clank(r, 520)), 0.9 * nrm(thump(r, 180, 70, 1.0, 0.2, 0.04)))), 0.055)
    G._place_mono(y, 0.35 * nrm(modal(0.8, [(310, 1.0, 0.3), (310 * 2.76, 0.5, 0.15), (310 * 5.4, 0.3, 0.06)], r)), 0.055)
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.1)
def wood_creak(r, d=0.25, r0=60, r1=110, scale=1.0):
    return fades(nrm(G.creak(d, r, r0, r1, G.WOOD, [(0, 0), (0.3, 1), (1, 0.3)], rough=0.2, noise=0.03, scale=scale)), 0.006, 0.03)
def string_twang(r, f=330):
    """a puppet string plucked taut: a thin bright twang"""
    return fades(pluck(f, 0.8, r, 0.6, 0.9, 0.08), 0.0005, 0.04)
def wubwub(r, d=0.5):
    """the R bar bending: a rubbery 'wub-wub'"""
    n = ns(d); t = np.arange(n) / SR
    f = 110 * (1 + 0.25 * np.sin(TAU * 4 * t)); ph = phase(f)
    y = lp(np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph), 900) * (0.5 + 0.5 * np.sin(TAU * 4 * t - np.pi / 2) ** 2)
    return fades(y * np.interp(t, [0, 0.05, d - 0.1, d], [0, 1, 1, 0]), 0.005, 0.03)
def pwoo(r):
    """the puppeteer gives up: a deflating slide-down"""
    return G.slide_whistle(r, [(0, 1300), (0.05, 1350), (0.4, 420)], 0.42)
def heh(r):
    """the sheepish little shrug 'heh-heh': two short bassoon notes (synth, no voice)"""
    return fades(add(nrm(bassoon(m2f(50), 0.12, 0.7, r)), at(0.8 * nrm(bassoon(m2f(47), 0.18, 0.6, r)), 0.16)), 0.003, 0.04)
def roll_up(r, d=0.38):
    """the blind's RATTLING ROLL-UP + the spinning roller 'brrrrt'"""
    n = ns(d); t = np.arange(n) / SR
    y = 0.8 * nrm(G.rattle(d, r, 90, np.interp(t, [0, 0.05, d * 0.7, d], [0.3, 1, 0.7, 0])))
    f = np.interp(t, [0, d], [38, 22]); clk = np.sin(phase(f)) > 0.92
    br = bp(r.standard_normal(n), 400, 3000, 1) * ndimage.uniform_filter1d(clk.astype(float), 60)
    y += 0.7 * nrm(br) + 0.5 * nrm(fit(G.whoosh(d, r, d * 0.4, 400, 2600, 0.8, 0.05, 0.3), n))
    return fades(nrm(y) * np.interp(t, [0, 0.02, d * 0.8, d], [0, 1, 0.8, 0]), 0.002, 0.03)
def yank(r):
    """THE YANK: the cord snap (a taut snap + a short rubbery twang)"""
    y = np.zeros(ns(0.5))
    G._place_mono(y, nrm(G.wire_whip(r, 0.12)), 0.0)
    G._place_mono(y, 0.9 * nrm(add(nrm(hp(r.standard_normal(ns(0.02)), 2000) * np.exp(-tt(0.02) / 0.002)), 0.6 * nrm(string_twang(r, 240)))), 0.09)
    return fades(nrm(y), 0.001, 0.05)
def chain_chk(r, k=3, gap=0.05):
    y = np.zeros(ns(gap * k + 0.15))
    for j in range(k): G._place_mono(y, G.rattle(0.05, r, 120) * (0.7 + 0.1 * j), gap * j)
    G._place_mono(y, 0.8 * nrm(G.switch_click(r)), gap * k)
    return fades(nrm(y), 0.0005, 0.03)

# ============================ MUSIC (own; G major; bar = RING_P = one foot circle, eighth = RING_P / 8, 8 bars) ============================
CHD = {"G": (43, [67, 71, 74]), "Em": (40, [67, 71, 76]), "C": (36, [64, 67, 72]), "D7": (38, [66, 69, 72]), "B7": (35, [66, 69, 75])}
PROG = ["G", "Em", "C", "D7", "G", "B7", "C", "D7"]
THEME = [(0, 67, 2), (2, 71, 1), (3, 74, 1), (4, 79, 2), (6, 78, 1), (7, 76, 1),
         (8, 76, 1), (9, 74, 1), (10, 71, 2), (12, 67, 1), (13, 69, 1), (14, 71, 2),
         (16, 72, 2), (18, 76, 1), (19, 72, 1), (20, 69, 2), (22, 71, 1), (23, 72, 1),
         (24, 74, 1), (25, 72, 1), (26, 71, 1), (27, 69, 1), (28, 66, 2), (30, 62, 2),
         (32, 67, 1), (33, 67, 1), (34, 71, 2), (36, 74, 1), (37, 76, 1), (38, 79, 2),
         (40, 78, 2), (42, 75, 1), (43, 71, 1), (44, 75, 2), (46, 78, 1), (47, 81, 1),
         (48, 79, 1), (49, 76, 1), (50, 72, 1), (51, 76, 1), (52, 79, 2), (54, 74, 1), (55, 72, 1),
         (56, 74, 1), (57, 78, 1), (58, 81, 1), (59, 78, 1), (60, 74, 1), (61, 72, 1), (62, 71, 1), (63, 69, 1)]
BAR = RING_P; EF = BAR / 8; PHR = 8 * BAR
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0.0, style="host", lead=True, bend=None):
    bend = bend or (lambda fr_: 0.0)
    for j in range(int(np.floor((f0 - origin) / EF)) - 1, 10 ** 6):
        fr_ = origin + EF * j
        if fr_ >= f1: break
        if fr_ < f0 - 0.01: continue
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = int(j // 8); e = j % 8; bm, ch = CHD[PROG[bar % 8]]; nb = CHD[PROG[(bar + 1) % 8]][0]; t = F(fr_); bd = bend(fr_)
        if style != "smug" or e in (0, 4):
            if e in (0, 4, 6):
                m = bm if e == 0 else bm + 7 if e == 4 else nb + (1 if nb < bm else -1)
                M(pan(pluck(m2f(m + 12 + bd), 0.9, r_(), 0.5, 0.35, 0.2), -0.15), t, 0.20 * v)
                M(pan(sub_bass(m2f(m + bd), F(EF * 1.2), 0.5), 0), t, 0.035 * v)
        if e in (2, 6): M(pan(brush(0.75, r_(), 0.22), -0.3), t, 0.05 * v)
        elif style != "follow": M(pan(brush(0.3, r_(), 0.12), -0.3), t, 0.02 * v)
        if e == 0: M(pan(G.woodblock(r_(), 1500, 1.0, 0.08), 0.35), t, 0.05 * v)  # the woodblock tick on every foot-circle downbeat
        if e in (1, 3, 5, 7) and style != "smug":
            for q, c in enumerate(ch): M(pan(pluck(m2f(c + bd), 0.5, r_(), 0.25, 0.55, 0.15), 0.3), t + 0.004 * q, 0.035 * v)
        if style == "follow" and e == 0 and bar % 2 == 0:
            M(pad([m2f(c) for c in ch], F(2 * BAR - 4), 0.5, r_(), att=0.4, rel=0.4, warm=1200, detune=6), t, 0.03 * v)
        if style == "bright" and e == 0:
            M(pad([m2f(c) for c in ch + [ch[0] + 12]], F(BAR), 0.5, r_(), att=0.2, rel=0.3, warm=1500, detune=6), t, 0.02 * v)
    if not lead: return
    for c in range(int((f0 - origin) // PHR) - 1, int((f1 - origin) // PHR) + 2):
        for o, m, dl in THEME:
            fr_ = origin + PHR * c + EF * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                bd = bend(fr_)
                if style == "smug":
                    M(pan(musicbox(m2f(m + 12 + bd), 0.6, r_(), 1.0), 0.2), F(fr_), 0.05 * v)
                    M(pan(marimba(m2f(m - 4 + bd), 0.6, r_(), 0.5), -0.2), F(fr_), 0.06 * v)  # in harmony (a third-ish below)
                    continue
                M(pan(marimba(m2f(m + bd), 0.85, r_(), 0.7), 0.1), F(fr_), 0.12 * v)
                if style in ("bright", "follow"): M(pan(glock(m2f(m + 12), 0.5, r_(), 0.8), -0.2), F(fr_), 0.03 * v)
                if style == "follow" and dl >= 2: M(pan(vibes(m2f(m), 0.6, r_(), 1.2), -0.2), F(fr_), 0.04 * v)

# 1 THE HOOK + THE TEST + THE MEME (0-345)
WOB = lambda fr_: 0.6 * float(np.clip((fr_ - 236) / 30, 0, 1)) * np.sin(TAU * (fr_ - 236) / 26.0) - 0.3 * float(np.clip((fr_ - 250) / 26, 0, 1))
theme(0, 276, 1.0, origin=0.0, style="host", bend=WOB, fade=([0, 228, 270, 276], [1, 1, 0.75, 0.6]))
ev(0, "MUSIC: the bouncy theme (own, G major: pizz bass, brushes, offbeat pluck chords, marimba lead, woodblock per circle), bar 0 downbeat ON frame 0")
ev(F(236), "MUSIC: the foot struggles: the theme wobbles seasick (pitch bend 236-276)")
for j, (fr_, m) in enumerate(((46, 79), (50, 83))):
    M(pan(marimba(m2f(m), 0.8, r_(), 0.6), 0.25), F(fr_), 0.09, name="'your turn' palm: a two-note marimba lick (46, 50)" if j == 0 else None)
M(pan(brass(m2f(74), 0.25, 0.9, r_(), "stab", scoop=-10), 0.1), F(137), 0.10, name="'clockwise' 137: a proud brass-ish stab")
U(pad([m2f(m) for m in (50, 57, 62, 67)], F(16), 0.6, r_(), att=0.08, rel=0.25, warm=900, detune=12), F(276), 0.06, 0,
  "the foot STALLS 276-288: the music thins to one held suspended note (Dsus4, wavering)")
U(pan(strings_trem(m2f(50), m2f(57), F(46), r_()), -0.1), F(300), 0.035, 0, "THE MEME 300-345: a slow dramatic tremolo string swell")
U(pan(strings_trem(m2f(62), m2f(69), F(46), r_(), 15), 0.2), F(300), 0.02)
# 2 THE BRAIN (346-447): the puppet-theatre waltz (3/4, beat = RING_P / 4, bar = 3 beats)
WB = RING_P / 4
WALTZ = [(0, 79, 1), (1, 78, 0.5), (1.5, 76, 0.5), (2, 74, 1), (3, 72, 1), (4, 76, 1), (5, 79, 1), (6, 78, 1), (7, 74, 0.5),
         (7.5, 72, 0.5), (8, 71, 1)]
WCH = ["G", "C", "D7"]
for k in range(8):
    fr_ = 346 + WB * k
    if fr_ >= 425: break
    bm, ch = CHD[WCH[(k // 3) % 3]]; t = F(fr_)
    if k % 3 == 0:
        M(pan(pluck(m2f(bm + 12), 0.9, r_(), 0.5, 0.3, 0.2), -0.1), t, 0.2)
        M(pan(G.woodblock(r_(), 1200, 1.0, 0.1), 0.3), t, 0.05)
    else:
        M(pan(reed([m2f(c) for c in ch], F(WB * 0.7), 0.7, r_()), 0.25), t, 0.05)
for o, m, dl in WALTZ:
    fr_ = 346 + WB * o
    if fr_ < 425: M(pan(musicbox(m2f(m + 12), 0.7, r_(), 1.2), 0.0), F(fr_), 0.09)
ev(F(346), "MUSIC: HARD CUT 346: the puppet-theatre waltz (own: music box + toy reed chords + pizz + woodblock), stops on 'together.' (426)")
U(pan(bassoon(m2f(45), F(10), 0.6, r_()), 0), F(396), 0.05, 0, "the STRAIN: a rising tense bassoon-ish line (396-424)")
U(pan(bassoon(m2f(47), F(9), 0.65, r_()), 0), F(406), 0.05)
U(pan(bassoon(m2f(49), F(12), 0.7, r_()), 0), F(415), 0.055)
# 3 THE TURN + THE TWIST (448-661)
U(pad([m2f(m) for m in (43, 55, 62, 67, 69, 71, 74)], F(40), 1.0, r_(), att=0.35, rel=1.0, warm=1600, detune=8), F(466), 0.08, 0,
  "THE TURN: the warm sun swell (Gadd9 pad, 466-506) ...")
U(pan(chord(lambda m: brass(m2f(m), 0.7, 0.85, r_(), "horn", scoop=-25), (55, 62, 67, 71), ns(1.0)), 0), F(470), 0.05, 0, "... + a bright brass bloom (470)")
theme(482, 578, 1.0, fade=([482, 490, 578], [0.4, 1.0, 1.0]), origin=11 * RING_P, style="bright")
ev(F(482), "MUSIC: the theme back, bright (glock doubling + pads), cyc-locked bar grid")
M(pan(add(pluck(m2f(55), 0.9, r_(), 0.4, 0.3, 0.2), at(pluck(m2f(50), 0.9, r_(), 0.5, 0.3, 0.2), 0.2)), -0.2), F(484), 0.12,
  name="the sly grin: a sneaky two-note pizz 'dee-dum' (484)")
U(pan(chord(lambda m: brass(m2f(m), 0.35, 1.0, r_(), "stab", scoop=-12), (67, 71, 74, 79), ns(0.8)), 0), F(555), 0.07, 0,
  "'easy' 555: a bright happy 'ta-da!' major chord stab")
theme(578, 662, 0.8, origin=11 * RING_P, style="smug")
ev(F(578), "MUSIC: the smug, light reprise (music box + marimba in harmony, 578-661)")
# 4 FOLLOW + THE LOOP (662-752)
theme(662, 753, 1.0, origin=9 * RING_P, style="follow")
ev(F(662), "MUSIC: FOLLOW: the warm proud reprise (origin 9 * RING_P): bar 7 (the pickup run, 708.6-753) lands on 753 == frame 0 = bar 0 (THE LOOP)")

# ============================ BEDS (ambience + THE CIRCLE WHIRR) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
FR = np.arange(N) / SR * FPS
ra = rng(753)
# the room: soft room tone + a far clock (34 per loop) + a bird outside + the fishbowl's tiny bubbles
rt = norm2(G.room_tone(nB / SR, ra))
birds = fit(G.bird_chirps(nB / SR, ra, 0.18, "blackbird"), nB); spar = fit(G.bird_chirps(nB / SR, ra, 0.25, "sparrow"), nB)
bub = fit(G.bubbles(nB / SR, ra, 2.0, 600, 2400, (0.004, 0.012)), nB)
room = circ(0.6 * rt + 0.05 * pan(lp(nrm(birds), 4000), 0.6) + 0.035 * pan(lp(hp(nrm(spar), 2500), 6000), 0.7) + 0.02 * pan(nrm(bub), -0.5), XL)
clock = np.zeros(N)
for k in range(34): G._place_mono(clock, lp(G.clock_tick(ra, tock=k % 2 == 1), 5000), F(11 + TOTAL / 34 * k))
room = room + 0.05 * pan(clock, -0.45)
# the brain attic: a cosy hum + the bulb hum + a soft wind past the eye windows
tN = np.arange(N) / SR
hum = norm2(G.room_tone(DUR, ra, 0.6))
ph60 = phase(np.full(N, 55.0)); bulb = lp(sum(np.sin(k * ph60) / k for k in range(1, 12)), 1500)
wnd = band(N, ra, lambda T: 700 + 300 * np.sin(TAU * 0.2 * T), 0.9, 0.5) * (0.3 + 0.7 * np.sin(TAU * 0.12 * tN) ** 2)
attic = 0.6 * hum + 0.12 * pan(nrm(wnd), -0.3) + 0.03 * pan(nrm(bulb), 0.3)
# the shady room (448-463) and the flood (outdoor air + birds a touch louder)
shade = np.stack([lp(x, 600) for x in room])
wind = norm2(G.breeze(DUR, ra, 1.0, 0.15, 900))
osp = fit(G.bird_chirps(DUR, ra, 0.6, "sparrow"), N); osg = fit(G.bird_chirps(DUR, ra, 0.35, "blackbird"), N)
outdoor = 0.4 * wind + 0.12 * pan(lp(hp(nrm(osp), 2000), 7000), 0.6) + 0.09 * pan(lp(nrm(osg), 5000), 0.4)
inroom = np.interp(FR, [0, 345.9, 346, 462.9, 463, 662, 752.9], [1, 1, 0, 0, 1, 1, 1])
inattic = np.interp(FR, [345.9, 346, 447.9, 448], [0, 1, 1, 0])
inshade = np.interp(FR, [447.9, 448, 463, 470], [0, 1, 1, 0])
inout = np.interp(FR, [463, 482, 661.9, 662], [0, 0.8, 0.8, 0])
amb = room * inroom[None, :] + attic * inattic[None, :] + shade * inshade[None, :] + outdoor * inout[None, :]
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the room: soft room tone, a far clock (34 per loop), birds outside, fishbowl bubbles (CIRCULAR 752 -> 0)")
ev(F(346), "AMB: THE BRAIN: a cosy attic hum + the bulb hum + a soft wind past the eye windows")
ev(F(448), "AMB: the shady room (muffled room tone); the flood brings outdoor air + birds (463-482)")

# THE CIRCLE WHIRR: a continuous cyc-locked bed (one swish per foot circle), loop-safe (17 whole cycles per 753 frames)
rw = rng(4429)
tB = np.arange(nB) / SR; fB = (tB * FPS) % TOTAL
p = (tB * FPS * LOOP_N / TOTAL) % 1.0
gW = np.interp(fB, [0, 44, 58, 104, 124, 236, 270, 288, 291, 300, 345.9, 346, 494, 512, 662, 753],
               [1, 1, 0, 0, 1, 1, 0.9, 0.1, 1.0, 0.85, 0.7, 0, 0, 1, 1, 1])
rev = (fB >= 289.5) & (fB < 346)
wob = np.interp(fB, [236, 262, 288, 290], [0, 1, 1, 0])
dn = np.interp(fB, [272, 288, 289], [1, 0.45, 1])  # the dying spinning top (276-288)
fc = np.where(rev, 2600 * 2 ** (-2.0 * p), 650 * 2 ** (2.0 * p)) * dn * (1 + 0.3 * wob * np.sin(TAU * 3.3 * tB))
fcs = fc[::64]; tcs = tB[::64]
nz = band(nB, rw, lambda T: np.interp(T, tcs, fcs), 0.55, 0.3)
ft = np.where(rev, 330 * (1 - 0.35 * p), 210 * (1 + 0.55 * p)) * dn * (1 + 0.04 * wob * np.sin(TAU * 5.1 * tB))
tph = phase(ft); tone = lp(np.sin(tph) + 0.4 * np.sin(2 * tph) + 0.2 * np.sin(3 * tph), 1400)
envw = 0.25 + 0.75 * np.sin(np.pi * p) ** 2
wh = (nrm(nz) + 0.22 * nrm(tone)) * envw * gW * (1 - 0.35 * wob * (0.5 + 0.5 * np.sin(TAU * 7 * tB)))
th = (0.45 * np.sin(TAU * p) + 1) * np.pi / 4
whirr_bed = circ(np.stack([wh * np.cos(th), wh * np.sin(th)]) * np.sqrt(2), XL)
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "s")], whirr_bed[:, a_:b_], 0.0, 0.05)
ev(0, "THE CIRCLE WHIRR: a cyc-locked 'whirr-swish' per foot circle (RING_P 44.29, autopanned round the circle; CW = rising), already turning on frame 0")
ev(F(236), "the whirr wobbles + detunes (236-276), winds DOWN like a dying top (276-288), then kicks back REVERSED (falling, 290-345)")
ev(F(495), "the whirr spins up again (495-512), CW, steady and in tune (no wobble) through the twist and FOLLOW")
# the light sparkle tick on the trail head (one per circle, CW sections)
for k in range(LOOP_N):
    fr_ = (k + 0.5) * RING_P
    g_ = float(np.interp(fr_, [0, 44, 58, 124, 236, 494, 512, 753], [1, 1, 0, 0, 1, 0, 1, 1])) if not (236 < fr_ < 495) else 0
    if g_ > 0.05: S(glock(m2f(96 + (k % 3) * 2), 0.5, r_(), 0.5), F(fr_), 0.012 * g_, (0.3, -0.3)[k % 2], "trail-head sparkle tick (one per circle)" if k == 0 else None)

# ============================ SFX ============================
# 1 THE HOOK + THE TEST + THE MEME (0-345)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: a tight kick + a clap / brass stab transient + a tiny riser tail (peak < 40 ms)")
S(G.squeak(r_(), 560, 820, 0.16, 1.0, 30), F(14), 0.02, -0.2, "the presenting 'ta-da' pump (soft squeak, 14)")
D(sparkle([86, 91, 95, 98, 103], 0.03, -0.3, 0.15, 0.7), F(25.5), 0.14, -0.2, "'this' 26: the trail FLARE: a bright sparkle ...")
S(G.swish(r_(), 0.22), F(25), 0.06, -0.3, "... + a whoosh")
S(G.boing(r_(), 330, 0.5), F(28), 0.04, 0.1, "a cheeky brow 'boing' (28)")
S(G.woodblock(r_(), 900, 1.0, 0.12), F(58), 0.07, -0.3, "the sock lands: a soft woodblock 'tock' (58)")
S(tink(r_(), 4600), F(54), 0.04, 0.2, "the nod 'tink' (54)")
S(fwip(r_(), 0.3, True), F(71), 0.08, -0.3, "LIFT 71-86: a rising slide-up 'fwip' ...")
S(G.slide_whistle(r_(), [(0, 700), (0.25, 1500), (0.3, 1420), (0.36, 1480)], 0.38), F(72), 0.035, -0.3, "... + a little overshoot wobble")
S(G.whirr(F(16), r_(), 120, 420), F(108), 0.04, -0.3, "the circles start: the whirr spins up (108-124)")
D(G.ding(r_(), m2f(91), 1.0, 1.4), F(137), 0.12, -0.2, "'clockwise' 137: the ARROW pulse 'ding' (bright bell)")
S(harp_gliss(r_(), [67, 71, 74, 79, 83, 86]), F(205), 0.06, -0.2, "the right hand rises: a soft rising harp gliss (205-218)")
D(glide_tink(r_(), [(0, 91), (F(14), 84)], F(14)), F(221), 0.10, -0.25, "'six' 221: THE SIX draws: the glassy tinkle-glide stem (221-235) ...")
D(plink(r_(), 84), F(235), 0.10, -0.25, "... + a 'plink' at the stem bottom (235)")
D(glide_tink(r_(), [(0, 84), (0.25, 88), (0.5, 86), (0.75, 83), (1.0, 84), (1.25, 88), (1.5, 86)], 1.5, 0.8, 0.7), F(236), 0.05, -0.2,
  "... then the bowl loops round (236-281, a softer circling glide)")
for j, fr_ in enumerate((240, 252, 263, 273, 282)):
    S(scribble(r_(), 0.22), F(fr_), 0.03, -0.35, "the foot STRUGGLES: little 'scribble' scratches (240-282)" if j == 0 else None)
S(G.power_down(r_(), F(12), 300, 70), F(276), 0.05, -0.3, "the foot STALLS (276-288): the whirr winds down like a dying spinning top")
K(scratch(r_()), F(287.5), 2.0, -0.1, "THE SWITCH 288: a comic RECORD SCRATCH ...")
D(G.boing(r_(), 180, 0.8), F(289), 0.22, -0.2, "... + a cartoon 'boing-flip' (the arrow squashes through) ...")
D(rev_whirr(r_()), F(290), 0.22, -0.3, "... + the REVERSE-WHIRR (falling) as the foot kicks back the other way")
D(chord(lambda m: brass(m2f(m), 0.18, 1.0, r_(), "stab", scoop=-10), (70, 74, 77), ns(0.5)), F(293), 0.10, 0.1, "'switched' 293: a bright 'dun!' sting")
S(G.bloop(500, 260, 0.14, 1.0, 0.05, 0.2), F(297), 0.04, 0.5, "the fish double-take 'blup' (297)")
S(G.whoosh(F(18), r_(), F(14), 120, 600, 0.9, 0.2, 0.2), F(299), 0.04, 0, "the push-in: a low whoosh (299-317)")
S(G.plip(r_()), F(322), 0.04, -0.2, "the sweat bead 'plip' (322)")
for j, (fr_, ms, d_, tp) in enumerate(((327.5, (48, 55, 60, 63, 67), 0.14, 36), (332.5, (48, 55, 60, 63, 67), 0.14, 36), (337.5, (44, 56, 59, 62, 65), 0.9, 32))):
    K(dun(r_(), ms, d_, 1.0 if j < 2 else 1.0, tp), F(fr_), 0.85 if j < 2 else 1.0, 0,
      "THE BETRAYED 'dun-dun-DUNNN' (own organ + horn + timpani chords, 327.5 / 332.5 / 337.5 after 'right?', held to the cut)" if j == 0 else None)
S(lp(G.squeak(r_(), 900, 960, 0.3, 1.0, 22), 3000), F(312), 0.015, 0, "the chin quiver: a tiny warble (312)")
# 2 THE BRAIN (346-447)
for k in range(5):
    fr_ = 346 + k * RING_P / 2
    if fr_ < 425: S(wood_creak(r_(), 0.2, 70, 120, 0.8), F(fr_ + 6), 0.025, 0.2 * (-1) ** k, "the R bar circling: 'creak-creak' in time (twice per circle)" if k == 0 else None)
for j, (fr_, f_) in enumerate(((349, 330), (351, 392))):
    S(string_twang(r_(), f_), F(fr_), 0.04, -0.2 + 0.4 * j, "the puppet strings: thin twangs as the bars move (349-351)" if j == 0 else None)
S(G.boing(r_(), 260, 0.6), F(359), 0.05, 0.2, "a spring 'boing' as the shackle swings in (359) ...")
D(padlock(r_()), F(361), 0.38, 0.1, "'locks' 361: THE PADLOCK: a big metallic 'CLA-CHUNK'")
S(tink(r_(), 5200), F(363), 0.05, 0.25, "... + a glint 'ting' (363)")
S(G.zing(r_(), 0.5, 1700, 2500), F(373), 0.035, -0.2, "the hand string glows (373): a rising harp 'zing' ...")
S(harp_gliss(r_(), [74, 79, 83], 0.03, 0.8), F(373), 0.03, -0.2)
S(G.zing(r_(), 0.5, 1500, 2300), F(383), 0.035, 0.2, "... and the foot string (383)")
S(harp_gliss(r_(), [71, 76, 79], 0.03, 0.8), F(383), 0.03, 0.2)
S(wood_creak(r_(), F(24), 30, 55, 1.4), F(396), 0.05, 0.1, "the STRAIN (395-426): a stretched creaking wood groan ...")
S(wubwub(r_(), F(14)), F(404), 0.05, 0.1, "... + the R bar bending: a rubbery 'wub-wub' (404-418)")
S(G.plip(r_()), F(412), 0.035, -0.3, "... + the sweat 'plip' (412)")
S(pwoo(r_()), F(421), 0.04, 0.0, "gives up: a deflating slide-down 'pwoo' (421)")
S(heh(r_()), F(429), 0.06, -0.1, "THE PAUSE: the puppeteer's sheepish 'heh-heh' shrug (429: two bassoon synth notes, no voice)")
for j, fr_ in enumerate((433, 437, 442, 445)):
    S(G.woodblock(r_(), 1400 + 200 * (j % 2), 1.0, 0.07), F(fr_), 0.035, 0.4, "the L bar's free wooden 'clack-clack' (433-446)" if j == 0 else None)
# 3 THE TURN + THE TWIST (448-661)
S(wood_creak(r_(), F(9), 40, 70, 0.6), F(451), 0.02, 0.4, "HARD CUT 448: the shady room; the ring cord's tiny creak (451-460)")
H(yank(r_()), F(462.6), 1.0, 0.35, "THE TURN 463: the YANK: the cord snap ...")
D(roll_up(r_(), F(11)), F(465.5), 0.32, 0.45, "... + the blind's RATTLING ROLL-UP + the spinning roller 'brrrrt' (466-476)")
S(whoomph(r_(), 1.2), F(468), 0.10, 0.2, "... + the sun 'whoomph' (468-500) + birds")
S(sparkle([96, 100, 103, 108, 112], 0.045, -0.2, 0.12, 0.6), F(470), 0.03, 0.2, "the squint: a bright shimmer (470-480)")
S(G.whirr(F(17), r_(), 130, 440), F(495), 0.035, -0.3, "the foot lifts + circles again: the whirr spins up (495-512)")
S(harp_gliss(r_(), [69, 74, 78, 81, 86, 90]), F(514), 0.06, 0.2, "the left hand rises: a mirrored harp gliss (514-526)")
D(glide_tink(r_(), [(0, 95), (F(14), 88)], F(14), 1.0, 1.2), F(527), 0.10, 0.25, "'left' SIX (527): the glassy tinkle-glide, higher and brighter ...")
D(plink(r_(), 88), F(541), 0.10, 0.25, "... + its 'plink' (541)")
D(glide_tink(r_(), [(0, 88), (0.25, 92), (0.5, 90), (0.75, 87), (1.0, 88)], 1.0, 0.8, 1.0), F(542), 0.04, 0.2, "... + the bowl loop (542-572)")
D(G.ding(r_(), m2f(96), 1.0, 1.6), F(555), 0.16, 0.0, "'easy' 555: THE SMUG DING (bright bell) ...")
S(sparkle([91, 95, 98, 103, 107, 110], 0.03, -0.4, 0.16, 0.7), F(556), 0.04, 0, "... + a sparkle burst ...")
for j, fr_ in enumerate((558, 565)):
    S(G.boing(r_(), 240 + 40 * j, 0.45), F(fr_), 0.03, -0.1, "... + the seat-bounce 'boing-boing' (558, 565)" if j == 0 else None)
D(chain_chk(r_()), F(599), 0.20, -0.3, "'locks' 599: the LINK BEADS: a quick chain 'chk-chk-chk' + a small padlock 'click'")
for j, fr_ in enumerate((611, 618)):
    S(G.bloop(180, 150, 0.2, 1.0, 0.1, 0.3), F(fr_), 0.05, -0.2, "'same side' pulses: soft 'dum-dum' (611, 618)" if j == 0 else None)
S(sparkle([98, 103], 0.06, 0.3, 0.1, 0.6), F(625), 0.02, 0.4, "a free sparkle on the left trail (625)")
# 4 FOLLOW + THE LOOP (662-752)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(664), 0.06, 0.3, "the FOLLOW sign 'bloop' (664) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(667), 0.03, 0.3, "... + sparkle (667-672)")
S(tink(r_(), 4800), F(703), 0.05, -0.2, "the wink 'tink' (703)")
for j, fr_ in enumerate((718, 721)):
    S(poof(r_()), F(fr_), 0.05, (0.35, 0.15)[j], "THE LOOP: the POOF: two soft 'pff' puffs (718, 721)" if j == 0 else None)
S(riser(r_(), F(30)), F(723), 0.06, 0, "the swing back into the hook pose: a rising whoosh (723-753) building into frame 0's HIT")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "u": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12),
      "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10), "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.05),
      "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.07), "k": (make_ir(1.0, 71, pre=0.012, hf=0.7), 0.12)}
ATTIC_IR = (make_ir(0.55, 13, pre=0.006, hf=0.45), 0.14)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = ATTIC_IR if (k in "sdm" and CUTS[i] == 346) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 752 -> 0: no fade; room bed, clock and the whirr are circular; the FOLLOW pickup bar + the riser land on frame 0's HIT + downbeat")
# the music's own stops: the stall (276) through the switch + THE MEME (U only), the waltz stops on 'together.' (426) through THE PAUSE
gm = np.interp(FR, [0, 275.6, 276.4, 345.9, 346, 425.6, 426.6, 481.5, 482], [1, 1, 0, 0, 1, 1, 0, 0, 1])
BUS["m"] = BUS["m"] * gm[None, :] + BUS["u"]
ev(F(427), "THE PAUSE 427-463: NO music; the sheepish 'heh' + the L bar's clack-clack, then (hard cut 448) the shady room + the cord creak")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -34.0))
STING_REL = float(os.environ.get("STING_REL", -1.0))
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
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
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
for a_, b_, lab_ in [(0, 288, "TEST"), (288, 346, "SWITCH+MEME"), (346, 427, "BRAIN"), (427, 463, "PAUSE"), (463, 662, "TURN+TWIST"), (662, 753, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1); ms_ = momentary(s * g_, 0.1); mmu = momentary(m * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("SCRATCH 288", 287, 296), ("DUN-DUN 327-346", 327, 346), ("YANK 463", 462, 470)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "hit/sting momentary", round(float(mh[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for lab_, a_, b_ in (("FLARE 26", 25, 32), ("DING 137", 137, 145), ("SIX 221", 221, 236), ("REV-WHIRR 290", 289, 300), ("PADLOCK 361", 361, 368),
                     ("ROLL-UP 466", 465, 477), ("EASY DING 555", 555, 562), ("CHAIN 599", 599, 605), ("WHIRR 150-200", 150, 200)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx momentary", round(float(ms_[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
