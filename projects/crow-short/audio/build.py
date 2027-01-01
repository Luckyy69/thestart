# Sound for "Never annoy a crow" (CrowShort): 624 frames @ 30 fps, 998400 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# TWO RUNNING SOUNDS: every filed face = the same dry rubber stamp (STAMP), every pair of eyes that opens = the same tiny wooden blink (EYE). The crows' CAW is a small tuned wooden ratchet on one steady note.
# Times AND PLACES come LIVE from the picture on every build: `node out/crow/cues.mjs` (beats, events, cuts, eyes, named frames) + moves.mjs (blinks, turns, landings, the screen x of everybody and every board) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/crow-short/audio/build.py
# Everything is built on a CIRCULAR time line (623 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/crow-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/crow/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "archive", "wall", "walk", "mask", "years", "peek", "facade", "scream", "blown", "nest", "egg", "school", "chicks", "nice", "feast", "gifts", "melt", "sorry", "bread", "wrong", "stare", "tally", "back")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "sq", "kick", "in", "who", "w", "id", "to", "pan", "row", "shown", "shot", "end", "left", "everyFrames", "year", "season", "what") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "eyes"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/crow-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (624, 998400, 52, 48000)
R = np.random.default_rng(20270101); r_ = lambda: rng(int(R.integers(1 << 30)))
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
TOP_ = E_F["WHIP"]                                   # WRONG: the camera lands on the wrong crow
BLOWN = ("WHIP", "STAMPFACE", "MASKON", "YEAR10", "CAW1", "SANDWICH", "SECONDSTROKE")
INTO = (*BLOWN, "CAWB1", "NOTBORN", "HATSON", "FILED")      # the words spoken into them come a little forward
BLOWS = {TOP_: 12.9, E_F["SANDWICH"]: 10.9, E_F["CAW1"]: 10.7, E_F["YEAR10"]: 10.4, E_F["STAMPFACE"]: 10.4, E_F["MASKON"]: 10.2, E_F["CAWB1"]: 8.6, E_F["SECONDSTROKE"]: 9.8, E_F["HATSON"]: 9.0, E_F["NOTBORN"]: 8.6, E_F["FILED"]: 7.5}      # the big moments: so many dB over the median of the bed; WRONG is the biggest hit
BIG = [*BLOWS, 0, *(E_F[k] for k in ("CAW2", "CAW3", "CAWB2", "CAWB3", "ROW1", "ROW2", "ALLSTARE", "FORYOU", "YEAR1", "EGGEYE", "CHICKSTURN", "BOW", "BOSSSITS"))]; LAST_ = {0: 13, TOP_: 3}      # ... and what else may be loud
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [E_F["PLOP"], TOP_]                           # the crumb lands, the wrong crow: nothing rings on into it
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC0 = score.play(C, N, CACHE); SC = {k_: q for k_, q in SC0.items() if k_ != "_raw"}; GROOVE = SC["groove"]; SHOW = sum(q for k_, q in SC.items() if k_ != "groove"); mus = SHOW + GROOVE

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m))
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h)); cg = lambda m, d=.6: nrm(I.cglass(m, r_(), d)); mbx = lambda m, d=.4: nrm(I.mbox(m, r_(), d))
MISS = []; organ_ = lambda ms, d=.2: add(*[nrm(I.organ(m, r_(), d)) for m in ms])
glas = lambda ms, d=.8, w=1: add(*[w * cg(m, d) for m in ms]); air_ = lambda d=.3: nrm(lp(G.puff(r_(), .8, d), 1900)); horns = lambda ms, d=.35, br=.8: add(*[nrm(I.horn(m, r_(), d, br)) for m in ms]); timp = lambda m=46, d=.5: nrm(I.timp(m, r_(), d)); boom = lambda d=.9, f=58.3: nrm(G.boom(r_(), d, f)); hop_ = lambda m, up=7, d=.2: nrm(G.hopper(r_(), m, up, d))
fl = lambda k=1.0: nrm(G.cardflick(r_(), k)); rif = lambda d, r0=26, r1=58, k0=.85, k1=1.2, b=.7: nrm(G.riffle(r_(), d, r0, r1, k0, k1, b)); cl = lambda m=70: nrm(G.cardland(r_(), m)); cas = lambda d=.4, rate=34, ms=(70, 74, 77, 82, 86), k=1.0: nrm(G.cascade(r_(), d, rate, ms, k))
wash = lambda d=.5, lo=350, hi=1500: nrm(bp(G.dust(r_(), d), lo, hi, 1)); glide = lambda d=.4, top=1500: nrm(lp(G.swirl(r_(), d), top))      # water: soft, wide, dry air; never a gurgle, never a bubble
blup = lambda m=67, d=.18: nrm(add(1.0 * nrm(I.marimba(m, r_(), d)), .5 * nrm(I.felt(m, r_(), d))))      # round and wooden: something small under water
brass_ = lambda ms, d=.3: add(*[nrm(I.toybrass(m, r_(), d, 1.0)) for m in ms])
# ---- THE TWO RUNNING SOUNDS, worked out once: to the last sample the same every time
STAMP = nrm(add(1.3 * nrm(G.stamp(rng(811))), .7 * nrm(G.thump(rng(812), 165, 66, .16, .036)), .45 * nrm(G.felthat(rng(813), .9)), .35 * nrm(I.hand(rng(814), 50, .14))))      # a dry rubber stamp on a wooden desk: domp
EYE = nrm(add(1.0 * nrm(G.tok(rng(821), 8)), .8 * nrm(I.woodblock(91, rng(822), .05)), .7 * at(nrm(G.tok(rng(823), 3)), .034)))      # two eyelids of wood: t-tk
def stampf(f, n_, g, p=0): S(STAMP, f, g, p, "STAMP " + n_)
def eyef(f, n_, p=0, g=.26): S(EYE, f, g, p, "EYES " + n_)
def caw(m, d=.19, rate=29):                          # CAW: a small tuned wooden ratchet, one steady note, quick at first and a little slower at its end: a toy, never a bird, never a voice
    y = np.zeros(ns(d + .12)); t0, k = 0.0, 0
    while t0 < d: G.put(y, (1.0 if k == 0 else .72 - .25 * t0 / d) * add(1.0 * nrm(I.xylo(m, rng(830), .09)), .8 * nrm(I.marimba(m - 12, rng(840), .11)), .6 * nrm(I.woodblock(m + 7, rng(850), .06))) * np.exp(-tt(.11) / .020), t0); t0 = round((t0 + (1 + .5 * t0 / d) / rate) * I.m2f(m)) / I.m2f(m); k += 1      # (whole periods: the note stays one note)
    return nrm(lp(fades(y, .0005, .03), 4200))
