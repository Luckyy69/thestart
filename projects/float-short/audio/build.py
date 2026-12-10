# Sound for "Floating Arm" (FloatShort), Bean Stories: 39.5333 s (1186 frames @ 30 fps), 48 kHz stereo, N = 1897600.
# Adapted from rumble-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions (vox / hup / grunt / hm / sigh / oof / whoa / babble / hurrah / yawn / wheee ...) are used: the "phew" is a
# filtered air puff, the strain is a rubbery stick-slip creak, the crowd gasp is a noise swell, the "SOLD!" is a brass stab. Melodies are original.
# Cues keyed off /home/user/lookmatch/FLOAT_BRIEF.md (AUDIO) + src/videos/float/story.ts (BEAT, CUTS, heroUp, PULSE_P) + ../voice/words.json.
# THE CONCEPT: "A PUPPET ON INVISIBLE STRINGS".
#   (1) THE FLOAT (own bus, circular): a breathy rising "balloon" shimmer whose pitch FOLLOWS heroUp (the arm angle), wobbling like a
#       helium balloon + music-box sparkles; faint under frame 0 / THE LOOP, full in THE FLOAT (660-778), under the bench.
#   (2) THE SIGNAL: a warm "bzzt-thrum" (filtered saw blip + tiny zap) per pulse (PULSE_P 14 frames) + a low motor hum when the lever is ON.
#   (3) An own tiptoeing "puppet" theme in C major (pizzicato bass + chords, a bassoon lead, celesta, brushes; quarter = 16 frames,
#       bar = 64, 8 bars = 512). Hook origin 0; FOLLOW origin 674 so the theme's bar 0 lands on 1186 == frame 0 (THE LOOP).
#   (4) A pompous mock-baroque harpsichord + brass fanfare for THE MEME (own, D major), CUT DEAD at 1101.
# Hard cuts = per-section buffers with 4 ms ramps. THE HOLD (530-588) = room tone + timer ticks + faint creaks only; 588 THE DING.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, short_term, modal, limiter)
from instruments import (m2f, glock, pluck, pad, celesta, bassoon, brass, sub_bass, timpani, brush, musicbox, vibes, cello, harpsichord)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1186
DUR = TOTAL / FPS; N = 1897600
assert N == ns(DUR) and SR == 48000 and abs(DUR - 39.5333) < 1e-3 and TOTAL * SR // FPS == N == 1897600
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261210 + 33)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 302, 509, 779, 844, 1054, 1101, 1186]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry, hits, ambience, meme fanfare
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("MEME: " + name) if name else None, norm=False)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def norm2(x): return x / (np.abs(x).max() + 1e-9)

# ---------------- heroUp (port of story.ts): the arm's abduction angle in degrees, per global frame
def smooth(x): u = np.clip(x, 0, 1); return u * u * (3 - 2 * u)
def keys(f, Kp):
    f = np.asarray(f, float); y = np.full(f.shape, float(Kp[-1][1])); done = f <= Kp[0][0]
    y[done] = Kp[0][1]
    for i in range(len(Kp) - 1):
        (xa, ya), (xb, yb) = Kp[i], Kp[i + 1]
        m = (~done) & (f < xb)
        y[m] = ya + (yb - ya) * smooth((f[m] - xa) / (xb - xa)); done = done | m
    return y
def hero_up(f):
    f = np.asarray(f, float); y = np.zeros(f.shape)
    y1 = keys(f, [[0, 48], [34, 60], [40, 68], [44, 66], [50, 58], [62, 2], [66, 0]]) + np.where(f >= 140, 13 * smooth((f - 140) / 9), 0)
    y3 = np.where(f < 589, 13, np.where(f < 656, keys(f, [[589, 13], [596, 0]]), keys(f, [[656, 0], [660, 3], [664, 2], [690, 22], [718, 62], [778, 85]])))
    y5 = keys(f, [[844, 70], [897, 112], [900, 114], [916, 104], [940, 100]])
    y6 = keys(f, [[1054, 128], [1062, 150]])
    y7 = keys(f, [[1101, 128], [1134, 128], [1146, 120], [1164, 38], [1168, 37], [1186, 48]])
    y = np.where(f < 302, y1, y); y = np.where((f >= 509) & (f < 779), y3, y); y = np.where((f >= 844) & (f < 1054), y5, y)
    y = np.where((f >= 1054) & (f < 1101), y6, y); y = np.where(f >= 1101, y7, y)
    return y
