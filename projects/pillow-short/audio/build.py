# Sound for "The cold side of the pillow" (PillowShort): 810 frames @ 30 fps, 1296000 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no breathing, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music), tunes.py (well-known tunes, lullabies, TV themes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/pillow/cues.mjs` (beats, events, cuts, named frames ...) + moves.mjs (blinks, heads, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   TWO CLIMATES: HOT is slow, wooden, and droops; COLD is glass, brushes and a soft bass. EVERY FLIP is one big whoosh that turns over and lands soft and deep; the climate changes exactly on the landing.
#   THE MOTIF: four notes; HOT SIDE's sag, COLD SIDE's sparkle.   THE WEIRD PART: a lamp click, moonlight, a dive.   cool DOWN: steps in pitch.   HEATER: small friendly radiator ticks and a tone that rises.   ALL NIGHT: the cold tune wilts into the hot one.
#   THE GIANT FLIP is the biggest moment.   FINALLY: a bright stab.   BEDTIME: the lights go out in rows, plucks that step down.   OVERHEATING: the gauge shoots up, lamps clack, a friendly pling.   THE LAST LAUGH: it wilts again, a knock from below, a silent quarrel in two motifs, and the flip runs into frame 0.
# REBUILD: nice -n 5 python3 projects/pillow-short/audio/build.py
# Everything is built on a CIRCULAR time line (809 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/pillow-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/pillow/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "cold", "snow", "float", "weird", "control", "heater", "night", "exhausted", "giantFlip", "fox", "yak", "raft", "comfy", "overheating", "dorm", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "pl_cues.json"), live(os.path.join(HERE, "moves.mjs"), "pl_moves.json"); c.setdefault("hops", [])
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to", "door", "colour", "jumpPeriod", "pantPerFrame", "NOTHINGn", "rowsLeft") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "hops"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/pillow-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (810, 1296000, 72, 48000)
R = np.random.default_rng(20261226); r_ = lambda: rng(int(R.integers(1 << 30)))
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
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; E_F = {q["id"]: q["f"] % TOTAL for q in EV}
BLOWS = {E_F["BOOM"]: 10.2, E_F["DOWN"]: 9.6, E_F["HEATER"]: 9.6, E_F["BOOM2"]: 11.9, B_["finally"]: 10.0, E_F["BEDTIME"]: 9.7, E_F["OVERHEATING"]: 10.0}      # the big blows: so many dB over the median of the bed; the giant flip is the biggest
E_F["FINALLY"] = B_["finally"]; BIG = [*BLOWS, 0, *(q["f"] % TOTAL for q in EV if q["kick"] >= .8), *(E_F[k] for k in ("LAUNCH", "SELFFLIP", "SUCKED", "flipB", "knock1", "knock3", "LAMPOUT", "GLASSESOFF"))]; LAST_ = {0: 3}      # ... and what else may be loud: the flips, the landings, the knocks
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = []                                            # (no dead stops in this film)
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
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m))
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); XB = lambda f: px("bean", f); XH = lambda f: px("hot", f)
fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h))
H = {k: C[k] for k in GROUPS}; MISS = []; WHERE = lambda f: C["frames"]["shot"][int(f) % TOTAL]
SMALL = {}                                           # small things of the picture: placed last, and only where nothing else sounds
# ---- THE TWO MOTIFS: the same four notes: one sags, one sparkles
def motif(hot, gap=3.0, ks=(0, 1, 2, 3)):
    y = np.zeros(ns(F(gap * len(ks)) + .5)); [G.put(y, nrm(G.hotnote(r_(), score.MOTIF[k] - 12, .40) if hot else G.coldnote(r_(), score.MOTIF[k], .42)), F(gap) * i) for i, k in enumerate(ks)]; return nrm(y)
