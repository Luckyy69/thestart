# Sound for "Sandwich" (WHY MOM'S FOOD TASTES BETTER), Bean Stories: 828 frames @ 30 fps, 1324800 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture on every build: `node out/sandwich/cues.mjs` (beats, events, counter, chewing, lanterns ...) + moves.mjs (flights, landings, bites, chews of the sandwiches / people / candies) + ../voice/words.json.
# MUSIC: a picnic band in A major, swung, 139 BPM (small nylon-string strums, plucked bass, brushes, a hand drum, a toy squeeze-box with a bell on top).
#   THE STACKING = the tune's own notes, one per layer. BORING! = the squeeze-box runs out of air. "Now the weird part" = the band is gone, F lydian, one note per lantern.
#   INSIDE THE HEAD = a tiny retro diner jukebox in C (organ triplets, walking bass, twang), heard through a small speaker; on BORED! the record runs down.
#   THE STUDY = bright, clean clockwork in E; the counter climbs one scale up to thirty. THE STAR SANDWICH hops in on the first notes of the tune. NEW! = the whole band.
#   THE LAST LAUGH = the tune is cut off one note before its end; dry air and slow chewing; the loop pickup answers it.
# Everything is built on a CIRCULAR time line (827 -> 0). mix.wav is replaced only when every check passes.
import json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase,
                 shape, make_ir, convolve_st, true_peak, momentary, widen, limiter, modal)
from instruments import m2f, glock, pluck, pad, cymbal, celesta, musicbox, fm_bell, sub_bass
import sfx_gen as G
from sfx_gen import thump, bloop, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/sandwich-short/audio"); os.makedirs(OUT, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/sandwich/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
def timing(): return live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/sandwich-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (828, 1324800, 64, 48000)
R = np.random.default_rng(20270114); r_ = lambda: rng(int(R.integers(1 << 30)))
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
SY = []                                              # [frame, name, sound (peak 1), gain, pan, how]: how = hit | start | ("peak", first frame): every one is placed, balanced and measured again below
def S(x, f, g, p=0.0, name="", how="hit"): SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(ndimage.uniform_filter1d(x ** 2, ns(0.06))) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
LAND0, MOM, SAME2, BORING, CAPY1, BLINK1, WEIRD, SUN, THINK, IR0, IR1, MAKE, STUDY, CLOUD, IMAG, THIRTY, POPF, BOWL0, BOWLL, ATE, LESS, OFFD, FIRST, RISE, FREEZE, DIN2, BORED, CHEW, BUT2, DOORS, ENTER, ARR, SPLIT1, NEW, END, BUB, TELL, LAB, GONE, TURN, CAPY2, LOOK, BLINK2, LC = (BT[k] for k in
    ("land0", "mom", "same", "boring", "capy1", "blink1", "weird", "sunGo", "think", "iris0", "iris1", "make", "study", "cloud", "imagined", "thirty", "pop", "bowl0", "bowlLand", "ate", "less", "offended", "first", "rise", "freeze", "diner2", "bored", "chew", "but2", "doors", "enter", "arrive", "split1", "new", "end", "bubble", "tell", "labelsOff", "gone", "turn", "capy2", "look", "blink2", "loopCut"))
STACK = C["shots"][1]["a"]; YOURS = BT["but"]; SAG = C["sag"]; HOPS3 = C["star"]["hops"]
EV = C["events"]; slump = next(q["f"] for q in EV if q["id"] == "bored"); DOORF = next(q["f"] for q in EV if q["id"] == "doors")

# ============================ HARMONY ============================
CH = {"A": (45, (9, 1, 4)), "D": (38, (2, 6, 9)), "E7": (40, (4, 8, 2)), "F#m": (42, (6, 9, 1)), "Bm": (47, (11, 2, 6)), "Esus": (40, (4, 9, 11)), "F": (41, (5, 9, 0)), "Bb": (46, (10, 2, 5)), "Dm": (38, (2, 5, 9)), "G7": (43, (7, 11, 5)), "C": (36, (0, 4, 7)), "Am": (45, (9, 0, 4)),
      "E": (40, (4, 8, 11)), "C#m": (37, (1, 4, 8)), "B": (47, (11, 3, 6)), "G#m": (44, (8, 11, 3)), "Fm": (41, (5, 8, 0))}
HARM = [(0, "A"), (MOM - 1, "D"), (WF["makes"] + 1, "E7"), (STACK, "F#m"), (C["lands"]["twins"][1] - 1, "D"), (C["lands"]["twins"][3] - 1, "E7"), (C["lands"]["twins"][4] - 1, "A"), (YOURS, "Bm"), (WF["is"] - 1, "E7"), (BORING, "A"),
        (WEIRD, "F"), (WF["part"], "Bb"), (THINK, "Dm"), (WF["brain"], "G7"), (IR1 - 1, "C"), (C["ghosts"][1]["land"] - 1, "Am"), (C["ghosts"][2]["land"] - 1, "F"), (WF["you"], "G7"), (MAKE - 1, "C"),
        (STUDY, "E"), (WF["people"], "C#m"), (IMAG, "A"), (WF["eating2"] - 1, "B"), (THIRTY - 1, "E"), (WF["candies"] + 4, "C#m"), (POPF, "F#m"), (BOWL0, "B"), (LESS, "C#m"), (OFFD, "G#m"), (WF["ones"], "E"),
        (FIRST, "Bm"), (FREEZE, "Esus"), (DIN2, "C"), (WF["brain2"], "Am"), (WF["is2"], "F"), (WF["already"] + 5, "G7"), (BORED, "Fm"), (BUT2, "D"), (WF["sandwich"], "F#m"), (HOPS3[-1], "Bm"), (SPLIT1, "E7"), (NEW - 1, "A"), (NEW + 14, "E7"), (END, "A"), (Bf(58) - 1, "D"), (Bf(59) - 1, "E7"), (Bf(60) - 1, "A"), (LC - 1, "E7")]
assert all(a[0] < b[0] for a, b in zip(HARM, HARM[1:])), HARM
def chordf(f): f = (f + .01) % TOTAL; return CH[[c for a, c in HARM if f >= a][-1]]
def near(pcs, lo): return [m for m in range(lo, lo + 26) if m % 12 in pcs][:6]

# ============================ THE PICNIC BAND ============================
def drum(): return fades(modal(0.4, [(98, 1.0, 0.10), (166, .3, .05), (243, .12, .03)], None, 0.35, 0.015) + 0.2 * lp(r_().standard_normal(ns(0.4)), 1100) * np.exp(-tt(0.4) / 0.006), 0.0008, 0.05)
def brush(d=.16): t = tt(d); return fades(lp(bp(r_().standard_normal(len(t)), 1300, 5200, 1), 6500) * (1 - np.exp(-t / .004)) * np.exp(-t / .035), .001, .03)
def clap2(): return add(*(at(fades(bp(r_().standard_normal(ns(.09)), 900, 3200, 1) * np.exp(-tt(.09) / .016), .0008, .02), d) for d in (0, .011, .019)))
def nylon(m, d=.5, br=.42): return pluck(m2f(m), .7, r_(), d, br, .23)
def strum(ms, up=False, d=.34):                       # a small nylon-string chord, short
    y = np.zeros(ns(d + .06)); q = ms[::-1] if up else ms
    for i, m in enumerate(q): x = nrm(nylon(m, d)) * np.interp(tt(d), [0, d * .45, d], [1, .7, 0]); G._place_mono(y, x * (.8 if up else 1), i * .008)
    return y