assert abs(float(hero_up(np.array([1186.0]))[0]) - float(hero_up(np.array([0.0]))[0])) < 1e-9

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    """a soft filtered-noise air puff; not a voice"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)[:n]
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
def rubber_strain(r, d=0.6, r0=30, r1=70, scale=1.0):
    """a rubbery strain creak (palm pushing the elbow / the operator straining)"""
    x = G.creak(d, r, r0, r1, G.RUBBER, [(0, 0), (0.2, 1), (0.75, 0.8), (1, 0)], rough=0.2, noise=0.02, scale=scale)
    return fades(nrm(x), 0.01, 0.04)
def wood_strain(r, d=0.8, r0=25, r1=45):
    x = G.creak(d, r, r0, r1, G.WOOD, [(0, 0), (0.3, 1), (0.8, 0.7), (1, 0)], rough=0.15, noise=0.03, scale=0.7)
    return fades(nrm(x), 0.01, 0.05)
def plonk(r, f=180):
    t = tt(0.35); y = np.sin(phase(np.geomspace(f * 1.6, f, len(t)))) * np.exp(-t / 0.07) * (1 - np.exp(-t / 0.002))
    y += 0.4 * lp(r.standard_normal(len(t)), 700) * np.exp(-t / 0.01)
    return fades(y, 0.0005, 0.05)
def thup(r):
    d = 0.3; t = tt(d)
    y = np.sin(phase(np.geomspace(180, 70, len(t)))) * np.exp(-t / 0.05) * (1 - np.exp(-t / 0.003))
    y += 0.4 * lp(r.standard_normal(len(t)), 400) * np.exp(-t / 0.02)
    return fades(lp(y, 900), 0.001, 0.05)
def hop_boing(r, f0=230):
    return fades(add(nrm(G.boing(r, f0, 0.5)) * 0.8, 0.5 * nrm(fwip(r, 0.14))), 0.0008, 0.06)
def thunk(r):
    """the back of the hand meets the jamb: a wooden THUNK (door-frame knock + low body)"""
    return fades(add(nrm(G.knock(r, 1.0)), 0.9 * nrm(thump(r, 150, 60, 1.0, 0.3, 0.05)), 0.3 * nrm(fit(G.creak(0.2, r, 60, 40, G.WOOD), ns(0.25)))), 0.0005, 0.06)
def ratchet(r, d=0.3, rate=38):
    y = np.zeros(ns(d + 0.08)); tm = 0.0
    while tm < d: G._place_mono(y, G.timer_tick(r, 0.5 + 0.5 * tm / d), tm); tm += 1 / rate * r.uniform(0.85, 1.15)
    return fades(y, 0.001, 0.03)
def timer_ding(r):
    """a bright kitchen-timer bell: 3 quick strikes, decaying (own; not a notification sound)"""
    y = np.zeros(ns(2.0)); f = 2093.0
    for t0, a in ((0.0, 1.0), (0.09, 0.75), (0.18, 0.55)):
        b = modal(1.6, [(f, 1.0, 0.6), (f * 2.76, 0.45, 0.25), (f * 5.40, 0.2, 0.1), (f * 0.5, 0.15, 0.5)], r)
        b = b + hp(r.standard_normal(len(b)), 3000) * np.exp(-np.arange(len(b)) / SR / 0.0008) * 0.5
        G._place_mono(y, b * a, t0)
    return fades(y, 0.0004, 0.2)
def ka_chunk(r):
    """the big lever YANK: a ratchet + a heavy metal KA-CHUNK + a low thump"""
    y = np.zeros(ns(1.0))
    G._place_mono(y, 0.35 * nrm(ratchet(r, 0.12, 50)), 0.0)
    G._place_mono(y, 0.6 * nrm(G.clank(r, 300, 1.0)), 0.11)
    G._place_mono(y, 1.0 * nrm(thump(r, 120, 45, 1.0, 0.5, 0.09)), 0.12)
    G._place_mono(y, 0.5 * nrm(G.clank(r, 520, 1.0)), 0.16)
    return fades(np.tanh(1.3 * nrm(y)), 0.0005, 0.1)
def lever_clunk(r, f=420):
    return fades(add(0.6 * nrm(G.clank(r, f, 1.0)), nrm(thump(r, 130, 60, 1.0, 0.3, 0.05))), 0.0005, 0.05)
def power_up(r, d=0.9):
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = 40 * 2 ** (1.3 * (1 - np.exp(-u * 4)))
    ph = phase(f); y = sum(np.sin(k * ph + k) / k for k in range(1, 10))
    y = lp(y, 900) * np.interp(u, [0, 0.15, 1], [0, 1, 0.6])
    return fades(y, 0.01, 0.15)
def bzzt(r, d=0.67, f0=180, f1=70, zap=True):
    """THE SIGNAL: a warm electric 'bzzt-thrum': a filtered saw blip gliding down + a tiny zap on the onset"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** u
    ph = phase(f); y = sum(np.sin(k * ph + 0.4 * k) / k for k in range(1, 18))
    y = shape(y, lambda T, Fq: 1 / (1 + (Fq[:, None] / (2500 - 1800 * np.clip(T / d, 0, 1))[None, :]) ** 2), 1024, 256)[:n]
    am = 0.75 + 0.25 * np.sin(TAU * 32 * t)
    env = np.clip(t / 0.01, 0, 1) * np.interp(u, [0, 0.2, 0.8, 1], [0.8, 1, 0.8, 0])
    y = nrm(y) * am * env
    if zap: G._place_mono(y, 0.3 * nrm(G.zap(r, 0.12)), 0.0)
    return fades(y, 0.002, 0.03)
def whumpf(r):
    """the pulse hits the shoulder: a soft squishy WHUMPF"""
    y = add(nrm(thump(r, 110, 45, 1.0, 0.6, 0.12)), 0.5 * nrm(lp(G.splort(r, 0.4), 1500)), 0.4 * nrm(breath(r, 0.35, 300, 900, False, 0.01)))
    return fades(np.tanh(1.2 * nrm(y)), 0.001, 0.08)
def goo_bed(r, d):
    """slow gloopy bubbles + a stretchy creak, rising"""
    n = ns(d); u = np.arange(n) / n
    y = nrm(G.bubbles(d, r, 6 + 12 * u, 120, 600, (0.02, 0.07), 0.4 + 0.6 * u, rise=(2, 5)))
    y = y + 0.35 * nrm(G.creak(d, r, 15, 40, G.RUBBER, [(0, 0.2), (0.6, 0.6), (1, 1.0)], rough=0.25, noise=0.01, scale=0.5))[:n] * u
    return fades(lp(y, 2500), 0.05, 0.05)
def squelch(r):
    """'stuck': a sticky SQUELCH-SHLUCK + a glossy ting"""
    y = add(nrm(G.splort(r, 0.5)), 0.7 * nrm(fit(G.shloop(r, 0.45), ns(0.5))))
    y = fit(y, ns(0.9)); G._place_mono(y, 0.3 * nrm(glock(m2f(96), 0.7, r, 0.7)), 0.12)
    return fades(np.tanh(1.2 * nrm(y)), 0.001, 0.08)
def nngk(r, d=0.35):
    """a rubbery straining stretch on every heave (no voice)"""
    x = nrm(G.creak(d, r, 22, 60, G.RUBBER, [(0, 0), (0.25, 1), (0.8, 0.8), (1, 0)], rough=0.25, noise=0.02, scale=0.7))
    x = fit(x, ns(d + 0.1)); G._place_mono(x, 0.4 * nrm(G.squeak(r, 500, 380, min(0.2, d), 1.0, 22)), 0.05)
    return fades(x, 0.004, 0.04)
def flub(r, k=4, gap=0.11):
    """floppy arm shake: flub-flub-flub (low air flaps + a rubbery wobble)"""
    y = np.zeros(ns(gap * k + 0.3))
    for j in range(k):
        f = G.flap(r, 0.12, 1.0, 200, 1500) + 0.6 * fit(np.sin(phase(np.geomspace(140, 90, ns(0.12)))) * np.exp(-tt(0.12) / 0.04), ns(0.12))
        G._place_mono(y, f * (1 - 0.1 * j), gap * j)
    return fades(y, 0.001, 0.05)
def wub(r, d=0.5, f=110):
    t = tt(d); am = np.exp(-t / (d / 2.5)) * (0.5 + 0.5 * np.cos(TAU * 7 * t))
    y = np.sin(phase(f * (1 + 0.15 * np.sin(TAU * 7 * t)))) * am
    return fades(y, 0.005, 0.05)
def tik(r):
    t = tt(0.05); return fades(np.sin(TAU * 1800 * t) * np.exp(-t / 0.008) + 0.3 * hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001), 0.0003, 0.01)
