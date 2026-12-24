# Sound for "Watched" (EASY UNTIL SOMEONE WATCHES), Bean Stories: 812 frames @ 30 fps, 1299200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times AND PLACES come LIVE from the picture on every build: `node out/watched/cues.mjs` (beats, events, cuts, the sway of the tower ...) + moves.mjs (feet, blinks, heads, falling boxes, and the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   THE TOWER IS A CHORD: twelve boxes = twelve tuned wooden blocks (score.TOWER, F six-nine). Calm = a clean chord. Nervous = at every swing the boxes knock one after the other, the chord climbs and gets more and more dissonant (it follows the picture's own nerve curve).
#   THE TOSS = the hook: the twelve boxes go up as one quick sweep and come home as twelve quick notes, bottom first: the chord builds itself.   THE SHY BOX = one box creeps out of the tower, higher and higher ... nothing ... and slides home: click, phew.
#   THE BAND plays by itself until someone WATCHES: then it breaks off in the middle of a bar: one seat lamp, one dry tap.   THE PIGEON = always the same one dry foot tap, nothing else.
#   HUMAN = blinking and smiling are switches (tk ... tk, ting / tunk).   WEIRD PART = the roof slides shut; the lamps are a rising row of bells.
#   THE STUDY = low wooden blocks jump aside one by one, short and dull; WORSE! = a flat stamp with a note that hangs down, BETTER! = a shining stamp.   THE WHEEL = a wheel as big as a table lands, the floor tips.
#   TOO MUCH = thought cubes on a rising scale, the roof lifts, a breath of nothing ... and THE BIGGEST CRASH OF THE FILM: wooden boxes, round and funny, not hard; the last cube sits down on the pigeon: pf, tap.
#   THE LAST LAUGH = tiny feet that leave, one soft chord, the boxes hop home as the clean chord; the light: a full circus; a thousand small heads turn in ONE movement (one whoosh, one click); the tower leans; the boxes fall in rhythm into frame 0.
#   NOTHING HERE MAY SOUND LIKE A BODY OR A VOICE: no low rough noise, no bubbles, nothing wet; the tuba of the band is a steady round tone without buzz (checked); the breath of relief is a chord.
# REBUILD: nice -n 5 python3 projects/watched-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (851 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal, phase)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/watched-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/watched/cues.mjs")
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
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "i", "x", "to", "k", "leg") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "stroll", "bird", "nerves", "walk", "human", "roof", "study", "cockpit", "thoughts", "collapse", "ending", "laugh", "shyBox"): c[k] = mv(c[k])
        m = {k: (v if k == "xs" else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/watched-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (812, 1299200, 64, 48000)
R = np.random.default_rng(20281231); r_ = lambda: rng(int(R.integers(1 << 30)))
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
    for h in HUSH:                                    # nothing rings on into the two silences
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    assert len(x) and np.isfinite(x).all() and np.abs(x).max() > 0, f"empty or broken sound: {name} at {f}"
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
def moving(x, f, path, g, name, how="start"):      # a sound that travels: path = pan (-.8 .. .8), sampled evenly over its length; two halves, one for each loudspeaker
    p = np.interp(np.linspace(0, 1, len(x)), np.linspace(0, 1, len(path)), np.clip(path, -.8, .8)); th = (p + 1) * np.pi / 4; q = np.abs(x).max()
    for side, y in ((-1, x * np.cos(th)), (1, x * np.sin(th))): S(y, f, g * np.abs(y).max() / q, side, name if side < 0 else "", how); TRAVEL.append(len(SY) - 1)
B_ = lambda k: BT[k]; LAST, SPIN, SEAT, EYES, LOOK, WOB, HUMAN, LID, SHUT, SIGN, GAZE, FEET, WORSE, PARADE, NOTICE, BETTER, AUTO, ALARM, WGO, WHEEL, BUMP, TIP, BOOM, BUB, TELL, TURN, LEAVE, SEATOFF, OFF, RISE, BREATHE, PERFECT, FULL, HEADS_, HEADE, GULP, OVER = (BT[k] for k in
    ("last", "spin", "seat", "eyes", "look", "wob", "human", "lid", "lidShut", "sign", "gaze", "feet", "worse", "parade", "notice", "better", "auto", "alarm", "wheelGo", "wheel", "bump", "tip", "boom", "bubble", "tell", "turn", "leave", "seatOff", "labelsOff", "rise", "breathe", "perfect", "full", "heads", "headsEnd", "gulp", "over"))
EV, CUTS, XS, TRAVEL = C["events"], C["cuts"], MV["xs"], []; SH = {q["id"]: q["a"] for q in C["shots"]}; ev = lambda i: [q["f"] % TOTAL for q in EV if q["id"] == i]; HK0 = C["laugh"]["hookStarts"]
STRIKE = LAST + .5                                 # (the last box is heard half a frame after it is seen: just behind the first word)
BIG = [LAST, HUMAN, SHUT, WORSE, BETTER, WHEEL, BOOM, HEADE]      # the big blows
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [SEAT, FULL, HEADS_]                                  # nothing rings on into the pigeon's stare, nor into the light of the last laugh
WET = make_ir(.55, 611, hf=1.5); HALL = make_ir(2.0, 623, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .4 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def air(d, lo, hi, a=.3): t = tt(d); return fades(bp(colored(len(t), r_(), .4), lo, hi, 1) * np.interp(t / d, [0, a, 1], [.55, 1, 0]) ** 1.3, .004, .03)
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
cut_ = lambda q: sum(c <= q for c in CUTS)
WRONG = (1.5, -1.4, .45, -.45, .5, -.4, 1, -.9, 1, -.9, .45, -.45)      # how each box goes wrong when he is nervous (semitones): two and two rub against each other
BOX = lambda i, n=0.0, d=.45: nrm(I.woodbox(score.TOWER[i] + n * (7 + WRONG[i]), r_(), d))      # one box of the tower
TW = lambda n, step=.62, sd=3, up=True: G.towerchord(score.TOWER, WRONG, n, F(step), sd, up)      # the whole tower, from the cap upward (it follows the cap .62 frames later per box, like the picture)
BIRD = lambda: add(nrm(I.woodblock(80, rng(45), .09)), .45 * nrm(I.woodblock(68, rng(46), .10)), .25 * nrm(G.tick(rng(47), 2400, .0012)))      # THE PIGEON: always the same one dry foot tap
STEP = lambda k=0: add(nrm(I.woodblock(62 + 3 * (k % 2), r_(), .1)), .5 * THUMP(175, 80, .14, .03))      # a shoe on the ring
# ---- THE HOOK: the boxes fall in rhythm through the seam; the last one lands: the chord is complete; he does not even look
bx = C["hook"]["boxLands"]
for i, f in enumerate(bx[:-1]): S(add(BOX(i), .25 * THUMP(170, 80, .12, .03)), f, .14 + .014 * i, .25 * (-1) ** i, "twelve boxes fall in rhythm: tok, tok, tok ..." if i == 0 else f"box {i + 1} lands")
S(add(1.5 * THUMP(150, 50, .40, .10), 1.0 * BOX(11), .8 * nrm(G.block(r_(), 0)), .5 * nrm(I.taiko(r_(), 41, .7, .6)), .5 * BOX(4), .25 * nrm(ting(101, .5))), STRIKE, 1.0, .1, "THE LAST BOX lands on the tower: TOK! the chord is complete"); echo(nrm(I.woodbox(65, r_())), STRIKE, .12)
S(TW(0, .62, 5, False), LAST + 3, .24, 0, "the tower nods and settles: a clean wooden chord", "start")
S(add(pip(2900), .7 * nrm(I.woodblock(96, r_())), .4 * nrm(I.pizz(89, r_(), .15))), BT["blink"], .20, px("bean", BT["blink"]), "a bored blink: tk")
# ---- THE TOSS: one small hop and the whole tower opens in the air: up it goes, a little air ... and home it comes, bottom first: twelve wooden notes build the chord. The hook: it has to be a delight (the band steps back for it)
TO = C["hook"]["toss"]; TL = TO["boxLands"]; f = TO["takeOff"]
y = np.zeros(ns(F(4.4) + .30)); [G.put(y, (.55 + .04 * i) * nrm(add(nrm(I.woodbox(m + 12, r_(), .22)), .5 * nrm(I.xylo(m + 12, r_())[:ns(.2)]))), F(.36 * i)) for i, m in enumerate(score.TOWER)]
S(add(y, .45 * THUMP(170, 85, .12, .03)), f, .34, px("bean", f), "THE TOSS: up they go, all twelve: trrrrip", "start"); woosh(f + 3, f, TO["beanLands"], .20, 700, 3600, px("bean", f + 3), "the tower opens in the air: fffuit")
S(add(THUMP(170, 75, .2, .04), .5 * nrm(I.woodblock(74, r_()))), TO["beanLands"], .22, px("bean", TO["beanLands"]), "his feet are back first: tup")
for i, f in enumerate(TL): S(add(BOX(i, 0, .55 if i < 11 else .8), (.45 + .03 * i) * nrm(I.xylo(score.TOWER[i] + 12, r_())), .25 * nrm(G.tok(r_(), i - 4)), *((.8 * THUMP(160, 62, .25, .06), .5 * BOX(4, 0, .8), .5 * BOX(8, 0, .8)) if i == 11 else ())), f, .30 + .015 * i if i < 11 else .62, .30 * (-1) ** i * (1 - i / 11), "and home, bottom first: twelve wooden notes build the chord: tktktktktk" if i == 0 else "the twelfth box: TOK, the chord stands" if i == 11 else f"tossed box {i + 1} is home")
S(add(nrm(I.glock(101, r_(), .5)), .8 * nrm(I.pizz(77, r_(), .3)), .5 * nrm(I.toypiano(89, r_(), .4))), TO["smile"], .26, px("bean", TO["smile"]), "a small smile: ting")
S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), C["hook"]["textOut"], .2, .3, "the hook text leaves")
# ---- Easy!: steps, a spin, the boxes follow a moment later
woosh((SPIN + BT["spinEnd"]) / 2, SPIN - 1, BT["spinEnd"] + 1, .22, 500, 2600, px("bean", SPIN + 3), "one spin: fffuit")
# ---- a pigeon hops down the empty benches
S(BIRD(), BT["birdGo"], .20, .55, "something moves on the empty benches: tap")
for k, f in enumerate(C["bird"]["hops"]): S(BIRD(), f, .18 + .025 * k, .55, "tiny dry feet, row by row: tap" if k == 0 else "tap")
# ---- the events of the picture, by name
MISS = []
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i in ("LASTBOX", "TOSS", "TOSSLANDS"): continue      # (played above)
    elif i == "spinlands": S(add(.8 * THUMP(165, 68, .22, .05), nrm(STEP())), f, .44, px("bean", f), "he lands: tup"); S(TW(0, .5, 6), BT["spinEnd"] + 1, .24, px("bean", f), "the boxes follow a moment later: tokatokatok", "start")
    elif i == "BIRDSITS": S(add(BIRD(), .5 * nrm(I.woodbox(58, r_(), .2)), .4 * THUMP(160, 80, .12, .03)), f, .34, .55, "it sits down like a cube: tup")
    elif i == "SEATLIGHT": S(add(nrm(G.gear(r_(), .8)), .8 * nrm(I.woodblock(60, r_())), .5 * nrm(I.vibes(72, r_(), .7, .4)), .4 * nrm(I.glass(79, r_(), .4, .02))), f, .42, px("bird", f) or .5, "ONE seat lamp: klack")
    elif i == "HESEES": S(add(nrm(I.pizz(70, r_(), .3)), nrm(I.pizz(76, r_(), .3)), .6 * nrm(I.vibes(82, r_(), .6)), .6 * nrm(I.woodblock(74, r_())), .5 * THUMP(150, 70, .2, .05)), f, .50, px("bean", f), "he sees it: PLINK")
    elif i == "HUMAN":
        S(add(1.3 * THUMP(145, 52, .4, .09), nrm(G.block(r_(), -4)), .6 * nrm(I.taiko(r_(), 42, .7)), .6 * nrm(I.toypiano(61, r_(), .5)), .6 * nrm(I.toypiano(66, r_(), .5)), .5 * nrm(I.toypiano(72, r_(), .5))), f, .60, 0, "HUMAN!: everything stops working at once: BONK")
    elif i == "LIDSHUT":
        S(add(1.5 * THUMP(128, 45, .55, .13), .8 * nrm(G.crate(r_(), .8)), .6 * nrm(I.taiko(r_(), 38, .9, .6)), .5 * nrm(I.marimba(47, r_(), .6)), .3 * nrm(I.glass(83, r_(), .4, .02))), f, .80, 0, "the roof is shut: DOMM"); echo(nrm(lp(G.crate(r_(), .8), 900)), f, .16, .9)
    elif i == "SIGNFLIP": S(add(nrm(G.block(r_(), -2)), .8 * THUMP(150, 60, .28, .06), .5 * nrm(G.flap(r_(), .10, 500, 3000)), .5 * nrm(I.toypiano(79, r_(), .4)), .4 * nrm(I.toypiano(74, r_(), .4))), f, .50, 0, "LOOK AT YOUR FEET: the board flips: KLAPP")
    elif i == "WORSE":                                # a flat stamp: no ring, a note that hangs down
        d = .42; u = np.linspace(0, 1, ns(d)); S(add(1.5 * THUMP(150, 55, .28, .07), .9 * nrm(lp(G.crate(r_(), .95), 1500)), .55 * nrm(I.bend(63 - 2.6 * u ** 1.5, r_(), "clar") * np.exp(-tt(d) / .16)), .45 * nrm(I.bend(62 - 2.6 * u ** 1.5, r_(), "clar") * np.exp(-tt(d) / .16)), .5 * nrm(I.marimba(47, r_(), .4))), f, .75, 0, "WORSE!: a flat stamp: PLOMP")
    elif i == "BETTER":                               # a shining stamp
        y = np.zeros(ns(.9)); [G.put(y, (.95 ** k) * nrm(I.celesta(m, r_(), .5)), .035 * k) for k, m in enumerate((84, 88, 91, 96, 100, 103))]      # it sparkles
        S(add(at(.6 * nrm(y), F(1)), 1.4 * THUMP(155, 54, .35, .08), .8 * nrm(G.block(r_(), 3)), .5 * nrm(I.taiko(r_(), 43, .7, .7)), .7 * nrm(ting(96, .9)), .5 * nrm(I.glock(103, r_(), .8)), .5 * nrm(I.toypiano(84, r_(), .6))), f, .85, 0, "BETTER!: a shining stamp: TSCHING")
    elif i == "AUTOPILOT": S(add(nrm(ting(93, .8)), .6 * nrm(I.vibes(81, r_(), .8)), .5 * nrm(I.woodblock(77, r_()))), f, .30, 0, "the sign AUTOPILOT lights up: pling")
    elif i == "WHEEL":
        S(add(1.5 * THUMP(135, 46, .5, .12), .9 * nrm(G.crate(r_(), .9)), .6 * nrm(I.taiko(r_(), 39, .9, .7)), .5 * nrm(G.boing(r_(), .5, 57, 6)), .4 * nrm(I.marimba(50, r_(), .5))), f, .90, 0, "the WHEEL!: a wheel as big as a table lands by itself: BADONG"); echo(nrm(lp(G.crate(r_(), .9), 1200)), f, .14, .6)
    elif i == "ROOFBUMP": S(add(1.2 * THUMP(150, 58, .3, .07), .8 * nrm(G.block(r_(), -6)), .5 * nrm(G.puff(r_(), .8)), .5 * nrm(G.tunedcreak(r_(), 62, F(5), (15, 24)))), f, .60, 0, "the thoughts lift the roof: BUMP, krrk")
    elif i == "COLLAPSE":                             # THE BIGGEST CRASH: big hollow boxes, a round drum, a spring: soft and funny, no crack in it
        S(add(1.6 * THUMP(125, 42, .6, .15), 1.0 * nrm(lp(G.crate(r_(), .75), 2600)), .8 * nrm(lp(G.crate(r_(), 1.0), 2600)), .8 * nrm(I.taiko(r_(), 38, .9, .4)), .45 * nrm(G.boing(r_(), .6, 55, 9))), f, 1.25, 0, "TOO MUCH!: THE BIGGEST CRASH: everything comes down: RUMMS"); echo(nrm(lp(G.crate(r_(), .75), 900)), f, .24, .9)
    elif i == "happened": S(add(nrm(I.marimba(77, r_(), .3)), .5 * nrm(G.tok(r_(), 5)), .4 * nrm(I.toypiano(84, r_(), .4))), f, .32, 0, "the bubble nods on 'happened'")
    elif i == "ALLHEADS":                             # ONE movement: one big soft whoosh, one click
        for sd, p in ((1, -.75), (2, .75)): woosh(f + 1, f - 1, HEADE + 5, .55, 380, 2300, p, "a thousand heads turn in ONE movement: FFFUP" if sd == 1 else "")
        for p in (-.6, .6): S(G.clatter(r_()), HEADE, .30, p, "... klack" if p < 0 else "")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the pigeon only stares; it always makes the same sound
for f, g in ((EYES, .60), *((f, .42 if f < SH[17] else .28) for f in MV["birdBlinks"]), (C["bird"]["headTilt"][0], .42), (TURN, .42), (LEAVE, .36), *((q["f"], .30 - .07 * k) for k, q in enumerate(MV["birdSteps"]))): S(BIRD(), f, g, 0 if EYES <= f < SH[5] else px("bird", f), {EYES: "WATCHES!: ONE dry tap", TURN: "the pigeon turns round: tap", LEAVE: "it leaves: tiny feet"}.get(f, "the pigeon: tap"))
# ---- one eye; the tower begins to sway: the chord of wooden boxes climbs and goes wrong
S(add(pip(1500), .5 * nrm(I.pizz(79, r_(), .2))), C["nerves"]["oneEye"], .26, px("bean", C["nerves"]["oneEye"]), "one eye opens: tk")
SWY = np.array(C["frames"]["swayTop"]); NV = C["frames"]["nerve"]; SWINGS = []; last_ = 0.0
for f in range(1, TOTAL - 1):                         # every time the top of the tower turns back
    if f in CUTS or f + 1 in CUTS: last_ = 0.0; continue
    if C["frames"]["place"][f] == "circus" and (SWY[f] - SWY[f - 1]) * (SWY[f + 1] - SWY[f]) < 0 and abs(SWY[f] - last_) > .10 and f < BT["cubes"] - 1: SWINGS.append(f); last_ = SWY[f]
if not any(abs(f - WOB) <= 1 for f in SWINGS): SWINGS = sorted(SWINGS + [WOB])
for k, f in enumerate(SWINGS):
    if C["shyBox"]["slidesOut"][0] < f <= C["shyBox"]["relief"]: continue      # (while the shy box is out the tower holds its breath)
    n = NV[f]; p = float(np.clip(1.6 * SWY[f] + px("bean", f), -.8, .8)); en = min([c for c in CUTS if c > f] + [TOTAL]); x = TW(n, .62, 20 + k); d = F(4 + 3 * n)
    for j, i in enumerate((2, 6, 10)): x = add(x, (.5 + .4 * n) * nrm(G.tunedcreak(r_(), score.TOWER[i] + n * (7 + WRONG[i]), d, (12, 20 + 5 * n))))
    x = x[:max(ns(F(en - f + 1)), ns(.12))]; S(fades(x, .0006, .04), f, .11 + .05 * n, p, "the tower begins to sway: krrk, a wooden chord" if f == SWINGS[0] else "the tower sways", "start")
# ---- he walks like somebody who has never done it; how does one blink? how does one smile?
BST = [q for q in MV["steps"] if q["w"] == "bean" and not SEAT <= q["f"] < SH[5]]      # (once the lamp is on he only shuffles to a halt behind the barrier, his feet out of sight: silence)
for k, q in enumerate(BST):
    if not taken(q["f"], .5): S(STEP(k) if q["f"] < SH[6] else add(nrm(G.block(r_(), (-3, 2)[k % 2], .7)), .5 * nrm(I.woodbox(score.TOWER[k % 5] + (0, 1)[k % 2], r_(), .2))), q["f"], .22 if q["f"] < SH[6] else .36, scr(q["x"]), "a step" if q["f"] < SH[6] else "a stiff step: tock")
if not taken(C["walk"]["feetCross"]): S(add(nrm(G.block(r_(), 0)), at(nrm(G.block(r_(), -3)), .05)), C["walk"]["feetCross"], .36, px("bean", C["walk"]["feetCross"]), "the feet cross: to-tock")
hu = C["human"]
for f, m, nm in ((hu["blinkLeft"], 1750, "how does one blink? the left eye: tk"), (hu["blinkRight"], 1250, "... the right eye: tk")): S(add(pip(m), .5 * nrm(I.woodblock(86 if m > 1500 else 80, r_()))), f, .34, -.3 if m > 1500 else .3, nm)
for f in hu["smileOn"]: S(add(nrm(I.toypiano(88, r_(), .4)), .7 * nrm(I.toypiano(92, r_(), .4)), .5 * nrm(I.glock(100, r_(), .4)), .4 * nrm(G.gear(r_(), 1.2))), f, .30, 0, "smile on: ting")
for f in hu["smileOff"]: S(add(nrm(I.woodblock(63, r_())), .8 * nrm(I.pizz(58, r_(), .2)), .5 * nrm(G.gear(r_(), .8))), f, .24, 0, "smile off: tunk")
# ---- the roof slides shut, the lamps go on one after the other
a, b_ = C["roof"]["lidSlides"]; S(G.roof(r_(), F(b_ - a) * .97), a, .26, 0, "the roof slides shut: ssshhhh, tk tk tktk", "start")
S(add(nrm(I.pizz(75, r_(), .25)), .7 * nrm(I.woodblock(84, r_()))), C["roof"]["eyebrow"], .22, 0, "one eyebrow: plip")
LMP = C["roof"]["lamps"]
for k, f in enumerate(LMP): S(add(nrm(I.celesta(score.LAMPS[min(k, 23)], r_(), .6)), .5 * nrm(I.glock(score.LAMPS[min(k, 23)], r_(), .6))), f, .13, .75 * np.sin(TAU * k / max(len(LMP), 1)), "the lamps of the ring: a rising row of bells" if k == 0 else f"lamp {k + 1}")
# ---- the shy box: it creeps out of the tower, higher and higher ... nothing moves ... and it slides home: click, phew
SB = C["shyBox"]; a, e_ = SB["slidesOut"]; d = F(e_ - a); m = score.TOWER[2]; t = tt(d); u = t / d
S(add(nrm(I.bend(m + 12 + 5 * u ** 1.3, r_())) * np.interp(u, [0, .15, .9, 1], [.15, .4, 1, 0]) * .45, *(at((.55 + .09 * j) * nrm(add(nrm(I.woodbox(m + 5 * (j / 7) ** 1.3, r_(), .12)), .6 * nrm(G.tok(r_(), -3 + .9 * j)))), d * j / 7.6) for j in range(8)), .35 * nrm(air(d, 500, 2200, .85))), a, .30, px("bean", a), "a shy box creeps out of the tower: krr, krr, krr ...?", "start")
S(add(nrm(I.pizz(84, r_(), .2)), .4 * pip(1700)), SB["eyesUp"], .18, px("bean", SB["eyesUp"]), "only his eyes go up: plip"); S(BIRD(), SB["birdLooks"][0], .26, px("bird", SB["birdLooks"][0]), "the pigeon: tap (it looks at the box)")
f, e_ = SB["slidesBack"]; d = F(e_ - f); u = tt(d) / d
S(add(.6 * nrm(slide(m + 17, m + 9, d, .15, .7)), nrm(air(d, 500, 2400, .3)), *(at((.8 - .1 * j) * nrm(I.woodbox(m + 4 - j, r_(), .12)), d * j / 5) for j in range(5))), f, .26, px("bean", f), "and slides home: ffrrt", "start")
S(add(nrm(lp(G.tok(r_(), 2), 3000)), .4 * nrm(G.gear(r_(), 1.1))), SB["slidesOut"][1], .16, px("bean", SB["slidesOut"][1]), "it stops: tk ... (nothing moves)")
S(add(BOX(2, 0, .3), .8 * nrm(G.tok(r_(), 0)), .4 * nrm(G.gear(r_(), .9))), e_, .30, px("bean", e_), "click"); S(add(nrm(I.vibes(65, r_(), .5)), .8 * nrm(I.vibes(69, r_(), .5)), .6 * nrm(I.vibes(72, r_(), .5)), .5 * nrm(I.pizz(77, r_(), .2))), SB["relief"] + .5, .30, 0, "phew: one soft chord")
# ---- the study
a = SIGN; S(add(nrm(air(F(5), 500, 2600, .6)), .5 * nrm(G.creak(r_(), F(4), 1.1, (16, 26)))), a, .24, 0, "the big board turns: ffrr", "start")
S(add(nrm(slide(84, 70, F(7), .08, .8)), .5 * nrm(I.pizz(72, r_(), .3))), GAZE, .20, 0, "his eyes sink to his shoes: wiuuu", "start"); S(add(nrm(G.block(r_(), 1)), at(.9 * nrm(G.block(r_(), -2)), F(1.7)), .5 * THUMP(160, 70, .2, .05)), FEET, .36, px("p0", FEET), "FEET: tock-tock")
for k, q in enumerate(MV["blocks"]):                  # short, dull, wooden: the blocks jump aside and sit down again
    S(add(nrm(lp(G.tok(r_(), -5 - k % 2), 2600)), .6 * nrm(lp(G.flap(r_(), .05, 400, 1800), 2000))), q["jumps"], .30, scr(q["x"], .8), f"block {k + 1} jumps aside: tp")
    if not taken(q["lands"], 1): S(add(nrm(lp(G.block(r_(), (-3, -5, -2, -6, -4)[k % 5]), 1800)), .7 * nrm(lp(G.crate(r_(), 1.5), 1500)[:ns(.14)]), .4 * THUMP(150, 70, .14, .03)), q["lands"], .40, scr(q["x1"], .8), f"block {k + 1} sits down: tock")
for k, nm in (("worse", "WORSE! pops up"), ("better", "BETTER! pops up")): S(add(nrm(I.pizz(65 if k == "worse" else 77, r_(), .2)), .5 * nrm(G.flap(r_(), .06, 600, 2600))), C["study"][k], .22, 0, nm)
S(add(nrm(I.timp(48, r_(), .5)), .6 * nrm(I.march_snare(r_())), .7 * nrm(I.triangle(r_(), .5)), .6 * nrm(I.toypiano(84, r_(), .4))), PARADE, .34, -.3, "a parade of square balloons: bom, ting"); S(add(nrm(slide(76, 88, F(5), .08, .6)), .8 * nrm(I.glock(88, r_(), .5)), .5 * nrm(I.pizz(76, r_(), .3))), NOTICE, .28, px("p0", NOTICE), "oh! they look up: wiiing", "start")
# ---- the cockpit
S(add(nrm(I.vibes(81, r_(), .4, .3)), .8 * nrm(I.vibes(75, r_(), .5, .3)), .6 * nrm(I.woodblock(70, r_())), .4 * THUMP(150, 70, .2, .05)), ALARM, .34, 0, "the alarm light, soft: ding-dong")
f, e_ = C["cockpit"]["wheelFalls"]; S(nrm(slide(96, 74, F(e_ - f) * .96, .12, 1.6)) * np.linspace(.45, 1, ns(F(e_ - f) * .96)), f, .22, 0, "AUTOPILOT goes out, something falls: wheeee", "start")
f = WHEEL + 4; S(add(nrm(G.tunedcreak(r_(), 60, F(9), (13, 22))), .7 * nrm(G.creak(r_(), F(9), .8, (13, 22)))), f, .30, -.3, "the whole cockpit tilts: krrrrk", "start")
# ---- the thoughts pile up on a rising scale; then everything lets go
CUB = C["thoughts"]["cubesLand"]; CN = [m for m in range(77, 112) if m % 12 in (5, 7, 9, 0, 2)]
for k, f in enumerate(CUB): S(add(nrm(I.woodbox(CN[min(k, len(CN) - 1)], r_(), .25)), .6 * nrm(G.puff(r_(), 1 + .03 * k)), .4 * nrm(I.pizz(CN[min(k, len(CN) - 1)] - 12, r_(), .2))), f, .24, .3 * (-1) ** k, "thought on thought: pop, pop, pop ..." if k == 0 else f"thought {k + 1}")
S(add(nrm(G.creak(r_(), F(7), .75, (12, 26))), .9 * nrm(G.tunedcreak(r_(), 72, F(7), (12, 24))), .5 * nrm(slide(74, 80, F(7), .1, 1.4))), TIP, .34, 0, "the tower lets go: krrrr ...?", "start")
for q in MV["falls"]: S(add(BOX(q["i"], .25), .6 * nrm(lp(G.crate(r_(), 1.25 - .03 * q["i"]), 2400)), .3 * THUMP(150, 66, .18, .04)), q["f"], .44, scr(q["x"], .6), f"box {q['i'] + 1} comes down: tock")
for k, q in enumerate(MV["puffs"][:-1]): S(add(nrm(G.puff(r_(), .8 + .05 * k, .25)), .5 * nrm(I.pizz((89, 86, 82, 79, 77, 74)[k % 6], r_(), .2))), q["f"], .26, scr(q["x"], .6), "the thoughts burst into soft puffs: pf, pf" if k == 0 else "pf")
S(add(BIRD(), .7 * nrm(G.puff(r_())), .4 * nrm(I.toypiano(77, r_(), .3))), MV["puffs"][-1]["f"], .42, scr(MV["puffs"][-1]["x"]), "the last thought sits down on the pigeon: pf, tap")
# ---- the outro
f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .6 * nrm(I.pizz(77, r_(), .25))), f, .30, 0, "the bubble opens: plip"); f = C["tellWin"][0]
S(add(nrm(I.marimba(84, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .28, 0, "TELL ME pops up")
S(add(nrm(I.woodblock(65, r_())), .7 * nrm(G.gear(r_(), .7))), SEATOFF, .24, px("bird", SEATOFF), "the seat lamp goes out: klick"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), OFF, .20, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tok(r_(), 6), f, .16, 0, "the chevron bounces")
# ---- THE LAST LAUGH: tiny feet leave ... he breathes out ... the boxes hop home as the clean chord
y = np.zeros(ns(F(8))); [G.put(y, .7 * nrm(I.pizz(m + 12, r_(), .15)), F(f - RISE)) for f, m in zip(C["ending"]["boxesRise"], score.TOWER)]; S(y, RISE, .13, 0, "twelve boxes hop up: prrrip", "start")
S(add(nrm(I.vibes(65, r_(), .8, .6)), .6 * nrm(I.vibes(72, r_(), .8, .6)), .4 * nrm(I.celesta(84, r_(), .6))), BREATHE, .14, 0, "he breathes out: one soft chord")
for i, f in enumerate(C["ending"]["boxesBack"]): S(BOX(i, 0, .35), f, .15, .2 * (-1) ** i, "and home: the clean chord" if i == 0 else f"box {i + 1} home")
S(add(nrm(G.gear(r_(), .7)), .8 * nrm(I.woodblock(57, r_())), .9 * THUMP(140, 52, .4, .09), .5 * nrm(I.glass(74, r_(), F(6), .1)), .4 * nrm(I.glass(81, r_(), F(6), .12))) * np.exp(-tt(F(6) + .3) / .09)[:ns(F(6) + .3)], FULL, .17, 0, "the light: the circus is FULL: klack, wumm"); [S(add(nrm(I.woodblock(60 + 2 * k, r_())), .5 * nrm(G.gear(r_(), .8 + .06 * k))), FULL + 1.6 * k, .13, .5 * (-1) ** k, "row by row" if k == 1 else "") for k in (1, 2, 3)]
S(add(nrm(I.pizz(72, r_(), .15)), at(.9 * nrm(I.pizz(66, r_(), .2)), .045), .5 * nrm(G.tok(r_(), 3))), GULP + 1, .28, 0, "oh: plip-plop (two plucked strings)")
f, e_ = C["laugh"]["tips"]; d = F(e_ - f + 2); S(add(nrm(G.creak(r_(), d, .8, (12, 27))), nrm(G.tunedcreak(r_(), 60, d, (12, 24))), .8 * nrm(G.tunedcreak(r_(), 66, d, (13, 25))), .5 * nrm(slide(70, 79, d, .1, 1.5))), f, .34, 0, "the tower leans, further and further: krrrrrk", "start")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]; grass = C["frames"]["place"][int(f)] == "study"
    if not taken(f, 1.0): S(add(nrm(I.pizz(65, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), (.3 if grass else .6) * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))), z, .28 + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = [q for q in MV["heads"] if not (HEADS_ - 2 <= q["f"])]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900))), f, .19, float(np.clip(px(w, f) + .5 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is (not under the full march, not in the smile after the toss)
    f = q["f"]
    if not (TL[0] <= f < TO["smile"] + 6 or SEAT < f < SH[5] or SH[9] <= f < SH[11] or SH[14] <= f < SH[15]) and not taken(f, 2.5) and not any(0 <= f - c <= 4 for c in CUTS): S(pip(1500), f, .13, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    if a in (SH[5], SH[6], SH[7]): S(add(nrm(G.block(r_(), -2)), .6 * nrm(G.flap(r_(), .1, 500, 2600))), a, .26, 0, f"cut {a}: a wooden knock")
    else: woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}")
    nc += 1

# ============================ AMBIENCE AND FEET ============================
place = np.array(C["frames"]["place"]); sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.05), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in place]); lid_ = np.array(C["frames"]["lid"]); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
swayw = np.stack([.75 + .25 * np.sin(TAU * 8 * TIME * SR / N + q) for q in (0, .7)])      # the evening air breathes eight times in the whole film, a whole number: it closes over the loop
amb = (noise2(1.0, 120, 900, .0055) + noise2(.8, 900, 3600, .0020)) * swayw * sm(isin("circus") * (1 - .5 * lid_)) + noise2(1.1, 90, 420, .0060) * sm(isin("circus") * lid_) + (noise2(.8, 200, 1500, .0045) + noise2(.6, 1500, 5000, .0022)) * swayw * sm(isin("study")) + noise2(1.0, 100, 600, .0050) * sm(isin("cock"))
hum = lambda ms, w: sum(np.sin(TAU * round(I.m2f(m) * N / SR) / N * SR * TIME + k) * g for k, (m, g) in enumerate(ms)) * sm(w)      # (whole numbers of waves: no seam)
amb = amb + .012 * hum(((57, 1), (64, .6), (69, .3)), C["frames"]["seat"] * (fnum < SH[5])) + .010 * hum(((50, 1), (57, .8), (62, .4)), isin("cock"))      # the seat lamp hums; the cockpit hums: clean tones
foot = bus(); FEETB = [q for q in MV["steps"] if q["w"] in ("p0", "p1")]
for k, q in enumerate(FEETB): P(foot, add(nrm(G.tok(rng(300 + k % 8), -3 if q["w"] == "p0" else -6)), .5 * nrm(G.thump(rng(310 + k % 8), 170, 80, .1, .025)), .3 * nrm(G.flap(rng(320 + k % 8), .05, 900, 3200))), F(q["f"]), .125 if q["w"] == "p0" else .085, scr(q["x"]))
amb = amb + foot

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
wr[[i for i, w in enumerate(words) if w["w"] in ("PERFECTLY!", "WATCHES!", "HUMAN!", "WORSE!", "BETTER!", "WHEEL!", "TOO", "MUCH!")]] += 1.0; wr[next(i for i, w in enumerate(words) if w["w"] == "MUCH!")] += 1.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "MUCH!"); v1 *= 10 ** (2.5 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (MUCH! is spoken into the biggest crash of the film: a little louder than the rest)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = [STRIKE, HUMAN, SHUT, WORSE, BETTER, WHEEL, BOOM]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((LAST, 2), (BETTER, 1.5), (WHEEL, 2), (BOOM, 0))] + [np.interp(FR, [TO["takeOff"] - 1, TO["takeOff"], TO["beanLands"], TL[0], TL[-1] + 1, TL[-1] + 4], [0, -2.5, -2.5, -4, -4, 0])])      # the blow is the star: the band steps back for it
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (SEAT - .5, 1), (SEAT, .15), (SH[5] - 1, .15), (SH[5], .7), (SHUT - 1, .7), (SHUT, 1.6), (SH[9] - 1, 1.6), (SH[9], .6), (SH[15] - 1, .6), (SH[15], 1), (LEAVE, 1), (FULL, 1.3), (HK0, 1.3), (TOTAL, 1)])      # the stare is dry; under the shut roof everything is wider
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != BOOM else [-.03, -.008, .20, .30], [0, 7, 7, 0] if f != BOOM else [0, 12, 12, 0]))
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
    dry_, sfx = render(); mk = musk() * 10 ** (-3.0 * duck / 20); bed = circ(lambda z: hp(z, 28), mus * mk + sfx * 10 ** (-1.5 * duck / 20) + amb)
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
    B = sum(fine(q) * x for q, x in zip(G3, T3_)); global MUSB; MUSB = mus * mk * 10 ** (fine(curve_g(g)) / 20)      # MUSB: the music alone, as it sits in the mix
    B = circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), guard(B)); rs_, rf_ = ratios(B), ratiosF(B)
    for i in HITW: SLK[i] = np.clip(SLK[i] + .8 * min(rs_[i] - want[i], rf_[i] - FULL_[i]), 0, 2.5)
    return dry_, sfx, bed, g, B
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
cd = lambda a, b: (a - b + TOTAL / 2) % TOTAL - TOTAL / 2      # frames from b to a, over the loop
CHORDS = []; RUBBLE = BOOM + 9                       # (BOOM .. RUBBLE: everything comes down at once)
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
        idx = (np.arange(L2) + a0_) % N; BI = B[:, idx]; res = []
        if mono: own, BI = own.mean(0)[None], BI.mean(0)[None]
        for w0, wl_ in wins: s_ = slice(w0 - a0_, w0 - a0_ + wl_); res.append(max(rms(bp(own[:, s_] * CV[j][idx][s_], *q)) - rms(bp(BI[:, s_] - own[:, s_] * CV[j][idx][s_], *q)) for q, j in zip(BANDS, (0, 1, 1, 1, 1, 2))))
        aud.append((min(res), nm, f, k))
    return aud
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in ((STRIKE, 10.0), (SHUT, 10.0), (WORSE, 9.9), (BETTER, 10.2), (WHEEL, 9.2), (BOOM, 13.2), (HEADS_ + 1, 10.2))}      # the big blows find their size too: so many dB over the median of the bed; the crash is the biggest
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not BOOM - 5 < f <= RUBBLE else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, int(SY[k][0]) - 1):int(SY[k][0]) + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .7 for q in off.values()) and it < 14; sc = (sc[0] + sum(q > 1.3 for q in off.values()) + sum(q < -1.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not BOOM - 5 < f <= RUBBLE else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if BOOM - 5 < f <= RUBBLE else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(cd(SY[j][0], q)) for q in BIG) > 1.5 and -9 <= cd(SY[j][0], f) <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        for k, q in off.items():
            if abs(q) > .4:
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
chk("length 1299200 stereo", mx.shape == (2, N), mx.shape)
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
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the last box", LAST), ("the roof", SHUT), ("WORSE!", WORSE), ("BETTER!", BETTER), ("the WHEEL!", WHEEL), ("TOO MUCH!", BOOM))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (HUMAN! {top(b3, HUMAN):.1f}, the thousand heads {top(b3, HEADE - 1):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in BIG) for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; m_in, m_out = mo_[BOOM - 12:BOOM + 8].max(), np.delete(mo_, np.arange(BOOM - 14, BOOM + 10)).max(); chk("TOO MUCH! is the biggest blow of the film (bed, >= 1.5 dB over all others), and with the voice it is within 2 LU of the loudest place", bl["TOO MUCH!"] >= max(q for k_, q in bl.items() if k_ != "TOO MUCH!") + 1.5 and m_in > m_out - 2, f"bed {bl['TOO MUCH!']:.1f} vs {max(q for k_, q in bl.items() if k_ != 'TOO MUCH!'):.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS (at frame {int(np.argmax(np.where(np.abs(np.arange(len(mo_)) - BOOM + 2) <= 12, -99, mo_))) + 6})")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def low_db(x, fc): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[f_ < fc].sum() / z.sum() + EPS))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in (("the pigeon: tap", "bird"), ("the pigeon turns", "bird"), ("it leaves", "bird"), ("ONE seat lamp", "bird"), ("the seat lamp goes", "bird"), ("a step", "bean"), ("a stiff step", "bean"), ("a bored glance", "bean"), ("one eye opens", "bean"), ("p0 hops", "p0"), ("p1 hops", "p1"), ("p0 lands", "p0"), ("p1 lands", "p1")) if t_ in nm), None)
    if w and "stiff" not in nm and "step" in nm and f < SH[3]: pass
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1 or (nm.startswith("the pigeon") and EYES <= f < SH[5]): continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 10 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")# --- the scenes
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def pulse(name, a_, b_e, beat):                      # how regular the music is: likeness of its attacks with themselves one half beat, one beat and two beats later (1 = a clock)
    e = flux(SC[name][:, np.arange(ns(F(a_)), ns(F(b_e))) % N]); e = ndimage.gaussian_filter1d(e, 1.2); e = e - e.mean(); out = []
    for k in (1, 2): L_ = int(round(F(beat * k) * 200)); out.append(max(float((e[:-l] * e[l:]).sum() / np.sqrt((e[:-l] ** 2).sum() * (e[l:] ** 2).sum() + EPS)) for l in range(L_ - 1, L_ + 2) if 0 < l < len(e) - 20))
    return max(out)
g0_, bp_ = score.grid(C); pu = pulse("hook", g0_, SEAT - 1, bp_); fg = {k_: max(pulse(k_, a_, b_e, q) for q in np.arange(8, 15, .5)) for k_, a_, b_e in (("sudden", SH[5], SH[6]), ("walk", SH[6], SH[7]), ("human", SH[7], SH[8]))}
chk("nobody watches: the band swings like a clock; from 'suddenly' to HUMAN it has forgotten how (likeness of the attacks with themselves a beat later, against the best of ANY tempo there)", pu > .5 and max(fg.values()) < pu - .15, f"{pu:.2f} -> " + ", ".join(f"{k_} {q:.2f}" for k_, q in fg.items()))
qb = ((SEAT - g0_) / bp_) % 4; n0, n1 = lvb(SEAT - 4, SEAT - .5, tot), lvb(SEAT + 1, SH[5] - 1, tot); taps = [s_[1] for s_ in SY if SEAT + 1.5 < s_[0] < MV["birdBlinks"][0] - 1 and s_[1]]
chk("someone WATCHES!: the band breaks off in the middle of a bar, on no beat; no music at all while the pigeon stares; between the lamp and its first blink ONE dry tap and nothing else", .25 < qb < 3.75 and .15 < qb % 1 < .85 and n0 > -30 and n1 < -55 and len(taps) == 1, f"bar position {qb + 1:.2f} of 4; music {n0:.1f} -> {n1:.0f} dB; {taps}")
def rough(ms):                                       # sensory dissonance of a set of wooden boxes (Plomp-Levelt curve over their partials)
    P_ = [(I.m2f(m) * k, a_) for m in ms for k, a_ in ((1, 1), (2, .3), (2.83, .26))]; o = 0.0
    for i in range(len(P_)):
        for j in range(i): (f1, a1), (f2, a2) = sorted((P_[i], P_[j])); s_ = .24 / (.021 * f1 + 19); d = s_ * (f2 - f1); o += a1 * a2 * (np.exp(-3.5 * d) - np.exp(-5.75 * d))
    return o
tn = lambda n: [m + n * (7 + w) for m, w in zip(score.TOWER, WRONG)]; rel = lambda n: rough(tn(n)) / rough([m + 7 * n for m in score.TOWER]); ms_ = [(NV[f], rel(NV[f]), float(np.mean(tn(NV[f])))) for f in SWINGS if f < SH[8]]; r00 = 1.0; sg_ = [name_("the tower")[0], next(s_ for s_ in SY if s_[0] == max(f for f in SWINGS if f < SH[8]) and "tower" in s_[1])]; ce2 = [cenf(st(sg_[0][2]), 0, 6), cenf(st(sg_[1][2]), 0, 6)]
chk("the tower is a chord: calm = the clean chord; the more nervous, the higher and the more dissonant (sensory roughness against the clean chord at the same height; measured middle frequency of the first and the last sway)", all(b_ > a_ for a_, b_ in zip([q[2] for q in ms_], [q[2] for q in ms_][1:])) and ms_[-1][1] > 1.25 * r00 and np.mean([q[1] for q in ms_[-4:]]) > np.mean([q[1] for q in ms_[:4]]), f"roughness calm {r00:.2f}, swaying {[round(float(q[1]), 2) for q in ms_]}; middle note {ms_[0][2]:.1f} -> {ms_[-1][2]:.1f}; {ce2[0]:.0f} -> {ce2[1]:.0f} Hz")
hc, wc = chroma(g0_, SEAT, SC["hook"]), chroma(SHUT + 1, SH[9], SC["weird"]); sim = float(hc @ wc); ce_ = cenf(SC["weird"], SHUT + 1, SH[9]), cenf(SC["hook"], g0_, SEAT); chk("the weird part: another harmony (pitch-class likeness to the hook < 0.35), softer and lower", sim < .35 and ce_[0] < .7 * ce_[1], f"{sim:.2f}; middle frequency {ce_[1]:.0f} -> {ce_[0]:.0f} Hz")
lm = [domf(s_[2], 0, .2, 200, 6000) for s_ in SY if s_[1].startswith("the lamps") or re.match(r"lamp \d", s_[1])]; chk("the lamps are a rising row of bells (measured)", len(lm) == len(LMP) >= 12 and all(b_ > a_ for a_, b_ in zip(lm, lm[1:])), f"{len(lm)} bells, {lm[0]:.0f} -> {lm[-1]:.0f} Hz")
mbq = (SH[10] - SH[9]) / 3; p1_, p3_ = pulse("march", SH[9], SIGN, mbq), pulse("clock", BETTER - 4 * 11.4, BETTER, 11.4); p2_ = max(pulse("trip", FEET, SH[13], q) for q in np.arange(9, 14, .5)); chk("the study: a march in step, it stumbles at FEET, and it runs like clockwork when they are distracted", min(p1_, p3_) > .5 and p2_ < min(p1_, p3_) - .15, f"{p1_:.2f} -> {p2_:.2f} -> {p3_:.2f}")
wo_, be_ = name_("WORSE!: a flat")[0], name_("BETTER!: a shining")[0]; cw, cb_ = (cenf(st(np.pad(q[2], (0, SR))), 0, 9) for q in (wo_, be_)); chk("WORSE! is flat, BETTER! shines (middle frequency of the stamp >= 1.8 x)", cb_ > 1.8 * cw, f"{cw:.0f} vs {cb_:.0f} Hz")
sm_ = lambda k_, a_, b_e: float(np.std([lvb(f, f + 2, SC[k_]) for f in range(int(a_), int(b_e) - 2, 2)])); chk("AUTOPILOT floats: no beat in it (its level moves far less than the march's)", sm_("auto", SH[15] + 4, SH[16] - 3) < .7 * sm_("march", SH[9], SIGN), f"{sm_('auto', SH[15] + 4, SH[16] - 3):.1f} vs {sm_('march', SH[9], SIGN):.1f} dB")
TI = np.array(C["frames"]["tilt"]); fx = [int(f) for f in np.linspace(WHEEL + 3, SH[17] - 4, 6)]
def bendof(f):                                       # the shift (semitones) at which all six strings of the chord are found together
    s_ = SC["wheel"].mean(0)[ns(F(f - 1.2)):ns(F(f + 1.2))]; z = np.log(np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)) + 1e-3); q = SR / (1 << 17); g_b = np.arange(-4, 4.01, .1); return float(g_b[int(np.argmax([sum(z[int(round(I.m2f(m + b) / q))] for m in (57, 61, 64, 69, 73, 76, 81, 85)) for b in g_b]))])
