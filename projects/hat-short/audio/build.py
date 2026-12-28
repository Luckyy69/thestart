# Sound for "You buy a yellow HAT and suddenly EVERYONE has one" (HatShort): 654 frames @ 30 fps, 1046400 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music and its story), tunes.py (well-known tunes and our last films: only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/hat/cues.mjs` (beats, events, cuts, named frames) + moves.mjs (blinks, heads, landings, the screen x of everybody) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# REBUILD: nice -n 5 python3 projects/hat-short/audio/build.py
# Everything is built on a CIRCULAR time line (653 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/hat-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/hat/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "bridge", "nose", "rewind", "museum", "bouncer", "almost", "everything", "overflow", "store", "carpet", "vip", "screams", "alarm", "world", "did", "laugh", "loop")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to", "i", "pct", "big", "on", "fl") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/hat-short/voice")
words = [w for w in json.load(open(os.path.join(VOICE, "words.json"))) if re.search(r"\w", w["w"])]      # (a lone "..." is a pause, not a word)
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (654, 1046400, 60, 48000)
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
BLOWS = {E_F["EVERYONE"]: 10.3, E_F["NOPE"]: 9.4, E_F["BUMP3"]: 9.4, E_F["OVERFLOW"]: 12.4, E_F["VIP"]: 9.4, E_F["SCREAM1"]: 9.4, E_F["SCREAM2"]: 9.6, E_F["ALARM1"]: 9.6, E_F["ALARM2"]: 9.9, E_F["ALARM3"]: 10.4, E_F["DID"]: 11.2}      # the big blows: so many dB over the median of the bed; the overflow is the biggest, the bouncer in his hat comes next
TOP_ = E_F["OVERFLOW"]; BIG = [*BLOWS, 0, E_F["HATLANDS"]]; LAST_ = {0: 3, TOP_: SH[10] - TOP_ + 1, E_F["DID"]: SH[17] - E_F["DID"]}      # ... and what else may be loud
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
BREATH = SH[10] - 5.5; HUSH = [BREATH]             # the short nothing after the burst: nothing rings on into it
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
H = {k: C[k] for k in GROUPS}; MISS = []; ding = lambda m, d=.6: add(nrm(I.gbell(m, r_(), d)), .5 * nrm(I.celesta(m, r_(), d)))
def blow(k=1.0, lo=43.6, br=1.0, d=.32, top=(55, 59, 62, 67, 74)): return add(1.6 * k * nrm(G.boom(r_(), .9, lo)), .9 * nrm(I.timp(43, r_(), .5)), *[.42 * br * nrm(I.toybrass(m, r_(), d)) for m in top], .6 * nrm(G.lampclack(r_())))
first_ = lambda x: x * np.interp(np.arange(len(x)) / SR, [0, .10, .22, .36, .6], [1, 1, .30, .30, .5])      # (most of the blow in its first tenth of a second: the word is spoken right into it)
# ---- THE OTTER: always the same two flat, bored notes (the same sound to the last sample)
def otternote(k): m = score.OTTER[k]; q = rng(505 + k); d = (.15, .28)[k]; return add(nrm(I.oom(m - 12, q, d)), .8 * nrm(I.clarinet(m, q, d)), .35 * nrm(I.marimba(m, q, d)), .3 * nrm(G.tok(q, -6)))
ON = [otternote(k) for k in (0, 1)]
def otter(f, n_, g=.32, gap=4.5):
    for k in (0, 1): S(ON[k], f + k * gap, g, px("otter", f), f"THE OTTER {n_}: {('mp', 'mp')[k]}")
