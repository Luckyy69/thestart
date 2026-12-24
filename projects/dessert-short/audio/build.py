# Sound for "Dessert" (YOU ALWAYS HAVE ROOM FOR DESSERT), Bean Stories: 852 frames @ 30 fps, 1363200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no animal sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and the map of beats).
# Times AND PLACES come LIVE from the picture on every build: `node out/dessert/cues.mjs` (beats, events, cuts ...) + moves.mjs (blinks, heads, crates, plates, and the screen x of everything) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85); what moves, moves. It still works in mono (checked).
# THE STORY IN SOUND
#   A POSH NIGHT TRAIN: a salon-swing band that rides on the rails; the wheels click on its beats. PLATES = porcelain. THE CARRIAGE = dry oak and iron (single ticks, no bass in it: checked). THE BADGER = always the same one dry note.
#   FULL! = everything slows down and sinks, the plates slide, the carriage creaks over.   THE CRUMB = one absurdly dramatic low note.   DESSERT! = the doors fly open, a huge golden chord with harp runs; the whistle pipes of the train play it too.   ROOM! = a springy pop, double energy.
#   WEIRD PART = out of the tunnel into wide low warm light.   THE WAREHOUSE = dull crates.   BORED! = the same four notes again and again, slower and duller.   THE STUDY = one dull knock four times; four new instruments; the towers of plates are a rising scale: the bored one stops after ten steps.
#   EVERY NEW TASTE = four short, completely different colours.   RESET = a button as big as a mattress; the gauge whirls down; the music starts afresh.   something NEW! = THE BIGGEST MOMENT: the tablecloth flies, the band changes key.
#   THE LAST LAUGH = creak, tilt, a long pause with only the rails, the badger's note, tiny squeaky-clean wheels, one small "ding"; the golden chord in miniature leads into frame 0.
#   NOTHING HERE MAY SOUND LIKE A BODY: no noise that is low and rough, no bubbles, nothing wet; the tiers of the cake go "pf" (a cushion) with a harp note.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/dessert-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/dessert/cues.mjs")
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
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "i", "x", "to", "row", "colour", "word", "button") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "hook", "car", "dessert", "tunnel", "inside", "study", "control", "second", "fresh", "ending", "laugh"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs", "button") else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/dessert-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (852, 1363200, 64, 48000)
R = np.random.default_rng(20281224); r_ = lambda: rng(int(R.integers(1 << 30)))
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
B_ = lambda k: BT[k]; PLATE, GROAN, CRUMB, TREMBLE, CAKE, EYES, SUCK, ROOM, BURST, FULL, BORED, BARA, SIXTY_, SIXTY, RESET, SECOND, FOLDS, WANTS, FLIP, FLIPE, BUB, TELL, OFF, LAUGH, BLINK, CHEESE, DING, WETE, LIGHTS, BACK = (BT[k] for k in
    ("plate", "groan", "crumbStop", "tremble", "cakeStop", "eyes", "suck", "room", "burst", "full", "bored", "barA", "sixty", "barB", "reset", "second", "no2", "wants", "flip", "flipEnd", "bubble", "tell", "labelsOff", "laugh", "blink", "cheese", "cheeseStop", "wet", "lights", "back"))
