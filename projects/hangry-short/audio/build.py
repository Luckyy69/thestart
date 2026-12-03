# Sound for "Hangry" (HangryShort), Bean Stories: 30.0 s (900 frames @ 30 fps), 48 kHz stereo.
# Adapted from chili-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: every "voice-like" sound (roar, munch, squeak) is synthesized tones/noise). All melodies are original.
# Cues keyed off /home/user/lookmatch/HANGRY_BRIEF.md (AUDIO), BEAT in src/videos/hangry/story.ts and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter, reson)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, cello, snare, fm_bell, timpani, fife,
                         triangle, bassoon, celesta, snare_roll)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, ubass, mute_tpt, squeak, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 900
DUR = TOTAL / FPS; N = 1440000
assert N == ns(DUR) and SR == 48000 and DUR == 30.0 and TOTAL * SR // FPS == N
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261202 + 31)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
mus, sfx, hit, roar_b, amb = (bus() for _ in range(5))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def ev(t, n): EV.append((t, n))
def gate(b, t0, t1, ramp=0.004):
    """silence b in [t0, t1) with short linear ramps on both sides (no clicks)"""
    i0, i1, k = ns(t0), ns(t1), ns(ramp)
    b[:, i0 - k:i0] *= np.linspace(1, 0, k)[None, :]; b[:, i0:i1] = 0.0
    if i1 + k <= b.shape[1]: b[:, i1:i1 + k] *= np.linspace(0, 1, k)[None, :]
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def nz_burst(r, d, lo, hi, att, tau):
    t = tt(d); return bp(r.standard_normal(len(t)), lo, hi, 1) * np.clip(t / att, 0, 1) * np.exp(-np.maximum(t - att, 0) / tau)
def soft_whoosh(a, b, g=0.1, p=0.0, name=None, lo=300, hi=1800, buf=None):
    S(G.whoosh(F(b) - F(a), r_(), (F(b) - F(a)) * 0.55, lo, hi, 0.8, 0.15, 0.1), F(a), g, p, name, buf)

# ---------------- the shared kit (from chili-short)
def marimba(f, vel=0.7, r=None, dur=0.9):
    """rosewood bar: fundamental + tuned 4th / 10th partials, soft yarn mallet, resonator bloom"""
    r = r or rng(0); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.45 * (300 / f) ** 0.3), (f * 3.93, 0.25 * vel, 0.06), (f * 9.2, 0.06 * vel, 0.015)], r)
    y += lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002) * 0.12 * vel
    return fades(y * vel * (1 - np.exp(-t / 0.002)), 0.0005, 0.05)
def flute(f, dur, vel=0.6, r=None):
    return lp(fife(f, dur, vel, r, rel=0.08), 5000)
def clave(r, g=1.0): return modal(0.12, [(2500, 1.0, 0.03), (2500 * 2.7, 0.2, 0.01)], r) * g
def conga(r, f=200, slap=False, g=1.0):
    t = tt(0.4); y = modal(0.4, [(f, 1.0, 0.12), (f * 1.52, 0.4, 0.06), (f * 2.1, 0.2, 0.03)], r, 0.12, 0.01)
    y += bp(r.standard_normal(len(t)), 800, 5000 if slap else 2000, 1) * np.exp(-t / (0.008 if slap else 0.004)) * (0.8 if slap else 0.3)
    return fades(y * g, 0.0005, 0.04)
def shaker(r, g=0.3, d=0.09):
    t = tt(d); return fades(bp(r.standard_normal(len(t)), 4000, 11000, 1) * np.sin(np.pi * t / d) ** 2 * g, 0.001, 0.01)
def guiro(r, d=0.22, g=0.4):
    t = tt(d); tk = (np.mod(t * 70, 1) < 0.25).astype(float)
    return fades(bp(r.standard_normal(len(t)), 1500, 6000, 1) * lp(tk, 1500, 1) * np.sin(np.pi * t / d) * g, 0.002, 0.01)
def tink(r, f=4200, g=1.0):
    return fades(modal(0.12, [(f, 1.0, 0.025), (f * 1.53, 0.5, 0.015), (f * 2.4, 0.3, 0.008)], r) * g, 0.0003, 0.01)
def click_clack(r):
    y = add(nrm(G.switch_click(r)), at(0.8 * G.clank(r, 900, 1.0), 0.09), at(0.9 * thump(r, 300, 120, 1.0, 0.12, 0.02), 0.09))
    return fades(y, 0.0003, 0.05)
def weeoo(r, d=1.6, rate=2.4, lo=720, hi=980):
    """rising cartoon alarm: two-tone WEE-OO that rises in pitch + level"""
    n = ns(d); t = np.arange(n) / SR; up = np.clip(t / d, 0, 1)
    f = np.where(np.mod(t * rate, 1) < 0.5, hi, lo) * (1 + 0.25 * up); f = lp(f, 40, 1)
    ph = phase(f); y = np.tanh(2 * (np.sin(ph) + 0.4 * np.sin(3 * ph)))
    return fades(lp(y, 4000) * (0.4 + 0.6 * up), 0.02, 0.06)
def siren(r, d=1.0, f0=420, f1=1250):
    """a hand siren whoop: up-sweep, then down"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, d * 0.6, d], [f0, f1, f1 * 0.7]); ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)
    return fades(y * np.interp(t, [0, 0.1, d * 0.7, d], [0, 1, 1, 0]), 0.005, 0.05)
def fire_bell(r, d=0.9, rate=18):
    n = ns(d); y = np.zeros(n)
    for k in range(int(d * rate)):
        G._place_mono(y, modal(0.25, [(1650, 1.0, 0.12), (1650 * 2.76, 0.4, 0.05), (1650 * 5.4, 0.2, 0.02)], r) * (1 - 0.3 * (k % 2)), k / rate)
    return fades(y * np.interp(np.arange(n), [0, n * 0.8, n], [1, 1, 0]), 0.002, 0.05)
def squeal(r, d=0.75):
    """the officer's SCREAM: a brassy rising squeal (synthesized horn glide, no voice)"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, 0.12, d], [330, 700, 1250]) * (1 + 0.03 * np.sin(TAU * 9 * t)); ph = phase(f)
    K = 14; y = sum((k ** -0.8) * np.sin(k * ph) for k in range(1, K + 1))
    y = peq(lp(y, 6000), 1400, 6, 1.0)
    return fades(np.tanh(1.5 * nrm(y)) * np.interp(t, [0, 0.03, d * 0.8, d], [0, 1, 1, 0]), 0.003, 0.04)
def riser(d, r):
    n = ns(d); t = np.arange(n) / SR; u = t / d
    nz = shape(colored(n, r, 0.5), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (300 * 2 ** (4 * np.interp(T, t, u))[None, :])) / 0.5) ** 2), 2048, 256)
    tone = np.sin(phase(110 * 2 ** (3 * u))) * 0.4
    return fades((nrm(nz) + tone) * u ** 2, 0.02, 0.004)
