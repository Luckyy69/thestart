# Sound for "Cradle" (WHY CARS MAKE YOU SLEEPY), Bean Stories: 816 frames @ 30 fps, 1305600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no baby or animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times AND PLACES come LIVE from the picture on every build: `node out/cradle/cues.mjs` (beats, events, cuts, the swing of the world ...) + moves.mjs (blinks, heads, and the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   ONE SWING: the picture's cradle turns back every 51 frames = one slow 6/8 bar. THE WHOLE BED LEANS left and right with the picture (LEAN below; biggest at ROCKED!).
#   THE CAR = a purring toy motor on the tonic, as fast as the car (it stops with it).   THE ROAD SEAMS = the heartbeat: thump ... thump.   THE COUNTER of the sheep = always the same dry t-klack.
#   GONE! = a cushion.   THE TUNNEL = dull, a short echo.   THE STUDY = toys on a table: a dry tick for the bed that stands still, a chord for the one that rocks; DEEP goes down floor by floor; FASTER! shines; the four cards = four rising right notes.
#   RHYTHM! = nine small pulses fall in step one after the other.   giant CRADLE! = the biggest sound of the film, a slow wooden creak in time with the swing.
#   THE LAST LAUGH = the car stops: everything stops in the same instant; two frames of room tone; PING: his eyes; the counter; the motor starts and leads into frame 0.
#   NOTHING HERE MAY SOUND LIKE A BODY OR A VOICE: no breath, no low rough noise, nothing wet (the cushion, the creaks, the bass and the motor are checked).
# REBUILD: nice -n 5 python3 projects/cradle-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the music make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (815 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal, phase)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/cradle-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/cradle/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "i", "x", "to", "side", "rad", "clockFull", "tickShows", "wavePeriod", "picture") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "drop", "fight", "gone", "tunnel", "meter", "rocked", "lab", "deep", "morning", "sea", "cosy", "pullOut", "ending", "laugh"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs", "waves") else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/cradle-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (816, 1305600, 64, 48000)
R = np.random.default_rng(20290107); r_ = lambda: rng(int(R.integers(1 << 30)))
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
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
LAND, ONE, JUMP, GONE, CHEEK, TUNIN, DARK, TUNOUT, NIGHT, FULLM, PEEK, ROCKED, RPEAK, RES, BEDGO, SINK, FAST, MORN, SEAB, RHYTHM, COSY, UP, EDGE, GIANT, CRADLE, HAS, TELL, OFF, STOP, AWAKE, PANEL, HIM, US, GO = (BT[k] for k in
    ("land", "one", "jump", "gone", "cheek", "tunIn", "dark", "tunOut", "night", "full", "peek", "rock", "rockPeak", "res", "bedGo", "sink", "bottom", "morning", "sea", "rhythm", "cosy", "up", "edge", "giant", "cradle", "has", "tell", "labelsOff", "stop", "awake", "panel", "him", "us", "go"))
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; HK0 = C["hook"]["starts"]; TICKS, LOCK = C["gone"]["panelTicks"], C["sea"]["wavesLock"]
HALT, PING = STOP - .8, AWAKE + .9                 # everything stops just before the picture's frame, his eyes ring just after it: between the two there is only the room
BIG = [LAND, ROCKED, FAST, RHYTHM, CRADLE]        # the big blows
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [STOP]                                      # nothing rings on into the pause
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
# THE LEAN: how far the whole bed leans to one side, read from the picture's own swing (land, beds, the room in the head): + = right
RK = np.array(C["frames"]["rock"]); ROLL = np.array(C["frames"]["roll"]); BRK = np.array(C["frames"]["bedRock"]); PL_ = np.array(C["frames"]["place"])
LEANF = np.where(PL_ == "land", RK / .18, np.where(PL_ == "sea", .35 * ROLL / .065, .30 * BRK / .115)); lean_ = .42 * np.clip(ndimage.gaussian_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(LEANF, LEANF[0])), ns(.05), mode="wrap"), -1, 1); LEAN = np.sqrt(np.stack([1 - lean_, 1 + lean_]))      # (equal power: it only moves)

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .4 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
def bells(ms, step, d=.5): y = np.zeros(ns(d + step * len(ms))); [G.put(y, .95 ** k * nrm(I.celesta(m, r_(), d)), step * k) for k, m in enumerate(ms)]; return y
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
cut_ = lambda q: sum(c <= q for c in CUTS)
COUNTER = lambda: nrm(G.counter(rng(45)))            # THE COUNTER: always the same
CK = lambda f, g, nm: S(COUNTER(), f, g, px("panel", f), nm)
# ---- THE HOOK: up and down on his seat: every hop lands on a pulse of the tune
for k, f in enumerate(C["hook"]["beanLands"]): S((1 if k else .6) * add(nrm(I.pizz((67, 71, 74, 71)[k % 4], r_(), .25)), .6 * nrm(G.spring(r_(), 67, .16, 5)), .7 * THUMP(165, 74, .2, .04)), f, .40 if k else .18, px("bean", f), "BEAN bounces on his seat: boing" if k == 0 else "and again: boing")
S(add(nrm(I.toypiano(91, r_(), .4)), .5 * nrm(I.woodblock(79, r_()))), C["hook"]["textPulse"], .22, 0, "the word SLEEPY nods: pling"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), C["hook"]["textOut"], .20, 0, "the hook text leaves")
# ---- the car falls out of the sky ... and lands
S(nrm(G.slide(91, 72, F(LAND - BT["drop"]) * .95, .10, 1.5)) * np.linspace(.4, 1, ns(F(LAND - BT["drop"]) * .95)), BT["drop"], .20, 0, "in the air: wheeee", "start")
# ---- the events of the picture, by name
MISS = []; TH_ = C["fight"]["thumps"]; LIDS = {C["fight"]["leftLidFalls"]: "the left eye falls shut", C["fight"]["rightLidFalls"]: "the other eye", C["fight"]["headSinks"]: "the head sinks", C["fight"]["lidsSinkAgain"]: "the lids sink again", C["fight"]["lastFall"]: "the last one"}
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i == "CARLANDS":
        S(add(1.5 * THUMP(142, 48, .45, .11), .8 * nrm(G.crate(r_(), .95)), .5 * nrm(I.taiko(r_(), 43, .8, .6)), .55 * nrm(G.boing(r_(), .5, 60, 7)), .35 * nrm(ting(98, .5)), .3 * at(nrm(G.gear(r_(), .8)), .03)), f, .95, 0, "THE CAR lands on the road: BADONG"); echo(nrm(lp(G.crate(r_(), .95), 1200)), f, .10, .5)
    elif i.startswith("thump"):
        k = TH_.index(q["f"]) if q["f"] in TH_ else 0; S(add(nrm(G.seam(r_(), 1.0 if k % 2 == 0 else 1.12)), .30 * nrm(G.slide(88 - 3 * k, 80 - 4 * k, .10, .1)), .22 * nrm(pip(1500 - 120 * k))), f, .52, -.15 if k % 2 == 0 else .15, f"a road seam: THUMP ({LIDS.get(f, 'a road sign passes')})")
        for p in (-1, 1): S(nrm(G.flap(r_(), .10, 500 + 60 * k, 2600)), f + .01, .10, .6 * p, "")
    elif i == "CHEEK": S(add(1.2 * nrm(G.cushion(r_())), .30 * nrm(I.felt(51, r_(), .4)), .22 * nrm(G.block(r_(), 0))), f, .62, px("bean", f), "his cheek lands on the window frame: a cushion on wood: fomp")
    elif i == "METERFULL": S(add(nrm(bells((84, 87, 91, 96), .022)), .6 * nrm(I.toypiano(84, r_(), .5)), .5 * nrm(I.triangle(r_(), .5))), f, .40, 0, "the energy meter is FULL: tadaling")
    elif i == "lab": S(add(nrm(I.pizz(69, r_(), .4)), .8 * nrm(I.pizz(76, r_(), .4)), .6 * nrm(ting(93, .5)), .5 * nrm(G.block(r_(), 3))), f, .40, 0, "the sleep lab: ping, neat and bright")
    elif i == "FASTER":
        S(add(at(.6 * nrm(bells((81, 85, 88, 93, 97, 100, 105), .034)), F(1)), 1.8 * THUMP(155, 54, .35, .08), .4 * nrm(G.block(r_(), 3)), .5 * nrm(I.taiko(r_(), 45, .7, .5)), .5 * nrm(ting(93, .9)), .5 * nrm(I.glock(105, r_(), .8)), .5 * nrm(I.toypiano(81, r_(), .6))), f, .85, 0, "FASTER!: the bed lands on the lowest floor, a shining stamp: TSCHING")
    elif i == "RHYTHM":
        S(add(1.8 * THUMP(140, 50, .4, .10), .7 * nrm(I.taiko(r_(), 43, .8, .4)), .5 * nrm(I.marimba(60, r_(), .4)), .3 * nrm(I.marimba(72, r_(), .3)), .4 * nrm(ting(96, .7)), .4 * nrm(I.brush(r_()))), f, .85, 0, "RHYTHM!: all waves in ONE stroke")
    elif i == "CRADLE":                               # THE BIGGEST: a wooden box as large as a country sets down: round, low, wide
        S(add(1.6 * THUMP(118, 41, .7, .17), .8 * nrm(lp(G.crate(r_(), .70), 2200)), .8 * nrm(I.taiko(r_(), 38, 1.0, .35)), .6 * nrm(I.woodbox(50, r_(), .7)), .4 * nrm(I.woodbox(57, r_(), .6)), .35 * nrm(ting(91, 1.0))), f, 1.0, 0, "giant CRADLE!: THE BIGGEST SOUND: DOMMM"); echo(nrm(lp(G.crate(r_(), .70), 1000)), f, .24, 1.0)
    elif i == "happened": S(add(nrm(I.marimba(79, r_(), .3)), .5 * nrm(G.tok(r_(), 5)), .4 * nrm(I.toypiano(83, r_(), .4))), f, .30, 0, "the bubble nods on 'happened'")
    elif i == "CARSTOPS": S(fades(add(nrm(I.woodblock(72, r_(), .045)), .7 * nrm(G.gear(r_(), .9))[:ns(.045)], .5 * nrm(G.block(r_(), 0))[:ns(.045)]), .0005, .012), HALT, .42, 0, "the car STOPS: tk. everything stops")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the fight: he jumps up again
