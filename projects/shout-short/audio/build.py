# Sound for "Shout" (WHY YOU SHOUT WITH HEADPHONES ON), Bean Stories: 834 frames @ 30 fps, 1334400 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no singing, no recorded or imitated animals, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music).
# Times AND PLACES come LIVE from the picture on every build: `node out/shout/cues.mjs` (beats, events, cuts, per-frame tables ...) + moves.mjs (blinks, heads, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   CONTRAST IS THE JOKE: a garden where one drop is an event ... and BEAN's headphones, which take over with far too much bass. HIS VOICE = a wide wave of wind and low drums; the screens fall like dominoes; one tiny tick when the last hat lands.
#   THE WEIRD PART = down into the blue.   INSIDE THE HEAD = a calm pulse, the slider climbs a scale, his shoulder is rubber; NOISE = coloured rushing; UP! = the scale shoots to the top.
#   LOMBARD = a noble little fanfare, blown askew.   THE BIRD = neat blips, louder and prouder; the city hums.   THE ORCA = one enormous warm chord; the ship slides out of the picture.   WHALE! = chord and groove fit together.
#   THE LAST LAUGH = the groove shrinks to a tinny tick; true calm; then the orca has the groove, at full size: the biggest hit of the film, straight into frame 0.
# REBUILD: nice -n 5 python3 projects/shout-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the music make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (833 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time, zlib
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal, phase)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/shout-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/shout/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "shout", "notice", "weird", "slider", "itself", "lombard", "bird", "orca", "sorry", "ending", "laugh")      # the named frames of cues.mjs, scene by scene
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
VOICE = os.environ.get("VOICE_DIR", "/home/user/shout-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (834, 1334400, 64, 48000)
R = np.random.default_rng(20290517); r_ = lambda: rng(int(R.integers(1 << 30)))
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
HOUSEUP, BROW1, FLIP1, BREATH, LAND, BLOW, SUNOUT, LASTSCR, HATIN, HATLANDS, BROW2, FLIP2, COVER, LAMPS, FLIP3, NOTCH1, NOTCH2, CLIMB, SLAM, SHOOT, TOP, TITLEUP, TITLESET, SHOUT2, ANNOYED, PUFF, SING, SEE, BOATIN, GLARE, CALL, SHOVE, GONE, FACE, WHALE, CALM, PWIG, PHOP, PLOP, WHISPER, BANDUP, OFF, RISE, BLAST, POFF, SINK, PON = (BT[k] for k in
    ("houseUp", "brow1", "flip1", "breath", "land", "blow", "sunOut", "lastScreen", "hatIn", "hatLands", "brow2", "flip2", "cover", "lamps", "flip3", "notch1", "notch2", "climb", "slam", "shoot", "top", "titleUp", "titleSet", "shout2", "annoyed", "puff", "sing", "orcaSee", "boatIn", "glare", "call", "shove", "boatGone", "face", "whale", "calm", "phonesWig", "phonesHop", "phonesPlop", "whisper", "bandUp", "labelsOff", "rise", "blast", "phonesOff", "sink", "phonesOn"))
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}
BLOWS = {0: 9.3, LAND: 12.4, TOP: 10.0, SHOUT2: 9.6, CALL: 10.0, WHALE: 9.6, BLAST: 18.0}      # the big blows: so many dB over the median of the bed; the blast of the orca is the biggest
BIG = [*BLOWS, SLAM, SING, SHOVE, C["laugh"]["waterSplash"]]; LAST_ = {BLAST: TOTAL - BLAST, LAND: 18}                      # ... and what else may be loud (LAST_: how long a big moment lasts, 14 frames if not said)
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [SH[2] + .3]                                # the cut to the silent garden: nothing of the headphones rings on into it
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
def bip(m, d=.12, duty=.5): return nrm(I.square(m, r_(), d, duty, .8, 1.0))      # a note of the headphones
def drop(m, d=.3): return nrm(I.waterdrop(m, r_(), d))
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
cut_ = lambda q: sum(c <= q for c in CUTS)
XB = lambda f: px("bean", f)
def wave(f, d, g, name, **k):                         # HIS VOICE: the storm on both sides at once (two different winds: wide), never a voice and never a roar
    for c, p in enumerate((-.62, .62)): S(nrm(G.storm(r_(), d, **k)), f + .15 * c, g, p, name if c == 0 else "", "start")
