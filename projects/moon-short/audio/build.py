# Sound for "Moon" (THE MOON IS TRICKING YOUR BRAIN), Bean Stories: 816 frames @ 30 fps, 1305600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture (`node out/moon/cues.mjs`) + ../voice/words.json. No event time is typed here.
# MUSIC: a desert caravan at dusk (hand drum, double-strung plucks, hand pan, a round clay flute; D mixolydian, 141 BPM).
#   "Now the weird part": the drum stops, the harmony slips a third down, glass and crickets take over; the caravan comes back piece by piece in the moonlight (each lit house = one note of a climbing scale),
#   holds its breath, and GIANT! is the whole band at once. UPSIDE DOWN = the same tune turned upside down (mirrored, then fitted to the chords). THE ARGUMENT = a high pluck against a low reed, bar for bar.
# THE MOON = two stacked fifths on a hand pan. Low moon and high moon play it with the same sound; at "size!" both land on the same note together.
# Everything is built on a CIRCULAR time line (815 -> 0). mix.wav is replaced only when every check passes.
import json, os, re, subprocess, sys, tempfile
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase,
                 shape, make_ir, convolve_st, true_peak, momentary, widen, limiter, modal)
from instruments import m2f, glock, vibes, pluck, pad, cymbal, celesta, musicbox, fm_bell, sub_bass
import sfx_gen as G
from sfx_gen import thump, bloop, nrm

HERE = os.path.dirname(os.path.abspath(__file__))
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/moon/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "cues.mjs")
CJ = os.path.join(HERE, "cues.json"); subprocess.run(["node", CUES, CJ], check=True, stdout=subprocess.DEVNULL); C = json.load(open(CJ))
VOICE = os.environ.get("VOICE_DIR", "/home/user/moon-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (816, 1305600, 64, 48000)
R = np.random.default_rng(20261225); r_ = lambda: rng(int(R.integers(1 << 30)))
SPF = N / TOTAL
def F(f): return f * SPF / SR                       # frame -> s
def Bt(b): return b * N / NB / SR                   # beat -> s
def Bf(b): return b * TOTAL / NB                    # beat -> frame
def fb(f): return f * NB / TOTAL                    # frame -> beat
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
def add(*xs):
    y = np.zeros(max(len(x) for x in xs))
    for x in xs: y[:len(x)] += x
    return y
def at(x, d): return np.concatenate([np.zeros(ns(d)), x])
SY = []                                              # (frame, name, sound, gain, pan, how): how = hit | start | peak: every one is measured again below
sfx, amb, mus, mus2, big = (bus() for _ in range(5))
def S(x, f, g, p=0.0, name=None, how="hit"):         # x normalised to peak 1, g = peak gain
    x = x / (np.abs(x).max() + 1e-12); P(sfx, x, F(f), g, p)
    if name: SY.append((f, name, x, g, p, how))
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=None):    # a soft air sweep whose loudest point sits on peak_f (sp1 frames before, sp2 after)
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(ndimage.uniform_filter1d(x ** 2, ns(0.06))) + 1e-9)
    x = fades(x, 0.01, 0.04); x /= np.abs(x).max(); P(sfx, x, F(f0), g, p)
    if name: SY.append((peak_f, name, x, g, p, ("peak", f0)))
E1 = {}                                              # first frame of an event id
for q in C["events"]: E1.setdefault(q["id"], q["f"])
HUGE, TINY, WEIRD, SUN, RIGHT, CLICK, NEVER, ARC, GO, HIGH, FON, SAME, BRAIN, HOLD, GIANT, UPS, SHR, LAND, ARG, PUNCH, WHY, END, BUB, TELL, LAB, LAU, RISE, EARS, EYE, LC = (BT[k] for k in
    ("huge", "tiny", "weird", "sunOut", "right", "click", "never", "arc", "go", "high", "framesOn", "same", "brain", "hold", "giant", "upside", "shrink", "land", "argue", "punch", "why", "end", "bubble", "tell", "labelsOff", "laugh", "rise", "ears", "eye", "loopCut"))
GF = E1["giant"]; HOUSE = C["houses"]; H0 = HOUSE[0]["f"]; ROLL = C["roll"]

# ============================ HARMONY: D mixolydian; the weird part slips to B flat ============================
CH = {"D": (38, (2, 6, 9)), "C": (36, (0, 4, 7)), "G": (43, (7, 11, 2)), "Bm": (35, (11, 2, 6)), "Bb": (34, (10, 2, 4)), "Gm": (43, (7, 10, 2)), "F": (41, (5, 9, 0)), "Dm": (38, (2, 5, 9)), "G7": (43, (7, 11, 5)), "A7": (45, (9, 1, 7)), "Em": (40, (4, 7, 11)), "Asus": (45, (9, 2, 4)), "Eb": (39, (3, 7, 10))}
HARM = [(0, "D"), (4, "C"), (6, "D"), (8, "G"), (fb(TINY), "D"), (fb(WEIRD) - .1, "Bb"), (fb(RIGHT), "Gm"), (fb(CLICK), "F"), (fb(NEVER), "Bb"), (fb(BT["fit1"]), "C"), (fb(ARC) - .1, "Dm"), (fb(HIGH), "F"), (fb(FON) - .1, "G7"), (fb(SAME) - .05, "Dm"),
        (fb(BRAIN) - .1, "Bb"), (fb(H0) - .1, "F"), (fb(BT["hills"]), "C"), (fb(WF["next"]), "G"), (fb(WF["it"]), "Em"), (fb(WF["makes"]), "Asus"), (fb(HOLD), "A7"), (fb(GIANT) - .1, "D"), (fb(UPS), "Bm"), (fb(ROLL["down"]), "Eb"), (fb(SHR), "Gm"), (fb(LAND), "D"),
        (fb(ARG), "Bm"), (fb(WF["still"]), "Em"), (fb(PUNCH), "G"), (fb(WHY), "A7"), (fb(END) - .1, "D"), (58, "C"), (59, "G"), (60, "D"), (fb(LC) - .1, "A7")]
assert all(a[0] < b[0] for a, b in zip(HARM, HARM[1:])), HARM
def chord(b):
    b = (b + 1e-6) % NB
    return CH[[c for a, c in HARM if b >= a][-1]] if b >= HARM[0][0] else CH[HARM[-1][1]]
