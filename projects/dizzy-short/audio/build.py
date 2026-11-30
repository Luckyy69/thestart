# Sound for "The Room Keeps Spinning" (DizzyShort), Bean Stories: 38.5 s (1155 frames @ 30 fps), 48 kHz stereo.
# All own synthesis (numpy/scipy, no samples, no downloads); kit copied from headrush-short/audio (dsp, instruments, sfx_gen).
# All melodies are original. Cues keyed off /home/user/lookmatch/DIZZY_BRIEF.md frames and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, timpani, snare, brass, cello, celesta, kazoo, bassoon,
                         whistle, musicbox, organ)
import sfx_gen as G
from sfx_gen import woodblock, bassdrum, thump, squeak, blip, harp, ubass, bloop, ding, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1155
DUR = TOTAL / FPS; N = 1848000
assert N == ns(DUR)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261130 + 31)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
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
def mono(x): return x if np.ndim(x) == 1 else x[0]
def orbit(x, per, ph0=0.0):
    """mono -> stereo, circling L<->R once every `per` s"""
    x = mono(x); t = np.arange(len(x)) / SR; p = np.sin(TAU * t / per + ph0) * 0.9
    th = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def sweep_pan(x, p0, p1):
    x = mono(x); n = len(x); p = np.linspace(p0, p1, n); th = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def warp(x, depth, rate, ph0=0.0):
    """wow/flutter: resample with a sinusoidal time offset (seconds peak = depth)"""
    n = x.shape[-1]; t = np.arange(n) / SR
    t2 = t + depth * np.sin(TAU * rate * t + ph0)
    return np.stack([np.interp(t2, t, x[c]) for c in range(x.shape[0])])
def muffle(x, pts):
    fc = lambda T: np.interp(T, [p[0] for p in pts], [p[1] for p in pts])
    gfn = lambda T, Fq: (1 + (Fq[:, None] / fc(T)[None, :]) ** 4) ** -0.5
    return np.stack([shape(x[c], gfn, 2048, 256) for c in range(2)])
def squawk(n, base, d, lo=700, hi=3200):
    y = np.zeros(ns(d))
    for i in range(n): y = add(y, np.pad(G.eek(r_(), 0.16, base * (1 + 0.1 * (i % 3))), (ns(i * d / n), 0)))[:ns(d)]
    return bp(y, lo, hi, 2)

