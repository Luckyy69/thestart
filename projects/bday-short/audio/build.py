# Sound for "Two people are fighting over one cake" (BdayShort): 624 frames @ 30 fps, 998400 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/bday/cues.mjs` (beats, events, cuts, named frames) + moves.mjs (blinks, heads, landings, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/bday-short/audio/build.py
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/bday-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/bday/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "fifty", "boards", "hill", "doors", "how", "compare", "trio", "hall", "pairs", "seventy", "level", "school", "nose", "close", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json"); [c[k].pop(q, None) for k, q in (("compare", "waveLength"),)]      # (what is no frame number)
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "sq", "kick", "in", "who", "w", "id", "to", "pan", "row", "shown", "shot", "pattern", "end", "days") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "slides"): c[k] = mv(c[k])
        for q in c["slides"]: q["lands"] = q["lands"] + mp.get(q["lands"], 0) if q["lands"] not in keep else q["lands"]
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/bday-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (624, 998400, 40, 48000)
R = np.random.default_rng(20261231); r_ = lambda: rng(int(R.integers(1 << 30)))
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
TOP_ = E_F["PERCENT"]
BLOWN = ("WALLDOWN", "BOARDS", "DAYS", "PAIRS", "SEVENTY", "PERCENT", "CAKE")
BLOWS = {E_F["WALLDOWN"]: 10.0, E_F["BOARDS"]: 10.3, E_F["DAYS"]: 9.9, E_F["PAIRS"]: 10.5, E_F["SEVENTY"]: 9.8, TOP_: 11.7, E_F["CAKE"]: 10.2}      # the big moments: so many dB over the median of the bed; 99.9 PERCENT is the biggest hit
BIG = [*BLOWS, 0, *(E_F[k] for k in ("CROWDHOPS", "FIFTY", "MONTHWAVE1", "HOW", *(f"HEADWAVE{k}" for k in range(1, 6)), *(f"TRIOPAIR{k}" for k in (1, 2, 3)), *(f"frame{k}" for k in range(1, 7)), "crowdwave", "SPLIT", "THIRD", "SNAP"))]; LAST_ = {0: 3, TOP_: SH[13] - TOP_}      # ... and what else may be loud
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
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m)); wb = lambda m: nrm(I.woodblock(m, r_()))
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h)); cg = lambda m, d=.6: nrm(I.cglass(m, r_(), d))
H = {k: C[k] for k in GROUPS}; MISS = []
glas = lambda ms, d=.8: add(*[cg(m, d) for m in ms]); air_ = lambda d=.3: nrm(lp(G.puff(r_(), .8, d), 1900)); horns = lambda ms, d=.35, br=.8: add(*[nrm(I.horn(m, r_(), d, br)) for m in ms]); timp = lambda m=48, d=.5: nrm(I.timp(m, r_(), d)); boom = lambda d=.9, f=65.4: nrm(G.boom(r_(), d, f)); hop_ = lambda m, up=7, d=.2: nrm(G.hopper(r_(), m, up, d))
gst = lambda d=.3, n=60, up=1: nrm(G.guests(r_(), d, n, up)); frm = lambda m: nrm(G.frame_(r_(), m)); ree = lambda m, d=.11: nrm(I.clarinet(m, r_(), d)); jel = lambda m=64, d=.3, w=2.2: nrm(G.jelly(r_(), m, d, w, 11))
be = lambda f: px("bean", f); la = lambda f: px("lady", f); CC = (60, 64, 67, 72)
# ---- THE CAKE: always the same tiny nervous motif: ti-ti-ti-tup (the same sound to the last sample)
CKM = add(*[g_ * at(add(nrm(I.xylo(m, rng(711 + k), .16)), .5 * nrm(I.mbox(m, rng(721 + k), .20))), .042 * k) for k, (m, g_) in enumerate(((91, .8), (92, .7), (91, .9), (84, 1.0)))], .18 * nrm(G.jelly(rng(731), 72, .24, 1.4, 14)))
def cake(f, n_, g=.24): S(CKM, f, g, px("cake", f), f"THE CAKE {n_}: ti-ti-ti-tup")
# ---- THE CAKE SLIDES to whoever stares harder: left = the note sinks (BEAN's side), right = it climbs (the lady's side)
SLD = C["slides"]
def slide_(q, k, g=.34):
    f, L_, to = q["f"], q["lands"] - q["f"], q["to"]; to_ = to or (-1 if k and SLD[k - 1]["to"] > 0 else 1); d = F(L_) * .92
    S(add(nrm(G.trayslide(r_(), d, to_)), .35 * (pzz(67, .15) if to_ < 0 else ree(71, .08))), f, g, .5 * to, f"the cake slides {'left' if to < 0 else 'right' if to > 0 else 'back'} {k + 1}: frrup", "start")
def lands_(q, k, g=.24):
    f = q["lands"]
    if not any(abs(f - x["f"]) <= 1.5 for x in SLD) and not taken(f, 1.0): S(add(nrm(G.knock(r_(), 1.15)), .5 * jel(62, .18, 1.2)), f, g, .5 * q["to"], f"and stops {k + 1}: tomp")