def near(pcs, lo): return [m for m in range(lo, lo + 26) if m % 12 in pcs][:6]

# ============================ THE CARAVAN'S INSTRUMENTS ============================
def dum(v=1.0): return fades(modal(0.55, [(76, 1.0, 0.15), (128, .35, .07), (187, .16, .05)], None, 0.28, 0.02) + 0.25 * lp(r_().standard_normal(ns(0.55)), 900) * np.exp(-tt(0.55) / 0.008), 0.0008, 0.05)
def tek(v=1.0): return fades(modal(0.16, [(410, 1.0, .028), (655, .6, .02), (1010, .35, .013)], r_()) + 0.5 * bp(r_().standard_normal(ns(0.16)), 900, 4200, 1) * np.exp(-tt(0.16) / 0.012), 0.0006, 0.03)
def oud(m, d=0.7, br=0.45): return add(pluck(m2f(m), 0.7, r_(), d, br), at(0.8 * pluck(m2f(m) * 1.0035, 0.7, r_(), d, br), 0.007), 0.3 * pluck(m2f(m - 12), 0.7, r_(), d, 0.2))
def handpan(m, d=1.5, v=1.0): f = m2f(m); return fades(modal(d, [(f, 1.0, .5), (2 * f, .5 * v, .34), (2.997 * f, .24 * v, .2), (5.1 * f, .05 * v, .05), (0.5 * f, .15, .3)], None) + 0.12 * lp(r_().standard_normal(ns(d)), 1200) * np.exp(-tt(d) / 0.01), 0.001, 0.08)
def flute(m, d, slide=-0.6):                          # a small clay flute: nearly a sine, a soft chiff, late vibrato
    t = tt(d + 0.08); ph = phase(m2f(m + slide * np.exp(-t / 0.022) + 0.14 * np.sin(TAU * 5.1 * t) * np.clip((t - 0.16) / 0.2, 0, 1))); e = (1 - np.exp(-t / 0.014)) * np.interp(t, [0, d * .85, d + 0.08], [1, .75, 0])
    return fades((np.sin(ph) + .16 * np.sin(2 * ph) + .11 * np.sin(3 * ph)) * e + 0.05 * bp(r_().standard_normal(len(t)), 1200, 4000, 1) * (0.3 * e + np.exp(-t / 0.025)), 0.002, 0.03)
def reed(m, d):                                       # the low clay reed of the argument: odd harmonics, round, no formants
    t = tt(d + 0.05); ph = phase(m2f(m + 0.5 * np.exp(-t / 0.03))); e = (1 - np.exp(-t / 0.012)) * np.interp(t, [0, d * .7, d + .05], [1, .7, 0]); return fades(lp(sum(np.sin(k * ph) / k ** 1.4 for k in (1, 2, 3, 5, 7)), 1500) * e, 0.002, 0.03)

# ---- the tune (beat, midi, beats): long-short-long, always leaning over the bar line; tested below against well-known ones
HOOK = [(-.5, 69, .5), (0, 74, .75), (.75, 78, .75), (1.5, 76, .5), (2, 81, .75), (2.75, 79, .25), (3, 78, .5), (3.5, 74, .5), (4, 76, .75), (4.75, 72, .75), (5.5, 79, .5), (6, 78, .75), (6.75, 76, .25), (7, 69, .75), (8, 71, .5), (8.5, 74, .5)]
b0 = 56                                               # the reprise starts on the bar of "Has this happened"
OUTRO = [(b0 - .25, 69, .25), (b0, 74, .75), (b0 + .75, 78, .75), (b0 + 1.5, 76, .5), (b0 + 2, 79, .75), (b0 + 2.75, 76, .25), (b0 + 3, 74, .5), (b0 + 3.5, 71, .5), (b0 + 4, 74, .5), (b0 + 4.5, 78, .3)]
MEL = [q for q in HOOK if q[0] < fb(TINY) - .3] + [q for q in OUTRO if q[0] < fb(LAU) - .2]
def on(f, a, b): return a <= f < b
def section(b):                                       # drum low, drum high, shaker, bass, plucked riff
    f = Bf(b % NB)
    if f >= LC - 1: return (1, 1, 1, 1, 1)
    if f < C["print"]["cut"] - 1: return (1, 1, 1, 1, 1)
    if f < TINY - 2: return (.5, .7, .6, 0, .5)
    if f < RIGHT: return (0, 0, 0, 0, 0)              # TINY .. the weird part: no caravan
    if f < NEVER: return (0, 0, .35, .4, .0)
    if f < ARC - 1: return (.45, 0, .5, .5, .3)
    if f < FON: return (.6, .45, .6, .7, .55)
    if f < SAME - 1: return (0, .7, .7, 0, .5)
    if f < H0 - 1: return (.75, .6, .7, .8, .6)
    if f < HOLD: k = (f - H0) / (HOLD - H0); return (.7 + .3 * k, .45 + .55 * k, .5 + .5 * k, .45, .5 + .4 * k)
    if f < GIANT - 1: return (0, 0, 0, 0, 0)          # THE HELD BREATH
    if f < UPS: return (1, 1, 1, 1, 1)
    if f < SHR: return (.4, .3, .5, .5, .35)
    if f < ARG - 1: return (0, 0, .4, 0, 0)
    if f < END - 1: return (.55, .75, .5, 0, 0)
    if f < LAU - 1: return (1, 1, 1, 1, 1)
    return (0, 0, 0, 0, 0)                            # the last laugh
