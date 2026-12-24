# Sound for "Left" (WHY YOU MIX UP LEFT AND RIGHT), Bean Stories: 852 frames @ 30 fps, 1363200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times AND PLACES come LIVE from the picture on every build: `node out/left/cues.mjs` (beats, events, cuts ...) + moves.mjs (blinks, heads, the turntable, the signs, and the screen x of everything) + voice/words.json.
# STEREO IS PART OF THE JOKE: what is on the left of the picture sounds from the left, what is on the right from the right (pan = 1.25 x screen x, at most .85); what moves, moves. It still works in mono (checked).
# THE STORY IN SOUND
#   THE TEMPLE = stone that grinds and slams, big low drums, an adventure theme. GOLD (left gate) = a small shimmer from the left. PUDDING (right gate) = a clean springy wobble from the right. THE SLOTH = always the same slow, sleepy, low marimba note.
#   HOOK = the wall slams, the quiz clock hops left, right, left, a buzzer.   Too SLOW! = everything stops; one big spring.   THINK = small gears, two whistles that cross in front of his nose.   WEIRD PART = two slabs grind apart, one to each side.
#   UP = let go: every thing falls with a whistle and lands with a pitched thud.   FACE = a happy pling.   LEFT and RIGHT = the same pling twice.   SAME = two identical swooshes change sides: nothing has changed.   THE OFFICE = stamps and drawers; every / single / TIME!, each bigger.
#   one in SEVEN = six equal notes along the row of people, and a wrong one.   SYMMETRICAL! = the picture folds together, the theme from both sides.   THE LAST LAUGH = the run-up ... SPLASH: a giant soft landing, a long comic wobble, a pause, one sleepy note; the stone wall turns into frame 0.
#   THE PUDDING IS CLEAN: pure tones (a chord that nods), a soft drum, a marimba slide; no noise, no bubbles, nothing low and rough (checked).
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/left-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/left/cues.mjs")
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
            if isinstance(q, dict): return {k: (v if k in ("n", "tickN", "h", "an", "sq", "kick", "in", "high", "who", "w", "id", "i", "j", "x", "y", "t", "time", "first", "sq", "side", "to", "piles", "bubble_", "size", "what", "shot") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "slow", "hall", "cubes", "mirror", "office", "study", "symmetrical", "end", "sloth"): c[k] = mv(c[k])
        m = {k: (v if k == "xs" or k.endswith("X") else mv(v)) for k, v in m.items()}
    c["eighth"], c["rowX"] = m["eighth"], [scr(m["xs"][f"p{i}"][c["beats"]["lean"] + 3]) for i in range(7)]
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/left-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (852, 1363200, 64, 48000)
R = np.random.default_rng(20280211); r_ = lambda: rng(int(R.integers(1 << 30)))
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
SLAM, GATES_, LAND, EYEL, EYER, TICK0, BUZZ, SLOTHCUT, BOING, TOPF, DOWN, THINK, CROSS, WEIRD, SLABS, SLABSO, SUNIN, UPRISE, UP, LETGO, HAT, SPIN0, FACE, LEFT, RIGHT, SW1, SW1E, SW2, SW2E, OFFICE, TILE1, DRAW1, EVERY, SINGLE, TIME_, PILE, STUDY, BOARD, LEAN, ODD, NOTICE, SUNSET, STUPID, CHEER, FOLD, FOLDED, END, BUB, TELL, WINDUP, OFF, GO, LEAP, SPLASH, HEADUP, GRIN, WHIP, WHIPEND, BLINK, WALL, WSTOP = (BT[k] for k in
    ("slam", "gatesOpen", "land", "eyeL", "eyeR", "tick0", "buzz", "slothCut", "boing", "top", "down", "think", "cross", "weird", "slabs", "slabsOpen", "sunIn", "upRise", "up", "letGo", "hat", "spin0", "face", "left", "right", "swap1", "swap1End", "swap2", "swap2End", "office", "tile1", "drawers1", "every", "single", "time", "crash", "study", "board", "lean", "odd", "notice", "sunset", "notStupid", "cheer", "fold", "folded", "end", "bubble", "tell", "windup", "labelsOff", "go", "leap", "splash", "headUp", "grin", "whip", "whipEnd", "crownBlink", "wall", "wallStop"))
EV, CUTS, XS, TRAVEL = C["events"], C["cuts"], MV["xs"], []; BIG = [SLAM, SLABSO, TIME_, FOLDED, SPLASH]      # the big blows
def px(who, f): return scr(XS[who][int(round(f)) % TOTAL])      # where on the screen somebody is = where it sounds
HUSH = [WHIPEND + .8]                                # nothing rings on into the pause of the last laugh
WET = make_ir(.55, 611, hf=1.5); HALL = make_ir(2.2, 623, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .5 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def air(d, lo, hi, a=.3): t = tt(d); return fades(bp(colored(len(t), r_(), .4), lo, hi, 1) * np.interp(t / d, [0, a, 1], [0, 1, 0]) ** 1.3, .004, .03)
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
gold = lambda sd, frames, dens: keep(G.crystals, sd, F(frames), np.asarray(dens, float), 60)
SLOTHN = lambda d=.7: add(nrm(I.marimba(45, rng(45), d)), .35 * nrm(I.marimba(57, rng(46), d)), .15 * nrm(I.woodblock(69, rng(47))))      # THE SLOTH'S NOTE: always the same, low, slow, sleepy
# ---- the giant wall turns round once: the gates change sides, and so does the sound; it rolls into frame 0
yaw = np.array([C["frames"]["wallYaw"][min(int(f), TOTAL - 1)] for f in np.linspace(WALL, WSTOP, 24)]); d_ = F(TOTAL - WALL)
for sd, k, sg, nm in ((31, 1.0, -1, "THE GIANT WALL TURNS: the gold gate's side of it"), (32, .8, 1, "the pudding gate's side of it")): moving(G.grind(rng(sd), d_, (.40, .55, .7, .85, 1, .9), k), WALL, sg * np.cos(1.7 * yaw), .27, nm)
S(add(nrm(G.stone(r_(), .8)), .5 * nrm(I.taiko(r_(), 38, .5))), WSTOP, .55, 0, "the wall stops: dunk")
# ---- the events of the picture, by name
nthump, nswap = 0, 0
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i == "WALLSTOP": continue                      # (above)
    elif i == "SLAM": S(add(1.1 * THUMP(140, 40, .6, .14), nrm(G.stone(r_(), .8, .6)), .7 * nrm(I.taiko(r_(), 38)), .25 * nrm(G.stone(r_(), 1.6))), f, 1.15, 0, "SLAM: the stone face drops its brows"); echo(nrm(G.stone(r_())), f, .22)
    elif i == "GATESOPEN":
        S(add(nrm(G.stone(r_(), 1.15)), .4 * nrm(G.grind(r_(), .2, (1, .6, 0)))), f, .42, px("gold", f), "the left gate flies open"); S(add(nrm(G.stone(r_(), 1.0)), .4 * nrm(G.grind(r_(), .2, (1, .6, 0)))), f, .42, px("pudding", f), "the right gate flies open")
        S(gold(701, 9, (1, .7, .3)), f + 1, .24, px("gold", f), "GOLD glitters on the left", "start"); S(G.wobble(.42, 64, 2.0, 9, 6, .22), f + 2, .22, px("pudding", f), "THE PUDDING wobbles on the right", "start")
    elif i == "tick":
        k = int(round((f - TICK0) / BT["tickN"])); m = 74 + 2 * k; S(add(nrm(I.woodblock(m + 12, r_())), .7 * nrm(I.marimba(m, r_(), .25)), .3 * nrm(G.gear(r_()))), f, .30, scr(MV["tilesX"][min(k, 4)], 1.6), f"tile {k + 1} lights up: tick")
    elif i == "BUZZ":                                 # a clean quiz buzzer: two reeds a semitone apart, twice, high enough to be a machine
        t = tt(.24); z = sum(np.sin(TAU * I.m2f(m) * k * t) / k * np.exp(-k / 5) for m in (64, 65, 71) for k in range(1, 9)) * np.interp(t, [0, .004, .085, .095, .115, .120, .225, .24], [0, 1, 1, 0, 0, 1, 1, 0]); S(add(nrm(z), .6 * THUMP(150, 55, .25, .06), .4 * nrm(I.woodblock(72, r_()))), f, .42, 0, "time is up: ehn-ehn")
    elif i == "BOING": S(add(nrm(G.boing(r_(), .72, 59, 10)), .6 * THUMP(170, 60, .25, .05), .45 * nrm(G.stone(r_(), 1.3, .3))), f, .80, 0, "Too SLOW!: the floor tile throws him up: BOINNNG")
    elif i == "tiledown": S(add(nrm(G.stone(r_(), 1.0)), .5 * THUMP(140, 55, .3, .06)), f, .42, 0, "down again: dunk")
    elif i == "THINK": S(add(nrm(I.woodblock(76, r_())), .8 * nrm(I.marimba(64, r_(), .5)), .6 * THUMP(150, 62, .25, .05), .5 * nrm(G.gear(r_(), .7))), f, .46, 0, "THINK: the big wheel snaps in")
    elif i == "SLABSGO":
        S(add(nrm(G.stone(r_(), .9)), .5 * nrm(I.taiko(r_(), 36))), f, .46, 0, "the giant wall cracks open")
        for sd, sg in ((41, -1), (42, 1)): moving(G.grind(rng(sd), F(SLABSO - f), (.4, .7, .9, 1, .9), .9), f, sg * np.linspace(.1, .9, 9), .42, f"the {'left' if sg < 0 else 'right'} slab grinds away to the {'left' if sg < 0 else 'right'}")
    elif i == "SLABSOPEN":
        for sg in (-1, 1): S(add(1.0 * THUMP(130, 38, .7, .16), nrm(G.stone(r_(), .75, .6)), .7 * nrm(I.taiko(r_(), 36))), f, .80, .7 * sg, "WIDE OPEN: " + ("boom on the left" if sg < 0 else "boom on the right"))
        echo(nrm(G.stone(r_(), .7)), f, .24, .9); S(add(nrm(I.glass(75, r_(), .7, .05)), .6 * nrm(I.harp(63, r_()))), f, .20, 0, "the low sun is in")
    elif i == "UP": S(add(nrm(ting(91, .7)), nrm(I.marimba(79, r_(), .4)), .5 * THUMP(170, 70, .2, .04)), f, .32, 0, "UP: pling")
    elif i in ("CUBE", "pillow"):
        k = nthump; nthump += 1; p = scr(MV["cubes"][min(k, 3)]); m = (55, 50, 48, 43)[min(k, 3)]
        S(nrm(slide(m + 43, m + 24, F(7), .12, 1.5)) * np.linspace(.4, 1, ns(F(7))), f - 7.5, .16, p, "something falls: wheeee", "start")
        if i == "CUBE": S(add(nrm(G.stone(r_(), (.95, 1.1, 1.25)[min(k, 2)])), .8 * THUMP(150, 48, .35, .08), .6 * nrm(I.logdrum(m, r_()))), f, .40 + .22 * kick, p, "a giant cube lands: DUM")
        else: S(add(THUMP(135, 55, .25, .06), .5 * nrm(lp(G.flap(r_(), .12, 300, 1400), 1800)), .5 * nrm(I.pizz(m, r_()))), f, .36, p, "the fat pillow lands: fump")
    elif i == "hat": S(add(nrm(I.woodblock(77, r_())), .6 * nrm(bloop(420, 760, .14, .05)), .5 * THUMP(190, 85, .15, .03)), f, .34, 0, "the hat is back on: tok")
    elif i == "FACE": S(add(nrm(ting(89, .9)), .7 * nrm(I.glock(93, r_(), .9)), .6 * nrm(I.musicbox(77, r_())), .8 * THUMP(150, 55, .35, .08)), f, .62, 0, "FACE!: a happy PLING"); [S(I.glock(m, r_(), .6), f + 2.5 * (k + 1), .20, (-.6, .6)[k], "and two small ones") for k, m in enumerate((96, 101))]
    elif i in ("leftlabel", "rightlabel"): S(add(nrm(I.glock(88, rng(88), .7)), .8 * nrm(I.marimba(76, rng(76), .4)), .5 * nrm(I.woodblock(76, rng(75)))), f, .36, -.8 if i == "leftlabel" else .8, "LEFT: pling, from the left" if i == "leftlabel" else "RIGHT: exactly the same pling, from the right")
    elif i == "SWAP":
        a = (SW1, SW2)[min(nswap, 1)]; n_ = ns(F(f - a)); e = np.interp(np.linspace(0, 1, n_), [0, .05, .5, 1], [.35, .6, 1, .1]); x = shape(colored(n_, rng(60 + nswap), .6), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (500 * 3.2 ** np.sin(np.pi * np.clip(T / F(f - a), 0, 1)))[None, :]) / .8) ** 2), 1024, 256); x = x / (np.abs(x).max() + 1e-9) * (e + .04) + .25 * nrm(slide(64, 64, F(f - a), .1, 1, .8))[:n_] * e; x = fades(x, .002, .01)
        for sg in (-1, 1): moving(x, a, sg * np.linspace(.8, -.8, 25), .15, "left goes right ..." if sg < 0 else "... and right goes left: the same swoosh")
        for p in (-.8, .8): S(add(nrm(I.woodblock(79, rng(78))), nrm(I.marimba(67, rng(67), .4))), f, .27, p, "the halves lock in: tock" if p < 0 else "")
        nswap += 1
    elif i == "question": S(add(nrm(G.stamp(r_(), 1.0)), .5 * nrm(bloop(300, 620, .16, .06))), f, .52, 0, "the question lands on the desk: STAMP")
    elif i == "drawers": pass                         # (every drawer is played below)
    elif i in ("EVERY", "SINGLE", "TIME"):
        k = ("EVERY", "SINGLE", "TIME").index(i); S(add(nrm(G.stamp(r_(), (1.1, .95, .75)[k])), (.5, .7, 1.2)[k] * THUMP((150, 145, 135)[k], (60, 50, 38)[k], (.25, .35, .6)[k], (.06, .09, .15)[k]), (.2, .5, .8)[k] * nrm(I.taiko(r_(), (45, 41, 37)[k]))), f, (.34, .90, 1.18)[k], 0, ("every: STAMP", "single: STAMP, bigger", "TIME!: THE BIGGEST STAMP")[k])
        if k == 2: echo(nrm(G.stamp(r_(), .8)), f, .22, .7); [S(add(nrm(G.block(r_(), m)), .4 * nrm(G.tok(r_(), m + 7))), PILE + t, .34, p, "the pile tumbles: tok" if t == 0 else "") for t, m, p in ((0, -3, -.5), (1.6, 2, .5), (3.1, -5, -.2), (4.9, 0, .6))]
    elif i == "board": S(add(nrm(G.block(r_(), -6)), .7 * nrm(G.stone(r_(), 1.4)), .5 * THUMP(150, 60, .25, .05)), f, .42, 0, "the big board says LEFT: donk")
    elif i == "LEAN":
        S(add(THUMP(150, 58, .3, .07), .7 * nrm(I.woodblock(72, r_())), .4 * nrm(I.marimba(57, r_(), .4))), f, .44, 0, "SEVEN: everybody leans"); moving(air(F(6), 500, 2600, .4), f, np.linspace(0, -.8, 9), .15, "six lean to the left"); S(nrm(slide(69, 74, F(5), .15, .7)), LEAN + 1, .13, C["rowX"][6], "the seventh alone to the right", "start")
    elif i == "FOLDED":
        S(add(1.3 * THUMP(130, 40, .5, .11), .25 * nrm(lp(G.gong(), 500)), .10 * nrm(G.gong()), .7 * nrm(lp(I.taiko(r_(), 36, 1.0), 400)), .12 * nrm(G.stone(r_(), 1.2))), f, 1.45, 0, "SYMMETRICAL!: THE PICTURE FOLDS TOGETHER"); echo(nrm(lp(G.gong(.5), 400)), f, .22, .9)
        for c, p in enumerate((-.8, .8)): S(gold(810 + c, END - f - 2, np.linspace(1, .4, 20)), f, .24, p, "gold confetti from both sides" if c == 0 else "", "start")
    elif i == "happened": S(add(nrm(I.marimba(77, r_(), .3)), .5 * nrm(G.tok(r_(), 5)), .4 * nrm(bloop(300, 700, .12, .05))), f, .34, 0, "the bubble pops on 'happened'")
    elif i == "SPLASH":                               # clean: a huge soft drum, a marimba slide that springs back, and the wobble
        t = tt(.34); gl = np.zeros(ns(.8)); [G.put(gl, (.9 - .05 * k) * nrm(I.marimba(m, r_(), .4)), .022 * k) for k, m in enumerate((72, 67, 64, 60, 55, 52, 48, 55, 60, 64, 67, 72, 76))]
        S(add(1.25 * nrm(lp(G.thump(r_(), 125, 40, .6, .15), 500)), .55 * nrm(I.taiko(r_(), 38, .8, .3)), .50 * nrm(gl), .7 * nrm(slide(62, 45, .34, .05, .6)) * np.exp(-t / .12)), f, .34, px("pudding", f), "SPLASH: the giant pudding: FWOOMP, soft"); echo(nrm(lp(G.thump(r_(), 150, 60, .4, .1), 700)), f, .12, .5)
        d = F(WHIPEND - f); moving(G.wobble(d, 60, 3.2, 9.5, 5.0, .42, (0, 7, 12, 16)), f, [px("pudding", g_) for g_ in np.linspace(f, WHIPEND, 40)], .26, "the long comic wobble: boi-oi-oi-oing")
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the hook: his eyes
for f, p, nm in ((EYEL, -.8, "left?"), (EYER, .8, "right?")): S(add(nrm(I.pizz(79, rng(7), .25)), .6 * nrm(I.woodblock(91, rng(8)))), f, .24, p, f"his eyes: {nm}")
# ---- Too SLOW!: a dry stop, the sloth, the spring
S(add(nrm(I.woodblock(69, r_())), .8 * nrm(lp(G.tock(r_(), 420), 1500))), SLOTHCUT, .34, 0, "everything stops: tk")
S(I.panflute(88, r_(), .16, 81), TOPF, .20, 0, "up there he hangs: hm?", "start"); f = C["slow"]["blockDown"][0]; S(nrm(slide(86, 55, F(DOWN - f) * .96, .12, 1.7)), f, .20, 0, "and down: wheeee", "start")
# ---- THINK: three question tiles go round his hat, two whistles cross in front of his nose
f = C["slow"]["thinkTiles"]; x = np.zeros(ns(F(24))); [G.put(x, nrm(I.musicbox(m, r_(), .25)), F(2.6 * k)) for k, m in enumerate((79, 83, 82, 79, 83, 82, 79, 83))]; moving(x[:ns(F(22))], f, .8 * np.sin(np.linspace(.4, 2 * TAU, 60)), .20, "question tiles go round and round his hat")
for sg in (-1, 1): moving(nrm(slide(81 + 2 * sg, 76 + sg, F(6), .15, .8)), CROSS, sg * np.linspace(.8, 0, 9), .15, "his eyes roll to the middle, from the " + ("left" if sg < 0 else "right"))
# ---- the hall
S(add(nrm(I.glock(87, r_(), .5)), .5 * nrm(I.glock(94, r_(), .5)), .6 * nrm(I.glass(75, r_(), F(SLABSO - SUNIN), .02))), SUNIN, .20, 0, "a crack of low sun", "start")
# ---- UP
S(nrm(slide(60, 84, F(UP - UPRISE) * .97, .12, .8)), UPRISE, .17, 0, "the sign cube rises: wooop", "start"); S(nrm(slide(79, 91, F(10), .05, .7)) * np.linspace(1, .3, ns(F(10))), C["cubes"]["hatFloats"][0], .10, 0, "the hat floats off his head", "start")
S(add(nrm(I.pizz(74, r_(), .3)), .6 * nrm(I.woodblock(81, r_()))), LETGO, .30, 0, "let go: pick"); a, b_ = C["cubes"]["slothFloats"]; t = tt(F(b_ - a) * .97); S(fades((np.sin(phase(I.m2f(81 - 9 * (t / t[-1])))) + .5 * np.sin(phase(I.m2f(81.06 - 9 * (t / t[-1]))))) * (.75 + .25 * np.sin(TAU * 3 * t)), .02, .15), a, .075, px("sloth", LETGO + 8), "only the sloth takes for ever to fall", "start")
# ---- FRONT: the turntable
S(add(nrm(G.creak(r_(), .3, 420, 520, 45)), .5 * nrm(G.gear(r_(), .6)), .7 * nrm(I.woodblock(70, r_()))), SPIN0, .24, 0, "the turntable starts: krrk"); S(nrm(slide(72, 84, F(5), .12, .8)), FACE - 7, .10, 0, "the last half turn: wheee", "start"); f = BT["frontSign"]
if not taken(f, .4): S(add(nrm(I.woodblock(79, r_())), .7 * nrm(bloop(380, 820, .14, .05)), .4 * nrm(I.marimba(72, r_(), .3))), f, .30, 0, "the sign FRONT pops up: plop")
# ---- THE OFFICE: drawers run out where they are, the two signs light up: left, right, left ...
for s_ in sorted({q["shot"] for q in C["office"]["drawers"]}):
    qs = sorted((q for q in C["office"]["drawers"] if q["shot"] == s_), key=lambda q: q["f"]); big = s_ - min(q["shot"] for q in C["office"]["drawers"]); lastp = {}
    for q in qs:
        c = q["i"] // 2 if big else q["i"]
        if q["f"] - lastp.get(c, -9) < 4 or (big and q["f"] - qs[0]["f"] > 5): continue
        lastp[c] = q["f"]; S(G.drawer(r_(), .07 + .015 * big, .8 + .09 * q["j"]), q["f"], .24 + .04 * big, scr(MV["drawersX"][q["i"]], .6), "a drawer flies open: rrr-tok" if len(lastp) == 1 else "", "start")