# ---- THE CHUTE: a cheerful note slides down, a soft plop into cloth
def chute(f, land, i, p, g=.34): S(add(nrm(slide(86 - (i % 3) * 2, 62 - (i % 3) * 2, F(land - f) * .95, .2, 1.2)), .35 * nrm(G.rub(r_(), F(land - f), 700, 2600))), f + .5, g * .8, p, f"down the chute {i + 1}: wheeee, a slide of a note", "start")
def plop(f, i, p, g=.36): S(add(nrm(I.woodbox(55 + 2 * (i % 3), r_(), .25)), .9 * nrm(G.felthat(r_(), .9)), .6 * nrm(G.puff(r_(), .9, .12))), f, g, p, f"into the bin, softly: foop {i + 1}")
def bump(f, i, g=.36): S(add(nrm(I.hand(r_(), 45, .2)), .9 * THUMP(150, 62, .22, .05), .5 * nrm(G.boing(r_(), .16, 55, 5)), .4 * mar(59)), f, g, px("boss", f), f"the bouncer's belly bumps it on: domp {i + 1}")
tiny_ = lambda i, tr=0, st=1.6: score.small(i, r_(), st, tr, .3)
def land_(f, w, h): S(add(THUMP(160, 72, .2, .045), .8 * nrm(I.carpet(r_())), .5 * nrm(I.woodblock(74, r_())), .4 * nrm(G.tick(r_(), 4200, .003))), f, .26 + .3 * min(h, .5), px(w, f), f"{w} lands")
# ---- THE HOOK
S(add(1.1 * THUMP(150, 60, .26, .06), .7 * nrm(I.swish(r_(), .2)), .6 * bells((74, 79, 83), .01, .5), .5 * mar(67)), 0, .34, 0, "in the hat, proud: ta-TAMM")
S(add(bells((86, 88, 91, 95, 98), F(3), .4), .3 * nrm(G.flutter(r_(), F(14), 14, 3000, 7600))), 1, .22, 0, "light runs over the hat: ting-a-ling", "start")
S(add(nrm(G.boing(r_(), .22, 67, 7)), .9 * THUMP(155, 70, .22, .05), .6 * nrm(G.felthat(r_()))), E_F["hatbounce"], .40, 0, "HAT: it bounces: doing")
S(add(fwip(F(5), 420, 2300), .4 * fall(62, 76, F(5), .2)), E_F["whip"], .36, .2, "the camera whips round: whoosh", "start"); S(add(tok(0), .7 * pzz(67), .5 * nrm(I.brush(r_()))), SH[2], .28, 0, "the whole bridge: tock")
S(add(nrm(G.clicks(r_(), 18, .03, 3)), .7 * fwip(F(5), 600, 2400), .6 * fall(64, 79, F(4.6), .2)), E_F["allturn"], .40, 0, "they all turn round: trrrk")
S(first_(add(blow(1.0, 43.6, 1.0, .40, (55, 59, 62, 67, 74, 79)), .5 * bells((86, 91, 95, 98), .012, .9), .5 * nrm(G.clicks(r_(), 14, .03, 5)))), E_F["EVERYONE"], .95, 0, "EVERYONE: TAAA-DAMM")
S(add(nrm(G.clicks(r_(), 16, .025, -3)), .8 * nrm(G.felthat(r_(), .9)), .5 * pzz(71)), E_F["hatstip"], .36, 0, "all hats tip: fupp")
# ---- COPYING?
S(add(tok(-2), .6 * pzz(52)), SH[3], .26, 0, "nose to nose: tock"); S(add(nrm(G.creak(r_(), F(6), 1.0, (12, 24))), .5 * fall(55, 60, F(6), .2)), E_F["nosetonose"], .28, px("bean", E_F["nosetonose"]), "he leans over: krrk", "start"); otter(E_F["otterblink"], "blinks, bored")
S(add(nrm(G.popper(r_())), .6 * nrm(G.flutter(r_(), .22, 20, 1500, 5200)), .5 * bells((91, 95), .03, .3)), E_F["BIRDPOPS"], .42, 0, "a bird pops up, in a hat too: pop-frrt")
# ---- ALWAYS THERE
S(add(1.1 * nrm(G.boom(r_(), .9, 41.2)), .9 * nrm(G.lid(r_(), .9)), .7 * nrm(G.enamel(r_())), *[.40 * nrm(I.toybrass(m, r_(), .3)) for m in (52, 59, 64, 67)]), E_F["NOPE"], .85, 0, "NOPE: the sign drops in: KLACK-DOMM")
S(add(nrm(G.roller(r_(), F(8), 60, 24, 1.1)), .5 * nrm(G.whirr(r_(), F(8), 40, 16))), E_F["rewind"] + .4, .26, 0, "a tape runs back: trrrrt", "start"); S(add(nrm(G.latch(r_(), 1.0)), .5 * THUMP(165, 72, .2, .04)), H["rewind"]["signDrops"][1], .24, 0, "the sign hangs still: klack")
LP = {"otter": .8, "baker": -.75, "birds": -.4, "lion": .5, "moon sign": 0}
for i, q in enumerate(H["rewind"]["hatsLightUp"]): S(tiny_(i % 5, 0, 1.5), q["f"], .24, LP.get(q["on"], 0), f"a hat in the shade lights up ({q['on']}): the motif on a {score.SMALL[i % 5][0]}")
S(add(ding(71, .7), .5 * nrm(I.vibes(59, r_(), .7, .6)), .5 * THUMP(140, 62, .26, .07)), E_F["ALWAYS"], .42, 0, "ALWAYS, even in the old paintings: dong"); otter(E_F["portraitlooks"], "in the painting looks (and blinks)", .28, float(np.clip(E_F["portraitblink"] - E_F["portraitlooks"], 3.5, 9)))
# ---- THE BOUNCER
S(add(nrm(G.roller(r_(), F(5), 30, 60, .7)), .6 * fall(48, 58, F(5), .2)), SH[6], .34, 0, "two big blinds go up: rrrup", "start"); S(add(nrm(G.stamp(r_())), .5 * tok(-5)), H["bouncer"]["eyelidsOpen"][1], .24, 0, "and stop: tock")
bins, lands_ = H["bouncer"]["bellyBUMPS"], H["bouncer"]["hatFellowsLandInBin"]
for i, (a, z) in enumerate(zip(bins, lands_)):
    if a == E_F["BUMP3"]: S(add(1.6 * nrm(G.boom(r_(), .9, 41.2)), 1.0 * nrm(I.timp(40, r_(), .5)), .9 * nrm(I.hand(r_(), 45, .2)), *[.36 * nrm(I.lowbrass(m, r_(), .3)) for m in (40, 47, 52, 59)], .6 * nrm(G.lampclack(r_()))), a, .85, 0, "OUT: DOMMP")
    else: bump(a, i)
    chute(a, z, i, -.45); plop(z, i, -.55)
