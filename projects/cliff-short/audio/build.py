# Sound for "Cliffhanger" (WHY YOU CAN'T STOP), Bean Stories: 732 frames @ 30 fps, 1171200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no whistling, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music), tunes.py (well-known tunes, only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/cliff/cues.mjs` (beats, events, cuts, gates, tiles ...) + moves.mjs (blinks, heads, the screen x of everybody and of the tiles) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   ONE JOKE: a melody that never gets its last note (score.py). Every tile that is missing in the picture is the home note D that is missing in the sound: the hole in the brain's chord, the lab's scale that stops on C sharp, the last note of the tune.
#   It is finished once: clack, clack, CLACK (E, C sharp, D). The film ends one note before the end; the last note is the CLONK at frame 0.
#   THREE A.M. = tired stillness and one square clock.   STOPPED = a rubbery thunk, then only the room.   CLIFFHANGER! = the brakes slide down as a chord, the deepest blow of the film, wind.
#   END = red, a tritone.   MIDDLE! = green, a soft D major.
# REBUILD: nice -n 5 python3 projects/cliff-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the music make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (731 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/cliff-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/cliff/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "race", "night", "stop", "weird", "hall", "beaver", "lab", "empty", "eyes", "rush", "crook", "cliff", "map", "ending", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to", "last") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "hops"): c[k] = mv(c[k])
        c["gates"] = [[mv(q[0]), q[1]] for q in c["gates"]]
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/cliff-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (732, 1171200, 60, 48000)
R = np.random.default_rng(20280927); r_ = lambda: rng(int(R.integers(1 << 30)))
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
CLONK, GRIN, LAUNCH, RACE, NUM, SUNDROP, SUNGONE, MOON, MOONUP, CLOCK, STILL, CANT, GO1, LEANS, STOP, PROUD, GO2, WHIP, CLOUD, DARK, DIVE, HOLE, TW1, TW2, AWAY, BACKT, TRUCK, STOPPED, BLIND, OFFENDED, STARE, SCIGO, DIM, DARK2, PEEK, PEEKB, LOOK, GO, BLINDUP, IN1, IN2, IN3, BLISS, NUDGE, STRAIGHT, ENTER, EDGE, NEXT, SWOOP, FACE, MAPGO, END, REW, MIDDLE, LAMPOFF, BUBBLE, TELL, OFF, POP, TVON, TURN, PUSH, SLIP, FALL = (BT[k] for k in
    ("clonk", "grin", "launch", "race", "num", "sunDrop", "sunGone", "moon", "moonUp", "clock", "still", "cant", "go1", "lean", "stop", "proud", "go2", "whip", "cloud", "dark", "dive", "hates", "twitch", "twitch2", "away", "back", "truck", "stopped", "blind", "offended", "stare", "sciGo", "dim", "dark2", "peek", "peekBack", "look", "go", "blindUp", "in1", "in2", "in3", "bliss", "nudge", "straight", "enter", "edge", "next", "swoop", "face", "mapGo", "end", "rew", "middle", "lampOff", "bubble", "tell", "labelsOff", "pop", "tv", "turn", "push", "slip", "fall"))
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; GATES, WAVES, CLICKS = C["gates"], C["hall"]["lightWaves"], C["lab"]["tileClicks"]; STM = score.statements(C)
BLOWS = {CLONK: 10.0, HOLE: 9.4, BLIND: 9.4, IN3: 9.4, EDGE: 11.6}      # the big blows: so many dB over the median of the bed; the edge of the cliff is the biggest
BIG = [*BLOWS, STOP + 1, WHIP, LAUNCH]; LAST_ = {}      # ... and what else may be loud: the brakes, both starts
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [STARE + 6]                                  # the held beat after STOPPED: nothing rings on into it: only the room
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N))                               # (the bed stays in the middle; the gates pass by on both sides)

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
XB = lambda f: px("bean", f)
D5 = score.HOME
def tk(m, body=1.0): return nrm(G.tile(r_(), m, body))
# ---- the events of the picture, by name
MISS = []
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i == "CLONK": S(add(nrm(G.clonk(r_(), D5)), .14 * nrm(I.gbell(D5, r_(), .8)), .12 * at(nrm(ting(98, .7)), .05)), f, 1.2, 0, "THE LAST TILE lands: CLONK: the home note, at last"); echo(nrm(lp(G.clonk(r_(), D5), 1400)), f, .07, .8)
    elif i == "LAUNCH": S(add(1.5 * THUMP(140, 56, .35, .08), .5 * nrm(G.puff(r_(), .7, .25)), .45 * nrm(slide(57, 81, .20, .2, .7)), .4 * nrm(I.sbass(45, r_(), .25))), f, .42, .3, "the raft shoots off: PFFFIUU")
    elif i.startswith("gate"):                        # a square gate whips past: a soft push of air WITH the note of its chord
        k = [q_[0] for q_ in GATES].index(q["f"]) if q["f"] in [q_[0] for q_ in GATES] else 0; pn = 0 if any(SH[a_] <= f < SH[a_ + 1] for a_ in (2, 14)) else .55 * (-1) ** k
        S(add(nrm(G.puff(r_(), .85, .16)), .8 * THUMP(165, 74, .16, .035), .7 * nrm(I.marimba((71, 74, 76, 78, 79, 81, 83)[k % 7], r_(), .25)), .3 * nrm(G.tok(r_(), 3))), f, .30, pn, f"gate {q['f'] and GATES[k][1]}: tschuff"); woosh(f, f - 4, f + 5, .20, 420, 2600, -pn, f"gate {GATES[k][1]} rushes past: whoosh")
    elif i == "CLOCK": S(add(nrm(I.felt(38, r_(), 1.0)), 1.1 * THUMP(128, 50, .4, .09), .8 * nrm(I.woodbox(50, r_(), .5)), .4 * nrm(I.gbell(62, r_(), 1.0))), f, .55, 0, "3:00: the square clock stands still: DOMMM"); echo(nrm(I.woodbox(50, rng(4), .5)), f, .08, 1.0)
    elif i == "BRAKE": S(add(1.3 * THUMP(150, 54, .35, .07), .9 * nrm(G.crate(r_(), 1.05)), .5 * nrm(I.woodbox(57, r_(), .4))), f, .70, XB(f), "it STOPS!: ka-tonk")
    elif i == "OFFAGAIN": S(add(1.2 * THUMP(145, 58, .3, .07), .8 * nrm(G.puff(r_(), .75, .22)), .7 * nrm(slide(62, 88, .17, .2, .7)), .5 * nrm(I.sbass(45, r_(), .2))), f, .55, .2, "... and off it goes again: PFFIUU")
    elif i.startswith("tile"): k = int(i[-1]) - 1; S(add(tk((69, 71, 73)[k]), .5 * nrm(I.celesta((81, 83, 85)[k], r_(), .5))), f, .42 + .03 * k, (-.5, .3, -.1)[k], f"a tile of the mural clicks in: clack {k + 1}, one step higher")
    elif i == "HOLE": S(add(1.7 * THUMP(138, 45, .5, .12), .9 * nrm(I.taiko(r_(), 38, .9, .4)), .7 * nrm(I.wideb(45, r_(), .5, .7, .01)), .5 * nrm(bells((66, 69), .02, .5)), .4 * at(nrm(bells((78, 81), .02, .5)), .12)), f, .85, 0, "HATES: the colossal picture ... with ONE hole: BOMMM, da-da ( ) da-da")
    elif i == "BLIND": S(add(nrm(G.rubber(r_(), 43, .5)), .5 * THUMP(150, 50, .35, .08)), f, 1.0, 0, "STOPPED: the blind stops on the floor like rubber: B-DONK, wob-wob")
    elif i in ("clack1", "clack2"): k = int(i[-1]) - 1; S(add(tk((76, 73)[k], 1.2), .6 * nrm(I.marimba((76, 73)[k], r_(), .3)), .5 * THUMP(160, 72, .15, .04)), f, .55, px(f"pic{k + 1}", f + 1), ("clack: E", "clack: C sharp")[k])
    elif i == "CLACK3": S(add(1.5 * THUMP(142, 48, .45, .10), tk(D5, 1.3), .8 * nrm(I.marimba(D5, r_(), .4)), .6 * nrm(I.taiko(r_(), 38, .8, .4)), .6 * nrm(bells((74, 78, 81, 86, 90, 93), .018, .6)), .4 * nrm(I.brass(62, r_(), .4, .8))), f, .95, 0, "CLACK!: D: finished: the home note, with everything"); S(add(tk(86, .4), .4 * nrm(ting(98, .7))), f, .28, px("pic3", f + 1), "... the last tile, on the right: tling")
    elif i == "straight": S(add(tk(D5, .8), .5 * nrm(I.glock(98, r_(), .4)), .4 * nrm(G.tok(r_(), 2))), f, .42, px("crook", f), "the crooked tile sits straight: click")
    elif i == "EDGE": S(add(2.0 * nrm(G.boom(r_(), 1.2, 38)), .8 * nrm(I.taiko(r_(), 33, 1.0, .5)), .5 * nrm(G.crate(r_(), .8)), .3 * nrm(I.wideb(45, r_(), .6, .8, .01)), .2 * at(nrm(G.rattle(r_(), .4, .9)), .05)), f, 1.4, 0, "CLIFFHANGER!: the track is gone: BOOOMMMM"); echo(nrm(lp(G.crate(r_(), .7), 900)), f, .12, 1.0)
    elif i == "END": S(add(THUMP(140, 56, .3, .07), .8 * nrm(G.switch(r_(), .8)), .6 * nrm(I.toypiano(67, r_(), .4)), .6 * nrm(I.toypiano(73, r_(), .4))), f, .50, px("bean", f), "the END: the red light: donk, a wrong chord")
    elif i == "MIDDLE": S(add(nrm(I.felt(50, r_(), .8)), .9 * nrm(I.vibes(78, r_(), .9, .3)), .7 * nrm(I.vibes(81, r_(), .9, .3)), .6 * nrm(G.switch(r_(), 1.1)), .5 * THUMP(140, 60, .2, .05)), f, .50, px("bean", f), "the MIDDLE!: the green light: dinggg, soft and right")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- THE HOOK
