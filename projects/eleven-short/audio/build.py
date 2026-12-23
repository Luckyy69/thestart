# Sound for "Eleven" (WHY YOU ALWAYS SEE 11:11), Bean Stories: 840 frames @ 30 fps, 1344000 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times come LIVE from the picture on every build: `node out/eleven/cues.mjs` (beats, events, cuts ...) + moves.mjs (blinks, heads, bounces, lit cases, the chevron ...) + voice/words.json.
# THE STORY IN SOUND
#   A lazy island band keeps being interrupted by THE MOTIF: four equal notes, always the same bell, always on A: 11:11 (mot() below; every ordinary clock plays its own crooked digits instead).
#   HOOK = a warm wave, the band; THUNK, they stop; four notes; they carry on.   EVERY SINGLE DAY! = the beach, the whale and the clouds say it.   THE NIGHT = the stars say it, huge; the crab answers with one dry click. Nothing else.
#   THE CITY = twice as fast.   THE MUSEUM = a dusty gavotte, tiles, a hatch.   AWAY! = the waterfall of tiles clatters off.   SPECIAL! = the key turns, it shimmers.   KEEPS it! = a glass lid on velvet.   EVERYWHERE! = a canon of the four notes from all directions.
#   NOT MAGIC = the shimmer is switched off.   COLLECTOR! = the last box falls into its gap, a proud march.   THE LAST LAUGH = fanfare and ship's horn, cut off at 11:12 ... waves ... the fanfare lets its shoulders hang ... four tiny notes, and their fifth is frame 0.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them.
# Everything is built on a CIRCULAR time line (839 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide, squeak

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/eleven-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/eleven/cues.mjs")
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
        rj = rng(int(JIT)); keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {840}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, 840)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "high", "who", "w", "id", "i", "j", "x", "y", "t", "time", "first", "sq", "note") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "days", "night", "weird", "city", "museum", "isle", "crab", "ship"): c[k] = mv(c[k])
        m = mv(m)
    c["motifStep"], c["digitStep"] = c["beatP"] / 4, 2.2      # frames between the notes of the motif at its natural speed / of the ordinary clocks
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/eleven-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (840, 1344000, 64, 48000)
R = np.random.default_rng(20271111); r_ = lambda: rng(int(R.integers(1 << 30)))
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
    for h in (BT["crabBlink"], BT["shipStop"]):       # nothing rings on into the two great silences
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
HOOKB, GLOW, BEACH, WHALE, CLOUDS, NIGHT, GATHER, STARS, NCLOSE, CBLINK, WEIRD, SUNT, PINK, BUS, BUSSTOP, DING, WALL, OVEN, ODING, BELT, THROWS, AWAY, BUT, TSTOP, CLOSER, SPECIAL, CASE, CUSH, KEEPS, PROUD, SEEK, SPECS, EVERY, ALLLIT, BACK, MAGIC, COLL0, COLL, HAS, BUB, TELL, OFF, SHADOW, SHIP, HORN, CPLOP, SSTOP, THINK, SHAKE, SGO, STARE, FLIP, RUNUP = (BT[k] for k in
    ("land", "glow", "beachShow", "whaleUp", "cloudsSet", "night", "gather", "stars", "nightClose", "crabBlink", "weird", "sunTouch", "pink", "bus", "busStop", "liftDing", "wall", "oven", "ovenDing", "belt", "throws", "away", "but", "tileStop", "closer", "special", "case", "tileDown", "keeps", "proud", "seek", "specs", "everywhere", "allLit", "back", "magicOff", "collection", "collector", "has", "bubble", "tell", "labelsOff", "shadow", "ship", "horn", "crabPlop", "shipStop", "think", "shake", "shipGo", "stare", "flip", "runUp"))
EV, CUTS, STEP = C["events"], C["cuts"], C["motifStep"]; BIG = [HOOKB, STARS, AWAY, SPECIAL, EVERY, COLL, HORN]      # the big blows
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
# ---- THE MOTIF: four equal notes, the same bell, the same pitch class. Costumes change, the bell never does
MOT = {}                                             # index in SY -> frames between its notes
def mot(f, sp, g, name, p=0.0, m=81, ring=None, top=1.0, dress=None, soft=None):
    d = ring or min(1.2, max(.16, F(sp) * 2.2)); note = add(nrm(I.eleven(m, rng(11), d, top)), .30 * nrm(I.eleven(m + 12, rng(12), d, top)) if m < 93 else np.zeros(1), *([dress(d)] if dress else []))
    note = lp(note, soft) if soft else note; note = nrm(note); damp = note * np.interp(np.arange(len(note)) / SPF, [0, sp - .5, sp + .4], [1, 1, .12]); MOT[len(SY)] = sp      # (a damper: the next stroke stops the last one, so all four stay equal)
    S(add(*(at(damp if j < 3 else note, F(sp) * j) for j in range(4))), f, g, p, "11:11 " + name)
