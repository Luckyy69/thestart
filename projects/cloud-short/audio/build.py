# Sound for "That CLOUD weighs as much as 300 cars" (CloudShort): 636 frames @ 30 fps, 1017600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/cloud/cues.mjs` (beats, events, cuts, named frames, tags) + moves.mjs (blinks, heads, landings, floors, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/cloud-short/audio/build.py
# Everything is built on a CIRCULAR time line (635 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/cloud-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/cloud/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "tower", "crush", "one", "sea", "small", "air", "bump", "fat", "heavy", "fall", "rain", "lanes", "last", "jam", "next")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "sq", "kick", "in", "who", "w", "id", "to", "pan", "row", "shown") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/cloud-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (636, 1017600, 60, 48000)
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
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; SH[len(SH) + 1] = TOTAL; E_F = {q["id"]: q["f"] % TOTAL for q in EV}
HK_, CR_, FA_, WV_, B1_, B2_, FT_, GO_, LA_ = (E_F[k] for k in ("ALLCARSHONK", "STOPSABOVEHIM", "CARFALLSAPART", "BURSTWAVE", "BUMP1", "BUMP2", "FAT", "GO", "LANESHONK"))
BLOWS = {HK_: 11.5, CR_: 9.9, WV_: 10.2, FT_: 10.6, LA_: 12.8, B1_: 7.6, B2_: 9.4}      # the big blows: so many dB over the median of the bed; the whole sky of cars is the biggest
BIG = [*BLOWS, 0, FA_, GO_]; LAST_ = {0: 3, B1_: 4, FA_: 4, B2_: 6, GO_: 5, LA_: SH[14] - LA_, HK_: SH[3] - HK_, FT_: SH[10] - FT_}      # ... and what else may be loud
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG) or LA_ - 3 * BP <= t_ < SH[14]
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = []                                            # (this film never has a pause without any sound)
WET = make_ir(.55, 811, hf=1.5)
LEAN = np.ones((2, N))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m)); gm = lambda m, d=.35: I.gmal(m, r_(), d); hrn = lambda m, d=.25, k=0: I.carhorn(m, r_(), d, k)
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h)); cg = lambda m, d=.6: nrm(I.cglass(m, r_(), d))
H = {k: C[k] for k in GROUPS}; MISS = []; softair = lambda: nrm(lp(G.puff(r_(), .7, .25), 1500)); MOT = score.MOTIF; HB = BP / 2
# ---- THE CLOUD: always the same three innocent small bells
BELLS = [add(nrm(I.glock(m, rng(300 + k), .7)), .6 * nrm(I.mbox(m, rng(310 + k), .6)), .35 * nrm(I.pizz(m - 12, rng(320 + k), .25))) for k, (_, m) in enumerate(MOT)]
def cloud(fs, g, n_, who="cloud"):
    for k, f in enumerate(fs): S(BELLS[k], f, g, px(who, f), f"THE CLOUD {n_}: {('ting', 'ling', 'dong')[k]}")
# ---- THE WARDEN: always the same dry stamp and the same two notes without any interest
TICK = add(1.25 * nrm(G.stamp(rng(401))), .62 * at(I.warden(rng(402), score.WARD), .085))
def ticket(f, g, n_, p=None): S(TICK, f, g, px("ticket", f) if p is None else p, f"A TICKET {n_}: tock, da-dum")
def flies(f0, f1, n_, g=.24): S(nrm(G.paperfly(r_(), max(F(f1 - f0) * .92, .08))), f0, g, px("ticket", f0 + 1), f"a ticket flies {n_}: frrr", "start") if not taken(f0, 1.6) else None
# ---- THE HORNS: a whole car park honks one note: near and far, left and right, every one its own toy; three groups (left, middle, right) on the same frame
def stack(f, top, chord, g, n_, d=.30, k0=0, low=0.0, air=1.0):
    q = rng(900 + k0); side = [[], [], []]; ms = [top, top - 12, *chord, *[m + 12 for m in chord[:3]], *[m - 12 for m in chord[:2]]]
    for i in range(18):
        m = ms[i % len(ms)] if i > 2 else (top, top - 12, top)[i]; far = i % 3 == 2 and i > 2; w = i % 3; x = I.carhorn(m, q, d * q.uniform(.75, 1.1), (1, 0, 2, 0, 1, 3)[i % 6]); x = .45 * nrm(lp(x, 2600)) if far else (1.0 if i < 3 else .62) * x
        side[w].append(at(x, (0 if i < 3 else q.uniform(.004, .022)) + (.045 + .02 * (i % 4) if far else 0)))
    xs = [lp(add(*s_), 4800) for s_ in side]; xs[1] = add(nrm(xs[1]), low * nrm(G.boom(r_(), .8, 43.6)), low * .7 * nrm(I.timp(41, r_(), .5))) if low else xs[1]
    for w, p_ in ((1, 0), (0, -.8), (2, .8)): S(xs[w], f, g, p_, f"{n_}, {('left', 'middle', 'right')[w]}")
