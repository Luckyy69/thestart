# Sound for "You too" (WHY YOU SAY YOU TOO), Bean Stories: 768 frames @ 30 fps, 1228800 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no singing, no animals, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music), tunes.py (well-known tunes, only for the check).
# Times AND PLACES come LIVE from the picture on every build: `node out/youtoo/cues.mjs` (beats, events, cuts, per-frame tables ...) + moves.mjs (blinks, heads, landings, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   ONE POLITE MOTIF: a question (the waiter) and an answer (YOU TOO). LID UP = silver and a warm chord. YOU TOO! = the answer, much too early, a semitone too high, on two heavy letter boards: the biggest hits of the film.
#   THE TOTAL STOP = no music: evening air and ONE slow lantern creak whose dry ticks are the only things that move (his eyes, one eyebrow).   WHY?! = two boards fall flat and dry.   THE WEIRD PART = a cloud over the music; the lanterns come on as rising plucks.
#   THE KITCHEN = pizzicato, pots and pans in double tempo; word plates = the notes of the question, five slabs = the five notes of the answer; HALFWAY = the answer over the top of half a question.
#   BARELY ANYTHING = everything stops; one dry tick.   THE WALL = a long broad wooden slide into a grand, shabby organ.   READY-MADE = pop, whoosh, stamp.   THANKS / BYE / YOU TOO = three gags with the answer.   TOO FAST = MOUTH zips away; BRAIN gets as far as one slow note.
#   THE LAST LAUGH = the question, clack, a long dignified pause with a muffled wooden rhythm in it (wood under a lid; nothing wet, no mouth), lid up: one small lonely glass tick.
# REBUILD: nice -n 5 python3 projects/youtoo-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the music make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (767 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/youtoo-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/youtoo/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "meal", "youtoo", "stop", "weird", "hatch", "kitchen", "build", "halfway", "tidy", "wall", "grab", "thanks", "bye", "youtoo2", "choir", "race", "ending", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "hops"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/youtoo-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search("[A-Za-z]", w["w"])]      # (a pause is no word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (768, 1228800, 64, 48000)
R = np.random.default_rng(20291224); r_ = lambda: rng(int(R.integers(1 << 30)))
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
B_ = BT; YOU_, TOO_, STOP, WHY_, COVER, SEND, DARK, SLIDE, SLID, BOXOUT, BOXON, STAMP, CLAP, REGRET, GO, FINB, BLINK, NOD1, NOD2, LBACK, LDOWN, MUNCH, MUEND, LUP, EMPTY, GULP, NEXT, NEXTD, OFF = (BT[k] for k in ("you", "too", "stop", "why", "cover", "send", "dark", "slide", "slid", "boxOut", "boxOn", "stamp", "clap", "regret", "go", "finish", "blink", "nod1", "nod2", "lidBack", "lidDown", "munch", "munchEnd", "lidUp", "empty", "gulp", "lidNext", "lidNextDown", "labelsOff"))
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; EF = {q["id"]: q["f"] for q in EV}; MEAL, FIN, LCLAP = EF["MEAL"], EF["FINISH"], EF["LIDCLAP"]
BLOWS = {0: 9.4, MEAL: 9.6, YOU_: 11.0, TOO_: 14.8, SEND: 9.5, SLID: 10.6, STAMP: 10.0, FIN: 10.4}      # the big blows: so many dB over the median of the bed; YOU TOO! is the biggest
BIG = [*BLOWS, BOXON, LCLAP, GO, LDOWN]; LAST_ = {}                      # ... and what else may be loud (LAST_: how long a big moment lasts, 14 frames if not said)
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [STOP + .3, DARK]                           # the total stop, and the kitchen that goes dark: nothing rings on into them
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
def gl(who, a, b): return nrm(G.whirr(r_(), F(b - a) * .92, 12, 20)) + .5 * nrm(bp(colored(len(tt(F(b - a) * .92)), r_(), .6), 500, 2600, 1) * np.sin(np.pi * np.linspace(0, 1, len(tt(F(b - a) * .92)))))      # something broad glides by itself
def mar(m, d=.4): return nrm(I.marimba(m, r_(), d))
def pz(m, d=.25): return nrm(I.pizz(m, r_(), d))
def blk(m=0): return nrm(G.block(r_(), m))
def pan_(k=1.0, d=.2): return nrm(I.panhit(r_(), k, d))
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
cut_ = lambda q: sum(c <= q for c in CUTS)
XB = lambda f: px("bean", f)
QN, AN = [q[1] for q in score.QUESTION], [q[1] for q in score.ANSWER]; W_ = score.WRONG; MISS = []; LNOTE = (65, 69, 72, 77)      # QN / AN: the notes of the question and of the answer
PANS = [[f for f in range(SH[8] + 1, DARK - 1) if q[f] <= q[f - 1] and q[f] < q[f + 1] and max(q[f - 4:f]) > .04] for q in C["frames"]["pans"]]      # when the lids of the three pans come down
# ---- the events of the picture, by name
def lidlift(f, g, nm, big=False): S(add((.40 if big else 1.0) * nrm(G.shimmer(r_(), (77, 81, 84, 89, 93, 96), .6 if big else .5)), (.35 if big else .55) * nrm(sum(np.pad(nrm(I.harp(m, r_(), .9)), (ns(.012 * i), ns(.1) - ns(.012 * i))) for i, m in enumerate((53, 60, 65, 69, 72, 76)))), (.25 if big else .5) * nrm(I.gbell(81, r_(), 1.0)), (2.4 if big else .3) * fades(THUMP(150, 50, .24, .055)[:ns(.10)], 0, .02), (1.9 if big else 0) * fades(nrm(G.boom(r_(), .3, 43.65))[:ns(.10)], 0, .02), .25 * flp()), f, g, px("lid", f), nm)
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i == "LIDOPEN": lidlift(f, 1.1, "FRAME 0: the lid is up: silver light and a warm chord: DLINGGG", True); [S(nrm(G.shimmer(r_(), q_, .8, 12)), f + 4.7, .20, p_, "... and the silver runs up into the evening" if p_ < 0 else "", "start") for q_, p_ in (((84, 89, 93, 96), .6), ((81, 84, 91, 93), -.6))]
    elif i == "lidlands": S(add(nrm(G.block(r_(), -1)), .7 * nrm(I.woodbox(57, r_(), .3)), .3 * pan_(.9), .4 * nrm(I.woodblock(81, r_()))), f, .40, px("lid", f), "the lid lands on the cart: tock")
    elif i == "MEAL": S(add(1.7 * THUMP(150, 50, .4, .10), .8 * nrm(I.taiko(r_(), 41, .7, .2)), .7 * nrm(G.shimmer(r_(), (77, 81, 84, 88), .5, 10)), .6 * nrm(sum(nrm(I.harp(m, r_(), .9)) for m in (53, 60, 65, 69, 72, 76))), .4 * nrm(I.brass(65, r_(), .4, .7))), f, .7, 0, "MEAL!: the lasagne, huge and gorgeous: DAMMM")
    elif i in ("YOU", "TOO"):                         # THE TWO LETTER BOARDS = the last two notes of the answer, a semitone too high
        z = i == "TOO"; m = AN[4 if z else 3] + W_; S(add((2.2 if z else 2.0) * THUMP(150, 46 if z else 52, .5 if z else .3, .12 if z else .08), (1.0 if z else 1.3) * nrm(G.boom(r_(), .5 if z else .25, 41)), (1.0 if z else .7) * nrm(G.letterboard(r_(), 1 if z else -2)), .7 * nrm(I.taiko(r_(), 38 if z else 43, .8 if z else .4, .4)), .55 * mar(m, .5), .4 * nrm(I.brass(m, r_(), .4 if z else .2, .9)), .3 * nrm(I.brass(m - 12, r_(), .4 if z else .2, .9)), (.35 if z else 0) * nrm(lp(I.cymbal(r_(), .6), 6500))), f, 1.0 if z else .7, 0, "TOO!: the second letter board slams down: BA-DOMMM" if z else "YOU: the first letter board slams down: DOMM")
    elif i.startswith("boardfalls"): k = int(i[-1]) - 1; S(add(nrm(G.flatfall(r_(), (1.12, .92)[k])), .3 * THUMP(170, 80, .10, .03)), f, .58 + .06 * k, (-.3, .3)[k], "a board falls over: FLAP, flat and dry" if k == 0 else "... and the other one: flapp")
    elif i == "lanternfalls": S(add(nrm(G.block(r_(), 3)), .6 * nrm(I.woodblock(72, r_())), .4 * nrm(G.gear(r_(), .8)), .25 * nrm(G.glassink(r_(), .8))), f, .34, px("lamp", f), "the lantern lies on its side after all: tock")
    elif i.startswith("lanterns"): k = int(i[-1]) - 1; S(add(nrm(I.gut(LNOTE[k], r_(), .7)), .8 * nrm(I.harp(LNOTE[k] + 12, r_(), .6)), .45 * nrm(I.gbell(LNOTE[k] + 12, r_(), .7)), .3 * nrm(G.tok(r_(), 3))), f, .25 + .015 * k, (-.55, .55, -.3, .3)[k], f"lanterns, row {k + 1}: a soft pluck, " + ("low" if k == 0 else "one step higher"))
    elif i == "HATCH": S(add(nrm(G.block(r_(), -3)), .7 * nrm(I.woodbox(53, r_(), .35)), .5 * nrm(G.gear(r_(), .7)), .4 * pz(77)), f, .42, 0, "the hatch in the back of his head is open: KLACK")
    elif i in ("plateENJOY", "plateYOUR", "plateMEAL"):                # the word plates click in as the notes of the question
        k = ("plateENJOY", "plateYOUR", "plateMEAL").index(i); ms = ((QN[0], QN[1]), (QN[2],), (QN[3], QN[4]))[k]
        for j, m in enumerate(ms): S(add(mar(m, .4), .7 * nrm(I.gut(m - 12, r_(), .4)), .5 * nrm(I.glock(m + 12, r_(), .3)), .7 * nrm(G.block(r_(), 2 + k)), .4 * nrm(G.gear(r_(), 1.1))), f + 3 * j, .46, px(f"plate{k}", f), ("plate ENJOY clicks in: the first notes of the question: ta-", "plate YOUR clicks in: the next note: tamm", "plate MEAL! clicks in: the end of the question, too late: ta-")[k] if j == 0 else ("... tamm (plate ENJOY)" if k == 0 else "... tamm? (plate MEAL!)"))
    elif i == "ding": S(add(pan_(1.5, .3), .8 * nrm(ting(101, .5)), .5 * nrm(G.block(r_(), 2)), .4 * mar(84, .3)), f, .40, px("quokka", f), "the chef lands on the step: ding (pan)")
    elif i.startswith("slab"):                        # the answer, slab by slab, note by note
        k = int(i[4:]) - 1; m = AN[k % 5]; S(add(mar(m, .4), .7 * nrm(I.woodbox(m - 12, r_(), .3)), .5 * nrm(I.gut(m - 12, r_(), .4)), .5 * nrm(G.block(r_(), -4 + k)), .35 * THUMP(150, 66, .15, .04), .3 * nrm(I.glock(m + 12, r_(), .3))), f, .48 + .015 * k, px("answer", f), f"slab {k + 1} lands on the answer: its note {k + 1}: tomp")
    elif i == "ANSWER": S(add(.9 * nrm(G.letterboard(r_(), 3)), .7 * nrm(I.brass(AN[0], r_(), .3, .8)), .5 * mar(AN[0]), .4 * nrm(ting(89, .5))), f, .55, px("answer", f), "HALFWAY: the answer stands there, finished: KLACK-TAA")
    elif i == "answerlid": S(add(nrm(G.block(r_(), -2)), .8 * pan_(.8, .25), .5 * nrm(I.woodbox(53, r_(), .3))), f, .44, px("answer", f), "a lid on the answer: clonk")
    elif i == "SEND": S(add(1.4 * THUMP(150, 50, .35, .08), .8 * nrm(G.crate(r_(), 1.0)), .8 * nrm(G.zip_(r_(), 60, 86, .3)), .5 * nrm(I.brass(77, r_(), .25, .9)), .4 * nrm(I.taiko(r_(), 41, .5, .3))), f, .8, .0, "THE ANSWER shoots out: DOMM-zwipp"); woosh(f + 3, f + 1, f + 11, .22, 500, 3600, -.6, "... and is gone")
    elif i == "LIGHTSOUT": S(add(nrm(G.crate(r_(), .95)), .7 * nrm(G.gear(r_(), .6)), .5 * nrm(G.block(r_(), -7)), .4 * THUMP(140, 60, .2, .05)), f, .50, 0, "the light goes out: KLONK. Everything stops")
    elif i == "lastpan": S(nrm(G.spoon(r_())), f, .10, px("pan", f), "one last lid: a single dry tick, like a spoon")
    elif i == "WALL": S(add(1.5 * THUMP(140, 46, .5, .11), .9 * nrm(G.crate(r_(), .8)), .7 * nrm(I.taiko(r_(), 41, .8, .3)), .7 * nrm(sum(nrm(I.organ(m, r_(), .9, .006)) for m in (41, 53, 60, 65, 69))), .5 * nrm(G.block(r_(), -8))), f, .85, 0, "THE WALL stops: a grand, shabby organ: DOMM-WAAA")
    elif i == "BOXOUT": S(add(nrm(slide(60, 79, .10, .3, .7)), .9 * nrm(G.tok(r_(), 2)), .6 * nrm(G.puff(r_(), 1.0, .10)), .5 * pz(77, .2), .4 * THUMP(190, 90, .10, .03)), f, .50, px("box", f), "one box hops out: POP")
    elif i == "BOXLANDS": S(add(1.2 * THUMP(150, 56, .3, .07), 1.0 * nrm(G.crate(r_(), 1.1)), .7 * nrm(I.woodbox(48, r_(), .35)), .4 * blk(-3)), f, .72, px("box", f), "the box lands on the belt: DOMP")
    elif i == "STAMP": S(add(1.6 * THUMP(150, 50, .4, .08), 1.0 * nrm(G.crate(r_(), 1.0)), .8 * nrm(G.block(r_(), -5)), .5 * nrm(I.taiko(r_(), 41, .4, .4)), .35 * nrm(G.gear(r_(), .7)), .4 * nrm(I.woodbox(53, r_(), .3))), f, .85, px("box", f), "STAMP: READY-MADE: KA-DOMP")
    elif i == "door": S(add(nrm(G.block(r_(), 0)), .8 * nrm(I.mbox(89, r_(), .5)), .5 * nrm(I.mbox(84, r_(), .5)), .4 * nrm(G.gear(r_(), .9))), f, .36, px("door", f), "the door is open, all by itself: tock-ling")
    elif i == "LIDCLAP": S(add(1.2 * THUMP(160, 60, .22, .05), .9 * nrm(G.block(r_(), -2)), .9 * pan_(.75, .25), .7 * nrm(I.woodbox(50, r_(), .3))), f, .9, px("lid", f), "the lid claps shut: CLACK")
    elif i == "GO": S(add(1.2 * THUMP(160, 60, .25, .06), .9 * nrm(ting(96, .6)), .8 * nrm(G.block(r_(), 5)), .7 * nrm(G.zip_(r_(), 62, 91, F(FIN - f) * .7)), .5 * nrm(I.woodblock(84, r_()))), f, .9, px("mouth", f), "GO: MOUTH is already gone: TING-ziiip")
    elif i == "FINISH": S(add(1.6 * THUMP(150, 48, .45, .10), .9 * nrm(I.taiko(r_(), 41, .7, .4)), .7 * nrm(I.brass(AN[4], r_(), .45, .9)), .5 * nrm(I.brass(AN[4] - 8, r_(), .45, .9)), .6 * mar(AN[4] + 12, .4), .5 * nrm(ting(89, .7)), .3 * nrm(lp(I.cymbal(r_(), .6), 6500))), f, .85, px("mouth", f), "MOUTH is over the line: TA-DAMM")
    elif i == "LIDDOWN": S(add(1.0 * nrm(G.block(r_(), -2)), .9 * pan_(.7, .3), .7 * nrm(I.woodbox(50, r_(), .35)), 1.0 * THUMP(150, 60, .25, .06)), f, .9, px("lid", f), "the lid goes down: CLACK")
    elif i == "LIDUP": S(add(nrm(G.tok(r_(), -5)), .7 * flp(.09, 350, 1800)), f, .13, px("lid", f), "lid up: and no silver this time: fup")
    elif i == "NEXTLID": S(add(nrm(G.block(r_(), -1)), .8 * pan_(.72, .25), .7 * nrm(I.woodbox(53, r_(), .3)), .4 * nrm(I.woodblock(72, r_())), .3 * THUMP(160, 66, .15, .04)), f, .26, px("lid", f), "the next lid stands before him: clack")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
