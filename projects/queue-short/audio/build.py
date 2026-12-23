# Sound for "Queue" (WHY YOU ALWAYS PICK THE SLOW LINE), Bean Stories: 846 frames @ 30 fps, 1353600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice cloning, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture: `node out/queue/cues.mjs` (beats, hops, naps, passes, turtle, per-frame line glow / slow motion) + ../voice/words.json.
# IDEA: each carpet is one VOICE of the music: YELLOW = low wooden marimba, TURQUOISE = middle tine, CORAL = high music box. A line that moves sings, a line that stands goes dull (muffled, flat, only the
#   downbeats). The gates yawn as a slow round synth bend. THE TURTLE has three slow notes (up a third, down a fifth to the home note); the last one lands exactly when she passes.
# Everything is built on a CIRCULAR time line (845 -> 0). mix.wav is replaced only when every check passes.
import json, os, re, subprocess, sys, tempfile
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase,
                 shape, make_ir, convolve_st, true_peak, momentary, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, celesta, musicbox, fm_bell, dkick, dclap, chip_tri, slap_bass, modal)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm

HERE = os.path.dirname(os.path.abspath(__file__))
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/queue/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "cues.mjs")
with tempfile.TemporaryDirectory() as td:
    subprocess.run(["node", CUES, os.path.join(td, "c.json")], check=True, stdout=subprocess.DEVNULL)
    C = json.load(open(os.path.join(td, "c.json")))
VOICE = os.environ.get("VOICE_DIR", "/home/user/queue-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"]
assert (TOTAL, N, C["beatsN"], SR) == (846, 1353600, 64, 48000)
GO = np.array(C["frames"]["go"], float); SLOW = np.array(C["frames"]["slow"], float); SPIN = np.array(C["frames"]["spin"], float)
R = np.random.default_rng(20261224); r_ = lambda: rng(int(R.integers(1 << 30)))
SPF = N / TOTAL
def F(f): return f * SPF / SR                       # frame -> s
def Bt(b): return b * N / 64 / SR                   # beat -> s
def Bf(b): return b * TOTAL / 64                    # beat -> frame
def fb(f): return f * 64 / TOTAL                    # frame -> beat
def up(b, q=0.5): return float(np.ceil(b / q - 1e-6) * q)
TIME = np.arange(N) / SR; FR = np.arange(N) / SPF
def envf(pts): return np.interp(FR, [p[0] for p in pts], [p[1] for p in pts])
def bus(): return np.zeros((2, N))
def P(buf, x, t, g=1.0, p=0.0):                     # circular placement
    x = pan(x, p) if np.ndim(x) == 1 else x
    i = np.arange(x.shape[1]) + ns(t)
    if i[0] >= 0 and i[-1] < N: buf[:, i[0]:i[-1] + 1] += g * x
    else: np.add.at(buf, (slice(None), i % N), g * x)
PAD = 2 * SR
def circ(fn, x): return fn(np.concatenate([x[:, -PAD:], x, x[:, :PAD]], axis=1))[:, PAD:PAD + N]
def shape2(x, g, nper=1024, hop=256): return np.stack([shape(c, g, nper, hop) for c in x])
def add(*xs):
    y = np.zeros(max(len(x) for x in xs))
    for x in xs: y[:len(x)] += x
    return y
def at(x, d): return np.concatenate([np.zeros(ns(d)), x])
def woosh(d, pk, lo, hi, w=0.8): return lp(nrm(G.whoosh(d, r_(), pk, lo, hi, w, d * 0.25, 0.05)), 5000)
EV = []
def ev(f, n): EV.append((f, n))
sfx, amb, mus, lan, mus2, TU = (bus() for _ in range(6))     # mus = the groove, lan = the three singing lines, mus2 = pads, bells; TU = the turtle
def S(x, f, g, p=0.0, name=None, buf=None):          # x normalised to peak 1, g = peak gain
    P(sfx if buf is None else buf, x / (np.abs(x).max() + 1e-12), F(f), g, p)
    if name: ev(f, name)
def lpg(cf): return lambda T, Fq: 1 / np.sqrt(1 + (Fq[:, None] / np.maximum(cf(T)[None, :], 40)) ** 4)

STOP, RIV, T0_, T1_, PAL, GAT, PICK, BRN, CIN, SCR, JEA, SURE, BLT, GLI, SL0, YOU, BL2, END, LAU, LC = (BT[k] for k in
    ("stop", "river", "turn0", "turn1", "pal", "gates", "pick", "brain", "cine", "screen", "jealous", "sure", "blinkT", "pass0", "slow0", "slow1", "blink2", "end", "laugh", "loopCut"))
R1, R2, R3 = C["rounds"]

# ============================ HARMONY: F major, 136.17 BPM; each chord starts at a beat (derived from the shots) ============================
CH = {"F": (41, (5, 9, 0)), "Dm": (38, (2, 5, 9)), "Bb": (46, (10, 2, 5)), "C": (36, (0, 4, 7)), "C7": (36, (0, 4, 10)), "Gm": (43, (7, 10, 2)), "Db": (37, (1, 5, 8)), "Dm9": (38, (5, 9, 4)), "G9": (43, (5, 11, 9)), "A7": (45, (9, 1, 7)), "Bbm": (46, (10, 2, 9))}
b_ = lambda f, q=0.5: up(fb(f), q)
HARM = [(0, "F"), (2, "Dm"), (4, "Bb"), (6, "C"), (8, "F"), (10, "Gm"), (11, "C7"), (fb(RIV) - 0.5, "Dm"), (fb(RIV) + 1.5, "Bb"), (fb(T0_) - 0.3, "Db"), (b_(PAL) - 0.1, "Bb"), (b_(GAT, 1) - 1, "F"), (b_(GAT, 1) + 1, "Gm"),
        (b_(PICK), "C7"), (fb(R1["f"]) - 0.2, "Bb"), (fb(R2["f"]) - 0.2, "C"), (fb(R3["f"]) - 0.2, "F"), (fb(BRN), "Gm"), (fb(BRN) + 2, "C7"),
        (fb(CIN), "Dm9"), (fb(CIN) + 3, "G9"), (fb(SCR), "Bbm"), (fb(SCR) + 2, "C"), (fb(JEA), "Gm"), (fb(JEA) + 1.5, "A7"), (fb(SURE), "Dm"), (fb(BLT), "F"), (fb(GLI), "Bbm"), (fb(GLI) + 2, "C"), (fb(SL0), "Gm"),
        (fb(YOU), "F"), (55.5, "Dm"), (57, "F"), (58, "Bb"), (59, "C"), (60, "F"), (fb(LC) - 0.2, "C7")]
