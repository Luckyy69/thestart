# Sound for "All of humanity fits in a SUGAR cube" (CubeShort): 672 frames @ 30 fps, 1075200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/cube/cues.mjs` (beats, events, cuts, named frames) + moves.mjs (blinks, heads, landings, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/cube-short/audio/build.py
# Everything is built on a CIRCULAR time line (671 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/cube-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/cube/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "suck", "lid", "atoms", "doors", "inside", "stadium", "dive", "pea", "lonely", "nothing", "squeeze", "everybody", "tiny", "pyramids", "empty", "box", "relax", "proud", "science", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json"); global DCOL; DCOL = c["doors"].pop("columns"); [c[k].pop(q, None) for k, q in (("doors", "rows"), ("pyramids", "counts"), ("lonely", "mouthless"))]      # (what is no frame number)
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
VOICE = os.environ.get("VOICE_DIR", "/home/user/cube-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (672, 1075200, 64, 48000)
R = np.random.default_rng(20261229); r_ = lambda: rng(int(R.integers(1 << 30)))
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
TOP_ = E_F["CUBEWINS"]
BLOWS = {E_F["LIDSHUTS"]: 9.8, E_F["tier4"]: 9.8, E_F["SLAM"]: 10.4, E_F["CUBELANDS3"]: 10.0, TOP_: 12.2, E_F["windows1"]: 10.0, E_F["THUD"]: 7.8}      # the big moments: so many dB over the median of the bed; the cube that outweighs eighty pyramids is the biggest hit
BIG = [*BLOWS, 0, *(E_F[k] for k in ("CUBELANDS", "CROWD", "CUBELANDS2", "tier1", "tier2", "tier3", "PUSH1", "PUSH2", "PUSH3", "PUSH4", "THUD", "WARMLIGHT", "jump1", "jump2"))]; LAST_ = {0: 3, E_F["tier4"]: SH[8] - E_F["tier4"], E_F["windows1"]: BT["light21"][4] + 6 - E_F["windows1"]}      # ... and what else may be loud
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = []                                            # (this film never has a pause without any sound)
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m))
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h)); cg = lambda m, d=.6: nrm(I.cglass(m, r_(), d)); mbx = lambda m, d=.4: nrm(I.mbox(m, r_(), d))
H = {k: C[k] for k in GROUPS}; MISS = []; MOT = score.MOT
glas = lambda ms, d=.8, w=1: add(*[w * cg(m, d) for m in ms]); air_ = lambda d=.3: nrm(lp(G.puff(r_(), .8, d), 1900)); horns = lambda ms, d=.35, br=.8: add(*[nrm(I.horn(m, r_(), d, br)) for m in ms]); timp = lambda m=41, d=.5: nrm(I.timp(m, r_(), d)); boom = lambda d=.9, f=43.6: nrm(G.boom(r_(), d, f)); sug = lambda m=77: nrm(G.sugar(r_(), m)); hat = lambda k=1.0: nrm(G.felthat(r_(), k)); crowd = lambda *a: nrm(G.crowd(r_(), *a)); panes = lambda *a: nrm(G.panes(r_(), *a)); trm = lambda m, d, rate=15: nrm(I.trem(m, r_(), d, rate))
cu = lambda f: px("cube", f); be = lambda f: px("bean", f); po = lambda f: px("pony", f)
# ---- THE PONY: always the same two small hooves and one deadpan low note (the same sound to the last sample)
PN = [add(nrm(I.hoof(72, rng(601))), .8 * nrm(I.pizz(53, rng(602), .2)), .4 * nrm(I.clarinet(53, rng(603), .10))), add(nrm(I.hoof(67, rng(604))), .8 * nrm(I.pizz(48, rng(605), .2)), .4 * nrm(I.clarinet(48, rng(606), .14)))]
def pony(f, n_, g=.30, gap=3.0):
    for k in (0, 1): S(PN[k], f + k * gap, g, po(f), f"THE PONY {n_}: {('klip', 'klop')[k]}")