CAWM = (74, 70, 79)
# ---- THE HOOK: a picnic, a crumb, a very slow look
S(add(1.0 * THUMP(150, 58, .25, .06), .7 * add(pzz(67, .2), pzz(74, .2)), .5 * tok(3)), 0, .34, 0, "he already knows: dum")
S(add(1.0 * nrm(G.flap(r_(), .10, 420, 2100)), .8 * nrm(G.carpet(r_()) if hasattr(G, "carpet") else I.carpet(r_())), .5 * tok(0)), E_F["CLOTHSNAP"], .34, 0, "the picnic cloth snaps: fwlap")
S(add(1.0 * nrm(G.hopper(r_(), 79, 7, .13)), .5 * tok(7)), BT["crumb0"] + .6, .20, .2, "a crumb flies off: dwip")
S(add(1.0 * nrm(G.tuft(r_(), 76, .2)), .9 * tok(4), .8 * mar(76, .2)), E_F["PLOP"], .30, .2, "PLOP, on the hat of the boss: pomp")
S(add(1.0 * nrm(G.tunedcreak(r_(), 55, F(3.4), (16, 26))), .8 * nrm(I.ubass(43, r_(), .3))), E_F["SLOWLOOK"], .30, px("boss", 24), "he looks, very slowly: krrrk")
S(add(1.0 * nrm(G.tunedcreak(r_(), 67, .05, (40, 60))), .8 * tok(5)), E_F["brow"], .24, px("boss", 31), "one brow goes up: krk")
# ---- THE ARCHIVE
S(add(.9 * nrm(G.fwip(r_(), .14, 520, 2200)), .8 * nrm(G.door(r_(), .1)), .5 * tok(-2)), SH[2], .26, .5, "into the archive, the picture slides in: fwip")
stampf(E_F["FILED"], "filed: domp", .5, 0); S(add(1.0 * tok(0), .6 * mar(67)), E_F["FILED"], .18, 0, "the frame hangs: tock")
stampf(E_F["STAMPFACE"], "FACE #1: DOMP", .5, px("b_face", 65)); S(add(1.7 * boom(.7, 58.3), .8 * nrm(G.board(r_())), .6 * timp(43, .4)), E_F["STAMPFACE"], .22, 0, "... and the whole desk shakes: dommm")
S(add(.8 * tok(-4), 1.0 * nrm(I.ubass(43, r_(), .25))), E_F["nod"], .24, px("count", 72), "the accountant nods: tum"); eyef(C["archive"]["pictureLooksDown"], "even the picture looks down: t-tk", 0, .18)
# ---- FOR YEARS: a whole wall is filed
for k, f in enumerate(sorted(set(C["wall"]["picturesLand"]))): stampf(f, f"year after year {k + 1}: domp", .40 + .03 * k, (.6, -.6)[k % 2] * .8)
for k, f in enumerate(C["wall"]["picturesWobble"]):
    if not taken(f, 1.1): S(add(1.0 * tok(-3 + k), .5 * mar(62 + 2 * k, .15)), f, .18, (-.6, 0, .6)[k % 3], f"a picture wobbles {k + 1}: tk")
eyef(E_F["BOSSLOOKS"], "the boss looks at us: t-tk", 0, .28)
# ---- SCIENCE: shoes, a stop, a mask, ten years
for k, f in enumerate(C["walk"]["steps"]): S(add(1.0 * nrm(I.hoof((69, 72, 67)[k % 3], r_())), .8 * nrm(G.knock(r_(), 1.0)), .4 * tok(-5)), round(f) + (1 if k == 0 else 0), .28, px("sb", f), f"the scientists walk {k + 1}: tock")
for d_, w in zip((-2, 0, 2), ("sa", "sb", "sc")): S(add(1.0 * nrm(G.knock(r_(), 1.1 + .1 * d_)), .8 * nrm(I.hoof(67 + 2 * d_, r_())), .7 * THUMP(160, 70, .15, .035)), E_F["STOP"] + d_, .34, px(w, 131), f"{w} stops: tock")
S(add(nrm(G.flap(r_(), .07, 500, 2200)), .8 * tok(3)), E_F["lookup"], .24, 0, "they look up: fwt"); S(nrm(G.tunedcreak(r_(), 58, .14, (26, 40))), E_F["roofcrowslean"], .24, 0, "two crows lean over the edge: krrk")
S(add(1.0 * nrm(G.fwip(r_(), .12, 600, 2600)), .5 * tok(4)), SH[5], .24, 0, "the mask comes down: fwip")
S(add(1.8 * boom(.7, 61.7), 1.2 * nrm(G.felthat(r_(), .8)), 1.0 * nrm(G.board(r_())), .7 * timp(46, .4), .5 * nrm(G.lid(r_(), .9))), E_F["MASKON"], .7, 0, "THE MASK: DOMPF")
S(add(1.0 * nrm(G.board(r_())), .8 * mar(70), .7 * THUMP()), E_F["YEAR1"], .36, 0, "YEAR 1: klack")
for k, f in enumerate(C["years"]["steps"]):
    if not taken(f, .6): S(add(1.0 * nrm(I.hoof((69, 72)[k % 2], r_())), .7 * nrm(G.knock(r_(), 1.1)), (1.0 if k > 2 else 0) * nrm(I.woodblock(81, r_()))), max(round(f), SH[6]), .5 if k > 2 else .26, px("sb", f), f"... and he walks on {k + 1}: tock")
