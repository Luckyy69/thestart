# Sound for "Face Glow" (GlowShort), Bean Stories: 24.1 s (723 frames @ 30 fps), 48 kHz stereo, N = 1156800.
# Adapted from six-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions (vox / hehe / hm / eek / oof ...) are used. Every melody is original (an F major twinkly theme).
# Cues keyed off /home/user/lookmatch/GLOW_BRIEF.md (AUDIO) + src/videos/glow/story.ts (BEAT, CUTS, GLOW_P = 723 / 9) + ../voice/words.json.
# THE CONCEPT: "A COSY MAGICAL NIGHTLIGHT + A LITTLE STEAM-PUNK FURNACE IN YOUR CHEEK".
#   (1) THE GLOW HUM: a soft detuned glass-harmonica chord, breathing once per GLOW_P (80.33 frames, 9 per loop), every partial an
#       integer number of cycles per loop (sample-exact loop), a sparkle twinkle on each breath peak. Swells on "glowing", whispers in
#       the dark, blooms on "four", turns into two bulb PINGs + a warm buzz on "cheeks".
#   (2) An own twinkly theme in F (bar = GLOW_P / 2, eighth = bar / 8, 8-bar phrase): celesta lead, glassy marimba counter, plucked bass,
#       brushes. The cell = a chugging steam-works march; lights out = a held low tone + a sparse music box; the turn = a golden bloom;
#       4 pm = the proud reprise; the meme = a sneaky pizz gag cue that stops dead; FOLLOW (origin GLOW_P): the pickup bar lands on
#       723 == frame 0 = bar 0 (THE LOOP).
# Hard cuts = per-section buffers with 4 ms ramps.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, limiter, reson)
from instruments import (m2f, glock, pluck, pad, bassoon, brass, sub_bass, timpani, brush, vibes, cello, fm_bell, organ, musicbox, celesta)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 723
DUR = TOTAL / FPS; N = 1156800
assert N == ns(DUR) and SR == 48000 and abs(DUR - 24.1) < 1e-3 and TOTAL * SR // FPS == N == 1156800
LOOP_N = 9; GLOW_P = TOTAL / LOOP_N
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261213 + 723)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 86, 207, 420, 634, 723]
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