nt = lambda f: not taken(f, .5)
# ---- the hook
H_ = C["hook"]; f = BT["bow"]
if nt(f): S(add(nrm(I.gut(53, r_(), .5)), .5 * flp(.08, 350, 1600)), f, .20, px("panda", f), "the waiter stands up from his bow: a low soft pluck")
f = H_["textPulse"]
if nt(f): S(add(pz(81), .6 * nrm(G.tok(r_(), 6))), f, .20, 0, "the hook text nods: tk")
f = H_["lasagneSprings"][1]; S(add(nrm(G.jelly(r_(), 65, .2, 1.4)), .5 * pz(65)), f, .22, -.4, "the lasagne settles: dwing (a tuned ruler)"); a = H_["pandaBows"][0]; S(add(nrm(I.gut(48, r_(), .5)), .6 * flp(.09, 350, 1500), .4 * nrm(I.felt(48, r_(), .4))), a, .24, px("panda", a), "a deep, polite bow: fupp-domm"); f = BT["bow2"]
if nt(f): S(add(pz(60), .5 * nrm(G.tok(r_(), 0))), f, .20, px("panda", f), "")
if nt(H_["pandaBows"][1]): S(add(nrm(I.gut(60, r_(), .4)), .5 * flp()), H_["pandaBows"][1], .2, px("panda", 45), "")
if nt(H_["textOut"]): S(add(.7 * flp(.08, 500, 2600), .6 * nrm(G.tok(r_(), -2))), H_["textOut"], .10, 0, "the hook text leaves")
# ---- AND YOU SAY ...
Y_ = C["youtoo"]; S(add(nrm(I.gut(55, r_(), .5)), .7 * blk(1), .4 * pz(67)), SH[3], .32, XB(SH[3]), "very close: he is so proud: plomm"); a, b = Y_["deepBreath"]; S(nrm(G.inswell(r_(), (48, 55, 58, 64, 67), F(b - a) - .02)), a, .20, 0, "he fills up: a chord played backwards (no breath, no throat): wwwUMM", "start"); S(add(pz(72, .3), .6 * nrm(I.gut(60, r_(), .4))), a, .20, .2, ""); S(add(pz(76), .5 * nrm(G.tok(r_(), 5))), b, .24, 0, "... full: tk")
a = Y_["crouches"][0]; S(add(nrm(slide(57, 69, F(YOU_ - a) * .9, .3)), .4 * flp()), a, .26, 0, "he winds up: uiip", "start")
# ---- THE TOTAL STOP: one slow lantern creak; its dry ticks ARE his eyes and one eyebrow
Z_ = C["stop"]; LX = .6 * px("lamp", STOP + 4)
def crk(k, n): y = np.zeros(ns(.22)); [G.put(y, (1, .55, .7)[j % 3] * nrm(modal(.10, [(520 * k * (1 + .03 * j), 1, .020), (1040 * k, .7, .013), (1470 * k, .5, .009), (2650 * k, .25, .005)], r_())), .055 * j) for j in range(n)]; return nrm(hp(y, 420, 4))
if nt(STOP): S(crk(.86, 2), STOP + .4, .034, LX, "THE TOTAL STOP: only the evening air, and one lantern: krr")
for k, (f, n, nm) in enumerate(((Z_["eyesLeft"], 1, "... krk (his eyes: left)"), (Z_["pandaEyebrow"][0] + 1, 1, "... rk (one eyebrow of the panda)"), (Z_["eyesRight"], 2, "... krr-k (his eyes: right)"))):
    if nt(f): S(crk((.90, 1.0, 1.08)[k], n), f, .027, LX, nm)
