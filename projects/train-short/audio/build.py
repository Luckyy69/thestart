# Sound for "Your train isn't moving" (TrainShort): 552 frames @ 30 fps, 883200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes, railway songs, station jingles: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/train/cues.mjs` (beats, events, cuts, named frames, the speed of the trains and of the painted world) + moves.mjs (blinks, heads, landings, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/train-short/audio/build.py
# Everything is built on a CIRCULAR time line (551 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/train-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/train/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "stop", "outside", "feel", "rule", "world", "you", "ear", "feather", "win", "step", "same", "launch", "viaduct", "empty", "beach", "loop")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to", "i", "pct", "big") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/train-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (552, 883200, 46, 48000)
R = np.random.default_rng(20261226); r_ = lambda: rng(int(R.integers(1 << 30)))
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
BLOWS = {E_F["DEADSTOP"]: 9.7, E_F["FEEL"]: 8.0, E_F["RULE"]: 9.8, E_F["YOU"]: 9.6, E_F["FEATHER"]: 9.5, E_F["WIN"]: 9.7, E_F["viaduct"]: 12.0}      # the big blows: so many dB over the median of the bed; the brain's departure is the biggest
BIG = [*BLOWS, 0, *(E_F[k] for k in ("FEEL", "LIDPOPS", "LAUNCH", "ROLLSTARTS", "ROLLFAST"))]; LAST_ = {0: 3, E_F["viaduct"]: SH[15] - SH[14] + 3, E_F["WIN"]: SH[11] - E_F["WIN"], E_F["LAUNCH"]: 8}      # ... and what else may be loud
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [B_["seesBear"], B_["seesBear2"]]            # the dry nothing in front of the bear: nothing rings on into it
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
fwip = lambda d=.13, lo=520, hi=2300: nrm(G.fwip(r_(), d, lo, hi)); fall = lambda m0, m1, d, h=.15: nrm(slide(m0, m1, d, h)); ding = lambda m, d=.6: add(nrm(I.gbell(m, r_(), d)), .5 * nrm(I.celesta(m, r_(), d)))
H = {k: C[k] for k in GROUPS}; MISS = []; score_P = C["beatP"]
def blow(lo=43.6, br=1.0, top=(59, 62, 67, 71)): return add(1.7 * nrm(G.boom(r_(), .9, lo)), .9 * nrm(I.timp(43, r_(), .5)), *[.42 * br * nrm(I.toybrass(m, r_(), .32)) for m in top], .5 * nrm(G.lampclack(r_())))
# ---- THE BEAR: always the same two dry notes, whatever happens around him (the same sound to the last sample)
BEARN = (55, 51)
def bearnote(k, up=0): m = BEARN[k] + up; q = rng(505 + k); d = .24; return add(nrm(I.mellow(m, q, d)), .6 * nrm(I.pizz(m, q, d)), .35 * nrm(I.clarinet(m, q, d)), .3 * nrm(G.tok(q, -10)))
def bear(f1, f2, n_, g=.26, up=0):
    for k, f in enumerate((f1, f2)): S(bearnote(k, up), f, g, px("bear", f), f"THE BEAR {n_}: {('dum', 'dom')[k]}")
