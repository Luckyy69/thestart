# Sound for "Fake Fire" (ChiliShort), Bean Stories: 32.0 s (960 frames @ 30 fps), 48 kHz stereo.
# Adapted from nose-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: every "voice-like" sound is synthesized tones/noise). All melodies are original.
# Cues keyed off /home/user/lookmatch/CHILI_BRIEF.md (AUDIO), BEAT in src/videos/chili/story.ts and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter, reson)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, cello, snare, fm_bell, timpani, fife,
                         triangle, bassoon)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, ubass, mute_tpt, squeak, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 960
DUR = TOTAL / FPS; N = 1536000
assert N == ns(DUR) and SR == 48000 and DUR == 32.0 and TOTAL * SR // FPS == N
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261202 + 30)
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

# ---------------- the chili sound kit (own synthesis)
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

# ---------------- latin-flavoured groove generator
def groove(t0, t1, bpm, prog, mel, lead="marimba", vol=1.0, bass="tumbao", comp="montuno", perc="latin", mshift=0, lead_v=1.0, swing=0.0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    sw = lambda b: b + (swing if (b % 1) else 0)
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        if bass == "tumbao":
            for b_, off, d in ((0, 0, 0.5), (1.5, 7, 0.4), (3, 12, 0.4), (3.5, 7, 0.3)): M(ubass(m2f(bm + off), 0.8, r_(), d + 0.15), tb + b_ * bt, 0.34 * vol, 0, g)
        elif bass == "walk":
            for b_, off in ((0, 0), (1, 3), (2, 7), (3, 6)): M(pluck(m2f(bm + off), 0.7, r_(), 0.35, 0.3), tb + b_ * bt, 0.36 * vol, 0, g)
        elif bass == "oompah":
            for b_, off in ((0, 0), (2, 7)): M(brass(m2f(bm + off), bt * 0.6, 0.6, r_(), "tuba", rel=0.08), tb + b_ * bt, 0.28 * vol, 0, g)
        elif bass == "soft":
            for b_, off in ((0, 0), (2.5, 7)): M(ubass(m2f(bm + off), 0.6, r_(), 0.9), tb + b_ * bt, 0.3 * vol, 0, g)
        if comp == "montuno":
            for e, idx in enumerate((0, 1, 2, 1, 2, 0, 1, 2)):
                if e % 2 == 1 or e == 0: M(pluck(m2f(ch[idx % len(ch)]), 0.6, r_(), 0.3, 0.75), tb + sw(e * 0.5) * bt, 0.09 * vol, -0.35, g)
        elif comp == "tiptoe":
            for b_ in (0.5, 1.5, 2.5, 3.5):
                for i, m in enumerate(ch): M(pluck(m2f(m), 0.5, r_(), 0.14, 0.4), tb + b_ * bt + 0.008 * i, 0.05 * vol, -0.3 + 0.3 * i, g)
        elif comp == "afterbeat":
            for b_ in (1, 3):
                for i, m in enumerate(ch): M(pluck(m2f(m), 0.5, r_(), 0.3, 0.5), tb + b_ * bt + 0.01 * i, 0.06 * vol, -0.3 + 0.3 * i, g)
        if perc == "latin":
            for b_ in ((0, 1.5, 3) if k % 2 == 0 else (1, 2)): M(clave(r_()), tb + b_ * bt, 0.05 * vol, 0.4, g)
            for e in range(8): M(shaker(r_(), 0.35 if e % 2 else 0.2), tb + sw(e * 0.5) * bt, 0.08 * vol, -0.45, g)
            for b_, f, sl in ((1, 330, True), (3, 210, False), (3.5, 210, False)): M(conga(r_(), f, sl), tb + b_ * bt, 0.1 * vol, 0.25, g)
            if k % 2 == 1: M(guiro(r_()), tb + 2 * bt, 0.05 * vol, -0.2, g)
        elif perc == "snap":
            for b_ in (1, 3): M(G.hat(r_(), 0.3, 0.05, 0.01), tb + b_ * bt, 0.4 * vol, 0.35, g)
        elif perc == "hand":
            for b_, f, sl in ((0, 160, False), (1.5, 240, False), (2, 160, False), (3, 280, True), (3.5, 240, False)): M(conga(r_(), f, sl, 0.8), tb + b_ * bt, 0.07 * vol, 0.25, g)
            for e in range(8): M(shaker(r_(), 0.25 if e % 2 else 0.15, 0.12), tb + e * 0.5 * bt, 0.05 * vol, -0.4, g)
        elif perc == "brush":
            for e in range(4): M(brush(0.4, r_(), 0.25, e % 2 == 1), tb + e * bt, 0.06 * vol, 0.3, g)
        k += 1
    nb = len(prog); rep = 0
    while mel and t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + sw(b_) * bt; f = m2f(m + mshift); dd = max(0.12, d * bt * 0.92)
            if tm > t1 - 0.05: continue
            if lead == "marimba":
                M(marimba(f, 0.7, r_(), 0.8), tm, 0.16 * vol * lead_v, 0.2, g); M(pluck(f, 0.6, r_(), 0.5, 0.6), tm, 0.06 * vol * lead_v, -0.2, g)
            elif lead == "pizz":
                M(pluck(f, 0.7, r_(), 0.2, 0.45), tm, 0.12 * vol * lead_v, 0.1, g); M(vibes(f, 0.5, r_(), 0.9, damp=0.3), tm, 0.06 * vol * lead_v, 0.3, g)
            elif lead == "tpt":
                M(mute_tpt(f, dd, 0.6, r_(), -0.3 if d >= 1.5 else 0.0), tm, 0.09 * vol * lead_v, 0.15, g)
            elif lead == "jungle":
                M(marimba(f, 0.6, r_(), 1.0), tm, 0.14 * vol * lead_v, 0.25, g)
                if d >= 1: M(flute(f * 2, dd, 0.5, r_()), tm, 0.05 * vol * lead_v, -0.2, g)
        rep += 1
    return g

# ============================ MUSIC ============================
# A HOOK (0-92): cheeky sunny market tune, A minor / Andalusian colour, 116 bpm: marimba + nylon pluck, tumbao bass, clave/shaker/conga/guiro
APROG = [(45, [64, 69, 72]), (43, [62, 67, 71]), (41, [60, 65, 69]), (40, [59, 64, 68])]
AMEL = [(0, 76, 0.5), (0.5, 79, 0.5), (1, 81, 1), (2.5, 79, 0.5), (3, 76, 0.5), (3.5, 74, 0.5), (4, 74, 0.5), (4.5, 77, 0.5), (5, 79, 1),
        (6.5, 77, 0.5), (7, 74, 1), (8, 72, 0.5), (8.5, 74, 0.5), (9, 76, 0.5), (9.5, 77, 0.5), (10, 76, 1), (11, 72, 1),
        (12, 71, 0.5), (12.5, 72, 0.5), (13, 74, 0.5), (13.5, 71, 0.5), (14, 68, 1), (15, 71, 1)]
gA = groove(F(0), F(100), 116, APROG, AMEL, "marimba", 1.0, swing=0.06)
mus += gA * envf([(0, 0.6), (4, 0.85), (78, 0.85), (96, 0.0), (960, 0)])[None, :]
ev(0, "MUSIC A: warm cheeky low-sun MARKET tune 116 bpm (marimba + nylon pluck, tumbao bass, clave/shaker/conga/guiro), A minor (0-96)")
M(G.ding(r_(), m2f(88), 1.0, 1.2), F(26), 0.05, 0.4, None, "thermometer 'ding' as it settles on 21 C (26)")
M(brass(m2f(33), 0.3, 0.6, r_(), "tuba", scoop=-30, rel=0.12), F(52), 0.22, 0, None, "deadpan tuba 'bomp' on the shrug (52)")
# B TONGUE (92-214): sneaky pizzicato heist, A minor 104 bpm: tiptoe pizz chords, walking pizz bass, vibes, finger snaps
BPROG = [(45, [69, 72, 76]), (45, [69, 72, 76]), (38, [69, 74, 77]), (40, [68, 71, 74])]
BMEL = [(0, 69, 0.25), (0.5, 72, 0.25), (1, 76, 0.25), (2, 75, 0.25), (2.5, 76, 0.25), (3.5, 72, 0.25), (4, 74, 0.25), (4.5, 77, 0.25),
        (5, 81, 0.25), (6, 80, 0.25), (6.5, 81, 0.25), (7.5, 77, 0.25), (8, 74, 0.25), (9, 77, 0.25), (10, 76, 0.25), (11, 74, 0.25),
        (12, 71, 0.25), (12.5, 72, 0.25), (13, 74, 0.25), (13.5, 75, 0.25), (14, 76, 0.5)]
gB = groove(F(92), F(218), 104, BPROG, BMEL, "pizz", 0.9, bass="walk", comp="tiptoe", perc="snap")
mus += gB * envf([(0, 0), (90, 0), (100, 0.8), (186, 0.8), (187, 0.45), (210, 0.45), (218, 0), (960, 0)])[None, :]
ev(F(92), "MUSIC B: sneaky pizzicato HEIST tune 104 bpm (tiptoe pizz, walking bass, damped vibes, snaps), A minor (92-218)")
# C HQ (214-255): tense office throb: pulsing low A eighths + tremolo strings rising + riser into the cut
bt = 60 / 120
for k in range(int((F(255) - F(216)) / (bt / 2))):
    M(ubass(m2f(33 + (1 if k >= 40 else 0)), 0.8, r_(), 0.22), F(216) + k * bt / 2, 0.3 * (0.7 + 0.3 * (k % 2 == 0)), 0, None, "tense office THROB: pulsing bass eighths (216-255)" if k == 0 else None)
for j, m in enumerate([57, 58, 64, 70]):
    M(cello(m2f(m), F(255) - F(228), 0.6, r_(), att=0.8, rel=0.01, vib=0, trem=14, glide=0.0), F(228), 0.045, -0.4 + 0.27 * j, None, "tremolo string cluster rising (228-255)" if j == 0 else None)
M(riser(F(255) - F(242), r_()), F(242), 0.12, 0, None, "RISER into the hard cut (242-255)")
# E REACTIONS (334-450): comic sad-trombone-ish shuffle, D minor 96 bpm: oompah tuba, afterbeat pluck, muted trumpet, brushes
EPROG = [(38, [62, 65, 69]), (43, [62, 67, 70]), (45, [61, 64, 67]), (38, [62, 65, 69])]
EMEL = [(0, 74, 1), (1, 73, 0.5), (1.5, 74, 0.5), (2, 77, 1.5), (4, 76, 0.5), (4.5, 74, 0.5), (5, 73, 1), (6, 69, 2),
        (8, 70, 1), (9, 69, 0.5), (9.5, 70, 0.5), (10, 74, 1.5), (12, 73, 0.5), (12.5, 70, 0.5), (13, 69, 1), (14, 64, 1.5)]
gE = groove(F(334), F(452), 96, EPROG, EMEL, "tpt", 0.85, bass="oompah", comp="afterbeat", perc="brush", swing=0.1)
mus += gE * envf([(0, 0), (334, 0), (336, 0.85), (446, 0.85), (451, 0), (960, 0)])[None, :]
ev(F(334), "MUSIC E: comic sad-trombone shuffle 96 bpm (oompah tuba, muted trumpet, brushes), D minor (334-451); STOPS 451 for 'For nothing.'")
M(brass(m2f(46), 0.3, 0.6, r_(), "soft", scoop=-50, rel=0.1, fall=-0.6), F(393), 0.16, 0.2, None, "sobbing trombone 'wah-wah' after 'cry' (393)")
M(brass(m2f(45), 0.45, 0.6, r_(), "soft", scoop=-50, rel=0.15, fall=-1.6), F(393) + 0.33, 0.16, 0.2)
# F JUNGLE (502-960): cool lush jungle theme, D major 92 bpm: mellow marimba + soft flute, hand drum + shaker, warm pad
FPROG = [(38, [62, 66, 69]), (47, [62, 66, 71]), (43, [62, 67, 71]), (45, [61, 64, 69])]
FMEL = [(0, 78, 1), (1, 81, 0.5), (1.5, 78, 0.5), (2, 76, 1), (3, 74, 1), (4, 71, 1.5), (5.5, 74, 0.5), (6, 76, 2),
        (8, 78, 0.5), (8.5, 81, 0.5), (9, 83, 1), (10, 81, 0.5), (10.5, 78, 0.5), (11, 76, 1), (12, 74, 1), (13, 76, 0.5), (13.5, 74, 0.5), (14, 69, 2)]
gF = groove(F(500), F(945), 92, FPROG, FMEL, "jungle", 0.85, bass="soft", comp="afterbeat", perc="hand")
fenv = envf([(0, 0), (499, 0), (512, 0.75), (690, 0.75), (705, 1.0), (740, 1.0), (784, 0.75), (888, 0.7), (895, 0.3), (924, 0.3), (930, 0.5), (942, 0), (960, 0)])
mus += gF * fenv[None, :]
ev(F(500), "MUSIC F (THE TURN 497-502): calm lush JUNGLE theme 92 bpm (marimba + soft flute, hand drum + shaker, warm pad), D major (500-942)")
M(pad([m2f(m) for m in (50, 57, 62, 66, 69)], F(945) - F(500), 0.5, r_(), 2.0, 1.2, 1100, 9), F(500), 0.05, 0, None, "warm jungle pad (500-945)")
for j, m in enumerate([86, 88, 90, 93, 95, 98]):
    M(glock(m2f(m), 0.5, r_(), 1.0), F(700) + 0.33 * j, 0.05, -0.4 + 0.16 * j, None, "the theme LIFTS + soars with the crane: glock climb (700-740)" if j == 0 else None)
bt = 60 / 92
for i, (b_, m, d) in enumerate([(0, 74, 0.5), (0.5, 76, 0.5), (1, 78, 1), (2.5, 76, 0.5), (3, 74, 1.5), (6, 71, 0.5), (6.5, 74, 1.5)]):
    M(mute_tpt(m2f(m), d * bt, 0.6, r_(), 0), F(826) + b_ * bt, 0.08, 0.2, None, "sly + smug muted trumpet line (826-880)" if i == 0 else None)
M(bassoon(m2f(43), 0.35, 0.7, r_()), F(796), 0.18, -0.1, None, "smug bassoon 'hmm' nod (796 + 802)")
M(bassoon(m2f(40), 0.45, 0.7, r_()), F(802), 0.18, -0.1)
for i, m in enumerate([50, 57, 62, 66, 69, 74]):
    x = fm_bell(m2f(m), F(959) - F(944) - 0.02 * i, 0.5, 1.0, 1.2, 0.25, 1.4)
    x = x * np.interp(np.arange(len(x)), [0, len(x) - ns(0.25), len(x)], [1, 1, 0])
    M(x, F(944) + 0.02 * i, 0.08, -0.4 + 0.16 * i, None, "last warm D chord under the birdies, out by 959" if i == 0 else None)

# ============================ SFX ============================
S(G.chomp(r_()), F(68), 0.26, 0, "the CHOMP (68)")
for k in range(3): S(crunch(r_()), F(72) + 0.2 * k, 0.1, 0.1, "crunchy chew (72-80)" if k == 0 else None)
S(cave_aah(F(92) - F(74), r_()), F(74), 0.06, 0, "hollow 'aaah' cave swell (74-92)")
soft_whoosh(80, 98, 0.12, 0, "PORTAL 1: magical WHOOSH into the mouth (80-98)", 200, 1500)
for j in range(8): S(glock(m2f(84 + [0, 4, 7, 11, 12, 16, 19, 24][j]), 0.5, r_(), 0.5), F(80) + 0.15 * j, 0.03, -0.6 + 0.17 * j)
S(bloop(250, 800, 0.2, 1.0, 0.07, 0.2), F(92), 0.1, 0, "wet 'bloop' at the dissolve (92)")
for i in range(9):
    S(blip(2100 + 120 * i, 2400 + 120 * i, 0.05, 1.0, 0, 0.3), F(108) + i * F(20) / 9, 0.035, -0.7 + 0.17 * i, "tiny 'bip' chirps: alarm lamps blink on in a wave (108-128)" if i == 0 else None)
for k in range(6): S(squeak(r_(), 1800, 2100, 0.05, 1.0, 20), F(142) + 0.9 * k, 0.012, 0.3, "burglar's tiptoe squeaks (142-170)" if k == 0 else None)
for k, tq in enumerate(np.arange(F(176), F(186.5), 0.11)):
    S(tink(r_(), 3900 + 400 * (k % 3)), tq, 0.06, 0.15, "LOCKPICK 'tink-tink-tink' (176-187)" if k == 0 else None)
S(click_clack(r_()), F(187), 0.28, 0.1, "big mechanical 'CLICK-CLACK' (187)")
S(weeoo(r_(), F(214) - F(188)), F(188), 0.13, 0.15, "rising alarm 'WEE-OO' (188-214)")
for i in range(5): S(weeoo(r_(), 0.9, 2.4, 820 + 40 * i, 1100 + 40 * i), F(192) + 0.38 * i, 0.03, -0.8 + 0.35 * i, "the field's alarms join in a wave (192-212)" if i == 0 else None)
soft_whoosh(196, 214, 0.1, 0, "whoosh INTO the lamp (196-214)", 300, 2200)
S(bloop(300, 900, 0.18, 1.0, 0.06, 0.2), F(214), 0.1, 0, "glassy 'bloop' at the dissolve (214)")
soft_whoosh(214, 232, 0.05, 0, "pull-back whoosh (214-232)")
S(G.boing(r_(), 260, 0.6), F(221), 0.08, -0.2, "officer's jolt 'boing' (221)")
S(squeal(r_(), 0.7), F(237), 0.12, -0.15, "officer's brassy SCREAM-squeal (237)")
S(add(G.slam(r_()), at(0.8 * G.clank(r_(), 300, 1.0), 0.05), 0.9 * thump(r_(), 110, 40, 1.0, 0.5, 0.12)), F(241), 0.3, 0.1, "the big FIRE button 'KA-CHUNK' slam (241)")
S(fire_bell(r_(), F(255) - F(242)), F(242), 0.06, 0.6, "fire-bell clangs (242-255)")
for i, (tq, p) in enumerate([(240, -0.6), (246, 0.6)]):
    S(siren(r_(), F(255) - F(tq), 420, 1250 + 100 * i), F(tq), 0.1, p, "two SIREN whoops ramping up into the cut (240-255)" if i == 0 else None)
# E reactions
S(sprinkler(F(372) - F(336), r_()), F(336), 0.1, 0, "'You sweat.': lawn-sprinkler 'tch-tch-tch' (336-372)")
for i, p in enumerate((-0.7, 0.7)): S(fountain(F(410) - F(375), r_()), F(375), 0.08, p, "'You cry.': two gushing tear-fountain streams (375-410)" if i == 0 else None)
for k in range(10): S(splash_small(r_()), F(377) + 0.3 * k + float(R.uniform(0, 0.1)), 0.04, -0.8 if k % 2 else 0.8, "tear splashes (377-408)" if k == 0 else None)
for k in range(4): S(G.flap(r_(), 0.05, 0.5, 1500, 6000), F(413) + 0.08 * k, 0.03, 0.2, "the nose sprouts legs (413-423)" if k == 0 else None)
nsc = ns(F(452) - F(425)); scur = G.scurry(nsc / SR, r_(), 16, (1600, 2800))[:nsc]
tsc = np.arange(len(scur)) / SR; pansc = np.interp(tsc, [0, tsc[-1]], [-0.1, 0.9])
P(sfx, np.stack([nrm(scur) * np.cos((pansc + 1) * np.pi / 4), nrm(scur) * np.sin((pansc + 1) * np.pi / 4)]) * np.sqrt(2), F(425), 0.06); ev(F(425), "NOSE RUNS: tiny running 'pitter-patter' footsteps scampering off R (425-452)")
S(G.slide_whistle(r_(), [(0, 1500), (F(452) - F(439), 500)], F(452) - F(439)), F(439), 0.05, 0.5, "slide-whistle down as the nose runs off (439-452)")
S(G.cricket(F(496) - F(452), r_(), 4300, 1.1), F(452), 0.03, -0.5, "'For nothing.': music STOPS; one lonely cricket 'chirp... chirp' (452-496)")
S(G.western_wind(F(497) - F(450), r_()), F(450), 0.035, 0.3, "dry wind (450-497)")
S(G.tumbleweed(F(496) - F(452), r_()), F(452), 0.05, -0.2, "tumbleweed rolling rustle (452-496)")
S(G.whoosh(F(497) - F(484), r_(), 0.3, 250, 3500, 0.9, 0.05, 0.3), F(484), 0.13, 0, "LEAF WIPE: big leafy 'SHWOOSH' (484-497)")
S(add(bp(r_().standard_normal(ns(0.5)), 1500, 7000, 1) * np.sin(np.pi * tt(0.5) / 0.5) ** 2), F(493), 0.03, 0.3)
S(jungle_bird(r_()), F(500), 0.05, 0.5, "jungle-bird call as the leaves part (500)")
# F jungle
S(flutter(r_(), F(552) - F(532), 14), F(532), 0.06, 0.4, "the bird's wing flutters in (532-552)")
S(tweet(r_(), 3200, 2), F(552), 0.05, 0.4, "cheerful tweet on landing (552)")
for i, tq in enumerate([585, 627, 644, 656]):
    S(pluck(m2f(91), 0.8, r_(), 0.15, 0.9), F(tq) - 0.12, 0.04, 0.4, "the beak's crisp 'pluck' + crunchy GULP + happy chirp per pepper (585, 627, 644, 656)" if i == 0 else None)
    S(crunch(r_(), 0.15), F(tq) - 0.08, 0.06, 0.4)
    S(G.gulp(r_(), 0.8), F(tq), 0.13, 0.35)
    S(tweet(r_(), 3500 + 150 * i, 1), F(tq) + 0.45, 0.03, 0.45)
S(G.gulp(r_(), 0.45), F(604), 0.04, -0.4, "BEAN's horrified little 'glk' (604)")
for j in range(9): S(glock(m2f(91 + [0, 4, 7, 12, 16, 19, 24, 19, 24][j]), 0.5, r_(), 0.6), F(661) + 0.06 * j, 0.03, -0.5 + 0.12 * j, "'candy': sparkly 'ting-a-ling' (661-676)" if j == 0 else None)
S(G.sparkler(0.5, r_(), 0.6), F(662), 0.02, 0.3)
S(flutter(r_(), 0.9, 15), F(690), 0.06, 0.3, "take-off wing flutter (690)")
S(glock(m2f(96), 0.6, r_(), 0.8), F(717), 0.05, -0.2, "sly 'wink' ping (717)")
for k in range(14): S(G.plip(r_()), F(738) + 0.043 * k * 3 + float(R.uniform(0, 0.03)), 0.025, -0.4 + 0.06 * k, "seed plips pattering (738-756)" if k == 0 else None)
for i, (tq, m) in enumerate(zip([744, 750, 756, 762, 768], [74, 76, 78, 81, 83])):
    S(pop(r_(), m2f(m)), F(tq), 0.07, -0.5 + 0.25 * i, "five rising sprout 'POP's (744-768, pentatonic)" if i == 0 else None)
    M(marimba(m2f(m + 12), 0.6, r_(), 0.5), F(tq), 0.06, -0.5 + 0.25 * i)
S(shunk(r_()), F(846), 0.12, 0.1, "sign rises: wooden 'SHUNK' (846-852)")
S(G.boing(r_(), 190, 0.6), F(852), 0.05, 0.1, "boing wobble (852)")
for j, m in enumerate([79, 83, 86]): S(glock(m2f(m), 0.5, r_(), 0.6), F(853) + 0.07 * j, 0.035, 0.1, "tiny 'ta-da' on 'sign' (853)" if j == 0 else None)
for k in range(12): S(blip(1900 if k % 2 else 2200, 1700, 0.04, 1.0), F(888) + k * (F(936) - F(888)) / 12, 0.012, 0.5 - 0.06 * k, "the bird's waddle 'pip-pip' steps (888-936)" if k == 0 else None)
S(pluck(m2f(81), 0.6, r_(), 0.2, 0.5), F(928), 0.05, -0.3, "sneaky reach: a tiptoe pluck (928, 933)")
S(pluck(m2f(84), 0.6, r_(), 0.2, 0.5), F(933), 0.05, -0.3)
S(whack_bonk(r_()), F(940), 0.32, 0, "the sign's 'WHACK-BONK' (940)")
S(G.boing(r_(), 170, 0.8), F(940) + 0.05, 0.12, 0, "cartoon 'boing' (940)")
S(birdies(F(959) - F(943), r_()), F(943), 0.04, 0.2, "twittering birdies (stars) (943-959)")
S(G.slide_whistle(r_(), [(0, 900), (F(958) - F(946), 280)], F(958) - F(946)), F(946), 0.04, -0.2, "deflating slide-whistle as he backs away (946-958)")

# ============================ AMBIENCE ============================
def market(dur, r):
    n = ns(dur); out = G.breeze(dur, r, 1.0, 0.15, 700)[:, :n]; out = out / (np.std(out) * 8 + 1e-9)
    ch = lp(G.babble(dur, r, 220, 1.2, 4.0, 0.8, 2500), 1100)[:n]; ch = ch / (np.std(ch) + 1e-9)
    ch2 = lp(G.babble(dur, r, 300, 1.3, 4.6, 0.7, 2500), 1000)[:n]; ch2 = ch2 / (np.std(ch2) + 1e-9)
    out[0] += ch * 0.02 + np.roll(ch2, 7000) * 0.01; out[1] += ch2 * 0.02 + np.roll(ch, 11000) * 0.01
    return fades(out, 0.2, 0.2)
st1 = bus(); place(st1, market(F(100), r_()), 0); place(st1, market(F(500) - F(334), r_()), F(334))
amb += st1 * envf([(0, 1), (86, 1), (98, 0), (334, 0), (334.1, 1), (448, 1), (456, 0.3), (497, 0.3), (502, 0), (960, 0)])[None, :]
ev(0, "AMB: warm late-afternoon MARKET street (distant wordless chatter murmur, breeze) (0-98, 334-502)")
S(add(bloop(330, 260, 0.25, 1.0, 0.1, 0.4), at(bloop(300, 250, 0.3, 0.8, 0.12, 0.4), 0.3)), F(30), 0.015, 0.7, "a pigeon coo (30)", amb)
S(G.flap(r_(), 0.2, 1.0, 300, 2500), F(12), 0.02, -0.6, "an awning flap (12)", amb)
mo = bus(); nm_ = ns(F(220) - F(86)); tm_ = np.arange(nm_) / SR
hum = (np.sin(TAU * 70 * tm_) + 0.3 * np.sin(TAU * 140 * tm_)) * (0.8 + 0.2 * np.sin(TAU * 0.3 * tm_)) * 0.03 + lp(colored(nm_, r_(), 1.5), 400) * 0.03
place(mo, fades(hum, 0.5, 0.5), F(86))
for k, tq in enumerate(np.arange(F(100), F(212), 1.3)): S(G.drip(r_(), 700 + 50 * (k % 3)), tq, 0.02, -0.5 + 0.3 * (k % 4), "MOUTH: slow wet drips (100-212)" if k == 0 else None, mo)
amb += mo; ev(F(86), "AMB: soft wet mouth cave (low warm hum + drips) (86-220)")
hq = bus(); place(hq, G.control_hum(F(258) - F(208), r_()) * 0.6, F(208))
place(hq, (G.kettle(F(258) - F(208), r_()) * 0.4)[None, :].repeat(2, 0), F(208))
for k, tq in enumerate(np.arange(F(216), F(255), 0.5)): place(hq, pan(G.clock_tick(r_(), k % 2 == 1, 1.0) * 0.3, -0.4), tq)
place(hq, pan(G.switch_click(r_()) * 0.4, 0.5), F(219))
amb += hq * envf([(0, 0), (208, 0), (216, 1), (960, 1)])[None, :]
ev(F(214), "AMB: Brain HQ heat desk (kettle-ish hum, relay click, ticking dial) (208-255)")
def jungle_bed(dur, r):
    n = ns(dur); out = G.breeze(dur, r, 1.0, 0.25, 1500)[:, :n]; out = out / (np.std(out) * 7 + 1e-9)
    b1 = nrm(G.bird_chirps(dur, r, 0.3, "sparrow"))[:n]; b2 = nrm(G.lark(dur, r, 0.25))[:n]
    ins = nrm(G.crickets(dur, r, 4))[:n]; rv = G.water_bed(dur, r, 0.3)[:, :n]; rv = rv / (np.std(rv) * 10 + 1e-9)
    out[0] += b1 * 0.03 + ins * 0.012; out[1] += b2 * 0.025 + np.roll(ins, 6000) * 0.01; out += lp(rv, 1500) * 0.5
    return fades(out, 0.3, 0.3)
jb = bus(); place(jb, jungle_bed(F(960) - F(494), r_()), F(494))
for k, tq in enumerate([560, 640, 720, 820, 905]): place(jb, pan(jungle_bird(r_()) * 0.03, [-0.8, 0.7, -0.5, 0.8, -0.7][k]), F(tq))
amb += jb * envf([(0, 0), (495, 0), (502, 1), (960, 1)])[None, :]
ev(F(497), "AMB: JUNGLE (far tropical birds, insects, leaves, a distant river) (497-960)")

# ============================ THE PEAK 255-334 (hit + roar stems) ============================
def stab(ms, d, fall=-1.0):
    y = np.zeros(ns(d + 0.3))
    for m in ms:
        b = brass(m2f(m), d, 0.98, r_(), "tuba" if m < 45 else "stab", scoop=-90, rel=0.2, fall=fall)[:len(y)]; y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.75)
    return nrm(y)
