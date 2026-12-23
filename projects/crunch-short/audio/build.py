# Sound for "Crunch" (WHY LOUD CHIPS TASTE BETTER), Bean Stories: 852 frames @ 30 fps, 1363200 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voices, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py (THE CRUNCH), score.py (the music).
# Times come LIVE from the picture on every build: `node out/crunch/cues.mjs` (beats, events, cuts, crunches ...) + moves.mjs (hops, blinks, heads, chips, the chandelier ...) + voice/words.json.
# THE STORY IN SOUND
#   HOOK = the last applause dies, the house holds its breath ... CRUNCH: a dry brittle bite in front, a slab that splits behind it, a floor that jumps, the hall answers for two seconds; the chandelier tinkles for as long as it swings,
#   wood creaks, wigs land, the orchestra gasps (strings that jump up a fourth: instruments, not people). Tiptoe music. A second, bigger one.   THE SOFT CHIP = "flp", and the whole orchestra sags.
#   THE STUDY = one and the same bite (seed STUDY_SEED), heard three ways: dull at the table, dull in the headphones, and at "UP!" with its highs turned up.   FRESHER! = sparkle, with the bright bite inside.
#   THE BRAIN = the loudspeakers beat, the music thins out to nothing ... the bright crunch ... 10, 10, 10.
#   THE LAST LAUGH = no music, a little room tone, tiny glances; then the hedgehog's bite, THE BIGGEST CRUNCH OF THE FILM, and applause made of single claps + the final cadence, which run through the loop into frame 0.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it. The gains it found are kept in cache/gains.json: a rebuild starts from them.
# Everything is built on a CIRCULAR time line (851 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import hashlib, json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav,
                 shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
import instruments as I
import score
import sfx_gen as G
from sfx_gen import nrm, add, at, bloop, slide, squeak

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/crunch-short/audio"); CACHE = os.path.join(OUT, "cache"); os.makedirs(CACHE, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/crunch/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word or a cut stays on it)
        rj = rng(int(JIT)); keep = set(c["words"].values()) | set(c["cuts"]) | {s["a"] for s in c["shots"]} | {852}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, 852)}
        for f in mp: mp[f] = 0 if any(f < q <= f + mp[f] + 1 or f + mp[f] <= q <= f for q in c["cuts"]) else mp[f]      # (never over a cut: the picture cannot do that either)
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "high", "who", "w", "id", "power", "crumbs", "shock") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and not isinstance(q, bool) and q not in keep else q
        for k in ("beats", "events", "hops", "crunches", "chip", "flop", "yuck", "night", "lab", "ctrl", "fresh", "brain", "noisy", "laugh"): c[k] = mv(c[k])
        sw = m.pop("swing"); m = mv(m); m["swing"] = sw
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/crunch-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (852, 1363200, 64, 48000)
R = np.random.default_rng(20270224); r_ = lambda: rng(int(R.integers(1 << 30)))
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
SY = []                                              # [frame, name, sound (peak 1), gain, pan, how]: how = hit | start | ("peak", first frame): every one is placed, balanced and measured again below
def S(x, f, g, p=0.0, name="", how="hit"): SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(np.maximum(ndimage.uniform_filter1d(x ** 2, ns(0.06)), 0)) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
BITE1, TURNED, AGAIN, BITE2, FLUP, FLY, FLP, SAG, YUCK, DRAINED, CURL, WEIRD, DARK, MOON, MOONUP, LAB, EAT, PHON, CTRL, DUCK, WAVE, UP, FULL, STILL, SHINE, FRESHER, BRAIN, LISTENS, LOUD, T1, T2, T3, SO, GLARE, GOLD, MEDAL, END, BUB, TELL, OFF, LAUGH, SEEL, SEER, SEEUS, EAT0, CRU, RISE, BOW, LCUT = (BT[k] for k in
    ("bite1", "turned", "again", "bite2", "flopUp", "flopFly", "flop", "sag", "yuck", "drained", "curl", "weird", "dark", "moon", "moonUp", "lab", "eat", "phonesOn", "ctrl", "duck", "wave", "up", "full", "still", "shine", "fresher", "brain", "listens", "loud", "ten1", "ten2", "ten3", "so", "glare", "gold", "medal", "end", "bubble", "tell", "labelsOff", "laugh", "seeL", "seeR", "seeUs", "eat0", "crunch", "rise", "bow", "loopCut"))
EV, CR = C["events"], C["crunches"]; HOUSE = [c for c in CR if c["shock"]]; SMALL = [c for c in CR if not c["shock"]]; SWING = np.array(MV["swing"]); BIG_CRUNCH = [c["f"] for c in HOUSE] + [UP, LOUD]
HALL = make_ir(2.6, 623, hf=.75, pre=.004, early=((.019, .5, -.6), (.031, .45, .7), (.047, .35, -.3), (.068, .3, .5))); WET = make_ir(.55, 611, hf=1.5)

# ============================ THE MUSIC ============================ (score.py: every scene with its own loudness, cached)
SC = score.play(C, N, CACHE); mus = sum(SC.values())
GAP = envf([(0, 1), (BITE2 - 1.6, 1), (BITE2 - 1.2, 0), (BITE2 + 2, 0), (BITE2 + 5, 1), (TOTAL, 1)]); mus = mus * GAP      # (the breath before the second bite)

# ============================ SFX: every visible event ============================
THUMP = lambda a=150, b=60, d=.3, tau=.06: nrm(G.thump(r_(), a, b, d, tau))
def ting(m=96, d=.6): return add(nrm(I.glock(m, r_(), d)), .5 * nrm(I.triangle(r_(), d)))
def pip(f=1500): return add(nrm(G.tock(r_(), f, .06)), .4 * nrm(G.tock(r_(), f * 1.43, .06)))      # tk: an eyelid
STUDY_SEED = 77
def bite(bright):                                     # THE SAME BITE, dull or with its highs turned up (the experiment of the film)
    x = G.crunch(STUDY_SEED, 1.0, .42); return nrm(lp(x, 900, 2)) if bright == 0 else nrm(shelf(shelf(x, 3000, 9.0, "high"), 700, -3.0, "low"))
def crisp(x): return nrm(shelf(shelf(x, 5200, 5.0, "high"), 1500, -2.0, "low"))      # a bite that falls under a word: its place is above the voice
def hall(x, d, c): y = signal.fftconvolve(np.concatenate([x, np.zeros(max(0, ns(d) - len(x)))]), HALL[c])[:ns(d)]; return fades(hp(y, 260), .001, min(.8, d * .5))
def gasp(p, r):                                      # the orchestra gasps: strings and flutes jump up a fourth and stop dead
    d = .20 + .05 * p; n = ns(d); u = np.arange(n) / n; y = np.zeros(n)
    for m in (62, 66, 69, 73, 78): y += nrm(I.bend(m + r.uniform(-.2, .2) + 5 * u ** 1.6, r)) * np.interp(u, [0, .25, .8, 1], [.35, .8, 1, 0])
    return fades(y + .8 * nrm(I.recorder(81, r, d, 86)), .002, .02)