# ---- THE FLIP: a launch, one whoosh that turns over, a soft deep landing
def launch(f, g, p, n_): S(add(.8 * THUMP(170, 80, .16, .04), nrm(fwip(.16, 420, 1900)), .4 * pzz(62, .2)), f, g, p, n_)
def air_(f, z, turns, g, p, n_, k=1.0): S(nrm(G.flipair(r_(), F(z - f) - .012, turns, k)), f, g, p, n_, "start")
def land(k=1.0, cold=True): return add(1.5 * nrm(G.landing(r_(), 1.1)), .7 * nrm(G.boom(r_(), .8, 49)), .6 * nrm(I.timp(43, r_(), .5)), .4 * nrm(G.puff(r_(), .8, .25)), *([.45 * k * nrm(bells((79, 83, 86, 91), .012, .9)), .35 * k * nrm(I.vibes(74, r_(), .8))] if cold else [.6 * nrm(G.hotnote(r_(), 62, .5)), .5 * nrm(G.hotnote(r_(), 59, .5))]))
f0, f1 = H["laugh"]["LAUNCH"], B_["BOOM"]; launch(f0, .30, 0, "the pillow flips itself: fwupp"); air_(f0 + 1.5, TOTAL + f1, 3, .22, 0, "THE FLIP, over the loop: whooosh")
S(add(nrm(I.pizz(67, r_(), .3)), .6 * tok(-3), .5 * flp(.09, 420, 2000)), 0, .34, 0, "frame 0: in mid flight: fup"); S(add(fwip(.2, 420, 2000), .4 * THUMP(150, 70, .15, .04)), E_F["WORLDEDGE"], .30, 0, "the world stands on its edge: fwoo", "start")
S(add(tok(-2), .6 * pzz(62)), H["hook"]["braces"], .24, 0, "BEAN braces: tk"); S(land(), E_F["BOOM"], .85, 0, "BOOM: soft, deep, and COLD"); echo(nrm(lp(land(), 1500)), E_F["BOOM"], .08, .8)
f = B_["melt"]; S(add(nrm(bells((86, 90), .04, .6)), .3 * nrm(G.puff(r_(), .9, .2))), f, .26, 0, "he melts away: tling")
# ---- COLD SIDE, HOT SIDE on holiday, floating
S(add(tok(3), .6 * nrm(I.glock(79, r_(), .4))), SH[2], .26, 0, "COLD SIDE: tik"); S(add(fall(71, 83, F(B_["lift"] + 4 - B_["lift"])), .3 * tok(8)), B_["lift"], .36, 0, "the sunglasses go up: fuip", "start"); S(motif(False, 2.2), E_F["GLASSESUP"], .40, 0, "COLD SIDE's motif: sparkling", "start")
f = B_["wink"]; S(add(nrm(I.glock(98, r_(), .3)), .5 * tok(13)), f, .26, 0, "a gleam on the glasses: ting")
f = SH[3]; S(fall(81, 64, F(B_["hotLands"] - f) * .95, .15), f, .28, XH(f), "HOT SIDE falls: diuuu", "start"); f = E_F["PLOP"]; S(add(1.2 * nrm(G.felthat(r_(), .8)), .8 * THUMP(150, 58, .28, .07), .8 * nrm(G.puff(r_(), .8, .25)), .3 * nrm(I.glock(91, r_(), .4))), f, .56, XH(f), "PLOP: into the snow: pfump"); f = B_["hotSighs"]; S(motif(True, 2.0), f, .38, XH(f), "HOT SIDE's motif: sagging", "start")
f = H["snow"]["yakHops"][1]; S(add(THUMP(160, 72, .16, .04), .5 * mar(55)), f, .26, px("yak", f), "the yak lands: tump") if not taken(f, 1.0) else None
f = B_["float"]; S(nrm(bells((74, 79, 83), .02, .6)), f, .24, 0, "the aurora: tling"); f = E_F["FLOAT"]; S(add(fall(62, 79, F(10), .15), .4 * nrm(G.wing(r_(), .9, .3))), f, .30, 0, "the bed floats up: uuuui", "start"); f = H["float"]["beanOpensEyes"]; S(add(pip(1300), .6 * pzz(74)), f, .24, 0, "BEAN looks: plip"); f = B_["good"]; S(add(nrm(bells((83, 88, 91), .025, .9)), .5 * nrm(I.vibes(79, r_(), .7))), f, .36, 0, "SO good: tiling")
# ---- NOW THE WEIRD PART
S(add(nrm(I.felt(38, r_(), .6)), .5 * nrm(I.gbell(74, r_(), .7)), .4 * THUMP(130, 52, .3, .07)), SH[5], .30, 0, "NOW THE WEIRD PART: domm"); f = E_F["LAMPOUT"]; S(add(nrm(G.switch(r_(), 1.0)), .8 * nrm(G.lampclack(r_())), .6 * nrm(I.felt(38, r_(), .7)), .4 * THUMP(130, 48, .3, .08)), f, .52, .3, "THE LAMP GOES OUT BY ITSELF: klick")
f = E_F["DIVE"]; S(add(nrm(fall(74, 50, F(SH[6] - f) * .95, .2)), .8 * nrm(G.wing(r_(), .8, F(SH[6] - f) * .9))), f, .36, 0, "the dive under the quilt: diuuuu", "start")
# ---- the control room: the panel steps down
S(add(nrm(G.crate(r_(), 1.2)), .5 * nrm(G.switch(r_(), .9))), SH[6], .32, 0, "the control room: tup"); f = B_["foxNods"]; S(add(mar(55, .3), .3 * tok(-6)), f, .22, px("fox", f), "the fox nods off: domm") if not taken(f, 1) else None; f = H["control"]["foxStartles"]; S(add(pzz(74, .2), .6 * tok(5)), f, .28, px("fox", f), "awake again: plip")
S(add(nrm(G.lampclack(r_(), 1.1)), .4 * nrm(I.vibes(81, r_(), .4))), SH[7], .30, -.2, "the panel: clack")
STEPN = [f"the panel steps down {k + 1}: tok" for k in range(4)] + ["cool DOWN: the last step: DOMMM"]
for k, f in enumerate(B_["steps"]):
    m = score.STEPS[k]; last = k == len(B_["steps"]) - 1
    if last: S(add(1.5 * nrm(G.landing(r_(), 1.0)), .7 * nrm(I.timp(38, r_(), .5)), .8 * nrm(G.tile(r_(), m)), .5 * nrm(I.vibes(m, r_(), .8)), .3 * nrm(I.gbell(74, r_(), .7))), f, .80, 0, STEPN[4])
    else: S(add(nrm(G.tile(r_(), m)), .5 * nrm(I.vibes(m, r_(), .5)), .3 * nrm(G.lampclack(r_(), .9))), f, .44, -.25, STEPN[k])