bw = stab([33, 45, 52, 57, 60, 64, 69], 0.85, fall=-3.0)   # pop-art "BWAAAH": A minor-ish stab with a comic droop
orch = add(thump(r_(), 110, 36, 1.0, 1.2, 0.25), 0.8 * timpani(m2f(33), 0.95, r_(), 1.3))
for m in (57, 64, 69, 76, 81): orch = add(orch, 0.25 * nrm(cello(m2f(m), 0.3, 0.95, r_(), att=0.008, rel=0.2, accent=1.0)))
cs = cymbal(1.0, r_(), 2.2, 1.2)
sting = add(bw, 0.9 * nrm(orch), 0.55 * nrm(cs))
sting = fades(np.tanh(1.7 * nrm(sting)) * np.interp(tt(len(sting) / SR), [0, 0.5, 1.2, len(sting) / SR], [1, 0.9, 0.45, 0])[:len(sting)], 0.0003, 0.1)
H(widen(sting, r_(), 13, 0.9), F(255), 1.0, 0, "THE PEAK (hard cut 255): pop-art brass 'BWAAAH' stab + orchestra hit + cymbal crash")
H(steam_shriek(r_(), 0.7, 2350), F(257), 0.28, -0.6, "kettle-whistle STEAM shriek from the ears (257)")
H(steam_shriek(r_(), 0.8, 2650), F(268), 0.28, 0.6, "second steam shriek (268)")
pb = np.zeros(ns(F(284) - F(274)))
for m, tq in ((69, 0.0), (72, 0.08), (76, 0.16), (81, 0.24)): G._place_mono(pb, nrm(brass(m2f(m), 0.2, 0.9, r_(), "stab", scoop=-60, rel=0.08)), tq)
H(fades(pb, 0.002, 0.05), F(274), 0.35, 0, "panic brass 'bah-bah-bah-BAH' blooms in the gap (274-283)")
H(pluck(m2f(69), 0.7, r_(), 0.5, 0.4), F(286), 0.3, 0.2, "'room temperature': the music drops to ONE deadpan pizz 'plink' (286)")
H(triangle(0.5, r_(), 1.2), F(286) + 0.04, 0.12, 0.6, "tiny triangle 'ting' on the badge ping (286)")
H(G.clock_tick(r_(), False, 1.0), F(308), 0.15, 0.5, "soft 'blink' tick (308)")
fl = flamethrower(F(334) - F(255), r_())
place(roar_b, fl, F(255)); ev(F(255), "ROARING cartoon FLAMETHROWER 'FWOOOOSH' + crackle (255-334), ducked under the words, blooming in the gaps; CUTS DEAD 334")
place(roar_b, pan(boil(F(334) - F(258), r_()) * 0.5, 0), F(258)); ev(F(258), "boiling-over rumble (258-334)")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.35, 13, hf=1.6); IR_CAVE = make_ir(1.1, 29, hf=0.8); IR_JUN = make_ir(1.4, 7, hf=1.4)
cavew = envf([(0, 0), (88, 0), (96, 1), (210, 1), (218, 0), (960, 0)])[None, :]
junw = envf([(0, 0), (497, 0), (502, 1), (960, 1)])[None, :]
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N] + 0.08 * convolve_st(mus * junw, IR_JUN)[:, :N]
sfx = sfx + 0.08 * convolve_st(sfx, IR_ROOM)[:, :N] + 0.22 * convolve_st(sfx * cavew, IR_CAVE)[:, :N] + 0.1 * convolve_st(sfx * junw, IR_JUN)[:, :N]
hit = hit + 0.12 * convolve_st(hit, IR_MUS)[:, :N]
amb = amb + 0.12 * convolve_st(amb * cavew, IR_CAVE)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb, roar_b = trim(mus), trim(sfx), trim(hit), trim(amb), trim(roar_b)
# THE HARD CUT 255: everything but the peak cuts dead; the peak CUTS DEAD at 334
for b_ in (mus, sfx, amb): gate(b_, F(255), F(334))
for b_ in (hit, roar_b): b_[:, :ns(F(255)) - ns(0.004)] = 0.0; gate(b_, F(334), DUR + 1)
ev(F(255), "HARD CUT 255: music / sfx / ambience cut dead; the PEAK alone")
ev(F(334), "DEADPAN CUT OUT 334: the roar cuts dead into 'You sweat.'")
for b_ in (mus, sfx, amb, hit, roar_b): b_[:, -ns(0.15):] *= np.linspace(1, 0, ns(0.15))[None, :] ** 2

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_T = float(os.environ.get("HIT_T", -4.5)); ROAR_T = float(os.environ.get("ROAR_T", -19.5)); AMB_T = float(os.environ.get("AMB_T", -30.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
# the sting must stay CLEARLY audible over "FIRE": only -2.5 dB duck + the spectral carve; the roar ducks -6 dB under words
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-2.5 * duck) / 20), 4.0)
rm = carve(to_lufs(roar_b, ROAR_T) * 10 ** ((-6.0 * duck) / 20), 5.0)
hm = hm + rm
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
for a_, b_, lab in [(255, 262, "sting 255-262"), (255, 334, "PEAK 255-334")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at", round(int(np.argmax(mm)) * 0.1, 1), "s (frame", int(np.argmax(mm)) * 3, ")")
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