for k, w in enumerate(C["years"]["WIPES"]): S(add(1.0 * nrm(G.swirl(r_(), .2)), .9 * (glas((86, 91), .4) if k == 0 else mbx(84, .3) if k == 1 else pzz(69, .3)), .5 * nrm(G.crowd(r_(), .12, 18))), w["f"], .30, (-.4, .4, -.4)[k], f"the season turns: {w['season']}: fsh-ting")
for k, q in enumerate(C["years"]["numbers"][:-1]):
    if not taken(q["f"], .9): S(add(1.0 * nrm(G.switch(r_(), .9 + .03 * k)), .7 * mar(70 + k, .15)), q["f"], .24, 0, f"YEAR {q['year']}: tk")
S(add(1.9 * boom(.8, 55), 1.1 * nrm(G.board(r_())), .9 * timp(46, .5), .8 * mar(74, .4), .5 * at(nrm(G.deskbell(r_(), .5)), .03)), E_F["YEAR10"], .8, 0, "YEAR 10: DOMM-ding")
# ---- THE MASK PEEKS OUT, every eye opens, every head turns
P0_, P1_ = C["peek"]["rises"]; S(add(1.0 * nrm(G.grass(r_(), F(P1_ - P0_) * .9)), .7 * nrm(G.tunedcreak(r_(), 60, F(P1_ - P0_) * .8, (18, 30)))), P0_, .26, 0, "the mask rises behind the hedge: krrrk", "start")
for k, q in enumerate(C["eyes"]):
    if not taken(q["f"], .4) or True: eyef(max(q["f"] - 1, max([0] + [a for a in CUTS if a <= q["f"]])), f"a new pair {k + 1}: t-tk", q["pan"] * .8)
for k, f in enumerate(C["peek"]["chicksOpenOneEye"]):
    if not taken(f, .9): eyef(f, f"a chick opens one eye {k + 1}: t-tk", px(f"chick{k}", f))
for k, q in enumerate(C["facade"]["TURNS"]): S(add(1.0 * nrm(G.flap(r_(), .08, 450, 2000)), 1.0 * nrm(G.knock(r_(), .9 + .08 * k)), .7 * mar((58, 62, 67, 70, 74)[k % 5], .2)), q[0], .34, (-.5, .5, -.5, .5, 0)[k % 5], f"a head turns round {k + 1}: fwt-tock")
S(add(1.0 * nrm(I.kick(r_(), .2)), .9 * nrm(G.lid(r_(), .9)), 1.2 * EYE), E_F["ALLSTARE"], .44, 0, "and ALL of them stare: tack")
# ---- CAW: three toy ratchets, three more
for i, (a_, n_) in enumerate((("CAW", C["scream"]), ("CAWB", C["blown"]))):
    for k in range(3):
        f = E_F[f"{a_}{k + 1}"]; S(add(1.25 * caw(CAWM[k] - 2 * i * (k > 0)), .5 * nrm(G.board(r_())), (1.5 if k == 0 else .5) * boom(.6 if k == 0 else .3, 61.7), (.7 if k == 0 else 0) * timp(43, .4)), f, ((.9, .5, .5), (.8, .6, .34))[i][k], n_["pan"][k], f"{a_} {k + 1}: krrrrk")
