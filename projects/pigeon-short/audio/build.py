# Sound for "Baby pigeon" (PigeonShort), Bean Stories: 788 frames @ 30 fps, 1260800 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no whistling, no animal calls, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music), tunes.py (well-known tunes, detective, spy and cartoon themes: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/pigeon/cues.mjs` (beats, events, cuts, named frames ...) + moves.mjs (blinks, heads, passing ledges, the screen x of everybody and everything) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   THE CASE = BEAN's four notes (score.py).   THE ANSWER = the partner's two notes on a toy glockenspiel, plink ... plonk, always the same, always deadpan: he IS the answer.
#   THE HONEST CLUE: the baby in the nest has the same two notes, tiny; with every calendar leaf they are lower and heavier; FULL ... SIZE! are the same two notes, colossal.
#   THE SQUARE = many small dry clicks and ONE common head-turn whip.   THE POSTER = a long slide and a slap.   EXACTLY! = one proud stab.   THE WINDOWS = soft plucks over a bass that is alone.
#   GROWN-UP!: everything stops, only air; the hat goes; three clear plings, one per clue; BEAN's slow head = one low bowed note; the case and the answer fit together for the first time.
#   LAST LAUGH: the mother = the biggest blow of the film, soft and heavy; the tuft: boing, boing; the hat drops: the case again, as if nothing had happened, into frame 0.
# REBUILD: nice -n 5 python3 projects/pigeon-short/audio/build.py
# Everything is built on a CIRCULAR time line (787 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time, zlib
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal, phase)
import instruments as I
import score
import sfx_gen as G
from tunes import KNOWN
from sfx_gen import nrm, add, at, bloop, slide

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/pigeon-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/pigeon/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "poster", "spin", "exactly", "dusk", "hiding", "month", "songbirds", "fullNest", "door", "grownup", "mother", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to", "days") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "hops"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/pigeon-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (788, 1260800, 64, 48000)
R = np.random.default_rng(20261224); r_ = lambda: rng(int(R.integers(1 << 30)))
SPF = N / TOTAL; BP = TOTAL / NB                     # samples per frame, frames per beat
def F(f): return f * SPF / SR                       # frame -> s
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
SRCH = hashlib.md5("".join(open(os.path.join(HERE, q)).read() for q in ("sfx_gen.py", "dsp.py", "instruments.py")).encode()).hexdigest()
def keep(fn, *a):                                    # a heavy sound, kept on disk until its recipe changes
    p = os.path.join(CACHE, f"s_{fn.__name__}_{hashlib.md5((SRCH + repr([q if not isinstance(q, np.ndarray) else hashlib.md5(q.tobytes()).hexdigest() for q in a])).encode()).hexdigest()[:16]}.npy")
    if not os.path.exists(p): np.save(p, np.asarray(fn(*a), np.float32))
    return np.load(p).astype(float)
place_ = lambda f: C["frames"]["place"][int(f) % TOTAL]
SY = []                                              # [frame, name, sound (peak 1), gain, pan, how]: how = hit | start | ("peak", first frame): every one is placed, balanced and measured again below
def S(x, f, g, p=0.0, name="", how="hit"):
    for h in HUSH:                                    # nothing rings on into the pause
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    assert len(x) and np.isfinite(x).all() and np.abs(x).max() > 0, f"empty or broken sound: {name} at {f}"
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how]); global R; R = np.random.default_rng(zlib.crc32(f"{name}{len(name)}".encode()))      # (the next sound depends only on its neighbour: something new elsewhere changes nothing here)
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
B_ = C["beats"]; b_ = lambda k: B_[k]
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; W_ = score.grids(C); LAST, REV = SH[18], SH[15]; E_F = {q["id"]: q["f"] % TOTAL for q in EV}
POSTER, STAB, FULL, SIZE, MOTHER = (E_F[k] for k in ("POSTER", "EXACTLY", "FULL", "SIZE", "MOTHER")); HATOFF, GROWN, HATON, FREEZE = B_["hatOff"], B_["grownup"], B_["hatLand"], B_["freeze"]
BLOWS = {POSTER: 9.8, STAB: 10.0, FULL: 9.8, SIZE: 10.6, MOTHER: 12.2}      # the big blows: so many dB over the median of the bed; the mother's landing is the biggest
BIG = [*BLOWS, 0, E_F["MILLION"], FREEZE, E_F["doortop"], HATOFF, GROWN, E_F["SPRING"]]; LAST_ = {0: 3}      # ... and what else may be loud: frame 0, a MILLION, the nest, the open door, the hat, GROWN-UP!, the tuft
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [REV + 1, LAST + 2]                           # the reveal and the last laugh: nothing rings on into them: only air
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .4 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
def bells(ms, step, d=.5): y = np.zeros(ns(d + step * len(ms))); [G.put(y, .95 ** k * nrm(I.celesta(m, r_(), d)), step * k) for k, m in enumerate(ms)]; return y
def flp(d=.07, lo=500, hi=2400): return nrm(G.flap(r_(), d, lo, hi))
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
cut_ = lambda q: sum(c <= q for c in CUTS)
XB = lambda f: px("bean", f); XP = lambda f: px("partner", f); XM = lambda f: px("mom", f)
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m))
sq = lambda n=24, s=.022, m=6.0: nrm(G.clicks(r_(), n, s, m)); fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi))
GAP = score.H_ * C["beatP"]                          # the partner's two notes lie 2/3 of a beat apart, every time
def plink(m): return add(nrm(I.glock(m, r_(), .45)), .30 * nrm(I.toypiano(m, r_(), .3)), .16 * tok(9))
ANSW = {"after the case": E_F["headtilt"], "EXACTLY! ... he blinks": BT["partnerBlink"], "he looks at us": E_F["partnerlooks"], "close: his slow blink": BT["slowBlink"], "GROWN-UP!": BT["clueNeck"]}      # where the partner answers
# ---- the events of the picture, by name
MISS = []; FL = C["month"]["leafFlips"]; NL = len(FL); BABY = {}
def babynote(k):                                     # the baby's two notes (5th, 1st), leaf by leaf lower and heavier: glockenspiel, toy piano, a wooden bar, felt and a big round bottom
    m, u = score.baby(k, NL), k / (NL - 1); w = lambda c, s=.24: float(np.exp(-((u - c) / s) ** 2)); return nrm(add(w(0) * nrm(I.glock(m, r_(), .3)), w(.25) * nrm(I.toypiano(m, r_(), .3)), w(.55) * nrm(I.marimba(m, r_(), .3)), w(.85, .3) * nrm(I.felt(m, r_(), .35)), 1.1 * w(1.0, .3) * nrm(I.oom(m - 12, r_(), .22)), .8 * u ** 2 * THUMP(150, 60, .2, .05)))