# ---- THE HOOK: the cube hops, the picture swings over: EVERYBODY
H1 = H["hook"]
S(add(1.0 * THUMP(150, 58, .25, .06), .8 * sug(77), .6 * mar(65), .5 * nrm(I.accordion(72, r_(), .2)), .4 * horns((57,), .3, .7)), 0, .42, 0, "one sugar cube full of people: dumm-tak")
S(add(nrm(G.hopper(r_(), 72, 7, .2)), .5 * tok(5)), E_F["cubehops"], .30, cu(3), "the cube hops: dwip")
S(add(1.1 * sug(77), .9 * THUMP(160, 62, .25, .055), .6 * panes(.2, 10), .5 * timp()), E_F["CUBELANDS"], .48, cu(11), "and LANDS: TOCK"); S(add(hat(.95), .5 * tok(-2)), H1["hatJumps"][1], .24, be(17), "his hat lands: fupp") if not taken(H1["hatJumps"][1], 1.01) else None; S(add(tok(4), .7 * nrm(G.lid(r_(), 1.6))), H1["lidJumps"][1], .24, cu(15), "the lid falls back: clack")
S(add(nrm(fwip(F(E_F["CROWD"] - E_F["swing"]) * .9, 420, 2300)), .25 * trm(65, .4, 14)), E_F["swing"], .30, -.3, "the picture swings over: fffuit", "start")
S(add(1.4 * boom(.8, 55), .9 * timp(), .8 * crowd(.3, 60), .30 * horns((57, 60, 65, 69), .4)), E_F["CROWD"], .55, 0, "EIGHT BILLION up to the horizon: DOMM-rrrr")
for k in (1, 2, 3): S(add(crowd(.20, 50), .5 * mar((69, 72, 77)[k - 1]), .4 * hat(1.1)), E_F[f"crowdwave{k}"], .30, (-.6, 0, .6)[k - 1], f"a wave of hats {k}: rrrup")
# ---- SUCK: everybody into one small cube
S(nrm(G.swirl(r_(), F(H["suck"]["lastOnesIn"] - E_F["SUCK"] + 1))), E_F["SUCK"], .34, .1, "THE WHOLE CROWD goes in: ffuuuuiiit", "start")
S(add(tok(0), .6 * pzz(65)), SH[2], .24, 0, "fit: tock"); S(add(trm(72, .4, 16), .4 * tok(3)), H["suck"]["cubeTrembles"][0], .20, cu(58), "the cube trembles: brrr", "start"); S(add(tok(10), .7 * cg(96, .2)), H["suck"]["lastOnesIn"], .24, cu(76), "the last ones are in: tik")
S(add(1.7 * boom(.8, 55), 1.3 * nrm(G.lid(r_(), 1.0)), 1.0 * sug(65), .9 * timp(41, .4), .32 * horns((53, 60, 65), .25)), E_F["LIDSHUTS"], .85, .1, "THE LID SHUTS: CLACK"); ILID = len(SY) - 1
S(add(1.0 * sug(72), .9 * THUMP(160, 60, .25, .055), .5 * panes(.15, 8)), E_F["CUBELANDS2"], .44, cu(90), "the cube lands: tock")
# ---- ATOMS: square boxes, row by row
S(add(pzz(69), .6 * tok(2), .4 * at(pzz(64), .06)), E_F["looksdown"], .24, be(97) or -.1, "he looks down: pi-pu")
for k, f in enumerate(H["atoms"]["rows"]):
    if f is not None: S(add(nrm(G.tile(r_(), 65 + (0, 4, 7, 12, 16)[k])), .7 * nrm(G.clicks(r_(), 10, .02, 2 * k)), .5 * THUMP(170, 76, .14, .03)), f, .32, (-.35, .35, -.2, .2, 0)[k], f"a row of square boxes {k + 1}: t-t-tack")
S(add(tok(-3), .6 * pzz(53)), E_F["BOXES"], .24, 0, "the first box: tock") if not taken(E_F["BOXES"], 1.01) else None
S(add(nrm(G.hopper(r_(), 69, 9, .22)), .8 * nrm(G.clicks(r_(), 14, .03)), .6 * cg(89, .3)), E_F["boxesdone"], .34, 0, "all of him is boxes: dwip-rrt"); pony(H["atoms"]["ponyBlinks"], "is not interested", .28, 2.6)
# ---- THE DOORS: eight, each a step lower, behind every one only a breath of air
S(add(tok(0), .6 * pzz(53)), SH[5], .24, 0, "in front of the doors: tock"); DR_ = []
for k in range(8):
    f = E_F[f"door{k + 1}"] - 3; col = DCOL[k]; S(add(tok(1), .7 * nrm(G.latch(r_(), 1.2 - .05 * k))), f, .22, (.15, .75)[col], f"the latch {k + 1}: tk"); S(add(nrm(G.boxdoor(r_(), 1.25 - .07 * k)), .8 * mar((77, 74, 72, 69, 67, 65, 62, 60)[k]), .5 * air_(.18), .5 * THUMP(160, 70, .16, .035)), E_F[f"door{k + 1}"], .36, (.15, .75)[col], f"door {k + 1} opens, EMPTY: klack-fff"); DR_.append(len(SY) - 1)
S(add(nrm(I.felt(41, r_(), .6)), .8 * air_(.3), .6 * THUMP(130, 52, .3, .07)), E_F["INSIDE"], .36, 0, "inside the box, all empty: fummm"); S(add(nrm(G.knock(r_(), .9)), .5 * nrm(G.tunedcreak(r_(), 74, .12)), .4 * pzz(53, .2)), E_F["NOBODY"], .32, .1, "the sign NOBODY swings: knock-iik")
crk = nrm(add(*[at(nrm(I.woodblock(98, rng(77), .03)), .034 * q) * g for q, g in ((0, .7), (1, 1), (2, .8))])); S(crk, H["inside"]["looksUp"], .13, -.5, "nothing at all: a dry t-t-t"); S(crk, H["inside"]["looksUp"] + 4, .10, .5, "nothing at all, once more: t-t-t")
# ---- THE STADIUM: ring after ring
S(add(nrm(I.felt(41, r_(), .6)), .5 * tok(-4)), SH[7], .24, 0, "a gigantic place: domm")
for k in range(1, 5):
    x = nrm(G.tier(r_(), (1, 1.12, 1.26, 1)[k - 1])); p = (-.5, .5, -.35, 0)[k - 1]
    if k < 4: x = add(x, .6 * nrm(G.clicks(r_(), 18, .025, 3)), .4 * nrm(I.woodblock(74 + 2 * k, r_())))
    if k == 4: x = add(1.2 * x, 2.0 * boom(1.0, 43.6), 1.2 * timp(41, .7), .36 * horns((53, 60, 65, 69), .5), .4 * glas((77, 81, 84), .9))
    S(x, E_F[f"tier{k}"], .85 if k == 4 else .46, p, f"ring {k} of the stands locks: {'DOMMMM' if k == 4 else 'domm-rrak'}")
    f = BT["rise"][k - 1]
    if not taken(f, 1.01): S(add(nrm(G.rub(r_(), .16, 380, 1500)), .5 * fall(48 + 3 * k, 55 + 3 * k, .15, .2)), f, .26, p, f"ring {k} rises: rrru", "start")