S(add(1.2 * nrm(G.lid(r_(), .8)), .8 * nrm(G.enamel(r_(), .5)), .5 * THUMP(150, 60, .25, .05)), E_F["LIDSLAM"], .46, -.5, "the lid falls shut: KLAPP")
S(add(tok(-3), .6 * pzz(47)), SH[7], .26, 0, "closer: tock")
for i, a in enumerate(H["almost"]["BUMPS"]): bump(a, i + 4, .38); chute(a, a + 5, i + 1, -.4, .32); plop(a + 5, i + 1, -.5, .30)
S(add(tok(-1), .6 * pzz(52)), SH[8], .24, 0, "the queue: tock")
for i, a in enumerate(H["everything"]["fallsIntoBin"]): S(add(nrm(slide(88 - 2 * i, 67 - 2 * i, F(4), .2)), .8 * nrm(I.woodbox(62 - 2 * i, r_(), .22)), .7 * nrm(G.felthat(r_(), 1.0))), a, .36, -.35 + .1 * (i % 2), f"in it goes, quicker: fiu-foop {i + 1}")
S(add(nrm(G.crate(r_(), .95)), .8 * nrm(G.jelly(r_(), 50, .3, 2.4, 9)), .7 * nrm(G.wheels(r_(), .2, 30, 16)), .5 * THUMP(140, 56, .3, .07)), E_F["STUFFED"], .52, -.3, "the bin is FULL: crumpf-boing")
# ---- OVERFLOW
S(add(nrm(G.tunedcreak(r_(), 62, F(TOP_ - SH[9]) * .85, (9, 34))), .7 * nrm(slide(43, 60, F(TOP_ - SH[9]) - .03, .5, 1.6))), SH[9], .30, 0, "the hat lifts, the head grows: krrr-uuup", "start")
for i, a in enumerate(H["overflow"]["thingsPeekOut"]): S(add(nrm(G.hopper(r_(), 67 + 3 * i, 7, .16)), .8 * tok(2 + 2 * i)), a, .30 + .02 * i, (-.6, .6, -.35, .45, 0)[i % 5], f"something peeps out: pip {i + 1}")
S(first_(add(1.8 * nrm(G.boom(r_(), 1.1, 43.6)), 1.2 * nrm(I.timp(43, r_(), .7)), .9 * nrm(G.lampclack(r_())), .7 * nrm(G.whumm(r_(), 1.0)), *[.42 * nrm(I.majestic(m, r_(), .6)) for m in (55, 59, 62, 67, 71, 74, 79)], .6 * nrm(G.clicks(r_(), 30, .04, 0)), .6 * bells((86, 88, 91, 95, 98, 103), .014, .9))), TOP_, .95, 0, "OVERFLOW: everything at once: TA-DAAAMMM")
def rain():      # all the square things come down in a wide arc: small boxes, each with its own note, fewer and fewer
    y = np.zeros(ns(F(BREATH - 1 - H["overflow"]["peak"]))); q = rng(77); t0, i = 0.0, 0; T_ = len(y) / SR
    while t0 < T_ - .06: G.put(y, (1 - .6 * t0 / T_) * nrm(I.woodbox((79, 74, 83, 71, 76, 67, 62)[i % 7], q, .2)), t0); G.put(y, .5 * (1 - .6 * t0 / T_) * nrm(G.tok(q, q.uniform(-6, 8))), t0 + .02); t0 += .045 + .10 * t0 / T_; i += 1
    return fades(y, .001, .03)