# ---------------- generators
def tr(prog, k): return [(b + k, [m + k for m in ch]) for b, ch in prog]
def groove(t0, t1, bpm, prog, mel, mshift=0, vol=1.0, swing=0.0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        for b_, off in ((0, 0), (2, 7)):
            M(ubass(m2f(bm + off), 0.8, r_(), 0.5), tb + b_ * bt, 0.42 * vol, 0, g)
        for b_ in (1.5, 3.5):
            for i, m in enumerate(ch): M(vibes(m2f(m), 0.42, r_(), 0.5, trem=0, trem_depth=0), tb + (b_ + swing) * bt + 0.004 * i, 0.07 * vol, -0.3 + 0.3 * i, g)
        for b_ in (1, 3): M(woodblock(r_(), 1300 if b_ == 1 else 1000, 0.4, 0.06), tb + b_ * bt, 0.05 * vol, -0.4, g)
        k += 1
    nb = len(prog); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + b_ * bt + (swing * bt if (b_ % 1) else 0)
            M(pluck(m2f(m + mshift), 0.6, r_(), max(0.2, d * bt * 1.4), 0.8), tm, 0.15 * vol, 0.25, g)
            M(glock(m2f(m + mshift + 12), 0.4, r_(), 0.5), tm, 0.03 * vol, 0.35, g)
        rep += 1
    return g

def waltz(t0, t1, bpm, prog, mel, kind, vol=1.0):
    """3/4 waltz. prog = [(bass, [chord])] one per bar; mel = [(beat, midi, dur)] over len(prog) bars. kind 'cal' (calliope) or 'box' (music box)"""
    g = bus(); bt = 60 / bpm; bar = 3 * bt; k = 0
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        if kind == "cal":
            M(ubass(m2f(bm), 0.8, r_(), 0.4), tb, 0.5 * vol, 0, g)
            for b_ in (1, 2):
                M(organ([m2f(m) for m in ch], bt * 0.55, 0.5, r_(), 0.01, 0.1), tb + b_ * bt, 0.07 * vol, -0.2 + 0.4 * (b_ - 1), g)
        else:
            M(harp(m2f(bm + 12), 0.5, r_(), 1.8), tb, 0.12 * vol, -0.2, g)
            for i, m in enumerate(ch):
                M(harp(m2f(m), 0.35, r_(), 1.2), tb + bt * (1 + 0.5 * i), 0.07 * vol, -0.3 + 0.3 * i, g)
            M(pad([m2f(m) for m in ch], bar * 0.98, 0.3, r_(), 0.35, 0.5, 900), tb, 0.07 * vol, 0, g)
            M(cello(m2f(bm), bar * 0.95, 0.4, r_(), att=0.2, rel=0.25), tb, 0.06 * vol, 0.1, g)
        k += 1
    nb = len(prog); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + b_ * bt
            if tm > t1 - 0.05: continue
            if kind == "cal":
                M(organ([m2f(m)], d * bt * 0.8, 0.6, r_(), 0.01, 0.08), tm, 0.1 * vol, 0.15, g)
                M(glock(m2f(m + 12), 0.5, r_(), 0.6), tm, 0.05 * vol, 0.3, g)
            else:
                M(celesta(m2f(m + 12), 0.6, r_(), 1.8), tm, 0.12 * vol, 0.2, g)
                M(musicbox(m2f(m + 24), 0.5, r_(), 1.4), tm, 0.045 * vol, -0.3, g)
        rep += 1
    return g

# original tunes (D major). carousel waltz: 3/4
CAR_PROG = [(38, [66, 69, 74]), (38, [66, 69, 74]), (43, [67, 71, 74]), (45, [67, 69, 73]), (38, [66, 69, 74]), (35, [66, 71, 74]), (45, [67, 69, 73]), (38, [66, 69, 74])]
CAR_MEL = [(0, 74, 1), (1, 78, 0.5), (1.5, 81, 0.5), (2, 79, 1), (3, 78, 1), (4, 76, 0.5), (4.5, 78, 0.5), (5, 74, 1),
           (6, 71, 1), (7, 74, 1), (8, 76, 1), (9, 79, 0.5), (9.5, 78, 0.5), (10, 76, 1), (11, 76, 1), (12, 81, 1), (13, 78, 1),
           (14, 74, 1), (15, 78, 0.5), (15.5, 76, 0.5), (16, 74, 1), (17, 71, 0.5), (17.5, 73, 0.5), (18, 74, 1), (19, 74, 1), (20, 74, 3)]
# music-box ballet waltz (slow, dreamy)
BAL_PROG = [(38, [62, 66, 69]), (43, [62, 67, 71]), (35, [62, 66, 71]), (40, [64, 67, 71]), (45, [61, 67, 69]), (38, [66, 69, 74]), (43, [67, 71, 74]), (45, [64, 69, 73])]
BAL_MEL = [(0, 74, 1.5), (1.5, 76, 0.5), (2, 78, 1), (3, 79, 2), (5, 78, 1), (6, 76, 1.5), (7.5, 74, 0.5), (8, 71, 1), (9, 74, 2), (11, 76, 1),
           (12, 78, 1.5), (13.5, 76, 0.5), (14, 73, 1), (15, 76, 2), (17, 81, 1), (18, 79, 1.5), (19.5, 78, 0.5), (20, 74, 1), (21, 76, 1),
           (22, 78, 1), (23, 79, 1), (24, 78, 1), (25, 76, 0.5), (26, 73, 1), (27, 74, 3)]
def wob(f, d, vel=0.8):
    y = brass(f, d, vel, r_(), "horn", scoop=-45, rel=0.15, fall=-0.8)
    t = np.arange(len(y)) / SR
    return y * (0.78 + 0.22 * np.sin(TAU * 6.2 * t))

# ============================ MUSIC ============================
# A) SPIN 0-36: calliope waltz fast, slide-whistle spin, dead stop on 36
gA = waltz(F(0), F(36) + 0.2, 188, CAR_PROG, CAR_MEL, "cal", 1.0)
cut_after(gA, F(36)); mus += gA
ev(0, "MUSIC A: fast calliope/glock carousel waltz (0-36), DEAD STOP on 36")
M(G.slide_whistle(r_(), [(0, 500), (0.5, 1700), (0.55, 700), (1.1, 2600), (1.2, 400)], 1.2), 0, 0.1, 0, None, "slide-whistle spin up (0-36)")
cut_after(mus, F(36))
# hook tail 36-140: pizzicato tiptoe
tip = [(0, 62), (0.5, 65), (1, 69), (1.5, 65), (2, 62), (3, 57), (3.5, 60), (4, 64), (4.5, 60), (5, 57)]
tb = F(44); k = 0
while tb < F(140):
    for b_, m in tip: M(pluck(m2f(m), 0.5, r_(), 0.3, 0.6), tb + b_ * 0.36, 0.1, 0.4 * np.sin(k + b_))
    M(ubass(m2f(38 if k % 2 == 0 else 45), 0.7, r_(), 0.4), tb, 0.3, 0)
    tb += 6 * 0.36; k += 1
ev(F(44), "MUSIC: pizzicato tiptoe (44-140)")
M(kazoo([(0, 74), (0.13, 74)], 0.15, 0.8, r_()), F(70), 0.2, 0.1, None, "ta-da: two-note kazoo/brass fanfare (70)")
M(brass(m2f(62), 0.18, 0.7, r_(), "horn", scoop=-10), F(70), 0.1, -0.1)
M(kazoo([(0, 81), (0.3, 81)], 0.4, 0.8, r_()), F(70) + 0.16, 0.2, 0.1)
M(brass(m2f(69), 0.4, 0.7, r_(), "horn", scoop=-10), F(70) + 0.16, 0.1, -0.1)
nx = ns(F(142) - F(100)); tx = np.arange(nx) / SR
hum = (np.sin(phase(np.full(nx, 120.0))) + 0.4 * np.sin(phase(np.full(nx, 240.0)) + 1) + 0.15 * np.sin(phase(np.full(nx, 480.0)))) * (0.85 + 0.15 * np.sin(TAU * 7 * tx))
M(hum * np.interp(tx, [0, 0.4, 1.2, tx[-1] - 0.2, tx[-1]], [0, 1, 0.7, 0.7, 0]), F(100), 0.05, 0, None, "x-ray electric hum (100-140)")
# B) EAR 140-421: watery D-major marimba groove
BPROG = [(38, [66, 69, 74]), (35, [66, 71, 74]), (43, [67, 71, 74]), (45, [67, 69, 73])]
BMEL = [(0, 74, 0.5), (0.5, 78, 0.5), (1, 81, 1), (2.5, 79, 0.5), (3, 78, 1), (4, 74, 0.5), (4.5, 76, 0.5), (5, 79, 1), (6.5, 78, 0.5), (7, 76, 1),
        (8, 71, 0.5), (8.5, 74, 0.5), (9, 78, 1), (10.5, 76, 0.5), (11, 74, 1), (12, 81, 0.5), (12.5, 79, 0.5), (13, 78, 0.5), (13.5, 76, 0.5), (14, 74, 2)]
gB = groove(F(140), F(425), 112, BPROG, BMEL, swing=0.1)
mus += gB * env([(0, 0), (F(140), 0), (F(150), 1), (F(250), 1), (F(254), 0.35), (F(268), 0.35), (F(280), 0.8), (F(334), 0.8), (F(356), 0.5), (F(415), 0.5), (F(421), 0), (DUR, 0)])[None, :]
ev(F(140), "MUSIC B: watery D-major marimba/vibes groove (140-421)")
for i, tq in enumerate([158, 196, 240, 300, 336]):
    for j in range(9): M(harp(m2f(62 + [0, 2, 4, 7, 9, 12, 14, 16, 19][j]), 0.5, r_(), 1.6), F(tq) + 0.05 * j, 0.1, -0.5 + 0.12 * j, None, "loop-de-loop harp gliss (158, 196, 240, 300, 336)" if (i == 0 and j == 0) else None)
for i, m in enumerate([74, 78, 81]): M(vibes(m2f(m + 12), 0.5, r_(), 1.0), F(164 + 4 * i), 0.14, -0.4 + 0.4 * i, None, "'1 2 3' ascending marimba plinks (164-172)" if i == 0 else None)
M(glock(m2f(98), 0.6, r_(), 1.0), F(172), 0.1, 0.3, None, "tiny 'tink' for the scale tag (172)")
# C) MISMATCH 421-741: two keys argue (ears Eb vs eyes D), tempo wobble, panic build
L_ = groove(F(433), F(742), 108, tr(BPROG, 1), BMEL, mshift=1, vol=0.8)
R_ = groove(F(433), F(742), 113, BPROG, BMEL, mshift=0, vol=0.8)
gC = warp(np.stack([L_[0] * 1.2 + L_[1] * 0.2 + R_[0] * 0.4, R_[1] * 1.2 + R_[0] * 0.2 + L_[1] * 0.4]), 0.012, 0.45)
mus += gC * env([(0, 0), (F(433), 0), (F(440), 0.5), (F(521), 0.7), (F(668), 1.0), (F(741), 1.2), (DUR, 0)])[None, :]
ev(F(433), "MUSIC C: groove goes lopsided: ears in Eb vs eyes in D, tempo wobble (433-741)")
nr = ns(F(740) - F(668)); tr_ = np.arange(nr) / SR; ur = tr_ / tr_[-1]
fr = 300 * 2 ** (ur * 2.6)
ris = np.sin(phase(fr)) + 0.5 * np.sin(phase(fr * 1.5)) + 0.3 * hp(rng(5).standard_normal(nr), 2000) * ur
M(ris * ur ** 2 * (0.6 + 0.4 * np.sin(TAU * (4 + 10 * ur) * tr_)), F(668), 0.05, 0, None, "rising tension riser to 740 (668-740)")
for i in range(8): M(timpani(m2f(38 if i % 2 == 0 else 39), 0.6, r_(), 0.5), F(668) + i * 0.4 - 0.002 * i * i, 0.05)

# ============================ SFX (pre-741) ============================
for i, tq in enumerate(range(2, 36, 14)):
    S(G.squeak(r_(), 900, 1500, 0.22, 0.4, 31), F(tq), 0.12, 0.5 * (-1) ** i, "looping office-chair squeak per turn (~14 fr)" if i == 0 else None)
    S(G.creak(0.25, r_(), 150, 260), F(tq), 0.1, 0)
for i, tq in enumerate(range(5, 36, 14)):
    S(orbit(G.whoosh(0.5, r_(), 0.25, 400, 3000, 0.9, 0.2, 0.2), 1.0, np.pi * i), F(tq), 0.2, 0, "whoosh-by per turn (doppler)" if i == 0 else None)
S(G.wheee(r_(), 600, 0.8), F(1), 0.2, 0.3, "BEAN's 'wheee' (synth)")
for i, tq in enumerate(range(16, 36, 2)): S(G.tick(r_(), 3200, 0.004, 0.4), F(tq), 0.08, -0.3, "tally counter tik per number (16-36)" if i == 0 else None)
H(ding(r_(), m2f(93), 1.0, 1.0), F(36), 0.3, 0.2, "'10!' tally bell (36)")
H(add(G.squeak(r_(), 2600, 1700, 0.28, 0.8, 90), 0.5 * hp(mono(G.whoosh(0.28, r_(), 0.05, 1200, 6000, 0.9, 0.1, 0.1)), 1500)), F(36), 0.3, 0, "DEAD STOP: tyre-screech 'SKRRT' (36)")
S(G.creak(0.6, r_(), 100, 150), F(36) + 0.1, 0.25, 0, "chair creak (36)")
S(G.creak(0.5, r_(), 90, 130), F(52), 0.18, 0.1, "one creak as the chair rocks (52)")
S(G.zap(r_(), 0.4), F(100), 0.22, 0, "x-ray 'bzzzt' opens (100-112)")
S(G.xray_vwoom(r_(), 0.9), F(103), 0.2, 0)
S(G.whoosh(F(152) - F(118), r_(), 0.6, 250, 3500, 0.9, 0.3, 0.3), F(118), 0.25, 0, "whoosh INTO the circle (118-152)")
for tq in (136, 146, 156, 176, 204): S(G.drip(r_(), 700 + 60 * (tq % 5)), F(tq), 0.14, -0.4 + 0.1 * (tq % 7), "cave drips (136-204)" if tq == 136 else None)
S(G.clink(r_(), 1800, 0.5), F(150), 0.1, 0.2, "glossy tube ringing (150)")
S(G.bubbles(F(236) - F(191), r_(), 22, 300, 2200), F(191), 0.12, -0.2, "soft bubbling, the lazy fluid (191-236)")
for i, b0 in enumerate([760, 820, 700, 880]): S(G.tiny_hey(r_(), b0 * 1.3), F(223) + 0.06 * i, 0.12, -0.4 + 0.27 * i, "hair-tufts' tiny chorus 'hiii!' (223)" if i == 0 else None)
H(G.big_boom(r_()), F(254), 0.5, 0, "Spin: big rumbling LURCH (254)")
S(G.creak(1.4, r_(), 35, 90, scale=1.2), F(254), 0.25, 0, "cavern creak (254)")
S(G.rumble(1.2, r_(), False), F(256), 0.2, 0)
S(sweep_pan(G.whoosh(F(310) - F(270), r_(), 0.5, 200, 1800, 1.0, 0.3, 0.3), -0.9, 0.9), F(270), 0.3, 0, "slosh wave rushing the wrong way, L->R (270-310)")
for i, tq in enumerate([276, 288, 296, 304, 312, 320]): S(G.splash_big(r_()), F(tq), 0.12, -0.6 + 0.24 * i, "splashy sloshes (276-320)" if i == 0 else None)
for i, tq in enumerate([315, 322, 329]): S(G.boing(r_(), 190 + 40 * i, 0.7), F(tq), 0.14, 0.5 * (-1) ** i, "rubbery boing bends (315-339)" if i == 0 else None)
for i, tq in enumerate([326, 336]): S(G.wheee(r_(), 900 + 120 * i, 0.4), F(tq), 0.07, 0.5 * (-1) ** i)
S(G.slide_whistle(r_(), [(0, 400), (0.7, 900), (1.4, 2800), (F(22), 3800)], F(22)) * np.linspace(0.3, 1, ns(F(22))), F(334), 0.12, 0.6, "signal 'pew' riser up the nerve (334-356)")
S(G.zap(r_(), 0.3), F(354), 0.16, 0.5)
for i, tq in enumerate(np.arange(358, 400, 5)): S(G.switch_click(r_()), F(tq) + 0.017 * (i % 3), 0.08, -0.7 + 0.3 * (i % 5), "relays clicking in HQ (358-400)" if i == 0 else None)
for i, (m, d) in enumerate([(81, 0.5), (74, 0.9)]): S(bp(ding(r_(), m2f(m), 1.0, d + 0.4), 500, 4500, 2), F(380) + 0.28 * i, 0.12, 0, "PA 'ding-dong' (380)" if i == 0 else None)
fan = add(*[np.pad(bp(brass(m2f(m), d, 0.8, r_(), "horn", scoop=-5), 600, 3500, 2), (ns(t), 0)) for m, d, t in [(74, 0.18, 0), (74, 0.18, 0.2), (81, 0.5, 0.4)]])
S(fan, F(386), 0.12, 0, "megaphone-filtered fanfare 'WE'RE TURNING' (386)")
S(G.rattle(0.9, r_(), 28, None, False) * np.linspace(0.3, 1, ns(0.9)), F(390), 0.15, 0.6, "spin-o-meter needle ratchet (390-400)")
H(add(G.squeak(r_(), 1700, 300, 0.45, 0.8, 55), 0.4 * G.creak(0.4, r_(), 200, 120)), F(433), 0.3, 0, "record-stop / brake screech, EYES halt (433)")
S(G.slide_whistle(r_(), [(0, 1500), (0.5, 600)], 0.5) * 0.7, F(440), 0.12, 0.2, "operator's relieved 'phew' (440)")
S(G.whoosh(F(476) - F(450), r_(), 0.4, 200, 3000, 0.9, 0.3, 0.3), F(450), 0.25, 0, "falling whoosh down the nerve (450-476)")
S(G.slide_whistle(r_(), [(0, 1800), (0.87, 300)], 0.87), F(450), 0.05, 0.4)
S(G.knock(r_(), 1.0), F(520), 0.3, -0.3, "receiver 'clack' (520-528)")
S(G.clink(r_(), 900, 0.2), F(526), 0.1, -0.3)
S(squawk(7, 760, F(592) - F(557)), F(557), 0.3, -0.5, "tiny frantic phone squawk 'STILL SPINNING' (557-592)")
S(G.rattle(F(592) - F(557), r_(), 22), F(557), 0.1, 0.4, "spinning ratchet (557-592)")
S(G.slide_whistle(r_(), [(0, 500), (1.0, 3000)], 1.0) * np.linspace(0.2, 1, ns(1.0)), F(584), 0.08, 0.5, "rising zap up the nerve (584-616)")
S(G.zap(r_(), 0.4), F(614), 0.1, 0.5)
S(squawk(5, 400, F(662) - F(629), 300, 1800), F(629), 0.35, 0.5, "second, lower, stubborn squawk 'NO WE'RE NOT' (629-662)")
S(squawk(5, 780, F(650) - F(629), 700, 3200), F(629), 0.2, -0.5)
tq = 668.0; k = 0
while tq < 739:
    S(G.buzzer(r_(), 0.18, 110 + 7 * (k % 3)), F(tq), 0.12 + 0.002 * (tq - 668), 0.7 * (-1) ** k, "alarm buzzers + panel lamp blips speed up (668-740)" if k == 0 else None)
    S(G.blip(1900 + 200 * (k % 4), 1900 + 200 * (k % 4), 0.04, 0.5, 0, 0.1), F(tq) + 0.07, 0.07, -0.6 * (-1) ** k)
    tq += max(2.2, 9 - 0.11 * (tq - 668)); k += 1
S(G.phone_ring(r_(), 2.4, 440, 480, 0.4, 0.15), F(672), 0.1, -0.6, "both phones ringing (672-740)")
S(G.phone_ring(r_(), 2.4, 520, 600, 0.3, 0.2), F(676), 0.1, 0.6)
S(G.phone_ring(r_(), 2.4, 440, 480, 0.4, 0.15), F(712), 0.12, -0.6)
S(G.phone_ring(r_(), 1.6, 520, 600, 0.25, 0.1), F(716), 0.12, 0.6)
S(G.rattle(F(740) - F(690), r_(), 30) * np.linspace(0.3, 1, ns(F(740) - F(690))), F(690), 0.2, 0, "the needle rattling (690-740)")

# ============================ AMBIENCE (pre-741) ============================
room = bus(); place(room, G.room_tone(F(112), r_()), 0, 0.6)
for i, tq in enumerate(np.arange(0.3, F(100), 0.7)): place(room, pan(lp(G.clock_tick(r_(), i % 2 == 1), 4000), -0.6), tq, 0.1)
amb += room * env([(0, 0), (F(38), 0), (F(44), 1), (F(98), 1), (F(112), 0), (DUR, 0)])[None, :]
ev(F(40), "AMB: room tone + clock tick (40-100)")
wet = bus(); place(wet, G.water_bed(F(430) - F(100) + 1, r_(), 1.0, 0.9), F(100) - 0.5, 0.6)
place(wet, G.bubbles(F(430) - F(100), r_(), 8, 300, 2500), F(100), 0.25)
amb += wet * env([(0, 0), (F(100), 0), (F(112), 0.3), (F(126), 0.4), (F(152), 1), (F(254), 1), (F(262), 1.3), (F(340), 1.0), (F(356), 0.3), (F(424), 0.2), (F(440), 0.0), (DUR, 0)])[None, :]
ev(F(100), "AMB: sloshing underwater swirl loop, grows to a watery cavern (100-440)")
sw_b = bus(); place(sw_b, sweep_pan(lp(mono(G.water_bed(F(521) - F(479) + 1, r_(), 0.8, 1.6)), 2500), 0.9, -0.9), F(479), 0.5)
amb += sw_b * env([(0, 0), (F(478), 0), (F(486), 1), (F(512), 1), (F(524), 0), (DUR, 0)])[None, :]
ev(F(479), "AMB: the swirl returns, panning R->L, seasick (479-521)")
hq = bus(); place(hq, G.control_hum(F(742) - F(350), r_()), F(350), 0.5)
amb += hq * env([(0, 0), (F(350), 0), (F(362), 0.8), (F(421), 0.8), (F(436), 0.4), (F(668), 0.8), (F(741), 1.3), (DUR, 0)])[None, :]
ev(F(356), "AMB: HQ switchboard hum (356-741)")

# ============================ THE HARD CUT 741 ============================
for b_ in (mus, sfx, hit, amb): cut_after(b_, F(741))
ev(F(741), "HARD CUT 741: everything silenced")
for i, (m, d, tq) in enumerate([(65, 0.25, 742), (62, 0.25, 742.5), (58, 0.25, 743), (55, 1.1, 743.4)]):
    H(wob(m2f(m), d, 0.8), F(tq), 0.5, -0.3 + 0.2 * i, "woozy wobbly 'WHOA' brass sting (742)" if i == 0 else None)
gW = warp(waltz(F(748), F(820), 132, CAR_PROG, CAR_MEL, "cal", 0.7), 0.014, 0.7)
mus += gW * env([(0, 0), (F(746), 0), (F(752), 0.8), (F(790), 0.8), (F(812), 0.0), (DUR, 0)])[None, :]
ev(F(748), "MUSIC: warbling detuned carousel (748-815)")
S(widen(mono(G.bird_chirps(F(790) - F(748), r_(), 1.3, "sparrow")), r_(), 11, 0.8), F(748), 0.12, 0, "cartoon birdies tweeting (748-790)")
S(orbit(G.whoosh(F(812) - F(745), r_(), 0.5, 200, 1800, 1.0, 0.5, 0.2), 2.2), F(745), 0.2, 0, "slow swirling whoosh orbiting L<->R: the room spinning (745-812)")
# SPIN WIPE 1 790-834, 817 THE TURN
nv = ns(F(817) - F(790))
vort = G.whirr(F(817) - F(790), r_(), 90, 500)[:nv] * np.linspace(0.2, 1, nv)
S(sweep_pan(vort + 0.8 * mono(G.whoosh(F(817) - F(790), r_(), 0.85, 300, 4500, 0.9, 0.1, 0.2))[:nv], -0.8, 0.8), F(790), 0.35, 0, "SPIN WIPE 1: rising vortex whoosh (790-817)")
for i, m in enumerate([62, 66, 69, 74]): M(celesta(m2f(m + 12), 0.7, r_(), 2.5), F(817) + 0.008 * i, 0.16, -0.2 + 0.15 * i, None, "soft celesta chord resolves the wipe (817)" if i == 0 else None)
H(bp(mono(G.whoosh(0.9, r_(), 0.1, 2000, 9000, 0.9, 0.7, 0.4)), 800, 8000, 1), F(816), 0.12, 0, "LIGHT-CHANGE sting: shimmering rise + glitter (817)")
for i, m in enumerate([86, 90, 93, 98]): H(glock(m2f(m), 0.7, r_(), 1.5), F(817) + 0.06 * i, 0.12, -0.5 + 0.35 * i)
gD = waltz(F(821), F(1131), 88, BAL_PROG, BAL_MEL, "box", 1.1)
gD = gD * env([(0, 0), (F(819), 0), (F(826), 1), (F(1128), 1), (F(1131), 0), (DUR, 0)])[None, :]
gD = muffle(gD, [(0, 20000), (F(1034), 20000), (F(1072), 650), (F(1124), 650), (F(1130), 3000), (99, 3000)]) * env([(0, 1), (F(1036), 1), (F(1072), 0.6), (DUR, 0.6)])[None, :]
mus += gD
ev(F(821), "MUSIC D: music-box BALLET waltz (celesta+pad+strings), D major (821-1060); muffled 1036-1072; calm lounge to 1128")
hz = bus(); place(hz, widen(hp(colored(ns(F(1060) - F(817)), r_(), 0.2), 5500) * 0.05, r_(), 9, 0.7), F(817))
amb += hz * env([(0, 0), (F(817), 0), (F(830), 1), (F(1040), 1), (F(1060), 0), (DUR, 0)])[None, :]
ev(F(817), "AMB: theatre hush + faint haze-machine hiss (817-1060)")
for j in range(12): M(harp(m2f(62 + [0, 2, 4, 6, 7, 9, 11, 12, 14, 16, 18, 19][j]), 0.5, r_(), 1.8), F(853) + 0.06 * j, 0.1, -0.5 + 0.09 * j, None, "gentle harp gliss, en pointe (853-876)" if j == 0 else None)
for i, tq in enumerate([878, 888, 898, 908]):
    S(orbit(G.whoosh(0.5, r_(), 0.3, 500, 3500, 0.8, 0.2, 0.3), 0.5, np.pi * (i % 2)), F(tq), 0.14, 0, "soft whoosh-turn per pirouette + head-spot 'whip' (878-908)" if i == 0 else None)
    S(G.wire_whip(r_(), 0.06), F(tq) + 0.34, 0.08, 0.3)
M(glock(m2f(79), 0.5, r_(), 2.5), F(884), 0.1, -0.3, None, "flown sun: warm bell (884)")
M(modal(2.5, [(m2f(67), 1, 1.5), (m2f(67) * 2.01, 0.3, 1.0)], r_()) * 0.5, F(884), 0.1, -0.3)
M(glock(m2f(91), 0.5, r_(), 2.5), F(906), 0.09, 0.3, None, "moon: cool bell (906)")
S(G.creak(F(916) - F(880), r_(), 40, 90, scale=0.7), F(880), 0.1, 0.4, "creaky pulley (880-916)")
H(cymbal(0.4, r_(), 2.2, 0.8), F(918), 0.2, 0, "perfect finish: soft cymbal swell (918)")
S(ding(r_(), m2f(96), 0.8, 0.9), F(919), 0.12, 0.2, "tiny graceful 'ta-da' ding (918)")
S(G.bird_chirps(0.8, r_(), 3.0, "sparrow"), F(928), 0.2, -0.3, "lonely birdie: two tweets (928-940)")
S(G.bird_chirps(0.8, r_(), 3.0, "sparrow"), F(938), 0.2, -0.3)
S(G.wire_whip(r_(), 0.12), F(950), 0.18, 0.2, "swat 'flick' (950)")
S(add(G.zap(r_(), 0.2) * 0.4, G.slide_whistle(r_(), [(0, 2800), (0.25, 600)], 0.25)), F(951), 0.1, 0.5, "tiny 'pew' as the birdie is swatted (951)")
for i, tq in enumerate(np.arange(970, 996, 2.5)): S(G.page(r_(), 0.6), F(tq), 0.12, -0.6 + 0.12 * i, "calendar pages flutter (970-996)" if i == 0 else None)
S(G.creak(F(996) - F(975), r_(), 45, 80, scale=0.8), F(975), 0.14, 0, "lightbox descends: pulley creak (975-995)")
H(G.clank(r_(), 300, 1.0), F(995), 0.2, 0, "'clunk' on landing (995)")
S(mono(G.office_hum(F(1040) - F(996), r_())), F(996), 0.05, 0, "fluorescent flicker-hum (996-1040)")
for tq in (997, 999, 1002, 1008, 1024): S(G.tick(r_(), 6000, 0.002, 0.5), F(tq), 0.08, 0.3)
S(lp(G.hose_squish(r_(), 0.5), 5000), F(998), 0.2, 0, "deflating balloon 'pfffff' (998-1012)")
S(G.slide_whistle(r_(), [(0, 2400), (0.5, 500)], 0.5), F(1000), 0.1, 0.2, "descending slide whistle (998-1012)")
for tq in (1011, 1023, 1035, 1047): S(G.bloop(300, 520, 0.14, 0.7, 0.07), F(tq), 0.15, 0.3, "THIS-BIT arrow 'boop' (1011-1050)" if tq == 1011 else None)
S(G.whoosh(F(1072) - F(1036), r_(), 0.6, 200, 3000, 0.9, 0.35, 0.3), F(1036), 0.22, 0, "whoosh into the scan; waltz muffles (1036-1072)")
cm = bus(); place(cm, G.room_tone(F(1128) - F(1060) + 1, r_(), 0.8), F(1060), 0.6); place(cm, G.control_hum(F(1128) - F(1060), r_()), F(1060), 0.15)
amb += cm * env([(0, 0), (F(1060), 0), (F(1074), 1), (F(1128), 1), (F(1136), 0), (DUR, 0)])[None, :]
ev(F(1060), "AMB: calm HQ lounge room tone (1060-1128)")
S(add(G.rubber_snap(r_()) * 0.7, 0.5 * G.switch_click(r_())), F(1073), 0.28, 0.5, "PHONE LINE UNPLUG: plug pops out of the jack + cord thwip (1073)")
S(G.scrape(r_(), 0.3) * 0.5, F(1072), 0.1, 0.5)
S(G.rattle(0.6, r_(), 14, np.linspace(1, 0, ns(0.6)), True), F(1075), 0.08, 0.5, "unplugged cable dangles and swings (1075)")
S(G.mug_clink(r_()), F(1078), 0.18, -0.4, "teacup clink (1078)")
S(G.gulp(r_(), 0.4), F(1088), 0.1, -0.2, "a sip (1076-1092)")
S(lp(squawk(3, 650, 0.9, 500, 2500), 2200), F(1096), 0.1, 0.5, "off-hook phone's tiny muffled squawk, ignored (1096)")
S(lp(squawk(2, 600, 0.6, 500, 2200), 1800), F(1104), 0.07, 0.5)
for i in range(2): S(lp(G.knock(r_(), 0.6), 900), F(1113) + 0.1 * i, 0.2, 0.3, "earmuff tap 'thup-thup' (1113)" if i == 0 else None)
S(G.squeak(r_(), 800, 1700, 0.5, 0.4, 20), F(1112), 0.12, 0.3, "chair squeak spinning up (1112-1128)")
for i, tq in enumerate([1118, 1123]): S(G.squeak(r_(), 900, 1400, 0.18, 0.4, 31), F(tq), 0.1, 0.4 * (-1) ** i)
nvv = ns(F(1140) - F(1112))
S(sweep_pan(G.whirr(F(1140) - F(1112), r_(), 80, 450)[:nvv] * np.linspace(0.2, 1, nvv) + 0.7 * mono(G.whoosh(F(1140) - F(1112), r_(), 0.75, 300, 4500, 0.9, 0.1, 0.2))[:nvv], -0.8, 0.8), F(1112), 0.3, 0, "SPIN WIPE 2: vortex whoosh (1112-1144)")
for i, tq in enumerate([1128, 1131, 1134]):
    M(ubass(m2f(38), 0.8, r_(), 0.3) if i == 0 else organ([m2f(m) for m in [66, 69, 74]], 0.07, 0.5, r_(), 0.005, 0.03), F(tq), 0.4 if i == 0 else 0.1, 0.1 * i)
    M(glock(m2f(74 + 4 * i), 0.6, r_(), 0.3), F(tq), 0.07, 0.3)
    S(G.squeak(r_(), 1000, 1500, 0.1, 0.4, 31), F(tq), 0.08, 0.3 * (-1) ** i, "carousel waltz once more + chair squeak per turn (1128-1138)" if i == 0 else None)
cut_after(mus, F(1138))
H(G.squeak(r_(), 2600, 1700, 0.25, 0.8, 90), F(1138), 0.28, 0, "DEAD STOP: screech (1138)")
H(ding(r_(), m2f(91), 1.0, 0.9), F(1138) + 0.12, 0.25, 0.2, "smug 'ding' (1138)")
nt = ns(F(1151) - F(1143)); tf = np.arange(nt) / SR; ut = tf / tf[-1]
fall = np.sin(phase(430 - 300 * ut ** 1.2)) * (0.5 + 0.5 * np.sin(TAU * 3 * tf)) * 0.5 + mono(G.creak(F(1151) - F(1143), r_(), 140, 90))[:nt] * 0.5
S(fall * np.interp(ut, [0, 0.1, 1], [0, 1, 0.8]), F(1143), 0.12, 0, "slow creaky falling 'whooo' (1143-1151)")
H(add(G.thump(r_(), 110, 38, 1.0, 0.5, 0.09), 0.4 * mono(G.flump(r_()))), F(1151), 0.8, 0, "THUD: soft body-on-rug thump (1151)")
S(G.powder_puff(r_()), F(1151) + 0.02, 0.2, 0, "dust puff (1151)")
S(G.rattle(0.21, r_(), 40, np.linspace(1, 0, ns(0.21)), True), F(1152), 0.05, 0.6, "chair caster rolling away (1152)")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.4, 13, hf=1.6); IR_HALL = make_ir(1.6, 55, hf=1.0)
rev_in = bus(); rev_in[:, ns(F(817)):ns(F(1128))] = gD[:, ns(F(817)):ns(F(1128))]
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N] + 0.12 * convolve_st(rev_in, IR_HALL)[:, :N]
sfx = sfx + 0.1 * convolve_st(sfx, IR_ROOM)[:, :N]
amb = amb + 0.06 * convolve_st(amb, IR_ROOM)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb = trim(mus), trim(sfx), trim(hit), trim(amb)
for b_ in (mus, sfx, amb): b_[:, ns(F(741)):ns(F(745))] = 0.0   # reverb tails must not cross the 741 hard cut

