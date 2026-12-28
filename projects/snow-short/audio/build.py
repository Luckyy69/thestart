# Sound for "Snow EATS sound" (SnowShort): 660 frames @ 30 fps, 1056000 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/snow/cues.mjs` (beats, events, cuts, named frames, lamps, shutters) + moves.mjs (blinks, heads, landings, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/snow-short/audio/build.py
# Everything is built on a CIRCULAR time line (659 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/snow-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/snow/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "world", "silent", "reveal", "gulp", "dive", "hall", "grid", "board", "shaft", "lost", "dorm", "melt", "freeze", "slam", "gate", "wall", "bounce", "back", "tuck", "full", "laugh")      # the named frames of cues.mjs, scene by scene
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
VOICE = os.environ.get("VOICE_DIR", "/home/user/snow-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (660, 1056000, 60, 48000)
R = np.random.default_rng(20261228); r_ = lambda: rng(int(R.integers(1 << 30)))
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
TOP_ = E_F["FULL"]; BK0_ = E_F["BACK"]
BLOWS = {E_F["EYESOPEN"]: 9.6, E_F["ROOFHIT"]: 9.4, E_F["GULP"]: 10.9, E_F["CUSHION"]: 9.8, E_F["SLAM"]: 9.8, E_F["GATESHUT"]: 12.6, BK0_: 10.2, TOP_: 10.1, E_F["nextcall"]: 6.8}      # the big blows: so many dB over the median of the bed; the last panel is the biggest hit
BIG = [*BLOWS, 0, *(E_F[k] for k in ("land9", "lastshutters", "eyesopenbig", "nextcall"))]; LAST_ = {0: 3, E_F["nextcall"]: 3, TOP_: SH[22] - TOP_ + 1, BK0_: SH[20] - BK0_}      # ... and what else may be loud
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
def bells(ms, step, d=.5): y = np.zeros(ns(d + step * len(ms))); [G.put(y, .95 ** k * nrm(I.celesta(m, r_(), d)), step * k) for k, m in enumerate(ms)]; return y
def flp(d=.07, lo=500, hi=2400): return nrm(G.flap(r_(), d, lo, hi))
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m))
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h)); cg = lambda m, d=.6: nrm(I.cglass(m, r_(), d))
H = {k: C[k] for k in GROUPS}; MISS = []; score_P = C["beatP"]; HEY, HONK, DING, BOOM = score.HEY, score.HONK, score.DING, score.BOOM
fwump = lambda k: nrm(G.fwump(r_(), k)); snowfall = lambda: nrm(lp(G.puff(r_(), .7, .25), 1500))
# ---- THE NOISES: every kind of block owns one instrument (HEY a brassy toot, HONK a two-tone reed, BONG a warm bell). A block that is swallowed: its note flies on, then level and treble dive together, and the snow closes over it: fwump
SWAL = []                                             # (name, frame of the swallow, sound, its start): checked below
def eaten(kind, m, f, fe, g, n_, k, p=0.0, p2=0.0, gf=.5, dive=.24):
    x = G.noise(kind, r_(), m, max(F(fe - f), .02), dive); S(x, f, g, p, n_); SWAL.append((n_, fe, SY[-1][2], f))
    S(add(fwump(k), .25 * snowfall()), fe, gf, p2, f"{n_.split(':')[0]} is swallowed: fwump")
stabn = lambda kind, m, d=.24: G.noise(kind, r_(), m, 0, 0, d)
# ---- THE CREATURE: always the same three low polite notes (the same sound to the last sample)
def snownote(k): m = score.SNOWM[k]; q = rng(505 + k); d = (.16, .16, .40)[k]; return add(nrm(I.marimba(m, q, .45)), .8 * nrm(I.horn(m, q, d, .6)), .5 * nrm(I.felt(m, q, .5)), .35 * nrm(I.pizz(m + 12, q, .2)))
SN = [snownote(k) for k in (0, 1, 2)]
def creature(f, n_, g=.30, gap=3.4):
    for k in (0, 1, 2): S(SN[k], f + k * gap, g, px("snow", f), f"THE CREATURE {n_}: {('mm', 'da', 'dum')[k]}")
