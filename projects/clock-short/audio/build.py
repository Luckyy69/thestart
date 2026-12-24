# Sound for "Clock" (WHAT TIME IS IT?), Bean Stories: 856 frames @ 30 fps, 1369600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, no whistling, no airport chime, no phone ringtone, original music). Kit: dsp.py, instruments.py, sfx_gen.py, score.py (the music), tunes.py (well-known tunes, only for the check that ours is none of them).
# Times AND PLACES come LIVE from the picture on every build: `node out/clock/cues.mjs` (beats, events, cuts, named frames ...) + moves.mjs (blinks, heads, the screen x of everybody and everything) + voice/words.json.
# STEREO: a thing sounds where it is in the picture (pan = 1.25 x screen x, at most .85). It still works in mono (checked).
# THE STORY IN SOUND
#   ONE MOTIF: 8:43 = the 8th, 4th and 3rd note of the scale (score.py). PHONE's hop = a rubbery boing and the motif; the box lid = clack; and every time it falls apart into sagging, forgotten notes in the wrong order.
#   THE GOLDEN PARCEL: a procession, cut off by a dry button; a long falling slide; TRASH: WHUMM, the deepest blow of the film, and dust.   LATE? = one small desk bell.   NO = one dry wooden stamp.   BYE = the hatch.   Each time quicker.
#   THE PLANE = a deep soft hum that covers the sun (and later, huge and calm, his chance to catch it).   K = the first note of the motif.   LAZY! = the bossa lies down.
#   LAST LAUGH: no music, only the air of the hall; three empty mallet knocks where the motif should be; PHONE sighs like an air valve; frame 0: the motif.
# REBUILD: nice -n 5 python3 projects/clock-short/audio/build.py
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the music make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them (-fresh = from zero).
# Everything is built on a CIRCULAR time line (855 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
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

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/clock-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/clock/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
GROUPS = ("hook", "noIdea", "board", "again", "plane", "hall", "office", "trash", "wombat", "late", "no", "bye", "lab", "after", "sleep", "ending", "laugh")      # the named frames of cues.mjs, scene by scene
def scr(x, k=1.25, top=.85): return 0.0 if x is None else float(np.clip(k * x, -top, top))      # screen x -> pan
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); TOTAL_ = c["total"]; keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {TOTAL_}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, TOTAL_)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        for f in range(2, TOTAL_): mp[f] = max(mp[f], mp[f - 1] - 1) if not any(q == f for q in c["cuts"]) else 0      # (and what comes later stays later)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "who", "w", "id", "to", "breathPeriod") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in GROUPS + ("beats", "events", "hops"): c[k] = mv(c[k])
        m = {k: (v if k in ("xs",) else mv(v)) for k, v in m.items()}
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/clock-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (856, 1369600, 64, 48000)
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
    for h in HUSH:                                    # nothing rings on into the pause
        if f < h - 1 < f + len(x) / SPF: x = x * np.interp(np.arange(len(x)) / SPF, [0, max(.1, h - 3 - f), h - .3 - f], [1, 1, 0]); x = x[:max(int((h - .2 - f) * SPF), ns(.05))]
    assert len(x) and np.isfinite(x).all() and np.abs(x).max() > 0, f"empty or broken sound: {name} at {f}"
    SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how]); global R; R = np.random.default_rng(zlib.crc32(f"{name}{len(name)}".encode()))      # (the next sound depends only on its neighbour: something new elsewhere changes nothing here)
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
B_ = C["beats"]; b_ = lambda k: B_[k]
PARCEL, TRASH, NOST, BYE, LIDSHUT, LIDBANG, FANF, CHEER, TIP, LATEB, FOUND, KIN, LAZY, BROKEN, NOTHING, PEEK, SIGH, PSTOP = (B_[k] for k in ("parcelLand", "trash", "noStamp", "bye", "lidShut1", "lidBang", "fanfare", "cheer", "tip", "late", "found", "kIn", "lazy", "broken", "nothing", "peek", "sigh", "planeStop"))
EV, CUTS, XS = C["events"], C["cuts"], MV["xs"]; SH = {q["id"]: q["a"] for q in C["shots"]}; W_ = score.grids(C); LAST = SH[24]
BLOWS = {PARCEL: 9.4, TRASH: 12.0, NOST: 10.2, BYE: 10.2}      # the big blows: so many dB over the median of the bed; the WHUMM in the trash is the biggest
BIG = [*BLOWS, 0, LIDSHUT, LIDBANG, FANF, CHEER, TIP - 14]; LAST_ = {0: 2}      # ... and what else may be loud: the hop at frame 0, the lids, the procession and its swelling end
isbig = lambda t_: any(-3 <= cd(t_, q) <= LAST_.get(q, 14) for q in BIG)
def px(who, f): return scr(next((XS[who][int(round(f + k)) % TOTAL] for k in (0, 1, -1, 2, -2) if XS[who][int(round(f + k)) % TOTAL] is not None), 0))      # where on the screen somebody is = where it sounds
HUSH = [LAST + 2]                                   # the last laugh: nothing rings on into it: only the air of the hall
WET = make_ir(.55, 811, hf=1.5); HALL = make_ir(2.0, 823, hf=.8, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3)))
LEAN = np.ones((2, N))

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .4 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
def tail(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 160), .001, min(.6, d * .5))
def echo(x, f, g, d=.6): [S(tail(x, d, c), f, g, p, "", "start") for c, p in enumerate((-1, 1))]
def bells(ms, step, d=.5): y = np.zeros(ns(d + step * len(ms))); [G.put(y, .95 ** k * nrm(I.celesta(m, r_(), d)), step * k) for k, m in enumerate(ms)]; return y
def flp(d=.07, lo=500, hi=2400): return nrm(G.flap(r_(), d, lo, hi))
taken = lambda f, d=1: min([min(abs(f - s_[0]), TOTAL - abs(f - s_[0])) for s_ in SY if s_[1]] or [99]) <= d
cut_ = lambda q: sum(c <= q for c in CUTS)
XB = lambda f: px("bean", f); XP = lambda f: px("phone", f); XW = lambda f: px("wombat", f)
pzz = lambda m, d=.25: nrm(I.pizz(m, r_(), d)); mar = lambda m, d=.3: nrm(I.marimba(m, r_(), d)); tok = lambda m=0: nrm(G.tok(r_(), m))
M8, M4, M3 = (q[1] for q in score.MOTIF)
SAG = lambda m, d=.55, n=8: nrm(I.sagpluck(m, r_(), d, n, .5))      # a note that is being forgotten: it hangs, then folds down
# ---- the events of the picture, by name
MISS = []
S(add(nrm(G.hopper(r_(), 66, 15, .42)), .55 * THUMP(150, 70, .18, .04), .35 * nrm(G.puff(r_(), .9, .14))), 0, .46, XP(0), "PHONE hops up: B-DOINNG (and the motif)")
for q in EV:
    f, i, kick = q["f"] % TOTAL, q["id"], q["kick"]
    if i == "PHONEUP": S(add(THUMP(165, 74, .2, .045), .7 * nrm(G.block(r_(), 2)), .6 * mar(M4), .5 * nrm(G.jelly(r_(), 69, .3, 1.6, 9))), f, .40, XP(f), "PHONE lands on his lid: donk-wob")
    elif i == "TIME": S(add(nrm(I.gbell(M8, r_(), .8)), .8 * nrm(I.glock(M8 + 12, r_(), .5)), .7 * nrm(I.toypiano(M3, r_(), .4)), .5 * nrm(G.switch(r_(), 1.3))), f, .34, XP(f), "8:43 beams: PLING")
    elif i == "LIDSHUT": S(add(1.5 * nrm(G.lid(r_())), .9 * THUMP(150, 56, .28, .06)), f, .85, XP(f), "away with it: the lid shuts: CLACK")
    elif i.startswith("num"): k = int(i[-1]) - 1; ch = C["noIdea"]["letGo"].index(q["f"]) if q["f"] in C["noIdea"]["letGo"] else k; S(add(SAG((M8, 78, M4, M3)[ch], .55, (9, 7, 8, 8)[ch]), .35 * nrm(I.vibes((M8, 78, M4, M3)[ch], r_(), .3, .6)), .4 * tok(-5)), f, .42, px(f"num{ch}", f), f"the {'8:43'[ch]} lets go and sinks: a forgotten note: diuuu")
    elif i == "board": S(add(nrm(I.woodbox(57, r_(), .5)), .8 * nrm(I.gbell(M8 - 12, r_(), .9)), .6 * nrm(G.switch(r_(), .8)), .6 * THUMP(140, 58, .3, .07)), f, .44, 0, "the giant board burns brighter: DONG, right over him")
    elif i == "LIDBANG": S(add(1.4 * nrm(G.lid(r_(), 1.12)), .9 * THUMP(155, 60, .26, .055), .5 * nrm(G.spring(r_(), 62, .16, 9))), f, .75, XP(f), "the lid bangs open: CLACK!")
    elif i == "PHONEAGAIN": S(add(1.2 * THUMP(150, 62, .24, .055), .9 * nrm(G.block(r_(), -4)), .7 * mar(M4 - 12), .5 * nrm(G.jelly(r_(), 57, .28, 1.2, 8))), f, .55, XP(f), "he lands, annoyed: DONK")
    elif i == "AGAIN": S(add(nrm(I.toypiano(M3 - 12, r_(), .35)), .8 * nrm(I.gbell(M8 - 12, r_(), .5)), .8 * nrm(G.switch(r_(), .8)), .4 * THUMP(160, 70, .15, .04)), f, .40, XP(f), "8:43! AGAIN!: PLONK, red")
    elif i == "PLANESTOP": S(add(nrm(I.felt(33, r_(), .9)), 1.0 * THUMP(118, 44, .5, .13), .5 * nrm(lp(G.crate(r_(), .7), 600)), .35 * nrm(G.puff(r_(), .6, .3))), f, .50, px("plane", f), "the big plane stands still in front of the sun: dommmf")
    elif i == "lamps": S(add(nrm(G.switch(r_(), .9)), .6 * nrm(I.gbell(74, r_(), .7)), .4 * nrm(I.vibes(62, r_(), .6, .5))), f, .30, -.2, "the square lamps go on: klick-mmm")
    elif i == "PARCEL": S(add(1.9 * THUMP(140, 46, .5, .12), .9 * nrm(I.taiko(r_(), 40, .9, .4)), .6 * nrm(G.crate(r_(), .95)), .7 * nrm(bells((69, 73, 76, 81), .014, .6)), .4 * nrm(I.toybrass(69, r_(), .35)), .4 * at(nrm(bells((85, 88, 93), .02, .5)), .10)), f, .85, 0, "the golden parcel lands: BOMMM, tling")
    elif i == "FANFARE": S(add(1.1 * nrm(I.timp(45, r_(), .5)), .8 * THUMP(150, 60, .3, .07), .6 * nrm(I.toybrass(M8 - 12, r_(), .3)), .5 * nrm(I.march_snare(r_())), .5 * nrm(I.gbell(M8, r_(), .5))), f, .46, 0, "the procession: TAAA")
    elif i == "cheer": S(add(nrm(bells((81, 85, 88, 93), .03, .6)), .9 * nrm(I.timp(45, r_(), .4)), .6 * nrm(G.puff(r_(), .9, .2)), .5 * nrm(I.march_snare(r_()))), f, .42, 0, "hooray: tililing-bumm")
    elif i == "arrive": S(add(nrm(G.block(r_(), -5)), .8 * THUMP(150, 60, .25, .05), .6 * nrm(I.gbell(69, r_(), .6)), .4 * nrm(I.timp(45, r_(), .4))), f, .40, px("slot", f), "the parcel stands on the desk: tomm")
    elif i == "button": S(add(1.1 * nrm(G.block(r_(), 3)), .9 * nrm(G.switch(r_(), .7)), .8 * THUMP(170, 78, .14, .03)), f, .62, XW(f), "a paw on a button: TOK: the fanfare is dead")
    elif i == "TRASH": S(add(2.2 * nrm(G.whumm(r_())), .6 * nrm(I.taiko(r_(), 33, 1.0, .3)), .4 * nrm(lp(G.crate(r_(), .6), 700)), .35 * nrm(G.jelly(r_(), 45, .8, 3.0, 6.2))), f, .75, px("hatch", f) * .3, "TRASH!: WHUMMMMM"); echo(nrm(lp(G.crate(r_(), .6), 800)), f, .12, 1.0); S(nrm(G.dust(r_(), .8)), f + 3, .20, px("hatch", f), "the dust comes up: fffhhh", "start")
    elif i == "SLAM": S(add(1.2 * nrm(G.hatch(r_(), .95)), .4 * tok(-6)), f, .60, px("hatch", f), "the hatch falls shut: CLACK-ck")
    elif i == "cappuff": S(add(nrm(G.puff(r_(), 1.1, .16)), .5 * nrm(G.flap(r_(), .09, 900, 3000)), .4 * pzz(76)), f, .28, XW(f), "the tiny cap flies back up: fupp")
    elif i == "LATE": S(add(nrm(G.deskbell(r_())), .25 * nrm(G.switch(r_(), 1.0))), f, .60, px("sign", f), "LATE?: the little desk bell: DING"); S(add(nrm(I.woodbox(62, r_(), .3)), .7 * THUMP(160, 72, .16, .04)), f, .26, px("sign", f), "... and the sign flips over: tock")
    elif i == "NO": S(nrm(G.stamp(r_())), f, 1.3, 0, "NO: ONE DRY WOODEN STAMP: TOCK!")
    elif i.startswith("gulp"): k = int(i[-1]) - 1; m = (M8, M4, M3)[k]; S(add(1.3 * THUMP(150 - 12 * k, 54, .22, .055), .9 * nrm(I.toybrass(m, r_(), .10)), .6 * nrm(I.toybrass(m - 12, r_(), .09)), .7 * at(nrm(G.block(r_(), -3)), .03)), f, .55, px("hatch", f), f"golden parcel {k + 1}: ta-tok-whumm ({'843'[k]})")
    elif i == "BYE": S(add(1.5 * nrm(G.hatch(r_())), 1.1 * THUMP(145, 50, .38, .09), .5 * nrm(I.taiko(r_(), 38, .6, .3))), f, 1.0, px("hatch", f) * .5, "BYE!: the hatch: CLACK!")
    elif i.startswith("plate"): k = int(i[-1]) - 1; p_ = C["lab"]["platesPop"]; f = (p_[k] + f) / 2 if k < len(p_) and abs(p_[k] - f) < 4 else f; S(add(nrm(G.tile(r_(), (69, 71, 74, 76)[k], .7)), .6 * pzz((69, 71, 74, 76)[k])), f, .34, px(f"plate{k}", f), f"plate {k + 1} pops up: plick")
    elif i == "found": S(add(nrm(I.gbell(M8, r_(), .9)), .9 * nrm(I.vibes(M8, r_(), .8)), .6 * nrm(I.glock(M8 + 12, r_(), .6)), .4 * tok(5)), f, .46, px("plate2", f), "FOUND: the first note of the motif: PLINNG")
    elif i == "K": S(add(nrm(I.gbell(M8, r_(), .9)), .9 * nrm(G.tile(r_(), M8, .9)), .8 * nrm(I.glock(M8 + 12, r_(), .6)), .9 * THUMP(155, 64, .24, .05), .4 * at(nrm(ting(97, .6)), .05)), f, .55, px("k", f), "the K stands beside her: DINGG")
    elif i == "blank": S(add(nrm(G.switch(r_(), .7)), .7 * nrm(slide(76, 57, .30, .12)), .5 * nrm(G.puff(r_(), .7, .22))), f, .34, 0, "the screen goes empty: klick-fuuu")
    elif i == "BROKEN": S(add(1.1 * nrm(I.woodbox(50, r_(), .5)), .9 * nrm(G.hatch(r_(), .8)), .6 * nrm(I.toypiano(62, r_(), .5)), .6 * nrm(I.toypiano(68, r_(), .5)), .4 * nrm(G.spring(r_(), 57, .22, -6))), f, .55, px("sign", f), "BROKEN?: the sign bangs over: KLONK, a wrong chord")
    elif i == "LAZY": S(add(nrm(G.block(r_(), -4)), .8 * THUMP(140, 56, .3, .07), .9 * nrm(slide(69, 50, .5, .22, 1.5)), .5 * nrm(I.nylon(57, r_(), .5))), f, .55, px("sign", f), "LAZY!: tock ... and everything sinks into the hammock: duuuuh")
    else: MISS.append(i); S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .12 + .2 * kick, 0, "event " + i)      # (a new one from the picture)