# ---- NOT BORN YET
S(add(.9 * nrm(G.hatch(r_(), 1.0)), .7 * tok(-3), .4 * mar(58)), SH[11], .24, 0, "up to the nest: klapp")
for k in (1, 2): S(add(1.0 * nrm(G.rattle(r_(), .14, 1.3)), .6 * nrm(G.grass(r_(), .1)), .5 * mar((62, 65)[k - 1], .2)), E_F[f"WIGGLE{k}"], .30, px("t_egg", E_F[f"WIGGLE{k}"]), f"the egg wiggles {k}: trrk")
eyef(C["nest"]["grannyLooksAtUs"], "granny looks at us: t-tk", px("granny", 297))
S(add(.8 * nrm(G.fwip(r_(), .1, 520, 2000)), .6 * tok(-3)), SH[12], .22, 0, "closer: fwip"); S(add(1.0 * nrm(G.latch(r_(), .9)), 1.0 * nrm(G.lid(r_(), 1.2)), .5 * THUMP()), C["egg"]["SHUTTER"][0], .30, 0, "a little shutter in the egg: klick-klack")
eyef(C["egg"]["SHUTTER"][1], "THE EGG: one grim eye: t-tk", 0, .34); S(add(1.6 * boom(.6, 65.4), 1.1 * nrm(G.board(r_())), .7 * mar(69), .6 * timp(45, .4)), E_F["NOTBORN"], .6, 0, "NOT BORN YET: DOMM")
if not taken(C["egg"]["blink"], 1): eyef(C["egg"]["blink"], "the egg blinks: t-tk", 0, .2)
# ---- CROW SCHOOL
S(add(.9 * nrm(G.door(r_(), .1)), .8 * nrm(G.lid(r_(), 1.0))), SH[13], .26, 0, "the classroom: klapp")
for k in (1, 2, 3): S(add(1.0 * nrm(G.knock(r_(), .9)), .9 * nrm(I.taiko(r_(), 50, .2, .6)), .7 * tok(-5), .5 * mar((55, 58, 62)[k - 1], .2)), E_F[f"nod{k}"], .42, 0, f"all the chicks nod {k}: tomm")
S(add(1.0 * nrm(G.flap(r_(), .08, 450, 2100)), .8 * nrm(G.knock(r_(), 1.2)), .5 * THUMP()), C["chicks"]["TURN"][0], .34, 0, "the chicks turn round: fwt"); eyef(E_F["CHICKSTURN"], "six grim eyes: t-tk", 0, .3)
S(add(1.0 * nrm(G.knock(r_(), .9)), .9 * nrm(I.taiko(r_(), 50, .2, .6)), .6 * mar(58, .2)), E_F["nodall"], .36, 0, "one nod: tomm")
S(add(1.7 * boom(.6, 61.7), 1.4 * nrm(G.felthat(r_(), .9)), .8 * nrm(G.lid(r_(), .9)), .6 * mar(70)), E_F["HATSON"], .6, 0, "THE HATS DROP: POMPF")
S(nrm(G.felthat(r_(), 1.25)), E_F["HATSON"] + 1.7, .24, .5, "and the last little hat: pomp")
# ---- BE NICE
S(add(.9 * glide(.35, 1700), .7 * mar(79), .5 * tok(4)), SH[15], .24, 0, "a friendlier light: fssh-ting"); S(add(1.0 * nrm(G.clicks(r_(), 7, .03, 3)), .8 * mar(81, .2)), E_F["CRUMBSSEEN"], .26, px("boss", 391), "crumbs! tk-tk-ting")
S(add(1.0 * hop_(74, 7, .15), .8 * tok(4), .6 * mbx(86, .3)), E_F["HAPPYHOP"], .28, 0, "something like joy: dwip")
S(add(.7 * nrm(G.fwip(r_(), .1, 520, 2000)), .8 * tok(0)), SH[16], .22, 0, "at the plate: fwip")
for k in (1, 2, 3, 4): S(add(1.0 * tok((7, 4, 9, 5)[k - 1]), .9 * nrm(I.woodblock((84, 81, 86, 82)[k - 1], r_(), .07)), .6 * at(tok((3, 7, 4, 9)[k - 1]), .055)), E_F[f"munch{k}"], .30, (0, -.4, .4, 0)[k - 1], f"a crumb is picked {k}: tk-tk")
for f in C["feast"]["othersHop"]:
    if not taken(f, 1): S(add(1.0 * hop_(69, 5, .11), .7 * tok(2)), f, .22, (-.4, .4)[f % 2], "they hop: dwip")
S(add(1.0 * hop_(67, 9, .18), 1.0 * nrm(G.felthat(r_(), 1.2))), E_F["hathop"], .26, 0, "the hat hops: dwip-pomp") if not taken(E_F["hathop"], .5) else None
# ---- THE PRESENTS: small, shiny, each with its own note
S(add(.8 * glide(.4, 1500), .8 * mbx(79, .5)), SH[17], .22, 0, "early light: fssh-ting")
for k, f in enumerate(C["gifts"]["crowHops"]): S(add(1.0 * hop_((62, 65, 69)[k % 3], 7, .14), .6 * tok(-2)), f, .24, px("count", f), f"the proud crow hops {k + 1}: dwip")
S(add(1.0 * nrm(G.tile(r_(), 79)), .9 * mbx(79, .7), .6 * tok(3)), E_F["BUTTON"], .36, -.5, "a button: tick-ting"); S(add(1.1 * glas((84, 88), .8), .8 * mbx(84, .7), .6 * tok(5)), E_F["PEBBLE"], .36, 0, "a glass pebble: tinng"); S(add(1.0 * nrm(I.triangle(r_(), .5)) * .5, 1.0 * mbx(88, .7), .8 * nrm(G.latch(r_(), 1.3))), E_F["KEYTAG"], .36, .5, "a key tag: klick-ting")
S(add(1.1 * nrm(G.board(r_())), .9 * add(mbx(79, .8), mbx(84, .8), mbx(88, .8)), .7 * THUMP()), E_F["FORYOU"], .44, 0, "FOR YOU: klack-tinng")
S(add(1.0 * nrm(I.felt(60, r_(), .6)), .8 * nrm(I.harp(72, r_(), .6)), .5 * mbx(91, .6)), E_F["MELT"], .26, 0, "he melts: domm-ting")
for k, f in enumerate(C["melt"]["glints"]):
    if not taken(f, 1): S(mbx((86, 91, 88)[k % 3], .5), f, .2, (-.5, 0, .5)[k % 3], f"a glint {k + 1}: ting")