# ---- THE HOOK: two stares, one cake; the wall falls; twenty-three guests
S(add(1.0 * THUMP(150, 60, .25, .06), .8 * pzz(60), .8 * ree(59, .13), .6 * nrm(G.knock(r_(), 1.0)), .4 * tok(3)), 0, .42, 0, "two stares meet: dumm-mp")
for k, q in enumerate(SLD):
    if q["f"] < SH[2] and abs(q["f"] - E_F["caketrembles"]) > 1: slide_(q, k)
cake(E_F["caketrembles"], "trembles", .28)
S(nrm(G.wallfall(r_(), F(E_F["WALLDOWN"] - E_F["WALLFALLS"]) * .97)), E_F["WALLFALLS"], .34, 0, "the party wall tips over: krrr-fuuu", "start")
x_ = add(2.4 * boom(1.0), 1.1 * nrm(G.tier(r_(), 1.0)), 1.2 * timp(48, .6), .6 * nrm(G.slap(r_())), .28 * horns((55, 60, 64, 67), .4), .3 * gst(.3, 60)); S(x_ * np.interp(np.arange(len(x_)) / SPF, [0, 2.4, 3.2, 9, 40], [1, 1, .42, .30, .2]), E_F["WALLDOWN"], 1.25, 0, "THE WALL IS DOWN, there are guests: DOMM-trrr")      # (its ringing makes room for the guests)
f = H["hook"]["rowsPopUp"][1]; S(add(gst(.12, 24), .6 * hop_(67, 7, .16)), f, .40, .2, "the rows pop up: trrp") if not taken(f, 1.0) else None
S(add(gst(.36, 80), .5 * THUMP(160, 68, .2, .05), .4 * hop_(72, 7, .2)), E_F["CROWDHOPS"], .42, -.1, "everybody hops: trrrrr")
f = H["hook"]["CROWDHOPS"][0]; S(add(gst(.2, 40, -1), .4 * THUMP()), f, .34, .2, "and lands: trrp") if not taken(f, 1.0) else None
# ---- TWO OF THEM: seven pairs hop; the meter; all look at two
PHN = ((60, 64), (64, 67), (62, 65), (65, 69), (64, 67), (67, 71), (69, 72))
for k, f in enumerate(H["fifty"]["pairsHop"]): S(add(wb(PHN[k][0] + 12), at(wb(PHN[k][1] + 12), .030), .7 * hop_(PHN[k][0], 7, .18), .3 * tok(4)), f, .27, .55 * (-1) ** k * (1 - .1 * k), f"a pair of guests hops {k + 1}: tok-tok")
S(add(1.1 * nrm(G.tile(r_(), 72)), .9 * nrm(G.lampclack(r_())), .8 * THUMP(), .5 * glas((79, 84), .5), .4 * boom(.5)), E_F["FIFTY"], .44, 0, "THE METER, half and half: tock-ting")
for k, f in enumerate(H["fifty"]["meterSwings"]):
    if not taken(f, 1.0): S(add(nrm(I.woodblock((84, 79)[k % 2], r_())), .5 * nrm(G.tick(r_(), 3600, .002)), .4 * cg((84, 79)[k % 2], .2)), f, .20, .25 * (-1) ** k, f"the meter swings {k + 1}: tick")