S(rain(), H["overflow"]["peak"], .55, 0, "it rains square things: tokatokatok", "start")
# ---- SOMETHING NEW
S(add(tok(4), .7 * pzz(67), .5 * nrm(I.celesta(79, r_(), .3))), SH[10], .28, 0, "the shop: tick"); S(bells((86, 91), .05, .5), E_F["seeshat"], .28, 0, "he sees THE hat: ti-ting"); S(add(nrm(G.jelly(r_(), 74, .16, 2.0, 15)), .5 * nrm(G.whirr(r_(), .16, 20, 30))), E_F["hatwiggles"], .28, .3, "the hat wiggles: wobb"); S(add(nrm(G.hopper(r_(), 69, 12, .26)), .7 * fwip(F(8), 520, 2600)), E_F["hatleaps"], .38, .1, "it leaps: pyoing")
S(add(1.3 * THUMP(150, 58, .3, .07), 1.0 * nrm(G.felthat(r_(), .9)), .7 * nrm(I.timp(43, r_(), .4)), .8 * tiny_(5, 0, 1.4), .5 * bells((86, 91, 95), .012, .5), *[.3 * nrm(I.toybrass(m, r_(), .22)) for m in (59, 62, 67)]), E_F["HATLANDS"], .58, px("bean", E_F["HATLANDS"]), "the hat LANDS: DOMM-ta-ta-taa")
S(add(nrm(G.clicks(r_(), 14, .03, 2)), .6 * nrm(G.hopper(r_(), 72, 5, .15))), E_F["hatsclap"], .30, .3, "the hats on the shelf hop for joy: trrk")
S(add(nrm(G.carpetroll(r_(), F(9))), .5 * bells((79, 83, 86), .04, .4)), SH[11], .36, 0, "a carpet rolls out: flop-flop-flop", "start")
for k in range(1, 4): S(add(nrm(I.carpet(r_())), .7 * tok(3), .5 * mar((67, 71, 74)[k - 1])), SH[11] + k * C["beatP"] / 2, .28, -.4 + .2 * k, f"the hat fellow struts in: tip {k}")
S(add(tok(0), .6 * nrm(G.flapcard(r_(), .9))), SH[12], .24, 0, "the board: tock"); S(add(*[at(nrm(G.leaf(r_(), .8 + .05 * k)), k * F(1.3)) for k in range(6)]), E_F["boardturns"], .38, .2, "the flaps of the board turn: flapflapflap", "start")
S(add(blow(1.0, 49.0, .9, .3, (55, 59, 62, 67, 71)), .8 * bells((79, 83, 86, 91, 95), .014, .9), .5 * nrm(G.shutter(r_()))), E_F["VIP"], .85, 0, "VIP: KLACK-TA-TING")
S(add(nrm(I.vibes(64, r_(), .6, .6)), .8 * nrm(I.accordion(67, r_(), .4, .6)), .6 * nrm(I.accordion(71, r_(), .4, .6)), .5 * bells((88, 91), .06, .5)), E_F["MELT"], .32, px("boss", E_F["MELT"]), "the bouncer melts: mmm-ting, on an accordion")
# ---- SCREAMS = a huge funny brass stab on every hat that is found (steady notes: brass and drum, nothing else)
def stab(k):
    up = (0, 0, 2, 2, 5)[k]; d = (.16, .16, .17, .19, .34)[k]
    return add(1.5 * nrm(G.boom(r_(), .8, 43.6)), 1.1 * nrm(I.timp(43, r_(), .4)), .9 * nrm(I.taiko(r_(), 45, .4)), *[.50 * nrm(I.majestic(m + up, r_(), d)) for m in score.STAB], *[.26 * nrm(I.mutebrass(m + up, r_(), d)) for m in score.STAB[2:]], .6 * nrm(G.lampclack(r_())), .5 * nrm(G.hopper(r_(), 74 + up, 10, .18)))
