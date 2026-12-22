# Sound for "Cheese" (SAY CHEESE 10 TIMES: IT BREAKS), Bean Stories: 840 frames @ 30 fps, 1344000 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice cloning, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture: `node ~/remotion-demo/out/cheese/cues.mjs` (beats, reps, cells, letters, goat, noises, per-frame tables) + ../voice/words.json.
# Everything is built on a CIRCULAR time line (839 -> 0). mix.wav is replaced only when every check passes.
import json, os, subprocess, sys, tempfile
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase,
                 shape, make_ir, convolve_st, true_peak, momentary, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, celesta, musicbox, fm_bell, dkick, dclap, ohat)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, ubass

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CUES = os.environ.get("CUES_MJS", "/home/user/remotion-demo/out/cheese/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "cues.mjs")
with tempfile.TemporaryDirectory() as td:
    subprocess.run(["node", CUES, os.path.join(td, "c.json")], check=True, stdout=subprocess.DEVNULL)
    C = json.load(open(os.path.join(td, "c.json")))
VOICE = os.environ.get("VOICE_DIR", "/home/user/cheese-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF = 30, C["total"], C["samples"], C["beats"], C["words"]
assert (TOTAL, N, C["beatsN"], SR) == (840, 1344000, 64, 48000)
FRESH, CHEW, GOAT_IN = (np.array(C["frames"][k], float) for k in ("fresh", "chew", "goatIn"))
R = np.random.default_rng(20261223); r_ = lambda: rng(int(R.integers(1 << 30)))
SPF = N / TOTAL
def F(f): return f * SPF / SR                       # frame -> s
def Bt(b): return b * N / 64 / SR                   # beat -> s
def Bf(b): return b * TOTAL / 64                    # beat -> frame
TIME = np.arange(N) / SR; FR = np.arange(N) / SPF   # sample -> frame
def envf(pts): return np.interp(FR, [p[0] for p in pts], [p[1] for p in pts])
def bus(): return np.zeros((2, N))
def P(buf, x, t, g=1.0, p=0.0):                     # circular placement
    x = pan(x, p) if np.ndim(x) == 1 else x
    i = np.arange(x.shape[1]) + ns(t)
    if i[0] >= 0 and i[-1] < N: buf[:, i[0]:i[-1] + 1] += g * x
    else: np.add.at(buf, (slice(None), i % N), g * x)
PAD = 2 * SR
def circ(fn, x):                                    # run a filter / reverb on the circular signal
    return fn(np.concatenate([x[:, -PAD:], x, x[:, :PAD]], axis=1))[:, PAD:PAD + N]
def shape2(x, g, nper=1024, hop=256): return np.stack([shape(c, g, nper, hop) for c in x])
def add(*xs):
    y = np.zeros(max(len(x) for x in xs))
    for x in xs: y[:len(x)] += x
    return y
def at(x, d): return np.concatenate([np.zeros(ns(d)), x])
def woosh(d, pk, lo, hi, w=0.8): return nrm(G.whoosh(d, r_(), pk, lo, hi, w, d * 0.25, 0.2))
EV = []
def ev(f, n): EV.append((f, n))
sfx, amb, mus, mus2 = bus(), bus(), bus(), bus()     # mus = the groove, mus2 = the cave / dream music
def S(x, f, g, p=0.0, name=None, buf=None):          # x normalised to peak 1, g = peak gain
    P(sfx if buf is None else buf, x / (np.abs(x).max() + 1e-12), F(f), g, p)
    if name: ev(f, name)
def lpg(cf): return lambda T, Fq: 1 / np.sqrt(1 + (Fq[:, None] / np.maximum(cf(T)[None, :], 40)) ** 4)
def glide(f0, f1, d, tau, harm=((1, 1.0), (2, 0.25), (3, 0.08))):   # a round tone that sags from f0 to f1
    t = tt(d); f = f1 * (f0 / f1) ** np.exp(-t / tau); ph = phase(f)
    return fades(sum(a * np.sin(k * ph) for k, a in harm) * np.exp(-t / (d * 0.38)) * (1 - np.exp(-t / 0.004)), 0.001, 0.08)

# ============================ THE ALPINE GROOVE (original): G major, 137.14 BPM, beats 53 -> 61 and 63.25 -> 7.7 over the loop ============================
CH = {"G": (43, [62, 67, 71]), "C": (48, [64, 67, 72]), "D": (50, [62, 66, 69]), "Em": (40, [64, 67, 71]), "D7": (38, [60, 66, 69])}
def chord_at(b):
    b %= 64
    for a, c in ((63, "D7"), (60, "G"), (58, "D"), (56, "C"), (55, "D"), (54, "C"), (52, "G"), (6, "D7"), (4, "C"), (2, "Em"), (0, "G")):
        if b >= a: return CH[c]
MOTIF = (79, 86, 83)                                 # THE CHEESE MOTIF: up a fifth, down a third (three sixteenths)
def snap16(f):                                       # a word frame -> the next sixteenth of the groove (-0.6 .. +2.7 frames)
    return np.ceil((f - 0.6) / Bf(0.25)) * 0.25
REP_B = [snap16(q["f"]) for q in C["reps"]]; BACK_B = [snap16(WF[k]) for k in ("cheese7", "cheese8", "again3")]
FILL = [(0, 83, 1), (0.5, 81, 1), (1.75, 81, 1), (2, 79, 1), (6.5, 76, 2), (7, 74, 2), (7.5, 73, 2),        # hook (thins out by itself)
        (54, 81, 1), (54.25, 84, 1), (56, 91, 3), (56.75, 88, 1), (57, 84, 2), (57.5, 81, 2), (58, 86, 2), (58.5, 83, 1), (58.75, 81, 1), (59, 78, 2), (59.5, 81, 2),
        (60, 79, 1), (60.25, 86, 1), (60.5, 83, 2), (63.25, 74, 1), (63.5, 76, 1), (63.75, 78, 1)]
MEL = []                                             # (beat, midi, length in 16ths, kind, rep k)
for k, b in enumerate(REP_B):
    seq = MOTIF if k < 3 else (79, 86, 82) if k == 3 else (79, 85)      # broken: a wrong last note, then it does not even finish
    MEL += [(b + 0.25 * i * (1 if k < 4 else 1.3), m, 1 if i < len(seq) - 1 else 3, "M", k) for i, m in enumerate(seq)]
for j, b in enumerate(BACK_B): MEL += [(b + 0.25 * i, m, 1 if i < 2 else 3, "M", 0) for i, m in enumerate(MOTIF)]
mb = [(b, b + 0.7) for b in REP_B + BACK_B]
MEL += [(b, m, n, "F", 0) for b, m, n in FILL if not any(a - 0.2 <= b <= e for a, e in mb)]; MEL.sort()
def cents_at(b):                                     # how far everything has sagged
    f = Bf(b % 64); return 0.0 if f > 200 else float(np.interp(f, [q["f"] for q in C["reps"]], [q["cents"] for q in C["reps"]]))
def reed(f, d, r, v=1.0):                            # accordion-like: two musette reeds, never vowel-like (no formants)
    t = tt(d); y = 0
    for c in (-7, 6): ph = phase(np.full(len(t), f * 2 ** (c / 1200))) + r.uniform(0, 6); y = y + sum(np.sin(k * ph + r.uniform(0, 6)) / k ** 1.15 / (1 + (k * f / 2600) ** 2) for k in range(1, 13))
    return fades(y * v * (1 - np.exp(-t / 0.012)), 0.002, 0.03)
STOP_F = BT["stop"]
def tune():
    k_, d_, b_, g_, l_ = (bus() for _ in range(5))
    beats = [b for b in range(53, 61)] + [63] + list(range(0, 9))
    for b in beats:
        fr = FRESH[int(Bf(b)) % TOTAL] if b < 50 else 1.0; c = cents_at(b) / 100; ro, up = chord_at(b); ro = ro - 12 if ro > 47 else ro
        if b == 63: P(d_, dclap(r_()), Bt(63.75), 0.3)
        if b != 63:
            P(k_, dkick(r_()), Bt(b), 0.5); P(b_, ubass(m2f(ro + c), 0.9, r_(), 0.42), Bt(b), 0.85)
            P(b_, ubass(m2f(ro + (7 if b % 2 else 12) + c), 0.6, r_(), 0.25), Bt(b + 0.75), 0.5)
        if b % 2 and b != 63 and not 6 < b < 9: P(d_, widen(dclap(r_()), r_(), 9, 0.6), Bt(b), 0.42)
        for s in ((0.5,) if b == 63 else (0, 0.25, 0.5, 0.75)): P(d_, G.hat(r_(), 1.0, 0.05, 0.010), Bt(b + s), (0.10 if s in (0, 0.5) else 0.05), 0.25)
        for h, v in ((0.5, 1.0),) if b < 50 else ((0.5, 1.0), (0.75, 0.55)):   # the "pah"
            for j, m in enumerate(up):
                P(g_, reed(m2f(m + c), 0.13, r_(), v), Bt(b + h), 0.055, 0.35 + 0.1 * j); P(g_, pluck(m2f(m + 12 + c), 0.8 * v, r_(), 0.4, 0.6), Bt(b + h) + 0.004 * j, 0.10, -0.45 + 0.1 * j)
        if b >= 53 and b < 63: P(d_, G.woodblock(r_(), 1040 if b % 2 else 780, 1.0, 0.1), Bt(b + 0.75), 0.06, -0.45)
    for a, e in ((53, 54), (54, 55), (55, 56), (56, 58), (58, 60), (60, 61), (0, 2), (2, 4), (4, 6), (6, 7.7)):     # a light held accordion
        for m in chord_at(a)[1]: P(g_, reed(m2f(m + cents_at(a) / 100), Bt(e - a) * 0.96, r_()), Bt(a), 0.022, 0.1)
    for b, m, n, kind, k in MEL:
        c = cents_at(b) / 100; d = Bt(n / 4) * 0.95; t = Bt(b); q = m2f(m + c); hero = 53 <= b < 57 or kind == "M" and (b > 50 or k == 0)
        a = 1.0 if kind == "M" else 0.62
        P(l_, nrm(pluck(q, 0.9, r_(), 0.55, 0.75)), t, 0.26 * a, 0.05); P(l_, nrm(reed(q, d, r_())), t, 0.10 * a, -0.12)
        P(l_, glock(q if m > 84 else 2 * q, 0.7, r_(), 0.8), t, 0.11 * a, 0.2)
        if hero: P(l_, nrm(pluck(q / 2, 0.9, r_(), 0.5, 0.7)), t, 0.14, -0.3); P(l_, nrm(celesta(2 * q, 0.6, r_(), 0.9)), t, 0.06, 0.4)
    y = k_ + d_ + b_ + g_ + l_
    y = y + 0.10 * circ(lambda z: convolve_st(z, make_ir(0.8, 41, hf=1.2)), hp(d_ + g_ + l_, 300))
    return np.tanh(1.1 * shelf(y, 3500, 3.0, "high")) / 1.1
T0 = tune(); act = np.concatenate([T0[:, ns(Bt(53)):ns(Bt(61))], T0[:, :ns(Bt(2))]], 1); T0 *= 10 ** ((-14.0 - integrated(act)) / 20)
ev(0, "THE GROOVE: G major alpine pop, 137 BPM"); [ev(Bf(b), f"cheese motif {k + 1} ({C['reps'][k]['cents']} cents)") for k, b in enumerate(REP_B)]
# duller with every repeat (FRESH = the picture's own table; the groove part only)
fr_g = np.where(np.arange(TOTAL) < 200, FRESH, 1.0)
dullf = lambda T: np.interp(T - PAD / SR, np.arange(TOTAL) / FPS, 380 * 50 ** np.clip((fr_g - 0.18) / 0.82, 0, 1) ** 1.45, period=N / SR)
mus = circ(lambda z: shape2(z, lpg(dullf)), T0)
# "wait": the groove TRIPS: 11 frames of tape-stop, then nothing
i0, L_ = ns(F(STOP_F)), ns(F(11)); src = mus[:, :i0 + ns(1.0)]; u = np.arange(L_) / L_; pos = i0 + np.cumsum((1 - u) ** 1.4 * (1 + 0.10 * np.sin(TAU * 3.5 * u)))
trip = np.stack([np.interp(pos, np.arange(src.shape[1]), c) for c in src]) * (1 - u) ** 0.5 * 1.5
mus *= envf([(0, 1), (BT["back"] - 1, 1), (BT["back"], 1.2), (740, 1.2), (752, 1), (TOTAL, 1)])   # the happiest moment
gate = envf([(0, 1), (STOP_F - 0.05, 1), (STOP_F + 0.05, 0), (Bf(BACK_B[0]) - 0.3, 0), (Bf(BACK_B[0]) - 0.1, 1), (BT["laugh"], 1), (BT["laugh"] + 1.6, 0), (BT["loopCut"] - 1.2, 0), (BT["loopCut"] - 1, 1), (TOTAL, 1)])
mus *= gate; mus[:, i0:i0 + L_] += trip; ev(STOP_F, "WAIT: the groove trips (tape stop) and is gone")
S(add(nrm(G.woodblock(r_(), 620, 1.0, 0.1)), at(0.7 * nrm(G.woodblock(r_(), 470, 1.0, 0.1)), 0.07)), STOP_F + 8.5, 0.16, -0.2)
S(thump(r_(), 150, 60, 1.0, 0.25, 0.05), STOP_F + 10.5, 0.2)

# ============================ THE OTHER MUSIC ============================
def bell(m, f, g, p=0.0, d=1.6, bright=1.0): P(mus2, nrm(fm_bell(m2f(m), d, 0.6, 2.0, 1.6 * bright, 0.2, d * 0.45)), F(f), g, p)
def chord_pad(ms, f0, f1, g, warm=900, att=0.4, rel=0.4):
    x = pad([m2f(m) for m in ms], F(f1 - f0) - rel, 0.6, r_(), min(att, F(f1 - f0) * 0.4), rel, warm); P(mus2, x / np.abs(x).max(), F(f0), g)
for f_, m, g_ in ((WF["what"], 55, 0.11), (WF["even"], 58, 0.11), (WF["is"], 61, 0.12)): S(nrm(pluck(m2f(m), 0.8, r_(), 0.5, 0.4)), f_ + 1.5, g_, 0.15, "a puzzled low pizzicato" if m == 55 else None, mus2)
# 205 the turn: the chord MELTS
n = ns(F(BT["cutCave"] - BT["fog0"] + 6)); t = np.arange(n) / SR; u = t / t[-1]; melt = bus()
for i, (a_, b_) in enumerate(((55, 52), (62, 59), (67, 62), (71, 67), (74, 71), (79, 74))):
    y = 0
    for c in (-5, 5): y = y + sum(np.sin(k * phase(m2f(a_ + c / 100 + (b_ - a_) * np.clip((u - 0.12) / 0.6, 0, 1) ** 1.3 + 0.12 * np.sin(TAU * 4.2 * t + i) * u))) / k ** 1.9 for k in (1, 2, 3, 4))
    P(melt, y * np.interp(u, [0, 0.05, 0.6, 0.88, 1], [0, 0.8, 1, 0.9, 0]), F(BT["fog0"]), 0.035, -0.5 + 0.2 * i)
mus2 += melt; ev(BT["fog0"], "THE TURN: the chord melts down into the mist")
mist = widen(bp(colored(n, r_(), 0.8), 300, 1900, 1) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.2, r_(), 13, 0.8); P(sfx, mist / np.abs(mist).max(), F(BT["fog0"]), 0.05)
p0, p1 = C["push"]; S(woosh(F(p1 - p0 + 5), F(p1 - p0 - 1), 260, 2600), p0, 0.15, 0, "the push into the cloud ...")
for i, m in enumerate((64, 67, 71, 74, 78, 79, 83, 86)): P(mus2, G.harp(m2f(m), 0.6, r_(), 1.2), F(p0 + 1.9 * i), 0.05, -0.5 + 0.13 * i)
# 246 the crystal cave
CV = BT["cutCave"]; S(thump(r_(), 90, 40, 1.0, 0.6, 0.16), CV, 0.24, 0, "... THE CRYSTAL CAVE: glass, a deep room", mus2)
for i, m in enumerate((88, 83, 95, 90, 86)): bell(m, CV + 0.7 * i, 0.055, -0.6 + 0.3 * i, 2.0)
CELL_M = [74, 79, 88, 83, 76][:C["cellN"]]                                     # each cell has its own note (left -> right; the top one is the highest)
CELL_P_ = np.linspace(-0.6, 0.6, len(CELL_M))
FL = BT["shine"]; chord_pad((52, 59, 64, 66, 71), CV, 292, 0.085, 1000, 0.15)
for i, m in enumerate((83, 90, 95, 98)): S(celesta(m2f(m), 0.6, r_(), 1.0), FL + 1.6 * i, 0.075, 0.1 + 0.12 * i, "FINE: the proud letter shines" if i == 0 else None)
for b, m in ((19.5, 83), (20.5, 78), (21, 86)): bell(m, Bf(b), 0.03, 0.5 if b % 1 else -0.5, 1.4)
CE = BT["cells"]; chord_pad((48, 55, 59, 64, 67), CE, 336, 0.08, 700, 0.3)
for i, m in enumerate(CELL_M): S(lp(glide(m2f(m - 12), m2f(m - 13.2), 1.0, 0.3), 1600), CE + 2 + 7.5 * i, 0.075, CELL_P_[i], "the tired cells: each note sags a little" if i == 0 else None, mus2)
YW = BT["yawn"]; n = ns(F(20)); u = np.arange(n) / n                           # the yawn is only a slow warm bend, no voice
S(lp(sum(np.sin(k * phase(m2f(67 + 3 * np.sin(np.pi * u ** 0.7) - 5 * u ** 2))) / k ** 2 for k in (1, 2, 3)) * np.sin(np.pi * u) ** 1.2, 1400), YW, 0.055, -0.3, "yawn = a slow bending pad", mus2)
SC, FY = BT["science"], BT["fly0"]
for b in np.arange(np.ceil(SC / Bf(0.5)) * 0.5, snap16(BT["hit1"]), 0.5):       # science: a small curious ostinato
    i = int(round(b * 2)); m = (64, 71, 67, 74, 66, 71, 69, 74)[i % 8]
    P(mus2, nrm(pluck(m2f(m + 12), 0.7, r_(), 0.5, 0.45)), Bt(b), 0.085, -0.35 if i % 2 else 0.35); P(mus2, G.woodblock(r_(), 1500 if i % 2 else 1150, 1.0, 0.06), Bt(b), 0.03, 0.5)
    if i % 2 == 0: P(mus2, ubass(m2f(40 if b < 28 else 45), 0.8, r_(), 0.4), Bt(b), 0.24)
ev(SC, "science: pizzicato + tick ostinato"); chord_pad((52, 59, 64, 67), SC, FY + 4, 0.05, 900); chord_pad((45, 52, 59, 64, 72), FY, BT["hit1"] + 3, 0.07, 1300, 0.5)
S(woosh(F(BT["hit1"] - FY + 4), F(BT["hit1"] - FY - 3), 400, 3800), FY, 0.13, -0.3, "the golden word flies by")
LATE = [1, 3, 0, 4, 2]; hits = [h for h in C["cellHits"] if h[0] < BT["hit3"]]
for j, (hf, s) in enumerate(hits):                                             # LIGHT UP ... again ... and again: weaker and slower
    c = -0.0 - 0.9 * (1 - s) ** 1.0 * 1.6; dull = 9000 * s ** 2.2 + 500
    for i, m in enumerate(CELL_M):
        x = add(nrm(fm_bell(m2f(m + c), 1.3, 0.6, 2.0, 2.2 * s, 0.2, 0.5)), 0.6 * nrm(glock(m2f(m + c), 0.7, r_(), 0.9)), 0.5 * nrm(pluck(m2f(m - 12 + c), 0.9, r_(), 0.6, 0.6)))
        S(lp(x, dull), hf + LATE[i % 5] * 0.9 * (2 - s) * (1 + 1.2 * (1 - s)), 0.105 * s ** 1.2, CELL_P_[i], f"the cells light up #{j + 1} (strength {s})" if i == 0 else None, mus2)
    S(lp(add(nrm(dkick(r_())), 0.6 * nrm(ubass(m2f(36 + 7 * (j % 2) + c), 0.9, r_(), 0.5))), 300 + 3000 * s), hf, 0.2 * s, 0, None, mus2)
    if s > 0.9: S(widen(nrm(cymbal(0.7, r_(), 1.0, 1.2)), r_(), 11, 0.7), hf, 0.035 * s, 0, None, mus2)
H3 = BT["hit3"]; S(woosh(F(24), F(10), 700, 2200), BT["hit2"] - 4, 0.06, 0.3)
chord_pad((48, 55, 59, 64), BT["hit1"], BT["hit2"], 0.07, 1500, 0.05); chord_pad((45, 52, 57, 60), BT["hit2"], H3 + 2, 0.055, 800, 0.1)
n = ns(F(BT["silence"] - H3 - 4)); u = np.arange(n) / n; y = 0                  # the lullaby chord that sinks and closes
for m in (45, 52, 57, 60): y = y + sum(np.sin(k * phase(m2f(m - 2.5 * u ** 1.6))) / k ** 2 for k in (1, 2, 3))
S(lp(y * np.interp(u, [0, 0.08, 0.5, 1], [0, 1, 0.6, 0]), 900), H3, 0.10, 0, "UNTIL: everything sinks", mus2)
for i, f_ in sorted(enumerate(C["cellOut"]), key=lambda q: q[1]):
    d = min(F(BT["silence"] - 1 - f_), 0.9); S(lp(glide(m2f(CELL_M[i] - 1), m2f(CELL_M[i] - 6), d, d * 0.35), 1900), f_, 0.13, CELL_P_[i], f"cell {i} falls asleep: its note sags", mus2)
    S(lp(nrm(thump(r_(), 190, 100, 1.0, 0.12, 0.03)), 600), f_ + 3, 0.07, CELL_P_[i])
S(lp(musicbox(m2f(88), 0.5, r_(), 0.25), 2600), BT["lastEye"], 0.05, 0, "one eye opens ...")
S(add(nrm(lp(thump(r_(), 150, 75, 1.0, 0.22, 0.05), 500)), 0.25 * nrm(G.plip(r_()))), BT["bump"], 0.07, -0.15, "a small soft bump")
S(add(nrm(fm_bell(m2f(86), 0.42, 0.5, 2.0, 1.2, 0.12, 0.16)), 0.4 * nrm(celesta(m2f(86), 0.5, r_(), 0.42))), BT["lookUs"], 0.052, 0.05, "one LONELY note", mus2)
# 518 -> 601: the motif dissolves in noise
CN, AV, NP, LB = BT["cutNoise"], BT["avalanche"], WF["noise"], BT["label"]
b0 = np.ceil(CN / Bf(0.5)) * 0.5; starts = [b for b in np.arange(b0, LB / Bf(1) - 0.8, 1.0)]
for j, b in enumerate(starts):
    q = j / max(1, len(starts) - 1)                                            # 0 = tones, 1 = noise
    for i, m in enumerate(MOTIF):
        f0 = m2f(m - 12 - 1.3 * q * (i == 2)); d = Bt(0.3 if i < 2 else 0.6); t = tt(d); e = np.exp(-t / (d * 0.5)) * (1 - np.exp(-t / 0.004)); w = 1.02 + 0.9 * q
        tone = lp(nrm(pluck(f0, 0.9, r_(), max(d, 0.1), 0.5)), 3500); nz = nrm(bp(r_().standard_normal(len(t)), f0 / w, f0 * w, 1) * e)
        S(add((1 - q) ** 1.5 * tone[:len(t)], (0.35 + 0.65 * q) * nz), Bf(b + 0.25 * i), 0.16, 0.5 - 0.5 * i, "the motif dissolves into noise" if i + j == 0 else None, mus2)
n = ns(F(LB - CN)); u = np.linspace(CN, LB, n); nz = np.stack([colored(n, r_(), 0.7), colored(n, r_(), 0.7)])
fcN = lambda T: np.interp(T, [0, F(AV - CN), F(NP + 6 - CN), F(LB - CN)], [500, 900, 3200, 1500])
nz = shape2(nz, lpg(fcN), 1024, 256); nz = hp(nz, 160); P(mus2, nz / np.abs(nz).max() * np.interp(u, [CN, CN + 3, AV, NP, NP + 9, LB - 5, LB - 0.5, LB], [0, 0.12, 0.25, 0.8, 1, 0.75, 0.55, 0]), F(CN), 0.26)
rum = lp(colored(n, r_(), 1.6), 170) * (0.75 + 0.25 * np.sin(TAU * 9 * np.arange(n) / SR + 2 * np.sin(TAU * 2.3 * np.arange(n) / SR))); rum = nrm(rum)
S(rum * np.interp(u, [CN, AV - 8, AV, NP + 2, NP + 12, LB - 4, LB - 0.3, LB], [0, 0.05, 0.3, 1, 1, 0.6, 0.35, 0]), CN, 0.5, 0, None); ev(AV, "THE AVALANCHE rumbles, its peak on 'noise!'")
rr = r_()
for q in C["lands"]:
    if q["kind"] != "noise": continue
    big = np.clip((q["kick"] - 0.5) / 0.85, 0, 1); x = add(nrm(G.woodblock(rr, 620 - 330 * big + rr.uniform(-60, 60), 1.0, 0.13)), (0.5 + 0.8 * big) * nrm(thump(rr, 210 - 90 * big, 95 - 45 * big, 1.0, 0.16 + 0.2 * big, 0.03 + 0.05 * big)))
    pk = 1.0 if NP - 1 <= q["f"] <= NP + 14 else 0.62
    S(lp(x, 3000), q["f"] - 0.3, (0.12 + 0.2 * big) * pk * rr.uniform(0.8, 1), np.clip(q["x"] / 4, -0.8, 0.8), "nonsense blocks tumble (wood)" if q["f"] < 536 else None)
# 601 the label (cave)
for b in np.arange(np.ceil(LB / Bf(1)), np.floor(BT["breathe"] / Bf(1)) + 0.1, 0.5):
    i = int(round(b * 2)); P(mus2, nrm(pluck(m2f((67, 74, 71, 76)[i % 4]), 0.6, r_(), 0.5, 0.4)), Bt(b), 0.07, 0.3 if i % 2 else -0.3)
    if i % 2 == 0: P(mus2, ubass(m2f(48 if b < 49 else 50), 0.7, r_(), 0.4), Bt(b), 0.18)
chord_pad((48, 55, 62, 64), LB, WF["satiation"] + 2, 0.06, 1000, 0.2); chord_pad((50, 57, 60, 64), WF["satiation"], BT["breathe"] + 3, 0.06, 1000, 0.2)
# 657 a deep breath: a warm calm chord that opens
BR, BK = BT["breathe"], BT["back"]
chord_pad((48, 55, 60, 64, 71), BR, 684, 0.13, 1100, 0.45, 0.5); chord_pad((50, 57, 62, 64, 69), 676, BK + 3, 0.13, 1500, 0.4, 0.15); ev(BR, "A BREAK: one deep breath, a warm calm chord")
n = ns(F(BK - BR)); u = np.arange(n) / n; air_ = bp(colored(n, r_(), 0.8), 250, 1500, 1); wv = np.interp(u, [0, 0.35, 0.5, 0.62, 0.92, 1], [0, 1, 0.12, 0.55, 0.05, 0]); S(widen(nrm(air_ * wv), r_(), 13, 0.8), BR, 0.045)
for i, m in enumerate((67, 71, 74, 76, 79, 83, 86, 88)): P(mus2, G.harp(m2f(m), 0.6, r_(), 1.3), F(BT["open1"] - 8 + 2.1 * i), 0.055 + 0.004 * i, 0.5 - 0.13 * i)
# 694 -> the motif is back WHOLE; every cell answers
S(widen(nrm(cymbal(0.8, r_(), 1.4, 1.3)), r_(), 11, 0.7), Bf(BACK_B[0]), 0.10, 0, "CHEESE IS CHEESE AGAIN: the bright motif, whole", mus)
for hf, s in [h for h in C["cellHits"] if h[0] >= BK]:
    for i, m in enumerate(CELL_M): S(add(nrm(fm_bell(m2f(m), 0.9, 0.6, 2.0, 1.8, 0.2, 0.4)), 0.7 * nrm(glock(m2f(m), 0.7, r_(), 0.9))), hf + LATE[i % 5] * 0.9, 0.09 * s, CELL_P_[i], "the cells spring awake" if i == 0 else None, mus)

# ============================ SFX ============================
def pop(f_, q, g, nm, p=0.0): S(add(nrm(bloop(q, q * 2.6, 0.11, 1.0, 0.03)), 0.5 * nrm(G.plip(r_()))), f_, g, p, nm)
for q in C["reps"]:                                                            # the mountains answer (synthesized, duller and flatter each time)
    for i, f_ in enumerate(q["echo"]): S(lp(glock(m2f(83 + q["cents"] / 100), 0.6, r_(), 0.5), 900 + 3200 * q["fresh"]), f_, (0.07, 0.045)[i % 2], 0.7 if i else 0.45, "echo off the ridge" if q["k"] + i == 0 else None)
for q in C["lands"]:
    if q["kind"] == "letters": S(add(nrm(thump(r_(), 170, 80, 1.0, 0.18, 0.04)), 0.4 * nrm(G.woodblock(r_(), 560, 1.0, 0.08))), q["f"], 0.13 * min(1, q["kick"]), 0, "the letters land" if q["f"] < 30 else None)
# 150: the letters turn to nonsense: a tiny wooden tumble
NS = BT["nonsense"]; rr = r_()
for i in range(11): S(add(nrm(G.woodblock(rr, (980, 760, 1120, 690, 860, 600, 780, 520, 640, 460, 400)[i], 1.0, 0.09)), 0.4 * nrm(thump(rr, 230, 130, 1.0, 0.08, 0.02))), NS + 1.2 + 1.25 * i ** 1.08, 0.17 * 0.95 ** i, (-1) ** i * 0.35, "a tiny wooden tumble: the letters are nonsense" if i == 0 else None)
for f_, pc in C["pics"]:
    if BT["silent0"] - 5 < f_ < BT["fog0"]: pop(f_, 330 if pc == "shoe" else 410, 0.10, f"the cloud: {pc} (pop)", 0.2)
# THE GOAT: one soft crunch per beat; full where the picture's jaw really moves, faint where it only stands there with full cheeks
def crunch(r, v):
    d = 0.15; t = tt(d); g1 = np.zeros(len(t))
    for a_, w_ in ((0.0, 1.0), (0.022, 0.7), (0.05, 0.85), (0.074, 0.45)):
        k = ns(a_ + r.uniform(0, 0.005)); q = bp(r.standard_normal(len(t) - k), r.uniform(650, 950), r.uniform(2300, 3300), 1) * np.exp(-np.arange(len(t) - k) / SR / r.uniform(0.007, 0.012)); g1[k:] += w_ * q
    return fades(lp(add(nrm(g1), 0.35 * nrm(thump(r, 190, 120, 1.0, d, 0.02))), 4200) * v, 0.0008, 0.03)
nch = 0; FREEZE = [(STOP_F, WF["what"]), (BT["back"], BT["cutEnd"]), (BT["laugh"], TOTAL)]        # (deliberate still moments: no crunch)
for b in range(64):
    f_ = Bf(b); w_ = [(int(f_) + k) % TOTAL for k in (-2, -1, 0, 1, 2)]; seen = GOAT_IN[int(f_) % TOTAL] > 0; ch = CHEW[w_].max() if seen else 0
    if not seen or ch <= 0.3 and any(a_ <= f_ < e_ for a_, e_ in FREEZE): continue
    comedy = NS <= f_ < BT["fog0"]; g_ = (0.26 if comedy else 0.13) if ch > 0.3 or comedy else 0.045
    S(crunch(r_(), 1.0), f_, g_, 0.2 if f_ < 285 else 0.0, "CHEW" + ("" if ch > 0.3 else " (faint)")); nch += 1
for f_ in C["goatBeats"]["gulp"]: S(lp(bloop(330, 170, 0.12, 1.0, 0.035), 900), f_, 0.06, 0.15, "gulp = a small round falling bloop")
pop(WF["semantic"], 380, 0.24, "SEMANTIC pops"); pop(WF["satiation"], 480, 0.26, "SATIATION pops"); S(bloop(900, 420, 0.09, 1.0, 0.03), BT["labelOut"], 0.07)
pop(BT["bubble"], 420, 0.24, "the bubble POPS on 'happened'"); pop(BT["tell"], 560, 0.26, "TELL ME pops on 'Tell'")
for b in np.arange(59.0, 61, 0.5):
    if BT["tell"] + 4 < Bf(b) < BT["gone"]: S(G.woodblock(r_(), 1500, 1.0, 0.07), Bf(b), 0.12, 0.3, "chevron tick on the beat")
S(bloop(1100, 420, 0.1, 1.0, 0.03), BT["gone"] - 1, 0.12, 0, "the labels leave")
S(crunch(r_(), 1.0), Bf(61.5), 0.24, 0, "... one last CHEW ...")
HC = BT["hiccup"]; S(add(nrm(bloop(210, 820, 0.13, 1.0, 0.04)), at(0.45 * nrm(bloop(700, 1500, 0.07, 1.0, 0.02)), 0.075), 0.3 * nrm(thump(r_(), 160, 80, 1.0, 0.12, 0.03))), HC, 0.31, 0, "THE LAST LAUGH: one round plop")
S(lp(thump(r_(), 130, 70, 1.0, 0.16, 0.04), 500), HC + 5, 0.13)

# ============================ AMBIENCE + ROOMS ============================
air = circ(lambda z: lp(z, 420), np.stack([colored(N, r_(), 1.2), colored(N, r_(), 1.2)])); air *= 0.0035 / air.std()
SI = BT["silence"]; amb += air * envf([(0, 0.5), (101, 1), (240, 1), (H3, 0.7), (SI - 1, 0.12), (BT["cutNoise"], 0.12), (CN + 3, 0.8), (694, 0.4), (800, 0.5), (802, 1), (831, 0.7), (TOTAL, 0.5)])
cave = envf([(0, 0), (CV - 1, 0), (CV, 1), (H3, 1), (SI, 1), (CN - 0.5, 1), (CN, 0.2), (LB, 0.2), (LB + 0.1, 0.8), (BR, 0.8), (BR + 5, 0.5), (TOTAL, 0.5)])
IRC, IRS = make_ir(1.7, 71, hf=0.9), make_ir(0.4, 47, hf=1.3)
mus2 = mus2 + 0.26 * circ(lambda z: convolve_st(z, IRC), mus2 * cave) + 0.06 * circ(lambda z: convolve_st(z, IRS), mus2 * (1 - cave)); sfx = sfx + 0.07 * circ(lambda z: convolve_st(z, IRS), sfx)
bmp = BT["bump"]; m2g = envf([(0, 0), (WF["what"] - 1, 0), (WF["what"], 1), (149, 1), (152, 0), (BT["fog0"] - 0.5, 0), (BT["fog0"], 1), (SI - 7, 1), (SI - 1, 0), (BT["lookUs"] - 0.3, 0), (BT["lookUs"], 1), (CN - 3, 1), (CN - 0.3, 0), (CN, 1), (LB - 0.6, 1), (LB - 0.1, 0.25), (LB + 0.2, 1), (Bf(BACK_B[0]) - 0.4, 1), (Bf(BACK_B[0]) + 2, 0.4), (715, 0), (TOTAL, 0)])
mus2 *= m2g; sfx *= envf([(0, 1), (SI - 3, 1), (SI, 0), (bmp - 0.3, 0), (bmp, 1), (bmp + 4, 1), (bmp + 7, 0), (CN - 0.4, 0), (CN, 1), (LB - 0.7, 1), (LB - 0.1, 0.3), (LB, 1), (TOTAL, 1)])
QUIET = [(SI, bmp - 0.3), (bmp + 7, 500)]

# ============================ THE VOICE: two takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
cutsW = [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]; PH = []; s = 0
for e in cutsW: PH.append((s, e)); s = e + 1
def loud(x):                                        # gated speech level of a phrase
    L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x)]); return float(np.percentile(L, 80))
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); med = np.median(lv)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tmed = np.median(tilt)
pg = np.clip(0.85 * (med - lv), -10, 9); tg = np.clip(0.5 * (tmed - tilt), -2.5, 2.5)
v1 = np.zeros(N); pts = []
for i, (a_, b_) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
# small word rides: weak words up (max 5 dB), very loud ones down (max 3.5 dB)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wm = np.median(wl); wr = np.clip(0.5 * (wm - wl), -3.5, 5.0)
xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
v = st(fades(v1, 0.002, 0.02)); V_T = -16.0
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(v, V_T); v = limiter(v, -6.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_]["e"])]) for a_, b_ in PH])