# ---- THE HOOK: an innocent little cloud ... gets a ticket
cloud([q * BP for q, _ in MOT], .28, "says good day")
flies(H["hook"]["ticketFlies"][0], H["hook"]["TICKET"], "at the cloud"); ticket(E_F["TICKETONCLOUD"], .50, "for the cloud")
S(add(nrm(G.tunedcreak(r_(), 74, .16, (22, 34))), .7 * pzz(65), .35 * at(hrn(84, .08, 3), .13)), E_F["slitopens"], .28, px("cloud", 27), "something peeks out of the cloud: krr-bip"); S(add(nrm(G.lid(r_(), 1.5)), .5 * pzz(60)), E_F["slitshuts"], .30, px("cloud", 38), "and shuts again: tock")
# ---- THE TOWER: deck upon deck
for k, i_ in enumerate(("DECK1", "DECK2", "DECK3")): S(add(1.0 * nrm(G.lid(r_(), (1.15, 1.0, .85)[k])), .8 * nrm(G.hopper(r_(), (53, 57, 60)[k], 12, .30)), .5 * THUMP(), *[.40 * hrn(m, .15, (0, 1)[j % 2]) for j, m in enumerate(((65, 69), (65, 69, 72), (65, 69, 72, 77))[k])]), E_F[i_], (.36, .42, .48)[k], (-.35, .35, 0)[k], f"deck {k + 1} unfolds: tock-doing-dut")
FCH, CCH = (65, 69, 72, 77), (64, 70, 72, 76)
stack(HK_, MOT[0][1], FCH, .75, "CARS!: the cloud's own tune on 300 toy horns", .24, 0, 1.8); stack(HK_ + HB, MOT[1][1], FCH, .42, "CARS! 2", .24, 1); stack(HK_ + 2 * HB, MOT[2][1], FCH, .46, "CARS! 3", .34, 2, .5); IHK = [k for k, s_ in enumerate(SY) if s_[1].startswith(("CARS!:", "CARS! 2, middle", "CARS! 3, middle"))]
for k, f in enumerate(H["tower"]["tickets"]): flies(f - 7, f, f"at deck {k + 1}"); ticket(f, .34, f"for deck {k + 1}")
S(nrm(lp(hrn(91, .10, 3), 5000)), HK_ + 3.05 * HB, .20, .75, "one car is late: bip") if HK_ + 3.05 * HB < SH[3] - 1.5 else None
# ---- CRUSH: a huge shadow, and nothing happens
S(add(fall(65, 41, F(max(CR_ - SH[3] - 1, 3)), .35), .3 * nrm(G.rolling(F(CR_ - SH[3] - 2), 41))), SH[3], .34, 0, "a gigantic shadow comes down: whuuu", "start")
S(G.shadow(r_()), CR_, .80, 0, "CRUSH: and stops: DOMMMM"); ICR = len(SY) - 1
S(add(pip(1300), .4 * cg(88, .2)), E_F["oneeyeopens"], .16, px("bean", 141), "one eye opens: tk"); S(I.carhorn(84, rng(777), .17, 3), E_F["carshrugs"], .32, .45, "nothing. one tiny horn: bip"); ITY = len(SY) - 1
# ---- not ONE thing
S(add(pzz(57), .6 * tok(-2), .4 * softair()), E_F["beanpopsup"], .24, px("bean", 158), "he pops up between the cars: plup")
S(add(nrm(G.jelly(r_(), 60, F(8), 2.2, 8)), .5 * nrm(G.tunedcreak(r_(), 72, F(7), (16, 26)))), E_F["carwobbles"], .28, .4, "one car wobbles: wob-ob-ob", "start")
S(add(nrm(G.roller(r_(), .20, 26, 52)), .5 * cg(81, .3)), H["one"]["gridLines"], .24, .4, "lines run over it: trrrt")
def crumble(n=22):      # a horn that falls apart into little square notes
    y = .9 * np.pad(hrn(69, .16, 0), (0, ns(.45))); q = rng(612); sc = (84, 81, 79, 77, 74, 72, 69, 67, 65, 62, 60)
    for i in range(n): G.put(y, q.uniform(.3, .6) * add(gm(sc[min(10, int(i / 2))], .16), .5 * tok(q.uniform(-4, 8))), .03 + .019 * i)
    return y
