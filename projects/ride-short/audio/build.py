# Sound for "You are NOT sitting still!" (RideShort): 630 frames @ 30 fps, 1008000 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/ride/cues.mjs` (beats, events, cuts, named frames) + moves.mjs (blinks, heads, landings, the screen x of everybody, how far the room leans) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/ride-short/audio/build.py
# Everything is built on a CIRCULAR time line (629 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/ride-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/ride/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "drop", "speed", "earth", "race", "garden", "lands", "hair", "air", "ocean", "sofa", "row", "plaque", "count", "finish", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json"); global TICKS; TICKS = [(q["f"], q["miles"]) for q in c["count"].pop("ticks")]; [c[k].pop(q, None) for k, q in (("race", "panLeftRight"), ("lands", "PLACES"))]; c["frames"]["bend"] = m.pop("bend")      # (what is no frame number)
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "sq", "kick", "in", "who", "w", "id", "to", "pan", "row", "shown", "shot", "pattern", "end") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/ride-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (630, 1008000, 60, 48000)
R = np.random.default_rng(20261230); r_ = lambda: rng(int(R.integers(1 << 30)))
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
        if "bell" not in name and f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    assert len(x) and np.isfinite(x).all() and np.abs(x).max() > 0, f"empty or broken sound: {name} at {f}"
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how]); global R; R = np.random.default_rng(zlib.crc32(f"{name}{len(name)}".encode()))      # (the next sound depends only on its neighbour: something new elsewhere changes nothing here)
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
B_ = C["beats"]; b_ = lambda k: B_[k]
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; E_F = {q["id"]: q["f"] % TOTAL for q in EV}
TOP_ = E_F["FINISH"]
BLOWN = ("WALLLANDS", "FENCE", "SNAPBACK", "N388", "FINISH", "LAUREL")
BLOWS = dict(zip((E_F[k] for k in BLOWN), (11.0, 10.6, 9.8, 9.8, 13.0, 9.8)))      # the big moments: so many dB over the median of the bed; the finish is the biggest hit
BIG = [*BLOWS, 0, *(E_F[k] for k in ("SPEEDCAM", "MILES", "EARTH3", "OVERTAKE1", "OVERTAKE2", "CITY", "DESERT", "SNOW", "SEA", "HAIRFLIES", "COWFRINGE", "FORMATION", "FAST"))]; LAST_ = {0: 3, E_F["N388"]: SH[15] - E_F["N388"], E_F["SNAPBACK"]: 5}      # ... and what else may be loud
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [BT["calm"] + 1.5]                                            # dead calm: nothing rings on into it
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m)); mbx = lambda m, d=.4: nrm(I.mbox(m, r_(), d))
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h)); cg = lambda m, d=.6: nrm(I.cglass(m, r_(), d)); hop_ = lambda m=66, up=9, d=.2: nrm(G.hopper(r_(), m, up, d))
H = {k: C[k] for k in GROUPS}; MISS = []
glas = lambda ms, d=.8, w=1: add(*[w * cg(m, d) for m in ms]); air_ = lambda d=.3: nrm(lp(G.puff(r_(), .8, d), 1900)); horns = lambda ms, d=.35, br=.8: add(*[nrm(I.horn(m, r_(), d, br)) for m in ms]); timp = lambda m=45, d=.5: nrm(I.timp(m, r_(), d)); boom = lambda d=.9, f=43.6: nrm(G.boom(r_(), d, f)); hat = lambda k=1.0: nrm(G.felthat(r_(), k)); trm = lambda m, d, rate=15: nrm(I.trem(m, r_(), d, rate)); flut = lambda d, rate=13, lo=900, hi=3800: nrm(G.flutter(r_(), d, rate, lo, hi)); crate = lambda k=1.0: nrm(G.crate(r_(), k)); knock = lambda k=1.0: nrm(G.knock(r_(), k)); crk_ = lambda m, d, rate=(13, 24): nrm(G.tunedcreak(r_(), m, d, rate)); lamp_ = lambda k=1.0: nrm(G.lampclack(r_(), k)); rub_ = lambda d, lo=380, hi=1500: nrm(G.rub(r_(), d, lo, hi)); rattle = lambda d=.25: nrm(G.rattle(r_(), d)); grains = lambda n=12, s=.03, m=4: nrm(G.clicks(r_(), n, s, m))
be = lambda f: px("bean", f); co = lambda f: px("cow", f); ca = lambda f: px("cam", f); so_ = lambda f: px("sofa", f); dur = lambda a, b: max(F(b - a), .08)
# ---- THE COW WITH THE GOGGLES: always the same three deadpan notes (low, low, wrong) and one tiny clink of glass
CW = [add(nrm(I.clarinet(m, rng(701 + k), d)), .8 * nrm(I.pizz(m, rng(711 + k), .2)), .5 * nrm(I.woodblock(62 + (k == 2) * 6, rng(721 + k))), *([.5 * nrm(I.cglass(93, rng(731), .25))] if k == 2 else [])) for k, (m, d) in enumerate(zip(score.COWM, (.07, .07, .16)))]
cowlook = lambda n, a=0: next((q["f"] for q in MV["heads"] if q["who"] == "cow" and SH[n] + a <= q["f"] < SH.get(n + 1, TOTAL)), None)
cowblink = lambda n: next((q["f"] for q in MV["blinks"] if q["who"] == "cow" and SH[n] <= q["f"] < SH.get(n + 1, TOTAL)), None)
def cow(f, n_, g=.30, gap=2.5):
    if f is None: return
    for k in (0, 1, 2): S(CW[k], f + k * gap, g, co(f), f"THE COW {n_}: {('bom', 'bom', 'bip')[k]}")