def bassp(m, d=.36): return lp(add(nrm(sub_bass(m2f(m), d - .08, .8)), .6 * nrm(pluck(m2f(m), .7, r_(), d, .3))), 1500)
def box(m, d, wob=.11, bright=2600, slide=0.0):       # a toy squeeze-box: two reeds a little out of tune, soft start
    t = tt(d + .07); e = (1 - np.exp(-t / .018)) * np.interp(t, [0, d * .8, d + .07], [1, .85, 0]); y = 0
    for det, a in ((-wob / 2, 1), (wob / 2, .85)):
        ph = phase(m2f(m + det + slide * np.exp(-t / .03))); y = y + a * sum(np.sin(k * ph + k) / k ** g for k, g in ((1, 1), (2, 1.15), (3, 1.0), (4, 1.5), (5, 1.25), (6, 1.7), (7, 1.5)) if m2f(m) * k < 9000)
    return fades(lp(y * e, bright), .003, .02)
def bell(m, d=.9): return add(nrm(glock(m2f(m), .5, r_(), d)), .3 * nrm(celesta(m2f(m), .5, r_(), d)))

# ---- the tune (beat, midi, beats), swung: a skip up, then a giggle down; tested below against well-known ones and the last two films
HOOK = [(-.67, 64, .3), (-.33, 69, .3), (0, 76, .6), (.67, 73, .3), (1, 81, .9), (2, 78, .6), (2.67, 76, .3), (3, 73, .6), (3.67, 71, .3), (4, 74, .6), (4.67, 78, .3), (5, 83, .9)]
b0 = 56; FAN = fb(NEW)
FANF = [(FAN, 81, .6), (FAN + .67, 85, .3), (FAN + 1, 88, .55)]
OUTRO = [(b0, 76, .6), (b0 + .67, 73, .3), (b0 + 1, 81, .9), (b0 + 2, 78, .6), (b0 + 2.67, 74, .3), (b0 + 3, 76, .6), (b0 + 3.67, 80, .3), (b0 + 4, 83, .5)]
MEL = [q for q in HOOK if q[0] < fb(STACK) - .2] + [q for q in OUTRO if q[0] < fb(GONE) - .15]
def section(f):                                       # hand drum, brushes, shaker, bass, strums
    f = f % TOTAL
    if f >= LC - 1 or f < STACK - 1: return (1, 1, 1, 1, 1)
    if f < YOURS - 1: return (.7, .5, .6, .8, .75)
    if f < WF["is"] - 1: return (.5, .4, .4, .7, .6)
    if f < THINK - 1: return (0, 0, 0, 0, 0)          # BORING!, the capybara, the light goes: no band
    if f < IR0: return (0, 0, .5, .55, 0)
    if f < STUDY - 1: return (0, 0, 0, 0, 0)          # the diner has its own band
    if f < IMAG: return (.45, 0, .5, .6, 0)
    if f < THIRTY - 1: return (.6, .35, .7, .75, .35)
    if f < POPF: return (.4, .3, .5, .7, .4)
    if f < LESS - 1: return (.5, .4, .6, .7, .5)
    if f < FIRST - 1: return (0, 0, .4, .55, 0)
    if f < FREEZE - 1: return (.3, .2, .5, .6, .35)
    if f < BUT2 - 1: return (0, 0, 0, 0, 0)
    if f < DOORF - 1: return (0, 0, .4, .5, .4)
    if f < SPLIT1: return (.6, .5, .7, .8, .7)
    if f < NEW - 4: return (.9, .8, 1, .9, .9)
    if f < NEW - 1: return (0, 0, 0, 0, 0)            # a breath
    if f < GONE - 1: return (1, 1, 1, 1, 1)
    return (0, 0, 0, 0, 0)                            # the last laugh