# ---- WHY?!
S(add(nrm(I.sagpluck(61, r_(), .28, 7)), .7 * blk(-3), .5 * pz(49)), WHY_, .44, 0, "WHY?!: his face falls: a string folds down: bwomm")
for k, f in enumerate(Z_["boardsFall"]):
    if nt(f): S(add(nrm(G.creak(r_(), .07, .95)), .4 * flp()), f, .24, (-.3, .3)[k], "a board tips: krk")
if nt(Z_["faceFalls"][1]): S(add(pz(52), .4 * nrm(G.tok(r_(), -3))), Z_["faceFalls"][1], .2, 0, "")
f = Z_["shouldersSink"][0]
if nt(f): S(add(nrm(slide(57, 50, .14, .3)), .5 * flp()), f, .22, 0, "his shoulders sink: one round tone down")
# ---- NOW THE WEIRD PART
D_ = C["weird"]; S(add(nrm(I.felt(41, r_(), .7)), .8 * nrm(I.gbell(72, r_(), .9)), .5 * THUMP(130, 52, .3, .08)), SH[6], .36, 0, "NOW THE WEIRD PART: domm-ling"); a, b = D_["cloudSlidesIn"]
for c, p in enumerate((-.6, .6)): S(nrm(G.rush(r_(), F(b - a) - .05, ((0, .4), (.3, .7), (.85, 1), (1, .3)), 170, 1100, .8)), a + 2 + .2 * c, .22, p, "a gigantic flat cloud slides under the sun: fffuuuu" if c == 0 else "", "start")
S(add(nrm(I.taiko(r_(), 37, .9, .15)), .8 * nrm(I.felt(37, r_(), .7)), .4 * nrm(I.gbell(61, r_(), .8))), COVER, .34, 0, "" if taken(COVER) else "... it covers it: DOMM"); f = D_["pandaBlinks"]; S(add(pip(1100), .4 * pz(60)), f, .24, px("panda", f), "the panda blinks: tk")
# ---- THE HATCH, THE DIVE
f = SH[7]; S(add(nrm(I.felt(48, r_(), .5)), .6 * blk(-2)), f, .30, 0, "the back of his head: tomm"); a, b = C["hatch"]["shutterUp"]; S(add(nrm(slide(50, 65, F(b - a) * .9, .3)), .6 * nrm(G.wheels(r_(), F(b - a) * .8, 22, 30))), a, .24, 0, "a shutter goes up: rrrp", "start"); woosh(SH[8] - 1, C["hatch"]["dive"][0], SH[8] + 5, .30, 300, 2600, 0, "we dive in: fuuuUP")
# ---- THE KITCHEN FOR SENTENCES
K_ = C["kitchen"]
if nt(SH[8]): S(add(pan_(.8, .3), .8 * blk(-1), .6 * mar(65)), SH[8], .44, 0, "the kitchen: a pan: DONG")
for k, (a, b) in enumerate(K_["plateRollsIn"]): S(add(nrm(G.wheels(r_(), F(b - max(a, SH[8] + 2)) * .9, 16, 24)), .3 * nrm(I.trem(QN[2 * k] - 12, r_(), F(b - max(a, SH[8] + 2)) * .8))), max(a, SH[8] + 2), .20, .75, f"a word plate rolls in on the belt: rrrrr ({k + 1})", "start")
for k, f in enumerate(K_["quokkaHopsOnStep"]):
    if nt(f): S(add(nrm(I.woodblock(77, r_())), .7 * pan_(1.3), .5 * blk(3)), f, .34, px("quokka", f), "the chef hops back on the step: tock")
if nt(BT["ding"]): S(add(pz(77), .6 * nrm(G.spring(r_(), 69, .12, 6))), BT["ding"], .28, px("quokka", BT["ding"]), "he hops: dwip")
for k in (2, 0, 1):                                   # the pans hop: their lids come down on the beat of the picture (one of them; the music plays the others)
    for f in PANS[k] if k == 2 else ():
        if f < SEND - 1 and not taken(f, 1.9): S(add(pan_((1, 1.26, 1.5)[k], .16), .3 * nrm(G.tok(r_(), 4))), f, .22, (-.75, 0, .75)[k], f"pan {k + 1}: its lid drops: tonk")