# ---- THE HOOK: a cosy evening ... and the whole room leans into a bend
S(add(1.0 * nrm(I.felt(45, r_(), .6)), .8 * THUMP(150, 58, .25, .06), .6 * glas((76, 81), .5), .5 * tok(-3)), 0, .40, 0, "a quiet evening on the sofa: domm-ting")
def lean_(f, m, p, n_, g): S(add(1.0 * crk_(m, .22, (16, 30)), 1.0 * nrm(G.rubber(r_(), 45 if p > 0 else 40, .45)), .9 * rattle(.22), .7 * nrm(I.sagpluck(57 if p > 0 else 52, r_(), .4)), .6 * THUMP()), f, g, p, n_)
lean_(E_F["LEANRIGHT"], 62, .6, "THE WHOLE ROOM LEANS: krrr-wumm", .48); lean_(E_F["LEANLEFT"], 57, -.6, "... and over to the other side: krrr-womm", .46)
cow(cowlook(1), "knew it all along", .30)
S(add(rattle(.2), .6 * trm(57, .22, 16), .5 * knock(.8)), E_F["wallshivers"], .32, 0, "the wall shivers: rrrr", "start")
# ---- THE WALL DROPS: the speedway
S(add(nrm(G.latch(r_(), .7)), .8 * knock(.7), .6 * tok(-5)), SH[2], .32, 0, "the wall lets go: klack"); dw = dur(E_F["WALLDROPS"], E_F["WALLLANDS"] - .6)
S(add(.9 * fall(76, 45, dw, .15), .9 * fwip(dw, 1900, 420)), E_F["WALLDROPS"] + (1 if E_F["WALLDROPS"] - SH[2] < 1.5 else 0), .34, 0, "THE WALL FALLS: fiuuuu", "start")
S(add(2.2 * boom(1.1, 43.6), 1.2 * nrm(G.slap(r_())), 1.0 * nrm(G.board(r_())), 1.1 * timp(45, .7), .5 * nrm(G.dust(r_(), .5)), .34 * horns((57, 61, 64, 69), .5)), E_F["WALLLANDS"], .95, 0, "THE WALL LANDS, behind it the speedway: DOMMM"); IWALL = len(SY) - 1
for k, (p, m) in enumerate(((.6, 57), (-.6, 52))): S(add(1.0 * fwip(.2, 420, 1500), .9 * nrm(G.rubber(r_(), 45 - 5 * k, .35)), .6 * crk_(m, .16, (18, 30))), E_F[f"swerve{k + 1}"], .36, p, f"the sofa takes a bend {k + 1}: wrrumm")
# ---- THE SPEED CAMERA
S(add(1.0 * fwip(dur(SH[3], E_F["SPEEDCAM"]) * .9, 600, 2600), .6 * nrm(G.whirr(r_(), dur(SH[3], E_F["SPEEDCAM"]), 20, 34))), E_F["speedcamflies"], .32, .6, "the speed camera flies in: frrr", "start")
S(add(1.2 * lamp_(.8), 1.0 * boom(.6, 55), .9 * crate(1.2), .7 * horns((57, 63), .2)), E_F["SPEEDCAM"], .52, ca(E_F["SPEEDCAM"]) or .1, "THE SPEED CAMERA stops above them: KLACK")
S(add(1.1 * nrm(G.stamp(r_())), .8 * glas((81, 85, 88), .6), .8 * lamp_(1.2), .6 * timp(45, .3)), E_F["MILES"], .46, ca(E_F["MILES"]), "67,000: TACK-ting")
S(add(nrm(G.switch(r_(), 1.1)), .8 * at(nrm(G.switch(r_(), 1.4)), .09), .6 * nrm(I.clarinet(69, r_(), .12))), E_F["camstares"], .30, ca(E_F["camstares"]), "the camera cannot believe it: tk-tk")
so0 = H["speed"]["slidesOff"][0]; S(add(rub_(.2, 380, 1600), .5 * fall(57, 50, .2, .15)), so0, .26, -.3, "the sofa slides on: rrrsh", "start") if not taken(so0, 1.01) else None
# ---- ZOOM OUT: sofa, house, Earth
S(add(tok(-2), .7 * pzz(57), .5 * THUMP()), SH[4], .26, 0, "because: tock") if E_F["ZOOMOUT"] - SH[4] > 1.01 else None
dz = dur(E_F["ZOOMOUT"], E_F["EARTH3"]); S(add(.8 * fall(84, 48, dz, .12), 1.0 * nrm(shape(colored(ns(dz), r_(), .6), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (2300 * .2 ** np.clip(T / dz, 0, 1))[None, :]) / .6) ** 2), 1024, 256))[:ns(dz)]), E_F["ZOOMOUT"], .34, 0, "back and back and back: fuuuuuum", "start")
S(add(1.7 * boom(1.0, 41), 1.1 * timp(45, .7), .9 * crate(.8), .5 * horns((45, 52, 57), .5), .5 * lamp_(.6)), E_F["EARTH3"], .50, 0, "EARTH, number 3: DOMMM")
# ---- THE RACE
S(add(1.0 * fwip(.18, 600, 2400), .8 * tok(0), .7 * THUMP(), .5 * pzz(57)), SH[5], .30, 0, "into the bend: tock-fff")
for k, (p, m) in enumerate(((-.7, 64), (.7, 69))): S(add(1.1 * nrm(G.whumm(r_(), .4)), 1.0 * fwip(.22, 1700, 480), .7 * fall(m + 5, m - 5, .25, .15), .6 * nrm(G.rubber(r_(), 45, .3))), E_F[f"OVERTAKE{k + 1}"], .46, p, f"it overtakes a planet {k + 1}: WUMM-fff")
# ---- HANGING ON ... the FENCE
dl = dur(E_F["SLIDE"], E_F["FENCE"] - .8); S(add(1.0 * nrm(G.slip(r_(), dl)[::-1]), .7 * nrm(np.concatenate([nrm(G.grass(r_(), .07)) * (.4 + .6 * k / 14) for k in range(int(dl / .075))]))), E_F["SLIDE"], .36, so_(E_F["SLIDE"]), "the sofa slides over the hill: ssshhrrr", "start")
S(add(2.0 * boom(.9, 49), 1.3 * nrm(G.board(r_())), 1.2 * crate(1.0), 1.0 * timp(45, .4), .5 * nrm(G.clicks(r_(), 16, .03, 0))), E_F["FENCE"], .90, so_(E_F["FENCE"]), "THE FENCE: DAMM-krrak"); IFEN = len(SY) - 1
for k in (1, 2, 3): S(add(1.0 * knock(1.15 - .12 * k), .8 * nrm(I.woodblock((74, 71, 66)[k - 1], r_())), .5 * THUMP(160, 72, .2, .04)), E_F[f"plank{k}"], .34, (-.5, .1, .55)[k - 1], f"a plank falls {k}: {('tock', 'tack', 'tock')[k - 1]}")
cow(cowlook(7), "is not surprised", .30)
# ---- EIGHTEEN MILES A SECOND: four landscapes slam past
LS = {"CITY": lambda: add(.8 * lamp_(1.1), .6 * grains(16, .03, 7)), "DESERT": lambda: add(.9 * nrm(G.dust(r_(), .35)), .9 * nrm(I.woodblock(67, r_())), .5 * nrm(I.shaker(r_(), .1))), "SNOW": lambda: add(.9 * nrm(G.fwump(r_(), .4)), .8 * glas((88, 93, 97), .5)), "SEA": lambda: add(.9 * nrm(G.cover(r_(), .4)), .7 * glas((83, 86), .5), .5 * nrm(G.dust(r_(), .4)))}
for k, (q, nm) in enumerate(zip(BT["lands"], ("the city", "the desert", "the snow", "the sea"))):
    id_ = ("CITY", "DESERT", "SNOW", "SEA")[k]; S(add(LS[id_](), 1.0 * boom(.4, 55), .9 * crate(1.0 + .08 * k), .6 * fwip(.14, 2200, 700)), E_F[id_], .50, 0, f"{nm} slams into its place: WHAMM")
    S(add(nrm(G.stamp(r_())), .8 * mar((69, 72, 76, 79)[k]), .6 * tok(3)), q + 4, .30, .1, f"{(18, 36, 54, 72)[k]} miles: tack")