# ============================ MIX ============================
MARGIN = 8.8; FIRST = 12.0; iN = next(i for i, w in enumerate(words) if w["w"].startswith("noise"))
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
mus *= 10 ** (float(os.environ.get("GROOVE", -3.0)) / 20); mus2 *= 10 ** (float(os.environ.get("DREAM", 2.0)) / 20)
bed = (mus + mus2) * 10 ** (-4.0 * duck / 20) + sfx * 10 ** (-2.0 * duck / 20) + amb
bed = circ(lambda z: hp(z, 28), bed) * 10 ** (envf([(0, 0), (CN - 1, 0), (CN, -3), (AV, -3), (NP, 0), (TOTAL, 0)]) / 20)   # (the avalanche grows)
IW = [(ns(w["s"]), ns(w["e"])) for w in words]; g = np.zeros(len(words))
def curve_g(g, gap_open=False):                           # per-word gains (dB) -> a curve; short pauses are bridged, long ones open up
    xs, ys = [], []
    for i, w in enumerate(words):
        nx = words[i + 1]["s"] if i + 1 < len(words) else words[0]["s"] + N / SR; gn = g[(i + 1) % len(g)]
        xs += [w["s"], w["e"]]; ys += [g[i], g[i]]; gap = nx - w["e"]
        if gap_open: r = min(0.003, gap * 0.25); xs += [w["e"] + r, nx - r]; ys += [0, 0]
        elif gap > 0.16: r = min(0.12, gap * 0.4); xs += [w["e"] + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable")
    return 10 ** (np.interp(TIME, xs[o], ys[o], period=N / SR) / 20)
def ratios(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
def ratios150(b): bb, vv = hp(b, 150), hp(v, 150); return np.array([rms(vv[:, p:q]) - rms(bb[:, p:q]) for p, q in IW])
want = np.full(len(words), MARGIN); want[0] = FIRST; want[iN] = 8.25       # (the avalanche may use the whole budget of 'noise!')
for _ in range(40):
    B = bed * curve_g(g); d = np.minimum(ratios(B), ratios150(B)) - want
    if (d > -0.05).all(): break
    g = np.minimum(0, g + np.minimum(d, 0) * 1.05)
raw = v + B
CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
gain = 0.0
for _ in range(16):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15) < 0.01: break
g_ = 10 ** (gain / 20)
# ============================ CHECKS (never loosened) ============================
print("phrase levels before", np.round(lv, 1), "\n              after ", np.round(lv2, 1), "\n  treble tilt fix", np.round(tg, 1))
OK = []
def chk(name, ok, val): OK.append(bool(ok)); print(("PASS " if ok else "FAIL ") + name + ": " + str(val))
tmp = os.path.join(HERE, "mix.tmp.wav"); write_wav(tmp, mix); mx, _ = read_wav(tmp)
chk("length 1344000 stereo", mx.shape == (2, N), mx.shape)
chk("loudness -15.0 LUFS", abs(integrated(mx) + 15) <= 0.05, round(integrated(mx), 2))
tpc = lambda x: round(float(true_peak(np.concatenate([x[:, -4800:], x, x[:, :4800]], 1))), 2)
chk("true peak <= -1.5 dBTP", tpc(mx) <= -1.5, tpc(mx))
with tempfile.TemporaryDirectory() as td:
    q = ["ffmpeg", "-loglevel", "error", "-y"]; subprocess.run(q + ["-i", tmp, "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True)
    subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); ax, _ = read_wav(td + "/a.wav")
chk("true peak after AAC 256k <= -1.5", true_peak(ax) <= -1.5, round(float(true_peak(ax)), 2))
rf, r150 = ratios(B), ratios150(B); i = int(np.argmin(rf)); j = int(np.argmin(r150))
chk("voice >= 8 dB over the bed, all words, full band", rf.min() >= 8, f"worst {rf.min():.1f} ({words[i]['w']})"); chk("  same above 150 Hz", r150.min() >= 8, f"worst {r150.min():.1f} ({words[j]['w']})")
med_w = np.median([rms(v[:, p:q]) for p, q in IW]); l0 = rms(v[:, IW[0][0]:IW[0][1]])
chk("first word 'Say' clear (>= 10 dB, level near the median word)", rf[0] >= 10 and l0 > med_w - 3, f"{rf[0]:.1f} dB, {l0 - med_w:+.1f} dB vs median")
spread = lambda x: float(np.max(x) - np.min(x)); chk("the voice sounds like one take (phrase spread <= 5 dB)", spread(lv2) <= 5, f"{spread(lv):.1f} -> {spread(lv2):.1f} dB")
sj = np.abs(mx[:, 0] - mx[:, -1]).max(); typ = np.percentile(np.abs(np.diff(mx[:, -ns(0.1):])), 99)
h = hp(np.concatenate([mx[:, -SR:], mx[:, :SR]], 1), 9000); e = lambda a_, b_: rms(h[:, SR + ns(a_):SR + ns(b_)])
chk("loop seam clean (step <= normal steps; no click in the last 1 ms)", sj <= max(typ, 0.01) and e(-0.001, 0) <= e(-0.05, 0) + 9, f"step {sj:.4f} vs p99 {typ:.4f}; >9k last ms {e(-.001, 0):.0f} vs last 50 ms {e(-.05, 0):.0f} dB")
M_ = (mus + mus2) * g_; b1 = B * g_; lvb = lambda a_, b_, x=None: rms((b1 if x is None else x)[:, ns(F(a_)):ns(F(b_)) - 5])
q_ = [lvb(a_, b_) for a_, b_ in QUIET]; chk("485-500 near silent: everything but the voice < -55 dB outside the small bump", max(q_) < -55, [round(x, 1) for x in q_])
ve = next(w["e"] for w in words if w["w"].startswith("answering")) * FPS; mm = [lvb(x, x + 1, mx) for x in np.arange(np.ceil(ve), BT["lookUs"] - 1)]; chk(f"the whole mix after the voice's last word ({ve:.0f}) to the lonely note < -50 dB", max(mm) < -50, f"{max(mm):.1f} dB")
bp_ = lvb(bmp, bmp + 3); chk("the bump is small and soft (-50 .. -28 dB)", -50 < bp_ < -28, f"{bp_:.1f} dB")
ln_ = lvb(BT["lookUs"], BT["lookUs"] + 4); chk("the lonely note is heard, and alone (-45 .. -25 dB)", -45 < ln_ < -25, f"{ln_:.1f} dB")
for a_, b_, n_ in ((STOP_F + 12, WF["what"] - 0.5, "after the trip"), (153, BT["fog0"] - 0.6, "the silent comedy"), (BT["laugh"] + 2, BT["loopCut"] - 1.5, "the last laugh")): L = lvb(a_, b_, M_); chk(f"no music {a_:.0f}-{b_:.0f} ({n_})", L < -70, f"{L:.0f} dB")
def fine(a_, b_, x=None): return np.array([lvb(z, z + 1.5, x) for z in np.arange(a_, b_ - 1.5, 0.25)])
K = fine(CN, LB - 0.2); pk = CN + 0.25 * int(np.argmax(K)) + 0.75; wn = words[iN]; chk("the avalanche peaks on the word 'noise!'", wn["s"] * FPS - 1 <= pk <= wn["e"] * FPS + 1, f"peak at {pk:.1f}, word {wn['s'] * FPS:.1f}-{wn['e'] * FPS:.1f}: {K.max():.1f} dB")
hp_, oth = lvb(BK + 2, 740, M_), max(lvb(a_, b_, M_) for a_, b_ in ((205, 246), (246, 333), (333, 388), (388, 443), (443, 485), (518, 572), (601, 657), (657, 692))); chk("the happiest moment: 696-740 is the loudest music after the turn", hp_ > oth, f"{hp_:.1f} vs {oth:.1f} dB")
def cen(b, x): s_ = x[:, ns(Bt(b)):ns(Bt(b + 0.6))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; fq = np.fft.rfftfreq(len(s_), 1 / SR); k = fq > 200; return float((z[k] * fq[k]).sum() / z[k].sum())
cs = [cen(b, mus) for b in REP_B]; cb = cen(BACK_B[0], mus); chk("each repeat is duller, the return is bright again", all(y < x * 1.02 for x, y in zip(cs, cs[1:])) and cs[-1] < 0.6 * cs[0] and cb > 0.8 * cs[0], [round(x) for x in cs + [cb]])
# --- the tune against well-known ones (intervals in semitones, any key): longest shared run
mel = [q[1] for q in MEL if q[0] >= 50] + [q[1] for q in MEL if q[0] < 50]; iv = np.diff(mel).tolist()
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67",
    "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64",
    "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60", "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71",
    "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62", "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67",
    "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Macarena-like la-la": "69 69 69 69 69 69 69 69 72 69 72", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60",
    "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62", "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62",
    "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62", "Tetris/Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69",
    "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "Smoke-type riff": "67 70 72 67 70 73 72 67 70 72 70 67", "My Girl riff": "60 62 64 67 69 72"}.items()}
def run(a_, b_): return max((next((q for q in range(min(len(a_) - i, len(b_) - j)) if a_[i + q] != b_[j + q]), min(len(a_) - i, len(b_) - j)) for i in range(len(a_)) for j in range(len(b_))), default=0)
sims = sorted(((run(iv, x), n_) for n_, x in KNOWN.items()), reverse=True)
chk("the tune matches no well-known one (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for t_, nm in sorted(EV): print(f"  f{t_:6.1f}  {nm}")
    print("crunches", nch, "\nword margins:", " ".join(f"{w['w']}{x:.0f}" for w, x in zip(words, rf)), "\nbed gains:", np.round(g, 0).astype(int).tolist())
    for a_, b_ in ((0, 31), (31, 58), (58, 101), (101, 122), (122, 150), (150, 205), (205, 246), (246, 285), (285, 333), (333, 388), (388, 416), (416, 443), (443, 485), (485, 503), (503, 518), (518, 572), (572, 601), (601, 657), (657, 694), (694, 724), (724, 800), (800, 831), (831, 840)):
        f3 = lambda x: f"{lvb(a_, b_, x):6.1f}"; print(f"  {a_:3d}-{b_:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(M_)} mix {f3(mx)}")
    print("bed per 4 frames:", " ".join(f"{x}:{lvb(x, x + 4):.0f}" for x in range(0, 840, 4)))
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if all(OK): os.replace(tmp, os.path.join(HERE, "mix.wav")); print("ALL PASS -> mix.wav")
else: os.remove(tmp); print("NOT WRITTEN"); sys.exit(1)