xb = lambda key, f: px("b:" + key, f)
# ---- THE HOOK: HEY! ... fwump
eaten("hey", HEY, 0, E_F["plop1"], .42, "HEY!: pa-TAAA", .42, xb("hey", 1), xb("hey", 19))
# ---- the car, the bell, the third try
S(add(.6 * nrm(G.creak(r_(), F(3), 1.1, (20, 34))), .8 * pzz(60)), SH[2], .26, .3, "the car breathes in: krk", "start")
eaten("honk", HONK, E_F["HONK"], E_F["plop2"], .46, "HONK!: da-DUT", .5, xb("honk2", 33), xb("honk2", 44))
eaten("ding", DING, E_F["DING"], E_F["plop3"], .46, "BONG!: donnng", .5, xb("ding2", 38), xb("ding2", 51), dive=.15)
eaten("hey", HEY - 5, E_F["smallhey"], E_F["plop4"], .26, "a smaller hey: pa-ta", .22, xb("hey3", 61), xb("hey3", 68), .34)
S(add(cg(100, .25), .8 * nrm(G.tick(r_(), 4200, .004))), H["world"]["bellSwings"], .24, .4, "the bell swings: tik") if E_F["DING"] - H["world"]["bellSwings"] > 1.4 else None
S(add(.7 * nrm(I.felt(60, r_(), .5)), .5 * cg(84, .8)), H["silent"]["SILENT"], .18, 0, "SILENT: one tiny far ping")
S(add(cg(96, .4), .6 * nrm(lp(G.puff(r_(), .9, .1), 1800)), .3 * tok(6)), E_F["FLAKE"], .16, 0, "one flake lands: pff-ting")
# ---- IT WAKES UP
S(add(pzz(53), .6 * tok(-4), .4 * snowfall()), E_F["peek"], .24, 0, "it peeks: plup")
S(add(1.3 * nrm(G.boom(r_(), .8, 49)), .9 * nrm(I.timp(48, r_(), .5)), .8 * nrm(G.lampclack(r_())), *[.40 * nrm(I.toybrass(m, r_(), .35)) for m in (60, 64, 67, 72)], .6 * fall(55, 67, .12, .2)), E_F["EYESOPEN"], .8, 0, "TWO SQUARE EYES: DOMM-klack"); creature(E_F["EYESOPEN"] + 4.3, "says good evening", .30, 2.7)
# ---- THE GIANT BLOCK
L_ = ns(F(max(E_F["ROOFHIT"] - SH[5], 1.5)) + .03); S(fades(np.pad(add(nrm(G.rolling(F(E_F["ROOFHIT"] - SH[5]), 43)), .6 * fall(43, 48, F(3), .4)), (0, L_))[:L_], .002, .04), SH[5], .30, .5, "a giant noise rolls in: brrrm", "start")
f = E_F["ROOFHIT"]; S(add(1.5 * nrm(G.boom(r_(), .9, 43.6)), 1.0 * nrm(G.crate(r_(), .8)), .8 * nrm(I.timp(43, r_(), .5)), *[.42 * nrm(I.majestic(m, r_(), .4)) for m in (55, 59, 62, 67)], .7 * nrm(G.lampclack(r_())), .5 * nrm(I.bong(55, r_(), .8))), f, .42, xb("boom", f) * .5, "BOOM! over the roofs: DOMM-KRACK")
S(add(fall(60, 48, F(5), .3), .6 * nrm(I.timp(48, r_(), .3))), H["gulp"]["dives"], .30, xb("boom", H["gulp"]["dives"]), "it dives: fiuuu", "start")
BIGF = nrm(G.fwump(rng(801), 1.0)); S(add(1.0 * BIGF, .55 * nrm(G.whumm(r_(), 1.0)), .45 * nrm(I.timp(36, r_(), .7)), .22 * snowfall(), .35 * G.divelp(nrm(I.majestic(55, r_(), .3)), [(0, 3000), (.12, 300), (.3, 130)])), E_F["GULP"], .9, 0, "THE SNOW EATS IT: FWUMMMP")
creature(E_F["contented"], "is content", .28)
# ---- through the cover
S(add(tok(0), .7 * pzz(67), .4 * snowfall()), SH[6], .22, 0, "fresh snow: tock"); S(add(nrm(G.cover(r_(), F(12))), .5 * fall(67, 52, F(10), .2)), E_F["dive"], .40, 0, "down through the cover: shhhuu", "start")
S(add(cg(84), .5 * nrm(I.felt(60, r_(), .4))), SH[7], .20, 0, "inside: a glass wall: ding")
S(add(nrm(G.lid(r_(), .9)), .8 * THUMP(160, 62, .24, .05), .5 * cg(79, .5), .5 * nrm(lp(G.crate(r_(), .9), 1200))), E_F["BOARD90"], .50, 0, "the board 90 % AIR: tock-ding"); S(add(pzz(76, .15), .7 * at(pzz(81, .15), .06), .4 * cg(88, .3)), H["hall"]["airGrins"], .22, 0, "AIR grins: pip-ping")
def groups(L, d=.45):                                 # [{f, pan}]: everything on (nearly) the same moment is one sound
    o = []
    for q in sorted(L, key=lambda q: q["f"]):
        if o and q["f"] - o[-1][0] <= d: o[-1][1].append(q["pan"])
        else: o.append((q["f"], [q["pan"]]))
    return [(f, float(np.mean(p)) if len(p) < 3 else 0.0, len(p)) for f, p in o]
LMP = [q for i, q in enumerate(groups(H["grid"]["lamps"])) if i == 0 or True]; keep_ = []
for q in LMP: keep_.append(q) if not keep_ or q[0] - keep_[-1][0] >= 1.3 else None
for k, (f, p, n_) in enumerate(keep_): m = (72, 76, 79, 81, 84, 88, 91, 93, 96)[min(k, 8)]; S(add(cg(m, .5), .4 * nrm(I.celesta(m, r_(), .3)), .3 * tok(4)), f, .20, (-1) ** k * .6 if abs(p) < .1 and k else p, f"lamps go on, wave {k + 1}: ting")
f = E_F["HOLES"]; S(add(*[.8 * cg(m, .9) for m in (72, 79, 84)], .8 * nrm(I.felt(48, r_(), .6)), .4 * THUMP()), f, .34, 0, "thousands of HOLES: dinggg") if not any(abs(f - q[0]) < .3 for q in keep_) else None
# ---- THE LOUDEST GUEST
f = E_F["land9"]; S(add(1.2 * nrm(G.crate(r_(), 1.0)), .9 * THUMP(150, 58, .3, .07), .7 * nrm(G.boing(r_(), .3, 60, 5))), f, .50, xb("honk9", f), "the loudest guest lands on the board: DOMM-doing")
for k, f in enumerate(BT["pumps"]): S(add(stabn("honk", HONK - k * 0, .26), .3 * THUMP()), f, .50, xb("honk9", f), f"HONK! {k + 1}: da-DUT"); HK9 = SY[-1]
S(add(nrm(G.felthat(r_(), .9)), .6 * fall(57, 52, F(3), .2)), BT["crouch9"], .26, xb("honk9", BT["crouch9"]), "crouches: fupp"); S(add(nrm(G.boing(r_(), .4, 57, 10)), .6 * fwip(F(6), 500, 2600)), E_F["JUMP9"], .42, xb("honk9", E_F["JUMP9"]), "and JUMPS: doinggg")
S(add(.8 * fwump(.5), .5 * fall(72, 60, F(6), .2)), E_F["falling"], .34, 0, "through the cover: fwump")
for k, f in enumerate(H["shaft"]["floorsPass"]):
    if abs(f - E_F["CUSHION"]) > 1.5: S(add(cg(84 - 4 * k, .35), .6 * nrm(G.pillow(tok(2 - 3 * k), 1800))), f, .22, (-1) ** k * .6, f"a floor goes by: tling {k + 1}")
