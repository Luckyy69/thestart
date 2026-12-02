# Sound for "Invisible Nose" (NoseShort), Bean Stories: 32.0 s (960 frames @ 30 fps), 48 kHz stereo.
# Adapted from blush-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: every "voice-like" or whistled sound is synthesized tones). All melodies are original.
# Cues keyed off /home/user/lookmatch/NOSE_BRIEF.md (AUDIO), SACCADES / BLACKOUTS / BLINKS in src/videos/nose/story.ts
# and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, cello, snare, snare_roll, fm_bell,
                         timpani, theremin, whistle)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, ubass, mute_tpt, squeak, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 960
DUR = TOTAL / FPS; N = 1536000
assert N == ns(DUR) and SR == 48000 and DUR == 32.0
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261201 + 28)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
mus, sfx, hit, amb, post = (bus() for _ in range(5))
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
def soft_whoosh(a, b, g=0.1, p=0.0, name=None, lo=300, hi=1800):
    S(G.whoosh(F(b) - F(a), r_(), (F(b) - F(a)) * 0.55, lo, hi, 0.8, 0.15, 0.1), F(a), g, p, name)

# ---------------- the nose sound kit (own synthesis)
def shutter(r, g=1.0):
    """a dry camera-shutter 'tik': two tiny clicks 12 ms apart (curtain open/close) + a hint of metal"""
    def c(f): t = tt(0.03); return modal(0.03, [(f, 1.0, 0.003), (f * 1.7, 0.5, 0.002)], r)[:len(t)] + hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0008)
    return fades(nrm(add(c(2600), at(0.7 * c(3300), 0.012))) * g, 0.0002, 0.01)
def thup(r):
    """the BLINK: a soft wet low 'thup' + a tiny lash flutter"""
    y = add(lp(thump(r, 150, 70, 1.0, 0.18, 0.035), 900), 0.35 * bloop(380, 260, 0.08, 1.0, 0.03, 0.0))
    fl = np.zeros(ns(0.12))
    for k in range(4): G._place_mono(fl, nz_burst(r, 0.012, 3000, 9000, 0.001, 0.003) * (0.8 - 0.15 * k), 0.07 + 0.012 * k)
    return fades(add(y, 0.25 * fl), 0.001, 0.03)
def projector(dur, r):
    """an old projector: motor whirr + sprocket clatter at 24 fps (stereo)"""
    n = ns(dur); t = np.arange(n) / SR; out = np.zeros((2, n))
    ph = phase(np.full(n, 96.0) * (1 + 0.003 * smooth_noise(n, r, 2)))
    mot = sum(np.sin(k * ph + k) / k ** 1.1 for k in range(1, 10)) * 0.08 + lp(colored(n, r, 1.0), 1200) * 0.12
    gate24 = lp((np.mod(t * 24, 1) < 0.18).astype(float), 800, 1)
    clat = lp(bp(r.standard_normal(n), 1500, 6000, 1) * gate24 * (0.6 + 0.4 * (np.mod(t * 24, 2) < 1)), 6000) * 0.10
    for ch in range(2): out[ch] = mot + np.roll(clat, ch * 300)
    return fades(out, 0.1, 0.1)
def relay_clicks(dur, r, rate=1.6):
    n = ns(dur); out = np.zeros((2, n)); tm = 0.2
    while tm < dur - 0.2:
        x = G.switch_click(r) * float(r.uniform(0.3, 0.8)); place(out, pan(x, float(r.uniform(-0.7, 0.7))), tm); tm += float(r.exponential(1 / rate)) + 0.15
    return out
def hq_beeps(dur, r, rate=1.4):
    """friendly old-computer beeps: little blip phrases"""
    n = ns(dur); out = np.zeros((2, n)); tm = 0.3
    while tm < dur - 0.4:
        p = float(r.uniform(-0.6, 0.6))
        for j in range(int(r.integers(1, 4))):
            f = float(r.choice([1047, 1319, 1568, 1760, 2093]))
            place(out, pan(blip(f, f, 0.05, 1.0, 0, 0.2), p), tm + 0.075 * j)
        tm += float(r.exponential(1 / rate)) + 0.35
    return out
def sax(f, dur, vel=0.6, r=None, att=0.06, rel=0.15, vib=18.0):
    """a soft, breathy alto-sax-ish reed: band-limited saw + formants + breath, delayed vibrato"""
    n = ns(dur + rel); t = np.arange(n) / SR
    cents = -35 * np.exp(-t / 0.05) + vib * np.clip((t - 0.25) / 0.3, 0, 1) * np.sin(TAU * 5.0 * t) + 4 * smooth_noise(n, r, 3)
    ph = phase(f * 2 ** (cents / 1200)); K = max(1, int(5000 / f))
    y = sum(np.sin(k * ph) / k for k in range(1, K + 1))
    y = peq(peq(lp(y, 3500), 550, 6, 1.2), 1600, 4, 1.5)
    e = np.interp(t, [0, att, dur, dur + rel], [0, 1, 0.8, 0])
    br = bp(r.standard_normal(n), 1500, 5000, 1) * 0.06
    return fades((nrm(y) + br) * e * vel, 0.003, 0.03)
def swirl(a, b, g=0.13, name=None):
    """PORTAL: a magical swirl: rising whoosh + a twinkling glock spiral"""
    d = F(b) - F(a)
    S(G.whoosh(d, r_(), d * 0.85, 150, 1400, 1.0, 0.1, 0.25), F(a), g, 0, name)
    for j in range(12):
        m = 72 + [0, 4, 7, 11, 14, 16, 19, 23, 26, 28, 31, 35][j]
        S(glock(m2f(m), 0.5, r_(), 0.6), F(a) + d * 0.75 * j / 12, g * 0.22, -0.6 + 1.2 * ((j * 0.37) % 1))