for k, f in enumerate(C["office"]["drawersBack"]): S(add(*(at(nrm(G.block(r_(), 2 * j, .6)), .03 * j) for j in range(3))) if k else G.drawer(r_(), F(3), 1.1), f, .28, (-.5, .5)[k % 2], ("the drawers go back: rrr" if k == 0 else "shut: tok-tok-tok"), "start")
for q in MV["signs"]:
    if q["f"] not in CUTS and not taken(q["f"], .6): S(add(nrm(I.glock(83, rng(83), .4)), .7 * nrm(G.gear(rng(84), .8))), q["f"], .20, .8 * q["side"], "LEFT? lights up" if q["side"] < 0 else "or RIGHT?")
x = np.concatenate([nrm(I.musicbox(m, r_(), .16)) for m in (91, 90, 91, 90)]); moving(x, C["office"]["dizzy"], .8 * np.sin(np.linspace(0, TAU * 1.5, 50)), .20, "he is dizzy: round and round")
# ---- THE STUDY: the lamps along the row, and the wrong note
for i, f in enumerate(C["study"]["lamps"]): S(add(nrm(G.tok(r_(), 5 if i < 6 else -2)), .5 * nrm(G.gear(r_(), 1.2))), f, .22 if i < 6 else .32, C["rowX"][i], f"lamp {i + 1}: tk")
WRONG = 76 - 1.45; t = tt(.5); S(add(nrm(I.marimba(WRONG, r_(), .5)), .6 * nrm(I.bend(WRONG - 1.2 * np.clip(t / .5 - .25, 0, 1), r_(), "clar") * np.exp(-t / .22)), .4 * THUMP(150, 60, .2, .05)), ODD, .50, px("p6", ODD), "... and one WRONG note")
S(add(*(at(nrm(I.pizz(m, r_(), .3)), .1 * k) for k, m in enumerate((64, 63)))), NOTICE, .30, px("p6", NOTICE), "he notices: uh-oh (two plucks)"); S(add(nrm(I.pizz(75, r_(), .2)), .5 * pip()), C["study"]["looksAtUs"], .22, px("p6", C["study"]["looksAtUs"]), "he looks at us: plip")
# ---- the sunset
S(add(nrm(I.harp(67, r_(), .9)), .6 * nrm(I.celesta(79, r_(), .7))), STUPID, .22, 0, "not stupid: his face clears up"); S(add(nrm(I.taiko(r_(), 41, .7)), .5 * nrm(ting(91))), FOLD, .55, 0, "the picture begins to fold")
for sg in (-1, 1): moving(shape(colored(ns(F(FOLDED - FOLD)), r_(), .6), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (400 * 6 ** np.clip(T / F(FOLDED - FOLD), 0, 1))[None, :]) / .8) ** 2), 1024, 256) * np.linspace(.3, 1, ns(F(FOLDED - FOLD))), FOLD, sg * np.linspace(.8, 0, 9), .20, "both halves close, from the " + ("left" if sg < 0 else "right"))
for c, p in enumerate((-.8, .8)): S(gold(820 + c, FOLDED - C["symmetrical"]["fountains"][0], (.5, 1)), C["symmetrical"]["fountains"][0], .16, p, "two gold fountains start" if c == 0 else "", "start")
# ---- the outro
S(add(nrm(I.pizz(41, r_(), .5)), .6 * nrm(ting(89))), END, .24, 0, "a soft downbeat"); S(add(nrm(I.marimba(84, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), TELL, .34, 0, "TELL ME pops on 'Tell'"); S(add(nrm(I.taiko(r_(), 45, .5)), .7 * nrm(G.flap(r_(), .1, 400, 1800))), WINDUP, .34, 0, "he winds up"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), OFF, .26, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tok(r_(), 6), f, .16, 0, "the chevron bounces")
# ---- THE LAST LAUGH
S(add(nrm(I.taiko(r_(), 43, .4)), .5 * nrm(G.flap(r_(), .06, 500, 2400))), GO, .40, px("bean", GO + 1), "off he goes")
for k, f in enumerate(C["end"]["steps"]):
    if not taken(f, .6): S(add(nrm(G.stone(r_(), 1.5, .2)), .5 * THUMP(170, 80, .12, .03)), f, .34, px("bean", f), "a proud step: tap")
S(add(nrm(I.pizz(62, r_(), .3)), .8 * nrm(slide(67, 86, F(SPLASH - LEAP) * .95, .15, .6))), LEAP, .30, px("bean", LEAP), "he leaps: hiii", "start")
S(add(nrm(I.pizz(72, r_(), .3)), .9 * nrm(G.spring(r_(), 67, .22, 7)), .6 * nrm(I.woodblock(74, r_()))), HEADUP, .32, 0, "his head pops up: pwing"); S(ting(93, .3), GRIN, .24, 0, "he is thoroughly pleased: ting")
for f, m, p in zip(C["end"]["blobsLand"], (67, 60), (-.6, .6)): S(add(nrm(I.pizz(m, r_(), .25)), .8 * nrm(G.spring(r_(), m, .14, 3)), .4 * THUMP(170, 85, .12, .03)), f, .28, p, "a square blob lands: pip")
x = shape(colored(ns(F(WHIPEND - WHIP)), r_(), .6), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 1500) / .9) ** 2) * np.ones((1, len(T))), 1024, 256) * np.sin(np.pi * np.linspace(.12, 1, ns(F(WHIPEND - WHIP)))); moving(x, WHIP, np.linspace(-.3, .8, 9), .24, "the picture whips over to the left gate")
S(add(nrm(I.triangle(r_(), .25)), .5 * nrm(I.glock(98, r_(), .25))) * np.exp(-tt(.25) / .06), WHIPEND, .060, 0, "a crown: (tiny) ting")
S(SLOTHN(F(WALL - BLINK) * .97), BLINK, .22, 0, "the sloth blinks: one slow sleepy note")
# ---- the sloth's blinks in the rest of the film
for f in C["sloth"]["blinks"]:
    if abs(f - BLINK) <= 2 or place_(f) == "gates": continue
    if place_(f) == "mirror": [S(SLOTHN(), f, .22, p, "both sloths blink: the same note twice" if p < 0 else "") for p in (-.8, .8)]
    else: S(SLOTHN() if not FOLD < f < END else add(SLOTHN(), .8 * nrm(I.woodblock(69, rng(47)))), f, (.22 if place_(f) != "hall" else .15) if not FOLD < f < END else 1.3, px("sloth", f), "the sloth blinks: doom")