be2 = [bendof(f) for f in fx]; ex2 = [-13 * TI[f] for f in fx]; chk("the WHEEL: the chord bends with the floor (all its strings measured against the picture's tilt: within 0.6 semitones; the bend is more than 1.5 semitones wide)", max(abs(a_ - b_) for a_, b_ in zip(be2, ex2)) < .6 and max(be2) - min(be2) > 1.5, f"measured {np.round(be2, 1).tolist()}, picture {np.round(ex2, 1).tolist()} semitones")
sp_ = np.diff(score.PILE_F); chk("TOO MUCH: the scale of the thoughts rises and gets faster with every note", all(np.diff(score.PILE) > 0) and all(b_ < a_ for a_, b_ in zip(sp_, sp_[1:])), f"{len(score.PILE)} notes, steps {sp_[0]:.1f} -> {sp_[-1]:.1f} frames")
z0, z1 = lvb(TIP + 1, BOOM - .5, tot), lvb(BOOM, BOOM + 4, tot); cr = b1[:, ns(F(BOOM)):ns(F(BOOM + 9))]; hf = rms(hp(cr, 4000)) - rms(cr); a10, a120 = 20 * np.log10(np.abs(cr[:, :ns(.12)]).max()), rms(cr[:, :ns(.12)]); chk("the crash is soft and round, not hard: no music before it, few highs (> 4 kHz at least 16 dB under the whole), no bang (peak at most 14 dB over its own first 120 ms), and it goes on tumbling (>= 8 boxes land around it)", z0 < -55 and hf < -16 and a10 - a120 < 14 and len(MV["falls"]) >= 8, f"music {z0:.0f} -> {z1:.1f} dB; highs {hf:.1f} dB; peak {a10 - a120:.1f} dB over its body; {len(MV['falls'])} boxes")
q0_, q1_ = lvb(FULL + 6 if HEADS_ - FULL > 7 else FULL + 3, HEADS_ - .6), top(b3, HEADE - 1); chk("the last laugh: no music from the light to the boxes; the thousand heads are ONE clear movement (>= 9 dB over the wait before it, >= 5 dB over the median of the bed)", lvb(FULL + 1, HK0 - 1, tot) < -55 and q1_ > q0_ + 9 and q1_ > med + 5, f"music {lvb(FULL + 1, HK0 - 1, tot):.0f} dB; {q0_:.1f} -> {q1_:.1f} dB (median {med:.1f})")
rc = chroma(BREATHE, FULL, SC["relief"]); hm = float((rc[[5, 7, 9, 0, 2]] ** 2).sum()); chk("the breath of relief is a soft chord, nothing else: at least 90 % of it are tones of the tower's own chord (F six-nine); at least 5 dB softer than every blow", hm >= .9 and top(b3, BREATHE + 5) < min(bl.values()) - 5, f"{100 * hm:.0f} %; {top(b3, BREATHE + 5):.1f} dB")
dl = np.diff(sorted(((f - TOTAL if f > TOTAL / 2 else f) for f in bx))[:-1]); wl4 = [lvb(f, f + 2, mx) for f in range(HK0, TOTAL - 1, 2)]; chk("the boxes fall in rhythm (equal steps) and run into frame 0 without a hole", dl.max() - dl.min() < .1 and min(wl4) > max(wl4) - 14, f"steps {dl.min():.2f} .. {dl.max():.2f} frames; {np.round(wl4, 1).tolist()}")
RB = foot * 10 ** (fine(curve_g(g)) / 20); hfb = []
for q in FEETB:
    if any(-1.5 < cd(q["f"], s_[0]) < 3 for s_ in SY if s_[1]): continue      # (where an effect of the picture sits on it, that one is the sound)
    i_ = (np.arange(ns(.045)) + ns(F(q["f"]))) % N; hfb.append(max(rms(bp(RB[:, i_], *w)) - rms(bp(B[:, i_] - RB[:, i_], *w)) for w in BANDS[1:5]))