f = H["control"]["foxSmiles"]; S(add(mar(67), .3 * tok(4)), f + 6, .20, px("fox", f), "the fox is pleased: tok") if not taken(f + 6, 1) else None
# ---- a little HEATER
S(add(nrm(I.vibes(71, r_(), .5)), .5 * tok(-3)), SH[8], .26, 0, "but: domm"); f = H["heater"]["beanLooksUp"]; S(add(pip(1300), .5 * pzz(71)), f, .22, 0, "BEAN looks up: plip"); f = E_F["heaterpops"]; S(add(nrm(G.hatch(r_(), 1.3)), .5 * fall(62, 74, .12)), H["heater"]["heaterPops"][0], .38, 0, "the little radiator pops up: klap")
RTK = lambda k: nrm(add(nrm(modal(.10, [((1174, 1318, 1568)[k % 3], 1, .020), ((2350, 2637, 3136)[k % 3], .35, .010), (590, .5, .012)], r_())), .4 * tok(6)))
f0, f1 = H["heater"]["dialTurns"]; [S(RTK(k), q, .30, .15 * (-1) ** k, f"radiator tick {k + 1}: tink") for k, q in enumerate(np.linspace(f0 + 1.5, f1 - 2, 3))]
S(add(1.3 * nrm(G.boom(r_(), .7, 49)), .8 * nrm(I.timp(43, r_(), .5)), .6 * nrm(I.horn(62, r_(), .5, .5)), .6 * nrm(I.horn(67, r_(), .5, .5)), .5 * nrm(I.marimba(74, r_(), .5)), .3 * nrm(I.gbell(79, r_(), .7))), E_F["HEATER"], .80, 0, "HEATER: a warm round WHUMM"); [S(RTK(k + 1), q, .28, .15 * (-1) ** k, f"radiator tick, warm {k + 1}: tink") for k, q in enumerate(np.arange(f1 + 3.5, SH[9] - 2, 3.2)) if not taken(q, 1)]
# ---- all night ... your PILLOW
S(add(nrm(I.vibes(74, r_(), .5)), .5 * nrm(G.tock2(r_()))), SH[9], .28, 0, "all night: tick"); CLK = [f for f in np.arange(SH[9] + 3.5, SH[10] - 1, 3.5)]; [S(nrm(G.tock2(r_(), k % 2 == 1)), f, .26, .3, "the night runs: " + ("tock", "tick")[k % 2]) for k, f in enumerate(CLK)]
S(add(nrm(G.hotnote(r_(), 66, .4)), .4 * tok(-3)), SH[10], .28, 0, "in the morning: duu"); PK = [f for f in B_["pink"][1:] if not any(abs(f - q) < 1.5 for q in (B_["glassesOff"], SH[10]))]
for k, f in enumerate(PK): S(nrm(G.hotnote(r_(), (65, 62, 60)[k % 3], .4, 2.2)), f, .36, 0, f"pinker {k + 1}: duuu")
f = E_F["GLASSESOFF"]; S(add(fall(79, 62, F(E_F["SWEATBAND"] - f) * .9, .15), .7 * nrm(G.latch(r_(), .9))), f, .42, 0, "the sunglasses fall: klik-diuu"); f = E_F["SWEATBAND"]; S(add(nrm(G.jelly(r_(), 55, .3, 1.8, 11)), .9 * THUMP(160, 70, .2, .05), .5 * tok(-4)), f, .50, 0, "the sweatband: dwump"); f = B_["hotStares"]; S(motif(True, 2.4), f, .30, 0, "HOT SIDE's motif: his turn again", "start")
# ---- THE GIANT DOUBLE FLIP
S(add(mar(59), .5 * tok(-2)), SH[11], .28, 0, "so: dum"); f = H["giantFlip"]["look"]; S(add(pip(1200), .6 * pzz(67)), f, .24, 0, "an idea: plip"); f = B_["crouch"]; S(add(fall(67, 55, F(B_["flip"] - f) * .9, .15), .4 * nrm(G.rub(r_(), F(B_["flip"] - f) * .9))), f, .30, 0, "it crouches: duuu", "start")
launch(E_F["LAUNCH"], .56, 0, "THE GIANT FLIP goes up: FWUPP"); air_(E_F["LAUNCH"] + 1.5, B_["land"], len(B_["turns"]), .56, 0, "THE GIANT FLIP: WHOOOOSH", .85)
for k, f in enumerate(B_["turns"]): S(add(fwip(.17, 420 * 1.15 ** k, 2000 * 1.1 ** k), .5 * THUMP(170, 80, .14, .035), .5 * pzz((62, 66, 71)[k % 3], .2)), f, .30, (-.35, .35, 0)[k % 3], f"half a turn {k + 1}: fwoo", "start")
[S(add(nrm(I.triangle(r_(), .25)), .8 * nrm(I.glock(98 - 2 * k, r_(), .25)), .5 * tok(12)), f, .32, (.4, -.4)[k % 2], f"the world turns {k + 1}: ting") for k, f in enumerate(H["giantFlip"]["worldTurns"]) if not taken(f, 1)]
S(add(1.3 * land(1.1), .6 * nrm(G.boom(r_(), 1.1, 41)), .4 * nrm(I.lowbrass(55, r_(), .5, .6))), E_F["BOOM2"], 1.4, 0, "THE LANDING: the biggest, softest, deepest one"); echo(nrm(lp(land(), 1500)), E_F["BOOM2"], .12, 1.0)
# ---- your brain goes ... FINALLY! BEDTIME!
S(add(nrm(I.vibes(74, r_(), .4)), .5 * nrm(G.switch(r_()))), SH[12], .30, 0, "the control room: ting") if not taken(SH[12], 1) else None; f = H["fox"]["wakes"]; S(add(fall(62, 77, .14), .5 * tok(4)), f, .32, px("fox", f), "the fox is wide awake: fuip"); f = E_F["foxlands"]; S(add(THUMP(170, 72, .2, .05), .6 * mar(55), .4 * tok(-3)), f, .38, px("fox", f), "the fox lands: tump"); f = H["fox"]["idea"]; S(add(nrm(I.glock(91, r_(), .5)), .5 * nrm(I.triangle(r_(), .4))), f, .32, px("fox", f), "the fox has it: ting")
S(add(1.4 * nrm(G.boom(r_(), .8, 49)), .7 * nrm(I.timp(43, r_(), .5)), .8 * nrm(I.toybrass(71, r_(), .3)), .8 * nrm(I.toybrass(74, r_(), .3)), .7 * nrm(I.toybrass(79, r_(), .3)), .5 * nrm(bells((83, 86, 91), .015, .9)), .3 * nrm(I.cymbal(r_(), .6))), B_["finally"], .85, 0, "FINALLY!: TAAA!")
f = E_F["foxhop"]; S(add(THUMP(170, 75, .16, .04), .6 * mar(67)), f, .32, px("fox", f), "it hops for joy: tump"); f = H["fox"]["joyHop"][0]; S(add(nrm(I.glock(98, r_(), .3)), .7 * nrm(I.triangle(r_(), .3)), .5 * tok(12)), f, .34, px("fox", f), "joy: ting"); f = H["fox"]["crouches"]; S(add(tok(-6), .5 * pzz(55)), f, .24, px("fox", f), "run-up: tk"); f = B_["leap"]; S(add(fall(60, 79, F(B_["bedtime"] - f) * .95, .2), .5 * nrm(G.wing(r_(), 1.0, .2))), f, .36, px("fox", f), "it leaps: fiuuu", "start")
S(add(1.5 * nrm(G.landing(r_(), 1.1)), .8 * nrm(G.lampclack(r_(), .8)), .7 * nrm(I.timp(43, r_(), .6)), .5 * nrm(I.vibes(67, r_(), .9)), .5 * nrm(I.vibes(71, r_(), .9)), .4 * nrm(I.gbell(74, r_(), 1.0))), E_F["BEDTIME"], .85, 0, "BEDTIME: the big button: DOMMM")
for k, f in enumerate(B_["rows"]): S(add(nrm(I.harp(score.ROWS[k % 4], r_(), .6)), .5 * nrm(I.musicbox(score.ROWS[k % 4], r_(), .5)), .35 * nrm(G.switch(r_(), .8))), f, .36, (-.45, .45, -.25, .25)[k % 4], f"a row of lights goes out {k + 1}: plunk")
f = H["fox"]["foxLands"]; S(add(THUMP(150, 70, .16, .04), .4 * tok(-6)), f, .28, px("fox", f), "the fox lands softly: tup") if not taken(f, .5) else None
S(add(nrm(I.felt(55, r_(), .6)), .4 * nrm(G.puff(r_(), .7, .2))), SH[14], .26, 0, "night over the snow: dumm"); f = E_F["YAKNOD"]; S(add(nrm(I.warmbass(43, r_(), .4)), 1.0 * mar(55, .4), .5 * THUMP(140, 62, .2, .05)), f, .36, px("yak", f), "the yak nods off: dommm")
# ---- the raft
S(add(nrm(bells((74, 79, 86), .02, .7)), .5 * nrm(I.nylon(62, r_(), .5))), SH[15], .32, -.2, "the pillow raft: tling"); f = E_F["FLAG"]; S(add(nrm(G.flutter(r_(), .35, 13, 900, 3600)), .5 * pzz(74)), f, .30, px("yak", f), "the yak's flag: frr-frr"); f = H["raft"]["yakHops"][1]; S(add(THUMP(160, 72, .16, .04), .5 * mar(55)), f, .26, px("yak", f), "the yak lands: tump")
S(add(nrm(I.vibes(79, r_(), .5)), .5 * nrm(G.wing(r_(), 1.1, .25))), SH[16], .28, 0, "from the front: fwing"); f = B_["jump"]; S(add(fall(62, 79, F(9), .15), .6 * nrm(G.wing(r_(), .9, .32)), .5 * tok(-3)), f, .34, 0, "over the step: huiii: up", "start")
S(add(1.4 * nrm(G.landing(r_(), .8)), .9 * nrm(G.puff(r_(), .8, .3)), .7 * THUMP(150, 58, .3, .07), .5 * nrm(bells((79, 86, 91), .015, .8))), E_F["SPLASH"], .66, 0, "into the soft snow: PFUMP")
# ---- not picky ... OVERHEATING
S(add(nrm(I.nylon(67, r_(), .5)), .6 * nrm(I.vibes(74, r_(), .5))), SH[17], .30, XH(SH[17]), "he has settled down: plomm"); f = E_F["peek"]; S(add(pip(1100), .8 * pzz(65), .4 * tok(3)), f, .32, XH(f), "he feels something: tk?"); f = H["comfy"]["looksUp"]; S(add(fall(65, 70, .09), .4 * tok(7)), f, .26, XH(f), "he looks up: fip")
f = E_F["SUCKED"]; launch(f, .40, XH(f), "up he goes: FWUPP"); air_(f + 1.5, B_["hotBack"], 1, .42, 0, "the holiday is over: whoosh", 1.1)
S(add(1.2 * nrm(G.landing(r_(), .7)), .8 * land(.8, False)), E_F["HOTBACK"], .60, 0, "HOT SIDE is back: soft, deep, and HOT"); gg_ = [q for q in H["overheating"]["gauge"] if q is not None]
GA = np.zeros(ns(F(max(gg_) - min(gg_)) + .3)); [G.put(GA, (.6 + .06 * i) * add(nrm(I.xylo(62 + (0, 2, 4, 7, 9, 12, 14, 16)[i % 8], r_(), .2)), .4 * tok(i)), F(q - min(gg_))) for i, q in enumerate(sorted(gg_))]; S(GA, min(gg_), .40, .2, "the gauge shoots up: tikitikitik", "start")
S(add(1.4 * nrm(G.boom(r_(), .8, 49)), 1.0 * nrm(G.lampclack(r_(), .8)), .5 * at(nrm(G.lampclack(r_(), 1.15)), .07), .7 * nrm(I.timp(43, r_(), .4)), .6 * nrm(I.toybrass(65, r_(), .35)), .6 * nrm(I.toybrass(71, r_(), .35)), .5 * nrm(I.toybrass(74, r_(), .35))), E_F["OVERHEATING"], .85, 0, "OVERHEATING: the lamps: KLACK-KLACK")
for k in range(3): f = B_["sign"] + 7 + 4 * k; S(add(nrm(I.gbell((91, 86)[k % 2], r_(), .5)), .5 * nrm(I.marimba((91, 86)[k % 2], r_(), .3))), f, .14 - .015 * k, (-.2, .2)[k % 2], f"a friendly pling {k + 1}: " + ("ding", "dong")[k % 2]) if f < SH[19] - 3 else None
f = H["overheating"]["hotUnimpressed"]; S(add(nrm(G.hotnote(r_(), 59, .4, 2.2)), .3 * tok(-6)), f + 3, .32, 0, "HOT SIDE is not impressed: duuu")
# ---- happened to you: three beds, three flips
S(add(nrm(I.marimba(62, r_(), .4)), .5 * nrm(I.marimba(69, r_(), .4))), SH[19], .30, 0, "three beds: dum"); DF = H["dorm"]["flips"]
for k, (w, b_n) in enumerate((("left", "mia"), ("bean", "bean"), ("right", "otto"))):
    a_, z_ = DF[w]; p_ = px(b_n, a_); S(nrm(G.flipair(r_(), F(z_ - a_) - .012, 1, 1.2)), a_, .20, p_, f"{b_n} flips: whoosh", "start"); S(add(nrm(land(.8)), .5 * nrm(I.glock((79, 74, 83)[k], r_(), .5))) if k != 1 else land(1.0), z_, .42 if k != 1 else .56, p_, f"{b_n}'s pillow lands: pfumm")