S(add(crumble(), .7 * nrm(G.crate(r_(), 1.4))), FA_, .52, .4, "and falls apart: DUT-trrrlllrl")
# ---- TRILLIONS: the horns burst into glassy mallets, in a wave from the left to the right
def groups(L_, d=1.0):                                # [{f, pan}]: everything on (nearly) the same moment is one sound
    o = []
    for q in sorted(L_, key=lambda q: q["f"]):
        if o and q["f"] - o[-1][0] <= d: o[-1][1].append(q["pan"])
        else: o.append((q["f"], [q["pan"]]))
    return [(f, float(np.mean(p)), len(p)) for f, p in o]
SCP = (65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91, 93); BU = [q for q in groups(H["sea"]["burst"]) if q[0] - WV_ > .9]; WAVE = []
S(add(1.2 * nrm(G.boom(r_(), .9, 43.6)), .8 * nrm(I.timp(41, r_(), .5)), *[.42 * hrn(m, .12, k % 3) for k, m in enumerate((60, 65, 69, 72, 77))], *[.40 * at(gm(m, .6), .03 + .012 * k) for k, m in enumerate((72, 77, 81, 84, 89, 93))], .6 * nrm(G.lid(r_(), .8))), WV_, .70, -.3, "TRILLIONS: the first car bursts: DUT-tinggg"); WAVE.append(len(SY) - 1)
for k, (f, p, n_) in enumerate(BU): m = SCP[min(k + 1, 12)]; S(add(.55 * hrn(m - 12, .06, k % 2), gm(m, .2), .7 * at(gm(m + 5 if (m + 5) % 12 in (0, 2, 5, 7, 9) else m + 7, .16), .024), .4 * tok(3)), f, .28, .8 * p, f"cars burst, wave {k + 1}: da-ting"); WAVE.append(len(SY) - 1)
for k, f in enumerate(H["sea"]["bigDrops"]):
    if not taken(f, .9): S(add(pzz((77, 81, 84, 89)[k]), .8 * nrm(G.bubblet(r_(), (77, 81, 84, 89)[k] - 12, 4)), .4 * gm((77, 81, 84, 89)[k])), f, .26, (-.6, .6, -.5, .5)[k], f"a big drop pops up {k + 1}: pip")
S(add(*[.6 * gm(m, .6) for m in (77, 81, 84, 89)], .9 * pzz(65), .7 * nrm(G.hopper(r_(), 60, 12, .3)), .5 * THUMP()), E_F["ALLDROPSHOP"], .46, 0, "all of them hop: pa-DING"); S(add(*[.6 * gm(m, .3) for m in (72, 77, 81)], .5 * THUMP(), .5 * pzz(53)), E_F["ALLDROPSHOP"] + 11.5, .28, 0, "and land: ting") if E_F["ALLDROPSHOP"] + 12.5 < SH[6] else None
# ---- so small ... the AIR
S(add(cg(93, .3), .8 * at(cg(96, .3), .09), .3 * tok(9)), E_F["tinywave"], .20, .4, "the smallest drop waves: ti-ting"); S(add(nrm(G.fwip(r_(), .34, 420, 1500)), .5 * at(cg(89, .5), .10), .4 * fall(72, 79, .3, .1)), E_F["breath"], .28, .3, "a little air is enough, off it sails: fff-ting", "start")
S(add(.8 * fwip(.36, 380, 1500), *[.5 * at(nrm(I.harp(m, r_(), .5)), .045 * k) for k, m in enumerate((65, 69, 72, 77, 81))]), E_F["trayslift"], .30, 0, "the trays lift them up: frrr-ding", "start"); S(add(nrm(I.vibes(77, r_(), .7, .5)), .6 * nrm(I.vibes(81, r_(), .7, .5)), .4 * pzz(65)), WF["carries"], .22, 0, "carried: dinggg") if not taken(WF["carries"], 1.5) else None
for q in C["tags"]:
    if q["word"] == "Z" and not taken(q["from"], 1.5) and q["from"] < SH[8] - 2: S(add(nrm(I.mbox(72, r_(), .4, 2.0, .15)), .6 * at(nrm(I.mbox(69, r_(), .4, 2.0, .15)), .10)), q["from"], .16, .45, "one drop sleeps on its tray: ding-dong")