# ============================ GLOW KIT (own synthesis) ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight kick + a bright glassy 'shimmer-stab' (sparkly bell cluster) + a tiny riser tail (peak < 40 ms)"""
    y = np.zeros((2, ns(0.6)))
    place(y, pan(nrm(thump(r, 170, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    cl = np.zeros(ns(0.6))
    for j, m in enumerate((77, 81, 84, 89, 93)):
        G._place_mono(cl, add(celesta(m2f(m), 0.9, r, 0.55), 0.5 * glock(m2f(m + 12), 0.6, r, 0.5)), 0.0)
    cl += 0.6 * hp(r.standard_normal(len(cl)), 5000) * np.exp(-tt(0.6) / 0.004)
    place(y, pan(nrm(cl), -0.05), 0.0, 0.6)
    place(y, nrm(sparkle([96, 100, 103, 108], 0.025, -0.3, 0.2, 0.7)) * 1.0, 0.006, 0.22)
    place(y, pan(nrm(fwip(r, 0.24, True)), 0.0), 0.02, 0.16)
    return fades(y / np.abs(y).max(), 0.0003, 0.1)
def furnace_roar(r, d=1.6):
    """THE FURNACE WHOOSH: a big warm roar-whoosh (low band noise swelling up, fire crackle, a low 'whumf')"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, 0.15, d], [180, 900, 300]), 1.1, 1.2)
    env = np.interp(t, [0, 0.1, 0.35, d], [0, 1, 0.75, 0])
    y = nrm(z) * env
    y += 0.6 * nrm(lp(colored(n, r, 1.6), 220)) * env
    y += 0.5 * np.sin(phase(np.geomspace(90, 45, n))) * np.exp(-t / 0.2) * (1 - np.exp(-t / 0.01))
    y += 0.35 * nrm(G.crackle(r, d, 90, (1500, 7000), [(0, 0.3), (0.1, 1), (1, 0.2)], 1.0)[:n])
    return fades(np.tanh(1.3 * nrm(y)), 0.004, 0.15)
def shovel(r, d=0.32):
    """a coal shovel scraped on the iron floor: metallic stick-slip + grit"""
    y = G.creak(d, r, 180, 260, [(1900, 14, 1.0), (3300, 16, 0.6), (5200, 18, 0.35)], [(0, 0), (0.15, 1), (0.8, 0.8), (1, 0)], rough=0.45, noise=0.25)
    y = nrm(y) + 0.5 * nrm(G.crackle(r, d, 220, (2500, 9000), [(0, 0.5), (0.3, 1), (1, 0)], 1.0)[:ns(d)])
    return fades(nrm(y), 0.004, 0.03)
def squint_squeak(r, d=0.32, f0=700, f1=1150):
    """BEAN's squint: a comic stretched-rubber squeak (rubbery creak + a wobbling squeak)"""
    y = 0.6 * fit(nrm(rubber_creak(r, d, 50, 120)), ns(d)) + fit(nrm(G.squeak(r, f0, f1, d, 1.0, 34)), ns(d))
    return fades(nrm(y), 0.005, 0.03)
def lamp_click(r):
    """THE LAMP-OFF CLICK: a chunky toggle switch (two plastic transients + a body knock)"""
    y = np.zeros(ns(0.3))
    G._place_mono(y, nrm(G.switch_click(r)), 0.0)
    G._place_mono(y, 0.7 * nrm(thump(r, 260, 120, 1.0, 0.08, 0.012)), 0.0)
    G._place_mono(y, 0.5 * nrm(G.clank(r, 1900)) * np.exp(-tt(0.5) / 0.01), 0.004)
    return fades(np.tanh(1.3 * nrm(y)), 0.0002, 0.05)
def shutter(r):
    """THE SHUTTER: a big chunky mechanical 'ka-CHUNK' (trigger click, blade clatter, the mirror thunk)"""
    y = np.zeros(ns(0.6))
    G._place_mono(y, nrm(G.switch_click(r)), 0.0)
    G._place_mono(y, 0.6 * nrm(G.rattle(0.05, r, 400)), 0.012)
    G._place_mono(y, 1.0 * nrm(add(nrm(G.clank(r, 760)) * np.exp(-tt(0.5) / 0.03), 0.9 * nrm(thump(r, 200, 70, 1.0, 0.18, 0.035)))), 0.07)
    G._place_mono(y, 0.5 * nrm(G.switch_click(r)), 0.085)
    return fades(np.tanh(1.5 * nrm(y)), 0.0003, 0.08)
def flash(r, d=0.9):
    """the flash: a 'fzzt' pop + the recharge whine rising"""
    n = ns(d); t = np.arange(n) / SR
    y = 0.8 * fit(nrm(G.zap(r, 0.09)), n)
    f = 1800 * (8000 / 1800) ** (np.clip(t / d, 0, 1) ** 0.7)
    wh = np.sin(phase(f)) + 0.2 * np.sin(phase(2 * f))
    y += 0.35 * wh * np.interp(t, [0, 0.05, 0.3, d], [0, 1, 0.7, 0])
    return fades(y, 0.0005, 0.05)
def ratchet(r, d, i0=0.12, i1=0.018, f0=1600, f1=3600):
    """THE CLOCK SPIN: an accelerating ratchet (gear clicks speeding up, pitch rising) + a rising geared whirr"""
    n = ns(d); y = np.zeros(n + ns(0.05)); tm = 0.0
    while tm < d:
        u = tm / d; f = f0 * (f1 / f0) ** u
        c = modal(0.04, [(f, 1.0, 0.004), (f * 1.9, 0.5, 0.002), (f * 0.5, 0.3, 0.006)], r) + hp(r.standard_normal(ns(0.04)), 3000) * np.exp(-tt(0.04) / 0.0008)
        G._place_mono(y, c * (0.6 + 0.4 * u), tm); tm += i0 * (i1 / i0) ** u
    y = nrm(y[:n]) + 0.25 * nrm(G.whirr(d, r, 140, 620))
    return fades(y, 0.005, 0.02)
def bulb_ping(r, m=91):
    """a bright little bulb 'PING' / 'plink' (glass bell + filament tink + a soft electric snap)"""
    y = nrm(celesta(m2f(m), 0.9, r, 0.9)) + 0.6 * fit(nrm(G.ding(r, m2f(m + 12), 1.0, 0.7)), ns(0.9)) + 0.4 * fit(nrm(G.clink(r, m2f(m) * 2, 0.1)), ns(0.9))
    y[:ns(0.01)] += 0.4 * hp(r.standard_normal(ns(0.01)), 4000) * np.exp(-tt(0.01) / 0.001)
    return fades(nrm(y), 0.0003, 0.08)
def warm_buzz(r, d=0.9):
    """the bulbs' warm electric buzz (a soft 100 Hz filament hum, swelling then settling)"""
    n = ns(d); t = np.arange(n) / SR; ph = phase(np.full(n, 100.0))
    y = lp(sum(np.sin(k * ph + k) / k ** 1.1 for k in range(1, 16)), 2500) * (0.85 + 0.15 * np.sin(TAU * 7 * t))
    return fades(y * np.interp(t, [0, 0.06, 0.4, d], [0, 1, 0.6, 0]), 0.01, 0.05)
def moth(r, d, pts, rate=19.0):
    """THE MOTH: a soft papery wing flutter (noise flaps at the wing rate, pitch-jittered), panned along pts = [(u, pan)]"""
    n = ns(d); t = np.arange(n) / SR
    fr_ = rate * (1 + 0.15 * smooth_noise(n, r, 3)); wph = phase(fr_)
    am = (0.5 + 0.5 * np.sin(wph)) ** 3
    z = bp(colored(n, r, 0.5), 500, 5000, 1) * am + 0.4 * lp(r.standard_normal(n), 600) * am
    z = nrm(z) * (0.75 + 0.25 * smooth_noise(n, r, 2)) * np.interp(t, [0, 0.15, d - 0.15, d], [0, 1, 1, 0])
    pv = np.interp(t / d, [p[0] for p in pts], [p[1] for p in pts]); th = (np.clip(pv, -1, 1) + 1) * np.pi / 4
    return fades(np.stack([z * np.cos(th), z * np.sin(th)]) * np.sqrt(2), 0.005, 0.03)
def lever(r, d=0.4, k=5):
    """WORKER B's lever: a creaky ratchet pull (wood creak + pawl clicks)"""
    y = fit(nrm(wood_creak(r, d, 40, 70, 1.2)), ns(d + 0.05)) * 0.7
    for j in range(k): G._place_mono(y, 0.8 * nrm(G.woodblock(r, 2200 - 120 * j, 1.0, 0.04)), d * j / k)
    return fades(nrm(y), 0.003, 0.03)
def toy_horn(r):
    """the crew's tiny cheer: a two-note toy horn (muted brass, no voice)"""
    a = G.mute_tpt(m2f(72), 0.14, 0.8, r); b = G.mute_tpt(m2f(77), 0.32, 0.8, r)
    return fades(add(a, at(b, 0.15)), 0.003, 0.05)
def screen_hum(r, d):
    """the camera screen's soft electronic hum + a faint high whine"""
    n = ns(d); t = np.arange(n) / SR; ph = phase(np.full(n, 120.0))
    y = lp(sum(np.sin(k * ph) / k for k in range(1, 10)), 1200) + 0.15 * np.sin(TAU * 5200 * t)
    return fades(y * np.interp(t, [0, 0.4, d - 0.6, d], [0, 1, 1, 0]), 0.05, 0.1)
def beep(r, f=2400, d=0.09):
    t = tt(d); return fades(np.sin(TAU * f * t) * (1 - np.exp(-t / 0.002)), 0.003, 0.015)
def zip_up(r, d=0.5):
    """the 'x1000' arrow: a rising slide-whistle-like zip"""
    return G.slide_whistle(r, [(0, 500), (d * 0.8, 2400), (d, 2350)], d)

# ============================ MUSIC (own; F major; bar = GLOW_P / 2, eighth = bar / 8, 8-bar phrase) ============================
CHD = {"F": (41, [65, 69, 72]), "Dm": (38, [65, 69, 74]), "Bb": (34, [65, 70, 74]), "C7": (36, [64, 67, 70]),
       "A7": (33, [64, 67, 73]), "Gm": (43, [65, 70, 74])}
PROG = ["F", "Dm", "Bb", "C7", "A7", "Dm", "Gm", "C7"]
THEME = [(0, 72, 2), (2, 77, 1), (3, 76, 1), (4, 77, 2), (6, 81, 2),
         (8, 81, 1), (9, 79, 1), (10, 77, 2), (12, 74, 1), (13, 76, 1), (14, 77, 2),
         (16, 74, 2), (18, 77, 1), (19, 79, 1), (20, 82, 2), (22, 81, 1), (23, 79, 1),
         (24, 79, 2), (26, 76, 1), (27, 72, 1), (28, 70, 2), (30, 72, 2),
         (32, 73, 2), (34, 76, 1), (35, 79, 1), (36, 81, 2), (38, 79, 1), (39, 76, 1),
         (40, 77, 2), (42, 74, 1), (43, 77, 1), (44, 81, 2), (46, 86, 2),
         (48, 82, 1), (49, 81, 1), (50, 79, 1), (51, 77, 1), (52, 74, 2), (54, 79, 2),
         (56, 76, 1), (57, 79, 1), (58, 82, 1), (59, 79, 1), (60, 76, 1), (61, 72, 1), (62, 74, 1), (63, 70, 1)]
FPC = {5, 7, 9, 10, 0, 2, 4}
def below3(m): return m - 3 if (m - 3) % 12 in FPC else m - 4
BAR = GLOW_P / 2; EF = BAR / 8; PHR = 8 * BAR
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0.0, style="host", lead=True):
    for j in range(int(np.floor((f0 - origin) / EF)) - 1, 10 ** 6):
        fr_ = origin + EF * j
        if fr_ >= f1: break
        if fr_ < f0 - 0.01: continue
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = int(j // 8); e = j % 8; bm, ch = CHD[PROG[bar % 8]]; nb = CHD[PROG[(bar + 1) % 8]][0]; t = F(fr_)
        if style == "march":
            if e in (0, 4):
                m = bm if e == 0 else bm + 7
                M(pan(brass(m2f(m + (12 if m < 40 else 0)), F(EF * 1.4), 0.8, r_(), "tuba", scoop=-12), -0.1), t, 0.10 * v)
            M(pan(G.woodblock(r_(), 1300 if e % 2 == 0 else 1700, 1.0, 0.06), 0.35), t, (0.06 if e % 2 == 0 else 0.035) * v)  # the belt chug
            if e in (2, 6):
                for q, c in enumerate(ch): M(pan(reed([m2f(c)], F(EF * 0.8), 0.7, r_()), 0.25), t + 0.003 * q, 0.035 * v)
            if e == 0 and bar % 2 == 0: M(pan(G.clank(r_(), 2400), 0.4), t, 0.025 * v)  # the tiny anvil clink
            continue
        if e in (0, 4, 6):
            m = bm if e == 0 else bm + 7 if e == 4 else nb + (1 if nb < bm else -1)
            M(pan(pluck(m2f(m + 12), 0.9, r_(), 0.5, 0.35, 0.2), -0.15), t, 0.20 * v)
            M(pan(sub_bass(m2f(m), F(EF * 1.2), 0.5), 0), t, 0.035 * v)
        if e in (2, 6): M(pan(brush(0.7, r_(), 0.22), -0.3), t, 0.045 * v)
        else: M(pan(brush(0.3, r_(), 0.12), -0.3), t, 0.018 * v)
        if e in (1, 3, 5, 7):
            for q, c in enumerate(ch): M(pan(pluck(m2f(c), 0.5, r_(), 0.25, 0.55, 0.15), 0.3), t + 0.004 * q, 0.03 * v)
        if style in ("proud", "bright") and e == 0 and bar % 2 == 0:
            M(pad([m2f(c) for c in ch], F(2 * BAR - 4), 0.5, r_(), att=0.4, rel=0.4, warm=1300, detune=6), t, 0.03 * v)
    if not lead: return
    for c in range(int((f0 - origin) // PHR) - 1, int((f1 - origin) // PHR) + 2):
        for o, m, dl in THEME:
            fr_ = origin + PHR * c + EF * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                if style == "march":
                    M(pan(marimba(m2f(m - 12), 0.8, r_(), 0.5), 0.15), F(fr_), 0.08 * v); continue
                M(pan(celesta(m2f(m + 12), 0.8, r_(), 1.0), 0.1), F(fr_), 0.10 * v)
                M(pan(musicbox(m2f(m + 12), 0.5, r_(), 1.0), 0.25), F(fr_), 0.025 * v)
                if dl >= 2: M(pan(marimba(m2f(below3(m)), 0.7, r_(), 0.6), -0.25), F(fr_ + EF), 0.05 * v)  # the glassy marimba counter
                if style in ("bright", "proud"): M(pan(glock(m2f(m + 12), 0.5, r_(), 0.8), -0.2), F(fr_), 0.025 * v)
                if style == "proud" and dl >= 2: M(pan(vibes(m2f(m), 0.6, r_(), 1.2), -0.2), F(fr_), 0.035 * v)

# 1 THE HOOK (0-85)
theme(0, 86, 1.0, origin=0.0, style="host")
ev(0, "MUSIC: the twinkly theme (own, F major: celesta lead + music box, plucked bass, brushes, glassy marimba counter), bar 0 downbeat ON frame 0")
ev(F(53), "MUSIC: 'Not a joke' THE DEADPAN: the music cuts to a dry beat of silence (53-68)")
U(pad([m2f(m) for m in (65, 69, 72, 76)], F(20), 0.5, r_(), att=0.25, rel=0.4, warm=1400, detune=9), F(30), 0.035, 0.0,
  "'right now' 29: a soft rising 'ooh' pad (synth, no voice)")
# 2 THE CELL (86-206): the steam-works march
theme(86, 207, 1.0, origin=0.0, style="march")
ev(F(86), "MUSIC: HARD CUT 86 THE CELL: the chugging steam-works march (tuba-ish bass, woodblock belt chug, reed chords, anvil clink, low marimba lead)")
U(pad([m2f(m) for m in (53, 60, 65, 69, 74)], F(36), 0.7, r_(), att=0.2, rel=0.8, warm=1500, detune=8), F(165), 0.05, 0, "'cells' 165: a widening chord")
# 3 THE MIRROR + LIGHTS OUT + THE CAMERA (207-419)
theme(207, 347, 0.7, origin=0.0, style="host", fade=([207, 300, 340, 347], [0.75, 0.9, 0.6, 0.4]))
ev(F(207), "MUSIC: HARD CUT 207 THE MIRROR: the theme, lighter (fades to the blackout)")
M(pan(add(pluck(m2f(72), 0.9, r_(), 0.4, 0.3, 0.2), at(pluck(m2f(77), 0.9, r_(), 0.5, 0.3, 0.2), 0.16)), 0.1), F(308), 0.16,
  name="the startle 308: a 'da-dum?' two-note question sting (pizz)")
M(pan(pluck(m2f(84), 0.8, r_(), 0.4, 0.6, 0.2), 0.3), F(326), 0.10, name="the scientist's wave: a light pizz (326)")
U(pad([m2f(m) for m in (36, 43, 48)], F(62), 0.8, r_(), att=0.15, rel=1.5, warm=500, detune=10,
      trem=lambda t: 0.85 + 0.15 * np.sin(TAU * 0.7 * t)), F(347), 0.07, 0, "'darkness' 347: the music drops out to a held low suspense tone (347-410)")
for j, (fr_, m) in enumerate(((351, 84), (357, 81), (363, 76), (369, 79), (381, 77))):
    U(pan(musicbox(m2f(m + 12), 0.6, r_(), 1.5), 0.15), F(fr_), 0.07, 0, "the dark: a single sparse music-box line (351-381)" if j == 0 else None)
# 4 THE TURN + 4 PM + THE MEME (420-633)
U(pad([m2f(m) for m in (41, 53, 60, 65, 67, 69, 72)], F(40), 1.0, r_(), att=0.3, rel=1.0, warm=1700, detune=8), F(466), 0.08, 0,
  "THE TURN 466: the warm sun swell (Fadd9 pad, 466-506) ...")
U(pan(chord(lambda m: brass(m2f(m), 0.7, 0.85, r_(), "horn", scoop=-25), (53, 60, 65, 69), ns(1.0)), 0), F(469), 0.05, 0, "... + a golden brass bloom (469)")
U(sparkle([84, 89, 93, 96, 101], 0.05, -0.3, 0.15, 0.6), F(468), 0.04, 0, "... + a bright chord-bloom sparkle")
theme(482, 533, 0.9, fade=([482, 492, 533], [0.35, 0.9, 1.0]), origin=0.0, style="bright")
ev(F(482), "MUSIC: the theme back, bright (glock doubling + pads) under 'the weird part' / the awe")
theme(533, 577, 1.0, origin=0.0, style="proud")
ev(F(533), "MUSIC: 'four' 533: the proud warm reprise (vibes + pads)")
for j, fr_ in enumerate(np.arange(577, 612, EF)):
    m = (53, 57, 60, 57, 55, 58, 62, 58)[j % 8]
    M(pan(pluck(m2f(m), 0.8, r_(), 0.25, 0.4, 0.2), -0.2), F(fr_), 0.17, name="THE MEME 577: the sneaky tip-toe pizz gag cue" if j == 0 else None)
    if j % 2 == 1: M(pan(musicbox(m2f((89, 93, 91, 96)[(j // 2) % 4]), 0.5, r_(), 0.8), 0.3), F(fr_), 0.05)
M(pan(reed([m2f(m) for m in (65, 69, 72, 76)], 0.9, 0.6, r_()), 0.0), F(589), 0.07, name="the smug soft 'mmm' chord (589, reed synth, no voice)")
ev(F(612.6), "MUSIC: ONE EYE pops open: the music stops dead (613-633)")
# 5 FOLLOW + THE LOOP (634-722)
theme(634, 723, 1.0, origin=GLOW_P, style="proud")
ev(F(634), "MUSIC: FOLLOW: the warm proud reprise (origin GLOW_P): bar 7 (the pickup run, 682.8-723) lands on 723 == frame 0 = bar 0 (THE LOOP)")

# ============================ THE GLOW HUM (cyc-locked, sample-exact loop) ============================
tN = np.arange(N) / SR; FR = tN * FPS
def lockf(f): return round(f * DUR) / DUR  # integer cycles per loop
pc = (FR / GLOW_P) % 1.0
hum = np.zeros(N)
for m, a in ((53, 0.8), (60, 0.6), (65, 0.7), (69, 0.45), (77, 0.25)):
    for det in (-0.6, 0.6):
        f = lockf(m2f(m) + det); hum += a * (np.sin(TAU * f * tN) + 0.12 * np.sin(TAU * 2 * f * tN + 0.5))
hum = lp(hum, 2500) * (0.88 + 0.12 * np.sin(TAU * lockf(5.0) * tN))  # the slow shimmer
breath_ = 0.55 + 0.45 * (0.5 - 0.5 * np.cos(TAU * pc))
gH = np.interp(FR, [0, 16, 19, 30, 45, 52, 68, 84, 85.9, 86, 206.9, 207, 340, 349, 470, 485, 530, 536, 560, 576, 585, 612, 633.9, 634, 723],
               [1, 1, 1.8, 1.5, 1.0, 0.8, 0.9, 1.4, 1.4, 0.25, 0.25, 0.6, 0.6, 0.12, 0.12, 0.7, 0.8, 1.9, 1.7, 1.0, 1.4, 1.2, 1.0, 1.0, 1.0])
humL = nrm(hum) * breath_ * gH
hum_st = np.stack([humL * (1 + 0.15 * np.sin(TAU * lockf(0.21) * tN)), humL * (1 - 0.15 * np.sin(TAU * lockf(0.21) * tN))])
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "u")], hum_st[:, a_:b_], 0.0, 0.035)
ev(0, "THE GLOW HUM: a soft detuned glass-harmonica chord (F), breathing once per GLOW_P (cyc-locked, 9 per loop), already sounding on frame 0")
ev(F(18), "THE GLOW HUM SWELLS on 'glowing' (18); dim in the cell; thins to a whisper in the dark (349-470); BLOOMS on 'four' (533-560)")
for k in range(LOOP_N):
    fr_ = (k + 0.5) * GLOW_P; g_ = float(np.interp(fr_, [0, 86, 87, 206, 207, 345, 350, 470, 480, 723], [1, 1, 0.3, 0.3, 0.7, 0.7, 0.1, 0.1, 1, 1]))
    if g_ > 0.05: S(sparkle([96 + (k % 3) * 2, 101 + (k % 2) * 2], 0.06, 0.3 * (-1) ** k, -0.3 * (-1) ** k, 0.6), F(fr_), 0.02 * g_, 0,
                    "the hum's sparkle twinkle on each breath peak" if k == 0 else None)

# ============================ BEDS (ambience) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(723)
# the bedroom at dusk: room tone + a far bird + the fairy lights' tiny shimmer
rt = norm2(G.room_tone(nB / SR, ra))
birds = fit(G.bird_chirps(nB / SR, ra, 0.12, "blackbird"), nB)
fairy = fit(G.sparkler(nB / SR, ra, 1.0), nB)
room = circ(0.6 * rt + 0.04 * pan(lp(nrm(birds), 4000), 0.6) + 0.025 * pan(nrm(fairy), -0.4), XL)
clock = np.zeros(N)
for k in range(24): G._place_mono(clock, lp(G.clock_tick(ra, tock=k % 2 == 1), 5000), F(9 + TOTAL / 24 * k))
# the cell: furnace crackle + roar, the conveyor rattle + roller squeak, steam hisses
d_cell = F(121) + 0.5
fur = lp(colored(ns(d_cell), ra, 1.5), 300) * (0.8 + 0.2 * smooth_noise(ns(d_cell), ra, 1.5))
crk = G.crackle(ra, d_cell, 25, (1200, 6000), None, 1.0)[:ns(d_cell)]
belt = G.rattle(d_cell, ra, 26)[:ns(d_cell)]
sq = np.zeros(ns(d_cell))
for k in range(int(d_cell / 0.9)): G._place_mono(sq, G.squeak(ra, 1500, 1650, 0.12, 0.5, 40), 0.3 + 0.9 * k)
hs = np.zeros(ns(d_cell))
for tm in (0.6, 2.2, 3.4): G._place_mono(hs, bp(ra.standard_normal(ns(0.7)), 3000, 9000, 1) * np.interp(tt(0.7), [0, 0.05, 0.7], [0, 1, 0]), tm)
cell = 0.7 * pan(nrm(fur), 0) + 0.25 * pan(nrm(crk), -0.2) + 0.12 * pan(nrm(belt), 0.3) + 0.06 * pan(nrm(sq), 0.4) + 0.05 * pan(nrm(hs), -0.5)
# the dark: a low cool room tone; the 4 pm flood: outdoor air + birds
dark = np.stack([lp(x, 450) for x in room]) * 0.7
wind = norm2(G.breeze(DUR, ra, 1.0, 0.15, 900))
osp = fit(G.bird_chirps(DUR, ra, 0.6, "sparrow"), N); osg = fit(G.bird_chirps(DUR, ra, 0.35, "blackbird"), N)
outdoor = 0.4 * wind + 0.12 * pan(lp(hp(nrm(osp), 2000), 7000), 0.6) + 0.09 * pan(lp(nrm(osg), 5000), 0.4)
inroom = np.interp(FR, [0, 85.9, 86, 206.9, 207, 344, 350, 633.9, 634, 723], [1, 1, 0, 0, 1, 1, 0, 0, 1, 1])
indark = np.interp(FR, [344, 350, 466, 480], [0, 1, 1, 0])
inout = np.interp(FR, [466, 482, 633.9, 634], [0, 0.8, 0.8, 0])
gclk = np.interp(FR, [0, 344, 350, 419.9, 420, 466, 472, 723], [1, 1, 0.5, 0.5, 1.6, 1.6, 0.6, 1])  # the slow tick loud in the dark wide
amb = room * inroom[None, :] + dark * indark[None, :] + outdoor * inout[None, :] + 0.05 * pan(clock * gclk * (1 - (FR >= 86) * (FR < 207)), -0.45)
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
place(B[(1, "a")], cell, 0.0, 1.6)
ev(0, "AMB: the bedroom at dusk: soft room tone, a far bird, a faint clock tick (24 per loop), the fairy lights' tiny shimmer (CIRCULAR 722 -> 0)")
ev(F(86), "AMB: THE CELL: furnace crackle + low roar, the conveyor rattle + roller squeak, steam hisses")
ev(F(347), "AMB: the dark: near-silence, a low cool room tone (the hush); the clock tick slow and close after the cut 420")
ev(F(466), "AMB: the 4 pm flood: outdoor air + birds (466-633)")

# ============================ SFX ============================
# 1 THE HOOK (0-85)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: a tight kick + a glassy shimmer-stab bell cluster + a tiny riser tail (peak < 40 ms)")
D(sparkle([89, 93, 96, 101, 105, 108], 0.03, -0.35, 0.14, 0.7), F(18), 0.14, 0, "'glowing' 18: a sparkle chime cluster (the hook word punch)")
S(sparkle([101, 105], 0.07, 0.2, -0.3, 0.6), F(40), 0.04, 0, "the palms: a tiny twinkle (40)")
D(add(nrm(G.bloop(150, 110, 0.25, 1.0, 0.08, 0.3)), 0.6 * nrm(thump(r_(), 140, 90, 1.0, 0.2, 0.05))), F(54), 0.20, 0, "THE DEADPAN: a single low comic 'bonk' (54)")
S(tink(r_(), 4800), F(63), 0.06, 0.1, "the slow-blink 'tink' (63)")
S(riser(r_(), F(18)), F(68), 0.08, 0.1, "the push to his cheek: a rising whoosh into the cut (68-86)")
# 2 THE CELL (86-206)
for j, fr_ in enumerate((90, 97, 104)):
    S(G.bloop(320 - 30 * j, 200, 0.12, 1.0, 0.04, 0.3), F(fr_), 0.05, 0.3, "WORKER A's food 'plonks' on the belt (90-104)" if j == 0 else None)
S(lever(r_(), F(12), 5), F(106), 0.10, -0.3, "WORKER B's lever: a creaky ratchet pull (106-118)")
for j, (fr_, p_) in enumerate(((94, 0.45), (112, -0.4), (127, 0.4), (152, -0.35), (186, 0.4))):
    S(shovel(r_(), 0.3), F(fr_), 0.12, p_, "shovel scrapes on the iron floor (94 / 112 / 127 / 152 / 186)" if j == 0 else None)
H(furnace_roar(r_(), 1.7), F(118.5), 0.5, 0, "'light' 119: THE FURNACE WHOOSH: a big warm roar-whoosh ...")
D(sparkle([91, 96, 98, 103, 105, 110, 112], 0.025, -0.4, 0.13, 0.7), F(120), 0.10, 0, "... + a bright photon sparkle burst ...")
for j, fr_ in enumerate((124, 130)):
    S(poof(r_()), F(fr_), 0.05, 0.25 - 0.1 * j, "... + a chimney 'puff-puff'" if j == 0 else None)
S(toy_horn(r_()), F(133), 0.05, -0.3, "the crew's tiny cheer: a two-note toy horn (133, no voice)")
S(G.bloop(500, 160, 0.2, 1.0, 0.06, 0.3), F(141), 0.06, 0.2, "'burning food' 141: the apple drops in: a 'plop' ...")
S(G.whoosh(0.6, r_(), 0.08, 300, 2500, 0.9, 0.25, 0.3), F(143), 0.07, 0.1, "... + a fiery flare 'fwoosh'")
S(G.whoosh(F(22), r_(), F(14), 200, 900, 0.9, 0.2, 0.2), F(128), 0.04, 0, "the glide back: a soft whoosh (128-150)")
for j, (fr_, p_) in enumerate(((168, -0.6), (175, 0.6), (183, -0.45), (191, 0.5))):
    S(add(nrm(poof(r_())) * 0.6, nrm(sparkle([98 + 2 * j, 103 + 2 * j], 0.05, p_, 0, 0.6)[0])), F(fr_), 0.035, p_,
      "'cells' 165: the neighbours' distant chimney puffs (soft sparkle pops, panned L / R)" if j == 0 else None)
# 3 THE MIRROR + LIGHTS OUT + THE CAMERA (207-419)
S(G.zing(r_(), 0.3, 4200, 5200), F(210), 0.03, 0.1, "the magnifier 'glint' (210)")
D(squint_squeak(r_(), 0.34, 650, 1100), F(213), 0.13, -0.15, "'eyes' 214: BEAN's SQUINT: a comic stretched-rubber squeak")
D(G.boing(r_(), 260, 0.5), F(222), 0.10, 0.4, "THE GAUGE pops up: a springy 'boing-up' (222)")
D(squint_squeak(r_(), 0.22, 900, 1500), F(229), 0.10, 0.4, "the gauge's needle squeak (229) ...")
D(zip_up(r_(), 0.42), F(232), 0.10, 0.2, "'thousand' 232: the 'x1000' arrow zips up ...")
D(G.ding(r_(), m2f(93), 1.0, 1.2), F(244), 0.10, 0.2, "... + its 'ding' at the top (244)")
S(G.slide_whistle(r_(), [(0, 1200), (0.05, 1260), (0.6, 380)], 0.62), F(256), 0.05, -0.1, "'too weak': a deflating slide-down 'pwoo' (256-275)")
for j, fr_ in enumerate((262, 266, 271)): S(tik(r_(), 3200), F(fr_), 0.03, 0.4, "the needle's tiny twitch ticks" if j == 0 else None)
S(G.slide_whistle(r_(), [(0, 900), (0.3, 300)], 0.32), F(290), 0.025, 0.4, "the gauge shrinks away: a reverse 'boing' slide (290)")
S(G.whoosh(F(30), r_(), F(18), 200, 1100, 0.9, 0.3, 0.2), F(300), 0.04, 0, "the glide reveal: a soft whoosh (300-330)")
S(roll_up(r_(), F(7))[::-1].copy(), F(336), 0.10, 0.45, "'total' the blackout blind pulled down: a fabric zip-rattle (336-343)")
H(lamp_click(r_()), F(347), 1.0, 0.3, "'darkness' 347: THE LAMP-OFF CLICK (a chunky switch) ...")
S(G.power_down(r_(), 0.7, 200, 45), F(347.5), 0.14, 0.1, "... + the lamp + fairy lights' power-down 'fwmm'; then THE HUSH")
S(rubber_creak(r_(), 0.12, 80, 140), F(362), 0.05, 0.4, "goggles down: a rubbery 'snap' (362)")
S(G.whirr(F(9), r_(), 600, 2400), F(365), 0.025, 0.4, "the camera's power-up whine rising (365-374)")
H(shutter(r_()), F(373.6), 1.0, 0.35, "'camera' 374: THE SHUTTER 'ka-CHUNK' ...")
D(flash(r_(), 0.9), F(374), 0.18, 0.35, "... + the flash 'fzzt' pop + the whine")
S(sparkle([84, 88, 91, 96, 100], 0.08, 0.2, 0.05, 0.6), F(376), 0.03, 0.3, "the screen develops: a rising electronic shimmer (376-385) ...")
D(beep(r_(), 2600), F(386), 0.06, 0.35, "... + a tiny 'beep' (386)")
S(G.squeak(r_(), 1300, 1700, 0.15, 1.0, 40), F(392), 0.035, 0.0, "'cheese': a squeaky comic grin 'eek' (392, synth squeak)")
S(screen_hum(r_(), F(32)), F(388), 0.05, 0.35, "THE PAUSE: the camera screen's soft hum (388-420)")
# 4 THE TURN + 4 PM + THE MEME (420-633)
D(ratchet(r_(), F(9), 0.16, 0.10, 1200, 1500), F(433), 0.10, -0.25, "the pause after the cut: the clock hands start to creep (433-442: slow ratchet clicks) ...")
D(ratchet(r_(), F(23), 0.09, 0.016, 1500, 3800), F(443), 0.15, -0.25, "THE CLOCK SPIN 443-466: accelerating ratchets, rising pitch")
H(G.ding(r_(), m2f(84), 1.0, 1.6), F(466), 0.45, -0.25, "4:00 466: the clock DING ...")
D(roll_up(r_(), F(9)), F(466.5), 0.25, 0.45, "... + the blind's snap-up rattle + roller 'brrrrt' (466-474)")
S(whoomph(r_(), 1.2), F(467), 0.12, 0.2, "... + the sun 'whoomph' (467-500) + birds")
S(sparkle([96, 100, 103, 108, 112], 0.045, -0.2, 0.12, 0.6), F(470), 0.03, 0.2, "the squint: a bright shimmer (470-480)")
S(G.whoosh(F(24), r_(), F(14), 250, 1300, 0.9, 0.25, 0.2), F(492), 0.04, 0, "the glide to the clock: a soft whoosh (492-516)")
for j, fr_ in enumerate((500, 515)): S(G.clock_tick(r_(), tock=j % 2 == 1), F(fr_), 0.04, -0.3, "a gentle tick-tock" if j == 0 else None)
D(G.ding(r_(), m2f(96), 1.0, 1.6), F(533), 0.20, 0, "'four' 533: a bright DING ...")
for j, (fr_, m) in enumerate(((535, 81), (541, 77))):
    S(fm_bell(m2f(m), 1.6, 0.7, 2.0, 2.0, 0.3, 0.9, r_()), F(fr_), 0.06, -0.3, "... + the clock chime (two warm bell notes 535 / 541) + THE GLOW HUM BLOOMS" if j == 0 else None)
S(G.whoosh(F(22), r_(), F(14), 250, 1500, 0.9, 0.25, 0.2), F(556), 0.04, 0, "the push-in: a soft whoosh (556-578)")
S(G.squeak(r_(), 500, 900, 0.22, 1.0, 26), F(581), 0.05, 0, "the cheek-inflate squeak (581-588)")
K(bulb_ping(r_(), 91), F(585.5), 1.0, -0.3, "THE MEME 'cheeks' 585: the double bulb 'PLINK' (left cheek) ...")
K(bulb_ping(r_(), 96), F(590), 1.0, 0.3, "... 'PLINK' (right cheek, 590)")
S(warm_buzz(r_(), 1.0), F(586), 0.08, 0, "... + a warm electric bulb buzz")
K(moth(r_(), F(28), [(0, 0.95), (0.5, 0.6), (1, 0.2)]), F(590), 2.2, 0, "THE MOTH FLUTTER 590-618: a papery wing flutter panned in from screen-right")
D(tik(r_(), 2200), F(618), 0.10, 0.2, "the moth lands: 'tik' (618)")
D(G.bloop(330, 250, 0.16, 1.0, 0.05, 0.2), F(614), 0.16, -0.1, "ONE EYE pops open (612-620): a single deadpan 'boop' (614)")
K(moth(r_(), F(12), [(0, -0.6), (0.3, 0.5), (0.6, -0.3), (1, 0.6)], 21.0), F(622), 2.0, 0, "the second moth's flutter circles (622-633)")
# 5 FOLLOW + THE LOOP (634-722)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(636), 0.06, 0.3, "the FOLLOW sign 'bloop' (636) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(639), 0.03, 0.3, "... + sparkle (639-646)")
S(tink(r_(), 4800), F(673), 0.06, -0.2, "the wink 'tink' (673)")
for j, fr_ in enumerate((690, 694)):
    S(poof(r_()), F(fr_), 0.05, (0.35, 0.15)[j], "THE POOF: two soft 'pff' puffs (690, 694)" if j == 0 else None)
S(riser(r_(), F(24)), F(699), 0.06, 0, "the settle back into the hook pose: a rising whoosh (699-723) building into frame 0's HIT")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "u": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12),
      "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.10), "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.05),
      "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.07), "k": (make_ir(0.8, 71, pre=0.01, hf=0.8), 0.10)}
CELL_IR = (make_ir(0.55, 13, pre=0.006, hf=0.45), 0.14)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = CELL_IR if (k in "sdm" and CUTS[i] == 86) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 722 -> 0: no fade; room bed, clock and THE GLOW HUM are circular; the FOLLOW pickup bar + the riser land on frame 0's HIT + downbeat")
# the music's own stops: the deadpan (53-68), the blackout (347) through the turn (482), the meme's eye-pop (613-634)
gm = np.interp(FR, [0, 53.2, 53.8, 67.6, 68.2, 346.6, 347.4, 481.5, 482, 612.4, 613.0, 633.9, 634], [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1])
BUS["m"] = BUS["m"] * gm[None, :] + BUS["u"]
ev(F(389), "THE PAUSE 389-443: NO melody; the screen hum, then (hard cut 420) the cool dark room + the slow clock tick; the hands start to creep (433)")
# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.5)); SFX_T = float(os.environ.get("SFX_T", -20.0))
HIT_REL = float(os.environ.get("HIT_REL", -0.5)); AMB_T = float(os.environ.get("AMB_T", -34.0))
STING_REL = float(os.environ.get("STING_REL", 1.5))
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
for a_, b_, lab_ in [(0, 86, "HOOK"), (86, 207, "CELL"), (207, 347, "MIRROR"), (347, 443, "DARK+PAUSE"), (443, 577, "TURN+4PM"), (577, 634, "MEME"), (634, 723, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1); ms_ = momentary(s * g_, 0.1); mmu = momentary(m * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("FURNACE 119", 118, 128), ("LAMP 347", 347, 352), ("SHUTTER 374", 373, 380), ("DING 466", 466, 472), ("PLINKS 585-595", 585, 596), ("MOTH 597-618", 597, 618), ("MOTH2 622-633", 622, 633)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "hit/sting momentary", round(float(mh[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for lab_, a_, b_ in (("GLOWING 18", 18, 26), ("SHOVEL 94", 94, 100), ("SQUINT 213", 213, 222), ("GAUGE 229-236", 229, 238), ("FLASH 374", 374, 382),
                     ("RATCHET 443-466", 443, 466), ("FOUR DING 533", 533, 540), ):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx momentary", round(float(ms_[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