SCALE = score.SCALE
# ---- the events of the picture, by name
DOM = (62, 59, 57, 54); MISS = []; WIN_ = C["bird"]["windowsFlyOpen"]; HITG = C["shout"]["screensHitGround"]
UPN = {"notch1": 1, "notch2": 2, "up1": 5, "up2": 6, "up3": 7, "up4": 8}      # which step of the scale each push reaches (the start is 0, the steady climb 3 and 4)
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i == "SHOUT0": S(add(1.8 * THUMP(140, 46, .3, .06), .7 * nrm(G.boom(r_(), .5, 41)), .5 * nrm(I.taiko(r_(), 38, .6, .2))), f, 1.25, 0, "FRAME 0: the end of the blast runs into the first beat of the headphones: BOMM"); wave(f, .5, .16, "... and the last of the storm rolls out", rise=.004, fall=.22, hi=800, drums=.9)
    elif i in ("bop1", "bop2"): k = int(i[-1]) - 1; S(add(1.2 * THUMP(150, 55, .25, .06), .6 * bip((81, 78)[k], .12), .5 * nrm(I.sqbass(50, r_(), .16)), .35 * nrm(G.block(r_(), 0))), f, .42, XB(f), "he bops: a pulse blows through the garden" if k == 0 else "and again: bomp"); S(nrm(G.plates(r_(), .22)), f + 1.6, .12, .3 * (-1) ** k, "", "start")
    elif i == "LAND":                                 # SHOUTING!: a landslide (wind and drums; no voice)
        S(add(1.8 * THUMP(150, 44, .5, .12), .9 * nrm(I.taiko(r_(), 38, .9, .4)), .5 * nrm(G.crate(r_(), .8)), .45 * nrm(I.brass(62, r_(), .4, .8)), .35 * nrm(I.sqbass(50, r_(), .3)), .3 * bip(74, .3), .3 * bip(81, .3)), f, 1.0, 0, "SHOUTING!: a landslide: BADOMMM"); wave(f, F(SH[3] - f) + .1, .42, "his voice rolls through the garden: a wave of wind and low drums", rise=.10, fall=.55)
    elif i == "MOUNTAIN": S(add(1.3 * nrm(I.taiko(r_(), 36, .9, .2)), .9 * nrm(G.crate(r_(), .7)), .5 * nrm(G.boom(r_(), .8, 41)), 1.1 * nrm(G.tunedcreak(r_(), 74, F(9), (22, 12))), .6 * nrm(I.woodbox(62, r_(), .4))), f, .7, .5, "even the mountain moves aside: domm-m, krrrk")
    elif i == "lastscreen": S(add(nrm(G.screen(r_(), -5)), .5 * THUMP(150, 60, .2, .05)), f, .48, -.6, "the last screen falls after all: klonk")
    elif i == "hatlands": S(add(nrm(modal(.06, [(3100, 1, .008), (4700, .5, .004)], r_())), .6 * nrm(I.woodblock(93, r_())), .15 * nrm(I.xylo(105, r_(), .08))), f, .26, px("snail", f), "one last hat lands on the snail: a tiny tick")
    elif i == "lamps": S(add(nrm(bells((77, 81, 86), .05, .6)), .6 * nrm(G.gear(r_(), .8)), .4 * nrm(I.felt(50, r_(), .4))), f, .30, 0, "the wide lanterns go on: klick, ling-ling")
    elif i in UPN:                                    # a push: rubber gives way, the slider is one step higher
        k = UPN[i]; S(add(nrm(I.marimba(SCALE[k], r_(), .35)), .9 * nrm(I.square(SCALE[k], r_(), .16, .5, .6, 3)), .6 * nrm(G.block(r_(), k - 3)), .5 * THUMP(150, 62, .2, .05)), f, .40 + .02 * k, px("mini", f), f"the slider jumps up one step of the scale (step {k + 1}): tonk")
    elif i in ("NOISE", "NOISE2"): S(add(1.3 * THUMP(150, 50, .35, .08), .7 * nrm(G.crate(r_(), .9)), .6 * nrm(I.taiko(r_(), 41, .6, .4)), .4 * nrm(G.plates(r_(), .2, 40, 55))), f, .62 if i == "NOISE" else .5, 0 if i == "NOISE" else .5, "NOISE: it slams against both windows: BOMM" if i == "NOISE" else "... and again: bomm")
    elif i == "UP":                                   # the top of the scale
        S(add(1.7 * THUMP(150, 48, .45, .10), .8 * nrm(I.taiko(r_(), 38, .8, .4)), .6 * nrm(I.brass(62, r_(), .5, .8)), .5 * nrm(I.brass(69, r_(), .5, .8)), .7 * nrm(I.marimba(SCALE[-1] + 5, r_(), .4)), .5 * bip(86, .3), .5 * nrm(ting(98, .8)), .4 * nrm(G.crate(r_(), 1.1))), f, .5, 0, "UP!: the slider hits the very top: BA-DANGG"); [S(nrm(G.rattle(r_(), F(9), q)), f + 2.2 + .2 * c, .13, p, "the whole room rattles" if c == 0 else "", "start") for c, (p, q) in enumerate(((-.8, .9), (.8, 1.2)))]
    elif i.startswith("self"): k = int(i[-1]) - 1; S(add(nrm(I.marimba(SCALE[-1] + (0, 5, 0)[k], r_(), .3)), .7 * nrm(G.block(r_(), 2)), .6 * nrm(slide(74, 74 + (5, 9, 5)[k], .12, .2)), .3 * bip(86, .1)), f, .34 + .06 * (k == 1), .1, "the slider hops all by itself: boip" if k == 0 else "and again: boip" if k == 1 else "... boip")
    elif i == "TITLE": S(add(1.0 * nrm(G.crate(r_(), .9)), .8 * THUMP(146, 56, .3, .08), .6 * nrm(I.woodbox(50, r_(), .5)), .5 * nrm(I.timp(50, r_(), .5))), f, .5, 0, "the big board stops: DOMP")
    elif i == "SHOUT2": S(add(1.7 * THUMP(150, 46, .45, .11), .9 * nrm(I.taiko(r_(), 38, .8, .4)), .5 * nrm(G.crate(r_(), .8)), .35 * nrm(I.sqbass(50, r_(), .25)), .3 * nrm(I.brass(63, r_(), .3, .8))), f, .9, 0, "he reads it aloud: the storm blows the board askew: BOMMM"); wave(f, .7, .32, "... and the wave behind it", rise=.06, fall=.4)
    elif i == "SING": S(add(1.3 * THUMP(150, 55, .3, .07), .9 * nrm(I.blip(98, r_(), .22)), .7 * nrm(I.blip(90, r_(), .22)), .6 * nrm(ting(98, .7)), .5 * nrm(I.brass(62, r_(), .35, .8)), .7 * nrm(I.taiko(r_(), 45, .5, .4))), f, .95, 0, "LOUDER!: a very small bird with a very big note: TWEE-DONG (synthetic)")
    elif i.startswith("window"): k = int(i[6:]) - 1; m = (62, 66, 69, 74, 78, 86)[k % 6]; S(add(nrm(I.woodbox(m - 12, r_(), .35)), .8 * nrm(I.marimba(m, r_(), .35)), .6 * nrm(G.block(r_(), 1 + k)), .5 * flp(.08, 500, 2600), .5 * nrm(ting(m + 24, .4))), f, .42 + .01 * k, (-.6, .6, -.6, .6, 0, 0)[k % 6], f"window {k + 1} flies open: klack, one note higher" + (": it is BEAN" if k == 5 else ""))
    elif i == "CALL": S(add(1.5 * nrm(G.boom(r_(), 1.0, 37)), .9 * nrm(I.taiko(r_(), 38, .9, .3)), .9 * nrm(I.swell(50, r_(), .6, .01, .8)), .7 * nrm(I.swell(57, r_(), .6, .01, .8)), .6 * nrm(I.swell(66, r_(), .6, .01, .8)), .4 * nrm(I.gbell(74, r_(), .8))), f, .6, px("orca", f), "THE ORCA: one enormous warm chord: VOMMM (horns, no animal)")
    elif i == "SHOVE": S(add(1.2 * nrm(G.crate(r_(), .75)), .9 * THUMP(140, 50, .3, .08), .6 * nrm(I.woodbox(45, r_(), .5)), .4 * nrm(G.rattle(r_(), .3, .9))), f, .62, px("ship", f), "the chord hits the ship: DONK"); S(nrm(slide(64, 40, F(GONE - f) * .97, .5, 1.5)), f + 1.6, .20, .5, "... and slides it out of the whole picture: diuuuuuu", "start")
    elif i == "WHALE": S(add(1.6 * THUMP(150, 48, .4, .10), .8 * nrm(I.taiko(r_(), 38, .8, .4)), .7 * nrm(I.swell(50, r_(), .5, .01, .8)), .5 * nrm(I.swell(66, r_(), .5, .01, .8)), .5 * nrm(I.sqbass(50, r_(), .25)), .4 * bip(74, .25), .4 * bip(81, .25), .3 * nrm(ting(93, .7))), f, .3, 0, "basically a WHALE!: chord and groove are one: DAMMM")
    elif i == "plop": S(add(drop(64, .4), .7 * nrm(G.bloop(210, 420, .2, .07)), .4 * drop(76, .3)), f, .12, px("phones", f), "the headphones fall into the pond: plop")
    elif i == "RISE": S(add(1.2 * nrm(G.boom(r_(), .8, 41)), .8 * nrm(G.puff(r_(), .6, .3)), .6 * nrm(bells((74, 69, 66, 62), .03, .4)), .5 * drop(57, .4)), f, .36, 0, "something enormous comes out of the pond: DWOMM")
    elif i == "BLAST":                                # THE BIGGEST HIT OF THE FILM
        S(add(2.0 * THUMP(150, 42, .6, .14), 1.0 * nrm(I.taiko(r_(), 38, 1.0, .5)), .8 * nrm(G.boom(r_(), 1.0, 37)), .6 * nrm(G.crate(r_(), .7)), .8 * nrm(I.swell(50, r_(), .7, .008, .9)), .6 * nrm(I.swell(62, r_(), .7, .008, .9)), .5 * nrm(I.brass(66, r_(), .5, .9)), .5 * nrm(I.brass(74, r_(), .5, .9)), .4 * nrm(I.sqbass(50, r_(), .4)), .4 * bip(81, .4), .3 * nrm(lp(I.cymbal(r_(), 1.0), 7000))), f, .6, 0, "THE BLAST: the orca has the headphones on: BA-DOMMMMM")
        wave(f, F(TOTAL - f) + .06, .20, "the wave: wind and drums, straight into frame 0", rise=.08, fall=.95)
    elif i == "PHONESON": S(add(nrm(G.block(r_(), -2)), .8 * nrm(G.puff(r_(), .8, .15)), .7 * THUMP(160, 66, .2, .05), .6 * nrm(I.woodblock(74, r_()))), f, .45, XB(f), "the headphones land on BEAN's head: klopp")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the hook