def eraser(r, strokes=2):
    y = np.zeros(ns(0.5))
    for k in range(strokes): G._place_mono(y, squeak(r, 1300 + 250 * k, 1900 + 200 * k, 0.14, 1.0, 38), 0.17 * k)
    return y
def poof(r):
    n = ns(0.6); t = np.arange(n) / SR
    y = lp(r.standard_normal(n), 2500) * np.interp(t, [0, 0.02, 0.6], [0, 1, 0]) ** 2
    for j in range(8): G._place_mono(y, 0.15 * glock(m2f(96 + int(r.integers(0, 10))), 0.5, r, 0.3), 0.04 + 0.05 * j)
    return fades(y, 0.002, 0.05)
def squelch(r):
    n = ns(0.18); t = np.arange(n) / SR
    return fades(bp(r.standard_normal(n), 400, 2200, 1) * np.exp(-t / 0.05) * (0.6 + 0.4 * np.sin(TAU * 40 * t)), 0.002, 0.02)
def whip(r, d=0.2):
    return G.whoosh(d, r, d * 0.4, 1200, 7000, 0.6, d * 0.25, 0.5)
def snip(r, big=False):
    """scissors: blade scrape + a metal 'snk'"""
    d = 0.35 if big else 0.18; n = ns(d); t = np.arange(n) / SR
    sc = bp(r.standard_normal(n), 3000, 10000, 1) * np.interp(t, [0, d * 0.24, d * 0.4, d * 0.4 + 0.005], [0, 0.5, 1, 0])
    k = modal(d * 0.6, [(3100, 1.0, 0.03), (5200, 0.6, 0.02), (7400, 0.4, 0.012)], r)
    y = add(sc, at(k, d * 0.4))
    if big: y = add(y, at(0.5 * thump(r, 900, 400, 1.0, 0.05, 0.008), d * 0.4))
    return fades(y, 0.001, 0.03)
def tape_screech(r, d=0.4):
    n = ns(d); t = np.arange(n) / SR
    f = 600 * (1 + 0.5 * smooth_noise(n, r, 25)) * np.interp(t, [0, d], [1, 1.6])
    ph = phase(f); y = np.tanh(3 * np.sin(ph)) * 0.3 + bp(r.standard_normal(n), 1500, 8000, 1) * (0.5 + 0.5 * np.abs(np.sin(phase(f / 4))))
    return fades(y * np.interp(t, [0, 0.03, 0.8 * d, d], [0, 1, 0.8, 0]), 0.003, 0.03)
def slap(r):
    n = ns(0.2); t = np.arange(n) / SR
    return fades(add(bp(r.standard_normal(n), 800, 7000, 1) * np.exp(-t / 0.012), 0.5 * thump(r, 220, 120, 1.0, 0.12, 0.02)), 0.0005, 0.03)
def bonng(r, d=1.4):
    """the hollow lamppost: inharmonic metal tube ring + a dull clonk"""
    f = 196.0
    y = modal(d, [(f, 1.0, 0.9), (f * 2.76, 0.7, 0.6), (f * 5.40, 0.45, 0.35), (f * 8.93, 0.25, 0.2), (f * 1.01, 0.5, 1.1)], r)
    t = np.arange(len(y)) / SR; y = y * (1 + 0.2 * np.sin(TAU * 4.5 * t))
    return fades(add(nrm(y), 0.8 * thump(r, 160, 60, 1.0, 0.3, 0.05)), 0.0005, 0.15)
def birdies(dur, r):
    """cartoon twittering birdies circling his head"""
    n = ns(dur); y = np.zeros(n); tm = 0.0
    while tm < dur - 0.15:
        L = float(r.uniform(0.06, 0.11)); tl = tt(L); f0 = float(r.uniform(2600, 3800))
        c = np.sin(phase(f0 * (1 + 0.25 * np.sin(TAU * float(r.uniform(25, 40)) * tl)))) * np.sin(np.pi * tl / L) ** 2
        G._place_mono(y, c * float(r.uniform(0.5, 1.0)), tm); tm += L + float(r.uniform(0.02, 0.09))
    return fades(y, 0.02, 0.1)
def woof(r):
    n = ns(0.16); t = np.arange(n) / SR
    f = np.interp(t, [0, 0.04, 0.16], [380, 520, 300]); ph = phase(f)
    y = sum(np.sin(k * ph) / k for k in range(1, 12)); y = bp(y, 300, 1600, 1) * np.interp(t, [0, 0.01, 0.06, 0.16], [0, 1, 0.6, 0])
    return fades(lp(y, 1200), 0.002, 0.02)