assert all(a[0] < b[0] for a, b in zip(HARM, HARM[1:])), HARM
def chord(b):
    b %= 64
    for a, c in reversed(HARM):
        if b >= a - 1e-6: return CH[c]
    return CH[HARM[-1][1]]
def near(pcs, lo):                                   # the chord tones from lo upwards (six of them)
    return [m for m in range(lo, lo + 26) if m % 12 in pcs][:6]

# ============================ THE GROOVE ============================
# the tune (beat, midi, length in beats); original: a cheeky climb that always hops one step too far
HOOK = [(-0.75, 72, .25), (-0.5, 76, .25), (-0.25, 79, .25), (0, 77, .5), (.75, 81, .25), (1, 84, .5), (1.75, 82, .25), (2, 81, .5), (2.75, 77, .25), (3, 74, .75),
        (4, 74, .5), (4.75, 77, .25), (5, 82, .5), (5.75, 81, .25), (6, 79, .5), (6.75, 76, .25), (7, 72, .75), (8, 77, .5), (8.75, 81, .25), (9, 84, .25), (9.5, 86, .5), (10, 82, .5), (10.75, 79, .25), (11, 76, .4)]
END_ = [(56.75, 72, .25), (57, 77, .5), (57.75, 81, .25), (58, 82, .5), (58.5, 81, .25), (58.75, 77, .25), (59, 76, .5), (59.5, 79, .25), (59.75, 82, .25), (60, 81, .25), (60.25, 84, .25), (60.5, 89, .4)]
MEL = [(b, m, d) for b, m, d in HOOK + END_]
def marimba(f, d=0.6, v=1.0): return fades(modal(d, [(f, 1.0, 0.22 * (300 / f) ** 0.4), (f * 3.93, 0.22 * v, 0.05), (f * 9.2, 0.05 * v, 0.015)], r_()), 0.001, 0.06)
def tine(f, d=0.8, v=1.0): return fm_bell(f, d, 0.6, 1.0, 1.1 * v, 0.12, 0.28)
def section(b):                                      # kick, clap, shaker, bass, pah: how full the groove is at beat b
    f = Bf(b % 64)
    if f >= LC or f < STOP: return (1, 1, 1, 1, 1)
    if f < Bf(b_(PAL)): return (0, 0, 0, 0, 0)       # his old line, the turn: no groove at all
    if f < GAT: return (.75, .35, .5, .8, .6)
    if f < PICK: return (.8, .6, .7, .85, .8)
    if f < R1["f"] - 1: return (0, 0, .5, 0, 0)      # the choice: only the clock
    if f < BRN: return (1, 1, .9, 1, 1)
    if f < CIN: return (.85, .5, .9, .9, .5)
    if f < SURE: return (.45, .3, .8, .75, .7)
    if f < GLI: return (0, 0, .5, 0, 0)
    if f < YOU: return (.6, .4, .6, .75, .5)
    if f < END - 1: return (0, 0, 0, 0, 0)           # YOU! stands alone
    if f < LAU: return (1, 1, 1, 1, 1)
    return (0, 0, 0, 0, 0)
def groove():
    k_, d_, b_s, g_, l_ = (bus() for _ in range(5)); KK = {0: 1, 1.5: .6, 2: .9, 3.5: .55}; BB = ((0, 0, .9), (.75, 12, .5), (1.5, 7, .7), (2, 0, .85), (2.75, 12, .5), (3.5, 10, .55))
    for q in range(256):                             # sixteenths
        b = q / 4; K, L, H, B, A = section(b); bar = b % 4; ro, pcs = chord(b)
        if K and bar in KK: P(k_, dkick(r_()), Bt(b), 0.5 * K * KK[bar])
        if L and bar in (1, 3): P(d_, widen(lp(dclap(r_()), 5200), r_(), 9, 0.6), Bt(b), 0.36 * L)
        if H: P(d_, lp(G.hat(r_(), 1.0, 0.05, 0.012 if q % 4 != 2 else 0.028), 9500), Bt(b + (0.035 if q % 2 else 0)), H * (0.045, 0.028, 0.095, 0.034)[q % 4], 0.3)
        if A and bar in (0.75, 2.25, 3.25): P(d_, G.woodblock(r_(), (980, 760, 1180)[(0.75, 2.25, 3.25).index(bar)], 1.0, 0.1), Bt(b), 0.10 * A, -0.5)
        for bb, iv, v in BB:
            if B and bar == bb: P(b_s, lp(add(slap_bass(m2f(ro + (iv if iv != 10 else 7)), 0.26, 0.7, r_()), 0.7 * chip_tri(m2f(ro + (iv if iv != 10 else 7)), 0.24, 0.7)), 1500), Bt(b), 0.34 * v * B)
        if A and q % 4 == 2:                         # the toy "pah"
            for j, m in enumerate(near(pcs, 64)[:3]): P(g_, nrm(pluck(m2f(m), 0.7, r_(), 0.35, 0.5)), Bt(b) + 0.005 * j, 0.075 * A, -0.35 + 0.3 * j)
    for b, m, d in MEL:                              # the lead: a round toy whistle-organ + a wooden attack + a glass octave
        t = tt(Bt(d) * 0.95 + 0.06); e = (1 - np.exp(-t / 0.008)) * np.exp(-t / 0.55); ph = phase(m2f(m) * (1 - 0.03 * np.exp(-t / 0.018)))
        P(l_, fades((np.sin(ph) + 0.28 * np.sin(2 * ph) + 0.16 * np.sin(3 * ph)) * e, 0.002, 0.05), Bt(b), 0.17, -0.08); P(l_, nrm(marimba(m2f(m))), Bt(b), 0.13, 0.1); P(l_, nrm(glock(m2f(m + 12), 0.5, r_(), 0.5)), Bt(b), 0.045, 0.3)
    tail = circ(lambda z: convolve_st(z, make_ir(0.6, 141, hf=1.4)), hp(d_ + g_ + l_, 300))
    return k_ + d_ + b_s + g_ + l_ + 0.09 * tail, k_ + b_s