# ============================ MIX ============================
vx, _ = read_wav(os.path.join(ROOT, "voice", "voice.wav"))
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -16.0)); SFX_T = float(os.environ.get("SFX_T", -21.5))
HIT_T = float(os.environ.get("HIT_T", -10.5)); AMB_T = float(os.environ.get("AMB_T", -30.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-9.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-4.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-3.0 * duck) / 20)
raw = hp(v + m + s + hm + a, 25)
def limit(x): return limiter(x, -1.35, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(12):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
# the last sting must be finished: gentle fade on the final 0.12 s only
tail_n = ns(0.12); mix[:, -tail_n:] *= np.linspace(1, 0, tail_n)[None, :] ** 2
mix = fades(mix, 0.002, 0.01)
assert mix.shape[1] == N
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.01), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
print("last-sting tail: peak after 38.52 s", round(20 * np.log10(np.abs(mix[:, ns(38.3):]).max() + 1e-12), 1), "dBFS; final 120 ms peak", round(20 * np.log10(np.abs(mix[:, -tail_n:]).max() + 1e-12), 1))
for ch in (0, 1):
    d = np.abs(np.diff(mix[ch])); print("ch", ch, "max sample step", round(float(d.max()), 3), "at", round(int(d.argmax()) / SR, 3))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