chk("the players' running feet come through the march (at least half of the free steps >= -3 dB in one octave band)", len(hfb) > 5 and np.mean(np.array(hfb) >= -3) >= .5, f"{100 * np.mean(np.array(hfb) >= -3):.0f} % of {len(hfb)}, median {np.median(hfb):.1f} dB")
# --- NOTHING SOUNDS LIKE A BODY OR A VOICE: creaks and puffs have no bass, the tuba is a steady round tone without buzz, noise or slide
cr_ = [low_db(G.creak(rng(900 + k), .4, q_, (14, 26)), 350) for k, q_ in enumerate((.75, .8, 1.1, 1.2))] + [low_db(G.tunedcreak(rng(920 + k), m, .3), 250) for k, m in enumerate((60, 62, 66, 72))]; pf = [low_db(G.puff(rng(910 + k), 1.1), 150) for k in range(4)]; hu_, gl_, hi2 = [], [], []
for m in (35, 36, 41, 43, 48):
    x = I.oom(m, rng(1), .3); f_ = I.m2f(m); X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 17)) ** 2; q = np.fft.rfftfreq(1 << 17, 1 / SR); near_ = np.min([np.abs(q - k * f_) for k in range(1, 7)], 0) < 14; hu_.append(float(X[near_].sum() / X.sum())); hi2.append(float(10 * np.log10(X[q > 900].sum() / X.sum() + EPS)))
    pk = [q[(X2 := np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)))[:int(3 * f_ / q[1])].argmax()] / f_ for s_ in (x[ns(.02):ns(.13)], x[ns(.15):ns(.27)])]; gl_.append(abs(12 * np.log2((pk[1] / round(pk[1])) / (pk[0] / round(pk[0])))))