def whee(r, d, f0, f1):
    """the floaty 'whee' glissando: a breathy slide-whistle rising (an instrument, no voice)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** (u ** 0.8) * (1 + 0.012 * np.sin(TAU * 5.5 * t))
    y = np.sin(phase(f)) + 0.1 * np.sin(2 * phase(f)) + 0.15 * nrm(bp(colored(n, r, 0.3), 1500, 6000, 1))
    env = np.interp(u, [0, 0.15, 0.8, 1], [0, 1, 0.8, 0])
    return fades(y * env, 0.005, 0.03)
def harp_gliss(r, ms, d):
    y = np.zeros(ns(d + 1.5))
    for j, m in enumerate(ms): G._place_mono(y, G.harp(m2f(m), 0.6, r, 1.4), d * j / len(ms))
    return fades(y, 0.002, 0.2)
def crunch(r):
    return fades(add(nrm(G.chomp(r)), 0.5 * nrm(G.crackle(r, 0.25, 500, (1500, 8000), [(0, 1), (1, 0)], 1.0))), 0.0005, 0.06)
def chew(r, d):
    y = np.zeros(ns(d)); tm = 0.05
    while tm < d - 0.2:
        G._place_mono(y, G.crackle(r, 0.1, 300, (1200, 6000), [(0, 1), (1, 0)], 1.0) + 0.4 * fit(lp(r.standard_normal(ns(0.1)), 400) * np.exp(-tt(0.1) / 0.02), ns(0.1)), tm)
        tm += F(7) * r.uniform(0.9, 1.1)
    return fades(y, 0.01, 0.05)
def chain_click(r):
    """the lamp pull-chain: chain rattle + the switch CLICK"""
    y = np.zeros(ns(0.6))
    for j in range(5): G._place_mono(y, 0.3 * nrm(G.clink(r, None, 0.06)), 0.012 * j)
    G._place_mono(y, 1.0 * nrm(G.switch_click(r)), 0.02)
    return fades(y, 0.0003, 0.05)
def fzzt_off(r, d=0.22):
    n = ns(d); t = np.arange(n) / SR
    y = hp(G.zap(r, d)[:n], 400) * np.exp(-t / 0.06)
    y = y + 0.5 * np.sin(TAU * 100 * t) * np.exp(-t / 0.05)
    return fades(y, 0.001, 0.05)
def tag_pop(r, f0=380, f1=1300):
    return fades(add(nrm(G.bloop(f0, f1, 0.16, 1.0, 0.05, 0.2)), 0.35 * nrm(fit(G.tick(r, 4000, 0.002, 1.0), ns(0.16)))), 0.0005, 0.04)
def flex_creak(r):
    return fades(nrm(G.creak(0.45, r, 35, 80, [(300, 6, 1.0), (700, 7, 0.6), (1400, 8, 0.3)], [(0, 0), (0.3, 1), (0.8, 0.8), (1, 0)], 0.2, 0.05)), 0.005, 0.04)
def glow_hum(r, d=0.9, f=220, rise=1.0):
    n = ns(d); t = np.arange(n) / SR; u = t / d
    fq = f * 2 ** (rise * np.interp(u, [0, 0.6, 1], [0, 1, 1])) * (1 + 0.006 * np.sin(TAU * 5 * t))
    ph = phase(fq); y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    return fades(y * np.interp(u, [0, 0.35, 0.8, 1], [0, 1, 0.7, 0]), 0.02, 0.1)
def gavel_bang(r):
    """a huge wooden BANG: a hard knock + a low boom + a wood crack + a short slap"""
    y = add(nrm(G.knock(r, 1.0)), 1.0 * nrm(thump(r, 160, 40, 1.0, 0.8, 0.14)), 0.5 * nrm(fit(G.wood_crack(r), ns(0.8))),
            0.4 * nrm(hp(r.standard_normal(ns(0.08)), 1000) * np.exp(-tt(0.08) / 0.006)))
    return fades(np.tanh(1.5 * nrm(y)), 0.0003, 0.12)
def gasp_swell(r, d=0.5):
    """a crowd 'gasp' WITHOUT voices: a quick rising band of breathy noise"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    fc = lambda T: np.interp(T, [0, d], [700, 1800])
    z = shape(colored(n, r, 0.5), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.6) ** 2), 512, 128)[:n]
    return fades(nrm(z) * np.interp(u, [0, 0.25, 1], [0, 1, 0]) ** 1.2, 0.01, 0.05)
def murmur(r, d):
    """a posh small-crowd murmur WITHOUT voices: slowly wandering resonant noise bands"""
    n = ns(d); y = np.zeros(n)
    for j in range(5):
        c = 320 + 110 * j
        z = shape(colored(n, r, 0.6), lambda T, Fq: np.exp(-0.5 * ((Fq[:, None] - c * (1 + 0.1 * np.sin(0.9 * T + j))[None, :]) / (45 + 10 * j)) ** 2), 2048, 512)[:n]
        y += nrm(z) * (0.6 + 0.4 * smooth_noise(n, r, 2.0))
    return fades(lp(y, 1500), 0.05, 0.05)
def bonk(r):
    """the giraffe's chin lands on his head: a hollow cartoon 'bonk'"""
    return fades(add(nrm(G.boink(r, 210, 1.0)), 0.8 * nrm(G.woodblock(r, 520, 1.0, 0.2)), 0.5 * nrm(fit(thump(r, 170, 90, 1.0, 0.2, 0.04), ns(0.3)))), 0.0005, 0.05)
def bwomp(r, ms=(46, 41), d=0.55):
    y = np.zeros(ns(d + 0.5)); L = d / len(ms)
    for j, m in enumerate(ms): G._place_mono(y, bassoon(m2f(m), L * (0.9 if j < len(ms) - 1 else 1.4), 0.8, r), L * j)
    return fades(y, 0.003, 0.06)
def chord(fn, ms, n):
    return sum(fit(fn(m), n) for m in ms)

# ============================ MUSIC (own; C major; quarter = 16 frames, bar = 64, 8 bars = 512) ============================
CHD = {"C": (36, [60, 64, 67]), "Am": (33, [57, 60, 64]), "Dm": (38, [57, 62, 65]), "G7": (31, [59, 65, 67]), "A7": (33, [57, 61, 67])}
PROG = ["C", "Am", "Dm", "G7", "C", "A7", "Dm", "G7"]
# the tiptoeing "puppet" theme (own): (eighth offset, midi, length in eighths); 64 eighths = 512 frames; bar 7 = the pickup into bar 0
THEME = [(0, 60, 1), (1, 64, 1), (2, 67, 1), (4, 66, 1), (5, 67, 1), (6, 72, 2),
         (8, 69, 1), (9, 67, 1), (10, 64, 1), (12, 63, 1), (13, 64, 1), (14, 57, 2),
         (16, 62, 1), (17, 65, 1), (18, 69, 1), (20, 68, 1), (21, 69, 1), (22, 74, 2),
         (24, 71, 1), (25, 69, 1), (26, 67, 1), (27, 65, 1), (28, 62, 2), (30, 59, 1), (31, 62, 1),
         (32, 60, 1), (33, 64, 1), (34, 67, 1), (36, 72, 1), (37, 71, 1), (38, 72, 2),
         (40, 73, 2), (42, 69, 1), (43, 67, 1), (44, 64, 1), (45, 61, 1), (46, 64, 2),
         (48, 65, 1), (49, 69, 1), (50, 74, 2), (52, 72, 1), (53, 69, 1), (54, 65, 2),
         (56, 67, 1), (58, 65, 1), (59, 62, 1), (60, 59, 1), (61, 62, 1), (62, 65, 1), (63, 59, 1)]