S(add(gst(.22, 50, -1), .8 * fwip(.18), .5 * mar(65)), E_F["alllookattwo"], .30, 0, "everybody looks at the two: fwip-trrr")
# ---- THE TWO BOARDS
S(fall(84, 67, F(E_F["BOARDS"] - SH[3]) * .9, .15), SH[3], .22, 0, "two boards come down: fiu", "start") if E_F["BOARDS"] - SH[3] > 1.5 else None
S(add(1.9 * boom(1.0), 1.1 * nrm(G.enamel(r_(), .6)), .9 * at(nrm(G.board(r_())), .012), 1.0 * timp(48, .6), .36 * horns((55, 60, 64, 67), .5), .4 * glas((79, 84, 88), .8)), E_F["BOARDS"], .50, 0, "TWO BIRTHDAY BOARDS at the same moment: DAMM-tang")
S(add(fwip(.15), .9 * pzz(72, .2), .5 * tok(3)), E_F["turntoeachother"], .27, -.3, "they turn to each other: fwip"); f = H["boards"]["glare"]; S(add(ree(65, .10), .7 * at(ree(59, .10), .07), .5 * tok(-3)), f, .27, .3, "the lady glares: mp-mp") if not taken(f, 1.0) else None
# ---- THE HILLSIDE: up and back; twelve months hop, twice
S(add(nrm(G.swirl(r_(), .55)), .35 * fall(55, 67, .5, .12)), E_F["FLYBACK"], .30, 0, "up and far back: wuuuup", "start"); MON = sorted(H["hill"]["monthsHop"], key=lambda q: q["f"]); MN = (60, 62, 64, 65, 67, 69, 72, 74, 76, 77, 79, 84)
for k, q in enumerate(MON): S(add(nrm(I.woodbox(MN[k], r_(), .25)), .6 * tok(MN[k] - 72), .4 * mar(MN[k] + 12, .2)), q["f"], .20 + .01 * k, -.6 + 1.2 * ((5 * k) % 12) / 11, f"month {k + 1} hops ({q['days']} doors): tok")
S(add(1.0 * nrm(G.guests(r_(), .34, 80, -1, (60, 65, 67, 72, 76, 79, 84))), .5 * THUMP(150, 62, .25, .06), .4 * glas((84, 88), .4)), E_F["monthwave2"], .32, 0, "the months hop again: trrrrr")
# ---- 365 DAYS: the counter runs, they duck, the doors shut, open; DAYS
def cnt_(a, b): t_ = [(F(f - a), f) for f in np.arange(a, b, 1.5)]; top_ = max(C["frames"]["count"][int(a):int(b) + 1] + [1]); return [(t, (C["frames"]["count"][int(f)] / top_ if top_ > 1 else (f - a) / (b - a))) for t, f in t_], F(b - a)
a_, z_ = H["doors"]["counterRuns"]; S(add(nrm(G.counter([(F(q), q / (z_ - a_)) for q in np.arange(0, z_ - a_, 1.5)], F(z_ - a_))), .3 * nrm(G.roller(r_(), F(z_ - a_) * .95, 18, 40))), a_, .24, 0, "the day counter runs: trrrrrr", "start")
S(add(fall(69, 60, .14, .15), .6 * tok(-3)), E_F["duck"], .27, 0, "both duck: dwup"); S(add(nrm(G.boxdoor(r_(), 1.0)), .7 * nrm(G.boxdoor(r_(), 1.2)), .6 * THUMP()), E_F["doorsshut"], .32, -.2, "the doors shut: klapp-klapp"); S(add(nrm(G.switch(r_(), 1.1)), .6 * fwip(.12, 600, 2600)), E_F["doorsopen"], .28, .2, "other doors open: klick-fwip") if not taken(E_F["doorsopen"], 1.0) else None
f = H["doors"]["popUp"]; S(add(hop_(72, 9, .2), .5 * tok(4)), f, .26, 0, "there they are: dwip") if not taken(f, 1.0) else None
S(add(1.9 * boom(1.0), 1.1 * timp(48, .6), 1.0 * nrm(G.shutter(r_(), 3)), .36 * horns(CC, .5), .4 * glas((79, 84, 88), .8), .4 * nrm(G.clicks(r_(), 26, .03, 5))), E_F["DAYS"], .70, 0, "365 DAYS: DOMM-klakk")
for k in (1, 2): S(add(fwip(.12), .8 * (pzz(79, .18) if k == 1 else ree(65, .09)), .4 * tok(2)), E_F[f"miss{k}"], .27, .4 * (-1) ** k, f"they miss each other {k}: fwip")
# ---- SO HOW?
S(add(1.1 * nrm(I.felt(41, r_(), .6)), .9 * nrm(G.knock(r_(), .9)), .7 * THUMP(140, 60, .25, .06), .6 * ree(59, .14)), E_F["HOW"], .42, 0, "HOW, all three tilt: domm-mp"); f = H["how"]["allTilt"][1]; S(add(tok(-4), .6 * jel(60, .2, 1.5)), f, .18, 0, "the heads stop: tok") if not taken(f, 1.0) else None
for k in (1, 2, 3): S(add(pip((1500, 1250, 1700)[k - 1]), .5 * pzz((72, 69, 76)[k - 1], .12)), E_F[f"blink{k}"], .20, (-.45, 0, .45)[k - 1], f"blink {k}: tk")
# ---- EVERYBODY COMPARES: five waves of turning heads
for k in range(1, 6): S(add(1.1 * nrm(G.guests(r_(), .26, 60 + 8 * k, (-1) ** (k + 1))), .9 * fwip(.20, 480, 2200), .5 * mar((60, 64, 65, 67, 72)[k - 1]), .4 * THUMP(165, 72, .16, .04)), E_F[f"HEADWAVE{k}"], .34 + .015 * k, .4 * (-1) ** k, f"all heads turn {k}: fwip-trrrr")
# ---- THE PORTRAITS: three, six, then a wall of them
TR = (67, 72, 76); FRN = (60, 64, 65, 69, 71, 76)
for k in (1, 2, 3): S(add(1.1 * frm(TR[k - 1]), .7 * hop_(TR[k - 1], 7, .18), .7 * THUMP(160, 66, .2, .05), .4 * cg(TR[k - 1] + 12, .4)), E_F[f"TRIOPAIR{k}"], .40, (-.5, .5, 0)[k - 1], f"a portrait of two {k}: tock-ting")
S(add(pzz(79, .2), .7 * at(pzz(84, .2), .05), .6 * tok(5)), E_F["grins"], .26, 0, "they all grin: pling")
for k in range(1, 7): S(add(1.1 * frm(FRN[k - 1] + 12 * (k < 3)), .8 * nrm(G.flatup(r_(), 1 + .04 * k)), .6 * THUMP(165, 70, .16, .04), .3 * cg(FRN[k - 1] + 24, .35)), E_F[f"frame{k}"], .37 + .012 * k, .35 * (-1) ** k, f"one more pair {k}: klack-tock")
a_, z_ = H["hall"]["counterRuns"]; S(nrm(G.counter([(F(q), .5 * q / (z_ - a_)) for q in np.arange(0, z_ - a_, 1.3)], F(z_ - a_))), a_, .22, 0, "the pair counter starts: trrr", "start") if not taken(a_, .9) else S(nrm(G.counter([(F(q), .5 * q / (z_ - a_)) for q in np.arange(0, z_ - a_, 1.3)], F(z_ - a_))), a_ + 1, .22, 0, "the pair counter starts: trrr", "start")
a_, z_ = H["pairs"]["counterRuns"]; S(add(nrm(G.counter([(F(q), .3 + .7 * q / (z_ - a_)) for q in np.arange(0, z_ - a_, 1.1)], F(z_ - a_))), .5 * nrm(G.swirl(r_(), F(z_ - a_)))), a_, .28, 0, "A FLOOD OF PAIRS, the counter races: trrrrrrit", "start")
RWN = (60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 79)
for k, f in enumerate(H["pairs"]["rowsSlideIn"]): S(add(frm(RWN[k % 11]), .7 * nrm(G.clicks(r_(), 9, .02, 3))), f, .24 + .006 * k, .6 * (-1) ** k, f"a whole row of pairs {k + 1}: trrk")
S(add(2.0 * boom(1.0), 1.2 * nrm(G.tier(r_(), 1.0)), 1.2 * timp(48, .7), .38 * horns((55, 60, 64, 67), .5), .5 * glas((79, 84, 88, 91), .9), .6 * nrm(G.clicks(r_(), 30, .035, 5))), E_F["PAIRS"], .60, 0, "253 PAIRS: DOMM-ting")
S(add(nrm(G.guests(r_(), .45, 90)), .8 * nrm(G.panes(r_(), .4, 22)), .4 * fwip(.25)), E_F["wallwave"], .32, 0, "a wave runs through the wall of pairs: trrrrring")
# ---- SEVENTY: seven rows stand up; the board; a wave
for k in range(1, 8):
    f = E_F[f"row{k}"]; x_ = add(gst(.10, 22), .8 * nrm(G.crate(r_(), 1.25 - .03 * k)), .7 * mar((53, 57, 60, 65, 69, 72, 77)[k - 1]), .5 * hop_(60 + 2 * k, 5, .14)); S(x_, f, .26 + .01 * k, .5 * (-1) ** k * (1 - .1 * k), f"a row of people stands up {k}: tromp")