# ---- THE CRUNCHES OF THE HOUSE
for i, q in enumerate(HOUSE):
    f, p = q["f"], q["power"]; last = p > 1.5; g = {0: .80, 1: 1.15}.get(i, 1.2) if not last else .82; sd = 1200 + 31 * i
    x = keep(G.giant, sd, p, 1.1 + .3 * last, 4.8 if last else 0.0); x = x * np.interp(np.arange(len(x)) / SPF, [0, max(3.6, RISE - f - .6), max(5, RISE - f + 1.5), 13, 45], [1, 1, .42, .25, .12]) if last else crisp(x); S(x, f, g, 0, f"CRUNCH {i + 1}: {'the hedgehog, the biggest of all' if last else 'the whole house jumps'}")
    for c, pn in ((0, -.85), (1, .85)): S(keep(G.shards, sd + 5 + c, .55 + .3 * p, 110, 1.0), f, g * (.36 if not last else .16), pn)
    wet = nrm(add(nrm(x), .5 * nrm(keep(G.shards, sd + 5, .55 + .3 * p, 110, 1.0)))); d_ = min(1.3 + .8 * p, F(TOTAL + 9 - f))
    for c, pn in ((0, -1), (1, 1)): S(keep(hall, wet, d_, c), f, g * (.30 + .06 * p if not last else .20), pn, "", "start")
    # what the shock does to the house
    k0 = int(q["chandelierFrom"]); n_ = 46 if i == 0 else 28 if not last else 32; mv_ = SWING[(np.arange(k0, k0 + n_)) % TOTAL]; mv_ = np.clip(mv_ / (SWING.max() * .75), 0, 1) if mv_.max() > 1e-4 else np.linspace(1, .3, n_); mv_ = np.maximum(mv_, np.linspace(.85, .12, n_)); mv_[0] = 1
    for c, pn in ((0, -.6), (1, .7)): S(add(nrm(modal(.4, [(2900 + 700 * c, 1, .12), (4730 + 600 * c, .6, .08)], r_())), .9 * nrm(keep(G.crystals, sd + 9 + c, F(n_), mv_))), k0, .17 + .07 * p, pn, "the chandelier: a thousand square crystals" if c == 0 else "", "start")
    S(gasp(p, r_()), q["guestsFrom"], .20 + .10 * p if not last else .55, .1, "the orchestra gasps", "start")
    S(add(nrm(G.cloth(r_(), .75, 90, 700, 6)), .3 * nrm(G.cloth(r_(), .6, 500, 2600, 9))), q["curtainsFrom"], .20 + .08 * p, -.45, "the curtains billow", "start")
    if q["wigsLand"] is not None:
        S(add(*(at(nrm(add(nrm(G.flap(r_(), .1, 250, 1300)), .8 * THUMP(190, 95, .12, .03))) * a, dt) for dt, a in ((0, 1), (.075, .7), (.13, .5)))), q["wigsLand"], .12 + .05 * p if not last else .40, .3, "wigs land: pff, pff, pff")
    if i == 0: S(G.creak(r_(), .3, 400, 540, 48), f + 28, .12, .5, "the old wood creaks", "start")
# ---- the other events of the picture, by name
for q in EV:
    f, i = q["f"], q["id"]
    if i == "CRUNCH": pass
    elif i == "flp": S(add(nrm(lp(G.flap(r_(), .07, 500, 2400), 3200)), .35 * nrm(lp(G.tick(r_(), 1500, .006), 3500))), f, .15, 0, "flp.")
    elif i == "yuck": S(add(THUMP(150, 44, .45, .10), .6 * nrm(G.clack(r_(), .6)), .5 * nrm(I.xylo(54, r_()))), f, .52, 0, "DISGUSTING!: the hit"); S(G.quills(r_(), .75, 80), f + 1, .13, .4, "", "start")
    elif i == "smallcrunch":
        for j, c in enumerate(SMALL): S(bite(0), c["f"], .52, (-.4, .4)[j % 2], "a chip in the study: dull")
    elif i == "phones":
        for j, z in enumerate(C["lab"]["phonesOn"]): S(add(nrm(lp(G.flap(r_(), .09, 200, 1300), 1500)), .9 * THUMP(170, 80, .16, .035), .3 * nrm(G.click(r_()))), z, .40, (-.35, .35)[j % 2], "headphones on: thup")
    elif i == "duck": S(add(nrm(slide(79, 60, .2, .2, .8)), .8 * nrm(G.flap(r_(), .13, 400, 2200))), f, .22, 0, "they duck", "start"); S(add(THUMP(160, 70, .2, .04), .5 * nrm(G.tock(r_(), 300))), f + 5, .22, .1, "... behind the desk")
    elif i == "UP":
        x = crisp(bite(1)); S(x, f, 1.15, 0, "UP!: the same bite, with its highs turned up"); S(bite(0), f, .35, 0)
        for c, pn in ((0, -.8), (1, .8)): S(keep(G.shards, 4000 + c, .6, 120, 1.1), f, .30, pn)
        S(add(THUMP(150, 42, .6, .12), .4 * nrm(G.clack(r_(), .8))), f, .55, 0)
    elif i == "red": S(add(nrm(modal(.5, [(987.8, 1, .16), (1975.5, .5, .1), (2963, .25, .06)], r_())), .5 * nrm(G.clack(r_(), 1.1)), .4 * THUMP(180, 70, .2, .04)), f, .30, 0, "all the way up: the red row")
    elif i == "FRESHER":
        S(bite(1), f, .42, -.1); S(add(*(at(nrm(ting(m, .8)) * (.9 - .1 * j), .035 * j) for j, m in enumerate((94, 99, 103, 106, 111)))), f, .34, .2, "FRESHER!: it sparkles, the star")
        for c, pn in ((0, -.8), (1, .8)): S(keep(G.crystals, 4100 + c, .9, np.linspace(1, 0, 20), 60), f, .17, pn, "", "start")
    elif i == "loud":
        S(crisp(bite(1)), f, 1.35, 0, "THE CRUNCH in the brain"); S(G.slower(bite(1), 1.8), f, .50, 0)
        for c, pn in ((0, -.85), (1, .85)): S(keep(G.shards, 4200 + c, .8, 130, .9), f, .32, pn); S(keep(hall, bite(1), 1.0, c), f, .34, pn, "", "start")
        S(THUMP(140, 38, .7, .15), f, .55, 0)
    elif i == "ten": k = [e["f"] for e in EV if e["id"] == "ten"].index(f); S(add(nrm(G.clack(r_(), 1 + .1 * k)), .7 * THUMP(180, 70, .22, .05), .7 * nrm(ting((94, 97, 101)[min(k, 2)], .8))), f, .42 + .06 * k, (-.4, 0, .4)[min(k, 2)], f"{('10', '10 again', '... and 10!')[min(k, 2)]}: the tile")
    elif i == "medal": S(add(nrm(G.clack(r_(), .9)), THUMP(170, 50, .45, .09), .8 * nrm(ting(99, 1.0))), f, .50, 0, "EXPERT!: the medal"); [S(keep(G.crystals, 4300 + c, .9, np.linspace(1, 0, 20), 50), f, .15, pn, "", "start") for c, pn in ((0, -.8), (1, .8))]
    elif i == "happened": S(add(nrm(bloop(380, 900, .12, .035)), .4 * nrm(G.tock(r_(), 880))), f, .26, 0, "the bubble pops on 'happened'")
    else: S(add(THUMP(170, 72, .25, .05), .4 * nrm(G.tock(r_(), 600))), f, .10 + .15 * q["kick"], 0, "event " + i)      # (a new one from the picture)