mus, low_ = groove(); full = np.concatenate([mus[:, :ns(Bt(11))], mus[:, ns(Bt(57)):ns(Bt(61))]], 1); g0 = 10 ** ((-17.0 - integrated(full)) / 20); mus *= g0; low_ *= g0
ev(0, "THE GROOVE: F major toy pop, 136 BPM"); ev(PAL, "the groove comes back, small, in the night"); ev(R1["f"], "one in three: full groove"); ev(CIN, "THE CINEMA: the same groove, filtered and light"); ev(END, "the full groove + the tune again")

# ============================ THE THREE LINES = THREE VOICES ============================
PAT = ([(0, 0), (.5, 2), (1, 1), (1.5, 2), (1.75, 3)], [(.25, 1), (.75, 0), (1, 2), (1.5, 1)], [(0, 2), (.25, 0), (.75, 1), (1.25, 2), (1.5, 3), (1.75, 1)])
LOW, PANL = (53, 67, 82), (-0.45, 0.0, 0.45); LN = [bus() for _ in range(3)]
STEM = ("marimba", "tine", "music box")
for l in range(3):
    for h in range(32):
        for o, i in PAT[l]:
            b = 2 * h + o; f = Bf(b); g = GO[l][int(round(f)) % TOTAL]
            if STOP - 0.5 <= f < RIV - 3 or CIN + 8 < f < GLI - 9 or YOU - 1 < f < END or LAU <= f < LC: continue      # (dead stop; the cinema; YOU; the last laugh)
            if g < 0.25 and o not in (0, .25): continue                         # a dull line only marks time
            m = near(chord(b)[1], LOW[l])[i]; f0 = m2f(m - 0.45 * (1 - g))
            x = marimba(f0) if l == 0 else tine(f0) if l == 1 else musicbox(f0, 0.5, r_(), 0.7)
            P(LN[l], lp(nrm(x), 420 + 6500 * g ** 1.5), Bt(b), (0.22, 0.15, 0.085)[l] * (0.22 + 0.78 * g), PANL[l])
lan = sum(LN)
ev(C["moves"][2][1], "the OTHER line starts to sing (turquoise), coral joins, his own yellow one stays dull")
lan = lan + 0.12 * circ(lambda z: convolve_st(z, make_ir(0.9, 143, hf=1.2)), lan)
# the pause: his old line sings alone, softer and softer, until the station turns
lan *= envf([(0, 1), (STOP - 1, 1), (STOP, 0), (RIV - 4, 0), (RIV, 1.0), (WE["stops"], .7), (WE["stops"] + 8, .25), (T0_ - 9, .16), (T0_, .1), (T0_ + 2, 0), (PAL - 1, 0), (PAL, 1), (TOTAL, 1)])
mus *= envf([(0, 1), (STOP - 0.1, 1), (STOP + 0.25, 0), (T1_, 0), (PAL - 2, 1), (YOU - 0.2, 1), (YOU, 0), (END - 3, 0), (END - 2, 1), (LAU - 1, 1), (LAU + 2, 0), (LC - 2, 0), (LC - 1, 1), (TOTAL, 1)])
lan *= envf([(0, 1), (LAU - 1, 1), (LAU + 2, 0), (LC - 2, 0), (LC - 1, 1), (TOTAL, 1)])
# the cinema: everything behind a soft curtain; it opens again on the glide
CUT = [(0, 16000), (T1_, 16000), (PAL, 5200), (R1["a"] - 2, 5200), (R1["f"], 16000), (CIN - 3, 9000), (CIN + 3, 1300), (SCR, 1300), (JEA, 1500), (SURE, 3200), (GLI - 2, 2400), (GLI + 5, 5200), (SL0, 5200), (YOU - 1, 1600), (YOU, 16000), (TOTAL, 16000)]
fcC = lambda T: np.exp(np.interp((T - PAD / SR) % (N / SR), [F(f) for f, _ in CUT], [np.log(c) for _, c in CUT]))
mus = circ(lambda z: shape2(z, lpg(fcC)), mus)

# ============================ PADS, BELLS, THE TURTLE ============================
def bell(m, f, g, p=0.0, d=1.6, bright=1.0): P(mus2, nrm(fm_bell(m2f(m), d, 0.6, 2.0, 1.4 * bright, 0.2, d * 0.45)), F(f), g, p)
def chord_pad(ms, f0, f1, g, warm=900, att=0.4, rel=0.4, buf=None):
    x = pad([m2f(m) for m in ms], max(F(f1 - f0) - rel, 0.1), 0.6, r_(), min(att, F(f1 - f0) * 0.4), rel, warm); P(mus2 if buf is None else buf, x / np.abs(x).max(), F(f0), g)
chord_pad((50, 57, 62, 65), RIV - 4, RIV + 24, 0.05, 700, 0.3, 0.5); chord_pad((46, 58, 62, 65), RIV + 18, T0_ + 4, 0.035, 700, 0.4, 0.5)
# THE STATION TURNS: one big smooth low sweep, day -> night
def sweep(d, pts, harm=((1, 1.0), (2, 0.5), (3, 0.22), (4, 0.08))):
    n = ns(d); u = np.arange(n) / n; f = np.exp(np.interp(u, [p[0] for p in pts], [np.log(p[1]) for p in pts])); f = np.exp(ndimage.gaussian_filter1d(np.log(f), n * 0.05, mode="nearest"))
    ph = phase(f); return np.stack([sum(a * np.sin(k * ph + s * 0.25 * k) for k, a in harm) for s in (-1, 1)]) * np.sin(np.pi * u) ** 0.8