DEG = [66, 67, 69, 71, 72, 74, 76, 78, 79, 81]
def digits(t, f, g, p, name, up=12): S(add(*(at(add(nrm(I.toypiano(DEG[int(q)] + up, r_(), .28)), .5 * nrm(G.flip(r_()))), F(C["digitStep"]) * j) for j, q in enumerate(t.replace(":", "")))), f, g, p, f"{t}: an ordinary clock, crooked digits " + name)
LIT = MV["lit"]; early = sorted((q for q in LIT if q["f"] < EVERY - 1), key=lambda q: q["f"]); KL = 0
# ---- the events of the picture, by name
for q in EV:
    f, i, kick = q["f"], q["id"], q["kick"]
    if i == "BOXLAND": x = G.box(r_(), .82); S(add(nrm(x), .9 * THUMP(150, 40, .5, .11), .35 * nrm(G.splash(r_(), .3))), f, 1.05, .1, "THUNK: the clock box lands"); [S(tail(nrm(x), .5, c), f, .16, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
    elif i == "digits": mot(f, STEP, .42, "on the clock box", .1, dress=lambda d: .30 * nrm(I.toypiano(69, r_(), .3)))
    elif i == "beachdigits": mot(f, 2.2, .34, "laid on the beach by the sea", -.1, dress=lambda d: .5 * nrm(I.marimba(69, r_(), .3)))
    elif i == "WHALE":
        S(add(nrm(G.splash(r_(), .42, .8)), .9 * THUMP(120, 38, .5, .12)), f, .60, 0, "the whale comes up: a big soft splash"); mot(f, 1.75, .36, "on the whale, deep", 0, dress=lambda d: .9 * nrm(add(nrm(I.marimba(57, r_(), .3)), .7 * nrm(I.marimba(45, r_(), .3)))))
    elif i == "CLOUDS": S(add(THUMP(170, 60, .3, .06), .6 * nrm(lp(G.cloth(r_(), .2, 400, 2600, 1), 3000))), f, .34, 0, "the square clouds click together: fump"); mot(f, 2.6, .34, "in the clouds", 0, dress=lambda d: .6 * nrm(I.steelpan(81, r_(), .4)))
    elif i == "STARS":
        S(add(THUMP(120, 34, .5, .10), .5 * nrm(I.timp(38, r_(), .9))), f, .62, 0, "THE STARS CLICK INTO PLACE"); mot(f, STEP, 1.15, "ALL THE STARS, HUGE", 0, ring=1.1, dress=lambda d: add(1.3 * nrm(I.timp(45, r_(), .8)), 1.0 * nrm(I.dbass(33, r_(), .5)), .8 * nrm(I.eleven(69, r_(), 1.1)), .5 * nrm(I.glock(93, r_(), 1.0)), .5 * nrm(I.celesta(81, r_(), 1.0)), .4 * nrm(I.harp(57, r_(), 1.1))))
        for c, pn in ((0, -1), (1, 1)): S(tail(nrm(add(*(at(nrm(I.eleven(81, rng(11), .5)), F(STEP) * j) for j in range(4)))), 1.0, c), f, .26, pn, "", "start")
        for x, pn in bells(4000, NCLOSE - f + 6, np.linspace(1, .3, 20), 80, (-.9, 0, .9)): S(x, f, .20, pn, "", "start")
    elif i == "SUNTOUCH": S(add(THUMP(110, 40, .8, .18), .35 * nrm(I.glass(75, r_(), .5, .05)), .4 * at(nrm(air(.5, 300, 2400, .2)), 0)), f, .32, 0, "the giant sun touches the sea")
    elif i == "busstop": S(add(.8 * THUMP(130, 60, .2, .05), .5 * nrm(G.clack(r_(), .8)), .30 * nrm(air(.14, 3200, 8000, .1))), f, .26, .3, "the bus stops: clonk")
    elif i == "liftding": S(add(nrm(I.glock(88, r_(), .7)), .3 * nrm(I.glock(100, r_(), .4))), f, .26, .2, "the lift: ding"); S(G.doors(r_(), F(C["city"]["liftDoors"][1] - C["city"]["liftDoors"][0])), f, .10, 0, "the lift doors open", "start")
    elif i in ("TEN42", "THREE17"): S(add(nrm(G.clack(r_(), .9 if i == "TEN42" else 1.2)), .7 * THUMP(170, 62, .25, .05), .5 * nrm(G.box(r_(), 1.3))), f, .46 if i == "TEN42" else .36, 0, ("the wall clock jumps" if i == "TEN42" else "the oven display jumps") + ": clack")
    elif i == "ovending": S(add(nrm(I.glock(95, r_(), .8)), .6 * nrm(I.triangle(r_(), .7))), f, .30, .25, "the oven is done: ding"); S(air(.7, 3400, 8200, .2), f + 1, .030, .3, "a little warm steam", "start")
    elif i == "throws": S(add(nrm(G.tile(r_(), .85)), .6 * nrm(G.flap(r_(), .1, 600, 3000)), .5 * THUMP(180, 80, .2, .04)), f, .30, -.3, "he throws: tack")
    elif i == "AWAY":
        S(add(nrm(G.hatch(r_())), 1.5 * THUMP(150, 38, .8, .19), .6 * nrm(lp(G.clack(r_(), .6), 2500))), f, 1.15, .1, "AWAY!: the hatch flies open")
        for c, pn in ((0, -.7), (1, .7), (2, 0)): S(keep(G.clatter, 51 + c, F(BUT - f - 4), np.array([120, 130, 100, 60, 26, 8]), 1.2 - .1 * c, .6 - .05 * c), f, .30, pn, "the waterfall of tiles clatters away" if c == 0 else "", "start")
    elif i == "tilestop": S(add(nrm(G.tile(r_(), 1.1)), .6 * nrm(I.glock(93, r_(), .5)), .4 * THUMP(170, 90, .15, .03)), f, .20, 0, "the tile 11:11 stops in the light: tk")
    elif i == "SPECIAL":
        S(add(THUMP(140, 46, .5, .11), .6 * nrm(ting(93, .9)), .4 * nrm(I.glass(81, r_(), .5, .02))), f, .50, 0, "SPECIAL!: the light goes up"); mot(f, STEP, .44, "it shimmers", 0, ring=.9, dress=lambda d: add(.5 * nrm(I.celesta(93, r_(), .9)), .4 * nrm(I.harp(69, r_(), .9))))
        for x, pn in bells(4100, CASE - f - 3, np.interp(np.linspace(0, 1, 20), [0, .15, 1], [.6, 1, .35]), 70, (-.9, 0, .9)): S(x, f, .28, pn, "a cloud of tiny bells" if pn == 0 else "", "start")
    elif i == "cushion": S(add(THUMP(140, 70, .2, .05), .5 * nrm(lp(G.cloth(r_(), .14, 250, 1500, 1), 1500))), f, .15, .2, "the tile sinks into velvet: fup")
    elif i == "GLASSCASE": x = G.lid(rng(41)); S(x, f, .54, .2, "KEEPS it!: the glass lid closes, soft and round"); [S(tail(nrm(x), .8, c), f, .15, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
    elif i == "GLASSES": S(add(nrm(G.clack(r_(), 1.15)), .6 * nrm(G.plate(r_(), 1.5, .2)), .6 * THUMP(170, 75, .2, .04)), f, .34, 0, "the big square glasses land: clack")
    elif i == "lit":
        k = min(KL, len(early) - 1); nx = min([e["f"] for e in EV if e["f"] > f] + [f + 12]); mot(f, min(2.2, (nx - f) / 3.8), .26 + .03 * KL, f"a case lights up, {'left' if early[k]['x'] < 0 else 'right'}", .9 * np.sign(early[k]["x"]), m=(81, 93, 69, 93)[KL % 4]); S(G.click(r_()), f, .12, .9 * np.sign(early[k]["x"]), ""); KL += 1
    elif i == "EVERYWHERE":
        S(add(THUMP(170, 38, .7, .15), .4 * nrm(G.clack(r_(), .7)), .8 * nrm(I.timp(38, r_(), .8))), f, 1.15, 0, "EVERYWHERE!: all the lights at once"); ent = (ALLLIT - f - 1) / 8
        for k in range(8): mot(f + round(k * ent), STEP / 2, .30, f"CANON voice {k + 1}", (-.95, .95, -.5, .5, 0, -.8, .8, .2)[k], m=(81, 93, 69, 105, 81, 69, 93, 105)[k], top=.6)
        mot(ALLLIT, STEP, .50, "ALL OF THEM TOGETHER", 0, ring=.8, dress=lambda d: add(.7 * nrm(I.eleven(69, r_(), .8)), .5 * nrm(I.glock(93, r_(), .8)), .4 * nrm(I.marimba(57, r_(), .5))))
        for c, pn in ((0, -1), (1, 1)): S(tail(nrm(add(*(at(nrm(I.eleven(81, rng(11), .5)), F(STEP) * j) for j in range(4)))), .56, c), ALLLIT, .22, pn, "", "start")
        for x, pn in bells(4200, BACK - f - 3, np.linspace(1, .5, 20), 60, (-.9, .9)): S(x, f, .07, pn, "", "start")
    elif i == "MAGICOFF": S(add(nrm(G.clack(r_(), .7)), .6 * nrm(lp(G.tock(r_(), 240, .12), 1800)), .5 * at(nrm(slide(86, 58, .20, .15, .7)), .01)), f, .36, .1, "the magic is switched off: clack")
    elif i == "COLLECTOR": S(add(nrm(G.box(r_(), .7)), THUMP(160, 38, .6, .13), .5 * nrm(G.clack(r_(), .6)), .4 * nrm(ting(86, .6))), f, 1.15, .25, "COLLECTOR!: the last box falls into its gap: KLONK"); [S(tail(nrm(G.box(r_(), .7)), .6, c), f, .20, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
    elif i == "happened": S(add(nrm(I.steelpan(86, r_(), .3)), .5 * nrm(G.tock(r_(), 880))), f, .26, 0, "the bubble pops on 'happened'")
    elif i == "HORN": x = G.horn(F(SSTOP - f - .35)); S(x, f, .62, .1, "THE SHIP'S HORN"); S(THUMP(110, 40, .4, .1), f, .5, .1, ""); [S(tail(nrm(x[:ns(.12)]), F(SSTOP - f - .5), c), f, .12, pn, "", "start") for c, pn in ((0, -1), (1, 1))]
    elif i == "crabplop": S(add(nrm(G.splash(r_(), .2, 1.2)), .9 * nrm(G.tock(r_(), 520, .08))), f, .26, -.4, "the crab drops in on its clock: tok")
    elif i == "SHIPSTOP": S(fades(add(nrm(lp(G.clack(r_(), .55), 3500)), .9 * THUMP(130, 50, .16, .035))[:ns(.15)], 0, .05), f, .55, 0, "11:12. EVERYTHING STOPS: donk")
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .10 + .15 * kick, 0, "event " + i)      # (a new one from the picture)
taken = lambda f, d=1: min(abs(f - s_[0]) for s_ in SY if s_[1]) <= d
# ---- the hook: a warm wave carries the clock in, through the loop
crest = C["hook"]["waveCrestAtCrab"]; woosh(crest, RUNUP - TOTAL, C["hook"]["waveGone"] or 34, .34, 240, 2300, .15, "THE WAVE that carries the clock"); woosh(crest + .5, crest - 5, crest + 20, .10, 2600, 6500, -.3)
for k, f in enumerate(MV["boxBounce"]): S(G.box(r_(), 1.2), f, .20 / (k + 1), .1, "the box bounces: tok")
for h in MV["crabHops"]:
    if not taken(h["f"], 0): S(G.flap(r_(), .06, 500, 2400), h["f"], .10, -.3, "the crab is jolted up")
    if not taken(h["land"], 0): S(add(nrm(G.tock(r_(), 760, .07)), .5 * nrm(G.tock(r_(), 1240, .05))), h["land"], .20, -.3, "the crab is back on its clock: tok")
# ---- every single day
S(G.wave(71, F(CUTS[1] - CUTS[0]) + .05, .05, 300, 3000, .7), CUTS[0], .17, .2, "the sea draws back over the sand", "start"); woosh(WHALE - 1, CUTS[1] - 1, WHALE + 6, .13, 180, 1500, 0, "the water rises"); fl_ = sorted(MV["falls"], key=lambda q: q["f"])
for k, q in enumerate(q for q in fl_ if q["first"] < 100): S(G.box(r_(), 1.0 + .12 * k), q["f"], .34, .6 * np.sign(q["x"]), f"another clock box on the pile ({k + 1})")
# ---- the night
for x, pn in bells(4300, STARS - GATHER, np.linspace(.15, 1, 20), 60): S(x, GATHER, .15, pn, "the stars begin to fly" if pn < 0 else "", "start")
woosh(STARS - .5, GATHER, STARS + 5, .16, 500, 5200, 0); mot(NCLOSE + .5, min(STEP, (CBLINK - NCLOSE - 4.4) / 3), .24, "an echo from very far away", .3, soft=2600)
# ---- THE CRAB: one dry click, always the same
for f in MV["crabBlinks"]: S(G.click1(rng(77)), f, .62 if f == CBLINK else .16 if SSTOP < f < SGO else .30, 0 if f == CBLINK else -.3, "THE CRAB ANSWERS: one dry click" if f == CBLINK else "the crab blinks: click")
# ---- the weird part, the city
mot(PINK, STEP, .15, "strange, over the pink sea", .2, dress=lambda d: .5 * nrm(I.glass(81, r_(), .25, .02)))
S(G.motor(r_(), F(BUSSTOP - BUS) + .05), BUS, .16, .5, "the bus rolls in", "start")
for q in MV["flips"]: digits(q["t"], q["f"], .20 if q["i"] < 2 else .34, .2 if q["i"] % 2 else -.2, "" if q["i"] < 2 else "!")
# ---- the museum: tiles into the hatch
for k, f in enumerate(C["museum"]["tileFalls"]): S(add(nrm(G.tile(r_(), 1.1 - .06 * k)), at(.6 * nrm(lp(slide(80 - k, 64 - k, .10, .2), 3000)), .02), at(.55 * nrm(lp(G.tile(r_(), .55), 2200)), F(3.4))), f, .24, .45, f"tile {k + 1} drops through the hatch: tack ... tok")
S(add(nrm(G.clack(r_(), .75)), .4 * THUMP(150, 70, .2, .04)), BUT, .20, -.2, "a spotlight goes on: clack"); S(nrm(slide(74, 81, F(TSTOP - BUT) * .95, .1, .7)) * np.linspace(1, .3, ns(F(TSTOP - BUT) * .95)), BUT + 1, .035, -.3, "something glides in", "start")
mot(WF["eleven2"], STEP, .22, "softly: but this one?", 0, dress=lambda d: .4 * nrm(I.musicbox(81, r_(), .6)))
g0 = C["museum"]["glassFalls"][0]; S(add(nrm(slide(98, 84, F(KEEPS - g0) * .96, .06, 1.6)), .35 * nrm(air(F(KEEPS - g0) * .96, 1500, 6000, .8))), g0, .055, .2, "the glass comes down", "start")
for f in MV["glassBounce"]: S(modal(.16, [(1980, 1, .05), (2637, .6, .03)], r_()), f, .10, .2, "the glass settles: tik")
mot(KEEPS + 13, 2.2, .13, "asleep under glass", .2, soft=1900)
# ---- looking for it, everywhere
g1 = C["museum"]["glassesFall"][0]; S(slide(96, 76, F(SPECS - g1) * .95, .12, 1.6), g1, .06, 0, "something square falls", "start")
for f in MV["specsBounce"]: S(add(nrm(G.clack(r_(), 1.5)), .4 * nrm(G.tock(r_(), 900))), f, .13, 0, "they bounce on his nose: tk")
for q in early:
    if not taken(q["f"]): S(G.click(r_()), q["f"], .32, .9 * np.sign(q["x"]), "a case lights up: click")
for f in sorted({q["f"] for q in LIT if q["f"] >= EVERY - 1}): qs = [q for q in LIT if q["f"] == f]; S(add(*(at(nrm(I.glock(93 + (2, 5, 7, 9)[int(q["y"] * 3.9)], r_(), .3)), .004 * j) for j, q in enumerate(qs))), f, .22 + .16 * (len(qs) < 3) + .10 * (f >= ALLLIT - 1), float(np.clip(np.mean([q["x"] for q in qs]) + .5 * (-1) ** f, -1, 1)), f"{len(qs)} cases light up")
# ---- the clock isn't magic
for x, pn in bells(4400, MAGIC - BACK - 1.5, np.array([.8, 1, 1, .9, .8]), 34): S(fades(x[:ns(F(MAGIC - BACK) - .02)], .001, .04), BACK, .10, pn, "a halo of tiny bells round the clock" if pn < 0 else "", "start")
mot(WF["clock"], min(STEP, (MAGIC - WF["clock"] - 4) / 3.4), .16, "with a halo", .1)
# ---- the collector
for q in fl_:
    if q["first"] > 600: lb = C["isle"]["lastBoxFalls"][0]; S(add(nrm(slide(96, 62, F(q["f"] - lb) * .96, .14, 1.5)), .4 * nrm(air(F(q["f"] - lb) * .96, 500, 3000, .9))), lb, .10, .3, "the last box falls", "start")
mot(COLL + 10, STEP, .26, "the whole wall of clocks", 0, dress=lambda d: .6 * nrm(I.marimba(69, r_(), .3)))
# ---- the end: TELL ME, the round chevron, the shadow
S(add(nrm(I.pizz(50, r_(), .5)), .6 * nrm(ting(93))), HAS, .20, 0, "a soft downbeat"); S(add(nrm(I.steelpan(93, r_(), .3)), .4 * nrm(G.tock(r_(), 1100))), TELL, .28, 0, "TELL ME pops on 'Tell'"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tock(r_(), 640))), OFF, .16, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tock(r_(), 980), f, .11, 0, "the chevron bounces")
sd_ = F(SHIP - SHADOW) * .97; S(lp(colored(ns(sd_), r_(), 1.4), 260, 2) * np.linspace(.15, 1, ns(sd_)) ** 1.5 + .06 * THUMP(90, 50, sd_, .3), SHADOW, .22, .4, "a very big shadow falls", "start")
# ---- THE LAST LAUGH
woosh(SHIP + 2, SHIP - 3, SSTOP - 1, .40, 160, 1900, .3, "the giant ship pushes the sea aside")
S(add(*(at(nrm(I.tamb(r_(), .09)) * (.7 + .3 * (j % 2)), F(1.64) * j) for j in range(int((SSTOP - SHIP - 6) / 1.64)))), SHIP + 4, .16, -.4, "everybody waves, the bunting jingles", "start")
for q in MV["crabClock"]: S(add(nrm(G.flip(r_())), .6 * nrm(G.click1(rng(77)))), q["f"], .16 if q["f"] < FLIP else .12, -.3, f"the crab's clock flips to {q['time']}: tk")
woosh((SSTOP + SGO) / 2 + 1, SSTOP + 1, SGO + 2, .052, 220, 1500, -.2, "only a wave")
S(add(THUMP(100, 48, .35, .08), .4 * nrm(lp(G.creak(r_(), .2, 200, 260, 40), 1500))), SGO, .16, .2, "the ship turns away"); woosh(SGO + 6, SGO, FLIP, .10, 200, 1500, .5)
mot(FLIP, (TOTAL - FLIP) / 4, .20, "tiny: the next one is already on its way", -.3, m=93, top=.6)
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["land"], h["w"]; cut_ = lambda q: sum(c <= q for c in CUTS)
    if not taken(f, 1.0): S(add(nrm(I.pizz(62, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .32 if EVERY < f < BACK else .18, 0, f"{w} hops")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .4 * nrm(G.tock(r_(), 380)), 1.2 * nrm(I.shaker(r_(), .05)) if SHIP < z < SSTOP else np.zeros(1)), z, .18 + .8 * h["h"] + (.12 if SHIP < z < SSTOP else 0), 0, f"{w} lands")
HEADS = [q for q in MV["heads"] if q["f"] < STARE]
for q in HEADS:
    f, w = q["f"], q["who"]
    if taken(f, 1.01): continue
    S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900))), f, .035 if SSTOP < f < SGO else .14, 0, f"{w} turns" if f < SHAKE - 1 else f"{w} shakes his head")