f = H["dorm"]["coldMists"]; S(nrm(G.hotnote(r_(), 71, .35, 1.0)), f, .24, 0, "it is already getting warmer: duu"); f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .7 * pzz(79)), f, .28, 0, "the bubble opens: plip")
# ---- THE LAST LAUGH
f = C["tellWin"][0]; S(add(mar(79), .5 * tok(9)), f, .28, 0, "TELL ME pops up: tik"); S(add(nrm(I.vibes(74, r_(), .5)), .4 * tok(-3)), SH[20], .24, 0, "BEAN sleeps sweetly: domm"); f = B_["coral"]; S(nrm(G.hotnote(r_(), 67, .4, 2.4)), f, .30, 0, "COLD SIDE turns coral: duuu")
for k, f in enumerate(B_["knocks"]): S(add(1.0 * nrm(G.knock(r_(), .9)), .7 * nrm(G.block(r_(), -3)), .4 * THUMP(150, 70, .10, .025)), f, .52, 0, f"a knock from below {k + 1}: TOK")
S(add(nrm(I.felt(43, r_(), .5)), .4 * nrm(G.puff(r_(), .7, .2))), SH[21], .30, 0, "under the pillow: dumm") if not taken(SH[21], .5) else None; f = B_["hatch"]; S(add(nrm(G.rub(r_(), .14, 480, 2000)), .5 * fall(62, 69, .12)), f, .28, px("cold", f), "COLD SIDE comes through: frrp", "start") if not taken(f, 1) else None
f = E_F["HATCH"]; S(add(nrm(G.hatch(r_(), 1.1)), .5 * THUMP(160, 72, .16, .04)), f, .30, px("cold", f), "his head is in: klap"); f = E_F["CLOSED"]; S(add(nrm(G.bonk(rng(77))), .8 * nrm(G.lampclack(r_(), .9)), .7 * THUMP(150, 58, .26, .06)), f, .36, px("hot", f), "CLOSED: the sign: BONK")
a_, z_ = B_["closedOn"] + 1.7, B_["rumble"] - .6; QU = [(True, (0, 1)), (False, (0, 1)), (True, (2, 3)), (False, (2, 3))]; st_ = (z_ - a_) / len(QU)      # THE SILENT QUARREL: two tiny motifs in turn, each from its own side
for k, (h_, ks) in enumerate(QU): f = a_ + k * st_; S(motif(h_, st_ * .45, ks)[:ns(F(st_) + .12)] * np.interp(np.arange(len(motif(h_, st_ * .45, ks)[:ns(F(st_) + .12)])) / SR, [0, F(st_), F(st_) + .12], [1, 1, 0]), f, .20, px("hot" if h_ else "cold", f), f"the quarrel: {'HOT SIDE' if h_ else 'COLD SIDE'} {k // 2 + 1}", "start")
f = E_F["RUMBLE"]; S(add(nrm(G.rattle(r_(), .16, .8)), .9 * THUMP(130, 52, .3, .07), .6 * nrm(I.timp(38, r_(), .4))), f, .30, 0, "the pillow has had enough: brrm")
f = H["hook"]["textPulse"]; S(add(flp(.09, 500, 2300), .6 * pzz(62)), f, .22, 0, "the big words jump: fup"); f = H["hook"]["textOut"]; S(add(flp(.09, 500, 2600), .5 * pzz(67)), f, .22, 0, "the big words leave: fft") if not taken(f, .5) else None
for f in MV["bob"]:
    if not taken(f): S(add(tok(14), .8 * nrm(G.tick(r_(), 3400, .002))), f, .22, 0, "the chevron bounces")
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(pzz(69, .2), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f + 1.5) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 349)), .5 * nrm(I.woodblock(74, r_())), .6 * nrm(G.tick(r_(), 4200, .003)), .5 * nrm(I.triangle(r_(), .2))), z, .30 + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .30, px(w, f), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    x_ = XS[q["who"]][f]
    if not taken(f, 4.5) and not any(0 <= f - c <= 4 for c in CUTS) and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in ("n", "rowsLeft")] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "flip0"}                      # (the end; the launch that lies before frame 0)