# ---- WHY IS YOUR HAIR NOT FLYING OFF?
S(add(tok(-4), .7 * pzz(45), .7 * fwip(.2, 420, 1300)), SH[8], .28, 0, "a wind: domm-fff"); dh = dur(E_F["hairlifts"], E_F["HAIRFLIES"] - .5); S(add(1.0 * flut(dh, 17, 700, 3200), .5 * trm(60, dh, 17)), E_F["hairlifts"], .34, be(320), "his hair starts to flutter: frrrrr", "start")
S(add(1.2 * nrm(G.popper(r_())), 1.0 * THUMP(170, 60, .3, .07), .9 * fwip(.22, 500, 2600), .8 * hop_(57, 15, .35)), E_F["HAIRFLIES"], .55, be(333), "HIS HAIR FLIES OFF: POP-frrr")
S(add(pzz(81, .15), .9 * at(pzz(85, .15), .066), .6 * tok(7)), E_F["browsfly"], .34, be(338), "his eyebrows too: pi-pi")
S(add(1.0 * nrm(G.popper(r_())), .9 * hop_(50, 14, .3), .8 * flut(.2, 15), .6 * THUMP()), E_F["COWFRINGE"], .46, co(345), "even the cow's fringe: pop-frr")
S(add(2.0 * boom(.22, 49), 1.4 * nrm(G.stamp(r_())), 1.1 * nrm(G.lid(r_(), .9)), .9 * hat(.8), .9 * timp(45, .2)), E_F["SNAPBACK"], .88, 0, "SNAP, everything is back: DAMM"); ISNAP = len(SY) - 1
S(add(nrm(I.triangle(r_(), .10)) * .6, .7 * cg(93, .12), .5 * tok(5)), E_F["deadcalm"], .13, .1, "dead calm: ting"); cow(cowlook(8, BT["calm"] - SH[8] + 1.01), "thinks her part", .16, 1.0)
# ---- AIR, OCEAN, SOFA: they all fly along
a0 = H["air"]["glidesIn"][0]; S(add(nrm(G.wing(r_(), 1.0, dur(a0, E_F["AIR"]))), .5 * fwip(dur(a0, E_F["AIR"]), 420, 1500)), a0, .28, .6, "a big soft puff of air glides in: fffu", "start"); S(add(1.1 * nrm(G.whumm(r_(), .5)), .9 * air_(.35), .6 * glas((78, 81), .5)), E_F["AIR"], .42, .4, "THE AIR, with goggles: POFF"); S(add(pzz(78, .15), .7 * at(pzz(85, .15), .06), .4 * tok(6)), H["air"]["smile"], .26, .4, "it smiles: pi-ting")
S(add(nrm(G.cover(r_(), dur(SH[10], E_F["OCEAN"]) * 1.1)), .5 * fall(52, 57, .16, .15), .5 * tok(-4)), SH[10], .30, -.4, "a wave rises: shhh", "start"); S(add(1.2 * boom(.6, 49), 1.0 * nrm(G.dust(r_(), .5)), .8 * glas((76, 81, 85), .7), .7 * THUMP()), E_F["OCEAN"], .48, -.4, "THE OCEAN, with goggles: BUMM-shh"); S(add(pzz(76, .15), .7 * at(pzz(83, .15), .06), .4 * tok(6)), H["ocean"]["smile"], .26, -.4, "it smiles too: pi-ting")
S(add(tok(-3), .6 * pzz(57)), SH[11], .24, 0, "even your: tock"); S(add(1.0 * nrm(G.boing(r_(), .4, 57, 7)), .9 * hat(.7), .8 * THUMP(), .6 * lamp_(1.2)), E_F["SOFAWAKES"], .46, 0, "THE SOFA opens its eyes: dwoing"); S(add(crk_(64, .12, (18, 30)), .8 * hop_(62, 5, .15), .5 * tok(2)), E_F["sofalooksup"], .30, 0, "the sofa looks up: iik")
cow(cowlook(11), "looks down at it", .30) 
S(add(tok(0), .6 * pzz(69), .5 * fwip(.14, 600, 2000)), SH[12], .24, 0, "side by side: tock-ff")
S(add(1.3 * boom(.8, 43.6), 1.0 * timp(45, .6), .9 * glas((81, 85, 88, 93), 1.0), .34 * horns((57, 61, 64, 69), .5)), E_F["FORMATION"], .56, 0, "ALL IN ONE ROW: DAA-ting"); S(add(tok(2), .8 * at(tok(5), .04), .7 * pzz(69, .15), .5 * nrm(I.woodblock(74, r_()))), E_F["allnod"], .30, 0, "everybody nods: to-tock")
# ---- NOT LAZY
S(add(tok(0), .6 * pzz(57), .5 * hat(1)), SH[13], .26, 0, "back on the sofa: tock"); S(add(nrm(G.whirr(r_(), dur(E_F["plaqueturns"], E_F["FAST"]), 16, 30)), .5 * rub_(.14)), E_F["plaqueturns"], .30, .1, "the board turns: trrr", "start"); S(add(1.1 * lamp_(.9), 1.0 * nrm(G.stamp(r_())), .8 * glas((81, 85), .5), .6 * timp(45, .3)), E_F["FAST"], .46, .1, "FAST: KLACK-ting")
S(add(.9 * hop_(57, 5, .2), .8 * air_(.2), .5 * tok(-3)), H["plaque"]["puffsUp"], .30, be(484), "he swells with pride: hupp"); cow(cowblink(13), "shuts her eyes", .30) if cowblink(13) and cowblink(13) + 6 < SH[14] + 2 else None
# ---- THE MILES ARE COUNTED
c0_, c1_ = TICKS[0][0], TICKS[-1][0]; k_ = (E_F["N388"] - E_F["COUNTS"]) / max(TICKS[-1][0] - BT["count0"], 1) if JIT else 1.0
cnt = [(F((f - c0_) * k_), m / 388) for f, m in TICKS]; S(nrm(G.counter(cnt[:-1], cnt[-1][0])), SH[14], .34, ca(515), "the miles race up: trrrrrrt", "start")
S(add(2.0 * boom(.8, 43.6), 1.2 * nrm(G.stamp(r_())), 1.1 * lamp_(.8), 1.0 * timp(40, .5), .8 * glas((80, 83, 88), .8), .34 * horns((56, 59, 64, 68), .4)), E_F["N388"], .85, .1, "388 MILES: DAMM-ting"); I388 = len(SY) - 1
# ---- THE FINISH
S(add(1.0 * crate(1.1), .8 * THUMP(), .6 * timp(45, .3)), SH[15], .40 if SH[15] - E_F["N388"] > 3.5 else .22, 0, "the last straight: domm") if SH[15] - E_F["N388"] > 1.01 else None
S(add(nrm(G.crowd(r_(), F(SH[16] - E_F["CHEER"]) * .95, 150)), .4 * nrm(G.panes(r_(), .4, 24))), H["finish"]["planetHops"][0], .27, 0, "the planets in the stands hop for joy: rrrrup", "start")
S(add(nrm(G.panes(r_(), .22, 18)), .8 * hop_(69, 12, .2), .5 * tok(5)), E_F["CHEER"], .34, 0, "their caps fly up: ting-ting") if abs(E_F["CHEER"] - E_F["FINISH"]) > 1.01 else None
S(add(2.3 * boom(1.1, 43.6), 1.3 * timp(45, .7), 1.1 * nrm(G.board(r_())), 1.0 * nrm(G.slap(r_())), .8 * nrm(G.whumm(r_(), .6)), .38 * horns((57, 61, 64, 69), .6), .6 * glas((81, 85, 88, 93), 1.0)), E_F["FINISH"], .95, 0, "THE FINISH: DOMMMM-ting"); IFIN = len(SY) - 1
# ---- THE LAUREL . THE LAST LAUGH
g0 = H["laugh"]["garlandFalls"][0]; S(add(fall(79, 64, dur(g0, E_F["LAUREL"]) * .95, .12), .6 * fwip(.14, 1900, 600)), g0, .28, 0, "a laurel comes down: fiuu", "start")
S(add(1.9 * boom(.8, 43.6), 1.1 * hat(.7), 1.0 * nrm(G.slap(r_())), 1.0 * timp(45, .5), .9 * nrm(G.rustle(r_(), .25)), .36 * horns((57, 61, 64, 69), .5), .5 * glas((81, 85, 88), .8)), E_F["LAUREL"], .85, 0, "THE LAUREL lands on the sofa: DAMM-frsh"); ILAU = len(SY) - 1
S(add(hop_(66, 9, .22), .5 * hat(1)), BT["hop16"], .30, be(574), "he hops: dwip") if not taken(BT["hop16"], 1.01) else None; cow(cowlook(16), "is still wearing her goggles", .26)
S(add(1.0 * fwip(.2, 600, 2300), .5 * nrm(G.whirr(r_(), .22, 20, 34))), E_F["camfliesin"], .22, .6, "the speed camera is back: frrr", "start"); S(add(.8 * lamp_(1.0), .6 * knock(1)), H["laugh"]["cameraFliesIn"][1], .24, .2, "it stops: klack")
S(add(1.2 * nrm(G.shutter(r_())), .9 * lamp_(1.3), .8 * air_(.25), .8 * glas((88, 93, 97), .7), .6 * THUMP()), E_F["FLASH"], .44, ca(600), "FLASH: KLICK-poff"); S(add(nrm(G.leaf(r_(), .8)), .9 * nrm(G.stamp(r_())), .6 * mbx(76, .3)), E_F["PHOTO"], .30, ca(602), "the photo: tack")
S(add(1.0 * nrm(G.block(r_(), -4)), .8 * pzz(45, .2), .6 * THUMP()), E_F["JAW"], .30, be(606), "his jaw shuts: klock")
S(add(nrm(I.woodblock(77, r_())), .7 * pzz(77), .4 * tok(6)), C["bubWin"][0], .20, 0, "the comment bubble: plop") if not taken(C["bubWin"][0], 1.0) else None
cow(cowlook(16, 28), "was perfect", .22, 1.0) if cowlook(16, 28) and cowlook(16, 28) > E_F["FLASH"] else None
S(add(nrm(G.rustle(r_(), .3)), .5 * fall(69, 60, .25, .12), .4 * tok(1)), E_F["laurelslips"], .20, -.2, "the laurel slips off: frrsh", "start") if not taken(E_F["laurelslips"], .4) else None
S(fwip(.2, 1900, 600), BT["photoOut"], .24, .5, "the photo leaves: fffu", "start") if not taken(BT["photoOut"], 1.01) else None
S(add(nrm(G.papertick(r_())), .9 * hat(.8), .5 * nrm(G.leaf(r_(), .8))), H["laugh"]["garlandSlips"][1], .24, -.2, "the laurel lies on the floor: pat") if not taken(H["laugh"]["garlandSlips"][1], 1.01) else None
dq_ = dur(E_F["WALLUP"], E_F["WALLSHUT"] - .5); S(add(.8 * fall(45, 69, dq_, .15), .9 * nrm(G.roller(r_(), dq_, 18, 34)), .5 * rub_(dq_)), E_F["WALLUP"], .28, 0, "the wall goes up again: rrruuuit", "start")
S(add(1.0 * crate(1.0), .9 * nrm(G.lid(r_(), .8)), .9 * THUMP(), .5 * boom(.4, 55)), E_F["WALLSHUT"], .40, 0, "shut, nothing ever happened: KLOCK")
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
def land_(f, w, h): S(add((1.2 * nrm(I.woodblock(93, r_())) if any(0 < f - q < 9 for q in BLOWS) else np.zeros(9)), THUMP(160, 72, .2, .045), .6 * tok(-3), .5 * nrm(I.woodblock({"bean": 74, "cow": 62, "cam": 81}[w], r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, (.26 + .8 * min(h, .12)) * (1.7 if any(0 < f - q < 9 for q in BLOWS) else 1), px(w, f), f"{w} lands")
quiet_ = lambda f: BT["calm"] - 2 <= f < SH[9] or BT["camIn"] <= f < TOTAL      # where nothing is the point, everything small is smaller
for h in MV["lands"]:
    if not taken(h["f"] % TOTAL, 1.0): land_(h["f"] % TOTAL, h["who"], h["h"])
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .14 if quiet_(f) else .26, px(w, f), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    x_ = XS[q["who"]][f]
    if not taken(f, 4.5) and not any(0 <= f - c <= 4 for c in CUTS) and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in ("pan", "row", "shot", "shown", "to", "pattern")] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "textOut", "textBack", "bubbleOff", "to", "from", "slidesOff", "planetHops", "cheer", "CHEER"}      # (what fades or flows softly has its sound where it starts; the hopping planets share one long wooden cheer)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((60, 64, 67)[int(f) % 3], .2)), f, .12 if quiet_(f) else .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 700, 3000, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: the quiet room, the wind on the speedway, the sea of clouds ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum]); wall_ = np.asarray(C["frames"]["wall"])      # (the wind is heard as far as the wall is down)
LAP = .6 + .4 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
gust = np.array([np.interp(f, [SH[8], BT["lift"], BT["rip"], BT["snap"] - .5, BT["snap"]], [.6, .8, 1.6, 1.8, 0]) if SH[8] <= f < BT["snap"] else 0 for f in fnum])      # the wind that takes his hair, and then none at all
amb = noise2(1.3, 80, 900, .0042) + noise2(1.0, 260, 2400, .0085) * LAP * sm(np.maximum(wall_ * isin(2, 16), isin(3, 5, 6, 14, 15))) + noise2(1.1, 200, 1700, .0120) * sm(gust) + noise2(1.2, 150, 1400, .0070) * LAP * sm(isin(4, 7)) + noise2(1.0, 300, 2600, .0070) * LAP * sm(isin(9, 10, 11, 12))      # the room . the speedway . the gust . space . the clouds

# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
wq_ = [rms(vx[ns(w["s"]):ns(w["e"])]) for w in words]; ghost = [i for i in range(1, len(words)) if wq_[i] < np.median(wq_) - 15]      # a word whose window is practically empty (the voice swallowed it: "FEEL it?!"): it belongs to the word before it; that one then ends where the voice really ends
for i in reversed(ghost):
    a_, b_ = words[i - 1], words[i]; e_ = np.sqrt(ndimage.uniform_filter1d(vx[ns(a_["s"]):ns(b_["e"])] ** 2, ns(.02))); k_ = np.nonzero(e_ > e_.max() * 10 ** (-24 / 20))[0][-1]; print(f"swallowed word '{b_['w']}' ({wq_[i]:.0f} dB) joined to '{a_['w']}'"); words[i - 1] = {**a_, "w": a_["w"] + " " + b_["w"], "e": a_["s"] + k_ / SR}; del words[i]
for i, w in enumerate(words):                        # a word is over where the voice is really over (the alignment lets some words run on into the silence)
    q_ = np.sqrt(ndimage.uniform_filter1d(vx[ns(w["s"]):ns(w["e"])] ** 2, ns(.02))); e_ = w["s"] + np.nonzero(q_ > q_.max() * 10 ** (-32 / 20))[0][-1] / SR + .03
    if w["e"] - e_ > .06: print(f"'{w['w']}' really ends at frame {e_ * FPS:.1f}, not {w['e'] * FPS:.1f}"); words[i] = {**w, "e": e_}
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x) + 2.3]); return float(np.percentile(L, 80))      # (a phrase of one short word: rms of one channel -> the same scale)
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 11)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("NOT", "still!", "MILES", "SUN...", "ON!", "SECOND!", "OFF?", "SOFA...", "WITH", "LAZY...", "VIDEO!")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in BLOWN)]] += 2.0; xs, ys = [], []      # (the first word is spoken into the first note)
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0)
v0 = v; LV_ = np.zeros(N)                           # no shout is the loudest place of the film: where 0.4 s of the finished voice go over -13.6 LUFS they step back, slowly (measured after the limiter, a few rounds)
for _ in range(8):
    y_ = to_lufs(limiter(to_lufs(v0 * 10 ** (LV_ / 20), -16.0), -6.0, 0.003, 0.08, 0.003), -16.0); m_ = momentary(np.pad(y_, ((0, 0), (ns(.2), ns(.2)))), .01)[:int(N / SR * 100)]; kt_ = np.arange(int(N / SR * 1000)) / 1000; LV_ += .8 * np.interp(TIME, kt_, ndimage.gaussian_filter1d(ndimage.minimum_filter1d(np.interp(kt_, np.arange(len(m_)) * .01, np.minimum(0, -13.6 - m_)), 100), 60))      # (worked out 1000 times a second: quick)
   