# ---- people hop and land, heads turn, eyes blink
cut_ = lambda q: sum(c <= q for c in CUTS); GLORY = lambda: add(nrm(I.tamb(r_())), .7 * nrm(I.woodblock(98, r_())), .5 * nrm(hp(I.march_snare(r_()), 2500)))      # in the middle of the full theme a hop is a bright, small sound: it stands out without weight
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(65, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))) if not FOLD < f < END else GLORY(), f, .24 if not FOLD < f < END else 1.2, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))) if not FOLD < z < END else GLORY(), z, (.24 if not FOLD < z < END else 1.3) + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900))), f, .19, float(np.clip(px(w, f) + .5 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (WEIRD - 11 < f < LETGO or RIGHT < f < SW1 or SUNSET < f < CHEER or END < f < WINDUP or STUDY < f < LEAN) and not taken(f, 2.5) and not any(0 <= f - c <= 4 for c in CUTS): S(pip(1500), f, .13, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own
QUIETC = [c for c in CUTS if c == WALL and taken(c)]; own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if a in QUIETC or min(abs(a - x) for x in own_) <= 1: continue
    if a in (OFFICE, STUDY): S(add(nrm(G.block(r_(), -2)), .6 * nrm(G.flap(r_(), .1, 500, 2600))), a, .30, 0, f"cut {a}: a door")
    else: woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}")
    nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.05), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in place])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