EV, CUTS, XS, TRAVEL = C["events"], C["cuts"], MV["xs"], []; SH = {q["id"]: q["a"] for q in C["shots"]}; ev = lambda i: [q["f"] % TOTAL for q in EV if q["id"] == i]; DOORS = ev("DOORS")[0]; ENDF = SH[20]
BIG = [PLATE, CRUMB, DOORS, CAKE, ROOM, SIXTY, RESET, FLIP]      # the big blows
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [LAUGH, BLINK - 2.5]                          # nothing rings on into the pause of the last laugh
WET = make_ir(.55, 611, hf=1.5); HALL = make_ir(2.2, 623, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values()); RAILS = score.clacks(BT, C["shots"])

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .5 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def air(d, lo, hi, a=.3): t = tt(d); return fades(bp(colored(len(t), r_(), .4), lo, hi, 1) * np.interp(t / d, [0, a, 1], [.55, 1, 0]) ** 1.3, .004, .03)
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
gold = lambda sd, frames, dens: keep(G.crystals, sd, F(frames), np.asarray(dens, float), 60)
def roll(d, m0, m1, g=1.0): t = tt(d); u = t / d; return fades(nrm(bp(colored(len(t), r_(), .8), 160, 900, 1)) * np.interp(u, [0, .1, .85, 1], [.2, 1, .8, 0]) + g * .5 * np.sin(phase(I.m2f(m0 + (m1 - m0) * u))) * np.interp(u, [0, .2, .9, 1], [0, 1, 1, 0]), .004, .02)      # a trolley on soft rubber wheels
BADGER = lambda d=.45: add(nrm(I.woodblock(62, rng(45), .16)), .8 * nrm(I.marimba(50, rng(46), d)) * np.exp(-tt(d) / .11), .4 * nrm(I.pizz(50, rng(47), .3)))      # THE BADGER'S NOTE: always the same, short, dry, unimpressed
cut_ = lambda q: sum(c <= q for c in CUTS)
# ---- THE HOOK: the last plate falls through the seam and lands on the tower; the carriage leans over
S(nrm(slide(98, 81, F(TOTAL - BACK + PLATE) * .97, .10, 1.4)) * np.linspace(.35, 1, ns(F(TOTAL - BACK + PLATE) * .97)), BACK, .20, .5, "the last plate falls: wheee", "start")
S(add(1.8 * THUMP(150, 48, .45, .11), .7 * nrm(G.porcelain(r_(), .62, .5)), .55 * nrm(G.porcelain(r_(), 1.0, .4)), .6 * nrm(I.taiko(r_(), 40)), at(.35 * nrm(G.porcelain(r_(), 1.21, .3)), .02)), PLATE, 1.05, .35, "THE LAST PLATE lands on the tower: KLANK"); echo(nrm(G.porcelain(r_(), .7)), PLATE, .16)
S(add(nrm(G.porcelain(r_(), 1.12)), .6 * nrm(G.porcelain(r_(), .8, .3, .5))), PLATE + 4.5, .30, .5, "the tower rattles: klink"); S(nrm(G.porcelain(r_(), 1.33)), PLATE + 9, .22, .5, "")
S(G.creak(r_(), F(14), .8, (15, 27)), PLATE + 1, .34, -.45, "the carriage leans over: krrk (oak and iron)", "start")
S(add(THUMP(150, 58, .35, .08), .8 * nrm(G.creak(r_(), F(11), .62, (12, 20), .8)), .5 * nrm(I.woodblock(60, r_()))), GROAN, .50, -.3, "FULL!: it sinks another inch: dunk, krrk")
for k, (q, m) in enumerate(((3, 1.25), (6, 1.12), (9.5, 1.0), (13.5, .87))): S(nrm(G.porcelain(r_(), m)), GROAN + q, .24, .5 - .3 * k, "the plates slide to the heavy side: klink, klink ..." if k == 0 else "")
# ---- outside: the carriage hangs
S(add(.9 * nrm(G.clack(r_(), .7)), .7 * THUMP(135, 50, .4, .09), .5 * nrm(G.creak(r_(), F(9), .7, (14, 22), 1.0))), SH[2], .52, -.45, "outside: the heavy end hangs down: DUNK, iron"); S(add(nrm(G.clack(r_(), .85)), .4 * nrm(G.creak(r_(), F(5), .9, (15, 24), .9))), SH[2] + 9, .30, -.45, "")
# ---- the events of the picture, by name
ncr, npie, ndish, ntaste, ntier, nslide = 0, 0, 0, 0, 0, 0
def dish(k, m, d=.5): return (lambda: I.mutebrass(m, r_(), d), lambda: I.vibes(m, r_(), max(d, .7)), lambda: I.reed(m, r_(), d), lambda: add(nrm(I.harp(m, r_(), .9)), .5 * nrm(I.glock(m + 12, r_(), .6))))[k]()      # THE FOUR COURSES: muted brass, vibraphone, reed organ, harp
def taste(k):                                        # THE FOUR TASTES: four colours that have nothing in common
    y = np.zeros(ns((.30, .30, .30, .52)[k]) + ns(.3))
    if k == 0: [G.put(y, g * nrm(I.brass(m, r_(), .10 if j < 2 else .2, 1.5)), F(1.5 * j)) for j, (m, g) in enumerate(((64, .8), (65, .8), (68, 1)))]; [G.put(y, .8 * nrm(I.brass(m, r_(), .2, 1.4)), F(3)) for m in (56, 61)]; [G.put(y, .5 * nrm(I.march_snare(r_())), F(q)) for q in (0, 1.5, 3)]      # RED: hot: a brass band with a snare
    if k == 1: [G.put(y, g * nrm(I.panflute(m, r_(), .12 if j < 3 else .2)), F(1.4 * j)) for j, (m, g) in enumerate(((79, .8), (83, .8), (86, .9), (91, 1)))]; [G.put(y, .6 * nrm(I.woodblock(84 + 3 * j, r_())), F(1.4 * j)) for j in range(4)]                                                                        # GREEN: fresh: bamboo
    if k == 2: [G.put(y, g * nrm(I.celesta(m, r_(), .5)), F(1.5 * j)) for j, (m, g) in enumerate(((97, 1), (93, .8), (89, .8), (87, .9)))]; G.put(y, .5 * nrm(I.glass(85, r_(), .25, .02)), 0); G.put(y, .3 * nrm(I.triangle(r_(), .4)), 0)                                                                                   # BLUE: ice: glass bells that fall
    if k == 3: [G.put(y, g * nrm(I.pan_(m, r_(), .5)), F(1.6 * j)) for j, (m, g) in enumerate(((66, .8), (69, .8), (74, .9), (78, .9), (81, 1)))]; [G.put(y, .5 * nrm(I.banjo(m, r_())), F(1.6 * j + .8)) for j, m in enumerate((74, 78, 81, 86))]; [G.put(y, .3 * nrm(I.shaker(r_())), F(1.6 * j)) for j in range(6)]        # YELLOW: sun: a steel pan and a banjo
    return fades(y, .0008, .08)
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i in ("LASTPLATE", "SIXTY", "BOUNCE"): continue      # (played by name above or below)
    elif i == "crumb":                                # an absurdly dramatic low note: a struck piano string, basses, a kettledrum, a dark gong: one steady pitch
        m, d = 31, F(BT["warm"] - f) * .97; t = tt(d); x = add(nrm(I.pluck(I.m2f(m), .9, r_(), d, .5, .11)), .9 * nrm(I.section(m + 12, r_(), d - .04, .02, .06, .7)), .8 * nrm(I.section(m, r_(), d - .04, .02, .05, .9)), .7 * nrm(I.horn(m + 12, r_(), d, .8)), .35 * nrm(I.horn(m + 19, r_(), d, .8)), .8 * nrm(I.timp(m + 12, r_(), d)), .35 * nrm(G.gong(d)))
        S(fades(x * np.interp(t, [0, .03, d], [1, 1, .3])[:len(x)], .001, .12), f, 1.05, 0, "THE CRUMB: one absurdly dramatic low note: DOOOM"); S(add(nrm(I.woodblock(88, r_())), .5 * nrm(ting(100, .3))), f, .20, px("crumb", f), "it stops in front of him: tk"); echo(nrm(I.timp(m + 12, r_(), .5)), f, .14, .45)
    elif i == "DOORS":
        for p in (-.8, .8): S(add(1.0 * THUMP(140, 44, .5, .11), .8 * nrm(G.block(r_(), -7)), .4 * nrm(G.clack(r_(), .9)), .5 * nrm(I.taiko(r_(), 41))), f, .62, p, "DESSERT!: both doors fly open: BAMM" if p < 0 else "")
        echo(nrm(G.block(r_(), -7)), f, .16, .8); S(gold(701, SH[6] - f - 2, (1, .8, .6, .9, 1, .7, .4)), f, .20, 0, "golden light pours in", "start")
    elif i == "CAKE":
        S(add(1.2 * THUMP(130, 42, .55, .13), .8 * nrm(I.taiko(r_(), 37, .9)), .22 * nrm(G.gong(1.0)), .5 * nrm(ting(89, .8))), f, .95, 0, "THE DESSERT stands there: DUMM"); y = np.zeros(ns(F(11))); [G.put(y, (.95 ** k) * nrm(I.vibes(m, r_(), .25)), .055 * k * (1 + .06 * k)) for k, m in enumerate((77, 80, 78, 80, 78, 79))]; S(y, f + 2, .16, 0, "its layers nod", "start")
    elif i == "ROOM":
        S(add(nrm(G.boing(r_(), .5, 65, 12)), 1.6 * THUMP(165, 58, .35, .08), .7 * nrm(bloop(260, 1050, .16, .05)), .5 * nrm(I.pizz(70, r_(), .3)), .5 * nrm(G.puff(r_()))), f, 1.35, 0, "ROOM!: a springy POP: he is slim again"); [S(G.puff(r_(), 1.2 + .2 * k), f + 2 + 1.7 * k, .16, p, "flat puffs of air" if k == 0 else "") for k, p in enumerate((-.6, .6))]
    elif i == "TUNNELOUT":
        woosh(f, f - 6, f + 9, .42, 260, 3000, .2, "out of the tunnel: WHOOSH"); S(add(nrm(I.taiko(r_(), 37, .9)), .8 * THUMP(125, 45, .5, .12), .6 * nrm(I.glass(80, r_(), .5, .03)), .5 * nrm(I.harp(64, r_()))), f, .55, 0, "the giant low sun")
    elif i == "crate": pass                           # (every crate is played below)
    elif i == "FULL": S(add(nrm(G.crate(r_(), .72)), .7 * THUMP(130, 46, .4, .10), .6 * nrm(I.marimba(52, r_(), .5)), .45 * nrm(I.woodblock(64, r_())), .4 * at(nrm(I.vibes(64, r_(), .6, .3)), .01)), f, .62, 0, "the gauge says FULL: DUNK")
    elif i == "BORED": S(add(1.0 * THUMP(135, 46, .45, .11), .8 * nrm(lp(I.taiko(r_(), 38, .7), 700)), .7 * nrm(I.bend(55 - 5 * np.linspace(0, 1, ns(.42)) ** 1.4, r_(), "clar")) * np.exp(-tt(.42) / .20), .5 * nrm(lp(I.vibes(58, r_(), .5, 1), 900))), f, .52, 0, "BORED!: a dull, tired DUMM")
    elif i == "slide": pass
    elif i == "samepie": S(add(nrm(G.block(rng(5), -9)), .7 * nrm(I.marimba(48, rng(6), .3)), .4 * nrm(G.porcelain(rng(7), .7, .2, .8))), f, .34, scr(MV["pies"][min(npie, 3)]["x"]), f"the same pie, number {npie + 1}: tok"); npie += 1
    elif i == "newdish":
        k = min(ndish, 3); ndish += 1; ms = ((70, 74, 77), (74, 77, 82), (77, 82, 86), (82, 86, 89))[k]; y = np.zeros(ns(.9)); [G.put(y, (.8, .85, 1)[j] * nrm(dish(k, m, .12 if j < 2 else .22)), .045 * j) for j, m in enumerate(ms)]
        S(add(nrm(y), .7 * nrm(G.porcelain(r_(), 1.0 + .1 * k, .3)), .6 * THUMP(170, 70, .2, .04)), f, .42, scr(MV["dishes"][k]["x"]), f"course {k + 1}: a new instrument: " + ("muted brass", "vibraphone", "reed organ", "harp")[k])
    elif i == "barAstops": S(add(nrm(G.block(r_(), -10)), .8 * THUMP(150, 58, .25, .06), .6 * nrm(I.marimba(46, r_(), .3))), f, .40, scr(MV["bars"][0][-1]["x"]), "the bored tower stops: dunk")
    elif i == "TASTE":
        k = min(ntaste, 3); ntaste += 1; S(taste(k), f, .50, (-.2, .2, -.2, .2)[k], ("RED: a hot brass band", "GREEN: fresh bamboo", "BLUE: glass bells", "YELLOW: a sunny steel pan")[k]); S(THUMP(160, 60, .22, .05), f, .22, 0, "")
        moving(air(F(9), 500, 3600, .45), f - 4, np.linspace(-.8, .8, 9), .15, "a taste thunders past the window")
    elif i == "RESET":
        S(add(1.4 * nrm(G.softbutton(r_())), .45 * nrm(I.taiko(r_(), 36, .8, .4)), .35 * nrm(I.marimba(43, r_(), .5))), f, .62, 0, "RESET: a button as big as a mattress: FUMP"); echo(nrm(lp(G.softbutton(r_()), 600)), f, .16, .6)
        d = F(C["words"]["button"] - f - 2.6); t = tt(d); u = t / d; y = .35 * nrm(slide(91, 55, d, .1, .8)) * (1 - .5 * u); t0 = 0.0      # the gauge whirls down: a little ratchet that runs out
        while t0 < d - .02: v0 = t0 / d; G.put(y, (1 - .4 * v0) * nrm(add(nrm(I.vibes(91 - 36 * v0, r_(), .14)), .5 * nrm(G.gear(r_(), 1.3 - .7 * v0)))), t0); t0 += .026 + .040 * v0
        S(y, f + 2, .26, .3, "the gauge whirls down: trrrrrr", "start")
    elif i == "secondstomach": S(add(nrm(G.crate(r_(), 1.0)), .7 * THUMP(145, 52, .35, .08), .4 * nrm(I.woodblock(65, r_()))), f, .60, px("bean", f) - .5, "a second stomach? a crate lands: DONK")
    elif i == "folds": S(add(*(at(nrm(G.block(r_(), 3 - 2 * j, .5)), .035 * j) for j in range(4))), f, .42, -.45, "its walls fall open: tok-tok-tok-tok"); S(add(nrm(G.tock(r_(), 330, .2)), .6 * nrm(I.marimba(57, r_(), .5))), f + 5, .28, -.45, "empty: tonk")
    elif i == "NEW":
        S(add(1.5 * THUMP(150, 48, .5, .12), .30 * nrm(lp(G.gong(), 400)), 1.0 * nrm(lp(I.taiko(r_(), 41, .9), 500)), .22 * nrm(ting(97, .6)), .15 * nrm(G.porcelain(r_(), .8))), f, .75, 0, "NEW!: THE WHOLE TABLE IS LAID AFRESH: BAMMM"); echo(nrm(lp(G.gong(.5), 500)), f, .22, .9)
        a = C["fresh"]["clothFlip"][0]; e_ = C["fresh"]["clothFlip"][1]; moving(G.cloth(r_(), F(e_ - a)), a, np.linspace(.8, -.8, 9), .34, "the tablecloth flies from right to left: FRRRUPP")
        for k in range(5): S(add(nrm(G.porcelain(r_(), .8 + .13 * k)), .5 * nrm(I.glock((85, 87, 89, 92, 94)[k], r_(), .4))), f + 2.2 + 1.7 * k, .5, .7 - .35 * k, "new dishes pop up: plink, plink ..." if k == 0 else "")
    elif i == "happened": S(add(nrm(I.marimba(77, r_(), .3)), .5 * nrm(G.tok(r_(), 5)), .4 * nrm(bloop(300, 700, .12, .05))), f, .34, 0, "the bubble pops on 'happened'")
    elif i == "tier": k = min(ntier, 5); ntier += 1; S(add(nrm(G.puff(r_(), 1.1)), .9 * nrm(I.harp((92, 89, 85, 80, 77, 73)[k], r_(), .35)), .4 * THUMP(180, 90, .1, .025)), f, .34, px("cake", f - 1), f"tier {k + 1} is gone: pf")
    elif i == "CHEESE": S(add(nrm(I.glock(97, r_(), .8)), .30 * nrm(I.glock(104, r_(), .5))), f, .052, px("cheese", f), "a tiny square cheese: ding")
    elif i == "LIGHTS": S(add(nrm(I.woodblock(72, r_())), .8 * THUMP(150, 55, .3, .07), .7 * nrm(ting(92, .7))), f, .36, 0, "all the windows light up: klick, TING"); [S(add(nrm(G.gear(r_(), 1.2)), .5 * nrm(I.glock(m, r_(), .3))), f + 1.7 * (k + 1), .15, p, "window by window" if k == 0 else "") for k, (m, p) in enumerate(((97, .3), (101, .7)))]
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
# ---- the crumb slides over to him; the badger blinks
a, b_ = C["car"]["crumbSlides"]; n_ = ns(F(b_ - a)); y = np.zeros(n_); t0 = 0.0
while t0 < n_ / SR - .02: u = t0 * SR / n_; G.put(y, (.5 + .5 * u) * nrm(add(nrm(G.tok(r_(), 14 + 3 * u)), .5 * nrm(I.pizz(84 + 7 * u, r_(), .1)))), t0); t0 += .085 - .045 * u
moving(y + .10 * nrm(bp(colored(n_, r_(), .3), 2200, 5200, 1)) * np.linspace(.2, 1, n_), a, [px("crumb", f) if XS["crumb"][f] is not None else .85 for f in range(a, b_ + 1)], .15, "one single crumb slides over the table: tktktktk")
for f in MV["badger"]: S(BADGER(max(.1, F(min(4.5, CHEESE - f)) * .95) if f == BLINK else .45), f, .24 if f == BLINK else .75, px("badger", f), "the badger blinks: tok")
# ---- but then: warm light, the plates tremble, the latch
S(add(nrm(I.harp(68, r_(), .9)), .6 * nrm(I.glass(80, r_(), .3, .03)), .5 * nrm(I.celesta(80, r_(), .6))), SH[4], .26, 0, "warm light falls in"); a, b_ = C["car"]["platesTremble"]
S(keep(G.clinks, 71, F(b_ - a - 1), np.linspace(.35, 1, 6), 34), a, .26, .4, "all the plates tremble: klrrrr", "start"); S(add(nrm(G.clack(r_(), 1.2)), .6 * nrm(I.woodblock(70, r_()))), BT["doors"], .34, 0, "a latch: klack")
S(roll(F(CAKE - DOORS), 45, 41), DOORS, .16, 0, "the dessert glides in", "start")
# ---- suddenly ... there's ... ROOM!
f, e_ = C["dessert"]["eyesGrow"]; S(add(nrm(slide(80, 92, F(e_ - f), .06, .6)), .5 * nrm(I.glass(80, r_(), F(e_ - f), .04))[:ns(F(e_ - f))]), f, .17, 0, "his eyes grow: wiiing", "start")
f, e_ = C["dessert"]["suckIn"]; d = F(e_ - f) * .96; t = tt(d); S(add(nrm(slide(57, 81, d, .15, 1.6)) * (.3 + .7 * t / d) ** 1.5, .45 * nrm(bp(colored(len(t), r_(), .4), 700, 3600, 1)) * (t / d) ** 2), f, .24, 0, "he pulls himself in: fffip", "start")
# ---- the tunnel, the eyebrow
S(add(1.0 * THUMP(120, 44, .5, .12), .6 * nrm(lp(G.clack(r_(), .6), 900)), .5 * nrm(lp(I.taiko(r_(), 36, .7), 500))), SH[8], .50, 0, "into the tunnel: WHUMP"); S(add(nrm(I.pizz(75, r_(), .25)), .7 * nrm(I.woodblock(84, r_()))), C["tunnel"]["eyebrow"], .26, 0, "one eyebrow: plip")
# ---- the warehouse, the cinema
for k, q in enumerate(sorted(MV["crates"], key=lambda q: q["f"])): S(add(nrm(G.crate(r_(), 1.12 - .055 * k)), .5 * nrm(I.marimba(47 - k, r_(), .3))), q["f"], .46 if q["row"] == 1 else .38, scr(q["x"], .8), "crate on crate: dumpf" if k == 0 else f"crate {k + 1}")
for k, f in enumerate(q for q in MV["slides"] if q > C["inside"]["house"]): S(add(nrm(G.gear(rng(9), .75)), .7 * nrm(G.block(rng(10), -3, .4)), at(.6 * nrm(G.tok(rng(11), -4)), .045)), f, .26, 0, "the next slide, the same pie: ka-klick" if k == 0 else "ka-klick")
f = C["inside"]["house"]; S(add(nrm(I.woodblock(66, r_())), .7 * nrm(G.gear(r_(), .8)), .5 * THUMP(150, 60, .2, .05)), f, .30, 0, "the whole house: one floor up: klick")
# ---- the study: the towers of plates are a rising scale
for w in (0, 1):
    for k, q in enumerate(MV["bars"][w]):
        if w == 0: S(add(nrm(I.marimba(score.SCALE[k] - 12, r_(), .2)), .4 * nrm(G.porcelain(rng(7), .7, .15, .9))), q["f"], .17, scr(q["x"], 1), "the bored tower grows, all in one dull tone" if k == 0 else "")
        else: S(add(nrm(dish(min(k // 4, 3), score.SCALE[k], .10)), .5 * nrm(G.porcelain(r_(), .9 + .04 * k, .2))), q["f"], .24 + .008 * k, scr(q["x"], 1), "the varied tower: a new instrument every four plates" if k == 0 else "")
f = C["study"]["label"]; S(add(nrm(bloop(300, 760, .14, .05)), .6 * nrm(I.woodblock(77, r_()))), f, .24, -.35, "+60% pops up")
S(add(1.2 * THUMP(138, 44, .5, .11), .7 * nrm(I.taiko(r_(), 41, .9)), .7 * nrm(ting(score.SCALE[16] + 12, .9)), .5 * nrm(G.porcelain(r_(), .8, .4))), SIXTY, 1.45, .2, "SIXTY percent more: the tower shoots up to here: BAMM"); echo(nrm(I.taiko(r_(), 41)), SIXTY, .14, .5)
# ---- the control room: a cake falls
f, e_ = C["control"]["cakeFalls"]; S(nrm(slide(93, 62, F(e_ - f) * .96, .12, 1.6)) * np.linspace(.4, 1, ns(F(e_ - f) * .96)), f, .22, .3, "a cake falls onto it: wheeee", "start")
# ---- no second stomach; something
f, e_ = C["second"]["drops"]; S(nrm(slide(86, 64, F(e_ - f) * .95, .12, 1.6)), f, .17, -.45, "something falls: wheee", "start"); f = C["fresh"]["eyes"]; S(add(nrm(slide(82, 92, F(8), .06, .6)), .6 * nrm(I.harp(80, r_(), .6))), f, .18, 0, "his eyes grow again: wiiing", "start")
S(add(nrm(I.pizz(68, r_(), .3)), .5 * nrm(I.vibes(80, r_(), .5))), WANTS, .24, .2, "he has seen it: pling")
# ---- the outro
f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .6 * nrm(bloop(260, 520, .12, .04))), f, .30, 0, "the bubble opens: plop")
f = C["tellWin"][0]
S(add(nrm(I.marimba(84, r_(), .3)), .5 * nrm(G.tok(r_(), 9))), f, .28, 0, "TELL ME pops up"); S(add(nrm(G.flap(r_(), .08, 500, 2600)), .5 * nrm(G.tok(r_(), -2))), OFF, .20, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tok(r_(), 6), f, .16, 0, "the chevron bounces")
# ---- THE LAST LAUGH: creak, tilt, silence ... tok ... squeak, squeak, squeak ... ding
S(add(.8 * THUMP(140, 50, .35, .08), nrm(G.creak(r_(), F(5.0), .72, (15, 25), .9)), .4 * nrm(I.woodblock(58, r_()))), LAUGH, .55, -.4, "heavier than ever: dunk, krrrrk")
sq = [q for q in np.arange(CHEESE, DING - .8, 1.9)]
for k, f in enumerate(sq): S(add(nrm(G.squeak(r_(), 100 + (k % 2) * 2)), .22 * nrm(G.gear(r_(), 1.6))), f, .072, px("cheese", f), "a tiny trolley: squeak" if k == 0 else "squeak", "start")
f = WETE; S(add(nrm(slide(84, 96, F(8), .05, .6)), .7 * nrm(I.glass(84, r_(), F(8), .04))[:ns(F(8))]), f + .6, .038, 0, "his eyes grow, huge and wet: wiiing", "start")
S(add(1.0 * nrm(G.clack(r_(), .7)), .9 * THUMP(140, 48, .4, .09), .6 * nrm(G.spring(r_(), 62, .2, 6))), ev("BOUNCE")[0], .34, 0, "the whole carriage bounces: ba-DUNK")
# ---- people hop and land, heads turn, eyes blink
IN_ = lambda f: FLIP < f < ENDF                      # (inside the full theme a hop is a bright, small sound: it stands out without weight)
GLORY = lambda: add(nrm(I.tamb(r_())), .7 * nrm(I.woodblock(98, r_())), .5 * nrm(hp(I.march_snare(r_()), 2500)))
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(nrm(I.pizz(65, r_(), .2)), .5 * nrm(G.flap(r_(), .08, 600, 3000))) if not IN_(f) else GLORY(), f, .24 if not IN_(f) else 1.2, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))) if not IN_(z) else GLORY(), z, (.30 if not IN_(z) else 1.3) * (1.6 if SH[14] < z < SH[15] or SH[7] < z < SH[8] else 1) + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = [q for q in MV["heads"] if not (LAUGH <= q["f"] < SH[22] or FLIP < q["f"] < ENDF or q["who"] == "mini" and q["f"] < SH[16] or SH[5] <= q["f"] < SH[6] or SUCK <= q["f"] < ROOM)]      # (not in the big theme, not under the golden chord, not over the four tastes, and never in the pause)
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900))), f, .19, float(np.clip(px(w, f) + .5 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (SH[6] < f < SH[9] or SH[11] < f < SH[13] or SH[17] < f < SH[19]) and not taken(f, 2.5) and not any(0 <= f - c <= 4 for c in CUTS): S(pip(1500), f, .13, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- soft air on the cuts that have no sound of their own
QUIETC = [c for c in CUTS if c == LAUGH and taken(c)]; own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if a in QUIETC or min(abs(a - x) for x in own_) <= 1: continue
    if a in (SH[11], SH[15], SH[16]): S(add(nrm(G.block(r_(), -2)), .6 * nrm(G.flap(r_(), .1, 500, 2600))), a, .30, 0, f"cut {a}: a door")
    else: woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}")
    nc += 1

# ============================ AMBIENCE, ROOMS AND THE RAILS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.05), mode="wrap"); isin = lambda *k_: np.array([1.0 if p in k_ else 0.0 for p in place])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
swayw = np.stack([.75 + .25 * np.sin(TAU * 16 * TIME * SR / N + q) for q in (0, .7)])      # the carriage sways sixteen times in the whole film, a whole number: it closes over the loop
tun = np.zeros(TOTAL); tun[SH[8]:BURST] = 1.0
amb = (noise2(1.1, 70, 420, .0065) + noise2(.8, 500, 2400, .0022)) * swayw * sm(isin("car", "aisle")) + (noise2(1.0, 90, 700, .010) + noise2(.6, 1000, 4000, .0035)) * swayw * sm(isin("out")) + noise2(1.0, 60, 500, .0030) + noise2(1.0, 80, 500, .0070) * sm(isin("inner")) + (noise2(1.0, 100, 900, .0055) + noise2(.8, 900, 3000, .0016)) * sm(isin("lab", "ctrl")) + (noise2(1.0, 90, 900, .030) + noise2(.7, 900, 3200, .008)) * sm(tun)
rail = bus(); RG = 10 ** (float(os.environ.get("RAILS", 0)) / 20)
for k, (f, g_r) in enumerate(RAILS): P(rail, nrm(G.clack(rng(300 + k % 8), 1.0 if k % 2 == 0 else 1.12)), F(f), .125 * RG * g_r, -.12 if k % 4 < 2 else .12)
amb = amb + rail


# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02); return float(np.percentile(L, 80))
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 8)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("full!", "DESSERT!", "ROOM!", "BORED!", "SIXTY", "RESET", "NEW!")]] += 1.0; wr[next(i for i, w in enumerate(words) if w["w"] == "NEW!")] += 1.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITS = [PLATE, DOORS, ROOM, SIXTY, RESET, FLIP]; HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((PLATE, 3), (DOORS, 0), (ROOM, 2), (WE["room"] + 1, 4), (RESET, 0), (SIXTY, 2), (FLIP, 0))])      # the blow is the star: the band steps back for it
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (SH[8] - .5, 1), (SH[8], 1.6), (BURST, 1.6), (BURST + 2, 1), (LAUGH - .5, 1), (LAUGH, .3), (LAUGH + 6, 0), (LIGHTS - .5, 0), (LIGHTS, 1), (TOTAL, 1)])      # the pause of the last laugh is dry; the tunnel is not
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != FLIP else [-.03, -.008, .20, .30], ([0, 4.5, 4.5, 0] if f == RESET else [0, 8, 8, 0]) if f != FLIP else [0, 12, 12, 0]))
for f, w_ in ((CAKE, .06), (BORED, .06), (CRUMB, .16)): HK = np.maximum(HK, np.interp(TIME - F(f), [-.02, -.006, w_, w_ + .04], [0, 7, 7, 0]))      # the dessert, BORED!, the crumb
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
CHORDS = [FLIP + q * (ENDF - FLIP) / 2 for q in (1, 1.67)]      # (the big chords inside the full theme count as the next blow)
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
WIN12 = 8; DBG = []
def peakof(B, how=0):                                       # the loudest 8 frames of the music: NEW!, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[FLIP - 5:ENDF] = True; DBG.append([(int(q), round(float(w[q]), 1)) for q in np.argsort(-np.where(ins, -99, w))[:14]]); return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, w, -99))), int(np.argmax(np.where(ins, -99, w)))
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in ((PLATE, 10.6), (DOORS, 11.0), (ROOM, 10.6), (SIXTY, 10.2), (RESET, 10.8))}      # the big blows find their size too: so many dB over the median of the bed (NEW! has no such ceiling: it stays the biggest)
    twin = lambda k: [j for j in range(len(SY)) if SY[j][0] == SY[k][0] and abs(G0[j] - G0[k]) < 1e-9]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for _ in range(2): make_bed()                     # (warm up SLK)
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < (floor if not FLIP < f < ENDF else 2.3)]
        sc = (len([1 for a_, _ in low if a_ < 2]), -min(a_ for a_, *_ in aud))
        l3_ = np.array([rms(B[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); off = {k: d_ - (l3_[max(0, SY[k][0] - 1):SY[k][0] + 3].max() - np.median(l3_)) for k, d_ in BLOW.items()}; offb = any(abs(q) > .7 for q in off.values()) and it < 14; sc = (sc[0] + sum(q > 1.3 for q in off.values()) + sum(q < -1.3 for q in off.values()), sc[1])
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low and not offb or done: break
        if it == steps - 2 or (stale >= 5 and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min((aim if not FLIP < f < ENDF else 2.9) - a_, 4); same_f = [j for j in range(len(SY)) if abs(cd(SY[j][0], f)) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 1 if FLIP <= f < ENDF else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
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
tot = mus * g_; mub = MUSB * g_; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3, dry3 = L3(mx), L3(b1), L3(DRYSFX); top = lambda x, f: float(x[max(0, int(f) - 1):int(f) + 3].max())
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the last plate", PLATE), ("DESSERT!", DOORS), ("ROOM!", ROOM), ("SIXTY", SIXTY), ("RESET", RESET), ("NEW!", FLIP))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()))
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(any(-3 <= t_ - q <= 14 for q in BIG) or FLIP <= t_ < ENDF for t_ in t3), f"frames {sorted(t3.tolist())}")
km_ = momentary(np.concatenate([mx, mx[:, :ns(.4)]], 1), 1 / 30); mo_ = km_[:TOTAL - 12]; m_in, m_out = mo_[FLIP - 6:ENDF - 6].max(), np.delete(mo_, np.arange(FLIP - 12, ENDF)).max(); chk("NEW! is the biggest blow of the film (bed), and with the voice it is within 2 LU of the loudest shouted word", bl["NEW!"] >= max(bl.values()) and m_in > m_out - 2, f"bed {bl['NEW!']:.1f} vs {max(q for k_, q in bl.items() if k_ != 'NEW!'):.1f} dB; mix {m_in:.1f} vs {m_out:.1f} LUFS")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def low_db(x, fc): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[f_ < fc].sum() / z.sum() + EPS))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in (("the badger blinks", "badger"), ("a tiny square cheese", "cheese"), ("a tiny trolley", "cheese"), ("it stops in front", "crumb"), ("lady ", "lady"), ("gent ", "gent"), ("r1 hops", "r1"), ("r0 hops", "r0"), ("tier 1", "cake")) if t_ in nm), None)
    sx_ = XS[w][int(round(f)) % TOTAL] if w else {**{f"the same pie, number {k + 1}": q["x"] for k, q in enumerate(MV["pies"])}, "course 1": MV["dishes"][0]["x"], "course 4": MV["dishes"][3]["x"], "the varied tower": MV["bars"][1][0]["x"]}.get(nm.split(":")[0].split(" grows")[0]) if nm else None
    if sx_ is None or abs(sx_) < .1 or "looks" in nm: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 10 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- the scenes