d = F(T1_ - T0_ + 8); S(sweep(d, [(0, 58), (0.45, 128), (1, 36)]), T0_ - 1, 0.22, 0, "THE STATION TURNS: one big low sweep")
n = ns(d); u = np.arange(n) / n; w = np.stack([lp(colored(n, r_(), 1.0), 480) for _ in range(2)]) * np.sin(np.pi * u) ** 1.5; S(w, T0_ - 1, 0.07)
chord_pad((49, 56, 61, 65, 68), T0_, PAL + 4, 0.075, 650, 0.5, 0.4)
for i, m in enumerate((80, 84, 87, 92)): bell(m, T1_ - 12 + 3.2 * i, 0.028, -0.5 + 0.33 * i, 1.6)                  # the stars come out
chord_pad((46, 57, 62, 65), PAL, GAT - 4, 0.06, 900); chord_pad((48, 58, 64, 67), PICK, R1["f"] - 2, 0.055, 800, 0.15, 0.1)
# the choice: a little clock, one question
for i, b in enumerate(np.arange(b_(PICK), fb(R1["a"]), 0.5)): S(G.woodblock(r_(), 1250 if i % 2 else 940, 1.0, 0.07), Bf(b), 0.09, 0.35 if i % 2 else -0.35, "which one? a small clock" if i == 0 else None, mus2)
# the gates wake: yellow, turquoise, coral = low, middle, high
WK = [e["f"] for e in C["events"] if e["id"] == "wake"]
def wake(l, f, g, nm): S(add(nrm(bloop(m2f((65, 69, 72)[l] - 12), m2f((65, 69, 72)[l]), 0.16, 1.0, 0.06)), 0.5 * nrm(celesta(m2f((77, 81, 84)[l]), 0.6, r_(), 0.7))), f, g, PANL[l], nm)
for l, f in enumerate(WK): wake(l, f, 0.17, f"gate {l} wakes")
for k, q in enumerate(C["rounds"]):                  # ONE of three wins (its own voice), two go "aww"
    l = q["lane"]; T3 = near(chord(fb(q["f"]))[1], (65, 72, 77)[l]); X = (marimba, tine, lambda f, d=0.8: musicbox(f, 0.6, r_(), d))[l]
    for i in range(3): S(X(m2f(T3[i]), 0.8), q["f"] + 1.7 * i, (0.23, 0.19, 0.15)[l], PANL[l] + 0.1 * i, f"round {k + 1}: line {l} wins" if i == 0 else None, mus2)
    S(add(nrm(dkick(r_())), 0.15 * nrm(cymbal(0.6, r_(), 0.6, 0.6))), q["f"], 0.2, 0, None, mus2)
    for j, o in enumerate([x for x in range(3) if x != l]):
        t = tt(0.3); S(lp(np.sin(phase(m2f((53, 60, 65)[o]) * 2 ** (-3 * np.clip(t / 0.3, 0, 1) / 12))) * np.exp(-t / 0.12) * (1 - np.exp(-t / 0.01)), 700), q["f"] + 4 + 3 * j, 0.06, PANL[o], None, mus2)
# the brain: two searchlights
chord_pad((43, 55, 58, 62), BRN, BRN + 28, 0.05, 700); n = ns(F(CIN - BT["beam"])); u = np.arange(n) / n
bx = np.interp(BT["beam"] + u * (CIN - BT["beam"]), np.arange(TOTAL), C["frames"]["beamX"])                          # its pitch follows the beam: left + right
y = lp(sum(np.sin(k * phase(m2f(57 + 3 * bx) * (1 + 0.004 * np.sin(TAU * 7 * u * n / SR)))) / k ** 1.8 for k in (1, 2, 3)), 1200); y *= np.interp(u, [0, 0.12, 0.8, 1], [0, 1, 0.7, 0])
P(mus2, np.stack([y * (1 - 0.35 * bx), y * (1 + 0.35 * bx)]) / np.abs(y).max(), F(BT["beam"]), 0.035); ev(BT["beam"], "the eyes search: a soft beam tone goes right, then left")
# the cinema: a warm pad, a soft vibraphone; the toy traffic
chord_pad((50, 57, 60, 64, 65), CIN, SCR - 26, 0.075, 700); chord_pad((43, 53, 57, 59, 64), SCR - 30, SCR + 2, 0.07, 700); chord_pad((46, 53, 57, 62), SCR, SCR + 28, 0.075, 700, 0.2); chord_pad((48, 55, 60, 64), SCR + 24, JEA + 2, 0.07, 700, 0.2)
for b, m in [(b_(CIN) + 1.5 * i, (76, 72, 69, 74, 77, 71)[i % 6]) for i in range(int((fb(SCR) - b_(CIN)) / 1.5))]: P(mus2, lp(nrm(vibes(m2f(m), 0.5, r_(), 1.4)), 2600), Bt(b), 0.07, 0.3 if m > 73 else -0.3)
for f in C["carPass"]: S(lp(bloop(620, 250, 0.32, 1.0, 0.12), 1500), f - 3, 0.12, 0.45, "a toy car of the next lane falls back: a falling bloop")
for i in range(6): S(lp(nrm(marimba(m2f(77 - (0, 1, 3, 5, 6, 8)[i]), 0.5)), 1500), BT["slower"] + 3.4 * i * (1 + 0.07 * i), 0.10, 0.4 - 0.05 * i, "SLOWER: steps down that get slower" if i == 0 else None, mus2)
# jealous: pizzicato creeps up in half steps ... "faster!"
st_ = np.arange(b_(JEA), fb(SURE) - 0.2, 0.5)
for i, b in enumerate(st_): S(add(nrm(pluck(m2f(62 + i), 0.8, r_(), 0.45, 0.5)), 0.4 * nrm(pluck(m2f(65 + i), 0.8, r_(), 0.45, 0.5))), Bf(b), 0.11 + 0.012 * i, -0.3 + 0.1 * i, "jealous: a pizzicato that creeps up" if i == 0 else None, mus2)
chord_pad((43, 55, 58, 62), JEA, JEA + 22, 0.055, 800); chord_pad((45, 55, 61, 64), JEA + 18, SURE + 1, 0.065, 1000, 0.3, 0.1)
S(add(nrm(thump(r_(), 150, 58, 1.0, 0.3, 0.07)), 0.35 * nrm(cymbal(0.7, r_(), 0.8, 0.7))), SURE, 0.26, 0, "SURE it was faster: they all jump")
for i, m in enumerate((69, 74, 77, 81)): S(nrm(tine(m2f(m), 0.9)), SURE + 0.4 * i, 0.10, -0.4 + 0.27 * i, None, mus2)
chord_pad((41, 53, 57, 60), BLT, GLI + 2, 0.055, 700, 0.3)
# the glide: dreamy; five sad ones nobody notices
chord_pad((46, 57, 62, 65, 69), GLI, GLI + 28, 0.07, 1000, 0.4); chord_pad((48, 55, 60, 64, 67), GLI + 24, SL0 + 1, 0.07, 1000, 0.3)
for i, q in enumerate(C["passes"]): S(lp(nrm(pluck(m2f((62, 60, 58, 57, 55)[i]) , 0.7, r_(), 0.5, 0.25)), 900), q["f"], 0.12, 0.5, "he passes three: three dull notes, nobody notices" if i == 0 else None, mus2)
# SLOW MOTION: groove, lines and a chord lean back together; YOU! is straight again
chord_pad((43, 55, 58, 62, 65), SL0 - 2, YOU + 1, 0.08, 1000, 0.15, 0.05, mus)
def bend(x, f0, f1, end=0.52):                       # read slower and slower from f0 to f1 (pitch and time fall together)
    a, z = ns(F(f0)), ns(F(f1)); u = np.arange(z - a) / (z - a); rate = 1 - (1 - end) * (0.5 - 0.5 * np.cos(np.pi * np.clip(u / 0.8, 0, 1))); pos = a + np.cumsum(rate) - rate[0]
    y = x.copy(); s0 = np.arange(x.shape[1]); y[:, a:z] = np.stack([np.interp(pos, s0, c) for c in x]); q = ns(0.004); y[:, z - q:z] *= np.linspace(1, 0, q); return y, rate