H_ = C["hook"]; a_, b_e = H_["snailHousePopsUp"]; S(nrm(slide(62, 74, F(b_e - a_) * .9, .3) + .7 * slide(98, 110, F(b_e - a_) * .9, .1)), a_, .16, px("snail", a_), "the snail's house pops up again: fwiip", "start"); S(add(nrm(G.block(r_(), 4)), .9 * nrm(I.woodblock(100, r_()))), b_e, .26, px("snail", b_e), "... tok")
S(add(pip(1400), .5 * nrm(I.pizz(74, r_(), .2))), BROW1, .22, px("snail", BROW1), "one eyebrow goes up: tk"); S(add(nrm(G.whirr(r_(), F(6), 16, 26)), .5 * nrm(G.tok(r_(), 2))), FLIP1, .22, px("snail", FLIP1), "the sign turns to a bigger QUIET: frr-tok", "start")
if not taken(H_["textOut"], .5): S(add(.7 * flp(.08, 500, 2600), .6 * nrm(G.tok(r_(), -2))), H_["textOut"], .07, 0, "the hook text leaves")
if not taken(HOUSEUP): S(add(nrm(G.spring(r_(), 93, .1, 5)), .4 * nrm(I.xylo(105, r_()))), HOUSEUP, .22, px("snail", HOUSEUP), "")
# ---- the silent garden: a drop is an event
S(add(drop(81), .5 * nrm(I.marimba(69, r_(), .4))), SH[2], .10, -.3, "THE SILENT GARDEN: one drop falls: plink"); S(drop(76), SH[2] + 9, .06, .45, "... and another"); S(nrm(G.inswell(r_(), (62, 69, 74, 81), F(LAND - BREATH) - .02)), BREATH, .08, 0, "he fills up: a chord played backwards (no breath, no throat): wwwUM", "start"); S(add(nrm(I.pizz(69, r_(), .3)), .5 * drop(74)), BREATH, .09, .2, "")
# ---- LAND: hats, screens, the sun
X_ = C["shout"]; S(add(nrm(G.puff(r_(), .9, .25)), 1.0 * nrm(G.plates(r_(), .2, 40, 74)), .6 * nrm(I.woodblock(86, r_())), .5 * THUMP(160, 60, .2, .05)), BLOW, .5, 0, "the wave hits everybody: fwump")
hf = X_["hatsFly"]; S(add(nrm(slide(83, 101, .16, .16, .7)), .5 * nrm(slide(74, 93, .2, .14, .7)), .5 * nrm(I.woodblock(98, r_()))), hf[0], .42, -.6, "the hats fly: fwiip")
for k, f in enumerate(X_["screensFall"]):
    if k and not taken(f, .6): S(add(flp(.07, 450, 2000), .5 * nrm(G.creak(r_(), .06, .9))), f, .22, .6 * (-1) ** (k + 1), f"screen {k + 1} tips over: fp")
for k, f in enumerate(HITG): S((lambda x: x if k == len(HITG) - 1 else fades(x[:ns(.115)], 0, .055))(add(nrm(G.screen(r_(), DOM[k % 4] - 58)), .6 * nrm(I.marimba(DOM[k % 4], r_(), .3)), .45 * nrm(I.woodblock(88 - 2 * k, r_())), .3 * flp(.06, 1500, 5000))), f, .50, .6 * (-1) ** (k + 1), f"screen {k + 1} falls like a domino: KLONK, one note deeper")
S(add(nrm(ting(93, .5)), .6 * nrm(I.marimba(81, r_(), .3))), SUNOUT, .26, 0, "the sun is suddenly free: ting"); S(add(nrm(I.taiko(r_(), 40, .5, .3)), .6 * nrm(G.crate(r_(), .8))), X_["mountainSlides"][1], .26, .7, "the mountain stops: domp")
# ---- AND YOU DON'T EVEN NOTICE
Y_ = C["notice"]; S(add(bip(74, .12), .8 * nrm(I.sqbass(50, r_(), .16)), .5 * nrm(G.block(r_(), 0))), SH[3], .30, XB(SH[3]), "close: he only hears his headphones: bopp"); S(nrm(G.plates(r_(), F(8), 15, 57)), Y_["screenSailsBy"][0], .24, .5, "a screen sails past behind him: flap-flap-flap", "start"); S(nrm(G.whirr(r_(), F(HATLANDS - HATIN) * .9, 9, 15)), HATIN, .20, -.4, "a last hat sails in, in no hurry: frr ... frr", "start")
S(add(nrm(G.creak(r_(), F(5), .8, (18, 32))), .4 * flp()), LASTSCR, .28, -.6, "one screen hesitates: krrk"); S(add(nrm(G.whirr(r_(), F(6), 14, 24)), .8 * nrm(G.tok(r_(), -2))), FLIP2, .26, px("snail", FLIP2), "the sign turns to a still bigger QUIET: frr", "start"); S(add(nrm(G.block(r_(), -3)), .5 * nrm(I.woodblock(69, r_()))), Y_["signTurns"][1], .28, px("snail", FLIP2), "... tock")
if not taken(BROW2, .5): S(add(pip(1300), .5 * nrm(I.pizz(71, r_(), .2))), BROW2, .24, px("snail", BROW2), "the eyebrow, a little higher: tk")
# ---- NOW THE WEIRD PART
S(add(nrm(I.felt(38, r_(), .7)), .8 * nrm(I.gbell(74, r_(), .9)), .5 * THUMP(130, 52, .3, .08)), SH[4], .36, 0, "NOW THE WEIRD PART: domm-ling"); f = C["weird"]["darkCloudRollsIn"][0]; S(nrm(G.rush(r_(), F(COVER - f), ((0, .8), (.2, .6), (.85, 1), (1, .5)), 200, 1500, 1.1)), f, .30, -.3, "the blown-away clouds come back as one: fffuuu", "start"); S(add(nrm(I.taiko(r_(), 36, .9, .2)), .8 * nrm(I.felt(38, r_(), .7)), .4 * nrm(I.gbell(62, r_(), .8))), COVER, .42, 0, "... over the sun: DOMM")
S(add(nrm(G.whirr(r_(), F(6), 14, 24)), .8 * nrm(G.tok(r_(), -4))), FLIP3, .26, 0, "the sign turns to a gigantic QUIET: frr", "start"); S(add(nrm(I.woodbox(50, r_(), .4)), .8 * nrm(G.block(r_(), -6))), C["weird"]["signTurnsToHuge"][1], .34, 0, "... TOCK")
S(add(drop(77), .7 * nrm(I.gbell(89, r_(), .5))), C["weird"]["lanternsOn"][1], .24, .5, "the last lantern: ling")
# ---- INSIDE THE HEAD: the slider VOLUME = a rising scale; his shoulder = rubber
Z_ = C["slider"]; S(add(nrm(I.marimba(SCALE[0], r_(), .4)), .8 * nrm(G.block(r_(), -5)), .5 * nrm(I.felt(50, r_(), .4))), SH[5], .38, px("mini", SH[5]), "inside the head: the slider VOLUME (step 1): tomm")
for k, (a, b, m) in enumerate(((SH[5] + 2.6, NOTCH1, 50), (NOTCH1 + 2.6, NOTCH2, 53), (NOTCH2 + 2.6, CLIMB, 56))): S(nrm(G.rubber(r_(), m, F(b - a) * .97, 6)), a, .24, px("mini", SH[5]) + .2, "he pushes with his whole shoulder: rubber: nnnnn" if k == 0 else "and pushes: nnn", "start")
b_e = Z_["risesSteadily"][1]; S(add(nrm(I.marimba(SCALE[3], r_(), .35)), .9 * nrm(I.square(SCALE[3], r_(), .16, .5, .6, 3)), .5 * nrm(G.block(r_(), 0))), CLIMB, .42, px("mini", CLIMB), "it goes up anyway (step 4): tonk"); S(nrm(add(slide(SCALE[3], SCALE[4], F(b_e - CLIMB) * .85, .4), .4 * nrm(G.wheels(r_(), F(b_e - CLIMB) * .85, 12, 22)))), CLIMB + 2, .18, px("mini", CLIMB), "... and takes him along: rrrrr", "start"); S(add(nrm(I.marimba(SCALE[4], r_(), .35)), .9 * nrm(I.square(SCALE[4], r_(), .16, .5, .6, 3)), .5 * nrm(G.block(r_(), 1))), b_e, .44, px("mini", b_e), "(step 5): tonk")
# ---- NOISE
if not taken(SH[6], .5): S(add(nrm(I.woodbox(52, r_(), .4)), .6 * THUMP(150, 60, .2, .05)), SH[6], .34, 0, "two square windows: tomm")
for c, (p, d0) in enumerate(((-.85, 0), (.85, .15))): S(nrm(G.rush(r_(), F(SLAM - SH[6] - 3) - .02, ((0, .25), (.3, .4), (.7, .6), (1, .1)), 240, 1900, 1.1)), SH[6] + 2.6 + d0, .11, p, "outside: a coloured rushing" if c == 0 else "", "start"); S(nrm(G.rush(r_(), F(SH[7] - SLAM) - .03, ((0, 1), (.25, .7), (.45, 1), (.7, .7), (.9, 1), (1, .4)))), SLAM + d0, .30, p, "NOISE: coloured rushing in both ears: SSCHHUUU" if c == 0 else "", "start")
for f in Z_["noiseAgain"]:
    if not taken(f): S(add(1.0 * THUMP(150, 58, .25, .06), .7 * nrm(G.plates(r_(), .14, 45, 57)), .5 * nrm(G.block(r_(), -4))), f, .42, .6 * (-1) ** int(f), "plates of noise against the window: tomp")