if nt(SH[9]): S(add(blk(0), .7 * pan_(1.1), .5 * pz(72)), SH[9], .38, 0, "close: he starts to cook: tock")
for k, f in enumerate(C["build"]["slabsFlyIn"]):
    if f > SH[9] and nt(f): S(add(nrm(slide(AN[k % 5] - 19, AN[k % 5] - 10, F(6), .25)), .6 * flp(.08, 500, 2600)), f, .20, -.7, f"slab {k + 1} flies in: fwip")
# ---- HALFWAY
A_ = C["halfway"]
if nt(A_["displayENJOY"]): S(add(nrm(G.block(r_(), 2)), .8 * mar(QN[0], .3), .5 * nrm(ting(96, .4))), A_["displayENJOY"], .44, 0, "the display: half a sentence so far: tack")
if nt(A_["displayYOUR"]): S(add(mar(QN[2], .3), .5 * nrm(ting(103, .3))), A_["displayYOUR"], .36, .3, "")
a, b = A_["plateMEALrollsIn"]; S(nrm(G.wheels(r_(), F(b - a) * .85, 13, 22)), a + .5, .20, .75, "the word MEAL! comes rolling in only now: rrrrr", "start"); f = A_["quokkaCrouches"][0]
if nt(f): S(add(nrm(slide(55, 64, .16, .3)), .5 * flp()), f, .26, px("quokka", f), "the chef winds up: uip")
f = A_["quokkaSeesIt"]
if nt(f): S(add(pz(84, .2), .8 * pip(1300)), f, .32, px("quokka", f), "the chef sees it. Oh: tk")
f = A_["ANSWERSHOOTSOUT"] + 8
if nt(f): S(add(nrm(I.woodblock(74, r_())), .6 * pan_(1.2)), f, .3, px("quokka", f), "")
# ---- IT BARELY BUILDS ANYTHING
T_ = C["tidy"]; f = T_["lightsClonkOff"][1]; S(fades(add(nrm(G.crate(r_(), 1.1)), .6 * nrm(G.gear(r_(), .6)))[:ns(.07)], 0, .045), f, .15, .5, "the last lamp: klonk")
for k, (nm, w) in enumerate((("looksLeft", -.35), ("looksRight", .35), ("looksAtUs", 0))):
    if nt(T_[nm]): S(add(pip((1250, 1400, 1550)[k]), .4 * nrm(G.tok(r_(), 4))), T_[nm], .036, w, "he looks " + ("left" if k == 0 else "right" if k == 1 else "at us") + ": tk")
f = T_["lastPanLidHops"][0]; S(add(nrm(G.tok(r_(), 7)), .4 * nrm(slide(74, 81, .08, .1))), f, .034, px("pan", f), "one last lid hops up: pk"); f = T_["grin"]
if nt(f): S(add(pz(72, .3), .5 * mar(84, .3)), f, .021, 0, "a very innocent grin: plink")
# ---- THE WALL
V_ = C["wall"]
if nt(SH[12]): S(add(nrm(I.gut(48, r_(), .4)), .7 * blk(-4)), SH[12], .32, 0, "wide: tomm")
for k, f in enumerate(V_["quokkaNods"]):
    if nt(f): S(add(pz((60, 55)[k % 2]), .7 * nrm(G.tok(r_(), (3, 1)[k % 2]))), f, .28, px("quokka", f), "he nods over his shoulder: tock")
S(nrm(G.woodslide(r_(), F(SLID - SLIDE) - .015)), SLIDE, .56, .35, "the whole back wall slides sideways: a long broad wooden slide: RRROOOOMM", "start"); S(nrm(G.woodslide(r_(), F(SLID - SLIDE) - .015)), SLIDE + .2, .40, -.5, "", "start")
ROWN = (53, 57, 60, 65, 69, 72, 77, 81, 84, 89)
for k, f in enumerate(V_["boxRowsLightUp"]):
    if k and nt(f): S(add(nrm(I.harp(ROWN[k % 10], r_(), .35)), .6 * nrm(I.glock(ROWN[k % 10] + 12, r_(), .3)), .5 * nrm(G.tok(r_(), -4 + k))), f, .20, .6 * (-1) ** k, f"box row {k + 1} lights up, one note higher: pling")
# ---- READY-MADE: pop, whoosh, stamp
J_ = C["grab"]
if nt(SH[13]): S(add(nrm(I.gut(53, r_(), .4)), .7 * blk(0)), SH[13], .34, 0, "closer: tock")
S(nrm(G.rattle(r_(), F(J_["boxWiggles"][1] - J_["boxWiggles"][0]) * .8, 1.1)), J_["boxWiggles"][0], .26, px("box", J_["boxWiggles"][0]), "one box wiggles: tk-tk-tk", "start"); a, b = J_["boxFlies"]; woosh((a + b) / 2 + 2, a + 2, b, .30, 400, 2600, .3, "it sails through the air: fwuuuhh"); S(add(nrm(slide(88, 79, .16, .15)), .7 * flp(.08, 700, 3000)), J_["stampSwings"][0], .26, px("box", STAMP), "a stamp swings down: fwip")
# ---- THE THREE GAGS: a board pops up with each of them
def board(f, m, g, p, nm): S(add(nrm(G.letterboard(r_(), 5)), .6 * mar(m, .35), .5 * nrm(slide(m - 19, m - 12, .07, .2)), .3 * nrm(ting(m + 12, .4))), f, g, p, nm)
X1, X2, X3 = C["thanks"], C["bye"], C["youtoo2"]; board(SH[15], 77, .52, px("say0", SH[15]), "THANKS! (to a door): a board pops up: klack"); a, b = X1["doorSlidesOpen"]; S(nrm(G.wheels(r_(), F(b - a) * .7, 24, 32)), max(a, SH[15]) + 1.2, .16, .6, "", "start"); f = X1["beanBows"][1]
if nt(f): S(add(pz(65), .5 * flp()), f, .26, XB(f), "he has bowed: fup")
f = X1["doorNodsBack"][0]; S(add(nrm(I.woodbox(65, r_(), .3)), .7 * nrm(I.mbox(77, r_(), .4)), .5 * blk(2)), f, .38, px("door", f), "the door bows back: tock-ling"); f = X1["doorNodsBack"][1]
if nt(f) and f < SH[16] - 1: S(add(blk(0), .5 * nrm(I.mbox(84, r_(), .3))), f, .28, px("door", f), "... and up again: tock")
board(SH[16], 72, .52, 0, "BYE! (to a guest): a board pops up: klack"); f = X2["bothWalkTheSameWay"][0]; S(add(blk(-2), .8 * nrm(I.woodblock(70, r_())), .5 * pz(55)), f, .38, XB(f), "both set off ... the same way: tock")
for k, f in enumerate(X2["steps"]): [S(add(blk((-2, 1)[c]), .6 * nrm(I.woodblock((70, 75)[c], r_()))), f + .12 * c, .26, px(w, f), (f"step {k + 1}, exactly together: tock" if c == 0 else "")) for c, w in enumerate(("bean", "v2"))]
f = X2["awkwardLook"]
if nt(f): S(add(pip(1200), .7 * pz(73, .2)), f, .30, .2, "they notice: tk")
board(SH[17], 79, .52, px("say0", SH[17]), "YOU TOO! (to the panda, once more): a board pops up: klack"); f = X3["lidLifts"][1]
if nt(f): S(add(pan_(1.0), .5 * nrm(ting(93, .3))), f, .24, px("lid", f), "the lid is one hand open: ting")
f = X3["beanRegrets"]; S(add(nrm(I.sagpluck(57, r_(), .28, 5)), .6 * blk(-4)), f, .36, XB(f), "he hears himself: bwomm"); f = X3["pandaEyebrow"]
if nt(f): S(add(pip(1300), .6 * pz(77, .2)), f, .24, px("panda", f), "one eyebrow: tk")
if nt(CLAP): S(add(pz(72), .4 * flp()), CLAP, .24, px("lid", CLAP), "")
# ---- EVERYBODY SAYS IT
L_ = C["choir"]
if nt(SH[18]): S(add(nrm(I.gut(53, r_(), .5)), .7 * blk(-1)), SH[18], .32, 0, "he stands there, sorry: tomm")
for k, f in enumerate(L_["boards"]): board(f, (69, 72, 76, 81)[k], .46, px(f"say{k}", f), f"guest {k + 1} says it, too: YOU TOO!: klack, one note higher")
if nt(L_["relief"]): S(add(nrm(bells((77, 81, 84), .04, .5)), .5 * pz(65)), L_["relief"], .28, XB(L_["relief"]), "what a relief: ling")
# ---- THE RACE
E_ = C["race"]
if nt(SH[19]): S(add(blk(-3), .7 * nrm(I.taiko(r_(), 41, .4, .2)), .5 * pz(60)), SH[19], .38, 0, "a race track: tomp")
for k, f in enumerate(E_["startLamps"]): S(add(nrm(I.woodblock(74, r_())), .8 * mar(72, .25), .5 * nrm(ting(84, .3)), .5 * blk(1)), f, .38, (-.4, 0, .4)[k % 3], f"start lamp {k + 1}: tock")
a, b = E_["engineRevs"]; S(nrm(G.ratchet(r_(), F(b - a) - .06)), a + .5, .22, px("mouth", a), "MOUTH is wound up like a toy: tk-tk-tktktk", "start")
if nt(FINB): S(add(nrm(G.plates(r_(), .10, 40, 65)), .7 * nrm(I.woodblock(81, r_()))), FINB, .34, -.5, "the finish line: frrp")
f = E_["mouthStops"]; S(add(nrm(G.spring(r_(), 67, .16, 5)), .7 * blk(2)), f, .34, px("mouth", f), "it stops: dwip")
f = E_["brainStillAtStartBlinks"]; S(add(nrm(I.vibes(AN[0] - 24, r_(), .6, .5)), .6 * pip(900), .4 * nrm(I.woodblock(62, r_()))), f, .34, px("brain", f), "BRAIN is still at the start. It blinks: ... tomm (one single slow note)")
# ---- THE LAST LAUGH: the question
Q_ = C["ending"]
if nt(SH[21]): S(add(nrm(I.gut(57, r_(), .5)), .6 * blk(0), .4 * mar(69)), SH[21], .32, 0, "the golden evening again: plomm")
if nt(C["bubWin"][0]): S(add(nrm(I.woodblock(74, r_())), .6 * pz(78)), C["bubWin"][0], .24, 0, "the bubble opens: plip")
for nm, m, w in (("pandaLooksAtMeal", 60, "the panda looks at the meal"), ("looksAtBean", 64, "... and at BEAN"), ("blink", 0, "... blinks"), ("thinks", 67, "... thinks")):
    f = Q_[nm]
    if nt(f): S(add(pip(1150), (.7 * pz(m) if m else .3 * nrm(G.tok(r_(), 2)))), f, .24, px("panda", f), w + ": tk")