EF, BAR, PHR = 8, 64, 512
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0, style="hall"):
    for j in range(int(np.floor((f0 - origin) / EF)) - 1, 10 ** 6):
        fr_ = origin + EF * j
        if fr_ >= f1: break
        if fr_ < f0: continue
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = int(j // 8); e = j % 8; bm, ch = CHD[PROG[bar % 8]]; t = F(fr_)
        if style in ("hall", "follow", "push"):
            if e in (0, 4): M(pan(pluck(m2f(bm + (0 if e == 0 else 7) + 12), 0.85, r_(), 0.35, 0.35, 0.2), -0.2), t, 0.14 * v)
            if e in (2, 6):
                for c in ch: M(pan(pluck(m2f(c), 0.5, r_(), 0.18, 0.5, 0.15), 0.25), t, 0.035 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(30), 0.5), 0), t, 0.04 * v)
            if e in (2, 6): M(pan(brush(0.7, r_(), 0.25), -0.3), t, 0.05 * v)
            if e % 2 == 1: M(pan(brush(0.3, r_(), 0.1), 0.3), t, 0.025 * v)
            if style == "push" and e % 2 == 1: M(pan(pluck(m2f(bm + 24), 0.6, r_(), 0.15, 0.6, 0.15), 0.1), t, 0.06 * v)
        elif style == "gadget":
            m = bm + 12 + (0, 12, 7, 12)[e % 4]
            M(pan(pluck(m2f(m), 0.75 if e % 2 == 0 else 0.5, r_(), 0.2, 0.45, 0.2), -0.2), t, 0.11 * v)
            M(pan(G.clock_tick(r_(), tock=(e % 2 == 1), g=1.0), 0.45), t, 0.018 * v)
            if e == 3: M(pan(G.woodblock(r_(), 1250, 1.0), -0.4), t, 0.025 * v)
            if e == 0 and bar % 2 == 0: M(pan(G.whirr(0.35, r_(), 300, 700), 0.5), t + F(4), 0.012 * v)
            if e == 0: M(pan(sub_bass(m2f(bm), F(30), 0.5), 0), t, 0.04 * v)
        elif style == "lazy":
            if e == 0: M(pan(pluck(m2f(bm + 12), 0.7, r_(), 0.6, 0.3, 0.2), -0.2), t, 0.13 * v)
            if e == 4: M(pan(pluck(m2f(bm + 19), 0.6, r_(), 0.5, 0.3, 0.2), -0.2), t, 0.10 * v)
            if e in (2, 6): M(pan(brush(0.5, r_(), 0.35, True), -0.3), t, 0.045 * v)
            if e == 0: M(pad([m2f(c) for c in ch], F(60), 0.6, r_(), att=0.3, rel=0.5, warm=900, detune=6), t, 0.03 * v)
    for c in range(int((f0 - origin) // PHR) - 1, int((f1 - origin) // PHR) + 2):
        for o, m, dl in THEME:
            fr_ = origin + PHR * c + EF * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                if style == "gadget":
                    if o % 2 == 0: M(pan(glock(m2f(m + 12), 0.55, r_(), 0.9), 0.25), F(fr_), 0.03 * v)
                elif style == "lazy":
                    if dl >= 2 or o % 4 == 0: M(pan(vibes(m2f(m), 0.6, r_(), 1.4), 0.2), F(fr_), 0.08 * v)
                else:
                    M(pan(bassoon(m2f(m - 12), F(EF * dl) * (0.55 if dl == 1 else 0.8), 0.8, r_()), 0.12), F(fr_), 0.09 * v)
                    if style in ("hall", "follow") and dl >= 2: M(pan(celesta(m2f(m + 12), 0.5, r_(), 0.9), 0.3), F(fr_), 0.03 * v)
                    if style == "follow" and dl == 1 and o % 4 == 0: M(pan(celesta(m2f(m + 12), 0.4, r_(), 0.7), 0.3), F(fr_), 0.02 * v)

theme(0, 149, 1.0, style="hall")
ev(0, "MUSIC: the curious tiptoeing 'puppet' theme (own, C major: pizz bass + chords, bassoon lead, celesta, brushes), sounding at 0 (bar 0)")
theme(149, 302, 0.8, origin=0, style="push")
ev(F(149), "MUSIC: 'press' (149): the theme settles into a determined tiptoe (pizz eighths), under a building tension bed")
M(pad([m2f(m) for m in (43, 50, 55, 56)], F(302 - 149) + 0.05, 1.0, r_(), att=4.0, rel=0.05, warm=700, detune=12), F(149), 0.045, 0,
  "PUSH: a building tension bed (149-302): a slowly opening strained string cluster")
theme(302, 509, 1.0, fade=([302, 397, 466, 509], [1.0, 1.0, 0.75, 0.75]), origin=302, style="gadget")
ev(F(302), "MUSIC: THE CONTROL ROOM: the busier gadget variant (pizz octaves, tick-tock, woodblock, servo whirrs, glock theme)")
M(pad([m2f(m) for m in (38, 45, 51, 56)], F(509 - 397) + 0.05, 1.0, r_(), att=3.0, rel=0.05, warm=900, detune=14), F(397), 0.04, 0,
  "THE GOO: the tension cluster climbs under 'the longer you push' (397-509)")
M(pan(cello(m2f(56), F(527 - 509), 0.6, r_(), att=0.02, rel=0.1, vib=10.0), 0), F(509), 0.10, 0,
  "509: a tense held string note (+ the strain bed), gone by 530")
M(pad([m2f(m) for m in (44, 50, 56)], F(526 - 509), 1.0, r_(), att=0.02, rel=0.1, warm=700, detune=12), F(509), 0.035)
ev(F(530), "THE HOLD 530-588: NO music; only a faint room tone + the timer's soft tick + faint strain creaks")
M(pan(pluck(m2f(72), 0.6, r_(), 0.5, 0.5), 0.2), F(590), 0.05)
M(pan(pluck(m2f(67), 0.6, r_(), 0.6, 0.5), 0.2), F(594), 0.05, 0, "'Now' (589): a little relieved pizz drop")
M(pad([m2f(m) for m in (48, 55, 64, 71)], F(778 - 668) + 0.05, 1.0, r_(), att=1.2, rel=0.05, warm=1400, detune=8), F(668), 0.05, 0,
  "THE FLOAT: an amazed 'ooh' pad swell (668-778, Cmaj7)")
for j, m in enumerate((72, 76, 79, 83, 84)): M(pan(celesta(m2f(m), 0.5, r_(), 1.4), 0.3), F(690 + 6 * j), 0.035)
theme(779, 844, 0.9, origin=302, style="gadget")
ev(F(779), "MUSIC: THE CONTROL ROOM again: the gadget variant")
theme(844, 900, 1.0, origin=844 - 8 * 8, style="lazy")
ev(F(844), "MUSIC: THE BENCH: a relaxed lazy variant (vibes theme, brush swishes, soft pad)")
ev(F(900), "MUSIC: THE TURN: the lazy theme CUTS at 900 (3 ms gate)")
M(pad([m2f(m) for m in (36, 43, 52, 59, 64)], F(1054 - 902), 1.0, r_(), att=0.5, rel=0.05, warm=1100, detune=9), F(902), 0.06, 0,
  "THE TURN: a warm deep sunset pad swells in (902-916) and holds to 1054")
for fr_, m in ((960, 76), (986, 79), (1019, 83)):
    M(pan(celesta(m2f(m), 0.7, r_(), 1.6), 0.2), F(fr_), 0.06)
    M(pan(vibes(m2f(m - 12), 0.6, r_(), 1.8), -0.2), F(fr_), 0.05)
ev(F(960), "MUSIC: the rising three-step motif: 'arm' E5 (960) -> 'muscles' G5 (986) -> 'brain' B5 (1019), unresolved")
theme(1101, 1186, 1.0, fade=([1101, 1105, 1186], [0.6, 1.0, 1.0]), origin=1186 - PHR, style="follow")
ev(F(1101), "MUSIC: FOLLOW: the theme's warm reprise, bars 6.6-8 (origin 674): its pickup lands on 1186 == frame 0 = bar 0 (THE LOOP)")

# ---------------- THE MEME: the pompous mock-baroque harpsichord + brass fanfare (own, D major; 1054-1101, CUT DEAD at 1101)
MCH = [(1054, 38, [62, 66, 69]), (1066, 43, [62, 67, 71]), (1078, 45, [61, 64, 69]), (1090, 38, [62, 66, 69])]
for a_, bs, ch in MCH:
    K(pan(harpsichord(m2f(bs), 0.9, r_(), 0.4, four=0.4), -0.2), F(a_), 0.16)
    K(pan(harpsichord(m2f(bs + 12), 0.8, r_(), 0.3), -0.2), F(a_ + 6), 0.12)
    pat = [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1]]
    for j in range(4 if a_ < 1090 else 3):
        K(pan(harpsichord(m2f(pat[j % 6] + 12), 0.7, r_(), 0.12, four=0.3), 0.25), F(a_ + 3 * j), 0.10)
K(pan(chord(lambda m: brass(m2f(m), 0.22, 0.9, r_(), "stab", scoop=-30), (50, 57, 62, 66), ns(0.45)), 0), F(1054), 0.03,
  name="THE MEME slams in: a pompous brass stab + harpsichord running figures (own, D major; ducked under 'But it's not your choice')")
for m in (38, 45): K(pan(timpani(m2f(m), 0.8, r_(), 1.0), 0), F(1054), 0.10)
FAN = [(1090, 69, 2.5), (1092.5, 74, 2.5), (1095, 78, 2.5)]
for fr_, m, d_ in FAN:
    K(pan(brass(m2f(m), F(d_) * 0.9, 0.9, r_(), "horn", scoop=-25), 0.1), F(fr_), 0.06,
      name="after 'choice': a brass fanfare flourish (1090-1101), cut dead by the 1101 cut" if fr_ == 1090 else None)
K(pan(chord(lambda m: brass(m2f(m), F(3.5), 0.9, r_(), "stab"), (50, 57, 62, 66, 69, 74), ns(0.25)), 0), F(1097.5), 0.05)
K(pan(timpani(m2f(38), 1.0, r_(), 1.0), 0), F(1097.5), 0.2)
K(pan(chord(lambda m: brass(m2f(m), 0.08, 1.0, r_(), "stab", scoop=-40), (57, 62, 66, 69), ns(0.2)), 0.0), F(1062), 0.04,
  name="a 'SOLD!' brass sting: 'SOL-' (1062) + '-D!' (1064.5) (synthesized, no voice)")
K(pan(chord(lambda m: brass(m2f(m), 0.3, 1.0, r_(), "stab", scoop=-60, fall=-1.5), (62, 66, 69, 74), ns(0.6)), 0.0), F(1064.5), 0.045)

# ============================ CIRCULAR BEDS (amb + THE FLOAT) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
FRB = np.arange(nB) / SR * FPS
FRw = FRB % TOTAL
FR = FRB[:N]
tB = np.arange(nB) / SR

# ---- THE FLOAT: the signature balloon shimmer, pitch follows heroUp
rf = rng(1186)
fr_c = FRw[::64]
ang = np.interp(np.arange(nB), np.arange(nB)[::64], hero_up(fr_c))
fq = 240 * 2 ** (ang / 55) * (1 + 0.018 * np.sin(TAU * 1.3 * tB) + 0.006 * smooth_noise(nB, rf, 3))
ph = phase(fq)
core = np.sin(ph) + 0.25 * np.sin(2 * ph + 0.7) + 0.08 * np.sin(3 * ph + 0.2)
fq_c = fq[::256]; tB_c = tB[::256]
air = shape(colored(nB, rf, 0.3), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, tB_c, 2 * fq_c)[None, :]) / 0.35) ** 2), 2048, 512)[:nB]
shim = core + 0.5 * air / (np.abs(air).max() + 1e-9) * 3.0
shimmer_st = np.stack([shim * (0.8 + 0.2 * np.sin(TAU * 4.1 * tB)), np.roll(shim, 240) * (0.8 + 0.2 * np.sin(TAU * 4.1 * tB + 1.2))])
FL_DB = [(0, -14), (30, -11), (40, -5), (46, -7), (52, -14), (62, -40), (64, -80), (659, -80), (662, -22), (675, -6), (690, -3), (740, -3),
         (778.9, -3), (779, -80), (843.9, -80), (844, -14), (897, -9), (900, -11), (916, -18), (1053.9, -20), (1054, -80), (1163.9, -80),
         (1164, -40), (1176, -18), (1186, -14)]