# ---------------- music generator (from the blush kit)
def tune(t0, t1, bpm, prog, mel, lead="glock", vol=1.0, mshift=0, swing=0.14, comp="pizz", kit="brush", lead_v=1.0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    sw = lambda b: b + (swing if (b % 1) else 0)
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        if comp == "pizz":
            for b_, off in ((0, 0), (1, 7), (2, 12), (3, 7)): M(pluck(m2f(bm + off), 0.8, r_(), 0.45, 0.35), tb + b_ * bt, 0.33 * vol, 0, g)
        else:
            for b_, off in ((0, 0), (1, 4), (2, 7), (3, 5)): M(ubass(m2f(bm + off), 0.75, r_(), 0.5), tb + b_ * bt, 0.32 * vol, 0, g)
        for b_ in ((1, 3) if comp == "pizz" else (0, 2.5)):
            for i, m in enumerate(ch):
                tc = tb + sw(b_) * bt + 0.011 * i
                if comp == "walk": M(fm_bell(m2f(m), 1.0, 0.5, 1.0, 1.4, 0.15, 0.8), tc, 0.06 * vol, -0.3 + 0.3 * i, g)
                else: M(pluck(m2f(m), 0.6, r_(), 0.35, 0.6), tc, 0.07 * vol, -0.3 + 0.3 * i, g)
        for e in range(8):
            b_ = sw(e * 0.5)
            if kit == "brush": M(brush(0.5 if e % 2 == 0 else 0.3, r_(), 0.4 if e in (2, 6) else 0.2, e in (2, 6)), tb + b_ * bt, 0.07 * vol, 0.3, g)
            elif kit == "hat": M(G.hat(r_(), 0.2 if e % 2 else 0.12), tb + b_ * bt, 0.5 * vol, 0.35, g)
        k += 1
    nb = len(prog); rep = 0
    while mel and t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + sw(b_) * bt; f = m2f(m + mshift); dd = max(0.15, d * bt * 0.92)
            if tm > t1 - 0.05: continue
            if lead == "glock":
                M(glock(f, 0.6, r_(), max(0.8, dd * 1.4)), tm, 0.07 * vol * lead_v, 0.15, g); M(pluck(f, 0.6, r_(), 0.4, 0.7), tm, 0.1 * vol * lead_v, -0.2, g)
            elif lead == "vibes":
                M(vibes(f, 0.6, r_(), max(1.0, dd * 1.6)), tm, 0.12 * vol * lead_v, 0.2, g)
            elif lead == "mallet":
                M(vibes(f, 0.7, r_(), 0.45), tm, 0.10 * vol * lead_v, 0.25, g)
        rep += 1
    return g

# ============================ MUSIC ============================
# A HOOK + RIGHT NOW: a breezy, curious walking tune at 120 bpm (2 steps / s): pizz + upright bass + glock, brushes (G major)
APROG = [(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [60, 64, 69]), (50, [60, 62, 66])]
AMEL = [(0, 74, 0.5), (0.5, 71, 0.5), (1, 72, 0.5), (1.5, 74, 1), (3, 79, 0.5), (3.5, 76, 0.5), (4, 76, 1), (5, 72, 0.5),
        (5.5, 74, 0.5), (6, 76, 1.5), (8, 72, 0.5), (8.5, 69, 0.5), (9, 72, 1), (10.5, 76, 0.5), (11, 74, 1),
        (12, 78, 0.5), (12.5, 74, 0.5), (13, 72, 0.5), (13.5, 69, 0.5), (14, 74, 2)]
gA = tune(F(0), F(104), 120, APROG, AMEL, "glock", 1.0, swing=0.1, comp="pizz", kit="brush")
mus += gA * envf([(0, 0.5), (3, 0.75), (82, 0.75), (100, 0.0), (960, 0)])[None, :]
ev(0, "MUSIC A: sunny, playful walking tune 120 bpm (pizz + bouncy bass + glock, brushes), G major (0-100)")
for i, m in enumerate([79, 83, 86, 91]): M(glock(m2f(m), 0.6, r_(), 1.2), F(7) + 0.05 * i, 0.12, -0.2 + 0.15 * i, None, "chalky 'ta-da' ping as the ring draws on (7)" if i == 0 else None)
M(add(brass(m2f(43), 0.16, 0.85, r_(), "stab", scoop=-40, rel=0.08), 0.6 * brass(m2f(50), 0.16, 0.8, r_(), "stab", scoop=-40, rel=0.08)), F(62), 0.22, 0, None, "cheeky 'dun!' stab on 'Right now' (62)")
# B HQ: a tidy little office groove: ticking hat, walking bass, typewriter-ish mallet figure (D major, 120 bpm)
BPROG = [(38, [62, 66, 69]), (43, [62, 67, 71]), (40, [64, 67, 71]), (45, [61, 64, 67])]
BMEL = [(0, 78, 0.25), (0.5, 81, 0.25), (1, 78, 0.25), (1.75, 76, 0.25), (2.5, 74, 0.5), (4, 79, 0.25), (4.5, 76, 0.25),
        (5, 74, 0.25), (5.5, 71, 0.5), (8, 76, 0.25), (8.5, 78, 0.25), (9, 79, 0.5), (10, 76, 0.5), (12, 73, 0.25), (12.5, 76, 0.25), (13, 69, 1)]
gB = tune(F(100), F(296), 120, BPROG, BMEL, "mallet", 0.9, swing=0.0, comp="walk", kit="hat")
mus += gB * envf([(0, 0), (100, 0), (110, 0.75), (294, 0.75), (294.6, 0), (960, 0)])[None, :]
ev(F(100), "MUSIC B: tidy office groove (ticking hat, walking bass, mallet figure), D major (100-294); STOPS DEAD at 294")
for i, tq in enumerate([211, 226, 241]):
    M(brass(m2f(31), 0.32, 0.6, r_(), "tuba", scoop=-30, rel=0.12), F(tq) + 0.25, 0.2, 0, None, "deadpan bass 'bomp' after each stamp (211, 226, 241)" if i == 0 else None)
for tq, v in snare_roll(F(316), F(337), 0.15, 0.8, r_(), 24): M(snare(v, r_(), 0.12, buzz=True), tq, 0.05, 0.1)
for j, m in enumerate([62, 63, 69, 70]):
    M(cello(m2f(m), F(337) - F(314), 0.6, r_(), att=0.6, rel=0.02, vib=0, trem=14), F(314), 0.05, -0.4 + 0.27 * j, None, "rising tension string tremolo + snare roll (314-337)" if j == 0 else None)
M(G.slide_whistle(r_(), [(0, 450), (F(336) - F(318), 1900)], F(336.5) - F(318)), F(318), 0.07, 0.3, None, "slide-whistle up INTO the cut (318-337)")
# D SORRY: one sad trombone 'wah' AFTER the word (402-410) -> post bus (lands in the near silence after the cuts)
M(brass(m2f(46), 0.28, 0.6, r_(), "soft", scoop=-50, rel=0.1, fall=-0.5), F(402), 0.18, 0, post, "sad trombone 'wah' after 'Sorry.' (402-410)")
M(brass(m2f(45), 0.4, 0.6, r_(), "soft", scoop=-50, rel=0.15, fall=-1.6), F(402) + 0.3, 0.18, 0, post)
# E THE TURN: a quiet, eerie blue-dawn theme: mellow e-piano + soft vibes + a muted trumpet (E minor, 80 bpm)
EPROG = [(40, [55, 59, 62, 66]), (36, [55, 59, 64, 67]), (45, [57, 60, 64, 67]), (35, [57, 59, 63, 66])]
EMEL = [(0.5, 71, 0.5), (1, 74, 1.5), (3, 71, 0.5), (4.5, 69, 0.5), (5, 67, 1), (6, 66, 1.5),
        (8.5, 67, 0.5), (9, 72, 1), (10, 71, 0.5), (10.5, 69, 1), (12, 66, 0.5), (12.5, 63, 2.5)]
gE = tune(F(417), F(606), 80, EPROG, EMEL, "vibes", 0.8, swing=0.1, comp="walk", kit="brush", lead_v=0.8)
mus += gE * envf([(0, 0), (416, 0), (428, 0.8), (596, 0.8), (612, 0), (960, 0)])[None, :]
ev(F(417), "MUSIC E (THE TURN 416): quiet eerie blue-dawn theme: e-piano + soft vibes + walking bass + pad, E minor 80 bpm (417-612)")
M(pad([m2f(m) for m in (52, 59, 62, 66, 71)], F(612) - F(417), 0.5, r_(), 2.0, 1.5, 1400, 11), F(417), 0.07, 0, None, "eerie cool pad under the dawn theme (417-612)")
bt = 60 / 80
for i, (b_, m, d) in enumerate([(2, 64, 1), (3, 66, 1.5), (5.5, 67, 0.5), (6, 64, 2)]):
    M(mute_tpt(m2f(m), d * bt, 0.5, r_(), 0), F(417) + b_ * bt, 0.06, 0.25, None, "a sleepy muted trumpet answers (450-)" if i == 0 else None)
for i, (tq, ms) in enumerate([(526, (67, 71)), (536, (71, 67))]):
    for j, m in enumerate(ms): M(pluck(m2f(m), 0.7, r_(), 0.45, 0.6), F(tq) + 0.13 * j, 0.14, 0.2, None, "quizzical two-note 'hm?' pluck after saccades 523 + 533" if i == 0 and j == 0 else None)
# F CUT + STITCH: the HQ groove returns in a night-shift colour (muted, a lonely sax line), B minor 104 bpm
FPROG = [(35, [62, 66, 69]), (31, [62, 66, 71]), (33, [61, 64, 69]), (30, [61, 64, 66])]
gF = tune(F(612), F(800), 104, FPROG, [], "mallet", 0.7, swing=0.12, comp="walk", kit="hat")
mus += gF * envf([(0, 0), (612, 0), (624, 0.7), (660, 0.7), (663, 0.04), (699, 0.04), (708, 0.7), (790, 0.7), (802, 0), (960, 0)])[None, :]
ev(F(612), "MUSIC F: night-shift groove (muted hat, walking bass, e-piano), B minor 104 bpm (612-802); near silence 663-700")
bt = 60 / 104; t0 = F(612)
SAX = [(1, 1.5, 66), (2.5, 0.5, 69), (3, 1, 71), (4, 2, 74), (8, 1, 73), (9, 0.5, 71), (9.5, 0.5, 69), (10, 2.5, 66),
       (24, 1, 69), (25, 1, 71), (26, 2, 73), (28.5, 0.5, 71), (29, 3, 66)]
gS = bus()
for i, (b_, d, m) in enumerate(SAX): M(sax(m2f(m), d * bt * 0.95, 0.6, r_()), t0 + b_ * bt, 0.08, -0.2, gS, "the lonely sax line (synth reed)" if i == 0 else None)
mus += gS * envf([(0, 0), (612, 1), (660, 1), (663, 0), (700, 0), (706, 1), (960, 1)])[None, :]
# G BUTTON: warm dusk version of the walking tune with BEAN's WHISTLE (synthesized, slightly off-key) (G major, 120 bpm)
gG = tune(F(806), F(960), 120, APROG, [], "glock", 0.75, swing=0.1, comp="pizz", kit="brush")
mus += gG * envf([(0, 0), (806, 0), (818, 0.7), (852, 0.7), (852.4, 0), (960, 0)])[None, :]
ev(F(806), "MUSIC G: warm dusk walking tune (806-852), stops on 'Okay.'")
bt = 0.5; wt0 = F(818)
WN = [(0, 0.5, 74), (0.5, 0.5, 76), (1, 1, 79), (2, 0.5, 76), (2.5, 0.5, 74), (3, 1, 71), (4, 0.5, 72), (4.5, 0.5, 74),
      (5, 1.5, 76), (7, 0.5, 74), (7.5, 0.5, 72), (8, 1, 71), (9, 0.5, 69), (9.5, 0.5, 71), (10, 1.5, 74), (12, 0.5, 79), (12.5, 0.5, 78), (13, 2, 76)]
wnotes = [(wt0 + b_ * bt, d * bt, m, 0.9) for b_, d, m in WN if wt0 + b_ * bt < F(852)]
ws, wy = whistle(wnotes, r_(), detune=-28, jit=0.02, vib_depth=22)
wy = wy * np.clip((F(852) - (ws + np.arange(len(wy)) / SR)) / 0.03, 0, 1)
S(wy, ws, 0.09, 0.15, "BEAN's WHISTLE: synthesized whistle, a little off-key, original tune (818-852); stops mid-note on 'Okay.' (852)")
for i, m in enumerate([43, 55, 59, 62, 67, 71, 74]):
    x = fm_bell(m2f(m), F(959) - F(940) - 0.02 * i, 0.5, 1.0, 1.2, 0.25, 1.4)
    x = x * np.interp(np.arange(len(x)), [0, len(x) - ns(0.25), len(x)], [1, 1, 0])
    M(x, F(940) + 0.02 * i, 0.08, -0.45 + 0.15 * i, None, "the last warm Gmaj7 chord under the birdies, out by 959" if i == 0 else None)

# ============================ SFX ============================
for k in range(int(F(56) / 0.5)):
    S(G.stroll_step(r_(), 0.9), 0.08 + 0.5 * k, 0.05, -0.15 if k % 2 else 0.15, "POV footsteps on a sandy path, 2 per second (0-56)" if k == 0 else None)
S(G.chalk(r_(), 0.3), F(6), 0.04, 0.1, "chalk scribble as the ring draws on (6-14)")
S(thup(r_()), F(51), 0.12, 0, "BLINK 1: soft wet 'thup' + lash flutter (51)")
S(thup(r_()), F(412), 0.12, 0, "BLINK 2: the same wet 'thup' (412)", post)
swirl(84, 100, 0.12, "PORTAL 1: magical swirl INTO the eye (84-100)")
S(bloop(300, 900, 0.18, 1.0, 0.06, 0.2), F(100), 0.1, 0, "soft glassy 'bloop' at the dissolve (100)")
for i, (tq, p) in enumerate([(104, -0.5), (116, 0.5)]):
    S(G.ding(r_(), m2f(91), 1.0, 0.7), F(tq), 0.05, p, "'Both eyes': two little radar 'pings', L then R (104, 116)" if i == 0 else None)
S(add(G.slam(r_()), at(0.8 * G.clank(r_(), 300, 1.0), 0.06), 0.8 * thump(r_(), 120, 40, 1.0, 0.5, 0.12)), F(169), 0.22, 0, "DELETE: big mechanical 'KA-CHUNK' slam (169)")
S(eraser(r_(), 2), F(176), 0.07, 0.25, "rubbery eraser 'squeak-squeak' (176)")
S(poof(r_()), F(183), 0.07, 0, "sparkly 'poof' (183)")
soft_whoosh(190, 212, 0.06, 0.0, "the glide: soft whoosh (190-212)")
for i, tq in enumerate([211, 226, 241]):
    S(G.stamp(r_()), F(tq), 0.14, -0.2 + 0.2 * i, "IGNORED stamps: rubber-stamp 'THUNK' x3 (211, 226, 241)" if i == 0 else None)
    S(squelch(r_()), F(tq) + 0.06, 0.04, -0.2 + 0.2 * i, "ink squelch" if i == 0 else None)
S(lp(G.yawn(r_(), 1.0, 0.6, 1.3), 2200), F(252), 0.05, 0.3, "the editor's bored yawn, formant-synth (250-280)")
S(G.flap(r_(), 0.14, 1.0, 600, 5000), F(300), 0.07, 0.1, "peeling 'fwip' (300)")
for k in range(5):
    f = 1400 if k % 2 == 0 else 1050
    S(blip(f, f, 0.12, 1.0, 0, 0.4), F(306) + 0.16 * k, 0.05, 0.4, "pink alarm 'BWEEP-BWEEP' (306-316)" if k == 0 else None)
for i, (tq, f0) in enumerate([(306, 200), (312, 240), (318, 280)]):
    S(G.boing(r_(), f0, 0.6), F(tq), 0.09, -0.5 + 0.5 * i, "NOSES POP BACK: three 'BOING's (306, 312, 318)" if i == 0 else None)
    S(G.big_pop(r_()), F(tq), 0.04, -0.5 + 0.5 * i)
for i, s_ in enumerate([523, 533, 575, 584, 592]):
    S(shutter(r_()), F(s_), 0.07, -0.25 if i % 2 else 0.25, "SACCADES: dry shutter 'tik' (523, 533, 575, 584, 592)" if i == 0 else None)
swirl(594, 612, 0.12, "PORTAL 2: swirl INTO the eye (594-612)")
S(bloop(300, 900, 0.18, 1.0, 0.06, 0.2), F(612), 0.1, 0, "glassy 'bloop' at the dissolve (612)")
S(whip(r_(), 0.22), F(640), 0.09, 0.3, "'jump': whip 'fwip' (640)")
S(snip(r_(), True), F(662) - 0.14, 0.2, 0.1, "'cuts': big film-splicer scissors 'SNIKT' (662)")
nh = ns(1.1); th_ = np.arange(nh) / SR
S(add(thump(r_(), 120, 45, 1.0, 0.3, 0.06), 0.5 * hp(r_().standard_normal(nh), 2500) * np.exp(-th_ / 0.35)), F(663), 0.12, 0, "the OUTPUT's dead-screen 'thunk-hiss' (663); near silence 663-700")
S(tape_screech(r_(), 0.4), F(700), 0.09, -0.1, "'stitches': splicing tape 'SKRRRT' (700)")
for i, tq in enumerate([706, 709]): S(thump(r_(), 260, 180, 1.0, 0.08, 0.012), F(tq), 0.05, -0.1, "satisfied 'pat-pat' (706)" if i == 0 else None)
S(bloop(250, 800, 0.2, 1.0, 0.07, 0.2), F(712), 0.09, 0, "the picture's 'bloop' back on (712)")
for i, s_ in enumerate([763, 771, 779]):
    S(snip(r_()), F(s_) - 0.07, 0.11, 0.3 - 0.3 * i, "'blind': rapid splicer 'snip-snip-snip' (763, 771, 779)" if i == 0 else None)
for k in range(10):
    S(G.clock_tick(r_(), k % 2 == 1, 1.0), F(764) + 0.07 * k + (0.1 if k > 3 else 0) + (0.1 if k > 6 else 0), 0.03, -0.4, "the counter's mechanical 'tk-tk-tk' roll (764-786)" if k == 0 else None)
for i, (a, b) in enumerate([[663, 712], [764, 767], [772, 775], [780, 783]]):
    for j in range(3): S(shutter(r_()), F(a) + 0.028 * j, 0.06 * (1 - 0.2 * j), 0.2 * (j - 1), "BLACKOUTS: rapid shutter-click bursts (663, 764, 772, 780) + one click as each picture returns" if i == 0 and j == 0 else None)
    S(shutter(r_()), F(b), 0.04, 0)
swirl(786, 802, 0.11, "PORTAL 3: swirl INTO the screen (786-802)")
S(bloop(300, 900, 0.18, 1.0, 0.06, 0.2), F(802), 0.1, 0, "glassy 'bloop' at the dissolve (802)")
for k in range(int((F(850) - F(818)) / 0.5)): S(G.stroll_step(r_(), 0.7), F(818) + 0.5 * k, 0.03, 0.2, "BEAN's strolling steps (818-850)" if k == 0 else None)
for i, (a, b, f0, f1) in enumerate([(856, 869, 1100, 420), (904, 915, 1050, 420)]):
    tw = np.arange(ns(F(b) - F(a))) / SR
    sw_ = G.slide_whistle(r_(), [(0, f0), (F(b) - F(a), f1)], F(b) - F(a))[:len(tw)] * (0.75 + 0.25 * np.sin(TAU * 3.5 * tw))
    S(sw_, F(a), 0.07, 0, "cross-eyes: slow descending 'woo-woo' slide (856-868; again 904-914)" if i == 0 else None)
for i, tq in enumerate([888, 892]): S(slap(r_()), F(tq), 0.14, -0.3 + 0.6 * i, "two cartoon 'SLAP's (888, 892)" if i == 0 else None)
S(blip(500, 1400, 0.18, 1.0, 0, 0.3), F(895), 0.05, 0, "rising 'dwip' as the eyes uncross (895)")
for k in range(int((F(934) - F(920)) / 0.25)): S(G.stroll_step(r_(), 0.5), F(920) + 0.25 * k, 0.03, 0.3)
S(bonng(r_(), 1.4), F(935), 0.26, 0.2, "BONK: big hollow metal 'BONNNG' of the lamppost, ringing ~1 s (935)")
S(G.boing(r_(), 170, 0.7), F(935) + 0.04, 0.12, 0.2, "cartoon 'boing' (935)")
S(birdies(F(960) - F(939), r_()), F(939), 0.05, 0.25, "twittering birdies (stars) to the end (939-960)")
for j in range(6): S(glock(m2f(96 + [0, 4, 7, 4, 0, 7][j]), 0.4, r_(), 0.4), F(940) + 0.12 * j, 0.015, -0.4 + 0.16 * j)

# ============================ AMBIENCE ============================
def park_bed(dur, r, dusk=False):
    n = ns(dur); out = G.breeze(dur, r, 1.0, 0.2, 900)[:, :n]; out = out / (np.std(out) * 6 + 1e-9)
    if not dusk:
        b1 = nrm(G.bird_chirps(dur, r, 0.6, "sparrow")); b2 = nrm(G.bird_chirps(dur, r, 0.3, "blackbird"))
        out[0] += b1[:n] * 0.06; out[1] += b2[:n] * 0.05
        kids = lp(G.babble(dur, r, 300, 1.4, 4.5, 0.35, 3000), 1400); kids = kids[:n] / (np.std(kids) + 1e-9)
        out[1] += kids * 0.008; out[0] += np.roll(kids, 9000) * 0.005
    else:
        cr = nrm(G.crickets(dur, r, 3)); out[0] += cr[:n] * 0.03; out[1] += np.roll(cr[:n], 5000) * 0.025
        t = np.arange(n) / SR; out += ((np.sin(TAU * 120 * t) + 0.3 * np.sin(TAU * 240 * t)) * 0.006)[None, :]
    return fades(out, 0.2, 0.2)
park = bus(); place(park, park_bed(F(104), r_()), 0)
amb += park * envf([(0, 1), (84, 1), (104, 0), (960, 0)])[None, :]
ev(0, "AMB: sunny PARK: BIRDS (sparrows + a blackbird), distant kids (formant-synth babble), leaves/breeze (0-100)")
S(G.duck_squeak(r_()), F(30), 0.02, -0.6, "a distant duck quack (30)")
hqd = bus(); place(hqd, projector(F(340) - F(98), r_()), F(98)); place(hqd, G.control_hum(F(340) - F(98), r_()) * 0.5, F(98))
place(hqd, relay_clicks(F(294) - F(102), r_()) * 0.25, F(102)); place(hqd, hq_beeps(F(294) - F(104), r_()) * 0.22, F(104))
amb += hqd * envf([(0, 0), (98, 0), (110, 1), (337, 1), (960, 0)])[None, :]
ev(F(100), "AMB: BRAIN HQ cutting room: projector whirr + sprocket clatter, relay clicks, HQ computer BEEPS, kettle-ish hum (100-337)")
bath = bus(); nb_ = ns(F(612) - F(416)); bb = G.room_tone(nb_ / SR, r_(), 0.8)[:, :nb_]; bb = bb / (np.std(bb) * 8 + 1e-9)
fr_ = G.fridge_hum(nb_ / SR, r_())[:nb_]; bb = bb + (fr_ / (np.std(fr_) + 1e-9) * 0.004)[None, :]
place(bath, fades(bb, 0.05, 0.3), F(416))
amb += bath
ev(F(416), "AMB: hushed blue-dawn BATHROOM: soft room tone, faint fridge hum from the hall (416-612)")
for k, tq in enumerate(np.arange(F(430), F(606), 1.7)): S(G.drip(r_(), 950 + 60 * (k % 3)), tq, 0.025, -0.4, "BATHROOM: dripping tap (430-606)" if k == 0 else None)
S(G.bird_chirps(4.0, r_(), 0.5, "blackbird"), F(470), 0.02, 0.6, "a bird outside the window (470)")
nbr = ns(F(462) - F(416)); tb_ = np.arange(nbr) / SR
brsh = bp(r_().standard_normal(nbr), 2500, 9000, 1) * (0.25 + 0.75 * np.abs(np.sin(TAU * 2.6 * tb_)) ** 3) * np.interp(tb_, [0, 0.15, nbr / SR - 0.3, nbr / SR], [0, 1, 1, 0])
S(brsh, F(416), 0.05, 0.1, "fizzy toothbrush 'shk-shk-shk' (416-462)")
hqn = bus(); place(hqn, projector(F(806) - F(606), r_()) * 0.6, F(606))
nl = ns(F(806) - F(606)); tl_ = np.arange(nl) / SR
lamp = (np.sin(TAU * 100 * tl_) + 0.4 * np.sin(TAU * 200 * tl_) + 0.15 * np.sin(TAU * 300 * tl_)) * 0.02
place(hqn, fades(np.stack([lamp, lamp * 0.8]), 0.2, 0.2), F(606))
amb += hqn * envf([(0, 0), (606, 0), (618, 1), (660, 1), (663, 0.35), (700, 0.35), (708, 1), (796, 1), (806, 0), (960, 0)])[None, :]
ev(F(612), "AMB: HQ NIGHT: quieter projector whirr + desk-lamp buzz (612-802)")
dusk = bus(); place(dusk, park_bed(F(960) - F(796), r_(), True), F(796))
amb += dusk * envf([(0, 0), (796, 0), (808, 1), (960, 1)])[None, :]
ev(F(802), "AMB: PARK AT DUSK: crickets + soft lamp hum (802-960)")
for i, tq in enumerate([826, 830]): S(woof(r_()), F(tq), 0.012, -0.8, "a distant dog (826)" if i == 0 else None)

# ============================ THE PEAK 337-385 (hit stem) ============================
dP = 1.3; nP = ns(dP); tP = np.arange(nP) / SR
def stab(ms, d, kind="stab", fall=-1.0):
    y = np.zeros(ns(d + 0.3))
    for m in ms:
        b = brass(m2f(m), d, 0.95, r_(), "tuba" if m < 45 else kind, scoop=-80, rel=0.2, fall=fall)[:len(y)]; y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
    return nrm(y)
# "DUN-DUN-DUNNN": short, short, long (minor + tritone colour), the last with orchestra hit + cymbal swell
dun = np.zeros(ns(2.4))
for k, (tq, root, d) in enumerate([(0.0, 46, 0.16), (0.22, 45, 0.16), (0.46, 40, 0.95)]):
    G._place_mono(dun, stab([root - 12, root - 5, root, root + 3, root + 6], d, fall=(-2.0 if k == 2 else 0)) * (0.85 if k < 2 else 1.0), tq)
orch = add(thump(r_(), 110, 38, 1.0, 1.2, 0.25), 0.7 * timpani(m2f(28), 0.9, r_(), 1.2))
for m in (58, 64, 70, 76): orch = add(orch, 0.25 * nrm(cello(m2f(m), 0.35, 0.9, r_(), att=0.01, rel=0.2, accent=1.0)))
G._place_mono(dun, nrm(orch) * 0.9, 0.0); G._place_mono(dun, nrm(orch) * 0.7, 0.46)
cs = cymbal(0.9, r_(), 1.9, 1.1); cs = cs * np.interp(np.arange(len(cs)) / SR, [0, 0.05, 0.6, 1.9], [0.6, 0.3, 1.0, 0]); G._place_mono(dun, nrm(cs) * 0.5, 0.46)
dun = fades(np.tanh(1.6 * nrm(dun)), 0.0005, 0.1)
H(widen(dun, r_(), 13, 0.9), F(337), 2.0, 0, "THE PEAK (hard cut 337): comedic horror 'DUN-DUN-DUNNN' brass + orchestra hit + cymbal swell")
H(theremin([(0, 62), (0.5, 64), (1.0, 70), (1.6, 67), (2.2, 61)], F(366) - F(341), 0.9, r_(), att=0.3, rel=0.3), F(341), 0.25, -0.2, "wobbly theremin 'ooOOoo' of dread under 'can't' (341-366)")
b2 = np.zeros(nP)
for m in (34, 41, 46, 49, 52, 58, 61):
    b = brass(m2f(m), 0.7, 1.0, r_(), "tuba" if m < 45 else "stab", scoop=-90, rel=0.25, fall=-1.5)[:nP]; b2[:len(b)] += nrm(b)
b2 = add(nrm(b2), 0.9 * nrm(add(thump(r_(), 100, 35, 1.0, 1.0, 0.2), 0.8 * cymbal(1.0, r_(), 1.3, 1.2))))[:nP]
b2 = np.tanh(1.9 * nrm(b2)) * np.interp(tP, [0, 0.4, 0.9, dP], [1, 0.75, 0.25, 0])
H(widen(fades(b2, 0.0005, 0.05), r_(), 11, 0.9), F(348.5), 0.85, 0, "second, BIGGER stab on 'UNSEE' (349)")
tb2 = np.arange(ns(1.0)) / SR
fb = np.interp(tb2, [0, 0.6, 1.0], [110, 330, 360]) * (1 + 0.14 * np.exp(-np.maximum(tb2 - 0.55, 0) / 0.2) * np.sin(TAU * 12 * tb2))
ph = phase(fb); bw_ = (np.sin(ph) + 0.6 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph)) * np.interp(tb2, [0, 0.03, 0.75, 1.0], [0, 1, 0.9, 0])
H(bw_, F(350), 0.35, 0.1, "rubbery 'BWOING' nose-swell stretch (350)")
blo = np.zeros(ns(F(385) - F(364)))
for m in (46, 52, 58, 61, 64): G._place_mono(blo, nrm(cello(m2f(m), len(blo) / SR - 0.1, 0.7, r_(), att=0.25, rel=0.05, vib=12, trem=9)) * 0.3, 0)
G._place_mono(blo, nrm(theremin([(0, 70), (0.3, 73), (0.5, 66)], 0.6, 0.8, r_(), att=0.08, rel=0.05)) * 0.6, 0.02)
H(blo, F(364), 0.42, 0, "the sting BLOOMS in the gap: tremolo strings + theremin swoop (364-385); CUTS DEAD at 385")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.35, 13, hf=1.6); IR_BATH = make_ir(1.2, 29, hf=1.5)
bathw = envf([(0, 0), (416, 0), (420, 1), (600, 1), (612, 0), (960, 0)])[None, :]
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N] + 0.2 * convolve_st(mus * bathw, IR_BATH)[:, :N]
sfx = sfx + 0.08 * convolve_st(sfx, IR_ROOM)[:, :N] + 0.25 * convolve_st(sfx * bathw, IR_BATH)[:, :N]
hit = hit + 0.12 * convolve_st(hit, IR_MUS)[:, :N]
amb = amb + 0.1 * convolve_st(amb * bathw, IR_BATH)[:, :N]
post = post + 0.08 * convolve_st(post, IR_ROOM)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb, post = trim(mus), trim(sfx), trim(hit), trim(amb), trim(post)
# THE HARD CUT 337: everything but the sting cuts dead; the sting cuts dead at 385 (SORRY: near silence until the turn 416)
for b_ in (mus, sfx, amb): gate(b_, F(337), F(416))
hit[:, :ns(F(337)) - ns(0.004)] = 0.0; gate(hit, F(385), DUR + 1)
ev(F(337), "HARD CUT 337: music / sfx / ambience cut dead; the hit stem alone")
ev(F(385), "HIT CUTS DEAD 385: 'Sorry.' in near silence (HQ room tone + one clock tick)")
for a, b in [[764, 767], [772, 775], [780, 783]]: gate(mus, F(a), F(b), 0.005)
ev(F(764), "MUSIC: 3-frame drop-outs on each rapid blackout (764, 772, 780)")
rt = projector(F(417) - F(385), r_()) * 0.25 + G.control_hum(F(417) - F(385), r_())[:, :ns(F(417) - F(385))] * 0.3
rt = rt * np.interp(np.arange(rt.shape[1]), [0, ns(0.03), rt.shape[1] - ns(0.3), rt.shape[1]], [0, 1, 1, 0])[None, :]
place(amb, rt, F(385))
S(G.clock_tick(r_(), False, 1.0), F(394), 0.05, 0.4, "one dry clock 'tick' in the silence (394)", post)
sfx += post
for b_ in (mus, sfx, amb, hit): b_[:, -ns(0.15):] *= np.linspace(1, 0, ns(0.15))[None, :] ** 2

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.0)); SFX_T = float(os.environ.get("SFX_T", -22.5))
HIT_T = float(os.environ.get("HIT_T", -3.5)); AMB_T = float(os.environ.get("AMB_T", -29.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-7.5 * duck) / 20), 4.0)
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
i0, i1 = ns(F(337)), ns(F(385)); g_ = 10 ** (gain / 20)
print("PEAK window 337-385 integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at", round(int(np.argmax(mm)) * 0.1, 1), "s")
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