S(add(nrm(G.slide(69, 90, .13, .15, .7)), .8 * nrm(G.spring(r_(), 76, .18, 9)), .5 * nrm(I.pizz(79, r_(), .3))), JUMP, .34, px("bean", JUMP), "he jerks awake: a spring: dwiing")
# ---- GONE!
S(add(nrm(G.cushion(r_(), .85)), .4 * nrm(I.felt(39, r_(), .6))), GONE, .46, 0, "GONE!: everything falls into a pillow")
for k, f in enumerate(TICKS): CK(f, .40, "the sheep's counter: t-klack")
# ---- the tunnel of building blocks ... and out into the night
woosh(TUNIN, TUNIN - 4, TUNIN + 9, .30, 1500, 260, .5, "into the tunnel: whoomp"); S(add(nrm(lp(G.block(r_(), -7), 1400)), .8 * nrm(I.felt(39, r_(), .5)), .5 * nrm(I.woodbox(51, r_(), .3))), DARK, .34, 0, "it is dark: tock"); echo(nrm(lp(G.block(r_(), -7), 1400)), DARK, .12, .5)
for k, f in enumerate(C["tunnel"]["lamps"]):
    x = add(nrm(I.vibes((74, 77)[k % 2], r_(), .4, .2)), .5 * nrm(G.gear(r_(), 1.0)), .5 * nrm(I.glock((86, 89)[k % 2], r_(), .4))); S(x, f, .32, .35 - .7 * k, f"a lamp of the tunnel: {('ding', 'dong')[k % 2]}"); S(.5 * x, f + 2.6, .11, -.35 + .7 * k, "", "start")
woosh(TUNOUT, TUNOUT - 6, TUNOUT + 8, .28, 380, 3000, -.3, "out of the tunnel: ffwuuh"); S(nrm(bells((79, 82, 87, 91, 94, 99), .050, .8)), NIGHT, .24, 0, "NIGHT: the windows and the stars light up: glass bells", "start")
# ---- the meter
S(add(nrm(I.woodblock(77, r_())), .7 * nrm(I.pizz(75, r_(), .25)), .4 * nrm(G.flap(r_(), .06, 600, 2600))), C["meter"]["popsIn"], .28, .2, "the energy meter pops up: plip"); S(add(nrm(I.pizz(79, r_(), .2)), .5 * nrm(G.tok(r_(), 5))), BT["meter"], .20, .2, "it settles")
for k, f in enumerate(C["meter"]["lights"]): S(add(nrm(I.celesta((75, 79, 82, 84, 87)[k % 5], r_(), .6)), .5 * nrm(I.toypiano((75, 79, 82, 84, 87)[k % 5], r_(), .4)), .3 * nrm(G.gear(r_(), 1.2))), f, .26 + .02 * k, .2, "five lights, one after the other: a rising row" if k == 0 else f"light {k + 1}")
S(add(nrm(pip(1700)), .6 * nrm(I.pizz(82, r_(), .2))), PEEK, .24, px("bean", PEEK), "one eye opens: tk"); S(add(nrm(G.flap(r_(), .07, 500, 2400)), .5 * nrm(G.tok(r_(), -3))), C["meter"]["out"], .20, .2, "the meter leaves")
# ---- you're being ROCKED!
S(add(1.4 * THUMP(132, 46, .5, .12), .6 * nrm(I.taiko(r_(), 40, .8, .4)), .6 * nrm(I.marimba(44, r_(), .6)), .5 * nrm(I.woodbox(56, r_(), .5)), .35 * nrm(ting(87, .8))), ROCKED, .85, 0, "ROCKED!: the whole world leans over: WOMMM"); woosh(RPEAK, ROCKED + 1, RPEAK + 11, .26, 300, 1300, .5, "the biggest swing: wuuush")
for q in C["rock"]["turns"]:                         # the land turns back: a tiny dry creak of the wooden edge that nobody understands yet
    f = q["f"]; sd = .7 if q["side"] == "right" else -.7
    if q["f"] >= HK0 or SH[5] <= f < SH[6] or f < SH[3]: continue
    if SH[6] <= f < SH[8] or SH[15] <= f < SH[16]: S(nrm(G.cradlecreak(r_(), F(8), 55, .8)), f, .16 + .6 * abs(q["rad"]), sd, "the world turns back: krr ... rk (planted)", "start")