NAMEDF = {(k_ + " " + n_, f) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((62, 66, 69)[int(f) % 3], .2)), f, .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: warm still air, cold thin air, the control room ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum]); HOTF = np.array([1.0 if (f < B_["BOOM"] or B_["bandOn"] <= f < B_["land"] or B_["hotBack"] <= f < H["dorm"]["flips"]["bean"][1] or f >= SH[22]) else 0.0 for f in fnum])
ROOMTONE = noise2(1.2, 90, 1800, .0050); amb = ROOMTONE + noise2(1.3, 110, 500, .0050) * sm(HOTF) + noise2(.8, 900, 4200, .0026) * sm(1 - HOTF) + noise2(1.0, 130, 700, .0040) * sm(isin(6, 7, 12, 13))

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
wr[[i for i, w in enumerate(words) if w["w"] in ("BOOM!", "COLD", "SO", "DOWN!", "HEATER!", "PILLOW!", "FINALLY!", "BEDTIME!", "GOOD!", "OVERHEATING!")]] += 1.0; wr[0] += 3.2; wr[1] += 1.5; wr[[i for i, w in enumerate(words) if w["s"] - .05 <= F(E_F["BOOM2"]) <= w["e"]]] += 2.5; xs, ys = [], []      # (the first word is spoken into the first note)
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
MARGIN, FIRST_ = 11.0, 11.4; HITS = [*BLOWS, E_F["SPLASH"]]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q == E_F["BOOM2"] else 2) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i, k in {1: 1.0, 2: 1.2, 3: 1.4, 4: 1.5, 5: 1.4, 6: 1.0, 7: 1.1, 8: 1.0, 9: 1.2, 10: .9, 11: 1.1, 12: 1.0, 13: 1.1, 14: 1.6, 15: 1.4, 16: 1.4, 17: 1.4, 18: .8, 19: 1.0, 20: 1.2, 21: 1.4, 22: .9}.items() for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16], [0, 7, 7, 0]))
FRW = {i for i, w in enumerate(words) if w["e"] - w["s"] < .06}      # (a word of one or two frames: its neighbours need not follow it down)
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
want = np.full(len(words), MARGIN); KEYF = [*HITS, E_F["PLOP"], E_F["SWEATBAND"], E_F["HOTBACK"], E_F["flipB"], *B_["steps"], E_F["LAUNCH"]]; want[[i for i, w in enumerate(words) if any(w["s"] <= F(f + 9) and w["e"] >= F(f) for f in KEYF)]] = 9.7; want[0] = FIRST_      # (the motif and its big moments may come a hair closer, never past the limit of 9)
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
    with tempfile.TemporaryDirectory(prefix="pl_aud_") as td:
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
tmpw = os.path.join(OUT, "pl_mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1296000 stereo", mx.shape == (2, N), mx.shape)
def ff(path):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; e = e[e.rindex("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", e)[1]), float(re.search(r"LRA:\s+(-?[\d.]+) LU", e)[1])
fi, fp, fl = ff(tmpw); chk("ffmpeg ebur128: -15 LUFS +- 0.3", abs(fi + 15) <= 0.3, f"{fi} LUFS (own meter {integrated(mx):.2f}), LRA {fl}"); chk("ffmpeg true peak <= -1.5 dBTP", fp <= -1.5, fp)
tpc = float(true_peak(np.concatenate([mx[:, -4800:], mx, mx[:, :4800]], 1))); chk("true peak over the loop seam <= -1.5", tpc <= -1.5, round(tpc, 2))
with tempfile.TemporaryDirectory(prefix="pl_aud_") as td:
    q = ["ffmpeg", "-loglevel", "error", "-y"]; subprocess.run(q + ["-i", tmpw, "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True); subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); aP = ff(td + "/a.wav")[1]
chk("true peak after AAC 256k <= -1.5", aP <= -1.5, aP)
rs, rf = ratios(B), ratiosF(B); i, j = int(np.argmin(rs)), int(np.argmin(rf))
print("word margins (speech band / full band, dB): " + " ".join(f"{w['w']}{a:.0f}/{b:.0f}" for w, a, b in zip(words, rs, rf)))
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB (the words spoken into a big blow >= 2)", (rf >= FULL_ - .5).all(), f"worst {rf.min():.1f} ({words[j]['w']}), closest to its limit: {words[int(np.argmin(rf - FULL_))]['w']} {rf[int(np.argmin(rf - FULL_))]:.1f}")
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'You' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in ("BOOM", "DOWN", "HEATER", "BOOM2", "FINALLY", "BEDTIME", "OVERHEATING")}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {top(b3, E_F[k_]):.1f}" for k_ in ("PLOP", "LAMPOUT", "SWEATBAND", "SPLASH", "HOTBACK", "flipB", "CLOSED", "SELFFLIP")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
C2_ = E_F["BOOM2"]; chk("THE GIANT FLIP lands as the biggest hit of the film (bed, >= .8 dB over all others)", bl["BOOM2"] >= max(q for k_, q in bl.items() if k_ != "BOOM2") + .8 and int(np.argmax(b3)) in range(C2_ - 2, C2_ + 5), f"{bl['BOOM2']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc); len90 = lambda x: float(np.searchsorted(np.cumsum(x ** 2) / np.sum(x ** 2), .9)) / SR
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("HOT SIDE falls", "hot"), ("PLOP", "hot"), ("sagging", "hot"), ("the yak lands", "yak"), ("the yak nods", "yak"), ("yak's flag", "yak"), ("awake again", "fox"), ("the fox", "fox"), ("settled down", "hot"), ("he feels", "hot"), ("mia's", "mia"), ("otto's", "otto"), ("mia flips", "mia"), ("otto flips", "otto"), ("comes through", "cold"), ("his head is in", "cold"), ("CLOSED", "hot"), ("quarrel: HOT", "hot"), ("quarrel: COLD", "cold"), ("bean looks", "bean"), ("yak looks", "yak"), ("fox looks", "fox"))
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in PLACES if t_ in nm), None)
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 8 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- THE TWO CLIMATES: the switch lies exactly on the landing
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
ed = []; ratio_ = []
for n0_, n1_, f in score.flips(C):
    y0, y1 = (np.roll(SC[q].mean(0), N // 2 - ns(F(f))) for q in (n0_, n1_)); act = lambda y: np.nonzero((lambda e: e > e.max() * 1e-5)(ndimage.uniform_filter1d(y ** 2, ns(.002))))[0]; k0_, k1_ = act(y0[:N // 2 + SR]), act(y1[N // 2 - SR:]); ed.append((f, round((k0_[-1] - N // 2) / SPF, 2), round((k1_[0] - SR) / SPF, 2)))
    w_ = 14; h0_, h1_ = hp(y0, 250), hp(y1, 250); c0_, c1_ = cen(np.stack([h0_] * 2), N // 2 / SPF - w_, N // 2 / SPF), cen(np.stack([h1_] * 2), N // 2 / SPF, N // 2 / SPF + w_); ratio_.append((f, round(c0_), round(c1_), n1_.startswith("cold")))
chk("THE SWITCH: on every landing the old climate stops and the new one starts (both within .3 frame)", all(abs(q[1]) < .3 and abs(q[2]) < .3 for q in ed), f"(landing, last of the old, first of the new): {ed}")
chk("... and one hears it: COLD is brighter than HOT each time (centre of the music over the bass, 14 frames before / after, at least 1.25 x)", all((c1_ > 1.25 * c0_) if cold_ else (c0_ > 1.25 * c1_) for _, c0_, c1_, cold_ in ratio_), ratio_)
# --- THE MOTIFS: the same four notes; one sags, one sparkles
hn, cn = ([np.pad(G.hotnote(rng(700 + k), m - 12, .40) if h_ else G.coldnote(rng(700 + k), m, .42), (0, SR)) for k, m in enumerate(score.MOTIF)] for h_ in (True, False)); pit = lambda x, a_, m: 1200 * np.log2(domf(x, a_, .11, I.m2f(m - 5), I.m2f(m + 3)) / I.m2f(m)); hc = [(round(pit(x, .15, m - 12)), round(pit(x, 7.5, m - 12))) for x, m in zip(hn, score.MOTIF)]; cc_ = [(round(pit(x, .15, m)), round(pit(x, 7.5, m))) for x, m in zip(cn, score.MOTIF)]
chk("THE MOTIFS: the same four notes: HOT SIDE's droop (>= 45 cents), COLD SIDE's stay true (within 12)", all(abs(a_) < 45 and b_e < a_ - 45 for a_, b_e in hc) and all(abs(q) <= 12 for p_ in cc_ for q in p_), f"cents (start, later): hot {hc}, cold {cc_}"); print("motifs heard on their own:", [(s_[1], round(float(s_[0]), 1)) for s_ in SY if "motif" in s_[1] or "quarrel" in s_[1]])
sd = [domf(np.pad(name_(t_)[0][2], (0, SR)), .3, .10, 250, 1000) for t_ in STEPN]; chk("cool DOWN: every step is lower than the last (measured)", all(a_ > b_e * 1.05 for a_, b_e in zip(sd, sd[1:])), np.round(sd).tolist())
rw = [domf(np.pad(s_[2], (0, SR)), .3, .12, 400, 1100) for s_ in name_("a row of lights")]; chk("BEDTIME: the rows of lights step down (measured)", len(rw) == len(B_["rows"]) and all(a_ > b_e * 1.05 for a_, b_e in zip(rw, rw[1:])), np.round(rw).tolist())
h0_, h1_ = B_["heater"], B_["heaterOn"]; rc = [cen(SC["rise"], h0_ + q * (h1_ - h0_), h0_ + (q + .33) * (h1_ - h0_)) for q in (0, .33, .66)]; chk("HEATER: the warm tone rises and swells (measured)", rc[0] < rc[1] < rc[2] and fine_(tot, h1_ - 3, h1_ - .5) > fine_(tot, h0_, h0_ + 3) + 2, f"{np.round(rc).tolist()} Hz")
wl_ = [];                                              # it wilts: slower, darker, and it hangs lower
for n_, a_, z_, g0_, g1_ in score.wilts(C): ts = score.wilt_times(a_, z_, g0_, g1_); gaps = np.diff(ts); hs_ = hp(SC[n_], 250); c_ = [cen(hs_, a_ + q * (z_ - a_), a_ + (q + .33) * (z_ - a_)) for q in (0, .33, .66)]; wl_.append((n_, np.round(gaps, 1).tolist(), np.round(c_).tolist(), all(np.diff(gaps) > 0) and c_[2] < .8 * c_[0]))
chk("THE WILT, twice: the gaps grow from note to note and the tune gets darker (last third < .8 of the first)", all(q[3] for q in wl_), [q[:3] for q in wl_])
own_db = lambda t_: max(20 * np.log10(s_[3]) + max(rms(s_[2][k_:k_ + ns(.1)]) for k_ in range(0, max(1, len(s_[2]) - ns(.1)), ns(.05))) for s_ in name_(t_)); gs_, gd_ = own_db("THE GIANT FLIP: WHOO"), own_db("flips: whoosh"); chk("the giant flip is the bigger whoosh (>= 3 dB over the dormitory's, each on its own)", gs_ >= gd_ + 3, f"{gs_:.1f} against {gd_:.1f} dB")
pl, os_ = own_db("friendly pling"), own_db("KLACK-KLACK"); chk("the pling is no alarm: at most three soft notes, under 1.6 kHz, >= 6 dB under the sign (each on its own)", len(name_("friendly pling")) <= 3 and I.m2f(91) < 1600 and pl <= os_ - 6, f"{pl:.1f} against {os_:.1f} dB")
chk("THE LOOP: the flip and the hot groove play through the seam (dry whoosh and music on both sides, within 8 dB)", abs(fine_(tot, TOTAL - 3, TOTAL) - fine_(tot, 0, 3)) < 8 and abs(fine_(sfx * g_, TOTAL - 3, TOTAL) - fine_(sfx * g_, 3, 6)) < 12, f"music {fine_(tot, TOTAL - 3, TOTAL):.1f} | {fine_(tot, 0, 3):.1f}, effects {fine_(sfx * g_, TOTAL - 3, TOTAL):.1f} | {fine_(sfx * g_, 3, 6):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"hatch": [G.hatch(rng(900 + k)) for k in range(3)], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.9, 1.2))], "block": [G.block(rng(915 + k), q) for k, q in enumerate((-4, 0, 5))], "sign": [nrm(G.bonk(rng(77)))], "knock": [G.knock(rng(930), .9)], "lamp": [G.lampclack(rng(925), q) for q in (.8, 1.25)], "boom": [G.boom(rng(935), 1.0, 43.6)], "landing": [G.landing(rng(936), 1.1)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .8))]; ru_ = [G.jelly(rng(7), 55, .3, 1.8, 11), G.slide(81, 64, .2, .15), *[G.tired(m, .5, 1.4) for m in (57, 62, 71)]]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(43, rng(5), .4), I.timp(43, rng(5), .5), G.sag(I.warmbass(43, rng(5), .6), .6))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)] + [G.flipair(rng(970 + k), q, 2, w) for k, (q, w) in enumerate(((.8, .85), (1.5, 1.0), (.26, 1.2)))]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_); td_ = max(low_db(G.tired(m, .5, 1.4), 150) for m in (57, 62, 71))
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a creaking bed or a body: wood and lamps have a soft edge (over 2.5 kHz < -14 dB), basses have no buzz (over 1.2 kHz < -18 dB), puffs have no bass (< -20 dB), everything that sags or slides is a clean round tone (over 3 kHz < -20 dB) and the tired synth never goes low (under 150 Hz < -20 dB)", max(sh_.values()) < -14 and max(bt) < -18 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20 and td_ < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f}, {td_:.0f} dB")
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS} | NAMEDF | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])}      # (every named frame of the picture)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a small dry knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones, TV themes, start sounds and our last films (intervals in semitones, any key): longest shared run
KNOWN = {k_: np.diff([int(x) for x in s.split()]).tolist() for k_, s in KNOWN.items()}
CK_ = np.diff(score.MOTIF).tolist(); IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens with the motif (its three steps)", not [n_ for n_, x in OPEN_.items() if x == CK_], [n_ for n_, x in OPEN_.items() if x == CK_] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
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