fdb = np.interp(FRw, [p[0] for p in FL_DB], [p[1] for p in FL_DB])
FLOAT = circ(lp(hp(shimmer_st, 150), 6000) * 10 ** (fdb / 20)[None, :], XL)
spk = np.zeros((2, nB)); rs = rng(77)
PENT = [0, 2, 4, 7, 9]
for a_, b_, dens in ((0, 44, 0.12), (668, 778, 0.22), (850, 1050, 0.05), (1166, 1186, 0.12)):
    tm = F(a_)
    while tm < F(b_):
        base = 12 * np.log2(240 * 2 ** (float(hero_up(np.array([tm * FPS]))[0]) / 55) / 440) + 69
        m = int(round(base)) + 12 + PENT[int(rs.integers(5))] + 12 * int(rs.integers(2))
        place(spk, pan(musicbox(m2f(min(m, 100)), 0.5, rs, 1.0), rs.uniform(-0.5, 0.5)), tm, rs.uniform(0.4, 1.0))
        tm += rs.exponential(1 / (dens * FPS / 3))
spk_env = np.interp(FR, [p[0] for p in FL_DB], [10 ** (p[1] / 20) for p in FL_DB]) ** 0.5
FLOAT = FLOAT + 0.15 * circ(spk, XL) * spk_env[None, :]
ev(0, "FLOAT: THE FLOAT shimmer (breathy balloon sine, pitch = heroUp, helium wobble) faint under the rising arm at 0 (THE LOOP)")
ev(F(40), "FLOAT: swells on 'itself' (40) as the arm boings up, gone by 64 (shoved down)")
ev(F(662), "FLOAT: THE FLOAT: the shimmer rises with the arm (pitch follows heroUp 0 -> 85 deg) + music-box sparkles (662-778)")
ev(F(844), "FLOAT: under the bench arm (70 -> 112 deg), softer after the turn")
ev(F(1164), "FLOAT: back in 1164-1186 = frame 0's shimmer (phase-continuous, circular)")

# ---- AMBIENCE
ra = rng(2186)
room = norm2(G.room_tone(nB / SR, ra)[:, :nB])
bz = norm2(G.breeze(nB / SR, ra, 0.6, 0.1, 600)[:, :nB])
brd = fit(G.bird_chirps(nB / SR, ra, 0.18, "sparrow"), nB)
clock = np.zeros(nB)
for k in range(41):  # a distant hallway clock: 40 ticks per loop (29.65 frames apart; loop-safe)
    G._place_mono(clock, G.clock_tick(rng(5000 + k % 2), tock=k % 2 == 1, g=1.0), F(k * TOTAL / 40))