v = to_lufs(v0 * 10 ** (LV_ / 20), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 10.8, 12.2; HITS = [*BLOWS, *(E_F[k] for k in ("SPEEDCAM", "EARTH3", "HAIRFLIES", "FORMATION"))]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q in (TOP_, E_F["WALLLANDS"], E_F["FENCE"]) else 1.5) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 17) for k in ({1: .6, 2: 1.2, 4: 2.4, 5: 1.4, 9: 1.6, 10: 1.6, 12: 1.4, 13: .6, 15: 2.2, 16: .8}.get(i, .8),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has (space: a lot; the living room: hardly any)
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: k_ = {q: 10 for q in BLOWS}.get(f, 7); HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .090, .16], [0, k_, k_, 0]))
FRW = {i for i, w in enumerate(words) if w["e"] - w["s"] < .06}      # (a word of one or two frames: its neighbours need not follow it down)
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
want = np.full(len(words), MARGIN); KEYF = [*HITS]; want[[i for i, w in enumerate(words) if any(w["s"] <= F(f + 9) and w["e"] >= F(f) for f in KEYF)]] = 9.7; want[0] = FIRST_      # (the motif and its big moments may come a hair closer, never past the limit of 9)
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
QR = (E_F["FORMATION"], SH[13])                       # (the warm chord of WITH YOU is the star: hardly any effect may push it away)
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the music dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the landing is the biggest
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
            if k not in BLOW: SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))      # (a big blow has its own size, see BLOWS: only the music dips for it)
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 2 if QR[0] - 2 <= f <= QR[-1] + 2 else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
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
tmpw = os.path.join(OUT, f"riS_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1008000 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in BLOWN}
chk("big moments clearly bigger: every big moment >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {top(b3, E_F[k_]):.1f}" for k_ in ("SPEEDCAM", "EARTH3", "OVERTAKE1", "SEA", "HAIRFLIES", "FORMATION")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("THE FINISH: the biggest hit of the film (bed, >= .8 dB over all others)", bl["FINISH"] >= max(q for k_, q in bl.items() if k_ != "FINISH") + .8 and abs(int(np.argmax(b3)) - E_F["FINISH"]) <= 3, f"{bl['FINISH']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("THE COW", "cow"), ("67,000", "cam"), ("cannot believe", "cam"), ("the miles race", "cam"), ("FLASH", "cam"), ("the photo", "cam"), ("his hair starts", "bean"), ("HIS HAIR", "bean"), ("his eyebrows", "bean"), ("cow's fringe", "cow"), ("THE AIR", "air"), ("THE OCEAN", "sea"), ("he swells", "bean"), ("he hops", "bean"), ("his jaw", "bean"), ("THE FENCE", "sofa"), ("slides over the hill", "sofa"), *((f"{w} {q}", w) for w in ("bean", "cow", "cam") for q in ("looks", "lands", "blinks")))
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in PLACES if t_ in nm), None)
    if w is None or w not in XS: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 8 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- THE STORY OF THE MUSIC
MT = score.times(C); f_m = I.m2f; p1_ = SH[2]
def lift(x, f, m, up=3.0): return max(share_lev(x, f + .3, f + .3 + min(up, 3), f_m(m) * q) - share_lev(x, f - 2.2, f - .2, f_m(m) * q) for q in (1, 2))
def share_lev(x, a_, b_e, fq): i0 = ns(F(a_)); k_ = np.arange(i0, i0 + max(ns(F(b_e - a_)), 600)); y = x.mean(0)[k_ % N] * np.hanning(len(k_)); return 20 * np.log10(np.abs(np.sum(y * np.exp(-1j * TAU * fq * k_ / SR))) / len(k_) + 1e-6)      # how strong one pitch is
hkM = SC["hook"].mean(0)[:4800]; w1_ = fine_(tot, 0, 1.5); chk("frame 0: the lounge is there from the first sample (first 50 ms within 5 dB of the hook)", w1_ > fine_(tot, 0, p1_) - 5 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {fine_(tot, 0, p1_):.1f} dB")
def flux(x, a_, b_e, dist=.045, lo=900, hi=8000, prom=.10):      # onsets: rises of the envelope of everything that is plucked or tapped
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), lo, hi)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.008)), ns(.004)); pk = signal.find_peaks(y, distance=ns(dist), prominence=prom * y.max())[0]; return pk / SPF
n_on = len(flux(SC["hook"], 0, p1_)); chk("the hook has a groove (at least 5 onsets a second in the music)", n_on / F(p1_) >= 5, f"{n_on} onsets in {F(p1_):.1f} s")
wall0 = E_F["WALLLANDS"]; br_ = [share_db(hp(SC[k_][:, ns(F(a_)):ns(F(b_e))], 150).mean(0), 1000, 20000) for k_, a_, b_e in (("hook", 0, BT["wallShake"]), ("speedway", wall0, SH[3]), ("race", SH[5], SH[6]))]; rate_ = [len(flux(SC[k_], a_, b_e, prom=.05)) / F(b_e - a_) for k_, a_, b_e in (("hook", 0, p1_), ("speedway", wall0 + 4, SH[3]), ("race", SH[5], SH[6]))]; lv_ = [fine_(tot, 0, BT["wallShake"]), fine_(tot, wall0, SH[3])]
chk("THE LOUNGE BECOMES A SPEEDWAY: behind the wall the music is brighter (>= 3 dB more over 1 kHz) and denser", min(br_[1:]) > br_[0] + 3 and rate_[1] > rate_[0] and rate_[2] > rate_[0], f"over 1 kHz {np.round(br_, 1).tolist()} dB, onsets a second {np.round(rate_, 1).tolist()}, {np.round(lv_, 1).tolist()} dB")
same_t = {k_: [m for _, m in MT[k_][:2]] for k_ in ("hook", "speedway", "race", "row", "finish", "proud")}; ups = {k_: [lift(SC[k_], f, m - (12 if k_ == "proud" else 0), 2.2) for f, m in MT[k_][1:4]] for k_ in ("hook", "speedway", "race", "row")}
chk("ONE TUNE, TWO LIVES: lounge, speedway, race, formation and finish all open with the same notes, and they are found in the music", all(q == [score.TH[0][1], score.TH[1][1]] for q in same_t.values()) and all(np.mean([q > 3 for q in v_]) >= .66 for v_ in ups.values()), f"rises { {k_: np.round(v_).tolist() for k_, v_ in ups.items()} } dB")
bn = C["frames"]["bend"]; lr_ = lambda f: rms(SC["hook"][1:, ns(F(f - 3)):ns(F(f + 4))]) - rms(SC["hook"][:1, ns(F(f - 3)):ns(F(f + 4))]); fr_, fl_ = int(np.argmax(bn[:p1_])), int(np.argmin(bn[:p1_])); le_ = [lr_(fr_ + 3), lr_(fl_ + 2)]; chk("THE BAND LEANS WITH THE ROOM: to the right, then to the left (at least 3 dB apart)", le_[0] > le_[1] + 3, f"right minus left {np.round(le_, 1).tolist()} dB at frames {fr_}, {fl_}")
fa_ = [cen(SC["fall"], E_F["WALLDROPS"] + q, E_F["WALLDROPS"] + q + 3) for q in (0, 6)]; chk("THE WALL DROPS: the band falls with it (lower and lower), and the speedway starts exactly where it lands", fa_[1] < fa_[0] and abs(MT["speedway"][0][0] - wall0) < .01, f"centre {np.round(fa_).tolist()} Hz")
su_ = [cen(SC["slide"], SH[6] + q * (E_F["FENCE"] - SH[6]) / 3, SH[6] + (q + 1) * (E_F["FENCE"] - SH[6]) / 3) for q in range(3)]; af_ = [fine_(tot, SH[6], E_F["FENCE"] - .3), fine_(tot, E_F["FENCE"] + 3, SH[7] - .5)]; chk("HANGING ON: the runs climb all the way to the fence, and there the band stops dead (>= 14 dB softer)", su_[2] > su_[0] and af_[1] < af_[0] - 14, f"centre {np.round(su_).tolist()} Hz, {np.round(af_, 1).tolist()} dB")
LZ = [*BT["lands"], SH[8]]; lu_ = [max(lift(SC["lands"], f, m, 2.2) for f, m in MT["lands"][3 * k:3 * k + 3]) for k in range(4)]; chk("FOUR LANDSCAPES: each on its cut, the same three notes higher every time", all(abs(MT["lands"][3 * k][0] - LZ[k]) < .01 for k in range(4)) and all(b_ > a_ for a_, b_ in zip(score.LANDUP, score.LANDUP[1:])) and min(lu_) > 3, f"rises {np.round(lu_).tolist()} dB")
wi_ = [fine_(tot, SH[8], BT["lift"]), fine_(tot, E_F["HAIRFLIES"], E_F["SNAPBACK"] - .3), fine_(tot, E_F["deadcalm"], SH[9] - .3)]; chk("HIS HAIR FLIES: a dark wind, then the tune goes mad (>= 4 dB louder), then dead calm (>= 20 dB softer)", wi_[1] > wi_[0] + 4 and wi_[2] < wi_[1] - 20, f"{np.round(wi_, 1).tolist()} dB")
bd_ = [fine_(tot, a_, b_e) for a_, b_e in ((SH[9], SH[10]), (SH[10], SH[11]), (SH[11], SH[12]), (SH[12], SH[13]))]; chk("AIR, OCEAN, SOFA, ALL WITH YOU: player after player joins in (louder every time, together >= 3 dB more than at the start)", all(b_ > a_ for a_, b_ in zip(bd_, bd_[1:])) and bd_[3] > bd_[0] + 3, f"{np.round(bd_, 1).tolist()} dB")
pd_ = [cen(SC["proud"], SH[13], E_F["FAST"]), cen(SC["fast"], E_F["FAST"], SH[14])]; chk("NOT LAZY: from the lounge to the speedway when the board says FAST (brighter)", pd_[1] > pd_[0], f"centre {np.round(pd_).tolist()} Hz")
cs_ = [SH[14] + (E_F["N388"] - SH[14]) * k / 12 for k in range(12)]; cu_ = [lift(SC["count"], f, m, 2) for f, m in zip(cs_, score.COUNT)]; chk("THE MILES: twelve notes, two steps up and one back, all the way to 388 (at least ten of twelve clearly found)", sum(q > 3 for q in cu_) >= 10 and all(b_ > a_ for a_, b_ in zip(score.COUNT, score.COUNT[2:])), f"rises {np.round(cu_).tolist()} dB")
fi_ = {k_: fine_(tot, a_, b_e) for k_, a_, b_e in (("speedway", wall0, SH[3]), ("race", SH[5], SH[6]), ("finish", E_F["FINISH"], SH[16]))}; chk("THE FINISH: the music is the greatest here", fi_["finish"] == max(fi_.values()), f"{ {k_: round(q, 1) for k_, q in fi_.items()} } dB")
cq = [s_ for s_ in SY if s_[1].startswith("THE COW ")]; chk("THE COW: at least five times, always exactly the same three small notes", len(cq) >= 15 and all(np.array_equal(s_[2], cq[k % 3][2]) for k, s_ in enumerate(cq)), f"at {[round(float(s_[0]), 1) for s_ in cq[::3]]}")
lg_ = [fine_(tot, E_F["LAUREL"], BT["camIn"]), fine_(tot, E_F["FLASH"] + 2, E_F["WALLUP"]), fine_(tot, E_F["WALLSHUT"], TOTAL)]; chk("THE LAST LAUGH: a fanfare, then hardly any music for the photo (>= 14 dB softer), then straight back into the lounge", lg_[1] < lg_[0] - 14 and lg_[2] > lg_[1] + 10, f"{np.round(lg_, 1).tolist()} dB")
pk_ = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 8 dB)", abs(pk_ - fine_(tot, 0, 4)) < 8, f"{pk_:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"block": [G.block(rng(915 + k), q) for k, q in enumerate((-5, 0, 5))], "stamp": [G.stamp(rng(930))], "lid": [G.lid(rng(931), q) for q in (.75, 1.1)], "board": [G.board(rng(932))], "slap": [G.slap(rng(933))], "crate": [G.crate(rng(934), q) for q in (.9, 1.2)], "knock": [G.knock(rng(936), q) for q in (.8, 1.2)], "boom": [G.boom(rng(935), 1.0, 55)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(hp(G.whirr(rng(940), .2, 10, 18), 300), 200)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .8))] + [low_db(G.whirr(rng(952), .3, 14, 30), 150)]; ru_ = [G.boing(rng(8), .4, 57, 12), G.slide(76, 45, .33, .15), G.slide(84, 48, .6, .12), G.slide(45, 69, .35, .15), G.slide(79, 64, .16, .12), G.slide(52, 57, .2, .15), G.slide(57, 50, .2, .15), G.hopper(rng(9), 69, 9, .25), G.jelly(rng(10), 64, .35, 3, 11), G.jelly(rng(11), 62, .22, 1.8, 10)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(45, rng(5), .4), I.warmbass(43, rng(5), .4), I.timp(41, rng(5), .5), I.tuba(41, rng(5), .2))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood and panels have a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), flutters and puffs have no bass (< -20 dB), slides and springs are clean round tones (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
stz = [np.ptp([domf(np.pad(x, (0, 9600)), q, .06, .8 * I.m2f(m), 1.25 * I.m2f(m)) for q in (1, 3, 5)]) / I.m2f(m) for m, x in ((76, I.lead(76, rng(1), .34)), (81, I.toybrass(81, rng(2), .34)), (57, I.clarinet(57, rng(3), .34)), (78, I.woodflute(78, rng(4), .34)))]; chk("the lead, the brass and the clarinet are instruments, not voices: one steady note (it moves less than 3 % while it sounds)", max(stz) < .03, np.round(stz, 3).tolist())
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("landing", h["f"]) for h in MV["lands"]} | {("head " + h["who"], h["f"]) for h in HEADS} | NAMEDF | {("bubble", C["bubWin"][0])}      # (every named frame of the picture)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a small dry knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and all(MV[k_] == MV2[k_] for k_ in MV if k_ != "xs"); chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones, TV themes, start sounds and our last films (intervals in semitones, any key): longest shared run
KNOWN = {k_: np.diff([int(x) for x in s.split()]).tolist() for k_, s in KNOWN.items()}
CKS = [np.diff([m for _, m in score.TH[:4]]).tolist(), np.diff([m for _, m in score.TUNES["fanfare"]]).tolist()]; IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens like THE TUNE or THE FANFARE (the first three steps)", not [n_ for n_, x in OPEN_.items() if x in CKS], [n_ for n_, x in OPEN_.items() if x in CKS] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
jg = [n_ for n_, x in KNOWN.items() if n_.startswith('station') and any(iv[i:i + len(x)] == x for iv in IVS for i in range(len(iv)))]; chk('no station jingle is hidden in our tunes, however short', not jg, jg or 'none')
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("voice per word (speech band):", [(w["w"], int(round(q))) for w, q in zip(words, VRS)]); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