f = E_F["CUSHION"]; S(add(1.5 * fwump(.8), .8 * nrm(G.whumm(r_(), .9)), .6 * nrm(I.timp(43, r_(), .5)), .5 * nrm(I.organ(48, r_(), .3))), f, .75, 0, "lands on a cushion: FWOMP")
# ---- LOST: the same horn, smaller, lower, sleepier
LOSTF = [(BT["turn1"] + .0, "round the first corner", -2, 2200, .22, .30), (E_F["LOST"], "LOST", -5, 1400, .24, .28), (E_F["tinyhonk"], "tiny", -8, 900, .20, .22), (E_F["asleep"], "falls asleep", -12, 600, .42, .20)]; LOSTS = []
for f, n_, dm, fc, d, g_ in LOSTF: x = nrm(lp(G.noise("honk", rng(640), HONK + dm, 0, 0, d), fc, 2)); S(x, f, g_, xb("lost" if f < SH[12] else "dorm01", f), f"a honk, {n_}: da-dut"); LOSTS.append((f, HONK + dm, SY[-1][2], g_, len(SY) - 1))
for k, f in enumerate((H["lost"]["turnsBack"][0], H["lost"]["goesLeft"][0], H["lost"]["tinyAgain"][0])):
    if not taken(f, 1.3): S(add(nrm(G.pillow(tok(-2 - 2 * k), 1600)), .5 * nrm(I.felt(55 - 2 * k, r_(), .3))), f, .22, xb("lost", f), f"pads round a corner: tup {k + 1}")
S(add(nrm(I.felt(48, r_(), .5)), .6 * cg(79, .5)), SH[12], .22, 0, "the dormitory: dumm") if abs(SH[12] - E_F["asleep"]) > 1.5 else None
S(add(*[.6 * cg(m, 1.0) for m in (72, 76, 79)], .8 * nrm(I.felt(48, r_(), .7))), E_F["dormitory"], .28, 0, "all of them sleep here: dinggg"); S(add(nrm(I.felt(55, r_(), .5)), .5 * nrm(G.pillow(I.bong(55, r_(), .7), 700))), BT["out"], .24, 0, "nobody comes OUT: domm")
# ---- IT MELTS, IT FREEZES
S(add(tok(2), .7 * pzz(65)), SH[13], .20, 0, "but then: tock"); S(add(nrm(I.vibes(72, r_(), .6, .5)), .6 * at(nrm(I.vibes(76, r_(), .6, .5)), .07), .5 * at(nrm(I.vibes(79, r_(), .6, .5)), .14)), E_F["sunrises"], .30, 0, "the sun comes up: ding-dang-dong")
S(add(cg(88, .4), .6 * at(cg(93, .4), .06)), H["melt"]["coverShines"][0], .20, 0, "the cover shines: ti-ting"); S(add(pzz(54), .7 * at(pzz(53), .12), .4 * tok(-3)), H["melt"]["worried"], .26, 0, "it is worried: dum-dum")
S(add(1.0 * fall(67, 58, .30, .25), .6 * pzz(56), .4 * tok(-4)), E_F["MELTS"], .34, 0, "MELTS: diuuu", "start"); S(add(nrm(I.timp(43, r_(), .5)), .6 * fall(62, 50, F(6), .3)), E_F["nightfalls"], .30, 0, "the night falls: dommm")
RISE = nrm(G.frostrise(rng(701), F(E_F["stiff"] - E_F["FREEZES"]) * .95)); S(add(RISE, .7 * np.pad(nrm(modal(.5, [(1047, 1, .12), (1568, .6, .09), (2637, .3, .05)], r_())), (0, 0)), .5 * THUMP(170, 72, .2, .04)), E_F["FREEZES"], .55, 0, "FREEZES: krr-ti-ti-ti-TING", "start"); IFR = len(SY) - 1
S(add(nrm(G.lid(r_(), 1.5)), .7 * cg(91, .5), .6 * nrm(I.woodblock(79, r_()))), E_F["stiff"], .44, 0, "stiff: KLICK")
# ---- THE SHUTTERS: tight, dry, tuned, in the picture's own rhythm; each row climbs
SLM = groups(H["slam"]["shutters"]); ib_ = min(range(len(SLM)), key=lambda k: abs(SLM[k][0] - E_F["SLAM"])); SLM[ib_] = (E_F["SLAM"], *SLM[ib_][1:]) if abs(SLM[ib_][0] - E_F["SLAM"]) <= 1 else SLM[ib_]      # (the event SLAM names one of them)
SCL = (55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81); PAN_ = []
S(add(tok(-2), .6 * pzz(55)), SH[15], .20, 0, "all openings: tock")
for k, (f, p, n_) in enumerate(SLM):
    big_ = f == E_F["SLAM"]; lst = k == len(SLM) - 1; m = SCL[min(k, 15)] - 55; x = add(nrm(G.panel(r_(), m)), .5 * THUMP(170, 70, .16, .035), .35 * nrm(I.stab(55 + m, r_(), .09, .8)))
    if big_: x = add(.9 * x, 1.3 * nrm(G.boom(r_(), .7, 49)), 1.0 * nrm(G.shutter(r_(), 0)), .8 * nrm(I.timp(43, r_(), .4)), .6 * nrm(G.lampclack(r_())), *[.4 * nrm(I.toybrass(q, r_(), .16)) for q in (55, 62, 67)])
    if lst: x = add(x, .7 * nrm(G.shutter(r_(), 4)), .6 * THUMP(150, 56, .22, .05))
    S(x, f, .85 if big_ else .50 if lst else .26 + .015 * k, 0 if big_ or lst else float(np.clip(.85 * p, -.85, .85)), f"{'SLAM' if big_ else 'a shutter'} {k + 1}: {'BAMM' if big_ else 'tack'}"); PAN_.append(len(SY) - 1)