if not taken(SHAKE): S(nrm(G.flap(r_(), .07, 500, 2200)), SHAKE, .035, 0, "bean shakes his head")
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (WEIRD < f < BUS or CLOSER < f < SPECIAL or MAGIC < f < COLL0 or HAS < f < TELL) and not taken(f, 2) and not any(0 <= f - c <= 4 for c in CUTS): S(pip(1500), f, .07, 0, f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own (never when the ship is gone)
QUIETC = (STARE,); own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - q) for q in QUIETC) <= 1 or min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .11, 900, 4600, (-1) ** nc * .25, f"cut {a}"); nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.05), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in place])
isle, city_, mus_ = sm(isin("isle") * np.array([.8 if NIGHT <= f < WEIRD else 1.0 for f in range(TOTAL)])), sm(isin("city")), sm(isin("museum"))
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
swellw = np.stack([.45 + .55 * (.5 + .5 * np.sin(TAU * 9 * TIME * SR / N + q)) ** 1.6 for q in (0, .7)]); roomh = np.stack([sum(a * np.sin(TAU * round(f * N / SR) * TIME * SR / N) for f, a in ((60, 1), (120, .5), (180, .25)))] * 2)      # nine slow waves in the whole film, a whole number: they close over the loop
amb = (noise2(1.0, 160, 900, .0085) + noise2(.6, 900, 4200, .0032) * swellw) * swellw * isle + noise2(1.0, 60, 500, .003) + (noise2(1.0, 90, 700, .006) + noise2(.8, 700, 2600, .0014)) * city_ + (roomh * .0010 + noise2(1.0, 120, 800, .0032)) * mus_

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
wr[[i for i, w in enumerate(words) if w["w"] in ("AWAY!", "SPECIAL!", "EVERYWHERE!", "COLLECTOR!")]] += 2.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = [HOOKB, STARS, AWAY, EVERY, COLL]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames (for the motif: until its last note)
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((HOOKB, 4), (AWAY, 3), (KEEPS, 3), (COLL, 3), (HORN, 3))])      # the blow is the star: the band steps back for it
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for k0, ((f, *_), d_) in enumerate(zip(SY, DIP)):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18 + int(12 * MOT.get(k0, 0))) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (CBLINK - .5, 1), (CBLINK - .2, 0), (WEIRD - .5, 0), (WEIRD, 1), (SSTOP - 2, .3), (SSTOP - .5, 0), (SGO - .5, 0), (SGO, 1), (TOTAL, 1)])      # the two silences are dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16], [0, 8, 8, 0]))
for f in (*(STARS + STEP * j for j in (1, 2, 3)), KEEPS, SPECIAL): HK = np.maximum(HK, np.interp(TIME - F(f), [-.02, -.006, .055, .085], [0, 6, 6, 0]))      # the four strokes of the night, the lid, the light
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
        else: nx_ = min([f2 - f for f2, _, _, _, _, h2 in SY if f2 - f > 1.5 and not isinstance(h2, tuple)] + [9]); a0_, L2 = ns(F(f)), ns(min(.12, F(nx_), max(.045, len(x) / SR)))      # (until the next effect starts; a click of 20 ms is measured over 45 ms, not over 120)
        sp_ = MOT.get(k); wins = [(a0_, L2)] if sp_ is None else [(ns(F(f + j * sp_)), ns(min(.12, F(sp_) * .9))) for j in range(1 if "CANON" in nm else 4)]; a0_, L2 = a0_, wins[-1][0] + wins[-1][1] - a0_
        own = np.zeros((2, L2))                       # everything that belongs to this one moment (+-1.5 frames)
        for f2, nm2, x2, g2, p2, h2 in SY:
            if abs(f2 - f) <= 1.5:
                o2 = ns(F(h2[1] if isinstance(h2, tuple) else f2)) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
                own[:, k_] += pan(x2[k_ - o2] * g2 * gS, p2)
        idx = (np.arange(L2) + a0_) % N; BI = B[:, idx]; res = []
        for w0, wl_ in wins: s_ = slice(w0 - a0_, w0 - a0_ + wl_); res.append(max(rms(bp(own[:, s_] * CV[j][idx][s_], *q)) - rms(bp(BI[:, s_] - own[:, s_] * CV[j][idx][s_], *q)) for q, j in zip(BANDS, (0, 1, 1, 1, 1, 2))))
        aud.append((min(res), nm, f, k))               # (the motif: its weakest note counts; a voice of the canon: its entry)
    return aud