S(add(nrm(I.pizz(81, r_(), .2)), .6 * nrm(I.toypiano(86, r_(), .3)), .4 * nrm(G.tok(r_(), 6))), C["hook"]["beaverSmilesOnTv"], .26, px("tile", 4), "the beaver on the TV is content: plink"); S(add(nrm(I.toypiano(88, r_(), .4)), .5 * nrm(I.woodblock(79, r_()))), C["hook"]["textPulse"], .24, 0, "the word STOP nods: pling")
S(add(nrm(I.woodblock(76, r_())), .8 * nrm(G.gear(r_(), .9)), .6 * flp()), RACE, .28, 0, "head-on: tock")
for k, f in enumerate(C["race"]["gateLook"]): S(add(nrm(I.pizz(76 + 3 * k, r_(), .2)), .6 * flp(), .5 * nrm(G.tok(r_(), 5))), f, .24, XB(f) + .3, "he looks after the gate: plip" if k == 0 else "... and at the next one: plip")
# ---- THREE A.M.
S(add(nrm(slide(93, 57, F(SUNGONE - SUNDROP) * .95, .25, 1.6)), .5 * nrm(G.flap(r_(), .1, 500, 3000))), SUNDROP, .40, -.4, "the sun drops like a stone: diuuuu", "start"); S(add(1.0 * THUMP(140, 52, .3, .07), .5 * nrm(G.puff(r_(), .7, .2))), SUNGONE, .40, -.4, "... and is gone: pomf")
S(add(nrm(G.spring(r_(), 74, .2, 12)), .7 * nrm(I.gbell(86, r_(), .7))), MOON, .30, .45, "the moon pops up: dwoing"); S(add(nrm(I.gbell(90, r_(), .8)), .5 * nrm(I.celesta(78, r_(), .5))), MOONUP, .26, .45, "... ting"); S(add(nrm(G.tock2(r_(), False)), .7 * nrm(G.switch(r_(), .9))), NUM, .32, 0, "the big square digits: klick-klack: 3:00")
for k in (0, 1): S(nrm(G.tock2(rng(60 + k), k == 1)), STILL + 5 + 9.15 * k, .30, .2, "the square clock: " + ("tick" if k == 0 else "tock"))
# ---- WHY CAN'T YOU STOP?
S(add(nrm(I.sbass(38, r_(), .3)), .7 * nrm(G.gear(r_(), .7)), .5 * nrm(I.pizz(50, r_(), .3))), GO1, .32, 0, "the raft creeps off by itself: dumm"); S(add(nrm(slide(64, 57, .22, .3)), .6 * nrm(G.puff(r_(), .8, .15)), .4 * nrm(I.pizz(57, r_(), .3))), LEANS, .28, XB(LEANS), "he leans back with his whole body: nnng")
b0, b1_ = C["stop"]["brakes"]; S(nrm(G.brake(r_(), F(b1_ - b0) * .95, 83, 60)), b0, .34, 0, "the brakes: a note slides down: fiuuuu", "start"); S(add(nrm(ting(93, .5)), .7 * nrm(I.toypiano(81, r_(), .4))), PROUD + 1, .28, XB(PROUD), "he is SO proud: ting"); S(add(nrm(G.gear(r_(), .6)), .8 * nrm(I.pizz(45, r_(), .3)), .5 * nrm(G.creak(r_(), .12, .9, (24, 36)))), GO2, .32, 0, "the raft does not care: tschk")
# ---- NOW THE WEIRD PART
S(add(nrm(I.felt(38, r_(), .7)), .8 * nrm(I.gbell(74, r_(), .9)), .5 * THUMP(130, 52, .3, .08)), SH[5], .36, 0, "NOW THE WEIRD PART: domm-ling"); woosh(DARK, CLOUD, DARK + 12, .26, 1300, 200, -.2, "the dark cloud rolls over everything: fffuuu"); S(add(nrm(G.puff(r_(), .6, .3)), .8 * nrm(I.felt(43, r_(), .6))), CLOUD, .28, 0, "the first dark wisp: puff")
S(add(nrm(I.gbell(69, r_(), .8)), .6 * nrm(G.switch(r_(), 1.2))), DARK - 4, .24, .1, "a picture on the TV: ling"); S(add(nrm(I.taiko(r_(), 36, .8, .2)), .7 * nrm(I.felt(38, r_(), .6)), .5 * nrm(slide(69, 45, .5, .15))), DIVE, .40, 0, "into the screen, down into his head: dommm-uuu")
# ---- THE BRAIN HALL
S(add(nrm(slide(86, 74, .1, .1)), .8 * nrm(I.felt(45, r_(), .5)), .5 * nrm(G.puff(r_(), .7, .2))), SH[6], .26, 0, "the brain hall opens: domm")
for k, f in enumerate(WAVES[1:]): S(add(nrm(bells((66, 69), .035, .5)), .4 * nrm(G.gear(r_(), 1.2)), .3 * nrm(I.felt(45, r_(), .4))), f, .24, (-1) ** k * .4, f"light wave {k + 1} runs round the hole: li-ling ( )", "start")
S(add(nrm(I.pizz(57, r_(), .3)), .7 * nrm(I.woodblock(66, r_())), .5 * nrm(G.block(r_(), -3))), SH[7], .30, px("beav", SH[7]), "the foreman, close: tomm")
for k, f in enumerate(C["beaver"]["eyelidTwitches"]):
    if not taken(f, .5): S(add(nrm(I.woodblock(93 + (k % 2), rng(70 + k))), .5 * nrm(G.tick(r_(), 3200, .0015))), f, .24, px("beav", f), f"his eyelid twitches: tk {k + 1}")