DR, SH, BS, RF, LD = (bus() for _ in range(5))
SW = lambda q: 0.03 if q % 2 else 0                   # a light sway on the off sixteenths
for q in range(NB * 4):
    b = q / 4; K, T, H, B, A = section(b); bar = b % 4; ro, pcs = chord(b); tm = Bt(b + SW(q))
    if K and bar in (0, 2, 2.75): P(DR, dum(), tm, .50 * K * {0: 1, 2: .8, 2.75: .5}[bar])
    if T and bar in (.75, 1.5, 3, 3.5): P(DR, tek(), tm, .19 * T * {.75: .6, 1.5: 1, 3: 1, 3.5: .55}[bar], .22)
    if T > .9 and int(b // 4) % 2 and bar in (3.25, 3.75): P(DR, tek(), tm, .09, .35)
    if H: P(SH, lp(G.hat(r_(), 1.0, .07, .02 if q % 4 == 2 else .011), 9000), tm, H * (.028, .018, .062, .022)[q % 4], -.35)
    if B and bar in (0, 1.5, 2, 3.5): m = ro + (0, 7, 0, 7)[(0, 1.5, 2, 3.5).index(bar)] ; m -= 12 if m > 47 else 0; P(BS, lp(add(nrm(sub_bass(m2f(m), .30, .8)), .55 * nrm(pluck(m2f(m), .7, r_(), .5, .3))), 1300), tm, .24 * B * (1, .6, .85, .55)[(0, 1.5, 2, 3.5).index(bar)])
    pat = {0: 0, .75: 2, 1: 1, 1.5: 3, 2.25: 1, 2.5: 2, 3: 0, 3.25: 1, 3.75: 2}
    if A and bar in pat: P(RF, nrm(oud(near(pcs, 55)[pat[bar]])), tm, .105 * A * (1.15 if bar in (0, 1.5, 3) else .8), -.4)
for b, m, d in MEL:
    P(LD, nrm(flute(m, Bt(d) * .93)), Bt(b), .155, .08); P(LD, nrm(handpan(m, 1.2)), Bt(b), .095, -.12); P(LD, nrm(oud(m, .6, .6)), Bt(b), .05, .3)
WET = make_ir(1.0, 211, hf=1.3); CAN = make_ir(2.0, 223, hf=1.1, pre=0.03)
dry = DR + SH + BS + RF + LD; mus = dry + .10 * circ(lambda z: convolve_st(z, WET), hp(.6 * DR + SH + RF + 1.2 * LD, 300))
full = np.concatenate([mus[:, :ns(F(C["print"]["cut"]))], mus[:, ns(F(END)):ns(F(LAU - 2))]], 1); g0 = 10 ** ((-17.0 - integrated(full)) / 20); mus *= g0
mus *= envf([(0, 1), (TINY - 1.5, 1), (TINY - .1, 0), (RIGHT - 4, 0), (RIGHT - 1, 1), (H0 - 1, 1), (H0 + 4, .75), (HOLD - .3, .75), (HOLD + 1.2, 0), (GIANT - 1, 0), (GIANT - .5, .8), (GF + 5, .35), (WE["giant"], .35), (WE["giant"] + 1, .8), (UPS, 1), (LAU - 1.5, 1), (LAU + .5, 0), (LC - 2, 0), (LC - .5, 1), (TOTAL, 1)])
# moonlight: the caravan is veiled until the giant moon opens it
CUT = [(0, 15000), (TINY, 15000), (WEIRD, 1300), (ARC - 2, 2000), (ARC, 3000), (SAME, 4200), (H0, 3500), (HOLD, 15000), (UPS - 1, 15000), (UPS + 5, 3000), (ROLL["down"], 1500), (SHR, 1700), (ARG, 5000), (END - 2, 6000), (END, 15000), (TOTAL, 15000)]
fcC = lambda T: np.exp(np.interp((T - PAD / SR) % (N / SR), [F(f) for f, _ in CUT], [np.log(c) for _, c in CUT]))
mus = circ(lambda z: np.stack([shape(c, lambda T, Fq: 1 / np.sqrt(1 + (Fq[:, None] / fcC(T)[None, :]) ** 4), 1024, 256) for c in z]), mus)

# ============================ COLOURS: pads, the moon's hand pan, glass, the houses' scale ============================
def M(x, f, g, p=0.0): P(mus2, nrm(x), F(f), g, p)
def cpad(ms, f0, f1, g, warm=900, att=.4, rel=.4, buf=None):
    x = pad([m2f(m) for m in ms], max(F(f1 - f0) - rel, .1), .6, r_(), min(att, F(f1 - f0) * .4), rel, warm); P(mus2 if buf is None else buf, x / np.abs(x).max(), F(f0), g)
MOON = (50, 57, 64)                                   # THE MOON: two stacked fifths
def moon(f, g, sh=0, p=0.0, dt=1.4):
    for i, m in enumerate(MOON): M(handpan(m + sh + 12, 2.0), f + dt * i, g * (1, .85, .7)[i], p - .12 + .12 * i)
cpad((50, 57, 62, 66), LC, TOTAL + HUGE + 4, .045, 800, .5, .8); moon(HUGE, .20)
# TINY .. the silent looks: a tiny music box alone, then two dry plucks that ask "?" (which also mark the looks)
for i, (f, m) in enumerate(((BT["look1"], 62), (BT["look2"], 65), (BT["deadpan"], 61))): S(oud(m, .5, .5), f, .13, (-.3, .3, 0)[i], ("he looks at the print", "... at the moon", "... deadpan")[i])
cpad((38, 57, 62), TINY + 8, WEIRD + 2, .022, 500, .3, .3)
# THE WEIRD PART: glass over a slipped harmony, slow and uneven; no beat
cpad((46, 58, 62, 64, 69), WEIRD - 2, RIGHT + 3, .085, 800, .12, .4)
gl = (88, 82, 76, 86, 81, 74, 84, 78 + 1, 76)
for i in range(len(gl)): f = WEIRD + i * Bf(1) * .375 * (1 + .03 * i); M(fm_bell(m2f(gl[i]), 1.6, .6, 3.01, 1.1, .12, .5), f, .046 * (1 - .05 * i), (-1) ** i * .6) if f < RIGHT else None
moon(WEIRD, .13, -4, 0, 2.4)
for i, m in enumerate((81, 86, 88, 93, 98)): M(musicbox(m2f(m), .5, r_(), 1.6), SUN + 2.4 * i, .035, -.6 + .3 * i)          # the first stars
cpad((43, 58, 62, 65), RIGHT, CLICK + 2, .055, 900, .2, .2); cpad((41, 57, 60, 67), CLICK, NEVER + 3, .06, 1000, .05, .3); cpad((46, 58, 62, 69), NEVER, BT["fit1"] + 2, .05, 900, .2, .3); cpad((48, 55, 64, 67), BT["fit1"], ARC + 3, .05, 1000, .2, .3)
# THE ARC: the same three notes low ... and up there
moon(ARC, .19, 0, -.3); moon(HIGH, .17, 12, .3); cpad((50, 57, 65, 69), ARC, HIGH + 2, .05, 800); cpad((53, 57, 64, 69), HIGH, FON + 2, .05, 1000); cpad((43, 59, 65, 69), FON, SAME + 1, .05, 1100, .2, .1)
T = [WF["moon3"], WF["high"], WF["moon4"], FON, WF["the5"]]                      # the heads go left / right like at tennis
for i, b in enumerate(np.arange(np.ceil(fb(ARC) * 2) / 2, fb(FON), .5)): M(G.woodblock(r_(), 760 if i % 2 else 1020, 1, .08), Bf(b), .045, .65 if i % 2 else -.65)
cpad((50, 57, 62, 65), SAME, BRAIN + 1, .06, 1200, .02, .3)
# THE BRAIN: each house that lights up is the next note of one climbing scale
SC = [m for m in range(67, 110) if m % 12 in (2, 4, 7, 9, 11)]                    # g a b d e: fits every chord of the climb
for q in HOUSE: k = q["i"] / (len(HOUSE) - 1); S(add(nrm(celesta(m2f(SC[q["i"] % len(SC)]), .7, r_(), .6) * np.exp(-tt(.6) / .16)), .5 * nrm(handpan(SC[q["i"] % len(SC)], .4) * np.exp(-tt(.4) / .1))), q["f"], .13 + .06 * k, float(np.clip(q["x"] / 9, -.8, .8)), f"house {q['i']} lights up")
cpad((46, 58, 62, 65), BRAIN, H0 + 1, .05, 800); cpad((41, 57, 60, 67), H0, BT["hills"] + 1, .05, 900); cpad((48, 55, 60, 64), BT["hills"], WF["next"] + 1, .055, 1000); cpad((43, 59, 62, 67), WF["next"], WF["it"] + 1, .06, 1100); cpad((40, 59, 64, 67), WF["it"], WF["makes"] + 1, .065, 1200); cpad((45, 57, 62, 64, 69), WF["makes"], HOLD + 1, .07, 1400, .1, .1)
# THE HELD BREATH: almost nothing; one thin tone creeps up
n = ns(F(GIANT - HOLD - 1)); u = np.arange(n) / n; ph = phase(m2f(57 + 12 * u ** 1.6)); y = (np.sin(ph) + .3 * np.sin(2 * ph)) * (.15 + .85 * u ** 2) * (1 + .25 * np.sin(TAU * np.cumsum(5 + 9 * u) / SR)); P(mus2, fades(y, .05, .012) / 1.6, F(HOLD), .05)
# GIANT!: the whole band on one chord (THE PEAK)

for i, m in enumerate((38, 45, 50, 57, 62, 66, 69, 74, 78, 81, 86)): x = add(nrm(handpan(m, 2.0)), .7 * nrm(oud(m, 1.2, .7)), .35 * nrm(glock(m2f(m + (12 if m < 74 else 0)), .6, r_(), 1.4))); P(big, nrm(x), F(GF) + .003 * i, .26, -.65 + .13 * i)
cpad((38, 50, 57, 62, 66, 69), GF, UPS + 2, .50, 1700, .008, .35, big); P(big, widen(lp(nrm(cymbal(.9, r_(), 1.7, .8)), 6500), r_(), 11, .7), F(GF), .20)
for i, (b, m) in enumerate(((0, 74), (.375, 78), (.75, 81), (1.125, 86))): P(big, nrm(flute(m, .28 if i < 3 else .5)), F(GF) + Bt(b), .20, .1)
AF = WE["giant"] + 1; P(big, nrm(add(nrm(dum()), .8 * nrm(thump(r_(), 110, 40, 1, .5, .14)))), F(AF), .60)
for i, m in enumerate((50, 57, 62, 66, 69, 74, 78)): P(big, add(nrm(handpan(m, 1.0)), .6 * nrm(oud(m, .7, .7))), F(AF) + .004 * i, .20, -.6 + .2 * i)          # the word is over: the band once more, open
BIGC = big.copy()                                    # (the chord belongs to the moment GIANT!)
# UPSIDE DOWN: the opening bar mirrored round its first note, each note then moved to the nearest chord tone, sleepy, on glass + pan
b1 = np.ceil(fb(ROLL["down"]) * 2) / 2; MIR = [(b1 + (b - 0) * .75, 2 * 74 - m + 0) for b, m, d in HOOK if 0 <= b < 4]
for b, m in MIR:
    if Bf(b) < ARG - 3: m = min(near(chord(b)[1] + ((10, 3) if Bf(b) < SHR else ()), 55) + near(chord(b)[1], 67), key=lambda z: abs(z - m)); M(handpan(m, 1.4), Bf(b), .10, -.3); M(musicbox(m2f(m + 12), .5, r_(), 1.0), Bf(b), .05, .4)
cpad((47, 54, 62, 66), UPS, ROLL["down"], .055, 900); cpad((39, 58, 62, 67), ROLL["down"], SHR + 2, .055, 750); cpad((43, 58, 62, 67), SHR, LAND, .045, 900, .1, .2); cpad((50, 57, 62, 66), LAND, ARG + 1, .04, 900, .1, .3)
moon(LAND + 2, .10, 12)
# THE ARGUMENT: high pluck (ADA) against low reed (PAL); sneaking bass plucks underneath
AR = C["argue"]
for i, q in enumerate(AR):
    nx = AR[i + 1]["f"] if i + 1 < len(AR) else END; ro, pcs = chord(fb(q["f"])); ada = q["w"] == "ada"; ln = near(pcs, 69 if ada else 47); nn = int(np.clip((nx - q["f"]) / 3.2, 1, 5)); idx = ((2, 0, 1, 3, 2) if ada else (2, 3, 1, 2, 0))[:nn]
    for j, k in enumerate(idx):
        x = add(nrm(oud(ln[k], .4, .75)), .4 * nrm(G.woodblock(r_(), 1300, 1, .06))) if ada else nrm(reed(ln[k], F(2.4)))
        S(x, q["f"] + 3.19 * j, .15 if ada else .16, -.5 if ada else .5, f"{q['w']} argues" if j == 0 else None)
for b in np.arange(np.ceil(fb(ARG)), fb(END) - .3, 1): M(oud(chord(b)[0] + (12 if chord(b)[0] < 40 else 0), .4, .3), Bf(b), .10, 0)
cpad((47, 54, 62, 66), ARG, WF["still"], .035, 700); cpad((45, 55, 61, 64), WHY, END + 1, .055, 1100, .2, .08)
cpad((50, 57, 62, 66), END, Bf(58), .05, 1000, .1); cpad((48, 55, 64, 67), Bf(58), Bf(59) + 1, .05, 1000, .1, .1); cpad((43, 59, 62, 67), Bf(59), Bf(60) + 1, .05, 1000, .1, .1); cpad((50, 57, 62, 66), Bf(60), LAU + 1, .05, 1000, .1, .1)

# ============================ SFX: every visible event ============================
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(m2f(m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t))); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def pop(f, q, g, nm, p=0.0): S(add(nrm(bloop(q, q * 2.3, .11, 1.0, .03)), .35 * nrm(tek())), f, g, p, nm)
def land(f, g, nm, p=0.0, lo=1.0): S(add(nrm(thump(r_(), 175 * lo, 68 * lo, 1.0, .28, .055)), .5 * nrm(tek())), f, 1.25 * g, p, nm)
def spring(m, d=.4): t = tt(d); ph = phase(m2f(m + 5 * np.exp(-t / .1) * np.sin(TAU * 9 * t))); return fades((np.sin(ph) + .2 * np.sin(2 * ph)) * np.exp(-t / .13) * (1 - np.exp(-t / .003)), .002, .04)
done = set()
for a in C["cuts"]:                                   # soft air on the cuts, the loudest point on the cut
    if any(abs(a - q) <= 1 for q in (WEIRD, H0, GIANT, PUNCH, TELL, LAU, LC)): continue       # (these have their own sound or change of music)
    woosh(a, a - 6, a + 7, .10, 900, 4600, (-1) ** len(done) * .25, f"cut {a}"); done.add(a)