# ---- SORRY, with a big SANDWICH
S(add(1.0 * nrm(G.grass(r_(), .12)), .9 * nrm(G.knock(r_(), 1.1))), SH[19], .24, px("bean", 484), "he comes on tiptoe: tp")
for k, f in enumerate((SH[19] + 4, C["sorry"]["walksIn"][1] - 2)):
    if not taken(f, 1): S(add(1.0 * nrm(G.grass(r_(), .09)), .8 * nrm(I.hoof((67, 69)[k], r_()))), f, .22, px("bean", f), f"tiptoe {k + 2}: tp")
S(add(1.1 * nrm(G.board(r_())), .9 * mar(65), .8 * nrm(G.felthat(r_())), .6 * THUMP()), E_F["BOW"], .42, .5, "SORRY, and he bows: klack")
S(add(.9 * nrm(G.fwip(r_(), .16, 420, 1900)), .6 * THUMP()), SH[20], .26, 0, "here it comes: fwip")
D_ = F(E_F["SANDWICH"] - BT["bread0"]) - .03; S(add(1.0 * nrm(G.rub(r_(), D_, 320, 1500)), .5 * nrm(G.rolling(D_, 41))), BT["bread0"] + .4, .30, .7, "something huge slides in: rrrrm", "start")
S(add(2.0 * boom(.9, 55), 1.3 * nrm(G.crate(r_(), .95)), 1.2 * nrm(G.felthat(r_(), .7)), .9 * timp(43, .6), .30 * brass_((62, 67, 70, 74, 79), .3)), E_F["SANDWICH"], .9, 0, "THE SANDWICH: DOMPF")
S(add(1.0 * hop_(72, 7, .14), .7 * tok(3)), C["bread"]["beanHops"][1] + 1, .26, px("bean", 540), "he hops for joy: dwip-tock")
# ---- WRONG: the biggest hit, then nothing, then one blink
S(add(.9 * nrm(G.fwip(r_(), F(5), 400, 2000)), .5 * tok(0)), SH[21], .24, 0, "over to the boss: fwwip")
S(add(2.5 * boom(.20, 55), 1.7 * nrm(I.kick(r_(), .2)), 1.3 * nrm(G.stamp(r_())), 1.2 * nrm(G.crate(r_(), .95))[:ns(.18)], .8 * timp(43, .2)), TOP_, 1.0, 0, "WRONG: DOMP, and everything stops")
S(add(1.0 * tok(-5), .7 * nrm(G.felthat(r_(), 1.1))), E_F["TOURIST"], .06, 0, "TOURIST: pff")
eyef(E_F["blinktourist"], "THE WRONG CROW: one tiny blink: t-tk", 0, .26)
# ---- they all look at BEAN
for k in range(1, 6):
    f = E_F[f"stare{k}"]
    if not taken(f, .9): eyef(f, f"another one looks at him {k}: t-tk", (-.5, 0, .5, -.4, .3)[k - 1], .22)