S0 = float(np.argmax(SLOW > 0) - 1); mus, RATE = bend(mus, S0, YOU); lan, _ = bend(lan, S0, YOU); low_, _ = bend(low_, S0, YOU); ev(S0, f"SLOW MOTION: the music bends down {-12 * np.log2(RATE[-1]):.0f} semitones")
S(sweep(F(YOU - SL0 - 1), [(0, 52), (1, 104)], ((1, 1.0), (2, 0.3))) * np.linspace(0.2, 1, ns(F(YOU - SL0 - 1))) ** 1.5, SL0, 0.15)
# YOU! (his word and the band: the one big moment)
YO = bus()
S(add(nrm(thump(r_(), 160, 44, 1.0, 0.6, 0.16)), 0.6 * nrm(dkick(r_()))), YOU, 0.40, 0, "YOU! THE PEAK: the whole band on one chord")
S(widen(lp(nrm(cymbal(0.9, r_(), 1.6, 0.8)), 7000), r_(), 11, 0.7), YOU, 0.14, 0, None, YO)
for i, m in enumerate((53, 60, 65, 69, 72, 77, 81, 84)): S(add(nrm(tine(m2f(m), 1.8)), 0.8 * nrm(marimba(m2f(m), 0.9)), 0.5 * nrm(glock(m2f(m), 0.6, r_(), 1.4))), YOU + 0.12 * i, 0.15, -0.6 + 0.17 * i, None, YO)
chord_pad((41, 53, 60, 65, 69), YOU, END - 2, 0.30, 1700, 0.01, 0.5, YO); chord_pad((50, 57, 60, 65), BL2, END + 1, 0.05, 700, 0.3, 0.3)
mus2 += 1.5 * YO
# THE TURTLE: three slow notes; the last one lands when she is level with him (or on her slow blink)
def shell(m, d, g, t0, p, vib=0.0):                  # a small round ocarina-like tone: almost a sine
    t = tt(d); ph = phase(m2f(m + vib * np.sin(TAU * 4.6 * t) * np.clip((t - 0.2) / 0.3, 0, 1))); e = (1 - np.exp(-t / 0.018)) * np.exp(-t / (d * 0.55))
    P(TU, fades((np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.07 * np.sin(3 * ph)) * e, 0.003, 0.08), t0, g, p); P(TU, nrm(musicbox(m2f(m + 12), 0.4, r_(), 0.8)), t0, 0.35 * g, p)
TURTLE = (69, 72, 65); TB = [q for q in C["turtle"] if q["f"] < YOU + 60 or q["f"] < LAU]; land_ = [q["f"] for q in TB if q["kind"] == "pass"]
land_ += [q["f"] for q in TB if q["kind"] == "blink" and all(abs(q["f"] - x) > 25 for x in land_) and q["f"] < LAU and q["f"] > Bf(0) + 40]; land_.sort()
for f in land_:
    slow = SL0 < f <= YOU; dt = 9.5 if slow else 6.6; g = 0.18 if slow else 0.11 if SURE < f < GLI or f < T0_ < f + 30 else 0.14; p = -0.25
    sh = -5 if chord(fb(f))[0] % 12 == 0 else 0      # over a C chord the same shape sits a fourth lower (it always ends on a chord tone)
    for i, m in enumerate(TURTLE): shell(m + sh, F((0.95 * dt, 0.95 * dt, 20)[i]) + 0.1, g * (0.85, 0.9, 1)[i], F(f - (2 - i) * dt), p, 0.12 if i == 2 else 0)
    ev(f, "THE TURTLE's three notes land" + (" (slow)" if slow else ""))

# ============================ SFX ============================
def pop(f_, q, g, nm, p=0.0): S(add(nrm(bloop(q, q * 2.4, 0.11, 1.0, 0.03)), 0.4 * nrm(G.plip(r_()))), f_, g, p, nm)
def gate_yawn(l, d):                                 # a slow round bend: up a little, then far down, while its filter opens and shuts (one tone, no formants: not a voice)
    n = ns(d); u = np.arange(n) / n; m = (57, 62, 67)[l] + np.interp(u, [0, 0.22, 0.4, 1], [0, 5, 4.5, -10]); m = ndimage.gaussian_filter1d(m, n * 0.04, mode="nearest"); ph = phase(m2f(m) * (1 + 0.006 * np.sin(TAU * 5 * u * d)))
    y = sum(np.sin(k * ph) / k ** 1.5 for k in range(1, 9)); fc = np.interp(u, [0, 0.35, 0.6, 1], [350, 1500, 900, 260]); y = shape(y, lambda T, Fq: 1 / (1 + (Fq[:, None] / np.interp(T, np.arange(n) / SR, fc)[None, :]) ** 3), 512, 128)
    return fades(y * np.interp(u, [0, 0.12, 0.4, 0.75, 1], [0, 0.7, 1, 0.55, 0]), 0.004, 0.05)