# the moon
for q in C["moon"]:
    f, z, k, kd = q["f"], q.get("b", q["f"]), q["k"], q["kind"]; d = F(z - f)
    if kd == "rise": t = tt(d); u = t / d; ph = phase(m2f(33 + 12 * u ** .8)); S((np.sin(ph) + .5 * np.sin(2 * ph) + .25 * np.sin(3 * ph)) * (1 - np.exp(-t / .02)) * np.interp(u, [0, .5, .9, 1], [.5, 1, .8, 0]), f % TOTAL, .11, 0, "the moon rises (across the loop)", "start")
    elif kd == "inflate": S(add(nrm(slide(53 + 5 * k, 65 + 7 * k, max(d, .16) + .05, .3, .7)), .10 * nrm(lp(colored(ns(d + .05), r_(), .5), 1500) * np.hanning(ns(d + .05)))), f, .36 + .04 * k, 0, f"the moon grows ({k})"); S(lp(spring(59 + 9 * k, .2) * np.exp(-tt(.2) / .06), 2500), z, .16 + .10 * k, 0, "... and wobbles")
    elif kd == "deflate": S(slide(84 if k < 1 else 86, 60 if k < 1 else 55, d + .03, .12, .8), f, .13, 0, "the moon shrinks: a smooth slide down")
    elif kd == "shake":
        for i in range(4): S(slide(69 - i % 2 * 4, 66 - i % 2 * 4, .10, .15), f + i * (z - f) / 4, .10, (-1) ** i * .4, "the moon shakes its head: no-no" if i == 0 else None)
    elif kd == "travel": S(slide(50, 74, d, .2, .8), f, .10, -.2, "the moon travels up its arc")
    elif kd == "wake": S(add(nrm(bloop(520, 780, .1, 1, .03)), at(.7 * nrm(bloop(620, 930, .1, 1, .03)), .05)), f, .12, 0, "the moon wakes up")
    elif kd == "breath": woosh(z - 5, f, z - 1, .04, 350, 1300); S(lp(colored(ns(.25), r_(), .6), 1500) * np.exp(-tt(.25) / .08) * (1 - np.exp(-tt(.25) / .004)), f, .10, 0, "the moon takes a breath")
    elif kd == "giant": S(slide(38, 62, d + .05, .4, .6), f, .42, 0, "GIANT: it bursts open")