def flamethrower(dur, r):
    """ROARING cartoon flamethrower: wide noisy FWOOOSH (low roar + hiss), 13 Hz flame flutter, crackle; stereo"""
    n = ns(dur); t = np.arange(n) / SR; out = np.zeros((2, n))
    bloom = np.interp(t, [0, 0.06, 0.4, dur], [0.7, 1.25, 1.0, 1.0])
    for c in range(2):
        rr = rng(int(r.integers(1 << 30)))
        flut = 1 + 0.28 * np.sin(TAU * 13 * t + 2 * smooth_noise(n, rr, 3)) * (0.6 + 0.4 * smooth_noise(n, rr, 1))
        low = lp(colored(n, rr, 1.6), 220) * 1.4
        body = bp(colored(n, rr, 0.8), 150, 1600, 1) * (0.8 + 0.25 * smooth_noise(n, rr, 6))
        hiss = bp(colored(n, rr, 0.2), 2000, 8000, 1) * 0.35 * (0.6 + 0.4 * smooth_noise(n, rr, 4))
        y = np.tanh(1.8 * nrm(low + body) * flut) + hiss / (np.std(hiss) * 8 + 1e-9)
        cr = G.crackle(rr, dur, 55, (1500, 8000), None, 0.6)[:n]
        y = nrm(y) + 0.35 * nrm(np.pad(cr, (0, n - len(cr))))
        out[c] = y * bloom
    return fades(out, 0.0015, 0.004)
def steam_shriek(r, d=0.8, f=2300):
    """kettle-whistle steam shriek from the ears: two beating whistles + steam hiss, pitch rising"""
    n = ns(d); t = np.arange(n) / SR
    fr_ = f * np.interp(t, [0, 0.15, d], [0.75, 1.0, 1.08]) * (1 + 0.006 * np.sin(TAU * 6 * t))
    y = np.sin(phase(fr_)) + 0.7 * np.sin(phase(fr_ * 1.012)) + hp(r.standard_normal(n), 3000) * 0.4
    return fades(y * np.interp(t, [0, 0.08, d * 0.75, d], [0, 1, 0.9, 0]), 0.003, 0.05)
def boil(dur, r):
    y = G.kettle(dur, r) + lp(colored(ns(dur), r, 1.8), 120)[:ns(dur)] * 0.6
    return fades(y, 0.002, 0.05)
def sprinkler(dur, r, rate=9.0):
    """rotary lawn sprinkler 'tch-tch-tch' + a fine spray hiss"""
    n = ns(dur); t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(int(dur * rate)):
        G._place_mono(y, nz_burst(r, 0.07, 2500, 9000, 0.002, 0.02), k / rate + float(r.uniform(-0.004, 0.004)))
    spray = bp(r.standard_normal(n), 4000, 12000, 1) * 0.08
    return fades((y + spray) * np.clip(t / 0.2, 0, 1) * np.clip((dur - t) / 0.3, 0, 1), 0.01, 0.05)
def fountain(dur, r):
    """a gushing tear-fountain stream with splash patter"""
    n = ns(dur); t = np.arange(n) / SR
    g = bp(colored(n, r, 0.6), 500, 5000, 1) * (0.7 + 0.3 * smooth_noise(n, r, 5))
    sp = G.bubbles(dur, r, 26, 600, 2600)[:n]
    y = nrm(g) + 0.5 * nrm(np.pad(sp, (0, n - len(sp))))
    return fades(y * np.clip(t / 0.25, 0, 1) * np.clip((dur - t) / 0.35, 0, 1), 0.01, 0.05)
def splash_small(r):
    d = 0.3; t = tt(d)
    return fades(add(bp(r.standard_normal(len(t)), 700, 6000, 1) * np.exp(-t / 0.05), 0.6 * bloop(500, 1500, 0.08, 1.0, 0.03, 0.1)), 0.001, 0.03)
def flutter(r, d=0.6, rate=16):
    y = np.zeros(ns(d))
    for k in range(int(d * rate)): G._place_mono(y, G.flap(r, 0.05, 0.7 + 0.3 * np.sin(k), 500, 4000), k / rate)
    return fades(y * np.interp(np.arange(len(y)), [0, len(y) * 0.2, len(y)], [0.5, 1, 0.3]), 0.003, 0.04)
def tweet(r, f0=3000, n=2):
    y = np.zeros(ns(0.4))
    for k in range(n):
        d = 0.07; tl = tt(d); f = np.interp(tl, [0, d], [f0 * 0.8, f0 * 1.3])
        G._place_mono(y, np.sin(phase(f * (1 + 0.05 * np.sin(TAU * 35 * tl)))) * np.sin(np.pi * tl / d) ** 2, 0.1 * k)
    return fades(y, 0.002, 0.02)
def jungle_bird(r):
    """a jungle bird call: a fluty rising whoop + a trill"""
    d = 0.7; t = tt(d); f = np.interp(t, [0, 0.25, 0.32, 0.7], [900, 1500, 1300, 2200])
    f = f * (1 + np.where(t > 0.35, 0.06 * np.sin(TAU * 28 * t), 0))
    return fades(np.sin(phase(f)) * np.interp(t, [0, 0.04, 0.3, 0.33, 0.37, 0.65, 0.7], [0, 1, 0.8, 0.2, 0.8, 0.6, 0]), 0.002, 0.03)
def crunch(r, d=0.18):
    t = tt(d); y = np.zeros(len(t))
    for k in range(6): G._place_mono(y, nz_burst(r, 0.02, 1500, 7000, 0.0005, 0.005) * float(r.uniform(0.5, 1)), 0.025 * k + float(r.uniform(0, 0.01)))
    return fades(y, 0.0005, 0.02)
def pop(r, f=600):
    t = tt(0.2); y = bloop(f * 0.6, f * 1.6, 0.12, 1.0, 0.04, 0.2)
    y = add(y, bp(r.standard_normal(ns(0.02)), 800, 6000, 1) * np.exp(-tt(0.02) / 0.003) * 0.5)
    return fades(y, 0.0005, 0.03)
def shunk(r):
    """wooden sign rising out of the bush: a woody scrape + a hollow 'SHUNK'"""
    y = add(bp(r.standard_normal(ns(0.25)), 400, 3000, 1) * np.linspace(0.2, 1, ns(0.25)),
            at(modal(0.35, [(180, 1.0, 0.08), (410, 0.6, 0.05), (870, 0.3, 0.03)], r), 0.25), at(0.8 * thump(r, 150, 70, 1.0, 0.25, 0.05), 0.25))
    return fades(y, 0.003, 0.05)
def whack_bonk(r):
    """the sign's wooden WHACK + a hollow head BONK"""
    wh = modal(0.3, [(240, 1.0, 0.06), (530, 0.7, 0.04), (1180, 0.4, 0.02)], r) + bp(r.standard_normal(ns(0.3)), 800, 6000, 1) * np.exp(-tt(0.3) / 0.01)
    bk = add(modal(0.6, [(330, 1.0, 0.18), (330 * 2.1, 0.4, 0.08)], r, 0.2, 0.02), 0.7 * thump(r, 200, 80, 1.0, 0.4, 0.06))
    return fades(add(wh, at(bk, 0.035)), 0.0003, 0.08)
def birdies(dur, r):
    n = ns(dur); y = np.zeros(n); tm = 0.0
    while tm < dur - 0.15:
        L = float(r.uniform(0.06, 0.11)); tl = tt(L); f0 = float(r.uniform(2600, 3800))
        c = np.sin(phase(f0 * (1 + 0.25 * np.sin(TAU * float(r.uniform(25, 40)) * tl)))) * np.sin(np.pi * tl / L) ** 2
        G._place_mono(y, c * float(r.uniform(0.5, 1.0)), tm); tm += L + float(r.uniform(0.02, 0.09))
    return fades(y, 0.02, 0.1)