S(add(nrm(G.lampclack(r_(), .9)), .8 * glas((84, 89, 93), .7)), E_F["LAMPS"], .25, 0, "the lamps: clack-ting") if E_F["LAMPS"] - E_F["tier4"] > 1.01 else None
# ---- THE DIVE, THE PEA
S(add(tok(-1), .5 * pzz(60)), SH[8], .24, 0, "its middle: tock"); dv = F(E_F["PEA"] - E_F["DIVE"] - 1.5); S(add(.8 * fall(89, 53, dv, .12), .8 * nrm(shape(colored(ns(dv), r_(), .6), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (2400 * .22 ** np.clip(T / dv, 0, 1))[None, :]) / .6) ** 2), 1024, 256))[:ns(dv)]), E_F["DIVE"], .30, 0, "the long dive: fiuuuuuu", "start")
S(add(1.0 * mbx(84, .6), .7 * pzz(72, .2), .5 * tok(8), .3 * THUMP(190, 95, .1, .025)), E_F["PEA"], .40, 0, "one single PEA: pling"); IPEA = len(SY) - 1
S(add(pzz(77, .15), .6 * at(pzz(84, .15), .05)), H["pea"]["browsUp"], .22, 0, "its proud brows: pi-ting")
# ---- THE REST? NOTHING
S(add(nrm(I.felt(48, r_(), .5)), .5 * tok(-3)), SH[10], .24, 0, "the rest: domm"); S(add(nrm(G.lampclack(r_(), .7)), .6 * nrm(I.clarinet(56, r_(), .14)), .5 * THUMP()), E_F["STADEYES"], .32, 0, "the empty arena opens its eyes: klack")
for k, m in ((1, 60), (2, 65)): S(add(.8 * nrm(G.rub(r_(), .14, 420, 1500)), .8 * nrm(I.clarinet(m, r_(), .12)), .4 * tok(-5)), E_F[f"stadlooks{k}"], .28, (-.6, .6)[k - 1], f"it looks {('left', 'right')[k - 1]}: rrm")
S(add(nrm(G.flutter(r_(), F(E_F["PENNANT"] - E_F["pennantsails"]) * .9, 13, 900, 3800)), .3 * tok(0)), E_F["pennantsails"], .26, .3, "one lonely pennant sails down: frr-frr", "start"); S(add(nrm(G.papertick(r_())), .9 * nrm(lp(G.felthat(r_(), 1.3), 2400))), E_F["PENNANT"], .26, .3, "it lands: pt")
S(add(pzz(65, .2), .8 * at(pzz(60, .25), .075), .4 * tok(3)), E_F["SHRUG"], .30, px("pea", 313), "the pea shrugs: pi-pu")
# ---- THE SQUEEZE: four pushes, each shorter and higher, SLAM
S(add(nrm(G.crate(r_(), 1.1)), .6 * THUMP()), SH[12], .32, 0, "the stands stand ready: domm"); PU_ = []
for k in range(1, 5):
    u = score.PUSHUP[k - 1]; S(add(1.2 * nrm(G.stamp(r_())), 1.0 * nrm(G.crate(r_(), 2 ** (u / 24))), .8 * timp(41 + u, .3), .7 * nrm(G.puff(r_(), .7, .3)), .4 * nrm(I.stab(53 + u, r_(), .1, .8))), E_F[f"PUSH{k}"], .58, 0, f"PUSH {k}: tamm-pfff"); PU_.append(len(SY) - 1)
    f = E_F[f"PUSH{k}"] - 2
    if f in BT["push"] and not taken(f, 1.01): S(add(nrm(G.rub(r_(), .09, 380, 1500)), .4 * tok(-6 + k)), f, .26, 0, f"the walls start to move {k}: rr", "start")