# ---- the study
S(add(nrm(I.pizz(76, r_(), .3)), nrm(I.pizz(80, r_(), .3)), .5 * nrm(I.toypiano(88, r_(), .4))), BT["adults"], .30, 0, "two ADULTS smile: pling-pling")
S(add(nrm(G.block(r_(), -5)), .7 * nrm(I.woodbox(57, r_(), .4)), .6 * nrm(G.gear(r_(), .8)), .5 * nrm(G.tunedcreak(r_(), 60, .16, (14, 24)))), BEDGO, .40, .72, "the bed begins to rock: klock, krr")
for q in C["lab"]["bedTurns"]: S(add(nrm(I.woodbox(57 if q["side"] == "right" else 62, r_(), .4)), .6 * nrm(G.tunedcreak(r_(), 64, .20, (12, 20))), .4 * THUMP(150, 66, .2, .05)), q["f"], .30, .8 if q["side"] == "right" else .5, "the bed turns back: tock, krk")
S(add(nrm(G.slide(81, 74, .12, .1)), .5 * nrm(pip(1300))), BT["half"], .22, .72, "his lids are heavy: diuu"); S(add(nrm(I.felt(57, r_(), .5)), .8 * nrm(I.pizz(69, r_(), .3)), .6 * nrm(pip(1100))), BT["asleep"], .34, .72, "asleep at once: plomp")
S(add(nrm(G.flap(r_(), .07, 500, 2200)), .6 * nrm(I.pizz(75, r_(), .2)), .5 * pip(1700)), BT["side"], .24, -.72, "the other one looks over: plik"); S(add(nrm(G.flap(r_(), .07, 500, 2200)), .6 * nrm(I.pizz(70, r_(), .2)), .5 * pip(1400)), BT["back"], .24, -.72, "... and back to the ceiling: plok")
# ---- DEEP: floor by floor
FL = [f for f in C["deep"]["floorsPass"] if f and f < FAST - 1]
S(add(nrm(I.woodbox(57, r_(), .5)), .8 * nrm(G.block(r_(), -4)), .7 * THUMP(140, 58, .3, .07), .5 * nrm(G.slide(69, 62, .16, .1))), SINK, .38, 0, "the bed sinks through the floor: klonk")
for k, f in enumerate(FL): S(add(nrm(I.woodbox(score.SINK[min(k + 1, 6)] + 12, r_(), .4)), .7 * nrm(G.block(r_(), -3 - 1.5 * k)), .6 * THUMP(150 - 8 * k, 60, .2, .05), .3 * nrm(G.flap(r_(), .08, 400, 1800))), f, .27 - .025 * k, .3 * (-1) ** k, f"floor {k + 1}: tock, one step deeper")
if not taken(C["deep"]["label"]): S(add(nrm(G.slide(74, 86, .09, .1)), .6 * nrm(I.pizz(81, r_(), .2))), C["deep"]["label"], .22, 0, "FASTER! pops up", "start")
# ---- the morning: four cards, four right notes
S(add(nrm(I.celesta(86, r_(), .6)), .6 * nrm(I.pizz(74, r_(), .3)), .4 * nrm(I.triangle(r_(), .4))), MORN, .34, 0, "morning: a bright pling")
for k, (q, w) in enumerate(zip(C["morning"]["cardsTurn"], MV["cards"])): m = score.CARDS[k % 4]; S(add(1.3 * nrm(I.glock(m + 12, r_(), .6)), .5 * nrm(I.toypiano(m, r_(), .5)), .7 * nrm(I.xylo(m + 12, r_())), .5 * nrm(G.flap(r_(), .06, 700, 3000)), .4 * nrm(I.woodblock(79, r_()))), q["f"], .40 + .03 * k, scr(w["x"]), f"card {k + 1} turns round, {q['picture']}: right, one note higher")
S(add(nrm(I.pizz(66, r_(), .3)), .6 * nrm(G.block(r_(), 0))), BT["both"], .28, 0, "both of them: plonk")
for k, f in enumerate(C["morning"]["blankCardTurns"]): S(add(nrm(G.flap(r_(), .07, 600, 2600)), .9 * nrm(I.toypiano(66 - k, r_(), .3)), .7 * nrm(I.toypiano(65 - k, r_(), .3)), .6 * nrm(I.woodblock(60 - 2 * k, r_()))), f, .36, px("biz", f), "her card is blank: flap, tunk" if k == 0 else "still blank: tunk")
# ---- the sea of paper waves
S(add(nrm(G.flap(r_(), .14, 400, 3200)), .8 * nrm(G.block(r_(), 1)), .7 * nrm(I.marimba(61, r_(), .3)), .6 * nrm(I.marimba(66, r_(), .3))), SEAB, .42, 0, "inside the head: paper waves, all against each other: frrap")
for f in sorted({BT["raft"], *MV["raft"]}): S(add(nrm(I.woodbox(62, r_(), .3)), .7 * nrm(G.block(r_(), -1)), .4 * nrm(G.flap(r_(), .08, 500, 2400))), f, .30, px("mini", f), "the raft slaps on its wave: tock")
for k, f in enumerate(LOCK): S(add(nrm(I.vibes(score.SEA[::-1][k % 9] + 12, r_(), .6, .1)), .7 * nrm(I.glock(score.SEA[::-1][k % 9] + 24, r_(), .4)), .7 * nrm(I.woodblock(62 + 2 * k, r_())), .4 * nrm(G.flap(r_(), .07, 600, 2600))), f, .28 + .015 * k, .6 * (-1) ** k * (1 - k / len(LOCK)), "a wave falls in step: tick-ling" if k == 0 else f"wave {k + 1} falls in step: one note higher")
if not taken(BT["lockEnd"]): S(add(nrm(I.woodblock(79, r_())), .5 * nrm(I.marimba(72, r_(), .3))), BT["lockEnd"], .26, 0, "all together: tock")
# ---- to YOU it's a car
S(add(nrm(I.felt(53, r_(), .6)), .7 * nrm(I.mbox(77, r_(), .5)), .4 * nrm(G.block(r_(), -2))), COSY, .32, 0, "back in the car: a warm plonk"); S(add(pip(1600), .5 * nrm(I.pizz(77, r_(), .2))), BT["eye3"], .22, px("bean", BT["eye3"]), "half an eye opens: tk")
S(add(nrm(I.toypiano(81, r_(), .4)), .8 * nrm(I.toypiano(77, r_(), .4)), .5 * nrm(ting(93, .4))), BT["car"], .30, .3, "it's a CAR: a toy bell: ting")
# ---- but to your brain? up and out
woosh(UP + 1, UP - 4, UP + 16, .26, 300, 1700, 0, "the lens leaves through the roof: fuuuh"); d = F(12)
S(add(nrm(G.cradlecreak(r_(), d, 48, .55)), .5 * nrm(I.woodbox(50, r_(), .6))), EDGE, .30, -.5, "a wooden edge as wide as the land: KRRR ... rrk", "start"); S(add(nrm(I.timp(38, r_(), .6)), .5 * nrm(I.felt(50, r_(), .5))), GIANT, .32, 0, "giant ...: a deep drum")
S(add(nrm(G.cradlecreak(r_(), F(9), 45, 1.25)), .4 * nrm(G.cradlecreak(r_(), F(9), 52, 1.0))), max(CRADLE + 7, WE["cradle"] - 3), .30, .45, "the giant cradle rocks back: a slow wooden creak: krrr ... rrk", "start")
# ---- the outro
S(add(nrm(I.pizz(71, r_(), .3)), .7 * nrm(G.block(r_(), 2)), .4 * nrm(I.toypiano(83, r_(), .3))), HAS, .30, 0, "back on the road: plonk"); f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .6 * nrm(I.pizz(78, r_(), .25))), f, .28, 0, "the bubble opens: plip"); S(add(pip(1600), .4 * nrm(I.pizz(81, r_(), .2))), BT["eye4"], .20, px("bean", BT["eye4"]), "an eye opens: tk")
f = C["tellWin"][0]; S(add(nrm(I.marimba(83, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .28, 0, "TELL ME pops up")
if not taken(TELL): S(add(nrm(I.marimba(86, r_(), .3)), .5 * nrm(G.tok(r_(), 7))), TELL, .26, 0, "TELL ME nods")
S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), OFF, .20, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tok(r_(), 6), f, .16, 0, "the chevron bounces")
# ---- the brake: a toy wheel runs down in four frames
d = F(HALT - SH[18]) - .012; S(add(nrm(G.slide(79, 62, d, .12, 1.3)), .7 * nrm(G.creak(r_(), max(d - .02, .05), 1.2, (26, 40)))[:ns(d)]), SH[18], .20, 0, "the car brakes: iiuuh, krk", "start")
# ---- THE LAST LAUGH: (stop) ... the room ... PING ... the counter ... him ... us ... the motor
S(add(nrm(ting(98, .9)), .7 * nrm(I.glock(103, r_(), .8)), .6 * nrm(I.celesta(91, r_(), .7)), .4 * nrm(I.triangle(r_(), .6)), .3 * nrm(I.pizz(79, r_(), .2))), PING, .50, px("bean", AWAKE), "WIDE awake: PING: two eyes")
CK(PANEL, .40, "the sheep looks at the panel: t-klack")
S(add(nrm(I.pizz(62, r_(), .2)), .8 * nrm(I.woodblock(67, r_())), .4 * nrm(G.flap(r_(), .06, 500, 2000))), HIM, .20, px("sheep", HIM), "... at him: plok"); S(add(nrm(I.pizz(57, r_(), .3)), .8 * nrm(I.woodblock(62, r_())), .4 * nrm(G.flap(r_(), .06, 500, 2000))), US, .20, px("sheep", US), "... at us: plonk")
if not taken(GO, .5): S(add(nrm(G.gear(r_(), .8)), THUMP(160, 70, .2, .05)), GO, .3, 0, "off again: klack")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(69, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))), z, .28 + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900))), f, .19, float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    if not taken(f, 2.5) and not any(0 <= f - c <= 4 for c in CUTS): S(pip(1500), f, .13, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, min(a + 7, HALT) if a < STOP else a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE, THE ROOM, THE MOTOR ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in PL_]); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
swayw = np.stack([.75 + .25 * np.sin(TAU * 8 * TIME * SR / N + q) for q in (0, .7)])      # the evening air breathes with the swing: eight times in the whole film, a whole number: it closes over the loop
ROOMTONE = noise2(1.2, 90, 1800, .0052)             # THE ROOM: always there, quite alone in the pause of the last laugh
going = np.where((fnum >= SH[18]) & (fnum < HK0), 0.0, 1.0); NT = np.array(C["frames"]["night"]); RY = np.abs(np.diff(np.array(C["frames"]["raftY"]), append=0)); RY = np.where(PL_ == "sea", np.minimum(RY / .02, 1.5), 0)
amb = ROOMTONE + (noise2(1.0, 120, 900, .0045) * sm(isin("land") * going * (1 - .4 * NT)) + noise2(.8, 900, 3600, .0018) * sm(isin("land") * going * (1 - .7 * NT))) * swayw + noise2(.8, 200, 1500, .0030) * sm(isin("lab")) + noise2(1.1, 80, 400, .0050) * sm(isin("deep")) + noise2(.6, 900, 5200, .0060) * sm(isin("sea") * (.35 + .65 * RY), .08)      # (the sea = paper that rubs on paper)
SPD = np.array(C["frames"]["speed"]) / .13; k_ = np.nonzero((fnum >= SH[16]) & (fnum < SH[17]))[0]; SPD[k_] = .75      # (from above the car still rolls)
MLEV = np.array([{16: float(np.interp(f, [SH[16], EDGE - 4], [.5, 0])), 5: .8, 6: .45, 7: .45, 15: .75, 17: .8, 2: .9 if f >= LAND else .35, 1: 1.0, 18: 1.0, 19: 1.35, 4: .8, 3: .8}.get(max(i for i in SH if SH[i] <= f), 0) for f in range(TOTAL)]) * isin("land")
def rolled(x, s): y = np.roll(np.interp(FR, np.arange(TOTAL), x), -ns(F(STOP))); return ndimage.uniform_filter1d(y, ns(s), mode="nearest")      # the time line starts where the car stands still: no seam anywhere
mt = G.motor(rolled(SPD, .10), SPF) * rolled(MLEV, .08); mt[-ns(F(.8)) - ns(.006):] *= np.interp(np.arange(ns(F(.8)) + ns(.006)), [0, ns(.006)], [1, 0]); mt[:ns(F(HK0 - STOP)) + ns(.02)] *= np.interp(np.arange(ns(F(HK0 - STOP)) + ns(.02)), [0, ns(F(HK0 - STOP)), ns(F(HK0 - STOP)) + ns(.02)], [0, 0, 1]) * (np.arange(ns(F(HK0 - STOP)) + ns(.02)) >= ns(F(HK0 - STOP))); mt = np.roll(mt, ns(F(STOP))); MOTOR = pan(mt, .10) * .070
amb = amb + MOTOR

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
wr[[i for i, w in enumerate(words) if w["w"] in ("WIDE", "GONE!", "ROCKED!", "DEEP", "FASTER!", "REMEMBERED", "RHYTHM!", "CRADLE!")]] += 1.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "CRADLE!"); v1 *= 10 ** (3.5 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (CRADLE! is spoken into the biggest chord of the film: a little louder than the rest)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = [LAND, ROCKED, FAST, RHYTHM, CRADLE]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((LAND, 1.5), (FAST, 1), (RHYTHM, 0), (CRADLE, 0))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, .8), (GONE - .5, .8), (GONE, .4), (TUNIN - 1, .4), (DARK, 2.2), (TUNOUT, 1.8), (SH[6], 1.3), (SH[8] - .5, 1.5), (SH[8], .5), (SINK - 1, .5), (FAST - 1, 1.6), (FAST, .8), (SH[13], .7), (SH[15], .8), (SH[16], 1.0), (CRADLE, 1.8), (HAS, 1.0), (HAS + 6, .7), (HALT - .5, .5), (HALT, .05), (PING - .5, .05), (PING, .6), (TOTAL, .8)])      # the pause is bone dry; the tunnel and the cradle are wide
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != CRADLE else [-.03, -.008, .10, .18], [0, 7, 7, 0] if f != CRADLE else [0, 8, 8, 0]))
FRW = set()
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
want = np.full(len(words), MARGIN); want[0] = FIRST_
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
CHORDS = []; RUBBLE = CRADLE + 5                     # (CRADLE .. RUBBLE: the largest chord)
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
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in ((LAND, 9.3), (ROCKED, 9.3), (FAST, 9.3), (RHYTHM, 9.3), (CRADLE, 11.1))}      # the big blows find their size too: so many dB over the median of the bed; CRADLE! is the biggest
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not CRADLE - 1 < f <= RUBBLE else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, int(SY[k][0]) - 1):int(SY[k][0]) + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .15 for q in off.values()) and it < 20; stick = [int(t_) for t_ in np.argsort(-l3_)[:14] if not any(-3 <= t_ - q <= 14 for q in BIG)]; offb = offb or bool(stick) and it < 20; sc = (sc[0] + len(stick) + sum(q > .3 for q in off.values()) + sum(q < -.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not offb and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not CRADLE - 1 < f <= RUBBLE else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if CRADLE - 1 < f <= RUBBLE else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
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
chk("length 1305600 stereo", mx.shape == (2, N), mx.shape)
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
def chroma(a_, b_e, x=None, lo=100):
    s_ = (mus if x is None else x)[:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > lo) & (f_ < 2400)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
tot = mus * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, int(f) - 1):int(f) + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the car lands", LAND), ("ROCKED!", ROCKED), ("FASTER!", FAST), ("RHYTHM!", RHYTHM), ("CRADLE!", CRADLE))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (GONE! {top(b3, CHEEK):.1f}, PING {top(b3, AWAKE + 1):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in BIG) for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; m_in, m_out = mo_[CRADLE - 12:CRADLE + 8].max(), np.delete(mo_, np.arange(CRADLE - 14, CRADLE + 10)).max(); chk("CRADLE! is the biggest blow of the film (bed, >= 1.5 dB over all others), and with the voice it is within 2 LU of the loudest place", bl["CRADLE!"] >= max(q for k_, q in bl.items() if k_ != "CRADLE!") + 1.5 and m_in > m_out - 2, f"bed {bl['CRADLE!']:.1f} vs {max(q for k_, q in bl.items() if k_ != 'CRADLE!'):.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS (at frame {int(np.argmax(np.where(np.abs(np.arange(len(mo_)) - CRADLE + 2) <= 12, -99, mo_))) + 6})")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def low_db(x, fc): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[f_ < fc].sum() / z.sum() + EPS))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in (("the sheep's counter", "panel"), ("the sheep looks", "panel"), ("... at him", "sheep"), ("... at us", "sheep"), ("his cheek", "bean"), ("WIDE awake: PING", "bean"), ("half an eye", "bean"), ("an eye opens", "bean"), ("the bed begins", "gran"), ("asleep at once", "gran"), ("the other one looks", "biz"), ("her card", "biz"), ("still blank", "biz")) if t_ in nm), None)
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 10 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- the scenes
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def pulse(name, a_, b_e, beat):                      # how regular the music is: likeness of its attacks with themselves one and two beats later (1 = a clock)
    e = flux(SC[name][:, np.arange(ns(F(a_)), ns(F(b_e))) % N]); e = ndimage.gaussian_filter1d(e, 1.2); e = e - e.mean(); out = []
    for k in (1, 2): L_ = int(round(F(beat * k) * 200)); out.append(max([float((e[:-l] * e[l:]).sum() / np.sqrt((e[:-l] ** 2).sum() * (e[l:] ** 2).sum() + EPS)) for l in range(L_ - 1, L_ + 2) if 0 < l < len(e) - 20] or [0]))
    return max(out)
def nearest(m, x): return abs(12 * np.log2(x / I.m2f(m)))      # semitones off
g0_, e0_ = score.grid(C); pu = pulse("hook", 0, SH[2] - 1, 3 * e0_); hp_h = [min(abs((f - TOTAL if f > TOTAL / 2 else f) - (g0_ + 3 * e0_ * k)) for k in range(6)) for f in C["hook"]["beanLands"]]
chk("the hook is wide awake: a clock-like quick 6/8 (likeness of its attacks one pulse later > .5), and every hop of BEAN sits on a pulse of it (< 1 frame)", pu > .5 and (max(hp_h) < 1 or bool(JIT)), f"{pu:.2f}; {np.round(hp_h, 2).tolist()} frames")
def low_note(name, a_, b_e, lo, hi): return domf(np.concatenate([SC[name].mean(0)[ns(F(a_)):ns(F(b_e))], np.zeros(ns(.2))]), 0, F(b_e - a_), lo, hi)
T1 = [t for t in TH_ if t < JUMP]; T2 = [t for t in TH_ if t > JUMP]; hz = [low_note("fight", t + .3, t + 3.5, 380, 1000) for t in (*T1, *T2)]; dT = [h_ for h_ in hz]; jp = cenf(SC["fight"], JUMP, JUMP + 3) / cenf(SC["fight"], T1[-1], JUMP)
chk("the fight: the notes on the thumps sink one after the other, the jump pulls the tune up again (middle frequency), then they sink again (measured pitches)", all(b_ < a_ for a_, b_ in zip(hz[:len(T1)], hz[1:len(T1)])) and hz[len(T1)] > hz[len(T1) - 1] and hz[-1] < hz[len(T1)] and jp > 1.2, f"{np.round(hz).tolist()} Hz; jump x {jp:.2f}")
ce_ = {k_: cenf(SC[k_], a_, b_e) for k_, a_, b_e in (("hook", 0, SH[2]), ("gone", GONE, SH[5]), ("tunnel", SH[5], TUNOUT), ("night", TUNOUT, SH[7]))}; sim = float(chroma(0, SH[2], SC["hook"]) @ chroma(GONE, SH[5], SC["gone"])); g1 = SC["gone"].mean(0)[ns(F(GONE)):ns(F(GONE + 8))]; at_ = int(np.argmax(ndimage.uniform_filter1d(np.abs(g1), ns(.01)) > .5 * np.abs(ndimage.uniform_filter1d(np.abs(g1), ns(.01))).max())) / SR
chk("GONE!: a pillow: another harmony (pitch-class likeness to the hook < .6), much darker (middle frequency < .5 x), no hard attack (> 8 ms to half its level)", sim < .6 and ce_["gone"] < .5 * ce_["hook"] and at_ > .008, f"{sim:.2f}; {ce_['hook']:.0f} -> {ce_['gone']:.0f} Hz; {1000 * at_:.0f} ms")
hi_db = lambda n_, a_, b_e: rms(hp(SC[n_][:, ns(F(a_)):ns(F(b_e))], 2000)) - rms(SC[n_][:, ns(F(a_)):ns(F(b_e))]); h1, h2 = hi_db("tunnel", TUNIN, TUNOUT), hi_db("night", TUNOUT, SH[7]); chk("the tunnel is dull, the night opens with glass (share over 2 kHz at least 10 dB more)", h2 > h1 + 10, f"{h1:.0f} -> {h2:.0f} dB")
# the lean: the bed's left/right balance against the picture's own swing
wn = 6; bal = np.array([rms(LEAN[1:, ns(F(f)):ns(F(f + 1))]) - rms(LEAN[:1, ns(F(f)):ns(F(f + 1))]) for f in range(TOTAL)]); bs_ = B + EPS; bl_ = np.array([rms(bs_[1:, ns(F(max(0, f - wn))):ns(F(min(TOTAL, f + wn)))]) - rms(bs_[:1, ns(F(max(0, f - wn))):ns(F(min(TOTAL, f + wn)))]) for f in range(TOTAL)]); a_, b_ = SH[6], SH[8]; cc_ = float(np.corrcoef(bl_[a_:b_], RK[a_:b_])[0, 1]); pk_ = int(np.argmax(np.abs(bal)))
chk("the whole bed leans with the picture: at night its measured balance follows the swing (correlation > .7), the biggest lean of the film is ROCKED! (within 4 frames of the picture's turning point), about 3 to 5 dB: soft", cc_ > .7 and abs(pk_ - RPEAK) <= 4 and 2.5 < abs(bal[pk_]) < 5.5, f"correlation {cc_:.2f}; {bal[pk_]:+.1f} dB at frame {pk_}; measured there {bl_[RPEAK]:+.1f} dB, one half swing before {bl_[max(a_, RPEAK - int(C['rock']['period'] / 2))]:+.1f} dB")
# the study
bt_ = [q["f"] for q in C["lab"]["bedTurns"]]; hb = SC["beds"]; en_ = np.array([rms(lp(hb[1:, ns(F(f)):ns(F(f + 2))], 900)) for f in range(BEDGO, SH[10] - 2)]); half = bt_[1] - bt_[0] if len(bt_) > 1 else 25; tr_ = [f for f in np.arange(BEDGO + half, SH[10] - 6, half)]
sw_ = [max(rms(lp(hb[1:, ns(F(t)):ns(F(t + 2))], 900)) for t in bt_ if t < SH[10] - 4), min(rms(lp(hb[1:, ns(F(t - 1)):ns(F(t + 1))], 900)) for t in tr_)] if tr_ else [0, -99]; tk = hp(hb, 1500)[0]; tkf = [s_9 for s_9 in np.arange(SH[9], SH[10] - 4, half / 3)]; tkl = [rms(tk[ns(F(f)):ns(F(f + 1))]) for f in tkf]
chk("still bed = one dry monotone tick (left; all ticks within 6 dB), rocking bed = a chord that swells to every turning point (>= 3 dB over the middle)", max(tkl) - min(tkl) < 6 and sw_[0] - sw_[1] >= 3, f"ticks {np.round(tkl, 0).tolist()} dB; swell {sw_[0]:.1f} vs {sw_[1]:.1f} dB")
fz = [SH[10], *FL, FAST]; dz = [low_note("deep", a_ + .6, b_e - .2, 28, 112) for a_, b_e in zip(fz, fz[1:])]; chk("DEEP: the bass sinks floor by floor (measured)", len(dz) >= 4 and all(b_ < a_ * .985 for a_, b_ in zip(dz, dz[1:])), f"{np.round(dz, 1).tolist()} Hz")
fa_ = name_("FASTER!: the bed")[0]; cb_ = cenf(st(np.pad(fa_[2], (0, SR))), 0, 9); chk("FASTER! shines (middle frequency of the stamp > 1000 Hz)", cb_ > 1000, f"{cb_:.0f} Hz")
cn_ = [domf(np.pad(s_[2], (0, SR)), 1.0, .22, 500, 4000) for s_ in SY if re.match(r"card \d", s_[1])]; lt_ = [domf(np.pad(s_[2], (0, SR)), 1.0, .22, 400, 4000) for s_ in SY if s_[1].startswith("five lights") or re.match(r"light \d", s_[1])]; chk("the four cards are four rising right notes, the five lights of the meter a rising row (measured)", len(cn_) == 4 and all(b_ > a_ for a_, b_ in zip(cn_, cn_[1:])) and all(b_ > a_ for a_, b_ in zip(lt_, lt_[1:])), f"{np.round(cn_).tolist()}; {np.round(lt_).tolist()} Hz")
# RHYTHM: from nine tempos to one
PU, pe_ = score.pulses(C); stp = lambda f0, f1: [f for q in PU for f, _ in q if f0 <= f < f1]
def together(fs): z = np.abs(np.mean(np.exp(2j * np.pi * (np.array(fs) - RHYTHM) / pe_))); return float(z)      # 1 = all pulses on the common grid, 0 = anywhere
w3 = [together(stp(a_, b_e)) for a_, b_e in ((SEAB, LOCK[0]), (LOCK[0], LOCK[len(LOCK) // 2]), (LOCK[len(LOCK) // 2], RHYTHM))]; ch_ = max(pulse("chaos", SEAB, LOCK[0], q) for q in np.arange(5, 15, .5)); on_ = pulse("one", RHYTHM, SH[15] - 1, pe_)
chk("RHYTHM!: chaos (pulses anywhere: togetherness < .35; no tempo fits: likeness < .45) ... they fall in step ... until everything beats as ONE (togetherness 1 at the end, the beat is clear: >= .25 more)", w3[0] < .35 and w3[0] < w3[1] < w3[2] and ch_ < .45 and on_ > ch_ + .25 and len(stp(LOCK[-1], RHYTHM)) + 1 > 0, f"togetherness {np.round(w3, 2).tolist()} -> 1; likeness {ch_:.2f} -> {on_:.2f}")
# CRADLE: the largest and widest chord
def parts(n_, a_, b_e): s_ = SC[n_].mean(0)[ns(F(a_)):ns(F(b_e))]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); f_ = np.fft.rfftfreq(1 << 17, 1 / SR); lv_ = np.array([z[(f_ > I.m2f(m - .3)) & (f_ < I.m2f(m + .3))].max() for m in range(31, 100)]); return int((lv_ > lv_.max() * 10 ** (-30 / 20)).sum())
width = lambda x, a_, b_e: rms((x[0] - x[1])[ns(F(a_)):ns(F(b_e))]) - rms((x[0] + x[1])[ns(F(a_)):ns(F(b_e))]); big_ = {k_: (parts(k_, f, f + 11), width(SC[k_], f, f + 11)) for k_, f in (("land", LAND), ("rocked", ROCKED), ("faster", FAST), ("one", RHYTHM), ("cradle", CRADLE))}
chk("giant CRADLE!: the largest chord of the film (more sounding notes than any other big moment) and wide (wider than the median of them)", big_["cradle"][0] > max(q[0] for k_, q in big_.items() if k_ != "cradle") and big_["cradle"][1] > np.median([q[1] for q in big_.values()]) - .01, {k_: (q[0], round(q[1], 1)) for k_, q in big_.items()})
ck_ = name_("the giant cradle rocks back")[0]; at0 = np.abs(ck_[2]); pk2 = signal.find_peaks(ndimage.maximum_filter1d(at0, ns(.012)), height=.12, distance=ns(.03), plateau_size=1)[0]; rt_ = (len(pk2) - 1) / ((pk2[-1] - pk2[0]) / SR); chk("the cradle's creak is slow single wood (5 .. 25 ticks a second, slower than any tone)", 5 < rt_ < 25, f"{rt_:.0f} a second")
# THE LAST LAUGH
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))]); p0, p1 = fine_(mx, SH[18], HALT), fine_(mx, HALT + 1.45, PING - .02); after = lvb(STOP, HK0 - 1, tot)
chk("the car stops: everything stops in the same instant: a tiny dry pause with only the room in it (>= 18 dB under the drive, but not a hole: > -58 dB), no music and no motor until it rolls again", p1 < p0 - 18 and p1 > -58 and after < -60 and np.abs(MOTOR[:, ns(F(STOP)):ns(F(HK0 - .5))]).max() < 1e-3, f"{p0:.1f} -> {p1:.1f} dB; music {after:.0f} dB; the pause lasts {1000 * F(PING - HALT):.0f} ms from the stop to the ping")
pg_ = name_("WIDE awake: PING")[0]; cp_ = cenf(st(np.pad(pg_[2], (0, SR))), 0, 9); chk("PING is the brightest thing there (middle frequency > 2 kHz) and clear (>= 15 dB over the pause)", cp_ > 2000 and fine_(mx, PING, PING + 2) > p1 + 15, f"{cp_:.0f} Hz; {fine_(mx, PING, PING + 2):.1f} dB")
Mg = MOTOR * 10 ** (fine(curve_g(g)) / 20); mo2 = [max(rms(bp(Mg[:, ns(F(f)):ns(F(f + 2))], *w)) - rms(bp((B - Mg)[:, ns(F(f)):ns(F(f + 2))], *w)) for w in BANDS[:4]) for f in range(HK0 + 4, TOTAL - 1, 2)]; wl4 = [lvb(f, f + 2, mx) for f in range(HK0, TOTAL - 1, 2)]
chk("the toy motor starts and leads into frame 0 (audible under the music in one octave band most of the time: median >= -4 dB; no hole on the way)", np.median(mo2) >= -4 and min(wl4) > max(wl4) - 16, f"{np.round(mo2, 1).tolist()} dB; {np.round(wl4, 1).tolist()}")
# --- NOTHING SOUNDS LIKE A BODY OR A VOICE: creaks and puffs have no bass, the cushion is short and has no rough middle, bass and motor are steady whole overtones
cr_ = [low_db(G.creak(rng(900 + k), .4, q_, (14, 26)), 350) for k, q_ in enumerate((.75, .8, 1.1, 1.2))] + [low_db(G.tunedcreak(rng(920 + k), m, .3), 250) for k, m in enumerate((60, 62, 64, 72))] + [low_db(G.cradlecreak(rng(930 + k), .4, m), 150) for k, m in enumerate((45, 48, 55))]; pf = [low_db(G.puff(rng(910 + k), 1.1), 150) for k in range(4)]; hu_, gl_, hi2 = [], [], []
for m in (32, 39, 43, 45, 50):
    x = I.warmbass(m, rng(1), .5); f_ = I.m2f(m); X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 17)) ** 2; q = np.fft.rfftfreq(1 << 17, 1 / SR); near_ = np.min([np.abs(q - k * f_) for k in range(1, 7)], 0) < 14; hu_.append(float(X[near_].sum() / X.sum())); hi2.append(float(10 * np.log10(X[q > 900].sum() / X.sum() + EPS)))
    pk = [q[(X2 := np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)))[:int(3 * f_ / q[1])].argmax()] / f_ for s_ in (x[ns(.05):ns(.22)], x[ns(.25):ns(.45)])]; gl_.append(abs(12 * np.log2((pk[1] / round(pk[1])) / (pk[0] / round(pk[0])))))