gn = 0
for q in C["events"]:
    f, k, i = q["f"], q["kick"], q["id"]
    if i == "huge": S(add(nrm(dum()), .7 * nrm(thump(r_(), 150, 46, 1, .5, .13)), .12 * nrm(lp(cymbal(.7, r_(), 1.2, .7), 6000))), f, .40, 0, "HUGE!: a big low drum")
    elif i == "foxThud": land(f, .26, "the fox falls on its back", .3, 1.25); S(lp(colored(ns(.2), r_(), .3), 2500) * np.exp(-tt(.2) / .05), f, .05, .3)
    elif i == "printLand": S(add(nrm(tek()), .7 * nrm(thump(r_(), 220, 110, 1, .2, .04))), f, .20, .15, "the print lands on the rock")
    elif i == "tiny":
        for j, (dt, g) in enumerate(((0, .20), (7.5, .055), (15, .022))): S(add(nrm(glock(m2f(98), .7, r_(), .9)), .7 * nrm(bloop(1500, 2300, .07, 1, .02))), f + dt, g, (0, -.6, .6)[j], "TINY: one tiny 'plink' (and its canyon echo)" if j == 0 else None)
    elif i == "click": S(add(nrm(G.switch_click(r_())), .8 * nrm(tek()), .8 * nrm(handpan(77, 1.2)), .6 * nrm(handpan(84, 1.2))), f, .26, 0, "the frame clicks round the moon: it fits")
    elif i == "fit": S(add(nrm(G.woodblock(r_(), 620, 1, .1)), .8 * nrm(handpan((74, 74, 74)[gn % 3], .8)), .3 * nrm(G.switch_click(r_()))), f, .15, (-.35, 0, .35)[gn % 3], "it fits again: the SAME note"); gn += 1
    elif i == "same":
        S(add(nrm(dum()), .5 * nrm(G.switch_click(r_())), *(.55 * nrm(handpan(m, 1.8)) for m in (62, 62.04, 74))), f, .30, 0, "SAME SIZE: both frames shut on one note")
        for p in (-.7, .7): S(add(nrm(handpan(74, 1.8)), .4 * nrm(glock(m2f(86), .6, r_(), 1.2))), f, .12, p)
    elif i == "giant": x = nrm(add(nrm(thump(r_(), 130, 36, 1, 1.0, .28)), .7 * nrm(dum()))); P(big, x, F(f), .80); SY.append((f, "GIANT!: the whole band", x, .80, 0, "hit"))
    elif i == "shrinkLand": S(add(nrm(G.woodblock(r_(), 900, 1, .1)), .8 * nrm(glock(m2f(86), .6, r_(), .8)), .5 * nrm(thump(r_(), 260, 140, 1, .15, .03))), f, .20, 0, "the little moon lands: tick")
    elif i == "ears":
        for j in (0, 1): S(add(nrm(spring(64 + 5 * j, .35)), .6 * nrm(bloop(260 + 90 * j, 720 + 200 * j, .13, 1, .04)), .4 * nrm(tek())), f + 2.2 * j, (.35, .30)[j], (-.3, .3)[j], "THE LAST LAUGH: two ears flop up" if j == 0 else None)