CLOCK = lambda: nrm(G.clock(rng(640)))
# ---- THE HOOK: he bounces on the beat
S(add(1.2 * THUMP(160, 60, .26, .06), .8 * nrm(G.lampclack(r_())), .6 * bells((79, 86), .01, .5), .5 * mar(67)), 0, .34, 0, "off we go, at full speed: ta-TAMM")
def land_(f, w, h): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 392)), .6 * nrm(I.woodblock(74, r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, .24 + .3 * min(h, .5), px(w, f), f"{w} lands")
for h in MV["lands"]:
    if h["who"] == "bean" and h["f"] < BT["stop"] - 3: land_(h["f"], "bean", h["h"])
f = H["hook"]["textPulse"]; S(add(flp(.09, 500, 2300), .6 * pzz(62)), f, .22, 0, "the big words jump: fup"); S(add(ding(86, .5), .4 * tok(7)), BT["moving"], .24, 0, "MOVING!: ting")
S(add(fwip(.16, 500, 2300), .6 * tok(2)), BT["except"], .26, 0, "one step back: fwip", "start")
S(fwip(.14, 480, 2600), BT["tail"], .34, .6, "the last carriage is gone: fwipp", "start")
S(add(.7 * blow(49, 1.4, (55, 59, 62, 67)), 1.2 * nrm(G.crate(r_(), 1.2)), .9 * nrm(G.stamp(r_())), .7 * nrm(G.block(r_(), -2))), E_F["DEADSTOP"], .85, 0, "DEAD STOP: DOMM"); S(nrm(G.brake(r_(), F(BT["isnt"] - BT["stop"]) * 1.0, 79, 58)), BT["stop"] + .8, .30, 0, "the comic brake slides down: uiiuu", "start")
S(add(nrm(I.gbell(70, r_(), .9)), .5 * nrm(I.gbell(69.7, r_(), .9)), .35 * nrm(I.vibes(58, r_(), .8, .6))), E_F["BEAR"], .40, 0, "ISN'T: one sad bell: dong")
bear(BT["seesBear"], BT["bearBlinks"], "stands there"); S(CLOCK(), BT["lookCam"], .16, .3, "the station clock: ONE tick")
# ---- THE OTHER TRAIN
f = BT["out"]; S(fwip(.30, 420, 2400), f, .34, -.7, "outside: the blue train rushes past: whooosh", "start"); S(add(nrm(I.rail(r_(), 5)), .7 * nrm(I.rail(r_(), 9)), .5 * THUMP(150, 70, .2, .04)), BT["other"], .30, .2, "the OTHER train: ta-tam")
S(fwip(.34, 380, 2200), BT["tail3"], .40, .8, "and it is gone, to the right: whooosh", "start"); S(add(nrm(G.tick(r_(), 3000, .003)), .8 * tok(12)), BT["bugStep"], .24, .3, "a ladybird overtakes the red train: tik"); S(add(tok(14), .5 * nrm(G.tick(r_(), 3400, .002))), BT["bugStep"] + 4, .20, .35, "one more step: tik")
# ---- WHY DID YOU FEEL IT
for k, f in enumerate(BT["sway"]): S(nrm(G.creak(r_(), .22, (.9, 1.05, .95)[k], (10, 16))), f, .30, px("bean", f), f"BEAN sways on a still floor: krr {k + 1}", "start")
S(add(1.1 * THUMP(150, 55, .28, .06), .8 * nrm(G.block(r_(), -4)), .8 * nrm(G.boing(r_(), .3, 60, 6)), .5 * nrm(I.toybrass(59, r_(), .16))), E_F["FEEL"], .52, px("bean", E_F["FEEL"]), "FEEL: doing")
S(add(nrm(bells((83, 88), .05, .5)), .8 * nrm(G.switch(r_(), 1.2))), E_F["hatwindow"], .34, 0, "a window lights up in his hat: klick-ting"); S(add(.8 * flp(.10, 420, 2200), .6 * tok(3), .5 * fwip(F(SH[5] - BT["dive"]) * .95, 380, 1700)), BT["dive"], .20, 0, "and in we go: whooo", "start")
# ---- THE DRIVER; RULE
S(add(nrm(G.hatch(r_(), 1.0)), .5 * bells((74, 79), .04, .4)), SH[5], .32, 0, "the driver's cab: clack-ting")
S(add(nrm(G.felthat(r_())), .8 * fall(71, 60, .14, .2)), BT["capDrops"], .36, 0, "the cap drops over his eyes: fupp"); S(add(flp(.08, 500, 2500), .7 * fall(60, 71, .10, .2)), BT["capUp"], .30, 0, "... and up again: fip"); S(add(THUMP(170, 72, .2, .05), .8 * tok(-4), .4 * nrm(G.hopper(r_(), 62, 10, .3))), BT["stomp"], .34, 0, "he winds up: hupp")
S(add(1.5 * nrm(G.enamel(r_())), 1.0 * blow(43.6, .7, (55, 62, 67))), E_F["RULE"], .90, 0, "RULE: THE ENAMEL BOARD: KLANGGG")
# ---- THE PAINTED WORLD
S(add(tok(-2), .6 * pzz(59)), SH[6], .26, 0, "if ...: tock"); S(add(1.1 * nrm(G.latch(r_(), .8)), .8 * THUMP(160, 66, .24, .05), .5 * nrm(G.gear(r_()))), E_F["ROLLSTARTS"], .42, 0, "the rollers start: ka-chunk")
S(nrm(G.roller(r_(), .30, 14, 40, .8)), BT["rollStart"] + 3, .22, 0, "... and run: trrrr", "start"); S(add(nrm(G.latch(r_(), 1.1)), .9 * fall(62, 74, .16, .2), .5 * THUMP(170, 72, .2, .05)), E_F["ROLLFAST"], .40, 0, "faster: klack-uiip")
f = E_F["paintedbear"]; [S(add(nrm(I.musicbox(BEARN[k] + 24, rng(515 + k), .4)), .5 * tok(4)), f + 5 * k, .30, .1, f"the painted bear passes, the same two notes on the music box: {('ding', 'dong')[k]}") for k in (0, 1)]
# ---- YOU
S(add(fwip(.14, 480, 2100), .5 * tok(0)), SH[7], .26, 0, "a huge arrow: fwip", "start"); S(nrm(G.creak(r_(), F(BT["you"] - BT["arrowGo"]) * .8, .8, (12, 30))), BT["arrowGo"], .32, -.2, "the arrow swings over: krrrk", "start")
S(add(blow(43.6, 1.3, (59, 62, 67, 71, 74)), 1.0 * nrm(G.block(r_(), -2)), .5 * nrm(I.xylo(79, r_(), .25))), E_F["YOU"], .85, 0, "YOU: THE PROUD STAB: TA!")
# ---- THE INNER EAR: soft and sleepy
S(add(nrm(I.felt(43, r_(), .6)), .5 * nrm(I.gbell(74, r_(), .6))), SH[8], .24, 0, "the inner ear: domm"); [S(fall(66 - 2 * k, 60 - 2 * k, .22, .15), f, .22, px("clerk", f), f"he nods off: uuu {k + 1}", "start") for k, f in enumerate((BT["nod1"], BT["nod2"]))]
S(add(.8 * tok(0), .7 * pzz(62)), BT["barely"], .24, 0, "he opens one eye: tock"); S(add(tok(9), .7 * flp(.09, 700, 2600)), BT["feather"], .20, px("feather", BT["feather"]), "a feather: fff"); S(nrm(G.bubblet(r_())), E_F["bubblehair"], .34, 0, "the bubble moves by a hair: blip")
S(add(1.4 * nrm(G.whumm(r_(), .9)), .9 * nrm(G.crate(r_(), .95)), .6 * nrm(G.rubber(r_(), 43, .5)), .5 * nrm(G.lampclack(r_(), .8))), E_F["FEATHER"], .85, px("feather", E_F["FEATHER"]) * .5, "THE FEATHER LANDS like a safe: DUMMM")
S(add(pip(1300), .9 * pzz(74, .12)), BT["eyeOpens"], .28, 0, "his eyes: plip"); S(add(fall(62, 67, .10, .2), .6 * tok(2)), BT["shrug"], .28, 0, "his eyebrows shrug: hm-tok")
# ---- THE EYES WIN
S(add(flp(.09, 500, 2300), .7 * tok(3), .5 * pzz(67)), SH[10], .30, 0, "a podium: tock"); S(fall(91, 74, F(BT["win"] - BT["trophyFalls"]) * .95, .15), BT["trophyFalls"], .26, 0, "the trophy sails down: uiiiu", "start")
S(add(blow(43.6, 1.0, (59, 67, 71)), .8 * nrm(G.block(r_(), 0)), .8 * bells((79, 83, 86, 91), .02, .8)), E_F["WIN"], .85, 0, "THE EYES WIN: TA-TING!"); S(.8 * nrm(G.flutter(r_(), .45, 18, 3200, 9000)), BT["win"] + 2, .34, 0, "confetti: frr-frr", "start")
for k, f in enumerate(BT["clerkNods"]): S(add(nrm(G.puff(r_(), 1.6, .12)), .9 * nrm(I.woodblock(84, r_())), .5 * tok(-5), .8 * nrm(G.tick(r_(), 4600, .007))), f, .55, px("clerk", f), f"the clerk claps, half asleep: pf {k + 1}")
# ---- ARRIVED ... at the same platform
f = SH[11]; S(add(nrm(G.hatch(r_(), .9)), .5 * bells((74, 79), .05, .5)), f, .34, px("bean", f), "the door: clack, he steps out"); S(add(nrm(G.block(r_(), -3)), .6 * THUMP(160, 70, .2, .04)), f + 5, .28, px("bean", f + 5), "one proud step: tock"); S(add(nrm(G.block(r_(), 0)), .6 * THUMP(160, 70, .2, .04), .5 * bells((79, 86), .04, .5)), BT["proud"], .32, px("bean", BT["proud"]), "arrived!: tock-ting")
S(add(nrm(G.stamp(r_())), .6 * nrm(I.felt(43, r_(), .4))), BT["plat"], .36, 0, "the same platform: tock. Nothing"); bear(BT["seesBear2"], BT["grinDrops"], "stands there, again"); S(CLOCK(), BT["bearBlinks2"], .20, .3, "the same clock: ONE tick")
# ---- YOUR BRAIN LEAVES
S(add(tok(-3), .5 * pzz(55)), SH[13], .26, 0, "something in the hat: tock"); S(nrm(G.rattle(r_(), F(BT["lid"] - BT["rattle"]) * .9, 1.3)), BT["rattle"], .34, px("bean", BT["rattle"]), "the hat rattles: tk-tk-tk", "start"); S(nrm(G.popper(r_())), E_F["LIDPOPS"], .55, px("bean", E_F["LIDPOPS"]), "the lid pops: POP")
S(add(1.1 * THUMP(165, 58, .28, .06), .9 * nrm(G.lampclack(r_())), .8 * fwip(.25, 500, 3000)), E_F["LAUNCH"], .55, px("bean", E_F["LAUNCH"]) * .5, "LAUNCH: ta-WHUMM"); S(fwip(.16, 700, 3000), BT["gone"], .26, .8, "off to the right: fwipp", "start") if BT["left"] - BT["gone"] > 1.5 else None
S(add(1.3 * blow(43.6, 1.3, (59, 62, 67, 71, 74, 79)), .9 * nrm(G.lampclack(r_())), .8 * bells((79, 83, 86, 91), .012, 1.0), .35 * nrm(I.cymbal(r_(), .8))), E_F["viaduct"], .95, 0, "THE BRAIN IS OFF, over the viaduct: TA-DAAAMM")
f = BT["without"]; S(add(bells((86, 91, 95), .03, .6), .7 * nrm(G.lampclack(r_(), 1.1)), .8 * THUMP(165, 60, .25, .05)), f, .36, px("mini", f), "WITHOUT: ta-ting"); f = H["viaduct"]["brainBeams"]; S(bells((83, 90), .04, .5), f, .26, px("mini", f), "the brain beams: tiling") if f else None
# ---- nobody at home
S(add(nrm(I.felt(43, r_(), .5)), .8 * tok(-6)), SH[15], .30, px("bean", SH[15]), "BEAN, empty: tock")
for k, f in enumerate(BT["flips"]): S(nrm(G.flapcard(r_(), 1 + .08 * k)), f, .34, (-.25, 0, .25)[k], f"the departure board: flap {k + 1}")
f = BT["bearLooks"]; S(add(nrm(I.woodblock(76, r_())), .7 * pzz(74), .4 * nrm(G.jelly(r_(), 74, .14, 1.5, 13))), C["bubWin"][0], .28, 0, "the comment bubble: plop"); S(add(nrm(G.lid(r_(), 1.1)), .5 * tok(-2)), E_F["lidshuts"], .42, px("bean", E_F["lidshuts"]), "the lid of the hat shuts: clack")
# ---- THE LAST LAUGH
S(add(mar(67), .7 * nrm(I.uke(67, r_(), .4)), .6 * nrm(G.puff(r_(), .8, .2)), .5 * bells((79, 83), .04, .5)), E_F["beach"], .22, 0, "the beach: plim"); S(add(nrm(G.lid(r_(), 1.5)), .7 * ding(86, .4)), BT["shades"], .34, px("brain", BT["shades"]), "the sunglasses drop: klick-ting")
bear(BT["beachBear"], BT["beachBear"] + 5, "stands there too", .20)
S(add(nrm(G.flapcard(r_(), 1.1)), .5 * tok(0)), SH[17], .34, 0, "one more flap, and we are back: trrk"); S(add(nrm(I.rail(r_(), 0)), .8 * THUMP(160, 66, .22, .05), .6 * nrm(G.latch(r_(), .9))), E_F["startsagain"], .36, -.3, "the blue train starts: ka-tam")
S(fwip(F(TOTAL - 1 - BT["bubbleOff"]) * .95, 400, 2400), BT["bubbleOff"], .22, 0, "up to full speed: whooooo", "start")
S(add(nrm(I.rail(r_(), 4)), .7 * bells((79, 86), .03, .3)), H["loop"]["fullSpeedAgain"], .28, 0, "full speed again: ta-ting")
for q in EV:                                          # anything the picture adds later
    if not taken(q["f"] % TOTAL, 1): MISS.append(q["id"]); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), q["f"] % TOTAL, .12 + .2 * q["kick"], 0, "event " + q["id"])