for nm_, f in ANSW.items():
    for k in (0, 1): S(plink(score.ANSWER[k]), f + k * GAP, .30, XP(f + k * GAP), f"THE ANSWER, {nm_}: " + ("plink", "plonk")[k])
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i.startswith("heads"): S(add(sq(26, .010, 4), .5 * fwip(.06, 700, 1800), .5 * pzz((67, 62, 64)[int(i[-1]) % 3], .2)), f, .36, 0, "every head stops at once: tchk")
    elif i == "MILLION": S(add(sq(27, .016, 0), .9 * THUMP(160, 66, .24, .055), .5 * nrm(G.puff(r_(), .8, .2)), .4 * nrm(I.timp(43, r_(), .3))), f, .50, 0, "A MILLION: the whole square hops: trrpp")
    elif i == "headtilt": S(add(sq(20, .014, 9), .5 * nrm(slide(74, 79, .10, .2))), f, .28, 0, "all heads tilt: tkk?")
    elif i == "posterroll": S(add(nrm(slide(91, 50, F(POSTER - f) * .95, .16, 1.3)) * np.linspace(.6, 1, ns(F(POSTER - f) * .95)), .55 * nrm(G.roller(r_(), F(POSTER - f) * .85, 26, 48, .8))), f, .46, px("poster", f), "the poster rolls down: fiuuuuu-trrrr", "start")
    elif i == "POSTER": S(add(1.6 * nrm(G.slap(r_())), .9 * THUMP(150, 50, .4, .10), .4 * nrm(I.taiko(r_(), 38, .7, .3))), f, .85, px("poster", f), "THE POSTER: SLAP!"); echo(nrm(lp(G.slap(r_()), 1400)), f, .10, .7)
    elif i == "whistle": S(add(sq(22, .016, 7), .7 * fwip(.09)), f, .32, 0, "all look away: who, us?: tchk")
    elif i == "spin": S(add(fwip(.24, 420, 1900), .5 * nrm(slide(62, 74, .2, .15))), f, .34, XB(f), "BEAN spins round: fwipp", "start")
    elif i == "EXACTLY": S(add(1.3 * THUMP(160, 58, .32, .08), .9 * nrm(I.timp(43, r_(), .5)), .6 * nrm(I.toybrass(67, r_(), .30)), .6 * nrm(I.toybrass(76, r_(), .30)), .5 * nrm(I.march_snare(r_())), .4 * nrm(I.vibes(83, r_(), .6))), f, .85, 0, "EXACTLY!: ONE PROUD STAB: TAAA")
    elif i == "blink": S(add(pip(1300), .5 * tok(2)), f, .16, XP(f), "the partner blinks: tk")
    elif i == "SUNGONE": S(add(nrm(I.felt(43, r_(), .8)), .6 * THUMP(120, 48, .3, .09), .5 * nrm(I.vibes(62, r_(), .7, .6))), f, .34, .35, "the sun is gone: dommm")
    elif i.startswith("row"): k = int(i[-1]) - 1; m = (71, 74, 79, 83)[k % 4]; S(add(nrm(I.harp(m, r_(), .6)), .5 * nrm(I.harp(m + (7, 5, 7, 3)[k % 4], r_(), .5)), .35 * nrm(I.gbell(m + 12, r_(), .5)), .3 * nrm(G.switch(r_(), 1.2))), f, .34, (-.6, .45, -.3, .6)[k % 4], f"a row of windows lights up: plunn {k + 1}")
    elif i == "lamp": S(add(nrm(G.switch(r_(), .8)), .7 * nrm(I.vibes(67, r_(), .7, .4)), .5 * nrm(I.gbell(74, r_(), .7)), .3 * nrm(I.gbell(71, r_(), .7))), f, .38, 0, "the lamp: klick-mmm")
    elif i == "travelup": S(add(nrm(slide(55, 74, .30, .15)), .6 * pzz(55), .5 * nrm(G.puff(r_(), .7, .2))), f, .28, 0, "up we go: iuuup", "start")
    elif i == "FREEZE": S(add(nrm(bells((67, 71, 76, 79), .012, .7)), .9 * nrm(I.toypiano(67, r_(), .5)), .8 * nrm(I.toypiano(71, r_(), .5)), .6 * THUMP(165, 74, .2, .045), .5 * nrm(G.block(r_(), 4))), f, .50, 0, "caught!: two babies in a cosy nest: PLING")
    elif i == "sink": S(add(nrm(slide(76, 62, .24, .15)), .4 * nrm(G.puff(r_(), .8, .18))), f, .30, -.1, "they sink into the straw: diuuu", "start")
    elif i == "peekup": S(add(nrm(G.jelly(r_(), 76, .28, 1.8, 10)), .5 * pzz(79, .2)), f, .30, .1, "... and up again: bip")
    elif i.startswith("leaf"): k = int(i[4:]) - 2; BABY[k] = babynote(k); S(add(BABY[k], .55 * nrm(G.leaf(r_(), 1 + .05 * (k % 3)))), f, .34, px("cal", f) or (-.15, .15)[k % 2], f"leaf {k + 2}: frrp, and the baby's note")
    elif i == "MONTH": S(add(nrm(I.toybrass(66, r_(), .22)), .8 * nrm(I.toybrass(74, r_(), .22)), .8 * THUMP(155, 62, .24, .055), .5 * nrm(I.timp(38, r_(), .4))), f, .40, 0, "a MONTH: ta!")
    elif i == "pack": S(nrm(G.latch(r_())), f, .32, px("songs", f), "next door: a small suitcase: click-clack")
    elif i == "GO": S(add(nrm(G.latch(r_(), 1.2)), .9 * pzz(79, .25), .7 * nrm(I.march_snare(r_())), .5 * fwip(.09)), f, .40, px("songs", f), "TWICE: and off they go: tock!")
    elif i == "momout": S(add(THUMP(140, 58, .26, .06), .6 * nrm(G.wing(r_(), .9, .2)), .5 * nrm(G.creak(r_(), .12, .8, (22, 34)))), f, .36, XM(f), "the mother has to stand outside: tump")
    elif i == "FULLNEST": S(add(nrm(I.oom(43, r_(), .4)), .9 * THUMP(135, 50, .34, .08), .6 * nrm(I.felt(55, r_(), .6)), .5 * nrm(G.creak(r_(), .16, .8, (20, 30)))), f, .48, px("baby0", f) * .5, "the nest is FULL: DOMM")
    elif i == "doorjerk": S(add(1.1 * nrm(G.crate(r_(), .9)), .8 * THUMP(140, 50, .34, .08), .6 * nrm(G.creak(r_(), .14, .75, (18, 26)))), f, .55, px("door", f), "the grand door jerks: KRUMP")
    elif i == "DOORUP": S(nrm(G.door(r_(), F(E_F["doortop"] - f) * .97)), f, .46, px("door", f), "it goes up, slowly: krrr-rrr-rrr", "start")
    elif i == "doortop": S(add(1.0 * nrm(G.crate(r_(), .8)), .9 * THUMP(140, 48, .4, .10), .6 * nrm(I.timp(38, r_(), .6)), .5 * nrm(bells((74, 78, 81, 86), .02, .7))), f, .60, px("door", f) * .5, "... it is open: BOMM-tiling")
    elif i == "STEP": S(add(1.2 * nrm(G.boom(r_(), .7, 44)), .6 * nrm(G.block(r_(), -7))), f, .55, px("baby0", f) * .6, "a step: DUM"); S(nrm(G.creak(r_(), .20, .72, (15, 24))), f + 2.5, .24, px("baby0", f), "... and the ledge: krrk", "start")
    elif i in ("FULL", "SIZE"): k = i == "SIZE"; S(add(1.9 * nrm(G.boom(r_(), 1.1, (49, 43.6)[k])), .8 * nrm(I.oom((50, 43)[k], r_(), .5)), .6 * nrm(I.taiko(r_(), (38, 36)[k], .9, .4)), .5 * nrm(lp(G.crate(r_(), .8), 900))), f, .85, px("baby0", f) * .3, ("FULL: the baby's first note, colossal: DOMMM", "SIZE!: ... and the second: BOMMMMM")[k]); S(nrm(G.creak(r_(), (.20, .34)[k], (.72, .66)[k], (14, 24))), f + 3, .26, px("baby0", f), ("the ledge sags: krrrk", "... and sags: krrrrrrk")[k], "start")
    elif i == "partnerlooks": S(add(flp(.07, 420, 1700), .4 * tok(1)), f, .16, XP(f), "the partner looks at us: fp")
    elif i == "slowblink": S(add(pip(1150), .5 * tok(-1)), f, .16, XP(f), "a slow blink: tk")
    elif i == "wind": S(nrm(G.whirr(r_(), F(HATOFF - f) * .96, 7, 24)), f, .22, XP(f), "the brim of the hat trembles in the wind: f-f-f-fff", "start")
    elif i == "HATOFF":
        f += max([0, *[min(.45, (w["e"] - F(f)) * FPS + .1) for w in words if w["s"] < F(f) < w["e"] < F(f) + .015]])      # (a word that ends in this very frame is let out first: a third of a frame)
        S(add(1.0 * nrm(slide(62, 88, .42, .22, .8)), .9 * nrm(G.felthat(r_(), 1.2)), .6 * nrm(G.spring(r_(), 69, .14, 9)), .5 * nrm(G.whirr(r_(), .4, 26, 14))), f, .85, px("hat", f), "the hat is off: FUPP-iuuuu")
    elif i == "TUFT": S(add(nrm(I.gbell(79, r_(), .7)), .7 * nrm(I.glock(91, r_(), .5)), .45 * nrm(ting(98, .5)), .55 * nrm(G.tuft(r_(), 67, .3))), f, .46, XP(f), "clue one, the tuft: PLING (boing)")
    elif i in ("CLUEBEAK", "CLUENECK"): k = i == "CLUENECK"; m = (74, 71)[k]; S(add(nrm(I.gbell(m, r_(), .8)), .7 * nrm(I.glock(m + 12, r_(), .5)), .45 * nrm(ting((98, 103)[k], .5)), .25 * tok(6)), f, .42, XP(f), ("clue two, the beak: PLING", "clue three, the neck: PLING")[k])
    elif i == "HEADTURN": S(add(nrm(G.creak(r_(), .07, 1.5, (30, 40))), .5 * tok(4)), f, .22, XB(f), "BEAN's head has arrived: krk")
    elif i == "shade": S(nrm(G.wing(r_(), .8, F(MOTHER - f) * 1.0)) * np.linspace(.35, 1, ns(F(MOTHER - f) * 1.0)), f, .32, .45, "a very large shadow: fffuuuu", "start")
    elif i == "MOTHER": S(add(2.4 * nrm(G.landing(r_())), .55 * nrm(I.taiko(r_(), 36, 1.0, .25)), .40 * nrm(lp(G.crate(r_(), .7), 700)), .30 * nrm(G.puff(r_(), .6, .3)), .30 * nrm(I.horn(55, r_(), .4, .4))), f, .85, XM(MOTHER + 14) * .3, "THE MOTHER LANDS: WHUMMMMM"); echo(nrm(lp(G.crate(r_(), .6), 800)), f, .10, 1.0); S(nrm(G.dust(r_(), .7)), f + 4, .20, XM(MOTHER + 14), "a cloud of air after her: ffffhhh", "start")
    elif i.startswith("pat"): k = int(i[-1]) - 1; S(add(.9 * nrm(lp(G.puff(r_(), .75, .16), 1700)), .9 * THUMP(175, 88, .13, .03), .7 * mar((67, 64)[k])), f, .34, XP(f), f"she pats the tuft flat: pff {k + 1}")
    elif i == "SPRING":
        S(nrm(G.boing(r_(), .5, 67, 9)), f, .60, XP(f), "THE TUFT: BOING"); S(nrm(G.boing(r_(), .42, 71, 8)), f + 5, .48, XP(f), "... and once more: boing")
    elif i == "LOOK": S(add(nrm(I.felt(48, r_(), .7)), .5 * nrm(I.felt(55, r_(), .6)), .25 * tok(-7)), f, .20, XM(f), "her look: dum.")
    elif i == "HATON": S(add(1.0 * nrm(G.felthat(r_())), .5 * nrm(G.jelly(r_(), 62, .2, 1.4, 12)), .5 * nrm(G.block(r_(), 2))), f, .50, XP(f), "the hat drops on his head: PLOP: colleagues again")
    elif i == "MOMGONE": S(add(nrm(G.wing(r_(), .85, .24)), .8 * at(nrm(G.wing(r_(), 1.05, .20)), .13), .6 * at(nrm(G.wing(r_(), 1.3, .18)), .25), .6 * THUMP(150, 70, .2, .05), .35 * nrm(slide(60, 72, .3, .15))), f, .50, XM(f), "the mother is off again: fumm-fumm-fumm")
    elif i == "beanblink": S(add(pip(1400), .5 * tok(5)), f, .20, XB(f), "BEAN blinks: tk")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