if not any(E_F["SLAM"] == f for f, *_ in SLM): S(add(1.3 * nrm(G.boom(r_(), .7, 49)), 1.0 * nrm(G.shutter(r_(), 0)), .8 * nrm(I.timp(43, r_(), .4)), .6 * nrm(G.lampclack(r_())), *[.4 * nrm(I.toybrass(q, r_(), .16)) for q in (55, 62, 67)]), E_F["SLAM"], .85, 0, "SLAM: BAMM")
S(fwip(max(F(E_F["GATESHUT"] - SH[16]) * .95, .07), 420, 1900), SH[16], .24, 0, "the last one comes: fff", "start") if E_F["GATESHUT"] - SH[16] > 1.4 else None
S(G.gate(r_()), E_F["GATESHUT"], .95, 0, "THE LAST PANEL: BAMMMMM"); IGT = len(SY) - 1
S(add(pzz(48), .6 * at(pzz(47), .1), .5 * tok(-5)), E_F["GATESHUT"] + 8, .24, -.3, "AIR is locked out: dum-dum")
# ---- THE ICY WALL
S(add(nrm(G.clink(r_(), 79)), .5 * tok(2)), SH[17], .26, 0, "a hard morning: tink"); S(add(nrm(G.slip(r_(), F(E_F["slidestop"] - BT["slide"]) * .95)), .3 * fall(72, 79, F(8), .1)), BT["slide"], .34, px("marmot", BT["slide"]), "he slides: ssss", "start")
S(add(nrm(G.block(r_(), 2)), .7 * nrm(G.clink(r_(), 74)), .5 * THUMP()), E_F["slidestop"], .36, px("marmot", E_F["slidestop"]), "and stops: tock")
for k, f in enumerate(BT["tink"]): S(add(nrm(G.clink(r_(), (91, 88, 84)[k % 3], .5)), .7 * nrm(I.bong(DING + 12, r_(), .5))), f, (.44, .32, .24)[k % 3], (0, .15, -.15)[k % 3], f"a bong bounces off: TINK {k + 1}")
for k, f in enumerate(BT["calls"]): S(add(stabn("hey", HEY + (0, 0, 2)[k % 3], .13), .3 * nrm(G.clink(r_(), 84))), f, .46, xb(("b1", "b3", "b5")[k % 3], f), f"the marmot calls HEY! {k + 1}: pa-TAA")
BNC = []; ECH = []      # (blocks that hit within one frame of each other or of a call are one sound)
for f in sorted({*H["bounce"]["coverHits"], *H["bounce"]["roofHits"]}): BNC.append(f) if min(abs(f - q) for q in [*BT["calls"], *BNC]) > 1.01 else None
for k, f in enumerate(BNC):
    roof_ = f in H["bounce"]["roofHits"]; S(add(nrm(G.clink(r_(), (98, 100, 103)[k % 3], .3)), .6 * nrm(G.block(r_(), 7)), .3 * nrm(bp(stabn(("hey", "honk")[k % 2], HEY + (0, 0)[k % 2], .12), 500, 5000))), f, .30, (.75 if roof_ else -.75) if k % 3 else (.6 if roof_ else -.2), f"it bounces off the {'roof' if roof_ else 'ice'}: tink-ta {k + 1}"); ECH.append(len(SY) - 1)
KND = ("honk", "hey", "ding", "boom", "hey", "ding"); BK_ = E_F["BACK"]
for k, f in enumerate(BT["hits"]):
    if abs(f - BK_) < .5: continue
    kd = KND[k % 6]; S(add(stabn(kd, {"honk": HONK, "hey": HEY + (0, 0, 0, 0, 4, 0)[k % 6], "ding": DING + (0, 0, 0, 0, 0, -12)[k % 6]}[kd], .22), .8 * nrm(G.block(r_(), 2 * k - 4)), .5 * THUMP()), f, .44 if f < BK_ else .80, float(np.clip(xb(f"pile{k}", f), -.85, .85)), f"it comes BACK, {k + 1}: {({'honk': 'da-DUT', 'hey': 'pa-TA', 'ding': 'BONG'})[kd]}-tock")