# ---- people hop and land, heads turn, eyes blink
for h in MV["lands"]:
    if not taken(h["f"] % TOTAL, 1.0): land_(h["f"] % TOTAL, h["who"], h["h"])
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .30, px(w, f), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    x_ = XS[q["who"]][f]
    if not taken(f, 4.5) and not any(0 <= f - c <= 4 for c in CUTS) and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if True] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "windowsPassPerSecond"}
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((62, 66, 69)[int(f) % 3], .2)), f, .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: the air of the station, the train that rushes past the window, the cab, the beach ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
ROOMTONE = noise2(1.2, 90, 1800, .0046)
def hum():                                           # the driver's cab: a soft low G with whole overtones, steady; only there, so it never meets the loop
    ph = TAU * I.m2f(43) * TIME; y = sum(q * np.sin(k * ph + .7 * k) * (1 + .16 * np.sin(TAU * (.6 + .23 * k) * TIME + k)) for k, q in ((1, .8), (2, 1), (3, .55), (4, .42), (6, .16))); w = sum(q * np.sin(k * ph + 1.9 * k) for k, q in ((2, .3), (3, .3), (4, .2))); return np.stack([y + w, y - w])
HUM = hum() * sm(isin(5, 6, 7) + .4 * isin(8, 9)); HUM *= .0060 / HUM[:, ns(F(SH[5] + 5)):ns(F(SH[5] + 30))].std()
LAP = .6 + .4 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
TF = C["frames"]; tail_ = np.array(TF["trainTail"], float); win_ = .62 + .38 * np.cos(TAU * tail_ / 3.6)      # THE BLUE TRAIN: soft air in the rhythm of its windows (live: its speed, its last carriage)
blue = np.array(TF["lightBar"], float) * win_; out_ = isin(3) * np.interp(fnum, [SH[3], SH[3] + 4, BT["tail3"], BT["tail3"] + 5, SH[4] - 4, SH[4]], [.7, 1.15, 1.25, .55, .06, 0]) * win_.clip(.5); pp = np.interp(FR, [SH[3], BT["tail3"], BT["tail3"] + 5, SH[4]], [-.75, .45, .85, .9]) * sm(isin(3), .02); pg_ = np.sqrt(2) * np.stack([np.cos((pp + 1) * np.pi / 4), np.sin((pp + 1) * np.pi / 4)])
RUSH = noise2(.8, 170, 2600, .017) * sm(blue + out_, .03) * pg_
amb = ROOMTONE + HUM + RUSH + noise2(1.1, 160, 1500, .0062) * LAP * sm(isin(2, 3, 11, 12, 13, 14, 15, 16) + .6 * isin(1, 4, 17)) + noise2(1.0, 130, 900, .0036) * sm(isin(5, 6, 7, 8, 9, 10))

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
wr[[i for i, w in enumerate(words) if w["w"] in ("MOVING!", "ISN'T!", "OTHER", "FEEL", "FEEL it?!", "RULE!", "EVERYTHING", "YOU!", "SOFT", "WIN!", "ANYWHERE...", "WITHOUT")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in ("DEADSTOP", "viaduct"))]] += 3.0; xs, ys = [], []      # (the first word is spoken into the first note)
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
MARGIN, FIRST_ = 12.2, 12.2; HITS = [*BLOWS, *(E_F[k] for k in ("LIDPOPS", "LAUNCH"))]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q == E_F["viaduct"] else 2) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i, k in {1: .7, 2: .9, 3: 1.4, 4: .7, 5: .7, 6: .7, 7: .8, 8: 1.0, 9: 1.0, 10: 1.0, 11: 1.4, 12: 1.4, 13: 1.2, 14: 1.0, 15: 1.4, 16: .9, 17: .7}.items() for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16], [0, 7, 7, 0]))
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
want = np.full(len(words), MARGIN); KEYF = [*HITS, BT["without"]]; want[[i for i, w in enumerate(words) if any(w["s"] <= F(f + 9) and w["e"] >= F(f) for f in KEYF)]] = 9.7; want[0] = FIRST_      # (the motif and its big moments may come a hair closer, never past the limit of 9)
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
QR = (SH[14], SH[15])                                # (the band over the viaduct is the star: hardly any effect may push it away)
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
tmpw = os.path.join(OUT, "trS_mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 883200 stereo", mx.shape == (2, N), mx.shape)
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
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Your' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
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
med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in ("DEADSTOP", "RULE", "YOU", "FEATHER", "WIN", "viaduct")}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + "; (" + ", ".join(f"{k_} {top(b3, E_F[k_]):.1f}" for k_ in ("FEEL", "LIDPOPS", "LAUNCH")) + ")")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
C2_ = E_F["viaduct"]; chk("THE BRAIN LEAVES WITHOUT YOU is the biggest moment of the film (bed, >= .8 dB over all others)", bl["viaduct"] >= max(q for k_, q in bl.items() if k_ != "viaduct") + .8 and C2_ - 2 <= int(np.argmax(b3)) < SH[15] + 2, f"{bl['viaduct']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
hk_ = b3[:SH[5] - 3]; chk("the DEAD STOP is the biggest hit of the hook", int(np.argmax(hk_)) in range(E_F["DEADSTOP"] - 2, E_F["DEADSTOP"] + 5), f"{bl['DEADSTOP']:.1f} dB, loudest place before the cab: frame {int(np.argmax(hk_))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("THE BEAR", "bear"), ("BEAN sways", "bean"), ("FEEL", "bean"), ("he steps out", "bean"), ("arrived!", "bean"), ("the hat rattles", "bean"), ("the lid pops", "bean"), ("BEAN, empty", "bean"), ("lid of the hat", "bean"), ("sunglasses", "brain"), ("clerk claps", "clerk"), ("a feather", "feather"), ("bean looks", "bean"), ("bean lands", "bean"), ("eyes lands", "eyes"), ("brain looks", "brain"))
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in PLACES if t_ in nm), None)
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 8 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- MUSIC THAT BELIEVES IT IS TRAVELLING
MU = lambda n_, a_, b_e: fine_(SC[n_] * musk() * g_, a_, b_e); st_, isn = BT["stop"], BT["isnt"]
def sil(a_, b_e): return max(fine_(tot, a_, b_e), -120)
w1_ = fine_(tot, 0, 1.5); chk("frame 0: the music is at full speed from the first sample (first 50 ms within 5 dB of the hook)", w1_ > fine_(tot, 0, st_) - 5 and int(np.argmax(np.abs(SC["hook"].mean(0)[:4800]) > .1 * np.abs(SC["hook"].mean(0)[:4800]).max())) < ns(.006), f"{w1_:.1f} vs {fine_(tot, 0, st_):.1f} dB")
def flux(x, a_, b_e):      # onsets: rises of the envelope where brushes, clicks and bells live (2 - 8 kHz)
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), 2000, 8000)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.008)), ns(.004)); pk = signal.find_peaks(y, distance=ns(.045), prominence=.10 * y.max())[0]; return pk / SPF
n_on = len(flux(SC["hook"], 0, st_)); chk("the hook drives (at least 6 onsets a second in the music)", n_on / F(st_) >= 6, f"{n_on} onsets in {F(st_):.1f} s")
br_ = [cen(SC["brake"], st_ + a_ * (isn - st_), st_ + b_e * (isn - st_)) for a_, b_e in ((0, .3), (.55, .85))]; chk("it ISN'T: the band slides down (measured), then no music at all until the next shot (< -60 dB), and the station air stays (never under -50 dB)", br_[1] < br_[0] * .75 and sil(isn + .5, SH[3] - .5) < -60 and min(fine_(b1, f, f + 2) for f in np.arange(isn + 1, SH[3] - 2, .5)) > -50, f"{np.round(br_).tolist()} Hz; music {sil(isn + .5, SH[3] - .5):.0f} dB, quietest bed {min(fine_(b1, f, f + 2) for f in np.arange(isn + 1, SH[3] - 2, .5)):.1f} dB")
chk("ANYWHERE: the same nothing on the same platform (music < -60 dB)", sil(SH[12] + .5, SH[13] - .5) < -60 and min(fine_(b1, f, f + 2) for f in np.arange(SH[12] + 1, SH[13] - 2, .5)) > -50, f"music {sil(SH[12] + .5, SH[13] - .5):.0f} dB, quietest bed {min(fine_(b1, f, f + 2) for f in np.arange(SH[12] + 1, SH[13] - 2, .5)):.1f} dB")
bn = [s_ for s_ in SY if s_[1].startswith("THE BEAR")]; hz = [domf(s_[2] if len(s_[2]) > 9600 else np.pad(s_[2], (0, 9600)), 0, .2, 120, 400) for s_ in bn]; want_ = [I.m2f(BEARN[k % 2]) for k in range(len(bn))]
chk("THE BEAR: at least three times, always exactly the same two notes", len(bn) >= 6 and all(np.array_equal(s_[2], bn[k % 2][2]) for k, s_ in enumerate(bn)) and all(abs(1200 * np.log2(a_ / b_)) < 40 for a_, b_ in zip(hz, want_)), f"at {[s_[0] for s_ in bn]}, {np.round(hz[:2]).tolist()} Hz")
OT = SC["other"] * musk() + RUSH; lr = lambda x, a_, b_e: rms(x[1:2, ns(F(a_)):ns(F(b_e))]) - rms(x[:1, ns(F(a_)):ns(F(b_e))]); lr_ = [lr(OT, SH[3] + 1, SH[3] + 5), lr(OT, BT["tail3"] + 5, SH[4] - 1)]; fo_ = [fine_(SC["other"], BT["tail3"] - 8, BT["tail3"]), fine_(SC["other"], SH[4] - 6, SH[4] - 1)]
chk("THE OTHER TRAIN goes from left to right and its rhythm fades away (>= 12 dB)", lr_[0] < -4 and lr_[1] > 4 and fo_[0] - fo_[1] >= 12, f"right minus left {np.round(lr_, 1).tolist()} dB; {np.round(fo_, 1).tolist()} dB")
ts = score.toysteps(C); sl_ = np.diff([q for q in ts if q < BT["fast"]]).mean(); fa_ = np.diff([q for q in ts if q > BT["fast"] + 9]).mean(); on_ = [len(flux(SC["toy"], a_, b_e)) / F(b_e - a_) for a_, b_e in ((BT["rollStart"], BT["fast"]), (BT["fast"] + 9, BT["you"] - 1))]
chk("THE TOY speeds up with the painted world (notes a second, planned and counted)", sl_ > 1.5 * fa_ and on_[1] > 1.25 * on_[0], f"{30 / sl_:.1f} -> {30 / fa_:.1f} planned, {on_[0]:.1f} -> {on_[1]:.1f} counted")
sl8 = [fine_(MUSB * g_, a_, b_e) for a_, b_e in ((SH[8] + 3, BT["thump"] - 1), (BT["rollStart"], BT["you"] - 1))]; c8 = [cen(tot, SH[8] + 3, SH[9] - 1), cen(tot, BT["rollStart"], BT["you"])]; chk("THE INNER EAR: everything goes soft and sleepy (the music as it sits in the mix >= 3 dB quieter, and duller than the toy)", sl8[0] < sl8[1] - 3 and c8[0] < .7 * c8[1], f"{np.round(sl8, 1).tolist()} dB; centre {np.round(c8).tolist()} Hz")
gl = fine_(tot, SH[14], SH[15]); hk = fine_(tot, 0, st_); chk("WITHOUT YOU: the band comes back bigger than in the hook (>= 3 dB) ", gl >= hk + 3, f"{hk:.1f} -> {gl:.1f} dB")
fr_ = [fine_(tot, SH[15] + 1, SH[15] + 6), fine_(tot, SH[16] - 7, SH[16] - 1)]; cf = [cen(tot, SH[14], SH[15]), cen(tot, SH[16] - 8, SH[16] - 1)]; chk("... and runs off into the distance (>= 9 dB down, half as bright)", fr_[0] - fr_[1] >= 9 and cf[1] < .6 * cf[0], f"{np.round(fr_, 1).tolist()} dB; centre {np.round(cf).tolist()} Hz")
pk_ = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 8 dB)", abs(pk_ - fine_(tot, 0, 4)) < 8, f"{pk_:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"slap": [G.slap(rng(900 + k)) for k in range(3)], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.9, 1.1))], "block": [G.block(rng(915 + k), q) for k, q in enumerate((-4, 0, 5))], "enamel": [G.enamel(rng(920))], "pop": [G.popper(rng(921))], "clock": [G.clock(rng(640))], "rail": [I.rail(rng(922), q) for q in (0, 9)], "stamp": [G.stamp(rng(930))], "hatch": [G.hatch(rng(931), q) for q in (.8, 1.1)], "lamp": [G.lampclack(rng(925), q) for q in (.8, 1.25)], "boom": [G.boom(rng(935), 1.0, 43.6)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940), .5, .85, (8, 14)), 350)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .8))]; ru_ = [G.brake(rng(6), .15, 79, 58), G.boing(rng(7), .3, 60, 6), G.jelly(rng(8), 74, .14, 1.5, 13), G.rubber(rng(10), 43, .5), G.bubblet(rng(11)), G.slide(60, 84, .18, .2), G.slide(69, 57, .5, .2), G.hopper(rng(9), 60, 12, .35)]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(43, rng(5), .4), I.timp(41, rng(5), .5), HUM.mean(0)[ns(F(SH[5])):ns(F(SH[6]))])]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood, paper and door have a soft edge (over 2.5 kHz < -14 dB), hum and basses have no buzz (over 1.2 kHz < -18 dB), creaks and puffs have no bass (< -20 dB), the growing and shrinking is a clean round tone (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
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
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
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