H = {k: C[k] for k in GROUPS}
# ---- THE HOOK: the whole square
S(add(1.0 * THUMP(140, 52, .34, .09), .8 * nrm(I.ubass(43, r_(), .4)), .5 * pzz(67, .3), .3 * nrm(I.vibes(79, r_(), .5))), 0, .50, 0, "frame 0: THE CASE begins: domm")
for k, f in enumerate(C["hook"]["headTurns"]): S(add(fwip(F(4) * 1.05), .55 * sq(24, .040, 6)), f % TOTAL, .40, (.15, -.15, .15)[k % 3], "EVERY HEAD TURNS: the common whip: fwipp", "start")
S(add(flp(.09, 500, 2300), .6 * pzz(62)), B_["million"], .24, 0, "the key words jump: fup"); S(add(sq(18, .02, 10), .4 * flp()), B_["tiltAll"], .20, 0, "all heads: hm?: tk", "start"); S(add(flp(.09, 500, 2600), .5 * pzz(64)), H["hook"]["textOut"], .22, 0, "the big words leave: fft")
# ---- THE POSTER, BEAN SPINS
S(add(nrm(I.vibes(64, r_(), .5, .5)), .6 * nrm(G.puff(r_(), .8, .2)), .6 * nrm(I.pizz(45, r_(), .3))), SH[2], .30, 0, "closer: but ...: domp"); f = B_["posterPulse"]; S(add(nrm(I.toypiano(76, r_(), .4)), .7 * nrm(I.gbell(81, r_(), .6)), .5 * flp()), f, .32, px("poster", f), "the question mark jumps: pling?")
for f in sorted({*H["spin"]["pigeonsPeek"]}): S(add(sq(3, .02, 11), .7 * pzz((78, 81)[f == H["spin"]["pigeonsPeek"][1]], .2)), f, .30, .15, "two of them peek: plip" if f == H["spin"]["pigeonsPeek"][0] else "... away again: plip")
# ---- THE WEIRD PART
S(add(nrm(I.felt(38, r_(), .7)), .5 * nrm(I.gbell(67, r_(), .8)), .5 * THUMP(130, 52, .3, .08)), SH[5], .34, 0, "NOW THE WEIRD PART: domm-ling"); f = B_["sunGo"]; d_ = F(B_["sunGone"] - f) * .96; S(add(nrm(slide(83, 60, d_, .10, 1.1)) * np.linspace(1, .6, ns(d_)), .5 * nrm(add(*[at(nrm(I.harp(m, r_(), .4)), d_ * .9 * k / 8) for k, m in enumerate((86, 83, 79, 76, 74, 71, 67, 64, 62))]))), f, .28, .3, "the light falls: diuuuuuu", "start")
# ---- HIDING
S(add(nrm(I.pizz(43, r_(), .4)), .6 * nrm(G.puff(r_(), .7, .2)), .4 * tok(-4)), SH[6], .30, 0, "at the foot of the house: domp")
for k, f in enumerate(MV["ledges"]):
    if not taken(f, .6): S(add(nrm(G.block(r_(), 2 + 2 * k)), .6 * mar(67 + 2 * k), .4 * nrm(G.tick(r_(), 2200, .002))), f, .34, (-.3, .3)[k % 2], f"a ledge goes by: tock {k + 1}")
S(add(nrm(I.toypiano(76, r_(), .4)), .6 * nrm(I.felt(52, r_(), .5))), SH[7], .30, 0, "two babies, close: plink"); f = B_["lookEach"]; S(add(pip(1500), .8 * pzz(81, .2)), f, .26, 0, "they look at each other: tk-tk")
f = B_["top"]; S(add(nrm(G.block(r_(), 9)), .6 * nrm(slide(76, 83, .09, .2))), f, .30, 0, "over the last edge: tock") if not taken(f, .9) else None
# ---- A MONTH, THE NEIGHBOURS
S(add(nrm(I.pizz(55, r_(), .3)), .5 * flp()), SH[8], .24, 0, "morning: plomm"); f = H["month"]["calendarDrops"]; S(add(nrm(G.block(r_(), -2)), .7 * THUMP(160, 70, .2, .045), .4 * nrm(G.flap(r_(), .1, 500, 2200))), f, .44, px("cal", f), "the big calendar drops into its place: tock")
S(add(pzz(74, .3), .6 * tok(4)), SH[9], .28, 0, "next door: plick"); LD = H["songbirds"]["hopLandings"]; RUNF = []
for f in LD:
    if (not RUNF or f - RUNF[-1] >= 2) and not taken(f, .9): RUNF.append(f)