for k, f in enumerate(Q_["nods"]):
    if nt(f): S(add(mar(QN[3 + k], .5), .7 * nrm(I.gut(QN[3 + k] - 12, r_(), .6)), .4 * nrm(I.felt(48, r_(), .4))), f, .30, px("panda", f), "he nods, politely: the end of the question: tomm" + ("?" if k else ""))
f = C["tellWin"][0]
if nt(f): S(add(mar(81, .3), .5 * nrm(G.tok(r_(), 9))), f, .22, 0, "TELL ME pops up")
f = Q_["bubbleOff"]
if nt(f): S(add(.7 * flp(.08, 500, 2600), .5 * nrm(I.gut(55, r_(), .4))), f, .24, 0, "the bubble leaves; the table: fup")
# ---- lid down . the dignified pause . lid up
U_ = C["laugh"]; a, b = U_["lidGlidesBack"]; S(gl("lid", a, b), a + .4, .20, px("lid", a), "the lid glides back by itself: fffft", "start")
MH = U_["munchHits"]
for k, f in enumerate(MH):                            # wood under a heavy lid: soft, even, dull (never wet, nothing that chews)
    if nt(f): S(nrm(G.muffled(r_(), (0, 3, -2)[k % 3])), f, .11, px("lid", f), f"under the lid, muffled: soft wood {k + 1}: domp")
for f in U_["munchRattles"]:
    if nt(f): S(nrm(G.muffled(r_(), 5)), f, .08, px("lid", f), "")
f = OFF
if nt(f): S(add(.7 * flp(.08, 500, 2600), .5 * nrm(G.tok(r_(), -2))), f, .12, 0, "the labels leave")
S(nrm(G.glassink(r_())), EMPTY + (.6 if EMPTY - LUP < 3 else 0), .20, px("panda", EMPTY), "THE PLATE IS EMPTY: one small lonely glass tick: tink")
for k, f in enumerate(U_["chewBeats"]):
    if nt(f): S(nrm(G.muffled(r_(), (5, 2)[k % 2])), f, .085, px("panda", f), f"two square cheeks, very dignified: soft wood, far away {k + 1}: dp")
f = U_["lidLandsOnCart"]
if not taken(f, .1): S(add(nrm(G.block(r_(), 0)), .4 * pan_(.9)), f, .13, px("lid", f), "the lid lands on the cart: tock")
for f, w, nm in ((U_["beanLooksAtUs"], "bean", "BEAN looks at us: tk"), (U_["pandaBlinks"], "panda", "the panda blinks: tk"), (U_["beanBeams"], "bean", "BEAN beams again: plink")):
    if not taken(f): S(add(pip(1500), .4 * pz(81, .2)), f, .08, px(w, f), nm)
f = U_["gulp"]; S(add(nrm(G.tok(r_(), -3)), .5 * nrm(I.felt(53, r_(), .3)), .5 * nrm(I.woodblock(76, r_()))), f, .26, px("panda", f), "done: tok (dry wood)"); a, b = U_["nextLidGlidesIn"]; S(gl("lid", a, b), a, .16, -.7, "the next lid glides in: fffft", "start"); a, b = U_["bow"]
if nt(a): S(add(nrm(I.gut(48, r_(), .5)), .5 * flp(.09, 350, 1500)), a, .24, px("panda", a), "the same polite bow: fupp-domm")
if not taken(b): S(add(nrm(I.felt(48, r_(), .3)), .5 * pz(60)), b, .22, px("panda", b), "")
a = U_["nextLidOpens"][0]; sw_n = np.linspace(.25, 1, ns(F(TOTAL - a) - .01)) ** 1.6; S(add(nrm(G.inswell(r_(), (53, 60, 65, 69, 72, 77, 81), F(TOTAL - a) - .01) * sw_n), .25 * nrm(G.shimmer(r_(), (84, 89, 93, 96), F(TOTAL - a), 8))[:ns(F(TOTAL - a) - .01)]), a, .42, .5 * px("lid", a), "it opens: the warm chord played backwards, straight into frame 0: wwwWUMM", "start"); S(add(nrm(G.tok(r_(), 3)), .6 * nrm(I.gbell(84, r_(), .4))), a, .2, px("lid", a), "")
for f in MV["bob"]:
    if not taken(f): S(add(nrm(G.tok(r_(), 14)), 1.5 * nrm(G.tick(r_(), 4800, .003))), f, .18 if f < LDOWN else .12, 0, "the chevron bounces")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.xylo(93, r_(), .2)), .6 * pz(81, .2), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops: pip")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .5 * nrm(I.woodblock(74, r_()))), z, .24 + .8 * h["h"], px(w, z), f"{w} lands: domp")
for q in MV["lands"]:
    for f, up in ((q["up"], 1), (q["f"], 0)):
        if not taken(f): S(add(pz(72, .2), .5 * flp()) if up else add(blk(1), .5 * nrm(I.woodblock(74, r_()))), f, .22, px(q["who"], f), f"{q['who']} " + ("hops: pip" if up else "lands: tock"))
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * nrm(G.tok(r_(), 5)), .5 * nrm(G.tick(r_(), 4600, .002))), f, .26 if f < LDOWN else .08, float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    if not taken(f, 5.5) and not any(0 <= f - c <= 4 for c in CUTS): S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1
# ---- every named frame of the picture; one that has no sound of its own (the picture may still get new ones) gets a small neat one
def flat_(q): return [y for x in (q.values() if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q]
NEED = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("landing " + h["who"], h["f"]) for h in MV["lands"]} | {("head " + h["who"], h["f"]) for h in HEADS} | {(k_ + " " + n_, f) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL} | {("beat " + k_, BT[k_]) for k_ in BT if k_ != "endF"} | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])}
for nm, f in sorted(NEED, key=lambda q: (q[1], q[0])):
    if not taken(f, 1.0) and min(min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY) > 1: q_ = STOP <= f < WHY_ or LDOWN < f < NEXT or DARK < f < SH[12]; MISS.append(f"{nm} ({f})"); S(nrm(G.tok(r_(), 1)) if q_ else add(pz(69, .2), .7 * nrm(G.tok(r_(), 1))), f, .08 if q_ else .22, 0, "picture: " + nm)