hall = circ(0.8 * room + 0.25 * bz + 0.10 * pan(lp(nrm(brd), 7000), 0.55) + 0.05 * st(lp(clock, 5000)), XL)
hall_room_only = circ(0.8 * room, XL)
brain_room = norm2(G.control_hum(DUR + 0.2, ra)[:, :N]) * 0.5 + 0.6 * norm2(np.stack([peq(lp(colored(N, ra, 1.2), 500), 110, 8, 2) for _ in range(2)]))
tN = np.arange(N) / SR
mph = phase(np.full(N, 48.0) * (1 + 0.004 * np.sin(TAU * 0.3 * tN)))
mot = lp(sum(np.sin(k * mph + k) / k for k in range(1, 8)), 400) * (0.85 + 0.15 * np.sin(TAU * 2.1 * tN))
motor = st(norm2(mot)) * np.interp(FR, [0, 330, 345, 508.9, 509, 778.9, 779, 843.9, 844], [0, 0, 1, 1, 0, 0, 1, 1, 0])[None, :]
auc = np.zeros((2, N)); i0, i1 = ns(F(1054)), ns(F(1101))
mu = st(norm2(murmur(ra, F(47) + 0.05))); auc[:, i0:i1] = 0.6 * mu[:, :i1 - i0]
for k in range(6): place(auc, pan(fades(G.clink(ra, ra.uniform(3500, 6000), 0.2), 0.0003, 0.02) * 0.25, ra.uniform(-0.6, 0.6)), F(1056 + 6 * k) + ra.uniform(0, 0.08), 1.0)
place(auc, pan(fit(G.creak(0.4, ra, 40, 70, scale=0.8), ns(0.45)) * 0.4, -0.5), F(1080), 1.0)
inhall = np.interp(FR, [0, 301.9, 302, 508.9, 509, 778.9, 779, 843.9, 844, 1053.9, 1054, 1100.9, 1101], [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1])
live = np.interp(FR, [0, 516, 532, 589, 620], [1, 1, 0, 0, 1])  # birds + clock out for THE HOLD
inbrain = np.interp(FR, [0, 301.9, 302, 508.9, 509, 778.9, 779, 843.9, 844], [0, 0, 1, 1, 0, 0, 1, 1, 0])
HOLD_RT = float(os.environ.get("HOLD_RT", 0.35))
amb = (hall * (inhall * live)[None, :] + hall_room_only * (inhall * (1 - live) * HOLD_RT)[None, :]
       + brain_room * inbrain[None, :] + 0.5 * motor + auc)
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the hallway bed: warm house room tone + soft breeze + sparse sparrows + a distant clock tick (CIRCULAR: 1185 -> 0)")
ev(F(302), "AMB: THE CONTROL ROOM: machine hum + CRT whine + console blips + a hollow bay tone; the motor hum ON from the yank (330)")
ev(F(516), "AMB: birds + clock fade out 516-532: THE HOLD bed = ONLY a faint low room tone; back in 589-620")
ev(F(1054), "AMB: THE AUCTION ROOM: a posh synth murmur (no voices) + chandelier tinkle + a chair creak (1080)")

# ============================ SFX ============================
# 1 THE HOOK (0-148)
S(rubber_strain(r_(), 1.1, 25, 55), F(4), 0.05, 0.2, "the palm-on-elbow rubbery strain creak (4-36)")
S(whee(r_(), F(14), 520, 1250), F(30), 0.05, 0.3, "the floaty 'whee' glissando as the arm drifts up out from under his palm (30-44) ...")
H(G.boing(r_(), 190, 0.9), F(40), 0.10, 0.3, "'itself' (40): a springy 'BOING!' as the arm pops up")
S(G.squeak(r_(), 900, 600, 0.3, 1.0, 26), F(48), 0.035, 0.2, "the shove down: a squeaky strain (48-60) ...")
S(rubber_strain(r_(), 0.4, 40, 80), F(49), 0.04, 0.2)
S(plonk(r_()), F(62), 0.07, 0.3, "... + a soft 'plonk' as the arm lands (62)")
S(breath(r_(), 0.35, 1400, 500, False, 0.03), F(66), 0.02, 0, "a 'phew' air puff (66, no voice)")
S(pluck(m2f(84), 0.8, r_(), 0.4, 0.6), F(84), 0.05, 0.25, "the lens wink pluck (84)")
S(fwip(r_(), 0.12, False), F(104), 0.035, 0, "the crouch 'fwip' (104)")
S(hop_boing(r_(), 260), F(108), 0.08, 0, "the hop BACK: a cartoon 'boing-hop' (108) ...")
S(thup(r_()), F(118), 0.09, 0, "... + the land 'thup' (118)")
S(add(G.harp(m2f(79), 0.6, r_(), 1.2), at(G.harp(m2f(84), 0.5, r_(), 1.2), 0.07)), F(122), 0.03, -0.3, "'doorway' (121): a little chime-pluck (own)")
S(G.bloop(300, 900, 0.14, 1.0, 0.05, 0.2), F(138), 0.05, 0.35, "the timer pops up: a 'bloop' (138) ...")
S(ratchet(r_(), 0.26, 36), F(139), 0.04, 0.35, "... + a ratchet wind-up 'crrrk' (139-146)")
# 2 THE PUSH (149-302)
H(thunk(r_()), F(149), 0.36, 0.25, "'press' (149): a wooden 'THUNK' (the back of the hand on the jamb)")
for k, fr_ in enumerate((158, 196, 232, 268)):
    S(wood_strain(r_(), 0.8 + 0.1 * k, 22 + 2 * k, 40 + 4 * k), F(fr_), 0.035 + 0.006 * k, 0.25, "creaky wood strain under the push (158-300, growing)" if k == 0 else None)
for k, fr_ in enumerate(range(150, 302, 15)):
    D(G.timer_tick(rng(9000 + k % 3), 1.0), F(fr_), 0.010, 0.35, "the timer's soft steady tick, one every 15 frames (150-301; 510-585)" if k == 0 else None)
S(G.boink(r_(), 300, 1.0), F(250), 0.012, 0.1, "the strained nod (250): a tiny 'boink'")
# 3 THE CONTROL ROOM (302-509)
S(G.whoosh(F(8), r_(), F(4), 600, 1800, 0.8, 0.05, 0.3), F(306), 0.03, -0.2, "the operator's grab (306-316): a little 'fwup' ...")
S(fades(G.clink(r_(), 1500, 0.15), 0.0003, 0.02), F(315), 0.05, -0.2, "... + a knob clink (315)")
S(G.creak(0.4, r_(), 60, 30, G.CHAIN, scale=0.8), F(318), 0.03, -0.1, "the lever strain (318-330)")
H(ka_chunk(r_()), F(326), 0.26, -0.1, "the lever YANK: a big metal 'KA-CHUNK' (330) ...")
S(power_up(r_(), 0.9), F(331), 0.06, 0, "... + a power-up hum (331-358)")
S(bzzt(r_(), F(356 - 336), 200, 70), F(336), 0.10, -0.1, "THE FIRST PULSE: a 'bzzt-thrum' zip travelling down the cable to the shoulder, pitch dropping (336-356)")
S(G.zing(r_(), F(20), 2400, 900), F(336), 0.02, 0.2)
H(whumpf(r_()), F(357), 0.18, 0.1, "'shoulder' (358): a soft squishy 'WHUMPF' as the deltoid puffs ...")
S(glow_hum(r_(), 0.6, 110, 0.6), F(358), 0.05, 0.1, "... + a power swell (358-376)")
for k, fr_ in enumerate(range(372, 509, 14)):
    S(bzzt(r_(), F(14), 160, 90, zap=(k % 3 == 0)), F(fr_), 0.04, -0.1 + 0.05 * (k % 3), "the pulse train: a soft 'bzzt' every 14 frames (372-508; 787-843)" if k == 0 else None)