S(add(1.9 * boom(1.0), 1.2 * nrm(G.board(r_())), 1.1 * timp(41, .7), .36 * horns((53, 57, 60, 65), .5), .4 * glas((77, 81, 84), .8)), E_F["SEVENTY"], .36, 0, "SEVENTY: DOMM"); S(add(nrm(G.guests(r_(), .42, 110, 1, (57, 60, 65, 69, 72, 77, 81))), .6 * THUMP(150, 62, .25, .06), .5 * fwip(.25)), E_F["crowdwave"], .36, 0, "a wave runs over the stairs: trrrrrr")
# ---- THE METER CLIMBS: 99.9
le_, pe_ = E_F["LEVELSTARTS"], E_F["PERCENT"]; L_ = pe_ - le_; PC = C["frames"]["pct"]; S(add(nrm(G.counter([(F(q), max(0, (PC[int(le_ + q)] - 50) / 50)) for q in np.arange(0, L_ - 2, 2.0)], F(L_ - 1))), .35 * nrm(np.interp(np.arange(ns(F(L_) * .95)) / ns(F(L_) * .95), [0, .05, 1], [.25, .4, 1]) * nrm(slide(48, 67, F(L_) * .95, .4, 1.4)))), le_, .28, 0, "the number climbs and climbs: tr-tr-trrrrit", "start")
f = H["level"]["cakeSquashed"][0]; S(add(jel(67, .12, 2), .5 * tok(4)), f, .20, 0, "the cake touches the ceiling: bip") if not taken(f, 2.0) else None
S(nrm(G.percent(r_())), pe_, .95, 0, "99.9 PERCENT, the frame of the picture bends: DOMMMMM"); IBB = len(SY) - 1; cake(E_F["cakesighs"], "is squashed under the ceiling", .28)
# ---- SOMEWHERE IN YOUR SCHOOL
S(add(nrm(G.panes(r_(), .25, 18)), .5 * mar(65), .4 * tok()), SH[13], .27, 0, "a hundred windows: trring"); f = E_F["DIVE"]; dd_ = F(H["school"]["DIVE"][1] - f); S(add(.8 * nrm(G.swirl(r_(), dd_)[::-1]), .5 * fall(79, 62, dd_, .15)), f, .32, 0, "down to one window: wiiiuuu", "start"); f = H["school"]["DIVE"][1]; S(add(nrm(G.switch(r_())), .5 * pzz(67, .2)), f, .24, 0, "one window: klick") if not taken(f, 1.0) else None
# ---- NOSE TO NOSE, OVER ONE ... CAKE!
S(add(THUMP(), .7 * tok(-3), .5 * pzz(67)), SH[14], .28, 0, "nose to nose: dumm")
for k, q in enumerate(SLD):
    if SH[14] <= q["f"] < SH[16]:
        if abs(q["f"] - E_F["CAKE"]) > 1.01: slide_(q, k, .36)