S(add(nrm(G.tunedcreak(r_(), 62, F(C["beaver"]["turnsAway"][1] - AWAY) * .9, (13, 26))), .7 * at(flp(), .0)), AWAY, .28, px("beav", AWAY), "he forces himself to look away: krrrrk", "start"); S(add(nrm(I.pizz(64, r_(), .2)), .6 * nrm(G.tok(r_(), -2))), C["beaver"]["turnsAway"][1], .24, px("beav", AWAY), "... so. done: tok")
S(add(nrm(G.spring(r_(), 69, .18, 9)), .8 * nrm(I.woodblock(79, r_())), .6 * THUMP(160, 70, .15, .04)), BACKT, .36, px("beav", BACKT), "SNAP: and back again: fwipp")
# ---- THE LABORATORY
S(add(nrm(I.pizz(69, r_(), .4)), .8 * nrm(I.pizz(76, r_(), .4)), .5 * nrm(ting(93, .5)), .5 * nrm(G.block(r_(), 3))), SH[8], .38, 0, "the laboratory: ping, neat and dry"); S(add(flp(.09, 400, 2600), .7 * nrm(I.pizz(66, r_(), .25))), C["lab"]["pansToThree"][0], .24, .3, "over to the desks: fft"); S(add(nrm(I.pizz(74, r_(), .25)), .6 * nrm(G.tok(r_(), 1))), TRUCK, .24, 0, "three people, three little pictures: tok")
SCALE = (62, 64, 66, 67, 69, 71)
for k, f in enumerate(CLICKS): who = next((q["who"] for q in MV["clicks"] if q["f"] == f), 2); S(add(tk(SCALE[k % 6] + 12), .5 * nrm(I.marimba(SCALE[k % 6] + 12, r_(), .3))), f, .50, px(f"pic{who}", f), f"tile {k + 1} clicks in by itself: one step up the scale")
S(nrm(slide(64, 73, F(STOPPED - C["lab"]["lastTilesSlide"][0]) * .92, .12, 1.0)) * np.linspace(.4, 1, ns(F(STOPPED - C["lab"]["lastTilesSlide"][0]) * .92)), C["lab"]["lastTilesSlide"][0], .20, 0, "the last tiles set off: diiiii", "start")
S(add(nrm(I.toypiano(73, r_(), .35)), 1.0 * nrm(I.xylo(85, r_())), .8 * nrm(I.pizz(73, r_(), .3)), .5 * nrm(G.switch(r_(), 1.0))), STOPPED, .55, 0, "STOPPED: the scale hangs on its leading note: C sharp"); S(nrm(G.roller(r_(), F(BLIND - STOPPED) - .01)), STOPPED + 1, .26, 0, "the blind rolls down: trrrk", "start")
S(add(nrm(I.pizz(61, r_(), .18)), .7 * nrm(G.block(r_(), 0)), .5 * nrm(I.woodblock(72, r_()))), OFFENDED, .32, 0, "three faces: tock"); S(add(nrm(I.pizz(55, r_(), .14)), .6 * nrm(I.pizz(61, r_(), .14)), .6 * nrm(I.woodblock(67, r_()))), STARE, .30, 0, "they look at US: plonk")
# ---- NOBODY ASKED THEM
S(add(nrm(I.pizz(57, r_(), .3)), .6 * nrm(G.block(r_(), -1)), .5 * nrm(I.toypiano(69, r_(), .3))), SH[10], .32, px("sci", SH[10] + 2), "the scientist: innocent: plom"); S(add(nrm(I.toypiano(81, r_(), .35)), .7 * nrm(I.pizz(76, r_(), .25))), C["empty"]["whistles"][0], .26, px("sci", C["empty"]["whistles"][0]), "he looks at nothing in particular: plim")
S(add(nrm(G.puff(r_(), .8, .18)), .7 * nrm(I.pizz(62, r_(), .2))), C["empty"]["behindPanel"], .24, -.8, "gone: fupp"); S(add(nrm(G.switch(r_(), .75)), .7 * nrm(slide(69, 50, .30, .2, .8)), .5 * nrm(I.felt(45, r_(), .5))), DARK2, .34, 0, "the light goes out: klick-duuu")
# ---- THREE PAIRS OF EYES
S(add(nrm(I.gbell(81, r_(), .6)), .7 * nrm(I.felt(45, r_(), .5)), .5 * pip(1300)), SH[11], .30, 0, "three pairs of eyes in the dark: ling")
for k, (f, t_) in enumerate(((PEEK, "a look to the side: tk-tk"), (PEEKB, "... no, no: tk"), (LOOK, "... all three: tk-tk-TK"))): S(add(pip(1300 + 200 * k), .8 * nrm(I.pizz((69, 67, 73)[k], r_(), .2)), .5 * nrm(I.woodblock(84 + k, r_()))), f, .28 + .03 * k, (.4, -.4, 0)[k], t_)
S(add(nrm(I.pizz(57, r_(), .25)), .8 * nrm(G.puff(r_(), .9, .15)), .5 * nrm(I.marimba(69, r_(), .3)), .5 * THUMP(160, 70, .15, .04)), GO, .34, 0, "and GO: they jump up: hopp"); S(add(nrm(G.block(r_(), 0)), .8 * nrm(I.marimba(64, r_(), .3)), .6 * nrm(G.puff(r_(), .9, .12))), SH[12], .34, 0, "BACK!: tock"); S(add(nrm(G.roller(r_(), F(C["rush"]["blindFliesUp"][1] - BLINDUP), 60, 60, 1.35)), .6 * nrm(slide(62, 86, .1, .2))), BLINDUP, .32, 0, "the blind flies up: rrrip", "start")
if not taken(BLISS, .5): S(add(nrm(bells((86, 90, 93), .03, .5)), .4 * nrm(I.triangle(r_(), .5))), BLISS, .28, 0, "bliss: tililing")
# ---- THE SCIENTIST HIMSELF
S(add(nrm(I.pizz(61, r_(), .3)), .7 * nrm(I.pizz(67, r_(), .3)), .5 * nrm(G.block(r_(), -2))), SH[13], .32, px("sci", SH[13] + 1), "but there: ONE crooked tile: plonk?"); S(add(nrm(G.puff(r_(), .9, .10)), .8 * nrm(G.tok(r_(), -4))), NUDGE, .28, px("crook", NUDGE), "a nudge with the shoulder: tup")
# ---- CLIFFHANGER!
S(add(1.2 * THUMP(145, 58, .3, .07), .7 * nrm(G.puff(r_(), .75, .2)), .6 * nrm(slide(66, 90, .16, .2, .7)), .5 * nrm(I.sbass(45, r_(), .2))), SH[14], .42, 0, "full speed: PFFIU")
for k, f in enumerate(C["cliff"]["nodsOff"]): S(add(nrm(I.pizz((62, 69)[k], r_(), .2)), .6 * nrm(G.tok(r_(), -3 + 5 * k)), .5 * flp()), f, .24, XB(f), "his head sinks: plom" if k == 0 else "... no! awake: plip")
S(add(nrm(G.gear(r_(), 1.0)), .7 * nrm(I.woodblock(74, r_()))), SH[15], .28, 0, "wide: tschk") if not taken(SH[15], 1) else None
S(nrm(G.brake(r_(), F(EDGE - ENTER) * .93, 86, 57)), ENTER, .40, -.3, "THE BRAKES: a long note slides down: fiuuuuu", "start"); S(nrm(G.rub(r_(), F(C["cliff"]["everythingSlides"][1] - C["cliff"]["everythingSlides"][0]), 420, 1900)), C["cliff"]["everythingSlides"][0], .26, .1, "everything on board slides forward: rrrsch", "start"); S(add(nrm(G.block(r_(), 0)), .8 * nrm(G.tok(r_(), 3)), .5 * nrm(I.pizz(61, r_(), .3))), C["cliff"]["everythingSlides"][1], .36, .3, "... and bumps together: tok-tok")
S(add(nrm(bells((85, 90, 95), .05, .9)), .6 * nrm(G.switch(r_(), 1.2)), .4 * nrm(I.gbell(85, r_(), 1.0))), NEXT, .30, .6, "over there NEXT lights up: li-la-ling"); woosh(FACE, SWOOP - 2, FACE + 8, .22, 300, 1300, -.3, "the camera swoops round: fuuuh")
S(add(flp(.1, 400, 2200), .7 * nrm(I.felt(45, r_(), .4))), SWOOP - 1, .26, .2, "round him: fff"); S(add(nrm(G.spring(r_(), 79, .14, 6)), .7 * nrm(I.toypiano(85, r_(), .4)), .5 * pip(1400)), C["cliff"]["bigEyes"], .28, XB(C["cliff"]["bigEyes"]), "his eyes grow: dwip")
# ---- THE MAP
S(add(nrm(I.pizz(62, r_(), .3)), .7 * nrm(I.woodblock(76, r_())), .5 * nrm(G.block(r_(), 1))), SH[16], .32, 0, "the plan from the side: tock"); S(add(nrm(slide(57, 69, .3, .2)), .7 * nrm(I.sbass(45, r_(), .25)), .5 * nrm(G.gear(r_(), 1.2))), MAPGO, .30, -.7, "the little raft sets off: dumm-iii"); [S(add(nrm(G.tok(r_(), 2 + 2 * k)), .6 * nrm(I.marimba((69, 71, 73)[k], r_(), .2))), MAPGO + (END - MAPGO) * q, .28, -.5 + .4 * k, f"over the plates: tok {k + 1}") for k, q in enumerate((.3, .55, .8))]
S(add(nrm(slide(67, 81, .28, .15, .8)), .6 * nrm(G.gear(r_(), 1.4)), .5 * nrm(I.pizz(57, r_(), .2))), REW, .30, .5, "back again: juuuip")
# ---- HAS THIS HAPPENED TO YOU?
S(add(nrm(I.felt(45, r_(), .7)), .8 * nrm(I.celesta(81, r_(), .6)), .5 * nrm(G.tok(r_(), 0))), SH[17], .30, 0, "a calm night: ding"); S(add(nrm(G.switch(r_(), .9)), .5 * nrm(slide(74, 62, .16, .15))), LAMPOFF, .34, px("tile", LAMPOFF), "he switches it off, in the middle: klick")
f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .6 * nrm(I.pizz(78, r_(), .25))), f, .28, 0, "the bubble opens: plip"); f = C["tellWin"][0]; S(add(nrm(I.marimba(81, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .28, 0, "TELL ME pops up")
if not taken(BUBBLE, .5): S(add(nrm(I.marimba(85, r_(), .25)), .5 * nrm(G.tok(r_(), 6))), BUBBLE, .22, 0, "it nods: tik")
S(add(flp(.08, 500, 2600), .5 * nrm(G.tok(r_(), -2))), OFF, .22, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(add(nrm(G.tok(r_(), 14)), .8 * nrm(G.tick(r_(), 3400, .002))), f, .22, 0, "the chevron bounces")
# ---- THE LAST LAUGH: small, dry, alone
S(add(nrm(I.gbell(93, r_(), .9)), .7 * nrm(I.glock(105, r_(), .6))), POP, .28, XB(POP), "his eyes pop open: ping"); S(add(nrm(G.switch(r_(), 1.1)), .5 * nrm(slide(62, 74, .1, .15))), TVON, .30, px("tile", TVON), "the TV clicks on by itself: klick"); S(add(flp(.07, 500, 2400), .7 * nrm(I.pizz(57, r_(), .2)), .5 * nrm(G.tok(r_(), -4))), TURN, .26, XB(TURN) - .2, "he looks round: fup")
if not taken(C["laugh"]["beaverLooksUp"]): S(add(pip(1300), .7 * nrm(I.woodblock(81, r_()))), C["laugh"]["beaverLooksUp"], .22, px("tile", POP + 3), "the beaver looks up: tk")
S(add(nrm(G.tok(r_(), 1)), .7 * nrm(G.tile(r_(), 69, .4)), .5 * nrm(G.rub(r_(), .16, 700, 2600))), SLIP, .30, px("tile", SLIP), "the tile slips: tk-sch"); S(nrm(slide(93, 80, F(TOTAL - FALL) * .92, .08, 1.3)) * np.linspace(.35, 1, ns(F(TOTAL - FALL) * .92)), FALL, .16, px("tile", FALL), "... and falls: diiiiiuuu (the landing is frame 0)", "start")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(69, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f + 1.5) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))), z, .28 + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = [q for q in MV["heads"] if not STARE + 4 <= q["f"] < SH[10]]      # (in the held beat nothing moves the air)
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * nrm(G.tok(r_(), 5)), .5 * nrm(G.tick(r_(), 4600, .002))), f, .30, float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    if not taken(f, 5.5) and not any(0 <= f - c <= 4 for c in CUTS) and not STARE + 5 <= f < SH[10]: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in (q.values() if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q]
# (tilesFallFrom lies before the cut into the hall: nobody sees it)
NAMEDF = {(k_ + " " + n_, f) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ != "tilesFallFrom"} | {("beat " + k_, BT[k_]) for k_ in BT if k_ != "endF"} | {("gate", q[0]) for q in GATES}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0) and not STARE + 5 <= f < SH[10]: MISS.append((n_, f)); S(add(nrm(G.tok(r_(), 2)), .6 * nrm(I.pizz((62, 66, 69)[f % 3], r_(), .2))), f, .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: WIND, THE CLOUD, THE ROOMS ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
gust = lambda k, q: .6 + .4 * np.sin(TAU * k * TIME * SR / N + q)      # (whole numbers of gusts in the film: it closes over the loop)
ROOMTONE = noise2(1.2, 90, 1800, .0045)
SPD = np.array(C["frames"]["speed"]); hold_ = np.interp(fnum, [0, EDGE - 4, EDGE, EDGE + 12, SH[16] - 1, SH[16], SH[17] - 1, SH[17], POP, TOTAL - 1], [0, 0, 2.4, 3.2, 2.6, .5, .5, .9, .8, .8])
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
WINDF = 1.5 * SPD + hold_ + .5 * isin(3, 4, 5) + .4 * isin(1)
WINDS = (noise2(.9, 170, 520, .0042) * gust(9, 0) + noise2(.8, 420, 1250, .0036) * gust(13, 2) + noise2(.7, 1000, 3000, .0016) * gust(7, 4)) * sm(WINDF, .06)      # THE WIND: three wide bands that swell one after the other: air over clouds, never a whistle (no narrow band)
amb = ROOMTONE + WINDS + noise2(1.1, 80, 400, .0060) * sm(isin(5)) + noise2(1.0, 150, 900, .0035) * sm(isin(6, 7)) + noise2(.8, 200, 1500, .0036) * sm(isin(8, 9, 10, 11, 12, 13))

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
wr[[i for i, w in enumerate(words) if w["w"] in ("ONE", "three", "STOP?", "HATES", "STOPPED", "BACK", "CLIFFHANGER!", "END...", "MIDDLE!")]] += 1.0; wr[0] += 3.2; wr[1] += 1.5; xs, ys = [], []      # (the first word is spoken into the clonk)
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "CLIFFHANGER!"); v1 *= 10 ** (1.5 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (CLIFFHANGER! is spoken into the biggest blow: a little louder than the rest)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0)
v0 = v; LV_ = np.zeros(N)                           # no shout is the loudest place of the film: where 0.4 s of the finished voice go over -13.6 LUFS they step back, slowly (measured after the limiter, a few rounds)
for _ in range(8):
    y_ = to_lufs(limiter(to_lufs(v0 * 10 ** (LV_ / 20), -16.0), -6.0, 0.003, 0.08, 0.003), -16.0); m_ = momentary(np.pad(y_, ((0, 0), (ns(.2), ns(.2)))), .01)[:int(N / SR * 100)]; LV_ += .8 * ndimage.gaussian_filter1d(ndimage.minimum_filter1d(np.interp(TIME, np.arange(len(m_)) * .01, np.minimum(0, -13.6 - m_)), ns(.10)), ns(.06))