S(goo_bed(r_(), F(466 - 397)), F(397), 0.07, -0.2, "the goo: slow gloopy bubbles + a stretchy creak, rising (397-466)")
H(squelch(r_()), F(466), 0.17, -0.2, "'stuck' (466): a sticky 'SQUELCH-SHLUCK' + a glossy ting")
for k, fr_ in enumerate(range(470, 506, 12)):
    S(nngk(r_(), F(9)), F(fr_), 0.06, -0.25, "the vain tug: a comic rubbery straining 'nnngk' + lever creak on every heave (470, 482, 494)" if k == 0 else None)
    S(G.creak(0.3, r_(), 50, 30, G.CHAIN, scale=0.9), F(fr_ + 2), 0.025, -0.15)
for k, fr_ in enumerate((478, 490, 502)): S(lever_clunk(r_(), 380), F(fr_), 0.025, -0.15, "lever clunks as he drops back between heaves (478, 490, 502)" if k == 0 else None)
# 4 THE HOLD (509-588)
S(wood_strain(r_(), 0.65, 20, 35), F(510), 0.05, 0.25, "509: the jamb strain creaks (510-530)")
for k, fr_ in enumerate(range(510, 588, 15)): D(G.timer_tick(rng(9100 + k % 3), 1.0), F(fr_), 0.010 if fr_ < 530 else 0.008, 0.35)
for fr_ in (540, 566): S(rubber_strain(r_(), 0.7, 18, 26, 0.6), F(fr_), 0.012, 0.2)
ev(F(540), "THE HOLD: two faint strain creaks (540, 566), the tick, the room tone; nothing else")
H(timer_ding(r_()), F(588), 0.20, 0.35, "THE DING (588): a bright kitchen-timer bell, 3 rings, decaying (the timer fills)")
# 5 THE RELEASE + THE FLOAT (589-778)
S(breath(r_(), 0.4, 1500, 400, False, 0.03), F(589), 0.025, 0, "'Now' (589): a relieved air puff + a soft release whoosh (589-596)")
S(fwip(r_(), 0.18, False), F(592), 0.03, 0.2)
S(fwip(r_(), 0.1, False), F(596), 0.025, 0, "the crouch 'fwip' (596)")
S(hop_boing(r_(), 240), F(600), 0.09, 0, "'step out' (604): the hop OUT: a 'boing-hop' (600-606) ...")
S(thup(r_()), F(612), 0.09, 0, "... + the land 'thup' (612)")
S(flub(r_(), 5, 0.1), F(624), 0.07, 0, "the arm shake: floppy 'flub-flub-flub' (624-638)")
S(wub(r_(), F(16), 120), F(640), 0.04, 0.25, "the limp dangle wobble 'wub' (640-656)")
S(tik(r_()), F(656), 0.03, 0.3, "the twitch 'tik' (656)")
S(whee(r_(), F(718 - 675), 380, 1500), F(675), 0.035, 0.3, "THE FLOAT: a magical rising glissando + shimmer while the arm floats (675-718) ...")
S(harp_gliss(r_(), [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96], F(30)), F(676), 0.05, 0.2, "... + a rising harp glissando (676-706)")
S(sparkle([91, 96, 98, 103], 0.05, 0.0, 0.2, 0.6, inst=lambda f, r: musicbox(f, 0.6, r, 1.2)), F(675), 0.04, 0.3, "'floating' (675): a music-box sparkle")
S(bwomp(r_(), (46, 41), F(14)), F(751), 0.06, -0.1, "'You're not doing that.': a deadpan bassoon 'bwomp' on the held shrug (751)")
# 6 THE CONTROL ROOM again (779-843)
S(G.creak(F(62), r_(), 14, 22, G.CHAIN, [(0, 0.5), (0.3, 1), (0.7, 0.8), (1, 0)], 0.2, 0.03, 0.8), F(780), 0.04, -0.1,
  "the operator hangs off the lever: a slow comic straining lever creak (780-842)")
for k, fr_ in enumerate((790, 816)): S(nngk(r_(), F(14)), F(fr_), 0.045, -0.2, "comedic straining stretches as he dangles (790, 816)" if k == 0 else None)
for k, fr_ in enumerate((792, 805, 818, 831)): S(fwip(r_(), 0.08), F(fr_), 0.02, -0.3 + 0.2 * k, "little kick 'whiffs' (792-831)" if k == 0 else None)
S(lever_clunk(r_(), 360), F(781), 0.05, -0.1, "a lever clunk as his weight swings on it (781)")
for k, fr_ in enumerate(range(779 - 20 + 14 * 2, 844, 14)):
    S(bzzt(r_(), F(14), 160, 90, zap=(k % 3 == 0)), F(fr_), 0.04, -0.1)
# 7 THE BENCH + THE TURN + THE THREE BEATS (844-1053)
for k, fr_ in enumerate((850, 866, 882)): S(crunch(r_()), F(fr_), 0.10, -0.25, "crunchy sandwich bites (850, 866, 882) ..." if k == 0 else None)
S(chew(r_(), F(898 - 853)), F(853), 0.035, -0.25, "... + soft chewing (853-898)")
S(fades(G.clink(r_(), 4600, 0.15), 0.0003, 0.02), F(899), 0.06, 0.3, "THE TURN: the bead 'tink' (899) ...")
H(chain_click(r_()), F(899.5), 0.45, 0.3, "... + the lamp pull-chain 'CLICK' (900) ...")
S(fzzt_off(r_()), F(900), 0.05, 0.35, "... + a lamp 'fzzt-off' (900-903)")
S(G.gulp(r_(), 1.0), F(912), 0.035, 0, "the freeze 'gulp' (912: a cartoon throat glunk, synthesized)")
S(tag_pop(r_()), F(952), 0.06, 0.3, "the ARM tag 'pop' (952) ...")
S(glock(m2f(96), 0.6, r_(), 1.0), F(956), 0.02, 0.3, "... + a ding (956)")
S(flex_creak(r_()), F(982), 0.05, -0.2, "'muscles': a muscle 'flex' creak + a warm glow hum (982-992) ...")
S(glow_hum(r_(), 0.8, 196, 0.25), F(982), 0.035, -0.2)
S(tag_pop(r_(), 420, 1500), F(984), 0.06, -0.1, "... + the MUSCLES tag 'pop' (984)")
S(glow_hum(r_(), 1.0, 130, 1.0), F(1012), 0.04, 0, "'brain': a soft magical 'wooOOOm' glow (1012-1040) ...")
S(sparkle([96, 100, 103], 0.04, -0.2, 0.2, 0.5), F(1016), 0.02, 0)
S(tag_pop(r_(), 460, 1700), F(1016), 0.06, 0.1, "... + the BRAIN tag 'pop' (1016)")
# 8 THE MEME (1054-1100)
S(G.whoosh(F(5), r_(), F(3), 500, 1500, 0.7, 0.05, 0.3), F(1055), 0.03, 0.3, "the gavel raise 'fwup' (1055-1060)")
H(gavel_bang(r_()), F(1061), 0.30, 0.3, "an auction gavel BANG! (1061)")
S(gasp_swell(r_(), 0.45), F(1063), 0.03, 0, "the crowd 'gasp' (noise swell, no voices) (1063) ...")
S(G.applause(1.1, r_(), 14, np.interp(np.arange(ns(1.1)), [0, ns(0.2), ns(0.8), ns(1.1)], [0, 1, 0.6, 0])), F(1068), 0.018, 0,
  "... + polite synth applause (1068-1100)")