def cave_aah(d, r):
    """hollow 'aaah' cave swell: filtered noise through two vowel-ish formants + a low hum (no voice)"""
    n = ns(d); t = np.arange(n) / SR; nz = colored(n, r, 1.0)
    y = reson(nz, 700, 6) + 0.7 * reson(nz, 1150, 7) + np.sin(TAU * 110 * t) * 0.3
    return fades(nrm(lp(y, 2500)) * np.sin(np.pi * t / d) ** 2, 0.01, 0.05)


# ---------------- the hangry kit (own synthesis)
def stomach_growl(d, r, f0=105, swells=2, bright=1.0):
    """comic STOMACH GROWL: low wobbly rubbery rumble, pitch-bending, through a gut 'formant', N swells (no voice)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    sw = np.sin(np.pi * np.clip(u * swells, 0, swells) % 1.0) ** 1.5
    bend = 1 + 0.22 * np.sin(TAU * 2.7 * t + 1.3) + 0.12 * smooth_noise(n, r, 5) - 0.18 * u
    ph = phase(f0 * bend)
    y = np.tanh(2.2 * (np.sin(ph) + 0.6 * np.sin(2 * ph + 0.4) + 0.35 * np.sin(3 * ph + 1.1)))
    wob = 0.55 + 0.45 * np.sin(TAU * (11 + 4 * smooth_noise(n, r, 2)) * t) ** 2
    nz = lp(colored(n, r, 1.0), 900) * (0.6 + 0.4 * smooth_noise(n, r, 9))
    form = reson(y * wob + 0.6 * nz, 320, 3)
    sq = reson(nz * wob, 650 * bright, 6) * 0.5
    out = lp(nrm(form) + 0.5 * nrm(y * wob) + 0.4 * nrm(sq), 1800)
    return fades(nrm(out) * sw, 0.02, 0.06)
def fork_tap(r, g=1.0):
    """fork tine tapping a ceramic plate: bright clink + tiny plate body"""
    return fades(modal(0.25, [(2950, 1.0, 0.05), (4630, 0.5, 0.03), (7400, 0.25, 0.012), (1320, 0.35, 0.06)], r) * g, 0.0003, 0.02)
def bwoop(r, d=0.45, f0=180, f1=620):
    """sliding 'bwOOp' as the needle swings: a rubbery horn glide up, a wah formant opening"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = f0 * (f1 / f0) ** (u ** 0.7); ph = phase(f)
    y = sum(np.sin(k * ph) / k for k in range(1, 12))
    fc = 500 + 900 * u
    y = shape(y, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc)[None, :]) / 0.5) ** 2) + 0.3, 1024, 128)
    return fades(nrm(lp(y, 4000)) * np.interp(u, [0, 0.1, 0.8, 1], [0, 1, 1, 0]), 0.003, 0.03)
def glug(r, f=180, d=0.22):
    """one hollow GLUG: a resonant pitch-dropping bloop with a wet onset"""
    t = tt(d); y = np.sin(phase(f * (1.5 - 0.6 * np.clip(t / d, 0, 1)))) * np.exp(-t / (d * 0.35)) * (1 - np.exp(-t / 0.006))
    y += reson(r.standard_normal(len(t)) * np.exp(-t / 0.02), f * 2.2, 8) * 0.4
    return fades(y, 0.001, 0.03)
def drain(d, r):
    """draining tank: GLUG-GLUG-gloop + a sucking swirl + bubbles"""
    n = ns(d); y = np.zeros(n); tm = 0.0; f = 260; k = 0
    while tm < d - 0.6:
        G._place_mono(y, nrm(glug(r, f, 0.24)) * (0.9 if k % 2 == 0 else 0.7), tm); tm += 0.19 + 0.02 * k; f *= 0.88; k += 1
    G._place_mono(y, nrm(glug(r, 110, 0.55)) * 1.1, d - 0.6)
    t = np.arange(n) / SR
    sw = bp(colored(n, r, 0.8), 300, 1600, 1) * (0.5 + 0.5 * np.sin(TAU * 3.0 * t) ** 2) * np.interp(t, [0, d * 0.3, d * 0.85, d], [0, 0.6, 1, 0])
    bb = G.bubbles(d, r, 18, 250, 1100)[:n]
    y = nrm(y) + 0.25 * nrm(sw) + 0.25 * nrm(np.pad(bb, (0, n - len(bb))))
    return fades(y, 0.004, 0.05)
def pour(d, r, rate=6.5):
    """a glugging pour out of the bottles: regular glugs + liquid hiss + bubbles"""
    n = ns(d); y = np.zeros(n); t = np.arange(n) / SR
    for k in range(int(d * rate)): G._place_mono(y, glug(r, 340 + 40 * np.sin(k * 1.7), 0.14), k / rate + float(r.uniform(-0.01, 0.01)))
    sp = bp(colored(n, r, 0.5), 800, 5000, 1) * (0.6 + 0.4 * smooth_noise(n, r, 7))
    bb = G.bubbles(d, r, 30, 600, 2600)[:n]
    y = nrm(y) + 0.2 * nrm(sp) + 0.35 * nrm(np.pad(bb, (0, n - len(bb))))
    return fades(y * np.clip(t / 0.08, 0, 1) * np.clip((d - t) / 0.2, 0, 1), 0.004, 0.05)
def bubble_pipe(d, r):
    """bubbling pipe rush, rising: bubbles climbing in pitch + a widening whoosh"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    bb = G.bubbles(d, r, 45, 400, 2200)[:n]; bb = np.pad(bb, (0, n - len(bb)))
    rush = shape(colored(n, r, 0.6), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (400 * 2 ** (2.5 * np.interp(T, t, u))[None, :])) / 0.6) ** 2), 2048, 256)
    return fades((0.7 * nrm(bb) + nrm(rush)) * (0.25 + 0.75 * u ** 1.5), 0.02, 0.004)
def ka_ching(r):
    d = 0.9; t = tt(d)
    bell = modal(d, [(2093, 1.0, 0.35), (2093 * 2.76, 0.4, 0.12), (2637, 0.8, 0.3), (2637 * 2.76, 0.3, 0.1)], r)
    drawer = add(bp(r.standard_normal(ns(0.12)), 600, 4000, 1) * np.linspace(0.3, 1, ns(0.12)), at(thump(r, 220, 90, 1.0, 0.15, 0.03), 0.12))
    return fades(add(0.7 * nrm(drawer), at(nrm(bell), 0.14)), 0.0005, 0.08)
def clunk(r):
    """the huge EMERGENCY lever: mechanical KA-CLUNK (latch clack, heavy iron thud, sub drop, ring)"""
    ka = add(nrm(G.switch_click(r)), 0.8 * nrm(G.clank(r, 820, 1.0)))
    big = add(nrm(G.slam(r)), 0.9 * nrm(G.clank(r, 260, 1.0)), 1.1 * nrm(thump(r, 120, 38, 1.0, 0.7, 0.16)),
              0.4 * modal(1.2, [(147, 1.0, 0.5), (147 * 2.63, 0.5, 0.25), (147 * 4.1, 0.3, 0.1)], r))
    return fades(np.tanh(1.4 * nrm(add(0.6 * ka, at(big, 0.11)))), 0.0003, 0.1)
def bottle_clink(r, f=2600):
    return fades(modal(0.5, [(f, 1.0, 0.18), (f * 2.32, 0.45, 0.07), (f * 3.9, 0.2, 0.03)], r), 0.0003, 0.04)
def roar(d, r, f0=88):
    """big growly cartoon ROAR: layered detuned saws + a vowel-ish formant sweep + breath noise + 31 Hz growl AM (pure synth)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    pc = np.interp(u, [0, 0.12, 0.55, 1], [0.7, 1.15, 1.0, 0.72]) * (1 + 0.03 * smooth_noise(n, r, 6))
    y = np.zeros(n)
    for det in (-0.018, -0.007, 0.0, 0.009, 0.021):
        ph = phase(f0 * pc * (1 + det)) + float(r.uniform(0, TAU))
        y += sum(np.sin(k * ph) / k for k in range(1, 40) if k * f0 * 1.3 < 9000)
    growl = 0.55 + 0.45 * np.sin(TAU * 31 * t + 2 * smooth_noise(n, r, 4))
    nz = colored(n, r, 0.3)
    f1 = np.interp(u, [0, 0.2, 0.7, 1], [380, 820, 700, 420]); f2 = np.interp(u, [0, 0.2, 0.7, 1], [900, 1350, 1200, 850])
    src = nrm(y) * growl + 0.35 * nrm(bp(nz, 200, 5000, 1)) * growl
    ff = shape(src, lambda T, Fq: (np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, f1)[None, :]) / 0.35) ** 2)
                                   + 0.8 * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, f2)[None, :]) / 0.3) ** 2) + 0.15), 2048, 256)
    out = np.tanh(2.0 * nrm(ff + 0.3 * lp(src, 300)))
    return fades(out * np.interp(u, [0, 0.06, 0.7, 1], [0, 1, 0.85, 0]), 0.004, 0.04)