# ============================ AMBIENCE: THE EVENING AIR, LEAVES, THE KITCHEN'S ROOM ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
gust = lambda k, q: .6 + .4 * np.sin(TAU * k * TIME * SR / N + q)      # (whole numbers of gusts in the film: it closes over the loop)
OPEN_ = np.array([1.0 if place_(f) in ("tree", "back", "door", "walk", "hall") else 0.0 for f in fnum]); QUIET = np.array([1.0 if STOP <= f < WHY_ + 2 or LDOWN - 2 <= f < NEXT + 3 else 0.0 for f in fnum]); TIDY_ = np.array([1.0 if DARK <= f < SH[12] else 0.0 for f in fnum])
ROOMTONE = noise2(1.2, 90, 1800, .0035)
AIR = (noise2(.9, 160, 620, .0075) * gust(5, 0) + noise2(.8, 420, 1600, .0050) * gust(7, 2)) * sm(OPEN_ * (.55 + .85 * QUIET), .10)      # the evening air between the trees: broad, slow, warm
LEAVES = noise2(.6, 1400, 4200, .0026) * gust(9, 4) * gust(23, 1) * sm(OPEN_ * (.5 + .9 * QUIET), .10)
KITAIR = noise2(1.1, 110, 700, .0060) * sm((1 - OPEN_) * (.6 - .27 * TIDY_), .08)      # a big tidy room
amb = ROOMTONE + AIR + LEAVES + KITAIR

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
wr[[i for i, w in enumerate(words) if w["w"] in ("MEAL!", "YOU", "WHY?!", "weird", "WAIT", "HALFWAY", "polite", "ANYTHING!", "READY-MADE!", "AWKWARD...", "FAST!")]] += 1.0; wr[0] += 9.7; wr[1] += 1.0; xs, ys = [], []      # (the first word is spoken into the silver of frame 0)
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "TOO!"); v1 *= 10 ** (2.0 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (the first TOO! is spoken into the biggest slam: a little louder than the rest)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0)
v0 = v; LV_ = np.zeros(N)                           # no shout is the loudest place of the film: where 0.4 s of the finished voice go over -13.6 LUFS they step back, slowly (measured after the limiter, a few rounds)
for _ in range(8):
    y_ = to_lufs(limiter(to_lufs(v0 * 10 ** (LV_ / 20), -16.0), -6.0, 0.003, 0.08, 0.003), -16.0); m_ = momentary(np.pad(y_, ((0, 0), (ns(.2), ns(.2)))), .01)[:int(N / SR * 100)]; LV_ += .8 * ndimage.gaussian_filter1d(ndimage.minimum_filter1d(np.interp(TIME, np.arange(len(m_)) * .01, np.minimum(0, -13.6 - m_)), ns(.10)), ns(.06))
v = to_lufs(v0 * 10 ** (LV_ / 20), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 13.6, 11.6; HITS = list(BLOWS); HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 8), (MEAL, 2), (YOU_, 5), (TOO_, 3), (SEND, 2), (SLID, 1), (STAMP, 2), (FIN, 2))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1.0), (SH[3] - .5, 1.0), (SH[3], .6), (STOP - .5, .6), (STOP, 1.0), (WHY_ - .5, 1.0), (WHY_, .25), (SH[6] - .5, .3), (SH[6], 1.9), (SH[8] - .5, 1.9), (SH[8], .7), (DARK - .5, .6), (DARK, .5), (SLIDE, .7), (SLID, 2.0), (SH[13] - .5, 1.9), (SH[13], .9), (SH[15] - .5, .9), (SH[15], 1.0), (SH[19] - .5, 1.0), (SH[19], .8), (FIN, 1.4), (SH[21] - .5, 1.4), (SH[21], 1.0), (LDOWN, .9), (EMPTY, 1.6), (NEXT, 1.0), (TOTAL, 1.0)])      # WHY?! is dry and flat, the cloud, the wall and the empty plate are wide
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f else [-.03, -.008, .10, .145], [0, 7, 7, 0] if f else [0, 8, 8, 0]))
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
        if gap > 0.145: r = min(0.12, gap * 0.4); xs += [we + r, nx - (r * 0.7 if i + 1 < len(words) else .012)]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable"); c = np.interp(TB_, xs[o], ys[o], period=N / SR); return np.minimum(c + HKB, np.maximum(c, 0))