# the fox: little round squeaks of a toy, never an animal's voice
def sq(m0, m1, d=.09): return slide(m0, m1, d, .1)
for q in C["fox"]:
    f, k = q["f"], q["kind"]; p = .4
    if k == "sigh": S(slide(86, 79, .28, .08, 1, .3), f, .085, p, "the fox sighs (a toy whistle)")
    elif k == "fall": S(slide(88, 69, F(E1["foxThud"] - f), .1, 1.3), f, .10, p, "the fox tips over")
    elif k == "pose": S(add(sq(81, 86), at(sq(86, 91), .07)), f, .08, p, "the fox poses")
    elif k == "sniff": S(lp(bp(colored(ns(.09), r_(), 0), 900, 4200, 1), 5000) * np.exp(-tt(.09) / .03) * (1 - np.exp(-tt(.09) / .003)), f, .075, p, "the fox sniffs at the pea")
    elif k == "tilt": S(sq(76, 83, .16), f, .08, p, "the fox tilts its head")
    elif k == "puff": S(add(sq(70, 78, .14), .3 * lp(colored(ns(.14), r_(), .4), 2500)), f, .07, p, "the fox puffs its cheeks")
    elif k == "joy": S(slide(79, 98, .5, .1, .7, .4), f, .16, p, "the fox is lifted by joy")
    elif k == "land": land(f, .50, "the fox lands", p, 1.6)
    elif k == "nod": S(add(sq(84, 79, .07), .5 * nrm(G.woodblock(r_(), 1500, 1, .06))), f, .16, p, "the fox nods: yes")
    elif k == "yawn": S(slide(81, 72, .5, .1, 1.4, .15), f, .07, p, "the fox yawns (a falling whistle)")
    elif k == "eye": S(add(nrm(glock(m2f(98), .6, r_(), .5)), nrm(bloop(900, 1500, .06, 1, .02))), f, .22, 0, "one eye opens: plink")
# hops
for h in C["hops"]:
    f, e = h["f"], h["f"] + h["n"]; k = min(1, h["h"] / .3); p = {"fox": .4, "ada": -.4, "pal": .4}.get(h["w"], 0)
    if h.get("quiet"): continue
    if h["w"] == "print": S(add(nrm(bloop(300, 760, .16, 1, .06)), .25 * nrm(lp(G.page(r_()), 5000))), f, .13, .1, "the print hops out"); continue
    if all(abs(f - q["f"]) > 1.5 for q in C["events"]): S(bloop(230 + 60 * (h["w"] == "fox"), 480 + 200 * (h["w"] == "fox"), .12, 1, .04), f, .19 + .05 * k, p, f"{h['w']} hops")
    if e not in (E1["shrinkLand"], ) and all(abs(e - q["f"]) > .5 for q in C["fox"] if q["kind"] == "land"): land(e, .16 + .06 * k, f"{h['w']} lands", p, 1.2)
# the photo
S(slide(62, 86, F(C["flash"] - BT["crouch"]) - .02, .1, 1.6) * np.linspace(.15, 1, ns(F(C["flash"] - BT["crouch"]) - .02)), BT["crouch"], .035)
S(add(lp(nrm(G.switch_click(r_())), 7500), at(lp(.7 * nrm(G.switch_click(r_())), 7500), .045), .5 * nrm(lp(colored(ns(.35), r_(), .3), 3800) * np.exp(-tt(.35) / .09))), C["flash"], .28, .1, "the camera flash: clack + a soft puff of light")
t = tt(F(C["print"]["land"] - C["print"]["up"]) * .5); S(lp(np.sin(phase(150 + 60 * t / t[-1])) * (.6 + .4 * np.sign(np.sin(TAU * 34 * t))), 1600) * np.interp(t, [0, .01, t[-1] * .8, t[-1]], [0, 1, .8, 0]), C["print"]["up"], .12, .1, "the camera feeds the print out")
# the last sun strip goes out; the moonlight comes
S(slide(57, 33, F(RIGHT - SUN), .4, .7), SUN, .17, 0, "the last sun strip goes out: a low slide down")
woosh(SUN + 3, SUN - 4, RIGHT, .05, 1500, 300)
# the square frame: lift, pops, slide (the click, the fits, the "same" are above)
for i, q in enumerate(C["frame"]):
    if q["id"] == "lift": S(slide(57, 69, .28, .2), q["f"], .10, -.2, "the print's little moon lifts off")
    elif q["id"] == "pop": pop(q["f"], 330 + 0 * i, .16, "a square frame pops on", -.5 if i % 2 else .5)
    elif q["id"] == "slide": d = F(E1["same"] - q["f"]) - .03; S(add(slide(50, 62, d, .2), slide(74, 62, d, .2)), q["f"], .10, 0, "low and high moon slide together: two tones meet")