SB = [E_F[k] for k in ("SCREAM1", "SCREAM2", "ALARM1", "ALARM2", "ALARM3")]
S(add(tok(0), .7 * nrm(I.carpet(r_())), .6 * pzz(59)), SH[13], .26, 0, "over the bridge: tock"); S(add(tok(-4), .5 * pzz(47)), SH[14], .26, 0, "in the head again: tock")
for k, f in enumerate(SB): S(stab(k), f, 1.4 if k == 2 else .85, 0, f"A HAT! {k + 1}: TAAA")
# ---- THE WORLD DID NOT CHANGE
S(add(1.1 * THUMP(150, 60, .26, .06), .7 * nrm(I.swish(r_(), .2)), .6 * bells((74, 79, 83), .01, .5), .5 * mar(67)), SH[15], .30, 0, "everything as always: ta-TAMM"); S(bells((91, 95), .08, .6), E_F["world"], .22, 0, "the calm town: ting"); S(add(nrm(G.clicks(r_(), 12, .03, -2)), .8 * nrm(G.felthat(r_(), .9))), E_F["hatsnod"], .30, 0, "all hats nod: fupp")
# ---- YOUR BOUNCER DID
S(add(nrm(G.stamp(r_())), .6 * pzz(47)), SH[16], .28, px("boss", SH[16]), "the bouncer, from behind: tomp"); S(add(nrm(G.tunedcreak(r_(), 55, F(9), (10, 22))), .6 * fall(47, 59, F(9.5), .4)), E_F["bossturns"], .36, px("boss", E_F["bossturns"]), "he turns round, broad as a wardrobe: krrrk", "start")
S(add(nrm(G.felthat(r_(), .85)), .8 * THUMP(150, 60, .24, .05), .6 * bells((86, 91), .02, .4)), E_F["BOSSHAT"], .44, px("boss", E_F["BOSSHAT"]), "and wears the hat: fupp-ting")
S(first_(add(1.7 * nrm(G.boom(r_(), 1.1, 41.2)), 1.2 * nrm(I.timp(47, r_(), .7)), .7 * nrm(G.lampclack(r_())), *[.42 * nrm(I.majestic(m, r_(), .55)) for m in (47, 55, 59, 62, 67, 74)], .5 * bells((86, 88, 95, 98), .02, .9))), E_F["DID"], .95, 0, "DID: TAAA-DAMMM, warm")
for k in range(3): S(add(nrm(G.hopper(r_(), 69 + 4 * k, 7, .18)), .7 * tok(3 + 2 * k)), E_F["binpeeps"] + 1.6 * k, .30, -.6 + .12 * k, f"they peep out of the bin, in hats: pip {k + 1}")
# ---- THE LAST LAUGH
S(add(tok(2), .6 * pzz(67)), SH[17], .24, 0, "the shop again: tock"); S(add(nrm(G.leaf(r_(), .8)), .8 * nrm(G.felthat(r_(), 1.2)), .6 * bells((95,), .01, .3)), E_F["bow"], .32, px("bean", E_F["bow"]), "a purple bow: fupp-ting"); S(add(nrm(I.woodblock(76, r_())), .7 * pzz(74), .4 * nrm(G.jelly(r_(), 74, .14, 1.5, 13))), BT["bubble"] + .4, .28, 0, "the comment bubble: plop")
S(add(fwip(F(5), 420, 1900), .5 * nrm(G.creak(r_(), F(4), .9, (10, 20)))), E_F["otterturns"], .30, px("otter", E_F["otterturns"]), "the otter turns: wsh", "start"); otter(E_F["OTTERBOW"], "has the same bow", .34)
S(add(nrm(G.whirr(r_(), F(5), 18, 30)), .5 * fall(72, 64, F(5), .15)), E_F["hatturns"] + .6, .26, px("bean", E_F["hatturns"]), "he turns his hat: frrt", "start"); S(add(nrm(I.carpet(r_())), .7 * tok(0), .5 * mar(67)), SH[18], .30, 0, "home again: tock"); S(add(.5 * flp(.09, 700, 2800), .7 * pzz(91, .15), .6 * tok(12)), H["loop"]["textBack"] + .1, .20, 0, "the big words are back: fup")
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
    if not taken(f, 4.5) and not TOP_ <= f < SH[10] and not any(0 <= f - c <= 4 for c in CUTS) and x_ is not None and abs(x_) < 1: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in ([v_ for k_, v_ in q.items() if True] if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"end", "endF", "textOut", "bubbleOff", "chainStep"}      # (the words and the bubble fade softly; chainStep is a length, not a moment)
