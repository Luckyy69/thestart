# Sound for "Jelly Ghosts" (FloatersShort), Bean Stories #26: 35.5 s (1065 frames @ 30 fps), 48 kHz stereo.
# Adapted from yawn-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning);
# kit copied from yawn-short/audio (dsp, instruments, sfx_gen). All melodies are original. Cues keyed off
# /home/user/lookmatch/FLOATERS_BRIEF.md (AUDIO), BEAT in src/videos/floaters/story.ts and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, cello, celesta,
                         fm_bell, sub_bass, synth_lead, kazoo, timpani)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, harp, ubass, mute_tpt, rev_cymbal, vox, vowel_track, squeak, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1065
DUR = TOTAL / FPS; N = 1704000
assert N == ns(DUR) and SR == 48000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261201 + 26)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
mus, sfx, hit, amb = (bus() for _ in range(4))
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
def cut_after(b, t, ramp=0.004):
    i = ns(t); b[:, i - ns(ramp):i] *= np.linspace(1, 0, ns(ramp))[None, :]; b[:, i:] = 0.0
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def mono(x): return x if np.ndim(x) == 1 else x[0]
def sweep_pan(x, p0, p1):
    x = mono(x); n = len(x); p = np.linspace(p0, p1, n); th = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def circ_pan(x, rate, depth=0.8):
    x = mono(x); n = len(x); p = depth * np.sin(TAU * rate * np.arange(n) / SR); th = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def warp(x, depth, rate, ph0=0.0):
    n = x.shape[-1]; t = np.arange(n) / SR
    t2 = t + depth * np.sin(TAU * rate * t + ph0)
    return np.stack([np.interp(t2, t, x[c]) for c in range(x.shape[0])])
def nz_burst(r, d, lo, hi, att, tau):
    t = tt(d); return bp(r.standard_normal(len(t)), lo, hi, 1) * np.clip(t / att, 0, 1) * np.exp(-np.maximum(t - att, 0) / tau)

# ---------------- the jelly-world sound kit (own synthesis)
def tink(r, f=4200, up=True, d=0.35):
    """sparkle: a tiny crystalline 'tink' with a fast pitch swoop (up or down)"""
    t = tt(d); sw = 1 - np.exp(-t / 0.025)
    ph = phase(f * (1 + 0.5 * sw) if up else f * (1.4 - 0.4 * sw))
    y = (np.sin(ph) + 0.35 * np.sin(2.76 * ph) + 0.15 * np.sin(5.4 * ph)) * np.exp(-t / 0.08) * (1 - np.exp(-t / 0.0006))
    return fades(y, 0.0003, 0.03)
def blorp(r, f0=150, d=0.32):
    """wet, squishy 'blorp': a rubbery formant bloop with a few tiny bubbles"""
    t = tt(d); u = t / d
    f = f0 * (1 + 1.6 * np.sin(np.pi * np.clip(u / 0.7, 0, 1)) ** 1.5) * (1 + 0.05 * np.sin(TAU * 23 * t))
    ph = phase(f); y = np.sin(ph) + 0.45 * np.sin(2 * ph + 0.3) + 0.2 * np.sin(3 * ph + 1)
    y = peq(y, 700, 6, 1.4) * np.interp(u, [0, 0.06, 0.6, 1], [0, 1, 0.7, 0])
    y = add(y, 0.25 * G.bubbles(d, r, 25, 500, 1800, (0.006, 0.02), rise=(4, 10)))
    return fades(nrm(y), 0.002, 0.03)
def jiggle(r, f0=105, d=1.6, rate=3.0):
    """the whole gel dome jiggling: a big rubbery BOING-oing-oing, ~3 Hz, decaying"""
    n = ns(d); t = np.arange(n) / SR
    wob = np.sin(TAU * rate * t) * np.exp(-t / 0.55)
    f = f0 * (1 + 0.35 * wob) * (1 + 0.25 * np.exp(-t / 0.03))
    ph = phase(f); y = np.sin(ph) + 0.6 * np.sin(2 * ph + 0.3) + 0.3 * np.sin(3 * ph + 0.9) + 0.12 * np.sin(5 * ph)
    y = peq(y, 600, 5, 1.2) * (0.55 + 0.45 * np.abs(np.sin(TAU * rate * t + 0.6))) * np.exp(-t / 0.6) * (1 - np.exp(-t / 0.003))
    y = add(y, 0.5 * G.boing(r, f0 * 2, 0.8))
    return fades(np.tanh(1.3 * nrm(y)), 0.001, 0.1)
def choir(midis, dur, r, vowel="a", att=0.5, rel=0.6):
    """soft 'aah' choir chord (formant synthesis)"""
    n = ns(dur); t = np.arange(n) / SR; y = np.zeros(n)
    va = np.interp(t, [0, att, dur - rel, dur], [0, 1, 0.85, 0])
    for m in midis:
        f0 = m2f(m) * (1 + 0.006 * np.sin(TAU * 5.1 * t + m)) * (1 + 0.004 * smooth_noise(n, r, 4))
        y += nrm(vox(f0, vowel_track(n, [(0, "o"), (att, vowel), (dur, vowel)]), va, r, 1.0 + (m - 60) / 60, tilt=1.4, breath=0.2, fmax=5000))
    return fades(lp(y, 4500), 0.01, 0.05)
def party_horn(r, d=0.55):
    """party blower 'pfweee': a buzzy reed rising, paper unrolling rattle"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 0.15, 1], [420, 560, 610]) * (1 + 0.01 * np.sin(TAU * 13 * t))
    ph = phase(f); y = np.tanh(3 * np.sin(ph)) + 0.4 * np.sin(3 * ph)
    y = peq(bp(y, 400, 6000, 1), 2200, 8, 1.5) * np.interp(u, [0, 0.05, 0.85, 1], [0, 1, 0.9, 0])
    y += bp(r.standard_normal(n), 1500, 6000, 1) * np.interp(u, [0, 0.1, 0.5, 1], [0, 0.3, 0.1, 0])
    return fades(nrm(y), 0.003, 0.03)
def tiny_hi(r, base=880, d=0.3):
    """the buddy's tiny squeaky 'hi!'"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.06, 0.18, d], [base, base * 1.25, base * 1.35, base * 1.15])
    amp = np.interp(t, [0, 0.02, 0.05, 0.2, d], [0, 0.4, 1.0, 0.8, 0])
    y = vox(f0, vowel_track(n, [(0, "a"), (0.09, "ae"), (0.16, "ei"), (d, "i")]), amp, r, 1.8, tilt=1.0, breath=0.35, fmax=9000)
    y[:ns(0.04)] += bp(r.standard_normal(ns(0.04)), 2000, 7000, 1) * np.exp(-tt(0.04) / 0.01) * 0.6   # the 'h'
    return fades(y, 0.002, 0.03)