# ---- UP
f = Z_["dips"][0]; S(nrm(slide(SCALE[8] - 12, SCALE[7] - 12, F(5), .4)) , f, .26, px("mini", f), "he leans on it: it dips a hair: nnn", "start"); S(add(nrm(G.jelly(r_(), 57, .2, 1.5)), .5 * nrm(G.block(r_(), -3))), Z_["dips"][1], .28, px("mini", f), "... it does not like that: dwing"); S(nrm(slide(SCALE[7], SCALE[-1] + 5, F(TOP - SHOOT) * .97, .35, 1.2)), SHOOT, .40, px("mini", SHOOT), "the scale shoots to the top: DWIIIP", "start")
# ---- ALL BY ITSELF
S(add(nrm(I.pizz(62, r_(), .3)), .7 * nrm(G.block(r_(), 2)), .4 * nrm(I.marimba(74, r_(), .3))), SH[9], .32, px("mini", SH[9]), "he stands beside it, hands at his sides: plonk"); W_ = C["itself"]
if not taken(W_["looksAtIt"], .5): S(add(pip(1300), .6 * nrm(I.pizz(74, r_(), .2))), W_["looksAtIt"], .24, px("mini", W_["looksAtIt"]), "he looks at it: tk")
S(add(nrm(G.puff(r_(), .9, .14)), .7 * nrm(slide(66, 71, .12, .2)), .5 * nrm(I.pizz(59, r_(), .25))), W_["shrugs"], .26, px("mini", W_["shrugs"]), "it was not me: a shrug: fup")
# ---- LOMBARD
S(add(nrm(I.harp(74, r_(), .5)), .6 * nrm(G.block(r_(), 0))), SH[10], .32, 0, "the garden again: pling"); S(nrm(G.wheels(r_(), F(max(4, next(q["f"] for q in EV if q["id"] == "TITLE") - TITLEUP)) - .02, 11, 17)), TITLEUP, .26, 0, "the big board LOMBARD rises like a stage piece: tok-tok-tok", "start"); f = C["lombard"]["boardTiltsAskew"][1]; S(add(nrm(G.creak(r_(), .16, .7, (20, 30))), .8 * nrm(G.block(r_(), -5)), .5 * nrm(I.sagpluck(57, r_(), .3, 8))), f, .42, .3, "it hangs askew: krrk-tock")
if not taken(TITLESET, .5): S(add(nrm(G.rattle(r_(), .12, .9)), .5 * nrm(I.timp(50, r_(), .3))), TITLESET, .26, 0, "")
# ---- THE BIRD: clear little synthetic notes, each a little louder and prouder
V_ = C["bird"]; S(add(nrm(I.pizz(62, r_(), .3)), .5 * nrm(I.marimba(74, r_(), .3)), .4 * nrm(G.tok(r_(), 4))), SH[11], .30, 0, "a roof at sunset: plick")
for k, f in enumerate(V_["notes"]): m = score.BIRD[k % 5][1]; S(add(nrm(I.blip(m, r_(), .13)), .35 * nrm(I.glock(m, r_(), .3)), .25 * nrm(I.blip(m - 12, r_(), .1))), f, .17 + .02 * k, px("bird", f) + .15 * (-1) ** k, f"the bird sings neatly: note {k + 1} (a clear synthetic blip)")
a, b = V_["cityNoiseRises"]; S(nrm(G.rush(r_(), F(b - a) + .1, ((0, .1), (.85, 1), (1, .5)), 110, 520, .7)), a + .3, .22, .4, "the city rises: a warm hum", "start"); S(add(nrm(I.warmbass(38, r_(), .4)), .7 * nrm(I.felt(45, r_(), .4)), .5 * nrm(G.block(r_(), -5))), b, .32, -.4, "... all the way up: dumm"); S(add(pip(1200), .7 * nrm(I.pizz(65, r_(), .2)), .5 * bip(77, .08, .25)), ANNOYED, .26, px("bird", ANNOYED), "the bird is annoyed: tk")
S(add(nrm(I.pizz(57, r_(), .3)), .6 * nrm(G.block(r_(), 1))), SH[12], .32, 0, "close: tock"); a, b = V_["swells"]; S(nrm(slide(57, 69, F(b - a) * .93, .3, .9)), a, .22, px("bird", a), "it swells its chest: uiiip (one round tone)", "start"); S(add(nrm(I.pizz(69, r_(), .2)), .7 * nrm(G.tok(r_(), 2))), b, .30, px("bird", b), "... as full as it goes: tk"); S(add(nrm(G.puff(r_(), 1.0, .12)), .4 * nrm(I.pizz(64, r_(), .2))), PUFF, .22, px("bird", PUFF), "")
S(add(nrm(I.marimba(69, r_(), .3)), .7 * nrm(G.block(r_(), 0)), .5 * nrm(I.blip(93, r_(), .12))), SH[13], .34, 0, "the houses opposite: tock")
# ---- THE SEA
O_ = C["orca"]; S(add(nrm(I.felt(36, r_(), .7)), .7 * nrm(I.gbell(74, r_(), .8)), .5 * drop(62, .4)), SH[14], .38, .3, "under the sea: domm"); S(add(nrm(I.warmbass(43, r_(), .5)), .8 * drop(67, .4), .5 * nrm(I.gbell(79, r_(), .7))), SEE, .34, 0, "an enormous friendly orca: wommm"); S(add(pip(1100), .6 * drop(79)), O_["blinks"], .26, 0, "it blinks: tk")
S(add(nrm(I.woodbox(45, r_(), .5)), .8 * nrm(I.taiko(r_(), 40, .5, .2))), SH[15], .36, .5, "a ship above: tomm"); S(add(nrm(I.taiko(r_(), 43, .4, .3)), .7 * nrm(G.gear(r_(), .6)), .5 * nrm(I.ubass(43, r_(), .3))), O_["boatNoise"][0], .34, .2, "its engine: tomp"); S(add(nrm(G.crate(r_(), .9)), .6 * nrm(I.ubass(38, r_(), .4))), BOATIN, .38, px("ship", BOATIN), "right over its head: DOMP")
S(add(pip(1000), .8 * nrm(I.pizz(52, r_(), .3)), .5 * nrm(G.block(r_(), -4))), GLARE, .30, px("orca", GLARE), "it looks up, annoyed: tomp"); a, b = O_["breathes"]; S(nrm(G.inswell(r_(), (50, 57, 62, 66, 74, 81), F(b - a) - .02)), a, .40, px("orca", a), "it fills up: a chord played backwards: wwwUM", "start")
S(add(nrm(I.marimba(74, r_(), .35)), .7 * drop(81), .4 * nrm(ting(93, .4))), O_["smiles"], .32, px("orca", O_["smiles"]), "and smiles again: pling"); S(add(drop(69, .4), .7 * nrm(I.gbell(81, r_(), .6)), .5 * nrm(I.pizz(57, r_(), .3))), GONE, .34, .7, "no more ship: plip")
# ---- SORRY ... BASICALLY A WHALE
Q_ = C["sorry"]; S(add(nrm(I.pizz(57, r_(), .3)), .6 * nrm(I.harp(69, r_(), .5)), .4 * nrm(G.block(r_(), 0))), SH[16], .32, XB(SH[16]), "before everybody, sorry: plonk"); S(add(nrm(I.pizz(62, r_(), .3)), .5 * flp(), .4 * nrm(I.marimba(74, r_(), .3))), FACE, .26, XB(FACE), "he looks up: plick")
S(add(nrm(G.block(r_(), -1)), .7 * nrm(I.pizz(50, r_(), .3))), SH[17], .32, 0, "everybody waits: tock"); a, b = Q_["screenSwingsUp"]; S(nrm(slide(55, 67, F(b - a) * .8, .3)), a, .20, 0, "a paper screen swings up behind him: fwupp", "start"); S(add(nrm(G.screen(r_(), 2)), .4 * flp()), b, .36, 0, "... klack"); a, b = Q_["shadowGrows"]; S(nrm(G.rush(r_(), F(b - a), ((0, .1), (.9, 1), (1, .3)), 120, 600, .9)), a, .22, 0, "his shadow grows and grows: wuuuh", "start"); S(add(nrm(I.taiko(r_(), 38, .5, .2)), .6 * nrm(I.swell(50, r_(), .3, .02))), b, .38, 0, "... into a whale: domm")
for k, f in enumerate(Q_["nods"]): 
    if not taken(f, .5): S(add(nrm(I.pizz((57, 62)[k % 2], r_(), .25)), .7 * nrm(G.block(r_(), 0)), .5 * nrm(I.woodblock(76, r_()))), f, .34, 0, "he nods, very proud: tock" if k % 2 == 0 else "")