H = {k: C[k] for k in GROUPS}
# ---- THE HOOK
S(add(nrm(G.lid(r_(), 1.35)), .4 * tok(4)), H["hook"]["lidShutsUnderHim"], .42, XP(5), "the lid shuts under him: clap"); S(add(pzz(69, .2), .6 * nrm(G.flap(r_(), .08, 600, 3000))), B_["phoneNods"], .24, XP(36), "PHONE nods: plup") if not taken(B_["phoneNods"]) else None
for k, f in enumerate(H["hook"]["beanNods"]): S(add(flp(.08, 500, 2300), .8 * pzz((73, 69)[k % 2], .2), .5 * tok(3)), f, .26, XB(f), "yes, yes: he nods: fup" if k == 0 else "... he crouches: nng")
f = H["hook"]["lidFliesOpen"]; S(add(nrm(G.spring(r_(), 67, .13, 10)), .7 * nrm(G.lid(r_(), 1.5))), f, .32, XP(f), "the lid flies open: dwip"); S(add(nrm(G.jelly(r_(), 64, .3, 2.0, 11)), .4 * nrm(G.puff(r_(), .9, .12))), f + 2, .30, XP(f), "... and in he goes: boing"); S(add(THUMP(170, 78, .16, .035), .6 * nrm(G.block(r_(), -2))), H["hook"]["phoneInBox"], .34, XP(58), "he is in: tump")
S(add(flp(.09, 500, 2600), .5 * pzz(64)), H["hook"]["textOut"], .22, 0, "the big words leave: fft")
# ---- NO IDEA
S(add(nrm(I.vibes(69, r_(), .6, .5)), .6 * nrm(G.puff(r_(), .8, .2)), .5 * pzz(57)), SH[2], .28, 0, "close: hmm?: dimm")
for k, f in enumerate(H["noIdea"]["fallenAway"]):
    if not taken(f, .6): S(add(nrm(I.felt((57, 54, 50, 52)[k % 4], r_(), .4)), .7 * nrm(lp(G.tock(r_(), 420, .08), 1500)), .5 * THUMP(170, 84, .12, .03)), f, .24, px(f"num{k}", f), f"the {'8:43'[k]} is gone: pof")
