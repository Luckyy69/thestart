# Sound for "Built" (YOU BUILT IT SO YOU LOVE IT), Bean Stories: 852 frames @ 30 fps, 1363200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times come LIVE from the picture on every build: `node out/built/cues.mjs` (beats, events, cuts ...) + moves.mjs (blinks, heads, the chair's sway, hops, the leaf ...) + voice/words.json.
# THE STORY IN SOUND
#   THE ARENA = a pompous march. THE CHAIR = its own small world: wooden blocks (every block always has the same pitch), dry creaks, a crooked tune on bars that are never quite in tune. THE JUDGE = a dry flap and one flat note; a blink is one dry click.
#   HOOK = the blocks slam together, the march struts off.   TERRIBLE! = a sour stop.   LOVE it! = strings carry the crooked tune, until the board says 0.0.   PAPER WORLD = folds, flutters, marimba, pizzicato.   UGLY! = one limp chord.   five CENTS! = one tiny coin.
#   TWENTY-THREE! = a coin shower and a fanfare.   THE GALA = show band, drum roll.   MASTERPIECE! = the frame lands, the crooked tune in full orchestra.   THE LAST LAUGH = light air, a leaf (almost nothing), the chair clatters apart, a long pause, one flap: 0.1, a semitone better ... the blocks stack themselves into frame 0.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (851 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/built-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/built/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "high", "who", "w", "id", "i", "j", "x", "y", "t", "time", "first", "sq", "note", "side", "block", "filmFrame") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "arena", "love", "sundown", "paper", "gala", "ending", "laugh"): c[k] = mv(c[k])
        m = mv(m)
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/built-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (852, 1363200, 64, 48000)
R = np.random.default_rng(20280107); r_ = lambda: rng(int(R.integers(1 << 30)))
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
SY = []                                              # [frame, name, sound (peak 1), gain, pan, how]: how = hit | start | ("peak", first frame): every one is placed, balanced and measured again below
def S(x, f, g, p=0.0, name="", how="hit"):
    for h in HUSH:                                    # nothing rings on into the two silences
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
LAST, WIDE, GASP, CROOKED, SLIDE, YOU, BUILT_, LOVE, ZERO, WEIRD, SUN0, SUN1, STUDY, POPUP, SHEETS, FOLD0, UGLY, STRANGE, FIVE, CENTS, DROOP, BUT, P23, BECAUSE, ROLL0, ROLLSTOP, BRAIN, FGO, MASTER, TEARS, NOTBAD, YOUR, KOALA, END, BUB, TELL, LEAF0, OFF, LAUGH, LEAF, CREAK, FALL, FALLEN, PROUD, KOALA2, FLIP01, RESTACK = (BT[k] for k in
    ("lastSlam", "wide", "gasp", "crooked", "slide", "you", "built", "love", "zero2", "weird", "sun0", "sun1", "study", "popup", "sheets", "fold0", "ugly", "strangers", "five", "cents", "droop", "but", "price23", "because", "roll0", "rollStop", "brain", "frameGo", "frameLand", "tears", "notBad", "your", "koala", "end", "bubble", "tell", "leaf0", "labelsOff", "laugh", "leafLand", "creak", "fall", "fallen", "proud", "koala2", "flip01", "restack"))