S(add(2.0 * boom(1.0, 49), 1.3 * nrm(G.stamp(r_())), 1.0 * nrm(G.crate(r_(), 1)), 1.2 * timp(41, .5), .36 * horns((53, 60, 65), .3), .5 * air_(.4)), E_F["SLAM"], .90, 0, "SLAM: all the nothing is out: DOMM")
S(add(nrm(G.popper(r_())), .8 * sug(84), .4 * cg(89, .3)), E_F["CUBEPOPS"], .46, 0, "the cube pops out: POP"); S(add(fall(72, 89, .13, .15), .6 * fwip(.14, 700, 2700)), E_F["cubeflies"], .32, 0, "off it flies: fuit", "start")
# ---- THIS IS EVERYBODY
S(add(fwip(F(E_F["CUBELANDS3"] - SH[14]) * .95, 1900, 600), .5 * fall(89, 74, .12, .12)), SH[14], .26, 0, "it falls down: fiu", "start") if E_F["CUBELANDS3"] - SH[14] > 1.5 else None
S(add(1.9 * boom(.9, 43.6), 1.1 * sug(77), 1.1 * timp(41, .6), .9 * nrm(G.block(r_(), -4)), .36 * horns((57, 60, 65, 69), .5), .4 * glas((81, 84, 89), .9)), E_F["CUBELANDS3"], .85, 0, "THIS is everybody: DAMMM")
S(add(1.0 * panes(.35, 26), .9 * crowd(.3, 50), .5 * glas((77, 81, 84), .5)), E_F["CHEER"], .40, cu(396), "all the windows cheer: t-t-t-ting")
for k, f in enumerate(H["everybody"]["ponyShuffles"]): pony(f, f"shuffles nearer {k + 1}", .30, 3.0)
# ---- THE TINY CUBE on the tray
S(add(tok(0), .6 * pzz(65)), SH[15], .22, 0, "but that tiny cube: tock"); S(add(nrm(G.hopper(r_(), 79, 7, .18)), .4 * tok(8)), H["tiny"]["cubeHops"], .26, cu(428), "it hops: dwip")
S(add(1.9 * boom(.9, 41), 1.0 * nrm(G.enamel(r_(), .6)), 1.0 * timp(38, .5), .5 * sug(77)), E_F["THUD"], .62, cu(436), "tiny, and so heavy: DUMMM"); S(nrm(G.tunedcreak(r_(), 57, F(H["tiny"]["creak"][1] - E_F["creak"]) * .9, (12, 20))), E_F["creak"], .28, cu(441), "the tray sinks: krrrk", "start")
S(add(pip(900), .7 * nrm(I.clarinet(50, r_(), .14)), .4 * pzz(57, .2)), E_F["pyramidwakes"], .26, -.3, "a sleepy pyramid opens one eye: mok")
# ---- EIGHTY PYRAMIDS
S(add(nrm(G.crate(r_(), 1.2)), .5 * pzz(53)), SH[16], .30, 0, "the great balance: domm") if E_F["row1"] - SH[16] > 1.01 else None; RW_ = []
for k in range(1, 9): S(add(nrm(G.pyramid(r_(), score.STEPS[k - 1])), .5 * timp(41 + k, .25)), E_F[f"row{k}"], .42, -.5, f"ten more pyramids {k}: tamm"); RW_.append(len(SY) - 1)
S(add(2.2 * boom(1.1, 43.6), 1.3 * timp(41, .7), 1.1 * nrm(G.enamel(r_(), .8)), 1.0 * nrm(G.stamp(r_())), .38 * horns((53, 57, 60, 65), .6), .6 * sug(77)), E_F["CUBEWINS"], .95, .45, "THE CUBE IS HEAVIER: DOMMM-tang"); IWIN = len(SY) - 1
S(add(fall(60, 84, F(8), .15), .5 * fwip(.25, 500, 2400)), E_F["PONYFLIES"], .32, -.1, "THE PONY flies: fuuuiii", "start")
S(add(1.0 * nrm(G.whumm(r_(), .5)), .9 * air_(.3), .6 * hat(.8)), E_F["ponylands"], .44, .5, "the pony lands softly: poff")
# ---- EMPTY INSIDE
S(add(nrm(I.felt(50, r_(), .5)), .4 * tok(-4)), SH[17], .22, 0, "a blue evening: domm"); S(nrm(G.flutter(r_(), .35, 9, 800, 3000)), E_F["leaf"], .20, -.4, "one leaf sails past: frr", "start") if not taken(E_F["leaf"], 1.0) else None
S(add(fall(62, 57, .3, .15), .5 * nrm(I.felt(57, r_(), .4))), E_F["sigh"], .24, 0, "his shoulders sink: wuum")
S(add(tok(-3), .6 * pzz(50)), SH[18], .22, 0, "inside: tock"); S(add(nrm(G.boxdoor(r_(), 1.1)), .7 * glas((77, 81), .7), .4 * THUMP()), E_F["BOXOPENS"], .38, px("pea", 543), "the box beside him opens: klack-ting")
for k in (1, 2, 3): S(add(mbx(score.PEAM[k - 1], .35), .5 * pzz(score.PEAM[k - 1] - 12, .15), .3 * tok(7)), E_F[f"peawaves{k}"], .28, px("pea", 548), f"the pea waves with its brows {k}: pi")
# ---- RELAX
S(add(1.3 * boom(.8, 43.6), .9 * timp(41, .5), .8 * glas((77, 81, 84, 89), 1.0), .34 * horns((57, 60, 65, 69), .5, .7)), E_F["WARMLIGHT"], .60, 0, "the sun is back: DAA-ting"); S(add(nrm(G.hopper(r_(), 65, 9, .22)), .5 * hat(1)), E_F["beanhops"], .30, be(566), "he hops: dwip"); S(add(nrm(G.hopper(r_(), 81, 5, .15)), .5 * mbx(89, .3)), H["relax"]["peaHops"][0], .24, px("pea", 570), "the pea hops too: dwi") if H["relax"]["peaHops"][0] - E_F["beanhops"] > 1.01 else None
# ---- IT IS JUST ... SCIENCE
S(add(tok(0), .6 * pzz(65), .4 * THUMP()), SH[20], .26, 0, "it is: tock"); pony(H["proud"]["ponyShuffles"], "again nearer", .30, 2.6)
S(add(nrm(G.hopper(r_(), 72, 7, .18)), .4 * tok(5)), H["proud"]["cubeHops"][0], .26, cu(591), "the cube hops: dwip"); S(add(sug(77), .6 * THUMP()), H["proud"]["cubeHops"][1], .32, cu(598), "it lands: tock"); WI_ = []
for k in range(1, 6):
    m = MOT[k - 1]; x = add(nrm(G.lampclack(r_(), 2 ** (k / 12))), .9 * glas((m, m + 12), .5), .6 * panes(.12, 8))
    if k == 1: x = add(x, 1.9 * boom(.9, 43.6), 1.2 * timp(41, .6), .9 * sug(77), .36 * horns((57, 60, 65, 69), .4))
    S(x, E_F[f"windows{k}"], .85 if k == 1 else .40, (0 if k == 1 else .3 + .1 * k), f"{'SCIENCE: the first windows light up' if k == 1 else 'more windows'} {k}: {'DAMM-ting' if k == 1 else 'clack-ting'}"); WI_.append(len(SY) - 1)