WIN12 = 8
def peakof(B):                                       # the loudest 8 frames of the music: the rescue fanfare, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[SHIP - 2:SSTOP] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, w, -99))), int(np.argmax(np.where(ins, -99, w)))
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=1.0, aim=2.0, cap=7.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < floor]
        sc = (len([1 for a_, _ in low if a_ < 0]), -min(a_ for a_, *_ in aud))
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
chk("length 1344000 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Why' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the clock lands", HOOKB), ("STARS", STARS), ("AWAY", AWAY), ("EVERYWHERE", EVERY), ("COLLECTOR", COLL), ("the horn", HORN + 6))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()))
t3 = np.argsort(-b3)[:12]; bigs = [HOOKB, WHALE, STARS, AWAY, SPECIAL, EVERY, ALLLIT, COLL, SHIP, HORN]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in bigs) for t_ in t3), f"frames {sorted(t3.tolist())}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
MS = [(SY[k], sp_) for k, sp_ in MOT.items()]; dev, eq = [], []
for (f, nm, x, *_), sp_ in MS:                       # measured on the sound itself: every note on A, all four equally loud and equally long apart
    pk = [np.abs(x[ns(F(j * sp_)):ns(F((j + .5) * sp_))]).max() for j in range(4)]; eq.append(20 * np.log10(max(pk) / min(pk))); h_ = np.concatenate([np.zeros(960), x]); e_ = np.sqrt(ndimage.uniform_filter1d(hp(h_, 500) ** 2, 96)); on = [max(range(ns(F(j * sp_)) + 960 - 720, ns(F(j * sp_)) + 960 + 720, 24), key=lambda i: e_[i + 48] - e_[max(i - 48, 0)] if i + 48 < len(e_) else -1) - 960 for j in range(4)]
    dev += [abs((12 * np.log2(domf(x, j * sp_ + .1, min(.09, F(sp_) * .85), 300) / 440) + 6) % 12 - 6) for j in range(4)]; eq.append(60 * np.ptp(np.diff(on)) / 1600 / 2)
