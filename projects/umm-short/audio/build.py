# Sound for "Umm" (UMMM IS A SECRET SIGNAL), Bean Stories: 816 frames @ 30 fps, 1305600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no humming, no whistling, no animal calls, nothing bodily, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times AND PLACES come LIVE from the picture on every build: `node out/umm/cues.mjs` (beats, events, cuts, waves ...) + moves.mjs (blinks, heads, the screen x of everybody, of the creature, the goose and the word blocks) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   THE SPEECH = a quick, sunny three-four on the village square; every word block is a bright plucked note, each one higher.   THE CREATURE = ONE cushion chord (five fixed notes, felt and wood): it lands on everything, the band stops dead, and there is only the sea.
#   THE GOOSE = a tick of wood; her stamp = a dry THUNK, and the whole village rattles.   DUMB = a little phrase that goes limp.   THE WEIRD PART = the sun is a dimmer: a filter closes, glass lanterns.
#   SIGNAL = the very same chord, standing up as a noble gate over the pulse of a control room.   WAIT = a plate stops everything; the floor climbs.   BIG = the ground.   ATTENTION = six rows of wake-up notes from left to right into one wide bright chord.
#   THE LABORATORY = neat pizzicato; grey words are muted notes, the word after the little UH goes CLONK in gold and keeps ringing.   BLANK = air.   PANIC = three frantic little runs.   "just say ... ummm" = the cushion, and everybody leans on it.
#   THE LAST LAUGH = a long breathless climb ... held ... nothing ... and a tiny cushion, two octaves up. Then the light comes back and the band runs into frame 0.
# REBUILD: nice -n 5 python3 projects/umm-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the music make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (815 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time, zlib
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal, phase)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/umm-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/umm/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "goose", "hide", "dumb", "sunset", "signal", "wait", "big", "brain", "lab", "replay", "blank", "panic", "breathe", "ending", "laugh")      # the named frames of cues.mjs, scene by scene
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
        m = {k: (v if k in ("xs", "rush") else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/umm-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (816, 1305600, 64, 48000)
R = np.random.default_rng(20290420); r_ = lambda: rng(int(R.integers(1 << 30)))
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
LAND, STAMP, CLOTH, SHRINK, SIGN, SUNDOWN, SUNGONE, LAMPS, DOOR, DOOR2, SIGNAL, CAP, BAR, SHAKE, BIG1, BIGUP, WAVE, WAVEEND, ATT, LEANIN, BETTER, UHIN, UHLAND, UHPOP, GOLD, PANIC1, PANIC2, PANIC3, UMM2, TELL, GLOW, LEANALL, OFF, FORGET, TINYOUT, TINY, HOPOFF, LIGHT = (BT[k] for k in
    ("ummLand", "stamp", "clothLand", "shrink", "sign", "sunDown", "sunGone", "lampsOn", "door", "doorOpen", "signal", "cap", "bar", "shake", "big", "bigUp", "wave", "waveEnd", "attention", "leanIn", "better", "uhIn", "uhLand", "uh", "gold", "panic1", "panic2", "panic3", "umm2Land", "tell", "glow", "leanAll", "labelsOff", "forget", "tinyOut", "tiny", "hopOff", "light"))
PLATE = C["wait"]["barrierStops"]
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; LANDS, ROWS, BLANKS = C["hook"]["blocksLand"], C["brain"]["waveRows"], BT["blanks"]; QUIET = C["hook"]["silence"]
BLOWS = {LAND: 12.6, STAMP: 9.3, SIGNAL: 9.3, PLATE: 9.3, BIGUP: 9.3, ATT: 10.7, BETTER: 9.3}      # the big blows: so many dB over the median of the bed; the cushion is the biggest, ATTENTION the peak of the middle
BIG = [*BLOWS, BIG1, SIGN, UMM2]; LAST_ = {}         # ... and what else may be loud: the ground, the sign over DUMB, the cushion when it comes back as a friend (LAST_: how long a big moment lasts, 14 frames if not said)
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [QUIET[0] + 2, OFF + 3.5]                 # the held beats: nothing rings on into them: only the sea
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(1.8, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N)); PL_ = np.array(C["frames"]["place"])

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
WOOD = lambda m=74: nrm(I.woodblock(m, r_()))
def knock(m=0, low=.6): return nrm(G.block(r_(), m, low))
def tuck(m, w=74): return add(nrm(I.pizz(m, r_(), .22)), .6 * WOOD(w))      # a dry little plucked step
# ---- the events of the picture, by name
MISS = []
UMMC = lambda d=1.2, **k: I.cushion(rng(77), d, **k)  # THE CHORD: always the same hammers
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i.startswith("word"):
        k = LANDS.index(q["f"]) if q["f"] in LANDS else 0; m = score.BLOCKS[k % 5]; S(add(nrm(I.mando(m, r_(), .32)), .8 * nrm(I.marimba(m, r_(), .3)), .45 * nrm(I.xylo(m + 12, r_())), .45 * knock(-3 + 2 * k)), f, .50 + .03 * k, px(f"block{k + 1}", f), f"word block {k + 1} lands on the bridge: plop, one bright note higher")
    elif i == "UMMLANDS":                             # THE CREATURE: a big pillow made of one chord. No slide, no breath, no hum
        S(add(nrm(UMMC(1.0)), .22 * nrm(G.cloth(r_(), .2)), .20 * nrm(I.taiko(r_(), 37, .5, .1))), f, 1.5, 0, "THE UMM lands on everything: one soft deep chord: FLOMMM")
    elif i == "STAMP":                                # the goose has decided
        S(add(nrm(G.thunk(r_())), .5 * WOOD(62), .35 * nrm(G.crate(r_(), 1.1))[:ns(.12)] * np.linspace(1, 0, ns(.12))), f, 1.1, px("stamp", f) * .6, "NO: the stamp comes down: THUNK, dry and strict")
        for c, p in enumerate((-.75, .75)): S(nrm(G.village(rng(300 + c), F(12))), f + 2.2 + .3 * c, .38, p, "the whole village rattles: rrtktktk" if c == 0 else "", "start")
    elif i == "cloth": S(add(nrm(G.cloth(r_())), .7 * THUMP(150, 70, .2, .05), .5 * nrm(I.marimba(53, r_(), .3)), .5 * nrm(G.puff(r_(), .8, .2))), f, .50, px("umm", f), "the cloth falls over the giant: fwomp")
    elif i == "SIGN": S(add(nrm(I.woodbox(50, r_(), .4)), .9 * nrm(G.crate(r_(), 1.0)), .8 * THUMP(150, 58, .25, .06), .5 * nrm(I.sagpluck(65, r_(), .35, 6, .8))), f, .62, 0, "the sign with the question mark drops into place: donk")
    elif i == "sunclick": S(add(nrm(G.gear(r_(), .8)), .8 * WOOD(67), .6 * nrm(I.felt(49, r_(), .5))), f, .34, -.4, "the sun is off: a dimmer clicks: tock")
    elif i == "door": S(add(knock(-5), .7 * nrm(G.gear(r_(), .7)), .5 * nrm(I.woodbox(56, r_(), .4))), f, .40, -.35, "the door in its front stands open: tock")
    elif i == "SIGNAL": S(add(1.3 * nrm(UMMC(1.3)), 1.3 * nrm(I.taiko(r_(), 37, .8, .2)), .9 * THUMP(140, 54, .35, .09), .30 * nrm(bells((73, 77, 80, 84, 87), .012, .8)), .25 * nrm(I.horn(56, r_(), .6, .9)), .2 * nrm(I.horn(65, r_(), .6, .9)), .15 * nrm(ting(97, .2))), f, .9, 0, "SIGNAL lights up: the same chord, now a noble gate: DAAANG")
    elif i == "cap": S(add(nrm(I.woodbox(68, r_(), .25)), .6 * nrm(I.celesta(80, r_(), .4)), .8 * WOOD(88), .8 * nrm(G.tick(r_(), 4600, .003))), f, .70, 0, "a small square cap lands on its head: pok")
    elif i == "WAIT": S(add(nrm(G.crate(r_(), 1.0)), 1.1 * THUMP(150, 60, .22, .055), .8 * nrm(I.woodbox(49, r_(), .4)), .5 * WOOD(69), .4 * nrm(I.timp(49, r_(), .4))), f, .85, 0, "WAIT: the plate slams home, soft edge, no echo: DOK")
    elif i == "rumble": S(add(nrm(I.taiko(r_(), 36, .8, .2)), .5 * nrm(G.village(r_(), .25))), f, .34, 0, "the ground stirs: domm, tk-tk")
    elif i == "BIG": S(add(nrm(I.taiko(r_(), 37, 1.0, .3)), .7 * nrm(G.boom(r_(), 1.0, 37)), .4 * nrm(I.horn(49, r_(), .5, .7))), f, .75, 0, "BIG: it breaks over the hill: DOMMM")
    elif i == "BIGUP": S(add(nrm(I.taiko(r_(), 37, 1.0, .35)), .9 * nrm(G.boom(r_(), 1.1, 37)), .5 * nrm(G.crate(r_(), .75)), .45 * nrm(I.horn(49, r_(), .7, .8)), .4 * nrm(I.horn(56, r_(), .7, .8))), f, .55, 0, "it stands, wide as the horizon: DOOOMMM")
    elif i == "ATTENTION":                            # everybody is awake
        S(add(.40 * nrm(bells((77, 81, 84, 89, 93, 96), .010, .9)), 1.5 * nrm(I.taiko(r_(), 41, .8, .2)), 2.0 * THUMP(140, 52, .4, .10), .25 * nrm(I.mando(65, r_(), .5)), .25 * nrm(I.mando(72, r_(), .5)), .22 * nrm(I.brass(65, r_(), .5, .85)), .18 * nrm(I.brass(69, r_(), .5, .85)), .12 * nrm(ting(101, .8))), f, .95, 0, "ATTENTION: every eye is open: one wide bright chord: TAAANG")
    elif i.startswith("grey"): k = int(i[-1]) - 1; S(add(nrm(I.mutepluck((67, 70)[k % 2], r_(), .14)), .7 * nrm(lp(G.block(r_(), -2 + k), 1400))), f, .36, (-.3, .3)[k % 2], f"grey word {k + 1}: a muted note: tup")
    elif i == "CLONK":                                # the word right after the little UH: gold, and it stays
        S(add(.7 * nrm(I.woodbox(65, r_(), .5)), .6 * nrm(I.marimba(65, r_(), .6)), 1.0 * nrm(I.gbell(77, r_(), 1.5)), .7 * nrm(I.gbell(84, r_(), 1.5)), .5 * nrm(I.glock(89, r_(), 1.2)), 2.6 * THUMP(150, 56, .35, .08), 1.1 * nrm(I.taiko(r_(), 41, .5, .2))), f, .95, 0, "BETTER: the golden word drops into the shelf: CLONK, and it keeps ringing")
    elif i == "UH": S(add(nrm(I.cushion(rng(77), .45, up=19)), .5 * nrm(G.puff(r_(), 1.1, .12)), .4 * WOOD(74)), f, .42, px("uh", f), "the little UH lands on the belt: a small cushion: fmp")
    elif i == "gold": S(add(nrm(I.gbell(84, r_(), 1.2)), .8 * nrm(I.marimba(72, r_(), .5)), .6 * nrm(I.glock(89, r_(), 1.0)), .5 * nrm(I.mando(77, r_(), .4)), .4 * knock(4)), f, .46, .25, "the word right after it turns gold: cling")
    elif i == "UMM2": S(add(nrm(UMMC(1.4)), .20 * nrm(G.cloth(r_(), .2))), f, .80, 0, "ummm: the old friend is there: the cushion chord, warm")
    elif i == "TINY": S(add(nrm(I.cushion(rng(77), .7, up=28)), .35 * WOOD(86), .25 * nrm(G.puff(r_(), 1.2, .08))), f, .125, px("tiny", f), "a TINY umm lands on the big one: the same chord, very small and very high: fip")
    elif i == "HOPOFF": S(add(nrm(I.pizz(49, r_(), .3)), .8 * nrm(G.spring(r_(), 62, .16, 9)), .7 * nrm(I.marimba(61, r_(), .3)), .5 * nrm(G.puff(r_(), .9, .15))), f, .30, 0, "both hop out of the picture: b-doing")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the hook
H_ = C["hook"]
S(add(nrm(I.hand(62, r_(), .14, .6)), .6 * nrm(I.mando(60, r_(), .25)), .4 * knock(0)), 0, .30, 0, "he starts to speak: tak")
for k, f in enumerate(H_["blocksLeave"]):
    if f > 0 and not taken(f, .5): S(add(nrm(slide(76 + 2 * k, 84 + 2 * k, .07, .1)), .5 * nrm(G.tick(r_(), 3600, .004))), f, .15, .3, f"word {k + 1} flies out: fip")
S(add(pip(1300), .7 * nrm(I.mutepluck(60, r_(), .12))), BT["blankMind"], .26, XB(BT["blankMind"]), "nothing comes to his mind: tk"); S(add(nrm(I.marimba(68, r_(), .25)), .6 * nrm(G.puff(r_(), 1.1, .10)), .4 * nrm(I.celesta(80, r_(), .3))), BT["ummOut"], .34, px("umm", BT["ummOut"]), "something small and lilac hops out instead: pup")
a_, b_ = H_["swells"]; S(add(nrm(bells((68, 72, 75, 77), F(b_ - a_) / 4, .25)), .6 * nrm(I.marimba(56, r_(), .3)), .6 * nrm(G.puff(r_(), .8, .2))), a_, .40, 0, "it swells up: bup-bup-bup-bup"); S(add(nrm(I.marimba(65, r_(), .2)), .6 * nrm(G.puff(r_(), .9, .10))), b_, .30, 0, "... up to a giant: bup")
S(add(pip(1500), .5 * nrm(I.mutepluck(65, r_(), .1))), BT["ummEyes"], .26, 0, "it opens its sleepy eyes: tk")
# ---- (the held beat: only the sea) ... the goose
G_ = C["goose"]; S(add(nrm(G.block(r_(), 5)), .7 * WOOD(81), .5 * nrm(I.sqbass(41, r_(), .15))), SH[2], .36, px("goose", SH[2]), "THE GOOSE: strict: tock"); S(add(WOOD(84), .5 * nrm(G.tok(r_(), 4))), G_["looksAtPedal"], .26, px("goose", G_["looksAtPedal"]), "she looks at her pedal: tk"); S(add(nrm(G.creak(r_(), .10, 1.1, (26, 40))), .7 * WOOD(77)), G_["footUp"], .28, px("goose", G_["footUp"]), "her foot goes up: krk"); S(add(nrm(G.puff(r_(), 1.2, .09)), .6 * nrm(slide(74, 62, .06, .1))), G_["stampFalls"][0], .22, px("stamp", G_["stampFalls"][0]), "the stamp falls: ff")
S(add(nrm(G.creak(r_(), .16, .9, (22, 34))), .5 * nrm(G.gear(r_(), 1.1))), BT["stampUp"], .20, px("stamp", BT["stampUp"]), "the stamp goes up again: krrk"); S(add(WOOD(79), .8 * nrm(I.pizz(60, r_(), .2))), BT["gooseNod"], .20, px("goose", BT["gooseNod"]), "she nods: so there: tock"); S(add(nrm(G.gear(r_(), .9)), .6 * nrm(G.tok(r_(), -2))), G_["stampGoesUp"][1], .24, px("stamp", G_["stampGoesUp"][1]), "the stamp is back in its place: tschk")
# ---- he hides a giant
D_ = C["hide"]; S(add(tuck(65), .5 * nrm(I.hand(60, r_(), .12, .4))), SH[3], .30, -.3, "nothing to see here: tack")
for f, m, nm in ((D_["stepsLeft"], 68, "one step this way: tup"), (D_["stepsRight"], 63, "... and one step that way: tup")): S(add(nrm(I.pizz(m, r_(), .2)), .7 * nrm(I.hand(64, r_(), .1, .5)), .4 * flp()), f, .30, XB(f), nm)
S(add(nrm(slide(86, 74, F(CLOTH - D_["clothFalls"][0]) * .9, .06, 1.3)), .5 * nrm(G.puff(r_(), 1.2, .1))), D_["clothFalls"][0], .20, px("umm", D_["clothFalls"][0]), "a cloth comes down: ffuu", "start")
# ---- DUMB
D_ = C["dumb"]; S(add(tuck(60, 72), .4 * knock(-2)), SH[4], .30, 0, "he hears it: tock"); d_ = D_["shrinksIntoCollar"]; S(nrm(I.sagpluck(72, r_(), F(d_[1] - d_[0]) * .9, 9, .4)), d_[0], .28, 0, "smaller and smaller, into his own collar: diuuup", "start"); S(add(nrm(slide(80, 71, F(SIGN - D_["signFalls"][0]) * .85, .08, 1.3)), .6 * nrm(G.puff(r_(), 1.0, .1))), D_["signFalls"][0], .22, 0, "something falls from above: diu", "start")
[S(add(pip(1500 - 200 * k), .6 * nrm(I.mutepluck(67 - 2 * k, r_(), .1)), .4 * nrm(G.tick(r_(), 4800, .002))), f, .22, 0, "two eyes over a collar: tk" if k == 0 else "... tk") for k, f in enumerate(D_["blinks"])]; S(add(nrm(G.creak(r_(), .12, .8, (18, 28))), .5 * nrm(G.tok(r_(), -4))), D_["signSwings"][1], .24, 0, "the sign has swung itself out: krk")
# ---- NOW THE WEIRD PART
D_ = C["sunset"]; S(add(nrm(I.felt(41, r_(), .6)), .8 * nrm(I.gbell(77, r_(), .8)), .5 * nrm(I.mando(65, r_(), .3))), SH[5], .36, 0, "NOW THE WEIRD PART: domm-ling"); S(add(nrm(G.rub(r_(), F(D_["clothSlidesOff"][1] - D_["clothSlidesOff"][0]) * .95, 700, 3000)), .5 * nrm(slide(74, 65, F(6), .1))), D_["clothSlidesOff"][0], .22, px("umm", D_["clothSlidesOff"][0]), "the cloth slides off all by itself: ffsch", "start"); S(add(nrm(G.cloth(r_())), .6 * nrm(I.marimba(58, r_(), .3)), .5 * WOOD(67)), D_["clothHeap"], .36, px("umm", D_["clothHeap"]), "and lies there: fwp")
S(add(nrm(G.tunedcreak(r_(), 56, F(SUNGONE - SUNDOWN) * .95, (22, 13))), .8 * nrm(I.sagpluck(69, r_(), F(SUNGONE - SUNDOWN) * .95, 14, 0))), SUNDOWN, .34, -.45, "it turns the sun down like a dimmer: krr-r-r-r", "start"); S(add(knock(-1), .7 * nrm(I.pizz(56, r_(), .25))), D_["turnsBack"], .26, px("umm", D_["turnsBack"]), "it turns back as if nothing had happened: tock")
LW = D_["lanternsWave"]; n_ = 6
for k in range(n_):                                   # the lanterns: glass, one after the other
    f = LW[0] + (LW[1] - LW[0]) * k / (n_ - 1); m = (72, 75, 77, 80, 84, 87)[k]
    if abs(f - SUNGONE) > 1.2: S(add(nrm(I.gbell(m, r_(), .8)), .5 * nrm(I.glock(m + 12, r_(), .5)), .4 * nrm(G.tick(r_(), 4200, .002))), f, .28, -.75 + 1.5 * k / (n_ - 1), f"lantern {k + 1}: a glass note: ling")
# ---- the control room
D_ = C["signal"]; S(add(nrm(I.felt(49, r_(), .5)), .6 * WOOD(74), .5 * nrm(I.celesta(80, r_(), .4))), SH[6], .32, 0, "face to face in the dark: tomm"); S(add(nrm(G.gear(r_(), 1.0)), .6 * nrm(I.mutepluck(68, r_(), .1))), DOOR, .28, -.2, "a latch: tschk"); S(nrm(G.tunedcreak(r_(), 61, F(DOOR2 - DOOR) - .07, (15, 28))), DOOR + 1.6, .22, -.3, "its front swings open like a cupboard: krr-rrk", "start")
S(add(nrm(I.celesta(84, r_(), .3)), .6 * WOOD(84), .5 * nrm(I.celesta(87, r_(), .3))), D_["crewLooksUp"], .28, 0, "the small crew looks up: pi-ling"); S(add(pip(1300), .5 * nrm(I.mutepluck(63, r_(), .1))), D_["blinks"], .24, 0, "UMM blinks: tk"); S(add(nrm(G.tok(r_(), 12)), 1.2 * nrm(G.tick(r_(), 4800, .004)), .7 * WOOD(93)), D_["capFalls"][0], .85, .3, "the crew hops for joy: tk-tk")
# ---- WAIT
D_ = C["wait"]; HS = [f for f in D_["blockSteps"] if f < BAR - 1 or f > PLATE + 1]
if not taken(SH[7]): S(add(nrm(I.pizz(65, r_(), .25)), .6 * knock(1)), SH[7], .30, 0, "the words come hopping along: tock")
for k, f in enumerate(HS):
    if not taken(f): S(add(nrm(I.xylo((65, 68, 72, 75, 77)[k % 5], r_())), .8 * knock(1 + k), .5 * nrm(I.pizz((65, 68, 72, 75, 77)[k % 5], r_(), .2))), f, .32, -.4 + .2 * k, f"hop {k + 1}: tock")
S(nrm(G.plate(r_(), F(PLATE - BAR) * .97)), BAR, .16, .5, "a broad flat plate slides in from the right: trrrrt", "start")
for k, f in enumerate(D_["blocksBumpInto"]): S(add(nrm(G.tok(r_(), -3 - 3 * k)), .7 * nrm(I.marimba(65 - 5 * k, r_(), .25)), .5 * WOOD(74 - 3 * k)), f, .32, -.25 - .3 * k, "the next word bumps into it: tok" if k == 0 else "... and the last one: tock")
S(add(pip(1300), .5 * nrm(I.mutepluck(61, r_(), .1))), D_["blinks"], .24, 0, "UMM blinks: tk")
# ---- SOMETHING BIG
D_ = C["big"]; S(add(nrm(I.felt(44, r_(), .6)), .7 * nrm(I.hand(57, r_(), .16, .4)), .4 * WOOD(69)), SH[8], .32, 0, "all of them look: tomm"); S(nrm(G.hoist(r_(), F(BIGUP - D_["somethingRises"][0]) - .10)), D_["somethingRises"][0], .38, .1, "far away something enormous goes up: dok, dok, dok", "start"); S(add(knock(7), .7 * WOOD(86), .5 * flp()), D_["gooseTurns"], .32, px("goose", D_["gooseTurns"]), "even the goose turns round: tk-tock"); S(add(nrm(I.timp(37, r_(), .5)), .5 * nrm(G.village(r_(), .2))), D_["standsStill"], .30, 0, "and it stands: domm")
# ---- THE BRAIN
D_ = C["brain"]; S(add(nrm(I.mbox(77, r_(), .5, 1.0)), .7 * nrm(I.felt(53, r_(), .5)), .4 * nrm(G.puff(r_(), .8, .2))), SH[9], .32, 0, "inside: everybody is asleep: ding ..."); S(add(nrm(G.creak(r_(), .14, .8, (18, 32))), .6 * nrm(I.marimba(60, r_(), .3))), D_["lidsOpen"][0], .26, 0, "two big lids go up: krrk")
S(add(nrm(I.felt(53, r_(), .5)), .6 * nrm(I.gbell(65, r_(), .6)), .4 * nrm(G.tok(r_(), -3))), WAVE, .28, -.8, "a glow comes in from the left: domm")
for k, f in enumerate(ROWS): m = score.WAKE[k % 6]; S(add(nrm(I.celesta(m + 12, r_(), .4)), .8 * nrm(I.mando(m, r_(), .25)), .5 * nrm(I.xylo(m + 12, r_())), .4 * nrm(G.tok(r_(), 2 * k))), f, .30 + .03 * k, -.8 + 1.6 * k / max(len(ROWS) - 1, 1), f"row {k + 1} wakes up: pling, one note higher, further to the right")
S(add(nrm(I.hand(64, r_(), .14, .5)), .8 * nrm(I.marimba(77, r_(), .3)), .6 * nrm(I.celesta(89, r_(), .4))), D_["smallHop"], .34, 0, "they lean in: tup-ling"); S(add(pip(1500), .7 * nrm(I.celesta(84, r_(), .25)), .4 * pip(1100)), D_["blinkTogether"], .42, 0, "all of them blink together: tk")
# ---- THE LABORATORY
D_ = C["lab"]; S(add(nrm(I.pizz(72, r_(), .4)), .8 * nrm(I.pizz(77, r_(), .4)), .5 * nrm(ting(93, .5)), .5 * knock(3)), SH[10], .38, 0, "the laboratory: ping, neat and dry"); S(add(nrm(I.xylo(79, r_())), .7 * tuck(67)), BT["people"], .28, 0, "two people: tock")
S(add(nrm(I.pizz(65, r_(), .25)), .6 * knock(1), .4 * WOOD(77)), SH[11], .30, 0, "a shelf in a head: tock"); f = D_["goldFliesIn"][0]; S(add(nrm(slide(77, 89, F(BETTER - f) * .9, .05, .9)) * np.linspace(.4, 1, ns(F(BETTER - f) * .9)), .3 * nrm(bells((89, 93, 96), .05, .25))), f if not taken(f) else f + .6, .22, 0, "one word comes flying, golden: fiii", "start")
for k, f in enumerate(D_["greysSlideOff"]): S(add(nrm(I.sagpluck(67 - 3 * k, r_(), .22, 7, .3)), .4 * nrm(G.rub(r_(), .12, 600, 2200))), f, .30, (-.35, .35)[k % 2], "a grey one slides off: diu" if k == 0 else "... and the other: diu")
for k, f in enumerate(D_["greysLandOnCushions"]): S(add(nrm(G.puff(r_(), .8, .16)), .6 * nrm(I.mutepluck(58 - 3 * k, r_(), .12))), f, .28 if k == 0 else .22, (-.35, .35)[k % 2], "it lands softly: pff" if k == 0 else "... and so does the other: pff")
D_ = C["replay"]; S(add(tuck(69), .5 * nrm(G.gear(r_(), 1.0))), SH[12], .32, 0, "once more, slowly: tack"); S(add(nrm(I.mutepluck(65, r_(), .14)), .7 * nrm(I.mutepluck(60, r_(), .14)), .5 * nrm(G.tok(r_(), -5))), D_["wordsGoGrey"][0], .30, -.3, "the words before it go grey: tup")
S(add(nrm(slide(79, 86, .09, .08)), .7 * nrm(I.marimba(70, r_(), .2)), .4 * nrm(G.puff(r_(), 1.2, .08))), UHIN, .24, px("uh", UHIN), "a little something comes hopping along: pip")
for k, f in enumerate(q for q in D_.get("uhHopLandings", []) if q != UHLAND): S(add(nrm(I.marimba(72 + 2 * k, r_(), .2)), .7 * nrm(I.mutepluck(72 + 2 * k, r_(), .1)), .5 * nrm(G.tok(r_(), 4 + 2 * k))), f, .28, px("uh", f), f"... hop {'one' if k == 0 else 'two' if k == 1 else k + 1}: pup")
S(add(nrm(I.marimba(75, r_(), .3)), .7 * nrm(I.celesta(87, r_(), .4)), .5 * nrm(G.tok(r_(), 6))), UHPOP, .32, px("uh", UHPOP), "its little sign: pling")
# ---- BLANK ............ PANIC
S(add(nrm(I.gbell(89, r_(), .7)), .6 * nrm(I.gbell(84, r_(), .7)), .4 * nrm(I.felt(53, r_(), .6))), SH[13], .046, 0, "white: a single glass note: tiiing")
for k, f in enumerate(BLANKS): S(add(nrm(I.mutepluck(77 - 3 * k, r_(), .10)), .4 * nrm(I.celesta(89 - 3 * k, r_(), .10)), .5 * nrm(G.tok(r_(), 6 - 2 * k))), f, .056 - .002 * k, (-.7, .7, -.45, .45, -.8, 0)[k % 6], f"picture {k + 1} goes out: tp, one note lower")
if MV.get("rush"): woosh(MV["rush"], MV["rush"] - 7, MV["rush"] + 8, .09, 260, 1700, 0, "the picture rushes up to him: ffuuh")
S(add(nrm(I.felt(46, r_(), .4)), .4 * nrm(G.tok(r_(), -6))), C["blank"]["pullIn"][1], .07, 0, "very close now: tomm")
for k, f in enumerate((PANIC1, PANIC2, PANIC3)): S(add(nrm(I.hand((60, 62, 64)[k], r_(), .16, .6)), .8 * nrm(I.xylo(84 + 2 * k, r_())), .7 * nrm(G.boing(r_(), .3, 65 + 3 * k, 7)), .5 * knock(2 * k)), f, .46, (-.35, .35, 0)[k], ("PANIC one: round and round: dwing-dededede", "PANIC two: this way, that way: dwing", "PANIC three: stock-still: dwing")[k])
# ---- JUST SAY ... UMMM
D_ = C["breathe"]; S(add(nrm(I.felt(48, r_(), .6)), .6 * nrm(I.gbell(72, r_(), .8)), .5 * nrm(I.mando(60, r_(), .4))), SH[17], .32, 0, "quiet: domm"); S(add(nrm(bells((60, 65, 67), .06, .5)), .7 * nrm(I.harp(60, r_(), .5))), BT["breathe"], .26, 0, "he straightens up, slowly: pl-li-ling", "start"); f = D_["breathOut"][0]; S(add(nrm(I.harp(65, r_(), .5)), .6 * nrm(I.marimba(60, r_(), .3)), .5 * nrm(I.harp(72, r_(), .5))), f, .30, XB(f), "his shoulders come down: pl-omm"); S(add(nrm(I.marimba(68, r_(), .25)), .6 * nrm(G.puff(r_(), 1.0, .12)), .5 * nrm(I.celesta(80, r_(), .3))), D_["ummComes"] + 1, .34, px("umm", D_["ummComes"] + 1), "something soft comes up beside him: pup")
LW2 = D_["lanternsWave"]; S(add(nrm(bells((84, 87, 92), .05, .5)), .5 * nrm(I.gbell(80, r_(), .7))), LW2[0], .28, -.5, "the village lights up again: li-li-ling", "start"); S(add(nrm(I.celesta(84, r_(), .3)), .7 * pip(1400), .5 * nrm(I.marimba(72, r_(), .25))), D_["theyLookAtEachOther"], .28, .2, "they look at each other: tk-ling"); S(add(nrm(I.gbell(92, r_(), .7)), .6 * nrm(I.glock(96, r_(), .5))), LW2[1] + 1, .26, .6, "the last lantern: ling")
# ---- EVERYBODY NODS
D_ = C["ending"]; S(add(nrm(I.mando(65, r_(), .3)), .7 * knock(0), .5 * nrm(I.hand(60, r_(), .14, .5))), SH[18], .34, 0, "the whole village: tack"); S(add(nrm(I.marimba(69, r_(), .25)), .6 * WOOD(74)), D_["everybodyNods"][0], .30, -.3, "everybody nods: tock"); S(add(WOOD(79), .7 * nrm(I.pizz(77, r_(), .25)), .5 * nrm(I.celesta(84, r_(), .3))), D_["bubble"], .32, 0, "the bubble opens: plip")
if not taken(BT["bubble"], .5): S(add(nrm(I.celesta(86, r_(), .3)), .5 * nrm(G.tok(r_(), 8))), BT["bubble"], .24, 0, "HAPPENED nods: pling")
S(add(nrm(G.creak(r_(), .10, 1.1, (26, 40))), .7 * WOOD(81)), D_["gooseFootUp"], .30, px("goose", D_["gooseFootUp"]) - .15, "the goose wants to say NO: krk ..."); S(add(nrm(I.sagpluck(65, r_(), .22, 5, .2)), .7 * knock(-2)), D_["gooseGivesIn"], .32, px("goose", D_["gooseGivesIn"]) - .15, "... and puts her foot down again: duu"); S(add(nrm(I.marimba(65, r_(), .3)), .7 * WOOD(77), .4 * nrm(I.celesta(77, r_(), .3))), D_["gooseNods"], .34, px("goose", D_["gooseNods"]) - .15, "even she nods: tock")
# ---- THE GREATEST WORD IN THE WORLD
S(add(nrm(I.marimba(79, r_(), .3)), .6 * nrm(G.tok(r_(), 7)), .5 * nrm(I.mando(72, r_(), .3))), TELL, .32, 0, "TELL ME pops up: tock"); S(add(nrm(I.pizz(67, r_(), .25)), .7 * nrm(I.hand(64, r_(), .1, .5)), .5 * flp()), D_["drawsHimselfUp"][0], .28, 0, "he draws himself up: tup"); S(add(nrm(bells((76, 79, 82, 84), .07, .5)), .5 * nrm(I.gbell(79, r_(), .8))), GLOW, .24, .3, "a glow gathers round him: li-li-li-ling", "start"); S(add(nrm(I.celesta(88, r_(), .4)), .5 * nrm(I.hand(67, r_(), .1, .5))), D_["glowGathers"][1], .28, 0, "it shines: ling")
S(add(nrm(I.hand(55, r_(), .2, .4)), .7 * nrm(I.pizz(60, r_(), .3)), .5 * flp(.1, 400, 2000)), LEANALL, .34, -.3, "everybody leans forward: fwup"); S(add(knock(6), .7 * WOOD(84)), D_["gooseLeansIn"], .30, px("goose", D_["gooseLeansIn"]) - .15, "the goose too: tk"); S(add(flp(.08, 500, 2600), .5 * nrm(G.tok(r_(), -2))), OFF, .22, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(add(nrm(G.tok(r_(), 14)), 1.5 * nrm(G.tick(r_(), 4800, .003))), f, .38, 0, "the chevron bounces")
# ---- THE LAST LAUGH
S(add(nrm(G.tok(r_(), 3)), .5 * nrm(I.mutepluck(72, r_(), .1))), SH[21], .06, 0, "nobody moves any more: tk"); D_ = C["laugh"]; S(add(nrm(I.mutepluck(67, r_(), .16)), .5 * nrm(I.sagpluck(67, r_(), .2, 5, 0)), .4 * pip(1000)), FORGET, .15, 0, "... it is gone: tup"); S(add(nrm(I.pizz(77, r_(), .18)), .6 * nrm(slide(80, 92, .08, .08)), .4 * nrm(G.puff(r_(), 1.3, .08))), TINYOUT, .13, px("tiny", TINYOUT), "something very small hops out instead: pip")
S(add(pip(1500), .5 * nrm(I.mutepluck(72, r_(), .1))), D_["looksUp"], .10, 0, "UMM looks up at it: tk"); S(add(nrm(I.pizz(65, r_(), .2)), .6 * WOOD(72)), D_["sheepish"], .12, 0, "well ...: tock"); S(add(pip(1400), .7 * pip(1900), .5 * nrm(I.mutepluck(77, r_(), .1))), D_["bothBlink"], .09, 0, "both of them blink: tk-tk"); S(add(nrm(G.creak(r_(), .08, 1.0, (28, 40))), .7 * nrm(I.pizz(53, r_(), .2))), D_["crouch"], .15, 0, "they crouch: krk")
f = (D_["firstWordLeaves"] - 1) % TOTAL; S(add(nrm(slide(76, 84, .07, .1)), .5 * nrm(I.mando(67, r_(), .2)), .4 * nrm(G.tick(r_(), 3600, .004))), f, .18, .3, "the first word is on its way again: fip")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(69, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * WOOD(74)), z, .28 + .8 * h["h"] if f > STAMP + 3 or f < STAMP - 3 else .20, px(w, z), f"{w} lands")
hush_ = lambda f: .3 if place_(f) == "void" and f < PANIC1 else 1      # (in the white emptiness everything is small)
HEADS = [q for q in MV["heads"] if not QUIET[0] <= q["f"] < QUIET[1]]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * nrm(G.tok(r_(), 5)), .5 * nrm(G.tick(r_(), 4600, .002))), f, .30 * hush_(f), float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    if not taken(f, 5.5) and not any(0 <= f - c <= 4 for c in CUTS) and not QUIET[0] <= f < QUIET[1] and not OFF <= f < FORGET: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .22 * hush_(f), px(q["who"], f), f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: THE SEA, THE ROOMS, THE WHITE AIR ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
gust = lambda k, q: .6 + .4 * np.sin(TAU * k * TIME * SR / N + q)      # (whole numbers of gusts in the film: it closes over the loop)
ROOMTONE = noise2(1.2, 90, 1800, .0045)
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum]); TOWN = np.array([1.0 if q == "town" else 0.0 for q in PL_])
SEAF = TOWN * np.interp(fnum, [0, LAND, LAND + 3, QUIET[0], QUIET[0] + 2, QUIET[1] - 1, QUIET[1], SH[5], SUNGONE, SH[8], OFF - 2, OFF + 2, FORGET + 6, HOPOFF, TOTAL - 1], [1, 1, 2.2, 3.4, 4.6, 4.6, .9, 1, 1.3, 1, 1, 3.0, 3.0, 1.6, 1])
SEA = (noise2(1.1, 150, 520, .0040) * gust(6, 0) + noise2(.9, 420, 1400, .0036) * gust(6, 1.1) + noise2(.8, 1200, 4200, .0018) * gust(6, 2.0)) * sm(SEAF, .06)      # THE SEA: three wide bands that roll in one after the other, slow and calm (no narrow band: it never whistles, it never breathes)
WINDS = SEA
amb = ROOMTONE + SEA + noise2(1.2, 80, 420, .0048) * sm(isin(9)) + noise2(.8, 200, 1500, .0030) * sm(isin(10, 11, 12)) + (noise2(.6, 900, 5200, .0034) * gust(9, 1) + noise2(1.0, 160, 700, .0050)) * sm(isin(13, 14, 15, 16)) + noise2(1.1, 90, 420, .0036) * sm(isin(6))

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
wr[[i for i, w in enumerate(words) if w["w"] in ("HATE", "DUMB!", "SIGNAL!", "WAIT!", "BIG", "ATTENTION!", "BETTER...", "UH!", "BLANK...", "weird")]] += 1.0; wr[0] += 1.5; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "ATTENTION!"); v1 *= 10 ** (2.0 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (ATTENTION! is spoken into the widest chord: a little louder than the rest)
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
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((LAND, 4), (STAMP, 4), (SIGNAL, 0), (PLATE, 3), (BIGUP, 1), (ATT, 0), (BETTER, 1), (UMM2, 1))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1.1), (LAND, 1.1), (QUIET[0], .05), (QUIET[1] - .5, .05), (QUIET[1], .6), (STAMP - .5, .5), (STAMP, .15), (STAMP + 8, .8), (SH[5], 1.2), (SUNGONE, 1.9), (SH[7] - .5, 1.7), (SH[7], .8), (SH[8] - .5, .8), (SH[8], 1.8), (SH[10] - .5, 1.8), (SH[10], .5), (SH[13] - .5, .6), (SH[13], 1.2), (PANIC1 - .5, 1.2), (PANIC1, .4), (SH[17] - .5, .4), (SH[17], 1.5), (OFF, 1.0), (FORGET - 1, .1), (FORGET, .5), (TOTAL, 1.1)])      # the held beats are bone dry, the stamp and the laboratory nearly; dusk and the white emptiness are wide
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
RINGS = (SIGNAL, ATT, BETTER)                       # (these three must keep SOUNDING under their word: a deep hit, less extra for its first blow, so that the word leaves more room to the chord)
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != LAND else [-.03, -.008, .10, .145], [0, 8, 8, 0] if f == LAND else [0, 1.5, 1.5, 0] if f in RINGS else [0, 7, 7, 0]))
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
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the landing at frame 0 is the biggest
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < floor]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, int(SY[k][0]) - 1):int(SY[k][0]) + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .15 for q in off.values()) and it < 20; stick = [int(t_) for t_ in np.argsort(-l3_)[:14] if not isbig(t_)]; offb = offb or bool(stick) and it < 20; sc = (sc[0] + len(stick) + sum(q > .3 for q in off.values()) + sum(q < -.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not offb and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min(aim - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("the first word clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the cushion", LAND), ("THUNK", STAMP), ("SIGNAL", SIGNAL), ("the plate", PLATE), ("BIG", BIGUP), ("ATTENTION", ATT), ("CLONK", BETTER))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (the friend {top(b3, UMM2):.1f}, the tiny one {top(b3, TINY):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; at0 = np.arange(LAND - 11, LAND + 4); m_in, m_out = float(mo_[at0].max()), float(np.delete(mo_, at0).max()); oth_ = max(q for k_, q in bl.items() if k_ != "the cushion")
chk("the cushion that lands on everything is the biggest blow of the film (bed, >= 1.5 dB over all others), and with the voice it is within 2 LU of the loudest place", bl["the cushion"] >= oth_ + 1.5 and m_in > m_out - 2, f"bed {bl['the cushion']:.1f} vs {oth_:.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS (at frame {int(np.argmax(np.where(np.isin(np.arange(len(mo_)), at0), -99, mo_))) + 6})")
mid_ = np.arange(SH[5], SH[13]); inO = np.array([-3 <= f - ATT <= 14 for f in mid_]); chk("ATTENTION is the peak of the middle part (>= 1.2 dB over every other blow between the weird part and BLANK)", b3[mid_][inO].max() >= b3[mid_][~inO].max() + 1.2, f"{b3[mid_][inO].max():.1f} vs {b3[mid_][~inO].max():.1f} dB (frame {mid_[~inO][int(np.argmax(b3[mid_][~inO]))]})")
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
    w = next((w for t_, w in (*((f"word block {k}", f"block{k}") for k in range(1, 6)), ("THE GOOSE", "goose"), ("at her pedal", "goose"), ("her foot goes up", "goose"), ("she nods", "goose"), ("the stamp comes down", "stamp"), ("the stamp falls", "stamp"), ("the stamp goes up", "stamp"), ("falls over the giant", "umm"), ("little and lilac", "umm"), ("small and lilac", "umm"), ("slides off all", "umm"), ("lies there: fwp", "umm"), ("very small hops", "tiny"), *((f"{w_} {q_}", w_) for w_ in ("v1", "v2", "v3", "v4", "v5", "v6", "t1", "t2", "bean") for q_ in ("hops", "lands", "looks", "blinks")), ("comes hopping along: pip", "uh"), ("hop one: pup", "uh")) if t_ in nm), None)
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
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
bk = [domf(np.pad(s_[2], (0, SR)), .3, .14, 450, 1500) for s_ in SY if s_[1].startswith("word block")]; chk("every word block is a bright note, each one higher than the last (measured)", len(bk) == len(LANDS) and all(b_ > a_ * 1.05 for a_, b_ in zip(bk, bk[1:])), f"{np.round(bk).tolist()} Hz")
pq = (LANDS[-1] - LANDS[0]) / (len(LANDS) - 1); p1_, p2_ = pulse("square", 0, BT["blankMind"] - 1, pq), pulse("nod", SH[18], SH[19] - 1, score.fit(SH[18], SH[19])[0]); chk("the village band keeps time (likeness of its attacks one or two quarters later > .3)", min(p1_, p2_) > .3, f"{p1_:.2f}, {p2_:.2f}")
# THE CUSHION: soft, deep, steady: no hum, no voice, no body
def chroma(x, a_, L, lo=60, hi=5000): s_ = x[ns(a_):ns(a_ + L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)) ** 2; f_ = np.fft.rfftfreq(1 << 17, 1 / SR); q_ = (f_ > lo) & (f_ < hi); c = np.zeros(12); np.add.at(c, np.round(12 * np.log2(f_[q_] / 440) + 69).astype(int) % 12, z[q_]); return c / c.sum()
def steady(x, m, a_=.03, L=.35):                      # how far one note of it wanders (semitones), after its first 30 ms
    fr = [domf(x, (t_ * SR) / SPF, L, I.m2f(m - .9), I.m2f(m + .9)) for t_ in (a_, a_ + .1, a_ + .25, a_ + .45)]; return float(12 * np.log2(max(fr) / min(fr)))
def rise(x): e = ndimage.gaussian_filter1d(np.abs(signal.hilbert(x)), ns(.001)); m_ = int(np.argmax(e[:ns(.2)])); t9 = np.nonzero(e[:m_ + 1] >= .9 * e[m_])[0][0]; t1_ = np.nonzero(e[:m_ + 1] >= .1 * e[m_])[0][0]; return 1000 * (t9 - t1_) / SR
cu = I.cushion(rng(77), 1.2); PCS = sorted({m % 12 for m in I.CUSHION}); four = [("lands", cu, 0), ("tiny", I.cushion(rng(77), .7, up=28), 4), ("uh", I.cushion(rng(77), .45, up=19), 7)]
okp = [sum(chroma(x, .02, .3)[(p_ + sh_) % 12] for p_ in PCS) + (0) for _, x, sh_ in four]; wob_ = max(steady(cu, m) for m in I.CUSHION[:3]); lo_ = share_db(cu, 0, 420); hi2 = share_db(cu, 2500, 20000)
chk("the cushion is one soft deep chord, never a voice, a hum or a body: only its own five note names (> 85 % of its energy), every note stands still from the start (wanders < .12 semitones: no slide, no vibrato), soft attack (> 4 ms), deep (> -1.5 dB under 420 Hz), no hiss (over 2.5 kHz < -35 dB)", min(okp) > .85 and wob_ < .12 and rise(cu) > 4 and lo_ > -1.5 and hi2 < -35, f"{[round(100 * q) for q in okp]} %, {wob_:.3f} semitones, {rise(cu):.0f} ms, {lo_:.1f} dB, {hi2:.0f} dB")
cS, cF = chroma(SC["signal"].mean(0), F(SIGNAL) + .05, .5), chroma(SC["friend"].mean(0), F(UMM2) + .03, .32, 100); c1_, c2_ = sum(cS[p_] for p_ in PCS), sum(cF[p_] for p_ in PCS)
chk("SIGNAL and the friend at the end are the SAME chord (its five note names carry > 85 % of the music there), SIGNAL far wider and brighter (middle frequency at least twice that of the cushion)", min(c1_, c2_) > .85 and cenf(SC["signal"], SIGNAL, SIGNAL + 12) > 2 * cenf(np.stack([cu, cu]), 0, 12), f"{100 * c1_:.0f} %, {100 * c2_:.0f} %; {cenf(np.stack([cu, cu]), 0, 12):.0f} -> {cenf(SC['signal'], SIGNAL, SIGNAL + 12):.0f} Hz")
tl, th = domf(np.pad(name_("THE UMM lands")[0][2], (0, SR)), .6, .4, 55, 500), domf(np.pad(name_("a TINY umm")[0][2], (0, SR)), .4, .25, 55, 2500); chk("the last laugh: the tiny one is the same chord more than two octaves higher, and at least 12 dB softer", th > 4 * tl and bl["the cushion"] - top(b3, TINY) > 12, f"{tl:.0f} -> {th:.0f} Hz; {bl['the cushion'] - top(b3, TINY):.0f} dB softer")
Q0, Q1 = QUIET[0] + 2.2, SH[2] - .35; V0 = max(Q0, F(0) + words[5]["e"] * FPS + .5); hm, hs, hq = fine_(tot, Q0, Q1), rms((DRYSFX * g_)[:, ns(F(Q0)):ns(F(Q1))]), fine_(b1, Q0, Q1); hb, ha = fine_(b1, 0, LAND), fine_(b1, STAMP, STAMP + 4)
chk("the held beat: the band has stopped dead (music and effects < -60 dB), only the sea is left, not a hole (sea > -48 dB), >= 10 dB under what was before", hm < -60 and hs < -60 and hq > -48 and hq < hb - 10, f"sea {hq:.1f} dB (bed before {hb:.1f}, the stamp after {ha:.1f}); music {hm:.0f}, effects {hs:.0f} dB; {1000 * F(Q1 - Q0):.0f} ms long, {1000 * F(Q1 - V0):.0f} ms of it without a word (whole mix there {fine_(mx, V0, Q1):.1f} dB)")
# the stamp: dry; the village answers
le_ = lambda x, q=.9: float(np.searchsorted(np.cumsum(x ** 2) / np.sum(x ** 2), q)) / SR; tk_ = name_("THUNK")[0]; vr = [s_[2] for s_ in SY if abs(s_[0] - STAMP - 2.3) < .4 and s_[5] == "start"]; kn = sum(len(signal.find_peaks(ndimage.gaussian_filter1d(np.abs(x), ns(.0008)), distance=ns(.006), prominence=.03)[0]) for x in vr)
chk("NO: the stamp is dry (90 % of it is over within 80 ms) and the whole village rattles after it (more than 15 knocks, left and right)", le_(tk_[2]) < .08 and kn > 15 and len(vr) == 2, f"{1000 * le_(tk_[2]):.0f} ms; {kn} knocks")
e_ = (SH[5] - SIGN) / 4; dm_ = [domf(SC["limp"].mean(0), SIGN + k * e_ + .5, F(e_ * .5), 220, 750) for k in range(4)]; chk("DUMB: a phrase of four notes that only falls (measured)", all(b_ < a_ for a_, b_ in zip(dm_, dm_[1:])), f"{np.round(dm_).tolist()} Hz")
w0, w1_ = share_db(SC["pretend"][:, ns(F(SH[5])):ns(F(SUNDOWN))].mean(0), 800, 20000), share_db((SC["pretend"] + SC["blue"])[:, ns(F(SUNGONE)):ns(F(SH[6]))].mean(0), 800, 20000); chk("NOW THE WEIRD PART: the music is turned down like a lamp (what is over 800 Hz falls by >= 12 dB)", w1_ < w0 - 12, f"{w0:.0f} -> {w1_:.0f} dB; middle frequency {cenf(SC['pretend'], SH[5], SUNDOWN):.0f} -> {cenf(SC['pretend'] + SC['blue'], SUNGONE, SH[6]):.0f} Hz")
la_ = [domf(np.pad(s_[2], (0, SR)), .5, .2, 400, 1500) for s_ in SY if s_[1].startswith("lantern ")]; chk("the lanterns: glass notes that climb (measured)", len(la_) >= 4 and all(b_ > a_ for a_, b_ in zip(la_, la_[1:])), f"{np.round(la_).tolist()} Hz")
pr_ = pulse("room", SH[6], SIGNAL - 1, score.fit(SH[6], SIGNAL)[0] / 2); chk("the control room has an even pulse (> .3)", pr_ > .3, f"{pr_:.2f}")
hz = (PLATE + 3, SH[8]); hn = [domf(SC["held"].mean(0), hz[0] + (hz[1] - hz[0]) / 5 * (k + .4), F((hz[1] - hz[0]) / 5 * .7), 60, 150) for k in range(5)]; chk("WAIT: the floor climbs, step by step, under a held breath (measured)", all(b_ > a_ * 1.02 for a_, b_ in zip(hn, hn[1:])), f"{np.round(hn).tolist()} Hz")
bg_ = [fine_(SC["big"], f, f + 4) for f in np.linspace(SH[8], BIGUP, 6)]; chk("BIG: the ground swells all the way up (>= 8 dB) and it is low (> -3 dB under 250 Hz)", all(b_ > a_ - .5 for a_, b_ in zip(bg_, bg_[1:])) and bg_[-1] > bg_[0] + 8 and share_db(SC["big"][:, ns(F(SHAKE)):ns(F(BIGUP))].mean(0), 0, 250) > -3, f"{np.round(bg_).tolist()} dB, {share_db(SC['big'][:, ns(F(SHAKE)):ns(F(BIGUP))].mean(0), 0, 250):.1f} dB")
def parts(n_, a_, b_e): s_ = SC[n_].mean(0)[ns(F(a_)):ns(F(b_e))]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); f_ = np.fft.rfftfreq(1 << 17, 1 / SR); lv_ = np.array([z[(f_ > I.m2f(m - .3)) & (f_ < I.m2f(m + .3))].max() for m in range(28, 105)]); return int((lv_ > lv_.max() * 10 ** (-30 / 20)).sum())
rw = [s_ for s_ in SY if s_[1].startswith("row ")]; rn = [domf(np.pad(s_[2], (0, SR)), .4, .12, 600, 2300) for s_ in rw]; rp = [s_[4] for s_ in rw]; np_ = parts("attention", ATT, ATT + 12); chk("the wave: six rows, each one higher and further to the right (measured), into a wide chord (at least 24 sounding notes)", len(rw) == len(ROWS) and all(b_ > a_ for a_, b_ in zip(rn, rn[1:])) and all(b_ > a_ for a_, b_ in zip(rp, rp[1:])) and np_ >= 24, f"{np.round(rn).tolist()} Hz, pan {np.round(rp, 1).tolist()}; {np_} notes")
gr_, ck_ = [s_[2] for s_ in SY if s_[1].startswith("grey word")], name_("CLONK, and it keeps")[0][2]; chk("the laboratory: grey words are gone at once (90 % within 90 ms), the golden one keeps ringing (still there after 0.5 s: > -26 dB)", max(le_(x) for x in gr_) < .09 and 20 * np.log10(np.abs(ck_[ns(.5):ns(.6)]).max()) > -26, f"{[round(1000 * le_(x)) for x in gr_]} ms; {20 * np.log10(np.abs(ck_[ns(.5):ns(.6)]).max()):.0f} dB")
bq = np.array([fine_(b1, f, f + 3) for f in range(SH[13] + 5, PANIC1 - 3)]); lq = np.array([fine_(b1, f, f + 3) for f in range(SH[12], SH[13] - 3)]); chk("BLANK: almost nothing (at least 6 dB under the median of the film) but never a hole (> -50 dB)", np.median(bq) < med - 6 and bq.min() > -50, f"{np.median(bq):.1f} vs {np.median(lq):.1f} dB in the laboratory, median {med:.1f}, quietest {bq.min():.1f}")
pz_ = [flux(SC["panic"][:, ns(F(a_)):ns(F(b_e))]) for a_, b_e in ((PANIC1, PANIC2), (PANIC2, PANIC3), (PANIC3, SH[17]))]; pc = [len(signal.find_peaks(ndimage.gaussian_filter1d(np.pad(q_, 6), 1.0), distance=5, prominence=.12 * q_.max())[0]) for q_ in pz_]; pf_ = [domf(SC["panic"].mean(0), a_, .06, 480, 760) for a_ in (PANIC1, PANIC2, PANIC3)]; chk("PANIC: three frantic little runs (at least 5 attacks each in a third of a second), each one starts higher", min(pc) >= 5 and all(b_ > a_ for a_, b_ in zip(pf_, pf_[1:])), f"{pc} attacks, {np.round(pf_).tolist()} Hz")
sg = [fine_(SC["climb"], f, f + 4) for f in np.linspace(TELL, OFF - 4, 7)]; hb2 = fine_(b1, OFF + 3.5, SH[21] - .4); chk("the last laugh: a long breathless climb (every step louder, >= 10 dB in all) ... then it holds its breath (>= 10 dB under the climb, not a hole: > -48 dB)", all(b_ > a_ - .7 for a_, b_ in zip(sg, sg[1:])) and sg[-1] > sg[0] + 10 and hb2 < fine_(b1, OFF - 6, OFF) - 10 and hb2 > -48, f"{np.round(sg).tolist()} dB; {fine_(b1, OFF - 6, OFF):.1f} -> {hb2:.1f} dB")
lj = [fine_(mx, TOTAL - 4, TOTAL - 1), fine_(mx, 0, 3)]; chk("the band runs into frame 0 without a gap", lj[0] > lj[1] - 14, f"{lj[0]:.1f} -> {lj[1]:.1f} dB")
# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"thunk": [G.thunk(rng(900))], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.75, 1.0, 1.1))], "boom": [G.boom(rng(920), 1.1, 37), G.boom(rng(921), 1.0, 37)], "hoist": [G.hoist(rng(930), .8)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940 + k), .3, q, (18, 30)), 350) for k, q in enumerate((.8, 1.1))] + [low_db(G.tunedcreak(rng(945), 56, .4, (16, 34)), 150)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.8, .9, 1.1))] + [low_db(G.cloth(rng(955)), 120)]
def flat(x): X = np.convolve(np.abs(np.fft.rfft(x)) ** 2, np.ones(800) / 800, "same"); f_ = np.fft.rfftfreq(len(x), 1 / SR); s_ = 10 * np.log10(X[(f_ > 250) & (f_ < 2500)] + EPS); f_ = f_[(f_ > 250) & (f_ < 2500)]; return float((s_ - np.polyval(np.polyfit(np.log2(f_), s_, 3), np.log2(f_))).max())
wd = flat(WINDS.mean(0)); bt = [];
for x in (G.boom(rng(5), 1.2), I.wideb(38, rng(5), .6), I.warmbass(36, rng(5), .6), I.taiko(rng(5), 37, .8, .2)): bt.append(share_db(x, 700, 20000))
chk("nothing like a shot, a whip or a body: wood has a note and a soft edge (over 2.5 kHz < -18 dB), booms and basses have no buzz (over 700 Hz < -18 dB), creaks have no bass (< -20 dB), puffs neither (< -25 dB under 150 Hz); the sea has no whistling band (no peak > 4 dB over its smooth spectrum)", max(sh_.values()) < -18 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -25 and wd < 4, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f} dB; sea {wd:.1f} dB")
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
def flat_(q): return [y for x in (q.values() if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q]
STILL_ = {BT["beanLooks"], H_["looksDownAtHim"], *QUIET}      # (in the held beat eyes and heads move in silence: that is the joke; its own check is above; "falls" = the grey words, which have their own frames; "firstWord" = where its swoosh is already sounding)
need |= {(k_ + " " + n_, f) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f not in STILL_ and f != TOTAL} | {("beat " + k_, BT[k_]) for k_ in BT if k_ not in ("endF", "beanLooks", "blanks", "falls", "firstWord")} | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])}      # (every named frame of the picture)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a plain knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
     "The Magnificent Seven": "67 72 72 72 74 76 72 74 72 70 67", "The Magnificent Seven, 2nd": "72 77 77 79 81 79 77 74 72", "Bonanza": "67 72 67 72 76 74 72 74 72 69 67", "Bonanza, 2nd": "60 65 65 65 65 69 72 70 67 70 69", "Once Upon a Time in the West": "67 76 74 72 71 72 74 67 72 71 69 71 72", "Once Upon a Time, 2nd": "62 71 69 67 66 67 69 64 67 66 64", "Man with the Harmonica": "76 75 72 75 76 75 72 71 72", "The Good the Bad and the Ugly, long": "69 74 69 74 69 65 67 62 69 74 69 74 69 65 67 60", "Ecstasy of Gold": "69 72 71 69 71 67 69 64 69 72 71 69 74 72 71", "A Fistful of Dollars": "69 74 76 77 76 74 72 74 69 67 69", "For a Few Dollars More": "62 69 62 67 65 64 62 60 62", "High Noon": "67 72 72 72 71 69 67 64 67 72 74 76", "Rawhide": "69 69 69 69 72 69 67 64 69 69 69 72 74", "William Tell gallop, 2nd": "72 72 72 72 77 79 81 72 72 72 77 81 79 76 72", "Red River Valley": "62 67 71 71 69 67 69 67 64 67 62 67 71 67 71 74 72 71 69", "Home on the Range": "62 62 67 69 71 67 66 64 72 72 72 71 72 74 67 67 67 66 67 69", "Shenandoah": "60 65 65 65 67 69 70 74 72 77 76 74 72", "Yellow Rose of Texas": "74 72 71 74 74 74 76 71 74 72 71 69", "Hoedown (Bonaparte's Retreat)": "74 76 78 74 78 74 78 74 76 78 74 71 69", "Comin' round the Mountain": "62 64 67 67 67 67 64 62 59 62 67",
    "(own film) Papercut": "62 69 67 70 65 64 69 74 72 75 69 70 67 61 62", "(own film) Papercut march": "62 65 61 64 58 57 62 67 65", "(own film) Papercut study": "69 76 73 78 71 74 80 76 81 73 78 71", "(own film) Papercut fanfare": "69 74 78 76 81",
    "(own film) Button": "72 69 77 76 72 67 70 79 76 70 79 77 74 81 72 65", "(own film) Button hamster": "74 82 77 75 67 72 79 70", "(own film) Cliff": "66 74 76 78 76 83 81 78 79 76 73", "(own film) Cliff study": "74 78 81 76 79 83 78 81 85 83 79 76", "(own film) Cliff sneak": "69 73 71 76 74 71 67 73",
    "Minuet waltz (Merry Widow)": "67 71 74 74 72 71 69 71 72", "Santa Lucia": "67 67 72 72 71 71 65 65 69 69 67", "Funiculi": "67 72 71 72 74 72 71 69 67 69 67", "Tarantella": "76 77 76 75 76 77 76 72 69 71 72 74 72 71", "Daisy Bell": "79 76 72 67 69 71 72 69 72 67", "Chim Chim Cheree": "60 67 64 67 63 67 62 66", "Que Sera": "64 65 67 69 67 64 72 71", "Amelie waltz": "76 72 69 76 72 69 74 71 67",
    "(own film) Cradle": "71 76 74 81 79 76 78 74 83 81 76 79 78 74", "(own film) Cradle answer": "78 74 81 79 71 76 83 81 78 79",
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
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("You", "ummm!", "HATE", "SIGNAL!", "WAIT!", "ATTENTION!", "BETTER...")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, *QUIET, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