for k, f in enumerate((H["noIdea"]["eyesLeft"], H["noIdea"]["eyesRight"])): S(add(pip(1250 + 250 * k), .8 * pzz((71, 68)[k], .2)), f, .26, float(np.clip(XB(f) + (-.3, .3)[k], -.8, .8)), ("his eyes look left: plip", "... right: plup")[k])
# ---- THE BOARD
S(add(nrm(I.pizz(45, r_(), .4)), .6 * nrm(G.puff(r_(), .7, .22)), .5 * nrm(I.woodblock(72, r_()))), SH[3], .30, 0, "wide: under the giant board: domp")
for k, f in enumerate(H["board"]["eyesSearch"]):
    if not taken(f, .9): S(add(pip(1200 + 160 * k), .8 * pzz((64, 68, 71)[k % 3], .2)), f, .25, (.4, -.4, .4)[k % 3], "he searches everywhere: plip")
S(add(nrm(slide(66, 73, .14, .2)), .7 * pzz(62), .5 * nrm(G.flap(r_(), .09, 400, 2000))), B_["shrug"], .28, XB(B_["shrug"]), "he shrugs: muip")
for k, q in enumerate(H["board"].get("boardHops", [])):
    f, z = q if isinstance(q, list) else (q, None); S(add(nrm(G.hopper(r_(), 54 + 3 * k, 9, .26)), .5 * pzz(57 + 5 * k, .2)), f, .32, 0, f"the board itself hops: HERE!: doing {k + 1}")
    if z is not None: S(add(nrm(I.woodbox((57, 62)[k % 2], r_(), .3)), .8 * THUMP(150, 62, .2, .05), .4 * tok(-4)), z, .38, 0, f"... and lands: domp {k + 1}")
# ---- AGAIN!
S(add(tok(-3), .7 * pzz(54), .4 * flp()), SH[4], .26, 0, "so: tok") if not taken(SH[4], .5) else None
S(add(nrm(G.hopper(r_(), 57, 12, .34)), .5 * THUMP(150, 72, .16, .04), .4 * nrm(G.puff(r_(), .8, .12))), B_["hopUp"], .42, XP(B_["hopUp"]), "PHONE bursts out: DOING, lower, shorter")
f = B_["pulse2"]; S(add(nrm(I.toypiano(M8 - 12, r_(), .25)), .8 * nrm(I.woodblock(74, r_())), .6 * nrm(G.switch(r_(), .9))), f, .32, XP(f), "eight! forty! three!: tack")
for k, f in enumerate(H["again"]["footTaps"]): S(add(THUMP(185, 92, .09, .02), .9 * nrm(G.block(r_(), 4 + k)), .5 * tok(9)), f, .42, XP(f), f"his foot taps: tap {k + 1}")
f = B_["eyeRoll"]; S(add(nrm(slide(69, 62, .2, .2)), .6 * pip(1100)), f, .24, XP(f), "he rolls his eyes: iuup")
# ---- NOW THE WEIRD PART
S(add(nrm(I.felt(38, r_(), .7)), .6 * nrm(I.gbell(69, r_(), .8)), .5 * THUMP(130, 52, .3, .08)), SH[5], .36, 0, "NOW THE WEIRD PART: domm-ling"); woosh(B_["shade"] + 1, SH[5], B_["shadeDone"], .22, 1000, 220, .2, "the shadow slides over everything: fffuuu"); S(add(nrm(I.vibes(62, r_(), .8, .6)), .5 * nrm(slide(74, 62, .4, .12)), .4 * nrm(I.felt(45, r_(), .5))), B_["shade"], .26, 0, "the light goes blue: duuu")
S(add(.6 * nrm(I.taiko(r_(), 36, .8, .2)), .9 * nrm(I.felt(45, r_(), .5)), .6 * nrm(slide(69, 45, .4, .15))), B_["dive"], .26, XB(B_["dive"]), "into his head: dommm-uuu")
# ---- BEHIND HIS EYES
S(add(nrm(slide(74, 86, .12, .1)), .8 * nrm(I.felt(45, r_(), .5)), .5 * nrm(I.gbell(76, r_(), .7))), SH[6], .28, 0, "behind his eyes: a bright hall: ling"); f = B_["parcelIn"]; S(nrm(slide(93, 69, F(PARCEL - f) * .94, .2, 1.4)) * np.linspace(.5, 1, ns(F(PARCEL - f) * .94)), f, .22, .3, "the golden parcel flies in: fiuuuu", "start")
for k, f in enumerate(H["hall"]["helpersHop"]): S(add(pzz((85, 88)[k % 2], .2), .6 * nrm(I.xylo((85, 88)[k % 2], r_(), .2)), .6 * nrm(G.jelly(r_(), (81, 83)[k % 2], .2, 1.5, 10)), .5 * tok(8)), f, .42, (-.6, .6)[k % 2], f"helper {k + 1} hops: plup")
for k, f in enumerate(H["hall"]["hornSwells"]):
    if not taken(f, .5): S(add(nrm(I.timp((45, 42, 40)[k % 3], r_(), .3)), .7 * nrm(I.march_snare(r_())), .6 * nrm(I.toybrass((M8, M4, M3)[k % 3] - 12, r_(), .2)), .4 * nrm(I.gbell((M8, M4, M3)[k % 3], r_(), .4))), f, .46, (-.4, .4)[k % 2], f"the horns swell: {'843'[k % 3]}")