ra = [(a_, (b_ - a_) / n_) for a_, b_, n_, _ in score.rails(BT, C["shots"])]; bt_ = {round(a_): q for a_, q in ra}; sg = [I.m2f(77), 0]
chk("FULL!: the beat of the rails and the band slows down (>= 1.6 x as long as in the first bar) and the music sinks (its middle frequency falls)", bt_[GROAN] >= 1.6 * bt_[PLATE] and cenf(mus, GROAN, SH[2]) < .85 * cenf(mus, PLATE, GROAN), f"beat {bt_[PLATE]:.1f} -> {bt_[GROAN]:.1f} frames; {cenf(mus, PLATE, GROAN):.0f} -> {cenf(mus, GROAN, SH[2]):.0f} Hz")
dm = name_("absurdly dramatic low note")[0]; fd = domf(dm[2], 1, .3, 30, 3000); chk("the crumb: no music at all, then ONE low note (under 110 Hz, >= 10 dB over the bed just before it)", lvb(SH[3] + 1.5, SH[4] - 1, tot) < -55 and fd < 110 and top(b3, CRUMB) > np.median(b3[SH[3] + 3:CRUMB - 2]) + 10, f"music {lvb(SH[3] + 1.5, SH[4] - 1, tot):.0f} dB; {fd:.0f} Hz; {np.median(b3[SH[3] + 3:CRUMB - 2]):.1f} -> {top(b3, CRUMB):.1f} dB")
gch = chroma(DOORS, SH[6]); wd_ = float(np.corrcoef(*SC["gold"][:, ns(F(DOORS)):ns(F(SH[6]))])[0, 1]); g0, g1 = lvb(SH[4], DOORS - 1, tot), lvb(DOORS, SH[6], tot); chk("DESSERT!: a huge golden chord (D flat major nine: >= 90 % of its tones; >= 8 dB over the bars before it; wide)", float((gch[[1, 5, 8, 0, 3, 10]] ** 2).sum()) > .9 and g1 > g0 + 8 and wd_ < .92, f"{100 * float((gch[[1, 5, 8, 0, 3, 10]] ** 2).sum()):.0f} %, {g0:.1f} -> {g1:.1f} dB, likeness of the sides {wd_:.2f}")
r0, r1 = lvb(SH[6], SUCK, tot), lvb(ROOM, SH[8], tot); chk("ROOM!: the swing jumps back in with far more energy (>= 6 dB over the bars before) and a faster beat than anywhere before", r1 > r0 + 6 and bt_[ROOM] < min(q for a_, q in ra if PLATE < a_ < ROOM), f"{r0:.1f} -> {r1:.1f} dB; beat {bt_[ROOM]:.1f} frames")
cr_ = float(chroma(ROOM, SH[8]) @ chroma(BURST, SH[9])); chk("the weird part changes the harmony (pitch-class likeness to the swing < 0.5) and is lower (middle frequency of the music)", cr_ < .5 and cenf(mus, BURST + 1, SH[9]) < cenf(mus, ROOM, SH[8]), f"{cr_:.2f}; {cenf(mus, ROOM, SH[8]):.0f} -> {cenf(mus, BURST + 1, SH[9]):.0f} Hz")
PH_ = score.PHRASES; cin = SC["cinema"] + SC["bored"]; pcs_ = [[int(round(69 + 12 * np.log2(domf(cin.mean(0), a_ + i * s_ + .4, min(.12, F(s_)), 200, 600) / 440))) for i in range(4)] for a_, s_, _ in PH_]; ce_ = [1 - 10 ** (low_db(cin[:, ns(F(a_)):ns(F(a_ + 4 * s_))].mean(0), 450) / 10) for a_, s_, _ in PH_]
chk("BORED!: the same four notes five times (measured), every time slower and duller", all(q == score.BORED for q in pcs_) and all(b_ > 1.02 * a_ for a_, b_ in zip([q[1] for q in PH_], [q[1] for q in PH_][1:])) and all(b_ < a_ for a_, b_ in zip(ce_, ce_[1:])), f"{pcs_}; steps {np.round([q[1] for q in PH_], 1).tolist()} frames; {np.round(ce_, 2).tolist()} (share over 450 Hz)")
nb_ = [len(q) for q in MV["bars"]]; chk("SIXTY percent: sixteen plates against ten = exactly + 60 %, on one rising scale; the bored one stops after ten steps", nb_ == [10, 16] and all(np.diff(score.SCALE) > 0) and nb_[1] / nb_[0] == 1.6, nb_)
def sig(x): x = x[:ns(.4)]; f_, _, Z = signal.stft(x, SR, nperseg=2048, noverlap=1536); e = np.array([np.sqrt((np.abs(Z[(f_ >= lo) & (f_ < 1.26 * lo)]) ** 2).sum()) for lo in 100 * 1.26 ** np.arange(20)]); return e / np.linalg.norm(e)
fourt = [sig(name_(t_)[0][2]) for t_ in ("RED:", "GREEN:", "BLUE:", "YELLOW:")]; mt = max(float(fourt[i] @ fourt[j]) for i in range(4) for j in range(i)); chk("the four tastes are four different colours (likeness of their third-octave spectra <= 0.8, each pair)", mt <= .8, f"most alike {mt:.2f}")
fc_ = [sig(nrm(dish(k, 77, .3))) for k in range(4)]; mt = max(float(fc_[i] @ fc_[j]) for i in range(4) for j in range(i)); chk("the four courses are four instruments (on the same note: likeness < 0.99, middle frequencies differ)", mt < .99, f"most alike {mt:.3f}")
nm_ = lvb(RESET + .5, C["words"]["button"] - .5, tot); chk("RESET: no music at all until it starts afresh on 'button'", nm_ < -55 and lvb(C["words"]["button"], SH[17], tot) > -45, f"{nm_:.0f} dB, then {lvb(C['words']['button'], SH[17], tot):.1f} dB")
f0_, f1_ = chroma(SH[17], SH[18], SC["second"], 300), chroma(FLIP, SH[20], SC["master"], 300); ks_ = [float(np.roll(f0_, k) @ f1_) for k in range(12)]; chk("something NEW!: the band changes key (the same theme, three semitones up: best match of the pitch classes at +3 and not at 0)", int(np.argmax(ks_)) == score.NEWKEY and ks_[3] > ks_[0] + .1, f"+3: {ks_[3]:.2f}, unmoved: {ks_[0]:.2f}, best {int(np.argmax(ks_))}")
inn, outm, wi, wo = peakof(mub); chk("NEW! is the biggest musical moment of the mix (8-frame level of the music, >= 2 dB over all others)", inn >= outm + 2, f"frames {wi}-{wi + 8}: {inn:.1f} dB, next best elsewhere {outm:.1f} dB at {wo}")
print("  (loudest 8-frame places of the music elsewhere:", DBG[-1], ")")
ex = {k_: float(momentary(np.concatenate([np.zeros((2, SR // 2)), SC[k_], np.zeros((2, SR // 2))], 1)).max()) for k_ in SC}; chk("in the score NEW! is the biggest", max(ex, key=ex.get) == "master", {k_: round(q, 1) for k_, q in sorted(ex.items(), key=lambda q: -q[1])[:5]})
pz_ = [lvb(x, x + 1) for x in range(min(LAUGH + 7, BLINK - 2), BLINK - 1)]; nq = [s_[1] for s_ in SY if LAUGH < s_[0] < CHEESE - .5 and s_[1]]; bk = lvb(BLINK, BLINK + 2.5); chk("the last laugh: no music at all; the pause is only rails and air (bed between -52 and -28 dB), then ONE dry note (>= 6 dB over it)", lvb(LAUGH + 1, LIGHTS - 1, tot) < -55 and -52 < min(pz_) and max(pz_) < -28 and len(nq) == 1 and bk >= np.median(pz_) + 6, f"music {lvb(LAUGH + 1, LIGHTS - 1, tot):.0f} dB; pause {min(pz_):.1f} .. {max(pz_):.1f} dB, the note {bk:.1f} dB; {nq}")
dg = top(b3, DING); mn, gd = chroma(LIGHTS, BACK), lvb(LIGHTS, BACK, tot); chk("the cheese is SMALL (its ding >= 12 dB under the dessert), and the golden chord comes back in miniature (the same tones, likeness >= 0.8; quieter than the big one)", dg < bl["DESSERT!"] - 12 and float(mn @ gch) >= .8 and gd < g1 - 3, f"{dg:.1f} vs {bl['DESSERT!']:.1f} dB; likeness {float(mn @ gch):.2f}; {gd:.1f} vs {g1:.1f} dB")
wl4 = [lvb(f, f + 2, mx) for f in range(BACK, TOTAL - 1, 2)]; chk("it runs into frame 0 without a hole", min(wl4) > max(wl4) - 14, np.round(wl4, 1).tolist())
RB = rail * 10 ** (fine(curve_g(g)) / 20); ho_ = {}
for k_, (f, g_r) in enumerate(RAILS):
    if k_ % 2 or any(-1.5 < cd(f, s_[0]) < 3 for s_ in SY if s_[1]): continue      # (the two strong knocks of every beat, where no effect of the picture sits on them)
    i_ = (np.arange(ns(.045)) + ns(F(f))) % N; q_ = max(rms(bp(RB[:, i_], *w)) - rms(bp(B[:, i_] - RB[:, i_], *w)) for w in BANDS[1:5]); ho_.setdefault(next(k for k, s_ in SH.items() if s_ <= f % TOTAL < (SH.get(k + 1) or TOTAL)), []).append(q_)
rm_all = [q for w in ho_.values() for q in w]; chk("the rails run under the whole ride: at least half of the strong knocks of the wheels that no effect covers come through the bed (a click counts as heard from -3 dB in one octave band)", np.mean(np.array(rm_all) >= -3) >= .5, f"{100 * np.mean(np.array(rm_all) >= -3):.0f} % of {len(rm_all)}; median per picture " + str({k: round(float(np.median(q)), 1) for k, q in ho_.items()}))
# --- NOTHING SOUNDS LIKE A BODY: creaks are dry oak and iron (no bass, single ticks), the pf of the cake is a cushion (no bass), no low noise that glides
cr_ = [low_db(G.creak(rng(900 + k), .4, q_, (14, 26), .8), 350) for k, q_ in enumerate((.62, .72, .8, .9))]; pf = [low_db(G.puff(rng(910 + k), 1.1), 150) for k in range(4)]; sw = [low_db(G.squeak(rng(1), 100), 1500)]
chk("nothing like a body noise: creaks have nothing under 350 Hz (< -30 dB) and tick slower than 34 times a second; the pf has no bass (< -25 dB under 150 Hz); the tiny wheels are pure high tones (< -30 dB under 1.5 kHz)", max(cr_) < -30 and max(pf) < -25 and max(sw) < -30, f"{max(cr_):.0f}, {max(pf):.0f}, {max(sw):.0f} dB")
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS if a not in QUIETC} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS}
need |= {("badger", f) for f in MV["badger"]} | {("crate", q["f"]) for q in MV["crates"]} | {("pie", q["f"]) for q in MV["pies"]} | {("dish", q["f"]) for q in MV["dishes"]} | {("plate", q["f"]) for w in MV["bars"] for q in w} | {("slide", f) for f in MV["slides"] if f > C["inside"]["house"]} | {("tier", f) for f in C["ending"]["tierBites"]}
need |= {("house", C["inside"]["house"]), ("eyebrow", C["tunnel"]["eyebrow"]), ("suck in", C["dessert"]["suckIn"][0]), ("eyes", C["fresh"]["eyes"]), ("eyes", C["dessert"]["eyesGrow"][0]), ("cake falls", C["control"]["cakeFalls"][0]), ("crate falls", C["second"]["drops"][0]), ("cloth", C["fresh"]["clothFlip"][0]), ("tell", C["tellWin"][0]), ("+60%", C["study"]["label"]), ("plate falls", C["hook"]["plateFalls"][0]), ("cheese rolls", C["laugh"]["cheeseRolls"][0])}
need |= {("beat " + k_, BT[k_]) for k_ in BT if k_ not in ("endF", "crane", "craneEnd", "sixty", "tell", "bubble_")}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Left theme": "62 69 67 71 74 76 74 72 69 65 67", "(own film) Left weird": "63 68 66 61", "(own film) Left think": "50 53 52 56 55 49 50", "(own film) Left float": "79 86 84 78 83", "(own film) Left falls": "91 86 84 79 76 74 67 64 60", "(own film) Left waltz": "74 73 74 69 65", "(own film) Left study": "69 73 76 71 74 68 69 78 73 74 71 69",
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
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("NEW!", "RESET", "below!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, PLATE, GROAN, CRUMB, DOORS, CAKE, ROOM, BURST, C["inside"]["house"], FULL, BORED, SIXTY, RESET, C["words"]["button"], FLIP, *CUTS, TELL, LAUGH + 7, BLINK, CHEESE, DING, LIGHTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