# ---- THE HEADPHONES COME OFF, by themselves
E_ = C["ending"]; S(add(nrm(I.harp(78, r_(), .5)), .5 * nrm(G.tok(r_(), 5))), SH[18], .22, 0, "silence: plick")
if not taken(PWIG, .5): S(add(nrm(G.rattle(r_(), .1, .9)), .5 * nrm(I.pizz(57, r_(), .2))), PWIG, .20, XB(PWIG), "the headphones wiggle: tk-tk")
S(add(nrm(G.spring(r_(), 69, .16, 9)), .7 * nrm(G.puff(r_(), 1.0, .12)), .4 * nrm(I.pizz(74, r_(), .25))), PHOP, .20, XB(PHOP), "they hop off by themselves: fwupp"); S(nrm(G.whirr(r_(), F(PLOP - E_["phonesFly"][0]) * .85, 10, 15)) , E_["phonesFly"][0], .13, px("phones", E_["phonesFly"][0]), "they sail away: frr-r-r", "start")
if not taken(C["bubWin"][0], .5): S(add(nrm(I.woodblock(74, r_())), .6 * nrm(I.pizz(78, r_(), .25))), C["bubWin"][0], .22, 0, "the bubble opens: plip")
# ---- the garden puts itself back in order: small, soft, neat
for k, (a, b) in enumerate(E_["screensStandUp"]):
    p = (-.6, .6, -.4, .4, -.6)[k % 5]
    if not taken(a, .5): S(add(.8 * nrm(slide(50 + 2 * k, 57 + 2 * k, .16, .2)), .4 * flp(.08, 400, 1600)), a, .13, p, f"screen {k + 1} gets up again: fup")
    S(add(nrm(I.marimba((62, 66, 68, 69, 74)[k % 5], r_(), .35)), .5 * nrm(G.tok(r_(), -4 + 2 * k))), b, .13, p, f"... and stands (one note higher): tok")
for k, f in enumerate(E_["hatsComeBack"]): S(add(nrm(G.puff(r_(), 1.0, .12)), .7 * nrm(I.pizz((74, 78, 81)[k % 3], r_(), .25))), f, .12, px(("v1", "v3", "v4")[k % 3], f), "a hat is back on its head: pf")
a, b = E_["signTurnsBack"]
if not taken(a, .5): S(nrm(G.whirr(r_(), F(b - a) * .8, 9, 16)), a, .13, px("snail", a), "the sign turns back to a small quiet: frr", "start")
S(add(nrm(G.tok(r_(), 1)), .6 * nrm(I.woodblock(79, r_()))), b, .12, px("snail", b), "... tok"); a, b = E_["everyoneBreathesOut"]; S(add(nrm(I.harp(62, r_(), .5)), .6 * nrm(I.marimba(50, r_(), .4))), a, .07, .3, "everybody is relieved: a low soft pluck"); S(add(drop(69, .35), .5 * nrm(I.harp(66, r_(), .5))), b, .09, -.3, "a drop: plunk"); S(drop(81), WHISPER + 4, .09, -.5, "a drop of water")
f = C["tellWin"][0]
if not taken(f, .5): S(add(nrm(I.marimba(81, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .13, 0, "TELL ME pops up")
S(add(drop(52, .5), .7 * nrm(G.bloop(120, 190, .22, .08))), BANDUP, .10, 0, "behind him, in the pond, something comes up: bloop"); S(add(.7 * flp(.08, 500, 2600), .5 * nrm(G.tok(r_(), -2))), OFF, .12, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(add(nrm(G.tok(r_(), 14)), 1.5 * nrm(G.tick(r_(), 4800, .003))), f, .16, 0, "the chevron bounces")
# ---- THE LAST LAUGH
U_ = C["laugh"]; S(add(nrm(I.felt(38, r_(), .5)), .6 * drop(57, .4), .5 * nrm(I.swell(38, r_(), .4, .05))), SH[19], .18, 0, "wide: domm"); S(add(nrm(I.pizz(50, r_(), .3)), .5 * nrm(G.puff(r_(), .6, .2))), U_["rises"][1], .36, 0, "it stands there: with the very same headphones: tomm"); S(nrm(G.inswell(r_(), (50, 57, 62, 66, 74, 81), F(BLAST - RISE) - .02)), RISE, .22, 0, "it fills up: the big chord played backwards: wwwWUMM", "start")
S(add(nrm(slide(74, 95, .2, .16, .7)), .6 * nrm(G.plates(r_(), .2, 40, 57)), .5 * THUMP(170, 70, .15, .04)), U_["hatsFly"], .32, .6, "hats and the snail's house: fwump"); S(add(nrm(G.spring(r_(), 62, .2, 12)), .8 * nrm(I.woodblock(69, r_())), .5 * nrm(G.puff(r_(), .8, .15))), POFF, .32, .2, "the headphones leave the orca: dwing"); S(add(nrm(G.bloop(220, 90, .3, .1)), .6 * nrm(I.taiko(r_(), 43, .4, .2))), SINK, .32, 0, "it sinks again: blooop"); S(add(nrm(G.puff(r_(), .6, .2)), .6 * drop(57, .3)), U_["sinks"][1], .34, 0, "")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(69, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops on it: pip")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.jelly(r_(), 57, .2, 1.4)), .5 * nrm(I.woodblock(74, r_()))), z, .30 + .8 * h["h"], px(w, z), f"{w} lands on it: rubbery: domp")
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * nrm(G.tok(r_(), 5)), .5 * nrm(G.tick(r_(), 4600, .002))), f, .28 if f < CALM else .13, float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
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
NEED = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS} | {(k_ + " " + n_, f) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL} | {("beat " + k_, BT[k_]) for k_ in BT if k_ != "endF"} | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])}
for nm, f in sorted(NEED, key=lambda q: (q[1], q[0])):
    if not taken(f, 1.0) and min(min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY) > 1: MISS.append(f"{nm} ({f})"); S(add(nrm(I.pizz(69, r_(), .2)), .7 * nrm(G.tok(r_(), 1))), f, .22, 0, "picture: " + nm)