EV, CUTS = C["events"], C["cuts"]; TW = next((q["f"] for q in EV if q["id"] == "TWENTYTHREE"), P23 + 2); CRASH = FALL + 6; BIG = [LAST, UGLY, TW, MASTER, CRASH]      # the big blows
HUSH = [LEAF - 1.2, FALLEN + 3]                      # nothing rings on into the two silences of the last laugh
WET = make_ir(.55, 611, hf=1.5); HALL = make_ir(2.2, 623, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .5 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def bells(seed, frames, move, rate=46, p=(-.8, .8)): return [(keep(G.crystals, seed + c, F(frames), np.asarray(move, float), rate), q) for c, q in enumerate(p)]
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def air(d, lo, hi, a=.3): t = tt(d); return fades(bp(colored(len(t), r_(), .4), lo, hi, 1) * np.interp(t / d, [0, a, 1], [0, 1, 0]) ** 1.3, .004, .03)
def applause(f, frames, g, name, env=(.3, 1, .9, .7, .4), rate=110): [S(keep(G.claps, 700 + int(f) % 97 + c, F(frames), rate, tuple(env)), f, g, p, name if c == 0 else "", "start") for c, p in enumerate((-.9, .9, 0))]
taken = lambda f, d=1: min([abs(f - s_[0]) for s_ in SY if s_[1]] or [99]) <= d
BLK = {"legFrontLeft": -5, "legFrontRight": 0, "legBackLeft": -3, "legBackRight": 2, "seat": 0, "back": 5, "arm": 9, "top": 12}      # every block has its own pitch: F and its chord; they always sound the same
who_ = {"bird": -.5, "frog": 0, "ele": .5, "mk0": -.4, "mk1": .4, "str0": -.4, "str1": .4, "bean": -.1, "mini": .1}
TOKN, BLOCKEV = [0], []
# ---- the hook: the blocks slam together (the first four in the last frames of the film)
for b_ in C["hook"]["blocks"]:
    f, n_ = b_["filmFrame"], b_["block"]
    if n_ == "top": S(add(nrm(G.block(r_(), 0)), .8 * nrm(G.block(r_(), 12)), 1.0 * THUMP(150, 42, .5, .12), .5 * nrm(I.timp(41, r_(), .7))), LAST, .48, .1, "SLAM: the last block, the chair is finished"); [S(tail(nrm(G.block(r_(), 0)), .5, c), LAST, .16, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
    else: S(G.block(r_(), BLK[n_]), f, .26 if f > 100 else .36, .25 if "Right" in n_ else -.15 if f > 100 else .1, f"block: {n_} lands, tock")
S(G.rattle(r_(), F(3.2), 24, -4, 4), RESTACK + 1, .32, .1, "the blocks begin to hop", "start")
# ---- the events of the picture, by name
for q in EV:
    f, i, kick = q["f"], q["id"], q["kick"]
    if i in ("seatland", "backland", "armland", "LASTSLAM", "legland", "restack", "CRASH", "blocksland"): BLOCKEV.append(f); continue      # (every block has its own sound: above, and in the last laugh)
    elif i == "TERRIBLE": S(add(nrm(G.block(r_(), -7)), .7 * THUMP(130, 52, .3, .06), .45 * nrm(G.boardflap(r_(), .7))), f, .50, 0, "TERRIBLE!: everything stops")
    elif i == "gasp":
        for c, p in enumerate((-.9, .9)): S(G.murmur(r_(), .5), f, .20, p, "ten thousand sleeves and fans: a shocked rustle" if c == 0 else "", "start")
    elif i == "backslides": S(add(nrm(G.block(r_(), 2)), .4 * at(nrm(G.tok(r_(), 5)), .05)), f, .40, .1, "the back has slid off: tock-tk")
    elif i == "tok": S(add(nrm(G.block(r_(), (-3, 1, -5)[TOKN[0] % 3])), .5 * nrm(G.creak(r_(), .09, 520, 640, 80))), f, .42, (.35, -.35, .35)[TOKN[0] % 3], "the short leg knocks: tok"); TOKN[0] += 1
    elif i == "YOU": S(add(THUMP(170, 62, .3, .06), .6 * nrm(G.block(r_(), -5)), .3 * nrm(ting(89))), f, .40, -.1, "BEAN lands, proud")
    elif i == "LOVE":
        S(add(nrm(ting(89, .8)), .6 * nrm(I.celesta(81, r_(), .8)), .6 * THUMP(150, 58, .3, .07)), f, .42, 0, "LOVE it!: hearts"); [S(I.celesta(m, r_(), .5), f + 2.2 * (k + 1), .30, (-.5, .5, -.2, .4)[k], "a heart: plink") for k, m in enumerate((84, 89, 93, 96)) if f + 2.2 * (k + 1) < ZERO - 1]
    elif i in ("scoreflip00", "SCORE01"):
        up = i == "SCORE01"; f1 = f if not up else FLIP01; x = add(nrm(G.boardflap(r_(), .9)), .45 * THUMP(190, 85, .16, .035)); S(x, f1, .50 if not up else .40, -.1, "the score board: one dry flap" + (" ... 0.1" if up else ": 0.0"))
        if up: S(add(nrm(G.boardflap(r_(), .75)), .3 * THUMP(170, 80, .12, .03)), f, .20, -.1, "the flap lies still: tack")
        S(I.deadpan(-25 + (100 if up else 0), 57, .17), f1 + 2.5, .24, 0, "THE JUDGE'S NOTE: " + ("a semitone better" if up else "flat, no feelings"), "start")
    elif i == "koalablink": S(G.click1(rng(77)), f, .52, -.1, "the koala blinks: one dry click")
    elif i == "sundrops": S(add(nrm(slide(66, 47, F(SUN1 - f), .10, 1.2)), .35 * nrm(air(F(SUN1 - f), 250, 1500, .7))), f, .13, .3, "the sun drops", "start"); S(add(THUMP(105, 40, .7, .16), .35 * nrm(I.glass(76, r_(), .4, .04))), SUN1, .36, .3, "the sun is under the rim: mmm")
    elif i == "popup":
        S(add(nrm(G.fwup(r_(), .7)), .6 * THUMP(150, 70, .2, .04)), f, .44, 0, "the paper world pops up: fwup"); [S(nrm(G.fwup(r_(), .8 + .12 * k)), f + 3.6 * (k + 1), .24, (-.7, .7, -.4)[k], "another page stands up") for k in range(3) if f + 3.6 * (k + 1) < SHEETS - 3]
    elif i == "sheetland": S(G.sheet(r_(), 1 + .15 * ((f - SHEETS) / 2)), f, .36, (0, -.5, .5)[min(2, int((f - SHEETS) // 2))], "a big sheet lands flat: flup")
    elif i in ("foldstart", "packet"): continue       # (every fold is played below, from its own table)
    elif i == "UGLY":
        n_ = ns(.62); u = np.arange(n_) / n_; ch = add(*(nrm(I.bend(m - .15 * k - (3.2 + .5 * k) * np.clip(u - .12, 0, 1) ** 1.3, r_(), kd)) * np.interp(u, [0, .02, .5, 1], [.3, 1, .6, 0]) for k, (m, kd) in enumerate(((57, "str"), (60, "clar"), (66, "str"), (69, "clar"), (74, "str")))))
        S(add(nrm(G.fwup(r_(), .55)), THUMP(150, 40, .5, .12), .6 * nrm(I.pizz(45, r_(), .5)), .4 * nrm(G.crumple(r_(), .3))), f, .92, 0, "UGLY!: the frog pops open"); S(ch, f, .55, 0, "one limp chord", "start")
    elif i in ("uglybird", "uglyele"): S(add(nrm(G.fwup(r_(), 1.3 if "bird" in i else .8)), .5 * nrm(G.crumple(r_(), .15)), .5 * nrm(G.tok(r_(), 3 if "bird" in i else -6))), f, .46, -.5 if "bird" in i else .5, f"the paper {'bird' if 'bird' in i else 'elephant'} pops open")
    elif i == "FIVECENTS": S(G.coin(rng(5), 1.0, .6), f, .20, .1, "five CENTS!: one tiny coin")
    elif i == "droop": S(nrm(slide(76, 69, .22, .10, 1.4)) * np.linspace(1, .4, ns(.22)), f, .15, 0, "the animals droop", "start"); S(lp(G.crumple(r_(), .2), 3800), f + 2, .13, .3, "paper sags", "start")
    elif i == "TWENTYTHREE":
        S(add(THUMP(160, 44, .5, .12), .5 * nrm(G.boardflap(r_(), .8)), .5 * nrm(ting(86, .7)), .5 * nrm(I.timp(38, r_(), .7))), f, 1.05, 0, "TWENTY-THREE!: the board is over")
        for c, pn in enumerate((-.7, .7, 0)): S(keep(G.coins, 230 + c, F(BECAUSE - f - 7), np.array([44, 40, 26, 14, 6]), ), f + 1 + .7 * c, .25, pn, "a real little coin shower" if c == 0 else "", "start")
        for k in range(3): S(G.flutter(r_(), F(BECAUSE - f - 8), 13 + 3 * k, 1500, 5200), f, .10, (-.8, .8, 0)[k], "confetti" if k == 0 else "", "start")
        applause(f + 3, BECAUSE - f - 5, .13, "claps of paper and felt")
    elif i == "rollin": S(G.wheels(r_(), F(ROLLSTOP - f) * .97), f, .24, -.5, "the platform rolls in", "start")
    elif i == "rollstop": S(add(nrm(G.block(r_(), -6)), .5 * THUMP(140, 62, .25, .05), .4 * nrm(G.creak(r_(), .16, 560, 700, 70))), f, .42, -.3, "it stops: tonk, creak"); applause(f + 1, BRAIN - f - 2, .10, "a dazzling audience claps")
    elif i == "MASTERPIECE":
        S(add(1.2 * THUMP(130, 36, .8, .20), .8 * nrm(lp(G.gong(), 420)), .20 * nrm(G.gong()), .25 * nrm(G.block(r_(), -7)), .6 * nrm(lp(I.timp(36, r_(), .9), 300))), f, 1.7, -.1, "MASTERPIECE!: THE GOLDEN FRAME LANDS"); [S(tail(nrm(G.gong(.4)), .9, c), f, .30, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
        for x, pn in bells(6100, NOTBAD - f - 4, np.linspace(1, .5, 20), 90, (-.9, 0, .9)): S(x, f, .26, pn, "stars" if pn == 0 else "", "start")
        applause(f + 3, NOTBAD - f - 4, .65, "the whole gala claps", (.6, 1, 1, .9, .5), 170)
    elif i == "CROWDMELTS": S(add(nrm(I.harp(53, r_(), .9)), .6 * nrm(ting(89, .8)), .7 * THUMP(140, 60, .35, .08)), f, .40, 0, "YOUR chair!: everybody melts"); [S(G.murmur(r_(), .6, 700, 2400), f + 1, .10, p, "", "start") for p in (-.9, .9)]; applause(f + 3, KOALA - f - 3, .20, "soft claps")
    elif i == "happened": S(add(nrm(I.marimba(77, r_(), .3)), .5 * nrm(G.tok(r_(), 5)), .4 * nrm(bloop(300, 700, .12, .05))), f, .34, 0, "the bubble pops on 'happened'")
    elif i == "tell": S(add(nrm(I.marimba(84, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .34, 0, "TELL ME pops on 'Tell'")
    elif i == "leaflands": S(add(.5 * nrm(G.tick(r_(), 2100, .003)), nrm(modal(.07, [(1240, 1, .010), (2050, .5, .006)], r_()))), f, .050, .1, "the tiny leaf lands: (almost nothing)")
    elif i == "proud": S(add(*(at(nrm(I.chairbar(m, r_(), .4)), F(2.6) * k) for k, m in enumerate((72, 69)))), f, .070, -.1, "BEAN is even prouder: two tiny wobbly notes")
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the arena, the chair: it creaks whenever it leans furthest to one side
a_, b_e = C["arena"]["backSlides"]; S(add(nrm(G.creak(r_(), F(b_e - a_) * .95, 480, 700, 75)), .3 * nrm(air(F(b_e - a_) * .95, 700, 2600, .7))), a_, .24, .1, "the back slides: crrrk", "start")
lastc = -99
for q in MV["sway"]:
    f = q["f"]
    if q["high"] < .028 or f - lastc < 5 or taken(f, 1.5): continue
    S(G.creak(r_(), .11, *((560, 690) if q["side"] > 0 else (700, 540)), 70), f, .20, .3 * q["side"] + .1, "the chair creaks"); lastc = f
S(add(nrm(I.chairbar(72, r_())), .5 * nrm(I.chairbar(77, r_()))), BUILT_, .22, 0, "his eyes melt")
# ---- the paper world
for k, w in enumerate(("frog", "bird", "ele")): L = C["paper"]["sheetsLand"][w]; f0 = POPUP + 4 + 2 * k; S(G.flutter(r_(), F(L - f0) * .97, 15 + 3 * k), f0, .12, who_[w], f"the sheet of the {w} sails down", "start")
for w, fs in C["paper"]["folds"].items():
    for k, f in enumerate(fs): S(G.crease(r_(), .12, (1.0, 1.12, 1.25, 1.4, .8)[k]) if k < 4 else add(nrm(G.crease(r_(), .10, .9)), .7 * nrm(G.tok(r_(), -2)), .4 * THUMP(190, 90, .14, .03)), f, .30 if k < 4 else .34, who_[w], f"{w}: " + ("a crisp fold" if k < 4 else "the packet is done: tk"))
for q in MV["lands"]:
    if taken(q["f"], .6): continue
    S(add(nrm(G.sheet(r_(), 1.5)), .6 * nrm(G.tok(r_(), dict(bird=7, frog=2, ele=-3)[q["who"]]))), q["f"], .30 if q["f"] < STRANGE else .65, who_[q["who"]], f"the paper {q['who']} hops: tup")
for q in MV["prides"]:
    if not taken(q["f"], .6): S(add(nrm(G.fwup(r_(), 1.2)), .6 * nrm(I.marimba(dict(bird=81, frog=78, ele=74)[q["who"]], r_(), .3))), q["f"], .34, who_[q["who"]], f"the {q['who']} grows with pride")
for k_, nm in (("boardUp", "the price board pops up"), ("boardUp23", "the price board is back")): f = C["paper"][k_][0]; S(add(nrm(G.fwup(r_(), .8)), .5 * nrm(G.tok(r_(), -7))), f, .34, 0, nm)
S(add(nrm(G.boardflap(r_(), 1.2)), .3 * nrm(G.crease(r_(), .08))), CENTS, .30, .1, "the price turns over: flap"); S(add(nrm(G.boardflap(r_(), 1.1)), .3 * nrm(G.crease(r_(), .08))), C["paper"]["twentyThree"][0], .34, .1, "the price turns over: flap")
for f, w in zip(C["paper"]["makersMelt"], ("mk0", "mk1")): S(add(nrm(I.celesta(86 if w == "mk0" else 90, r_(), .6)), .4 * nrm(I.harp(74, r_(), .6))), f, .22, who_[w], "a maker melts: pling")
# ---- the gala
S(add(nrm(I.triangle(r_(), .8)), .6 * nrm(I.glock(96, r_(), .6))), BECAUSE, .20, .3, "the gala lights up"); f = FGO; S(add(nrm(slide(90, 60, F(MASTER - f) * .95, .14, 1.6)), .5 * nrm(air(F(MASTER - f) * .95, 400, 3200, .9))), f, .20, -.1, "the golden frame falls", "start")
for k in range(2): S(add(nrm(I.celesta(96 - 3 * k, r_(), .5)), .3 * nrm(bloop(900, 1500, .08, .03))), TEARS + 4 * k, .52, (.3, -.2)[k], "a small happy tear: plip")
# ---- the outro
S(add(nrm(I.pizz(41, r_(), .5)), .6 * nrm(ting(89))), END, .24, 0, "a soft downbeat"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), OFF, .20, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tok(r_(), 6), f, .14, 0, "the chevron bounces")
# ---- THE LAST LAUGH
S(lp(G.flutter(r_(), F(LEAF - LEAF0) - .06, 5.2, 900, 3600), 4200), LEAF0, .055, .3, "a tiny leaf sails down", "start")
for f in MV["leafSwings"]:
    if f < LEAF - 3 and not taken(f): S(lp(G.flap(r_(), .06, 900, 3600), 4000), f, .09, .35 * (-1) ** f, "the leaf swings")
S(G.creak(r_(), F(max(FALL - CREAK, 1.5)) * .98, 620, 820, 80), CREAK, .16, .1, "one creak ...", "start")
S(add(nrm(G.block(r_(), -2)), .8 * nrm(G.creak(r_(), .10, 760, 560, 90)), .5 * nrm(G.tok(r_(), 7))), FALL, .62, .1, "... and the chair lets go: KRK")
S(G.rattle(r_(), F(CRASH - FALL) * .95, 30, 6, -2), FALL + 1, .36, .1, "everything slides", "start")
for k, b_ in enumerate(sorted(C["laugh"]["blocksLand"], key=lambda q: q["land"])): S(G.block(r_(), BLK[b_["block"]] - (0, 7)[k == 0]), b_["land"], .34 - .022 * k, (-.5, .5, -.3, .3, 0, .6, -.6, .1)[k], f"{b_['block']} on the pile: clonk")
S(add(THUMP(150, 40, .22, .07), nrm(G.block(r_(), -9))), CRASH, .36, 0, "THE WHOLE CHAIR IS A PILE"); [S(tail(nrm(G.block(r_(), -4)), .16, c), CRASH, .20, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
for f in BLOCKEV:                                     # (a block event that has moved away from its block's own landing)
    if not taken(f): S(G.tok(r_(), -2), f, .24, .1, "a block knocks: tok")
# ---- people hop and land, heads turn, eyes blink
cut_ = lambda q: sum(c <= q for c in CUTS)
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(65, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, who_.get(w, 0), f"{w} hops")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .5 * nrm(G.tock(r_(), 380))), z, .24 + .8 * h["h"], who_.get(w, 0), f"{w} lands")
HEADS = [q for q in MV["heads"] if q["f"] < LAUGH]
for q in HEADS:
    f, w = q["f"], q["who"]
    if taken(f, 1.01): continue
    S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900))), f, .17, who_.get(w, 0), f"{w} turns")
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (WEIRD < f < STUDY or NOTBAD < f < YOUR or END < f < TELL or STRANGE < f < FIVE) and not taken(f, 2) and not any(0 <= f - c <= 4 for c in CUTS): S(pip(1500), f, .11, who_.get(q["who"], 0), f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own (never in the last laugh: it is held breath)
QUIETC = [c for c in CUTS if c in (LAUGH, KOALA2)]; own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if a in QUIETC or min(abs(a - x) for x in own_) <= 1: continue
    if a in (STRANGE, FIVE, BUT, C["shots"][8]["a"]): S(add(nrm(G.crease(r_(), .13, .8)), .6 * nrm(G.sheet(r_(), .9))), a, .26, 0, f"cut {a}: a page turns")
    else: woosh(a, a - 6, a + 7, .15, 900, 4600, (-1) ** nc * .25, f"cut {a}")
    nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.05), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in place])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
swellw = np.stack([.55 + .45 * (.5 + .5 * np.sin(TAU * 9 * TIME * SR / N + q)) for q in (0, .7)])      # nine slow breezes in the whole film, a whole number: they close over the loop
amb = (noise2(1.0, 160, 900, .0085) + noise2(.6, 900, 3600, .0030)) * swellw * sm(isin("arena")) + noise2(1.0, 60, 500, .003) + (noise2(1.0, 150, 900, .0045) + noise2(.6, 1500, 4200, .0022) * swellw) * sm(isin("paper")) + (noise2(1.0, 100, 900, .006) + noise2(.8, 900, 3000, .002)) * sm(isin("gala"))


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
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("LOVE", "UGLY!", "TWENTY-THREE!", "MASTERPIECE!")]] += 1.0; wr[next(i for i, w in enumerate(words) if w["w"] == "MASTERPIECE!")] += .5; wr[next(i for i, w in enumerate(words) if w["w"] == "TERRIBLE!")] -= 1.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = [LAST, UGLY, TW, MASTER]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((LAST, 4), (UGLY, 4), (TW, 3), (MASTER, 3))])      # the blow is the star: the band steps back for it
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (LAUGH, .5), (LEAF - .5, 0), (FALL - .5, 0), (FALL, .25), (FALLEN - 2, .1), (FALLEN, 0), (RESTACK - .5, 0), (RESTACK + 1, 1), (TOTAL, 1)])      # the last laugh is dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != MASTER else [-.03, -.008, .12, .22], [0, 8, 8, 0] if f != MASTER else [0, 9, 9, 0]))
for f in (WIDE, LOVE, YOUR): HK = np.maximum(HK, np.interp(TIME - F(f), [-.02, -.006, .055, .085], [0, 6, 6, 0]))      # the sour stop, the hearts, the melting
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
        if gap > 0.16: r = min(0.12, gap * 0.4); xs += [we + r, nx - r * 0.7]; ys += [0, 0]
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
def make_bed():
    dry_, sfx = render(); mk = musk() * 10 ** (-3.0 * duck / 20); bed = circ(lambda z: hp(z, 28), mus * mk + sfx * 10 ** (-1.5 * duck / 20) + amb)
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BX = circ(lambda z: signal.sosfiltfilt(SOX, z, axis=-1), bed); BH = bed - BL - BX      # bass + the rest (zero phase): under a word the bass gives way only half as much
    T3_ = (BL, BH, BX); SP_ = [speech(q) for q in T3_]; PR = [(i, j) for i in range(3) for j in range(i, 3)]; CS, CF = ([cross(q[i], q[j]) * (1 if i == j else 2) for i, j in PR] for q in (SP_, T3_))
    def ratio2(c, cb):
        G3 = (10 ** ((.45 * c + cb) / 20), 10 ** (c / 20), 10 ** (KXB * c / 20)); s_, f_ = (sum(G3[i] * G3[j] * q for (i, j), q in zip(PR, C_)) for C_ in (CS, CF)); lev_ = lambda z: np.array([10 * np.log10(max(z[p:q].sum(), 0) / (2 * (q - p) * BK) + EPS) for p, q in BIW])
        return VRS - lev_(s_), VRF - lev_(f_), G3
    g, gb = np.zeros(len(words)), np.zeros(len(words))      # g: the whole bed under a word; gb: the bass alone (a drum must not push the tune away)
    for it_ in range(110):
        a_, b_, G3 = ratio2(curve_g(g), curve_g(gb)); d, dF = a_ - want, b_ - FULL_
        if (d > -0.05).all() and (dF > -0.05).all(): break
        if it_ == 30:                                  # (something loud sits under the breath of this word: hold the bed down to its very end)
            for i in np.nonzero((d < -.05) | (dF < -.05) | (g < -14))[0]:
                if WEND[i] < words[i]["e"]: WEND[i] = words[i]["e"]; g[i] = gb[i] = 0
        gb = np.minimum(0, gb + np.where(d > -0.5, np.minimum(dF, 0), 0) * 0.6)
        g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
        for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 9 dB at most
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and a_ not in HITW | FRW and b_e not in HITW | FRW and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
    B = sum(fine(q) * x for q, x in zip(G3, T3_)); global MUSB; MUSB = mus * mk * 10 ** (fine(curve_g(g)) / 20)      # MUSB: the music alone, as it sits in the mix
    return dry_, sfx, bed, g, circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), guard(B))
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
def audible(B, g):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    cg_ = curve_g(g); CV = [10 ** (-1.5 * duck / 20) * 10 ** (fine(q * cg_) / 20) for q in (.45, 1.0, KXB)]; aud = []      # (bass, middle and highs give way differently, see make_bed)
    for k, (f, nm, x, gg, p, how) in enumerate(SY):
        if isinstance(how, tuple): a0_, L2 = ns(F(f - 2)), ns(F(4))
        else: nx_ = min([(f2 - f) % TOTAL for f2, _, _, _, _, h2 in SY if 1.5 < (f2 - f) % TOTAL < 400 and not isinstance(h2, tuple)] + [9]); a0_, L2 = ns(F(f)), ns(min(.12, F(nx_), max(.045, len(x) / SR)))      # (until the next effect starts; a click of 20 ms is measured over 45 ms, not over 120)
        wins = [(a0_, L2)]
        own = np.zeros((2, L2))                       # everything that belongs to this one moment (+-1.5 frames)
        for f2, nm2, x2, g2, p2, h2 in SY:
            if abs(f2 - f) <= 1.5:
                o2 = ns(F(h2[1] if isinstance(h2, tuple) else f2)) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
                own[:, k_] += pan(x2[k_ - o2] * g2 * gS, p2)
        idx = (np.arange(L2) + a0_) % N; BI = B[:, idx]; res = []
        for w0, wl_ in wins: s_ = slice(w0 - a0_, w0 - a0_ + wl_); res.append(max(rms(bp(own[:, s_] * CV[j][idx][s_], *q)) - rms(bp(BI[:, s_] - own[:, s_] * CV[j][idx][s_], *q)) for q, j in zip(BANDS, (0, 1, 1, 1, 1, 2))))
        aud.append((min(res), nm, f, k))
    return aud