chk("nothing like a body noise: creaks have no bass (< -20 dB), puffs neither (< -25 dB under 150 Hz); the tuba-like synth is all steady whole overtones (> 97 %), no buzz over 900 Hz (< -25 dB), no slide (< 0.4 semitones)", max(cr_) < -20 and max(pf) < -25 and min(hu_) > .97 and max(hi2) < -25 and max(gl_) < .4, f"{max(cr_):.0f}, {max(pf):.0f} dB; {100 * min(hu_):.1f} %, {max(hi2):.0f} dB, {max(gl_):.2f}")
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
need |= {("step", q["f"]) for q in BST} | {("pigeon hop", f) for f in C["bird"]["hops"]} | {("pigeon leaves", q["f"]) for q in MV["birdSteps"]} | {("pigeon blinks", f) for f in MV["birdBlinks"]} | {("pigeon tilts its head", C["bird"]["headTilt"][0])} | {("lamp", f) for f in LMP} | {("block jumps", q["jumps"]) for q in MV["blocks"]} | {("block down", q["lands"]) for q in MV["blocks"]} | {("tossed box home", f) for f in TL} | {("toss", TO["takeOff"]), ("he lands", TO["beanLands"]), ("smile", TO["smile"])} | {("shy box", f) for f in (*SB["slidesOut"][:1], *SB["slidesBack"], SB["eyesUp"], *SB["birdLooks"], SB["relief"])}
need |= {("box lands", f) for f in bx} | {("box falls", q["f"]) for q in MV["falls"]} | {("puff", q["f"]) for q in MV["puffs"]} | {("box home", f) for f in C["ending"]["boxesBack"]} | {("thought", f) for f in CUB} | {("smile", f) for f in hu["smileOn"] + hu["smileOff"]} | {("the tower turns back", f) for f in SWINGS}
need |= {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0]), ("boxes rise", C["ending"]["boxesRise"][0]), ("hook text", C["hook"]["textOut"]), ("text pulse", C["hook"]["textPulse"]), ("glance", C["hook"]["glance"]), ("feet cross", C["walk"]["feetCross"]), ("label", C["study"]["worse"]), ("label", C["study"]["better"]), ("wheel falls", C["cockpit"]["wheelFalls"][0]), ("tower tips", C["laugh"]["tips"][0])}
need |= {("beat " + k_, BT[k_]) for k_ in BT if k_ not in ("endF", "much")}      # ("much" is only the word: the crash is "boom")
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
    "(own film) Mint": "67 69 74 71 72 79 76 77 74 69 71 67", "(own film) Mint march": "67 69 74 71 72 79 76 77 74 69 71 67 72", "Brahms Lullaby": "64 64 67 64 64 67 64 67 72 71 69 69 67", "Boccherini Minuet": "76 74 73 74 76 74 73 71 69 69 69 69", "Bach Minuet in G": "74 67 69 71 72 74 67 67 76 72 74 76 78 79 67 67", "Gossec Gavotte": "78 79 78 76 74 74 74 73 74 76 71 71", "Turkish March": "71 69 68 69 72 74 72 71 72 76 77 76 75 76 83 81 80 81 83 81 80 81 84", "Spring (Vivaldi)": "76 80 80 80 78 76 83 83 81 80 80 80 78 76 83", "Rockabye Baby": "64 67 76 74 72 67 64 67 72 71", "(own film) Keys": "73 76 74 69 70 76 73 74 77 73 74 80 79", "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "(own film) Sandwich": "64 69 76 73 81 78 76 73 71 74 78 83", "Carol of the Bells": "70 69 70 67 70 69 70 67", "Deck the Halls": "67 65 64 62 60 62 64 60 62 64 65 62 64 62 60 59 60", "Let it Snow": "60 60 72 72 70 69 67 65 60", "Winter Wonderland": "67 67 67 64 67 67 64 67", "Rudolph": "67 69 67 64 72 69 67 67 69 67 69 67 72 71", "God Rest Ye": "62 62 69 69 67 65 64 62 60 62 64 65 67 69", "In the Hall of the Mountain King": "59 61 62 64 66 62 66 65 61 65 64 60 64", "Fuer Elise": "76 75 76 75 76 71 74 72 69", "Pink Panther": "63 64 66 67 63 64 66 67 72 71 64 67 71 70", "Sugar Plum Fairy": "79 76 79 78 75 77 77 77 76 72 76 75 71", "Skaters Waltz": "69 74 78 74 69 66", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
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
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("nothing of the well-known circus march: no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("You", "WORSE!", "WHEEL!", "MUCH!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, LAST, SEAT, SHUT, SIGN, FEET, WORSE, BETTER, AUTO, WHEEL, TIP, BOOM, BREATHE, FULL, HEADS_, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