fine = lambda c: np.interp(TIME, TB_, c, period=N / SR)
speech = lambda x: bp(x, 300, 5000)                  # THE SPEECH BAND
vS = speech(v)
def ratios(b): z = speech(b); return np.array([rms(vS[:, p:q]) - rms(z[:, p:q]) for p, q in IW])
def ratiosF(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
VRS, VRF = np.array([rms(vS[:, p:q]) for p, q in IW]), np.array([rms(v[:, p:q]) for p, q in IW]); BIW = [(p // BK, max(p // BK + 1, -(-q // BK))) for p, q in IW]
want = np.array([11.0 if i in HITW else MARGIN for i in range(len(words))]); want[0] = FIRST_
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
CHORDS = []; TIGHT = lambda f: YOU_ - 1 < f <= TOO_ + 3      # (the two slams with the word on top: many things at once)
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
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; TOO! is the biggest
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not TIGHT(f) else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, int(SY[k][0]) - 1):int(SY[k][0]) + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .15 for q in off.values()) and it < 20; stick = [int(t_) for t_ in np.argsort(-l3_)[:14] if not isbig(t_)]; offb = offb or bool(stick) and it < 20; sc = (sc[0] + len(stick) + sum(q > .3 for q in off.values()) + sum(q < -.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not offb and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not TIGHT(f) else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if TIGHT(f) else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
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
chk("length 1228800 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'The' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("frame 0", 0), ("MEAL!", MEAL), ("YOU", YOU_), ("TOO!", TOO_), ("the answer leaves", SEND), ("the wall", SLID), ("the stamp", STAMP), ("the finish", FIN))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (box lands {top(b3, BOXON):.1f}, lid claps {top(b3, LCLAP):.1f}, GO {top(b3, GO):.1f}, lid down {top(b3, LDOWN):.1f}, glass tick {top(b3, EMPTY):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30)[:TOTAL]; inB = (np.arange(TOTAL) >= YOU_ - 12) & (np.arange(TOTAL) <= STOP); oth_ = max(q for k_, q in bl.items() if k_ != "TOO!")
chk("TOO! is the biggest hit of the film (bed: >= 1.5 dB over all others; and with the voice it is the loudest 0.4 s of the whole mix)", bl["TOO!"] >= oth_ + 1.5 and km_[inB].max() > km_[~inB].max(), f"bed {bl['TOO!']:.1f} vs {oth_:.1f} dB; mix {km_[inB].max():.1f} vs {km_[~inB].max():.1f} LUFS (the loudest other place: frame {int(np.argmax(np.where(inB, -99, km_))) + 6})")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def pulse(name, a_, b_e, beat):                      # how regular the music is: likeness of its attacks with themselves one and two beats later (1 = a clock)
    e = flux(SC[name][:, np.arange(ns(F(a_)), ns(F(b_e))) % N]); e = ndimage.gaussian_filter1d(e, 1.2); e = e - e.mean(); out = []
    for k in (1, 2): L_ = int(round(F(beat * k) * 200)); out.append(max([float((e[:-l] * e[l:]).sum() / np.sqrt((e[:-l] ** 2).sum() * (e[l:] ** 2).sum() + EPS)) for l in range(L_ - 1, L_ + 2) if 0 < l < len(e) - 20] or [0]))
    return max(out)
seg_ = lambda x, a_, b_e: x[:, ns(F(a_)):ns(F(b_e))].mean(0); fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))]); up_ok = lambda q: all(b_ > a_ for a_, b_ in zip(q, q[1:]))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in (("the lid lands", "lid"), ("polite bow", "panda"), ("very close: he is", "bean"), ("krr", "lamp"), ("eyebrow of", "lamp"), ("the panda", "panda"), ("lies on its side", "lamp"), ("lands on the answer", "answer"), ("a lid on the answer", "answer"), ("MEAL! clicks", "plate2"), ("YOUR clicks", "plate1"), ("one box", "box"), ("lands on the belt", "box"), ("STAMP:", "box"), ("the door", "door"), ("step 1", "bean"), ("the lid claps", "lid"), ("wound up", "mouth"), ("already gone", "mouth"), ("still at the start", "brain"), ("it stops: dwip", "mouth"), ("the lid goes down", "lid"), ("he nods, politely", "panda"), ("next lid stands", "lid")) if t_ in nm and "over the panda" not in nm and "looks at us" not in nm and "YOU TOO!" not in nm), None)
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
def bpb(a_, b_e, k=1): n_ = max(1, round((b_e - a_) / (C["beatP"] / k))); return (b_e - a_) / n_ * k
def tone(s_, lo, hi, a_=.4, L=.12): return domf(np.pad(s_[2], (0, SR)), a_, L, lo, hi)      # the note of one effect (measured)
def semi(f_, m): return 12 * np.log2(f_ / I.m2f(m))
def chroma(x): X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 18)); fq = np.fft.rfftfreq(1 << 18, 1 / SR); q_ = (fq > 60) & (fq < 1500); c_ = np.zeros(12); np.add.at(c_, np.round(12 * np.log2(fq[q_] / 440)).astype(int) % 12, X[q_] ** 1.0); return c_ / np.linalg.norm(c_)
cq = lambda a_, b_: float(chroma(a_) @ chroma(b_)); e9 = lambda x, q=.9: float(np.searchsorted(np.cumsum(x ** 2) / np.sum(x ** 2), q)) / SR
# the motif
plq = [name_("the first notes of the question")[0], name_("... tamm (plate ENJOY)")[0], name_("the next note")[0], name_("the end of the question, too late")[0], name_("(plate MEAL!)")[0]]; tq = [tone(s_, 480, 900) for s_ in plq]; sl_ = [s_ for s_ in SY if "lands on the answer: its note" in s_[1]]; ta_ = [tone(s_, 480, 900) for s_ in sl_]
chk("the word plates are the notes of the question and the five slabs the notes of the answer (measured, within 40 cents)", len(sl_) == 5 and max(abs(semi(a_, m)) for a_, m in zip(tq + ta_, QN + AN)) < .4, f"question {np.round(tq).tolist()} Hz at {[round(s_[0], 1) for s_ in plq]}, answer {np.round(ta_).tolist()} Hz at {[s_[0] for s_ in sl_]}")
aB, aE = C["halfway"]["boardYOUTOO"], C["halfway"]["lidOn"]; chk("HALFWAY: the whole answer is played after the question's third note and before its fourth", plq[2][0] < aB < aE < plq[3][0], f"third note {plq[2][0]}, answer {aB}..{aE}, fourth note {plq[3][0]}")
sy_, st_o = (next(s_ for s_ in SY if s_[1].startswith(q)) for q in ("YOU: the first", "TOO!: the second")); y1, y2 = tone(sy_, 480, 760, 1, .08), tone(st_o, 480, 760, 1, .12); f_dur = seg_(SC["meal"], MEAL, SH[3]); wr_ = cq(f_dur, seg_(SC["youtoo"], TOO_, STOP)); rt_ = cq(f_dur, seg_(SC["ending"], SH[21], BT["thinks"]))
chk("YOU TOO!: the last two notes of the answer, but in the wrong key: a semitone too high (measured), and its chord fits the evening's chord badly (likeness of the sounding notes at least .2 under that of the ending)", abs(semi(y1, AN[3] + W_)) < .4 and abs(semi(y2, AN[4] + W_)) < .4 and wr_ < rt_ - .2, f"{y1:.0f}, {y2:.0f} Hz; likeness {wr_:.2f} vs {rt_:.2f}")
# the total stop
q0 = np.array([rms(b1[:, ns(F(f)):ns(F(f + 2))]) for f in range(STOP + 3, WHY_ - 1)]); qm = np.abs(mus[:, ns(F(STOP + 1)):ns(F(WHY_)) - 60]).max(); aq = fine_(amb * g_, STOP + 1, WHY_ - 1); ck_ = [s_ for s_ in SY if STOP <= s_[0] < WHY_]
chk("THE TOTAL STOP: no music at all; the evening air is never a hole (bed always > -50 dB) and >= 25 dB under TOO!; the only events are the ticks of one lantern (nothing under 350 Hz in them: < -20 dB)", qm < 1e-3 and q0.min() > -50 and q0.mean() < bl["TOO!"] - 25 and len(ck_) == 4 and max(low_db(s_[2], 350) for s_ in ck_) < -20, f"music {qm:.4f}; bed {q0.min():.1f} .. {q0.max():.1f} dB, air alone {aq:.1f} dB, TOO! {bl['TOO!']:.1f} dB; ticks at {[round(s_[0], 1) for s_ in ck_]} ({max(low_db(s_[2], 350) for s_ in ck_):.0f} dB under 350 Hz; mean {q0.mean():.1f} dB)")
fb = [s_ for s_ in SY if "a board falls over" in s_[1] or "and the other one" in s_[1]]; chk("WHY?!: the boards fall flat and dry (90 % of each within 110 ms; the slam of TOO! rings longer)", len(fb) == 2 and max(e9(s_[2]) for s_ in fb) < .11 and e9(st_o[2]) > 1.5 * max(e9(s_[2]) for s_ in fb), f"{[round(1000 * e9(s_[2])) for s_ in fb]} ms vs {1000 * e9(st_o[2]):.0f} ms")
w0, w1_ = (share_db(SC["weird"][:, ns(F(a_)):ns(F(b_e))].mean(0), 800, 20000) for a_, b_e in ((SH[6], SH[6] + 5), (COVER + 2, SH[7]))); chk("NOW THE WEIRD PART: the music sinks under the cloud (what is over 800 Hz falls by >= 12 dB)", w1_ < w0 - 12, f"{w0:.0f} -> {w1_:.0f} dB")
ln_ = [tone(s_, 320, 740) for s_ in name_("lanterns, row")]; chk("the lanterns come on as rising soft plucks (measured)", len(ln_) == 4 and up_ok(ln_), f"{np.round(ln_).tolist()} Hz")
# the kitchen
def rate(name, a_, b_e):                             # attacks per second: the clear starts in one scene of the music
    f_, _, Z_ = signal.stft(SC[name][:, ns(F(a_)):ns(F(b_e))].mean(0), SR, nperseg=1024, noverlap=1024 - 240); e = np.maximum(np.diff(np.log1p(5 * np.abs(Z_[f_ < 9000])), axis=1), 0).sum(0); e = ndimage.gaussian_filter1d(e, 1.0); return len(signal.find_peaks(e, prominence=.25 * np.percentile(e, 98), distance=5)[0]) / F(b_e - a_)