WIN12 = 8
def peakof(B):                                       # the loudest 8 frames of the music: MASTERPIECE!, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[MASTER - 5:NOTBAD] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, w, -99))), int(np.argmax(np.where(ins, -99, w)))
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < floor]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low or done: break
        if it == steps - 2 or (stale >= 5 and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min(aim - a_, 4); same_f = [j for j in range(len(SY)) if abs(SY[j][0] - f) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(SY[j][0] - q) for q in BIG) > 1.5 and -9 <= SY[j][0] - f <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        prev = {k: a_ for a_, _, _, k in aud}
    lift = [(round(20 * np.log10(s_[3] / q), 1), round(d_, 1), s_[1] or "-", s_[0]) for s_, q, d_ in zip(SY, G0, DIP) if abs(20 * np.log10(s_[3] / q)) > .1 or d_]
    if not JIT: json.dump({key: [round(20 * np.log10(s_[3] / q), 3), round(d_, 3)] for key, s_, q, d_ in zip(KEY, SY, G0, DIP)}, open(GF, "w"))
    print(f"balance: {it + 1} rounds, {len(lift)} of {len(SY)} effects adjusted (gain dB, band dip dB):", [(float(a_), float(b_), c_, d_) for a_, b_, c_, d_ in sorted(lift, key=lambda q: -abs(q[0]))[:12]]); return DRYSFX, sfx, bed, g, B, aud
DRYSFX, sfx, bed, g, B, aud = balance()
raw = v + B; CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
gain = 0.0; AG = np.zeros(N // 480)                  # AG: a few dB less, for some milliseconds, exactly where the AAC encoder of the final film would overshoot
def aac(x):                                          # the way the film is muxed: AAC 256k and back
    with tempfile.TemporaryDirectory() as td:
        q = ["ffmpeg", "-loglevel", "error", "-y"]; write_wav(td + "/x.wav", x); subprocess.run(q + ["-i", td + "/x.wav", "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True); subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); return read_wav(td + "/a.wav")[0]
for round_ in range(14):
    agc = 10 ** (np.interp(np.arange(N), np.arange(len(AG)) * 480 + 240, ndimage.gaussian_filter1d(ndimage.minimum_filter1d(AG, 3, mode="wrap"), .7, mode="wrap")) / 20)
    for _ in range(16):
        mix = limit(raw * 10 ** (gain / 20)) * agc; l = integrated(mix); gain += -15.0 - l
        if abs(l + 15) < 0.01: break
    y_ = aac(mix)[:, :N]; y_ = np.pad(y_, ((0, 0), (0, N - y_.shape[1]))); up_ = 20 * np.log10(np.abs(signal.resample_poly(y_, 4, 1, axis=-1)).max(0)[:N * 4].reshape(-1, 1920).max(1) + EPS); over = np.maximum(up_ + 1.75, 0)
    if over.max() == 0: break
    AG -= np.where(over > 0, np.minimum(.55 * over + .1, .8), 0)
print(f"AAC guard: {round_ + 1} round(s), deepest {AG.min():.1f} dB at frame {int(np.argmin(AG)) * 480 / SPF:.0f}")
g_ = 10 ** (gain / 20)

# ============================ CHECKS (never loosened) ============================
print("phrase levels before", np.round(lv, 1), "\n              after ", np.round(lv2, 1), "\n  treble tilt fix", np.round(tg, 1))
OK = []
def chk(name, ok, val): OK.append(bool(ok)); print(("PASS " if ok else "FAIL ") + name + ": " + str(val))
tmpw = os.path.join(OUT, "mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1363200 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'This' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
tot = mus * g_; mub = MUSB * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, f - 1):f + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the last block", LAST), ("UGLY", UGLY), ("TWENTY-THREE", TW), ("MASTERPIECE", MASTER), ("the crash", CRASH))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()))
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in (*BIG, FLIP01)) or MASTER <= t_ < NOTBAD for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; m_in, m_out = mo_[MASTER - 6:NOTBAD - 6].max(), np.delete(mo_, np.arange(MASTER - 12, NOTBAD)).max(); chk("MASTERPIECE! is the biggest blow of the film (bed), and with the voice it is within 2 LU of the loudest shouted word", bl["MASTERPIECE"] >= max(bl.values()) and m_in > m_out - 2, f"loudest elsewhere at frame {int(np.argmax(np.where((np.arange(len(mo_)) >= MASTER - 12) & (np.arange(len(mo_)) < NOTBAD), -99, mo_)))}; bed {bl['MASTERPIECE']:.1f} vs {max(q for k_, q in bl.items() if k_ != 'MASTERPIECE'):.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
drop = lambda f, a_=1, b_e=6: (lvb(f - 5, f - .3, tot), lvb(f + a_, f + b_e, tot)); lvs = lambda a_, b_e: rms(dry3b[:, ns(F(a_)):ns(F(b_e))]); dry3b = DRYSFX * g_
d0, d1 = lvb(WIDE + .1, WIDE + 6, SC["sour"] + SC["hook"]) + gain, lvb(WIDE + 8, WIDE + 11, SC["sour"] + SC["hook"]) + gain; pc = chroma(WIDE, WIDE + 6); half = sum(pc[k] * pc[(k + 1) % 12] for k in range(12)) / sum(chroma(LAST, LAST + 6)[k] * chroma(LAST, LAST + 6)[(k + 1) % 12] for k in range(12))
chk("TERRIBLE!: a sour stop (twice as many rubbing semitones as the proud chord before; the band is >= 12 dB down 8 frames later)", half > 2 and d1 < d0 - 12, f"{half:.1f} times; {d0:.1f} -> {d1:.1f} dB")
MAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88]); MIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17]); hist = np.bincount([m_ % 12 for _, m_, d_ in score.CROOK], [d_ for *_, d_ in score.CROOK], 12); kc = sorted(((np.corrcoef(np.roll(p_, k), hist)[0, 1], f"{'C C# D Eb E F F# G Ab A Bb B'.split()[k]} {n_}") for p_, n_ in ((MAJ, "major"), (MIN, "minor")) for k in range(12)), reverse=True); chk("the crooked tune is in a major key (Krumhansl profile)", kc[0][1].endswith("major"), kc[:2])
off_ = [100 * (12 * np.log2(domf(I.chairbar(m_, rng(3)), 0, .3, 150, 1500) / I.m2f(m_))) for _, m_, _ in score.CROOK]; chk("the chair's bars are slightly out of tune (5 to 30 cents each, up and down) and always by the same amount", 4 <= min(map(abs, off_)) and max(map(abs, off_)) <= 30 and min(off_) < 0 < max(off_), np.round(off_).astype(int).tolist())
l1, l2 = lvb(CROOKED, CUTS[2], mus), lvb(LOVE, ZERO - 1, mus); chk("LOVE it!: the lush strings are much bigger than the chair alone (music, >= 6 dB)", l2 >= l1 + 6, f"{l1 + gain:.1f} -> {l2 + gain:.1f} dB")
z_ = lvb(ZERO + .3, WEIRD - 7, tot); chk("0.0: the score board cuts the music off (none from the flap to the weird part)", z_ < -60, f"music {z_:.0f} dB")
dn = [s_ for s_ in SY if "JUDGE" in s_[1]]; dp_ = [domf(s_[2], 0, .4, 100, 1500) for s_ in dn]; chk("the judge has one flat note; for 0.1 it is a semitone better", len(dn) == 2 and abs(12 * np.log2(dp_[1] / dp_[0]) - 1) < .15, np.round(dp_, 1).tolist())
cr_ = float(chroma(CROOKED, BUILT_) @ chroma(WEIRD + 1, STUDY)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the chair's tune < 0.5) and sinks (centre of the music lower)", cr_ < .5 and cenf(mus, WEIRD + 1, STUDY) < cenf(mus, CROOKED, BUILT_), f"{cr_:.2f}; {cenf(mus, CROOKED, BUILT_):.0f} -> {cenf(mus, WEIRD + 1, STUDY):.0f} Hz")
pf = lambda a_, b_e: float(np.mean([.0] + [1.0 * (("fold" in s_[1]) or ("paper" in s_[1]) or ("page" in s_[1]) or ("sheet" in s_[1]) or ("packet" in s_[1]) or ("bird" in s_[1]) or ("elephant" in s_[1]) or ("frog" in s_[1])) for s_ in SY if a_ <= s_[0] < b_e and s_[1]])); chk("the paper world is made of paper (>= 60 % of its effects until the animals stand there)", pf(STUDY, STRANGE) >= .6, f"{100 * pf(STUDY, STRANGE):.0f} %")
lc_ = next(s_ for s_ in SY if s_[1] == "one limp chord")[2]; ce = [cenf(st(lc_), a_, a_ + 4) for a_ in (0, 12)]; chk("UGLY!: the chord goes limp (it sinks and fades)", ce[1] < ce[0] * .9 and rms(lc_[ns(F(13)):]) < rms(lc_[:ns(F(6))]) - 6, f"centre {ce[0]:.0f} -> {ce[1]:.0f} Hz")
one, sh_ = next(s_ for s_ in SY if "one tiny coin" in s_[1]), [s_ for s_ in SY if s_[1] == "a real little coin shower"][0]
def strokes(x): e_ = np.sqrt(np.maximum(ndimage.uniform_filter1d(hp(np.concatenate([np.zeros(2400), x, np.zeros(480)]), 2000) ** 2, 96), 0))[::48]; d_ = np.maximum(np.diff(np.log(e_ + .02 * e_.max())), 0); return len(signal.find_peaks(d_, height=.25, distance=8)[0])
n1, n2 = strokes(one[2]), strokes(sh_[2]); chk("five CENTS! is ONE tiny coin, TWENTY-THREE! a real shower (>= 12 strokes in each of three voices) and >= 10 dB bigger", n1 == 1 and n2 >= 12 and lvs(TW, TW + 3) > lvs(CENTS + 3, CENTS + 5) + 10, f"{n1} vs {n2} strokes; {lvs(CENTS + 3, CENTS + 5):.1f} -> {lvs(TW, TW + 3):.1f} dB (effects)")
r1, r2 = lvb(BRAIN + 1, BRAIN + 8, SC["roll"]), lvb(MASTER - 6, MASTER - .5, SC["roll"]); chk("the drum roll grows into MASTERPIECE! (>= 6 dB)", r2 > r1 + 6, f"{r1 + gain:.1f} -> {r2 + gain:.1f} dB")
inn, out, wi, wo = peakof(mub); chk("MASTERPIECE! is the biggest musical moment of the mix (8-frame level of the music, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 8}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
ex = {k_: float(momentary(np.concatenate([np.zeros((2, SR // 2)), SC[k_], np.zeros((2, SR // 2))], 1)).max()) for k_ in SC}; chk("in the score MASTERPIECE!, TWENTY-THREE! and LOVE it! are the biggest, in this order", sorted(ex, key=ex.get)[-3:] == ["love", "p23", "master"], {k_: round(q, 1) for k_, q in sorted(ex.items(), key=lambda q: -q[1])[:6]})
nm_ = lvb(LAUGH, RESTACK, tot); chk("no music at all in the last laugh", nm_ < -70, f"music {nm_:.0f} dB")
q0, q1 = lvb(LEAF - 1, LEAF, mx), lvb(LEAF, LEAF + min(1.5, max(CREAK - LEAF, 1) - .1), mx); chk("the leaf: light air, not a hole (between -52 and -32 dB), and the landing is almost nothing (2 to 14 dB over it)", -52 < q0 < -32 and 2 <= q1 - q0 <= 14, f"{q0:.1f} -> {q1:.1f} dB")
cx = lvb(CRASH, CRASH + 4, mx); chk("the crash breaks the silence (>= 22 dB over it)", cx > q0 + 22, f"{q0:.1f} -> {cx:.1f} dB")
pz_ = [lvb(x, x + 2, mx) for x in range(FALLEN + 4, FLIP01 - 1)]; nq = [s_[1] for s_ in SY if FALLEN + 1 < s_[0] < FLIP01 - .5]; chk("the long comic pause: only air and two tiny things (between -52 and -26 dB), then the flap (>= 12 dB over it)", -52 < min(pz_) and max(pz_) < -26 and len(nq) <= 2 and top(m3, FLIP01) > np.median(pz_) + 12, f"{min(pz_):.1f} .. {max(pz_):.1f} dB, flap {top(m3, FLIP01):.1f} dB; {nq}")
bl_ = sorted(q["filmFrame"] if q["filmFrame"] > 400 else q["filmFrame"] + TOTAL for q in C["hook"]["blocks"]); chk("the blocks stack through the seam: eight pitched knocks, no gap over 3 frames, each heard", len(bl_) == 8 and max(np.diff(bl_)) <= 3 and min(a_ for a_, nm, *_ in aud if nm.startswith("block:")) >= 2 and abs(top(m3, TOTAL - 4) - top(m3, 1)) < 12, f"frames {bl_}; mix {top(m3, TOTAL - 4):.1f} | {top(m3, 1):.1f} dB")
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
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in CUTS if a not in QUIETC} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS}
need |= {("block " + q["block"], q["filmFrame"]) for q in C["hook"]["blocks"]} | {("pile " + q["block"], q["land"]) for q in C["laugh"]["blocksLand"]} | {(f"fold {w}", f) for w, fs in C["paper"]["folds"].items() for f in fs} | {("sheet " + w, f) for w, f in C["paper"]["sheetsLand"].items()} | {("pops open: " + w, f) for w, f in C["paper"]["popOpen"].items()}
need |= {("animal lands", q["f"]) for q in MV["lands"]} | {("animal grows", q["f"]) for q in MV["prides"]} | {("maker melts", f) for f in C["paper"]["makersMelt"]} | {("board", C["paper"][k_][0]) for k_ in ("boardUp", "boardUp23", "five", "twentyThree")} | {("leaf swings", f) for f in MV["leafSwings"] if f < LEAF - 3}
need |= {("beat " + k_, BT[k_]) for k_ in BT if k_ not in ("study", "end", "endF", "crooked", "wobbly", "folded", "pay", "made", "twenty", "price23", "thinks", "notBad", "look", "laugh", "koala2", "fallen", "restack", "master", "brain", "built", "five", "because", "strangers", "but", "koala", "weird", "leaf0")} | {("beat " + k_, BT[k_]) for k_ in ("built", "leaf0", "end")}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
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
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, LAST, LAST + 5, *CUTS, 35, 60, BUILT_, 132, LOVE, ZERO, ZERO + 8, SUN0, SUN1, POPUP, SHEETS, 280, 300, UGLY, UGLY + 9, CENTS, DROOP, 463, TW, TW + 9, 505, ROLL0, ROLLSTOP, FGO, MASTER, TEARS, 632, 666, YOUR, BUB, TELL, OFF, LEAF - 1, LEAF + 1, FALL, CRASH, FALLEN, PROUD, FLIP01, 848, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