# the camera rolls
S(slide(47, 45, F(ROLL["start"] - ROLL["windup"]), .4), ROLL["windup"], .09, -.3, "the camera winds up")
rl = np.abs(np.gradient(np.interp(np.arange(ns(F(ROLL["settled"] - ROLL["start"]))) / SPF + ROLL["start"], np.arange(TOTAL), C["frames"]["roll"]))); rl = ndimage.gaussian_filter1d(rl, ns(.015)); rl /= rl.max(); u = np.arange(len(rl)) / len(rl)
y = (lambda ph: np.sin(ph) + .45 * np.sin(2 * ph) + .2 * np.sin(3 * ph))(phase(m2f(38 + 21 * rl))) * (.12 + .88 * rl); y = fades(y, .006, .04) / np.abs(y).max(); P(sfx, np.stack([y * np.cos(np.pi / 2 * u), y * np.sin(np.pi / 2 * u)]) * 1.3, F(ROLL["start"]), .20); SY.append((ROLL["start"], "THE WORLD TURNS UPSIDE DOWN: a sweep that follows the camera", y, .20, 0, "start"))
S(add(nrm(thump(r_(), 120, 48, 1, .4, .09)), .4 * nrm(tek())), ROLL["down"], .44, 0, "... and it settles"); S(add(nrm(bloop(420, 260, .16, 1, .05)), .3 * nrm(tek())), ROLL["hat"], .25, -.3, "the hat drops off")
# argue punch, labels
S(add(nrm(dum()), .4 * nrm(tek())), PUNCH, .22, 0, "STILL ARGUE: a drum hit"); S(add(nrm(dum()), nrm(tek())), WHY, .16, 0, "why!")
pop(BUB, 400, .22, "the bubble pops on 'happened'"); pop(TELL, 540, .24, "TELL ME pops on 'Tell'"); S(bloop(820, 380, .1, 1, .03), LAB, .10, 0, "the labels leave")
# THE LAST LAUGH: a second "huge moon" rises with the real one's own sound, a bit too proudly ... two ears
y = slide(33, 47, F(EARS - RISE) - .06, .5, .7); S(y, RISE, .20, 0, "a second golden moon rises", "start"); moon_ = [S(handpan(m + 12, .7), RISE + 3.5 * i, .10) for i, m in enumerate(MOON)]

# ============================ AMBIENCE + ROOMS ============================
night = np.interp(FR, np.arange(TOTAL + 1), np.append(C["frames"]["night"], C["frames"]["night"][0])); lab = envf([(0, 1), (ARG - .5, 1), (ARG + .5, .35), (END - .5, .35), (END + .5, 1), (TOTAL, 1)])
air = circ(lambda z: lp(z, 420), np.stack([colored(N, r_(), 1.2), colored(N, r_(), 1.2)])); air *= .0050 / air.std()
gust = .75 + .35 * np.sin(TAU * 3 * TIME * SR / N + 1) + .2 * np.sin(TAU * 7 * TIME * SR / N)            # whole cycles per loop
hol = circ(lambda z: bp(z, 430, 640, 1), np.stack([colored(N, r_(), .5), colored(N, r_(), .5)])); hol *= .0022 / hol.std()
amb = (air + hol * gust) * gust * lab
def cri(f0, ph): e = np.maximum(0, np.sin(TAU * 1.0 * np.round(N / SR * 31) * FR / TOTAL)) * np.clip((np.sin(TAU * round(N / SR * 1.9) * FR / TOTAL + ph) - .45) * 6, 0, 1); return np.sin(TAU * f0 * TIME) * ndimage.uniform_filter1d(e, ns(.004), mode="wrap")
amb += (pan(cri(round(4150 * N / SR) * SR / N, 0), -.6) + .7 * pan(cri(round(4620 * N / SR) * SR / N, 2.2), .65)) * .0042 * np.clip(night, 0, 1) * lab
BENV = envf([(0, 0), (GIANT - 3, 0), (GIANT - 2, 1), (GF + 4, 1), (GF + 9, .28), (AF - 1.5, .28), (AF - .5, .5), (UPS - 2, 1), (UPS + 6, .12), (UPS + 20, 0), (TOTAL, 0)])
big = big * BENV; mus2 = mus2 + big; mus2 = mus2 + .22 * circ(lambda z: convolve_st(z, CAN), mus2 * lab); DRYSFX = sfx.copy(); sfx = sfx + .10 * circ(lambda z: convolve_st(z, WET), sfx * lab)
mus2 *= envf([(0, 1), (HOLD - 1, 1), (HOLD + 1, .5), (GIANT - 3, .5), (GIANT - 1.5, .15), (GIANT - .2, 1), (LAU, 1), (LAU + 4, 0), (LC - 1, 0), (LC, 1), (TOTAL, 1)])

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
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = np.clip(0.5 * (np.median(wl) - wl), -3.5, 5.0); wr[[i for i, w in enumerate(words) if w["w"] == "GIANT!"]] += 3.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST = 9.8, 12.0; duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gD, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("GROOVE", -5.0), ("COLOR", -1.0), ("SFX", 0.0))); mus *= gG; mus2 *= gD; sfx *= gS
bed = (mus + mus2) * 10 ** (-3.5 * duck / 20) + sfx * 10 ** (-1.5 * duck / 20) + amb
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
chk("length 1305600 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'The' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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

# --- the story in the music
def cen(a_, b_e): return cenf(hp(b1, 150), a_, b_e)
def chroma(a_, b_e):
    s_ = (mus + mus2)[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > 100) & (f_ < 2000)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
cr = float(chroma(0, TINY - 4) @ chroma(WEIRD, RIGHT)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the opening < 0.75)", cr < .75, f"{cr:.2f}")
gr = lvb(WEIRD, RIGHT - 5, mus * g_); go_ = lvb(0, TINY - 4, mus * g_); chk("... and the caravan is gone there (>= 30 dB under the opening)", gr < go_ - 30, f"{gr:.0f} vs {go_:.0f} dB")
win12 = lambda x_, a_, z_: np.array([lvb(x, x + 12, x_) for x in range(a_, z_)])
W4 = win12(b1, 0, LAU - 12); pk = int(np.argmax(W4)); el = np.delete(W4, range(GIANT - 12, UPS + 1)).max(); chk("GIANT! is the loudest moment of the bed", GIANT - 6 <= pk <= UPS and W4.max() >= el + 2, f"frames {pk}-{pk + 12}: {W4.max():.1f} dB, next best elsewhere {el:.1f} dB at {[x for x in range(len(W4)) if W4[x] == el]}, at the word {W4[GIANT]:.1f}")
hb = lvb(WE["it2"] + 1, GIANT - 6); chk("the held breath before it is at least 12 dB under it, but alive", W4.max() - 12 > hb > -48, f"{hb:.1f} dB")
mL = lvb(LAU + 5, LC - 3, (mus + mus2) * g_); chk("no music in the last laugh", mL < -60, f"{mL:.0f} dB"); jk = lvb(EARS, EARS + 4); ot = max(lvb(x, x + 4) for x in range(WE["below"] + 1, EARS - 4)) if WE["below"] + 1 < EARS - 4 else lvb(WE["below"], EARS - 1); chk("the ears are the comic hit (>= 6 dB over the frames before)", jk > ot + 6, f"{jk:.1f} vs {ot:.1f} dB")
# --- EVENT SYNC, measured on the signal: (1) where each sound really starts / peaks, (2) where it sits in the finished effects track (cross-correlation), (3) what is left audible in the bed
STEM = DRYSFX + big; bad, cor, aud = [], [], []; CV = 10 ** (-1.5 * duck / 20) * 10 ** (curve_g(g) / 20)
def onset(x, how):
    a = np.abs(x if x.ndim == 1 else x.mean(0)); 
    if isinstance(how, tuple): return ndimage.gaussian_filter1d(a, ns(.012)).argmax() / SPF + how[1]
    e_ = ndimage.maximum_filter1d(a, ns(.004)); return np.argmax(e_ >= (.25 if how == "hit" else .05) * a.max()) / SPF
NAMED = bus()                                        # the track minus every OTHER effect at its expected place = this one alone, wherever it really is
for f, nm, x, gg, p, how in SY: P(NAMED, x, F(how[1] if isinstance(how, tuple) else f), gg, p)
REST = STEM - NAMED
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
for f, nm, x, gg, p, how in SY:
    o_ = onset(x, how); o_ = o_ - f if isinstance(how, tuple) else o_
    L_ = len(x) if isinstance(how, tuple) else min(len(x), ns(.15)); f0_ = how[1] if isinstance(how, tuple) else f; i0 = ns(F(f0_)); k3 = ns(F(3)); idx = (np.arange(-k3, L_ + k3) + i0) % N; pat_ = np.asarray(x[:L_]); PV = np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]); pat0 = np.pad(x, (k3, L_ + k3))[:L_ + 2 * k3]; w_ = PV @ REST[:, idx]
    cc = signal.correlate(w_ + pan(pat0 * gg, p).T @ PV, pat_, "valid", "fft"); lag = (int(np.argmax(cc)) - k3) / SPF; cor.append((abs(lag), nm, f, lag))
    if abs(o_) > 1: bad.append((nm, f, round(float(o_), 2)))
    if isinstance(how, tuple): a0_, L2 = ns(F(f - 2)), ns(F(4))
    else: a0_, L2 = ns(F(f)), ns(.12)
    own = np.zeros((2, L2))                           # everything that belongs to this one moment (+-1.5 frames)
    for f2, _, x2, g2, p2, h2 in SY:
        if abs(f2 - f) <= 1.5:
            o2 = ns(F(h2[1] if isinstance(h2, tuple) else f2)) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
            own[:, k_] += pan(x2[k_ - o2] * g2, p2)
    idx = (np.arange(L2) + a0_) % N; own += BIGC[:, idx] * BENV[idx] * (gD / gS) if abs(f - GF) <= 1.5 else 0; own *= CV[idx] * g_ * gS; rest = b1[:, idx] - own
    aud.append((max(rms(bp(own, *q)) - rms(bp(rest, *q)) for q in BANDS), nm, f))