S(G.whoosh(F(10), r_(), F(7), 250, 900, 0.9, 0.12, 0.2), F(1066), 0.04, -0.3, "the giraffe's long neck-swing whoosh (1066-1076) ...")
H(bonk(r_()), F(1076), 0.22, -0.1, "... + the giraffe 'bonk' as its chin lands on his head (1076)")
S(chew(r_(), F(1100 - 1079)), F(1079), 0.015, -0.2, "contented giraffe chewing (1079+)")
H(add(nrm(G.honk(r_(), 330, 0.16)), at(nrm(G.honk(r_(), 262, 0.3)), 0.2)), F(1090), 0.30, 0.25, "a comedic 'honk-HONK' horn after 'choice' (1090)")
# 9 FOLLOW + THE LOOP (1101-1186)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(1102), 0.05, 0.3, "the FOLLOW sign 'bloop' (1102) ...")
S(sparkle([91, 95, 98, 103], 0.045, 0.1, 0.15, 0.6), F(1105), 0.022, 0.3, "... + sparkle (1105-1113)")
S(add(pluck(m2f(67), 0.6, r_(), 0.3, 0.5), at(pluck(m2f(64), 0.6, r_(), 0.3, 0.5), 0.12)), F(1110), 0.03, -0.3, "the shrug 'hm-hm' as a two-note pizz (1110)")
S(G.whoosh(F(14), r_(), F(8), 1200, 260, 0.8, 0.1, 0.2), F(1134), 0.04, 0.3, "the sign 'swoosh' down (1134-1148) ...")
S(plonk(r_(), 150), F(1148), 0.04, 0.3, "... + a soft 'plonk' offscreen (1148)")
S(G.squeak(r_(), 800, 1100, 0.25, 1.0, 30), F(1146), 0.03, 0.2, "the palm-on-elbow squeak (1146) + the push-down strain (1148-1164)")
S(rubber_strain(r_(), F(16), 35, 60), F(1148), 0.04, 0.2)
S(rubber_strain(r_(), 1.6, 22, 50), F(1168), 0.045, 0.2, "THE LOOP: the strain creak as the arm starts drifting up again (1168 -> over the seam into frame 0)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.12), "s": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.10),
      "d": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.04), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.07),
      "k": (make_ir(1.4, 71, pre=0.015, hf=0.7), 0.14)}
BAY_IR = (make_ir(1.8, 13, pre=0.025, hf=0.6), 0.22)   # the control room's big hollow bay
AUC_IR = (make_ir(1.5, 29, pre=0.02, hf=0.7), 0.16)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = BAY_IR if (k in "sh" and CUTS[i] in (302, 779)) else AUC_IR if (k in "sh" and CUTS[i] == 1054) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(1186) - 0.001, "THE LOOP 1185 -> 0: no fade; hall bed + float shimmer are circular; the theme's pickup + the strain creak wrap onto frame 0")
# THE TURN: the lazy theme is cut at 900 (cos gate over 3 ms; the sunset pad starts at 902)
x_ = (FR - 900) / (0.003 * FPS)
gm = np.where(FR < 900, 1.0, np.where(x_ < 1, 0.5 + 0.5 * np.cos(np.pi * np.clip(x_, 0, 1)), 0.0))
gm = np.where((FR >= 844) & (FR < 902), gm, 1.0)
BUS["m"] = BUS["m"] * gm[None, :]

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -23.0)); SFX_T = float(os.environ.get("SFX_T", -23.5))
HIT_REL = float(os.environ.get("HIT_REL", -3.0)); AMB_T = float(os.environ.get("AMB_T", -34.0)); FL_T = float(os.environ.get("FL_T", -27.0))
MEME_REL = float(os.environ.get("MEME_REL", -1.0))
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
mh0 = momentary(BUS["h"], 0.1)
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(mh0.max())) / 20)
mk0 = momentary(BUS["k"], 0.1)   # the meme fanfare: its peak in the voice-free tail (1090-1100) = the voice's max momentary + MEME_REL dB
meme = BUS["k"] * 10 ** ((float(mv0.max()) + MEME_REL - float(mk0[int(F(1090) / 0.1):int(F(1100) / 0.1)].max())) / 20)
flt = FLOAT * 10 ** ((FL_T - integrated(FLOAT[:, ns(F(670)):ns(F(778))])) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(meme * 10 ** ((-8.0 * duck) / 20), 6.0)
fl = carve(flt * 10 ** ((-5.0 * duck) / 20)[None, :], 5.0)
m, s, a, hm, mk = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"])
m = m + mk
s = s + fl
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
for a_, b_, lab_ in [(0, 149, "HOOK"), (149, 302, "PUSH"), (302, 509, "CTRL"), (509, 530, "KEEP"), (532, 586, "HOLD"), (589, 660, "RELEASE"),
                     (660, 779, "FLOAT"), (779, 844, "CTRL2"), (844, 899, "BENCH"), (899, 1054, "TURN"), (1054, 1101, "MEME"), (1101, 1186, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
so = short_term(mix[:, ns(F(532)):ns(F(586))], 0.1)
print("HOLD 532-586 short-term (incl. ticks) min/median/max", round(float(so.min()), 1), round(float(np.median(so)), 1), round(float(so.max()), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1); mkm = momentary(mk * g_, 0.1)
for lab_, a_, b_ in (("THUNK 149", 149, 156), ("KACHUNK 326", 326, 336), ("WHUMPF 357", 357, 366), ("SQUELCH 466", 466, 476), ("DING 588", 588, 598),
                     ("CLICK 900", 899, 906), ("BANG 1061", 1061, 1067), ("BONK 1076", 1076, 1082), ("HONK 1090", 1090, 1100)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1))
    print(lab_, "hit momentary", round(float(mh[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
print("MEME fanfare under voice 1054-1089", round(float(mkm[int(F(1054) / 0.1):int(F(1089) / 0.1)].max()), 1), "| tail 1090-1100", round(float(mkm[int(F(1090) / 0.1):int(F(1100) / 0.1)].max()), 1),
      "| voice", round(float(mv[int(F(1054) / 0.1):int(F(1089) / 0.1)].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