taken = lambda f, d=1: min(abs(f - s_[0]) for s_ in SY if s_[1]) <= d
# ---- the hook
S(add(nrm(slide(67, 86, F(BITE1 - 3) * .95, .12, 1.4)), .5 * nrm(G.flap(r_(), .1, 900, 3600))), 1, .10, -.2, "the chip is on its way", "start"); tr_ = [q["f"] for q in MV["heads"] if abs(q["f"] - TURNED) <= 2]; S(G.cloth(r_(), .35, 400, 2200, 3), (TURNED + (tr_ or [TURNED])[0]) / 2, .17, .3, "the whole house turns round", "start")
S(add(nrm(G.tock(r_(), 760)), .5 * nrm(G.shards(91, .12, 60))), C["chip"]["land"], .20, 0, "the chip is back on the velvet: tk")
S(add(*(at(nrm(G.tock(r_(), 620 + 60 * (j % 2), .05)) * (.6 + .1 * j), .055 * j) for j in range(5))), AGAIN, .13, 0, "it wobbles: once more?"); S(add(nrm(I.pizz(75, r_(), .3)), .5 * nrm(squeak(84, 90, .1))), AGAIN - 2, .10, .45, "the hedgehog has seen it")
S(add(nrm(slide(70, 91, F(BITE2 - 67) * .95, .15, 1.4)), .5 * nrm(G.flap(r_(), .1, 900, 3600))), 65, .17, -.15, "up it goes again", "start"); S(add(nrm(G.cloth(r_(), .4, 350, 1900, 3)), .7 * nrm(G.creak(r_(), .26, 340, 460, 60))), 96, .20, .35, "they are not amused", "start")
# ---- the soft chip
S(add(*(at(nrm(lp(G.flap(r_(), .07, 350, 1700), 2500)) * (.6 + .12 * j), .085 * j) for j in range(max(1, int((FLP - 3 - FLY) / 2.6))))), FLY, .17, -.1, "something soft flies by: fap fap fap"); S(add(nrm(slide(74, 81, .16, .1)), .4 * nrm(G.flap(r_(), .07, 700, 2600))), FLUP, .10, -.1, "up", "start")
S(add(.7 * nrm(slide(64, 52, F(13), .1, 1.2)), .6 * nrm(G.creak(r_(), F(12), 620, 430, 38))), SAG, .13, 0, "... it sags", "start")
S(shape(colored(ns(F(DRAINED - YUCK - 2)), r_(), .6), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (3600 * .1 ** (T / F(DRAINED - YUCK - 2)))[None, :]) / .5) ** 2), 1024, 256) * np.linspace(1, .3, ns(F(DRAINED - YUCK - 2))), YUCK + 2, .13, 0, "the colours drain out", "start")
S(add(nrm(bloop(520, 260, .13, .04)), .6 * nrm(G.quills(r_(), .18, 90)), .4 * nrm(G.flap(r_(), .1, 500, 2200))), CURL, .20, .4, "the hedgehog rolls up")
# ---- the lights go down, the moon
S(add(nrm(G.clack(r_(), .62)), .8 * THUMP(150, 48, .5, .10), at(.35 * nrm(slide(50, 31, .8, .3, .6)), .03)), DARK, .42, 0, "ka-chunk: the house lights go down")
S(add(*(at(nrm(G.tock(r_(), 760 + 22 * j, .06)) * (.8 + .2 * (j % 2)), .052 * j) for j in range(max(2, int(F(MOONUP - MOON) / .052))))), MOON, .12, -.45, "somebody winches up the moon", "start"); S(ting(98, .9), MOONUP, .15, -.35, "ting: there it is")
# ---- the study
for j, f in enumerate(MV["chipUp"]): S(add(nrm(slide(69 + 3 * (j % 2), 79 + 3 * (j % 2), .22, .12)), .4 * nrm(G.flap(r_(), .06, 900, 3000))), f, .12, (-.35, .35, 0)[min(j, 2)], "a chip hops up", "start")
for j, f in enumerate(MV["chipDown"]):
    if not taken(f): S(nrm(G.tock(r_(), 700 + 90 * j)), f, .16, (-.35, .35, 0)[min(j, 2)], "a chip is back on its plate")
for j, f in enumerate(C["lab"]["phonesFrom"]): S(slide(86 + j, 65 + j, F(C["lab"]["phonesOn"][min(j, 1)] - f) * .92, .16, 1.3), f, .10, (-.35, .35)[j % 2], "big square headphones come down", "start")
# ---- the control room: the same bite in the headphones (dull), the sliders climb, the rows of lamps
S(bite(0), WAVE, .62, 0, "the crunch as they hear it: dull"); S(G.crackle(r_(), .35, 45, (900, 1900), [(0, 1), (1, .2)]), WAVE + 1, .05, 0, "", "start")
for j, q in enumerate(C["ctrl"]["sliders"]): S(add(nrm(G.click(r_())), .6 * nrm(G.tock(r_(), 500 + 130 * j, .05)), .6 * nrm(slide(66 + 3 * j, 80 + 3 * j, .20, .25))), q["f"], .20, -.5 + .25 * j, f"slider {j + 1} goes up")
for j in range(8):
    f = UP + 1 + (FULL - UP - 1) * j / 8; S(add(nrm(modal(.12, [(1046.5 * 2 ** (j / 6), 1, .035), (2093 * 2 ** (j / 6), .3, .02)], r_())), .3 * nrm(G.click(r_()))), f, .11 + .01 * j, -.4 + .1 * j, "the rows of lamps climb" if j == 0 else "")
# ---- suddenly ... it shines
S(add(nrm(G.click(r_())), .6 * nrm(G.tock(r_(), 420))), STILL, .20, 0, "suddenly: tk. Nothing moves"); S(add(nrm(ting(91, .7)), .9 * nrm(keep(G.crystals, 4400, F(FRESHER - SHINE), np.linspace(.15, 1, 20), 34))), SHINE, .15, .15, "the chip begins to shine", "start")
# ---- the brain
for f in C["brain"]["speakerBeat"]:
    if not taken(f): S(add(THUMP(95, 52, .22, .055), .22 * nrm(G.tock(r_(), 240, .07))), f, .22 if f < LISTENS or f > T1 else .26, 0, "the loudspeakers beat")
S(add(nrm(bloop(420, 840, .12, .04)), .5 * nrm(ting(86, .5))), LISTENS, .16, 0, "he is all ears"); S(slide(60, 67, F(LOUD - 1 - 556) * .9, .08, 1.6), 556, .05, 0, "he leans in", "start")
for j, f in enumerate(MV["flips"]):
    if not taken(f): S(nrm(G.flap(r_(), .07, 600, 2800)), f, .14, (-.4, 0, .4)[j], "a tile flips")
# ---- noisy eater ... the medal
S(add(nrm(G.cloth(r_(), .55, 250, 1700, 4)), .5 * nrm(G.creak(r_(), .3, 430, 540, 46))), C["noisy"]["houseStares"], .20, .2, "rows and rows stand up and stare", "start"); S(add(nrm(I.pizz(51, r_(), .4)), .7 * nrm(G.creak(r_(), .16, 480, 620, 80))), GLARE, .20, .3, "that look")
S(G.quills(r_(), .4, 90), 653, .13, .4, "the hedgehog bristles", "start"); S(add(nrm(ting(91, .9)), .6 * nrm(I.harp(75, r_(), .8))), GOLD, .19, 0, "golden light")
MF = C["noisy"]["medalFly"]; S(slide(96, 74, F(MEDAL - MF) * .95, .14, 1.5, .25), MF, .12, 0, "something golden comes flying", "start")
# ---- people hop and land, heads turn, eyes blink
PX = {"hog": .45, "bean": 0, "mini": 0, "ada": -.35, "pal": .35, "sca": -.35, "scb": .35}
for h in sorted(MV["people"], key=lambda q: q["f"]):
    f, z, w = h["f"], h["land"], h["who"]; k = 1.35 if w == "hog" else 1
    if not taken(f, 1.5): S(add(nrm(bloop(230 * k, 480 * k, .11, .04)), .5 * nrm(G.flap(r_(), .08, 600, 3000))), f, .16, PX.get(w, 0), f"{w} hops")
    if z and any(0 < z - q["f"] <= 14 for q in HOUSE): S(add(THUMP(125 * k, 58 * k, .22, .05), .7 * nrm(G.tock(r_(), 330 * k)), .5 * nrm(add(G.clack(r_(), .7), at(G.tock(r_(), 250), .03)))), z, .55, PX.get(w, 0), f"{w} lands, and half the furniture")
    elif z and not taken(z): S(add(THUMP(170 * k, 75 * k, .2, .04), .4 * nrm(G.tock(r_(), 380 * k))), z, (.15 if not w.startswith('sc') else .28) + .8 * h["high"], PX.get(w, 0), f"{w} lands")