worst = max(abs(onset(x, h_) - f if isinstance(h_, tuple) else onset(x, h_)) for f, nm, x, gg, p, h_ in SY); chk(f"event sync: all {len(SY)} effects start (sweeps on cuts: peak) within 1 frame", not bad, bad or f"worst {worst:.2f} frames")
cor.sort(reverse=True); chk("event sync, found again in the finished effects track by cross-correlation: within 1 frame", cor[0][0] <= 1, [(c_[1], c_[2], round(c_[3], 2)) for c_ in cor[:3]])
aud.sort(); chk("every effect stands out of the rest of the bed in at least one octave band (>= 0 dB)", aud[0][0] >= 0, [(a_[1], a_[2], round(a_[0], 1)) for a_ in aud[:16]])
need = {("event " + q["id"], q["f"]) for q in C["events"]} | {("moon " + q["kind"], q["f"] % TOTAL) for q in C["moon"]} | {("frame " + q["id"], q["f"]) for q in C["frame"]} | {("fox " + q["kind"], q["f"]) for q in C["fox"]} | {("argue " + q["w"], q["f"]) for q in C["argue"]} | {("house", q["f"]) for q in HOUSE}
need |= {("hop " + h["w"], h["f"]) for h in C["hops"] if not h.get("quiet")} | {("landing " + h["w"], h["f"] + h["n"]) for h in C["hops"] if not h.get("quiet")} | {("beat " + k_, BT[k_]) for k_ in ("flash", "printUp", "printLand", "tiny", "look1", "look2", "deadpan", "sunOut", "click", "go", "same", "giant", "roll0", "roll1", "hatOff", "shrink", "land", "punch", "why", "bubble", "tell", "labelsOff", "rise", "ears", "eye")} | {("cut", a) for a in C["cuts"] if a != LAU}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1 and q[1] not in (WEIRD, LC)]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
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
    print("GIANT margins", ratios(bed)[[i for i, w in enumerate(words) if w["w"] == "GIANT!"]], "bed / mix per 3 frames:", " ".join(f"{x}:{lvb(x, x + 3):.0f}/{lvb(x, x + 3, mx):.0f}" for x in range(524, 574, 3)), "\nmix loudest 12-frame spots", [(int(x), round(float(lvb(x, x + 12, mx)), 1)) for x in range(0, TOTAL - 12, 12) if lvb(x, x + 12, mx) > -15.8])
    for t_, nm, x, gg, p, h_ in sorted(SY, key=lambda q: q[0]): print(f"  f{t_:6.1f}  {nm}")
    print("bed gains:", np.round(g, 0).astype(int).tolist())
    E_ = [0, HUGE, 61, C["print"]["cut"], TINY, BT["react"], WEIRD, RIGHT, NEVER, ARC, FON, SAME, BRAIN, H0, HOLD, GIANT, UPS, SHR, ARG, PUNCH, END, TELL, LAU, EARS, LC, TOTAL]
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} caravan {f3(mus * g_)} colours {f3(mus2 * g_)} sfx {f3(sfx * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if all(OK): os.replace(tmp, os.path.join(HERE, "mix.wav")); print("ALL PASS -> mix.wav")
else: os.remove(tmp); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