for q in C["naps"]:
    l, f = q["lane"], q["f"]; late = f > LAU; f1 = f + (2.5 if not late else 0); S(gate_yawn(l, F(13 if not late else 9)), f1, 0.15 if not late else 0.10, 0.1, f"gate {l} yawns and falls asleep")
    for i in range(5): S(lp(nrm(glock(m2f((77, 84, 89)[l] - (0, 2, 5, 7, 12)[i]), 0.4, r_(), 0.35)), 3200), f1 + 1.6 * i, 0.045, (-1) ** i * 0.3)       # the lamps go out one after the other
    if not late: S(lp(bloop(260, 150, 0.14, 1.0, 0.05), 700), f1 + 15, 0.08, 0.1, "... a tiny 'zz' bubble")
for h in C["hops"]:
    k = h["h"] / 0.42; big = h["h"] > 0.3
    if h.get("quiet") or h["w"] in ("ada", "kid"): continue
    S(bloop(210, 210 * (2.6 if big else 1.9), 0.24 if big else 0.13, 1.0, 0.08), h["f"], 0.20 if big else 0.08, 0, "THE HOP to the other line" if big else None)
    S(thump(r_(), 170, 70, 1.0, 0.25, 0.05), h["f"] + h["n"], 0.30 if big else 0.10, 0, "he lands" if big else None)
S(woosh(F(10), F(5), 250, 900), BT["wind"], 0.05, -0.2, "he winds up")
S(add(nrm(thump(r_(), 170, 48, 1.0, 0.4, 0.09)), 0.35 * nrm(G.woodblock(r_(), 420, 1.0, 0.1))), STOP, 0.44, 0, "STOPS: dead stop, the whole groove is gone")
t = tt(F(9)); S(lp(sum(np.sin(k * phase(m2f(72 - 14 * (t / t[-1]) ** 0.7))) / k ** 2 for k in (1, 2, 3)) * np.exp(-t / 0.13), 1500), STOP, 0.12, 0, "the turquoise voice sags")
for c, g in ((BT["gateCut"], .05), (GLI, .05), (SCR, .06), (END, .05)): S(woosh(F(12), F(5), 260, 1500), c - 5, g, 0.2 if c % 2 else -0.2)
S(lp(nrm(G.whoosh(F(16), r_(), F(3), 700, 180, 0.9, 0.2, 0.0)), 1800), CIN - 2, 0.09, 0, "the room goes round and dark")
S(add(nrm(bloop(300, 520, 0.12, 1.0, 0.04)), at(0.6 * nrm(bloop(300, 520, 0.12, 1.0, 0.04)), 0.09)), BT["beam"] - 1, 0.10, 0, "both eyes switch on")
pop(BT["bubble"], 400, 0.22, "the bubble pops on 'happened'"); pop(BT["tell"], 540, 0.24, "TELL ME pops on 'Tell'"); S(bloop(820, 380, 0.1, 1.0, 0.03), BT["labelsOff"], 0.10, 0, "the labels leave")
# THE LAST LAUGH: the glass comes down (soft), a pause, one round dry sound on her blink
SH = BT["shut"]; S(add(nrm(thump(r_(), 140, 60, 1.0, 0.25, 0.06)), 0.18 * nrm(lp(glock(1250, 0.4, r_(), 0.2), 3000))), SH, 0.21, -0.1, "the glass: a soft thud")
JOKE = max(q["f"] for q in C["turtle"] if q["kind"] == "blink"); S(add(nrm(bloop(190, 560, 0.15, 1.0, 0.045)), 0.55 * nrm(G.woodblock(r_(), 520, 1.0, 0.1))), JOKE, 0.36, 0.1, "THE LAST LAUGH: one round dry 'bop' on her blink")
S(sweep(F(TOTAL - LAU - 10), [(0, 46), (0.5, 60), (1, 92)], ((1, 1.0), (2, 0.4), (3, 0.12))), LAU + 5, 0.055, 0, "the station turns back to day")

# ============================ AMBIENCE + ROOMS ============================
air = circ(lambda z: lp(z, 420), np.stack([colored(N, r_(), 1.2), colored(N, r_(), 1.2)])); air *= 0.0045 / air.std()
amb += air * envf([(0, 0.7), (STOP, 1), (T0_, 1.2), (CIN, .8), (GLI, .8), (LAU, 1.4), (LC, 1.2), (TOTAL, 0.7)])
for l in range(3):                                   # a moving carpet hums very softly
    y = sum(a * np.sin(TAU * round(m2f((41, 45, 48)[l]) * k * N / SR) * TIME * SR / N) for k, a in ((1, 1), (2, .5), (3, .2))); gs = ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(GO[l], GO[l][0])), ns(0.12), mode="wrap"); amb += pan(y * gs * 0.0045, PANL[l])
hall = envf([(0, .4), (T0_, 1), (R1["a"], .7), (CIN - .5, .6), (CIN + .5, .35), (GLI, .8), (SL0, 1), (END, .5), (LAU, .5), (TOTAL, .4)])
IRC, IRS = make_ir(1.4, 171, hf=0.9), make_ir(0.4, 147, hf=1.3)
mus2 = mus2 + TU; mus2 = mus2 + 0.22 * circ(lambda z: convolve_st(z, IRC), mus2 * hall); sfx = sfx + 0.06 * circ(lambda z: convolve_st(z, IRS), sfx)
mus2 *= envf([(0, 1), (LAU, 1), (LAU + 4, 0), (LC - 1, 0), (LC, 1), (TOTAL, 1)])

# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x)]); return float(np.percentile(L, 80))
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 8)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = np.clip(0.5 * (np.median(wl) - wl), -3.5, 5.0); wr[[i for i, w in enumerate(words) if w["w"] == "YOU!"]] += 1.5; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST = 9.8, 12.0; duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gL, gD = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("GROOVE", -5.0), ("LINES", -5.0), ("DREAM", -1.5))); mus *= gG; low_ *= gG; lan *= gL; mus2 *= gD
bed = (mus + lan + mus2) * 10 ** (-3.5 * duck / 20) + sfx * 10 ** (-1.5 * duck / 20) + amb
bed = circ(lambda z: hp(z, 28), bed)
SOS = signal.butter(2, 180, "lowpass", fs=SR, output="sos"); BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BH = bed - BL      # bass + the rest (zero phase): under a word the bass gives way only half as much
IW = [(ns(w["s"]), ns(w["e"])) for w in words]; g = np.zeros(len(words))
def curve_g(g):                                      # per-word gains (dB) -> a curve; short pauses are bridged, long ones open up
    xs, ys = [], []
    for i, w in enumerate(words):
        nx = words[i + 1]["s"] if i + 1 < len(words) else words[0]["s"] + N / SR; xs += [w["s"], w["e"]]; ys += [g[i], g[i]]; gap = nx - w["e"]
        if gap > 0.16: r = min(0.12, gap * 0.4); xs += [w["e"] + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable"); return np.interp(TIME, xs[o], ys[o], period=N / SR)
speech = lambda x: bp(x, 300, 5000)                  # THE SPEECH BAND
vS = speech(v)
def ratios(b): z = speech(b); return np.array([rms(vS[:, p:q]) - rms(z[:, p:q]) for p, q in IW])
def ratiosF(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
want = np.full(len(words), MARGIN); want[0] = FIRST
def bed_at(g): c = curve_g(g); return BL * 10 ** (0.45 * c / 20) + BH * 10 ** (c / 20)
for _ in range(80):
    B = bed_at(g); d = np.minimum(ratios(B) - want, (ratiosF(B) - 6.5))
    if (d > -0.05).all(): break
    g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
    for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 5 dB at most
        if words[min(a_, b_e)]["w"][-1] not in ".!?" and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 5)
raw = v + B; CEIL = float(os.environ.get("CEIL", -2.1))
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
chk("length 1353600 stereo", mx.shape == (2, N), mx.shape)
def ff(path):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; e = e[e.rindex("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", e)[1]), float(re.search(r"LRA:\s+(-?[\d.]+) LU", e)[1])
fi, fp, fl = ff(tmp); chk("ffmpeg ebur128: -15 LUFS +- 0.3", abs(fi + 15) <= 0.3, f"{fi} LUFS (own meter {integrated(mx):.2f}), LRA {fl}"); chk("ffmpeg true peak <= -1.5 dBTP", fp <= -1.5, fp)
tpc = float(true_peak(np.concatenate([mx[:, -4800:], mx, mx[:, :4800]], 1))); chk("true peak over the loop seam <= -1.5", tpc <= -1.5, round(tpc, 2))
with tempfile.TemporaryDirectory() as td:
    q = ["ffmpeg", "-loglevel", "error", "-y"]; subprocess.run(q + ["-i", tmp, "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True); subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); aP = ff(td + "/a.wav")[1]
chk("true peak after AAC 256k <= -1.5", aP <= -1.5, aP)
rs, rf = ratios(B), ratiosF(B); i, j = int(np.argmin(rs)), int(np.argmin(rf))
print("word margins (speech band / full band, dB): " + " ".join(f"{w['w']}{a:.0f}/{b:.0f}" for w, a, b in zip(words, rs, rf)))
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB", rf.min() >= 6, f"worst {rf.min():.1f} ({words[j]['w']})")
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'You' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
spread = lambda x: float(np.max(x) - np.min(x)); chk("the voice sounds like one take (phrase spread <= 5 dB)", spread(lv2) <= 5, f"{spread(lv):.1f} -> {spread(lv2):.1f} dB")
sj = np.abs(mx[:, 0] - mx[:, -1]).max(); typ = np.percentile(np.abs(np.diff(mx[:, -ns(0.1):])), 99); h = hp(np.concatenate([mx[:, -SR:], mx[:, :SR]], 1), 9000); e = lambda a_, b_e: rms(h[:, SR + ns(a_):SR + ns(b_e)])
chk("loop seam clean (step <= normal steps; no click in the last 1 ms)", sj <= max(typ, 0.01) and e(-0.001, 0) <= e(-0.05, 0) + 9, f"step {sj:.4f} vs p99 {typ:.4f}; >9k last ms {e(-.001, 0):.0f} vs last 50 ms {e(-.05, 0):.0f} dB")
seam = np.concatenate([B[:, -ns(.4):], B[:, :ns(.4)]], 1); lsm = [rms(seam[:, k:k + ns(.1)]) for k in range(0, seam.shape[1] - ns(.1) + 1, ns(.1))]; chk("the bed runs through the seam (no hole)", min(lsm) > max(lsm) - 20, np.round(lsm, 0).tolist())
w1 = ns(0.1); lev = np.array([rms(mx[:, k:k + w1]) for k in range(0, N - w1 + 1, w1 // 2)]); k = int(np.argmin(lev)); chk("no accidental silence (every 0.1 s > -52 dB)", lev.min() > -52, f"quietest {lev.min():.1f} dB at frame {k * w1 / 2 / SPF:.0f}")
b1 = B * g_; hB = hp(np.concatenate([b1, b1[:, :SR]], 1), 11000)[:, :N]; q = ns(0.0005); en = np.sqrt(np.mean(hB[:, :N // q * q].reshape(2, -1, q) ** 2, axis=(0, 2))); chk("no clicks in the bed (0.5 ms bursts > 11 kHz stay < -36 dB)", 20 * np.log10(en.max() + EPS) < -36, f"{20 * np.log10(en.max() + EPS):.1f} dB at frame {int(np.argmax(en)) * q / SPF:.0f}")
dB = np.abs(np.diff(b1, axis=1)).max(0); chk("no sample jumps in the bed", dB.max() < 0.12, f"{dB.max():.3f} at frame {np.argmax(dB) / SPF:.0f}")
X = np.abs(np.fft.rfft(b1.mean(0))) ** 2; fq = np.fft.rfftfreq(N, 1 / SR); hi_ = 10 * np.log10(X[(fq > 6000)].sum() / X[(fq > 200)].sum()); chk("no harsh highs (bed > 6 kHz at least 14 dB under the rest)", hi_ < -14, f"{hi_:.1f} dB")
lvb = lambda a_, b_e, x=None: rms((b1 if x is None else x)[:, ns(F(a_)):ns(F(b_e)) - 5])
def cenf(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
o1, o2 = C["moves"][2][1] + 6, C["moves"][2][1] + 40; a1, a0 = rms(LN[1][:, ns(F(o1)):ns(F(o2))]), rms(LN[0][:, ns(F(o1)):ns(F(o2))]); c1, c0 = cenf(LN[1], o1, o2), cenf(LN[0], o1, o2)
chk("a line that moves sings, a line that stands is dull (hook: turquoise vs his yellow)", a1 > a0 + 6 and c1 > 2 * c0, f"{a1:.0f} dB, centroid {c1:.0f} Hz vs {a0:.0f} dB, {c0:.0f} Hz")
y1, y0 = lvb(RIV + 4, T0_ - 10, LN[0]), lvb(o1, o2, LN[0]); chk("his OLD yellow line sings as soon as he has left it", y1 > y0 + 6, f"{y1:.0f} vs {y0:.0f} dB")
gr = lvb(STOP + 2, T1_, mus * g_); chk("no groove between STOPS and the night", gr < -70, f"{gr:.0f} dB"); ps = lvb(WE["stops"] + 2, WF["now2"] - 1); chk("the pause is soft but alive (-45 .. -26 dB)", -45 < ps < -26, f"{ps:.1f} dB")
lo_ = lambda a_, b_e: rms(lp(b1, 140, 4)[:, ns(F(a_)):ns(F(b_e))]); chk("the turn is one big LOW sweep (< 140 Hz: 8 dB over the pause)", lo_(T0_ + 4, T1_) > lo_(RIV + 12, T0_ - 3) + 8, f"{lo_(T0_ + 4, T1_):.1f} vs {lo_(RIV + 12, T0_ - 3):.1f} dB")
cc, ch_ = cenf(hp(mus, 200), CIN + 6, SCR), cenf(hp(mus, 200), 2, 100); chk("the cinema is filtered (centroid < 0.6 of the hook)", cc < 0.6 * ch_, f"{cc:.0f} vs {ch_:.0f} Hz")
chk("slow motion bends down at least 7 semitones", -12 * np.log2(RATE[-1]) > 7, f"{-12 * np.log2(RATE[-1]):.1f} semitones over {S0:.0f}-{YOU}")
win12 = lambda x_, stop_: np.array([lvb(x, x + 12, x_) for x in range(0, stop_)])
W4 = win12(b1, LAU - 12); pk = int(np.argmax(W4)); chk("the YOU! chord is the loudest moment of the bed (up to the last laugh)", YOU - 6 <= pk <= END - 12, f"frames {pk}-{pk + 12}: {W4.max():.1f} dB; at the word itself {W4[YOU]:.1f}; next best elsewhere {np.delete(W4, range(YOU - 14, END)).max():.1f} dB")
W5 = win12(mx, TOTAL - 12); print(f"info: the whole mix at YOU! {W5[YOU - 4:YOU + 4].max():.1f} dB, its loudest 0.4 s {W5.max():.1f} dB at frame {int(np.argmax(W5))} (the voice itself decides this)")
chk("the voice is not squashed (its limiter takes at most 6 dB off a word's peak)", VGR.min() >= -6, f"{VGR.min():.1f} dB ({words[int(np.argmin(VGR))]['w']})")
mL = lvb(LAU + 5, LC - 3, (mus + lan + mus2) * g_); chk("no music in the last laugh", mL < -60, f"{mL:.0f} dB"); jk = lvb(JOKE, JOKE + 3); ot = max(lvb(x, x + 3) for x in [*range(LAU + 3, JOKE - 3), *range(JOKE + 6, LC - 4)]); chk("the joke sound stands alone (>= 5 dB over the rest of the last laugh)", jk > ot + 5, f"{jk:.1f} vs {ot:.1f} dB")
tr = [rms(speech(TU * gD)[:, ns(F(f)):ns(F(f + 12))]) - rms(speech(bed)[:, ns(F(f)):ns(F(f + 12))]) for f in land_]; chk("the turtle's last note stands out of the bed (its own share >= -6 dB)", min(tr) > -6, np.round(tr, 1).tolist())
chk("the turtle's motif lands on every pass", all(q["f"] in land_ for q in C["turtle"] if q["kind"] == "pass"), land_)
# --- the tune against well-known ones (intervals in semitones, any key): longest shared run
mel = [q[1] for q in sorted(MEL, key=lambda q: q[0])]; iv = np.diff(mel).tolist()
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67", "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64", "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60",
    "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71", "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62",
    "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67", "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60", "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62",
    "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62", "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62",
    "Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69", "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "It's a Small World": "64 65 67 76 72 74 72 72 71 71 62 64 65 74 71 72 71 69 67 67", "Star Wars": "55 55 55 60 67 65 64 62 72 67 65 64 62 72 67", "Star Trek TOS": "59 64 69 68 64 61 66 71 71 74"}.items()}
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((run(iv, x), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tune matches no well-known one (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for t_, nm in sorted(EV): print(f"  f{t_:6.1f}  {nm}")
    print("bed gains:", np.round(g, 0).astype(int).tolist()); M_ = (mus + mus2 + lan) * g_
    E_ = [0, 36, 62, 89, 123, STOP, RIV, T0_, PAL, GAT, PICK, R1["a"], R2["a"], R3["a"], BRN, CIN, BT["aud"], SCR, JEA, SURE, BLT, GLI, SL0, YOU, BL2, END, 786, LAU, LC, TOTAL]
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} groove {f3(mus * g_)} lines {f3(lan * g_)} pads/turtle {f3(mus2 * g_)} sfx {f3(sfx * g_)} mix {f3(mx)}")
    print("bed per 4 frames:", " ".join(f"{x}:{lvb(x, x + 4):.0f}" for x in range(0, TOTAL - 3, 4)))
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if all(OK): os.replace(tmp, os.path.join(HERE, "mix.wav")); print("ALL PASS -> mix.wav")
else: os.remove(tmp); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