for q in MV["heads"]:
    f, w = q["f"], q["who"]
    if CRU <= f or taken(f): continue
    S(add(nrm(squeak(77 if w == "bean" else 84, 81 if w == "bean" else 88, .08)), .5 * nrm(G.flap(r_(), .07, 500, 2200))), f, .10 if f < LAUGH else .013, PX.get(w, 0), f"{w} turns")
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (WEIRD < f < LAB or STILL < f < SHINE or SO < f < GOLD or CTRL < f < DUCK) and not taken(f, 2) and not any(0 <= f - c <= 4 for c in C["cuts"]): S(pip(1500), f, .075, PX.get(q["who"], 0), f"{q['who']} blinks: tk")
# ---- the end: TELL ME, the round chevron bounces, the labels leave
S(add(nrm(I.pizz(51, r_(), .5)), .6 * nrm(ting(94))), END, .20, 0, "a soft downbeat"); S(add(nrm(bloop(520, 1240, .11, .03)), .4 * nrm(G.tock(r_(), 1100))), TELL, .28, 0, "TELL ME pops on 'Tell'"); S(bloop(820, 380, .1, .03), OFF, .14, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(G.tock(r_(), 980), f, .11, 0, "the chevron bounces")
# ---- THE LAST LAUGH: nobody makes a sound. The hedgehog looks left. Right. At us
for f, m, p, t_ in ((SEEL, 1250, -.5, "it looks left. tk"), (SEER, 1050, .5, "it looks right. tk"), (SEEUS, 850, 0, "it looks at us. tk")): S(add(nrm(pip(m)), .5 * nrm(squeak(86, 88 if p <= 0 else 84, .06))), f, .022, p, t_)
S(G.creak(r_(), .16, 560, 660, 52), LAUGH + 5, .02, -.8, "somewhere a chair", "start")
S(add(nrm(G.paper(r_(), .2)), .5 * nrm(slide(74, 84, .24, .1))), EAT0, .028, .2, "one chip leaves the bag", "start")
# ---- THE OVATION: single claps, more and more of them, through the loop cut into the first frames of the film
d_ = F(TOTAL - RISE + 9); u_ = lambda f: float((f - RISE) / (TOTAL - RISE + 9)); CL = [(0, .5), (u_(RISE + 4), .75), (u_(RISE + 9), 1), (u_(TOTAL - 4), 1), (u_(TOTAL), .7), (u_(TOTAL + 3), .3), (u_(TOTAL + 6), .05), (u_(TOTAL + 7), 0), (1, 0)]
CE = np.interp(np.arange(ns(d_ + .1)) / SPF, [0, 5, 9, TOTAL - RISE - 3, TOTAL - RISE + 1, TOTAL - RISE + 7.5], [1.75, 1.55, 1, 1, .65, 0]) ** 1.5
for k_, (pn, g_) in enumerate(((-.9, .54), (0, .46), (.9, .54))): S(keep(G.claps, 8170 + k_, d_, CL, 80, HALL[k_ % 2][:ns(.5)]) * CE, RISE, g_ * .85, pn, "the whole house stands up and claps" if k_ == 1 else "", "start")
S(add(nrm(ting(91, .7)), .7 * nrm(G.cloth(r_(), .3, 400, 2200, 2))), BOW, .24, .1, "the hedgehog bows")
S(add(nrm(I.timp(39, r_(), .9)), .7 * THUMP(140, 45, .4, .09)), LCUT, .30, 0, "the last chord: the drum")
# ---- soft air on the cuts that have no sound of their own (never on the dead stop)
QUIETC = (LAUGH, 438); own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in C["cuts"]:
    if min(abs(a - q) for q in QUIETC) <= 1 or min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .11, 900, 4600, (-1) ** nc * .25, f"cut {a}"); nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.03), mode="wrap")
opera, labr, ctrlr, brn = (sm([1.0 if p == q else 0.0 for p in place]) for q in ("opera", "lab", "ctrl", "brain"))
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
hum = np.stack([sum(a * np.sin(TAU * round(f * N / SR) * TIME * SR / N) for f, a in ((60, 1), (120, .5), (180, .25)))] * 2)
amb = noise2(1.0, 60, 500, .0042) + noise2(.8, 300, 2600, .0024) * opera + noise2(.8, 500, 2400, .0012) * labr + (hum * .0022 + noise2(.7, 700, 2200, .0014)) * ctrlr + (hum * .0014 + noise2(1.0, 120, 600, .003)) * brn

# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x)]); return float(np.percentile(L, 80))
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 8)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("SOUND", "UP!", "FRESHER!", "EXPERT!")]] += 2.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; HITW = {min(range(len(words)), key=lambda i: 0 if words[i]["s"] - .1 <= F(f) <= words[i]["e"] else 99) for f in BIG_CRUNCH + [FRESHER] if any(w["s"] - .1 <= F(f) <= w["e"] for w in words)}      # the words that are spoken INTO a big crunch
FULL_ = np.array([2.5 if i in HITW else 6.5 for i in range(len(words))])      # (all frequencies: only under these five the crunch itself may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("MUSIC", 0.0), ("SFX", 0.0)))
mus = mus * gG; DIP = [0.0] * len(SY)                # DIP: dB the band gives way for one effect, for four frames
CDIP = np.minimum.reduce([np.interp(FR - f, [-3, -1, 9 if f != FLP else 2, 16 if f != FLP else 6], [0, -d, -d, 0]) for f, d in [(q["f"], 10) for q in HOUSE[:-1]] + [(UP, 9), (LOUD, 12), (FLP, 12)]])      # the crunch is the star: the band steps back for it
CWIN = np.maximum.reduce([np.interp(FR - f, [-1, -.3, 9, 13], [0, 1, 1, 0]) for f in BIG_CRUNCH + [FRESHER, EAT, WAVE]] + [np.interp(FR - CRU, [-1, -.3, 24, 30], [0, 1, 1, 0])])      # where the crunches themselves are heard
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** ((CDIP + ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap")) / 20)
DRYK = envf([(0, 1), (LAUGH - .5, 1), (LAUGH + .5, .25), (CRU - .5, .25), (CRU, 1), (TOTAL, 1)])
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .055 * circ(lambda z: convolve_st(z, WET), x * DRYK)
HK = np.zeros(N)                                     # under a word its crunch keeps its first blow (110 ms); what follows makes room
for f in BIG_CRUNCH: HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .11, .19], [0, 11, 11, 0]))      # dB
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
        if gap > 0.16: r = min(0.12, gap * 0.4); xs += [we + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable"); c = np.interp(TB_, xs[o], ys[o], period=N / SR); return np.minimum(c + HKB, np.maximum(c, 0))
fine = lambda c: np.interp(TIME, TB_, c, period=N / SR)
speech = lambda x: bp(x, 300, 5000)                  # THE SPEECH BAND
vS = speech(v)
def ratios(b): z = speech(b); return np.array([rms(vS[:, p:q]) - rms(z[:, p:q]) for p, q in IW])
def ratiosF(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
VRS, VRF = np.array([rms(vS[:, p:q]) for p, q in IW]), np.array([rms(v[:, p:q]) for p, q in IW]); BIW = [(p // BK, max(p // BK + 1, -(-q // BK))) for p, q in IW]
want = np.full(len(words), MARGIN); want[0] = FIRST_
KXB = .5 - .5 * np.interp(TB_, TIME, CWIN); CWB = np.interp(TB_, TIME, CWIN)      # above 6 kHz, where a crunch is crisp and a voice is not, the bed gives way only half as much (in a crunch: not at all; the voice still has to win, see FULL_)
def cross(X, Y): return (X * Y)[:, :NBK * BK].reshape(2, NBK, BK).sum((0, 2))
def guard(B):                                        # a click guard for the bed: where a pile-up of bright attacks gets too steep, only its highs step back, for a few ms (never inside a crunch: that IS steep and bright)
    for fc, top in ((2500, .062), (1200, .080)):
        HI = B - circ(lambda z: signal.sosfiltfilt(signal.butter(2, fc, fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.abs(np.diff(B, axis=1, prepend=B[:, -1:])).max(0), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, top / (e + 1e-9)), ns(.002), mode="wrap") ** 1.5; k = k + (1 - k) * CWIN; B = B - HI * (1 - k)
    H9 = circ(lambda z: signal.sosfiltfilt(signal.butter(3, 9000, "highpass", fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.sqrt(np.maximum(ndimage.uniform_filter1d((H9 ** 2).mean(0), ns(.0005), mode="wrap"), 0)), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, .0105 / (e + 1e-9)), ns(.002), mode="wrap"); return B - H9 * (1 - (k + (1 - k) * CWIN))
def make_bed():
    dry_, sfx = render(); mk = musk() * 10 ** (-3.0 * duck / 20); bed = circ(lambda z: hp(z, 28), mus * mk + sfx * 10 ** (-1.5 * duck / 20) + amb)
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BX = circ(lambda z: signal.sosfiltfilt(SOX, z, axis=-1), bed); BH = bed - BL - BX      # bass + the rest (zero phase): under a word the bass gives way only half as much
    T3_ = (BL, BH, BX); SP_ = [speech(q) for q in T3_]; PR = [(i, j) for i in range(3) for j in range(i, 3)]; CS, CF = ([cross(q[i], q[j]) * (1 if i == j else 2) for i, j in PR] for q in (SP_, T3_))
    def ratio2(c, cb):
        G3 = (10 ** ((.45 * (1 - .5 * CWB) * c + cb) / 20), 10 ** (c / 20), 10 ** (KXB * c / 20)); s_, f_ = (sum(G3[i] * G3[j] * q for (i, j), q in zip(PR, C_)) for C_ in (CS, CF)); lev_ = lambda z: np.array([10 * np.log10(max(z[p:q].sum(), 0) / (2 * (q - p) * BK) + EPS) for p, q in BIW])
        return VRS - lev_(s_), VRF - lev_(f_), G3
    g, gb = np.zeros(len(words)), np.zeros(len(words))      # g: the whole bed under a word; gb: the bass alone (a drum must not push the tune away)
    for it_ in range(110):
        a_, b_, G3 = ratio2(curve_g(g), curve_g(gb)); d, dF = a_ - want, b_ - FULL_
        if (d > -0.05).all() and (dF > -0.05).all(): break
        if it_ == 30:                                  # (something loud sits under the breath of this word: hold the bed down to its very end)
            for i in np.nonzero((d < -.05) | (dF < -.05) | (g < -14))[0]:
                if WEND[i] < words[i]["e"]: WEND[i] = words[i]["e"]; g[i] = gb[i] = 0
        gb = np.minimum(0, gb + np.where(d > -0.5, np.minimum(dF, 0), 0) * 0.6)
        g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
        for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 9 dB at most
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and a_ not in HITW and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
    B = sum(fine(q) * x for q, x in zip(G3, T3_)); global MUSB; MUSB = mus * mk * 10 ** (fine(curve_g(g)) / 20)      # MUSB: the music alone, as it sits in the mix
    return dry_, sfx, bed, g, circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), guard(B))
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
def audible(B, g):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    cg_ = curve_g(g); CV = [10 ** (-1.5 * duck / 20) * 10 ** (fine(q * cg_) / 20) for q in (.45 * (1 - .5 * CWB), 1.0, KXB)]; aud = []      # (bass, middle and highs give way differently, see make_bed)
    for k, (f, nm, x, gg, p, how) in enumerate(SY):
        if isinstance(how, tuple): a0_, L2 = ns(F(f - 2)), ns(F(4))
        else: nx_ = min([f2 - f for f2, _, _, _, _, h2 in SY if f2 - f > 1.5 and not isinstance(h2, tuple)] + [9]); a0_, L2 = ns(F(f)), ns(min(.12, F(nx_)))      # (until the next effect starts)
        own = np.zeros((2, L2))                       # everything that belongs to this one moment (+-1.5 frames)
        for f2, nm2, x2, g2, p2, h2 in SY:
            if abs(f2 - f) <= 1.5:
                o2 = ns(F(h2[1] if isinstance(h2, tuple) else f2)) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
                own[:, k_] += pan(x2[k_ - o2] * g2 * gS, p2)
        idx = (np.arange(L2) + a0_) % N; BI = B[:, idx]; aud.append((max(rms(bp(own * CV[j][idx], *q)) - rms(bp(BI - own * CV[j][idx], *q)) for q, j in zip(BANDS, (0, 1, 1, 1, 1, 2))), nm, f, k))
    return aud
WIN12 = 12
def peakof(B):                                       # the loudest 12 frames of the music: the ovation (the finale), and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[RISE - WIN12:] = True; ins[:12] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, w, -99))), int(np.argmax(np.where(ins, -99, w)))
GF = os.path.join(CACHE, "gains.json"); seen_ = {}
KEY = [f"{s_[1]}|{seen_.setdefault(s_[1], []).append(0) or len(seen_[s_[1]])}" for s_ in SY]      # an effect is known by its name and its turn
def balance(steps=26, floor=1.0, aim=2.0, cap=7.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None; stale, done = 0, False
    if os.path.exists(GF) and not JIT and "-fresh" not in sys.argv:
        o_ = json.load(open(GF))
        for k, key in enumerate(KEY):
            if key in o_: SY[k][3] = G0[k] * 10 ** (o_[key][0] / 20); DIP[k] = o_[key][1]
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < floor]
        sc = (len([1 for a_, _ in low if a_ < 0]), -min(a_ for a_, *_ in aud))
        stale = stale + 1 if best is not None and sc[1] > best[0][1] - .05 and sc[0] >= best[0][0] else 0
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP))
        if "-v" in sys.argv: print(f"  round {it + 1}: {len(low)} under {floor} dB", sorted((round(float(a_), 1), SY[k][1][:22] or "-", SY[k][0]) for a_, k in low)[:6]); sys.stdout.flush()
        if not low or done: break
        if it == steps - 2 or (stale >= 5 and not done): _, gs_, dp_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; done = True; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min(aim - a_, 4); same_f = [j for j in range(len(SY)) if abs(SY[j][0] - f) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 14))      # (a deep dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and min(abs(SY[j][0] - q) for q in BIG_CRUNCH) > 1.5 and -9 <= SY[j][0] - f <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        prev = {k: a_ for a_, _, _, k in aud}
    lift = [(round(20 * np.log10(s_[3] / q), 1), round(d_, 1), s_[1] or "-", s_[0]) for s_, q, d_ in zip(SY, G0, DIP) if abs(20 * np.log10(s_[3] / q)) > .1 or d_]
    if not JIT: json.dump({key: [round(20 * np.log10(s_[3] / q), 3), round(d_, 3)] for key, s_, q, d_ in zip(KEY, SY, G0, DIP)}, open(GF, "w"))
    print(f"balance: {it + 1} rounds, {len(lift)} of {len(SY)} effects adjusted (gain dB, band dip dB):", [(float(a_), float(b_), c_, d_) for a_, b_, c_, d_ in sorted(lift, key=lambda q: -abs(q[0]))[:12]]); return DRYSFX, sfx, bed, g, B, aud
DRYSFX, sfx, bed, g, B, aud = balance()
raw = v + B; W_ = np.interp(FR - CRU, [-.4, -.1, 4.5, 9], [0, 1, 1, 0]); raw = raw + circ(lambda z: signal.sosfiltfilt(SO15, z, axis=-1), W_ * (.72 * np.tanh(raw / .64) - raw))      # the biggest crunch: all its layers squeezed into one block, so that the limiter need not turn it down
CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): x = x * 10 ** (-.4 * W_ / 20); return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
gain = 0.0; AG = np.zeros(N // 480)                  # AG: a few dB less, for some milliseconds, exactly where the AAC encoder of the final film would overshoot
def aac(x):                                          # the way the film is muxed: AAC 256k and back
    with tempfile.TemporaryDirectory() as td:
        q = ["ffmpeg", "-loglevel", "error", "-y"]; write_wav(td + "/x.wav", x); subprocess.run(q + ["-i", td + "/x.wav", "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True); subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); return read_wav(td + "/a.wav")[0]
for round_ in range(14):
    agc = 10 ** (np.interp(np.arange(N), np.arange(len(AG)) * 480 + 240, ndimage.gaussian_filter1d(ndimage.minimum_filter1d(AG, 3, mode="wrap"), .7, mode="wrap")) / 20)
    for _ in range(16):
        mix = limit(raw * 10 ** (gain / 20)) * agc; l = integrated(mix); gain += -15.0 - l
        if abs(l + 15) < 0.01: break
    y_ = aac(mix)[:, :N]; y_ = np.pad(y_, ((0, 0), (0, N - y_.shape[1]))); up_ = 20 * np.log10(np.abs(signal.resample_poly(y_, 4, 1, axis=-1)).max(0)[:N * 4].reshape(-1, 1920).max(1) + EPS); over = np.maximum(up_ + 1.75, 0)
    if over.max() == 0: break
    AG -= np.where(over > 0, np.minimum(.55 * over + .1, .8), 0)
print(f"AAC guard: {round_ + 1} round(s), deepest {AG.min():.1f} dB at frame {int(np.argmin(AG)) * 480 / SPF:.0f}")
g_ = 10 ** (gain / 20)

# ============================ CHECKS (never loosened) ============================
print("phrase levels before", np.round(lv, 1), "\n              after ", np.round(lv2, 1), "\n  treble tilt fix", np.round(tg, 1))
OK = []
def chk(name, ok, val): OK.append(bool(ok)); print(("PASS " if ok else "FAIL ") + name + ": " + str(val))
tmpw = os.path.join(OUT, "mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1363200 stereo", mx.shape == (2, N), mx.shape)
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
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB (the words spoken into a big crunch >= 2)", (rf >= FULL_ - .5).all(), f"worst {rf.min():.1f} ({words[j]['w']}), closest to its limit: {words[int(np.argmin(rf - FULL_))]['w']} {rf[int(np.argmin(rf - FULL_))]:.1f}")
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'Good' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
spread = lambda x: float(np.max(x) - np.min(x)); chk("the voice sounds like one take (phrase spread <= 5 dB)", spread(lv2) <= 5, f"{spread(lv):.1f} -> {spread(lv2):.1f} dB")
sj = np.abs(mx[:, 0] - mx[:, -1]).max(); typ = np.percentile(np.abs(np.diff(mx[:, -ns(0.1):])), 99); h = hp(np.concatenate([mx[:, -SR:], mx[:, :SR]], 1), 9000); e = lambda a_, b_e: rms(h[:, SR + ns(a_):SR + ns(b_e)])
chk("loop seam clean (step <= normal steps; no click in the last 1 ms)", sj <= max(typ, 0.01) and e(-0.001, 0) <= e(-0.05, 0) + 9, f"step {sj:.4f} vs p99 {typ:.4f}; >9k last ms {e(-.001, 0):.0f} vs last 50 ms {e(-.05, 0):.0f} dB")
seam = np.concatenate([B[:, -ns(.2):], B[:, :ns(.2)]], 1); lsm = [rms(seam[:, k:k + ns(.1)]) for k in range(0, seam.shape[1] - ns(.1) + 1, ns(.1))]; chk("the bed runs through the seam (no hole)", min(lsm) > max(lsm) - 20, np.round(lsm, 0).tolist())
w1 = ns(0.1); lev = np.array([rms(mx[:, k:k + w1]) for k in range(0, N - w1 + 1, w1 // 2)]); k = int(np.argmin(lev)); chk("no accidental silence (every 0.1 s > -52 dB)", lev.min() > -52, f"quietest {lev.min():.1f} dB at frame {k * w1 / 2 / SPF:.0f}")
b1 = B * g_; hB = hp(np.concatenate([b1, b1[:, :SR]], 1), 11000)[:, :N]; q = ns(0.0005); en = np.sqrt(np.mean(hB[:, :N // q * q].reshape(2, -1, q) ** 2, axis=(0, 2))); cw_ = CWIN[:N // q * q:q] > 0; eo_, ec_ = np.where(cw_, 0, en), np.where(cw_, en, 0)
chk("no clicks in the bed (0.5 ms bursts > 11 kHz stay < -36 dB outside the crunches)", 20 * np.log10(eo_.max() + EPS) < -36, f"{20 * np.log10(eo_.max() + EPS):.1f} dB at frame {int(np.argmax(eo_)) * q / SPF:.0f}"); chk("  inside the crunches, which are made of cracks, < -9 dB", 20 * np.log10(ec_.max() + EPS) < -9, f"{20 * np.log10(ec_.max() + EPS):.1f} dB at frame {int(np.argmax(ec_)) * q / SPF:.0f}")
dB = np.abs(np.diff(b1, axis=1)).max(0); do_ = np.where(CWIN[1:] > 0, 0, dB); chk("no sample jumps in the bed (outside the crunches)", do_.max() < 0.12, f"{do_.max():.3f} at frame {np.argmax(do_) / SPF:.0f}")
def hish(x): X = np.abs(np.fft.rfft(x.mean(0))) ** 2; fq = np.fft.rfftfreq(N, 1 / SR); return 10 * np.log10(X[(fq > 6000)].sum() / X[(fq > 200)].sum())
hi_, hc_ = hish(b1 * (1 - CWIN)), hish(b1 * CWIN); chk("no harsh highs (bed > 6 kHz at least 14 dB under the rest, outside the crunches; inside them, where the highs ARE the crunch, 7 dB)", hi_ < -14 and hc_ < -7, f"{hi_:.1f} dB, crunches {hc_:.1f} dB")
lvb = lambda a_, b_e, x=None: rms((b1 if x is None else x)[:, ns(F(a_)):ns(F(b_e)) - 5])
def cenf(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))

# --- the story in the sound
def chroma(a_, b_e):
    s_ = mus[:, np.arange(ns(F(a_)), ns(F(b_e))) % N].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > 100) & (f_ < 2000)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
def hib(x, a_, b_e, lo=3000, hi=14000): return rms(bp(np.concatenate([np.zeros((2, 480)), x[:, ns(F(a_)):ns(F(b_e))]], 1), lo, hi))
tot = mus * g_; mub = MUSB * g_; c1, c2, c3 = [q["f"] for q in HOUSE][:2] + [CRU]; L3 = lambda x: np.array([rms(x[:, ns(F(f)):ns(F(f + 3))]) for f in range(TOTAL - 2)]); m3, b3 = L3(mx), L3(b1); dry3 = L3(DRYSFX)
chk("the last bite is the biggest moment of the film (loudest 3 frames of the whole mix, >= 2 dB over everything outside it)", abs(int(np.argmax(m3)) - c3) <= 2 and m3.max() >= np.delete(m3, np.arange(c3 - 3, c3 + 12)).max() + 2, f"frame {int(np.argmax(m3))}: {m3.max():.1f} dB; next elsewhere {np.delete(m3, np.arange(c3 - 3, c3 + 12)).max():.1f} dB")
pk = [float(dry3[f - 1:f + 3].max()) for f in (c1, c2, c3)]; bk = [float(b3[f - 1:f + 3].max()) for f in (c1, c2, c3)]; chk("the three bites grow, in the effects and in the mix", pk[0] + 1 < pk[1] and pk[1] + 2 < pk[2] and bk[0] < bk[1] < bk[2], f"effects {np.round(pk, 1).tolist()}, bed in the mix {np.round(bk, 1).tolist()} dB")
W1 = b3[:RISE].copy(); W1[c3 - 3:] = -99; top = np.argsort(-W1)[:3]; chk("before the last laugh the loudest blow of the bed is a crunch or an orchestra hit on a big moment", min(abs(int(top[0]) - q) for q in BIG_CRUNCH + [FRESHER, YUCK, MEDAL, T3]) <= 3, f"frames {top.tolist()}: {W1[top[0]]:.1f} dB")
hs_ = lvb(BITE2 - 1.1, BITE2 - .1); chk("a held breath before the second bite (bed >= 20 dB under the bite)", hs_ < bk[1] - 20, f"{hs_:.1f} -> {bk[1]:.1f} dB")
fl_ = float(dry3[FLP - 1:FLP + 2].max()); chk("'flp' is tiny (>= 20 dB under the second bite)", fl_ < pk[1] - 20, f"{fl_:.1f} vs {pk[1]:.1f} dB")
def logspec(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)), 1 << 17)); q_ = np.interp(np.arange(50, 98, .1), 69 + 12 * np.log2(np.maximum(np.fft.rfftfreq(1 << 17, 1 / SR), 1) / 440), z); q_ = ndimage.gaussian_filter1d(q_, 3); return (q_ - q_.mean()) / q_.std()
sg = SC["sag"]; s0_, s1_ = logspec(sg, FLP + 2, FLP + 6), logspec(sg, FLP + 13, FLP + 18); fall = (np.argmax([np.mean(s0_[k:] * s1_[:len(s1_) - k]) for k in range(0, 90)])) / 10; l0_, l1_ = lvb(FLP + 2, FLP + 7, sg), lvb(FLP + 14, FLP + 20, sg)
chk("the music sags with the soft chip (the spectrum slides down >= 2 semitones, >= 4 dB softer)", fall >= 2 and l1_ < l0_ - 4, f"{fall:.1f} semitones, {l0_:.1f} -> {l1_:.1f} dB")
cr = float(chroma(TOTAL - 16, TOTAL) @ chroma(WEIRD + 1, LAB)); cr2 = float(chroma(END, LAUGH - 4) @ chroma(WEIRD + 1, LAB)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the theme < 0.5)", max(cr, cr2) < .5, f"{cr:.2f} / {cr2:.2f}")
d0, d1 = bite(0), bite(1); lagx = int(np.argmax(np.abs(signal.correlate(np.abs(d1), np.abs(d0), "full", "fft")))) - len(d0) + 1; cen = [cenf(np.stack([q, q]), 0, 12) for q in (d0, d1)]; h0, h1 = hib(DRYSFX, WAVE, WAVE + 7) * 1, hib(DRYSFX, UP, UP + 7)
chk("the study: the SAME bite, first dull, at 'UP!' with its highs (centroid x3, >= 15 dB more above 3 kHz, same rhythm)", cen[1] > 3 * cen[0] and h1 > h0 + 15 and abs(lagx) < ns(.004), f"centroid {cen[0]:.0f} -> {cen[1]:.0f} Hz, above 3 kHz in the effects {h0:.1f} -> {h1:.1f} dB; in the finished mix {hib(mx, WAVE, WAVE + 7):.1f} -> {hib(mx, UP, UP + 7):.1f} dB; time shift {lagx / SR * 1000:.1f} ms")
st_, su_ = lvb(STILL + 4, 438), lvb(UP + 1, STILL - 5); chk("'Suddenly': dead still (>= 15 dB under the UP bar)", st_ < su_ - 15, f"{su_:.1f} -> {st_:.1f} dB")
mg, mt = lvb(BRAIN, LISTENS - 2, tot), lvb(LOUD - 6, LOUD - 1, tot); chk("the brain listens: the music thins out before the crunch (>= 15 dB)", mt < mg - 15, f"{mg:.1f} -> {mt:.1f} dB")
inn, out, wi, wo = peakof(mub); chk("the ovation is the biggest musical moment (12-frame level of the music in the mix, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 12}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
ex = {k_: float(momentary(x_[:, max(0, ns(F(a_)) - SR // 4):ns(F(a_)) + 2 * SR]).max()) for k_, x_, a_ in (("expert", SC["expert"], MEDAL), ("fresher", SC["fresher"], FRESHER), ("up", SC["up"], UP), ("tens", SC["tens"], T1), ("yuck", SC["yuck"], YUCK))}; chk("before the ovation, EXPERT! is the biggest music", max(ex, key=ex.get) == "expert", {k_: round(q, 1) for k_, q in ex.items()})
w01 = lambda a_, b_e: np.array([rms(mx[:, ns(F(f)):ns(F(f + 2))]) for f in np.arange(a_, b_e - 2, .5)]); lq = w01(WE["below"] + 3, CRU - .5); chk("the last laugh: embarrassed silence, but not a hole (room tone between -55 and -32 dB, >= 20 dB under the outro)", -55 < lq.min() and np.median(lq) < -32 and np.median(lq) < lvb(END, OFF, mx) - 20, f"quietest {lq.min():.1f}, median {np.median(lq):.1f} dB; outro {lvb(END, OFF, mx):.1f}")
apl = bus(); [P(apl, s_[2], F(RISE), s_[3], s_[4]) for s_ in SY if abs(s_[0] - RISE) < .01 and s_[5] == "start"]; ap = [rms(apl[:, np.arange(ns(F(a_)), ns(F(b_e))) % N]) for a_, b_e in ((TOTAL - 12, TOTAL - 4), (TOTAL - 4, TOTAL), (TOTAL, TOTAL + 3), (TOTAL + 8, TOTAL + 9))]
chk("the ovation runs through the loop into frame 0 and is over before the first bite", ap[1] > ap[0] - 4 and ap[0] - 12 < ap[2] < ap[0] and ap[3] < ap[0] - 20, f"claps, frames 840-848 {ap[0]:.1f}, 848-852 {ap[1]:.1f}, 0-3 {ap[2]:.1f}, 8-9 {ap[3]:.1f} dB")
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
    L_ = len(x) if isinstance(how, tuple) else min(len(x), ns(.15)); f0_ = how[1] if isinstance(how, tuple) else f; i0 = ns(F(f0_)); k3 = ns(F(3)); idx = (np.arange(-k3, L_ + k3) + i0) % N; pat_ = np.asarray(x[:L_]); PV = np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]); pat0 = np.pad(x, (k3, L_ + k3))[:L_ + 2 * k3]; w_ = PV @ REST[:, idx]
    cc = signal.correlate(w_ + pan(pat0 * gg, p).T @ PV, pat_, "valid", "fft"); lag = (int(np.argmax(cc)) - k3) / SPF; cor.append((abs(lag), nm, f, lag))
    if abs(o_) > 1: bad.append((nm, f, round(float(o_), 2)))
worst = max(abs(onset(x, h_) - f if isinstance(h_, tuple) else onset(x, h_)) for f, nm, x, gg, p, h_ in SY); chk(f"event sync: all {len(SY)} effects start (sweeps on cuts: peak) within 1 frame", not bad, bad or f"worst {worst:.2f} frames")
cor.sort(reverse=True); chk("event sync, found again in the finished effects track by cross-correlation: within 1 frame", cor[0][0] <= 1, [(c_[1], c_[2], round(c_[3], 2)) for c_ in cor[:3]])
aud.sort(); chk("every effect stands out of the rest of the bed in at least one octave band (>= 0 dB)", aud[0][0] >= 0, [(a_[1], round(a_[2], 1), round(a_[0], 1)) for a_ in aud[:14]])
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in C["cuts"] if a not in QUIETC} | {("chevron", f) for f in MV["bob"]} | {("chip hops", f) for f in MV["chipUp"]} | {("chip lands", f) for f in MV["chipDown"]} | {("tile", f) for f in MV["flips"]} | {("speaker beat", f) for f in C["brain"]["speakerBeat"]}
need |= {("crunch", q["f"]) for q in CR} | {(k_, q[k_]) for q in HOUSE for k_ in ("guestsFrom", "chandelierFrom", "curtainsFrom", "wigsLand")} | {("slider", q["f"]) for q in C["ctrl"]["sliders"]} | {("headphones", f) for f in C["lab"]["phonesFrom"] + C["lab"]["phonesOn"]} | {("the medal flies", C["noisy"]["medalFly"]), ("the house stares", C["noisy"]["houseStares"]), ("the chip lands", C["chip"]["land"])}
need |= {("take-off " + h["who"], h["f"]) for h in MV["people"]} | {("landing " + h["who"], h["land"]) for h in MV["people"] if h["land"]} | {("head " + h["who"], h["f"]) for h in MV["heads"] if h["f"] < RISE and not CRU <= h["f"] < RISE}
need |= {("beat " + k_, BT[k_]) for k_ in ("bite1", "turned", "again", "bite2", "flopUp", "flopFly", "flop", "sag", "yuck", "curl", "dark", "moon", "moonUp", "eat", "phonesOn", "duck", "wave", "up", "full", "still", "shine", "fresher", "listens", "loud", "ten1", "ten2", "ten3", "glare", "gold", "medal", "end", "bubble", "tell", "labelsOff", "seeL", "seeR", "seeUs", "eat0", "crunch", "rise", "bow")}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1.01]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tunes against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Cringe": "73 76 74 78 80 81 78 76 80 73 74 78 83 80 76 81 85 83 80 78 74 76 73 71 80 81",
    "Figaro Largo al factotum": "67 67 67 72 67 64 67 72 67 64 67 69 71 72 74", "Barber overture": "76 76 77 76 75 76 79 76 72 71 71 72 71 70 71 74 71 67", "William Tell galop": "67 67 67 67 67 72 74 76 67 67 67 67 72 76 76 74 71 67", "La donna e mobile": "76 76 76 79 77 74 74 74 74 77 76 72", "Libiamo": "65 74 74 72 70 69 70 74 72 65 65 74 74", "Toreador": "67 69 67 64 64 64 62 64 65 64", "Habanera": "74 73 72 72 71 70 69 69 69 68 67 66 65 64 65", "Ride of the Valkyries": "66 71 66 71 74 71 74 71 74 78 74 78 74 78 81 69 74 69 74 78", "Queen of the Night": "77 77 77 77 77 77 77 77 72 76 72 76 79 76 79 82 84", "Papageno": "67 72 72 74 74 76 72 79 79 77 76 74", "Non piu andrai": "72 72 67 64 60 67 67 67 72 72 72 74 74 74 76", "Figaro overture": "74 73 74 73 74 74 73 74 76 78 79 78 79 78 79 81 83", "Nessun dorma": "71 69 67 62 71 69 67 76 74 71", "Anvil Chorus": "64 71 71 71 69 71 73 71 69 68 66 64", "Aida march": "63 68 68 70 72 68 72 73 75 75 75 73 72 70", "Radetzky March": "74 74 74 74 73 74 75 74 74 74 74 73 74 71 74 72 69 66", "Wedding March": "72 72 72 72 71 66 69 67 65 62 67", "Bridal Chorus": "60 65 65 65 60 67 64 65", "Dance of the Hours": "80 76 76 80 76 76 80 81 80 78 78", "Swan Lake": "78 71 73 74 76 78 74 78 74 78 71 74 71 67 74 71", "O mio babbino": "68 70 72 80 75 73 72 73 70 72 68", "Light Cavalry": "69 69 69 74 69 69 69 74 69 69 69 74 76 77", "Nutcracker March": "74 74 74 74 76 74 76 78 74 78 79 81 78", "Beethoven 5": "67 67 67 63 65 65 65 62", "Sabre Dance": "69 69 69 69 69 69 69 68 67 66", "Barcarolle": "78 79 78 79 78 79 81 79 78", "Marriage: Voi che sapete": "70 65 70 72 74 72 70 75 74 72",
    "(own film) Mint": "67 69 74 71 72 79 76 77 74 69 71 67", "(own film) Mint march": "67 69 74 71 72 79 76 77 74 69 71 67 72", "Brahms Lullaby": "64 64 67 64 64 67 64 67 72 71 69 69 67", "Boccherini Minuet": "76 74 73 74 76 74 73 71 69 69 69 69", "Bach Minuet in G": "74 67 69 71 72 74 67 67 76 72 74 76 78 79 67 67", "Gossec Gavotte": "78 79 78 76 74 74 74 73 74 76 71 71", "Turkish March": "71 69 68 69 72 74 72 71 72 76 77 76 75 76 83 81 80 81 83 81 80 81 84", "Spring (Vivaldi)": "76 80 80 80 78 76 83 83 81 80 80 80 78 76 83", "Rockabye Baby": "64 67 76 74 72 67 64 67 72 71", "(own film) Keys": "73 76 74 69 70 76 73 74 77 73 74 80 79", "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "(own film) Sandwich": "64 69 76 73 81 78 76 73 71 74 78 83", "Carol of the Bells": "70 69 70 67 70 69 70 67", "Deck the Halls": "67 65 64 62 60 62 64 60 62 64 65 62 64 62 60 59 60", "Let it Snow": "60 60 72 72 70 69 67 65 60", "Winter Wonderland": "67 67 67 64 67 67 64 67", "Rudolph": "67 69 67 64 72 69 67 67 69 67 69 67 72 71", "God Rest Ye": "62 62 69 69 67 65 64 62 60 62 64 65 67 69", "In the Hall of the Mountain King": "59 61 62 64 66 62 66 65 61 65 64 60 64", "Fuer Elise": "76 75 76 75 76 71 74 72 69", "Pink Panther": "63 64 66 67 63 64 66 67 72 71 64 67 71 70", "Sugar Plum Fairy": "79 76 79 78 75 77 77 77 76 72 76 75 71", "Skaters Waltz": "69 74 78 74 69 66", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67", "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64", "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60",
    "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71", "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62",
    "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67", "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60", "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62",
    "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62", "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You (Xmas)": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62",
    "Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69", "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "It's a Small World": "64 65 67 76 72 74 72 72 71 71 62 64 65 74 71 72 71 69 67 67", "Star Wars": "55 55 55 60 67 65 64 62 72 67 65 64 62 72 67", "Star Trek TOS": "59 64 69 68 64 61 66 71 71 74"}.items()}
IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in score.TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, 6, BITE1, BITE1 + 4, TURNED, AGAIN, 65, BITE2 - 1, BITE2, BITE2 + 4, 84, 103, FLP, 135, YUCK, CURL, WEIRD, MOON, LAB, EAT, 283, PHON, CTRL, DUCK, WAVE, WAVE + 7, UP, FULL, STILL, 438, SHINE, FRESHER, 474, BRAIN, LISTENS, 550, LOUD, 580, 597, T1, T2, T3, SO, GLARE, GOLD, MEDAL, END, BUB, TELL, LAUGH, 801, EAT0, CRU, CRU + 2, RISE, BOW, LCUT, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(tot)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("gain", round(gain, 2), "max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])), [(round(float(gr[ns(F(f)):ns(F(f + 4))].min()), 1), f) for f in BIG_CRUNCH + [FRESHER, MEDAL, RISE]])
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
