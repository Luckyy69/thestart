# Sound for "The 3000-year-old honey" (HoneyShort): 624 frames @ 30 fps, 998400 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/honey/cues.mjs` (beats, events, cuts, named frames) + moves.mjs (blinks, heads, landings, steps, the screen x of everybody and every board) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/honey-short/audio/build.py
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/honey-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/honey/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "years", "eat", "bad", "desert", "gym", "day1", "tank", "life", "spoon", "toast", "tiles", "twelve", "said", "sweet", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "sq", "kick", "in", "who", "w", "id", "to", "pan", "pans", "bee", "row", "shown", "shot", "end", "left", "everyFrames") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(round(q), 0) if isinstance(q, (int, float)) and not isinstance(q, bool) and round(q) not in keep else q
        for k in GROUPS + ("beats", "events"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/honey-short/voice")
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
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; E_F, EL = {}, {}
for q in EV: E_F.setdefault(q["id"], q["f"] % TOTAL); EL.setdefault(q["id"], []).append(q["f"] % TOTAL)
TOP_ = E_F["TWELVERISE"]
BLOWN = ("TWELVERISE", "3000YEARS", "SHINE", "0WATER", "GYMCLOSED", "RETIRED", "TIP", "TOAST")
INTO = (*BLOWN, "PLATE", "TINYTILE", "1LIFE", "TOOSWEET")      # the words spoken into them come a little forward
BLOWS = {TOP_: 13.4, E_F["3000YEARS"]: 10.6, E_F["SHINE"]: 10.0, E_F["0WATER"]: 10.7, E_F["GYMCLOSED"]: 10.3, E_F["RETIRED"]: 10.3, E_F["TIP"]: 10.5, E_F["TOAST"]: 10.0, E_F["PLATE"]: 8.0, E_F["1LIFE"]: 8.8, E_F["TOOSWEET"]: 9.4, E_F["12LIVES"]: 7.0}      # the big moments: so many dB over the median of the bed; TWELVE is the biggest hit
BIG = [*BLOWS, 0, SH[5], SH[14] - 14, SH[14] - 1, *(E_F[k] for k in ("JERKBACK", "BESTBEFORENEVER", "DEFLATE", "12LIVES", "beeshop", "DAY1", "REVIEWS"))]; LAST_ = {0: 6}      # ... and what else may be loud
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [SH[14], SH[15]]                              # the band stops in the middle; the twelve go silent: nothing rings on into it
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
be = lambda f: px("bean", f); bd_ = lambda n, f: px("b_" + n, f)
wash = lambda d=.5, lo=350, hi=1500: nrm(bp(G.dust(r_(), d), lo, hi, 1)); glide = lambda d=.4, top=1500: nrm(lp(G.swirl(r_(), d), top))      # water: soft, wide, dry air; never a gurgle, never a bubble
blup = lambda m=67, d=.18: nrm(add(1.0 * nrm(I.marimba(m, r_(), d)), .5 * nrm(I.felt(m, r_(), d))))      # round and wooden: something small under water
brass_ = lambda ms, d=.3: add(*[nrm(I.toybrass(m, r_(), d, 1.0)) for m in ms])
VO, SAG, HUM = score.voice, score.sag, score.hum; PUF = lambda m, d, k: nrm(SAG(nrm(lp(I.accordion(m, r_(), d, .7), 1500, 3)), k));      # (a squeeze box that runs out of air: round and dull)
BP_ = [None] * 12
for q in C["sweet"]["SMILESDROP"]: BP_[q["bee"]] = .8 * q["pan"]      # where each of the twelve stands
ja = lambda f: px("jar", f); ge = lambda f: px("germ", f); bee_ = lambda f: px("bee", f); to_ = lambda f: px("toast", f)
# ---- THE PANTRY: his eyes open, the dust slides off, BEAN jumps; he clears his throat (two dry wooden knocks) and looks for toast
S(add(1.2 * boom(.7, 65.4), .9 * nrm(G.lid(r_(), .9)), .8 * mar(65, .4), .6 * nrm(I.woodbox(53, r_(), .4)), .4 * glas((81, 84), .6)), 0, .42, ja(0), "HE OPENS HIS EYES: domm-ting")
S(add(1.0 * nrm(lp(G.dust(r_(), .35), 2600)), .5 * nrm(G.clicks(r_(), 8, .03, 4))), E_F["dustslides"] + .6, .20, ja(2), "3,000 years of dust slide off: fssh", "start")
S(add(1.1 * THUMP(160, 62, .22, .05), 1.0 * hop_(62, 9, .16), .9 * nrm(G.felthat(r_())), .6 * tok(4)), E_F["JERKBACK"], .44, be(4), "BEAN jumps back: dwip-pomp")
S(add(1.0 * THUMP(160, 72, .2, .045), .9 * nrm(I.woodblock(84, r_())), .6 * tok(-3)), C["hook"]["beanLands"], .30, be(12), "BEAN lands: tomp")
def ahem(f, n_): S(add(1.0 * nrm(I.woodbox(53, r_(), .18)), .8 * nrm(G.knock(r_(), .9)), .5 * nrm(I.pizz(41, r_(), .15))), f, .34, ja(f), f"he clears his throat{n_}: tock"); S(add(1.0 * nrm(I.woodbox(48, r_(), .2)), .8 * nrm(G.knock(r_(), .8)), .5 * pzz(48, .18)), f + 3, .30, ja(f), f"he clears his throat{n_}: ... tock")
def toast_q(f, n_): S(add(1.0 * nrm(I.woodbox(60, r_(), .2)), .8 * mar(72, .25), .5 * tok(2)), f, .28, ja(f), f"he looks for toast{n_}: tu-tink?"); S(.9 * add(1.0 * mar(77, .25), .5 * pzz(77, .2)), f + 2.5, .22, ja(f), f"he looks for toast{n_}: ... tink?")
ahem(EL["AHEM"][0], ""); toast_q(E_F["looksfortoast"], "")
# ---- 3,000 YEARS: a counter board; days and nights go over him
S(add(.9 * nrm(G.lid(r_())), .7 * tok(0), .6 * THUMP()), SH[2], .30, 0, "the counter board: klack")
c0_, c1_ = E_F["COUNTSTART"], E_F["3000YEARS"]; RL_ = F(c1_ - c0_) - .07; S(nrm(G.counter([(RL_ * (k / 40) ** .8, k / 40) for k in range(41)], RL_ + .05)), c0_ + .8, .14, 0, "the years run: trrrrr", "start")
for k, f in enumerate(EL["daypasses"]): S(add(.9 * glas(((84,), (77,), (84,), (77,))[k % 4], .4), .8 * nrm(I.woodblock((84, 77)[k % 2], r_())), .5 * wash(.16)), f, .26, (.6, -.6)[k % 2], f"a day and a night go over him {k + 1}: ting")
S(add(2.0 * boom(1.0, 49), 1.0 * nrm(G.gate(r_())), 1.0 * timp(41 + 12, .6), .9 * mar(65, .5), .6 * nrm(I.vibes(72, r_(), .8, .4)), .5 * at(nrm(G.deskbell(r_(), .7)), .03), .5 * at(wash(.3, 500, 2200), .02)), c1_, .9, 0, "3,000 YEARS: DOMMM-ding")
# ---- you could still EAT it: a hopeful board, a plate
S(add(.9 * nrm(G.fwip(r_())), .6 * tok(0), .5 * mar(69)), SH[3], .24, 0, "closer: fwip"); S(add(1.0 * nrm(I.woodbox(65, r_(), .25)), .9 * mar(77, .3), .8 * nrm(G.lid(r_(), 1.3)), .5 * tok(5)), E_F["BREADQ"], .38, bd_("bread", 75), "BREAD?: tonk-ti?")
S(add(1.0 * nrm(G.rub(r_(), F(E_F["PLATE"] - E_F["plateslides"]) - .02, 420, 1900)), .3 * nrm(G.rattle(r_(), .12, 1.2))), E_F["plateslides"], .20, -.1, "he pushes a plate over: shhhrr", "start")
S(add(1.5 * boom(.6, 65.4), 1.1 * nrm(G.tile(r_(), 72)), .9 * mar(65), .8 * nrm(G.lid(r_())), .5 * glas((84, 89), .5)), E_F["PLATE"], .55, .4, "THE PLATE: domm-klink")
# ---- everything else turns to dust
S(add(.8 * nrm(G.fwip(r_())), .8 * tok(-3), .5 * THUMP()), SH[4], .24, 0, "the shelf: fwip-tock")
for k, f in enumerate(C["bad"]["FOODTODUST"]): S(add(1.0 * wash(.28, 500, 2200), .9 * nrm(G.felthat(r_(), .9 + .1 * k)), .8 * mar((62, 60, 57)[k], .25), .6 * tok(-4)), f, .42, .8 * C["bad"]["pans"][k], f"{('the cheese', 'the loaf', 'the crate')[k]} turns to dust: pffomp")
S(add(1.9 * boom(.9, 58.3), .9 * timp(53, .6), .9 * mar(65, .5), .8 * glas((77, 81, 84, 89), 1.0), .6 * nrm(I.vibes(77, r_(), 1.0, .4)), .7 * tok(0)), E_F["SHINE"], .8, 0, "ONLY HE STAYS AND SHINES: DOMM-tinnng")
S(add(1.2 * nrm(G.board(r_())), .9 * nrm(G.lid(r_())), .7 * mar(72), .6 * nrm(I.woodblock(84, r_()))), E_F["BESTBEFORENEVER"], .5, bd_("never", 128), "BEST BEFORE NEVER: klack"); ahem(EL["AHEM"][1], " again"); toast_q(C["bad"]["looksForToast"], " again")
# ---- THE HONEY DESERT: the germs march in; no water; they get slower
S(add(1.2 * nrm(G.stamp(r_())), .9 * THUMP(130, 50, .3, .07), .6 * nrm(G.fwip(r_()))), SH[5], .42, -.5, "the germs march in: STAMP")
for k, f in enumerate(np.arange(SH[5] + 4, C["desert"]["germsMarchIn"][1] - 1, 4)):
    if not taken(f, 1.2): S(add(1.0 * nrm(G.stamp(r_())), .6 * nrm(I.hoof((60, 57)[k % 2], r_())), .4 * nrm(G.latch(r_(), 1.1))), f, .28, max(-.8, ge(f)), f"a germ stamps {k + 1}: stamp-klick")
S(add(2.0 * boom(.9, 51.9), 1.2 * nrm(G.board(r_())), .9 * timp(50, .5), .9 * nrm(G.crate(r_(), 1.0)), .8 * mar(74, .4), .5 * nrm(I.woodblock(86, r_()))), E_F["0WATER"], .9, bd_("water", 161), "0 WATER: DOMM-tock")
for k, f in enumerate(EL["flexpose"]): S(add(1.0 * nrm(G.rubber(r_(), 50 + 5 * k, .25)), .9 * nrm(I.hand(r_(), 53)), .6 * nrm(I.woodblock(77, r_()))), f, .32, (-.3, .3)[k % 2], f"they flex {k + 1}: dwonk")
for k, f in enumerate(EL["germdroops"]): S(add(1.0 * PUF(62 - 3 * k, .32, -6), .8 * THUMP(120, 50, .2, .05), .5 * tok(-5 - k)), f, .34, (.55, -.03, -.55)[k], f"a germ loses his breath {k + 1}: fwuuh-domp")
# ---- one last time; pfff; GYM CLOSED
S(add(.9 * nrm(G.lampclack(r_())), .8 * tok(-4), .6 * THUMP()), SH[6], .28, 0, "the gym: klack")
S(add(.9 * nrm(slide(50, 62, F(E_F["DEFLATE"] - E_F["PUMPUP"]) - .1, .15, 1.6)), .25 * nrm(G.rattle(r_(), F(E_F["DEFLATE"] - E_F["PUMPUP"]) - .1, .8))), E_F["PUMPUP"], .17, 0, "he pumps himself up one last time: wuuuuUU", "start")
for k, f in enumerate(C["gym"]["sideGermsGiveUp"]): S(add(1.0 * PUF((69, 65)[k], .28, -7), .7 * nrm(G.latch(r_())), .5 * tok(-2)), f, .28, (-.8, .8)[k], f"a small germ gives up {k + 1}: fwuh-klick")
S(add(1.0 * wash(.4, 400, 1900), .9 * nrm(slide(62, 41, .36, .15)), .9 * THUMP(140, 50, .3, .07)), E_F["DEFLATE"], .46, 0, "... and the air goes out of him: PFFFuuu")
gc_ = add(2.0 * boom(.5, 55), 1.3 * nrm(G.board(r_())), 1.0 * nrm(G.gate(r_())), .9 * timp(50, .3), .8 * mar(62, .4), .5 * nrm(G.switch(r_(), .8))); S(gc_ * np.interp(np.arange(len(gc_)) / SPF, [0, 3, 7], [1, 1, .4]), E_F["GYMCLOSED"], .9, 0, "GYM CLOSED: DOMM-klack")
S(add(1.0 * nrm(G.latch(r_(), 1.1)), .8 * nrm(G.knock(r_())), .5 * pzz(50, .15)), E_F["germsleave"], .18, ge(250), "the little suitcase: klick"); S(add(nrm(G.wheels(r_(), .2, 22, 14)), .6 * tok(-2)), E_F["germsleave"] + 3, .10, ge(252), "off he goes: tk-tk-tk")
if "signturns" in E_F: S(add(1.0 * nrm(G.flapcard(r_())), .8 * nrm(G.switch(r_(), .9)), .5 * mar(57, .15)), E_F["signturns"], .36, 0, "the sign turns over: flapp")
# ---- ONE BEE, DAY 1; so little in such a big tank; her whole life
def beat_(f, m, n_, g=.2, d=.2, p=None): S(HUM(m, r_(), d), f, g, bee_(f) if p is None else p, n_, "start")      # her wings: a soft tone
S(add(.9 * nrm(G.fwip(r_(), .16, 600, 2300)), .6 * tok(5), .6 * mar(77, .2)), SH[7], .30, -.4, "a door to the meadow: fwip"); S(add(1.0 * nrm(slide(65, 77, .17, .10)), .5 * HUM(65, r_(), .17)), E_F["BEEDASHESIN"], .26, bee_(E_F["BEEDASHESIN"]), "SHE DASHES IN: bzwip (a tone)", "start")
S(add(1.2 * nrm(G.board(r_())), 1.0 * mar(77), .9 * THUMP(150, 62, .25, .06), .6 * nrm(G.deskbell(r_(), .4))), E_F["DAY1"], .50, bd_("day1", 267), "DAY 1: klack-ding"); S(add(1.1 * hop_(72, 9, .18), .8 * nrm(I.woodblock(89, r_())), .5 * tok(5)), E_F["beejumps"], .34, bee_(273), "she jumps for zeal: dwip"); S(add(1.0 * nrm(G.felthat(r_(), 1.3)), .8 * tok(4), .5 * mar(72, .2)), C["day1"]["lands"], .26, bee_(282), "... and lands, cap on: pomp")
S(add(.9 * nrm(G.gate(r_())), .6 * boom(.6, 61.7), .5 * tok(0)), SH[8], .30, .3, "a huge empty tank: klonng"); f_ = C["tank"]["tileFalls"][0]; S(.8 * nrm(slide(89, 77, F(E_F["TINYTILE"] - f_) - .02, .08)), f_, .13, .25, "a tiny square falls: wiiiu", "start")
S(add(1.0 * nrm(G.tile(r_(), 89)), .9 * cg(89, .6), .6 * nrm(I.woodblock(96, r_())), .4 * THUMP()), E_F["TINYTILE"], .44, .25, "ONE TINY SQUARE: tink"); S(add(.8 * nrm(slide(60, 72, .2, .12)), .8 * tok(-2), .5 * nrm(G.flap(r_()))), E_F["looksupatfull"], .24, bee_(313), "she looks all the way up: uuip?"); S(add(1.0 * nrm(G.tile(r_(), 91)), .8 * cg(91, .4), .5 * nrm(I.woodblock(98, r_()))), E_F["tinytile"], .30, .4, "one more: tink")
S(add(1.0 * nrm(G.fwip(r_(), .2, 500, 2300)), .7 * tok(2), .6 * mar(77, .2)), E_F["LIFERUN"], .30, 0, "her life runs off: fwip")
S(add(1.0 * nrm(G.switch(r_())), .9 * glas((84,), .4), .5 * mar(84, .2)), C["life"]["NOON"], .26, .4, "noon: klick-ting"); S(add(1.0 * nrm(G.switch(r_(), .8)), .8 * glas((72,), .5), .5 * mar(72, .2)), C["life"]["EVENING"], .26, -.4, "evening: klack")
S(add(1.0 * nrm(G.brake(r_(), .10, 72, 62)), .8 * THUMP(150, 60, .2, .05), .6 * tok(-3)), E_F["STOP"], .32, bee_(341), "STOP: wup")
S(add(1.9 * boom(.9, 58.3), 1.2 * nrm(G.board(r_())), 1.0 * nrm(G.crowd(r_(), .2, 26)), .9 * timp(53, .5), .8 * mar(69, .4), .5 * at(glas((77, 81, 84), .8), .03)), E_F["RETIRED"], .85, 0, "RETIRED, a small party: DOMM-trrrassel")
# ---- THE SPOON: a tiny square sinks for ever and lands like a monument
S(add(.9 * nrm(lp(G.swirl(r_(), .35), 1700)), .6 * tok(-3)), SH[10], .24, 0, "a giant silver plain: fssh"); S(.8 * nrm(slide(91, 77, F(E_F["TIP"] - C["spoon"]["tileSinks"][0]) - .06, .08)), C["spoon"]["tileSinks"][0] + 1, .14, 0, "the tiny square sinks and sinks: wiiiiiu", "start")
S(add(2.0 * boom(1.1, 49), .9 * nrm(G.tile(r_(), 84)), .9 * timp(53, .6), 1.0 * cg(84, 1.0), .7 * nrm(I.gbell(72, r_(), 1.0)), .6 * mar(72, .4)), E_F["TIP"], .9, 0, "ON THE TIP: DOMM ... tink")
S(add(1.3 * boom(.7, 61.7), 1.2 * nrm(G.board(r_())), .9 * mar(77), .6 * glas((84, 89), .6), .5 * timp(53, .4)), E_F["1LIFE"], .6, bd_("life1", 393), "1 LIFE: DOMM"); S(add(1.0 * nrm(G.rattle(r_(), .25, 1.6)), .6 * nrm(G.tile(r_(), 89)), .5 * pzz(77, .15)), E_F["wobbles"], .28, 0, "it wobbles: tk-tk-tk")
# ---- BREAKFAST
S(add(1.0 * nrm(G.lid(r_(), 1.1)), .8 * nrm(G.tile(r_(), 72)), .6 * mar(65)), SH[11], .30, .2, "a plate on the table: klink"); S(add(.8 * nrm(G.felthat(r_(), 1.2)), .6 * tok(4)), C["toast"]["lidsUp"], .16, be(422), "BEAN wakes up: pomp")
if "SUNONHONEY" in C["toast"]:                        # a soft warm shimmer, as long as the sun takes to pass over
    u0_, u1_ = C["toast"]["SUNONHONEY"]; L_ = F(u1_ - u0_) + .15; S(add(*[.8 ** k * at(nrm(I.vibes(m, r_(), L_ - .05 * k, .7)), .05 * k) for k, m in enumerate((69, 72, 77, 81))], .5 * nrm(HUM(65, r_(), L_, .12)), .25 * at(cg(84, .3), .1)), u0_, .22, to_(u0_), "the sun passes over the honey: a warm shimmer", "start")
S(add(1.6 * boom(.8, 58.3), 1.2 * hop_(65, 12, .22), 1.0 * nrm(G.switch(r_())), .9 * mar(65, .4), .8 * timp(53, .5), .5 * glas((81, 84, 89), .8)), E_F["TOAST"], .8, to_(443), "TOAST: KLACK-dwip-domm"); S(add(1.1 * nrm(G.crate(r_(), 1.5)), .8 * nrm(G.tile(r_(), 74)), .6 * tok(0)), C["toast"]["lands"], .34, to_(453), "the toast lands on its plate: pomp-klink")
S(add(.9 * nrm(G.flapcard(r_())), .7 * tok(0), .5 * THUMP()), SH[12], .24, 0, "the toast stands up: flapp")
# ---- TWELVE SQUARES: every one is somebody's voice, and she joins the band
for k, f in enumerate(C["tiles"]["TILES"]): S(add(1.0 * VO(k, score.TILES[k], r_(), .22), .7 * nrm(G.tile(r_(), score.TILES[k])), .5 * nrm(I.woodblock(score.TILES[k] + 12, r_()))), f - .6, .30 + .008 * k, BP_[k], f"square {k + 1}: voice {k + 1} joins")
S(add(2.4 * boom(.65, 43.7), 1.4 * nrm(I.kick(r_(), .3)), 1.2 * timp(53, .5), 1.1 * nrm(G.stamp(r_())), 1.0 * nrm(G.crate(r_(), .95)), .34 * horns((53, 57, 60, 65, 69), .3), .30 * brass_((72, 77, 81, 84), .3), .6 * at(nrm(G.crowd(r_(), .3, 50)), .03)), TOP_, .9, 0, "TWELVE: DOMMMM, and everybody is there")
S(add(1.3 * nrm(G.board(r_())), .8 * boom(.5, 61.7), 1.1 * mar(84, .4), .8 * nrm(I.woodblock(96, r_())), .9 * nrm(G.deskbell(r_(), .5))), E_F["12LIVES"], .85, 0, "12 LIVES: klack-ding")
S(add(1.1 * nrm(G.crowd(r_(), .22, 24)), 1.0 * hop_(72, 9, .18), .8 * nrm(I.woodblock(91, r_())), .7 * THUMP()), E_F["beeshop"], .46, 0, "twelve of them hop: trrrip"); S(add(1.0 * nrm(G.rattle(r_(), .2, 1.1)), 1.0 * THUMP(150, 62, .2, .05), .6 * nrm(G.felthat(r_()))), C["twelve"]["beesHop"][1], .36, 0, "... and land, one by one: trrromp")
# ---- CAUGHT. TOO SWEET! Gulp (a small wooden ball that rolls down two steps)
S(add(1.0 * nrm(G.brake(r_(), .09, 70, 62)), .8 * THUMP(150, 58, .2, .05), .6 * tok(-4)), SH[14], .34, 0, "the band stops in the middle: wupp"); S(add(1.0 * nrm(I.woodblock(86, r_())), .8 * pzz(72, .15), .6 * tok(3)), E_F["CAUGHT"], .28, be(529), "caught: tock!")
S(add(1.6 * boom(.5, 58.3), 1.3 * nrm(G.board(r_())), 1.0 * nrm(G.lid(r_(), .9)), .8 * timp(48, .35), .6 * mar(60, .3)), E_F["TOOSWEET"], .7, bd_("said", 537), "TOO SWEET!: DOMP"); S(add(1.0 * nrm(G.knock(r_(), 1.3)), .7 * mar(60, .15)), E_F["GULP"], .30, be(544), "he swallows it: tock"); S(add(.9 * nrm(G.knock(r_(), 1.0)), .7 * mar(53, .15)), E_F["GULP"] + 2.5, .24, be(546), "... tock")
# ---- TWELVE SMILES DROP: each of them takes her voice out of the chord: one small, dry, sagging note
for k, q in enumerate(C["sweet"]["SMILESDROP"]): i_ = q["bee"]; S(add(1.0 * nrm(SAG(VO(i_, score.SAD[k], r_(), .17)[:ns(.17)], -6)), .5 * nrm(SAG(nrm(I.pizz(score.SAD[k] - 12, r_(), .15)), -6)), .45 * tok(1 - k)), q["f"], .32 - .006 * k, BP_[i_], f"smile {k + 1} drops: pjuu")
if not taken(C["sweet"]["ALLSTARE"], .9): S(add(1.0 * nrm(I.woodblock(65, r_())), .6 * nrm(G.knock(r_(), .8))), C["sweet"]["ALLSTARE"], .14, 0, "all of them stare: tock")
S(add(1.0 * nrm(G.tunedcreak(r_(), 65, .12, (26, 36))), .7 * at(tok(-4), .09), .5 * tok(-1)), E_F["BOARDASKEW"] + 1.2, .22, .5, "the board hangs askew: krrk-tock")
# ---- THE LAST LAUGH: no word; a board is pushed over the table; the toast comes back, very slowly; he closes his eyes
S(add(1.0 * nrm(G.rub(r_(), F(E_F["REVIEWS"] - SH[16]) - .02, 400, 1700)), .2 * nrm(G.rattle(r_(), .15, .9))), SH[16], .20, .6, "a board is pushed over the table: shhhrr", "start")
S(add(1.3 * nrm(G.board(r_())), 1.1 * nrm(G.knock(r_(), .8)), .7 * boom(.4, 61.7), .5 * mar(57, .25)), E_F["REVIEWS"], .34, bd_("review", 599), "REVIEWS, one star: klock"); S(add(1.0 * glas((89,), .5), .6 * mar(89, .2)), E_F["REVIEWS"] + 3, .20, bd_("review", 601), "one single star: ting")
S(add(1.0 * hop_(72, 5, .12), .7 * mar(77, .2), .4 * tok(5)), BT["bubble"], .22, 0, "SAY SORRY?: blop")
S(add(1.0 * nrm(G.rub(r_(), .42, 380, 1500)), .3 * nrm(G.rattle(r_(), .42, .7))), E_F["TOASTSLIDESBACK"] + .8, .17, -.4, "the toast slides back, very slowly: shhhhh", "start")
S(add(.8 * nrm(G.door(r_(), .10)), .7 * tok(-3), .5 * THUMP()), SH[17], .22, 0, "back in the pantry: domp"); S(add(1.0 * nrm(G.lid(r_(), .8)), .7 * nrm(I.woodbox(53, r_(), .25))), E_F["LIDSCLOSE"], .32, ja(613), "his lids close: klapp")
S(add(1.0 * nrm(G.switch(r_(), 1.1)), .8 * mar(84, .1), .5 * tok(4)), E_F["EYESOPEN"], .26, ja(622), "one eye opens: klick!")
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
def land_(f, w, h): S(add((1.2 * nrm(I.woodblock(93, r_())) if any(0 < f - q < 9 for q in BLOWS) else np.zeros(9)), THUMP(160, 72, .2, .045), .6 * tok(-3), .5 * nrm(I.woodblock({"bean": 72}.get(w, 70), r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, (.26 + .8 * min(h, .12)) * (1.7 if any(0 < f - q < 9 for q in BLOWS) else 1), px(w, f), f"{w} lands")
quiet_ = lambda f: SH[15] <= f < TOTAL      # where nothing is the point, everything small is smaller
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
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in ("pan", "bee", "shown", "to", "left", "everyFrames")] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"SUNONHONEY", "sun11", "end", "endF", "textOut", "textBack", "bubbleOff", "to", "count0", "count1", "counterRuns", "dustFalls", "puffs", "eyesPop", "eyes3", "yawns", "boardSlidesInFromRight", "platePushed", "plate0", "beanHops", "jarHops", "march", "germsMarchIn", "trembles", "shrink", "sideGermsWalkOff", "WALKSOFF", "wingsBuzz", "little", "beams", "tileFalls", "tile2", "tileSinks", "drop0", "proudBlink", "slowBlink", "blink", "blinks", "jarBlinks", "beam11", "blissfulEyes", "work0", "work1", "smileGoes", "ROWSRISE", "silence", "fall0", "fall1", "leadLeansIn", "ALLSTARE", "boardPushedIn", "toastSlidesBack", "sorry1", "lean", "leansIn", "bubble", "dashIn", "DASHESIN", "run", "stop", "WOBBLES", "pans", "AHEM", "BOARDASKEW", "DUSTSLIDES", "PUMPUP", "caught"}      # (what fades, falls or flows softly has its sound where it starts or lands)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((60, 64, 67)[int(f) % 3], .2)), f, .12 if quiet_(f) else .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 700, 3000, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: the dry pantry, the desert, the meadow, the kitchen ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), .8 * np.stack([colored(N, q_, slope)] * 2) + .6 * np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
AIR = .6 + .4 * np.sin(TAU * 7 * TIME * SR / N + 1) * np.sin(TAU * 3 * TIME * SR / N)      # whole cycles, so it closes over the loop
amb = noise2(1.3, 90, 1100, .0048) + noise2(1.4, 90, 700, .0060) * sm(isin(1, 2, 3, 4, 17)) + noise2(1.1, 200, 2000, .0060) * AIR * sm(isin(5, 6)) + noise2(1.0, 300, 2600, .0065) * AIR * sm(isin(7, 9)) + noise2(1.4, 90, 800, .0080) * sm(isin(8, 10)) + noise2(1.2, 120, 1000, .0045) * sm(isin(11, 12, 13, 14, 15, 16))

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
wr[[i for i, w in enumerate(words) if w["w"] in ("HONEY", "THREE", "THOUSAND", "EAT", "BAD!", "SWEET...", "UP!", "BEE", "LIFE...", "TIP", "TOAST...", "TWELVE", "SWEET!")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in INTO)]] += 2.0; wr[[i for i, w in enumerate(words) if w["s"] - .1 <= F(TOP_) <= w["e"]]] += 1.5; wr[[i for i, w in enumerate(words) if w["e"] - w["s"] < .1 and any(w["s"] - .01 <= F(E_F[k]) <= w["e"] for k in BLOWN)]] += 2.5; xs, ys = [], []      # (the first word is spoken into the first note)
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
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q == TOP_ else 2) for q in BLOWS))])      # the blow is the star: the band steps back for it; the jar hardly does
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 18) for k in ({1: .9, 2: 1.3, 5: .6, 6: 1.0, 8: 2.0, 10: 1.8, 13: 1.5, 14: .5, 15: .25, 16: .4, 17: .8}.get(i, .9),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has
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
QR = (TOP_, TOP_ + 5)                       # (TWELVE is the star: hardly any effect may push it away)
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
            if k in BLOW: continue                    # (a big blow has its own size)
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
tmpw = os.path.join(OUT, f"hbS_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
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
chk("big moments clearly bigger: every big moment >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {ev_(k_):.1f}" for k_ in ("JERKBACK", "PLATE", "BESTBEFORENEVER", "DEFLATE", "DAY1", "1LIFE", "12LIVES", "TOOSWEET", "REVIEWS")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("TWELVE is the biggest hit of the film (bed, >= .8 dB over all others)", bl["TWELVERISE"] >= max(q for k_, q in bl.items() if k_ != "TWELVERISE") + .8 and abs(int(np.argmax(b3)) - TOP_) <= 3, f"{bl['TWELVERISE']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
cen1 = lambda x, a_, L: cen(np.stack([x, x]), a_, a_ + L * 30)
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("HE OPENS", "jar"), ("BEAN jumps", "bean"), ("clears his throat", "jar"), ("looks for toast", "jar"), ("SHE DASHES", "bee"), ("she jumps", "bee"), ("she looks", "bee"), ("STOP: wup", "bee"), ("TOAST: KLACK", "toast"), ("caught", "bean"), ("he swallows", "bean"), ("REVIEWS", "b_review"), ("1 LIFE", "b_life1"), ("DAY 1", "b_day1"), ("0 WATER", "b_water"), *((f"{w} {q}", w) for w in ("bean", "jar", "germ", "bee") for q in ("looks", "lands", "blinks")))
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
hkM = SC["hook"].mean(0)[:4800]; w1_ = fine_(tot, 0, 1.5); hk_ = fine_(tot, 0, SH[2]); chk("frame 0: the music is there from the first sample (first 50 ms within 6 dB of the hook)", w1_ > hk_ - 6 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {hk_:.1f} dB")
def flux(x, a_, b_e, dist=.05, lo=200, hi=6000, pr=.10):      # onsets: rises of the envelope
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), lo, hi)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.006)), ns(.004)); pk = signal.find_peaks(y, distance=ns(dist), prominence=pr * y.max())[0]; return pk / SPF
PB = C["beatP"]
# --- THE JAR: always the same, low, wooden, dry
CL_ = ns(F(score.CELL * PB)); sw_ = ns(F(MT["switch"])); one_ = RAW[:, :CL_]; dif_ = max(float(np.abs(RAW[:, :sw_] - one_[:, np.arange(sw_) % CL_]).max()), float(np.abs(RAW[:, sw_:] - one_[:, (np.arange(sw_, N) - N) % CL_]).max()))
chk("THE JAR plays the same round every time to the last sample, and the last one ends exactly where frame 0 begins it", dif_ < 1e-6, f"largest difference {dif_:.1e}; laid from the front up to {MT['switch']}, from there from the end")
ups = [lift(RAW, f * PB + 144, m, 2.2) for f, m, _ in score.TH]; chk("his tune is found note by note (all but one)", sum(q > 3 for q in ups) >= len(ups) - 1, f"rises {np.round(ups).tolist()} dB")
cj_ = cenf(RAW, 0, 144); BEES_ = SC["day1"]; cb_ = cenf(BEES_, SH[7], SH[8]); oj_, ob_ = len(flux(RAW, 0, 144, .09, 80, 700, .2)) / F(144), len(flux(BEES_, SH[7], SH[8])) / F(SH[8] - SH[7])
chk("TWO CHARACTERS: he is low and slow, she is high and quick (her sound sits at least twice as high, her notes come faster)", cb_ > 2 * cj_ and ob_ > 1.3 * oj_, f"middle of the sound {cj_:.0f} against {cb_:.0f} Hz, {oj_:.1f} against {ob_:.1f} onsets a second")
wr_ = [fine_(tot, SH[16], E_F["REVIEWS"] - 1), fine_(SHOW * g_, SH[16] + 1, TOTAL - 8), fine_(GROOVE * g_, SH[16] + 1, TOTAL - 8)]; chk("the last laugh belongs to the jar alone (the band >= 40 dB under him)", wr_[1] < wr_[2] - 40, f"band {wr_[1]:.0f}, jar {wr_[2]:.1f} dB")
# --- THE BEE: one, then twelve
db_ = [round(lift(SC["day1"], SH[7] + b * PB, m, 2.5)) for b, m, _ in score.BEE if 0 < b * PB < SH[8] - SH[7] - 3]; chk("her motif is really there on DAY 1 (at least 5 of 6 notes)", sum(q > 2 for q in db_) >= .8 * len(db_), db_)
HB_ = [HUM(m, rng(m), .6) for m in (53, 60, 65, 72, 77)]; hh_ = max(share_db(x, 1700, 20000) for x in HB_); mod_ = max(float((lambda e: np.abs(np.fft.rfft((e - e.mean()) * np.hanning(len(e)), SR))[20:60].max() / (e.sum() / 2))(ndimage.gaussian_filter1d(np.abs(signal.hilbert(HUM(m, rng(m), 1.0))), ns(.004))[ns(.1):-ns(.1)])) for m in (60, 65, 72))
chk("the bees' hum is a soft musical tone, no insect noise (over 1.7 kHz < -35 dB, no rough flutter between 20 and 60 Hz)", hh_ < -35 and mod_ < .06, f"{hh_:.0f} dB, flutter {mod_:.3f}")
TLF = C["tiles"]["TILES"]; tu_ = [round(max(lift(DRYSFX, f, m, 1.9), lift(DRYSFX, f, m + 12, 1.9))) for f, m in zip(TLF, score.TILES)]; gr_ = [fine_(mus * g_, SH[12] + 1, TLF[2]), fine_(mus * g_, TLF[5], TLF[7]), fine_(mus * g_, TLF[10], TOP_), fine_(mus * g_, TOP_, TOP_ + 12)]
chk("TWELVE join one by one (at least 10 of 12 entries measured at their pitch), and the band only grows", len(TLF) == 12 and sum(q > 2 for q in tu_) >= 10 and min(np.diff(gr_)) > 0, f"entries {tu_}; band {np.round(gr_, 1).tolist()} dB")
solo_, band_ = fine_(SC["day1"], SH[7], SH[8]), fine_(SC["twelve"], TOP_, SH[14]); chk("the band of twelve is clearly bigger than the one bee (>= 3 dB in the score; the loudest scene of the film)", band_ > solo_ + 3 and band_ >= max(fine_(SC[k_], a_, b_e) for k_, a_, b_e in (("hook", 0, SH[2]), ("years", E_F["3000YEARS"], SH[3]), ("desert", SH[5], SH[6]), ("spoon", E_F["TIP"], SH[11]))), f"{solo_:.1f} -> {band_:.1f} dB")
# --- THE GERMS: loud, then out of breath, then gone
D0 = BT["droop"][0]; de_ = SC["desert"]; kk_ = []; f_ = float(SH[5]); q_ = 0
while f_ < SH[6] - 1.5: t_ = max(0, f_ - D0) / (SH[6] - D0); kk_.append(f_); f_ += 3 * (1 + 1.5 * t_)
ga_ = np.diff([q for q in kk_ if q > D0 - 4]); lv_ = [fine_(de_, D0 - 16, D0), fine_(de_, D0 + 2, D0 + 10), fine_(de_, D0 + 11, SH[6] - .5)]
TS_ = [q for q in kk_ if q > D0 + .2]; pt_ = [round(domf(de_.mean(0), q + 1.0, .08, 85, 175)) for q in TS_]      # the strongest low note of every tired step
chk("the gym beat LOSES ITS BREATH: from the first drooping germ every step takes longer, the beat gets weaker and sinks", (np.diff(ga_) > -1e-6).all() and ga_[-1] > 1.5 * ga_[0] and lv_[0] > lv_[1] > lv_[2] and lv_[0] - lv_[2] > 5 and pt_[-1] < pt_[0] * .9, f"steps {np.round(ga_, 1).tolist()} frames, {np.round(lv_, 1).tolist()} dB, the tired notes {pt_} Hz")
fl_ = [round(lift(SC["gym"], E_F["DEFLATE"] + q, m, 1.3)) for q, m in score.DOWN]; chk("UP: the last attempt falls down step by step, slower and slower, and after GYM CLOSED no brass and no drum is left (>= 8 dB under the beat)", all(a_ > b_e for (_, a_), (_, b_e) in zip(score.DOWN, score.DOWN[1:])) and (np.diff([q for q, _ in score.DOWN], 2) > 0).all() and np.abs(SC["gym"][:, ns(F(E_F["GYMCLOSED"] + .5)):]).max() < 1e-6 and fine_(SHOW, E_F["GYMCLOSED"] + 3, SH[7]) < lv_[0] - 8, (fl_, round(fine_(SHOW, E_F['GYMCLOSED'] + 3, SH[7]), 1)))
# --- TOO SWEET: everything dies away
sd_ = [s_ for s_ in SY if s_[1].startswith("smile ")]; ch_ = [fine_(SC["humming"], q["f"] - 2, q["f"]) for q in C["sweet"]["SMILESDROP"]]; mi_ = [fine_(tot, TOP_, SH[14] - 1), fine_(SHOW * g_, SH[15] + 1, SH[15] + 8), fine_(SHOW * g_, sd_[-1][0] + 4, SH[16])]
chk("TOO SWEET: twelve small notes, one per bee, each in her place and dry (under .2 s)", len(sd_) == 12 and len({round(s_[4], 3) for s_ in sd_}) >= 8 and max(len(s_[2]) for s_ in sd_) < ns(.2), [round(float(s_[0]), 1) for s_ in sd_])
chk("... and the humming chord thins out with them to nothing; the band is gone (>= 15 dB down at once, >= 50 dB after the last smile)", ch_[1] > ch_[7] > ch_[9] > ch_[11] and mi_[0] - mi_[1] > 15 and mi_[0] - mi_[2] > 50, f"chord {np.round(ch_, 0).tolist()}; {np.round(mi_, 0).tolist()} dB")
ALL_ = (mus + sfx) * g_; qu_ = [fine_(ALL_, TOP_ + 6, SH[14] - 1), fine_(ALL_, sd_[-1][0] + 5, SH[16] - 1), fine_(ALL_, E_F["REVIEWS"] + 5, TOTAL - 1)]; chk("quiet: after the last smile music and effects (before they duck) are >= 10 dB under the band of twelve, in the last laugh still >= 6 dB", qu_[0] - qu_[1] >= 10 and qu_[0] - qu_[2] >= 6, f"{np.round(qu_, 1).tolist()} dB")
pk2 = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 9 dB)", abs(pk2 - fine_(tot, 0, 4)) < 9, f"{pk2:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"block": [G.block(rng(915 + k), q) for k, q in enumerate((-5, 0, 5))], "stamp": [G.stamp(rng(930))], "board": [G.board(rng(932))], "crate": [G.crate(rng(926), q) for q in (.95, 1.2)], "boom": [G.boom(rng(935), 1.0, 58.3)], "hat": [G.felthat(rng(936))]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}
WAT = [G.dust(rng(954), .5), G.swirl(rng(952), .45), wash(.5), wash(.3, 300, 1300), glide(.45, 1900), glide(.6, 1300)]; pf = [low_db(q, 150) for q in WAT] + [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .8))]
def flat_db(x): z = np.abs(np.fft.rfft(np.pad(x * np.hanning(len(x)), (0, max(0, SR - len(x)))))) ** 2; w = round(60 * max(len(x), SR) / SR); return 10 * np.log10(ndimage.uniform_filter1d(z, w).max() * w / z.sum())      # how much of it sits in one narrow band of 60 Hz (a tone: about 0 dB)
wt = [flat_db(q) for q in WAT]
chk("DUST AND AIR are only soft and wide: no bass in it (< -20 dB under 150 Hz), nothing tonal that bends, gurgles or bubbles (no band of 60 Hz holds more than -6 dB of it), no highs (over 5 kHz < -15 dB)", max(pf) < -20 and max(wt) < -6 and max(share_db(x, 5000, 20000) for x in WAT[2:]) < -15, f"{max(pf):.0f}, {max(wt):.1f}, {max(share_db(x, 5000, 20000) for x in WAT[2:]):.0f} dB")
ru_ = [slide(62, 41, .36, .15), slide(50, 62, .8, .15, 1.6), slide(91, 77, .47, .08), G.hopper(rng(9), 65, 12, .22), G.hopper(rng(9), 72, 9, .18), PUF(62, .32, -6), PUF(69, .28, -7)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(43, rng(5), .4), I.warmbass(43, rng(5), .4), I.timp(43, rng(5), .5), I.tuba(43, rng(5), .2))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood and panels have a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), slides and springs are clean round tones (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
stz = [np.ptp([domf(np.pad(x, (0, 9600)), q, .06, .8 * I.m2f(m), 1.25 * I.m2f(m)) for q in (1, 3, 5)]) / I.m2f(m) for m in sorted({m for _, m in score.GERM} | {65, 69, 72}) for x in (add(nrm(I.toybrass(m, rng(m), .34, 1.0)), .45 * nrm(I.horn(m - 12, rng(m), .34, .8))),)]; chk("the brass is an instrument, not a voice: one steady note (it moves less than 3 % while it sounds)", max(stz) < .03, np.round(stz, 3).tolist())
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
CKS = [np.diff([m for _, m, _ in t_[:4]]).tolist() for t_ in (score.TH, score.BEE, [(b, m, 0) for b, m in score.GERM])]; IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens like the jar's, the bee's or the germs' (the first three steps)", not [n_ for n_, x in OPEN_.items() if x in CKS], [n_ for n_, x in OPEN_.items() if x in CKS] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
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