NAMEDF = {(k_ + " " + n_, f % TOTAL) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f % TOTAL) for k_ in BT if k_ not in UNSEEN for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((62, 66, 69)[int(f) % 3], .2)), f, .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 5, a + 6, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: the air of the house, of the winter day, of the town ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
ROOMTONE = noise2(1.2, 90, 1800, .0046)
LAP = .6 + .4 * np.sin(TAU * 9 * TIME * SR / N + 1) * np.sin(TAU * 4 * TIME * SR / N)      # whole cycles, so it closes over the loop
amb = ROOMTONE * sm(1 - .5 * isin(1, 2, 3, 4, 9, 13, 15, 17, 18)) + noise2(1.0, 130, 900, .0040) * sm(isin(5, 6, 7, 8, 10, 11, 12, 14, 16)) + noise2(.9, 200, 2600, .0075) * LAP * sm(isin(1, 2, 3, 4, 13, 15, 17, 18) + 2.0 * isin(9))      # rooms . the club and the shop . the soft water of the canal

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
wr[[i for i, w in enumerate(words) if w["w"] in ("HAT...", "EVERYONE", "NOPE!", "ALWAYS", "OUT!", "EVERYTHING", "OVERFLOW!", "VIP", "SCREAMS", "BOUNCER", "did!")]] += 1.0; wr[0] += 1.0; wr[[i for i, w in enumerate(words) if any(w["s"] - .1 <= F(E_F[k]) <= w["e"] for k in ("EVERYONE", "OVERFLOW", "DID", "ALARM1"))]] += 2.0; xs, ys = [], []      # (the first word is spoken into the first note)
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
MARGIN, FIRST_ = 12.2, 12.2; HITS = [*BLOWS, *(E_F[k] for k in ("HATLANDS",))]; HITW = {i for f in HITS for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.0), *((q, 3 if q in (TOP_, E_F["DID"]) else 2) for q in BLOWS))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([q for i in range(1, 19) for k in ({2: 1.4, 3: 1.1, 4: 1.1, 5: 1.4, 6: .6, 7: .5, 8: .6, 9: 1.2, 13: 1.2, 14: .6, 15: 1.4, 16: .8}.get(i, .9),) for q in ((SH[i] + .25, k), (SH.get(i + 1, TOTAL) - .25, k))])      # how much room every place has
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: k_ = {E_F["DID"]: 10, E_F["EVERYONE"]: 9.5, TOP_: 10}.get(f, 7); HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .090, .16], [0, k_, k_, 0]))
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
QR = (TOP_, SH[10])                                  # (the burst is the star: hardly any effect may push it away)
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
tmpw = os.path.join(OUT, f"haA_mix{JIT or ''}.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1046400 stereo", mx.shape == (2, N), mx.shape)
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
BLN = ("EVERYONE", "NOPE", "BUMP3", "OVERFLOW", "VIP", "SCREAM1", "SCREAM2", "ALARM1", "ALARM2", "ALARM3", "DID"); med = float(np.median(b3)); bl = {n_: top(b3, E_F[n_]) for n_ in BLN}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (HATLANDS {top(b3, E_F['HATLANDS']):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("THE OVERFLOW is the biggest hit of the film (bed, >= .8 dB over all others), and THE BOUNCER DID comes second", bl["OVERFLOW"] >= max(q for k_, q in bl.items() if k_ != "OVERFLOW") + .8 and TOP_ - 2 <= int(np.argmax(b3)) < SH[10] + 2 and bl["DID"] == sorted(bl.values())[-2], f"{bl['OVERFLOW']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}; DID {bl['DID']:.1f}")
hk_ = b3[:SH[3] - 3]; chk("EVERYONE is the biggest hit of the hook", int(np.argmax(hk_)) in range(E_F["EVERYONE"] - 2, E_F["EVERYONE"] + 5), f"{bl['EVERYONE']:.1f} dB, loudest place: frame {int(np.argmax(hk_))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc)
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))])
def cen(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0; PLACES = (("THE OTTER", "otter"), ("he leans", "bean"), ("belly bumps", "boss"), ("the hat LANDS", "bean"), ("melts", "boss"), ("he turns round", "boss"), ("wears the hat", "boss"), ("purple bow", "bean"), ("the otter turns", "otter"), ("he turns his hat", "bean"), *[(f"{w} {q}", w) for w in XS for q in ("looks", "lands", "blinks")])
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
# --- THE STORY OF THE MUSIC
def sil(a_, b_e): return max(fine_(tot, a_, b_e), -120)
z_, hkM = BT["allTurn"], SC["hook"].mean(0)[:4800]; w1_ = fine_(tot, 0, 1.5); chk("frame 0: the strut is there from the first sample (first 50 ms within 5 dB of the opening)", w1_ > fine_(tot, 0, z_) - 5 and int(np.argmax(np.abs(hkM) > .1 * np.abs(hkM).max())) < ns(.006), f"{w1_:.1f} vs {fine_(tot, 0, z_):.1f} dB")
def flux(x, a_, b_e, dist=.045):      # onsets: rises of the envelope where brushes, clicks and bells live (2 - 8 kHz)
    y = np.abs(bp(x[:, ns(F(a_)):ns(F(b_e))].mean(0), 2000, 8000)); y = ndimage.gaussian_filter1d(ndimage.maximum_filter1d(y, ns(.008)), ns(.004)); pk = signal.find_peaks(y, distance=ns(dist), prominence=.10 * y.max())[0]; return pk / SPF
def pitches(x, a_, L, ms):            # how strong single notes are at one place (dB of everything there)
    s_ = x[:, ns(F(a_)):][:, :ns(L)].mean(0); return [share_db(s_, I.m2f(m - .5), I.m2f(m + .5)) for m in ms]
n_on = len(flux(SC["hook"], 0, z_)); chk("the opening struts (at least 4 onsets a second in the music)", n_on / F(z_) >= 4, f"{n_on} onsets in {F(z_):.1f} s")
P_ = C["beatP"]; EVN = E_F["EVERYONE"]; hd = fine_(SC["hidden"], 0, z_) - fine_(SC["hook"], 0, z_); chk("the five hats are hidden in the opening (10 - 24 dB under it)", -24 < hd < -10, f"{hd:.1f} dB")
cr = SC["crowd"]; lr = np.array([rms(cr[0:1, ns(F(f)):ns(F(f + 2))]) - rms(cr[1:2, ns(F(f)):ns(F(f + 2))]) for f in range(EVN, SH[3] - 3)]); used = score.CROWD; chk("EVERYONE: ten different instruments answer, near and far, really from the left and from the right (the balance swings by more than 3 dB to both sides)", len({q[0] for q in used}) == 10 and {q[3] for q in used} == {0, 1} and lr.max() > 3 and lr.min() < -3, f"left-right between {lr.max():+.1f} and {lr.min():+.1f} dB")
fo_ = lambda x, a_: int(np.argmax(np.abs(x[:, ns(F(a_)):]).max(0) > .1 * np.abs(x[:, ns(F(a_)):]).max())) / SPF + a_; lg = fo_(SC["copycat"], SH[3]) - fo_(SC["sneak"], SH[3]); chk("COPYING: the second motif sneaks exactly one step behind the first", abs(lg - P_) < 1, f"{lg:.1f} frames (a step = {P_})")
def skew(x, a_, b_e): d_ = np.diff(ndimage.gaussian_filter1d(np.abs(x[:, ns(F(a_)):ns(F(b_e))]).mean(0), ns(.004))[::96]); return float(np.mean(d_ ** 3) / (np.mean(d_ ** 2) ** 1.5 + 1e-20))
sk = [skew(SC["hook"], 0, z_), skew(SC["tape"], E_F["rewind"], H["rewind"]["hatsLightUp"][0]["f"])]; chk("ALWAYS THERE: the opening runs backwards (its notes swell and stop instead of starting and ringing)", sk[0] > .3 and sk[1] < -.1, f"skew of the envelope {sk[0]:+.2f} -> {sk[1]:+.2f}")
lt = [s_ for s_ in SY if s_[1].startswith("a hat in the shade")]; chk("... then the hidden ones, one by one, on the same five instruments as in the opening", len(lt) == 5 and len({s_[1].split(" on a ")[1] for s_ in lt}) == 5 and all(b_[0] > a_[0] for a_, b_ in zip(lt, lt[1:])), [round(float(s_[0]), 1) for s_ in lt])
bp_ = [pitches(SC["club"], SH[6] + k * P_ + .5, .25, (47, 40)) for k in range(4)]; chk("THE BOUNCER: two heavy low notes, one after the other (measured)", all((q[0] > q[1]) == (k % 2 == 0) for k, q in enumerate(bp_)), np.round(bp_, 0).tolist())
cs = [[domf(np.pad(s_[2], (0, 9600)), q * len(s_[2]) / SPF, .04) for q in (.1, .4, .7)] for s_ in SY if s_[1].startswith("down the chute")]; chk("THE CHUTE: every slide goes down", len(cs) >= 7 and all(q[0] > q[1] > q[2] for q in cs), np.round(cs[:3]).tolist())
q_ = [fine_(b1, f, f + 1) for f in np.arange(BREATH + .3, SH[10] - 1.2, .5)]; chk("one breath of nothing after the burst (no music, < -60 dB), and the air stays (never under -52 dB)", sil(BREATH + .4, SH[10] - .4) < -60 and min(q_) > -52, f"music {sil(BREATH + .4, SH[10] - .4):.0f} dB, quietest bed {min(q_):.1f} dB")
SS = score.screamsteps(C); d_ = np.diff(SS); st_ = [s_ for s_ in SY if s_[1].startswith("A HAT!")]; sw_, ww_ = [skew(SC[n_], a_, b_e) * 0 + len(flux(SC[n_], a_, b_e, .03)) / F(b_e - a_) for n_, a_, b_e in (("walk", SB[0], SH[14]), ("alarm", SB[3], SB[4] - .5))]; chk("SCREAMS: a brass stab on every hat, and drum steps that get quicker and quicker between them (planned and counted)", len(st_) == 5 and (d_[1:] < d_[:-1] + 1e-6).all() and d_[0] > 2 * d_[-1] and ww_ > 1.15 * sw_, f"steps {d_[0]:.1f} -> {d_[-1]:.1f} frames; counted {sw_:.1f} -> {ww_:.1f} a second")
sh5 = [share_db(s_[2], 3500, 20000) for s_ in st_]; sf = [[domf(np.pad(s_[2], (0, 9600)), q, .07, 250, 3000) for q in (.6, 2.2)] for s_ in st_]; chk("a stab is brass and drum, never a scream: over 3.5 kHz < -18 dB, its strongest note stays under 900 Hz", max(sh5) < -18 and max(max(q) for q in sf) < 900, f"{np.round(sh5).tolist()} dB, {np.round(sf).tolist()} Hz")
W_ = ns(F(min(z_, SH[16] - SH[15]) - 2.2)); w_ = np.abs(SC["world"][:, ns(F(SH[15])):][:, :W_] - (SC["hook"] + SC["hidden"])[:, :W_]).max(); chk("THE WORLD DID NOT CHANGE: the opening music again, sample for sample", w_ < 1e-9, f"largest difference {w_:.1e} over {W_ / SR:.2f} s")
DD = E_F["DID"]; pb = [pitches(SC["did"], DD + k * P_ + 1, .3, (47, 40)) for k in (0, 1)]; ph_ = [pitches(SC["did"], DD + q * P_ + .5, .11 if q < 1 else .25, (m,))[0] for q, m in score.HAT]; al_ = [fine_(tot, SH[i], SH[i + 1]) for i in range(1, 18) if i not in (9, 16)]; gl, hk = fine_(tot, DD, SH[17]), fine_(tot, 0, z_)
chk("THE BOUNCER DID: his two low notes and the hat's three notes are both there (measured), louder than any other music but the burst, >= 3 dB over the opening", pb[0][0] > pb[0][1] and pb[1][1] > pb[1][0] and min(ph_) > -26 and gl > max(al_) and gl >= hk + 3, f"low {np.round(pb).tolist()}, hat {np.round(ph_).tolist()} dB; music {hk:.1f} -> {gl:.1f} dB, next {max(al_):.1f}")
on_ = [s_ for s_ in SY if s_[1].startswith("THE OTTER ")]; hz = [domf(np.pad(s_[2], (0, 9600)), 0, .14, 80, 420) for s_ in on_[:2]]; chk("THE OTTER: three times, always exactly the same two flat notes", len(on_) == 6 and all(np.array_equal(s_[2], on_[k % 2][2]) for k, s_ in enumerate(on_)), f"at {[round(float(s_[0]), 1) for s_ in on_]}, {np.round(hz).tolist()} Hz")
pk_ = fine_(tot, TOTAL - 4, TOTAL - .5); chk("THE LOOP: the last frames are nearly as loud as the first (no hole, no step: within 8 dB)", abs(pk_ - fine_(tot, 0, 4)) < 8, f"{pk_:.1f} -> {fine_(tot, 0, 4):.1f} dB")

# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"slap": [G.slap(rng(900 + k)) for k in range(3)], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.9, 1.1))], "block": [G.block(rng(915 + k), q) for k, q in enumerate((-4, 0, 5))], "enamel": [G.enamel(rng(920))], "pop": [G.popper(rng(921))], "clock": [G.clock(rng(640))], "rail": [I.rail(rng(922), q) for q in (0, 9)], "stamp": [G.stamp(rng(930))], "hatch": [G.hatch(rng(931), q) for q in (.8, 1.1)], "lamp": [G.lampclack(rng(925), q) for q in (.8, 1.25)], "boom": [G.boom(rng(935), 1.0, 43.6)], "felt hat": [G.felthat(rng(936), .9)], "box": [I.woodbox(55, rng(937), .25)], "hand": [I.hand(rng(938), 45, .2)]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940), .5, .85, (8, 14)), 350)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.7, .8))] ; ru_ = [G.brake(rng(6), .15, 79, 58), G.boing(rng(7), .3, 60, 6), G.jelly(rng(8), 74, .14, 1.5, 13), G.rubber(rng(10), 43, .5), G.bubblet(rng(11)), G.slide(60, 84, .18, .2), G.slide(69, 57, .5, .2), G.hopper(rng(9), 60, 12, .35), G.slide(86, 62, .28, .2, 1.2), G.squeak(rng(13))]
bt = [share_db(x, 1200, 20000) for x in (I.ubass(43, rng(5), .4), I.timp(41, rng(5), .5))]; fw_ = [G.fwip(rng(960 + k)) for k in range(4)]; fk = max(np.abs(x).max() / np.sqrt(np.mean(x[ns(.02):] ** 2)) for x in fw_)
chk("the whoosh is cloth, not a whip crack: over 5 kHz < -20 dB, no spike in it (crest < 6)", max(share_db(x, 5000, 20000) for x in fw_) < -20 and fk < 6, f"{max(share_db(x, 5000, 20000) for x in fw_):.0f} dB, crest {fk:.1f}")
chk("nothing like a shot, a whip or a body: wood, paper and door have a soft edge (over 2.5 kHz < -14 dB), the basses have no buzz (over 1.2 kHz < -18 dB), creaks and puffs have no bass (< -20 dB), the growing and shrinking is a clean round tone (over 3 kHz < -20 dB: nothing wet)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB")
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