def boxing_bell(r):
    d = 1.0; return fades(modal(d, [(1180, 1.0, 0.6), (1180 * 2.32, 0.55, 0.3), (1180 * 3.95, 0.3, 0.14), (1180 * 5.6, 0.15, 0.07)], r)
                          + hp(r.standard_normal(ns(d)), 2500) * np.exp(-tt(d) / 0.002) * 0.6, 0.0003, 0.08)
def leaf_skitter(d, r):
    """a single dry papery leaf skittering across stone: sparse tiny scrapes + taps"""
    n = ns(d); y = np.zeros(n); tm = 0.05
    while tm < d - 0.08:
        L = float(r.uniform(0.02, 0.07)); G._place_mono(y, nz_burst(r, L, 2500, 9000, 0.003, L * 0.4) * float(r.uniform(0.3, 1.0)), tm)
        tm += float(r.uniform(0.04, 0.16))
    t = np.arange(n) / SR
    return fades(y * np.sin(np.pi * t / d) ** 0.6, 0.01, 0.05)
def one_chirp(r, f=4400):
    y = np.zeros(ns(0.15))
    for j in range(3):
        tl = tt(0.025); G._place_mono(y, np.sin(TAU * f * tl) * np.sin(np.pi * tl / 0.025) ** 2, j * 0.035)
    return fades(y, 0.001, 0.01)
def plod(r, m, d=0.5, g=1.0):
    """the sloth's lazy tuba plod: soft, pitch-sagging"""
    return brass(m2f(m), d, 0.55 * g, r, "tuba", scoop=-35, rel=0.15, fall=-1.2)
def plate_rattle(r, d=0.35):
    y = np.zeros(ns(d))
    for k in range(6): G._place_mono(y, modal(0.08, [(1900 + 90 * k, 1.0, 0.02), (3300, 0.4, 0.01)], r) * (1 - k / 7), 0.05 * k + float(r.uniform(0, 0.01)))
    return fades(y, 0.001, 0.03)
def felt_squeak(r, f0=1300, f1=1850, d=0.13):
    """squeaky felt toy: a soft rubbery squeak (two-tone)"""
    a = squeak(r, f0, f1, d, 0.8, 38); b = squeak(r, f1 * 0.9, f0 * 1.1, d * 1.2, 0.8, 38)
    return fades(lp(np.concatenate([a, np.zeros(ns(0.03)), b]), 3500), 0.002, 0.02)
def pin_plink(r, f=2400):
    t = tt(0.12)
    y = modal(0.12, [(f, 1.0, 0.035), (f * 2.71, 0.35, 0.012)], r) + hp(r.standard_normal(len(t)), 4000) * np.exp(-t / 0.0007) * 0.5
    y += lp(r.standard_normal(len(t)), 1200) * np.exp(-t / 0.006) * 0.25          # the tiny 'pik' into felt
    return fades(y, 0.0003, 0.015)
def flip_click(r): return fades(add(nz_burst(r, 0.02, 2000, 7000, 0.0004, 0.003), 0.4 * modal(0.03, [(1500, 1.0, 0.006)], r)), 0.0003, 0.005)
def ratchet(d, r, f0=1600, f1=3200, rate0=8, rate1=22):
    n = ns(d); y = np.zeros(n); tm = 0.0
    while tm < d - 0.03:
        u = tm / d; G._place_mono(y, tink(r, f0 + (f1 - f0) * u, 0.4 + 0.6 * u), tm)
        tm += 1.0 / (rate0 + (rate1 - rate0) * u)
    return fades(y, 0.002, 0.02)
def whip_crack(r):
    d = 0.25; t = tt(d)
    y = hp(r.standard_normal(len(t)), 2200) * np.exp(-t / 0.0025) * 1.5 + bp(r.standard_normal(len(t)), 900, 5000, 1) * np.exp(-t / 0.03) * 0.3
    sw = np.pad(G.whoosh(0.12, r, 0.09, 900, 5000, 0.7, 0.01, 0.3), (0, 0))
    return fades(add(0.4 * nrm(sw), at(y, 0.11)), 0.001, 0.04)
def cloth_fwump(d, r):
    """a big napkin sweeping over: soft cloth whoosh closing into a padded FWUMP"""
    w = G.whoosh(d, r, d * 0.8, 200, 1800, 0.9, 0.05, 0.25)
    return fades(add(nrm(w) * 0.7, at(nrm(G.flump(r)), d - 0.12)), 0.01, 0.05)
def heart_bloop(): return fades(add(bloop(420, 880, 0.18, 1.0, 0.07, 0.15), at(bloop(560, 1180, 0.2, 0.8, 0.08, 0.15), 0.12)), 0.001, 0.04)