def giggle(r, base=780, k=4):
    n = ns(0.12 * k + 0.1); t = np.arange(n) / SR; amp = np.zeros(n)
    for j in range(k): amp += np.exp(-0.5 * ((t - 0.05 - 0.12 * j) / 0.03) ** 2) * (1 - 0.12 * j)
    f0 = base * (1.2 - 0.25 * t / t[-1]) * (1 + 0.04 * np.sin(TAU * 9 * t))
    return fades(vox(f0, vowel_track(n, [(0, "i"), (t[-1], "E")]), amp, r, 1.7, tilt=1.0, breath=0.5, fmax=9000), 0.002, 0.03)
def gel_hum(dur, r, bright=1.0):
    """the eye interior: a big soft, warm, wet hum + slow bubble gloops + a faint heartbeat pulse"""
    n = ns(dur); t = np.arange(n) / SR; out = np.zeros((2, n))
    for ch in range(2):
        f = 55 * (1 + 0.006 * smooth_noise(n, r, 0.3))
        ph = phase(f); hum = sum(np.sin(k * ph + 0.9 * k + ch) / k ** 1.4 for k in (1, 2, 3, 4, 6))
        hum = lp(hum, 500 * bright) * (0.8 + 0.2 * np.sin(TAU * 0.13 * t + ch))
        wet = lp(colored(n, r, 1.6), 700 * bright, 2) * 0.9 * (0.6 + 0.4 * smooth_noise(n, r, 0.25))
        sing = (np.sin(TAU * 220.0 * bright * t) * 0.05 + np.sin(TAU * 331.0 * t) * 0.03) * (0.5 + 0.5 * np.sin(TAU * 0.07 * t + ch))
        out[ch] = hum * 0.4 / (np.std(hum) * 4 + 1e-9) + wet / (np.std(wet) * 4 + 1e-9) + sing
    out += lp(G.heartbeat(dur, r, 62), 300)[None, :n] * 0.3
    gl = 0.5 * lp(G.bubbles(dur, r, 1.2, 120, 600, (0.02, 0.06), rise=(1.5, 4)), 1500)[:n]
    out[0] += gl * 0.9; out[1] += np.roll(gl, ns(0.37))
    return fades(out, 0.2, 0.2)
def hill_bed(dur, r, noon=False):
    """the hillside: breeze in the grass + birds (golden) / crickets, cicada and a skylark (noon)"""
    n = ns(dur); out = G.breeze(dur, r, 1.0, 0.15, 1400 if noon else 900)[:, :n]
    out = out / (np.std(out) * 5 + 1e-9)
    rust = bp(colored(n, r, 0.4), 2500, 9000, 1); rust = rust / (np.std(rust) + 1e-9) * (0.3 + 0.7 * np.clip(smooth_noise(n, r, 0.4), 0, 1)) * 0.04
    out += np.stack([rust, np.roll(rust, ns(0.2))])
    if not noon:
        b1 = nrm(G.bird_chirps(dur, r, 0.45, "sparrow")); b2 = nrm(G.bird_chirps(dur, r, 0.25, "black"))
        out[0] += b1[:n] * 0.12 + b2[:n] * 0.07; out[1] += b1[:n] * 0.05 + b2[:n] * 0.13
    else:
        cr = nrm(G.crickets(dur, r, 3)) * 0.05; t = np.arange(n) / SR
        cic = bp(r.standard_normal(n), 5000, 8000, 2); cic = cic / (np.std(cic) + 1e-9) * (0.6 + 0.4 * np.sin(TAU * 0.25 * t) ** 2) * (0.75 + 0.25 * np.sin(TAU * 47 * t)) * 0.012
        lk = nrm(G.lark(dur, r, 0.3)) * 0.1
        out[0] += cr[:n] + cic * 0.6 + lk[:n] * 0.5; out[1] += np.roll(cr[:n], ns(0.11)) + cic + lk[:n]
    return fades(out, 0.1, 0.1)