swellw = np.stack([.55 + .45 * (.5 + .5 * np.sin(TAU * 9 * TIME * SR / N + q)) for q in (0, .7)])      # nine slow breezes in the big leaves in the whole film, a whole number: they close over the loop
amb = (noise2(1.0, 160, 900, .0080) + noise2(.5, 1200, 4200, .0034)) * swellw * sm(isin("temple", "gates")) + noise2(1.0, 60, 500, .0032) + noise2(1.0, 90, 600, .0075) * sm(isin("hall")) + (noise2(1.0, 200, 1200, .0045) + noise2(.6, 1500, 4200, .0018) * swellw) * sm(isin("cubes", "mirror")) + (noise2(1.0, 100, 900, .006) + noise2(.8, 900, 3000, .0018)) * sm(isin("office", "study"))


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
wr[[i for i, w in enumerate(words) if w["w"] in ("LEFT?", "SAME", "SEVEN", "TIME!", "SYMMETRICAL!")]] += 1.0; wr[next(i for i, w in enumerate(words) if w["w"] == "SYMMETRICAL!")] += .5; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = [SLAM, SLABSO, TIME_, FOLDED]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((SLAM, 3), (SLABSO, 3), (TIME_, 3), (FOLDED, 0))])      # the blow is the star: the band steps back for it
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (SLOTHCUT - .5, 1), (SLOTHCUT, .15), (BOING, .5), (CUTS[2], 1), (SPLASH, .6), (WHIPEND, 0), (BLINK - .5, 0), (BLINK, .4), (WALL, 1), (TOTAL, 1)])      # Too SLOW! and the pause of the last laugh are dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != FOLDED else [-.03, -.008, .26, .40], [0, 8, 8, 0] if f != FOLDED else [0, 9, 9, 0]))
for f in (BOING, FACE, LEAN): HK = np.maximum(HK, np.interp(TIME - F(f), [-.02, -.006, .055, .085], [0, 6, 6, 0]))      # the spring, FACE!, SEVEN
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
CHORDS = [CHEER + q * (FOLDED - CHEER) / 2 for q in (3, 4)]      # (the two big chords inside the full theme count as the next blow)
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
WIN12 = 8
def peakof(B):                                       # the loudest 8 frames of the music: SYMMETRICAL!, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[FOLDED - 5:END] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, w, -99))), int(np.argmax(np.where(ins, -99, w)))
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not FOLDED < f < END else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low or done: break
        if it == steps - 2 or (stale >= 5 and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not FOLDED < f < END else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if FOLDED <= f < END else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(cd(SY[j][0], q)) for q in BIG) > 1.5 and -9 <= cd(SY[j][0], f) <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Quick!' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("SLAM", SLAM), ("the slabs are open", SLABSO), ("TIME!", TIME_), ("SYMMETRICAL!", FOLDED), ("SPLASH", SPLASH))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()))
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in BIG) or FOLDED <= t_ < END or t_ >= WSTOP - 3 for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; m_in, m_out = mo_[FOLDED - 6:END - 6].max(), np.delete(mo_, np.arange(FOLDED - 12, END)).max(); chk("SYMMETRICAL! is the biggest blow of the film (bed), and with the voice it is within 2 LU of the loudest shouted word", bl["SYMMETRICAL!"] >= max(bl.values()) and m_in > m_out - 2, f"bed {bl['SYMMETRICAL!']:.1f} vs {max(q for k_, q in bl.items() if k_ != 'SYMMETRICAL!'):.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def lr(x, a_, b_e): i_ = np.arange(ns(F(a_)), ns(F(b_e))) % N; return rms(x[0, i_]) - rms(x[1, i_])      # > 0: more from the left (dB)
# --- LEFT AND RIGHT ARE CORRECT
hops_ = [lr(hp(SC["hook"], 500), f, f + 2) for f in range(TICK0 - 2 * BT["tickN"], BUZZ - 1, BT["tickN"])]; chk("the quiz clock hops left, right, left ... (music, >= 4 dB to the right side each time)", len(hops_) >= 6 and all(q * (-1) ** k >= 4 for k, q in enumerate(hops_)), np.round(hops_).astype(int).tolist())
wrong_, n_lr = [], 0
def where(who, f): return XS[who][int(round(f)) % TOTAL]
SIDES = [("GOLD", "gold"), ("THE PUDDING wobbles", "pudding"), ("left gate flies", "gold"), ("right gate flies", "pudding")]
for f, nm, x, gg, p, how in SY:
    sx_ = next((where(w, f) for t_, w in SIDES if t_ in nm), None)
    if "sloth blinks" in nm: sx_ = where("sloth", f)
    if "cube lands" in nm: sx_ = MV["cubes"][sum(1 for s_ in name_("cube lands") if s_[0] < f)]
    if nm.startswith("lamp") : sx_ = C["rowX"][int(nm[5]) - 1]
    if nm.startswith("tile"): sx_ = MV["tilesX"][int(nm[5]) - 1]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 18 and not wrong_, wrong_ or "all correct")