# ============================ AMBIENCE: MIST, THE STORM, THE EARS, THE CITY, THE SHIP ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
gust = lambda k, q: .6 + .4 * np.sin(TAU * k * TIME * SR / N + q)      # (whole numbers of gusts in the film: it closes over the loop)
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum]); FC = lambda k_: np.array(C["frames"][k_], float)
ROOMTONE = noise2(1.2, 90, 1800, .0035); CALM_ = isin(18) * (fnum >= PHOP); GARD_ = isin(2) * (fnum < BLOW)
GUST_ = np.clip(FC("wind"), 0, 1.2)                   # how hard his voice blows on everybody, frame by frame: the storm follows the picture
WINDS = noise2(.9, 150, 480, .020) * gust(9, 0) * sm(GUST_, .06) + noise2(.8, 380, 1250, .014) * gust(13, 2) * sm(GUST_, .06) + noise2(.7, 1000, 3000, .005) * gust(7, 4) * sm(GUST_, .06)
WATER = noise2(.6, 500, 2400, .0052) * (.55 + .25 * np.sin(TAU * 23 * TIME * SR / N) + .2 * np.sin(TAU * 41 * TIME * SR / N + 1)) * sm(CALM_ + .35 * GARD_ + .5 * isin(1, 16, 17, 19), .10)      # soft water in the pond: broad, slow, never a hole and never a hiss
EARS = (noise2(.7, 260, 1100, .010) + noise2(.6, 900, 2800, .006) * gust(31, 1)) * sm(FC("noise") ** 2, .05)
cityf = FC("cityNoise"); hum = sum(a_ * np.sin(TAU * round(f_ * N / SR) / N * SR * TIME + q_) for f_, a_, q_ in ((I.m2f(38), 1, 0), (I.m2f(45), .8, 1), (I.m2f(50), .6, 2), (I.m2f(57), .4, 3), (I.m2f(62), .2, 4))); CITY = (st(hum * .010) * np.stack([gust(17, 0), gust(17, 2)]) + noise2(1.0, 120, 900, .016)) * sm(cityf, .06)      # the city: a warm hum with a chord in it
SEA_ = noise2(1.3, 60, 420, .012) * gust(11, 1) * sm(isin(14, 15), .06)
# the ship: a soft low engine throb that sits where the ship is and is pushed out of the picture: louder when it is near, sinking all the way
SX = np.array([q if q is not None else np.nan for q in XS["ship"]], float); on_ = np.isfinite(SX); SXF = np.where(on_, np.nan_to_num(SX), 0); near_ = np.where(on_, np.exp(-(np.clip(np.abs(SXF) - .3, 0, 9) / .9) ** 2), 0) * np.interp(fnum, [SH[15], SHOVE + 2, GONE], [1, 1.2, .8])
drp = np.interp(FR, [0, SHOVE, GONE, TOTAL], [0, 0, -12, -12]); thr = phase(49.0 * 2 ** (drp / 12)); eng = (np.sin(thr) + .7 * np.sin(2 * thr + .5) + .55 * np.sin(3 * thr + 1) + .32 * np.sin(4 * thr) + .16 * np.sin(6 * thr)) * (.68 + .32 * np.sin(phase(6.9 * 2 ** (drp / 12)))); sp = sm(np.clip(1.25 * SXF, -.85, .85), .08); SHIP = np.stack([eng * np.cos((sp + 1) * np.pi / 4), eng * np.sin((sp + 1) * np.pi / 4)]) * np.sqrt(2) * .030 * sm(near_, .05)
amb = ROOMTONE + WINDS + WATER + EARS + CITY + SEA_ + SHIP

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
wr[[i for i, w in enumerate(words) if w["w"] in ("SHOUTING!", "NOTICE!", "weird", "HARD", "NOISE...", "UP!", "ITSELF!", "LOMBARD", "TOO!", "LOUDER", "WHALES", "BOATS", "RUDE...", "WHALE!")]] += 1.0; wr[0] += 7.7; wr[1] += 1.5; xs, ys = [], []      # (the first word is spoken into the end of the blast)
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "SHOUTING!"); v1 *= 10 ** (2.0 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (SHOUTING! is spoken into the landslide: a little louder than the rest)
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
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 3), (LAND, 2), (TOP, 1), (SHOUT2, 2), (CALL, 0), (WHALE, 0), (BLAST, 0))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1.0), (SH[2] - .5, .7), (SH[2], 1.7), (LAND, 1.7), (SH[3] - .5, 1.6), (SH[3], .5), (SH[4] - .5, .5), (SH[4], 1.8), (SH[5] - .5, 2.0), (SH[5], .9), (SH[10] - .5, 1.0), (SH[10], 1.4), (SH[11] - .5, 1.4), (SH[11], 1.0), (SH[14] - .5, 1.0), (SH[14], 1.9), (SH[16] - .5, 1.9), (SH[16], 1.3), (SH[18], .8), (PLOP, 1.7), (BLAST, 1.8), (TOTAL, 1.0)])      # the headphones are dry and close, the garden and the sea are wide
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
CHORDS = []; RUBBLE = LAND + 19                      # (LAND .. RUBBLE: the landslide: many things at once)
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
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the blast of the orca is the biggest
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not LAND - 1 < f <= RUBBLE else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, int(SY[k][0]) - 1):int(SY[k][0]) + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .15 for q in off.values()) and it < 20; stick = [int(t_) for t_ in np.argsort(-l3_)[:14] if not isbig(t_)]; offb = offb or bool(stick) and it < 20; sc = (sc[0] + len(stick) + sum(q > .3 for q in off.values()) + sum(q < -.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not offb and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not LAND - 1 < f <= RUBBLE else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if LAND - 1 < f <= RUBBLE else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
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
chk("length 1334400 stereo", mx.shape == (2, N), mx.shape)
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
tot = mus * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, int(f) - 1):int(f) + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("frame 0", 0), ("SHOUTING!", LAND), ("UP!", TOP), ("LOMBARD", SHOUT2), ("the orca", CALL), ("WHALE!", WHALE), ("the blast", BLAST))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (NOISE {top(b3, SLAM):.1f}, LOUDER {top(b3, SING):.1f}, the last hat {top(b3, HATLANDS):.1f}, the drop at the start of the garden {top(b3, SH[2]):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30)[:TOTAL]; inB = (np.arange(TOTAL) >= BLAST - 12) & (np.arange(TOTAL) <= TOTAL); oth_ = max(q for k_, q in bl.items() if k_ != "the blast")
chk("the blast of the orca is the biggest hit of the film (bed: >= 1.5 dB over all others; and with the voice it is the loudest 0.4 s of the whole mix)", bl["the blast"] >= oth_ + 1.5 and km_[inB].max() > km_[~inB].max(), f"bed {bl['the blast']:.1f} vs {oth_:.1f} dB; mix {km_[inB].max():.1f} vs {km_[~inB].max():.1f} LUFS (the loudest other place: frame {int(np.argmax(np.where(inB, -99, km_))) + 6})")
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
    w = next((w for t_, w in (("house pops up", "snail"), ("eyebrow", "snail"), ("bigger QUIET", "snail"), ("hat lands on the snail", "snail"), ("back to a small quiet", "snail"), ("he bops", "bean"), ("only hears his headphones", "bean"), ("his whole shoulder", "mini"), ("beside it", "mini"), ("it goes up anyway", "mini"), ("looks up, annoyed", "orca"), ("THE ORCA:", "orca"), ("over its head", "ship"), ("hits the ship", "ship"), ("before everybody", "bean"), ("he looks up", "bean"), ("they hop off", "bean"), ("they sail away", "phones"), ("land on BEAN", "bean")) if t_ in nm), None)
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
ga_, la_ = fine_(b1, SH[2] + 4, BREATH), fine_(b1, LAND, LAND + 6); ho_ = fine_(b1, 0, SH[2]); chk("CONTRAST: the silent garden is >= 8 dB under the headphones before it and >= 16 dB under the landslide after it, but not a hole (> -48 dB)", ga_ < ho_ - 8 and ga_ < la_ - 16 and ga_ > -48, f"headphones {ho_:.1f}, garden {ga_:.1f}, landslide {la_:.1f} dB")
def bpb(a_, b_e, k=1): n_ = max(1, round((b_e - a_) / (C["beatP"] / k))); return (b_e - a_) / n_ * k
pu = {n_: pulse(n_, a_, b_e - 1, bt_) for n_, a_, b_e, bt_ in (("hook", 0, SH[2], bpb(0, SH[2])), ("notice", SH[3], SH[4], bpb(SH[3], SH[4], 2)))}; lo_ = {n_: share_db(SC[n_][:, ns(F(a_)):ns(F(b_e))].mean(0), 0, 250) for n_, a_, b_e in (("hook", 0, SH[2]), ("notice", SH[3], SH[4]), ("garden", SH[2], BREATH))}
chk("the headphones: a regular, bouncing, bass-heavy groove (likeness of its attacks one or two beats later > .4; most of its energy under 250 Hz: > -3 dB); the garden is the opposite (< -6 dB under 250 Hz)", min(pu.values()) > .4 and min(lo_["hook"], lo_["notice"]) > -3 and lo_["garden"] < -6, f"{ {k_: round(q, 2) for k_, q in pu.items()} }; { {k_: round(q, 1) for k_, q in lo_.items()} } dB")
sp_ = [domf(np.pad(s_[2], (0, SR)), .3, .15, 170, 420) for s_ in SY if "falls like a domino" in s_[1]]; chk("the screens fall like dominoes: every one a deeper note (measured)", len(sp_) == len(HITG) and up_ok(sp_[::-1]), f"{np.round(sp_).tolist()} Hz")
hl_ = name_("last hat lands")[0]; ho2 = name_("SHOUTING!: a landslide")[0]; e9 = lambda x, q=.9: float(np.searchsorted(np.cumsum(x ** 2) / np.sum(x ** 2), q)) / SR; chk("... and one tiny tick when the last hat lands on the snail (shorter than 60 ms, nothing under 700 Hz: < -15 dB, >= 14 dB less than the landslide)", e9(hl_[2]) < .06 and low_db(hl_[2], 700) < -15 and 20 * np.log10(ho2[3] * np.sqrt(np.sum(ho2[2] ** 2)) / (hl_[3] * np.sqrt(np.sum(hl_[2] ** 2)))) > 14, f"{1000 * e9(hl_[2]):.0f} ms, {low_db(hl_[2], 700):.0f} dB, {20 * np.log10(ho2[3] * np.sqrt(np.sum(ho2[2] ** 2)) / (hl_[3] * np.sqrt(np.sum(hl_[2] ** 2)))):.0f} dB less")
w0, w1_ = (share_db(SC["weird"][:, ns(F(a_)):ns(F(b_e))].mean(0), 800, 20000) for a_, b_e in ((SH[4], SH[4] + 5), (COVER + 2, SH[5]))); chk("NOW THE WEIRD PART: the music sinks into deep filtered blue (what is over 800 Hz falls by >= 12 dB)", w1_ < w0 - 12, f"{w0:.0f} -> {w1_:.0f} dB; middle frequency {cenf(SC['weird'], SH[4], SH[4] + 5):.0f} -> {cenf(SC['weird'], COVER + 2, SH[5]):.0f} Hz")
st_ = [(s_[0], domf(np.pad(s_[2], (0, SR)), .2, .12, 270, 950)) for s_ in sorted(SY, key=lambda q: q[0]) if "(step " in s_[1]]; sh_o = name_("scale shoots")[0][2]; so_ = [domf(sh_o, F(TOP - SHOOT) * 30 * q, .03, 250, 2500) for q in (.05, .4, .7)]
chk("the slider VOLUME is a rising scale: every step a higher note (measured), and at UP! it shoots further up than all of them", len(st_) >= 9 and up_ok([q for _, q in st_]) and up_ok(so_), f"{[(f, round(q)) for f, q in st_]} Hz; shoots {np.round(so_).tolist()} Hz")
rb_ = [domf(np.pad(s_[2], (0, SR)), q, .08, 100, 700) for s_ in name_("his whole shoulder") for q in (.5, 4, 9, 13)]; chk("his shoulder is rubber: the tone of the push climbs, but ever more slowly (measured)", up_ok(rb_[:3]) and rb_[1] / rb_[0] > rb_[-1] / rb_[-2], f"{np.round(rb_).tolist()} Hz")
n0, n1 = fine_(EARS * g_, SH[6], SLAM - 6), fine_(EARS * g_, SLAM + 1, SH[7]); rs0 = [s_ for s_ in SY if "coloured rushing in both" in s_[1]][0][2]; chk("NOISE: the rushing in the ears grows by >= 8 dB, broad and coloured (no whistling band)", n1 > n0 + 8, f"{n0:.0f} -> {n1:.0f} dB; middle frequency {cenf(np.stack([rs0] * 2), 0, 15):.0f} Hz")
tw_ = SC["title"].mean(0); e1 = (TITLESET - TITLEUP) / 4; fa = [domf(tw_, TITLEUP + k * e1 + .3, F(e1 * .85), 270, 780) for k in (0, 1, 3, 4)]; ch0, ch1 = domf(SC["askew"].mean(0), SHOUT2 + .3, .10, 132, 160), domf(SC["askew"].mean(0), SHOUT2 + 10, .12, 105, 143)
chk("LOMBARD: a small noble fanfare that climbs (measured) ... and is blown askew (its chord sags by more than 1.5 semitones)", up_ok(fa) and 12 * np.log2(ch0 / ch1) > 1.5, f"{np.round(fa).tolist()} Hz; {ch0:.0f} -> {ch1:.0f} Hz")
bi_ = [(s_[0], domf(np.pad(s_[2], (0, SR)), .8, .10, 800, 3200), s_[3]) for s_ in SY if "the bird sings neatly" in s_[1]]; lb0 = max(rms(b1[:, ns(F(f)):ns(F(f + 3))]) for f, *_ in bi_); lb1, lb2 = top(b3, SING), fine_(b1, SH[13], SH[14]); pn_ = [20 * np.log10(s_[3]) for s_ in name_("the bird sings neatly")]
exp_ = [I.m2f(score.BIRD[k % 5][1]) for k in range(len(bi_))]; chk("the bird: every note is a clear pitch, exactly the one that is written (within 3 %), and LOUDER is really louder (>= 6 dB over its neat notes)", len(bi_) == len(C["bird"]["notes"]) and all(abs(q[1] / e_ - 1) < .03 for q, e_ in zip(bi_, exp_)) and lb1 > lb0 + 6, f"{[round(q[1]) for q in bi_]} Hz; {lb0:.1f} -> {lb1:.1f} dB, the song after it {lb2:.1f} dB")
c0, c1 = fine_(CITY * g_, SH[11], C["bird"]["cityNoiseRises"][0]), fine_(CITY * g_, C["bird"]["cityNoiseRises"][1], SH[12]); chk("the city's hum rises under it (from nothing to > -50 dB) and stays a hum (over 1 kHz: < -10 dB)", c1 > c0 + 20 and c1 > -50 and share_db(seg_(CITY, SH[12], SING), 1000, 20000) < -10, f"{c0:.0f} -> {c1:.0f} dB; {share_db(seg_(CITY, SH[12], SING), 1000, 20000):.0f} dB")
e_ = lambda a_, b_e: seg_(SHIP * g_, a_, b_e); bal = lambda a_, b_e: rms(SHIP[1:, ns(F(a_)):ns(F(b_e))]) - rms(SHIP[:1, ns(F(a_)):ns(F(b_e))]); sh0, sh1 = domf(e_(BOATIN, SHOVE - 1), 0, .3, 40, 75), domf(e_(SHOVE + 9, SHOVE + 14), 0, .15, 20, 60); chk("the ship: a soft low engine that is pushed out of the picture: it moves to the side it leaves on, sinks and is gone", bal(SHOVE + 7, SHOVE + 12) > bal(BOATIN, SHOVE) + 1 and sh1 < sh0 * .85 and rms(e_(GONE, SH[16])) < rms(e_(BOATIN, SHOVE)) - 25, f"right minus left {bal(BOATIN, SHOVE):.1f} -> {bal(SHOVE + 7, SHOVE + 12):.1f} dB; {sh0:.0f} -> {sh1:.0f} Hz; {rms(e_(BOATIN, SHOVE)):.0f} -> {rms(e_(GONE, SH[16])):.0f} dB")
def chroma(x): X = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 18)); fq = np.fft.rfftfreq(1 << 18, 1 / SR); q_ = (fq > 60) & (fq < 1500); c_ = np.zeros(12); np.add.at(c_, np.round(12 * np.log2(fq[q_] / 440)).astype(int) % 12, X[q_] ** 1.0); return c_ / np.linalg.norm(c_)
cq = lambda a_, b_: float(chroma(a_) @ chroma(b_)); co_, cg_, cw_, cs_ = seg_(SC["call"], CALL, SH[16]), seg_(SC["hook"], 0, SH[2]), seg_(SC["whale"], WHALE, SH[18]), seg_(SC["sea"], SH[14], SH[15]); k0, k1_, k2, k3_ = cq(co_, cw_), cq(cg_, cw_), cq(co_, seg_(SC["blast"], BLAST, TOTAL)), cq(cs_, cw_); ow_ = share_db(cw_, 0, 250)
chk("basically a WHALE!: the groove of the headphones and the chord of the orca fit together: that music is like both of them (likeness of the sounding notes > .85 each), the last blast too", k0 > .85 and k1_ > .85 and k2 > .85, f"like the orca {k0:.2f}, like the headphones {k1_:.2f}; the blast like the orca {k2:.2f} (the sea before the call: {k3_:.2f})")
tn_ = seg_(SC["tiny"], SH[18], PLOP); tl = [fine_(SC["tiny"], a_, a_ + 4) for a_ in np.linspace(SH[18], PLOP - 6, 4)]; chk("the headphones come off: the groove shrinks to a tiny tinny tick (nothing under 800 Hz: < -15 dB; every part softer than the last, >= 10 dB in all) and stops", low_db(tn_, 800) < -15 and tl[-1] < tl[0] - 10 and all(b_ < a_ + 1 for a_, b_ in zip(tl, tl[1:])) and np.abs(SC["tiny"][:, ns(F(PLOP)):ns(F(BLAST))]).max() < 1e-4, f"{low_db(tn_, 800):.0f} dB; {np.round(tl).tolist()} dB")
cb = np.array([rms(b1[:, ns(F(f)):ns(F(f + 2))]) for f in range(PLOP + 3, SH[19] - 1)]); cw2 = fine_(WATER * g_, PLOP, SH[19]); chk("true calm in the garden: soft water, never a hole (bed always > -50 dB) and >= 18 dB under the blast that follows", cb.min() > -50 and 10 * np.log10(np.mean(10 ** (cb / 10))) < bl["the blast"] - 18 and cw2 > -58, f"bed {cb.min():.1f} .. {cb.max():.1f} dB, water {cw2:.1f} dB, blast {bl['the blast']:.1f} dB")
bv_ = [fine_(b1, f, f + 4) for f in range(BLAST, TOTAL - 3, 4)]; z0, z1 = fine_(b1, TOTAL - 4, TOTAL), fine_(b1, 0, 4); chk("the wave carries straight into frame 0 (from the blast to the end never more than 12 dB under it; the step over the seam <= 6 dB)", min(bv_) > max(bv_) - 12 and abs(z0 - z1) <= 6, f"{np.round(bv_).tolist()} dB; {z0:.1f} -> {z1:.1f} dB")
# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY, AN ANIMAL OR A VOICE
wood = {"screen": [G.screen(rng(900 + k), 4 - 2.4 * k) for k in range(5)], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.7, .85, .95, 1.1))], "boom": [G.boom(rng(920), 1.2), G.boom(rng(921), .8, 41)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940 + k), .3, q, (18, 30)), 350) for k, q in enumerate((.8, 1.1))]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.8, .9, 1.1))]
def flat(x): X = np.convolve(np.abs(np.fft.rfft(x)) ** 2, np.ones(800) / 800, "same"); f_ = np.fft.rfftfreq(len(x), 1 / SR); s_ = 10 * np.log10(X[(f_ > 250) & (f_ < 2500)] + EPS); f_ = f_[(f_ > 250) & (f_ < 2500)]; return float((s_ - np.polyval(np.polyfit(np.log2(f_), s_, 3), np.log2(f_))).max())
wd = max(flat(WINDS.mean(0)), flat(WATER.mean(0)), flat(EARS.mean(0))); bt = [share_db(x, 700, 20000) for x in (G.boom(rng(5), 1.2), I.wideb(38, rng(5), .6), I.warmbass(36, rng(5), .6), eng[ns(F(BOATIN)):ns(F(SHOVE))])]
chk("nothing like a shot, a whip or a body: wood has a note and a soft edge (over 2.5 kHz < -18 dB), booms, basses and the engine have no buzz (over 700 Hz < -18 dB), creaks have no bass (< -20 dB), puffs neither (< -25 dB under 150 Hz); wind, water and the noise in the ears have no whistling band (no peak > 4 dB over their smooth spectrum)", max(sh_.values()) < -18 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -25 and wd < 4, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f} dB; noise {wd:.1f} dB")
def tonal(x, lo=250, hi=3500): _, _, Z_ = signal.stft(x, SR, nperseg=4096, noverlap=2048); P_ = np.abs(Z_).mean(1) ** 2; f_ = np.fft.rfftfreq(4096, 1 / SR); q = (f_ > lo) & (f_ < hi); s_ = 10 * np.log10(P_[q] + EPS); return float((s_ - ndimage.uniform_filter1d(s_, 41)).max())
stv = [s_[2] for s_ in SY if "his voice rolls" in s_[1] or "the wave: wind" in s_[1]]; tv = [tonal(x) for x in stv]; gl_ = I.glideover(69, 78, rng(4), .8); gf = [domf(gl_, F(1) * 30 * q, .1, 300, 1500) for q in (1, 8, 15, 21)]
chk("HIS VOICE is wind and drums, no voice, no roar (no pitch or formant sticks out of it over 250 Hz: < 7 dB); the orca's sliding overtone climbs once, evenly, and stays under 1.2 kHz (no whistle, no cry)", max(tv) < 7 and all(b_ >= a_ * .995 for a_, b_ in zip(gf, gf[1:])) and max(gf) < 1200, f"{np.round(tv, 1).tolist()} dB; {np.round(gf).tolist()} Hz")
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
KNOWN = {k_: notes(s) for k_, s in {
     "The Magnificent Seven": "67 72 72 72 74 76 72 74 72 70 67", "The Magnificent Seven, 2nd": "72 77 77 79 81 79 77 74 72", "Bonanza": "67 72 67 72 76 74 72 74 72 69 67", "Bonanza, 2nd": "60 65 65 65 65 69 72 70 67 70 69", "Once Upon a Time in the West": "67 76 74 72 71 72 74 67 72 71 69 71 72", "Once Upon a Time, 2nd": "62 71 69 67 66 67 69 64 67 66 64", "Man with the Harmonica": "76 75 72 75 76 75 72 71 72", "The Good the Bad and the Ugly, long": "69 74 69 74 69 65 67 62 69 74 69 74 69 65 67 60", "Ecstasy of Gold": "69 72 71 69 71 67 69 64 69 72 71 69 74 72 71", "A Fistful of Dollars": "69 74 76 77 76 74 72 74 69 67 69", "For a Few Dollars More": "62 69 62 67 65 64 62 60 62", "High Noon": "67 72 72 72 71 69 67 64 67 72 74 76", "Rawhide": "69 69 69 69 72 69 67 64 69 69 69 72 74", "William Tell gallop, 2nd": "72 72 72 72 77 79 81 72 72 72 77 81 79 76 72", "Red River Valley": "62 67 71 71 69 67 69 67 64 67 62 67 71 67 71 74 72 71 69", "Home on the Range": "62 62 67 69 71 67 66 64 72 72 72 71 72 74 67 67 67 66 67 69", "Shenandoah": "60 65 65 65 67 69 70 74 72 77 76 74 72", "Yellow Rose of Texas": "74 72 71 74 74 74 76 71 74 72 71 69", "Hoedown (Bonaparte's Retreat)": "74 76 78 74 78 74 78 74 76 78 74 71 69", "Comin' round the Mountain": "62 64 67 67 67 67 64 62 59 62 67",
    "(own film) Papercut showdown": "62 69 67 70 65 64 69 74 72 75 69 70 67 61 62", "(own film) Papercut march": "62 65 61 64 58 57 62 67 65", "(own film) Papercut neat": "69 76 73 78 71 74 80 76 81 73 78 71", "(own film) Cliff almost": "66 74 76 78 76 83 81 78 79 76 73", "(own film) Cliff chords": "38 43 35 40 42 33", "(own film) Cliff neat": "74 78 81 76 79 83 78 81 85 83 79 76", "(own film) Cliff sneak": "69 73 71 76 74 71 67 73", "(own film) Umm speech": "72 81 79 77 82 79 81 74 76 79 84 81 77 86 82 79 76 77", "(own film) Umm neat": "77 84 79 81 86 82 74 84 79 88 81 77 82 72 76", "(own film) Button cross": "72 69 77 76 72 67 70 79 76 70 79 77 74 81 72 65", "(own film) Button hamster": "74 82 77 75 67 72 79 70",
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
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("You", "SHOUTING!", "UP!", "effect!", "LOUDER", "BOATS", "WHALE!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