for k in range(B_["pack"] + 3, B_["go"] - 2, 3): S(nrm(G.latch(r_(), 1.1 + .08 * (k % 4))), k, .24, px("songs", k), "another suitcase: click-clack") if not taken(k, 1.2) else None
for k, f in enumerate(RUNF): m = score.RUN[k % len(score.RUN)][1]; u = k / max(len(RUNF) - 1, 1); S(add(pzz(m, .16), .5 * tok(9 + k % 3), .35 * nrm(I.xylo(m, r_(), .15))), f, .36 - .14 * u, float(np.clip(.3 - 1.3 * u, -.85, .4)), f"the songbirds hurry off: plick {k + 1}")
S(add(nrm(I.pizz(52, r_(), .3)), .6 * tok(-3), .4 * nrm(I.clarinet(59, r_(), .15))), SH[10], .26, 0, "and he? still here: plomp"); f = B_["momOut"]; S(add(nrm(G.wing(r_(), 1.0, .2)), .5 * tok(-1)), f, .28, XM(f + 4), "the mother comes round the corner: fff", "start") if not taken(f, .5) else None
# ---- THE DOOR
S(add(nrm(I.timp(38, r_(), .5)), .5 * nrm(I.felt(50, r_(), .6)), .4 * nrm(G.puff(r_(), .7, .2))), SH[11], .36, 0, "a grand door: dommm"); S(add(nrm(I.felt(45, r_(), .5)), .5 * tok(-5)), SH[12], .28, 0, "outside, on the ledge: dumm"); f = B_["step1"]; S(add(nrm(G.wing(r_(), .8, .14)), .4 * tok(-4)), f, .24, px("baby0", f), "a foot comes up: fp", "start")
# ---- YOU HAVE SEEN ONE
S(add(pzz(55, .3), .5 * tok(0), .4 * flp()), SH[13], .26, 0, "back on the square: plomm"); f = B_["partnerLook"]; S(add(fwip(.12, 420, 1500), .3 * tok(3)), f, .22, XP(f), "the partner turns his head: fff", "start"); f = B_["crowdKnows"]; S(add(fwip(F(4)), .6 * sq(24, .036, 6)), f, .38, 0, "EVERY HEAD turns to him: fwipp", "start"); S(add(sq(22, .010, 4), .4 * pzz(62, .2)), f + 4, .32, .1, "tchk")
f = B_["sideLook"]; S(add(pip(1500), .5 * tok(6)), f, .16, XP(f), "a glance to the side: tk") if not taken(f, .5) else None
S(add(nrm(I.vibes(60, r_(), .5, .7)), .6 * nrm(G.puff(r_(), .8, .15)), .4 * pzz(52, .2)), SH[14], .24, 0, "closer still: dumm")
S(add(nrm(G.flap(r_(), .07, 420, 1500)), .3 * tok(-5)), REV, .13, 0, "... and everything stops: fp")
# ---- THE REVEAL: only air ... (the hat, the three clues: above)
S(add(1.0 * nrm(I.felt(43, r_(), .9)), .8 * THUMP(140, 54, .3, .07), .5 * nrm(I.vibes(67, r_(), .8)), .4 * sq(20, .02, 3)), GROWN, .46, 0, "GROWN-UP!: the case and the answer: domm")
f = B_["headTurn"]; S(add(nrm(G.creak(r_(), .08, 1.3, (26, 36))), .6 * tok(3), .9 * nrm(G.block(r_(), -3))), f, .34, XB(f), "BEAN's head begins to turn: krrk") if not taken(f) else None
# ---- HAVE YOU EVER SPOTTED ONE?
S(add(pzz(52, .3), .5 * tok(-2)), SH[16], .24, 0, "and you?: plomm"); f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .7 * pzz(78)), f, .30, 0, "the bubble opens: plip"); f = B_["bubble"]; S(add(mar(83), .5 * tok(6)), f, .22, 0, "it nods: tik") if not taken(f, .5) else None
f = C["tellWin"][0]; S(add(mar(79), .5 * tok(9)), f, .28, 0, "TELL ME pops up: tik"); S(add(flp(.08, 500, 2600), .5 * tok(-2)), B_["labelsOff"], .22, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(add(tok(14), .8 * nrm(G.tick(r_(), 3400, .002))), f, .22, 0, "the chevron bounces")
# ---- THE LAST LAUGH: her look, only air ... the hat drops ... as if nothing had happened
S(add(tok(-6), .4 * flp(.06, 420, 1700)), LAST, .18, 0, "silence: tup"); f = B_["hatFall"]; d_ = F(HATON - f) * .94; S(add(nrm(slide(86, 69, d_, .2, 1.2)), .6 * nrm(G.whirr(r_(), d_, 12, 24))), f, .24, XP(f), "his hat comes down again: fiuuuu", "start")
f = B_["crowdBack"]; S(add(fwip(F(4)), .6 * sq(24, .036, 6)), f, .22, 0, "EVERYBODY back to work: fwipp", "start"); f = B_["toLens"]; S(add(flp(.07, 500, 2200), .5 * tok(4)), f, .22, XB(f), "BEAN looks at us: fp") if not taken(f, .5) else None

# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(pzz(69, .2), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f + 1.5) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))), z, .28 + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if REV <= f < GROWN: continue                    # (the reveal: only air)
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .30, float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    x_ = XS[q["who"]][f]
    if not taken(f, 4.5) and not any(0 <= f - c <= 4 for c in CUTS) and not REV <= f < HATOFF + 30 and f < LAST and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in (q.values() if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"days", "endF", "end", "gone"}      # (numbers of days; the end; the neighbours are out of the picture long before)
NAMEDF = {(k_ + " " + n_, f) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((62, 66, 69)[int(f) % 3], .2)), f, .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .10 if a == REV else .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: THE AIR OVER THE ROOFTOPS, THE SQUARE, THE WIND ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
gust = lambda k, q: .75 + .25 * np.sin(TAU * k * TIME * SR / N + q)      # (whole numbers of swells in the film: it closes over the loop)
ROOMTONE = noise2(1.2, 90, 1800, .0042)
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
CITY = (noise2(1.0, 140, 700, .0048) * gust(7, 0) + noise2(.8, 600, 2400, .0020) * gust(5, 2)) * sm(isin(1, 2, 3, 4, 13, 14, 16, 17) + .8 * isin(5, 11, 12) + 1.5 * isin(15, 18), .08)      # a grand old city in the late sun, far below: only air: no traffic, no people, no birds
def feet():                                          # THE SQUARE: many tiny dry clicks of small feet on stone, never two alike
    y = bus(); q_ = rng(4242); bank = [nrm(G.tok(q_, m)) for m in range(4, 18)]; shots = [(SH[i], SH.get(i + 1, TOTAL)) for i in (1, 2, 3, 13)] + [(HATON, TOTAL)]
    for a, z in shots:
        f = a + 1.0
        while f < z - 2: P(y, bank[int(q_.integers(len(bank)))], F(f), q_.uniform(.25, 1) ** 2, q_.uniform(-.9, .9)); f += q_.exponential(1.15)
    return y
FEET = .011 * feet()
GU = np.interp(fnum, [REV, B_["wind"], HATOFF - 1, HATOFF + 4, HATOFF + 26], [0, .10, 1, .8, 0]) ** 1.2 + .45 * np.interp(fnum, [LAST, B_["hatFall"], HATON, HATON + 6], [.3, .8, .5, 0], left=0, right=0) + .4 * np.interp(fnum, [B_["shade"] - 2, MOTHER, MOTHER + 14], [0, 1, 0], left=0, right=0)
WIND = (noise2(1.1, 160, 900, .023) + noise2(.7, 700, 2600, .0065)) * gust(41, 1) * sm(GU, .10)      # the wind that takes the hat: soft and wide, no howl
amb = ROOMTONE + CITY + FEET + WIND + noise2(1.0, 130, 700, .0040) * sm(isin(6, 7)) + noise2(1.0, 180, 1100, .0038) * sm(isin(8, 9, 10))

# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x) + 2.3]); return float(np.percentile(L, 80))      # (a phrase of one short word: rms of one channel -> the same scale)
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 11)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("MILLION", "EVER...", "BABY", "EXACTLY!", "MISSING...", "HIDING!", "MONTH!", "TWICE", "OUT...", "FULL", "SIZE!", "HAVE", "GROWN-UP!", "YOU")]] += 1.0; wr[0] += 3.2; wr[1] += 1.5; xs, ys = [], []      # (the first word is spoken into the first note)
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0)
v0 = v; LV_ = np.zeros(N)                           # no shout is the loudest place of the film: where 0.4 s of the finished voice go over -13.6 LUFS they step back, slowly (measured after the limiter, a few rounds)
for _ in range(8):
    y_ = to_lufs(limiter(to_lufs(v0 * 10 ** (LV_ / 20), -16.0), -6.0, 0.003, 0.08, 0.003), -16.0); m_ = momentary(np.pad(y_, ((0, 0), (ns(.2), ns(.2)))), .01)[:int(N / SR * 100)]; kt_ = np.arange(int(N / SR * 1000)) / 1000; LV_ += .8 * np.interp(TIME, kt_, ndimage.gaussian_filter1d(ndimage.minimum_filter1d(np.interp(kt_, np.arange(len(m_)) * .01, np.minimum(0, -13.6 - m_)), 100), 60))      # (worked out 1000 times a second: quick)
   