r0, r1 = rate("hook", 0, MEAL), rate("kitchen", SH[8], SH[9]); pk_ = pulse("kitchen", SH[8], SH[9] - 1, 4 * score.fit(C, SH[8], SH[9], 4)[0]); chk("the brain's kitchen: double tempo (>= 1.6 x as many attacks per second as the restaurant) and precise (likeness of its attacks one or two beats later > .4)", r1 > 1.6 * r0 and pk_ > .4, f"{r0:.1f} -> {r1:.1f} attacks/s, {pk_:.2f}")
k0_, k1_ = fine_(b1, SH[8], DARK), fine_(b1, C["tidy"]["lightsClonkOff"][1] + 3, SH[12]); sp0 = name_("a single dry tick")[0]; chk("it barely builds ANYTHING: everything stops (bed >= 14 dB under the kitchen, but no hole: > -50 dB); one spoon-dry tick (90 % within 25 ms, nothing under 500 Hz: < -15 dB)", k1_ < k0_ - 14 and k1_ > -50 and e9(sp0[2]) < .025 and low_db(sp0[2], 500) < -15, f"{k0_:.1f} -> {k1_:.1f} dB; {1000 * e9(sp0[2]):.0f} ms, {low_db(sp0[2], 500):.0f} dB")
ws_ = name_("wooden slide")[0][2]; og = seg_(SC["organ"], SLID + 2, SH[13]); ref_ = sum(np.sin(TAU * I.m2f(m) * np.arange(len(og)) / SR) for m in (41, 48, 53, 57, 60, 65, 69, 72, 77)); oc_ = cq(og, ref_); eo = ndimage.uniform_filter1d(np.abs(bp(og, 300, 1200)), ns(.03))[ns(.1):-ns(.12)]; chk("the wall: a slide that fills its whole way (>= 80 % of it sounds), broad and low (middle frequency < 1 kHz); then a big major chord (likeness > .8) that is a little shabby (its pipes beat: its level wavers by > 1.5 dB)", np.mean(ndimage.uniform_filter1d(np.abs(ws_), ns(.02)) > .06 * np.abs(ws_).max()) > .8 and cenf(np.stack([ws_] * 2), 0, SLID - SLIDE) < 1000 and oc_ > .8 and 20 * np.log10(np.percentile(eo, 95) / np.percentile(eo, 5)) > 1.5, f"{100 * np.mean(ndimage.uniform_filter1d(np.abs(ws_), ns(.02)) > .06 * np.abs(ws_).max()):.0f} %, {cenf(np.stack([ws_] * 2), 0, SLID - SLIDE):.0f} Hz; likeness {oc_:.2f}, wavers {20 * np.log10(np.percentile(eo, 95) / np.percentile(eo, 5)):.1f} dB")
rk_ = [(int(s_[1].split()[2]) - 1, s_) for s_ in name_("lights up, one note higher")]; rw_ = [tone(s_, I.m2f(ROWN[k] - 5), I.m2f(ROWN[k] + 5), .3, .08) for k, s_ in rk_]; chk("the rows of boxes light up as a rising row of notes (measured)", len(rw_) >= 6 and up_ok(rw_) and max(abs(semi(q, ROWN[k])) for q, (k, _) in zip(rw_, rk_)) < .5, f"{np.round(rw_).tolist()} Hz")
# the gags
gc_ = [cenf(SC[n_], a_, b_e) for n_, a_, b_e in (("thanks", SH[15], SH[16]), ("bye", SH[16], SH[17]), ("again", SH[17], LCLAP))]; go_ = [min((abs(o_ - e_) for o_ in [s_[0] for s_ in SY if s_[1]]), default=9) for e_ in (SH[15], SH[16], SH[17])]; an_ = fine_(SC["again"], SH[17], LCLAP) - fine_(SC["again"], LCLAP + 1, REGRET); chk("three gags, three colours (middle frequencies at least 12 % apart), each with its board on its cut; the lid cuts the third answer off (>= 6 dB)", min(max(a_, b_) / min(a_, b_) for i_, a_ in enumerate(gc_) for b_ in gc_[:i_]) > 1.12 and max(go_) <= 1 and an_ > 6, f"{np.round(gc_).tolist()} Hz; cut by {an_:.0f} dB")
ch_ = [tone(s_, 400, 950) for s_ in name_("says it, too")]; chk("everybody says it: every board one note higher (measured)", len(ch_) == 4 and up_ok(ch_), f"{np.round(ch_).tolist()} Hz")
# the race
mo_ = rate("go", GO, FIN); sw_ = SC["slow"][:, ns(F(BLINK)):ns(F(SH[21] - 2))]; e = flux(np.pad(sw_, ((0, 0), (ns(.1), 0)))); ps_ = signal.find_peaks(ndimage.gaussian_filter1d(e, 1.5), height=.35 * ndimage.gaussian_filter1d(e, 1.5).max(), distance=12)[0]; chk("too FAST: MOUTH plays >= 14 notes a second; BRAIN gets as far as one single slow note (one attack, the answer's first note, deep)", mo_ >= 14 and len(ps_) == 1 and min(abs(semi(domf(sw_.mean(0), 1, .3, 60, 180), AN[0] - 12 * j)) for j in (2, 3)) < .4, f"{mo_:.0f} notes/s vs {len(ps_)} note of {domf(sw_.mean(0), 1, .3, 60, 180):.0f} Hz")
# the last laugh
nd_ = [domf(SC["ending"].mean(0), f + .5, .18, 480, 760) for f in (NOD1, NOD2)]; chk("the panda's question ends on his two nods (measured)", max(abs(semi(a_, m)) for a_, m in zip(nd_, QN[3:])) < .4, f"{np.round(nd_).tolist()} Hz")
pz_ = np.array([rms(b1[:, ns(F(f)):ns(F(f + 2))]) for f in range(LDOWN + 9, NEXT - 1)]); mu0 = np.abs(mus[:, ns(F(LDOWN)):ns(F(NEXT)) - 100]).max(); ld_ = top(b3, LDOWN); chk("THE DIGNIFIED PAUSE: clack ... and no music; air, never a hole (bed always > -50 dB), >= 12 dB under the clack", mu0 < 1e-3 and pz_.min() > -50 and pz_.mean() < ld_ - 12, f"bed {pz_.min():.1f} .. {pz_.max():.1f} dB, clack {ld_:.1f} dB, music {mu0:.4f}")
mm = [s_ for s_ in SY if "muffled: soft wood" in s_[1] or "soft wood, far away" in s_[1]]; gt = name_("lonely glass")[0]; chk("under the lid: soft, dull, dry wood (each < 150 ms, over 1.2 kHz < -25 dB, steady pitch), and one small glass tick (90 % < 60 ms, nothing under 1 kHz: < -20 dB)", len(mm) >= 4 and max(e9(s_[2]) for s_ in mm) < .15 and max(share_db(s_[2], 1200, 20000) for s_ in mm) < -25 and e9(gt[2]) < .06 and low_db(gt[2], 1000) < -20, f"{len(mm)} knocks, longest {1000 * max(e9(s_[2]) for s_ in mm):.0f} ms, {max(share_db(s_[2], 1200, 20000) for s_ in mm):.0f} dB; glass {1000 * e9(gt[2]):.0f} ms, {low_db(gt[2], 1000):.0f} dB")
z0, z1 = fine_(b1, TOTAL - 7, TOTAL - 3), fine_(b1, 0, 4); z2 = fine_(b1, NEXT, NEXT + 4); chk("the pick-up leans into frame 0 (it grows by >= 4 dB) and frame 0 is the bigger moment", z0 > z2 + 4 and z1 > z0, f"{z2:.1f} -> {z0:.1f} -> {z1:.1f} dB")
# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY, AN ANIMAL OR A VOICE
wood = {"letter board": [G.letterboard(rng(900 + k), 4 - 2 * k) for k in range(4)], "flat fall": [G.flatfall(rng(905), q) for q in (.92, 1.12)], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.8, .95, 1.1))], "muffled": [G.muffled(rng(915), q) for q in (0, 5)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940 + k), .3, q, (18, 30)), 350) for k, q in enumerate((.8, 1.1))]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.8, .9, 1.1))]
def flat(x): X = np.convolve(np.abs(np.fft.rfft(x)) ** 2, np.ones(800) / 800, "same"); f_ = np.fft.rfftfreq(len(x), 1 / SR); s_ = 10 * np.log10(X[(f_ > 250) & (f_ < 2500)] + EPS); f_ = f_[(f_ > 250) & (f_ < 2500)]; return float((s_ - np.polyval(np.polyfit(np.log2(f_), s_, 3), np.log2(f_))).max())
wd = max(flat(AIR.mean(0)), flat(LEAVES.mean(0)), flat(KITAIR.mean(0))); bt = [share_db(x, 700, 20000) for x in (I.wideb(38, rng(5), .6), I.warmbass(36, rng(5), .6), I.felt(41, rng(5), .6))]
chk("nothing like a shot, a whip or a body: wood has a note and a soft edge (over 2.5 kHz < -18 dB), basses have no buzz (over 700 Hz < -18 dB), creaks have no bass (< -20 dB), puffs neither (< -25 dB under 150 Hz); the air has no whistling band (no peak > 4 dB over its smooth spectrum)", max(sh_.values()) < -18 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -25 and wd < 4, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f} dB; noise {wd:.1f} dB")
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
need = NEED
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("frames of the picture without a sound of their own (they got a small neat one):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in KNOWN.items()}
IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("The", "MEAL!", "YOU", "TOO!", "WHY?!", "HALFWAY", "ANYTHING!", "FAST!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