# ---------------- music generator (from the yawn kit, extended with uke / wobble / celesta / vibes)
def tune(t0, t1, bpm, prog, mel, lead="cel", vol=1.0, mshift=0, swing=0.14, comp="uke", kit="brush", lead_v=1.0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    sw = lambda b: b + (swing if (b % 1) else 0)
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        for b_, off in ((0, 0), (2, 7)):
            if comp == "wobble": M(warp(st(sub_bass(m2f(bm + off), bt * 1.9, 0.6)), 0.004, 2.5), tb + b_ * bt, 0.34 * vol, 0, g)
            elif comp == "pizz": M(pluck(m2f(bm + off), 0.8, r_(), 0.6, 0.35), tb + b_ * bt, 0.35 * vol, 0, g)
            else: M(ubass(m2f(bm + off), 0.75, r_(), 0.6), tb + b_ * bt, 0.34 * vol, 0, g)
        strum = (1, 2.5, 3) if comp == "uke" else (1, 3)
        for b_ in strum:
            for i, m in enumerate(ch):
                tc = tb + sw(b_) * bt + 0.011 * i
                if comp == "uke": M(pluck(m2f(m), 0.55, r_(), 0.5, 0.55, 0.12), tc, 0.075 * vol, -0.35 + 0.3 * i, g)
                elif comp == "pizz": M(pluck(m2f(m), 0.6, r_(), 0.35, 0.6), tc, 0.07 * vol, -0.3 + 0.3 * i, g)
                else: M(celesta(m2f(m + 12), 0.5, r_(), 0.9), tc, 0.05 * vol, -0.3 + 0.3 * i, g)
        for e in range(8):
            b_ = sw(e * 0.5)
            if kit == "brush": M(brush(0.5 if e % 2 == 0 else 0.3, r_(), 0.4 if e in (2, 6) else 0.2, e in (2, 6)), tb + b_ * bt, 0.07 * vol, 0.3, g)
            elif kit == "shaker": M(hp(brush(0.4, r_(), 0.12), 4500), tb + b_ * bt, (0.06 if e % 2 else 0.04) * vol, 0.35, g)
        k += 1
    nb = len(prog); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + sw(b_) * bt; f = m2f(m + mshift); dd = max(0.15, d * bt * 0.92)
            if tm > t1 - 0.05: continue
            if lead == "cel":
                M(celesta(f, 0.6, r_(), max(0.9, dd * 1.4)), tm, 0.13 * vol * lead_v, 0.15, g); M(pluck(f, 0.5, r_(), 0.4, 0.6), tm, 0.06 * vol, -0.25, g)
            elif lead == "vibes":
                M(vibes(f, 0.6, r_(), max(1.0, dd * 1.6)), tm, 0.12 * vol * lead_v, 0.2, g); M(celesta(f * 2, 0.4, r_(), 0.8), tm, 0.035 * vol, -0.3, g)
            elif lead == "pizz":
                M(pluck(f, 0.7, r_(), max(0.25, dd * 0.6), 0.7), tm, 0.16 * vol * lead_v, 0.25, g); M(glock(f * 2, 0.3, r_(), 0.4), tm, 0.02 * vol, -0.3, g)
        rep += 1
    return g

# A: original lazy summer-afternoon tune, G major, "cheeky, sunny, half-asleep"
APROG = [(43, [67, 71, 74]), (40, [67, 71, 76]), (36, [64, 67, 72]), (38, [66, 69, 74])]
AMEL = [(0, 74, 1), (1, 71, 0.5), (1.5, 72, 0.5), (2, 74, 1.5), (3.5, 79, 0.5),
        (4, 76, 1), (5, 74, 0.5), (5.5, 71, 0.5), (6, 67, 2),
        (8, 72, 0.5), (8.5, 74, 0.5), (9, 76, 1), (10, 72, 1), (11, 69, 1),
        (12, 71, 0.5), (12.5, 72, 0.5), (13, 74, 1), (14, 69, 1.5), (15.5, 66, 0.5)]

# ============================ MUSIC ============================
gA = tune(F(0), F(160), 96, APROG, AMEL, "cel", 1.0, comp="uke", kit="brush")
mus += gA * envf([(0, 0), (6, 0.85), (112, 0.85), (146, 0.0), (1065, 0)])[None, :]
ev(F(0), "MUSIC A: lazy cheeky summer-afternoon tune (uke plucks + celesta + brushes), G major (0-146)")
gB = warp(tune(F(140), F(392), 84, APROG, AMEL, "vibes", 0.9, mshift=-2, swing=0.1, comp="wobble", kit="none"), 0.006, 0.7)
mus += gB * envf([(0, 0), (140, 0), (156, 0.8), (372, 0.8), (388, 0.0), (1065, 0)])[None, :]
for i, (a, b, ch) in enumerate([(146, 266, [65, 69, 72, 76]), (262, 392, [62, 65, 69, 74])]):
    M(pad([m2f(m) for m in ch], F(b) - F(a), 0.45, r_(), 1.2, 0.8, 2600, 11), F(a), 0.11, 0, None, "glassy pad under the eye (146-388)" if i == 0 else None)
ev(F(146), "MUSIC B: the tune goes underwater-wobbly: warped vibes + celesta, wobbling sub bass, F major (146-388)")
M(choir([53, 60, 65, 69, 72], F(214) - F(176), r_(), "a", 0.5, 0.5), F(176), 0.16, 0, None, "soft choir 'aah' swell landing on the reveal (176-192-214)")
# C CHASE: an original sneaky pizzicato figure, E minor, yanked away under every slide-whistle
CPROG = [(40, [64, 67, 71]), (36, [64, 67, 72]), (45, [64, 69, 72]), (35, [63, 66, 71])]
CMEL = [(0, 64, 0.5), (1, 67, 0.5), (1.5, 66, 0.5), (2, 64, 0.5), (3, 71, 0.5), (4, 72, 0.5), (5, 71, 0.5), (5.5, 70, 0.5),
        (6, 71, 1), (8, 64, 0.5), (9, 67, 0.5), (10, 69, 0.5), (10.5, 70, 0.5), (11, 71, 0.5), (12, 75, 0.5), (13, 76, 0.5), (14, 71, 1)]
gC = tune(F(390), F(544), 120, CPROG, CMEL, "pizz", 0.95, swing=0.0, comp="pizz", kit="shaker")
mus += gC * envf([(0, 0), (388, 0), (396, 0.85), (409, 0.85), (414, 0.25), (430, 0.25), (436, 0.85), (452, 0.85), (456, 0.25), (470, 0.85),
                  (486, 0.85), (492, 0.5), (520, 0.5), (528, 0.85), (536, 0.85), (546, 0), (1065, 0)])[None, :]
ev(F(388), "MUSIC C: sneaky pizzicato chase (E minor), yanked down under each slide (388-540)")
# D OLDER: warm jolly old-timey party: oom-pah tuba + banjo-ish plucks + kazoo lead (C major, 116 bpm)
bt = 60 / 116; t0 = F(542); DPROG = [(36, [64, 67, 72]), (43, [62, 65, 71]), (36, [64, 67, 72]), (41, [65, 69, 72])]
for k in range(int((F(645) - t0) / (4 * bt)) + 1):
    bm, ch = DPROG[k % 4]; tb = t0 + k * 4 * bt
    for b_, off in ((0, 0), (2, -5)): M(brass(m2f(bm + off), bt * 0.8, 0.75, r_(), "tuba", scoop=-25, rel=0.08), tb + b_ * bt, 0.14, -0.05, None, "D: oom-pah tuba (542-645)" if k == 0 and b_ == 0 else None)
    for b_ in (1, 3):
        for i, m in enumerate(ch): M(pluck(m2f(m), 0.6, r_(), 0.3, 0.7, 0.1), tb + b_ * bt + 0.008 * i, 0.07, -0.3 + 0.3 * i)
    for e in range(4): M(hp(brush(0.4, r_(), 0.12), 4000), tb + e * bt + bt / 2, 0.05, 0.4)
KMEL = [(0, 67, 0.5), (0.5, 69, 0.5), (1, 72, 1), (2, 76, 1), (3, 74, 0.5), (3.5, 72, 0.5), (4, 71, 1.5), (5.5, 67, 0.5), (6, 74, 1), (7, 72, 1),
        (8, 72, 0.5), (8.5, 76, 0.5), (9, 79, 1), (10, 77, 0.5), (10.5, 76, 0.5), (11, 74, 1), (12, 72, 2)]
kp = []
for b_, m, d in KMEL: kp += [(b_ * bt + 0.01, m - 0.6), (b_ * bt + 0.05, m), ((b_ + d) * bt - 0.03, m)]
M(kazoo(kp, 14 * bt, 0.8, r_()), F(580), 0.08, 0.2, None, "D: kazoo-ish party lead (580-633)")
mus[:, ns(F(645)):ns(F(660))] *= 0.0
# E TURN (after the iris, 659): bright, crisp, airy noon: shimmering synth arp + high bells (D major, 100 bpm)
EPROG = [(50, [62, 66, 69, 74]), (47, [62, 66, 71, 74]), (43, [62, 67, 71, 74]), (45, [61, 64, 69, 73])]
bt = 60 / 100; t0 = F(660)
for k in range(int((F(790) - t0) / (4 * bt)) + 1):
    bm, ch = EPROG[k % 4]; tb = t0 + k * 4 * bt
    M(sub_bass(m2f(bm - 12), 4 * bt * 0.95, 0.5, 0.3), tb, 0.12, 0)
    arp = [ch[j] + 12 for j in (0, 1, 2, 3, 2, 1, 2, 3)] * 2
    for j, m in enumerate(arp):
        tq = tb + j * bt / 4
        if tq > F(790) - 0.1: break
        M(synth_lead(m2f(m), bt / 4 * 0.8, 0.5, r_(), 3200, 0.003, 0.08, 10, 0), tq, 0.05, -0.5 + 0.0625 * (j % 16), None, "E: shimmering synth arp + high bells + soft sub (660-790)" if k == 0 and j == 0 else None)
    M(fm_bell(m2f(ch[3] + 24), 1.6, 0.5, 3.5, 1.2, 0.1, 0.8), tb, 0.05, 0.4)
    M(pad([m2f(m + 12) for m in ch], 4 * bt, 0.35, r_(), 0.4, 0.4, 4000, 13), tb, 0.06, 0)
M(pluck(m2f(71), 0.7, r_(), 0.5, 0.7), F(670), 0.16, -0.2, None, "'hmm?' raised-eyebrow plucked two-note motif (670, 689)")
M(pluck(m2f(76), 0.7, r_(), 0.9, 0.7), F(670) + 0.42, 0.14, -0.2)
M(pluck(m2f(71), 0.6, r_(), 0.4, 0.7), F(689), 0.12, 0.2); M(pluck(m2f(77), 0.6, r_(), 0.8, 0.7), F(689) + 0.28, 0.12, 0.2)
# F CAPILLARY: busy little traffic-jam figure: honky, grumpy low brass
bt = 60 / 132
for j, (b_, m) in enumerate([(0, 36), (0.5, 36), (1, 39), (2, 36), (2.5, 41), (3, 39), (4, 36), (4.5, 36), (5, 42), (6, 41), (6.5, 39), (7, 36), (8, 36), (8.5, 39), (9, 41), (10, 42)]):
    M(brass(m2f(m), bt * 0.4, 0.8, r_(), "tuba", scoop=-30, rel=0.05), F(800) + b_ * bt, 0.13, -0.1, None, "F: grumpy honky low-brass traffic-jam figure (800-838)" if j == 0 else None)
    if j % 2 == 0: M(mute_tpt(m2f(m + 24), bt * 0.3, 0.6, r_()), F(800) + b_ * bt + bt / 2, 0.06, 0.3)

# ============================ SFX 0-838 ============================
nq = ns(1.0); tq_ = np.arange(nq) / SR
wooo = np.sin(phase(np.interp(tq_, [0, 0.5, 1], [620, 700, 560]) * (1 + 0.025 * np.sin(TAU * 6 * tq_)))) * np.sin(np.pi * tq_)
S(wooo, F(2), 0.03, 0.3, "the squiggle drifting in: tiny wobbly 'wooo' (2-30)")
S(G.swish(r_(), 0.2), F(31), 0.2, -0.2, "SWAT 1: air whoosh (31)")
S(G.boing(r_(), 420, 0.5), F(36), 0.12, 0.3, "'boing' dodge UP (36)")
S(G.swish(r_(), 0.2), F(51), 0.2, 0.2, "SWAT 2: air whoosh (51)")
S(bloop(700, 250, 0.2, 1.0, 0.07, 0.2), F(56), 0.14, 0.3, "'bloop' duck (56)")
S(add(G.woodblock(r_(), 520, 1.0, 0.25), 0.6 * thump(r_(), 200, 90, 1.0, 0.25, 0.05)), F(58), 0.22, 0, "the BONK: hollow comic 'bonk' (58)")
for i, (tq, f) in enumerate([(62, 2900), (66, 3400), (72, 2900), (76, 3400)]):
    S(blip(f, f * 1.12, 0.07, 1.0, 0.02, 0.1), F(tq), 0.04, -0.3 + 0.2 * i, "'tweet-tweet' stars loop (62-80)" if i == 0 else None)
S(G.whoosh(F(100) - F(80), r_(), 0.4, 300, 1800, 0.8, 0.15, 0.1), F(80), 0.1, 0, "glide-in soft whoosh (80-100)")
S(squeak(r_(), 1300, 900, 0.18, 1.0, 40), F(95), 0.06, 0.2, "PEER: tiny rubbery eyelid squeak (95)")
S(G.whoosh(F(156) - F(114), r_(), F(150) - F(114), 120, 900, 1.0, 0.1, 0.2), F(114), 0.24, 0, "PORTAL 1: deep rising whoosh INTO the eye (114-152)")
plunge = add(thump(r_(), 160, 40, 1.0, 0.6, 0.12), 0.6 * lp(G.bubbles(0.7, r_(), 40, 200, 1200, (0.01, 0.04), rise=(2, 6)), 1500), 0.4 * lp(G.splort(r_(), 0.4), 900))
S(plunge, F(152), 0.24, 0, "wet muffled 'plunge' through the pupil (152)")
S(G.whoosh(F(194) - F(160), r_(), 0.6, 200, 1500, 0.9, 0.2, 0.1), F(160), 0.12, 0, "fly-through: smooth airy whoosh (160-192)")
S(jiggle(r_(), 98, 1.7, 3.0), F(207), 0.28, 0, "'jelly': the dome JIGGLES: big rubbery BOING-oing-oing at 3 Hz (207)")
for i, (tq, p, f0) in enumerate([(228, -0.6, 140), (240, 0.5, 180), (253, -0.2, 120), (266, 0.7, 165), (278, -0.5, 150), (290, 0.3, 190)]):
    S(blorp(r_(), f0), F(tq), 0.13, p, "ghosts drifting: squishy 'blorp's panned per ghost (228-290)" if i == 0 else None)
S(giggle(r_(), 900), F(285), 0.07, 0.4, "ghosts wave: tiny giggle (285)")
S(G.whoosh(F(320) - F(296), r_(), 0.45, 250, 1600, 0.8, 0.15, 0.1), F(296), 0.11, 0, "glide behind them: soft whoosh (296-320)")
proj = G.whirr(F(388) - F(300), r_(), 70, 90); proj = proj * (0.75 + 0.25 * np.sin(TAU * 24 * np.arange(len(proj)) / SR) ** 2)
proj = proj * np.interp(np.arange(len(proj)), [0, ns(0.8), len(proj) - ns(0.6), len(proj)], [0, 1, 1, 0])
S(proj, F(300), 0.03, 0.4, "cinema 'projector whirr' under the screen (300-388)")
for i, tq in enumerate([341, 347, 353, 359, 365]):
    S(G.plip(r_()), F(tq), 0.1, -0.6 + 0.3 * i, "SHADOWS: five comic puppet 'pop's (341-365)" if i == 0 else None)
S(lp(G.grunt(r_(), 300, 0.25), 2500), F(348), 0.05, -0.3, "tiny monster 'rawr' (348)")
S(blip(3200, 3900, 0.08, 1.0, 0.03), F(354), 0.04, 0.0, "puppet bird 'tweet' (354)")
S(glock(m2f(96), 0.6, r_(), 0.7), F(366), 0.05, 0.5, "heart puppet 'plink' (366)")
S(G.whoosh(F(390) - F(374), r_(), 0.4, 300, 2500, 0.9, 0.08, 0.2), F(374), 0.16, 0, "PORTAL 2: whoosh into the fovea (374-388)")
S(bloop(300, 1100, 0.16, 1.0, 0.05, 0.2), F(388), 0.15, 0, "soft 'pop' out (388); outdoor bed returns")
S(G.slide_whistle(r_(), [(0, 700), (0.3, 1700)], 0.33), F(411), 0.11, 0.4, "'look': slide-whistle UP as the squiggle slides away (411)")
S(G.slide_whistle(r_(), [(0, 1500), (0.25, 650)], 0.28), F(424), 0.09, -0.2, "slide-whistle DOWN back the other way (424-432)")
for i, (tq, m) in enumerate([(437, 84), (443, 80)]):
    nn = ns(0.18); tw = np.arange(nn) / SR
    wh = np.sin(phase(m2f(m) * (1 + 0.012 * np.sin(TAU * 6 * tw)))) * np.sin(np.pi * tw / 0.18) ** 0.7 + bp(R.standard_normal(nn), 1500, 6000, 1) * 0.03
    S(wh, F(tq), 0.06, 0.0, "the sneak: BEAN's innocent two-note whistle (437-449)" if i == 0 else None)
S(G.swish(r_(), 0.12), F(452), 0.13, 0.3, "the dart: quick 'zip!' (452)")
S(G.slide_whistle(r_(), [(0, 900), (0.35, 2000)], 0.38), F(454), 0.09, 0.6, "squiggle's slide-whistle away (454)")
S(squeak(r_(), 1200, 1800, 0.14, 1.0, 50), F(467), 0.05, 0.6, "smug little squeak (467)")
S(brass(m2f(31), 0.6, 0.7, r_(), "tuba", scoop=-25, rel=0.15, fall=-2), F(470), 0.12, 0, "scowl: low 'hmph' tuba note (470)")
nw = ns(F(522) - F(486)); tw = np.arange(nw) / SR
fw = 440 * 2 ** (0.5 * np.sin(TAU * 1.0 * tw) / 12) * (1 + 0.02 * np.sin(TAU * 5.5 * tw))
wz = sum(np.sin(k * phase(fw)) / k ** 1.5 for k in (1, 2, 3)) * np.interp(tw, [0, 0.2, tw[-1] - 0.3, tw[-1]], [0, 1, 1, 0])
S(circ_pan(lp(wz, 2500), 1.0, 0.7), F(486), 0.07, 0, "'moves': eye-roll woozy circling synth wobble (486-522)")
slosh = lp(colored(nw, r_(), 1.0), 900) * (0.4 + 0.6 * np.sin(TAU * 1.0 * tw + 1) ** 2)
slosh = nrm(slosh) + 0.5 * nrm(lp(G.bubbles(nw / SR, r_(), 12, 300, 1400), 2000)[:nw])
S(circ_pan(slosh * np.interp(tw, [0, 0.3, tw[-1] - 0.3, tw[-1]], [0, 1, 1, 0]), 1.0, 0.8), F(488), 0.06, 0, "sloshy liquid swirl, tea in a cup (488-522)")
for i, (tq, f) in enumerate([(524, m2f(88)), (528, m2f(84))]): S(fm_bell(f, 0.5, 0.6, 2.0, 1.0, 0.05, 0.3), F(tq), 0.05, 0.3, "dizzy: 'cuckoo' twinkle + tweets (524-540)" if i == 0 else None)
for tq in (532, 536): S(blip(3600, 4300, 0.06, 1.0, 0.02), F(tq), 0.03, -0.4)
S(G.whoosh(F(566) - F(540), r_(), 0.45, 250, 1600, 0.8, 0.18, 0.1), F(540), 0.1, 0, "glide to grandpa: soft whoosh (540-566)")
for i in range(16):
    tq = F(544) + float(R.uniform(0, 1.0)); f0 = float(R.uniform(1500, 2600))
    S(squeak(r_(), f0, f0 * float(R.uniform(1.1, 1.4)), 0.08, 1.0, 45), tq, 0.02, float(R.uniform(-0.6, 0.6)), "'older': buzzing swarm of tiny squeaks (544-575)" if i == 0 else None)
S(G.flap(r_(), 0.14, 1.0, 600, 5000), F(556), 0.1, 0.4, "grandpa's lazy swat 'fwip' (556)")
S(lp(G.hm(r_(), 115, 0.3), 900), F(576), 0.08, 0.4, "old-man 'hmm-hm' chuckle (576)")
S(lp(G.hm(r_(), 125, 0.25), 900), F(576) + 0.3, 0.06, 0.4)
S(party_horn(r_(), 0.5), F(584), 0.1, -0.5, "PARTY: party horn 'pfweee' #1 (584)")
S(party_horn(r_(), 0.45), F(596), 0.08, 0.5, "party horn 'pfweee' #2 (596)")
bt = 60 / 116
for i in range(10):
    b_ = [0, 0.5, 1, 1.5, 2.5][i % 5] + 4 * (i // 5)
    S(G.woodblock(r_(), 300 if i % 5 < 3 else 420, 1.0, 0.15), F(586) + b_ * bt, 0.05, -0.2, "little conga beat (586-633)" if i == 0 else None)
for i in range(8): S(squeak(r_(), 1800, 2600, 0.1, 1.0, 50), F(600) + 0.12 * i + float(R.uniform(0, 0.05)), 0.02, float(R.uniform(-0.6, 0.6)), "tiny cheering squeaks (600)" if i == 0 else None)
S(add(G.switch_click(r_())[:ns(0.1)], at(G.plip(r_()), 0.03), 0.4 * at(G.shing(r_()), 0.02)[:ns(0.6)]), F(617), 0.16, 0.2, "'collect': camera 'click-POP' flash (617)")
for i, m in enumerate([60, 64, 67, 72, 76]): M(vibes(m2f(m), 0.5, r_(), 1.5), F(619) + 0.02 * i, 0.06, -0.4 + 0.2 * i, None, "'aww' chord on collect (619)" if i == 0 else None)
# the IRIS WIPE: shff-shff-CLICK closing, one beat of near silence, a bright 'shing' opening on the noon
for i, tq in enumerate([642, 647]):
    S(add(nz_burst(r_(), 0.16, 800, 5000, 0.03, 0.05), 0.4 * nrm(G.creak(0.16, r_(), 60, 90, scale=0.7))), F(tq), 0.14, 0.0, "IRIS: mechanical-organic 'shff-shff' (642, 647)" if i == 0 else None)
S(add(G.switch_click(r_()), 0.5 * thump(r_(), 140, 60, 1.0, 0.2, 0.03)), F(653), 0.2, 0, "iris 'CLICK' shut (653)")
ev(F(656), "IRIS shut: near silence 656-658.5 (music/sfx/amb cleared)")
H(G.shing(r_()), F(659), 0.32, 0.2, "the noon opens: bright 'shing' (659)")
for i, m in enumerate([74, 78, 81, 86]): H(glock(m2f(m + 12), 0.5, r_(), 1.0), F(659) + 0.05 * i, 0.06, -0.3 + 0.2 * i, "TURN sting: high bell sparkle (659)" if i == 0 else None)
S(G.whoosh(F(714) - F(690), r_(), 0.7, 1500, 7000, 0.8, 0.1, 0.5), F(690), 0.06, 0, "glide up to the sky: airy rising shimmer (690-714)")
S(add(*[at(tink(r_(), 2500 + 220 * j, True, 0.3), 0.07 * j) for j in range(12)]), F(694), 0.05, 0.1)
for i in range(22):     # sparkles: tinks panned with the sparkles, pulled back under 'sparkles' (720-736)
    tq = 704 + i * 2.5 + float(R.uniform(-0.6, 0.6)); key = 720 <= tq <= 736
    S(tink(r_(), float(R.uniform(3200, 6200)), bool(i % 3), 0.3), F(tq), 0.025 if key else 0.06, float(np.sin(i * 1.7)) * 0.8, "SPARKLES: tiny crystalline 'tink's with fast pitch-swoops, panned; soft under 'sparkles' (704-760)" if i == 0 else None)
S(G.whoosh(F(758) - F(736), r_(), 0.4, 300, 1800, 0.8, 0.15, 0.1), F(736), 0.08, 0, "glide to his face: soft whoosh (736-758)")
S(G.whoosh(F(792) - F(764), r_(), F(788) - F(764), 140, 1000, 1.0, 0.08, 0.2), F(764), 0.22, 0, "PORTAL 3: whoosh INTO the eye (764-790)")
S(plunge, F(790), 0.22, 0, "wet plunge (790)")
dv = G.whoosh(F(820) - F(800), r_(), 0.15, 4000, 300, 1.0, 0.4, 0.3)
S(sweep_pan(add(nrm(mono(dv)), 0.4 * nrm(G.zing(r_(), 0.6, 1800, 500))), -0.5, 0.5), F(800), 0.16, 0, "DIVE: fast descending doppler swoop (800-820)")
S(thump(r_(), 130, 60, 1.0, 0.3, 0.06), F(820), 0.18, 0, "soft 'thup' landing (820)")
cn = ns(F(838) - F(817)); ct = np.arange(cn) / SR
pul = lp(r_().standard_normal(cn), 900) * (0.5 + 0.5 * np.sin(TAU * 4.4 * ct)) ** 3
S(add(nrm(pul), 0.8 * nrm(lp(G.heartbeat(cn / SR + 0.3, r_(), 90), 300))[:cn]), F(817), 0.12, 0, "CAPILLARY: busy wet rhythmic pulse + heartbeat 'lub' (817-838)")
S(G.grumble(0.65, r_(), 300), F(818), 0.05, -0.4, "grumpy red-cell mutters (818)")
S(G.honk(r_(), 520, 0.14), F(822), 0.06, 0.5, "tiny honk (822)")
S(add(G.hose_squish(r_(), 0.45), at(bloop(250, 900, 0.12, 1.0, 0.04, 0.2), 0.42)), F(825), 0.11, 0.1, "white cell squeezing rubbery 'eeeerk-POP' (825-839)")
S(tink(r_(), 5200, True, 0.3), F(834), 0.07, 0.2, "bright sparkle 'tink' as the gap passes the light (834)")

# ============================ AMBIENCE ============================
gold = bus(); place(gold, hill_bed(F(160), r_()), 0); place(gold, hill_bed(F(664) - F(380), r_()), F(380))
amb += gold * envf([(0, 0.7), (6, 1), (120, 1), (152, 0), (380, 0), (392, 1), (656, 1), (1065, 1)])[None, :]
ev(0, "AMB: golden hillside: breeze in the grass + sparrows/blackbird (0-152, 388-656)")
eye = bus(); place(eye, gel_hum(F(392) - F(130), r_()), F(130)); place(eye, gel_hum(F(840) - F(780), r_(), 1.6), F(780))
amb += eye * envf([(0, 0), (130, 0), (156, 1), (372, 1), (392, 0), (780, 0), (796, 1), (838, 1), (1065, 1)])[None, :]
ev(F(146), "AMB: eye interior: soft reverberant gel hum, slow wet bubble gloops, heartbeat pulse (146-388; cooler 790-838)")
noon = bus(); place(noon, hill_bed(F(800) - F(657), r_(), True), F(657)); place(noon, hill_bed(F(1065) - F(838), r_(), True), F(838))
amb += noon * envf([(0, 0), (657, 0), (659, 1), (770, 1), (796, 0), (838, 0), (839, 1), (1065, 1)])[None, :]
ev(F(659), "AMB: blue-noon hillside: brighter breeze, crickets, cicada, skylark (659-790, 839-1065)")

# ============================ THE HARD CUT 838 ============================
for b_ in (mus, sfx, hit, amb): cut_after(b_, F(838))
ev(F(838), "HARD CUT 838: everything silenced")
# THE PEAK 839-871: pop-art brass BWAAAM + orchestra hit + cymbal swell, then the eyes-bulging boing-stretch
dP = F(871) - F(839); nP = ns(dP + 0.6); tP = np.arange(nP) / SR
bw = np.zeros(nP)
for m in (34, 41, 46, 50, 53, 58, 62):
    b = brass(m2f(m), 0.75, 0.95, r_(), "tuba" if m < 45 else "horn", scoop=-90, rel=0.25, fall=-1.5)[:nP]
    bw[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
orch = add(thump(r_(), 110, 38, 1.0, 1.2, 0.25), 0.7 * timpani(m2f(34), 0.9, r_(), 1.2), 0.5 * cymbal(0.9, r_(), 1.6, 1.1))
for m in (58, 65, 70, 74):
    orch = add(orch, 0.25 * nrm(cello(m2f(m), 0.35, 0.9, r_(), att=0.01, rel=0.2, accent=1.0)))
bw[:min(nP, len(orch))] += nrm(orch)[:nP] * 0.8
bw = np.tanh(1.4 * nrm(bw)) * np.interp(tP, [0, 0.6, 1.4, tP[-1]], [1, 0.8, 0.25, 0])
H(widen(bw, r_(), 13, 0.9), F(839), 0.55, 0, "PEAK: huge pop-art brass 'BWAAAM!' + orchestra hit (839)")
H(rev_cymbal(r_(), 0.9), F(871) - 0.9, 0.12, 0.1, "cymbal swell blooming into the gap after 'cells.' (841-871)")
tb_ = np.arange(ns(0.9)) / SR
fb = np.interp(tb_, [0, 0.55, 0.9], [180, 520, 560]) * (1 + 0.12 * np.exp(-np.maximum(tb_ - 0.55, 0) / 0.2) * np.sin(TAU * 13 * tb_))
ph = phase(fb); bs = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)) * np.interp(tb_, [0, 0.03, 0.6, 0.9], [0, 1, 0.9, 0])
H(bs, F(841), 0.14, -0.1, "cartoon 'eyes-bulging' boing-stretch (841)")
S(G.slide_whistle(r_(), [(0, 1800), (0.5, 450)], 0.55), F(843), 0.08, 0.5, "sandwich falling: slide-whistle down (843-858)")
S(G.flump(r_()), F(858), 0.14, 0.5, "soft 'flump' sandwich lands (858)")

# ============================ G: THE BUTTON 872-1065 ============================
for j in range(14):
    M(harp(m2f([93, 90, 88, 86, 85, 81, 78, 76, 74, 73, 69, 66, 64, 62][j]), 0.5, r_(), 1.8), F(872) + 0.075 * j, 0.1, 0.6 - 0.09 * j, None, "stunned settle: gentle descending harp gliss (872-900)" if j == 0 else None)
GPROG = [(38, [62, 66, 69]), (43, [62, 67, 71]), (35, [62, 66, 71]), (45, [61, 64, 69])]
GMEL = [(0, 78, 1.5), (1.5, 76, 0.5), (2, 74, 1), (3, 81, 1), (4, 79, 2), (6, 76, 1), (7, 74, 1),
        (8, 78, 1.5), (9.5, 79, 0.5), (10, 81, 1), (11, 83, 1), (12, 81, 3)]
gG = tune(F(898), F(1066), 72, GPROG, GMEL, "cel", 0.9, swing=0.0, comp="cel", kit="none")
mus += gG * envf([(0, 0), (896, 0), (904, 1), (1036, 1), (1046, 0.0), (1065, 0)])[None, :]
for i, (a, b, ch) in enumerate([(900, 980, [50, 57, 62, 66]), (978, 1048, [43, 55, 62, 71])]):
    for j, m in enumerate(ch):
        M(cello(m2f(m), F(b) - F(a), 0.5, r_(), att=1.0, rel=0.6, vib=8), F(a), 0.035, -0.4 + 0.25 * j, None, "BUTTON: lullaby theme, celesta + soft strings, D major (900-1046)" if i == 0 and j == 0 else None)
for i in range(10):
    S(tink(r_(), float(R.uniform(3500, 6000)), True, 0.3), F(905) + i * 0.75 + float(R.uniform(0, 0.3)), 0.03, float(np.sin(i * 2.1)) * 0.7, "sparkle tinks woven into the button theme (905-980)" if i == 0 else None)
for j in range(9): S(tink(r_(), 2400 * 2 ** (j / 8), True, 0.25), F(906) + 0.11 * j, 0.03, -0.3 + 0.08 * j, "finger trace: little rising 'twinkle' (906-940)" if j == 0 else None)
for i, tq in enumerate([962, 967]): S(G.knock(r_(), 0.6), F(tq), 0.05, 0.1, "soft 'tap-tap' beside his eye (962)" if i == 0 else None)
S(bloop(400, 1300, 0.18, 1.0, 0.06, 0.15), F(992), 0.07, 0.3, "tiny upward 'bloop' as he points (992)")
for i, tq in enumerate([1006, 1012]): S(G.flap(r_(), 0.1, 0.6, 800, 4500), F(tq), 0.05, -0.2, "BEAN's wave: soft 'fwip-fwip' (1006)" if i == 0 else None)
for j in range(12): S(tink(r_(), 6500 * 2 ** (-j / 7), False, 0.3), F(1012) + 0.115 * j, 0.035, 0.6 - 0.07 * j, "buddy swoops down: descending sparkle gliss (1012-1026)" if j == 0 else None)
for i, m in enumerate([62, 66, 69, 74, 78]): M(choir([m], 1.4, r_(), "a", 0.15, 0.6), F(1017) + 0.03 * i, 0.035, -0.4 + 0.2 * i, None, "sweet 'aww' chord on 'Hi, blood.' (1017)" if i == 0 else None)
S(tiny_hi(r_(), 900), F(1032), 0.1, 0.2, "the BUDDY's tiny squeaky 'hi!' (1032, after 'blood.')")
for i, m in enumerate([93, 98]): S(glock(m2f(m), 0.5, r_(), 0.6), F(1040) + 0.12 * i, 0.06, 0.2, "heart 'plink' (1040)" if i == 0 else None)
for j in range(10): S(tink(r_(), 2600 * 2 ** (j / 6), True, 0.25), F(1050) + 0.03 * j, 0.03, 0.2 + 0.06 * j, "buddy zips away: rising sparkle zip (1050-1060)" if j == 0 else None)
for i, m in enumerate([50, 57, 62, 66, 69, 74, 78]):
    x = fm_bell(m2f(m), F(1064) - F(1040) - 0.03 * i, 0.5, 1.0, 1.0, 0.25, 1.2)
    x = x * np.interp(np.arange(len(x)), [0, len(x) - ns(0.35), len(x)], [1, 1, 0])
    M(x, F(1040) + 0.03 * i, 0.1, -0.45 + 0.15 * i, None, "the grin: last warm Dmaj9 chord, out by 1064" if i == 0 else None)
S(G.snore(r_(), 0.9, 30, 0.4), F(1036), 0.035, 0.6, "grandpa's soft snore (1036)")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.35, 13, hf=1.6); IR_GEL = make_ir(2.2, 77, hf=0.7)
inside = envf([(0, 0), (146, 0), (156, 1), (380, 1), (392, 0), (790, 0), (796, 1), (837.9, 1), (838, 0), (1065, 0)])[None, :]
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N] + 0.12 * convolve_st(mus * inside, IR_GEL)[:, :N]
sfx = sfx + 0.08 * convolve_st(sfx, IR_ROOM)[:, :N] + 0.25 * convolve_st(sfx * inside, IR_GEL)[:, :N]
hit = hit + 0.08 * convolve_st(hit, IR_MUS)[:, :N]
amb = amb + 0.15 * convolve_st(amb * inside, IR_GEL)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb = trim(mus), trim(sfx), trim(hit), trim(amb)
for b_ in (mus, sfx, amb, hit): b_[:, ns(F(838)):ns(F(839))] = 0.0          # no reverb tails across the 838 hard cut
for b_ in (mus, sfx, amb):                                                    # the iris: one beat of near silence 656-658.5
    i0, i1 = ns(F(656)), ns(F(658.5)); b_[:, i0 - ns(0.03):i0] *= np.linspace(1, 0, ns(0.03))[None, :]; b_[:, i0:i1] = 0.0
for b_ in (mus, sfx, amb, hit):                                               # out by 1065: short tail fade
    b_[:, -ns(0.15):] *= np.linspace(1, 0, ns(0.15))[None, :] ** 2

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -23.0))
HIT_T = float(os.environ.get("HIT_T", -5.0)); AMB_T = float(os.environ.get("AMB_T", -29.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-7.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-9.0 * duck) / 20))
for x in (m, s, a, hm): x[:, ns(F(838)):ns(F(839))] = 0.0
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
print("hard cut 838 window, non-voice peak dBFS", round(20 * np.log10(np.abs((m + s + hm + a)[:, ns(F(838)) + 50:ns(F(839)) - 50]).max() + 1e-12), 1))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