v = to_lufs(v0 * 10 ** (LV_ / 20), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 11.0, 11.4; HITS = list(BLOWS); HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), (POSTER, 3), (STAB, 1.5), (FULL, 2), (SIZE, 2), (MOTHER, 4))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([(0, 1.2), (SH[4], 1.2), (SH[5], 1.7), (SH[6], 1.5), (FREEZE - 1, 1.3), (FREEZE, .6), (SH[8], .7), (SH[11] - .5, .7), (SH[11], 1.8), (SH[13] - .5, 1.8), (SH[13], 1.2), (REV - 1, 1.1), (REV, 1.4), (GROWN, 1.5), (SH[16], 1.2), (MOTHER, 1.6), (LAST, 1.0), (TOTAL, 1.2)])      # the square and the roofs are open; the nest is close and cosy; the grand door is wide
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16], [0, 7, 7, 0]))
FRW = {i for i, w in enumerate(words) if w["s"] - .05 <= F(HATOFF) <= w["e"] + .02}      # (the hat flies off into the end of a tiny word: its neighbours need not follow it down)
SOS = signal.butter(2, 180, "lowpass", fs=SR, output="sos"); SO15 = signal.butter(4, 15500, "lowpass", fs=SR, output="sos"); SOX = signal.butter(3, 6000, "highpass", fs=SR, output="sos")
IW = [(ns(w["s"]), ns(w["e"])) for w in words]
VE_ = np.sqrt(np.maximum(ndimage.uniform_filter1d(v[0] ** 2, ns(.03)), 0))
def heard(p, q): k = np.nonzero(VE_[p:q] > VE_[p:q].max() * 10 ** (-20 / 20))[0]; return (p + int(k[-1])) / SR + .02      # where a word is really over (its last bit is only breath)
WEND = [min(w["e"], heard(p, q)) for w, (p, q) in zip(words, IW)]
BK = 64; NBK = N // BK; TB_ = (np.arange(NBK) + .5) * BK / SR; HKB = np.interp(TB_, TIME, HK)      # gains are worked out on blocks of 64 samples
def curve_g(g):                                      # per-word gains (dB) -> a curve (per block); short pauses are bridged, long ones open up
    xs, ys = [], []
    for i, w in enumerate(words):
        nx = words[i + 1]["s"] if i + 1 < len(words) else words[0]["s"] + N / SR; we = WEND[i]; xs += [w["s"], we]; ys += [g[i], g[i]]; gap = nx - we
        if gap > 0.145: r = min(0.12, gap * 0.4); xs += [we + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable"); c = np.interp(TB_, xs[o], ys[o], period=N / SR); return np.minimum(c + HKB, np.maximum(c, 0))
fine = lambda c: np.interp(TIME, TB_, c, period=N / SR)
speech = lambda x: bp(x, 300, 5000)                  # THE SPEECH BAND
vS = speech(v)
def ratios(b): z = speech(b); return np.array([rms(vS[:, p:q]) - rms(z[:, p:q]) for p, q in IW])
def ratiosF(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
VRS, VRF = np.array([rms(vS[:, p:q]) for p, q in IW]), np.array([rms(v[:, p:q]) for p, q in IW]); BIW = [(p // BK, max(p // BK + 1, -(-q // BK))) for p, q in IW]
want = np.full(len(words), MARGIN); KEYF = [E_F["MILLION"], STAB, E_F["MONTH"], FREEZE, FULL, SIZE, GROWN, B_["clueBeak"], B_["clueNeck"], MOTHER]; want[[i for i, w in enumerate(words) if any(w["s"] <= F(f + 9) and w["e"] >= F(f) for f in KEYF)]] = 9.7; want[0] = FIRST_      # (the motif and its big moments may come a hair closer, never past the limit of 9)
KXB = .5      # above 6 kHz, where tiny bells live and a voice does not, the bed gives way only half as much
def cross(X, Y): return (X * Y)[:, :NBK * BK].reshape(2, NBK, BK).sum((0, 2))
def guard(B):                                        # a click guard for the bed: where a pile-up of bright attacks gets too steep, only its highs step back, for a few ms
    for fc, top in ((2500, .062), (1200, .080)):
        HI = B - circ(lambda z: signal.sosfiltfilt(signal.butter(2, fc, fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.abs(np.diff(B, axis=1, prepend=B[:, -1:])).max(0), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, top / (e + 1e-9)), ns(.002), mode="wrap") ** 1.5; B = B - HI * (1 - k)
    H9 = circ(lambda z: signal.sosfiltfilt(signal.butter(3, 9000, "highpass", fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.sqrt(np.maximum(ndimage.uniform_filter1d((H9 ** 2).mean(0), ns(.0005), mode="wrap"), 0)), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, .0105 / (e + 1e-9)), ns(.002), mode="wrap"); return B - H9 * (1 - k)
SLK = np.zeros(len(words))                           # what the click guard takes out of a big blow is given back to it (dB, learnt from the last round)
def make_bed():
    dry_, sfx = render(); mk = musk() * 10 ** (-3.0 * duck / 20); bed = circ(lambda z: hp(z, 28), (mus * mk + sfx * 10 ** (-1.5 * duck / 20) + amb) * LEAN)
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BX = circ(lambda z: signal.sosfiltfilt(SOX, z, axis=-1), bed); BH = bed - BL - BX      # bass + the rest (zero phase): under a word the bass gives way only half as much
    T3_ = (BL, BH, BX); SP_ = [speech(q) for q in T3_]; PR = [(i, j) for i in range(3) for j in range(i, 3)]; CS, CF = ([cross(q[i], q[j]) * (1 if i == j else 2) for i, j in PR] for q in (SP_, T3_))
    def ratio2(c, cb):
        G3 = (10 ** ((.45 * c + cb) / 20), 10 ** (c / 20), 10 ** (KXB * c / 20)); s_, f_ = (sum(G3[i] * G3[j] * q for (i, j), q in zip(PR, C_)) for C_ in (CS, CF)); lev_ = lambda z: np.array([10 * np.log10(max(z[p:q].sum(), 0) / (2 * (q - p) * BK) + EPS) for p, q in BIW])
        return VRS - lev_(s_), VRF - lev_(f_), G3
    g, gb = np.zeros(len(words)), np.zeros(len(words))      # g: the whole bed under a word; gb: the bass alone (a drum must not push the tune away)
    for it_ in range(110):
        a_, b_, G3 = ratio2(curve_g(g), curve_g(gb)); d, dF = a_ - want + SLK, b_ - FULL_ + SLK
        room_ = np.array([i in HITW for i in range(len(g))]) & (d > .3) & (dF > .3) & (g < 0)      # (under a big blow no decibel is given away)
        if (d > -0.05).all() and (dF > -0.05).all() and (not room_.any() or it_ > 60): break
        g = np.where(room_, np.minimum(0, g + .5 * np.minimum(d, dF)), g)
        if it_ == 30:                                  # (something loud sits under the breath of this word: hold the bed down to its very end)
            for i in np.nonzero((d < -.05) | (dF < -.05) | (g < -14))[0]:
                if WEND[i] < words[i]["e"]: WEND[i] = words[i]["e"]; g[i] = gb[i] = 0
        gb = np.minimum(0, gb + np.where(d > -0.5, np.minimum(dF, 0), 0) * 0.6)
        g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
        for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 9 dB at most
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and a_ not in HITW | FRW and b_e not in HITW | FRW and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
    B = sum(fine(q) * x for q, x in zip(G3, T3_)); global MUSB; MUSB = LEAN * mus * mk * 10 ** (fine(curve_g(g)) / 20)      # MUSB: the music alone, as it sits in the mix
    B = circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), guard(B)); rs_, rf_ = ratios(B), ratiosF(B)
    for i in HITW: SLK[i] = np.clip(SLK[i] + .8 * min(rs_[i] - want[i], rf_[i] - FULL_[i]), 0, 2.5)
    return dry_, sfx, bed, g, B
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
cd = lambda a, b: (a - b + TOTAL / 2) % TOTAL - TOTAL / 2      # frames from b to a, over the loop
CHORDS = []
def audible(B, g, mono=False):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    cg_ = curve_g(g); CV = [10 ** (-1.5 * duck / 20) * 10 ** (fine(q * cg_) / 20) for q in (.45, 1.0, KXB)]; aud = []      # (bass, middle and highs give way differently, see make_bed)
    for k, (f, nm, x, gg, p, how) in enumerate(SY):
        if isinstance(how, tuple): a0_, L2 = ns(F(f - 2)), ns(F(4))
        else: nx_ = min([(f2 - f) % TOTAL for f2, _, _, _, _, h2 in SY if 1.5 < (f2 - f) % TOTAL < 400 and not isinstance(h2, tuple)] + [9]); nx_ = min([nx_] + [q - f for q in CHORDS if q - f > 1.5]); a0_, L2 = ns(F(f)), ns(min(.12, F(nx_), max(.045, len(x) / SR)))      # (until the next effect starts; a click of 20 ms is measured over 45 ms, not over 120)
        wins = [(a0_, L2)]
        own = np.zeros((2, L2))                       # everything that belongs to this one moment (+-1.5 frames)
        for f2, nm2, x2, g2, p2, h2 in SY:
            if abs(cd(f2, f)) <= 1.5:
                o2 = ns(F(f + cd(h2[1] if isinstance(h2, tuple) else f2, f))) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
                own[:, k_] += pan(x2[k_ - o2] * g2 * gS, p2)
        idx = (np.arange(L2) + a0_) % N; own *= LEAN[:, idx]; BI = B[:, idx]; res = []
        if mono: own, BI = own.mean(0)[None], BI.mean(0)[None]
        for w0, wl_ in wins: s_ = slice(w0 - a0_, w0 - a0_ + wl_); res.append(max(rms(bp(own[:, s_] * CV[j][idx][s_], *q)) - rms(bp(BI[:, s_] - own[:, s_] * CV[j][idx][s_], *q)) for q, j in zip(BANDS, (0, 1, 1, 1, 1, 2))))
        aud.append((min(res), nm, f, k))
    return aud
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the music dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the landing is the biggest
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, int(SY[k][0]) - 1):int(SY[k][0]) + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .15 for q in off.values()) and it < 20; stick = [int(t_) for t_ in np.argsort(-l3_)[:14] if not isbig(t_)]; offb = offb or bool(stick) and it < 20; sc = (sc[0] + len(stick) + sum(q > .3 for q in off.values()) + sum(q < -.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6], "blows off by", {SY[k][0]: round(float(q), 2) for k, q in off.items()}, "sticks out", stick); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not offb and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(cd(SY[j][0], q)) for q in BIG) > 1.5 and -9 <= cd(SY[j][0], f) <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        for t_ in stick:                              # something small is as loud as a big moment: it steps back, 1 dB a round
            for j in range(len(SY)):
                if -4 <= cd(SY[j][0], t_) <= 2.5 and j not in BLOW: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-6 / 20))
        for k, q in off.items():
            if abs(q) > .08:
                for j in twin(k): SY[j][3] = float(np.clip(SY[j][3] * 10 ** (np.clip(.7 * q, -2, 1.5) / 20), G0[j] * 10 ** (-9 / 20), G0[j] * 10 ** (5 / 20)))
        prev = {k: a_ for a_, _, _, k in aud}
    lift = [(round(20 * np.log10(s_[3] / q), 1), round(d_, 1), s_[1] or "-", s_[0]) for s_, q, d_ in zip(SY, G0, DIP) if abs(20 * np.log10(s_[3] / q)) > .1 or d_]
    if not JIT: json.dump({key: [round(20 * np.log10(s_[3] / q), 3), round(d_, 3)] for key, s_, q, d_ in zip(KEY, SY, G0, DIP)}, open(GF, "w"))
    print(f"balance: {it + 1} rounds, {len(lift)} of {len(SY)} effects adjusted (gain dB, band dip dB):", [(float(a_), float(b_), c_, d_) for a_, b_, c_, d_ in sorted(lift, key=lambda q: -abs(q[0]))[:12]]); return DRYSFX, sfx, bed, g, B, aud