S(add(1.4 * nrm(G.boom(r_(), 1.0, 43.6)), 1.0 * nrm(I.timp(43, r_(), .6)), .9 * nrm(G.crate(r_(), 1.0)), *[.62 * nrm(I.toot(m, r_(), .20)) for m in (60, 67, 72, 76, 79)], .5 * nrm(G.clink(r_(), 84)), .7 * nrm(G.lampclack(r_()))), BK_, .95, 0, "BACK!: the whole pile of toots: PA-TAAAAA"); IBK = len(SY) - 1
S(add(nrm(I.timp(36, r_(), .4)), .8 * nrm(G.crate(r_(), .9)), .4 * cg(103, .2)), SH[19], .30, 0, "here they come: dumm") if min(abs(SH[19] - q) for q in BT["hits"]) > 1.01 else None
# the crier's toot comes back from the walls: left, right, left ..., a stack that climbs; each echo sits half-way between two other blows, so that it is heard
EC2 = []; an_ = [BK_, *[q for q in BT["hits"] if q > BK_], E_F["caplands"], SH[20] + .5]
for k, f in enumerate([(a_ + b_) / 2 for a_, b_ in zip(an_, an_[1:]) if b_ - a_ > 2.4]):
    m = HEY + (12, 16, 19, 24, 28)[min(k, 4)]; S(nrm(lp(add(nrm(I.toot(m, rng(660), .12, False)), .2 * nrm(G.clink(r_(), m + 12, .2))), 6500 * .9 ** k, 2)), f, .40 * .88 ** k, -.85 * (-1) ** k, f"HEY comes back again, echo {k + 1}: TAA"); EC2.append(len(SY) - 1)
S(add(fwip(.16, 1300, 5000), .6 * nrm(G.whirr(r_(), F(14))), .5 * fall(67, 79, .2, .15)), E_F["capflies"], .52, px("bean", E_F["capflies"]), "his cap flies off: fwiii", "start"); S(add(nrm(G.felthat(r_(), .9)), .7 * nrm(G.stamp(r_())), .5 * pzz(60)), E_F["caplands"], .34, px("bean", E_F["caplands"]), "and lands again: fupp")
# ---- FRESH SNOW
S(add(nrm(I.felt(48, r_(), .5)), .5 * tok(-3)), SH[20], .24, 0, "calm: domm"); S(nrm(G.cover(r_(), F(E_F["TUCKED"] - E_F["coverslides"]))), E_F["coverslides"], .46, 0, "a fresh cover is drawn over them: shhhhu", "start")
S(add(1.2 * fwump(.55), .5 * nrm(I.felt(48, r_(), .5))), E_F["TUCKED"], .46, .3, "TUCKED in: fwump"); creature(E_F["TUCKED"] + 2.6, "tucks them in", .24, 2.4)
bump = lambda kind, m, fc=750: nrm(lp(add(nrm(stabn(kind, m, .16)), .6 * nrm(G.felthat(r_(), .8))), fc, 3))      # one of them, squeezed under the snow
S(bump("honk", HONK - 5, 900), E_F["wiggle"], .30, .3, "something wiggles under it: mpf-dut")
# ---- ITS MOUTH IS FULL
S(add(nrm(I.felt(43, r_(), .5)), .5 * tok(-5)), SH[21], .22, 0, "it is as big as the village: domm") if E_F["swells"] - SH[21] > 1.4 else None
S(add(nrm(G.whumm(r_(), .8)), .8 * nrm(G.cover(r_(), F(E_F["eyesopenbig"] - E_F["swells"]) * .8)), .6 * fall(36, 48, F(14), .5)), E_F["swells"], .36, 0, "it swells up: whuuumm", "start"); BMP = []
for k in range(4):
    f = E_F["swells"] + (k + 1) * (E_F["eyesopenbig"] - E_F["swells"]) / 5; S(bump(("hey", "honk", "hey", "honk")[k], (60, 64, 65, 66)[k] + 2), f, .36, (-.7, .6, -.3, .75)[k], f"a square bump under the cover {k + 1}: mpf-ta"); BMP.append(len(SY) - 1)