S(add(1.9 * boom(.9), 1.2 * nrm(G.stamp(r_())), 1.1 * timp(48, .5), .9 * nrm(G.crate(r_(), 1.1)), .35 * horns((55, 60, 64, 67), .35), .4 * glas((79, 84, 88), .5)), E_F["CAKE"], .75, 0, "CAKE, everything stops: DAMM")
for k, q in enumerate(SLD): lands_(q, k)
cake(E_F["cakelooks"], "looks left and right", .20)
# ---- THE LAST LAUGH
cake(E_F["nervous"], "loses its nerve", .13); S(add(1.1 * nrm(G.splitclack(r_())), .7 * glas((76, 79, 84), .5), .7 * THUMP(150, 62, .25, .06)), E_F["SPLIT"], .24, 0, "it was two all along: clack-clack-ting")
S(add(mar(72), .8 * at(mar(76), .04), .5 * cg(84, .4)), E_F["peace"], .13, 0, "peace: ta-ding") if not taken(E_F["peace"], 1.0) else None; f = BT["bubble"]; S(add(wb(84), .7 * pzz(84), .6 * cg(96, .25), .4 * nrm(G.jelly(r_(), 79, .14, 1.5, 13))), f, .12, 0, "the comment bubble: plop") if not taken(f, 1.0) else None
S(add(fall(50, 62, F(E_F["THIRD"] - E_F["thirdrises"]) * .9, .3), .35 * nrm(G.tunedcreak(r_(), 60, .14, (26, 40)))), E_F["thirdrises"], .16, 0, "somebody rises behind the table: wuuup", "start")
S(add(1.0 * nrm(G.enamel(r_(), .5)), .7 * nrm(I.toybrass(76, r_(), .12)), .7 * THUMP(), .6 * nrm(G.knock(r_(), 1.0)), .4 * boom(.6)), E_F["THIRD"], .28, 0, "A THIRD ONE, with a board of his own: tang")
S(add(fall(64, 50, F(E_F["SNAP"] - E_F["thirdsinks"]) * .9, .3), .4 * tok(-2)), E_F["thirdsinks"], .16, 0, "he sinks again: wuuum", "start")
S(add(1.1 * nrm(G.splitclack(r_())), 1.1 * nrm(G.knock(r_(), .95)), 1.0 * THUMP(150, 58, .25, .06), .6 * boom(.6), .5 * nrm(G.stamp(r_()))), E_F["SNAP"], .22, 0, "SNAP, one cake again: clack-TOMP"); S(add(pzz(71, .15), .8 * ree(59, .09)), E_F["glareagain"], .18, 0, "and they glare again: mp") if not taken(E_F["glareagain"], 1.0) else None
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
def land_(f, w, h): S(add((1.2 * nrm(I.woodblock(93, r_())) if any(0 < f - q < 9 for q in BLOWS) else np.zeros(9)), THUMP(160, 72, .2, .045), .6 * tok(-3), .5 * nrm(I.woodblock({"bean": 72, "lady": 67, "otto": 76}[w], r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, (.26 + .8 * min(h, .12)) * (1.7 if any(0 < f - q < 9 for q in BLOWS) else 1), px(w, f), f"{w} lands")
quiet_ = lambda f: SH[6] <= f < SH[7] or SH[14] <= f < SH[15] or E_F["CAKE"] < f      # where nothing is the point, everything small is smaller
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
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in ("pan", "row", "shot", "shown", "to", "pattern", "days")] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "textOut", "textBack", "bubbleOff", "to", "from", "stare", "counterRuns", "FLYBACK", "DIVE", "rises", "counterSinks", "cakeSquashed", "beamBends", "thirdRises", "thirdSinks", "crowdWave", "wallWave", "monthsHop2", "nervous"}      # (what fades or flows softly has its sound where it starts)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((60, 64, 67)[int(f) % 3], .2)), f, .12 if quiet_(f) else .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 700, 3000, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: a roof terrace over the sea, the wide air over a city, halls, a warm evening, a school yard ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
LAP = .6 + .4 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
amb = noise2(1.2, 90, 1500, .0050) + noise2(1.0, 250, 2000, .0060) * LAP * sm(isin(1, 2, 3, 6, 14, 15, 16)) + noise2(1.2, 150, 1100, .0055) * sm(isin(5, 7, 8, 9, 10)) + noise2(1.1, 200, 1800, .0065) * LAP * sm(isin(4, 13)) + noise2(1.4, 80, 800, .0060) * sm(isin(11, 12))      # the terrace . halls . the wide air . the evening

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
wr[[i for i, w in enumerate(words) if w["w"] in ("ROOM...", "BIRTHDAY!", "DAYS!", "HOW?", "PAIRS!", "SEVENTY", "PERCENT!", "SCHOOL...", "CAKE!")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in BLOWN)]] += 2.0; wr[[i for i, w in enumerate(words) if w["s"] - .1 <= F(TOP_) <= w["e"]]] += 1.5; wr[[i for i, w in enumerate(words) if F(E_F["WALLDOWN"]) - .05 <= w["s"] <= F(E_F["WALLDOWN"] + 8)]] += 2.5; xs, ys = [], []      # (the first word is spoken into the first note; the soft words behind the falling wall step forward)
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
MARGIN, FIRST_ = 10.8, 12.2; HITS = [*BLOWS]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q in (TOP_, E_F["PAIRS"], E_F["BOARDS"], E_F["CAKE"]) else 1.5) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 17) for k in ({3: 1.2, 4: 2.2, 5: 1.3, 6: .6, 7: 1.5, 8: 1.4, 9: 1.7, 10: 1.7, 11: 1.6, 12: 1.8, 13: 1.2, 14: .6, 15: .5}.get(i, .8),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has (the hillside: a lot; nose to nose: hardly any)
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
QR = (TOP_, TOP_ + 5)                       # (the chord of 99.9 PERCENT is the star: hardly any effect may push it away)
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
tmpw = os.path.join(OUT, f"bdS_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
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
med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in BLOWN}
chk("big moments clearly bigger: every big moment >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {top(b3, E_F[k_]):.1f}" for k_ in ("FIFTY", "frame6", "SPLIT", "THIRD", "SNAP")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("99.9 PERCENT is the biggest hit of the film (bed, >= .8 dB over all others)", bl["PERCENT"] >= max(q for k_, q in bl.items() if k_ != "PERCENT") + .8 and abs(int(np.argmax(b3)) - TOP_) <= 3, f"{bl['PERCENT']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
cen1 = lambda x, a_, L: cen(np.stack([x, x]), a_, a_ + L * 30)
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = tuple((f"{w} {q}", w) for w in ("bean", "lady", "otto") for q in ("looks", "lands", "blinks", "speaks"))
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
MT = score.times(C); f_m = I.m2f
def lift(x, f, m, up=3.0): return max(share_lev(x, f + .3, f + .3 + min(up, 3), f_m(m) * q) - share_lev(x, f - 2.2, f - .2, f_m(m) * q) for q in (1, 2))
def share_lev(x, a_, b_e, fq): i0 = ns(F(a_)); k_ = np.arange(i0, i0 + max(ns(F(b_e - a_)), 600)); y = x.mean(0)[k_ % N] * np.hanning(len(k_)); return 20 * np.log10(np.abs(np.sum(y * np.exp(-1j * TAU * fq * k_ / SR))) / len(k_) + 1e-6)      # how strong one pitch is
hkM = SC["hook"].mean(0)[:4800]; w1_ = fine_(tot, 0, 1.5); hk_ = fine_(tot, 0, E_F["WALLDOWN"]); chk("frame 0: the duel is there from the first sample (first 50 ms within 5 dB of the hook)", w1_ > hk_ - 5 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {hk_:.1f} dB")
def flux(x, a_, b_e, dist=.045, lo=900, hi=8000):      # onsets: rises of the envelope of everything that is plucked or tapped
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), lo, hi)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.008)), ns(.004)); pk = signal.find_peaks(y, distance=ns(dist), prominence=.10 * y.max())[0]; return pk / SPF
hkA = SC["hook"] + SC["garden"] + SC["fifty"]; n_on = len(flux(hkA, 0, SH[2])); chk("the hook dances (at least 5 onsets a second in the music)", n_on / F(SH[2]) >= 5, f"{n_on} onsets in {F(SH[2]):.1f} s")
ups = [lift(hkA, f, m, 2.2) for f, m, w in MT["hook"]]; chk("THE DUEL is found in the music, note by note (after the first; at most three notes hidden, repeated ones count half)", sum(q > (1 if a_[1] == b_[1] else 3) for q, a_, b_ in zip(ups[1:], MT["hook"], MT["hook"][1:])) >= len(ups) - 4, f"rises {np.round(ups).tolist()} dB")
def side_(f, m, x): i0 = ns(F(f)); k_ = np.arange(i0, i0 + ns(.09)); e_ = np.exp(-1j * TAU * f_m(m) * k_ / SR) * np.hanning(len(k_)); L_, R_ = (np.abs(np.sum(x[c][k_ % N] * e_)) for c in (0, 1)); return 20 * np.log10(L_ / R_)
sB, sL = ([side_(f, m, hkA) for f, m, w in MT["hook"] if w == k] for k in (0, 1)); chk("THE DUEL has two sides: BEAN's pluck sounds from the left, the lady's reed from the right (median >= 2 dB each)", np.median(sB) > 2 and np.median(sL) < -2, f"BEAN {np.round(sB, 1).tolist()}, the lady {np.round(sL, 1).tolist()} dB")
bo_ = [fine_(tot, SH[2], E_F["FIFTY"]), fine_(tot, E_F["BOARDS"], E_F["BOARDS"] + 6), fine_(tot, H["boards"]["glare"] + .5, SH[4] - .5)]; chk("TWO BOARDS: a chord of the whole band, then a stare (>= 5 dB softer)", bo_[1] > bo_[0] and bo_[2] < bo_[1] - 5, f"{np.round(bo_, 1).tolist()} dB")
ld_ = {k_: cen(tot, a_, b_e) for k_, a_, b_e in (("terrace", 0, SH[2]), ("days", E_F["DAYS"], SH[6]), ("how", SH[6], SH[7]), ("compare", SH[7], SH[8]), ("pairs", E_F["PAIRS"], SH[11]), ("evening", SH[11], E_F["SEVENTY"]), ("start of the climb", SH[12], E_F["LEVELSTARTS"] + 4), ("percent", TOP_, SH[13]))}; chk("light and dark change at the hard cuts: HOW is darker than DAYS and the crowd, the start of the climb darker than PAIRS and PERCENT (centre at least a fifth lower)", ld_["how"] < .8 * min(ld_["days"], ld_["compare"]) and ld_["start of the climb"] < .8 * min(ld_["pairs"], ld_["percent"]), f"centres in Hz { {k_: round(q) for k_, q in ld_.items()} }")
hz_ = [fine_(tot, SH[7], SH[8]), fine_(tot, SH[6], SH[7])]; chk("SO HOW: everything stands still (>= 5 dB under the crowd)", hz_[1] < hz_[0] - 5, f"{np.round(hz_, 1).tolist()} dB")
rz = [*MT["hall"], SH[10]]; ru5 = [lift(SC["hall"], f, m + 12, 2.5) for f, m in zip(rz, score.CLIMB)]; rl_ = [fine_(SC["hall"], a_, b_e) for a_, b_e in zip(rz, rz[1:])]; chk("THE PORTRAITS: every new one is one step of brass higher, each on its frame", sum(q > 3 for q in ru5) >= 5, f"{np.round(rl_, 1).tolist()} dB, rises {np.round(ru5).tolist()} dB")
def share3(nm_, key): return [lift(SC[nm_], f, m, 2.2) for f, m in zip(MT[key], score.COUNT)]
pa_ = [fine_(tot, SH[10], E_F["PAIRS"] - 1), fine_(tot, E_F["PAIRS"], E_F["PAIRS"] + 8)]; up_1 = share3("pairs", "pairs"); chk("253 PAIRS: a flood, then the whole band (>= 3 dB louder) with THE COUNT over it", pa_[1] > pa_[0] + 3 and sum(q > 3 for q in up_1[1:]) >= 3, f"{np.round(pa_, 1).tolist()} dB, rises {np.round(up_1).tolist()} dB")
rw_ = H["seventy"]["rowsPopUp"]; se_ = [fine_(SC["stairs"], SH[11], rw_[2]), fine_(SC["stairs"], rw_[-1], SH[12] - 1)]; chk("SEVENTY: the stairs fill up and so does the band (>= 2 dB)", se_[1] > se_[0] + 2, f"{np.round(se_, 1).tolist()} dB")
cz_ = np.linspace(SH[12] + .5, TOP_ - 2, 5); cl_ = [fine_(SC["climb"], a_, b_e) for a_, b_e in zip(cz_, cz_[1:])]; pc_ = fine_(tot, TOP_, TOP_ + 8); up_2 = share3("percent", "percent"); chk("THE LONG CLIMB: louder from quarter to quarter, then 99.9 PERCENT = the greatest place of the music with THE COUNT over it", all(b_ > a_ for a_, b_ in zip(cl_, cl_[1:])) and pc_ > max(pa_[1], bo_[1], hk_) and sum(q > 3 for q in up_2[1:]) >= 3, f"{np.round(cl_, 1).tolist()} -> {pc_:.1f} dB, rises {np.round(up_2).tolist()} dB")
kz_ = [fine_(tot, E_F["CAKE"], E_F["CAKE"] + 5), fine_(tot, E_F["CAKE"] + 9, SH[16] - 1)]; chk("CAKE: one chord, then nobody moves (>= 9 dB softer)", kz_[1] < kz_[0] - 9, f"{np.round(kz_, 1).tolist()} dB")
ck_ = [s_ for s_ in SY if s_[1].startswith("THE CAKE ")]; chk("THE CAKE: at least four times, always exactly the same tiny nervous motif", len(ck_) >= 4 and all(np.array_equal(s_[2], ck_[0][2]) for s_ in ck_), f"at {[round(float(s_[0]), 1) for s_ in ck_]}")
sld_ = [s_ for s_ in SY if s_[1].startswith("the cake slides")]; chk("THE CAKE SLIDES left, right, left: every slide sounds from the side it goes to; to the left the note sinks, to the right it climbs", len(sld_) >= 7 and all((s_[4] < 0) == ("left" in s_[1]) for s_ in sld_ if "back" not in s_[1]) and all(np.sign(domf(np.pad(G.trayslide(rng(3), .2, k_), (0, 9600)), .13 * 30, .06, 180, 480) - domf(np.pad(G.trayslide(rng(3), .2, k_), (0, 9600)), .3, .06, 180, 480)) == k_ for k_ in (1, -1)), [(round(float(s_[0])), s_[1].split()[3]) for s_ in sld_])
a_, b_ = E_F["SPLIT"] + 1, E_F["peace"] - .4; both_ = [min(lift(SC["peace"], a_, 84, 2.2), lift(SC["peace"], a_, 76, 2.2)), min(share_lev(SC["peace"], b_ + .3, b_ + 2.2, f_m(q)) - share_lev(SC["peace"], b_ + .3, b_ + 2.2, f_m(78)) for q in (72, 79))]; chk("PEACE: for once pluck and reed play the same moment, in harmony", min(both_) > 3, f"both notes stand out by {np.round(both_).tolist()} dB")
lg_ = [fine_(tot, SH[16], E_F["SPLIT"] - .5), fine_(tot, E_F["glareagain"], TOTAL)]; chk("THE LAST LAUGH: from a nervous whisper (>= 8 dB under the hook) back into the waltz", lg_[0] < hk_ - 8 and lg_[1] > lg_[0] + 5, f"{np.round(lg_, 1).tolist()} dB")
pk_ = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 8 dB)", abs(pk_ - fine_(tot, 0, 4)) < 8, f"{pk_:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"block": [G.block(rng(915 + k), q) for k, q in enumerate((-5, 0, 5))], "stamp": [G.stamp(rng(930))], "bonk": [G.bonk(rng(931), .77)], "board": [G.board(rng(932))], "wall": [G.flatup(rng(925), q) for q in (1, 1.25)], "crate": [G.crate(rng(926), q) for q in (.95, 1.2)], "boom": [G.boom(rng(935), 1.0, 65.4)], "percent": [G.percent(rng(936))], "frame": [G.frame_(rng(937))], "split": [G.splitclack(rng(938))]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(hp(G.whirr(rng(940), .2, 10, 18), 300), 200)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .8))] + [low_db(G.swirl(rng(952), .3), 150), low_db(G.awning(rng(953), .4), 150), low_db(G.wallfall(rng(954), .3), 150), low_db(G.trayslide(rng(955), .2), 150)]; ru_ = [G.trayslide(rng(956), .2, 1), G.trayslide(rng(957), .2, -1), G.slide(89, 53, .6, .12), G.slide(72, 89, .13, .15), G.slide(60, 84, .28, .15), G.slide(62, 57, .3, .15), G.hopper(rng(9), 69, 9, .25), G.jelly(rng(10), 64, .35, 3, 11), G.jelly(rng(11), 62, .22, 1.8, 10)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(45, rng(5), .4), I.warmbass(43, rng(5), .4), I.timp(41, rng(5), .5), I.tuba(41, rng(5), .2))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood and panels have a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), flutters and puffs have no bass (< -20 dB), slides and springs are clean round tones (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
stz = [np.ptp([domf(np.pad(x, (0, 9600)), q, .06, .8 * I.m2f(m), 1.25 * I.m2f(m)) for q in (1, 3, 5)]) / I.m2f(m) for m, x in ((m, add(nrm(I.clarinet(m, rng(m), .34)), .35 * nrm(I.accordion(m, rng(m), .34, .8)))) for m in (67, 71, 77))]; chk("the reed is an instrument, not a voice: one steady note (it moves less than 3 % while it sounds)", max(stz) < .03, np.round(stz, 3).tolist())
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
CKS = [np.diff([m for _, m, _ in score.W3[:4]]).tolist(), np.diff(score.COUNT[:4]).tolist()]; IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); OPEN_ = {n_: x[:3] for n_, x in KNOWN.items() if "(own film)" not in n_}; chk("no known tune opens like THE DUEL or THE COUNT (the first three steps)", not [n_ for n_, x in OPEN_.items() if x in CKS], [n_ for n_, x in OPEN_.items() if x in CKS] or "none"); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
BSONG = {n_: x for n_, x in KNOWN.items() if re.search('birthday|good morning to|jolly good|long live|hoera|tillykke', n_, re.I)}; bs_ = max((max(run(iv, x) for iv in IVS), n_) for n_, x in BSONG.items()); chk('nothing here resembles a birthday song (stricter: at most 2 intervals in a row shared, no tune opens with its repeated note and a step up)', bs_[0] <= 2 and not any(iv[:2] == [0, 2] for iv in IVS), f'{sorted(BSONG)}: longest {bs_[0]}')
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