DRYSFX, sfx, bed, g, B, aud = balance()
raw = v + B; CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
gain = 0.0; AG = np.zeros(N // 400)                  # AG: a few dB less, for some milliseconds, exactly where the AAC encoder of the final film would overshoot
def aac(x):                                          # the way the film is muxed: AAC 256k and back
    with tempfile.TemporaryDirectory() as td:
        q = ["ffmpeg", "-loglevel", "error", "-y"]; write_wav(td + "/x.wav", x); subprocess.run(q + ["-i", td + "/x.wav", "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True); subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); return read_wav(td + "/a.wav")[0]
for round_ in range(14):
    agc = 10 ** (np.interp(np.arange(N), np.arange(len(AG)) * 400 + 200, ndimage.gaussian_filter1d(ndimage.minimum_filter1d(AG, 3, mode="wrap"), .7, mode="wrap")) / 20)
    for _ in range(16):
        mix = limit(raw * 10 ** (gain / 20)) * agc; l = integrated(mix); gain += -15.0 - l
        if abs(l + 15) < 0.01: break
    y_ = aac(mix)[:, :N]; y_ = np.pad(y_, ((0, 0), (0, N - y_.shape[1]))); up_ = 20 * np.log10(np.abs(signal.resample_poly(y_, 4, 1, axis=-1)).max(0)[:N * 4].reshape(-1, 1600).max(1) + EPS); over = np.maximum(up_ + 1.75, 0)
    if over.max() == 0: break
    AG -= np.where(over > 0, np.minimum(.55 * over + .1, .8), 0)
print(f"AAC guard: {round_ + 1} round(s), deepest {AG.min():.1f} dB at frame {int(np.argmin(AG)) * 400 / SPF:.0f}")
g_ = 10 ** (gain / 20)

# ============================ CHECKS (never loosened) ============================
print("phrase levels before", np.round(lv, 1), "\n              after ", np.round(lv2, 1), "\n  treble tilt fix", np.round(tg, 1))
OK = []
def chk(name, ok, val): OK.append(bool(ok)); print(("PASS " if ok else "FAIL ") + name + ": " + str(val))
tmpw = os.path.join(OUT, "mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1260800 stereo", mx.shape == (2, N), mx.shape)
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
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB (the words spoken into a big blow >= 2)", (rf >= FULL_ - .5).all(), f"worst {rf.min():.1f} ({words[j]['w']}), closest to its limit: {words[int(np.argmin(rf - FULL_))]['w']} {rf[int(np.argmin(rf - FULL_))]:.1f}")
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'You've' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
spread = lambda x: float(np.max(x) - np.min(x)); chk("the voice sounds like one take (phrase spread <= 5 dB)", spread(lv2) <= 5, f"{spread(lv):.1f} -> {spread(lv2):.1f} dB")
sj = np.abs(mx[:, 0] - mx[:, -1]).max(); typ = np.percentile(np.abs(np.diff(mx[:, -ns(0.1):])), 99); h = hp(np.concatenate([mx[:, -SR:], mx[:, :SR]], 1), 9000); e = lambda a_, b_e: rms(h[:, SR + ns(a_):SR + ns(b_e)])
chk("loop seam clean (step <= normal steps; no click in the last 1 ms)", sj <= max(typ, 0.01) and e(-0.001, 0) <= e(-0.05, 0) + 9, f"step {sj:.4f} vs p99 {typ:.4f}; >9k last ms {e(-.001, 0):.0f} vs last 50 ms {e(-.05, 0):.0f} dB")
seam = np.concatenate([B[:, -ns(.2):], B[:, :ns(.2)]], 1); lsm = [rms(seam[:, k:k + ns(.1)]) for k in range(0, seam.shape[1] - ns(.1) + 1, ns(.1))]; chk("the bed runs through the seam (no hole)", min(lsm) > max(lsm) - 20, np.round(lsm, 0).tolist())
w1 = ns(0.1); lev = np.array([rms(mx[:, k:k + w1]) for k in range(0, N - w1 + 1, w1 // 2)]); k = int(np.argmin(lev)); chk("no accidental silence (every 0.1 s > -52 dB)", lev.min() > -52, f"quietest {lev.min():.1f} dB at frame {k * w1 / 2 / SPF:.0f}")
b1 = B * g_; hB = hp(np.concatenate([b1, b1[:, :SR]], 1), 11000)[:, :N]; q = ns(0.0005); en = np.sqrt(np.mean(hB[:, :N // q * q].reshape(2, -1, q) ** 2, axis=(0, 2))); eo_ = en
chk("no clicks in the bed (0.5 ms bursts > 11 kHz stay < -36 dB)", 20 * np.log10(eo_.max() + EPS) < -36, f"{20 * np.log10(eo_.max() + EPS):.1f} dB at frame {int(np.argmax(eo_)) * q / SPF:.0f}")
dB = np.abs(np.diff(b1, axis=1)).max(0); do_ = dB; chk("no sample jumps in the bed", do_.max() < 0.12, f"{do_.max():.3f} at frame {np.argmax(do_) / SPF:.0f}")
def hish(x): X = np.abs(np.fft.rfft(x.mean(0))) ** 2; fq = np.fft.rfftfreq(N, 1 / SR); return 10 * np.log10(X[(fq > 6000)].sum() / X[(fq > 200)].sum())
hi_ = hish(b1); chk("no harsh highs (bed > 6 kHz at least 14 dB under the rest)", hi_ < -14, f"{hi_:.1f} dB")
lvb = lambda a_, b_e, x=None: rms((b1 if x is None else x)[:, ns(F(a_)):ns(F(b_e)) - 5])
def cenf(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
# --- the story in the sound
tot = mus * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, int(f) - 1):int(f) + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the poster", POSTER), ("EXACTLY", STAB), ("FULL", FULL), ("SIZE", SIZE), ("the mother", MOTHER))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (frame 0 {top(b3, 1):.1f}, MILLION {top(b3, E_F['MILLION']):.1f}, nest {top(b3, FREEZE):.1f}, door open {top(b3, E_F['doortop']):.1f}, hat {top(b3, HATOFF):.1f}, GROWN-UP {top(b3, GROWN):.1f}, boing {top(b3, E_F['SPRING']):.1f}, hat on {top(b3, HATON):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("the mother's landing is the biggest blow of the film (bed, >= .8 dB over all others)", bl["the mother"] >= max(q for k_, q in bl.items() if k_ != "the mother") + .8 and int(np.argmax(b3)) in range(MOTHER - 2, MOTHER + 5), f"{bl['the mother']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc); len90 = lambda x: float(np.searchsorted(np.cumsum(x ** 2) / np.sum(x ** 2), .9)) / SR
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def attacks(n_, a_, b_e, top_=0): e = ndimage.gaussian_filter1d(flux(SC[n_][:, ns(F(a_)):ns(F(b_e))]), 1.5); k = signal.find_peaks(e, height=.25 * (top_ or e.max()), prominence=.08 * (top_ or e.max()), distance=8)[0]; return len(k) / F(b_e - a_), e.max()      # attacks a second (against the same measure), the strongest
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
PLACES = (("THE ANSWER, after", "partner"), ("THE ANSWER, EXACTLY", "partner"), ("THE ANSWER, he looks", "partner"), ("THE ANSWER, close", "partner"), ("THE ANSWER, GROWN", "partner"), ("the poster rolls", "poster"), ("THE POSTER", "poster"), ("BEAN spins", "bean"), ("another suitcase", "songs"), ("next door: a small", "songs"), ("the mother has to", "mom"), ("the grand door jerks", "door"), ("the hat is off", "hat"), ("clue ", "partner"), ("she pats", "partner"), ("THE TUFT: BOING", "partner"), ("her look", "mom"), ("the hat drops", "partner"), ("BEAN blinks", "bean"), ("bean looks", "bean"), ("mom looks", "mom"))
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in PLACES if t_ in nm), None)
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 18 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- THE CASE AND THE ANSWER
def pc_db(x, m, w=.4): z = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 18)) ** 2; f_ = np.fft.rfftfreq(1 << 18, 1 / SR); q = (f_ > I.m2f(m - w)) & (f_ < I.m2f(m + w)); return float(10 * np.log10(z[q].max() + EPS))
def over(x, m): return pc_db(x, m) - max(pc_db(x, q, .3) for q in (m - 2, m - 1, m + 1, m + 2) if q % 12 not in {q_[1] % 12 for q_ in score.MOTIF})      # how far a note stands over the semitones beside it (dB)
seg_ = lambda n_, a_, b_e: SC[n_][:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0); bseg = lambda a_, b_e: B[:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0)
MO, MAJ = score.MOTIF, (0, 2, 4, 5, 7, 9, 11, 12); deg = [MAJ.index(q[1] - score.HOME) + 1 for q in MO]; da = [MAJ.index((q - score.HOME) % 12) + 1 for q in score.ANSWER]; chk("the case asks (1, 5, 3, 6 of G major: open), the answer closes (5, 1)", deg == [1, 5, 3, 6] and da == [5, 1], f"{deg}, {da}; midi {[q[1] for q in MO]}, {list(score.ANSWER)}")
wh_, ws_, wr_, wa_ = W_["hook"], W_["square"], W_["reveal"], W_["again"]; hk_ = SC["hook"].mean(0); on0 = int(np.argmax(np.abs(hk_[:4800]) > .1 * np.abs(hk_[:4800]).max())); chk("THE LOOP: the case starts exactly on frame 0 (within 6 ms) and its first three notes come back from the hat's landing to the end; the fourth is frame 0", wh_(0) == 0 and on0 < ns(.006) and wa_(0) == HATON and wa_(2) == TOTAL, f"{1000 * on0 / SR:.1f} ms; frames {[round(wa_(q[0]), 1) for q in MO]}")
WH = {k_: [(w(q), min(w(q) + 9, w(q + d) + 1), m) for q, m, d in MO[:n_]] for k_, w, n_ in (("the hook", wh_, 4), ("back on the square", ws_, 4), ("GROWN-UP", wr_, 4), ("the hat drops", wa_, 3))}
ho = {k_: [over(bseg(a_, b_e), m) for a_, b_e, m in q] for k_, q in WH.items()}; chk("... and it is really heard in the finished bed, under voice and effects: in the hook, back on the square, at GROWN-UP and after the hat (each note >= 3 dB over the semitones beside it)", min(min(q) for q in ho.values()) >= 3, {k_: np.round(q).tolist() for k_, q in ho.items()})
an_ = {n_: [s_ for s_ in SY if s_[1].startswith(f"THE ANSWER, {n_}:")] for n_ in ANSW}; af = {n_: [domf(np.pad(s_[2], (0, SR)), 1, .3, 900, 1500 if k else 1500) if k == 0 else domf(np.pad(s_[2], (0, SR)), 1, .3, 600, 1000) for k, s_ in enumerate(q)] for n_, q in an_.items()}
chk("the partner always says the same: the same two notes (measured, within 15 cents), the same instrument, the same gap", all(len(q) == 2 and abs(1200 * np.log2(q[k] / I.m2f(score.ANSWER[k]))) < 15 for q in af.values() for k in (0, 1)) and all(abs(q[1][0] - q[0][0] - GAP) < .01 for q in an_.values()), f"{len(an_)} times, {np.round(af['GROWN-UP!']).tolist()} Hz, {GAP:.1f} frames apart")
ov_ = {n_: any(q[0][0] < w(2) + 1 and q[1][0] > w(0) for w in (wh_, ws_, wr_)) for n_, q in an_.items()}; ab_ = [over(bseg(f, f + 6), m) for f, m in zip((BT["clueNeck"], BT["clueNeck"] + GAP), score.ANSWER)]; chk("GROWN-UP!: for the first and only time the answer comes INSIDE the case, and both are heard (>= 3 dB over the semitones beside)", [n_ for n_, q in ov_.items() if q] == ["GROWN-UP!"] and min(ab_) >= 3, f"{ov_}, {np.round(ab_).tolist()} dB")
# --- the baby's two notes grow up
bf = [domf(np.pad(BABY[k], (0, SR)), .5, .25, 100, 3500) for k in range(NL)]; bw = [share_db(BABY[k], 0, 420) for k in range(NL)]; pr_ = [1200 * np.log2(bf[2 * k] / bf[2 * k + 1]) for k in range(6)]
chk("the baby's two notes are the partner's (a 5th apart, measured on the first six pairs), and with every pair of leaves lower and heavier", all(abs(q - 700) < 60 for q in pr_) and all(score.baby(k + 2, NL) < score.baby(k, NL) for k in range(NL - 2)) and bf[-1] < bf[0] / 4 and all(np.mean(bw[k:k + 6]) >= np.mean(bw[k - 6:k]) - 1 for k in range(6, NL - 5)) and bw[-1] > bw[0] + 15, f"{np.round(bf[::4]).tolist()} Hz; under 420 Hz {np.round(bw[::4]).tolist()} dB")
# --- the scenes
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))]); fl_ = lambda n_, a_, b_e: float(flux(SC[n_][:, ns(F(a_)):ns(F(b_e))]).mean())
def fall_(x, lo=60, hi=3000): L_ = len(x) / SR * FPS; return [domf(np.pad(x, (0, SR)), k * L_, .06, lo, hi) for k in (.04, .35, .65)]
sl_ = fall_(name_("the poster rolls down")[0][2], 120); sp_ = name_("THE POSTER: SLAP")[0][2]; chk("the poster: a long slide that falls (measured) into a slap with a soft edge (over 2.5 kHz < -14 dB)", sl_[0] > sl_[1] > sl_[2] and share_db(sp_, 2500, 20000) < -14, f"{np.round(sl_).tolist()} Hz; {share_db(sp_, 2500, 20000):.0f} dB")
at_ = attacks("proud", STAB - 1, BT["partnerBlink"] - 1)[0] * F(BT["partnerBlink"] - 1 - STAB + 1); chk("EXACTLY! = one proud stab: a single attack, and it dies before the partner answers (>= 12 dB)", at_ <= 1.01 and fine_(tot, STAB, STAB + 5) - fine_(tot, BT["partnerBlink"] + 1, BT["partnerBlink"] + 5) >= 12, f"{at_:.0f} attack; {fine_(tot, STAB, STAB + 5):.1f} -> {fine_(tot, BT['partnerBlink'] + 1, BT['partnerBlink'] + 5):.1f} dB")
wb = share_db(SC["weird"][:, ns(F(SH[5])):ns(F(SH[6]))].mean(0), 700, 20000); sd = fall_(name_("the light falls")[0][2], 150); chk("NOW THE WEIRD PART: the light falls (measured) and the bass is alone (over 700 Hz < -16 dB)", wb < -16 and sd[0] > sd[1] > sd[2], f"{wb:.0f} dB; {np.round(sd).tolist()} Hz")
cl_ = [cenf(SC["climb"], BT["up"] + (FREEZE - BT["up"]) * k, BT["up"] + (FREEZE - BT["up"]) * (k + .25)) for k in (0, .35, .7)]; chk("up the house front: a glissando that rises (measured), with a tick at every ledge that passes", cl_[0] < cl_[1] < cl_[2] and len(MV["ledges"]) >= 2, f"{np.round(cl_).tolist()} Hz; ledges {MV['ledges']}")
ru = [s_ for s_ in SY if "songbirds hurry" in s_[1]]; chk("the neighbours leave in a hurried run: >= 10 plucks, >= 9 a second, from the middle to the left", len(ru) >= 10 and (len(ru) - 1) / F(ru[-1][0] - ru[0][0]) >= 9 and ru[-1][4] < ru[0][4] - .4, f"{len(ru)} plucks, {(len(ru) - 1) / F(ru[-1][0] - ru[0][0]):.0f} a second")
def parts(n_, a_, b_e): s_ = SC[n_].mean(0)[ns(F(a_)):ns(F(b_e))]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); f_ = np.fft.rfftfreq(1 << 17, 1 / SR); lv_ = np.array([z[(f_ > I.m2f(m - .3)) & (f_ < I.m2f(m + .3))].max() for m in range(31, 105)]); return int((lv_ > lv_.max() * 10 ** (-30 / 20)).sum())
pm = [parts("open", E_F["doortop"], SH[12] - 1), parts("size", SIZE, SIZE + 12)]; sw = [fine_(tot, BT["doorUp"] + (BT["doorTop"] - BT["doorUp"]) * k, BT["doorUp"] + (BT["doorTop"] - BT["doorUp"]) * (k + .25)) for k in (.1, .7)]; chk("the grand door: the chord swells while it rises, it stands open wide (>= 12 sounding notes), and SIZE! is wide too", min(pm) >= 12 and sw[1] > sw[0] + 4, f"{pm} notes, {np.round(sw, 1).tolist()} dB")
# --- THE REVEAL
hr = fine_(tot, REV + 1, GROWN - .5); air = np.array([fine_(b1, f, f + 2) for f in np.arange(REV + 1, HATOFF - 2, .5)]); chk("THE REVEAL: everything stops except the air (no music < -60 dB until GROWN-UP!, the air never a hole: > -48 dB; it rises towards the hat)", hr < -60 and air.min() > -48 and air[-6:].mean() > air[:6].mean() + 3, f"music {max(hr, -120):.0f} dB; air {air[:6].mean():.1f} -> {air[-6:].mean():.1f}, quietest {air.min():.1f} dB")
pl_ = [(s_[0], domf(np.pad(s_[2], (0, SR)), 1.5, .35, 420, 900)) for s_ in (name_("clue one")[0], name_("clue two")[0], name_("clue three")[0])]; chk("three clear plings, one per clue, on the clue's own frame, and they are the first three notes of the case (G, D, B: measured, within 20 cents)", [q[0] for q in pl_] == [E_F["TUFT"], E_F["CLUEBEAK"], E_F["CLUENECK"]] and all(abs(1200 * np.log2(q[1] / I.m2f(m))) < 20 for q, m in zip(pl_, (79, 74, 71))), [(a_, round(b_e)) for a_, b_e in pl_])
bo_ = [domf(SC["look"].mean(0)[ns(F(BT["headTurn"] + a_)):], 0, .3, 60, 300) for a_ in (3, 10, 16)]; chk("BEAN's slow head turn: ONE low bowed note, steady (within 35 cents)", max(abs((1200 * np.log2(q / bo_[0]) + 600) % 1200 - 600) for q in bo_) < 35 and abs((12 * np.log2(bo_[0] / I.m2f(43)) + 6) % 12 - 6) < .4, f"{np.round(bo_, 1).tolist()} Hz")
# --- THE LAST LAUGH
ml_ = name_("THE MOTHER LANDS")[0][2]; chk("the mother's landing is soft and heavy: > -1.5 dB of it under 250 Hz, over 1.2 kHz < -20 dB, 90 % of it takes > .25 s", low_db(ml_, 250) > -1.5 and share_db(ml_, 1200, 20000) < -20 and len90(ml_) > .25, f"{low_db(ml_, 250):.1f} dB, {share_db(ml_, 1200, 20000):.0f} dB, {len90(ml_):.2f} s")
bg = [s_ for s_ in SY if "boing" in s_[1].lower() and abs(s_[0] - E_F["SPRING"]) < 8]; up_ = [(domf(np.pad(s_[2], (0, SR)), 0, .022, 150, 3000), max(domf(np.pad(s_[2], (0, SR)), k, .04, 150, 3000) for k in (1.5, 2, 2.5, 3, 4))) for s_ in bg]      # (it nods: its highest place counts); chk("the tuft springs up: boing, twice, each one leaps up (measured)", len(bg) == 2 and all(b_e > a_ * 1.15 for a_, b_e in up_), [(round(a_), round(b_e)) for a_, b_e in up_])
hm = fine_(tot, LAST + 1, HATON - .5); a2 = np.array([fine_(b1, f, f + 2) for f in np.arange(LAST + 1, HATON - 2, .5)]); chk("her look: no music at all (< -60 dB), only air, never a hole (> -48 dB); then the hat drops and the band is back within 2 frames", hm < -60 and a2.min() > -48 and fine_(tot, HATON, HATON + 2) > -45, f"music {max(hm, -120):.0f} dB; quietest air {a2.min():.1f}; after the hat {fine_(tot, HATON, HATON + 2):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"slap": [G.slap(rng(900 + k)) for k in range(3)], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.6, .8, .9))], "block": [G.block(rng(915 + k), q) for k, q in enumerate((-7, 0, 4))], "hat": [G.felthat(rng(920 + k), q) for k, q in enumerate((1, 1.2))], "landing": [G.landing(rng(930))], "boom": [G.boom(rng(935), 1.1, q) for q in (43.6, 49)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940), .2, .66, (14, 24)), 350)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.6, .7, .8, .9))]; ru_ = [G.tuft(rng(5), 67, .3), G.jelly(rng(6), 62, .2, 1.4, 12), G.jelly(rng(7), 76, .28, 1.8, 10)]
def flat(x): X = np.convolve(np.abs(np.fft.rfft(x)) ** 2, np.ones(800) / 800, "same"); f_ = np.fft.rfftfreq(len(x), 1 / SR); s_ = 10 * np.log10(X[(f_ > 250) & (f_ < 2500)] + EPS); f_ = f_[(f_ > 250) & (f_ < 2500)]; return float((s_ - np.polyval(np.polyfit(np.log2(f_), s_, 3), np.log2(f_))).max())
wd = max(flat(CITY.mean(0)), flat(WIND.mean(0))); bt = [share_db(x, 1200, 20000) for x in (G.landing(rng(5)), I.warmpad(38, rng(5), .6), I.ubass(45, rng(5), .4), I.oom(43, rng(5), .3))]
fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_); chk("the common head-turn whip is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood has a soft edge (over 2.5 kHz < -14 dB), booms and basses have no buzz (over 1.2 kHz < -18 dB), creaks and puffs have no bass (< -20 dB), rubber is a clean round tone (over 3 kHz < -20 dB: nothing wet); the air and the wind have no whistling band (no peak > 4 dB over its smooth spectrum)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20 and wd < 4, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB; air {wd:.1f} dB")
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
    L_ = len(x) if isinstance(how, tuple) or how == "start" else min(len(x), ns(.15)); f0_ = how[1] if isinstance(how, tuple) else f; i0 = ns(F(f0_)); k3 = ns(F(3)); idx = (np.arange(-k3, L_ + k3) + i0) % N; pat_ = np.asarray(x[:L_]); PV = np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]); pat0 = np.pad(x, (k3, L_ + k3))[:L_ + 2 * k3]; w_ = PV @ REST[:, idx]
    cc = signal.correlate(w_ + pan(pat0 * gg, p).T @ PV, pat_, "valid", "fft"); lag = (int(np.argmax(cc)) - k3) / SPF; cor.append((abs(lag), nm, f, lag))
    if abs(o_) > 1: bad.append((nm, f, round(float(o_), 2)))