# ---- bump, bump, FAT: every new drop is one step lower, rounder, bigger
for k, d_ in enumerate((353, 362)): S(add(pzz((65, 69)[k], .2), .5 * nrm(G.bubblet(r_(), 72, 3))), SH[8] + d_ - 343, .20, 0, f"two drops hop closer {k + 1}: pip") if SH[8] + d_ - 343 < B1_ - 3 else None
BPS = []
for k, (f, n_) in enumerate(((B1_, "BUMP"), (B2_, "BUMP, bigger"), (FT_, "FAT!"))):
    x = G.bumpdrop(rng(660 + k), score.BUMPS[k], (.15, .5, 1.0)[k]); x = add(1.6 * nrm(x), 1.2 * nrm(G.boom(r_(), 1.0, 43.6)), .5 * nrm(I.majestic(53, r_(), .4)), .5 * nrm(I.tuba(41, r_(), .4))) if k == 2 else x
    S(x, f, (.46, .58, .85)[k], 0, f"{n_}: {('bomp', 'bommp', 'BOMMMP')[k]}"); BPS.append(len(SY) - 1)
S(add(pzz(72, .15), .5 * nrm(I.marimba(65, r_(), .2))), B1_ + 10, .18, 0, "the small ones land beside it: tip") if B2_ - B1_ > 12 else None
S(add(pzz(53), .5 * nrm(G.hopper(r_(), 53, 7, .22))), H["fat"]["hop"], .24, 0, "two more jump on: dup")
# ---- too heavy ... down it goes, with dignity
flies(H["heavy"]["ticketFlies"][0], H["heavy"]["TICKET"], "at the drop"); ticket(E_F["TICKETONDROP"], .50, "is the last straw")
S(add(nrm(G.tunedcreak(r_(), 74, F(SH[11] - E_F["traytips"]) * .55, (12, 22))), .8 * at(nrm(G.tunedcreak(r_(), 69, F(SH[11] - E_F["traytips"]) * .4, (12, 18))), F(5))), E_F["traytips"], .36, -.3, "the tray creaks, in tune: krr-krrrk", "start")
DIG = G.dignified(r_(), F(SH[12] - E_F["fall"] - 1), 81, 53); S(DIG, E_F["fall"], .40, 0, "down it goes, with dignity: fiuuuuuuu", "start"); IDG = len(SY) - 1
S(add(1.0 * nrm(I.timp(41, r_(), .6)), .7 * nrm(I.horn(53, r_(), .4, .8)), .7 * nrm(G.bumpdrop(r_(), 53, .6)), .4 * softair()), GO_, .42, 0, "GO: domm")
for k, f in enumerate(MV["floors"]):
    if not taken(f, 1.0): S(nrm(lp(hrn((77, 74, 72, 69, 67)[min(k, 4)], .12, (3, 0)[k % 2]), 4200)), f, .22, .7, f"a parking deck goes by {k + 1}: dut")
# ---- RAIN: a neat pattern on cap and quay
RN = sorted([(f, "cap", i) for i, f in enumerate(H["rain"]["CAPHITS"])] + [(f, "quay", i) for i, f in enumerate(H["rain"]["wallHits"])]); RIN = []
for k, (f, w, i) in enumerate(RN): m = (65, 72, 69, 77, 74, 81)[k % 6]; S(add(1.0 * mar(m, .4), .45 * gm(m + 12, .25), (.7 * nrm(G.felthat(r_(), 1.2)) if w == "cap" else .6 * nrm(G.block(r_(), 5))), .55 * at(hrn(m + 12, .10, 3), .035)), f, .40 if w == "cap" else .30, px(f"cap{i}", f) if w == "cap" else (.45, .65, -.65)[i % 3], f"a drop on the {w} {i + 1}: tock-bip"); RIN.append(len(SY) - 1)
for q in C["tags"]:
    if q["word"] == "BEEP!" and not taken(q["from"], 1.2): S(hrn(84, .13, 1), q["from"], .26, .4 if q["from"] < 510 else -.4, "a drop honks politely: BEEP")