S(add(1.1 * nrm(I.timp(48, r_(), .5)), .8 * nrm(G.lampclack(r_(), .8)), .6 * nrm(lp(I.toybrass(60, r_(), .25), 1500)), .5 * THUMP()), E_F["eyesopenbig"], .50, 0, "two huge eyes: dom-klack")
S(add(1.5 * nrm(G.boom(r_(), 1.1, 43.6)), 1.1 * nrm(I.timp(43, r_(), .7)), .9 * fwump(.9), .9 * nrm(lp(add(*[nrm(I.majestic(m, r_(), .6)) for m in (55, 59, 62, 67, 71)]), 1300, 2)), .4 * nrm(G.lampclack(r_(), .7))), TOP_, .45, 0, "ITS MOUTH IS FULL: DOMMMM"); IFU = len(SY) - 1
for k, f in enumerate(BT["nods"]): S(add(1.0 * fwump(.45), .8 * SN[(0, 2)[k % 2]], .4 * nrm(lp(tok(-6), 1500))), f, .44, 0, f"it nods, politely {k + 1}: mm")
# ---- THE LAST LAUGH
S(add(tok(0), .6 * pzz(60), .4 * snowfall()), SH[22], .22, 0, "blue evening again: tock")
S(add(nrm(I.woodblock(76, r_())), .7 * pzz(74), .4 * nrm(G.jelly(r_(), 74, .14, 1.5, 13))), C["bubWin"][0], .24, .2, "the comment bubble: plop") if abs(C["bubWin"][0] - E_F["tinyhey"]) > 1 else None
eaten("hey", HEY + 12, E_F["tinyhey"], E_F["eatenagain"], .30, "one tiny hey: pi-tii", .40, xb("tiny", 634), 0, .46, .20); ITH = len(SY) - 2
S(add(pzz(79, .2), .8 * at(pzz(84, .2), .05), .7 * nrm(G.hopper(r_(), 72, 9, .22)), .3 * tok(6)), E_F["JOY"], .22, px("marmot", E_F["JOY"]), "he is SO happy: pa-ding"); creature(E_F["eatenagain"] + 2.6, "eats it again, politely", .27, 2.5)
S(add(nrm(G.toot_up(r_())), .4 * tok(3)), E_F["nextcall"], .32, px("marmot", E_F["nextcall"]), "he breathes in and calls: pa-") if E_F["nextcall"] < TOTAL - 1.5 else None
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
def land_(f, w, h): S(add(THUMP(160, 72, .2, .045), .8 * snowfall(), .5 * nrm(I.woodblock(74 if w == "bean" else 69, r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, (.26 + .8 * min(h, .15)) * (1.5 if TOP_ <= f < SH[22] else 1), px(w, f), f"{w} lands")
quiet_ = lambda f: SH[3] <= f < SH[4] or SH[7] <= f < SH[9] or SH[10] <= f < SH[13]      # in the silence and inside the snow everything small is smaller
for h in MV["lands"]:
    if not taken(h["f"] % TOTAL, 1.0): land_(h["f"] % TOTAL, h["who"], h["h"])
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .14 if quiet_(f) else .26, px(w, f), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    x_ = XS[q["who"]][f]
    if not taken(f, 4.5) and not TOP_ <= f < SH[22] and not any(0 <= f - c <= 4 for c in CUTS) and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if k_ not in ("pan", "row")] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "textOut", "bubbleOff", "home", "lamps", "shutters", "to", "coverWaves", "slides", "nightFalls", "iceRunsAcross", "shiver", "sunRises", "flakeFalls", "marmotCalls", "heyRises", "heyFalls", "swells", "inhales", "wiggle", "coverShines", "bothJump"}      # (what fades or flows softly: it has its sound where it starts; lamps and shutters have their own)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((60, 64, 67)[int(f) % 3], .2)), f, .12 if quiet_(f) else .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 700, 3000, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: the winter evening, the inside of the snow, the hard morning ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
LAP = .6 + .4 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
amb = noise2(1.2, 90, 1500, .0050) + noise2(1.1, 160, 1300, .0050) * LAP * sm(isin(1, 2, 4, 5, 6, 9, 13, 14, 20, 21, 22)) + noise2(1.3, 80, 420, .0060) * sm(isin(3, 7, 8, 10, 11, 12)) + noise2(.6, 900, 4200, .0034) * LAP * sm(isin(16, 17, 18, 19))      # the evening . the padded silence . the thin hard air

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
wr[[i for i, w in enumerate(words) if w["w"] in ("SILENT!", "EATS", "AIR...", "HOLES!", "LOST...", "OUT!", "FREEZES...", "SLAM", "WALL...", "QUIET...")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in ("GULP", "GATESHUT", "BACK", "FULL", "CUSHION"))]] += 2.0; xs, ys = [], []      # (the first word is spoken into the first note)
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
MARGIN, FIRST_ = 10.8, 12.2; HITS = [*BLOWS, *(E_F[k] for k in ("land9", "eyesopenbig"))]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 4 if q == TOP_ else 3 if q in (E_F["GULP"], E_F["GATESHUT"]) else 2) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 23) for k in ({3: 1.2, 7: 1.3, 8: 1.4, 10: 1.4, 11: 1.5, 12: 1.4, 14: 1.2, 16: 1.8, 17: 2.6, 18: 2.8, 19: 1.3, 20: .7, 21: .6}.get(i, .8),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: k_ = {E_F["GATESHUT"]: 10, TOP_: 3.5, E_F["ROOFHIT"]: 3.5}.get(f, 7); HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .090, .16], [0, k_, k_, 0]))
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
QR = (SH[21], SH[22])                                # (the band under the blanket is the star: hardly any effect may push it away)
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
tmpw = os.path.join(OUT, f"sqS_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1056000 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'It' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in ("EYESOPEN", "ROOFHIT", "GULP", "CUSHION", "SLAM", "GATESHUT", "BACK", "FULL")}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {top(b3, E_F[k_]):.1f}" for k_ in ("land9", "lastshutters", "eyesopenbig")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("THE LAST PANEL is the biggest hit of the film (bed, >= .8 dB over all others)", bl["GATESHUT"] >= max(q for k_, q in bl.items() if k_ != "GATESHUT") + .8 and abs(int(np.argmax(b3)) - E_F["GATESHUT"]) <= 3, f"{bl['GATESHUT']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
hk_ = b3[:SH[6] - 3]; chk("THE SNOW EATS IT is the biggest moment of the first act", int(np.argmax(hk_)) in range(E_F["GULP"] - 2, E_F["GULP"] + 5), f"{bl['GULP']:.1f} dB, loudest place: frame {int(np.argmax(hk_))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
cen1 = lambda x, a_, L: cen(np.stack([x, x]), a_, a_ + L * 30)
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("he is SO happy", "marmot"), ("he slides", "marmot"), ("his cap flies", "bean"), ("lands again", "bean"), ("bean looks", "bean"), ("marmot looks", "marmot"), ("bean lands", "bean"), ("marmot lands", "marmot"), ("bean blinks", "bean"), ("marmot blinks", "marmot"), ("HONK! 1", "b:honk9"), ("HONK! 2", "b:honk9"), ("LOST", "b:lost"), ("a honk, tiny", "b:lost"), ("comes BACK, 1", "b:pile0"), ("comes BACK, 2", "b:pile1"), ("comes BACK, 3", "b:pile2"))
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
hkM = SC["hook"].mean(0)[:4800]; p1_ = BT["plop1"]; w1_ = fine_(tot, 0, 1.5); chk("frame 0: the band is there from the first sample (first 50 ms within 5 dB of the hook)", w1_ > fine_(tot, 0, p1_) - 5 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {fine_(tot, 0, p1_):.1f} dB")
def flux(x, a_, b_e, dist=.045):      # onsets: rises of the envelope where brushes, clicks and bells live (2 - 8 kHz)
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), 2000, 8000)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.008)), ns(.004)); pk = signal.find_peaks(y, distance=ns(dist), prominence=.10 * y.max())[0]; return pk / SPF
n_on = len(flux(SC["hook"], 0, p1_)); chk("the hook dances (at least 4 onsets a second in the music)", n_on / F(p1_) >= 4, f"{n_on} onsets in {F(p1_):.1f} s")
sw_ = []
for n_, fe, x, f0_ in SWAL: a_ = fe - f0_; r1, r2 = (rms(np.pad(x, (0, 9600))[ns(F(q)):ns(F(q + 2.5))]) for q in (a_ - 3, a_ + 5)); sw_.append((n_.split(":")[0], round(r1 - r2), round(cen1(x, a_ - 3, .083)), round(cen1(np.pad(x, (0, 9600)), a_ + 3, .083))))
chk("every noise is audibly SWALLOWED: its own level falls >= 18 dB within 5 frames and its treble dives to under 60 %", len(sw_) >= 5 and all(q[1] >= 18 and q[3] < .6 * q[2] for q in sw_), f"(dB down, centre before, after) {sw_}")
fws = [G.fwump(rng(970 + k), q) for k, q in enumerate((.2, .5, .8, 1.0))]; hum_ = [len(signal.find_peaks(ndimage.gaussian_filter1d(np.abs(signal.hilbert(np.pad(x, (4800, 4800)))), ns(.022)), prominence=.12)[0]) for x in fws]; fz_ = [[domf(x, q, .10, 30, 400) for q in (0, 2, 4)] for x in fws]
chk("the swallow is snow, not a gulp: one single soft hump, the tone never rises, nothing bright (over 1.2 kHz < -30 dB)", max(hum_) == 1 and all(b_ <= a_ * 1.02 for q in fz_ for a_, b_ in zip(q, q[1:])) and max(share_db(x, 1200, 20000) for x in fws) < -30, f"humps {hum_}, {np.round(fz_).tolist()} Hz, over 1.2 kHz {max(share_db(x, 1200, 20000) for x in fws):.0f} dB")
s_a, s_b = max(BT["silent"], SH[3] + 2), SH[4] - 1; sl_ = [fine_(tot, 0, p1_), fine_(tot, SH[2], BT["honkIn"]), fine_(tot, BT["honkIn"] + 2, BT["dingIn"]), fine_(tot, s_a, s_b)]; qb_ = min(fine_(b1, f, f + 3) for f in np.arange(s_a, s_b - 3, 1.0)); cs_ = [cen(SC["hook"], 0, p1_), cen(SC["hush"], s_a, s_b)]
chk("SILENT: the band shrinks step by step to a tiny muffled thread (16 - 45 dB under the hook, less than half as bright), but never to nothing (bed > -50 dB)", sl_[1] > sl_[2] > sl_[3] and -45 <= sl_[3] - sl_[0] <= -16 and cs_[1] < .5 * cs_[0] and qb_ > -50, f"music {np.round(sl_, 1).tolist()} dB, centre {np.round(cs_).tolist()} Hz, quietest bed {qb_:.1f} dB")
cr = [s_ for s_ in SY if s_[1].startswith("THE CREATURE ")]; hz = [domf(np.pad(s_[2], (0, 9600)), 0, .25, 100, 200) for s_ in cr[:3]]
chk("THE CREATURE: at least four times, always exactly the same three low notes", len(cr) >= 12 and all(np.array_equal(s_[2], cr[k % 3][2]) for k, s_ in enumerate(cr)) and all(abs(1200 * np.log2(a_ / I.m2f(m))) < 60 for a_, m in zip(hz, score.SNOWM)), f"at {[round(float(s_[0]), 1) for s_ in cr[::3]]}, {np.round(hz).tolist()} Hz")
ci_ = [cen(SC["hook"], 0, p1_), cen(SC["inn"], SH[7] + 2, SH[8]), cen(SC["holes"], SH[8], SH[9])]; chk("INSIDE THE SNOW the riff sounds through a pillow (centre under half of the band outside, nothing over 2 kHz: < -22 dB)", max(ci_[1:]) < .5 * ci_[0] and share_db(SC["inn"].mean(0)[ns(F(SH[7])):ns(F(SH[8]))], 2000, 20000) < -22, f"outside {ci_[0]:.0f} Hz, inside {ci_[1]:.0f} / {ci_[2]:.0f} Hz")
lo_ = [(domf(np.pad(HK9[2], (0, 9600)), .3, .09, 200, 700), 20 * np.log10(HK9[3]) + rms(HK9[2]), cen1(np.pad(HK9[2], (0, 9600)), 0, .25))] + [(domf(np.pad(x, (0, 9600)), .3, .09, 200, 700), 20 * np.log10(SY[i_][3]) + rms(x), cen1(np.pad(x, (0, 9600)), 0, .25)) for _, _, x, _, i_ in LOSTS]
chk("THE LOST BLOCK: the same horn gets lower, duller and quieter every time", all(b_[0] < a_[0] and b_[2] < a_[2] for a_, b_ in zip(lo_, lo_[1:])) and lo_[-1][1] < lo_[0][1] - 5, f"(Hz, dB, centre) {[tuple(int(round(q)) for q in k_) for k_ in lo_]}")
rz = np.pad(RISE, (0, 9600)); dz = F(E_F["stiff"] - E_F["FREEZES"]); cz = [cen1(rz, q * dz * 30, .08) for q in (0, .35, .7)]; chk("THE FREEZE climbs: icy notes, higher and higher", cz[0] < cz[1] < cz[2] and cz[2] > 1.8 * cz[0], f"centre {np.round(cz).tolist()} Hz")
pn = [SY[k] for k in PAN_]; ed = [ns(.15) and 10 * np.log10(np.sum(s_[2][ns(.15):] ** 2) / np.sum(s_[2] ** 2) + EPS) for s_ in pn if "SLAM" not in s_[1]]; gp_ = np.diff([s_[0] for s_ in pn]); chk("THE SHUTTERS: tight and dry (under 3 % of the energy after 0.15 s), one blow per shutter time of the picture, and the last panel comes after them as the biggest", max(ed) < -15 and len(pn) == len(SLM) and bl["GATESHUT"] > bl["SLAM"] + 1.5, f"{len(pn)} blows, tails {max(ed):.0f} dB, gaps {np.round(gp_, 1).tolist()} frames")
cw = [cen(tot, SH[17], SH[18] - 1), cen(tot, SH[7], SH[9])]; early_ = signal.correlate(np.abs(bp(SC["wall"].mean(0), 1500, 6000)), np.ones(1)); chk("THE ICY WALL: suddenly bright and hard (centre >= 2.5 x the inside of the snow)", cw[0] > 2.5 * cw[1], f"{np.round(cw).tolist()} Hz")
ep = [SY[k] for k in EC2]; el_ = [rms(pan(s_[2][:4800], s_[4])[0]) - rms(pan(s_[2][:4800], s_[4])[1]) for s_ in ep]; pt_ = [fine_(DRYSFX, SH[18], BT["hits"][0]), fine_(DRYSFX, BK_, BK_ + 4)]; chk("BACK!: the pile grows, and the crier's toot returns at least three times, from left and right by turns", len(ep) >= 3 and all(a_ * b_ < 0 for a_, b_ in zip(el_, el_[1:])) and pt_[1] > pt_[0] + 3, f"echoes at {[s_[0] for s_ in ep]}, left - right {np.round(el_).tolist()} dB; effects {np.round(pt_, 1).tolist()} dB")
gl = fine_(tot, TOP_, SH[22]); hk = fine_(tot, 0, p1_); cf_ = [cen(SC["full"], TOP_, SH[22] - 2), cen(SC["hook"], 0, p1_)]; chk("ITS MOUTH IS FULL: the riff comes back bigger than in the hook (>= 3 dB), the loudest music of the film, but muffled (centre under half of the hook)", gl >= hk + 3 and gl > max(fine_(tot, SH[i], SH[i + 1]) for i in range(1, 21)) + 1 and cf_[0] < .5 * cf_[1], f"{hk:.1f} -> {gl:.1f} dB, centre {cf_[1]:.0f} -> {cf_[0]:.0f} Hz")
th_ = SY[ITH]; chk("THE LAST LAUGH: one tiny clear toot, an octave over the first HEY!, much smaller, swallowed again, then the creature", abs(1200 * np.log2(domf(th_[2], 2.6, .1, 500, 1300) / I.m2f(HEY + 12))) < 60 and th_[3] < SY[0][3] and any(s_[1].startswith("THE CREATURE eats") and s_[0] < TOTAL - 1 for s_ in SY), f"{domf(th_[2], 2.6, .1, 500, 1300):.0f} Hz at frame {th_[0]}, eaten at {E_F['eatenagain']}")
pk_ = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 8 dB)", abs(pk_ - fine_(tot, 0, 4)) < 8, f"{pk_:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.8, 1.0))], "block": [G.block(rng(915 + k), q) for k, q in enumerate((-4, 0, 5))], "shutter": [G.shutter(rng(916 + k), q) for k, q in enumerate((-5, 0, 4))], "panel": [G.panel(rng(917 + k), q) for k, q in enumerate((0, 12, 24))], "stamp": [G.stamp(rng(930))], "lid": [G.lid(rng(931), q) for q in (.9, 1.5)], "gate": [G.gate(rng(932))], "lamp": [G.lampclack(rng(925), q) for q in (.7, 1.0)], "boom": [G.boom(rng(935), 1.0, 43.6)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940), .5, 1.1, (20, 34)), 350)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .9))]; ru_ = [G.boing(rng(7), .3, 60, 5), G.boing(rng(8), .4, 57, 10), G.slide(60, 48, .17, .3), G.slide(67, 58, .3, .25), G.slide(62, 50, .2, .3), G.hopper(rng(9), 72, 9, .22), G.cover(rng(12), .5)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(43, rng(5), .4), I.timp(41, rng(5), .5))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood and panels have a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), creaks and puffs have no bass (< -20 dB), slides and springs are clean round tones (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
stz = [np.ptp([domf(np.pad(x, (0, 9600)), q, .06, .8 * I.m2f(m), 1.25 * I.m2f(m)) for q in (2, 3.5, 5)]) / I.m2f(m) for m, x in ((HEY, I.toot(HEY, rng(1), .34)), (HEY + 12, I.toot(HEY + 12, rng(2), .34)))]; chk("the toots are an instrument, not a cry: one steady note (it moves less than 3 % while it sounds)", max(stz) < .03, np.round(stz, 3).tolist())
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