v = to_lufs(v0 * 10 ** (LV_ / 20), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 11.0, 12.0; HITS = list(BLOWS); HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((CLONK, 4), (HOLE, 3), (BLIND, 1), (IN3, 1), (EDGE, 4))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1.2), (SH[3] - .5, 1.0), (SH[3], 1.4), (STILL, 1.8), (SH[4], 1.2), (SH[5], 1.6), (SH[6] - .5, 2.0), (SH[6], 1.8), (SH[8] - .5, 1.8), (SH[8], .5), (BLIND, .5), (OFFENDED, .2), (SH[10] - .5, .2), (SH[10], .5), (SH[11], 1.0), (SH[12], .6), (IN3, 1.2), (SH[13], .5), (SH[14], 1.0), (EDGE, 1.7), (SH[16] - .5, 1.7), (SH[16], .7), (SH[17], 1.5), (TOTAL, 1.2)])      # three A.M., the brain hall and the cliff are wide; the laboratory is dry, the held beat bone dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != CLONK else [-.03, -.008, .10, .145], [0, 7, 7, 0] if f != CLONK else [0, 12, 12, 0]))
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
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the edge of the cliff is the biggest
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
chk("length 1171200 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Just' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the clonk", CLONK), ("the hole", HOLE), ("the blind", BLIND), ("CLACK", IN3), ("the edge", EDGE))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (a gate {top(b3, GATES[2][0]):.1f}, it stops {top(b3, STOP + 1):.1f}, off again {top(b3, WHIP):.1f}, END {top(b3, END):.1f}, MIDDLE {top(b3, MIDDLE):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("CLIFFHANGER! is the biggest blow of the film (bed, >= .8 dB over all others)", bl["the edge"] >= max(q for k_, q in bl.items() if k_ != "the edge") + .8 and int(np.argmax(b3)) in range(EDGE - 2, EDGE + 5), f"{bl['the edge']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def pulse(name, a_, b_e, beat):                      # how regular the music is: likeness of its attacks with themselves one and two beats later (1 = a clock)
    e = flux(SC[name][:, np.arange(ns(F(a_)), ns(F(b_e))) % N]); e = ndimage.gaussian_filter1d(e, 1.2); e = e - e.mean(); out = []
    for k in (1, 2): L_ = int(round(F(beat * k) * 200)); out.append(max([float((e[:-l] * e[l:]).sum() / np.sqrt((e[:-l] ** 2).sum() * (e[l:] ** 2).sum() + EPS)) for l in range(L_ - 1, L_ + 2) if 0 < l < len(e) - 20] or [0]))
    return max(out)
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in (("beaver on the TV", "tile"), ("he looks after", "bean"), ("eyelid twitches", "beav"), ("foreman", "beav"), ("SNAP", "beav"), ("scientist: innocent", "sci"), ("crooked tile sits", "crook"), ("a nudge", "crook"), ("the END", "bean"), ("switches it off", "tile"), ("TV clicks on", "tile"), ("tile slips", "tile"), ("and falls", "tile"), ("eyes pop open", "bean")) if t_ in nm), None)
    if re.match(r"tile \d clicks in by itself", nm): w = f"pic{next((q['who'] for q in MV['clicks'] if q['f'] == f), 2)}"
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1 or (w == "bean" and "looks after" in nm): continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 10 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- THE ONE JOKE: the melody that never gets its last note
def pc_db(x, m, w=.4): z = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 18)) ** 2; f_ = np.fft.rfftfreq(1 << 18, 1 / SR); q = (f_ > I.m2f(m - w)) & (f_ < I.m2f(m + w)); return float(10 * np.log10(z[q].max() + EPS))
AL, DUE = score.ALMOST, score.DUE; chk("the tune: eleven notes, the last one is the leading note, the home note after it is missing", AL[-1][1] == D5 - 1 and AL[-1][0] < DUE and D5 == 74, [q[1] for q in AL])
seg_ = lambda n_, a_, b_e: SC[n_][:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0); heardn = lambda n_, a_, b_e, m, others: pc_db(seg_(n_, a_, b_e), m) - max(pc_db(seg_(n_, a_, b_e), q) for q in others)
cl_ = STM["calm"]; hc = [heardn("calm", cl_(q), min(cl_(q) + 5.5, TOTAL), m, [m - 1, m + 1]) for q, m, _ in AL]; chk("the last laugh: all eleven notes are really there (each >= 9 dB over the semitones beside it)", min(hc) >= 9, np.round(hc).tolist())
gap_ = [round(cl_(AL[k + 1][0]) - cl_(AL[k][0]), 2) for k in range(len(AL) - 1)]; hl = (STM["hook"](DUE) - STM["hook"](4)) / 15; ch_ = (cl_(DUE) - cl_(4)) / 15; chk("... slowly: half the speed of the hook", 1.7 < ch_ / hl < 2.3, f"a sixteenth lasts {hl:.2f} frames in the hook, {ch_:.2f} at the end; distances {gap_}")
ck_ = name_("CLONK")[0]; on_ = int(np.argmax(np.abs(ck_[2]) > .1)); ft = domf(np.pad(ck_[2], (0, SR)), .5, .5, 400, 800); err = abs(cl_(DUE) - TOTAL) * SPF
chk("THE LOOP RESOLVES THE TUNE: the home note is due exactly on frame 732 = frame 0 (0 samples off), and there the CLONK sounds on it (D5, 587 Hz, within 15 cents, starts within 2 ms)", err < 1 and ck_[0] == 0 and abs(1200 * np.log2(ft / I.m2f(D5))) < 15 and on_ < ns(.002), f"{err:.1f} samples; {ft:.1f} Hz ({1200 * np.log2(ft / I.m2f(D5)):+.0f} cents); {1000 * on_ / SR:.1f} ms")
hB = [[pc_db(B[:, ns(F(STM[n_](q))):ns(F(min(e_, STM[n_](q) + max(5.0, 1.8 * (STM[n_](q + 1) - STM[n_](q))))))].mean(0), m) - max(pc_db(B[:, ns(F(STM[n_](q))):ns(F(min(e_, STM[n_](q) + max(5.0, 1.8 * (STM[n_](q + 1) - STM[n_](q))))))].mean(0), m + d_, .3) for d_ in (-1, 1)) for q, m, l_ in AL if (l_ == 2 or n_ == "calm") and SH[s0_] <= STM[n_](q) < e_] for n_, s0_, e_ in (("hook", 1, SH[3]), ("race", 14, ENTER), ("calm", 17, TOTAL))]
chk("... and the tune is really heard in the finished bed, under voice and effects (its long notes in both races, all of it at the end: each stands >= 3 dB over the semitones beside it)", min(min(q) for q in hB) >= 3, [np.round(q).tolist() for q in hB])
lastn = cl_(18); x_ = seg_("calm", lastn, TOTAL - .3); dl = pc_db(x_, 73) - pc_db(x_, 74); chk("... and nothing gives it away before: the last note of the film is C sharp, no D beside it (>= 15 dB less)", dl >= 15, f"{dl:.0f} dB")
b_ = seg_("back", IN1, IN2 - .1), seg_("back", IN2, IN3 - .1); cw = [domf(np.pad(name_(t_)[0][2], (0, SR)), .4, .2, 400, 800) for t_ in ("clack: E", "clack: C sharp", "CLACK!")]; cc = [1200 * np.log2(a_ / I.m2f(m)) for a_, m in zip(cw, (76, 73, 74))]
chk("clack, clack, CLACK = the last three notes: E, C sharp, D (measured, within 25 cents): finished, once in the film", max(np.abs(cc)) < 25 and abs(STM["back"](DUE) - IN3) < .01, f"{np.round(cw).tolist()} Hz")
gp = np.diff([f for f, _ in GATES if 6 < f < SUNDROP + 2]).mean(), (SH[6] - WHIP) / 5, np.diff([f for f, _ in GATES if SH[14] <= f < EDGE]).mean(); chk("the races: the second race is not slower than the first, the last one is faster (frames from gate to gate)", gp[1] < gp[0] + .6 and gp[2] < gp[0], np.round(gp, 2).tolist())
dn = [abs(STM["hook"](q) - f) for q, (f, _) in zip((4, 7, 10, 13, 16), GATES)] + [abs(STM["race"](q) - f) for q, f in zip((7, 10, 13, 16), [f for f, _ in GATES if SH[14] <= f < EDGE][-4:])]; chk("every gate = a new chord and a long note of the tune (within 1 frame)", max(dn) <= 1, f"worst {max(dn):.2f} frames")
pl_ = pulse("hook", 1, SH[3] - 1, (STM["hook"](DUE) - STM["hook"](4)) / 15 * 2), pulse("race", SH[14], ENTER - 1, (STM["race"](16) - STM["race"](7)) / 9 * 2); chk("the plates of the track run like clockwork (likeness of the attacks with themselves > .3)", min(pl_) > .3 or bool(JIT), np.round(pl_, 2).tolist())
hc0 = B[:, :ns(F(6))].mean(0); X_ = np.abs(np.fft.rfft(hc0 * np.hanning(len(hc0) * 2)[len(hc0):], 1 << 18)) ** 2; f_ = np.fft.rfftfreq(1 << 18, 1 / SR); cv_ = np.zeros(12); q_ = (f_ > 120) & (f_ < 2500); np.add.at(cv_, np.round(12 * np.log2(f_[q_] / 440) + 69).astype(int) % 12, X_[q_]); cv_ /= cv_.sum(); chk("... and it is still the home note under the voice: in the finished bed D is the strongest note of the first 6 frames (> 45 % of it)", cv_[2] > .45 and int(cv_.argmax()) == 2, f"D {100 * cv_[2]:.0f} %")
# --- the scenes
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))]); fl_ = lambda n_, a_, b_e: float(flux(SC[n_][:, ns(F(a_)):ns(F(b_e))]).mean()); a_, b_ = fl_("hook", 20, 55), fl_("still", STILL + 3, SH[4] - 1); chk("three A.M.: tired stillness (the music >= 8 dB softer than the race, less than a third of its attacks), but not a hole (bed > -48 dB)", fine_(tot, STILL + 6, SH[4]) < fine_(tot, 10, 55) - 8 and b_ < a_ / 3 and fine_(b1, STILL + 6, SH[4]) > -48, f"{fine_(tot, 10, 55):.1f} -> {fine_(tot, STILL + 6, SH[4]):.1f} dB; {a_:.1f} -> {b_:.1f}; bed {fine_(b1, STILL + 6, SH[4]):.1f} dB")
w0, w1_ = (share_db(SC["weird"][:, ns(F(a_)):ns(F(b_e))].mean(0), 800, 20000) for a_, b_e in ((SH[5], CLOUD + 3), (DIVE, SH[6]))); chk("NOW THE WEIRD PART: the music sinks into the dark cloud (what is over 800 Hz falls by >= 12 dB)", w1_ < w0 - 12, f"{w0:.0f} -> {w1_:.0f} dB; middle frequency {cenf(SC['weird'], SH[5], CLOUD + 3):.0f} -> {cenf(SC['weird'], DIVE, SH[6]):.0f} Hz")
hx_ = seg_("hall", HOLE + 2, SH[8] - 2); ho = [min(pc_db(hx_, m - 5), pc_db(hx_, m + 4)) - pc_db(hx_, m) for m in (D5 - 12, D5, D5 + 12)]; chk("the brain hall: a warm chord with an audible HOLE: the home note D is missing in the middle (>= 20 dB under the notes below and above it)", min(ho[:2]) >= 20, f"{np.round(ho).tolist()} dB")
ts_ = [domf(np.pad(s_[2], (0, SR)), .4, .25, 500, 1100) for s_ in SY if re.match(r"tile \d clicks", s_[1])]; tl_ = domf(np.pad(name_("STOPPED: the scale hangs")[0][2], (0, SR)), .4, .25, 500, 1200); sc_ = 12 * np.log2(np.array(ts_) / I.m2f(D5)); chk("the little tasks: the tiles climb a D major scale and it stops on the leading note C sharp (measured)", len(ts_) == len(CLICKS) and all(b_ > a_ for a_, b_ in zip(ts_, ts_[1:])) and np.abs(sc_ - np.array([0, 2, 4, 5, 7, 9][:len(sc_)])).max() < .4 and abs((12 * np.log2(tl_ / I.m2f(73)) + 6) % 12 - 6) < .4, f"{np.round(ts_).tolist()} Hz, then {tl_:.0f} Hz")
ru_ = G.rubber(rng(5), 43, .5); chk("the blind stops like rubber: deep and round (> -3 dB of it under 300 Hz, nothing wet: over 2500 Hz < -25 dB)", low_db(ru_, 300) > -3 and share_db(ru_, 2500, 20000) < -25, f"{low_db(ru_, 300):.1f} dB, {share_db(ru_, 2500, 20000):.0f} dB")
H0_, H1_ = STARE + 6.2, SH[10] - .5; hm, hs, hq = fine_(tot, H0_, H1_), rms((DRYSFX * g_)[:, ns(F(H0_)):ns(F(H1_))]), fine_(b1, H0_, H1_); chk("the held beat after STOPPED: only the room is left (music and effects < -60 dB), not a hole (room > -52 dB)", hm < -60 and hs < -60 and hq > -52, f"room {hq:.1f} dB; music {hm:.0f}, effects {hs:.0f} dB; {1000 * F(H1_ - H0_):.0f} ms, {1000 * F(H1_ - max(H0_, WE['halfway'])):.0f} ms of it without a word")
def parts(n_, a_, b_e): s_ = SC[n_].mean(0)[ns(F(a_)):ns(F(b_e))]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); f_ = np.fft.rfftfreq(1 << 17, 1 / SR); lv_ = np.array([z[(f_ > I.m2f(m - .3)) & (f_ < I.m2f(m + .3))].max() for m in range(31, 105)]); return int((lv_ > lv_.max() * 10 ** (-30 / 20)).sum())
def chroma(n_, a_, b_e): s_ = seg_(n_, a_, b_e); X = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 18)) ** 2; fq = np.fft.rfftfreq(1 << 18, 1 / SR); q_ = (fq > 100) & (fq < 1500); cv_ = np.zeros(12); np.add.at(cv_, np.round(12 * np.log2(fq[q_] / 440) + 69).astype(int) % 12, X[q_]); return cv_ / cv_.sum()
hD = chroma("home", IN3 + 1, IN3 + 9); chk("finished: a full, bright D major (>= 90 % of it D, F sharp, A; >= 20 sounding notes)", hD[[2, 6, 9]].sum() > .9 and parts("home", IN3, IN3 + 9) >= 20, f"{100 * hD[[2, 6, 9]].sum():.0f} %, {parts('home', IN3, IN3 + 9)} notes")
def fall_(x): return [domf(np.pad(x, (0, SR)), k * len(x) / SR * SPF ** 0 * 30, .05, 150, 1500) for k in (.1, .45, .8)]
bk = fall_(name_("THE BRAKES")[0][2]); bm = [cenf(SC["brake"], ENTER + (EDGE - ENTER) * k, ENTER + (EDGE - ENTER) * (k + .3)) for k in (0, .35, .65)]; chk("CLIFFHANGER!: the brakes and the whole chord slide down into the impact (measured)", bk[0] > bk[1] > bk[2] and bm[0] > bm[1] > bm[2], f"{np.round(bk).tolist()} Hz; chord {np.round(bm).tolist()} Hz")
bo_ = name_("CLIFFHANGER!: the track")[0]; chk("... deep and wide: most of the impact lies under 250 Hz (> -1.5 dB) and lasts (90 % of it takes > .2 s)", low_db(bo_[2], 250) > -1.5 and float(np.searchsorted(np.cumsum(bo_[2] ** 2) / np.sum(bo_[2] ** 2), .9)) / SR > .2, f"{low_db(bo_[2], 250):.1f} dB, {float(np.searchsorted(np.cumsum(bo_[2] ** 2) / np.sum(bo_[2] ** 2), .9)) / SR:.2f} s")
hg = chroma("hang", NEXT + 12, SH[16] - 3); chk("... and one chord that hangs: the leading note is in it, home is not its floor (A and C sharp > D)", hg[9] > hg[2] and hg[1] > .03, f"A {100 * hg[9]:.0f} %, C sharp {100 * hg[1]:.0f} %, D {100 * hg[2]:.0f} %")
rd, gn = chroma("red", END + 1, REW - 1), chroma("green", MIDDLE + 4, SH[17] - 1); chk("END = unresolved (the tritone G - C sharp, no D major), MIDDLE! = a soft D major (>= 85 % D, F sharp, A)", rd[[7, 1]].sum() > .4 and rd[[2, 6, 9]].sum() < .3 and gn[[2, 6, 9]].sum() > .85, f"END: G + C sharp {100 * rd[[7, 1]].sum():.0f} %, D major {100 * rd[[2, 6, 9]].sum():.0f} %; MIDDLE: D major {100 * gn[[2, 6, 9]].sum():.0f} %")
# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"tile": [G.tile(rng(900 + k), m) for k, m in enumerate((69, 74, 79))], "clonk": [G.clonk(rng(905))], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.7, .8, 1.1))], "boom": [G.boom(rng(920), 1.2, 38)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940), .2, .9, (24, 36)), 350), low_db(G.tunedcreak(rng(945), 62, .3, (13, 26)), 150), low_db(G.brake(rng(946), .3, 83, 60), 150)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.6, .7, .8, .9))]
def flat(x): X = np.convolve(np.abs(np.fft.rfft(x)) ** 2, np.ones(800) / 800, "same"); f_ = np.fft.rfftfreq(len(x), 1 / SR); s_ = 10 * np.log10(X[(f_ > 250) & (f_ < 2500)] + EPS); f_ = f_[(f_ > 250) & (f_ < 2500)]; return float((s_ - np.polyval(np.polyfit(np.log2(f_), s_, 3), np.log2(f_))).max())
wd = flat(WINDS.mean(0)); bt = [];
for x in (G.boom(rng(5), 1.2, 38), I.warmpad(38, rng(5), .6), I.sbass(45, rng(5), .2)): bt.append(share_db(x, 1200, 20000))
chk("nothing like a shot, a whip or a body: tiles and wood have a note and a soft edge (over 2.5 kHz < -14 dB), booms and basses have no buzz (over 1.2 kHz < -18 dB), creaks and brakes have no bass (< -20 dB), puffs neither (< -20 dB under 150 Hz); the wind has no whistling band (no peak > 4 dB over its smooth spectrum)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and wd < 4, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f} dB; wind {wd:.1f} dB")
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
need |= NAMEDF | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])} | {("tile click", q["f"]) for q in MV["clicks"]}; need = {q for q in need if not STARE + 5 <= q[1] < SH[10] or q[1] == STARE}      # (every named frame of the picture; the held beat has its own check above)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a small dry knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones, TV themes, start sounds and our last films (intervals in semitones, any key): longest shared run
KNOWN = {k_: np.diff([int(x) for x in s.split()]).tolist() for k_, s in KNOWN.items()}
IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("Just", "STOPPED", "BACK", "CLIFFHANGER!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, STILL, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