f = B_["breath"]; S(add(nrm(G.rub(r_(), .16, 900, 3000)), .4 * tok(6)), f, .22, -.3, "they polish it: wipp", "start") if not taken(f, .5) else None
f = B_["gleam"]; S(nrm(bells((81, 85, 88, 93, 97), .045, .5)), f + 1, .28, 0, "the gleam runs over the gold: tililili", "start"); f = B_["gleamEnd"]; S(nrm(ting(100, .5)), f, .22, .3, "... ting") if not taken(f, .5) else None
# ---- IT ARRIVES AT THE DESK
S(add(nrm(I.timp(45, r_(), .4)), .7 * nrm(G.puff(r_(), .7, .2)), .5 * nrm(I.woodbox(57, r_(), .3))), SH[8], .34, 0, "the wombat's office: bomm"); S(nrm(G.carpetroll(r_(), F(B_["arrive"] - SH[8]) * .82)), SH[8] + 1, .28, -.4, "the red carpet rolls out: flop-flop-flopflop", "start"); f = B_["chew1"]; S(add(pip(1000), .8 * nrm(I.oom(38, r_(), .2))), f, .28, XW(f), "the wombat blinks: tk ... oom")
S(add(nrm(G.hatch(r_(), 1.25)), .6 * nrm(G.creak(r_(), .12, .9, (24, 36)))), H["trash"]["flapOpens"] - 1, .30, px("hatch", TIP), "the hatch opens: klapp"); f = B_["fall"]; S(add(nrm(slide(93, 45, F(TRASH - f) * .96, .20, 1.25)) * np.linspace(.55, 1, ns(F(TRASH - f) * .96)), .0 * tok()), f, .44, px("hatch", f), "... the long fall: fiuuuuuuuuu", "start")
S(add(nrm(I.pizz(50, r_(), .3)), .6 * nrm(G.puff(r_(), .8, .15))), SH[10], .28, 0, "the helpers have seen it: plomm"); f = B_["capSlip"]; S(add(nrm(slide(74, 66, .16, .2)), .7 * nrm(G.flap(r_(), .08, 600, 2200)), .4 * tok(2)), f, .26, .5, "a small cap slips: fiup")
f = B_["gulp"]; S(add(THUMP(120, 50, .2, .05), .4 * nrm(lp(G.crate(r_(), .8), 700))), f, .24, px("hatch", f), "... and it settles: dumm") if not taken(f, .5) else None
# ---- THE WOMBAT
S(add(nrm(I.oom(40, r_(), .3)), .7 * nrm(I.woodblock(72, r_())), .5 * pzz(52)), SH[11], .32, 0, "the wombat, close: oomp"); f = B_["capFall"]; S(nrm(slide(76, 67, .17, .2)), f, .24, XW(f), "the tiny cap slides: iuuu", "start"); S(add(tok(-2), .6 * nrm(G.flap(r_(), .06, 700, 2500))), H["wombat"]["capSlides"][1], .24, XW(377), "... and hangs: tup"); f = H["wombat"]["capLands"]; S(add(nrm(G.block(r_(), 5)), .7 * pzz(69, .2)), f, .30, XW(f), "it lands where it was: tock"); f = H["wombat"]["blink"]; S(add(pip(1000), .6 * pzz(57, .2)), f, .22, XW(f), "it blinks: tk") if not taken(f, 1) else None
# ---- LATE? NO. BYE.
S(add(nrm(I.toybrass(69, r_(), .12)), .8 * nrm(I.timp(45, r_(), .3)), .5 * nrm(G.puff(r_(), .8, .15))), SH[12], .32, 0, "the next golden parcel: ta!"); f = B_["parcel2"]; S(add(nrm(G.block(r_(), -4)), .6 * THUMP(155, 66, .2, .045), .4 * nrm(I.gbell(69, r_(), .4))), f, .34, px("slot", f), "it stands: tomm")
S(add(nrm(G.block(r_(), 1)), .5 * flp()), SH[13], .24, 0, "close: tk") if not taken(SH[13], .5) else None; f = B_["dull"]; S(add(nrm(slide(76, 52, .36, .15, 1.2)), .4 * nrm(I.vibes(64, r_(), .5, .8))), f, .28, px("slot", f), "its light goes out: duuuuh", "start"); f = H["no"]["glowGoesOut"][1]; S(add(nrm(I.felt(40, r_(), .4)), .5 * tok(-7)), f, .22, px("slot", f), "... dark: dum")
S(add(nrm(I.toybrass(M8, r_(), .10)), .6 * nrm(I.march_snare(r_())), .8 * nrm(G.puff(r_(), .8, .12))), SH[14], .32, 0, "a whole line of them: ta!") if not taken(SH[14], .5) else None
for k, f in enumerate(H["bye"]["queueBumps"]): S(add(nrm(G.block(r_(), (0, 2, 4, 7)[k % 4])), .7 * mar((69, 73, 76, 81)[k % 4]), .4 * THUMP(170, 80, .12, .03)), f, .32, (-.1, -.35, -.6, -.8)[k % 4], f"the line bumps together: tok {k + 1}")
f = B_["yawn"]; S(add(nrm(I.oom(40, r_(), .4)), .7 * nrm(I.sagpluck(52, r_(), .5, 9, .2))), f, .28, XW(f), "next: the wombat is bored: ooom") if not taken(f, .5) else None; f = H["bye"]["wombatYawns"][1]; S(add(tok(-4), .6 * pzz(45)), f, .22, XW(f), "tup") if not taken(f, 1) else None
# ---- THE LABORATORY
S(add(pzz(69, .4), .8 * pzz(76, .4), .5 * nrm(ting(93, .5)), .5 * nrm(G.block(r_(), 3))), SH[15], .36, 0, "the laboratory: ping, neat and dry"); f = B_["scan"]; S(add(pip(1500), .8 * pzz(73, .2)), f, .24, 0, "she looks at each: tk") if not taken(f, .6) else None
S(add(nrm(I.toypiano(76, r_(), .35)), .7 * nrm(G.block(r_(), 5)), .5 * flp()), SH[16], .32, 0, "a LETTER: plink"); f = B_["kOut"]; S(add(nrm(slide(74, 86, F(KIN - f) * .9, .15)), .4 * nrm(G.puff(r_(), 1.1, .15))), f, .26, px("k", f), "the K flies over: juuiip", "start"); f = B_["beam"]; S(nrm(bells((85, 88, 93), .035, .5)), f, .26, px("k", f), "she beams: tililing", "start") if not taken(f, .5) else None
S(add(pzz(57, .3), .7 * nrm(G.block(r_(), -1)), .4 * nrm(I.vibes(69, r_(), .4, .5))), SH[17], .30, 0, "right after: plomm"); f = B_["lean"]; S(add(nrm(slide(62, 69, .2, .18)), .6 * pzz(64, .2)), f, .26, px("sci", f), "well?: the scientist leans in: nnng?"); f = B_["sciStop"]; S(add(tok(0), .6 * pzz(59, .2)), f, .24, px("sci", f), "he stands: tup") if not taken(f, 1) else None
S(add(nrm(I.vibes(69, r_(), .5, .6)), .7 * pzz(63, .3), .4 * nrm(G.puff(r_(), .8, .2))), SH[18], .30, 0, "her face, close: dumm"); f = H["after"]["faceEmpties"]; S(add(nrm(slide(73, 64, .22, .18)), .5 * pip(1100)), f, .26, 0, "it goes empty: iuuu")
LM = (81, 70, 77, 66)
f = B_["sciIn"]; S(add(nrm(slide(57, 66, .24, .2)), .7 * pzz(66, .2), .4 * tok(1)), f, .28, px("sci", f), "the scientist comes up beside her: duiip") if not taken(f, .5) else None
for k, f in enumerate(H["after"]["lettersPop"]): S(add(nrm(I.vibes(LM[k % 4], r_(), .4, .4)), .8 * mar(LM[k % 4]), .5 * nrm(G.tile(r_(), LM[k % 4], .4))), f, .32, px(f"let{k}", f + 1), f"a letter pops up: {'AKRM'[k % 4]}: plop, no order")
S(add(pzz(52, .3), .7 * nrm(G.block(r_(), -3)), .4 * nrm(I.toypiano(68, r_(), .3))), SH[19], .30, 0, "WHICH letter?: tomm")
for k, f in enumerate(H["after"]["footTaps"]): S(add(THUMP(185, 92, .09, .02), .9 * nrm(G.block(r_(), 2)), .5 * tok(7)), f, .42, px("sci", f), f"he waits: tap {k + 1}") if not taken(f, .4) else None
for k, f in enumerate(H["after"]["lettersFall"]): S(add(SAG(LM[k % 4] - 5, .28, 9), .5 * nrm(I.vibes(LM[k % 4] - 5, r_(), .25, .7))), f, .20, px(f"let{k}", f), f"the {'AKRM'[k % 4]} drops: a forgotten note: diuu")
# ---- LAZY
S(add(nrm(I.felt(38, r_(), .7)), .6 * nrm(I.nylon(57, r_(), .5)), .4 * nrm(G.puff(r_(), .6, .3))), SH[20], .30, 0, "the wombat has laid its head down: dommm"); f = B_["helpersPeek"]
for k in (0, 1): S(add(pzz((69, 73)[k], .2), .6 * tok(3 + k)), f + 3 * k, .26, px(f"eyer{k}", f + 3 * k), "a helper peeks round: plip")
S(add(tok(-5), .6 * nrm(I.felt(45, r_(), .4))), SH[21], .24, 0, "closer: tup"); f = B_["eyeOpen"]; S(add(nrm(G.spring(r_(), 74, .12, 5)), .7 * pip(1000), .5 * pzz(69, .2)), f, .28, XW(f), "ONE eye opens: dwip"); f = B_["eyeShut"]; S(add(nrm(G.block(r_(), -2)), .7 * nrm(I.felt(45, r_(), .4)), .4 * pip(900)), f, .28, XW(f), "... and shuts: tupp")
# ---- HAS THIS HAPPENED TO YOU?
S(add(nrm(I.nylon(69, r_(), .4)), .7 * nrm(I.gbell(81, r_(), .6)), .5 * tok(0)), SH[22], .30, 0, "the terminal again: ding"); f = B_["turn"]; S(add(flp(.08, 500, 2300), .9 * pzz(66, .2), .7 * tok(2)), f, .30, -.5, "one looks round: fup"); S(add(flp(.08, 500, 2300), .9 * pzz(71, .2), .7 * tok(5)), H["ending"]["passengersTurn"][1], .30, .5, "... and another: fup")
f = C["bubWin"][0]; S(add(nrm(I.woodblock(74, r_())), .7 * pzz(78)), f, .30, 0, "the bubble opens: plip"); f = B_["bubble"]; S(add(mar(85), .5 * tok(6)), f, .22, 0, "it nods: tik") if not taken(f, .5) else None
f = B_["puff"]; S(add(nrm(slide(57, 69, .2, .25)), .7 * nrm(I.mutebrass(69, r_(), .12)), .5 * nrm(I.sbass(45, r_(), .2))), f, .30, XB(f), "he swells with pride: nnnng!"); S(add(nrm(I.woodbox(57, r_(), .4)), .7 * THUMP(150, 62, .2, .05), .5 * flp()), SH[23], .32, 0, "THEY ALL look at him: domp")
f = C["tellWin"][0]; S(add(mar(81), .5 * tok(9)), f + 1, .26, .2, "TELL ME pops up"); f = H["ending"]["questionPops"]; S(add(nrm(G.spring(r_(), 71, .14, 8)), .7 * nrm(I.toypiano(83, r_(), .3))), f, .30, 0, "the question over their heads: dwip"); f = B_["leanAll"]; S(add(nrm(G.creak(r_(), .16, .9, (22, 34))), .8 * pzz(62, .3)), f, .28, 0, "they all lean in: krrk")
S(add(flp(.08, 500, 2600), .5 * tok(-2)), B_["labelsOff"], .22, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(add(tok(14), .8 * nrm(G.tick(r_(), 3400, .002))), f, .22, 0, "the chevron bounces")
# ---- THE LAST LAUGH: only the air of the hall ... and three empty knocks where the motif should be
S(add(tok(-5), .5 * flp(.06, 500, 2000)), SH[24], .22, 0, "back to him: tup ... and no music"); f = B_["inhale"]; S(nrm(G.flap(r_(), .07, 700, 2600)), f, .10, XB(f), "a proud tug at the jacket: fp")
for k, f in enumerate((NOTHING, PEEK, SIGH)): S(nrm(G.knock(r_(), (1.0, .96, .92)[k])), f, (.42, .38, .34)[k], .12, f"empty knock {k + 1}: tok (no {('EIGHT', 'FOUR', 'THREE')[k]} there)")
S(add(nrm(G.creak(r_(), .13, .9, (26, 38))), .6 * tok(-1)), PEEK, .22, XP(PEEK), "the lid goes up a hand's width: krrk"); S(nrm(G.valve(r_())), SIGH, .34, XP(SIGH), "PHONE sighs like an air valve: tk-pssssss", "start")
f = B_["crouch2"]; S(add(nrm(G.creak(r_(), .08, 1.2, (30, 40))), .5 * tok(0)), f, .24, XP(f), "he crouches: krk"); f = B_["hopOff"]; S(add(nrm(slide(54, 66, F(TOTAL - f) * .9, .22, 1.4)) * np.linspace(.3, 1, ns(F(TOTAL - f) * .9)), .25 * tok(1)), f, .26, XP(f), "... and off: nnnng (the boing is frame 0)", "start")
# ---- people hop and land, heads turn, eyes blink
for h in sorted(C["hops"], key=lambda q: q["f"]):
    f, z, w = h["f"] % TOTAL, h["f"] + h["n"], h["w"]
    if not taken(f, 1.0): S(add(pzz(69, .2), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .24, px(w, f), f"{w} hops")
    if z < TOTAL and cut_(f + 1.5) == cut_(z) and not taken(z): S(add(THUMP(170, 75, .2, .04), .6 * nrm(G.tock(r_(), 380)), .5 * nrm(I.woodblock(74, r_()))), z, .28 + .8 * h["h"], px(w, z), f"{w} lands")
HEADS = MV["heads"]
for q in HEADS:
    f, w = q["f"], q["who"]
    if not taken(f, 1.01): S(add(nrm(G.flap(r_(), .07, 500, 2200)), .4 * nrm(lp(G.tock(r_(), 300, .06), 900)), .6 * tok(5), .5 * nrm(G.tick(r_(), 4600, .002))), f, .30, float(np.clip(px(w, f) + .3 * q["to"], -.8, .8)), f"{w} looks " + ("left" if q["to"] < 0 else "right"))
for q in MV["blinks"]:                                # ordinary blinks are heard only when nothing else is
    f = q["f"]
    if not taken(f, 5.5) and not any(0 <= f - c <= 4 for c in CUTS) and f < LAST: S(add(pip(1500), .6 * nrm(G.tick(r_(), 4800, .002))), f, .15, px(q["who"], f), f"{q['who']} blinks: tk")
# ---- every other named frame of the picture (a new beat, a moved one): a small dry sound, so that nothing visible is ever silent
def flat_(q): return [y for x in (q.values() if isinstance(q, dict) else q) for y in flat_(x)] if isinstance(q, (dict, list)) else [q] if isinstance(q, (int, float)) else []
UNSEEN = {"parcelsTip", "breathPeriod", "drops", "endF", "end", "planeRolls", "sunComesBack"}      # (parcels that tip before the cut to them; lengths; the plane and the sun at the end have their own hum and air, see below)
NAMEDF = {(k_ + " " + n_, f) for k_ in GROUPS for n_, q in C[k_].items() for f in flat_(q) if f != TOTAL and n_ not in UNSEEN} | {("beat " + k_, f) for k_ in BT if k_ not in UNSEEN | {"sunBack", "roll", "plates", "tap", "capUp"} for f in flat_(BT[k_])}
for n_, f in sorted(NAMEDF, key=lambda q: q[1]):
    if not taken(f, 1.0): MISS.append((n_, f)); S(add(tok(2), .6 * pzz((62, 66, 69)[int(f) % 3], .2)), f, .20, 0, "small: " + n_)
# ---- soft air on the cuts that have no sound of their own
own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in CUTS:
    if min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .16, 900, 4600, (-1) ** nc * .3, f"cut {a}"); nc += 1

# ============================ AMBIENCE: THE AIR OF THE GREAT HALL, THE PLANE, THE ROOMS ============================
sm = lambda x, s=.05: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL + 1), np.append(x, x[0])), ns(s), mode="wrap"); fnum = np.arange(TOTAL)
def noise2(slope, lo, hi, lev): q_ = rng(int(lo * 7 + hi)); x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, q_, slope), colored(N, q_, slope)])); return x * lev / x.std()
gust = lambda k, q: .75 + .25 * np.sin(TAU * k * TIME * SR / N + q)      # (whole numbers of swells in the film: it closes over the loop)
ROOMTONE = noise2(1.2, 90, 1800, .0045)
isin = lambda *k_: np.array([1.0 if any(SH[i] <= f < SH.get(i + 1, TOTAL) for i in k_) else 0.0 for f in fnum])
TERM = (noise2(1.0, 140, 700, .0050) * gust(7, 0) + noise2(.8, 600, 2600, .0022) * gust(5, 2)) * sm(isin(1, 2, 3, 4, 5, 22, 23) + 1.5 * isin(24), .08)      # the air of a very big room, far ventilation: no people, no announcements
# THE PLANE: a deep soft hum, only whole steady tones that beat slowly, and wide low air: no whine, no siren, no roar; it comes and goes with its place in the window
PLX = np.array([np.nan if q is None else q for q in C["frames"]["planeX"]], float); on_ = ~np.isnan(PLX); near = np.where(on_, 1 / (1 + (np.nan_to_num(PLX, nan=99) / 5.5) ** 2), 0); SPD = np.array(C["frames"]["planeSpeed"])
HUMK = near * (.35 * isin(22, 23) + isin(5) * (.75 + 1.2 * np.minimum(SPD, .4)) + isin(24) * 1.5); HUMK = np.maximum(HUMK, 0)
tone_ = lambda f0, a, k, q: a * np.sin(TAU * round(f0 * N / SR) * SR / N * TIME + q) * (1 + .22 * np.sin(TAU * k * TIME * SR / N + 2 * q))
HUM1 = sum(tone_(f0, a, k, q) for f0, a, k, q in ((49, .8, 11, 0), (49.6, .5, 17, 1), (73.5, .9, 13, 2), (98, 1.0, 19, 3), (98.7, .6, 23, 4), (147, .55, 29, 5), (196, .28, 31, 1.5), (245, .10, 37, 2.5)))
ppan = np.clip(.9 * np.interp(fnum, fnum[on_], np.array([q if q is not None else 0 for q in XS["plane"]])[on_]), -.8, .8) if on_.any() else np.zeros(TOTAL); th_ = (np.interp(FR, fnum, ppan) + 1) * np.pi / 4
HUM = (HUM1 / HUM1.std() * .034 * np.stack([np.cos(th_), np.sin(th_)]) * np.sqrt(2) + noise2(1.4, 55, 420, .015)) * sm(HUMK, .30)
amb = ROOMTONE + TERM + HUM + noise2(1.0, 150, 900, .0035) * sm(isin(6, 7, 10)) + noise2(1.1, 110, 600, .0045) * sm(isin(8, 9, 11, 12, 13, 14, 20, 21)) + noise2(.8, 200, 1500, .0036) * sm(isin(15, 16, 17, 18, 19))

# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x) + 2.3]); return float(np.percentile(L, 80))      # (a phrase of one short word: rms of one channel -> the same scale)
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 11)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("TIME!", "NO", "AGAIN!", "PERFECTLY!", "TRASH!", "LATE?", "BYE!", "LETTER", "WHICH", "BROKEN...", "LAZY!")]] += 1.0; wr[0] += 3.2; wr[1] += 1.5; xs, ys = [], []      # (the first word is spoken into the hop)
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
q2 = np.array([loud(v1[ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH]); pg2 = np.clip(.95 * (np.median(q2) - q2), -3, 6.5); xs, ys = [], []      # (once more per phrase: what the word gains moved)
for (a_, b_e), g in zip(PH, pg2): xs += [words[a_]["s"] - .01, words[b_e]["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(.03)) / 20)
mu_ = next(w for w in words if w["w"] == "TRASH!"); v1 *= 10 ** (1.5 * ndimage.uniform_filter1d(((TIME > mu_["s"] - .01) & (TIME < mu_["e"])).astype(float), ns(.03)) / 20)      # (TRASH! is spoken into the biggest blow: a little louder than the rest)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0)
v0 = v; LV_ = np.zeros(N)                           # no shout is the loudest place of the film: where 0.4 s of the finished voice go over -13.6 LUFS they step back, slowly (measured after the limiter, a few rounds)
for _ in range(8):
    y_ = to_lufs(limiter(to_lufs(v0 * 10 ** (LV_ / 20), -16.0), -6.0, 0.003, 0.08, 0.003), -16.0); m_ = momentary(np.pad(y_, ((0, 0), (ns(.2), ns(.2)))), .01)[:int(N / SR * 100)]; kt_ = np.arange(int(N / SR * 1000)) / 1000; LV_ += .8 * np.interp(TIME, kt_, ndimage.gaussian_filter1d(ndimage.minimum_filter1d(np.interp(kt_, np.arange(len(m_)) * .01, np.minimum(0, -13.6 - m_)), 100), 60))      # (worked out 1000 times a second: quick)
   
v = to_lufs(v0 * 10 ** (LV_ / 20), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 11.0, 11.4; HITS = list(BLOWS); HITW = {next(i for i, w in enumerate(words) if w["s"] - .1 <= F(f) <= w["e"]) for f in HITS if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big blow
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the music gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp((FR - f + TOTAL / 2) % TOTAL - TOTAL / 2, [-1.5, -.5, 3, 6], [0, -d, -d, 0]) for f, d in ((0, 1.5), (PARCEL, 3), (TRASH, 4), (NOST, 4), (BYE, 2))])      # the blow is the star: the music steps back for it
def musk():                                          # the music, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + np.interp(FR * 32, np.arange(len(e) * 8), ndimage.gaussian_filter1d(np.interp(np.arange(len(e) * 8) / 8, np.arange(len(e)), e, period=len(e)), .006 * 30 * 32, mode="wrap"), period=len(e) * 8)) / 20)
DRYK = envf([(0, 1.2), (SH[2], 1.2), (SH[3], 1.5), (SH[4], .9), (SH[5], 1.6), (SH[6] - .5, 2.0), (SH[8] - .5, 1.8), (SH[8], 1.0), (SH[10], 1.0), (SH[11], .5), (NOST - 1, .4), (NOST, .12), (NOST + 10, .3), (SH[14], .7), (SH[15], .5), (SH[17], .8), (SH[18], 1.3), (SH[20], 1.0), (SH[22], 1.2), (LAST, 1.1), (TOTAL, 1.2)])      # the terminal and the golden hall are wide; the office is close, the stamp bone dry
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * DRYK * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (85 ms), the ringing after it makes room
for f in HITS: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16] if f != PARCEL else [-.03, -.008, .090, .13], [0, 14, 14, 0] if f == PARCEL else [0, 7, 7, 0]))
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
want = np.full(len(words), MARGIN); KEYF = [1, PARCEL, FANF, FANF + 9, FANF + 18, KIN, LATEB, LAZY, B_["boardPulse"], B_["again"], FOUND]; want[[i for i, w in enumerate(words) if any(w["s"] <= F(f + 9) and w["e"] >= F(f) for f in KEYF)]] = 9.7; want[0] = FIRST_      # (the motif and its big moments may come a hair closer, never past the limit of 9)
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
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=3.0, aim=4.5, cap=8.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the music dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; BLOW = {max((k for k in range(len(SY)) if SY[k][0] == f and SY[k][1]), key=lambda k: SY[k][3]): d_ for f, d_ in BLOWS.items()}      # the big blows find their size too: so many dB over the median of the bed; the WHUMM is the biggest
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
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 7))      # (a deeper dip only when nothing else helps)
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
tmpw = os.path.join(OUT, "mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1369600 stereo", mx.shape == (2, N), mx.shape)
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
med = float(np.median(b3)); bl = {n_: top(b3, f) for n_, f in (("the golden parcel lands", PARCEL), ("TRASH", TRASH), ("NO", NOST), ("BYE", BYE))}
chk("big moments clearly bigger: every big blow >= 9 dB over the median of the bed", min(bl.values()) >= med + 9, f"median {med:.1f} dB; " + ", ".join(f"{k_} {q:.1f}" for k_, q in bl.items()) + f"; (hop {top(b3, 1):.1f}, lid {top(b3, LIDSHUT):.1f}, lid again {top(b3, LIDBANG):.1f}, fanfare {top(b3, FANF):.1f}, LATE? {top(b3, LATEB):.1f}, K {top(b3, KIN):.1f}, BROKEN {top(b3, BROKEN):.1f}, LAZY {top(b3, LAZY):.1f})")
t3 = np.argsort(-b3)[:12]; chk("the loudest places of the bed are big moments (nothing small sticks out)", all(isbig(t_) for t_ in t3), f"frames {sorted(t3.tolist())}")
chk("the WHUMM in the trash is the biggest blow of the film (bed, >= .8 dB over all others)", bl["TRASH"] >= max(q for k_, q in bl.items() if k_ != "TRASH") + .8 and int(np.argmax(b3)) in range(TRASH - 2, TRASH + 5), f"{bl['TRASH']:.1f} dB, loudest place of the bed: frame {int(np.argmax(b3))}")
def domf(x, a_, L, lo=60, hi=6000): s_ = x[ns(F(a_)):ns(F(a_)) + ns(L)]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 16)); f_ = np.fft.rfftfreq(1 << 16, 1 / SR); z[(f_ < lo) | (f_ > hi)] = 0; return float(f_[int(z.argmax())])
name_ = lambda t_: [s_ for s_ in SY if t_ in s_[1]]
def share_db(x, lo, hi): z = np.abs(np.fft.rfft(np.pad(x, (0, SR // 4)))) ** 2; f_ = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR); return float(10 * np.log10(z[(f_ >= lo) & (f_ < hi)].sum() / z.sum() + EPS))
low_db = lambda x, fc: share_db(x, 0, fc); len90 = lambda x: float(np.searchsorted(np.cumsum(x ** 2) / np.sum(x ** 2), .9)) / SR
def flux(x): f_, _, Z_ = signal.stft(x.mean(0), SR, nperseg=1024, noverlap=1024 - 240); q = np.log1p(200 * np.abs(Z_)); return np.maximum(np.diff(q, axis=1), 0).sum(0)      # how much starts, 200 times a second
def attacks(n_, a_, b_e, top_=0): e = ndimage.gaussian_filter1d(flux(SC[n_][:, ns(F(a_)):ns(F(b_e))]), 1.5); k = signal.find_peaks(e, height=.25 * (top_ or e.max()), prominence=.08 * (top_ or e.max()), distance=8)[0]; return len(k) / F(b_e - a_), e.max()      # attacks a second (against the same measure), the strongest
# --- WHERE IT SOUNDS
wrong_, n_lr = [], 0
PLACES = (("PHONE hops up", "phone"), ("PHONE lands", "phone"), ("the lid", "phone"), ("the 8 lets", "num0"), ("the : lets", "num1"), ("the 4 lets", "num2"), ("the 3 lets", "num3"), ("he lands, annoyed", "phone"), ("his foot taps", "phone"), ("stands still in front", "plane"), ("a paw on", "wombat"), ("wombat blinks", "wombat"), ("tiny cap", "wombat"), ("hatch falls", "hatch"), ("golden parcel 1", "hatch"), ("BYE!", "hatch"), ("LATE?: the little", "sign"), ("it stands: tomm", "slot"), ("plate 1", "plate0"), ("plate 2", "plate1"), ("plate 4", "plate3"), ("the K stands", "k"), ("he waits", "sci"), ("the scientist leans", "sci"), ("ONE eye", "wombat"), ("PHONE sighs", "phone"))
for f, nm, x, gg, p, how in SY:
    w = next((w for t_, w in PLACES if t_ in nm), None)
    if w is None: continue
    sx_ = XS[w][int(round(f)) % TOTAL]
    if sx_ is None or abs(sx_) < .1: continue
    n_lr += 1; m_ = pan(x[:4800], p); d_ = rms(m_[0]) - rms(m_[1])
    if d_ * -sx_ <= 0 or abs(d_) < 1: wrong_.append((nm, f, round(sx_, 2), round(d_, 1)))
chk(f"what is left in the picture sounds from the left, what is right from the right ({n_lr} sounds against their live screen x)", n_lr >= 18 and not wrong_, wrong_ or "all correct")
# --- MONO: a phone speaker plays left + right as one
mono = mx.mean(0); im = integrated(st(mono)) - integrated(mx); w_ = ns(.1); ml = np.array([rms(mono[k:k + w_]) - rms(mx[:, k:k + w_]) for k in range(0, N - w_, w_ // 2)]); chk("mono: nothing cancels (whole film <= 1.5 LU quieter, no 0.1 s more than 3.5 dB; one side alone = 3)", im > -1.5 and ml.min() > -3.5, f"{im:.2f} LU, worst 0.1 s {ml.min():.1f} dB at frame {int(np.argmin(ml)) * w_ / 2 / SPF:.0f}")
audm = audible(B, g, True); audm.sort(); chk("mono: every effect is still heard (>= 1.5 dB over everything else in one octave band)", audm[0][0] >= 1.5, [(a_[1], round(a_[2], 1), round(float(a_[0]), 1)) for a_ in audm[:5]]); vm = v.mean(0); bm = speech(np.stack([B.mean(0)] * 2)); rm_ = np.array([rms(vS[:, p:q]) - rms(bm[:, p:q]) for p, q in IW]); chk("mono: voice >= 9 dB over the bed in the speech band, every word", rm_.min() >= 9, f"worst {rm_.min():.1f}")
# --- THE ONE MOTIF: 8:43
def pc_db(x, m, w=.4): z = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 18)) ** 2; f_ = np.fft.rfftfreq(1 << 18, 1 / SR); q = (f_ > I.m2f(m - w)) & (f_ < I.m2f(m + w)); return float(10 * np.log10(z[q].max() + EPS))
def over(x, m): return pc_db(x, m) - max(pc_db(x, q, .3) for q in (m - 2, m - 1, m + 1, m + 2) if q % 12 not in {q_[1] % 12 for q_ in score.MOTIF})      # how far a note stands over the semitones beside it (dB); FOUR and THREE lie side by side: there the ones beyond them count
seg_ = lambda n_, a_, b_e: SC[n_][:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0); bseg = lambda a_, b_e: B[:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0)
MO, MAJ = score.MOTIF, (0, 2, 4, 5, 7, 9, 11, 12); deg = [MAJ.index(q[1] - (score.HOME - 12)) + 1 for q in MO]; chk("the motif says the time: its three notes are the 8th, the 4th and the 3rd of A major", deg == [8, 4, 3], f"{deg}, midi {[q[1] for q in MO]}")
wh_, wo_, wg_, wb_ = W_["hook"], W_["outro"], W_["again"], W_["board"]; hk_ = SC["hook"].mean(0); on0 = int(np.argmax(np.abs(hk_[:4800]) > .1 * np.abs(hk_[:4800]).max())); bo0 = name_("PHONE hops up")[0]; onb = int(np.argmax(np.abs(bo0[2]) > .1))
chk("THE LOOP ANSWERS THE JOKE: the motif starts exactly on frame 0 (music and boing both within 6 ms), its FOUR lands with PHONE, its THREE before the word TIME", wh_(0) == 0 and bo0[0] == 0 and on0 < ns(.006) and onb < ns(.006) and abs(wh_(MO[1][0]) - BT["land0"]) < .01 and wh_(1) < WF["time"], f"{1000 * on0 / SR:.1f} ms, {1000 * onb / SR:.1f} ms; frames {[round(wh_(q[0]), 1) for q in MO]}")
hs_ = C["hall"]["hornSwells"]; HZ = [*hs_, SH[8]]; WH = {"the hook": [(wh_(q), min(wh_(q) + 5.5, wh_(q + d) + 2), m) for q, m, d in MO], "the board": [(wb_(q), wb_(q + d), m) for q, m, d in MO], "the procession": [(HZ[k], HZ[k + 1], MO[k % 3][1]) for k in range(len(hs_))], "everybody asks": [(wo_(q), wo_(q) + 6, m) for q, m, d in MO]}
ho = {k_: [over(bseg(a_, b_e), m) for a_, b_e, m in q] for k_, q in WH.items()}; chk("... and it is really heard in the finished bed, under voice and effects: at the hop, on the giant board, twice in the procession, at the end (each note >= 3 dB over the semitones beside it)", min(min(q) for q in ho.values()) >= 3, {k_: np.round(q).tolist() for k_, q in ho.items()})
l1, l2 = (wh_(1) - wh_(0)), (wg_(1) - wg_(0)); gx = [domf(seg_("again", wg_(q), wg_(q) + 3.2), 0, .1, I.m2f(m - 4.5), I.m2f(m + 4.5)) for q, m in ((0, M8 - 12), (2 / 3, M4 - 12), (1, M3 - 12))]; cc = [1200 * np.log2(a_ / I.m2f(m)) for a_, m in zip(gx, (M8 - 12, M4 - 12, M3 - 12))]; chk("the second time PHONE plays it shorter (< .6 of the time) and grumpier: an octave lower (measured, within 60 cents) and duller", l2 < .6 * l1 and max(np.abs(cc)) < 60 and cenf(SC["again"], wg_(0), wg_(1) + 3) < cenf(SC["hook"], 0, 16), f"{l1:.1f} -> {l2:.1f} frames; {np.round(gx).tolist()} Hz; middle frequency {cenf(SC['hook'], 0, 16):.0f} -> {cenf(SC['again'], wg_(0), wg_(1) + 3):.0f} Hz")
def fall_(x, lo=60, hi=3000): L_ = len(x) / SR * FPS; return [domf(np.pad(x, (0, SR)), k * L_, .07, lo, hi) for k in (.04, .35, .65)]
fo_ = [fall_(s_[2]) for s_ in SY if "a forgotten note" in s_[1]]; chk("it dissolves: every number and every letter that lets go is a note that sinks (measured), and the numbers go in the wrong order", len(fo_) == 8 and all(q[0] > q[1] > q[2] for q in fo_) and [ch for _, ch in sorted(zip(C["noIdea"]["letGo"], range(4)))] != [0, 1, 2, 3], [np.round(q).tolist() for q in fo_])
bx = [rms(SC["hook"][:, ns(F(LIDSHUT - 12)):ns(F(LIDSHUT))]), rms(SC["box"][:, ns(F(LIDSHUT + 2)):ns(F(SH[2] - 1))])]; chk("lid shut: the band plays on inside the box: >= 8 dB softer, nothing bright left (over 1 kHz < -20 dB)", bx[1] < bx[0] - 8 and share_db(SC["box"].mean(0)[ns(F(LIDSHUT)):ns(F(SH[2]))], 1000, 20000) < -20, f"{bx[0]:.1f} -> {bx[1]:.1f} dB, {share_db(SC['box'].mean(0)[ns(F(LIDSHUT)):ns(F(SH[2]))], 1000, 20000):.0f} dB")
# --- the scenes
fine_ = lambda x, a_, b_e: rms(x[:, ns(F(a_)):ns(F(b_e))]); fl_ = lambda n_, a_, b_e: float(flux(SC[n_][:, ns(F(a_)):ns(F(b_e))]).mean())
w0, w1_ = (share_db(SC["weird"][:, ns(F(a_)):ns(F(b_e))].mean(0), 800, 20000) for a_, b_e in ((SH[5], BT["shade"] + 2), (BT["dive"], SH[6]))); chk("NOW THE WEIRD PART: the music sinks into the blue shadow (what is over 800 Hz falls by >= 12 dB)", w1_ < w0 - 12, f"{w0:.1f} -> {w1_:.1f} dB")
hu = [fine_(HUM, PSTOP - 6, PSTOP + 6), fine_(HUM, LAST + 6, LAST + 22), fine_(HUM, 60, 180)]; hs2 = HUM.mean(0)[ns(F(LAST)):ns(F(LAST + 28))]; e_ = ndimage.uniform_filter1d(hs2 ** 2, ns(.05)); chk("the plane: a deep soft hum (what is over 420 Hz < -14 dB), only when it is there, loudest when it rolls past at the end, no throbbing and no siren (its level within 10 dB while it passes, steady tones)", share_db(hs2, 420, 20000) < -14 and hu[1] > hu[0] - 1.5 and hu[2] < hu[1] - 40 and 10 * np.log10(e_[ns(.15):-ns(.15)].max() / e_[ns(.15):-ns(.15)].min()) < 10, f"{share_db(hs2, 420, 20000):.0f} dB; rolls in {hu[0]:.1f}, last laugh {hu[1]:.1f}, without it {max(hu[2], -120):.0f} dB; swings by {10 * np.log10(e_[ns(.15):-ns(.15)].max() / e_[ns(.15):-ns(.15)].min()):.1f} dB")
def parts(n_, a_, b_e): s_ = SC[n_].mean(0)[ns(F(a_)):ns(F(b_e))]; z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); f_ = np.fft.rfftfreq(1 << 17, 1 / SR); lv_ = np.array([z[(f_ > I.m2f(m - .3)) & (f_ < I.m2f(m + .3))].max() for m in range(31, 105)]); return int((lv_ > lv_.max() * 10 ** (-30 / 20)).sum())
def chroma(n_, a_, b_e, lo=100): s_ = seg_(n_, a_, b_e); X = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 18)) ** 2; fq = np.fft.rfftfreq(1 << 18, 1 / SR); q_ = (fq > lo) & (fq < 1500); cv_ = np.zeros(12); np.add.at(cv_, np.round(12 * np.log2(fq[q_] / 440) + 69).astype(int) % 12, X[q_]); return cv_ / cv_.sum()
pm = parts("march", hs_[-1], SH[8] - 1); chk("the procession is grand: louder than the hook, >= 15 sounding notes in its last chord", fine_(SC["march"], FANF, SH[8]) > fine_(SC["hook"], 0, LIDSHUT) and pm >= 15, f"{fine_(SC['hook'], 0, LIDSHUT):.1f} -> {fine_(SC['march'], FANF, SH[8]):.1f} dB, {pm} notes")
c0, c1 = fine_(tot, TIP - 3, TIP), fine_(tot, TIP + 1, BT["fall"] - .5); n0, n1 = fine_(tot, NOST - 3.5, NOST - .5), fine_(tot, NOST + .5, BT["dull"] - .2); chk("cut off dead: the music is gone within a frame of the button and of the stamp (>= 25 dB down)", c1 < c0 - 25 and n1 < n0 - 25, f"button {c0:.0f} -> {c1:.0f} dB, NO {n0:.0f} -> {n1:.0f} dB")
st_ = name_("ONE DRY WOODEN STAMP")[0][2]; chk("NO = one dry wooden stamp: short (90 % within .1 s), a soft edge (over 2.5 kHz < -14 dB), one blow only", len90(st_) < .1 and share_db(st_, 2500, 20000) < -14 and np.abs(st_[ns(.12):]).max() < .1, f"{1000 * len90(st_):.0f} ms, {share_db(st_, 2500, 20000):.0f} dB")
sl_ = fall_(name_("... the long fall")[0][2]); fb = [cenf(SC["fall"], BT["fall"] + (TRASH - BT["fall"]) * k, BT["fall"] + (TRASH - BT["fall"]) * (k + .3)) for k in (0, .35, .65)]; wu = name_("TRASH!: WHUMM")[0][2]
chk("TRASH: a long slide and the whole golden chord fall (measured) into a deep soft WHUMM (> -1.5 dB of it under 250 Hz, over 1.2 kHz < -22 dB, 90 % of it takes > .25 s), then dust", sl_[0] > sl_[1] > sl_[2] and fb[0] > fb[1] > fb[2] and low_db(wu, 250) > -1.5 and share_db(wu, 1200, 20000) < -22 and len90(wu) > .25, f"slide {np.round(sl_).tolist()} Hz, chord {np.round(fb).tolist()} Hz; {low_db(wu, 250):.1f} dB, {share_db(wu, 1200, 20000):.0f} dB, {len90(wu):.2f} s")
fd = [TRASH - FANF, NOST - SH[12], BYE - SH[14]]; chk("faster and faster: fanfare to trash, trumpet to stamp, then three parcels in one breath", fd[0] > 1.8 * fd[1] > 3 * fd[2] and [s_[0] for s_ in name_("ta-tok-whumm")] == sorted(s_[0] for s_ in name_("ta-tok-whumm")), f"{fd} frames")
be_ = name_("little desk bell")[0][2]; chk("LATE? = one single stroke on a small desk bell (no second stroke, no melody)", sum(1 for k in range(ns(.05), len(be_) - ns(.02), ns(.01)) if np.abs(be_[k:k + ns(.01)]).max() > 1.3 * np.abs(be_[k - ns(.02):k]).max()) == 0, f"{domf(np.pad(be_, (0, SR)), .3, .3):.0f} Hz")
kf = [domf(np.pad(name_(t_)[0][2], (0, SR)), .5, .4, 400, 1200) for t_ in ("FOUND", "the K stands")]; chk("the letter is found: the FIRST note of the motif, bright (A5, 880 Hz, within 15 cents, twice)", max(abs(1200 * np.log2(q / I.m2f(M8))) for q in kf) < 15, f"{np.round(kf, 1).tolist()} Hz")
hb = chroma("blank", BT["blank"] + 6, SH[18] - 1); chk("the empty screen: airy and unfinished: no third in the air (C or C sharp < 3 %), at least 4 dB softer than the K before it", hb[0] + hb[1] < .03 and fine_(tot, BT["blank"] + 5, SH[18]) < fine_(tot, KIN, SH[17]) - 4, f"thirds {100 * (hb[0] + hb[1]):.1f} %; {fine_(tot, KIN, SH[17]):.1f} -> {fine_(tot, BT['blank'] + 5, SH[18]):.1f} dB")
aw, am_ = attacks("ask", SH[22] + 2, SH[23]); as_ = attacks("slump", LAZY + 1, SH[22] - 1, am_)[0]; sp = [cenf(SC["slump"], LAZY + a_, LAZY + a_ + 4) for a_ in (0, 5, 9)]; chk("LAZY!: the bossa slumps down (middle frequency falls) into a hammock (its attacks fall to less than 60 %)", sp[0] > sp[1] > sp[2] and as_ < .6 * aw, f"{np.round(sp).tolist()} Hz; {aw:.1f} -> {as_:.1f} a second")
# --- THE LAST LAUGH
hm = fine_(tot, LAST + 1, TOTAL - .2); air = np.array([fine_(b1, f, f + 2) for f in np.arange(LAST + 1, TOTAL - 7, .5)]); quiet = fine_(b1, NOTHING - 4, NOTHING - .5); chk("THE LAST LAUGH: no music at all (< -60 dB), only the air of the hall and the plane: calm, but not a hole (all of it > -46 dB, the breath before the first knock between -44 and -24)", hm < -60 and air.min() > -46 and -44 < quiet < -24, f"music {max(hm, -120):.0f} dB; quietest air {air.min():.1f}, before the first knock {quiet:.1f} dB")
kn_ = sorted(s_[0] for s_ in name_("empty knock")); kr = (kn_[1] - kn_[0]) / (kn_[2] - kn_[0]); kx = max(share_db(G.knock(rng(70 + k), q), I.m2f(72.5), I.m2f(81.5)) for k, q in enumerate((1.0, .96, .92))); chk("three empty mallet knocks exactly where the motif is due, in its rhythm (long, short: the same share +- .1), with no note in them (90 % within .06 s)", len(kn_) == 3 and abs(kr - (wh_(2 / 3) / wh_(1))) < (.2 if JIT else .1) and len90(G.knock(rng(3))) < .06, f"frames {kn_}, {kr:.2f} against {wh_(2 / 3) / wh_(1):.2f}; {1000 * len90(G.knock(rng(3))):.0f} ms")
va = G.valve(rng(8)); X_ = np.abs(np.fft.rfft(va[ns(.03):ns(.33)])) ** 2; f_ = np.fft.rfftfreq(ns(.3), 1 / SR); q_ = np.convolve(X_, np.ones(60) / 60, "same")[(f_ > 2300) & (f_ < 7000)]; ce_ = [cenf(st(va), a_, a_ + 2.5) for a_ in (.6, 4, 8)]; chk("the sigh is an air valve, not a breath and not a voice: nothing under 1.5 kHz (< -25 dB), no tone in it (flat within 9 dB), it never opens or closes (its middle stays within 12 %)", low_db(va, 1500) < -25 and 10 * np.log10(q_.max() / np.median(q_)) < 9 and max(ce_) / min(ce_) < 1.12, f"{low_db(va, 1500):.0f} dB, {10 * np.log10(q_.max() / np.median(q_)):.1f} dB, {np.round(ce_).tolist()} Hz")
# --- NOTHING SOUNDS LIKE A SHOT, A WHIP, A WHISTLE, A BODY OR A VOICE
wood = {"lid": [G.lid(rng(900 + k), q) for k, q in enumerate((1, 1.12, 1.35))], "stamp": [G.stamp(rng(905))], "hatch": [G.hatch(rng(908 + k), q) for k, q in enumerate((.8, .95, 1.0))], "crate": [G.crate(rng(910 + k), q) for k, q in enumerate((.6, .7, .95))], "whumm": [G.whumm(rng(920))], "knock": [G.knock(rng(925))]}
sh_ = {k_: max(share_db(x, 2500, 20000) for x in q) for k_, q in wood.items()}; cr_ = [low_db(G.creak(rng(940), .2, .9, (24, 36)), 350)]; pf = [low_db(G.puff(rng(950 + k), q), 150) for k, q in enumerate((.6, .7, .8, .9))]; ru_ = [G.hopper(rng(5)), G.hopper(rng(6), 57, 12, .34), G.jelly(rng(7), 69, .3, 1.6, 9)]
def flat(x): X = np.convolve(np.abs(np.fft.rfft(x)) ** 2, np.ones(800) / 800, "same"); f_ = np.fft.rfftfreq(len(x), 1 / SR); s_ = 10 * np.log10(X[(f_ > 250) & (f_ < 2500)] + EPS); f_ = f_[(f_ > 250) & (f_ < 2500)]; return float((s_ - np.polyval(np.polyfit(np.log2(f_), s_, 3), np.log2(f_))).max())
wd = flat(TERM.mean(0)); bt = [share_db(x, 1200, 20000) for x in (G.whumm(rng(5)), I.warmpad(38, rng(5), .6), I.ubass(45, rng(5), .4), I.oom(38, rng(5), .3))]
chk("nothing like a shot, a whip or a body: wood has a soft edge (over 2.5 kHz < -14 dB), booms and basses have no buzz (over 1.2 kHz < -18 dB), creaks and puffs have no bass (< -20 dB), rubber is a clean round tone (over 3 kHz < -20 dB: nothing wet); the air of the hall has no whistling band (no peak > 4 dB over its smooth spectrum)", max(sh_.values()) < -14 and max(bt) < -18 and max(cr_) < -20 and max(pf) < -20 and max(share_db(x, 3000, 20000) for x in ru_) < -20 and wd < 4, f"{ {k_: round(q) for k_, q in sh_.items()} }; {max(bt):.0f}, {max(cr_):.0f}, {max(pf):.0f}, {max(share_db(x, 3000, 20000) for x in ru_):.0f} dB; air {wd:.1f} dB")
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
need = {("event " + q["id"], q["f"] % TOTAL) for q in EV} | {("cut", a) for a in CUTS} | {("chevron", f) for f in MV["bob"]} | {("hop", h["f"]) for h in C["hops"]} | {("landing", h["f"] + h["n"]) for h in C["hops"]} | {("head " + h["who"], h["f"]) for h in HEADS} | NAMEDF | {("bubble", C["bubWin"][0]), ("tell", C["tellWin"][0])}      # (every named frame of the picture)
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.minimum(np.abs(have - q[1]), TOTAL - np.abs(have - q[1])).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing"); print("events of the picture without a sound of their own (they got a small dry knock):", MISS or "none")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones, TV themes, start sounds and our last films (intervals in semitones, any key): longest shared run
KNOWN = {k_: np.diff([int(x) for x in s.split()]).tolist() for k_, s in KNOWN.items()}
IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
chr_ = max((max((next((q for q in range(len(iv) - i) if abs(iv[i + q]) != 1 or iv[i + q] != iv[i]), len(iv) - i) for i in range(len(iv))), default=0), nm) for nm, iv in zip(score.TUNES, IVS)); chk("no chromatic run in any tune (at most one semitone step in a row in one direction)", chr_[0] <= 1, chr_)
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("gains of some words:", {w["w"]: (round(float(a), 1), round(float(b), 1), round(c_, 2), w["e"]) for w, a, b, c_ in zip(words, rs, rf, WEND) if w["w"] in ("You", "NO", "TRASH!", "No?", "BYE!")}); print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, *BIG, *CUTS, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