# ---- THREE HUNDRED CARS: the whole sky honks the tune (the horns of the tune itself are in score.py: every note another car)
stack(LA_, 79, CCH, .92, "THREE HUNDRED CARS: the whole sky honks", .26, 5, 2.3); ILA = len(SY) - 3; stack(LA_ + HB, 88, CCH, .80, "THREE HUNDRED CARS 2", .26, 6); stack(LA_ + 2 * HB, 82, CCH, .72, "THREE HUNDRED CARS 3", .36, 7, .6)
# ---- one DROP
S(add(fall(96, 84, F(10), .1), .3 * nrm(G.bubblet(r_(), 84, 2))), SH[14], .34, 0, "one last tiny drop: fiuu", "start")
S(add(gm(77, .7), .8 * nrm(G.felthat(r_(), 1.1)), .5 * pzz(65)), E_F["LASTDROPLANDS"], .34, px("bean", 576), "it lands on his cap: tup-ting"); S(add(pzz(72, .2), .8 * at(pzz(69, .2), .07)), H["last"]["bows"][0], .20, px("bean", 581), "it bows: di-dum")
S(I.carhorn(77, rng(778), .22, 3), E_F["POLITEBEEP"], .34, px("bean", 586), "and honks once, politely: bip"); IPO = len(SY) - 1
flies(H["last"]["ticketFlies"][0], H["last"]["TICKET"], "at him"); ticket(E_F["TICKETONBEAN"], .50, "for him")
# ---- THE LAST LAUGH: a traffic jam in a puddle, a stamp, an innocent cloud
JAM = []
for k, f in enumerate(H["jam"]["honks"]): S(I.carhorn((89, 93, 88, 91, 86, 93)[k % 6], rng(790 + k), .075, (3, 1)[k % 2]), f, .28, (-.6, -.2, .2, .6, -.8, .8)[k % 6], f"a tiny traffic jam {k + 1}: bip"); JAM.append(len(SY) - 1)
ticket(E_F["TICKETONJAM"], .46, "for the traffic jam")
cloud([SH[16], max(TOTAL - 2 * HB, SH[16] + 3), TOTAL - HB], .30, "innocent, the next one")
S(add(nrm(G.paperfly(r_(), .22)), .4 * fall(79, 72, .2, .1)), E_F["ticketblowsoff"], .24, -.3, "his ticket blows away: frrr", "start"); S(add(pzz(65, .2), .7 * tok(3), .5 * softair()), E_F["cloudstops"], .24, 0, "the next cloud stops above him: tup")
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
def land_(f, w, h): S(add(THUMP(160, 72, .2, .045), .8 * softair(), .5 * nrm(I.woodblock(74 if w == "bean" else 69, r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, (.26 + .8 * min(h, .15)), px(w, f), f"{w} lands")
quiet_ = lambda f: CR_ < f < SH[4] or SH[6] <= f < SH[7] or SH[14] <= f < SH[15]      # where the film holds its breath everything small is smaller
for h in MV["lands"]:
    if LA_ <= h["f"] < SH[14]: S(add(1.0 * nrm(I.timp(48, r_(), .3)), .8 * THUMP(170, 72, .2, .05), .6 * nrm(I.woodblock(77, r_())), .4 * nrm(G.lid(r_(), 1.5))), h["f"], 1.5, px(h["who"], h["f"]), f"{h['who']} lands")      # (in the middle of the big tune: a drum stroke of its own)
    elif not taken(h["f"] % TOTAL, 1.0): land_(h["f"] % TOTAL, h["who"], h["h"])
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if LA_ - 1 <= f < SH[14] and not taken(f, 1.01): S(add(nrm(I.woodblock(89, r_())), 1.3 * nrm(fades(bp(r_().standard_normal(ns(.08)), 5000, 8800, 2) * np.exp(-tt(.08) / .03), .002, .02)), .4 * tok(9)), f, 2.0, px(w, f), f"{w} looks " + ("left" if q["to"] < 0 else "right"))      # (a bright little flap of feathers that the big horns leave room for)
    elif not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .14 if quiet_(f) else .26, px(w, f), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    x_ = XS[q["who"]][f]
    if not taken(f, 4.5) and not SH[13] <= f < SH[14] and not any(0 <= f - c <= 4 for c in CUTS) and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in ("pan", "row")] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "capEnd", "textBack", "bubbleOff", "to", "trayBends", "traysLift", "sails", "beanSinks"}      # (what fades or flows softly: it has its sound where it starts)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((60, 64, 67)[int(f) % 3], .2)), f, .12 if quiet_(f) else .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 700, 3000, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: a harbour in the late sun, the airy inside of the cloud, light rain ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
LAP = .6 + .4 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
amb = noise2(1.2, 90, 1500, .0045) + noise2(1.1, 160, 1300, .0055) * LAP * sm(isin(1, 2, 3, 12, 13, 14, 15, 16)) + noise2(.9, 300, 2200, .0045) * LAP * sm(isin(4, 5, 6, 7, 8, 9, 10, 11)) + noise2(.4, 1500, 6000, .0024) * sm(isin(12, 13, 14, 15))      # water on the quay . moving air . a light patter


# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
wq_ = [rms(vx[ns(w["s"]):ns(w["e"])]) for w in words]; ghost = [i for i in range(1, len(words)) if wq_[i] < np.median(wq_) - 15]      # a word whose window is practically empty (the voice swallowed it: "FEEL it?!"): it belongs to the word before it; that one then ends where the voice really ends
for i in reversed(ghost):
    a_, b_ = words[i - 1], words[i]; e_ = np.sqrt(ndimage.uniform_filter1d(vx[ns(a_["s"]):ns(b_["e"])] ** 2, ns(.02))); k_ = np.nonzero(e_ > e_.max() * 10 ** (-24 / 20))[0][-1]; print(f"swallowed word '{b_['w']}' ({wq_[i]:.0f} dB) joined to '{a_['w']}'"); words[i - 1] = {**a_, "w": a_["w"] + " " + b_["w"], "e": a_["s"] + k_ / SR}; del words[i]
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x) + 2.3]); return float(np.percentile(L, 80))      # (a phrase of one short word: rms of one channel -> the same scale)
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 11)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("CLOUD...", "CARS!", "CRUSH", "ONE", "TRILLIONS", "AIR", "FAT!", "GO!", "RAIN...", "DROP")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(k) <= w["e"] for k in (HK_, CR_, WV_, FT_, LA_))]] += 2.0; xs, ys = [], []      # (the first word is spoken into the first note)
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
MARGIN, FIRST_ = 10.8, 12.2; HITS = [*BLOWS, FA_, GO_]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q == CR_ else 1.5 if q == LA_ else 2) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 17) for k in ({3: 1.6, 4: 1.2, 5: 1.6, 6: 1.5, 7: 1.4, 11: 1.5, 13: 1.2, 14: 1.3}.get(i, .8),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: k_ = {LA_: 11, HK_: 9}.get(f, 7); HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .090, .16], [0, k_, k_, 0]))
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
QR = (SH[13], SH[14])                                # (the whole tune on toy horns is the star: hardly any effect may push it away)
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the music dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the sky full of cars is the biggest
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
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 3 if QR[0] - 2 <= f <= QR[-1] + 2 else 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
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
tmpw = os.path.join(OUT, f"cqS_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1017600 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'That' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, q) for n_, q in (("CARS", HK_), ("CRUSH", CR_), ("TRILLIONS", WV_), ("FAT", FT_), ("LANES", LA_))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {top(b3, q):.1f}" for k_, q in (("falls apart", FA_), ("bump 2", B2_), ("GO", GO_))) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("THREE HUNDRED CARS is the biggest place of the film (bed, >= .8 dB over all other blows)", bl["LANES"] >= max(q for k_, q in bl.items() if k_ != "LANES") + .8 and SH[13] <= int(np.argmax(b3)) < SH[14], f"{bl['LANES']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
hk_ = b3[:SH[5] - 3]; chk("CARS! is the biggest moment of the first act", HK_ - 2 <= int(np.argmax(hk_)) < SH[3], f"{bl['CARS']:.1f} dB, loudest place: frame {int(np.argmax(hk_))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
cen1 = lambda x, a_, L: cen(np.stack([x, x]), a_, a_ + L * 30)
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("bean looks", "bean"), ("puff looks", "puff"), ("bean lands", "bean"), ("bean blinks", "bean"), ("puff blinks", "puff"), ("on the cap 1", "cap0"), ("on the cap 2", "cap1"), ("on the cap 3", "cap2"), ("A TICKET", "ticket"), ("lands on his cap", "bean"), ("honks once", "bean"), ("pops up between", "bean"), ("THE CLOUD", "cloud"), ("one eye", "bean"))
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
hkM = SC["hook"].mean(0)[:4800]; w1_ = fine_(tot, 0, 1.5); hk = fine_(tot, 0, SH[2]); chk("frame 0: the groove is there from the first sample (first 50 ms within 5 dB of the hook)", w1_ > hk - 5 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {hk:.1f} dB")
def flux(x, a_, b_e, dist=.045):      # onsets: rises of the envelope where brushes, clicks and bells live (2 - 8 kHz)
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), 2000, 8000)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.008)), ns(.004)); pk = signal.find_peaks(y, distance=ns(dist), prominence=.10 * y.max())[0]; return pk / SPF
def notes_(x, a_, b_e):      # new notes a second: rises over all frequencies at once (for thick textures, where one envelope hides the small notes)
    x = x[:, ns(F(a_)):ns(F(b_e))]; Y = np.log1p(300 * np.abs(signal.stft(x.mean(0) / np.sqrt(np.mean(x ** 2) + EPS), SR, nperseg=1024, noverlap=768)[2])[5:200]); d_ = np.maximum(np.diff(Y, axis=1), 0).mean(0); return len(signal.find_peaks(d_, distance=6, prominence=.05)[0]) / F(b_e - a_)