DR, SH, BS, UK, LD = (bus() for _ in range(5))
for q in range(NB * 3):                               # the swung grid: thirds of a beat
    b = q / 3; sub = q % 3; bar = (q // 3) % 4; f = Bf(b); K, T, H, B, A = section(f)
    if sub == 1: continue
    ro, pcs = chordf(f); tm = Bt(b)
    if sub == 0:
        if K and bar in (0, 2): P(DR, drum(), tm, .42 * K * (1 if bar == 0 else .8))
        if T and bar in (1, 3): P(DR, nrm(brush()), tm, .10 * T, .15); P(DR, nrm(clap2()), tm, .055 * T, -.25) if T >= 1 else None
        if B: m = ro + (0, 0, 7 if ro < 44 else -5, 0)[bar]; P(BS, nrm(bassp(m)), tm, .25 * B * (1, .0, .9, .0)[bar]) if bar % 2 == 0 else None
        if A and bar % 2: P(UK, nrm(strum(near(pcs, 60)[:4])), tm, .150 * A, -.3)
    else:
        if K and bar in (1, 3): P(DR, drum(), tm, .15 * K)
        if B and bar == 3: P(BS, nrm(bassp(ro + (7 if ro < 44 else -5), .2)), tm, .15 * B)
        if A: P(UK, nrm(strum(near(pcs, 60)[:4], True, .2)), tm, .075 * A * (1 if bar % 2 else .6), -.3)
    if H: P(SH, lp(G.hat(r_(), 1.0, .07, .018 if sub == 0 else .010), 9000), tm, H * ((.030, .050, .030, .050)[bar] if sub == 0 else .038), .35)
for i, (b, m, d) in enumerate(MEL):
    P(LD, nrm(box(m, Bt(d) * .95, slide=-.4)), Bt(b), .150, .12); P(LD, bell(m + 12), Bt(b), .035, .35); P(LD, nrm(nylon(m, .5, .6)), Bt(b), .055, -.1)
    if d >= .55: P(LD, nrm(box(near(chordf(Bf(b))[1], m - 9)[0], Bt(d) * .8)), Bt(b), .045, -.2)      # a low second voice under the long notes
WET = make_ir(.8, 311, hf=1.4); HALL = make_ir(1.7, 323, hf=1.1, pre=.025)
dry = DR + SH + BS + UK + LD; mus = dry + .09 * circ(lambda z: convolve_st(z, WET), hp(.4 * DR + SH + UK + 1.2 * LD, 300))
full = np.concatenate([mus[:, :ns(F(STACK))], mus[:, ns(F(END)):ns(F(GONE - 2))]], 1); g0 = 10 ** ((-17.0 - integrated(full)) / 20); mus *= g0
mus *= envf([(0, 1), (BORING - 1, 1), (BORING + 4, 0), (THINK - 3, 0), (THINK - 1, .85), (IR0, .85), (IR1 - 2, 0), (STUDY - 2, 0), (STUDY - .5, .85), (FREEZE - .5, .85), (FREEZE + 2, 0), (BUT2 - 2, 0), (BUT2 - .5, .8), (SPLIT1, 1), (NEW - 3, 1), (NEW - 1.2, .1), (NEW - .5, 1), (GONE - 1, 1), (GONE + .3, 0), (LC - 1.5, 0), (LC - .5, 1), (TOTAL, 1)])

# ============================ COLOURS ============================
mus2, big, dine = bus(), bus(), bus()
def M(x, f, g, p=0.0, buf=None): P(mus2 if buf is None else buf, nrm(x), F(f), g, p)
def cpad(ms, f0, f1, g, warm=900, att=.4, rel=.4, buf=None):
    x = pad([m2f(m) for m in ms], max(F(f1 - f0) - rel, .1), .6, r_(), min(att, F(f1 - f0) * .4), rel, warm); P(mus2 if buf is None else buf, x / np.abs(x).max(), F(f0), g)
STK = (69, 73, 76, 78, 81)                            # one note per layer: the stack is a chord that grows
STKW = (69, 72, 76, 77, 81)                           # ... and the same, seen strangely
cpad((57, 61, 64, 69), LC, TOTAL + MOM, .035, 900, .3, .4); cpad((50, 57, 62, 66), MOM, STACK, .04, 1000, .05, .3)
cpad((47, 54, 62, 66), YOURS, BORING, .035, 700, .2, .15)
# BORING!: the squeeze-box runs out of air: a full chord that slides down, slower and slower, and gets dull
d = F(CAPY1 - SAG) - .05; t = tt(d); u = t / d; bend = -9 * u ** 1.5 + .35 * u * np.sin(TAU * np.cumsum(5.5 - 3.5 * u) / SR); y = 0
for m, a in ((45, 1.0), (52, .7), (57, .9), (61, .6), (64, .5)):
    for det in (-.09, .09): ph = phase(m2f(m + bend + det * (1 + 2 * u))); y = y + a * sum(np.sin(k * ph + k) / k ** 1.15 for k in range(1, 8))
y = shape(y, lambda T_, Fq: 1 / np.sqrt(1 + (Fq[:, None] / (2600 * (260 / 2600) ** np.clip(T_ / d, 0, 1))[None, :]) ** 4), 1024, 256) * np.interp(u, [0, .02, .5, .85, 1], [0, 1, .8, .45, 0])
SAGX = fades(y, .004, .03); S(SAGX, SAG, .34, 0, "BORING!: the squeeze-box runs out of air", "start")
# THE WEIRD PART: F lydian. The sun's low slide and one note per lantern are in the effects below (they are events of the picture)
cpad((41, 57, 60, 64, 71), WEIRD - 1, WF["part"] + 3, .10, 800, .06, .4); cpad((46, 58, 62, 64, 69), WF["part"], THINK + 2, .085, 850, .3, .4)
for i, m in enumerate((88, 83, 81, 76)): M(fm_bell(m2f(m), 1.5, .6, 3.01, 1.0, .12, .5), WEIRD + Bf(.67) * i, .055 * (1 - .12 * i), (-1) ** i * .5)
cpad((50, 57, 60, 65), THINK, WF["brain"] + 1, .04, 700, .2, .3); cpad((43, 59, 62, 65), WF["brain"], IR1 + 1, .05, 1000, .3, .1)
for i, b in enumerate(np.arange(np.ceil(fb(THINK) * 3) / 3, fb(IR0) + .3, 1 / 3)):           # tiptoe
    if i % 3 != 1: pcs = chordf(Bf(b))[1]; M(nylon(near(pcs, 57)[(0, 0, 2, 3, 0, 1)[i % 6]], .3, .5), Bf(b), .055, -.4 if i % 2 else .3)
# ---- THE DINER JUKEBOX (organ triplets, walking bass, brushes, a twang), played into its own bus and heard through a small speaker
def organ(ms, d):
    t = tt(d + .03); y = sum(a * np.sin(TAU * m2f(m) * k * t + m * k) for m in ms for k, a in ((.5, .3), (1, 1), (2, .55), (3, .28), (4, .12))); return fades(y * (1 - np.exp(-t / .004)) * np.interp(t, [0, d * .7, d + .03], [1, .8, 0]) * (1 + .25 * np.sin(TAU * 6.3 * t)), .002, .02)
def jukebox(buf, b_a, b_b, half=1, t0=0.0):           # from beat to beat (on the same grid); half = 2: half as fast
    for q in range(int(round((b_b - b_a) * 3 / half))):
        b = b_a + q * half / 3; f = Bf(b); ro, pcs = chordf(f); tm = Bt(b) - t0; v = near(pcs, 60)[:3]
        P(buf, nrm(organ(v, Bt(half / 3) * .7)), tm, .115 * (1, .7, .8)[q % 3], .2)
        if q % 3 == 0: P(buf, nrm(bassp(near(pcs, 36)[(0, 1, 2, 1)[(q // 3) % 4]] if q else ro, .4)), tm, .22); P(buf, nrm(brush()), tm, .07, -.2) if (q // 3) % 2 else None
        if q % 3 != 1: P(buf, nrm(nylon(near(pcs, 67)[(0, 2, 3, 1)[q % 4]], .5, .9)) * (1 + .5 * np.sin(TAU * 7 * tt(.5))) / 1.5, tm, .075, -.45)
def speaker(x): return np.tanh(1.6 * lp(hp(x, 170, 2), 3600, 2)) / 1.6
jb = bus(); q0 = np.ceil(fb(IR1) * 3 - .5) / 3; jukebox(jb, q0, fb(STUDY) - .05); jb = speaker(jb) * envf([(0, 0), (IR1 - 1.5, 0), (IR1 - .5, 1), (STUDY - 1.5, 1), (STUDY, 0), (TOTAL, 0)]); dine += jb
# the tired one: half speed, wobbling, and on BORED! the record runs down
b1 = fb(DIN2); jb = np.zeros((2, ns(F(CHEW - DIN2) + 1))); L_ = jb.shape[1]
_N = N; tmp = bus(); jukebox(tmp, b1, fb(CHEW), 2, Bt(b1)); jb = tmp[:, :L_]; t = np.arange(ns(F(CHEW - DIN2))) / SR; ts, te = F(BORED - DIN2), F(slump + 9 - DIN2)
rate = (.93 + .02 * np.sin(TAU * .9 * t) + .006 * np.sin(TAU * 5 * t)) * np.clip(1 - np.clip((t - ts) / (te - ts), 0, 1) ** 1.3, 0, 1); pos = np.cumsum(rate)
jb = np.stack([np.interp(pos, np.arange(L_), c) for c in jb]) * np.interp(t, [0, .01, ts, te - .05, te], [0, 1, 1.15, .8, 0]); JB2 = speaker(fades(jb, .003, .01)); P(dine, JB2, F(DIN2), .95)
dine += .05 * circ(lambda z: convolve_st(z, WET), dine)
# ---- THE STUDY: clean clockwork (plucked glass in eighths)
for i, b in enumerate(np.arange(np.ceil(fb(STUDY) * 2 - .3) / 2, fb(LESS) - .2, .5)):
    f = Bf(b); v = near(chordf(f)[1], 71 if f < IMAG else 69); m = v[(0, 2, 1, 3, 2, 4, 1, 2)[i % 8]]; x = add(nrm(musicbox(m2f(m), .5, r_(), .5) * np.exp(-tt(.5) / .16)), .6 * nrm(nylon(m, .3, .7))); M(x, f, .075 if f < IMAG else .055, (-.5, .1, .5, -.1)[i % 4])
cpad((52, 59, 64, 68), STUDY, WF["people"] + 1, .035, 1300, .1, .3); cpad((49, 56, 61, 64), WF["people"], IMAG + 1, .035, 1000, .1, .3); cpad((45, 57, 61, 64), IMAG, WF["eating2"], .04, 1100, .1, .2); cpad((47, 59, 63, 66), WF["eating2"] - 1, THIRTY, .05, 1500, .1, .05); cpad((52, 59, 64, 68), THIRTY, POPF, .05, 1500, .02, .3); cpad((54, 57, 61, 66), POPF, BOWL0, .035, 900, .1, .2); cpad((47, 59, 63, 66), BOWL0, LESS, .04, 1200, .1, .05)
cpad((49, 56, 61, 64), LESS, OFFD + 1, .035, 600, .05, .3); cpad((44, 56, 59, 63), OFFD, FIRST, .035, 700, .1, .2)
# ---- THE FIRST BITE: careful steps up ... time slows down (the ticking gets slower and lower)
for i, b in enumerate(np.arange(np.ceil(fb(FIRST) * 3 - .3) / 3, fb(FREEZE) - .1, 1 / 3)): M(nylon(near(CH["Bm"][1], 59)[0] + (0, 3, 7, 12, 10, 7)[i % 6], .3, .6), Bf(b), .07 + .004 * i, (-.35, .35)[i % 2])
cpad((47, 54, 57, 62), FIRST, FREEZE + 1, .045, 800, .2, .2); cpad((52, 57, 59, 64, 74), FREEZE - 1, DIN2, .07, 900, .1, .04)
k, dt = 0, 1.7
while FREEZE + k < DIN2 - 1.5: S(add(nrm(G.woodblock(r_(), 980 * (.72 ** (k / 5)), 1, .09)), .5 * nrm(celesta(m2f(88 - k * .5), .5, r_(), .4))), FREEZE + k, .16, .2, "time slows down: slower ticks" if k == 0 else ""); k += dt; dt *= 1.38
cpad((41, 53, 56, 60), CHEW, BUT2 - 1, .022, 420, .1, .2)                                        # (what is left of the record: a grey hum)
# ---- MOM'S SANDWICH: warm light, a drum roll of brushes up to NEW!
cpad((50, 57, 62, 66), BUT2, WF["sandwich"] + 1, .05, 900, .3, .3); cpad((54, 57, 61, 66, 69), WF["sandwich"], ARR, .055, 1200, .2, .2); cpad((47, 59, 62, 66, 71), ARR, SPLIT1 + 1, .06, 1400, .1, .1); cpad((40, 56, 59, 62, 68), SPLIT1, NEW - 2, .08, 1900, .1, .05)
rl = np.arange(fb(SPLIT1), fb(NEW - 3), 1 / 6)
for i, b in enumerate(rl): M(brush(.1), Bf(b), .035 + .075 * i / len(rl), .3 * (-1) ** i); M(nylon((64, 68, 71, 74, 76, 80, 83, 86)[min(7, i * 8 // len(rl))], .25, .7), Bf(b), .05 + .04 * i / len(rl), -.2)
# ---- NEW!: the whole band on one chord (THE PEAK), then the fanfare
for i, m in enumerate((33, 45, 52, 57, 61, 64, 69, 73, 76, 81, 85, 88)):
    x = add(nrm(nylon(m, 1.2, .75)), .6 * nrm(box(m, .55, bright=4200)) if 50 < m < 82 else np.zeros(9), .45 * nrm(glock(m2f(m + 12), .6, r_(), 1.4)) if m > 65 else np.zeros(9)); P(big, nrm(x), F(NEW) + .003 * i, .25, -.65 + .12 * i)
cpad((33, 45, 57, 61, 64, 69), NEW, END + 3, .50, 2000, .006, .2, big); P(big, widen(lp(nrm(cymbal(.9, r_(), 1.6, .8)), 8000), r_(), 11, .7), F(NEW), .24)
for b, m, d in FANF: P(big, nrm(box(m, Bt(d))), Bt(b), .20, .1); P(big, bell(m + 12), Bt(b), .10, .4)
AF = WE["new"]                                       # the word is over: the band once more, wide open
if AF < END - 1:
    P(big, nrm(add(nrm(drum()), nrm(thump(r_(), 120, 45, 1, .4, .12)))), F(AF), .85)
    for i, m in enumerate((40, 52, 56, 59, 64, 68, 74, 76)): P(big, add(nrm(nylon(m, .5, .75)), .6 * nrm(box(m, .16, bright=4500)) if m > 50 else np.zeros(9)), F(AF) + .003 * i, .30, -.6 + .17 * i)
for i in range(16): P(big, G.tick(r_(), 4200, .004, 1), F(NEW + 2 + 1.2 * i), .05, float(np.sin(i * 2.4)) * .8)      # confetti
BIGC = big.copy()
cpad((57, 61, 64, 69), END, Bf(58), .04, 1000, .1); cpad((50, 57, 62, 66), Bf(58), Bf(59) + 1, .04, 1000, .1, .1); cpad((52, 56, 62, 68), Bf(59), min(Bf(60), GONE) + 1, .04, 1000, .1, .1)

# ============================ SFX: every visible event ============================
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(m2f(m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t))); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def puff(d=.2, f=1500, tau=.05): t = tt(d); return fades(lp(colored(len(t), r_(), .5), f) * np.exp(-t / tau) * (1 - np.exp(-t / .003)), .001, .03)
def flop(lo=1.0):                                     # soft bread: a round pat and a softer second one (the slice lies down)
    p1 = add(nrm(thump(r_(), 210 * lo, 95 * lo, 1, .2, .035)), .55 * nrm(lp(G.flap(r_(), .1, 1, 300, 1800), 2200))); return add(nrm(p1), at(.35 * nrm(lp(G.flap(r_(), .08, 1, 300, 1500), 1800)), .032))
def slap(): t = tt(.14); return add(nrm(bp(r_().standard_normal(len(t)), 700, 3000, 1) * np.exp(-t / .010)), .8 * nrm(thump(r_(), 260, 130, 1, .14, .028)), at(.35 * nrm(bloop(300, 210, .12, 1, .04)), .018))
def leaf(): return add(nrm(lp(G.crackle(r_(), .13, 260, (1600, 3400), [(0, 1), (1, 0)], 1), 3600)), .6 * nrm(lp(G.flap(r_(), .1, 1, 600, 3000), 3500)), .6 * nrm(thump(r_(), 230, 130, 1, .12, .02)))
def pat(): return fades(add(modal(.16, [(310, 1, .03), (520, .4, .016)], None, .3, .012), .4 * nrm(lp(G.flap(r_(), .06, 1, 400, 1800), 2000))), .0008, .03)
LAYER = {"bread": flop, "salad": leaf, "tomato": pat, "cheese": slap, "make": flop, "twins": flop, "it": pat}
def crunch(k=1.0, d=.17):                             # dry toast: a crackle of tiny snaps over a soft knock. Never wet: no low resonances that glide, no noise tails
    return fades(add(nrm(lp(G.crackle(r_(), d, 420, (1100, 3600), [(0, 1), (.35, .55), (1, 0)], 1), 4200)), .7 * k * nrm(thump(r_(), 240, 150, 1, .1, .018)), .35 * nrm(bp(r_().standard_normal(ns(d)), 900, 3000, 1) * np.exp(-tt(d) / .012))), .0006, .02)
def munch(soft=1.0): return fades(add(nrm(lp(G.crackle(r_(), .085, 330, (700, 2600), [(0, 1), (.5, .5), (1, 0)], 1), 3000)), .9 * nrm(modal(.09, [(205, 1, .020), (330, .4, .012)], None))), .001 * soft, .02)
def plate(): return modal(.35, [(1870, 1, .07), (3120, .6, .045), (4730, .35, .03), (6400, .15, .015)], r_())
def tock(f=900): return G.woodblock(r_(), f, 1, .1)
def hopS(f, g, nm, p=0.0, k=1.0): S(bloop(210 * k, 460 * k, .12, 1, .04), f, g, p, nm)
def landS(f, g, nm, p=0.0, k=1.0): S(add(nrm(thump(r_(), 170 * k, 72 * k, 1, .25, .05)), .5 * nrm(tock(420 * k))), f, g, p, nm)
def spark(m, n=4, st=.03): return add(*(at(nrm(glock(m2f(m + (0, 4, 7, 12, 16, 19)[i]), .6, r_(), .8)) * (1 - .12 * i), st * i) for i in range(n)))

# ---- the events of the picture, by name
gi = 0; first3 = {}
OWN = C["lands"]["own"]
TWIN = C["lands"]["twins"]
TW = [{"f": f, "id": i} for f, i in zip(TWIN, ("bread", "salad", "tomato", "cheese", "twins"))]
for q in TW + EV:
    f, i = q["f"], q["id"]
    if q not in TW and f < BORING and i in LAYER: continue      # (the twins' layers come from the picture's list of landings)
    if f in OWN and f != MAKE: continue               # (his own layers: below)
    if i == "land": S(add(nrm(flop(.85)), .28 * nrm(plate()), .3 * nrm(bell(81, .8))), f, .42, .1, "MOM's sandwich lands on the plate")
    elif i == "bite": pass                            # (from the moving sandwich, below)
    elif i == "mom": S(add(nrm(drum()), .8 * nrm(thump(r_(), 150, 60, 1, .4, .1)), .5 * nrm(spark(81))), f, .44, .1, "MOM!: the proudest hop")
    elif i in ("bread", "salad", "tomato", "cheese", "twins") and f < BORING:
        k = TWIN.index(f)
        for s_, p in ((0, -.45), (.25, .45)): S(LAYER[i](), f + s_, .20 if i == "salad" else .30, p, f"both sandwiches: {i}" if not s_ else "")
        S(add(nrm(bell(STK[k] + 12)), .8 * nrm(nylon(STK[k], .6, .6)), .5 * nrm(box(STK[k], .22))), f, .15, 0)
        if i == "twins": S(add(*(nrm(bell(m + 12)) for m in STK), nrm(plate())), f, .22, 0, "ta-da: identical")
    elif i == "sag": S(add(nrm(thump(r_(), 130, 48, 1, .5, .11)), .5 * nrm(puff(.35, 700, .1)), .4 * nrm(lp(G.flap(r_(), .1, 1, 200, 900), 900))), f, .38, -.3, "his sandwich sags")
    elif i == "make":
        S(add(nrm(flop(1.1)), .7 * nrm(plate())), f, .34, -.2, "MAKE: the top slice, and the ghost, land together"); S(add(*(nrm(bell(m, 1.0)) for m in (84, 88, 91)), nrm(organ((60, 64, 67, 72), .3))), f, .24, .2)
    elif i == "it": S(add(.6 * nrm(pat()), nrm(bell(91, .6))), f, .16, -.3, "a last ghost lands")
    elif i == "ghost":
        S(add(nrm(flop(1.4)), .9 * nrm(fm_bell(m2f(79 + (0, 5, 9, 4)[gi % 4]), .7, .6, 2.0, .8, .1, .2)), .5 * nrm(plate())), f, .20, (-.45, .45)[gi % 2], "a ghost sandwich lands"); gi += 1
    elif i == "thirty": S(add(nrm(drum()), *(.55 * nrm(bell(m, 1.3)) for m in (88, 92, 95, 100)), .5 * nrm(plate())), f, .34, 0, "THIRTY: ding!")
    elif i == "bowl": S(add(nrm(tock(300)), .8 * nrm(thump(r_(), 190, 85, 1, .25, .05)), .5 * nrm(plate())), f, .36, .1, "the real bowl lands")
    elif i == "less": S(add(nrm(drum()), .8 * nrm(tock(520)), .55 * nrm(box(49, .20, bright=1100))), f, .32, 0, "LESS: no, thank you")
    elif i == "bored":
        S(add(nrm(thump(r_(), 150, 52, 1, .4, .09)), .7 * nrm(tock(260)), .4 * nrm(lp(G.flap(r_(), .1, 1, 250, 1200), 1200))), f, .46, 0, "BORED: cheek flat on the table"); S(at(.6 * nrm(plate()), .0) * np.interp(tt(.35), [0, .35], [1, .3]), f + 1.5, .07, .4)
    elif i == "doors": S(add(nrm(tock(230)), .7 * nrm(thump(r_(), 180, 80, 1, .25, .05)), at(.5 * nrm(tock(250)), .055)), f, .30, .1, "the double doors swing open")
    elif i == "arrive": S(add(nrm(flop(.95)), .5 * nrm(plate()), .8 * nrm(bell(90, 1.0))), f, .32, .2, "the star arrives on the table")
    elif i == "new": x = nrm(add(nrm(thump(r_(), 140, 38, 1, .9, .24)), .8 * nrm(drum()))); S(x, f, 1.05, 0, "NEW!: the whole band"); S(spark(88, 6, .028), f, .14, .3)
    elif i == "happened": S(add(nrm(bloop(400, 920, .11, 1, .03)), .4 * nrm(tock(900))), f, .24, 0, "the bubble pops on 'happened'")
    else: S(add(nrm(thump(r_(), 170, 72, 1, .25, .05)), .4 * nrm(tock(600))), f, .10 + .15 * q["kick"], 0, "event " + i)      # (a new one from the picture)
# BEAN's own sandwich, in the dusk: the same sounds, the same notes seen strangely
ownN = ("bread", "salad", "tomato", "cheese", "twins")
for k, f in enumerate(OWN):
    if f != MAKE: S(LAYER[ownN[k]](), f, .26, -.3, f"his own: {ownN[k]}")
    S(add(nrm(bell(STKW[k] + 12)), .6 * nrm(nylon(STKW[k], .5, .5))), f, .09, -.1)
# ---- sandwiches that fly: take-off, bite, landing
evs = np.array([q["f"] for q in EV])
for s_ in MV["sands"]:
    f, z, w = s_["f"], s_["land"], s_["who"]; p = -.2 if s_["id"] == 9 else .15
    if f == 0 or f >= LC: continue                    # (the hook's sandwich: its fall is the loop whistle, below)
    if w.startswith("gh"):
        if z is None and f not in C["cuts"]: S(bloop(520, 1050, .1, 1, .03), f, .10, (.3, -.3)[int(w[2:]) % 2], "a ghost hops into MINI")
        continue
    if np.abs(evs - f).min() > 1 and f not in HOPS3: hopS(f, .20, f"{w} hops up", p, 1.35)
    if z and np.abs(evs - z).min() > 1: S(add(nrm(flop()), .45 * nrm(plate())), z, .55 if NEW < z < END else .22, p, f"{w} lands on the plate")
for g_h in C["ghosts"]: S(add(nrm(puff(.16, 2600, .035)), .6 * nrm(slide(79, 91, .14, .05))), g_h["melt"], .10, g_h["side"] * .2, "the ghost melts away: pff")
for b_ in MV["bites"]: S(crunch(), b_["f"], .44, 0, "BITE: a dry crunch"); S(puff(.18, 3200, .04), b_["f"] + 1, .10, .1, "a crumb puff")
# the star's way in: each hop is a note of the tune (up a skip, down, up)
ST_ = C["star"]; hop_n = (76, 73, 81)
S(add(nrm(bloop(300, 640, .12, 1, .04)), .7 * nrm(bell(76, .8))), ST_["enter"], .18, .1, "the star hops off the stage")
for i, f in enumerate(HOPS3): S(add(nrm(flop(1.2)), .9 * nrm(bell(hop_n[i % 3] + 12, .8)), .5 * nrm(nylon(hop_n[i % 3], .4, .6))), f, .22 + .03 * i, .1, "the star hops down the carpet: a note of the tune")
# ---- people hop and land
PX = {"bean": -.25, "mom": .3, "pal": 0, "mini": .1}; seen = set()
for h in sorted(MV["people"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["land"], h["who"]
    if h["high"] < .01 or f < 1 and z is None: continue
    if w == "mini" and h["high"] < .02: continue
    if np.abs(evs - f).min() > 1 and all(abs(f - x) > 1 for x in seen): hopS(f, .20 * (.4 if GONE <= f < LC else 1), f"{w} hops", PX[w], 1.0 if w != "mini" else 1.5); seen.add(f)
    if z and all(abs(z - x) > .5 for x in seen): landS(z, (.24 + 1.2 * h["high"]) * (.35 if GONE <= z < LC else 1), f"{w} lands", PX[w]); seen.add(z)
# ---- chewing: always dry and light
for i, c in enumerate([c for c in MV["chews"] if c["w"] == "bean" and c["f"] < STACK]):
    if i % 2 == 1: S(munch(), c["f"], .10, -.2, "BEAN chews")
for i, c in enumerate([c for c in MV["chews"] if c["w"] == "bean" and c["f"] >= CHEW]): S(add(nrm(munch()), .6 * nrm(lp(crunch(.5), 2500))), c["f"], .17, -.1, "the real BEAN chews, dead inside")
for c in MV["chews"]:
    if c["w"] == "pal" and IMAG <= c["f"] < THIRTY - 2: S(add(nrm(munch()), .15 * nrm(bell(88, .15))), c["f"], .09, .2, "PAL eats, in his mind")
    elif c["w"] == "pal" and ATE < c["f"] < LESS: S(crunch(.7, .11), c["f"], .22, 0, "PAL eats one real candy")
def turns(a, b, top=True):                            # the capybara's cheek: the extremes of the picture's own chew curve (parabola through three frames)
    y = np.array(C["frames"]["chew"]); y = y if top else -y; o = []
    for f in range(max(a, 1), min(b, TOTAL - 1)):
        if y[f] > .05 and y[f] >= y[f - 1] and y[f] > y[f + 1]: d_ = y[f - 1] - 2 * y[f] + y[f + 1]; o.append(f + (.5 * (y[f - 1] - y[f + 1]) / d_ if d_ else 0))
    return o
for f in turns(CAPY1, WEIRD): S(munch(), f, .13, .05, "the capybara chews")
for f in turns(CAPY1, WEIRD, False): S(lp(munch(), 1300), f, .07, -.05, "")
for f in turns(GONE, LC): S(add(nrm(munch()), .55 * nrm(lp(crunch(.6, .12), 3400))), f, .25 if f > TURN else .17, .3 if f < CAPY2 else 0, "THE LAST LAUGH: chew")
for f in turns(GONE, LC, False): S(lp(munch(), 1500), f, .12 if f > TURN else .08, .3 if f < CAPY2 else 0, "")
for f, g in ((BLINK1, .10),): S(add(nrm(tock(1500)), .4 * nrm(tock(2100))), f, g, 0, "the capybara blinks: tk")
# ---- yawn, "that one is boring"
S(slide(71, 62, F(163 - BT["yawn"]) if BT["yawn"] < 160 else .35, .12, 1.5, .2), BT["yawn"], .10, -.35, "his sandwich yawns (a falling whistle)")
# ---- the light goes: the sun slides down, the lanterns come on one by one (one note each)
S(slide(57, 33, F(C["beats"]["dusk"] - SUN), .45, .8), SUN, .24, .3, "the sun slides behind the mountain", "start")
LN = [m for m in range(64, 100) if m % 12 in (5, 7, 9, 11, 0, 4)]
for i, f in enumerate(C["lanterns"]): S(add(nrm(musicbox(m2f(LN[i] + 12), .6, r_(), .7) * (.85 * np.exp(-tt(.7) / .045) + .15 * np.exp(-tt(.7) / .2))), .5 * nrm(celesta(m2f(LN[i]), .5, r_(), .7) * np.exp(-tt(.7) / .05)), .8 * nrm(tock(1500 + 40 * i))), f, .19, -.7 + 1.4 * ((i * 5) % 12) / 11, f"lantern {i}")
# ---- into his eye
woosh(IR1, IR0, IR1 + 8, .26, 250, 2600, 0, "the lens dives into his head"); S(slide(50, 74, F(IR1 - IR0), .2, 1.6) * np.linspace(.2, 1, ns(F(IR1 - IR0))), IR0, .10, 0, "", "start")
# ---- the study
S(add(nrm(tock(700)), at(.7 * nrm(tock(560)), .05)), BT["shut"], .10, 0, "PAL shuts his eyes")
cl = np.array(C["frames"]["cloud"]); cf = int(np.argmax(cl > .03)); S(add(nrm(puff(.22, 1800, .06)), .9 * nrm(bloop(260, 620, .16, 1, .05)), at(.4 * nrm(bloop(420, 880, .1, 1, .03)), .06)), cf, .24, 0, "the thought cloud pops up")
cn = np.array(C["frames"]["count"]); SCALE = [m for m in range(64, 110) if m % 12 in (4, 6, 8, 11, 1)]
for v in range(1, 30):                                # the counter: a click and a step of one long scale for every candy
    f = int(np.argmax(cn >= v)); f_ = f - (cn[f] - v) / max(cn[f] - cn[f - 1], 1e-6) if v > 1 else f
    S(add(nrm(tock(900 + 45 * v)), .8 * nrm(musicbox(m2f(SCALE[min(v // 2, len(SCALE) - 1)] + 5), .5, r_(), .25) * np.exp(-tt(.25) / .03))), max(f_, f - 1), .15 + .003 * v, -.5 + v / 29, f"counter {v}")
S(add(nrm(bloop(520, 260, .16, 1, .05)), .5 * nrm(box(52, .10, bright=900))), BT["burp"], .20, 0, "his belly is full: a round bounce")
S(add(nrm(puff(.2, 3600, .035)), .9 * nrm(bloop(700, 1500, .09, 1, .02)), .5 * nrm(tock(1100))), POPF, .26, 0, "the cloud bursts: pop")
S(slide(59, 71, F(BOWLL - BOWL0) - .02, .25, .8), BOWL0, .12, .4, "the real bowl hops in", "start")
CN = (88, 92, 95, 99, 100, 83, 87)
for c in MV["candies"]: S(add(nrm(tock(1050 + 90 * c["i"])), .55 * nrm(musicbox(m2f(CN[c["i"] % 7]), .5, r_(), .3) * np.exp(-tt(.3) / .06))), c["f"], .13, 2.5 * c["x"], f"candy {c['i']} lands: tik")
S(bloop(560, 1180, .11, 1, .035), C["candy"]["eaten"] - 7, .13, 0, "one candy hops up to his mouth")
S(add(nrm(slide(68, 75, .11, .2)), at(nrm(slide(68, 77, .12, .2)), .14)), OFFD, .14, -.2, "the candies look at each other: hm?"); S(add(nrm(box(52, .10, bright=1500)), at(nrm(box(51, .16, bright=1300)), .13)), C["candy"]["turn"], .15, .2, "... offended: hmpf")
# ---- the lamps sink, the doors, the warm light
a_, b_ = C["lampsOut"]; S(add(nrm(lp(G.switch_click(r_()), 4500)), .5 * nrm(slide(45, 33, F(b_ - a_) + .12, .6))), a_, .16, 0, "the lights go half down")
S(slide(55, 67, F(DOORF - DOORS) + .1, .3), DOORS, .08, .1, "the doors start to move", "start"); woosh(DOORF + 1, DOORS - 5, DOORF + 16, .10, 500, 3000, .1, "warm air")
mini = [f for f in range(BUT2, SPLIT1) if C["frames"]["on"]["mini"][f]]; S(slide(57, 69, .30, .2, .8, .3), ENTER + 4, .08, .1, "MINI comes up: huh?")
woosh(NEW - 1, NEW - 14, NEW + 2, .13, 400, 5000, 0, "everybody holds the breath")
# ---- the end: TELL ME, the labels, the empty plate
S(add(nrm(bloop(540, 1240, .11, 1, .03)), .4 * nrm(tock(1100))), TELL, .26, 0, "TELL ME pops on 'Tell'"); S(bloop(820, 380, .1, 1, .03), LAB, .12, 0, "the labels leave")
S(add(nrm(plate()), .5 * nrm(tock(700))), GONE, .20, 0, "the plate is empty: tink"); S(slide(55, 58, F(CAPY2 - TURN) * .7, .35, 1, .1), TURN, .05, .1, "two heads turn slowly", "start")
# ---- THE LOOP: the next sandwich is already falling
d = F(TOTAL + LAND0 - LC) - .015; S(slide(93, 76, d, .12, 1.3) * np.interp(np.arange(ns(d)) / ns(d), [0, 1], [.35, 1]), LC, .10, .2, "THE LOOP: the next sandwich falls (across the seam)", "start")
# ---- soft air on the cuts that have no sound of their own (never on the capybara: its cuts are dry)
QUIET = (CAPY1, CAPY2); own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in C["cuts"]:
    if a in QUIET or a == LC or min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .11, 900, 4600, (-1) ** nc * .25, f"cut {a}"); nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.03), mode="wrap")
terr = sm([1.0 if p == "terrace" else 0.0 for p in place]); inn = sm([1.0 if p == "diner" else 0.0 for p in place]); labk = sm([1.0 if p == "lab" else 0.0 for p in place]); dusk = np.interp(FR, np.arange(TOTAL), C["frames"]["dusk"])
dryk = envf([(0, 1), (CAPY1 - .5, 1), (CAPY1 + .5, 0), (WEIRD - 1, 0), (WEIRD, 1), (GONE - .5, 1), (GONE + .5, 0), (LC - 1, 0), (LC, 1), (TOTAL, 1)])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
gust = .85 + .25 * np.sin(TAU * 3 * TIME * SR / N + 1) + .15 * np.sin(TAU * 7 * TIME * SR / N)
amb = noise2(1.1, 60, 500, .0052) + noise2(.8, 500, 2400, .0026) * terr * gust * (.35 + .65 * dryk) + noise2(1.0, 90, 220, .0040) * inn + noise2(.4, 1500, 5000, .0014) * labk
def bird(f0, seq):                                    # small far birds: short clean chirps, only in the morning light
    y = np.zeros(ns(.6)); tm = 0.0
    for df, d in seq: t = tt(d); G._place_mono(y, fades(np.sin(phase(f0 * (1 + df * (t / d) ** .7))) * np.sin(np.pi * t / d) ** 1.2, .002, .004), tm); tm += d + .035
    return y
for f, f0, p, g in ((STACK + 18, 3300, -.75, 1), (STACK + 47, 2900, .8, .8), (YOURS + 12, 3500, -.6, .8), (END + 16, 3200, .75, 1), (END + 44, 2850, -.8, .8), (24, 3400, -.8, .8), (66, 3000, .8, .8)):
    P(amb, bird(f0, ((.25, .06), (-.2, .05), (.3, .07))), F(f), .010 * g, p)
CAN = HALL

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
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.65, 0.5); wr = np.clip(wr, -3.5, 9.0)      # (the swallowed "it!", "ones!" come up)
wr[[i for i, w in enumerate(words) if w["w"] == "NEW!"]] += 3.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; FULL_ = np.array([2.5 if w["w"] == "NEW!" else 6.5 for w in words]);      # (all frequencies: only under NEW! the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gD, gJ, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("GROOVE", -3.5), ("COLOR", -1.0), ("DINER", 0.0), ("SFX", 0.0)))
WN = WE["new"]
BENV = envf([(0, 0), (NEW - 2, 0), (NEW - 1, 1), (NEW + 3, 1), (NEW + 5, .3), (WN - 2, .3), (WN - .8, .8), (WN + .5, 1), (END - 1, 1), (END + 3, .12), (END + 8, 0), (TOTAL, 0)])
bigm = big * BENV; NOLAUGH = envf([(0, 1), (CAPY1 - 1, 1), (CAPY1 + 4, 0), (WEIRD - 1.5, 0), (WEIRD - 1, 1), (GONE - .5, 1), (GONE + 3, 0), (LC - 1.5, 0), (LC - .5, 1), (TOTAL, 1)])
col = mus2 + bigm + dine * gJ / gD; col = (col + .18 * circ(lambda z: convolve_st(z, HALL), (mus2 + bigm) * (1 - .8 * inn))) * NOLAUGH
mus = mus * gG; col = col * gD; SFXR = 1 - np.clip(1 - dryk, 0, 1)
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .08 * circ(lambda z: convolve_st(z, WET), x * SFXR)      # (no room at all on the capybara: dry)
SOS = signal.butter(2, 180, "lowpass", fs=SR, output="sos")
IW = [(ns(w["s"]), ns(w["e"])) for w in words]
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
want = np.full(len(words), MARGIN); want[0] = FIRST_
def make_bed():
    dry_, sfx = render(); bed = circ(lambda z: hp(z, 28), (mus + col) * 10 ** (-3.0 * duck / 20) + sfx * 10 ** (-1.5 * duck / 20) + amb)
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BH = bed - BL      # bass + the rest (zero phase): under a word the bass gives way only half as much
    g = np.zeros(len(words))
    for _ in range(80):
        c = curve_g(g); B = BL * 10 ** (0.45 * c / 20) + BH * 10 ** (c / 20); d = np.minimum(ratios(B) - want, (ratiosF(B) - FULL_))
        if (d > -0.05).all(): break
        g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
        for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 9 dB at most (the swallowed "it!" may not pull MAKE down)
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
    return dry_, sfx, bed, g, B
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
def audible(B, g):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    CV = 10 ** (-1.5 * duck / 20) * 10 ** (curve_g(g) / 20); aud = []
    for k, (f, nm, x, gg, p, how) in enumerate(SY):
        if isinstance(how, tuple): a0_, L2 = ns(F(f - 2)), ns(F(4))
        else: nx_ = min([f2 - f for f2, _, _, _, _, h2 in SY if f2 - f > 1.5 and not isinstance(h2, tuple)] + [9]); a0_, L2 = ns(F(f)), ns(min(.12, F(nx_)))      # (until the next effect starts)
        own = np.zeros((2, L2))                       # everything that belongs to this one moment (+-1.5 frames)
        roll = nm.startswith("counter")                 # (the counter is one rolling sound of 29 ticks, 26 ms apart)
        for f2, nm2, x2, g2, p2, h2 in SY:
            if abs(f2 - f) <= 1.5 or roll and nm2.startswith("counter") and abs(f2 - f) < 5:
                o2 = ns(F(h2[1] if isinstance(h2, tuple) else f2)) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
                own[:, k_] += pan(x2[k_ - o2] * g2 * gS, p2)
        idx = (np.arange(L2) + a0_) % N; own += BIGC[:, idx] * BENV[idx] * gD if abs(f - NEW) <= 1.5 else 0; own *= CV[idx]; rest = B[:, idx] - own
        aud.append((max(rms(bp(own, *q)) - rms(bp(rest, *q)) for q in BANDS), nm, f, k))
    return aud
G0 = [s_[3] for s_ in SY]
for it in range(8):                                  # an effect that drowns in the music is lifted, a little (at most 8 dB over its written gain)
    DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < 1.0]
    if not low or it == 7: break
    for a_, k in low: SY[k][3] = min(SY[k][3] * 10 ** (min(1.8 - a_, 4) / 20), G0[k] * 10 ** .4)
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
tmpw = os.path.join(OUT, "mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1324800 stereo", mx.shape == (2, N), mx.shape)
def ff(path):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; e = e[e.rindex("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", e)[1]), float(re.search(r"LRA:\s+(-?[\d.]+) LU", e)[1])
fi, fp, fl = ff(tmpw); chk("ffmpeg ebur128: -15 LUFS +- 0.3", abs(fi + 15) <= 0.3, f"{fi} LUFS (own meter {integrated(mx):.2f}), LRA {fl}"); chk("ffmpeg true peak <= -1.5 dBTP", fp <= -1.5, fp)
tpc = float(true_peak(np.concatenate([mx[:, -4800:], mx, mx[:, :4800]], 1))); chk("true peak over the loop seam <= -1.5", tpc <= -1.5, round(tpc, 2))
with tempfile.TemporaryDirectory() as td:
    q = ["ffmpeg", "-loglevel", "error", "-y"]; subprocess.run(q + ["-i", tmpw, "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True); subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); aP = ff(td + "/a.wav")[1]
chk("true peak after AAC 256k <= -1.5", aP <= -1.5, aP)
rs, rf = ratios(B), ratiosF(B); i, j = int(np.argmin(rs)), int(np.argmin(rf))
print("word margins (speech band / full band, dB): " + " ".join(f"{w['w']}{a:.0f}/{b:.0f}" for w, a, b in zip(words, rs, rf)))
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB (NEW! >= 2)", (rf >= FULL_ - .5).all(), f"worst {rf.min():.1f} ({words[j]['w']})")
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Why' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
def chroma(a_, b_e):
    s_ = (mus + col)[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > 100) & (f_ < 2000)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
cr = float(chroma(0, STACK) @ chroma(WEIRD, IR0)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the opening < 0.75)", cr < .75, f"{cr:.2f}")
gr = lvb(WEIRD, THINK - 5, mus * g_); go_ = lvb(0, STACK - 4, mus * g_); chk("... and the picnic band is gone there (>= 30 dB under the opening)", gr < go_ - 30, f"{gr:.0f} vs {go_:.0f} dB")
s_ = nrm(SAGX); n4 = len(s_) // 8; pk_ = lambda q: (lambda z: float(np.fft.rfftfreq(1 << 18, 1 / SR)[np.argmax(z)]))(np.abs(np.fft.rfft(lp(q, 300) * np.hanning(len(q)), 1 << 18))); f1_, f2_ = pk_(s_[:n4]), pk_(s_[-2 * n4:-n4]); chk("BORING! droops (the chord falls by 4 semitones or more)", 12 * np.log2(f1_ / f2_) >= 4, f"{f1_:.0f} -> {f2_:.0f} Hz")
W4 = np.array([lvb(x, x + 12) for x in range(0, GONE - 12)]); pk = int(np.argmax(W4)); el = np.delete(W4, range(NEW - 12, END + 1)).max(); chk("NEW! is the loudest moment of the bed", NEW - 6 <= pk <= END and W4.max() >= el + 2, f"frames {pk}-{pk + 12}: {W4.max():.1f} dB, next best elsewhere {el:.1f} dB, at the word {W4[NEW]:.1f}")
for nm, a_, b_e in (("the capybara's first beat", CAPY1 + 4, WEIRD - 2), ("the last laugh", GONE + 5, LC - 3)): mL = lvb(a_, b_e, (mus + col) * g_); chk(f"no music in {nm}", mL < -60, f"{mL:.0f} dB")
ck = [f for f in turns(GONE, LC) if f > CAPY2]; hi = min(lvb(f, f + 2) for f in ck); lo_ = np.percentile([lvb(x, x + 2) for x in range(CAPY2, LC - 2)], 15); chk("the chewing stands alone in the quiet (>= 10 dB over the gaps)", hi > lo_ + 10, f"chews {hi:.1f}, gaps {lo_:.1f} dB")
# --- EVENT SYNC, measured on the signal: (1) where each sound really starts / peaks, (2) where it sits in the finished effects track (cross-correlation), (3) what is left audible in the bed
STEM = DRYSFX / gS; bad, cor = [], []
def onset(x, how):
    a = np.abs(x if x.ndim == 1 else x.mean(0)); 
    if isinstance(how, tuple): return ndimage.gaussian_filter1d(a, ns(.012)).argmax() / SPF + how[1]
    e_ = ndimage.maximum_filter1d(a, ns(.004)); return np.argmax(e_ >= (.25 if how == "hit" else .05) * a.max()) / SPF
NAMED = bus()                                        # the track minus every OTHER effect at its expected place = this one alone, wherever it really is
for f, nm, x, gg, p, how in SY: P(NAMED, x, F(how[1] if isinstance(how, tuple) else f), gg, p)
REST = STEM - NAMED
for f, nm, x, gg, p, how in SY:
    o_ = onset(x, how); o_ = o_ - f if isinstance(how, tuple) else o_
    L_ = len(x) if isinstance(how, tuple) else min(len(x), ns(.15)); f0_ = how[1] if isinstance(how, tuple) else f; i0 = ns(F(f0_)); k3 = ns(F(3)); idx = (np.arange(-k3, L_ + k3) + i0) % N; pat_ = np.asarray(x[:L_]); PV = np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]); pat0 = np.pad(x, (k3, L_ + k3))[:L_ + 2 * k3]; w_ = PV @ REST[:, idx]
    cc = signal.correlate(w_ + pan(pat0 * gg, p).T @ PV, pat_, "valid", "fft"); lag = (int(np.argmax(cc)) - k3) / SPF; cor.append((abs(lag), nm, f, lag))
    if abs(o_) > 1: bad.append((nm, f, round(float(o_), 2)))
worst = max(abs(onset(x, h_) - f if isinstance(h_, tuple) else onset(x, h_)) for f, nm, x, gg, p, h_ in SY); chk(f"event sync: all {len(SY)} effects start (sweeps on cuts: peak) within 1 frame", not bad, bad or f"worst {worst:.2f} frames")
cor.sort(reverse=True); chk("event sync, found again in the finished effects track by cross-correlation: within 1 frame", cor[0][0] <= 1, [(c_[1], c_[2], round(c_[3], 2)) for c_ in cor[:3]])
aud.sort(); chk("every effect stands out of the rest of the bed in at least one octave band (>= 0 dB)", aud[0][0] >= 0, [(a_[1], round(a_[2], 1), round(a_[0], 1)) for a_ in aud[:14]])
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in C["cuts"] if a not in QUIET} | {(f"lantern {i}", f) for i, f in enumerate(C["lanterns"])} | {("own layer", f) for f in OWN} | {("twin layer", f) for f in C["lands"]["twins"]} | {("ghost lands", q["land"]) for q in C["ghosts"]} | {("ghost melts", q["melt"]) for q in C["ghosts"]} | {("bite", q["f"]) for q in MV["bites"]} | {("star hop", f) for f in HOPS3} | {("candy lands", q["f"]) for q in MV["candies"]}
need |= {("beat " + k_, BT[k_]) for k_ in ("sunGo", "cloud", "burp", "pop", "bowl0", "bowlLand", "less", "offended", "rise", "freeze", "enter", "arrive", "new", "bubble", "tell", "labelsOff", "gone", "turn", "blink1", "loopCut", "land0")} | {("landing " + h["who"], h["land"]) for h in MV["people"] if h["land"]} | {("take-off " + h["who"], h["f"]) for h in MV["people"] if h["high"] >= .02} | {("sandwich lands " + h["who"], h["land"]) for h in MV["sands"] if h["land"]} | {("sandwich takes off " + h["who"], h["f"]) for h in MV["sands"] if 0 < h["f"] < LC and h["f"] not in C["cuts"] and not h["who"].startswith("gh")} | {("capybara chews", f) for f in turns(CAPY1, WEIRD) + turns(GONE, LC)}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); chk("the picture's timing did not change during this build", same_(C, C2) and MV == MV2, "same" if same_(C, C2) and MV == MV2 else "changed: build again")
# --- the tune against well-known ones and our last two (intervals in semitones, any key): longest shared run
mel = [q[1] for q in sorted(MEL, key=lambda q: q[0])]; iv = np.diff(mel).tolist()
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67", "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64", "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60",
    "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71", "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62",
    "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67", "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60", "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62",
    "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62", "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62",
    "Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69", "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "It's a Small World": "64 65 67 76 72 74 72 72 71 71 62 64 65 74 71 72 71 69 67 67", "Star Wars": "55 55 55 60 67 65 64 62 72 67 65 64 62 72 67", "Star Trek TOS": "59 64 69 68 64 61 66 71 71 74"}.items()}
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((run(iv, x), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tune matches no well-known one and neither of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("voice words (speech band, dB):", [(w["w"], int(round(rms(vS[:, p:q] * g_)))) for w, (p, q) in zip(words, IW)])
    print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, 28, MOM, STACK, YOURS, BORING, CAPY1, WEIRD, THINK, IR0, IR1, MAKE, STUDY, IMAG, THIRTY, POPF, BOWL0, LESS, OFFD, FIRST, FREEZE, DIN2, BORED, CHEW, BUT2, ENTER, ARR, SPLIT1, NEW - 3, NEW, WN, END, TELL, GONE, CAPY2, LC, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} band {f3(mus * g_)} colours {f3(col * g_)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