# ---------------- café-groove generator
def groove(t0, t1, bpm, prog, mel, lead="mando", vol=1.0, bass="walk", comp="accordion", perc="brush", mshift=0, lead_v=1.0, swing=0.0, oct_bass=0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    sw = lambda b: b + (swing if (b % 1) else 0)
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]; bm += oct_bass
        if bass == "walk":   # bouncy upright bass
            for b_, off in ((0, 0), (1, 7), (2, 12), (3, 10 if k % 2 else 5)): M(ubass(m2f(bm + off), 0.75, r_(), 0.45), tb + b_ * bt, 0.32 * vol, 0, g)
        elif bass == "clock":   # tick-tock clock bass: root / fifth staccato + tick/tock
            for b_ in range(4):
                M(ubass(m2f(bm + (0 if b_ % 2 == 0 else 7)), 0.8, r_(), 0.22), tb + b_ * bt, 0.34 * vol, 0, g)
                M(G.clock_tick(r_(), b_ % 2 == 1, 1.0), tb + b_ * bt, 0.10 * vol, 0.35 if b_ % 2 else -0.35, g)
        elif bass == "pizz":
            for b_, off in ((0, 0), (2, 7)): M(pluck(m2f(bm + off), 0.6, r_(), 0.5, 0.3), tb + b_ * bt, 0.3 * vol, 0, g)
        if comp == "accordion":   # little accordion: soft reedy chord on 2 + 4 over a root-fifth drone
            M(pad([m2f(bm + 12), m2f(bm + 19)], bar, 0.4, r_(), 0.15, 0.25, 1500, 5), tb, 0.05 * vol, -0.25, g)
            for b_ in (1, 3):
                M(pad([m2f(m) for m in ch], bt * 0.55, 0.5, r_(), 0.02, 0.08, 2600, 6), tb + sw(b_) * bt, 0.06 * vol, -0.3, g)
        elif comp == "marimba":
            for e in range(8):
                if e % 2: M(marimba(m2f(ch[(e // 2) % len(ch)]), 0.5, r_(), 0.4), tb + e * 0.5 * bt, 0.06 * vol, -0.35, g)
        elif comp == "tiptoe":
            for b_ in (0.5, 1.5, 2.5, 3.5):
                for i, m in enumerate(ch): M(pluck(m2f(m), 0.5, r_(), 0.14, 0.35), tb + b_ * bt + 0.008 * i, 0.04 * vol, -0.3 + 0.3 * i, g)
        if perc == "brush":
            for e in range(4): M(brush(0.4, r_(), 0.25, e % 2 == 1), tb + e * bt, 0.06 * vol, 0.3, g)
        elif perc == "shaker":
            for e in range(8): M(shaker(r_(), 0.3 if e % 2 else 0.18, 0.06), tb + e * 0.5 * bt, 0.05 * vol, -0.4, g)
        k += 1
    nb = len(prog); rep = 0
    while mel and t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + sw(b_) * bt; f = m2f(m + mshift); dd = max(0.12, d * bt * 0.92)
            if tm > t1 - 0.05: continue
            if lead == "mando":   # plucky mandolin-ish: bright double-course pluck, tremolo on long notes
                M(pluck(f, 0.7, r_(), 0.45, 0.82), tm, 0.11 * vol * lead_v, 0.18, g); M(pluck(f * 1.003, 0.6, r_(), 0.4, 0.8), tm + 0.006, 0.06 * vol * lead_v, -0.1, g)
                if d >= 1:
                    for j, tq in enumerate(np.arange(0.09, dd, 0.075)): M(pluck(f, 0.4, r_(), 0.2, 0.8), tm + tq, 0.05 * vol * lead_v, 0.18, g)
            elif lead == "marimba":
                M(marimba(f, 0.7, r_(), 0.8), tm, 0.15 * vol * lead_v, 0.2, g)
            elif lead == "celesta":
                M(celesta(f, 0.55, r_(), 1.4), tm, 0.11 * vol * lead_v, 0.25, g); M(vibes(f / 2, 0.4, r_(), 1.2, damp=0.6), tm, 0.04 * vol * lead_v, -0.2, g)
            elif lead == "bassoon":
                M(bassoon(f, dd, 0.6, r_()), tm, 0.13 * vol * lead_v, -0.1, g)
        rep += 1
    return g

# ============================ MUSIC ============================
# the CAFE THEME (original): G major, a cheeky impatient "tapping foot" tune; ii-V café colour
CPROG = [(43, [66, 71, 74]), (40, [68, 71, 74]), (45, [67, 72, 76]), (38, [66, 69, 72])]
CMEL = [(0, 74, 0.5), (0.5, 76, 0.5), (1, 74, 0.5), (1.5, 71, 0.5), (2, 67, 1), (3.5, 71, 0.5),
        (4, 68, 0.5), (4.5, 71, 0.5), (5, 74, 1), (6, 76, 0.5), (6.5, 74, 0.5), (7, 71, 1),
        (8, 72, 0.5), (8.5, 76, 0.5), (9, 79, 1), (10, 76, 0.5), (10.5, 72, 0.5), (11, 69, 1),
        (12, 72, 0.5), (12.5, 71, 0.5), (13, 69, 0.5), (13.5, 66, 0.5), (14, 69, 1.5)]
def minorize(mel): return [(b, {68: 67}.get(m, m), d) for b, m, d in mel]   # the same tune, E-minor colour
EPROG = [(40, [64, 67, 71]), (36, [64, 67, 72]), (45, [64, 69, 72]), (35, [63, 66, 71])]
# A HOOK (0-80): 112 bpm mandolin pluck + bouncy upright bass + accordion + brushes
gA = groove(F(0), F(84), 112, CPROG, CMEL, "mando", 1.0, "walk", "accordion", "brush", swing=0.05)
mus += gA * envf([(0, 0.7), (3, 0.9), (64, 0.9), (80, 0.0), (900, 0)])[None, :]
ev(0, "MUSIC A: cosy low-sun CAFE THEME 112 bpm (mandolin-ish pluck, bouncy upright bass, accordion, brushes), G major (0-80)")
# B HQ (72-218): the tune turns mechanical: marimba lead + tick-tock clock bass, E minor
gB = groove(F(70), F(220), 112, EPROG, minorize(CMEL), "marimba", 0.9, "clock", "marimba", "shaker")
mus += gB * envf([(0, 0), (68, 0), (80, 0.8), (124, 0.8), (128, 0.4), (150, 0.4), (156, 0.8), (205, 0.8), (218, 0), (900, 0)])[None, :]
ev(F(72), "MUSIC B: mechanical FUEL-ROOM groove 112 bpm (marimba theme, tick-tock clock bass, shaker), E minor (72-218)")
# C LEVER (215-324): tense build: low string pad + timpani pulses + riser INTO the cut
M(pad([m2f(m) for m in (40, 47, 52)], F(324) - F(214), 0.5, r_(), 1.2, 0.05, 700, 8), F(214), 0.10, 0, None, "tense low string-ish pad (214-324)")
for j, m in enumerate([52, 55, 58, 61]):
    M(cello(m2f(m), F(324) - F(262), 0.55, r_(), att=0.9, rel=0.01, vib=0, trem=13), F(262), 0.035, -0.4 + 0.27 * j, None, "tremolo strings tighten (262-324)" if j == 0 else None)
for k, fr_ in enumerate(range(218, 322, 16)):
    M(timpani(m2f(28 + (1 if fr_ > 280 else 0)), 0.5 + 0.4 * k / 7, r_(), 0.9), F(fr_), 0.14, 0, None, "timpani pulses (218-322)" if k == 0 else None)
M(riser(F(324) - F(298), r_()), F(298), 0.14, 0, None, "RISER into the hard cut (298-324)")
# E NO BEAR (361-446): music silent; the sloth's lazy tuba plod (in sfx below)
# F THE LAB (446-739): the same theme, cool + quiet: celesta + pizz + soft vibes, warm pad, 88 bpm, E minor
gF = groove(F(452), F(742), 88, EPROG, minorize(CMEL), "celesta", 0.8, "pizz", "tiptoe", None, mshift=12)
mus += gF * envf([(0, 0), (450, 0), (462, 0.75), (636, 0.75), (648, 0.5), (736, 0.5), (742, 0), (900, 0)])[None, :]
ev(F(453), "MUSIC F (THE TURN 453): cool, quiet LAB version of the café theme 88 bpm (celesta + pizzicato + soft vibes), E minor (453-739)")
M(pad([m2f(m) for m in (52, 59, 62, 66, 71)], F(740) - F(450), 0.45, r_(), 1.5, 0.6, 1000, 7), F(450), 0.045, 0, None, "warm lamp pad under the lab (450-740)")
# G PINS (644-739): the theme turns grumpy: low bassoon doubles the tune, pizz cluster stabs
bt = 60 / 88; t_rep = F(452) + 16 * bt   # second pass of the theme starts here
gG = groove(t_rep, F(740), 88, EPROG, minorize(CMEL), "bassoon", 0.9, None, None, None, mshift=-12)
mus += gG * envf([(0, 0), (640, 0), (652, 0.9), (734, 0.9), (740, 0), (900, 0)])[None, :]
ev(F(644), "MUSIC G: the theme turns GRUMPY: low bassoon doubles the tune (644-739)")
# H BUTTON (739-900): the café theme returns slower + warmer at dusk, then a gentle waltz, a warm resolving chord at 849
gH = groove(F(742), F(800), 96, CPROG, CMEL, "mando", 0.75, "walk", "accordion", "brush", swing=0.06)
mus += gH * envf([(0, 0), (740, 0), (748, 0.8), (774, 0.8), (790, 0), (900, 0)])[None, :]
ev(F(742), "MUSIC H: the café theme returns slower + warmer at dusk 96 bpm (742-790)")
t_w = F(786); wb = (F(849) - t_w) / 6   # a lilting waltz 'in one', ~171 bpm (57 bars/min)
WALTZ = [((45, [67, 72, 76]), [(0, 76, 1), (1, 72, 1), (2, 69, 1)]), ((38, [66, 69, 72]), [(0, 72, 1.5), (1.5, 71, 0.5), (2, 69, 1)])]
for k, ((bm, ch), mel) in enumerate(WALTZ):
    tb = t_w + 3 * k * wb
    M(ubass(m2f(bm), 0.6, r_(), 0.9), tb, 0.3, 0, None, "BEAN's calm: a gentle lullaby WALTZ in one, 3/4 (harp + celesta), Am7-D7 -> G (786-849)" if k == 0 else None)
    for b_ in (1, 2):
        for i, m in enumerate(ch): M(G.harp(m2f(m), 0.5, r_(), 0.9), tb + b_ * wb + 0.012 * i, 0.06, -0.3 + 0.3 * i)
    for b_, m, d in mel: M(celesta(m2f(m + 12), 0.5, r_(), 1.4), tb + b_ * wb, 0.10, 0.2)
CH = [43, 55, 59, 62, 66, 69, 74]
for i, m in enumerate(CH):
    x = fm_bell(m2f(m), F(899) - F(849) - 0.03 * i, 0.5, 1.0, 1.2, 0.3, 1.6) if m > 50 else ubass(m2f(m), 0.7, r_(), F(899) - F(849))
    x = x * np.interp(np.arange(len(x)), [0, len(x) - ns(0.4), len(x)], [1, 1, 0])
    M(x, F(849) + 0.03 * i, 0.07 if m > 50 else 0.3, -0.45 + 0.15 * i, None, "WARM RESOLVING Gmaj9 chord (849-899)" if i == 0 else None)
M(pad([m2f(m) for m in (55, 62, 66, 71)], F(899) - F(849), 0.5, r_(), 0.4, 0.6, 1400, 6), F(849), 0.08, 0)
for i, m in enumerate([67, 71, 74, 78, 79, 83, 86, 90, 91]): M(G.harp(m2f(m), 0.5, r_(), 1.0), F(866) + 0.045 * i, 0.06, -0.5 + 0.12 * i, None, "harp glissando (866)" if i == 0 else None)
for j, (fr_, m) in enumerate([(880, 74), (885, 79)]):
    M(pluck(m2f(m), 0.75, r_(), 0.35, 0.7), F(fr_), 0.16, 0.1, None, "cheerful two-note button (880, 885)" if j == 0 else None)
    M(glock(m2f(m + 12), 0.6, r_(), 0.4), F(fr_), 0.05, 0.1)

# ============================ SFX ============================
# A hook
for k in range(6): S(fork_tap(r_()), k * 0.5 * 60 / 112 + 0.02, 0.18 * (0.8 + 0.2 * (k % 2 == 0)), 0.3, "impatient FORK TAPS on the plate, locked to the tune's eighths (0-40)" if k == 0 else None)
S(bwoop(r_(), F(22) - F(8)), F(8), 0.12, -0.2, "sliding 'bwOOp' as the needle swings into HANGRY (8-22)")
S(G.ding(r_(), m2f(93), 1.0, 1.0), F(20), 0.06, -0.2, "red-zone 'ding' (20)")
S(stomach_growl(F(47) - F(26), r_(), 100, 2), F(26), 0.75, 0, "big comic STOMACH GROWL, two rubbery swells (26-46)")
S(plate_rattle(r_(), 0.5), F(31), 0.04, 0.3, "plate + meter rattle (31)")
soft_whoosh(54, 72, 0.10, 0, "PORTAL 1: whoosh into the dial (54-72)", 250, 1800)
S(tink(r_(), 3600), F(72), 0.07, 0, "glassy 'dial tick' at the dissolve (72)")
# B HQ
S(drain(F(118) - F(95), r_()), F(95), 0.30, 0, "'drops': draining tank GLUG-GLUG-gloop + swirl (95-118)")
S(G.slide_whistle(r_(), [(0, 1500), (F(118) - F(96), 330)], F(118) - F(96)), F(96), 0.06, 0.3, "falling slide whistle (96-118)")
S(weeoo(r_(), F(150) - F(128), 2.6, 700, 960), F(128), 0.14, 0.2, "'panics': rising alarm WEE-OO (128-150)")
S(G.klaxon(r_(), 0.7), F(132), 0.12, -0.2, "panic KLAXON (132)")
S(squeak(r_(), 900, 2200, 0.25, 1.0, 30), F(133), 0.05, -0.3, "the officer's panic squeak (133)")
S(flutter(r_(), 0.6, 18), F(136), 0.04, 0.4, "papers flutter (136)")
nconv = ns(F(215) - F(150)); conv = np.zeros(nconv)
for k in range(int((F(215) - F(150)) * 9)): G._place_mono(conv, nz_burst(r_(), 0.03, 1200, 5000, 0.001, 0.008) * (0.6 + 0.4 * (k % 2)), k / 9)
S(fades(conv * np.interp(np.arange(nconv), [0, ns(0.3), nconv - ns(0.4), nconv], [0, 1, 1, 0]), 0.01, 0.05), F(150), 0.03, -0.4, "the conveyor's little clatter (150-215)")
for k, fr_ in enumerate([160, 166, 172, 186, 192, 198, 206, 212]):
    S(add(crunch(r_(), 0.16), 0.6 * thump(r_(), 160, 80, 1.0, 0.12, 0.03)), F(fr_), 0.30, 0.15, "'hungriest organ': the brain's synth NOM-NOM munch crunches (160-212)" if k == 0 else None)
S(ka_ching(r_()), F(178), 0.10, 0.3, "'ka-CHING' on the 20 % slice (178)")
# C LEVER
S(G.creak(F(250) - F(238), r_()), F(238), 0.07, -0.2, "the lever's creaking strain (238-250)")
S(clunk(r_()), F(250) - 0.11, 0.42, 0, "huge EMERGENCY lever KA-CLUNK (250)")
S(G.klaxon(r_(), F(262) - F(251)), F(251), 0.10, 0.2, "klaxon blare (250-262)")
for k, fr_ in enumerate([282, 286, 290]): S(bottle_clink(r_(), 2500 + 300 * k), F(fr_), 0.07, -0.5 + 0.4 * k, "the bottles' glassy clink-clink-clink (282-290)" if k == 0 else None)
S(pour(F(312) - F(286), r_()), F(286), 0.16, -0.1, "'stress hormones': bubbly glugging hormone POUR (286-312)")
S(bubble_pipe(F(324) - F(290), r_()), F(290), 0.12, 0.2, "bubbling pipe whoosh rising into the cut (290-324)")
# E NO BEAR (after the peak; music silent)
S(G.western_wind(F(404) - F(361), r_()), F(361), 0.035, 0.3, "DEADPAN near-silence: a dry breeze (361-404)")
nl = ns(F(400) - F(366)); lf = leaf_skitter(nl / SR, r_()); tl_ = np.arange(nl) / SR; pl = np.interp(tl_, [0, tl_[-1]], [-0.7, 0.7])
P(sfx, np.stack([lf * np.cos((pl + 1) * np.pi / 4), lf * np.sin((pl + 1) * np.pi / 4)]) * np.sqrt(2) / (np.abs(lf).max() + 1e-9), F(366), 0.2); ev(F(366), "ONE papery LEAF skitters across the empty spot (366-400)")
S(one_chirp(r_()), F(385), 0.05, -0.5, "ONE cricket chirp (385)")
for k, (fr_, m) in enumerate([(405, 36), (423, 35), (441, 33)]):
    S(plod(r_(), m, 0.5), F(fr_), 0.20, -0.1, "'slow waiter': the sloth's lazy pitch-sagging TUBA plod, one every ~0.6 s (405-446)" if k == 0 else None)
    S(G.flap(r_(), 0.15, 0.4, 200, 1200), F(fr_) + 0.05, 0.02, 0.2)
S(plate_rattle(r_(), 0.4), F(430), 0.03, 0.3, "the waiter's tiny plate rattle (430)")
S(cloth_fwump(F(446) - F(434), r_()), F(434), 0.12, 0, "NAPKIN WIPE 1: cloth sweep + FWUMP (434-446)")
S(G.whoosh(F(459) - F(449), r_(), 0.08, 400, 3500, 0.8, 0.12, 0.25), F(449), 0.10, 0.2, "magician's 'ta-DA' whip-off whoosh (449-459)")
for j, m in enumerate([79, 86]): S(glock(m2f(m), 0.5, r_(), 0.6), F(455) + 0.1 * j, 0.03, 0.2)
# F LAB
S(tink(r_(), 4600), F(526), 0.10, 0.3, "the rings' little 'ting' on the wave (526)")
for k, fr_ in enumerate([556, 560]):
    S(add(glock(m2f(91 + 4 * k), 0.5, r_(), 0.8), 0.5 * fm_bell(m2f(98 + 4 * k), 0.8, 0.4, 3.0, 1.5, 0.2, 0.5)), F(fr_), 0.12, -0.3 + 0.6 * k, "the dolls handed over: two soft magical 'pling's (556, 560)" if k == 0 else None)
S(felt_squeak(r_()), F(562), 0.16, 0.1, "squeaky felt-doll 'eep' (562)")
S(felt_squeak(r_(), 1500, 2100, 0.1), F(590), 0.09, -0.2, "felt-doll squeak as they compare (590)")
S(G.boing(r_(), 230, 0.5), F(608), 0.07, 0, "pin cushion lands: boing + soft thud (608-612)")
S(G.flump(r_()), F(612), 0.12, 0)
for k, fr_ in enumerate([652, 662]): S(stomach_growl(0.5, r_(), 95 + 15 * k, 1, 1.2), F(fr_), 0.35, -0.4 + 0.8 * k, "two grumpy stomach growls (652, 662)" if k == 0 else None)
S(ratchet(F(676) - F(646), r_()), F(646), 0.035, 0.4, "ratcheting tension rise as the HUNGER gauge climbs (646-676)")
# the more pins went in: accelerating plinks, pitch climbing; the counter flips up to 51
tq = F(694); gap = 0.20; k = 0; pin_t = []
while tq < F(726):
    pin_t.append(tq); tq += gap; gap = max(0.045, gap * 0.86)
for k, tq in enumerate(pin_t):
    S(pin_plink(r_(), 2000 * 2 ** (k / max(len(pin_t) - 1, 1) * 1.1)), tq, 0.17, (-0.5 if k % 2 else 0.5) * 0.8, "'the more pins went in': accelerating pin 'pik-pik-pik' plinks, pitch climbing (694-726)" if k == 0 else None)
cn = np.linspace(0, 1, 51) ** 0.6; cnt_t = F(694) + cn * (F(724) - F(694))
for k, tq in enumerate(cnt_t): S(flip_click(r_()), tq, 0.05, 0.6, f"the PIN COUNTER flips up 0->51, {len(cnt_t)} accelerating ticks (694-724)" if k == 0 else None)
S(felt_squeak(r_(), 1700, 2400, 0.09), F(700), 0.15, -0.2, "comic doll 'eep!' (700)")
S(cloth_fwump(F(739) - F(727), r_()), F(727), 0.12, 0, "NAPKIN WIPE 2: cloth sweep + FWUMP (727-739)")
S(G.whoosh(F(752) - F(742), r_(), 0.08, 400, 3500, 0.8, 0.12, 0.25), F(742), 0.09, -0.2, "napkin whip-off (742-752)")
# H BUTTON
S(whip_crack(r_()), F(768) - 0.11, 0.6, 0.2, "the partner SNAPS: comic whip-crack 'SNAP!' (768)")
S(mute_tpt(m2f(70), 0.45, 0.7, r_(), -1.5), F(770), 0.26, 0.3, "tiny angry muted trumpet 'wah!' (770)")
S(G.whoosh(F(849) - F(838), r_(), 0.2, 500, 3000, 0.6, 0.06, 0.3), F(838), 0.06, -0.2, "soft swish: the sandwich slides over (838-849)")
S(G.chomp(r_()), F(852), 0.55, 0.1, "big crunchy happy CHOMP (852)")
for k, tq in enumerate(np.arange(F(862), F(896), 0.36)): S(crunch(r_(), 0.15), tq, 0.10 * (1 - 0.5 * k / 4), 0.15, "contented chewing crunches (862-896, synth)" if k == 0 else None)
S(heart_bloop(), F(866), 0.12, 0.15, "little heart 'bloop' (866)")
S(plod(r_(), 33, 0.45, 0.8), F(884), 0.12, -0.6, "the sloth's last slow plod (884)")

# ============================ AMBIENCE ============================
def cafe(dur, r, chat=1.0):
    n = ns(dur); out = G.breeze(dur, r, 1.0, 0.15, 800)[:, :n]; out = out / (np.std(out) * 8 + 1e-9)
    ch = lp(G.babble(dur, r, 220, 1.2, 4.0, 0.8, 2500), 900)[:n]; ch = ch / (np.std(ch) + 1e-9)
    ch2 = lp(G.babble(dur, r, 300, 1.3, 4.6, 0.7, 2500), 900)[:n]; ch2 = ch2 / (np.std(ch2) + 1e-9)
    out[0] += (ch * 0.015 + np.roll(ch2, 7000) * 0.008) * chat; out[1] += (ch2 * 0.015 + np.roll(ch, 11000) * 0.008) * chat
    return fades(out, 0.2, 0.2)
c1 = bus(); place(c1, cafe(F(84), r_()), 0)
amb += c1 * envf([(0, 1), (66, 1), (80, 0), (900, 0)])[None, :]
ev(0, "AMB: warm late-afternoon CAFE TERRACE (wordless street murmur, breeze) (0-80)")
S(G.mug_clink(r_()), F(48), 0.02, 0.7, "a far cup clink (48)", amb)
S(tweet(r_(), 3300, 2), F(16), 0.02, -0.7, "a sparrow chirp (16)", amb)
hq = bus(); place(hq, G.control_hum(F(326) - F(70), r_()) * 0.6, F(70))
bbn = ns(F(326) - F(70)); bub = G.bubbles(bbn / SR, r_(), 6, 200, 900)[:bbn]; place(hq, pan(nrm(bub) * 0.06, -0.3), F(70))
for k, tq in enumerate(np.arange(F(80), F(320), 1.7)): place(hq, pan(G.switch_click(r_()) * 0.12, 0.5 - 0.3 * (k % 3)), tq)
amb += hq * envf([(0, 0), (68, 0), (80, 1), (900, 1)])[None, :]
ev(F(72), "AMB: Brain HQ fuel room (low machine hum, bubbling syrup tank, relay clicks) (72-324)")
lab = bus(); ln = ns(F(742) - F(446)); fh = G.fridge_hum(ln / SR, r_())[:ln]
place(lab, pan(nrm(fh) * 0.05, 0), F(446))
for k, tq in enumerate(np.arange(F(456), F(738), 1.0)): place(lab, pan(G.clock_tick(r_(), k % 2 == 1, 1.0) * 0.15, -0.5), tq)
for tq, p in ((500, 0.7), (640, -0.6)): place(lab, pan(tweet(r_(), 2600, 2) * 0.05, p), F(tq))
amb += lab
ev(F(446), "AMB: the LAB at blue dusk (fridge-like hum, a clock tick, a far evening bird) (446-739)")
dk = bus(); place(dk, cafe(F(900) - F(737), r_(), 0.6), F(737))
dn = ns(F(900) - F(737)); cr = nrm(G.crickets(dn / SR, r_(), 4))[:dn]; tdn = np.arange(dn) / SR
place(dk, np.stack([cr * 0.03, np.roll(cr, 5000) * 0.026]), F(737))
place(dk, pan((np.sin(TAU * 120 * tdn) + 0.3 * np.sin(TAU * 240 * tdn)) * 0.006, 0), F(737))
amb += dk * envf([(0, 0), (737, 0), (745, 1), (900, 1)])[None, :]
ev(F(739), "AMB: the CAFE AT DUSK (crickets, soft string-light hum, quiet murmur) (739-900)")

# ============================ THE PEAK 324-361 (hit stem) ============================
def stab(ms, d, fall=-1.0):
    y = np.zeros(ns(d + 0.3))
    for m in ms:
        b = brass(m2f(m), d, 0.98, r_(), "tuba" if m < 45 else "stab", scoop=-90, rel=0.2, fall=fall)[:len(y)]; y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.75)
    return nrm(y)
bw = stab([31, 43, 50, 55, 58, 62, 67], 0.8, fall=-3.0)   # pop-art "BWAAAH": G minor stab with a comic droop
orch = add(thump(r_(), 110, 36, 1.0, 1.2, 0.25), 0.8 * timpani(m2f(31), 0.95, r_(), 1.3))
for m in (55, 62, 67, 70, 79): orch = add(orch, 0.25 * nrm(cello(m2f(m), 0.3, 0.95, r_(), att=0.008, rel=0.2, accent=1.0)))
cs = cymbal(1.0, r_(), 2.0, 1.2)
sting = add(bw, 0.9 * nrm(orch), 0.55 * nrm(cs))
sting = fades(np.tanh(1.7 * nrm(sting)) * np.interp(tt(len(sting) / SR), [0, 0.5, 1.1, len(sting) / SR], [1, 0.9, 0.45, 0])[:len(sting)], 0.0003, 0.1)
H(widen(sting, r_(), 13, 0.9), F(324), 1.0, 0, "THE PEAK (hard cut 324): brass 'BWAAAH' stab + orchestra hit + cymbal crash")
H(widen(roar(0.62, r_(), 86), r_(), 9, 0.7), F(324) + 0.03, 0.75, -0.15, "synth ROAR #1 (324-343): detuned saws + formant sweep + noise, no voice")
H(widen(roar(0.5, r_(), 98), r_(), 9, 0.7), F(342), 0.65, 0.15, "synth ROAR #2 (342-357)")
H(steam_shriek(r_(), 0.6, 2350), F(327), 0.22, -0.6, "kettle-whistle STEAM shriek (327)")
H(add(boxing_bell(r_()), at(boxing_bell(r_()), 0.16)), F(330), 0.30, 0.4, "boxing-bell 'DING DING' (330)")
H(steam_shriek(r_(), 0.6, 2650), F(340), 0.22, 0.6, "second steam shriek (340)")
roll = np.zeros(ns(F(348) - F(333)))
for tq, v_ in snare_roll(0.0, F(347) - F(333), 0.4, 1.0, r_(), 22):
    if tq >= 0: G._place_mono(roll, v_ * add(thump(r_(), 95, 55, 1.0, 0.2, 0.05), 0.3 * timpani(m2f(31), 0.6, r_(), 0.3)), tq)
H(fades(roll, 0.005, 0.03), F(333), 0.35, 0, "low drum roll under 'bear' (333-347)")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.35, 13, hf=1.6); IR_HQ = make_ir(0.8, 29, hf=1.1); IR_LAB = make_ir(1.0, 7, hf=0.9)
hqw = envf([(0, 0), (70, 0), (80, 1), (318, 1), (324, 0), (900, 0)])[None, :]
labw = envf([(0, 0), (446, 0), (452, 1), (736, 1), (742, 0), (900, 0)])[None, :]
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N] + 0.1 * convolve_st(mus * labw, IR_LAB)[:, :N]
sfx = sfx + 0.08 * convolve_st(sfx, IR_ROOM)[:, :N] + 0.15 * convolve_st(sfx * hqw, IR_HQ)[:, :N] + 0.12 * convolve_st(sfx * labw, IR_LAB)[:, :N]
hit = hit + 0.12 * convolve_st(hit, IR_MUS)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb = trim(mus), trim(sfx), trim(hit), trim(amb)
# THE HARD CUT 324: everything but the peak cuts dead; the peak CUTS DEAD at 361
for b_ in (mus, sfx, amb): gate(b_, F(324), F(361))
hit[:, :ns(F(324)) - ns(0.004)] = 0.0; gate(hit, F(361), DUR + 1)
ev(F(324), "HARD CUT 324: music / sfx / ambience cut dead; the PEAK alone")
ev(F(361), "DEADPAN CUT 361: the peak cuts dead into 'Except there's no bear.'")
for b_ in (mus, sfx, amb, hit): b_[:, -ns(0.15):] *= np.linspace(1, 0, ns(0.15))[None, :] ** 2

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.5)); SFX_T = float(os.environ.get("SFX_T", -20.5))
HIT_T = float(os.environ.get("HIT_T", -5.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
# the sting + roars must stay CLEARLY audible over "fight a bear": only -2.5 dB duck + the spectral carve
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-2.5 * duck) / 20), 4.0)
raw = v + hp(m + s + hm + a, 25)
def limit(x): return limiter(x, -1.4, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
tail_n = ns(0.06); mix[:, -tail_n:] *= np.linspace(1, 0, tail_n)[None, :] ** 2
mix = fades(mix, 0.002, 0.01)
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.01), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
g_ = 10 ** (gain / 20)
for a_, b_, lab_ in [(324, 332, "sting 324-332"), (324, 361, "PEAK 324-361")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at", round(int(np.argmax(mm)) * 0.1, 1), "s (frame", int(np.argmax(mm)) * 3, ")")
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