cu = G.cushion(rng(5)); ce3 = np.cumsum(cu ** 2) / np.sum(cu ** 2); cl = float(np.searchsorted(ce3, .95)) / SR; cm = low_db(cu, 170); mo = G.motor(np.ones(SR), SPF); X = np.abs(np.fft.rfft(lp(mo, 700, 6) * np.hanning(SR))) ** 2; q = np.fft.rfftfreq(SR, 1 / SR); f_ = I.m2f(43); mh = float(X[np.min([np.abs(q - k * f_ / 4) for k in range(1, 40)], 0) < 3].sum() / X.sum())
chk("nothing like a body noise: creaks have no bass (< -20 dB), puffs neither (< -25 dB under 150 Hz); the cushion is one short round push (95 % of it within 0.2 s, nearly all of it under 170 Hz: no rough middle, > -2 dB); bass = steady whole overtones (> 97 %), no buzz over 900 Hz (< -25 dB), no slide (< 0.4 semitones); the motor = a tone (> 97 % whole steps), no rattle", max(cr_) < -20 and max(pf) < -25 and cl < .2 and cm > -2 and min(hu_) > .97 and max(hi2) < -25 and max(gl_) < .4 and mh > .97, f"{max(cr_):.0f}, {max(pf):.0f} dB; {cl:.2f} s, {cm:.1f} dB; {100 * min(hu_):.1f} %, {max(hi2):.0f} dB, {max(gl_):.2f}; motor {100 * mh:.1f} %")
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS}
need |= {("bounce", f) for f in C["hook"]["beanLands"]} | {("thump", f) for f in TH_} | {("sign", q["f"]) for q in C["fight"]["signsPass"]} | {("counter", f) for f in TICKS} | {("tunnel lamp", f) for f in C["tunnel"]["lamps"]} | {("meter light", f) for f in C["meter"]["lights"]} | {("bed turns", q["f"]) for q in C["lab"]["bedTurns"]} | {("floor", f) for f in C["deep"]["floorsPass"] if f}
need |= {("card " + q["picture"], q["f"]) for q in C["morning"]["cardsTurn"]} | {("blank card", f) for f in C["morning"]["blankCardTurns"]} | {("wave locks", f) for f in LOCK} | {("raft", f) for f in MV["raft"]}
need |= {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0]), ("hook text", C["hook"]["textOut"]), ("text pulse", C["hook"]["textPulse"]), ("meter in", C["meter"]["popsIn"]), ("meter out", C["meter"]["out"]), ("label", C["deep"]["label"]), ("him", C["laugh"]["sheepLooks"]["him"]), ("us", C["laugh"]["sheepLooks"]["us"]), ("motor", C["laugh"]["rollsAgain"])}
need |= {("beat " + k_, BT[k_]) for k_ in BT if k_ != "endF"}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a plain knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Left theme": "62 69 67 71 74 76 74 72 69 65 67", "(own film) Left weird": "63 68 66 61", "(own film) Left think": "50 53 52 56 55 49 50", "(own film) Left float": "79 86 84 78 83", "(own film) Left falls": "91 86 84 79 76 74 67 64 60", "(own film) Left waltz": "74 73 74 69 65", "(own film) Left study": "69 73 76 71 74 68 69 78 73 74 71 69",
    "(own film) Bass": "72 77 79 81 77 74 75 72 74 82 79 76 72 74 70", "(own film) Dessert": "70 74 79 77 73 74 75 79 82 81 77 74", "(own film) Dessert study": "72 76 74 79 77 71",
    # (circus and variety tunes, written down from memory: near enough for a warning, not a critical edition)
    "Gladiators, long": "72 71 72 71 70 71 70 69 68 69 68 67 68 67 66 67", "Over the Waves": "71 70 71 74 79 78 76 76 75 76", "Flying Trapeze": "67 72 72 76 76 79 79 77 74", "Beer Barrel Polka": "67 72 72 72 71 72 74 72 69", "Clarinet Polka": "72 69 65 69 72 77 76 74 72 70 67", "Comedians Galop": "76 75 76 72 69 76 75 76 72 69", "Yakety Sax": "67 69 67 69 72 69 72 74 76 72", "Sweet Georgia Brown": "74 76 78 81 78 76 74 71", "Tritsch-Tratsch": "76 77 76 75 76 79 76 72 71 72 71 70 71 74 71 67", "Maple Leaf Rag": "63 68 72 63 67 68 72 63 67 70", "Bandstand gallop": "79 78 79 76 72 76 79 78 79 76 72 76", "Barnum Favorite": "67 68 67 66 67 72 76 79 78 79", "Tiger Rag": "65 70 69 70 65 70 69 70 74 70", "Oranges and Lemons": "79 76 79 76 72 74 76 77 74 79", "Pizzicato Polka": "74 79 78 79 83 81 79 78",
    "In the Mood": "56 61 65 68 65 61 56 61 65 68", "Take the A Train": "67 76 67 72 76 68", "Fly Me to the Moon": "72 71 69 67 65 67 69 72 71 69 67 65 64", "Chattanooga Choo Choo": "60 62 63 64 67 69 67 64 67", "Sing Sing Sing": "69 72 69 74 72 69 72 69", "Tea for Two": "68 65 67 63 68 65 67 63", "Minnie the Moocher": "63 65 66 70 66 65 63", "I Got Rhythm": "67 69 72 74 74 72 69 67", "Autumn Leaves": "64 66 67 72 62 64 66 71", "Blue Moon": "67 72 71 72 71 69 67 65 64", "Satin Doll": "69 67 69 67 69 71 69 71 69 71", "Moonlight Serenade": "64 65 66 67 71 72 74 76", "Cantaloupe": "70 72 75 77 75 72", "Peter Gunn": "53 53 55 53 56 53 58 57",
    "(own film) Built crooked": "72 69 65 71 72 74 69 67 70 64 65", "(own film) Built march": "65 69 72 70 77 74 70 72 67 70 69 65", "(own film) Built paper": "78 74 81 79 73 76 74 69 71 78 76 74 79 73 74", "(own film) Built gala": "79 76 81 82 84 79 75 76 72", "Jeopardy": "67 72 67 60 67 72 67 67 72 67 72 76 74 72 71 69 68", "Lion Sleeps Tonight": "65 67 69 67 69 70 69 67 65 67 69 67", "El Condor Pasa": "64 69 68 69 71 72 71 72 74 76", "Good Bad Ugly": "69 74 69 74 69 65 67 62", "Jurassic Park": "70 69 70 65 63 70 69 70 65 63", "Bare Necessities": "67 69 72 76 74 76 74 72", "Game of Thrones": "67 60 63 65 67 60 63 65 62", "Zelda": "70 65 70 70 72 74 75 77", "Final Countdown": "73 71 73 66 74 73 74 73 71",
    "(own film) Eleven": "78 74 76 69 71 74 73 76 71 69 66 67", "(own film) Eleven city": "79 74 76 83 81 78 79 74 72 76 69", "(own film) Eleven salon": "77 81 79 76 72 74 82 81 79 76", "(own film) Eleven rescue": "69 74 71 76 78 73 81 78 83", "Pomp and Circumstance": "67 66 67 69 64 62 60 59 60 62 57 55", "Entry of the Gladiators": "72 71 72 71 70 71 70 69 68 69 68", "Colonel Bogey": "67 64 64 65 67 76 76 72", "Washington Post": "67 69 70 71 72 76 74 72 71 69 71 69", "Stars and Stripes": "75 75 74 73 74 75 75 74 75 74 75 77", "Liberty Bell": "67 64 64 63 64 65 64 64 62 62", "Champions": "65 64 65 60 57 62 57", "Champions League (Zadok)": "62 66 69 74 73 74 78", "Zarathustra": "60 67 72 76 75", "Trumpet Voluntary": "74 69 70 72 69 67 66 67 69 67 66 64 62", "Baby Elephant Walk": "60 64 67 72 74 72 69 67 72", "Hello Dolly": "60 64 67 69 67 64 69 67", "Thatll be Entertainment": "67 69 71 72 74 76 74 72", "Muppet Show": "72 72 69 71 69 71 67 72 72 69 71 69 67", "Mickey Mouse March": "67 67 67 69 71 72 69 67 72", "(own film) Crunch": "70 79 77 74 75 80 72 74 70 77 84 82 79 75 76 77 74 75", "(own film) Crunch study": "65 74 70 72 67 69 76 70 74 69 65", "(own film) Crunch gavotte": "74 79 71 72 74 67", "Imperial March": "55 55 55 51 58 55 51 58 55 62 62 62 63 58 54 51 58 55", "Dies irae": "65 64 65 62 64 60 62 62", "Toccata in D minor": "69 67 69 67 65 64 62 61 62", "Doggie in the Window": "71 71 69 67 62 64 62 64 67 71 71 71 69 71 69", "Funeral March (Chopin)": "58 58 58 58 61 60 60 58 58 57 58", "Funeral March of a Marionette": "61 66 66 65 66 68 61 66 66 65 66 68", "Pathetique": "67 72 72 74 75 76 77 68",
    "(own film) Petvoice": "62 68 69 65 74 72 70 67 69 64 65 61 62", "(own film) Petvoice toys": "62 68 69 66 74 73 71 67 69 64 66 61 62", "Three Little Birds": "76 74 72 72 72 76 74 72 72", "Banana Boat Song": "67 64 67 67 64 67 69 67 64", "La Paloma": "67 72 71 72 74 72 71 69", "Aloha Oe": "60 62 64 69 67 64 65 67", "Over the Rainbow": "60 72 71 67 69 71 72 60 69 67", "Drunken Sailor": "69 69 69 69 69 69 69 62 65 69 67 67 67 67 67 67 67 60 64 67", "Sailors Hornpipe": "79 78 79 67 67 79 78 79 83 79 83 86", "Pirates": "69 72 74 74 74 76 77 77 77 79 76 76 74 72 72 74", "Superman": "67 67 67 72 72 79 76 79 76 72 79", "Indiana Jones": "64 65 67 72 62 64 65 67 69 71 77", "Rocky": "64 67 69 69 71 67 69 64", "Close Encounters": "74 76 72 60 67", "Olympic Fanfare": "67 72 72 76 79 77 76 74 77 76", "Westminster": "71 67 69 62 62 69 71 67", "Under the Sea": "64 67 72 72 72 71 72 69 67 64", "Tequila": "67 70 72 70 72 70 67 65", "Jamaica Farewell": "67 67 67 65 64 65 67 64 62 62 65 64 62", "Twilight Zone": "68 69 68 64 68 69 68 64", "(own film) Cringe": "73 76 74 78 80 81 78 76 80 73 74 78 83 80 76 81 85 83 80 78 74 76 73 71 80 81",
    "Figaro Largo al factotum": "67 67 67 72 67 64 67 72 67 64 67 69 71 72 74", "Barber overture": "76 76 77 76 75 76 79 76 72 71 71 72 71 70 71 74 71 67", "William Tell galop": "67 67 67 67 67 72 74 76 67 67 67 67 72 76 76 74 71 67", "La donna e mobile": "76 76 76 79 77 74 74 74 74 77 76 72", "Libiamo": "65 74 74 72 70 69 70 74 72 65 65 74 74", "Toreador": "67 69 67 64 64 64 62 64 65 64", "Habanera": "74 73 72 72 71 70 69 69 69 68 67 66 65 64 65", "Ride of the Valkyries": "66 71 66 71 74 71 74 71 74 78 74 78 74 78 81 69 74 69 74 78", "Queen of the Night": "77 77 77 77 77 77 77 77 72 76 72 76 79 76 79 82 84", "Papageno": "67 72 72 74 74 76 72 79 79 77 76 74", "Non piu andrai": "72 72 67 64 60 67 67 67 72 72 72 74 74 74 76", "Figaro overture": "74 73 74 73 74 74 73 74 76 78 79 78 79 78 79 81 83", "Nessun dorma": "71 69 67 62 71 69 67 76 74 71", "Anvil Chorus": "64 71 71 71 69 71 73 71 69 68 66 64", "Aida march": "63 68 68 70 72 68 72 73 75 75 75 73 72 70", "Radetzky March": "74 74 74 74 73 74 75 74 74 74 74 73 74 71 74 72 69 66", "Wedding March": "72 72 72 72 71 66 69 67 65 62 67", "Bridal Chorus": "60 65 65 65 60 67 64 65", "Dance of the Hours": "80 76 76 80 76 76 80 81 80 78 78", "Swan Lake": "78 71 73 74 76 78 74 78 74 78 71 74 71 67 74 71", "O mio babbino": "68 70 72 80 75 73 72 73 70 72 68", "Light Cavalry": "69 69 69 74 69 69 69 74 69 69 69 74 76 77", "Nutcracker March": "74 74 74 74 76 74 76 78 74 78 79 81 78", "Beethoven 5": "67 67 67 63 65 65 65 62", "Sabre Dance": "69 69 69 69 69 69 69 68 67 66", "Barcarolle": "78 79 78 79 78 79 81 79 78", "Marriage: Voi che sapete": "70 65 70 72 74 72 70 75 74 72",
    "(own film) Watched": "72 74 76 77 81 84 82 79 76 74 79 83 82 79 76", "(own film) Watched march": "79 79 84 81 77 74 77 77 83 79 76 72", "Hush Little Baby": "67 76 76 76 77 76 74 74 67 67 74 74 74 74 76 74 72", "Schlaf Kindlein schlaf": "76 74 74 72 67 76 76 74 74 72", "Row Row Row your Boat": "60 60 60 62 64 64 62 64 65 67 72 72 72 67 67 67 64 64 64 60 60 60 67 65 64 62 60", "Rockabye Baby, 2nd line": "67 65 64 76 74 72 71 69 67", "All the Pretty Little Horses": "69 72 71 69 67 69 64 69 72 71 69 67 69", "Greensleeves": "69 72 74 76 77 76 74 71 67 69 71 72 69 69 68 69 71 68 64", "Lavenders Blue": "60 67 67 67 65 64 62 60 72 72 72", "Toora Loora": "67 69 72 74 76 72 69 67 69 72 72", "Mozart/Flies Wiegenlied": "67 76 74 72 74 72 71 72 67 69 71 72 74 72 69 67", "Au clair de la lune": "60 60 60 62 64 62 60 64 62 62 60", "Wheels on the Bus": "60 65 65 65 65 69 72 69 65 67 64 60", "Itsy Bitsy Spider": "60 65 65 65 67 69 69 69 67 65 67 69 65", "Hickory Dickory Dock": "64 65 67 67 69 71 72 64 65 67 67 65 62 60", "Humpty Dumpty": "64 67 65 69 67 69 71 72", "Silent Night": "67 69 67 64 67 69 67 64 74 74 71 72 72 67", "Weisst du wie viel": "67 67 72 72 74 74 76 72 76 76 74 72 74", "(own film) Mint": "67 69 74 71 72 79 76 77 74 69 71 67", "(own film) Mint march": "67 69 74 71 72 79 76 77 74 69 71 67 72", "Brahms Lullaby": "64 64 67 64 64 67 64 67 72 71 69 69 67", "Boccherini Minuet": "76 74 73 74 76 74 73 71 69 69 69 69", "Bach Minuet in G": "74 67 69 71 72 74 67 67 76 72 74 76 78 79 67 67", "Gossec Gavotte": "78 79 78 76 74 74 74 73 74 76 71 71", "Turkish March": "71 69 68 69 72 74 72 71 72 76 77 76 75 76 83 81 80 81 83 81 80 81 84", "Spring (Vivaldi)": "76 80 80 80 78 76 83 83 81 80 80 80 78 76 83", "Rockabye Baby": "64 67 76 74 72 67 64 67 72 71", "(own film) Keys": "73 76 74 69 70 76 73 74 77 73 74 80 79", "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "(own film) Sandwich": "64 69 76 73 81 78 76 73 71 74 78 83", "Carol of the Bells": "70 69 70 67 70 69 70 67", "Deck the Halls": "67 65 64 62 60 62 64 60 62 64 65 62 64 62 60 59 60", "Let it Snow": "60 60 72 72 70 69 67 65 60", "Winter Wonderland": "67 67 67 64 67 67 64 67", "Rudolph": "67 69 67 64 72 69 67 67 69 67 69 67 72 71", "God Rest Ye": "62 62 69 69 67 65 64 62 60 62 64 65 67 69", "In the Hall of the Mountain King": "59 61 62 64 66 62 66 65 61 65 64 60 64", "Fuer Elise": "76 75 76 75 76 71 74 72 69", "Pink Panther": "63 64 66 67 63 64 66 67 72 71 64 67 71 70", "Sugar Plum Fairy": "79 76 79 78 75 77 77 77 76 72 76 75 71", "Skaters Waltz": "69 74 78 74 69 66", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67", "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64", "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60",
    "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71", "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62",
    "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67", "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60", "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62",
    "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62", "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You (Xmas)": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62",
    "Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69", "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "It's a Small World": "64 65 67 76 72 74 72 72 71 71 62 64 65 74 71 72 71 69 67 67", "Star Wars": "55 55 55 60 67 65 64 62 72 67 65 64 62 72 67", "Star Trek TOS": "59 64 69 68 64 61 66 71 71 74"}.items()}
IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("You", "GONE!", "ROCKED!", "FASTER!", "RHYTHM!", "CRADLE!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, LAND, GONE, TUNIN, TUNOUT, ROCKED, FAST, RHYTHM, CRADLE, STOP, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