S(add(crowd(.22, 40), .7 * nrm(G.whirr(r_(), .25, 14, 26))), E_F["HATSUP"] + (1 if E_F["HATSUP"] - E_F["windows2"] <= 1 else 0), .28, .3, "hats fly up: rrup")
S(add(crowd(.22, 40, 0, 1, -1), .5 * hat(1.1)), H["science"]["HATSUP"][1], .28, .4, "the hats come down: rrut") if not taken(H["science"]["HATSUP"][1], .4) else None
for k in (1, 2): S(add(1.0 * sug((77, 81)[k - 1]), .9 * THUMP(160, 60, .22, .05), .5 * panes(.15, 10), .5 * timp(41, .3)), E_F[f"jump{k}"], .42, -.1, f"he and the cube land together {k}: TOCK")
# ---- THE LAST LAUGH
S(add(tok(0), .6 * pzz(60)), SH[22], .14, 0, "all quiet: tock"); S(add(nrm(I.woodblock(77, r_())), .7 * pzz(77), .4 * nrm(G.jelly(r_(), 77, .14, 1.5, 13))), C["bubWin"][0], .13, 0, "the comment bubble: plop") if not taken(C["bubWin"][0], 1.0) else None
for k in (1, 2, 3): pony(E_F[f"creep{k}"], f"creeps nearer {k}", .13, 2.4)
S(add(fwip(.12, 600, 2500), .6 * tok(-2)), E_F["TURNS"], .16, be(652), "HE TURNS ROUND: fwip"); S(add(nrm(I.toybrass(77, r_(), .16)), .8 * glas((84, 89), .6), .7 * nrm(G.tile(r_(), 77)), .5 * THUMP()), E_F["ROSETTE"], .26, po(653), "FIRST PRIZE: ta-ting")
S(add(fall(81, 65, F(E_F["rosettethuds"] - E_F["rosettefalls"]) * .9, .12), .3 * tok(4)), E_F["rosettefalls"], .16, po(664), "the rosette slips: fiuu", "start"); S(add(nrm(G.knock(r_(), .9)), .8 * THUMP(150, 60, .2, .045), .4 * pzz(53, .2)), E_F["rosettethuds"], .22, .5, "thud: bomp")
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
def land_(f, w, h): S(add((1.2 * nrm(I.woodblock(93, r_())) if any(0 < f - q < 9 for q in BLOWS) else np.zeros(9)), THUMP(160, 72, .2, .045), .6 * tok(-3), .5 * nrm(I.woodblock({"bean": 74, "pony": 67, "pea": 84}[w], r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, (.26 + .8 * min(h, .12)) * (1.7 if any(0 < f - q < 9 for q in BLOWS) else 1), px(w, f), f"{w} lands")
quiet_ = lambda f: SH[6] <= f < SH[7] or SH[11] <= f < SH[12] or SH[17] <= f < SH[19]      # where nothing is the point, everything small is smaller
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
UNSEEN = {"end", "endF", "textOut", "textBack", "bubbleOff", "to", "from", "cubeTrembles", "faceComes", "cricketStill", "eyesLeftRight", "eyes", "push", "tiersUp", "cameraSwings", "creak", "nod", "DIVE", "rows", "box18"}      # (what fades or flows softly has its sound where it starts; the pushes have theirs at PUSH1 .. 4)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((60, 64, 67)[int(f) % 3], .2)), f, .12 if quiet_(f) else .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 700, 3000, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: a warm afternoon at the fair, the inside of a box, a gigantic empty arena, the desert wind, the blue evening ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
LAP = .6 + .4 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
amb = noise2(1.2, 90, 1500, .0050) + noise2(1.0, 300, 2600, .0045) * LAP * sm(isin(1, 2, 3, 4, 14, 19, 20, 21, 22)) + noise2(1.3, 150, 900, .0040) * sm(isin(5, 6)) + noise2(1.1, 200, 1800, .0065) * LAP * sm(isin(7, 8, 9, 10, 11)) + noise2(1.2, 200, 2200, .0050) * sm(isin(12, 13)) + noise2(.9, 400, 3000, .0060) * LAP * sm(isin(15, 16)) + noise2(1.3, 80, 700, .0055) * sm(isin(17, 18))      # the fair . the box . the arena . the press . the desert . the evening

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
wr[[i for i, w in enumerate(words) if w["w"] in ("SUGAR", "cube!", "ATOMS...", "EMPTY!", "STADIUM...", "PEA!", "THIS", "PYRAMIDS!", "relax!")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in ("LIDSHUTS", "tier4", "SLAM", "CUBELANDS3", "CUBEWINS", "windows1"))]] += 2.0; xs, ys = [], []      # (the first word is spoken into the first note)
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
MARGIN, FIRST_ = 10.8, 12.2; HITS = [*BLOWS, *(E_F[k] for k in ("CUBELANDS", "CROWD"))]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q in (TOP_, E_F["SLAM"], E_F["LIDSHUTS"]) else 1.5) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 23) for k in ({5: .7, 6: .5, 7: 2.4, 8: 2.4, 9: 1.2, 10: 2.6, 11: 1.8, 12: 1.2, 13: 1.2, 16: 1.1, 17: 1.5, 18: 1.3}.get(i, .8),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has (the arena: a lot; inside the box: hardly any)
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
QR = (E_F["WARMLIGHT"], SH[20])                       # (the warm chord of relax! is the star: hardly any effect may push it away)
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
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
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
tmpw = os.path.join(OUT, f"cbS_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1075200 stereo", mx.shape == (2, N), mx.shape)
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
med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in ("LIDSHUTS", "tier4", "SLAM", "CUBELANDS3", "CUBEWINS", "windows1")}
chk("big moments clearly bigger: every big moment >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {top(b3, E_F[k_]):.1f}" for k_ in ("CUBELANDS", "CROWD", "PUSH1", "THUD", "WARMLIGHT")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("THE CUBE OUTWEIGHS THE PYRAMIDS: the biggest hit of the film (bed, >= .8 dB over all others)", bl["CUBEWINS"] >= max(q for k_, q in bl.items() if k_ != "CUBEWINS") + .8 and abs(int(np.argmax(b3)) - E_F["CUBEWINS"]) <= 3, f"{bl['CUBEWINS']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
cen1 = lambda x, a_, L: cen(np.stack([x, x]), a_, a_ + L * 30)
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("THE PONY klip", "pony"), ("the cube hops", "cube"), ("and LANDS", "cube"), ("the cube lands", "cube"), ("the cube trembles", "cube"), ("the last ones", "cube"), ("his hat", "bean"), ("he hops", "bean"), ("so heavy", "cube"), ("the tray sinks", "cube"), ("the pea waves", "pea"), ("the box beside", "pea"), ("FIRST PRIZE", "pony"), ("the rosette slips", "pony"), ("HE TURNS", "bean"), ("THE PONY", "pony"), *((f"{w} {q}", w) for w in ("bean", "pony", "pea") for q in ("looks", "lands", "blinks")))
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
hkM = SC["hook"].mean(0)[:4800]; w1_ = fine_(tot, 0, 1.5); chk("frame 0: motif and groove are there from the first sample (first 50 ms within 5 dB of the hook)", w1_ > fine_(tot, 0, p1_) - 5 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {fine_(tot, 0, p1_):.1f} dB")
def flux(x, a_, b_e, dist=.045, lo=900, hi=8000):      # onsets: rises of the envelope of everything that is plucked or tapped
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), lo, hi)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.008)), ns(.004)); pk = signal.find_peaks(y, distance=ns(dist), prominence=.10 * y.max())[0]; return pk / SPF
n_on = len(flux(SC["hook"], 0, p1_)); chk("the hook dances (at least 5 onsets a second in the music)", n_on / F(p1_) >= 5, f"{n_on} onsets in {F(p1_):.1f} s")
ups = [lift(SC["hook"], f, m, 2.2) for f, m in zip(MT["hook"], score.MOT)]; chk("THE MOTIF: five notes, every one found in the music at its time, the last on the frame where the cube lands", len(ups) == 5 and min(ups[1:]) > 3 and abs(MT["hook"][-1] - E_F["CUBELANDS"]) < .5, f"last note at frame {MT['hook'][-1]:.1f}, rises {np.round(ups).tolist()} dB")
cw_ = [fine_(tot, 12, E_F["swing"]), fine_(tot, E_F["CROWD"], SH[2])]; chk("EIGHT BILLION: at the swing to the crowd more and more players join in (louder than before it, by at least 1.5 dB)", cw_[1] > cw_[0] + 1.5, f"{np.round(cw_, 1).tolist()} dB")
su_ = [cen(SC["suck"], E_F["SUCK"] + q * 9, E_F["SUCK"] + q * 9 + 8) for q in range(3)]; in_ = [fine_(tot, 0, p1_), fine_(tot, E_F["LIDSHUTS"] + 2, SH[4] - .5)]; ci_ = [low_db(SC["hook"][:, :ns(F(p1_))].mean(0), 250), low_db(SC["inside"][:, ns(F(BT["lid"] + 1)):ns(F(SH[4]))].mean(0), 250)]
chk("SUCK: the band spirals up into the box (higher in every third), and when the lid is shut it plays on, tiny (>= 7 dB softer, no bass)", su_[0] < su_[1] < su_[2] and in_[1] < in_[0] - 7 and ci_[1] < -20, f"centre {np.round(su_).tolist()} Hz, {np.round(in_, 1).tolist()} dB, bass {np.round(ci_).tolist()} dB")
D8 = [E_F[f"door{k}"] for k in range(1, 9)]; dq = [fine_(SC["doors"], a_, b_e) for a_, b_e in ((SH[5], D8[1]), (D8[1], D8[3]), (D8[3], D8[5]), (D8[5], D8[7]))]; dn_ = [len(flux(SC["doors"], a_, b_e)) for a_, b_e in ((SH[5], D8[2]), (D8[4], D8[7]))]; em_ = fine_(tot, SH[6] + 3, SH[7] - 1)
chk("THE DOORS: every door takes one player away (softer and thinner to the end), then EMPTY: the music is gone (>= 18 dB under the hook)", dq[3] < dq[0] - 3 and dq[3] < dq[2] < dq[0] and dn_[1] < dn_[0] and em_ < in_[0] - 18, f"quarters {np.round(dq, 1).tolist()} dB, onsets {dn_}, EMPTY {em_:.1f} dB")
tz = [*MT["tiers"], SH[8]]; tl4 = [fine_(SC["stadium"], a_, min(a_ + 5, b_e)) for a_, b_e in zip(tz, tz[1:])]; tu4 = [lift(SC["stadium"], f, q[-1], 3) for f, q in zip(tz, score.TIERS)]; chk("THE STADIUM: four steps of brass, each on its ring, the last the greatest", min(tu4) > 3 and tl4[3] == max(tl4) and tl4[3] > tl4[0] + 3, f"{np.round(tl4, 1).tolist()} dB, rises {np.round(tu4).tolist()} dB")
pp_ = [fine_(tot, E_F["tier4"], SH[8]), fine_(tot, E_F["PEA"], SH[10] - 1), fine_(tot, SH[11] + 1, SH[12] - 1)]; pu_ = lift(SC["pea"], E_F["PEA"], score.PEAM[0], 3); chk("THE PEA: after the enormous stadium one tiny music box (>= 7 dB softer); NOTHING: hardly any music at all (>= 15 dB under the hook)", pp_[1] < pp_[0] - 7 and pp_[2] < in_[0] - 15, f"stadium {pp_[0]:.1f}, pea {pp_[1]:.1f}, nothing {pp_[2]:.1f} dB")
sp_ = [q[1] - q[0] for q in MT["press"]]; PZ = [SH[12], *C["squeeze"]["puffsUp"]]; HP_ = hp(SC["press"], 400); pc_ = [cen(HP_, a_ + 1, b_e - .5) for a_, b_e in zip(PZ, PZ[1:])]; pl_ = [fine_(SC["press"], a_, b_e) for a_, b_e in zip(PZ, PZ[1:])]; upq = [lift(SC["press"], f, score.MOT[4] + u - (12 if k < 1 else 0), 1.5) for k, (f, u) in enumerate(((q[4], u) for q, u in zip(MT["press"], score.PUSHUP)))]
chk("THE SQUEEZE: the same five notes in every push, higher and higher, faster every time, louder to the end", pc_[4] > pc_[2] > pc_[0] and all(b_ > a_ for a_, b_ in zip(score.PUSHUP, score.PUSHUP[1:])) and all(b_ < a_ + (.25 if JIT else 0) for a_, b_ in zip(sp_, sp_[1:])) and pl_[4] > pl_[0] and np.mean([q > 3 for q in upq]) >= .8, f"frames per note {np.round(sp_, 2).tolist()}, centre {np.round(pc_).tolist()} Hz, {np.round(pl_, 1).tolist()} dB, last note rises {np.round(upq).tolist()} dB")
ev_ = [fine_(tot, SH[14] - 4, SH[14] - .5), fine_(tot, E_F["CUBELANDS3"], E_F["CUBELANDS3"] + 8)]; chk("THIS IS EVERYBODY: from one tiny music box to the whole band (>= 8 dB)", ev_[1] > ev_[0] + 8, f"{np.round(ev_, 1).tolist()} dB")
stz_ = [*MT["steps"], E_F["CUBEWINS"]]; ust = [lift(SC["pyramids"], f, m, 2.2) for f, m in zip(stz_, score.STEPS)]; sl_ = [fine_(SC["pyramids"], a_, max(b_e, a_ + 1)) for a_, b_e in zip(stz_, stz_[1:])]; chk("EIGHTY PYRAMIDS: eight rows, eight steps up, louder and louder (at least seven of eight clearly found)", all(b_ > a_ for a_, b_ in zip(score.STEPS, score.STEPS[1:])) and sum(q > 3 for q in ust) >= 7 and np.mean(sl_[4:]) > np.mean(sl_[:4]) + 1, f"rises {np.round(ust).tolist()} dB, halves {np.mean(sl_[:4]):.1f} -> {np.mean(sl_[4:]):.1f} dB")
bu_ = [fine_(tot, SH[17], SH[19]), fine_(tot, SH[19], SH[20])]; bc_ = [cen(np.concatenate([SC["blue"][:, ns(F(SH[17])):ns(F(SH[18]))], SC["blue2"][:, ns(F(SH[18])):ns(F(E_F["BOXOPENS"]))]], 1), 0, E_F["BOXOPENS"] - SH[17]), cen(SC["relax"], SH[19], SH[20])]; chk("EMPTY INSIDE and relax!: soft and dark, then the sun (>= 5 dB louder, brighter)", bu_[1] > bu_[0] + 5 and bc_[1] > 1.2 * bc_[0], f"{np.round(bu_, 1).tolist()} dB, centre {np.round(bc_).tolist()} Hz")
upw = [lift(SC["science"], f, m, 2.5) for f, m in zip(MT["windows"], score.MOT)]; chk("SCIENCE: the five rows of windows are the five notes of the motif (each found on its frame)", sum(q > 3 for q in upw[1:]) >= 3 and [round(f) for f in MT["windows"]] == [E_F[f"windows{k}"] for k in range(1, 6)], f"rises {np.round(upw).tolist()} dB")
pn = [s_ for s_ in SY if s_[1].startswith("THE PONY ") and s_[1].endswith(("klip", "klop"))]; chk("THE PONY: at least six times, always exactly the same two small notes", len(pn) >= 12 and all(np.array_equal(s_[2], pn[k % 2][2]) for k, s_ in enumerate(pn)), f"at {[round(float(s_[0]), 1) for s_ in pn[::2]]}")
lg_ = [fine_(tot, SH[22], E_F["TURNS"]), fine_(tot, E_F["rosettethuds"], TOTAL)]; chk("THE LAST LAUGH: on tiptoe (>= 8 dB under the hook), then straight back into the fair", lg_[0] < in_[0] - 8 and lg_[1] > lg_[0] + 5, f"{np.round(lg_, 1).tolist()} dB")
pk_ = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 8 dB)", abs(pk_ - fine_(tot, 0, 4)) < 8, f"{pk_:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"block": [G.block(rng(915 + k), q) for k, q in enumerate((-5, 0, 5))], "stamp": [G.stamp(rng(930))], "lid": [G.lid(rng(931), q) for q in (.75, 1.1)], "board": [G.board(rng(932))], "door": [G.boxdoor(rng(925), q) for q in (.8, 1.0, 1.2)], "ring": [G.tier(rng(926), q) for q in (1, 1.26)], "pyramid": [G.pyramid(rng(927), q) for q in (65, 77)], "sugar": [G.block(rng(928), 4)], "boom": [G.boom(rng(935), 1.0, 55)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(hp(G.whirr(rng(940), .2, 10, 18), 300), 200)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .8))] + [low_db(G.swirl(rng(952), .9), 150)]; ru_ = [G.boing(rng(8), .4, 57, 12), G.slide(89, 53, .6, .12), G.slide(72, 89, .13, .15), G.slide(60, 84, .28, .15), G.slide(62, 57, .3, .15), G.hopper(rng(9), 69, 9, .25), G.jelly(rng(10), 64, .35, 3, 11), G.jelly(rng(11), 62, .22, 1.8, 10)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(45, rng(5), .4), I.warmbass(43, rng(5), .4), I.timp(41, rng(5), .5), I.tuba(41, rng(5), .2))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood and panels have a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), flutters and puffs have no bass (< -20 dB), slides and springs are clean round tones (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
stz = [np.ptp([domf(np.pad(x, (0, 9600)), q, .06, .8 * I.m2f(m), 1.25 * I.m2f(m)) for q in (1, 3, 5)]) / I.m2f(m) for m, x in ((m, I.accordion(m, rng(m), .34)) for m in (72, 77, 82))]; chk("the accordion is an instrument, not a voice: one steady note (it moves less than 3 % while it sounds)", max(stz) < .03, np.round(stz, 3).tolist())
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
CKS = [np.diff([m for _, m in score.TH[:4]]).tolist(), np.diff(score.MOT[:4]).tolist()]; IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens like THE FAIR or THE MOTIF (the first three steps)", not [n_ for n_, x in OPEN_.items() if x in CKS], [n_ for n_, x in OPEN_.items() if x in CKS] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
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