# ---- THE LAST LAUGH
S(add(.9 * nrm(G.fwip(r_(), .12, 520, 2200)), 1.0 * hop_(69, 7, .13), .6 * tok(2)), SH[23], .26, 0, "the wrong crow is delighted: dwip")
S(add(1.0 * hop_(74, 7, .13), 1.0 * nrm(G.wheels(r_(), F(6), 24, 30)), .6 * nrm(G.rub(r_(), F(6), 320, 1500))), E_F["RIDESOFF"], .28, px("tour", 592), "off with the sandwich: trrrr; FORGIVE HIM?: blop")
S(add(1.0 * nrm(G.slidein(r_(), F(4))) * .3, 1.0 * nrm(G.rub(r_(), F(4.5), 380, 1700)), .6 * tok(-4)), BT["bossIn"], .28, .7, "the boss slides in: fsst", "start")
stampf(E_F["SECONDSTROKE"], "the SECOND stroke: DOMP", .3, 0)
S(add(.8 * nrm(G.fwip(r_(), .16, 420, 1900)), .6 * nrm(G.door(r_(), .1))), SH[24], .24, .6, "back to frame 0: fwip"); S(add(1.0 * nrm(I.ubass(43, r_(), .3)), .9 * nrm(G.knock(r_(), .9)), .8 * nrm(G.felthat(r_()))), E_F["BOSSSITS"], .32, 0, "he sits behind him again: domp")
eyef(C["back"]["looksDown"], "and looks down at him: t-tk", 0, .26)
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
def land_(f, w, h): S(add((1.2 * nrm(I.woodblock(93, r_())) if any(0 < f - q < 9 for q in BLOWS) else np.zeros(9)), THUMP(160, 72, .2, .045), .6 * tok(-3), .5 * nrm(I.woodblock({"bean": 74}.get(w, 70), r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, (.26 + .8 * min(h, .12)) * (1.7 if any(0 < f - q < 9 for q in BLOWS) else 1), px(w, f), f"{w} lands")
quiet_ = lambda f: TOP_ < f < 588 or E_F["PLOP"] < f < E_F["PLOP"] + 9      # where nothing is the point, everything small is smaller
for h in MV["lands"]:
    if not taken(h["f"] % TOTAL, 1.0): land_(h["f"] % TOTAL, h["who"], h["h"])
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .14 if quiet_(f) else .26, px(w, f), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:      # ordinary blinks are heard only when nothing else is
    f = q["f"]
    x_ = XS[q["who"]][f]
    if not taken(f, 4.5) and not any(0 <= f - c <= 4 for c in CUTS) and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in ("pan", "shown", "to", "left", "everyFrames")] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "textOut", "textBack", "bubbleOff", "to", "crumbFlies", "looksUp", "SLOWLOOK", "look0", "beanGulps", "pictureSlides", "pic0", "rowFromRight", "rowFromLeft", "picturesWobble", "wave", "steps", "maskFalls", "rises", "peek0", "peek1", "looks", "squint", "browDown", "SHUTTER", "TURN", "grannyTalks", "walksIn", "BOW", "slides", "beanHops", "whip", "touristHops", "smileDies", "beanLooksUp", "grin", "boardSlidesIn", "board0", "hopOn", "RIDESOFF", "BOSSSLIDES", "bossSlides", "back0", "back1", "coatFlutters", "numbers", "WIPES", "pan", "what", "TURNS", "HATS", "browUp", "smiles", "chicksHop", "musicStops"}      # (what fades, slides, wags or flows softly has its sound where it starts or lands)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((60, 64, 67)[int(f) % 3], .2)), f, .12 if quiet_(f) else .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 700, 3000, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: the evening park, the archive and the school ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), .8 * np.stack([colored(N, q_, slope)] * 2) + .6 * np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
LAP = .7 + .3 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
amb = noise2(1.3, 90, 1100, .0050) + noise2(1.0, 300, 2600, .0070) * LAP * sm(isin(1, 4, 5, 6, 7, 8, 9, 10, 11, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24)) + noise2(1.2, 120, 1000, .0055) * sm(isin(2, 3, 12, 13, 14))      # the park (a soft air in broad trees) . indoors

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
wr[[i for i, w in enumerate(words) if w["w"] in ("ONE", "FACE...", "YEARS!", "MASK...", "TEN", "SCREAMED", "BORN", "TOLD", "NICE", "PRESENTS!", "SORRY...", "SANDWICH...", "WRONG")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in INTO)]] += 2.0; wr[[i for i, w in enumerate(words) if w["s"] - .1 <= F(TOP_) <= w["e"]]] += 1.5; wr[[i for i, w in enumerate(words) if w["e"] - w["s"] < .1 and any(w["s"] - .01 <= F(E_F[k]) <= w["e"] for k in BLOWN)]] += 2.5; xs, ys = [], []      # (the first word is spoken into the first note)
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
MARGIN, FIRST_ = 11.7, 12.4; HITS = [*BLOWS]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q in (TOP_, E_F["SANDWICH"], E_F["CAW1"]) else 2) for q in BLOWS))])      # the blow is the star: the SHOW step back for it; THE GROOVE hardly does
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 25) for k in ({2: 1.5, 3: 1.6, 8: 1.3, 9: 1.3, 13: 1.5, 14: 1.5, 17: 1.8, 18: 1.8}.get(i, 1.0),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has
CD_ = 10 ** (CDIP / 20)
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
    dry_, sfx = render(); mk = musk(); mkS = np.maximum(mk, 10 ** (-2.4 / 20)) * 10 ** (-3.0 * duck / 20); mk = mk * 10 ** (-3.0 * duck / 20); bed = circ(lambda z: hp(z, 28), (SHOW * CD_ * mk + GROOVE * mkS + sfx * 10 ** (-1.5 * duck / 20) + amb) * LEAN)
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
    B = sum(fine(q) * x for q, x in zip(G3, T3_)); global MUSB, GB_; GB_ = curve_g(gb); MUSB = LEAN * (SHOW * CD_ * mk + GROOVE * mkS) * 10 ** (fine(curve_g(g)) / 20)      # MUSB: the music alone, as it sits in the mix
    B = circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), guard(B)); rs_, rf_ = ratios(B), ratiosF(B)
    for i in HITW: SLK[i] = np.clip(SLK[i] + .8 * min(rs_[i] - want[i], rf_[i] - FULL_[i]), 0, 2.5)
    return dry_, sfx, bed, g, B
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
cd = lambda a, b: (a - b + TOTAL / 2) % TOTAL - TOTAL / 2      # frames from b to a, over the loop
CHORDS = []
def audible(B, g, mono=False):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    cg_ = curve_g(g); CV = [10 ** (-1.5 * duck / 20) * 10 ** (fine(q * cg_ + e_) / 20) for q, e_ in ((.45, GB_), (1.0, 0 * GB_), (KXB, 0 * GB_))]; aud = []      # (bass, middle and highs give way differently, see make_bed)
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
QR = (TOP_, TOP_ + 5)                       # (WRONG is the star: hardly any effect may push it away)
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
            if k in BLOW: DIP[k] = min(DIP[k] + 1.5, 5); continue                    # (a big blow has its own size: only the music gives way)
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
tmpw = os.path.join(OUT, f"krS_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 998400 stereo", mx.shape == (2, N), mx.shape)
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
med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in BLOWN}; ev_ = lambda n_: top(b3, E_F[n_])
chk("big moments clearly bigger: every big moment >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {ev_(k_):.1f}" for k_ in ("FILED", "CAWB1", "NOTBORN", "HATSON", "FORYOU")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("WRONG is the biggest hit of the film (bed, >= .8 dB over all others)", bl["WHIP"] >= max(q for k_, q in bl.items() if k_ != "WHIP") + .8 and abs(int(np.argmax(b3)) - TOP_) <= 3, f"{bl['WHIP']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
cen1 = lambda x, a_, L: cen(np.stack([x, x]), a_, a_ + L * 30)
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("he looks, very slowly", "boss"), ("one brow", "boss"), ("FACE #1", "b_face"), ("the accountant nods", "count"), ("sa stops", "sa"), ("sc stops", "sc"), ("the egg wiggles", "t_egg"), ("granny looks at us", "granny"), ("crumbs!", "boss"), ("he comes on tiptoe", "bean"), ("the proud crow hops", "count"), ("a chick opens one eye 1", "chick0"), ("a chick opens one eye 3", "chick2"), *((f"{w} {q}", w) for w in ("bean", "tour") for q in ("looks", "lands", "blinks")))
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
MT = score.times(C); f_m = I.m2f; RAW = SC0["_raw"]
def share_lev(x, a_, b_e, fq): i0 = ns(F(a_)); k_ = np.arange(i0, i0 + max(ns(F(b_e - a_)), 600)); y = x.mean(0)[k_ % N] * np.hanning(len(k_)); return 20 * np.log10(np.abs(np.sum(y * np.exp(-1j * TAU * fq * k_ / SR))) / len(k_) + 1e-6)      # how strong one pitch is
def lift(x, f, m, up=3.0): return max(share_lev(x, f + .3, f + .3 + min(up, 3), f_m(m) * q) - share_lev(x, f - 2.2, f - .2, f_m(m) * q) for q in (1, 2))
hkM = SC["hook"].mean(0)[:4800]; w1_ = fine_(tot, 0, 1.5); hk_ = fine_(tot, 0, MT["plop"]); chk("frame 0: the music is there from the first sample (first 50 ms within 5 dB of the hook)", w1_ > hk_ - 5 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {hk_:.1f} dB")
# --- THE GROOVE: always a little too calm
CL_ = ns(F(score.CELL * C["beatP"])); in_, st_ = ns(F(MT["in"])) + 200, ns(F(MT["stop"])) - ns(.02); k_ = np.arange(in_, min(in_ + CL_, st_ - CL_)); dif_ = max(float(np.abs(RAW[:, k_[k_ + q * CL_ < st_] + q * CL_] - RAW[:, k_[k_ + q * CL_ < st_]]).max()) for q in (1, 2)); bk_ = ns(F(MT["back"])) + 200; q_ = np.arange(bk_, N); ref_ = RAW[:, (q_ - N) % CL_ + CL_]
chk("THE GROOVE never hurries: every round is the same to the last sample, and after WRONG it runs exactly into frame 0", dif_ < 1e-6 and float(np.abs(RAW[:, bk_:] - ref_).max()) < 1e-6 and float(np.abs(RAW[:, :ns(.3)] - RAW[:, CL_:CL_ + ns(.3)]).max()) < 1e-6, f"largest difference {dif_:.1e}; silent {MT['plop']} .. {MT['in']} and {MT['stop']} .. {MT['back']}")
ups = [lift(RAW, f * C["beatP"] + score.CELL * C["beatP"], m, 2.2) for f, m, _ in score.TH]; chk("the reed's tune is found note by note (all but two)", sum(q > 3 for q in ups) >= len(ups) - 2, f"rises {np.round(ups).tolist()} dB")
o_p = round((SH[15] + 6) / C["beatP"]) * C["beatP"]; pc_ = {"hook": [round(lift(SC["hook"], b * 6, m, 1.6)) for b, m, _ in score.PIC if 0 < b * 6 < MT["plop"] - 1], "be nice": [round(lift(SC["nice"], o_p + b * 12, m, 2)) for b, m, _ in score.PIC if SH[15] + 1 < o_p + b * 12 < SH[17] - 1]}; chk("BEAN's picnic tune is really there, broken off in the hook and in full when he is nice (at least 3 of 4 notes)", all(sum(q > 2 for q in v_) >= .74 * len(v_) for v_ in pc_.values()) and len(pc_["hook"]) < len(score.PIC), pc_)
pl_ = [fine_(tot, 2, MT["plop"] - .3), fine_(tot, MT["plop"] + .8, MT["in"] - .5)]; chk("THE CRUMB: the music breaks off (>= 30 dB) until he looks", pl_[1] < pl_[0] - 30, f"{np.round(pl_, 1).tolist()} dB")
o_g = 12 * round(SH[17] / 12); gf_ = [round(lift(SC["gifts"], o_g + b * 12, m, 2)) for b, m, _ in score.GIFT if o_g + b * 12 > SH[17]]; gb_ = fine_(SHOW * g_, SH[17] + 2, SH[19] - 2) - fine_(GROOVE * g_, SH[17] + 2, SH[19] - 2); chk("THE PRESENTS: the music box is alone (>= 6 dB over the groove) and plays its tune (3 of 4 notes)", gb_ >= 6 and sum(q > 2 for q in gf_) >= .74 * len(gf_), f"{gb_:.1f} dB, {gf_}")
# --- THE TWO RUNNING SOUNDS
same_s = lambda key, X: [s_ for s_ in SY if s_[1].startswith(key)]; sa_, ea_ = same_s("STAMP ", STAMP), same_s("EYES ", EYE); pre_ = lambda s_, X: np.array_equal(s_[2], X / (np.abs(X).max() + 1e-12)); eyes_ = [min(abs(s_[0] - q["f"]) for s_ in ea_) for q in C["eyes"]]
chk("every filed face is the same stamp, every new pair of eyes the same wooden blink, to the last sample", all(pre_(s_, STAMP) for s_ in sa_) and all(pre_(s_, EYE) for s_ in ea_) and max(eyes_) <= 1 and len(sa_) >= 6, f"{len(sa_)} stamps, {len(ea_)} blinks ({len(eyes_)} pairs in windows and hedges)")
chk("the stamp is dry (after 120 ms >= 25 dB down), the blink is tiny (over after 90 ms)", rms(STAMP[ns(.12):]) < rms(STAMP[:ns(.05)]) - 25 and rms(EYE[ns(.09):]) < rms(EYE[:ns(.04)]) - 25, f"{rms(STAMP[ns(.12):]) - rms(STAMP[:ns(.05)]):.0f}, {rms(EYE[ns(.09):]) - rms(EYE[:ns(.04)]):.0f} dB")
# --- THE CAW: a toy ratchet
cw_ = [caw(m) for m in CAWM]; cc_ = [cen1(x, 0, .2) for x in cw_]; cs_ = [np.ptp([domf(np.pad(x, (0, 9600)), q, .09, .9 * I.m2f(m), 1.11 * I.m2f(m)) for q in (0, 1.5, 3)]) / I.m2f(m) for x, m in zip(cw_, CAWM)]; cp_ = [len(signal.find_peaks(ndimage.gaussian_filter1d(np.abs(x), ns(.003)), prominence=.06 * ndimage.gaussian_filter1d(np.abs(x), ns(.003)).max())[0]) for x in cw_]
chk("CAW is a small wooden ratchet on one steady note: at least 4 separate knocks, the pitch never bends (< 3 %), never shrill (centre under 1800 Hz, over 3 kHz < -14 dB), short (< .35 s)", min(cp_) >= 4 and max(cs_) < .03 and max(cc_) < 1800 and max(share_db(x, 3000, 20000) for x in cw_) < -14 and max(len(x) for x in cw_) < ns(.35), f"{cp_} knocks, pitch {max(cs_):.3f}, centre {np.round(cc_).tolist()} Hz, highs {max(share_db(x, 3000, 20000) for x in cw_):.0f} dB")
# --- WRONG
bt_ = E_F["blinktourist"]; wr_ = [fine_(tot, TOP_ - 12, TOP_ - .3), fine_(tot, TOP_ + .8, MT["back"] - .6)]; alone_ = [s_[1] for s_ in SY if E_F["TOURIST"] + .5 < s_[0] < min(bt_ + 3, SH[22]) and s_[1]]; q0_, q1_ = fine_(b1, min(TOP_ + 6, bt_ - 2), bt_ - .2), fine_(b1, bt_ - .1, bt_ + 2.5)
chk("WRONG: the music stops dead (>= 35 dB), then one single tiny blink and nothing else beside it", wr_[1] < wr_[0] - 35 and len(alone_) == 1 and q1_ > q0_ + 7 and bl["WHIP"] - q1_ > 12, f"music {np.round(wr_, 0).tolist()} dB; {alone_}; the blink {q1_:.1f} over {q0_:.1f} dB")
bk2 = [fine_(GROOVE * g_, MT["back"], MT["back"] + 12), fine_(SHOW * g_, MT["back"], SH[23] - .5)]; chk("... and the smug groove comes back by itself", bk2[0] > bk2[1] + 30, f"{np.round(bk2, 1).tolist()} dB")
pk2 = fine_(tot, TOTAL - 12, TOTAL - .2); chk("THE LOOP: the last beat is nearly as loud as the first (no hole, no step: within 9 dB)", abs(pk2 - fine_(tot, 0, 12)) < 9, f"{pk2:.1f} -> {fine_(tot, 0, 12):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"stamp": [STAMP], "board": [G.board(rng(932))], "crate": [G.crate(rng(926), q) for q in (.95, 1.2)], "boom": [G.boom(rng(935), 1.0, 58.3)], "hat": [G.felthat(rng(936), q) for q in (.7, 1.25)], "knock": [G.knock(rng(937), q) for q in (.9, 1.3)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}
ru_ = [G.hopper(rng(9), 74, 7, .15), G.hopper(rng(9), 67, 9, .18), G.hopper(rng(9), 79, 7, .13)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(43, rng(5), .4), I.warmbass(43, rng(5), .4), I.timp(43, rng(5), .5), I.tuba(43, rng(5), .2))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood and panels have a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), slides and springs are clean round tones (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
reed_ = lambda m: lp(add(1.0 * nrm(I.clarinet(m, rng(m), .34)), .30 * nrm(I.mutebrass(m, rng(m), .34, .6, m)), .35 * nrm(I.marimba(m, rng(m), .3))), 2300); stz = [np.ptp([domf(np.pad(reed_(m), (0, 9600)), q, .06, .8 * I.m2f(m), 1.25 * I.m2f(m)) for q in (1, 3, 5)]) / I.m2f(m) for m in sorted({m for _, m, _ in score.TH})]; chk("the reed is an instrument, not a voice: one steady note (it moves less than 3 % while it sounds)", max(stz) < .03, np.round(stz, 3).tolist())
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("landing", h["f"]) for h in MV["lands"]} | {("head " + h["who"], h["f"]) for h in HEADS} | NAMEDF | {("bubble", BT["bubble"])}      # (every named frame of the picture)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a small dry knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and all(MV[k_] == MV2[k_] for k_ in MV if k_ != "xs"); chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones, TV themes, start sounds and our last films (intervals in semitones, any key): longest shared run
KNOWN = {k_: np.diff([int(x) for x in s.split()]).tolist() for k_, s in KNOWN.items()}
CKS = [np.diff([m for _, m, _ in t_[:4]]).tolist() for t_ in (score.TH, score.PIC, score.GIFT)]; IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens like the groove, the picnic or the music box (the first three steps)", not [n_ for n_, x in OPEN_.items() if x in CKS], [n_ for n_, x in OPEN_.items() if x in CKS] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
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