l_, r2_ = name_("LEFT: pling")[0], name_("RIGHT: exactly")[0]; chk("LEFT and RIGHT are the same pling, one on each side", np.allclose(l_[2], r2_[2]) and l_[4] == -r2_[4] < 0, f"pan {l_[4]} / {r2_[4]}")
def path_(t_): z = [k for k, s_ in enumerate(SY) if t_ in s_[1]][0]; a_, b_ = (SY[z][2] * SY[z][3], SY[z + 1][2] * SY[z + 1][3]); q = len(a_) // 4; return rms(a_[:q]) - rms(b_[:q]), rms(a_[-q:]) - rms(b_[-q:])
pa, pb = path_("gold gate's side of it"), path_("pudding gate's side of it"); chk("the wall turns: the gold side travels right -> left, the pudding side left -> right (as in the picture)", pa[0] < -3 and pa[1] > 3 and pb[0] > 3 and pb[1] < -3, np.round([*pa, *pb], 1).tolist())
for a_, b_e in C["mirror"]["swaps"]: z = sum(pan(SY[k][2] * SY[k][3], SY[k][4])[:, :ns(F(b_e - a_)) - 2] for k in TRAVEL if SY[k][0] == a_); chk(f"the halves change places ({a_}-{b_e}): swap the loudspeakers and NOTHING changes", np.abs(z[0] - z[1]).max() < 1e-9 * max(1, np.abs(z).max()) + 1e-12, f"largest difference {np.abs(z[0] - z[1]).max():.1e}")
M_ = list(zip(score.MIRT, score.MIRROR, score.MIRP)); a_, b_ = C["shots"][10]["a"], C["shots"][11]["a"]; i_ = np.arange(ns(F(a_)), ns(F(b_)) - ns(F(.1))); e_ = np.sqrt(np.maximum(ndimage.uniform_filter1d(hp(SC["same"][:, i_], 300) ** 2, ns(.03), axis=1), 0)); on_ = ndimage.gaussian_filter1d(np.maximum(np.diff(e_[:, ::480], axis=1), 0), 2, axis=1); n_ = int(round((b_ - a_) * SPF / 480)); cen = lambda q: q[:, :n_ - 1]
rev = on_[::-1, ::-1]; best_ = max(float(np.corrcoef(on_[:, max(0, k):min(on_.shape[1], on_.shape[1] + k)].ravel(), rev[:, max(0, -k):min(on_.shape[1], on_.shape[1] - k)].ravel())[0, 1]) for k in range(-6, 7)); nosw = max(float(np.corrcoef(on_[:, max(0, k):min(on_.shape[1], on_.shape[1] + k)].ravel(), on_[:, ::-1][:, max(0, -k):min(on_.shape[1], on_.shape[1] - k)].ravel())[0, 1]) for k in range(-6, 7))
chk("SAME: a palindrome: backwards in time AND left/right swapped it is itself (notes, times and places; measured: the note starts of the left loudspeaker = those of the right one backwards, likeness > 0.9, and clearly less without the swap)", all(abs(M_[k][0] + M_[-1 - k][0]) < 1e-9 and M_[k][1] == M_[-1 - k][1] and M_[k][2] == -M_[-1 - k][2] for k in range(len(M_))) and best_ > .9 and nosw < best_ - .3, f"likeness {best_:.2f}, without the swap {nosw:.2f}")
bs = [float(rms((mus * g_)[0, ns(F(f)):ns(F(f + 5))]) - rms((mus * g_)[1, ns(F(f)):ns(F(f + 5))])) for f in range(FOLDED, END - 5, 5)]; Lm, Rm = (SC["master"][:, ns(F(FOLDED)):ns(F(END))]); cc_ = float(np.corrcoef(Lm, Rm)[0, 1]); chk("SYMMETRICAL!: the theme comes equally from both sides (<= 1 dB apart all the time) and is wide (two choirs, not one: likeness of the sides 0.1 .. 0.9)", max(map(abs, bs)) <= 1 and .1 < cc_ < .9, f"{np.round(bs, 1).tolist()} dB, likeness {cc_:.2f}")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- the scenes
d0, d1 = lvb(BUZZ - 8, BUZZ, tot), lvb(SLOTHCUT + 1, CUTS[2] - .5, tot); chk("Too SLOW!: a dry stop (no music at all until THINK), and the spring is the star (>= 8 dB over the rest around it)", d1 < -60 and top(b3, BOING) > np.median(b3[SLOTHCUT + 1:BOING - 1]) + 8, f"music {d0:.0f} -> {d1:.0f} dB; bed {np.median(b3[SLOTHCUT + 1:BOING - 1]):.1f} -> {top(b3, BOING):.1f} dB")
c4, c5, c6 = CUTS[2], CUTS[3], CUTS[4]; cr_ = float(chroma(0, BUZZ) @ chroma(SLABSO, c6)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the hook < 0.5) and sinks (centre of the music lower)", cr_ < .5 and cenf(mus, WEIRD + 1, c6) < cenf(mus, 1, BUZZ), f"{cr_:.2f}; {cenf(mus, 1, BUZZ):.0f} -> {cenf(mus, WEIRD + 1, c6):.0f} Hz")
fq_ = [s_[2] for s_ in name_("something falls")]; dn_ = [12 * np.log2(domf(x, 0, .1, 200) / domf(x[-ns(.09):], 0, .09, 100)) for x in fq_]; hi_f = [q[1] for q in score.FALLS]; chk("UP / gravity: every falling thing sinks in pitch (>= 6 semitones), the tune under it only goes down", len(fq_) == 4 and min(dn_) >= 6 and all(np.diff(hi_f) < 0), np.round(dn_, 1).tolist())
sp_ = [q["f"] for q in C["eighth"]]; chk("FRONT: the music box sits on the turntable (a note for every eighth turn, >= 16 notes) and FACE! is a pling over it (>= 6 dB)", len([f for f in sp_ if f < FACE]) >= 16 and top(b3, FACE) > np.median(b3[SPIN0 + 8:FACE - 2]) + 6, f"{len(sp_)} notes; {np.median(b3[SPIN0 + 8:FACE - 2]):.1f} -> {top(b3, FACE):.1f} dB")
ws_ = [C["shots"][11]["a"], C["office"]["drawersBack"][0], EVERY, SINGLE, TIME_]; wl_ = [chroma(f, f + 10, SC[f"w{k + 1}"], 280) for k, f in enumerate(ws_)]; lk = [float(wl_[0] @ q) for q in wl_[1:]]; chk("the office waltz starts again from the beginning, five times (pitch classes of the first 10 frames alike, >= 0.8)", min(lk) >= .8, np.round(lk, 2).tolist())
e3 = [top(b3, f) for f in (EVERY, SINGLE, TIME_)]; chk("every / single / TIME!: three beats, each bigger (>= 2 dB each)", e3[1] >= e3[0] + 2 and e3[2] >= e3[1] + 2, np.round(e3, 1).tolist())
od_ = C["shots"][17]["a"]; six_ = [domf(SC["six"].mean(0), LEAN + i * (od_ - LEAN) / 6 + .3, .09, 500, 900) for i in range(6)]; wn = domf(name_("one WRONG note")[0][2], .3, .12, 400, 900); chk("one in SEVEN: six equal notes (within 25 cents) and one wrong (more than a semitone off, and between the keys)", max(six_) / min(six_) < 2 ** (.25 / 12) and abs(12 * np.log2(wn / np.median(six_))) > 1, f"{np.round(six_, 0).tolist()} Hz, then {wn:.0f} Hz")
inn, out, wi, wo = peakof(mub); chk("SYMMETRICAL! is the biggest musical moment of the mix (8-frame level of the music, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 8}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
ex = {k_: float(momentary(np.concatenate([np.zeros((2, SR // 2)), SC[k_], np.zeros((2, SR // 2))], 1)).max()) for k_ in SC}; chk("in the score SYMMETRICAL! is the biggest by far", max(ex, key=ex.get) == "master", {k_: round(q, 1) for k_, q in sorted(ex.items(), key=lambda q: -q[1])[:5]})
r1, r2 = lvb(GO, SPLASH - 1), lvb(SPLASH, SPLASH + 4); nm_ = lvb(SPLASH + .5, WALL, tot); chk("the last laugh: the run-up breaks off at the splash (no music at all until the wall turns), the splash is bigger (>= 3 dB)", nm_ < -60 and r2 >= r1 + 3, f"music {nm_:.0f} dB; run-up {r1:.1f}, splash {r2:.1f} dB")
wb_ = name_("long comic wobble")[0]; zw = pan(wb_[2], 0).mean(0); fs_ = [domf(zw, k * .5, .05, 90, 2000) for k in range(int(len(zw) / SPF * 2) - 5)]; pr_ = 12 * np.log2(np.array(fs_) / I.m2f(60)); spw = np.abs(np.fft.rfft(zw)) ** 2; fw = np.fft.rfftfreq(len(zw), 1 / SR); hiw, low_ = (10 * np.log10(spw[q].sum() / spw.sum()) for q in (fw > 1800, fw < 150)); spl = name_("SPLASH")[0][2]; ss_ = np.abs(np.fft.rfft(spl)) ** 2; fs2 = np.fft.rfftfreq(len(spl), 1 / SR); his = 10 * np.log10(ss_[fs2 > 2500].sum() / ss_.sum())
chk("THE PUDDING IS CLEAN: a pitched, springy wobble (>= 3 nods, nothing over 1.8 kHz above -30 dB, nothing low and rough under 150 Hz above -20 dB); the splash is a soft drum and a marimba (over 2.5 kHz < -25 dB: no hiss, nothing wet)", len(signal.find_peaks(pr_, prominence=.8)[0]) >= 3 and hiw < -30 and low_ < -20 and his < -25, f"{len(signal.find_peaks(pr_, prominence=.8)[0])} nods; {hiw:.0f} dB, {low_:.0f} dB; splash {his:.0f} dB")
pz_ = [lvb(x, x + 1, mx) for x in range(int(WHIPEND) + 1, max(int(BLINK), int(WHIPEND) + 2))]; nq = [s_[1] for s_ in SY if WHIPEND < s_[0] < WALL - .5 and s_[1]]; bk = lvb(BLINK, BLINK + 3, mx); chk("the pause: only air (between -52 and -28 dB), then ONE sleepy note (8 to 26 dB over it)", -52 < min(pz_) and max(pz_) < -28 and len(nq) == 1 and 8 <= bk - np.median(pz_) <= 26, f"{min(pz_):.1f} .. {max(pz_):.1f} dB, the note {bk:.1f} dB; {nq}")
wl4 = [lvb(f, f + 2, mx) for f in range(WALL, TOTAL - 1, 2)]; chk("the wall rumbles into frame 0 (it grows, no hole before the slam)", wl4[-1] > wl4[0] and min(wl4) > bk - 6, np.round(wl4, 1).tolist())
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS if a not in QUIETC} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS} | {("sign", q["f"]) for q in MV["signs"]}
need |= {("sloth blinks", f) for f in C["sloth"]["blinks"]} | {("lands: " + q["what"], q["f"]) for q in C["cubes"]["lands"]} | {("tile", f) for f in C["hook"]["tiles"]} | {("lamp", f) for f in C["study"]["lamps"]} | {("swap starts", a_) for a_, _ in C["mirror"]["swaps"]} | {("step", f) for f in C["end"]["steps"]} | {("blob", f) for f in C["end"]["blobsLand"]} | {("drawers of picture", min(q["f"] for q in C["office"]["drawers"] if q["shot"] == s_)) for s_ in {q["shot"] for q in C["office"]["drawers"]}}
need |= {("office", C["office"][k_]) for k_ in ("every", "single", "time", "dizzy")} | {("drawers back", f) for f in C["office"]["drawersBack"]} | {("study", C["study"][k_]) for k_ in ("boardLands", "seventhAlone", "looksBack", "looksAtUs")} | {("fountains", C["symmetrical"]["fountains"][0]), ("hat floats", C["cubes"]["hatFloats"][0]), ("question tiles", C["slow"]["thinkTiles"]), ("tile falls", C["slow"]["blockDown"][0])}
need |= {("beat " + k_, BT[k_]) for k_ in BT if k_ not in ("tickN", "endF", "slothBlink", "weird", "look1", "spinEnd", "oneIn7", "wide", "cheer", "study", "office")}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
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
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of the word SYMMETRICAL!:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("SYMMETRICAL!", "TIME!", "below!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, 5, *CUTS, TICK0, BUZZ, DOWN, SLABS, SLABSO, FACE, FACE + 5, SW1, SW1E, SW2, SW2E, TILE1, DRAW1, LEAN, FOLD, FOLDED, FOLDED + 5, SPLASH, SPLASH + 5, HEADUP, WHIP, WHIPEND, BLINK, WSTOP, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