n_on = len(flux(SC["hook"], 0, SH[2])); chk("the hook dances (at least 4 onsets a second in the music)", n_on / F(SH[2]) >= 4, f"{n_on} onsets in {F(SH[2]):.1f} s")
cents = lambda f_, m: abs(1200 * np.log2(f_ / I.m2f(m))); padz = lambda x: np.pad(x, (0, 19200))
cl_ = [s_ for s_ in SY if s_[1].startswith("THE CLOUD ")]; hz = [domf(padz(s_[2]), 0, .25, 600, 1500) for s_ in cl_[:3]]
chk("THE CLOUD: the same three small bells at the start and at the very end, straight into frame 0", len(cl_) == 6 and all(np.array_equal(s_[2], cl_[k % 3][2]) for k, s_ in enumerate(cl_)) and all(cents(a_, m) < 40 for a_, (_, m) in zip(hz, MOT)) and cl_[3][0] >= SH[16], f"at {[round(float(s_[0]), 1) for s_ in cl_]}, {np.round(hz).tolist()} Hz")
hz2 = [domf(padz(SY[k][2])[ns(.09):], 0, .10, .94 * I.m2f(m), 1.06 * I.m2f(m)) for k, (_, m) in zip((IHK[1], *IHK[-2:]) if len(IHK) > 4 else IHK, MOT)]; sd_ = [rms(DRYSFX[c][ns(F(HK_)):ns(F(HK_ + 12))]) for c in (0, 1)]
chk("CARS!: the horns play the cloud's own three notes, much bigger (>= 6 dB over the opening) and on both sides", all(cents(a_, m) < 60 for a_, (_, m) in zip(hz2, MOT)) and top(b3, HK_) > top(b3, 0) + 6 and abs(sd_[0] - sd_[1]) < 3, f"{np.round(hz2).tolist()} Hz, opening {top(b3, 0):.1f} -> horns {top(b3, HK_):.1f} dB, left {sd_[0]:.1f} right {sd_[1]:.1f}")
hush_ = fine_(b1, E_F["oneeyeopens"] - 3, E_F["oneeyeopens"]); lowf = domf(padz(SY[ICR][2]), .5, .4, 30, 1000)
chk("CRUSH: one huge low note, then everybody holds his breath (>= 12 dB down after 8 frames), then one tiny horn", lowf < 140 and bl["CRUSH"] - hush_ >= 12 and top(b3, SY[ITY][0]) < top(b3, CR_) - 6 and SY[ITY][0] > CR_ + 6, f"{lowf:.0f} Hz, {bl['CRUSH']:.1f} -> {hush_:.1f} dB, horn at frame {SY[ITY][0]}")
wp = [SY[k][4] for k in WAVE[1:]]; wm = [domf(padz(SY[k][2])[ns(.07):], 0, .12, 300, 3000) for k in WAVE[1:]]; son = notes_(SC["sea"], WV_, SH[6]); cs_ = [cen(b1, SH[3], SH[4]), cen(b1, WV_ + 6, SH[6])]
chk("TRILLIONS: the horns burst in a wave that runs from left to right and climbs, into a sea of tiny glassy notes (>= 8 onsets a second, far brighter than CRUSH)", len(wp) >= 5 and np.mean(wp[-2:]) > np.mean(wp[:2]) + .5 and np.mean(wm[-3:]) > 1.4 * np.mean(wm[:3]) and son >= 8 and cs_[1] > 1.6 * cs_[0], f"{len(wp) + 1} bursts, notes {np.round(wm).tolist()} Hz, pans {np.round(wp, 1).tolist()}, {son:.1f} onsets/s, centre {np.round(cs_).tolist()} Hz")
da_ = [notes_(SC["sea"], WV_, SH[6]), notes_(SC["air"], SH[7], SH[8])]; chk("the AIR carries them: a calm glide (fewer than half of the onsets of the sea of drops, and quieter)", da_[1] < .5 * da_[0] and fine_(tot, SH[7], SH[8]) < fine_(tot, WV_, SH[6]), f"{np.round(da_, 1).tolist()} onsets/s, {fine_(tot, WV_, SH[6]):.1f} -> {fine_(tot, SH[7], SH[8]):.1f} dB")
def ring_(x): e_ = ndimage.uniform_filter1d(np.abs(x), ns(.01)); return float(np.nonzero(e_ > .1 * e_.max())[0][-1] / SR)
bz = [G.bumpdrop(rng(660 + k), m, q) for k, (m, q) in enumerate(zip(score.BUMPS, (.15, .5, 1.0)))]; bh = [domf(padz(x), 1, .2, 60, 600) for x in bz]; bd = [ring_(x) for x in bz]; bv = [top(b3, SY[k][0]) for k in BPS]
chk("bump, bump, FAT!: every time lower, longer and louder", bh[0] > bh[1] > bh[2] and bd[0] < bd[1] < bd[2] and bv[0] < bv[1] < bv[2], f"{np.round(bh).tolist()} Hz, {np.round(bd, 2).tolist()} s, {np.round(bv, 1).tolist()} dB")
dz_ = np.linspace(.05, .88, 8) * len(DIG) / SPF; dg = [domf(padz(DIG), q, .06, 150, 900) for q in dz_]; chk("DOWN IT GOES: one long tone (>= 1 s) that only ever sinks, more than an octave and a half", len(DIG) / SR >= 1 and all(b_ < a_ for a_, b_ in zip(dg, dg[1:])) and dg[0] > 2.8 * dg[-1], f"{len(DIG) / SR:.2f} s, {np.round(dg).tolist()} Hz")
rh = [domf(padz(SY[k][2]), 0, .10, 300, 950) for k in RIN]; pcs = {int(round(69 + 12 * np.log2(q / 440))) % 12 for q in rh}; chk("RAIN: a neat pattern: every drop on cap and quay is a note of F major", len(rh) >= 6 and pcs <= {5, 7, 9, 10, 0, 2, 4}, f"{np.round(rh).tolist()} Hz")
gl = fine_(tot, SH[13] + 3, SH[14]); chk("THREE HUNDRED CARS: the whole tune, the loudest and biggest music of the film (>= 3 dB over the hook, >= 1 dB over every other scene)", gl >= hk + 3 and gl > max(fine_(tot, SH[i], SH[i + 1]) for i in range(1, 17) if i != 13) + 1, f"{hk:.1f} -> {gl:.1f} dB")
ld = fine_(tot, SH[14] + 6, SH[15]); chk("one DROP: the band stops (music >= 14 dB down), and one tiny honk is left", ld < gl - 14 and SY[IPO][3] < .7 * max(SY[ILA][3], .5) and rms(DRYSFX[:, ns(F(E_F["POLITEBEEP"])):ns(F(E_F["POLITEBEEP"] + 3))]) < top(dry3, LA_) - 9, f"{gl:.1f} -> {ld:.1f} dB")
tk_ = [s_ for s_ in SY if s_[1].startswith("A TICKET")]; tz = [domf(padz(TICK), q, .09, 80, 420) for q in (3.4, 7.0)]; chk("THE WARDEN: at every ticket exactly the same dry stamp and the same two low notes", len(tk_) == 7 and all(np.array_equal(s_[2], tk_[0][2]) for s_ in tk_) and all(cents(a_, m) < 60 for a_, m in zip(tz, score.WARD)), f"at {[s_[0] for s_ in tk_]}, {np.round(tz).tolist()} Hz")
chk("THE LAST LAUGH: six tiny horns from left and right, a stamp, the innocent cloud", len(JAM) == 6 and len({np.sign(SY[k][4]) for k in JAM}) == 2 and max(len(SY[k][2]) for k in JAM) < ns(.2) and SY[JAM[0]][0] < E_F["TICKETONJAM"] < cl_[3][0], f"at {[round(float(SY[k][0]), 1) for k in JAM]}")
pk_ = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 8 dB)", abs(pk_ - fine_(tot, 0, 4)) < 8, f"{pk_:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A SIREN, A BODY OR A VOICE
wood = {"crate": [G.crate(rng(910 + k), q) for k, q in enumerate((1.0, 1.4))], "block": [G.block(rng(915), 5)], "stamp": [G.stamp(rng(930))], "lid": [G.lid(rng(931), q) for q in (.8, 1.15, 1.5)], "boom": [G.boom(rng(935), 1.0, 43.6)], "shadow": [G.shadow(rng(936))], "bumps": bz}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.tunedcreak(rng(940), m, .4, (12, 22)), 350) for m in (74, 69)]; pf = [low_db(G.puff(rng(950), .7), 150)]; ru_ = [*bz, DIG, G.slide(65, 41, .6, .35), G.slide(96, 84, .33, .1), G.hopper(rng(9), 53, 12, .3), G.jelly(rng(10), 60, .27, 2.2, 8)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(43, rng(5), .4), I.timp(41, rng(5), .5))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood has a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), creaks and puffs have no bass (< -20 dB), slides, bumps and springs are clean round tones (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
stz = [np.ptp([domf(padz(I.carhorn(m, rng(k), .34, k)), q, .06, .8 * I.m2f(m), 1.25 * I.m2f(m)) for q in (2.6, 4.2, 6)]) / I.m2f(m) for k, m in ((0, 69), (1, 81), (2, 65), (3, 84))]; chk("the car horns are toys: a short low tone, then one steady note (it moves less than 3 %): no cry, no siren", max(stz) < .03, np.round(stz, 3).tolist())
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
CK_ = np.diff([m for _, m in score.TH[:4]]).tolist(); IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens like THE THEME (its first three steps)", not [n_ for n_, x in OPEN_.items() if x == CK_], [n_ for n_, x in OPEN_.items() if x == CK_] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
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