chk(f"THE MOTIF: {len(MS)} statements, every one of four equal notes on the same pitch class A (within 35 cents; within 3 dB; evenly spaced)", max(dev) < .35 and max(eq) < 3, f"worst pitch {100 * max(dev):.0f} cents, worst inequality {max(eq):.1f} in {MS[int(np.argmax(eq)) // 2][0][1]}")
am = {nm: a_ for a_, nm, f, k in aud if k in MOT}; chk("  every single note of it is heard in the finished bed (its weakest note, in the canon every entry, >= 0 dB over the rest in its best octave band)", min(am.values()) >= 0, f"weakest: {min(am, key=am.get)} {min(am.values()):.1f} dB")
lm = lambda s_: rms(st(s_[2] * s_[3])[:, :ns(F(12))]); mg = {s_[1]: lm(s_) for s_, _ in MS}; stars_ = next(q for n_, q in mg.items() if "HUGE" in n_); chk("the night plays it bigger than anybody else (>= 3 dB over every other single statement)", all(stars_ >= q + 3 for n_, q in mg.items() if "HUGE" not in n_), f"{stars_:.1f} dB, next {max(q for n_, q in mg.items() if 'HUGE' not in n_):.1f}; the echo {next(q for n_, q in mg.items() if 'echo' in n_):.1f}")
ck_ = next(s_ for s_ in SY if "ANSWERS" in s_[1]); e_ = np.cumsum(ck_[2] ** 2); lc = np.searchsorted(e_, .99 * e_[-1]) / SR; q_ = lvb(CBLINK + 2, max(CBLINK + 5, WEIRD - 7), tot); qb = lvb(CBLINK + 3, max(CBLINK + 5, WEIRD - 7)); chk("the crab answers with ONE dry click: < 40 ms, nothing else on that place, no music after it, and it stands >= 12 dB over what follows", lc < .04 and sum(abs(s_[0] - CBLINK) <= 3 for s_ in SY) == 1 and q_ < -70 and top(b3, CBLINK) > qb + 5 and rms(b1[:, ns(F(CBLINK)):ns(F(CBLINK)) + 960]) > qb + 12, f"{1000 * lc:.0f} ms, click {rms(b1[:, ns(F(CBLINK)):ns(F(CBLINK)) + 960]):.1f} dB, then {qb:.1f} dB, music {q_:.0f} dB")
cr = float(chroma(0, HOOKB) @ chroma(WEIRD + 1, BUS)); cr2 = float(chroma(HAS, SHADOW) @ chroma(WEIRD + 1, BUS)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the island < 0.5)", max(cr, cr2) < .5, f"{cr:.2f} / {cr2:.2f}")
def busy(x, a_, b_e): e_ = np.sqrt(np.maximum(ndimage.uniform_filter1d((hp(x, 300) ** 2).mean(0), 480), 0))[ns(F(a_)):ns(F(b_e))][::240]; d_ = np.maximum(np.diff(np.log(e_ + 1e-4)), 0); return len(signal.find_peaks(d_, height=.12, distance=8)[0]) / F(b_e - a_)
by = (busy(mus, HAS + 1, SHADOW), busy(mus, BUS + 1, WALL - 1)); chk("the city is busier than the island (attacks per second in the music, >= 1.4 times)", by[1] >= 1.4 * by[0], f"{by[0]:.1f} -> {by[1]:.1f} per second")
dc = [q["t"] for q in MV["flips"]]; chk("every ordinary clock plays crooked digits (never two equal neighbours), 11:11 alone is four times the same", all(a_ != b_ for t_ in dc for a_, b_ in zip(t_.replace(":", ""), t_.replace(":", "")[1:])), dc)
la_, lb_, lc_ = lvb(THROWS + 3, AWAY - 1), lvb(AWAY, AWAY + 8), lvb(BUT - 3, BUT - 1); chk("AWAY!: the waterfall breaks out (>= 9 dB over the belt) and clatters away (>= 12 dB down before 'But')", lb_ > la_ + 9 and lc_ < lb_ - 12, f"{la_:.1f} -> {lb_:.1f} -> {lc_:.1f} dB")
hf = lambda a_, b_e: rms(hp(b1, 5000)[:, ns(F(a_)):ns(F(b_e))]); chk("SPECIAL!: it shimmers (over 5 kHz >= 9 dB more than before)", hf(SPECIAL, SPECIAL + 16) > hf(CLOSER + 3, SPECIAL - 3) + 9, f"{hf(CLOSER + 3, SPECIAL - 3):.1f} -> {hf(SPECIAL, SPECIAL + 16):.1f} dB")
kd, cd = top(dry3, KEEPS), top(dry3, COLL); chk("KEEPS it!: the lid is soft (>= 6 dB under the COLLECTOR's box, effects) and still a moment (>= 6 dB over the bed before it)", kd < cd - 6 and top(b3, KEEPS) > lvb(CASE + 2, CUSH - 1) + 6, f"{kd:.1f} vs {cd:.1f} dB; bed {lvb(CASE + 2, CUSH - 1):.1f} -> {top(b3, KEEPS):.1f}")
cn = [s_ for s_, _ in MS if "CANON" in s_[1]]; chk("EVERYWHERE!: the canon comes from all directions (8 voices, hard left to hard right, three octaves, one after the other)", len(cn) == 8 and min(s_[4] for s_ in cn) < -.9 and max(s_[4] for s_ in cn) > .9 and len({round(domf(s_[2], .1, .06) / 220) for s_ in cn}) >= 2 and len({s_[0] for s_ in cn}) >= 7, [(s_[0], round(s_[4], 1)) for s_ in cn])
mh, mo_ = lvb(BACK + 2, MAGIC - 1, SC["halo"]), lvb(MAGIC + 1, MAGIC + 5, tot); chk("the magic is switched off on 'magic' (music >= 15 dB down)", mo_ < mh + gain - 15, f"{mh + gain:.1f} -> {mo_:.1f} dB")
fa, fb = lvb(SSTOP - 5, SSTOP - .4, mx), lvb(SSTOP + 5, SSTOP + 8, mx); ps_ = [lvb(x, x + 2, mx) for x in range(SSTOP + 5, SGO - 2)]; chk("11:12: the fanfare stops dead (>= 25 dB down within 5 frames), no music at all in the pause", fb < fa - 25 and lvb(SSTOP + .5, SGO - .2, tot) < -70, f"{fa:.1f} -> {fb:.1f} dB, music {lvb(SSTOP + .5, SGO - .2, tot):.0f} dB")
chk("the comic pause: only waves, but not a hole (between -52 and -32 dB)", -52 < min(ps_) and max(ps_) < -32, f"{min(ps_):.1f} .. {max(ps_):.1f} dB")
inn, out, wi, wo = peakof(mub); chk("the rescue fanfare is the biggest musical moment of the mix (8-frame level of the music, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 8}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
ex = {k_: float(momentary(np.concatenate([np.zeros((2, SR // 2)), SC[k_], np.zeros((2, SR // 2))], 1)).max()) for k_ in SC}; chk("in the score the rescue, EVERYWHERE!, the COLLECTOR and the night are the biggest", set(sorted(ex, key=ex.get)[-4:]) == {"rescue", "canon", "coll", "night"}, {k_: round(q, 1) for k_, q in sorted(ex.items(), key=lambda q: -q[1])[:6]})
sg = SC["sag"].mean(0); sp1, sp2 = domf(sg, SGO + 7, .07, 200, 1200), domf(sg, FLIP - 4, .07, 200, 1200); chk("the sagging fanfare really sags (its last note falls >= 4 semitones)", 12 * np.log2(sp1 / sp2) >= 4, f"{sp1:.0f} -> {sp2:.0f} Hz")
lf = [(s_, sp_) for s_, sp_ in MS if s_[0] == FLIP]; chk("the tiny flip leads into frame 0: four even steps, the fifth is the first beat of the film", len(lf) == 1 and abs(FLIP + 4 * lf[0][1] - TOTAL) < .01 and lvb(TOTAL - 8, TOTAL, tot) > -70 and abs(top(m3, TOTAL - 5) - top(m3, 1)) < 12, f"step {lf[0][1]:.2f} frames; mix {top(m3, TOTAL - 5):.1f} | {top(m3, 1):.1f} dB")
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
    L_ = len(x) if isinstance(how, tuple) or how == "start" or nm.startswith("11:11") else min(len(x), ns(.15)); f0_ = how[1] if isinstance(how, tuple) else f; i0 = ns(F(f0_)); k3 = ns(F(3)); idx = (np.arange(-k3, L_ + k3) + i0) % N; pat_ = np.asarray(x[:L_]); PV = np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]); pat0 = np.pad(x, (k3, L_ + k3))[:L_ + 2 * k3]; w_ = PV @ REST[:, idx]
    cc = signal.correlate(w_ + pan(pat0 * gg, p).T @ PV, pat_, "valid", "fft"); lag = (int(np.argmax(cc)) - k3) / SPF; cor.append((abs(lag), nm, f, lag))
    if abs(o_) > 1: bad.append((nm, f, round(float(o_), 2)))
worst = max(abs(onset(x, h_) - f if isinstance(h_, tuple) else onset(x, h_)) for f, nm, x, gg, p, h_ in SY); chk(f"event sync: all {len(SY)} effects start (sweeps on cuts: peak) within 1 frame", not bad, bad or f"worst {worst:.2f} frames")
cor.sort(reverse=True); chk("event sync, found again in the finished effects track by cross-correlation: within 1 frame", cor[0][0] <= 1, [(c_[1], c_[2], round(c_[3], 2)) for c_ in cor[:3]])
aud.sort(); chk("every effect stands out of the rest of the bed in at least one octave band (>= 0 dB)", aud[0][0] >= 0, [(a_[1], round(a_[2], 1), round(a_[0], 1)) for a_ in aud[:14]])
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in CUTS if a not in QUIETC} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["land"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS}
need |= {("crab blinks", f) for f in MV["crabBlinks"]} | {("the crab's clock", q["f"]) for q in MV["crabClock"]} | {("crab hops", h["f"]) for h in MV["crabHops"]} | {("crab lands", h["land"]) for h in MV["crabHops"]} | {("a box falls", q["f"]) for q in MV["falls"]} | {("display", q["f"]) for q in MV["flips"]} | {("case lit", q["f"]) for q in LIT}
need |= {("bounce", f) for k_ in ("boxBounce", "specsBounce", "glassBounce") for f in MV[k_]} | {("tile falls", f) for f in C["museum"]["tileFalls"]} | {("starts to fall", q) for q in (g0, g1, C["isle"]["lastBoxFalls"][0])}
need |= {("beat " + k_, BT[k_]) for k_ in ("land", "glow", "beachShow", "whaleUp", "cloudsSet", "gather", "stars", "crabBlink", "sunTouch", "pink", "bus", "busStop", "liftDing", "wall", "oven", "ovenDing", "throws", "away", "but", "tileStop", "special", "tileDown", "keeps", "specs", "lit1", "lit2", "lit3", "lit4", "everywhere", "allLit", "back", "magicOff", "lastBox", "collector", "has", "bubble", "tell", "labelsOff", "shadow", "ship", "horn", "crabPlop", "shipStop", "crabClock12", "shake", "shipGo", "flip")}
need |= {("another box on the pile", f) for f in C["days"]["boxesFall"]}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Crunch": "70 79 77 74 75 80 72 74 70 77 84 82 79 75 76 77 74 75", "(own film) Crunch study": "65 74 70 72 67 69 76 70 74 69 65", "(own film) Crunch gavotte": "74 79 71 72 74 67", "Imperial March": "55 55 55 51 58 55 51 58 55 62 62 62 63 58 54 51 58 55", "Dies irae": "65 64 65 62 64 60 62 62", "Toccata in D minor": "69 67 69 67 65 64 62 61 62", "Doggie in the Window": "71 71 69 67 62 64 62 64 67 71 71 71 69 71 69", "Funeral March (Chopin)": "58 58 58 58 61 60 60 58 58 57 58", "Funeral March of a Marionette": "61 66 66 65 66 68 61 66 66 65 66 68", "Pathetique": "67 72 72 74 75 76 77 68",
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
    E_ = sorted({0, 6, HOOKB, HOOKB + 5, GLOW, 47, *CUTS, WHALE, CLOUDS, GATHER, STARS, 121, CBLINK - 5, CBLINK, 145, SUNT, PINK, BUSSTOP, DING, 260, 297, THROWS, AWAY + 8, 378, TSTOP, SPECIAL, 456, KEEPS, 497, SPECS, 556, ALLLIT, 602, MAGIC, 674, COLL, COLL + 6, 712, 740, TELL, SHADOW, HORN, 785, SSTOP, SSTOP + 5, SGO, FLIP, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