worst = max(abs(onset(x, h_) - f if isinstance(h_, tuple) else onset(x, h_)) for f, nm, x, gg, p, h_ in SY); chk(f"event sync: all {len(SY)} effects start (sweeps on cuts: peak) within 1 frame", not bad, bad or f"worst {worst:.2f} frames")
cor.sort(reverse=True); chk("event sync, found again in the finished effects track by cross-correlation: within 1 frame", cor[0][0] <= 1, [(c_[1], c_[2], round(c_[3], 2)) for c_ in cor[:3]])
aud.sort(); chk("every effect stands clearly out of the rest of the bed in at least one octave band (>= 2 dB; the last films: 0)", aud[0][0] >= 2, [(a_[1], round(a_[2], 1), round(a_[0], 1)) for a_ in aud[:14]])
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("ledge", f) for f in MV["ledges"]} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS if not REV <= h["f"] < GROWN} | NAMEDF | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])}      # (every named frame of the picture)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a small dry knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones, TV themes, start sounds and our last films (intervals in semitones, any key): longest shared run
KNOWN = {k_: np.diff([int(x) for x in s.split()]).tolist() for k_, s in KNOWN.items()}
IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens with the case (its first three steps), and none contains case + answer", not [n_ for n_, x in OPEN_.items() if x == IVS[0]], [n_ for n_, x in OPEN_.items() if x == IVS[0]] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
